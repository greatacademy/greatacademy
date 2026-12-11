import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { choiceProblem, energyLevels, graph, hydrogenLevels, qty, quantityProblem, show } from "@ga/subject-physics";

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

/** c is the speed of light, h Planck's constant, hbar h/2π, me the electron's mass and e the elementary charge, in SI units. */
const c = 3e8;
const h = 6.63e-34;
const hbar = 1.055e-34;
const me = 9.11e-31;
const e = 1.6e-19;
/** meMeV is the electron's rest energy in MeV. */
const meMeV = 0.511;

/** Mistake is a wrong value a typical slip gives, with why, and its unit when it differs from the answer's. */
interface Mistake {
  readonly value: Q;
  readonly why: Text;
  readonly unit?: string;
}
/** slip builds a Mistake from a floating-point value. */
const slip = (x: number, why: Text, unit?: string): Mistake => ({ value: sci(x), why, ...(unit !== undefined && { unit }) });

/** ask builds a quantity problem from a floating-point answer. */
const ask = (prompt: Text, answer: number, unit: string, mistakes: readonly Mistake[], solution: Text): Problem =>
  quantityProblem({ prompt, answer: sci(answer), unit, mistakes: mistakes.filter((m) => !m.value.isZero() || answer !== 0), solution });

/** drawn gives a problem a figure. */
const drawn = (problem: Problem, figure: Figure): Problem => ({ ...problem, figure });
/** fig builds a Figure. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** Fact is a question with one right answer, its wrong options, why the answer holds, and perhaps a figure. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
  readonly figure?: Figure;
}

/** fact builds a Fact from English and Chinese pairs. */
const fact = (
  q: [string, string],
  a: [string, string],
  wrong: readonly [string, string][],
  why: [string, string],
  figure?: Figure,
): Fact => ({
  q: t(...q),
  a: t(...a),
  wrong: wrong.map((w) => t(...w)),
  why: t(...why),
  ...(figure && { figure }),
});

/** factProblem asks one fact as a choice, every wrong option explained by the fact's reason. */
function factProblem(rng: Rng, f: Fact, check: Text): Problem {
  const problem = choiceProblem(rng, {
    prompt: f.q,
    correct: f.a,
    wrong: f.wrong.map((text) => ({ text, why: f.why })),
    solution: t(
      `${f.why.en} So the answer is **${f.a.en}**.

**Check.** ${check.en} ✓`,
      `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** ${check["zh-CN"]}✓`,
    ),
  });
  return f.figure ? { ...problem, figure: f.figure } : problem;
}

/** gammaOf is the Lorentz factor of a speed βc. */
const gammaOf = (beta: number) => 1 / Math.sqrt(1 - beta * beta);

// ---------------------------------------------------------------- Lorentz transformations

/** GammaCase is γ asked from β, or β from γ. */
type GammaCase = { readonly kind: "gamma"; readonly beta: number } | { readonly kind: "beta"; readonly gamma: number };

const gammaCases: readonly GammaCase[] = [
  { kind: "gamma", beta: 0.6 },
  { kind: "beta", gamma: 2 },
  { kind: "gamma", beta: 0.8 },
  { kind: "gamma", beta: 0.99 },
  { kind: "beta", gamma: 1.25 },
  { kind: "gamma", beta: 0.5 },
  { kind: "beta", gamma: 10 },
  { kind: "gamma", beta: 0.95 },
  { kind: "beta", gamma: 1.1 },
  { kind: "gamma", beta: 0.1 },
  { kind: "beta", gamma: 3 },
  { kind: "gamma", beta: 0.999 },
];

const lorentzFactor: KnowledgePointDef = {
  id: "lorentz-factor",
  title: t("The Lorentz factor γ", "洛伦兹因子 γ"),
  explanation: t(
    `Every relativistic effect is governed by one number, the **Lorentz factor**

$$\\gamma = \\frac{1}{\\sqrt{1 - \\beta^{2}}},\\qquad \\beta = \\frac{v}{c}.$$

It is $1$ at rest, barely above $1$ at everyday speeds, and grows without limit as $v \\to c$: $\\beta = 0.6$ gives $\\gamma = 1.25$; $\\beta = 0.8$ gives $\\gamma = \\frac{5}{3}$; $\\beta = 0.99$ gives $\\gamma \\approx 7.09$.

Turned round, a given $\\gamma$ means $\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}}$.

> **Watch out.** Square $\\beta$ before subtracting from 1; and $\\gamma$ is never less than 1.`,
    `一切相对论效应都由一个数决定，即**洛伦兹因子**

$$\\gamma = \\frac{1}{\\sqrt{1 - \\beta^{2}}},\\qquad \\beta = \\frac{v}{c}.$$

静止时它为 $1$，日常速度下只比 $1$ 略大，当 $v \\to c$ 时无限增大：$\\beta = 0.6$ 时 $\\gamma = 1.25$；$\\beta = 0.8$ 时 $\\gamma = \\frac{5}{3}$；$\\beta = 0.99$ 时 $\\gamma \\approx 7.09$。

反过来，已知 $\\gamma$，则 $\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}}$。

> **注意。** 先把 $\\beta$ 平方再用 1 减；$\\gamma$ 永远不小于 1。`,
  ),
  generate(rng) {
    const f = rng.cycle(gammaCases);
    if (f.kind === "gamma") {
      const g = gammaOf(f.beta);
      return ask(
        t(
          `A spacecraft moves at $${f.beta}c$. What is its Lorentz factor $\\gamma$?`,
          `飞船以 $${f.beta}c$ 运动。它的洛伦兹因子 $\\gamma$ 是多少？`,
        ),
        g,
        "",
        [
          slip(
            1 / Math.sqrt(1 - f.beta),
            t(
              "Square $\\beta$: $\\gamma = \\frac{1}{\\sqrt{1 - \\beta^{2}}}$.",
              "$\\beta$ 要平方：$\\gamma = \\frac{1}{\\sqrt{1 - \\beta^{2}}}$。",
            ),
          ),
          slip(
            Math.sqrt(1 - f.beta * f.beta),
            t("That is $\\frac{1}{\\gamma}$; $\\gamma$ is never less than 1.", "那是 $\\frac{1}{\\gamma}$；$\\gamma$ 不会小于 1。"),
          ),
        ],
        t(
          `With $\\beta = ${f.beta}$, $\\beta^{2} = ${s(f.beta * f.beta, 4)}$ and $1 - \\beta^{2} = ${s(1 - f.beta * f.beta, 4)}$.

$$\\gamma = \\frac{1}{\\sqrt{${s(1 - f.beta * f.beta, 4)}}} \\approx ${s(g)}.$$

**Check.** $\\gamma > 1$, and ${f.beta < 0.3 ? "at this modest speed it is close to 1" : "it grows quickly as the speed nears $c$"}. ✓`,
          `$\\beta = ${f.beta}$，$\\beta^{2} = ${s(f.beta * f.beta, 4)}$，$1 - \\beta^{2} = ${s(1 - f.beta * f.beta, 4)}$。

$$\\gamma = \\frac{1}{\\sqrt{${s(1 - f.beta * f.beta, 4)}}} \\approx ${s(g)}.$$

**检验。** $\\gamma > 1$，${f.beta < 0.3 ? "在这样不大的速度下接近 1" : "速度接近 $c$ 时它迅速增大"}。✓`,
        ),
      );
    }
    const beta = Math.sqrt(1 - 1 / (f.gamma * f.gamma));
    return ask(
      t(
        `A particle has Lorentz factor $\\gamma = ${f.gamma}$. What is its speed, as a fraction of $c$?`,
        `某粒子的洛伦兹因子 $\\gamma = ${f.gamma}$。它的速度是光速的几倍（以 $c$ 为单位）？`,
      ),
      beta,
      "",
      [
        slip(
          Math.sqrt(1 - 1 / f.gamma),
          t(
            "Square $\\gamma$: $\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}}$.",
            "$\\gamma$ 要平方：$\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}}$。",
          ),
        ),
        slip(
          1 / f.gamma,
          t(
            "$\\frac{1}{\\gamma} = \\sqrt{1 - \\beta^{2}}$, not $\\beta$.",
            "$\\frac{1}{\\gamma} = \\sqrt{1 - \\beta^{2}}$，不是 $\\beta$。",
          ),
        ),
      ],
      t(
        `From $\\gamma^{2} = \\frac{1}{1 - \\beta^{2}}$: $\\beta^{2} = 1 - \\frac{1}{\\gamma^{2}} = 1 - \\frac{1}{${f.gamma}^{2}} \\approx ${s(beta * beta, 4)}$.

$$\\beta = \\sqrt{${s(beta * beta, 4)}} \\approx ${s(beta)},$$

so the speed is about $${s(beta)}c$.

**Check.** $\\frac{1}{\\sqrt{1 - ${s(beta, 4)}^{2}}} \\approx ${f.gamma}$, and the speed is below $c$. ✓`,
        `由 $\\gamma^{2} = \\frac{1}{1 - \\beta^{2}}$ 得 $\\beta^{2} = 1 - \\frac{1}{\\gamma^{2}} = 1 - \\frac{1}{${f.gamma}^{2}} \\approx ${s(beta * beta, 4)}$。

$$\\beta = \\sqrt{${s(beta * beta, 4)}} \\approx ${s(beta)},$$

所以速度约为 $${s(beta)}c$。

**检验。** $\\frac{1}{\\sqrt{1 - ${s(beta, 4)}^{2}}} \\approx ${f.gamma}$，且速度小于 $c$。✓`,
      ),
    );
  },
};

/** eventCases are S′'s speed as a fraction of c, an event's x in km and t in ms in S, and which coordinate is asked in S′. */
const eventCases: readonly (readonly [number, number, number, "x" | "t"])[] = [
  [0.6, 900, 2, "x"],
  [0.6, 900, 2, "t"],
  [0.8, 600, 5, "x"],
  [0.8, 1200, 1, "t"],
  [0.5, 300, 4, "x"],
  [0.5, 1500, 3, "t"],
  [0.6, -450, 1, "x"],
  [0.8, 2400, 6, "t"],
  [0.96, 1000, 2, "x"],
  [0.28, 3000, 5, "t"],
  [0.5, 0, 6, "x"],
  [0.6, 600, 0, "t"],
];

const lorentzEvent: KnowledgePointDef = {
  id: "lorentz-transformation-of-an-event",
  title: t("Transforming the coordinates of an event", "事件坐标的洛伦兹变换"),
  explanation: t(
    `An **event** happens at one place at one instant: in frame S it has coordinates $(x, t)$. Frame S′ moves at speed $v$ along $+x$, with the origins together at $t = t' = 0$. The **Lorentz transformation** gives the event's coordinates in S′:

$$x' = \\gamma(x - vt),\\qquad t' = \\gamma\\left(t - \\frac{vx}{c^{2}}\\right).$$

At low speeds $\\gamma \\to 1$ and $\\frac{vx}{c^{2}} \\to 0$, giving back Galileo's $x' = x - vt$, $t' = t$. To go back from S′ to S, swap primes and change the sign of $v$.

Here distances are in km and times in ms, so $c = 300\\ \\mathrm{km/ms}$ and $\\frac{vx}{c^{2}} = \\frac{\\beta x}{300}$ in ms when $x$ is in km.

> **Watch out.** Time transforms too: $t'$ depends on **where** the event happens, through $-\\frac{vx}{c^{2}}$.`,
    `**事件**发生在某一地点的某一时刻：在参考系 S 中坐标为 $(x, t)$。参考系 S′ 以速度 $v$ 沿 $+x$ 方向运动，$t = t' = 0$ 时两原点重合。**洛伦兹变换**给出该事件在 S′ 中的坐标：

$$x' = \\gamma(x - vt),\\qquad t' = \\gamma\\left(t - \\frac{vx}{c^{2}}\\right).$$

低速时 $\\gamma \\to 1$，$\\frac{vx}{c^{2}} \\to 0$，回到伽利略变换 $x' = x - vt$，$t' = t$。从 S′ 变回 S，只需交换带撇与不带撇的量并把 $v$ 变号。

这里距离用 km、时间用 ms，所以 $c = 300\\ \\mathrm{km/ms}$；$x$ 以 km 为单位时，$\\frac{vx}{c^{2}} = \\frac{\\beta x}{300}$（ms）。

> **注意。** 时间也要变换：$t'$ 通过 $-\\frac{vx}{c^{2}}$ 与事件发生的**地点**有关。`,
  ),
  generate(rng) {
    const [beta, x, tt, what] = rng.cycle(eventCases);
    const g = gammaOf(beta);
    const v = beta * 300;
    const xp = g * (x - v * tt);
    const tp = g * (tt - (beta * x) / 300);
    const prompt = t(
      `Frame S′ moves at $${beta}c$ along $+x$ relative to frame S, the origins together at $t = t' = 0$. In S, an event happens at $x = ${x}\\ \\mathrm{km}$, $t = ${tt}\\ \\mathrm{ms}$. What is its ${what === "x" ? "position $x'$" : "time $t'$"} in S′? (Take $c = 300\\ \\mathrm{km/ms}$.)`,
      `参考系 S′ 相对 S 以 $${beta}c$ 沿 $+x$ 方向运动，$t = t' = 0$ 时两原点重合。在 S 中，某事件发生在 $x = ${x}\\ \\mathrm{km}$、$t = ${tt}\\ \\mathrm{ms}$。它在 S′ 中的${what === "x" ? "位置 $x'$" : "时刻 $t'$"}是多少？（取 $c = 300\\ \\mathrm{km/ms}$。）`,
    );
    const shared = t(
      `$\\gamma = \\frac{1}{\\sqrt{1 - ${beta}^{2}}} \\approx ${s(g, 4)}$ and $v = ${beta} \\times 300 = ${s(v)}\\ \\mathrm{km/ms}$.`,
      `$\\gamma = \\frac{1}{\\sqrt{1 - ${beta}^{2}}} \\approx ${s(g, 4)}$，$v = ${beta} \\times 300 = ${s(v)}\\ \\mathrm{km/ms}$。`,
    );
    if (what === "x")
      return ask(
        prompt,
        xp,
        "km",
        [
          slip(x - v * tt, t("Galileo's $x - vt$ needs the factor $\\gamma$.", "伽利略的 $x - vt$ 还要乘以 $\\gamma$。")),
          slip((x - v * tt) / g, t("Multiply by $\\gamma$, do not divide.", "要乘以 $\\gamma$，不是除以。")),
          ...(tt !== 0 ? [slip(g * (x + v * tt), t("S′ moves along $+x$, so subtract $vt$.", "S′ 沿 $+x$ 运动，所以减去 $vt$。"))] : []),
        ],
        t(
          `${shared.en}

$$x' = \\gamma(x - vt) = ${s(g, 4)} \\times (${x} - ${s(v)} \\times ${tt}) \\approx ${sq(xp, "km")}.$$

**Check.** At low speed this would be close to $x - vt = ${s(x - v * tt)}\\ \\mathrm{km}$; the factor $\\gamma$ makes it larger in size. ✓`,
          `${shared["zh-CN"]}

$$x' = \\gamma(x - vt) = ${s(g, 4)} \\times (${x} - ${s(v)} \\times ${tt}) \\approx ${sq(xp, "km")}.$$

**检验。** 低速时它接近 $x - vt = ${s(x - v * tt)}\\ \\mathrm{km}$；因子 $\\gamma$ 使其绝对值更大。✓`,
        ),
      );
    return ask(
      prompt,
      tp,
      "ms",
      [
        ...(x !== 0
          ? [
              slip(
                g * tt,
                t("Time also depends on position: subtract $\\frac{vx}{c^{2}}$.", "时间还与位置有关：要减去 $\\frac{vx}{c^{2}}$。"),
              ),
            ]
          : []),
        ...(x !== 0
          ? [
              slip(
                g * (tt + (beta * x) / 300),
                t("The term is $-\\frac{vx}{c^{2}}$ for S′ moving along $+x$.", "S′ 沿 $+x$ 运动时该项为 $-\\frac{vx}{c^{2}}$。"),
              ),
            ]
          : []),
        slip(tt - (beta * x) / 300, t("Multiply the bracket by $\\gamma$.", "括号要乘以 $\\gamma$。")),
      ],
      t(
        `${shared.en} The correction is $\\frac{vx}{c^{2}} = \\frac{${beta} \\times ${x}}{300} = ${s((beta * x) / 300)}\\ \\mathrm{ms}$.

$$t' = \\gamma\\left(t - \\frac{vx}{c^{2}}\\right) = ${s(g, 4)} \\times (${tt} - ${s((beta * x) / 300)}) \\approx ${sq(tp, "ms")}.$$

**Check.** ${x === 0 ? "At $x = 0$ the correction vanishes and $t' = \\gamma t$: time dilation." : "An event far along $+x$ happens earlier in S′ than $\\gamma t$: simultaneity is relative."} ✓`,
        `${shared["zh-CN"]}修正项 $\\frac{vx}{c^{2}} = \\frac{${beta} \\times ${x}}{300} = ${s((beta * x) / 300)}\\ \\mathrm{ms}$。

$$t' = \\gamma\\left(t - \\frac{vx}{c^{2}}\\right) = ${s(g, 4)} \\times (${tt} - ${s((beta * x) / 300)}) \\approx ${sq(tp, "ms")}.$$

**检验。** ${x === 0 ? "在 $x = 0$ 处修正项为零，$t' = \\gamma t$：这就是时间延缓。" : "沿 $+x$ 方向较远处的事件，在 S′ 中发生得比 $\\gamma t$ 早：同时性是相对的。"}✓`,
      ),
    );
  },
};

/** simultaneityCases are S′'s speed as a fraction of c, and two events' separations in S: Δx in km and Δt in ms (B minus A). */
const simultaneityCases: readonly (readonly [number, number, number])[] = [
  [0.6, 900, 0],
  [0.8, 300, 0],
  [0.5, 1200, 0],
  [0.6, 0, 4],
  [0.8, 600, 2],
  [0.6, 1500, 3],
  [0.28, 3000, 0],
  [0.5, -600, 0],
  [0.96, 150, 0],
  [0.8, 0, 3],
  [0.6, 450, 1.5],
  [0.5, 2400, 4],
];

const simultaneity: KnowledgePointDef = {
  id: "simultaneity-by-lorentz-transformation",
  title: t("Time between events in another frame", "另一参考系中两事件的时间间隔"),
  explanation: t(
    `For two events A and B, take the differences $\\Delta x = x_B - x_A$ and $\\Delta t = t_B - t_A$. The Lorentz transformation is linear, so

$$\\Delta t' = \\gamma\\left(\\Delta t - \\frac{v\\,\\Delta x}{c^{2}}\\right),\\qquad \\Delta x' = \\gamma(\\Delta x - v\\,\\Delta t).$$

- Events **simultaneous** in S ($\\Delta t = 0$) but apart ($\\Delta x \\ne 0$) are not simultaneous in S′: $\\Delta t' = -\\frac{\\gamma v\\,\\Delta x}{c^{2}}$. The event further along the motion happens **first** in S′.
- Events at the **same place** in S ($\\Delta x = 0$) are $\\Delta t' = \\gamma\\Delta t$ apart in S′: time dilation.

With $\\Delta x$ in km and $c = 300\\ \\mathrm{km/ms}$, $\\frac{v\\,\\Delta x}{c^{2}} = \\frac{\\beta\\,\\Delta x}{300}$ ms.

> **Watch out.** Keep the sign: a negative $\\Delta t'$ means B happens before A in S′.`,
    `对两个事件 A、B，取差值 $\\Delta x = x_B - x_A$，$\\Delta t = t_B - t_A$。洛伦兹变换是线性的，所以

$$\\Delta t' = \\gamma\\left(\\Delta t - \\frac{v\\,\\Delta x}{c^{2}}\\right),\\qquad \\Delta x' = \\gamma(\\Delta x - v\\,\\Delta t).$$

- 在 S 中**同时**（$\\Delta t = 0$）但不同地（$\\Delta x \\ne 0$）的两事件，在 S′ 中不同时：$\\Delta t' = -\\frac{\\gamma v\\,\\Delta x}{c^{2}}$。沿运动方向更靠前的事件在 S′ 中**先**发生。
- 在 S 中**同地**（$\\Delta x = 0$）的两事件，在 S′ 中相隔 $\\Delta t' = \\gamma\\Delta t$：这就是时间延缓。

$\\Delta x$ 以 km 为单位、$c = 300\\ \\mathrm{km/ms}$ 时，$\\frac{v\\,\\Delta x}{c^{2}} = \\frac{\\beta\\,\\Delta x}{300}$（ms）。

> **注意。** 保留符号：$\\Delta t'$ 为负表示在 S′ 中 B 比 A 先发生。`,
  ),
  generate(rng) {
    const [beta, dx, dt] = rng.cycle(simultaneityCases);
    const g = gammaOf(beta);
    const dtp = g * (dt - (beta * dx) / 300);
    return ask(
      t(
        `In frame S, event B happens $${dx}\\ \\mathrm{km}$ further along $+x$ than event A and ${dt === 0 ? "at the same instant" : `$${dt}\\ \\mathrm{ms}$ later`}. Frame S′ moves at $${beta}c$ along $+x$. What is $t'_B - t'_A$ in S′? (Take $c = 300\\ \\mathrm{km/ms}$.)`,
        `在参考系 S 中，事件 B 比事件 A 沿 $+x$ 方向远 $${dx}\\ \\mathrm{km}$，${dt === 0 ? "且同时发生" : `且晚 $${dt}\\ \\mathrm{ms}$ 发生`}。参考系 S′ 以 $${beta}c$ 沿 $+x$ 方向运动。在 S′ 中 $t'_B - t'_A$ 是多少？（取 $c = 300\\ \\mathrm{km/ms}$。）`,
      ),
      dtp,
      "ms",
      [
        ...(dx !== 0
          ? [
              slip(
                g * dt,
                t(
                  "Events at different places get the extra term $-\\frac{v\\,\\Delta x}{c^{2}}$.",
                  "不同地点的事件还有一项 $-\\frac{v\\,\\Delta x}{c^{2}}$。",
                ),
              ),
            ]
          : []),
        ...(dx !== 0
          ? [
              slip(
                g * (dt + (beta * dx) / 300),
                t(
                  "The term is subtracted: the event further along the motion comes first in S′.",
                  "该项要减去：沿运动方向靠前的事件在 S′ 中先发生。",
                ),
              ),
            ]
          : []),
        ...(dt !== 0
          ? [
              slip(
                dt / g,
                t(
                  "Clocks in S′ see these events, at one place in S, further apart: multiply by $\\gamma$.",
                  "这两个事件在 S 中同地，S′ 测得的间隔更长：乘以 $\\gamma$。",
                ),
              ),
            ]
          : []),
        slip(dt - (beta * dx) / 300, t("Multiply the bracket by $\\gamma$.", "括号要乘以 $\\gamma$。")),
      ],
      t(
        `$\\gamma = ${s(g, 4)}$, and the position term is $\\frac{v\\,\\Delta x}{c^{2}} = \\frac{${beta} \\times ${dx}}{300} = ${s((beta * dx) / 300)}\\ \\mathrm{ms}$.

$$\\Delta t' = \\gamma\\left(\\Delta t - \\frac{v\\,\\Delta x}{c^{2}}\\right) = ${s(g, 4)} \\times (${dt} - ${s((beta * dx) / 300)}) \\approx ${sq(dtp, "ms")}.$$

**Check.** ${dx === 0 ? "The events are at one place in S, so this is just time dilation, $\\gamma\\Delta t$." : dtp < 0 ? "Negative: in S′, B happens before A." : "Positive: in S′, B still happens after A."} ✓`,
        `$\\gamma = ${s(g, 4)}$，位置项 $\\frac{v\\,\\Delta x}{c^{2}} = \\frac{${beta} \\times ${dx}}{300} = ${s((beta * dx) / 300)}\\ \\mathrm{ms}$。

$$\\Delta t' = \\gamma\\left(\\Delta t - \\frac{v\\,\\Delta x}{c^{2}}\\right) = ${s(g, 4)} \\times (${dt} - ${s((beta * dx) / 300)}) \\approx ${sq(dtp, "ms")}.$$

**检验。** ${dx === 0 ? "两事件在 S 中同地，这正是时间延缓 $\\gamma\\Delta t$。" : dtp < 0 ? "结果为负：在 S′ 中 B 先于 A 发生。" : "结果为正：在 S′ 中 B 仍在 A 之后发生。"}✓`,
      ),
    );
  },
};

/** lorentzTransformations teaches the Lorentz factor and the Lorentz transformation of events and their separations. */
export const lorentzTransformations: TopicDef = {
  id: "lorentz-transformations",
  title: t("The Lorentz Transformation", "洛伦兹变换"),
  summary: t(
    "Find the Lorentz factor γ, transform an event's coordinates with x′ = γ(x − vt) and t′ = γ(t − vx/c²), and find the time between events in another frame.",
    "求洛伦兹因子 γ，用 x′ = γ(x − vt)、t′ = γ(t − vx/c²) 变换事件的坐标，并求两事件在另一参考系中的时间间隔。",
  ),
  strand: "modern",
  prerequisites: ["length-contraction"],
  encompasses: [],
  intro: t(
    `Time dilation and length contraction are two faces of one rule. Given where and when something happens in one frame, the Lorentz transformation says where and when it happens in any other.

It mixes space and time: a moving observer's clocks disagree about which distant events happen at the same moment.

In this lesson we use the Lorentz transformation to translate events between frames.`,
    `时间延缓和长度收缩是同一条规律的两个侧面。已知某事件在一个参考系中发生的地点和时刻，洛伦兹变换给出它在任何其他参考系中的地点和时刻。

它把空间和时间混在一起：运动观察者的时钟对远处哪些事件同时发生有不同的判断。

这节课用洛伦兹变换在参考系之间转换事件。`,
  ),
  knowledgePoints: [lorentzFactor, lorentzEvent, simultaneity],
};

// ---------------------------------------------------------------- velocity addition

/** addCases are a ship's speed and a probe's speed relative to the ship, as fractions of c, positive forward. */
const addCases: readonly (readonly [number, number])[] = [
  [0.5, 0.5],
  [0.6, 0.6],
  [0.8, 0.5],
  [0.9, 0.9],
  [0.5, -0.8],
  [0.3, 0.4],
  [0.7, -0.7],
  [0.99, 0.99],
  [0.6, -0.3],
  [0.4, 0.75],
  [0.1, 0.2],
  [0.8, -0.9],
];

const addVelocities: KnowledgePointDef = {
  id: "adding-relativistic-velocities",
  title: t("Adding velocities in relativity", "相对论速度叠加"),
  explanation: t(
    `A ship moves at $v$ relative to the ground and fires a probe at $u'$ relative to the ship, along the same line. Galileo would add: $u = u' + v$. Differentiating the Lorentz transformation gives instead

$$u = \\frac{u' + v}{1 + \\frac{u'v}{c^{2}}},\\qquad \\text{or in fractions of } c,\\quad \\beta_u = \\frac{\\beta' + \\beta_v}{1 + \\beta'\\beta_v}.$$

Two speeds below $c$ always add to less than $c$: $0.5c$ and $0.5c$ give $0.8c$, not $c$. If $u' = c$, then $u = c$: light has the same speed for everyone. At low speeds the denominator is close to 1 and Galileo's sum returns.

> **Watch out.** A probe fired **backwards** has a negative $u'$: the sign changes both on top and below.`,
    `飞船相对地面以 $v$ 运动，沿同一直线相对飞船以 $u'$ 发射探测器。按伽利略变换应相加：$u = u' + v$。由洛伦兹变换求导，得到的却是

$$u = \\frac{u' + v}{1 + \\frac{u'v}{c^{2}}},\\qquad \\text{用 } c \\text{ 的倍数表示：}\\quad \\beta_u = \\frac{\\beta' + \\beta_v}{1 + \\beta'\\beta_v}.$$

两个小于 $c$ 的速度叠加总小于 $c$：$0.5c$ 与 $0.5c$ 合成 $0.8c$，而不是 $c$。若 $u' = c$，则 $u = c$：光速对每个人都相同。低速时分母接近 1，回到伽利略的相加。

> **注意。** 向**后**发射的探测器 $u'$ 为负：分子和分母中的符号都要变。`,
  ),
  generate(rng) {
    const [bv, bp] = rng.cycle(addCases);
    const u = (bp + bv) / (1 + bp * bv);
    return ask(
      t(
        `A spaceship moves at $${bv}c$ relative to Earth. It fires a probe ${bp > 0 ? "forwards" : "backwards"} at $${Math.abs(bp)}c$ relative to the ship. What is the probe's velocity relative to Earth, as a fraction of $c$, taking the ship's direction as positive?`,
        `飞船相对地球以 $${bv}c$ 运动，相对飞船以 $${Math.abs(bp)}c$ 向${bp > 0 ? "前" : "后"}发射探测器。以飞船运动方向为正，探测器相对地球的速度是多少（以 $c$ 为单位）？`,
      ),
      u,
      "",
      [
        slip(
          bp + bv,
          t(
            "Speeds do not simply add near $c$: divide by $1 + \\beta'\\beta_v$.",
            "接近光速时速度不能直接相加：要除以 $1 + \\beta'\\beta_v$。",
          ),
        ),
        slip((bp + bv) / (1 - bp * bv), t("The denominator is $1 + \\beta'\\beta_v$.", "分母是 $1 + \\beta'\\beta_v$。")),
      ],
      t(
        `With $\\beta' = ${bp}$ and $\\beta_v = ${bv}$:

$$\\beta_u = \\frac{\\beta' + \\beta_v}{1 + \\beta'\\beta_v} = \\frac{${s(bp + bv, 4)}}{1 + (${s(bp * bv, 4)})} = \\frac{${s(bp + bv, 4)}}{${s(1 + bp * bv, 4)}} \\approx ${s(u)}.$$

So the probe moves at about $${s(u)}c$ relative to Earth.

**Check.** ${Math.abs(u) < 1 ? "Its speed is below $c$" : ""}${bp > 0 ? `, and less than the Galilean $${s(bp + bv)}c$` : ""}. ✓`,
        `$\\beta' = ${bp}$，$\\beta_v = ${bv}$：

$$\\beta_u = \\frac{\\beta' + \\beta_v}{1 + \\beta'\\beta_v} = \\frac{${s(bp + bv, 4)}}{1 + (${s(bp * bv, 4)})} = \\frac{${s(bp + bv, 4)}}{${s(1 + bp * bv, 4)}} \\approx ${s(u)}.$$

所以探测器相对地球的速度约为 $${s(u)}c$。

**检验。** ${Math.abs(u) < 1 ? "速率小于 $c$" : ""}${bp > 0 ? `，且小于伽利略相加的 $${s(bp + bv)}c$` : ""}。✓`,
      ),
    );
  },
};

/** pairCases are two ships' speeds relative to Earth as fractions of c, and whether they move towards each other. */
const pairCases: readonly (readonly [number, number, boolean])[] = [
  [0.6, 0.6, true],
  [0.8, 0.6, false],
  [0.5, 0.5, true],
  [0.9, 0.5, false],
  [0.7, 0.4, true],
  [0.99, 0.9, false],
  [0.3, 0.3, true],
  [0.8, 0.8, true],
  [0.95, 0.6, false],
  [0.2, 0.9, true],
  [0.75, 0.25, false],
  [0.9, 0.9, true],
];

const relativeShips: KnowledgePointDef = {
  id: "relative-velocity-of-two-spacecraft",
  title: t("The speed of one spacecraft seen from another", "一艘飞船看另一艘飞船的速度"),
  explanation: t(
    `Two ships move along a line with velocities $u$ and $v$ relative to Earth. To find ship A's velocity in ship B's frame, transform with B's velocity $v$:

$$u' = \\frac{u - v}{1 - \\frac{uv}{c^{2}}}.$$

- **Towards each other** at $0.6c$ each: $u = 0.6c$, $v = -0.6c$, so $u' = \\frac{1.2c}{1.36} \\approx 0.882c$, not $1.2c$.
- **Same direction**, $0.8c$ and $0.6c$: $u' = \\frac{0.2c}{1 - 0.48} \\approx 0.385c$, more than Galileo's $0.2c$.

Earth sees the gap between the ships close at $1.2c$; that is a rate of change of a distance, not the speed of any object, and may exceed $c$.

> **Watch out.** Give the velocities their signs before substituting: opposite directions have opposite signs.`,
    `两艘飞船沿同一直线运动，相对地球的速度为 $u$ 和 $v$。要求 A 在 B 参考系中的速度，用 B 的速度 $v$ 变换：

$$u' = \\frac{u - v}{1 - \\frac{uv}{c^{2}}}.$$

- 两船各以 $0.6c$ **相向**运动：$u = 0.6c$，$v = -0.6c$，$u' = \\frac{1.2c}{1.36} \\approx 0.882c$，而不是 $1.2c$。
- **同向**运动，速度为 $0.8c$ 和 $0.6c$：$u' = \\frac{0.2c}{1 - 0.48} \\approx 0.385c$，比伽利略的 $0.2c$ 大。

地球上看两船间距以 $1.2c$ 缩小；那是距离的变化率，不是任何物体的速度，可以超过 $c$。

> **注意。** 代入前先给速度加上符号：方向相反则符号相反。`,
  ),
  generate(rng) {
    const [b1, b2, towards] = rng.cycle(pairCases);
    const u = b1;
    const v = towards ? -b2 : b2;
    const up = (u - v) / (1 - u * v);
    return ask(
      t(
        `Seen from Earth, spaceship A moves at $${b1}c$ and spaceship B at $${b2}c$, ${towards ? "towards each other" : "in the same direction"}. How fast does A move as measured in B's frame, as a fraction of $c$?`,
        `从地球看，飞船 A 以 $${b1}c$、飞船 B 以 $${b2}c$ ${towards ? "相向" : "同向"}运动。在 B 的参考系中测得 A 的速率是多少（以 $c$ 为单位）？`,
      ),
      Math.abs(up),
      "",
      [
        slip(
          Math.abs(u - v),
          t(
            "Velocities do not simply subtract near $c$: divide by $1 - \\frac{uv}{c^{2}}$.",
            "接近光速时速度不能直接相减：要除以 $1 - \\frac{uv}{c^{2}}$。",
          ),
        ),
        slip(
          Math.abs((u - v) / (1 + u * v)),
          t("With $u$ and $v$ signed, the denominator is $1 - \\frac{uv}{c^{2}}$.", "$u$、$v$ 带符号时，分母是 $1 - \\frac{uv}{c^{2}}$。"),
        ),
      ],
      t(
        `Take A's velocity $u = ${u}c$ and B's $v = ${v}c$. In B's frame:

$$\\beta' = \\frac{\\beta_u - \\beta_v}{1 - \\beta_u\\beta_v} = \\frac{${s(u - v, 4)}}{1 - (${s(u * v, 4)})} = \\frac{${s(u - v, 4)}}{${s(1 - u * v, 4)}} \\approx ${s(up)}.$$

So A moves at about $${s(Math.abs(up))}c$ relative to B.

**Check.** ${towards ? `Below $c$, though Earth sees the gap close at $${s(b1 + b2)}c$.` : `More than the Galilean $${s(Math.abs(b1 - b2))}c$, and below $c$.`} ✓`,
        `取 A 的速度 $u = ${u}c$，B 的速度 $v = ${v}c$。在 B 的参考系中：

$$\\beta' = \\frac{\\beta_u - \\beta_v}{1 - \\beta_u\\beta_v} = \\frac{${s(u - v, 4)}}{1 - (${s(u * v, 4)})} = \\frac{${s(u - v, 4)}}{${s(1 - u * v, 4)}} \\approx ${s(up)}.$$

所以 A 相对 B 的速率约为 $${s(Math.abs(up))}c$。

**检验。** ${towards ? `小于 $c$，尽管地球上看间距以 $${s(b1 + b2)}c$ 缩小。` : `比伽利略的 $${s(Math.abs(b1 - b2))}c$ 大，且小于 $c$。`}✓`,
      ),
    );
  },
};

/** launchCases are a ship's speed and the speed a probe must have relative to Earth, as fractions of c (negative: backwards). */
const launchCases: readonly (readonly [number, number])[] = [
  [0.5, 0.8],
  [0.6, 0.9],
  [0.8, 0.95],
  [0.3, 0.6],
  [0.5, 0],
  [0.9, 0.99],
  [0.6, -0.6],
  [0.4, 0.5],
  [0.7, 0.2],
  [0.2, 0.9],
  [0.8, -0.5],
  [0.95, 0.999],
];

const launchSpeed: KnowledgePointDef = {
  id: "velocity-in-the-moving-frame",
  title: t("The launch speed for a given ground speed", "为得到给定对地速度所需的发射速度"),
  explanation: t(
    `Turning velocity addition round: if a probe must move at $u$ relative to the ground and the ship moves at $v$, its speed relative to the ship is

$$u' = \\frac{u - v}{1 - \\frac{uv}{c^{2}}}.$$

For example, a ship at $0.5c$ wanting a probe at $0.8c$ must launch it at $\\frac{0.3c}{0.6} = 0.5c$, not $0.3c$. To leave the probe **at rest** relative to the ground ($u = 0$), fire it backwards at $v$ exactly.

> **Watch out.** Near $c$ a small gain in ground speed needs a large launch speed: getting from $0.9c$ to $0.99c$ needs a launch at about $0.83c$.`,
    `把速度叠加反过来：若要求探测器对地速度为 $u$，飞船速度为 $v$，则探测器相对飞船的速度为

$$u' = \\frac{u - v}{1 - \\frac{uv}{c^{2}}}.$$

例如，以 $0.5c$ 运动的飞船要让探测器对地速度为 $0.8c$，必须以 $\\frac{0.3c}{0.6} = 0.5c$ 发射，而不是 $0.3c$。若要探测器相对地面**静止**（$u = 0$），就要以恰好 $v$ 的速度向后发射。

> **注意。** 接近光速时，对地速度稍有增加就需要很大的发射速度：从 $0.9c$ 提高到 $0.99c$，约需以 $0.83c$ 发射。`,
  ),
  generate(rng) {
    const [bv, bu] = rng.cycle(launchCases);
    const up = (bu - bv) / (1 - bu * bv);
    return ask(
      t(
        `A spaceship moves at $${bv}c$ relative to Earth. ${bu === 0 ? "It wants to leave a probe at rest relative to Earth." : `It wants a probe to move at $${Math.abs(bu)}c$ relative to Earth, ${bu > 0 ? "in the ship's direction" : "in the opposite direction"}.`} What must the probe's velocity be relative to the ship, as a fraction of $c$, taking the ship's direction as positive?`,
        `飞船相对地球以 $${bv}c$ 运动。${bu === 0 ? "它要让探测器相对地球静止。" : `它要让探测器相对地球以 $${Math.abs(bu)}c$ ${bu > 0 ? "沿飞船方向" : "沿相反方向"}运动。`}以飞船运动方向为正，探测器相对飞船的速度应为多少（以 $c$ 为单位）？`,
      ),
      up,
      "",
      [
        ...(bu !== 0
          ? [
              slip(
                bu - bv,
                t(
                  "Velocities do not simply subtract near $c$: divide by $1 - \\beta_u\\beta_v$.",
                  "接近光速时速度不能直接相减：要除以 $1 - \\beta_u\\beta_v$。",
                ),
              ),
            ]
          : []),
        ...(bu !== 0
          ? [
              slip(
                (bu - bv) / (1 + bu * bv),
                t("For the inverse, the denominator is $1 - \\beta_u\\beta_v$.", "反过来求时，分母是 $1 - \\beta_u\\beta_v$。"),
              ),
            ]
          : [
              slip(
                bv,
                t(
                  "To stop relative to Earth, the probe must move backwards relative to the ship.",
                  "要相对地球静止，探测器必须相对飞船向后运动。",
                ),
              ),
            ]),
      ],
      t(
        `Transform the probe's ground velocity $\\beta_u = ${bu}$ into the ship's frame, $\\beta_v = ${bv}$:

$$\\beta' = \\frac{\\beta_u - \\beta_v}{1 - \\beta_u\\beta_v} = \\frac{${s(bu - bv, 4)}}{${s(1 - bu * bv, 4)}} \\approx ${s(up)}.$$

**Check.** Adding back: $\\frac{\\beta' + \\beta_v}{1 + \\beta'\\beta_v} = \\frac{${s(up + bv, 4)}}{${s(1 + up * bv, 4)}} \\approx ${bu}$. ✓`,
        `把探测器的对地速度 $\\beta_u = ${bu}$ 变换到飞船参考系，$\\beta_v = ${bv}$：

$$\\beta' = \\frac{\\beta_u - \\beta_v}{1 - \\beta_u\\beta_v} = \\frac{${s(bu - bv, 4)}}{${s(1 - bu * bv, 4)}} \\approx ${s(up)}.$$

**检验。** 再叠加回去：$\\frac{\\beta' + \\beta_v}{1 + \\beta'\\beta_v} = \\frac{${s(up + bv, 4)}}{${s(1 + up * bv, 4)}} \\approx ${bu}$。✓`,
      ),
    );
  },
};

/** velocityAddition teaches relativistic velocity addition and its inverse. */
export const velocityAddition: TopicDef = {
  id: "relativistic-velocity-addition",
  title: t("Relativistic Velocity Addition", "相对论速度叠加"),
  summary: t(
    "Add velocities with u = (u′ + v)/(1 + u′v/c²), find one spacecraft's speed seen from another, and the launch speed needed for a given ground speed.",
    "用 u = (u′ + v)/(1 + u′v/c²) 叠加速度，求一艘飞船看另一艘飞船的速度，以及为得到给定对地速度所需的发射速度。",
  ),
  strand: "modern",
  prerequisites: ["lorentz-transformations"],
  encompasses: [],
  intro: t(
    `Walk forward at 1 m/s on a train going 30 m/s, and you move at 31 m/s over the ground. Fire a beam of light forward from a rocket at half the speed of light, though, and the light still moves at c, not 1.5c.

Speeds near c combine by a different rule, and no combination ever passes c.

In this lesson we add and subtract velocities the relativistic way.`,
    `在以 30 m/s 行驶的火车上以 1 m/s 向前走，你对地的速度是 31 m/s。但从以半光速飞行的火箭上向前发出一束光，光仍以 c 运动，而不是 1.5c。

接近光速的速度按另一条规则合成，任何合成都不会超过 c。

这节课用相对论的方法叠加和相减速度。`,
  ),
  knowledgePoints: [addVelocities, relativeShips, launchSpeed],
};

// ---------------------------------------------------------------- spacetime interval

/** intervalCases are two events' separations Δt in µs and Δx in m in one frame, and a distance Δx′ in m in a second frame where the time is asked (0: the interval itself). */
const intervalCases: readonly (readonly [number, number, number])[] = [
  [5, 900, 0],
  [10, 1800, 0],
  [5, 900, 600],
  [2, 360, 0],
  [10, 0, 2400],
  [4, 720, 960],
  [13, 1500, 0],
  [20, 3600, 0],
  [3, 540, 0],
  [10, 2400, 1800],
  [25, 6000, 4500],
  [8, 1200, 0],
];

const intervalKp: KnowledgePointDef = {
  id: "spacetime-interval",
  title: t("The spacetime interval", "时空间隔"),
  explanation: t(
    `Different observers disagree about the time $\\Delta t$ and the distance $\\Delta x$ between two events, but they all agree on the **spacetime interval**

$$(\\Delta s)^{2} = (c\\,\\Delta t)^{2} - (\\Delta x)^{2}.$$

It is **invariant**: the same in every inertial frame, as you can check from the Lorentz transformation. Its sign classifies the pair of events:

- $(\\Delta s)^{2} > 0$, **timelike**: a body could travel from one event to the other;
- $(\\Delta s)^{2} = 0$, **lightlike**: only light can connect them;
- $(\\Delta s)^{2} < 0$, **spacelike**: no signal can, and their order in time depends on the frame.

Here times are in µs and distances in m, so $c = 300\\ \\mathrm{m/\\mu s}$.

> **Watch out.** The minus sign is essential: this is not Pythagoras' sum.`,
    `不同观察者对两个事件之间的时间 $\\Delta t$ 和距离 $\\Delta x$ 有不同的测量结果，但都同意**时空间隔**

$$(\\Delta s)^{2} = (c\\,\\Delta t)^{2} - (\\Delta x)^{2}.$$

它是**不变量**：在每个惯性系中都相同，可以用洛伦兹变换验证。它的符号给事件对分类：

- $(\\Delta s)^{2} > 0$，**类时**：物体可以从一个事件到达另一个事件；
- $(\\Delta s)^{2} = 0$，**类光**：只有光能把它们联系起来；
- $(\\Delta s)^{2} < 0$，**类空**：任何信号都无法联系它们，它们的时间先后依参考系而定。

这里时间用 µs、距离用 m，所以 $c = 300\\ \\mathrm{m/\\mu s}$。

> **注意。** 减号必不可少：这不是勾股定理的求和。`,
  ),
  generate(rng) {
    const [dt, dx, dxp] = rng.cycle(intervalCases);
    const ct = 300 * dt;
    const s2 = ct * ct - dx * dx;
    if (dxp === 0) {
      const ds = Math.sqrt(s2);
      return ask(
        t(
          `In one frame, two events are $${dt}\\ \\mu\\mathrm{s}$ and $${dx}\\ \\mathrm{m}$ apart. What is the spacetime interval $\\Delta s$ between them? (Take $c = 300\\ \\mathrm{m/\\mu s}$.)`,
          `在某参考系中，两事件相隔 $${dt}\\ \\mu\\mathrm{s}$ 和 $${dx}\\ \\mathrm{m}$。它们之间的时空间隔 $\\Delta s$ 是多少？（取 $c = 300\\ \\mathrm{m/\\mu s}$。）`,
        ),
        ds,
        "m",
        [
          slip(
            Math.sqrt(ct * ct + dx * dx),
            t("The interval subtracts: $(c\\Delta t)^{2} - (\\Delta x)^{2}$.", "时空间隔是相减：$(c\\Delta t)^{2} - (\\Delta x)^{2}$。"),
          ),
          slip(ct - dx, t("Square each term before subtracting, then take the root.", "先各自平方再相减，然后开方。")),
        ],
        t(
          `$c\\,\\Delta t = 300 \\times ${dt} = ${ct}\\ \\mathrm{m}$, so

$$(\\Delta s)^{2} = ${ct}^{2} - ${dx}^{2} = ${s(s2, 4)}\\ \\mathrm{m^{2}},\\qquad \\Delta s \\approx ${sq(ds, "m")}.$$

**Check.** $(\\Delta s)^{2} > 0$, so the events are timelike: a body could be present at both, and $\\frac{\\Delta s}{c} \\approx ${s(ds / 300)}\\ \\mu\\mathrm{s}$ is the time its own clock would record. ✓`,
          `$c\\,\\Delta t = 300 \\times ${dt} = ${ct}\\ \\mathrm{m}$，所以

$$(\\Delta s)^{2} = ${ct}^{2} - ${dx}^{2} = ${s(s2, 4)}\\ \\mathrm{m^{2}},\\qquad \\Delta s \\approx ${sq(ds, "m")}.$$

**检验。** $(\\Delta s)^{2} > 0$，两事件类时：物体可以经历这两个事件，它自己的钟记录的时间为 $\\frac{\\Delta s}{c} \\approx ${s(ds / 300)}\\ \\mu\\mathrm{s}$。✓`,
        ),
      );
    }
    const dtp = Math.sqrt(s2 + dxp * dxp) / 300;
    return ask(
      t(
        `In frame S, two events are $${dt}\\ \\mu\\mathrm{s}$ and $${dx}\\ \\mathrm{m}$ apart. In frame S′ they are $${dxp}\\ \\mathrm{m}$ apart. How much time separates them in S′? (Take $c = 300\\ \\mathrm{m/\\mu s}$.)`,
        `在参考系 S 中，两事件相隔 $${dt}\\ \\mu\\mathrm{s}$ 和 $${dx}\\ \\mathrm{m}$。在参考系 S′ 中它们相距 $${dxp}\\ \\mathrm{m}$。在 S′ 中它们相隔多长时间？（取 $c = 300\\ \\mathrm{m/\\mu s}$。）`,
      ),
      dtp,
      "µs",
      [
        slip(dt, t("Times differ between frames; the interval is what stays the same.", "时间在不同参考系中不同；不变的是时空间隔。")),
        slip(
          Math.sqrt(Math.max(s2 - dxp * dxp, 0)) / 300 || dt / 2,
          t(
            "$(c\\Delta t')^{2} = (\\Delta s)^{2} + (\\Delta x')^{2}$: add the distance squared.",
            "$(c\\Delta t')^{2} = (\\Delta s)^{2} + (\\Delta x')^{2}$：要加上距离的平方。",
          ),
        ),
      ],
      t(
        `The interval is the same in both frames. In S: $(\\Delta s)^{2} = (300 \\times ${dt})^{2} - ${dx}^{2} = ${s(s2, 4)}\\ \\mathrm{m^{2}}$.

In S′: $(c\\,\\Delta t')^{2} = (\\Delta s)^{2} + (\\Delta x')^{2} = ${s(s2 + dxp * dxp, 4)}\\ \\mathrm{m^{2}}$, so $c\\,\\Delta t' \\approx ${s(Math.sqrt(s2 + dxp * dxp))}\\ \\mathrm{m}$ and

$$\\Delta t' \\approx ${sq(dtp, "µs")}.$$

**Check.** ${dxp > dx ? "The events are further apart in S′, so the time between them is longer there too." : "The events are closer together in S′, so the time between them is shorter there."} ✓`,
        `时空间隔在两个参考系中相同。在 S 中：$(\\Delta s)^{2} = (300 \\times ${dt})^{2} - ${dx}^{2} = ${s(s2, 4)}\\ \\mathrm{m^{2}}$。

在 S′ 中：$(c\\,\\Delta t')^{2} = (\\Delta s)^{2} + (\\Delta x')^{2} = ${s(s2 + dxp * dxp, 4)}\\ \\mathrm{m^{2}}$，所以 $c\\,\\Delta t' \\approx ${s(Math.sqrt(s2 + dxp * dxp))}\\ \\mathrm{m}$，

$$\\Delta t' \\approx ${sq(dtp, "µs")}.$$

**检验。** ${dxp > dx ? "两事件在 S′ 中相距更远，所以时间间隔也更长。" : "两事件在 S′ 中相距更近，所以时间间隔也更短。"}✓`,
      ),
    );
  },
};

/** ProperCase is a trip between two events (Δt in µs, Δx in m), or a journey at βc lasting a time in µs on the ground. */
type ProperCase =
  | { readonly kind: "events"; readonly dt: number; readonly dx: number }
  | { readonly kind: "trip"; readonly beta: number; readonly T: number };

const properCases: readonly ProperCase[] = [
  { kind: "events", dt: 10, dx: 1800 },
  { kind: "trip", beta: 0.6, T: 20 },
  { kind: "events", dt: 5, dx: 1200 },
  { kind: "trip", beta: 0.8, T: 15 },
  { kind: "events", dt: 2, dx: 300 },
  { kind: "trip", beta: 0.99, T: 50 },
  { kind: "events", dt: 20, dx: 5400 },
  { kind: "trip", beta: 0.95, T: 8 },
  { kind: "events", dt: 13, dx: 3600 },
  { kind: "trip", beta: 0.5, T: 12 },
  { kind: "events", dt: 4, dx: 1080 },
  { kind: "trip", beta: 0.9, T: 30 },
];

const properTime: KnowledgePointDef = {
  id: "proper-time-from-the-interval",
  title: t("Proper time from the interval", "由时空间隔求固有时"),
  explanation: t(
    `The **proper time** $\\tau$ between two events is the time read by a clock that travels from one to the other at constant velocity; in its own frame the two events happen at the same place, $\\Delta x' = 0$. The invariant interval then gives

$$c^{2}\\tau^{2} = (c\\,\\Delta t)^{2} - (\\Delta x)^{2},\\qquad \\tau = \\sqrt{\\Delta t^{2} - \\frac{\\Delta x^{2}}{c^{2}}}.$$

For a clock moving at $v$, $\\Delta x = v\\Delta t$, so $\\tau = \\Delta t\\sqrt{1 - \\beta^{2}} = \\frac{\\Delta t}{\\gamma}$: time dilation, recovered from the interval. The proper time is the **shortest** time between the events of any observer's.

> **Watch out.** Only a clock present at **both** events measures proper time; every other observer measures more.`,
    `两事件之间的**固有时** $\\tau$，是一只以恒定速度从一个事件运动到另一个事件的钟所记录的时间；在它自己的参考系中两事件同地，$\\Delta x' = 0$。于是由时空间隔不变得

$$c^{2}\\tau^{2} = (c\\,\\Delta t)^{2} - (\\Delta x)^{2},\\qquad \\tau = \\sqrt{\\Delta t^{2} - \\frac{\\Delta x^{2}}{c^{2}}}.$$

对以速度 $v$ 运动的钟，$\\Delta x = v\\Delta t$，所以 $\\tau = \\Delta t\\sqrt{1 - \\beta^{2}} = \\frac{\\Delta t}{\\gamma}$：由时空间隔又得到了时间延缓。在所有观察者测得的时间中，固有时**最短**。

> **注意。** 只有**同时经历**两个事件的钟测得的才是固有时；其他观察者测得的都更长。`,
  ),
  generate(rng) {
    const f = rng.cycle(properCases);
    if (f.kind === "events") {
      const tau = Math.sqrt(f.dt * f.dt - (f.dx / 300) ** 2);
      return ask(
        t(
          `In the lab, a particle is created and, $${f.dt}\\ \\mu\\mathrm{s}$ later and $${f.dx}\\ \\mathrm{m}$ away, it decays, having moved at constant velocity. How long did it live by its own clock? (Take $c = 300\\ \\mathrm{m/\\mu s}$.)`,
          `在实验室中，一个粒子产生后以恒定速度运动，$${f.dt}\\ \\mu\\mathrm{s}$ 后在 $${f.dx}\\ \\mathrm{m}$ 远处衰变。按它自己的钟，它存在了多长时间？（取 $c = 300\\ \\mathrm{m/\\mu s}$。）`,
        ),
        tau,
        "µs",
        [
          slip(f.dt, t("The lab time is longer than the particle's own time.", "实验室时间比粒子自己的时间长。")),
          slip(
            Math.sqrt(f.dt * f.dt + (f.dx / 300) ** 2),
            t(
              "Subtract: $\\tau^{2} = \\Delta t^{2} - \\frac{\\Delta x^{2}}{c^{2}}$.",
              "要相减：$\\tau^{2} = \\Delta t^{2} - \\frac{\\Delta x^{2}}{c^{2}}$。",
            ),
          ),
        ],
        t(
          `The particle is present at both events, so its clock reads the proper time. $\\frac{\\Delta x}{c} = \\frac{${f.dx}}{300} = ${s(f.dx / 300)}\\ \\mu\\mathrm{s}$.

$$\\tau = \\sqrt{\\Delta t^{2} - \\frac{\\Delta x^{2}}{c^{2}}} = \\sqrt{${f.dt}^{2} - ${s(f.dx / 300)}^{2}} \\approx ${sq(tau, "µs")}.$$

**Check.** Its speed was $\\frac{${f.dx}}{${f.dt}} = ${s(f.dx / f.dt)}\\ \\mathrm{m/\\mu s} = ${s(f.dx / f.dt / 300)}c$, and $\\frac{\\Delta t}{\\gamma}$ gives the same. ✓`,
          `粒子经历了这两个事件，所以它的钟记录的是固有时。$\\frac{\\Delta x}{c} = \\frac{${f.dx}}{300} = ${s(f.dx / 300)}\\ \\mu\\mathrm{s}$。

$$\\tau = \\sqrt{\\Delta t^{2} - \\frac{\\Delta x^{2}}{c^{2}}} = \\sqrt{${f.dt}^{2} - ${s(f.dx / 300)}^{2}} \\approx ${sq(tau, "µs")}.$$

**检验。** 它的速度为 $\\frac{${f.dx}}{${f.dt}} = ${s(f.dx / f.dt)}\\ \\mathrm{m/\\mu s} = ${s(f.dx / f.dt / 300)}c$，用 $\\frac{\\Delta t}{\\gamma}$ 得到同样的结果。✓`,
        ),
      );
    }
    const tau = f.T * Math.sqrt(1 - f.beta * f.beta);
    return ask(
      t(
        `A probe flies out at $${f.beta}c$ and its trip lasts $${f.T}\\ \\mu\\mathrm{s}$ as timed in the lab. What time passes on the probe's own clock?`,
        `探测器以 $${f.beta}c$ 飞行，在实验室中计时，这段飞行持续 $${f.T}\\ \\mu\\mathrm{s}$。探测器自己的钟走过了多长时间？`,
      ),
      tau,
      "µs",
      [
        slip(
          f.T / Math.sqrt(1 - f.beta * f.beta),
          t("The moving clock records less time: divide by $\\gamma$.", "运动的钟记录的时间更短：要除以 $\\gamma$。"),
        ),
        slip(
          f.T * (1 - f.beta * f.beta),
          t("Take the square root: $\\tau = \\Delta t\\sqrt{1 - \\beta^{2}}$.", "要开平方：$\\tau = \\Delta t\\sqrt{1 - \\beta^{2}}$。"),
        ),
      ],
      t(
        `In the lab the probe moves $\\Delta x = v\\Delta t$, so the interval gives $\\tau = \\sqrt{\\Delta t^{2} - \\beta^{2}\\Delta t^{2}} = \\Delta t\\sqrt{1 - \\beta^{2}}$.

$$\\tau = ${f.T} \\times \\sqrt{1 - ${f.beta}^{2}} \\approx ${sq(tau, "µs")}.$$

**Check.** This is $\\frac{\\Delta t}{\\gamma}$ with $\\gamma \\approx ${s(gammaOf(f.beta))}$: less than the lab's time. ✓`,
        `在实验室中探测器移动 $\\Delta x = v\\Delta t$，所以由时空间隔得 $\\tau = \\sqrt{\\Delta t^{2} - \\beta^{2}\\Delta t^{2}} = \\Delta t\\sqrt{1 - \\beta^{2}}$。

$$\\tau = ${f.T} \\times \\sqrt{1 - ${f.beta}^{2}} \\approx ${sq(tau, "µs")}.$$

**检验。** 它等于 $\\frac{\\Delta t}{\\gamma}$，$\\gamma \\approx ${s(gammaOf(f.beta))}$：比实验室时间短。✓`,
      ),
    );
  },
};

/** spacetime draws a spacetime diagram with x across and ct up, both in the same unit, and the light line from the origin dashed. */
const spacetime = (marks: Parameters<typeof graph>[1]): string =>
  graph({ xMax: 6, xStep: 1, yMin: 0, yMax: 4, yStep: 1, xName: "x", yName: "ct" }, [
    {
      kind: "line",
      points: [
        [0, 0],
        [4, 4],
      ],
      dashed: true,
    },
    ...marks,
  ]);

const eventsFigure = fig(
  spacetime([
    { kind: "point", at: [0, 0], label: "O", dir: "nw" },
    { kind: "point", at: [1, 3], label: "A", dir: "e" },
    { kind: "point", at: [3, 1], label: "B", dir: "e" },
    { kind: "point", at: [2, 2], label: "C", dir: "se" },
  ]),
  "A spacetime diagram with x across and ct up, in the same units; a dashed light line rises at 45° from the origin O. Event A is at x = 1, ct = 3, above the light line; event B at x = 3, ct = 1, below it; event C at x = 2, ct = 2, on it.",
  "时空图，横轴为 x，纵轴为 ct，单位相同；一条虚线光线从原点 O 以 45° 上升。事件 A 在 x = 1、ct = 3，位于光线上方；事件 B 在 x = 3、ct = 1，位于光线下方；事件 C 在 x = 2、ct = 2，位于光线上。",
);

const axesFigure = fig(
  spacetime([
    {
      kind: "line",
      points: [
        [0, 0],
        [2, 4],
      ],
      accent: true,
    },
    {
      kind: "line",
      points: [
        [0, 0],
        [4, 2],
      ],
      accent: true,
    },
    { kind: "label", at: [2, 4], text: "ct′", dir: "e" },
    { kind: "label", at: [4, 2], text: "x′", dir: "n" },
  ]),
  "A spacetime diagram with x across and ct up; a dashed light line at 45°. The axes of a frame moving at 0.5c are drawn from the origin: the ct′ axis rises steeply to (2, 4) and the x′ axis rises gently to (4, 2), symmetric about the light line.",
  "时空图，横轴为 x，纵轴为 ct；一条 45° 的虚线光线。从原点画出以 0.5c 运动的参考系的坐标轴：ct′ 轴陡峭地升到 (2, 4)，x′ 轴平缓地升到 (4, 2)，两者关于光线对称。",
);

const worldlineFigure = fig(
  spacetime([
    {
      kind: "line",
      points: [
        [0, 0],
        [0, 4],
      ],
      accent: true,
    },
    {
      kind: "line",
      points: [
        [0, 0],
        [2, 4],
      ],
      tone: "result",
    },
    { kind: "label", at: [0, 3.5], text: "P", dir: "e" },
    { kind: "label", at: [2, 4], text: "Q", dir: "e" },
  ]),
  "A spacetime diagram with x across and ct up; a dashed light line at 45°. Worldline P runs straight up the ct axis; worldline Q rises from the origin to x = 2, ct = 4.",
  "时空图，横轴为 x，纵轴为 ct；一条 45° 的虚线光线。世界线 P 沿 ct 轴竖直向上；世界线 Q 从原点升到 x = 2、ct = 4。",
);

const diagramFacts: readonly Fact[] = [
  fact(
    ["In the diagram, how are events O and A separated?", "图中事件 O 与 A 是怎样的间隔？"],
    ["Timelike", "类时"],
    [
      ["Spacelike", "类空"],
      ["Lightlike", "类光"],
      ["They are simultaneous in every frame", "在任何参考系中都同时"],
    ],
    [
      "A lies above the light line from O: $c\\Delta t = 3 > \\Delta x = 1$, so $(\\Delta s)^{2} > 0$.",
      "A 在从 O 出发的光线上方：$c\\Delta t = 3 > \\Delta x = 1$，所以 $(\\Delta s)^{2} > 0$。",
    ],
    eventsFigure,
  ),
  fact(
    ["In the diagram, how are events O and B separated?", "图中事件 O 与 B 是怎样的间隔？"],
    ["Spacelike", "类空"],
    [
      ["Timelike", "类时"],
      ["Lightlike", "类光"],
      ["They happen at the same place in every frame", "在任何参考系中都同地"],
    ],
    [
      "B lies below the light line: $\\Delta x = 3 > c\\Delta t = 1$, so $(\\Delta s)^{2} < 0$ and no signal can link them.",
      "B 在光线下方：$\\Delta x = 3 > c\\Delta t = 1$，所以 $(\\Delta s)^{2} < 0$，任何信号都无法联系它们。",
    ],
    eventsFigure,
  ),
  fact(
    ["In the diagram, which event could a flash of light from O just reach?", "图中从 O 发出的闪光恰好能到达哪个事件？"],
    ["C", "C"],
    [
      ["A", "A"],
      ["B", "B"],
      ["None of them", "都不能"],
    ],
    [
      "C lies on the 45° light line from O: $\\Delta x = c\\Delta t$, a lightlike separation.",
      "C 在从 O 出发的 45° 光线上：$\\Delta x = c\\Delta t$，是类光间隔。",
    ],
    eventsFigure,
  ),
  fact(
    ["In the diagram, which event could O have caused?", "图中 O 可能引起哪个事件？"],
    ["A, and C by a light signal", "A，以及通过光信号引起 C"],
    [
      ["B only", "只有 B"],
      ["All three", "三个都可能"],
      ["None of them", "都不可能"],
    ],
    [
      "A cause must reach its effect at or below light speed, so the effect lies on or above the light line: A and C, not B.",
      "原因传到结果的速度不能超过光速，所以结果在光线上或光线上方：A 和 C，不包括 B。",
    ],
    eventsFigure,
  ),
  fact(
    [
      "In the diagram, for events O and B, what can other inertial observers disagree about?",
      "图中对于事件 O 和 B，其他惯性观察者可能在什么问题上有分歧？",
    ],
    ["Which of the two happens first", "两者哪个先发生"],
    [
      ["The value of the interval between them", "它们之间时空间隔的值"],
      ["Whether one could cause the other", "一个能否引起另一个"],
      ["Whether light could join them", "光能否联系它们"],
    ],
    [
      "For spacelike events the time order depends on the frame; the interval, and so whether they can be causally linked, is the same for all.",
      "类空事件的时间先后依参考系而定；时空间隔不变，所以能否有因果联系对所有观察者都一样。",
    ],
    eventsFigure,
  ),
  fact(
    [
      "The diagram shows the axes of a frame S′ moving along $+x$. What is the slope of the line along which events are simultaneous in S′?",
      "图中画出了沿 $+x$ 运动的参考系 S′ 的坐标轴。在 S′ 中同时发生的事件位于哪种斜率的直线上？",
    ],
    [
      "Parallel to the x′ axis, tilted up by the same angle as ct′ is tilted over",
      "平行于 x′ 轴，向上倾斜的角度与 ct′ 轴偏离竖直的角度相同",
    ],
    [
      ["Horizontal, parallel to the x axis", "水平，平行于 x 轴"],
      ["Vertical, parallel to the ct axis", "竖直，平行于 ct 轴"],
      ["Along the light line", "沿光线方向"],
    ],
    [
      "Events simultaneous in S′ have the same $t'$; those lines are parallel to the x′ axis, $ct = \\beta x$, which tilts up as the ct′ axis tilts over.",
      "S′ 中同时的事件 $t'$ 相同；这些线平行于 x′ 轴 $ct = \\beta x$，它随 ct′ 轴倾斜而上翘。",
    ],
    axesFigure,
  ),
  fact(
    ["The ct′ axis in the diagram reaches x = 2 at ct = 4. How fast does S′ move?", "图中 ct′ 轴在 ct = 4 时到达 x = 2。S′ 运动得多快？"],
    ["0.5c", "0.5c"],
    [
      ["2c", "2c"],
      ["0.25c", "0.25c"],
      ["c", "c"],
    ],
    [
      "The ct′ axis is the worldline of S′'s origin: $\\frac{\\Delta x}{c\\Delta t} = \\frac{2}{4} = 0.5$.",
      "ct′ 轴就是 S′ 原点的世界线：$\\frac{\\Delta x}{c\\Delta t} = \\frac{2}{4} = 0.5$。",
    ],
    axesFigure,
  ),
  fact(
    ["In the diagram, which worldline belongs to a body at rest in this frame?", "图中哪条世界线属于在此参考系中静止的物体？"],
    ["P, straight up the ct axis", "P，沿 ct 轴竖直向上"],
    [
      ["Q", "Q"],
      ["The dashed line", "虚线"],
      ["None of them", "都不是"],
    ],
    [
      "A body at rest keeps the same $x$ as time passes, so its worldline is vertical.",
      "静止的物体位置 $x$ 不随时间变化，所以世界线竖直。",
    ],
    worldlineFigure,
  ),
  fact(
    ["In the diagram, why could no body have a worldline flatter than the dashed line?", "图中为什么没有物体的世界线能比虚线更平？"],
    ["It would be moving faster than light", "那样它就比光运动得快"],
    [
      ["It would be moving backwards in time", "那样它就在时间上倒退"],
      ["It would have zero mass", "那样它的质量就为零"],
      ["It would be at rest", "那样它就是静止的"],
    ],
    [
      "A worldline's slope from the vertical gives $\\frac{v}{c}$; flatter than 45° means $v > c$.",
      "世界线偏离竖直的程度给出 $\\frac{v}{c}$；比 45° 更平意味着 $v > c$。",
    ],
    worldlineFigure,
  ),
  fact(
    [
      "In the diagram, along which worldline does the longer proper time pass between the origin and ct = 4?",
      "图中从原点到 ct = 4，沿哪条世界线经过的固有时更长？",
    ],
    ["P, the body at rest", "P，静止的物体"],
    [
      ["Q, the moving body", "Q，运动的物体"],
      ["Both the same", "两者相同"],
      ["It depends on the observer", "取决于观察者"],
    ],
    [
      "Along Q, $c\\tau = \\sqrt{4^{2} - 2^{2}} \\approx 3.46$, less than P's $4$: the straight worldline at rest has the longest proper time.",
      "沿 Q，$c\\tau = \\sqrt{4^{2} - 2^{2}} \\approx 3.46$，比 P 的 $4$ 小：静止的直世界线固有时最长。",
    ],
    worldlineFigure,
  ),
];

const diagrams: KnowledgePointDef = {
  id: "spacetime-diagrams",
  title: t("Spacetime diagrams", "时空图"),
  explanation: t(
    `A **spacetime diagram** plots events with position $x$ across and $ct$ up, in the same unit, so light travels along lines at $45^{\\circ}$.

{{figure 0}}

- A body's history is its **worldline**; at rest it is vertical, and the faster it moves the more it leans, never flatter than $45^{\\circ}$.
- From an event O, events above the light lines are **timelike** (O could cause them); those on the lines are **lightlike**; those beside are **spacelike**, out of reach.
- A frame moving at $\\beta c$ has its ct′ axis along its origin's worldline, $x = \\beta\\,ct$, and its x′ axis tilted up by the same angle, $ct = \\beta x$. Lines parallel to x′ are that frame's moments of "now".

> **Watch out.** In a spacetime diagram the slope from the **vertical** gives the speed: a steep line is slow.`,
    `**时空图**把事件画在图上，横轴为位置 $x$、纵轴为 $ct$，单位相同，所以光沿 $45^{\\circ}$ 的直线传播。

{{figure 0}}

- 物体的历史就是它的**世界线**；静止时竖直，运动越快越倾斜，但不能比 $45^{\\circ}$ 更平。
- 从事件 O 看，光线上方的事件与 O **类时**（O 可能引起它们）；光线上的**类光**；两侧的**类空**，无法到达。
- 以 $\\beta c$ 运动的参考系，其 ct′ 轴沿原点的世界线 $x = \\beta\\,ct$，x′ 轴以同样的角度上翘，$ct = \\beta x$。平行于 x′ 的直线就是该参考系中的"同一时刻"。

> **注意。** 在时空图中，偏离**竖直方向**的程度表示速度：陡的线速度小。`,
  ),
  figures: [eventsFigure],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(diagramFacts),
      t(
        "Light runs at 45°; timelike events lie above the light lines, spacelike beside them.",
        "光沿 45° 传播；类时事件在光线上方，类空事件在两侧。",
      ),
    );
  },
};

/** spacetimeInterval teaches the invariant interval, proper time and spacetime diagrams. */
export const spacetimeInterval: TopicDef = {
  id: "spacetime-interval-and-proper-time",
  title: t("Spacetime Interval and Proper Time", "时空间隔与固有时"),
  summary: t(
    "Use the invariant interval (Δs)² = (cΔt)² − (Δx)² to classify events and find times in other frames, find proper times, and read spacetime diagrams.",
    "用不变的时空间隔 (Δs)² = (cΔt)² − (Δx)² 给事件分类并求其他参考系中的时间，求固有时，读时空图。",
  ),
  strand: "modern",
  prerequisites: ["lorentz-transformations"],
  encompasses: [],
  intro: t(
    `Observers moving past one another disagree about times and distances, yet they agree about something: a combination of the two, the spacetime interval, is the same for all.

It tells whether one event could have caused another and how much time a traveller's own clock records. On a spacetime diagram it shows at a glance.

In this lesson we use the interval, proper time and spacetime diagrams.`,
    `相对运动的观察者对时间和距离有不同的测量结果，但他们对一件事意见一致：两者的一个组合，即时空间隔，对所有人都相同。

它告诉我们一个事件能否引起另一个，以及旅行者自己的钟记录多少时间。在时空图上这一目了然。

这节课使用时空间隔、固有时和时空图。`,
  ),
  knowledgePoints: [intervalKp, properTime, diagrams],
};

// ---------------------------------------------------------------- relativistic Doppler effect

/** dopplerCases are a source's speed as a fraction of c, whether it approaches, and the wavelength it emits in nm. */
const dopplerCases: readonly (readonly [number, boolean, number])[] = [
  [0.6, false, 500],
  [0.6, true, 500],
  [0.1, false, 656],
  [0.8, true, 900],
  [0.5, false, 400],
  [0.2, true, 600],
  [0.9, false, 121.6],
  [0.3, true, 589],
  [0.05, false, 486],
  [0.95, true, 1000],
  [0.4, false, 700],
  [0.25, true, 434],
];

const dopplerWavelength: KnowledgePointDef = {
  id: "doppler-shifted-wavelength",
  title: t("The relativistic Doppler shift", "相对论多普勒频移"),
  explanation: t(
    `Light from a source moving along the line of sight at $\\beta c$ arrives with a different frequency. Unlike sound, there is no medium, only relative motion, and time dilation enters:

$$f = f_0\\sqrt{\\frac{1 - \\beta}{1 + \\beta}}\\quad(\\text{receding}),\\qquad f = f_0\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}\\quad(\\text{approaching}).$$

Since $\\lambda = \\frac{c}{f}$, the wavelength changes the other way: a receding source is **redshifted**, $\\lambda = \\lambda_0\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}$, and an approaching one **blueshifted**.

> **Watch out.** Frequency and wavelength move in opposite directions: when $\\lambda$ grows, $f$ falls.`,
    `光源沿视线方向以 $\\beta c$ 运动，接收到的光频率改变。与声音不同，这里没有介质，只有相对运动，而且时间延缓也起作用：

$$f = f_0\\sqrt{\\frac{1 - \\beta}{1 + \\beta}}\\quad(\\text{远离}),\\qquad f = f_0\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}\\quad(\\text{靠近}).$$

由于 $\\lambda = \\frac{c}{f}$，波长的变化方向相反：远离的光源**红移**，$\\lambda = \\lambda_0\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}$；靠近的光源**蓝移**。

> **注意。** 频率和波长的变化方向相反：$\\lambda$ 增大时 $f$ 减小。`,
  ),
  generate(rng) {
    const [beta, approach, l0] = rng.cycle(dopplerCases);
    const ratio = Math.sqrt((1 + beta) / (1 - beta));
    const l = approach ? l0 / ratio : l0 * ratio;
    return ask(
      t(
        `A source emits light of wavelength $${l0}\\ \\mathrm{nm}$ in its own frame and moves ${approach ? "straight towards" : "straight away from"} an observer at $${beta}c$. What wavelength does the observer measure?`,
        `光源在自身参考系中发出波长为 $${l0}\\ \\mathrm{nm}$ 的光，并以 $${beta}c$ 沿视线${approach ? "朝" : "背离"}观察者运动。观察者测得的波长是多少？`,
      ),
      l,
      "nm",
      [
        slip(
          approach ? l0 * ratio : l0 / ratio,
          approach
            ? t("An approaching source is blueshifted: the wavelength is shorter.", "靠近的光源发生蓝移：波长变短。")
            : t("A receding source is redshifted: the wavelength is longer.", "远离的光源发生红移：波长变长。"),
        ),
        slip(
          approach ? l0 * (1 - beta) : l0 * (1 + beta),
          t(
            "For light the factor is $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}$, with time dilation included.",
            "对光而言因子是 $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}$，其中包含时间延缓。",
          ),
        ),
      ],
      t(
        `The factor is $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}} = \\sqrt{\\frac{${s(1 + beta, 4)}}{${s(1 - beta, 4)}}} \\approx ${s(ratio, 4)}$. The source ${approach ? "approaches, so the wavelength is divided by it" : "recedes, so the wavelength is multiplied by it"}:

$$\\lambda = ${approach ? `\\frac{${l0}}{${s(ratio, 4)}}` : `${l0} \\times ${s(ratio, 4)}`} \\approx ${sq(l, "nm")}.$$

**Check.** ${approach ? "Shorter than $\\lambda_0$: blueshifted." : "Longer than $\\lambda_0$: redshifted."} ✓`,
        `因子为 $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}} = \\sqrt{\\frac{${s(1 + beta, 4)}}{${s(1 - beta, 4)}}} \\approx ${s(ratio, 4)}$。光源${approach ? "靠近，所以波长除以它" : "远离，所以波长乘以它"}：

$$\\lambda = ${approach ? `\\frac{${l0}}{${s(ratio, 4)}}` : `${l0} \\times ${s(ratio, 4)}`} \\approx ${sq(l, "nm")}.$$

**检验。** ${approach ? "比 $\\lambda_0$ 短：蓝移。" : "比 $\\lambda_0$ 长：红移。"}✓`,
      ),
    );
  },
};

/** shiftCases are a line's emitted and observed wavelengths in nm. */
const shiftCases: readonly (readonly [number, number])[] = [
  [500, 1000],
  [656, 700],
  [400, 300],
  [121.6, 486.4],
  [600, 800],
  [500, 250],
  [434, 500],
  [589, 589.6],
  [656, 1312],
  [486, 400],
  [700, 1400],
  [393, 450],
];

const dopplerSpeed: KnowledgePointDef = {
  id: "speed-from-a-doppler-shift",
  title: t("Speed from a Doppler shift", "由多普勒频移求速度"),
  explanation: t(
    `Astronomers find how fast a star or galaxy moves along the line of sight by comparing the wavelength $\\lambda$ of a known spectral line with its laboratory value $\\lambda_0$. Writing $r = \\frac{\\lambda}{\\lambda_0}$, the Doppler formula $r^{2} = \\frac{1 + \\beta}{1 - \\beta}$ solves to

$$\\beta = \\frac{r^{2} - 1}{r^{2} + 1}.$$

A positive $\\beta$ means **receding** (redshift, $r > 1$), a negative one **approaching**. The **redshift** $z = r - 1$ is often quoted; for small speeds $\\beta \\approx z$.

> **Watch out.** For large shifts $\\beta \\ne z$: a doubled wavelength, $z = 1$, means $\\beta = 0.6$, not 1.`,
    `天文学家把已知谱线的波长 $\\lambda$ 与实验室中的值 $\\lambda_0$ 比较，求出恒星或星系沿视线方向的速度。设 $r = \\frac{\\lambda}{\\lambda_0}$，由多普勒公式 $r^{2} = \\frac{1 + \\beta}{1 - \\beta}$ 解得

$$\\beta = \\frac{r^{2} - 1}{r^{2} + 1}.$$

$\\beta$ 为正表示**远离**（红移，$r > 1$），为负表示**靠近**。常用**红移量** $z = r - 1$ 表示；速度小时 $\\beta \\approx z$。

> **注意。** 频移大时 $\\beta \\ne z$：波长加倍，$z = 1$，对应 $\\beta = 0.6$，而不是 1。`,
  ),
  generate(rng) {
    const [l0, l] = rng.cycle(shiftCases);
    const r = l / l0;
    const beta = (r * r - 1) / (r * r + 1);
    return ask(
      t(
        `A spectral line emitted at $${l0}\\ \\mathrm{nm}$ is observed from a distant galaxy at $${l}\\ \\mathrm{nm}$. What is the galaxy's velocity along the line of sight, as a fraction of $c$, taking moving away as positive?`,
        `某谱线的发射波长为 $${l0}\\ \\mathrm{nm}$，从遥远星系观测到的波长为 $${l}\\ \\mathrm{nm}$。以远离为正，星系沿视线方向的速度是多少（以 $c$ 为单位）？`,
      ),
      beta,
      "",
      [
        slip(
          r - 1,
          t("That is the redshift $z$; it equals $\\beta$ only for small shifts.", "那是红移量 $z$；只有频移小时才等于 $\\beta$。"),
        ),
        slip(
          (r - 1) / (r + 1),
          t("Square the ratio: $\\beta = \\frac{r^{2} - 1}{r^{2} + 1}$.", "比值要平方：$\\beta = \\frac{r^{2} - 1}{r^{2} + 1}$。"),
        ),
      ],
      t(
        `$r = \\frac{${l}}{${l0}} \\approx ${s(r, 4)}$, so $r^{2} \\approx ${s(r * r, 4)}$.

$$\\beta = \\frac{r^{2} - 1}{r^{2} + 1} = \\frac{${s(r * r - 1, 4)}}{${s(r * r + 1, 4)}} \\approx ${s(beta)}.$$

**Check.** ${beta > 0 ? "The line is redshifted, so the galaxy recedes." : "The line is blueshifted, so it approaches."} Putting $\\beta$ back, $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}} \\approx ${s(Math.sqrt((1 + beta) / (1 - beta)), 4)}$ matches $r$. ✓`,
        `$r = \\frac{${l}}{${l0}} \\approx ${s(r, 4)}$，所以 $r^{2} \\approx ${s(r * r, 4)}$。

$$\\beta = \\frac{r^{2} - 1}{r^{2} + 1} = \\frac{${s(r * r - 1, 4)}}{${s(r * r + 1, 4)}} \\approx ${s(beta)}.$$

**检验。** ${beta > 0 ? "谱线红移，所以星系在远离。" : "谱线蓝移，所以它在靠近。"}把 $\\beta$ 代回，$\\sqrt{\\frac{1 + \\beta}{1 - \\beta}} \\approx ${s(Math.sqrt((1 + beta) / (1 - beta)), 4)}$，与 $r$ 相符。✓`,
      ),
    );
  },
};

/** TransverseCase is the frequency in THz seen from a source moving across the line of sight at βc, or the shift in Hz of a slow source (speed in km/s, frequency in GHz). */
type TransverseCase =
  | { readonly kind: "transverse"; readonly beta: number; readonly f0: number }
  | { readonly kind: "slow"; readonly v: number; readonly f0: number; readonly approach: boolean };

const transverseCases: readonly TransverseCase[] = [
  { kind: "transverse", beta: 0.6, f0: 500 },
  { kind: "slow", v: 30, f0: 10, approach: true },
  { kind: "transverse", beta: 0.8, f0: 600 },
  { kind: "slow", v: 300, f0: 1.4, approach: false },
  { kind: "transverse", beta: 0.5, f0: 450 },
  { kind: "slow", v: 7.5, f0: 2, approach: false },
  { kind: "transverse", beta: 0.9, f0: 750 },
  { kind: "slow", v: 0.03, f0: 24, approach: true },
  { kind: "transverse", beta: 0.3, f0: 400 },
  { kind: "slow", v: 1500, f0: 5, approach: true },
  { kind: "transverse", beta: 0.99, f0: 1000 },
  { kind: "slow", v: 60, f0: 8, approach: false },
];

const transverseDoppler: KnowledgePointDef = {
  id: "transverse-and-low-speed-doppler",
  title: t("Transverse and low-speed Doppler shifts", "横向和低速多普勒效应"),
  explanation: t(
    `Two limits of the Doppler effect are worth knowing.

**Transverse.** A source moving **across** the line of sight, at the moment its light leaves at right angles to its motion, shows no classical shift at all, but time dilation still slows its clock: $f = \\frac{f_0}{\\gamma}$. This purely relativistic effect has been measured with fast ions.

**Low speeds.** For $\\beta \\ll 1$, $\\sqrt{\\frac{1 \\pm \\beta}{1 \\mp \\beta}} \\approx 1 \\pm \\beta$, so the shift is

$$\\Delta f \\approx \\pm\\beta f_0 = \\pm\\frac{v}{c}f_0,$$

up when approaching, down when receding: the basis of police radar and of measuring stars' speeds.

> **Watch out.** For radar **reflected** from a moving car the shift is doubled; here the source itself moves, so it is single.`,
    `多普勒效应有两个值得了解的极限情况。

**横向。** 光源**垂直于**视线运动、光恰在与其运动方向垂直的方向发出时，按经典理论没有频移，但时间延缓仍使它的钟变慢：$f = \\frac{f_0}{\\gamma}$。这种纯相对论效应已用高速离子测得。

**低速。** 当 $\\beta \\ll 1$ 时，$\\sqrt{\\frac{1 \\pm \\beta}{1 \\mp \\beta}} \\approx 1 \\pm \\beta$，所以频移为

$$\\Delta f \\approx \\pm\\beta f_0 = \\pm\\frac{v}{c}f_0,$$

靠近时升高，远离时降低：这是测速雷达和测量恒星速度的原理。

> **注意。** 雷达波被运动汽车**反射**时频移加倍；这里是光源本身在运动，只有一倍。`,
  ),
  generate(rng) {
    const f = rng.cycle(transverseCases);
    if (f.kind === "transverse") {
      const g = gammaOf(f.beta);
      const fr = f.f0 / g;
      return ask(
        t(
          `A source emitting light of frequency $${f.f0}\\ \\mathrm{THz}$ in its own frame moves at $${f.beta}c$ across the observer's line of sight; the light received left it at right angles to its motion. What frequency is observed?`,
          `光源在自身参考系中发出频率为 $${f.f0}\\ \\mathrm{THz}$ 的光，以 $${f.beta}c$ 垂直于观察者视线运动；接收到的光是在与其运动方向垂直的方向发出的。观察到的频率是多少？`,
        ),
        fr,
        "THz",
        [
          slip(
            f.f0,
            t(
              "Even with no motion along the line of sight, time dilation lowers the frequency.",
              "即使沿视线方向没有运动，时间延缓也使频率降低。",
            ),
          ),
          slip(
            f.f0 * g,
            t(
              "The moving source's clock runs slow, so its frequency is lower: divide by $\\gamma$.",
              "运动光源的钟变慢，所以频率降低：要除以 $\\gamma$。",
            ),
          ),
        ],
        t(
          `With no motion along the line of sight only time dilation acts: $\\gamma = \\frac{1}{\\sqrt{1 - ${f.beta}^{2}}} \\approx ${s(g, 4)}$.

$$f = \\frac{f_0}{\\gamma} = \\frac{${f.f0}}{${s(g, 4)}} \\approx ${sq(fr, "THz")}.$$

**Check.** The frequency falls, a redshift, though the source neither approaches nor recedes. ✓`,
          `沿视线方向没有运动，只有时间延缓起作用：$\\gamma = \\frac{1}{\\sqrt{1 - ${f.beta}^{2}}} \\approx ${s(g, 4)}$。

$$f = \\frac{f_0}{\\gamma} = \\frac{${f.f0}}{${s(g, 4)}} \\approx ${sq(fr, "THz")}.$$

**检验。** 频率降低，发生红移，尽管光源既不靠近也不远离。✓`,
        ),
      );
    }
    const beta = (f.v * 1000) / c;
    const df = beta * f.f0 * 1e9;
    return ask(
      t(
        `A transmitter sends $${f.f0}\\ \\mathrm{GHz}$ while moving at $${f.v}\\ \\mathrm{km/s}$ ${f.approach ? "towards" : "away from"} a receiver. By how much does the received frequency differ from the transmitted one, in size?`,
        `发射机以 $${f.v}\\ \\mathrm{km/s}$ ${f.approach ? "朝" : "背离"}接收机运动，发射频率为 $${f.f0}\\ \\mathrm{GHz}$。接收频率与发射频率相差多少（大小）？`,
      ),
      df,
      "Hz",
      [
        slip(
          2 * df,
          t(
            "The transmitter itself moves; the doubling is for waves reflected from a moving target.",
            "这里是发射机本身运动；加倍是针对从运动目标反射的波。",
          ),
        ),
        slip((f.v * f.f0 * 1e9) / c, t("Put the speed in metres per second.", "速度要化为米每秒。")),
      ],
      t(
        `The speed is tiny compared with light, $\\beta = \\frac{${f.v} \\times 10^{3}}{3.0 \\times 10^{8}} = ${s(beta)}$, so $\\Delta f \\approx \\beta f_0$.

$$\\Delta f \\approx ${s(beta)} \\times ${f.f0} \\times 10^{9} \\approx ${sq(df, "Hz")},$$

${f.approach ? "higher" : "lower"} than the transmitted frequency.

**Check.** The fractional shift $\\frac{\\Delta f}{f_0} = \\beta$ is very small, so the full formula gives the same to many figures. ✓`,
        `速度远小于光速，$\\beta = \\frac{${f.v} \\times 10^{3}}{3.0 \\times 10^{8}} = ${s(beta)}$，所以 $\\Delta f \\approx \\beta f_0$。

$$\\Delta f \\approx ${s(beta)} \\times ${f.f0} \\times 10^{9} \\approx ${sq(df, "Hz")},$$

比发射频率${f.approach ? "高" : "低"}。

**检验。** 相对频移 $\\frac{\\Delta f}{f_0} = \\beta$ 很小，所以完整公式给出的结果在很多位上都相同。✓`,
      ),
    );
  },
};

/** relativisticDoppler teaches the relativistic Doppler effect for light. */
export const relativisticDoppler: TopicDef = {
  id: "relativistic-doppler-effect",
  title: t("The Relativistic Doppler Effect", "相对论多普勒效应"),
  summary: t(
    "Find the Doppler-shifted wavelength of light from a source moving along the line of sight, the speed from an observed shift, and the transverse and low-speed limits.",
    "求沿视线运动的光源发出的光的多普勒频移波长，由观测到的频移求速度，并了解横向和低速极限。",
  ),
  strand: "modern",
  prerequisites: ["lorentz-transformations", "doppler-effect"],
  encompasses: [],
  intro: t(
    `The light of distant galaxies arrives stretched to longer wavelengths, and the farther the galaxy, the greater the stretch: the evidence that the universe is expanding.

Light needs no medium, so its Doppler effect depends only on the relative speed of source and observer, and time dilation plays its part.

In this lesson we calculate Doppler shifts of light and the speeds they reveal.`,
    `遥远星系的光到达时被拉伸到更长的波长，星系越远，拉伸越大：这是宇宙膨胀的证据。

光不需要介质，所以它的多普勒效应只取决于光源与观察者的相对速度，时间延缓也起作用。

这节课计算光的多普勒频移以及由它得出的速度。`,
  ),
  knowledgePoints: [dopplerWavelength, dopplerSpeed, transverseDoppler],
};

// ---------------------------------------------------------------- relativistic momentum and energy

/** momentumCases are a particle (electron or proton), its speed as a fraction of c, and whether the ratio to the classical momentum is asked. */
const momentumCases: readonly (readonly ["e" | "p", number, boolean])[] = [
  ["e", 0.6, false],
  ["p", 0.8, false],
  ["e", 0.99, true],
  ["p", 0.5, false],
  ["e", 0.9, false],
  ["p", 0.95, true],
  ["e", 0.8, true],
  ["p", 0.6, false],
  ["e", 0.5, false],
  ["p", 0.99, false],
  ["e", 0.3, true],
  ["p", 0.9, true],
];

/** mp is the proton's mass in kg, and mpMeV its rest energy in MeV. */
const mp = 1.67e-27;
const mpMeV = 938;
const particleName = (k: "e" | "p") => (k === "e" ? t("An electron", "电子") : t("A proton", "质子"));

const relMomentum: KnowledgePointDef = {
  id: "relativistic-momentum",
  title: t("Relativistic momentum", "相对论动量"),
  explanation: t(
    `For momentum to be conserved in every frame, it must be

$$p = \\gamma m v.$$

Here $m$ is the body's **mass**, the same in every frame; the factor $\\gamma$ makes $p$ grow without limit as $v \\to c$, which is why no finite force can bring a body to light speed. At low speeds $\\gamma \\approx 1$ and $p \\approx mv$.

The ratio to Newton's value is just $\\frac{p}{mv} = \\gamma$: at $0.6c$ the momentum is $1.25$ times $mv$; at $0.99c$, about $7.1$ times.

> **Watch out.** Use the rest mass $m$, multiplied by $\\gamma$ once; do not also call $\\gamma m$ a new mass and multiply again.`,
    `要使动量在每个参考系中都守恒，它必须是

$$p = \\gamma m v.$$

这里 $m$ 是物体的**质量**，在每个参考系中都相同；因子 $\\gamma$ 使 $p$ 在 $v \\to c$ 时无限增大，所以有限的力不能把物体加速到光速。低速时 $\\gamma \\approx 1$，$p \\approx mv$。

与牛顿值的比就是 $\\frac{p}{mv} = \\gamma$：速度为 $0.6c$ 时动量是 $mv$ 的 $1.25$ 倍；$0.99c$ 时约为 $7.1$ 倍。

> **注意。** 用静质量 $m$，只乘一次 $\\gamma$；不要把 $\\gamma m$ 当作新的质量再乘一次。`,
  ),
  generate(rng) {
    const [kind, beta, ratio] = rng.cycle(momentumCases);
    const g = gammaOf(beta);
    const m = kind === "e" ? me : mp;
    const massTex = kind === "e" ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}";
    if (ratio)
      return ask(
        t(
          `${particleName(kind).en} moves at $${beta}c$. By what factor is its momentum larger than Newton's $mv$?`,
          `${particleName(kind)["zh-CN"]}以 $${beta}c$ 运动。它的动量是牛顿力学 $mv$ 的多少倍？`,
        ),
        g,
        "",
        [
          slip(1 / Math.sqrt(1 - beta), t("Square $\\beta$ inside the root.", "根号内的 $\\beta$ 要平方。")),
          slip(g * g, t("The factor is $\\gamma$, not $\\gamma^{2}$.", "倍数是 $\\gamma$，不是 $\\gamma^{2}$。")),
        ],
        t(
          `$p = \\gamma mv$, so $\\frac{p}{mv} = \\gamma$, whatever the particle.

$$\\gamma = \\frac{1}{\\sqrt{1 - ${beta}^{2}}} \\approx ${s(g)}.$$

**Check.** The ratio exceeds 1 and does not depend on the mass. ✓`,
          `$p = \\gamma mv$，所以 $\\frac{p}{mv} = \\gamma$，与粒子种类无关。

$$\\gamma = \\frac{1}{\\sqrt{1 - ${beta}^{2}}} \\approx ${s(g)}.$$

**检验。** 倍数大于 1，且与质量无关。✓`,
        ),
      );
    const p = g * m * beta * c;
    return ask(
      t(
        `${particleName(kind).en} (mass $${massTex}\\ \\mathrm{kg}$) moves at $${beta}c$. What is its momentum? (Take $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `${particleName(kind)["zh-CN"]}（质量 $${massTex}\\ \\mathrm{kg}$）以 $${beta}c$ 运动。它的动量是多少？（取 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      p,
      "kg·m/s",
      [
        slip(m * beta * c, t("Near $c$, multiply Newton's $mv$ by $\\gamma$.", "接近光速时，要把牛顿的 $mv$ 乘以 $\\gamma$。")),
        slip(g * g * m * beta * c, t("Multiply by $\\gamma$ only once.", "只乘一次 $\\gamma$。")),
      ],
      t(
        `$\\gamma = \\frac{1}{\\sqrt{1 - ${beta}^{2}}} \\approx ${s(g, 4)}$ and $v = ${beta} \\times 3.0 \\times 10^{8} = ${s(beta * c)}\\ \\mathrm{m/s}$.

$$p = \\gamma mv = ${s(g, 4)} \\times ${massTex} \\times ${s(beta * c)} \\approx ${sq(p, "kg·m/s")}.$$

**Check.** It is $\\gamma \\approx ${s(g)}$ times Newton's $mv = ${s(m * beta * c)}\\ \\mathrm{kg \\cdot m/s}$. ✓`,
        `$\\gamma = \\frac{1}{\\sqrt{1 - ${beta}^{2}}} \\approx ${s(g, 4)}$，$v = ${beta} \\times 3.0 \\times 10^{8} = ${s(beta * c)}\\ \\mathrm{m/s}$。

$$p = \\gamma mv = ${s(g, 4)} \\times ${massTex} \\times ${s(beta * c)} \\approx ${sq(p, "kg·m/s")}.$$

**检验。** 它是牛顿值 $mv = ${s(m * beta * c)}\\ \\mathrm{kg \\cdot m/s}$ 的 $\\gamma \\approx ${s(g)}$ 倍。✓`,
      ),
    );
  },
};

/** EnergyCase is a particle with a known speed (E or K asked), or with a known kinetic energy in MeV (its speed asked). */
type EnergyCase =
  | { readonly kind: "speed"; readonly who: "e" | "p"; readonly beta: number; readonly ask: "E" | "K" }
  | { readonly kind: "kinetic"; readonly who: "e" | "p"; readonly K: number };

const energyCases: readonly EnergyCase[] = [
  { kind: "speed", who: "e", beta: 0.6, ask: "K" },
  { kind: "kinetic", who: "e", K: 1 },
  { kind: "speed", who: "p", beta: 0.8, ask: "E" },
  { kind: "kinetic", who: "p", K: 500 },
  { kind: "speed", who: "e", beta: 0.99, ask: "E" },
  { kind: "kinetic", who: "e", K: 0.2 },
  { kind: "speed", who: "p", beta: 0.6, ask: "K" },
  { kind: "kinetic", who: "p", K: 2000 },
  { kind: "speed", who: "e", beta: 0.9, ask: "K" },
  { kind: "kinetic", who: "e", K: 5 },
  { kind: "speed", who: "p", beta: 0.95, ask: "K" },
  { kind: "kinetic", who: "p", K: 100 },
];

const totalEnergy: KnowledgePointDef = {
  id: "total-and-kinetic-energy",
  title: t("Total and kinetic energy", "总能量与动能"),
  explanation: t(
    `A body of mass $m$ moving at speed $v$ has **total energy** and **kinetic energy**

$$E = \\gamma mc^{2},\\qquad K = E - mc^{2} = (\\gamma - 1)mc^{2},$$

where $mc^{2}$ is its **rest energy**. In particle physics energies are in MeV: an electron's rest energy is $0.511\\ \\mathrm{MeV}$ and a proton's $938\\ \\mathrm{MeV}$. At low speeds $(\\gamma - 1)mc^{2} \\approx \\frac{1}{2}mv^{2}$.

From a kinetic energy, find the speed by $\\gamma = 1 + \\frac{K}{mc^{2}}$, then $\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}}$.

> **Watch out.** $\\frac{1}{2}mv^{2}$ fails near $c$: for an electron at $0.9c$ it gives less than half of the true $K$.`,
    `质量为 $m$、速度为 $v$ 的物体，其**总能量**和**动能**为

$$E = \\gamma mc^{2},\\qquad K = E - mc^{2} = (\\gamma - 1)mc^{2},$$

其中 $mc^{2}$ 是它的**静能**。粒子物理中能量常用 MeV：电子的静能为 $0.511\\ \\mathrm{MeV}$，质子的为 $938\\ \\mathrm{MeV}$。低速时 $(\\gamma - 1)mc^{2} \\approx \\frac{1}{2}mv^{2}$。

已知动能求速度：$\\gamma = 1 + \\frac{K}{mc^{2}}$，再求 $\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}}$。

> **注意。** 接近光速时 $\\frac{1}{2}mv^{2}$ 不再适用：对 $0.9c$ 的电子，它给出的值不到真实 $K$ 的一半。`,
  ),
  generate(rng) {
    const f = rng.cycle(energyCases);
    const rest = f.who === "e" ? meMeV : mpMeV;
    const restText = t(` (Take its rest energy as $${rest}\\ \\mathrm{MeV}$.)`, `（取其静能为 $${rest}\\ \\mathrm{MeV}$。）`);
    if (f.kind === "speed") {
      const g = gammaOf(f.beta);
      const E = g * rest;
      const K = E - rest;
      const wantE = f.ask === "E";
      return ask(
        t(
          `${particleName(f.who).en} moves at $${f.beta}c$. What is its ${wantE ? "total energy" : "kinetic energy"}?${restText.en}`,
          `${particleName(f.who)["zh-CN"]}以 $${f.beta}c$ 运动。它的${wantE ? "总能量" : "动能"}是多少？${restText["zh-CN"]}`,
        ),
        wantE ? E : K,
        "MeV",
        [
          wantE
            ? slip(K, t("That is the kinetic energy; the total includes the rest energy.", "那是动能；总能量还包括静能。"))
            : slip(E, t("That is the total energy; subtract the rest energy.", "那是总能量；要减去静能。")),
          slip(
            0.5 * rest * f.beta * f.beta,
            t(
              "$\\frac{1}{2}mv^{2}$ fails near $c$; use $(\\gamma - 1)mc^{2}$.",
              "接近光速时 $\\frac{1}{2}mv^{2}$ 不适用；要用 $(\\gamma - 1)mc^{2}$。",
            ),
          ),
        ],
        t(
          `$\\gamma = \\frac{1}{\\sqrt{1 - ${f.beta}^{2}}} \\approx ${s(g, 4)}$, so $E = \\gamma mc^{2} = ${s(g, 4)} \\times ${rest} \\approx ${s(E)}\\ \\mathrm{MeV}$${
            wantE
              ? "."
              : ` and

$$K = E - mc^{2} = ${s(E, 4)} - ${rest} \\approx ${sq(K, "MeV")}.$$`
          }

**Check.** ${wantE ? `$E$ exceeds the rest energy $${rest}\\ \\mathrm{MeV}$ by the kinetic energy $${s(K)}\\ \\mathrm{MeV}$.` : `Newton's $\\frac{1}{2}mv^{2}$ would give only $${s(0.5 * rest * f.beta * f.beta)}\\ \\mathrm{MeV}$, less than the true value.`} ✓`,
          `$\\gamma = \\frac{1}{\\sqrt{1 - ${f.beta}^{2}}} \\approx ${s(g, 4)}$，所以 $E = \\gamma mc^{2} = ${s(g, 4)} \\times ${rest} \\approx ${s(E)}\\ \\mathrm{MeV}$${
            wantE
              ? "。"
              : `，

$$K = E - mc^{2} = ${s(E, 4)} - ${rest} \\approx ${sq(K, "MeV")}.$$`
          }

**检验。** ${wantE ? `$E$ 比静能 $${rest}\\ \\mathrm{MeV}$ 多出动能 $${s(K)}\\ \\mathrm{MeV}$。` : `牛顿的 $\\frac{1}{2}mv^{2}$ 只给出 $${s(0.5 * rest * f.beta * f.beta)}\\ \\mathrm{MeV}$，比真实值小。`}✓`,
        ),
      );
    }
    const g = 1 + f.K / rest;
    const beta = Math.sqrt(1 - 1 / (g * g));
    return ask(
      t(
        `${particleName(f.who).en} has kinetic energy $${f.K}\\ \\mathrm{MeV}$. What is its speed, as a fraction of $c$?${restText.en}`,
        `${particleName(f.who)["zh-CN"]}的动能为 $${f.K}\\ \\mathrm{MeV}$。它的速度是多少（以 $c$ 为单位）？${restText["zh-CN"]}`,
      ),
      beta,
      "",
      [
        ...(f.K > rest * 1.05
          ? [
              slip(
                Math.sqrt(1 - 1 / (f.K / rest) ** 2),
                t(
                  "$\\gamma = 1 + \\frac{K}{mc^{2}}$: the total energy includes the rest energy.",
                  "$\\gamma = 1 + \\frac{K}{mc^{2}}$：总能量包括静能。",
                ),
              ),
            ]
          : []),
        ...(Math.sqrt((2 * f.K) / rest) < 5
          ? [
              slip(
                Math.sqrt((2 * f.K) / rest),
                t("$K = \\frac{1}{2}mv^{2}$ fails at these energies.", "在这样的能量下 $K = \\frac{1}{2}mv^{2}$ 不适用。"),
              ),
            ]
          : []),
      ],
      t(
        `$\\gamma = 1 + \\frac{K}{mc^{2}} = 1 + \\frac{${f.K}}{${rest}} \\approx ${s(g, 4)}$.

$$\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}} = \\sqrt{1 - \\frac{1}{${s(g, 4)}^{2}}} \\approx ${s(beta)}.$$

**Check.** The speed is below $c$${(2 * f.K) / rest > 1 ? `, though $\\frac{1}{2}mv^{2}$ would have given more than $c$` : ""}. ✓`,
        `$\\gamma = 1 + \\frac{K}{mc^{2}} = 1 + \\frac{${f.K}}{${rest}} \\approx ${s(g, 4)}$。

$$\\beta = \\sqrt{1 - \\frac{1}{\\gamma^{2}}} = \\sqrt{1 - \\frac{1}{${s(g, 4)}^{2}}} \\approx ${s(beta)}.$$

**检验。** 速度小于 $c$${(2 * f.K) / rest > 1 ? "，而用 $\\frac{1}{2}mv^{2}$ 会得到超过 $c$ 的结果" : ""}。✓`,
      ),
    );
  },
};

/** RelationCase gives two of E, pc and mc² in MeV and asks the third (or the kinetic energy). */
type RelationCase =
  | { readonly given: "pc-m"; readonly pc: number; readonly m: number; readonly ask: "E" | "K" }
  | { readonly given: "K-m"; readonly K: number; readonly m: number }
  | { readonly given: "E-pc"; readonly E: number; readonly pc: number };

const relationCases: readonly RelationCase[] = [
  { given: "pc-m", pc: 1, m: meMeV, ask: "E" },
  { given: "K-m", K: 1, m: meMeV },
  { given: "E-pc", E: 1250, pc: 750 },
  { given: "pc-m", pc: 500, m: mpMeV, ask: "K" },
  { given: "K-m", K: 200, m: mpMeV },
  { given: "E-pc", E: 5, pc: 4 },
  { given: "pc-m", pc: 2000, m: mpMeV, ask: "E" },
  { given: "K-m", K: 10, m: meMeV },
  { given: "E-pc", E: 300, pc: 250 },
  { given: "pc-m", pc: 105.7, m: 105.7, ask: "K" },
  { given: "K-m", K: 50, m: 139.6 },
  { given: "E-pc", E: 2, pc: 1.2 },
];

const energyMomentum: KnowledgePointDef = {
  id: "energy-momentum-relation",
  title: t("The energy–momentum relation", "能量–动量关系"),
  explanation: t(
    `Eliminating the speed from $E = \\gamma mc^{2}$ and $p = \\gamma mv$ gives

$$E^{2} = (pc)^{2} + (mc^{2})^{2}.$$

With energies in MeV, $pc$ is in MeV too, and momentum is quoted in MeV/c. The relation is a right triangle: $mc^{2}$ and $pc$ are the legs and $E$ the hypotenuse.

- A massless particle such as a photon has $E = pc$.
- From $K$: $E = K + mc^{2}$, then $pc = \\sqrt{E^{2} - (mc^{2})^{2}}$.
- From $E$ and $pc$, the mass follows: $mc^{2} = \\sqrt{E^{2} - (pc)^{2}}$; this is how unknown particles are identified.

> **Watch out.** Add the squares, not the energies: $E \\ne pc + mc^{2}$.`,
    `由 $E = \\gamma mc^{2}$ 和 $p = \\gamma mv$ 消去速度，得

$$E^{2} = (pc)^{2} + (mc^{2})^{2}.$$

能量用 MeV 时，$pc$ 也以 MeV 为单位，动量常写作 MeV/c。这一关系是一个直角三角形：$mc^{2}$ 和 $pc$ 是两条直角边，$E$ 是斜边。

- 光子等无质量粒子有 $E = pc$。
- 已知 $K$：$E = K + mc^{2}$，再求 $pc = \\sqrt{E^{2} - (mc^{2})^{2}}$。
- 已知 $E$ 和 $pc$，可得质量 $mc^{2} = \\sqrt{E^{2} - (pc)^{2}}$；未知粒子就是这样鉴别的。

> **注意。** 是平方相加，不是能量相加：$E \\ne pc + mc^{2}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(relationCases);
    if (f.given === "pc-m") {
      const E = Math.sqrt(f.pc * f.pc + f.m * f.m);
      const K = E - f.m;
      const wantE = f.ask === "E";
      return ask(
        t(
          `A particle of rest energy $${f.m}\\ \\mathrm{MeV}$ has momentum $${f.pc}\\ \\mathrm{MeV}/c$. What is its ${wantE ? "total energy" : "kinetic energy"}?`,
          `静能为 $${f.m}\\ \\mathrm{MeV}$ 的粒子动量为 $${f.pc}\\ \\mathrm{MeV}/c$。它的${wantE ? "总能量" : "动能"}是多少？`,
        ),
        wantE ? E : K,
        "MeV",
        [
          slip(
            wantE ? f.pc + f.m : f.pc,
            t("Add the squares: $E^{2} = (pc)^{2} + (mc^{2})^{2}$.", "要平方相加：$E^{2} = (pc)^{2} + (mc^{2})^{2}$。"),
          ),
          wantE
            ? slip(K, t("That is the kinetic energy; the total includes the rest energy.", "那是动能；总能量包括静能。"))
            : slip(E, t("That is the total energy; subtract the rest energy.", "那是总能量；要减去静能。")),
        ],
        t(
          `$$E = \\sqrt{(pc)^{2} + (mc^{2})^{2}} = \\sqrt{${f.pc}^{2} + ${f.m}^{2}} \\approx ${s(E, 4)}\\ \\mathrm{MeV}.$$

${
  wantE
    ? ""
    : `$K = E - mc^{2} = ${s(E, 4)} - ${f.m} \\approx ${sq(K, "MeV")}$.

`
}**Check.** $E$ is larger than both $pc$ and $mc^{2}$ but less than their sum. ✓`,
          `$$E = \\sqrt{(pc)^{2} + (mc^{2})^{2}} = \\sqrt{${f.pc}^{2} + ${f.m}^{2}} \\approx ${s(E, 4)}\\ \\mathrm{MeV}.$$

${
  wantE
    ? ""
    : `$K = E - mc^{2} = ${s(E, 4)} - ${f.m} \\approx ${sq(K, "MeV")}$。

`
}**检验。** $E$ 比 $pc$ 和 $mc^{2}$ 都大，但小于两者之和。✓`,
        ),
      );
    }
    if (f.given === "K-m") {
      const E = f.K + f.m;
      const pc = Math.sqrt(E * E - f.m * f.m);
      return ask(
        t(
          `A particle of rest energy $${f.m}\\ \\mathrm{MeV}$ has kinetic energy $${f.K}\\ \\mathrm{MeV}$. What is $pc$, in MeV?`,
          `静能为 $${f.m}\\ \\mathrm{MeV}$ 的粒子动能为 $${f.K}\\ \\mathrm{MeV}$。$pc$ 是多少（MeV）？`,
        ),
        pc,
        "MeV",
        [
          slip(
            Math.sqrt(E * E + f.m * f.m),
            t("$E$ is the hypotenuse: $(pc)^{2} = E^{2} - (mc^{2})^{2}$.", "$E$ 是斜边：$(pc)^{2} = E^{2} - (mc^{2})^{2}$。"),
          ),
          slip(
            Math.sqrt(2 * f.m * f.K),
            t("$p = \\sqrt{2mK}$ is Newton's; add the term $K^{2}$.", "$p = \\sqrt{2mK}$ 是牛顿力学的；还要加上 $K^{2}$ 项。"),
          ),
        ],
        t(
          `First $E = K + mc^{2} = ${f.K} + ${f.m} = ${s(E, 4)}\\ \\mathrm{MeV}$. Then

$$pc = \\sqrt{E^{2} - (mc^{2})^{2}} = \\sqrt{${s(E, 4)}^{2} - ${f.m}^{2}} \\approx ${sq(pc, "MeV")}.$$

**Check.** Equivalently $(pc)^{2} = K^{2} + 2Kmc^{2}$, which at low $K$ becomes Newton's $p^{2} = 2mK$. ✓`,
          `先求 $E = K + mc^{2} = ${f.K} + ${f.m} = ${s(E, 4)}\\ \\mathrm{MeV}$。再求

$$pc = \\sqrt{E^{2} - (mc^{2})^{2}} = \\sqrt{${s(E, 4)}^{2} - ${f.m}^{2}} \\approx ${sq(pc, "MeV")}.$$

**检验。** 等价地 $(pc)^{2} = K^{2} + 2Kmc^{2}$，$K$ 小时变为牛顿的 $p^{2} = 2mK$。✓`,
        ),
      );
    }
    const m = Math.sqrt(f.E * f.E - f.pc * f.pc);
    return ask(
      t(
        `A particle is measured to have total energy $${f.E}\\ \\mathrm{MeV}$ and momentum $${f.pc}\\ \\mathrm{MeV}/c$. What is its rest energy?`,
        `测得某粒子的总能量为 $${f.E}\\ \\mathrm{MeV}$，动量为 $${f.pc}\\ \\mathrm{MeV}/c$。它的静能是多少？`,
      ),
      m,
      "MeV",
      [
        slip(f.E - f.pc, t("Subtract the squares: $(mc^{2})^{2} = E^{2} - (pc)^{2}$.", "要平方相减：$(mc^{2})^{2} = E^{2} - (pc)^{2}$。")),
        slip(Math.sqrt(f.E * f.E + f.pc * f.pc), t("$E$ is the hypotenuse: subtract $(pc)^{2}$.", "$E$ 是斜边：要减去 $(pc)^{2}$。")),
      ],
      t(
        `$E$ is the hypotenuse of the triangle, so

$$mc^{2} = \\sqrt{E^{2} - (pc)^{2}} = \\sqrt{${f.E}^{2} - ${f.pc}^{2}} \\approx ${sq(m, "MeV")}.$$

**Check.** $\\sqrt{(${f.pc})^{2} + (${s(m, 4)})^{2}} \\approx ${f.E}$. ✓`,
        `$E$ 是三角形的斜边，所以

$$mc^{2} = \\sqrt{E^{2} - (pc)^{2}} = \\sqrt{${f.E}^{2} - ${f.pc}^{2}} \\approx ${sq(m, "MeV")}.$$

**检验。** $\\sqrt{(${f.pc})^{2} + (${s(m, 4)})^{2}} \\approx ${f.E}$。✓`,
      ),
    );
  },
};

/** relativisticEnergy teaches relativistic momentum, total and kinetic energy, and the energy–momentum relation. */
export const relativisticEnergy: TopicDef = {
  id: "relativistic-momentum-and-energy",
  title: t("Relativistic Momentum and Energy", "相对论动量与能量"),
  summary: t(
    "Find momentum p = γmv, total energy γmc² and kinetic energy (γ − 1)mc² in MeV, the speed from a kinetic energy, and use E² = (pc)² + (mc²)².",
    "求动量 p = γmv、总能量 γmc² 和动能 (γ − 1)mc²（以 MeV 为单位），由动能求速度，并使用 E² = (pc)² + (mc²)²。",
  ),
  strand: "modern",
  prerequisites: ["lorentz-transformations", "momentum", "kinetic-energy"],
  encompasses: [],
  intro: t(
    `Particle accelerators push protons to more than 0.99 times the speed of light, yet never to it: each extra push adds energy and momentum, but hardly any speed.

Newton's formulas for momentum and kinetic energy fail here. Their relativistic forms contain the factor γ, and the rest energy mc² appears as part of a body's energy.

In this lesson we calculate the momentum and energy of fast particles.`,
    `粒子加速器把质子加速到光速的 0.99 倍以上，却永远达不到光速：每次加速都增加了能量和动量，但速度几乎不再增加。

牛顿的动量和动能公式在这里失效。它们的相对论形式含有因子 γ，静能 mc² 成为物体能量的一部分。

这节课计算高速粒子的动量和能量。`,
  ),
  knowledgePoints: [relMomentum, totalEnergy, energyMomentum],
};

// ---------------------------------------------------------------- mass-energy in reactions and decays

/** decayCases are a decay written in both languages' symbols, the parent's rest energy and the products' rest energies in MeV. */
const decayCases: readonly (readonly [string, number, readonly number[]])[] = [
  ["\\pi^{+} \\to \\mu^{+} + \\nu_{\\mu}", 139.6, [105.7, 0]],
  ["K^{+} \\to \\pi^{+} + \\pi^{0}", 493.7, [139.6, 135.0]],
  ["\\Lambda^{0} \\to p + \\pi^{-}", 1115.7, [938.3, 139.6]],
  ["n \\to p + e^{-} + \\bar{\\nu}_{e}", 939.6, [938.3, 0.511, 0]],
  ["\\mu^{-} \\to e^{-} + \\bar{\\nu}_{e} + \\nu_{\\mu}", 105.7, [0.511, 0, 0]],
  ["\\pi^{0} \\to \\gamma + \\gamma", 135.0, [0, 0]],
  ["K^{0} \\to \\pi^{+} + \\pi^{-}", 497.6, [139.6, 139.6]],
  ["\\Sigma^{+} \\to p + \\pi^{0}", 1189.4, [938.3, 135.0]],
  ["\\Xi^{-} \\to \\Lambda^{0} + \\pi^{-}", 1321.7, [1115.7, 139.6]],
  ["\\Omega^{-} \\to \\Lambda^{0} + K^{-}", 1672.5, [1115.7, 493.7]],
  ["\\eta \\to \\gamma + \\gamma", 547.9, [0, 0]],
  ["\\tau^{-} \\to \\pi^{-} + \\nu_{\\tau}", 1776.9, [139.6, 0]],
];

const restTex = (ms: readonly number[]) => ms.map((m) => `${m}`).join(" + ");

const decayEnergy: KnowledgePointDef = {
  id: "energy-released-in-a-particle-decay",
  title: t("Energy released in a particle decay", "粒子衰变释放的能量"),
  explanation: t(
    `In a decay or reaction, total energy is conserved, rest energies included. The **Q value** is the rest energy that turns into kinetic energy:

$$Q = \\left(m_{\\text{initial}} - \\textstyle\\sum m_{\\text{final}}\\right)c^{2}.$$

With rest energies in MeV, just subtract: for $\\pi^{+} \\to \\mu^{+} + \\nu_{\\mu}$, $Q = 139.6 - 105.7 - 0 = 33.9\\ \\mathrm{MeV}$, shared as kinetic energy by the muon and the neutrino (whose mass is negligible). A particle at rest can decay only if $Q > 0$.

> **Watch out.** Photons and neutrinos have zero (or negligible) rest energy: they take kinetic energy but subtract nothing.`,
    `在衰变或反应中，总能量（包括静能）守恒。**Q 值**是转化为动能的静能：

$$Q = \\left(m_{\\text{初}} - \\textstyle\\sum m_{\\text{末}}\\right)c^{2}.$$

静能以 MeV 为单位时直接相减即可：对 $\\pi^{+} \\to \\mu^{+} + \\nu_{\\mu}$，$Q = 139.6 - 105.7 - 0 = 33.9\\ \\mathrm{MeV}$，由 μ 子和中微子（质量可忽略）分享为动能。静止的粒子只有在 $Q > 0$ 时才能衰变。

> **注意。** 光子和中微子的静能为零（或可忽略）：它们带走动能，但不需要减去任何静能。`,
  ),
  generate(rng) {
    const [eq, M, ms] = rng.cycle(decayCases);
    const sum = ms.reduce((a, b) => a + b, 0);
    const Q = M - sum;
    const massive = ms.filter((m) => m > 0);
    return ask(
      t(
        `In the decay $${eq}$ at rest, the rest energies are: parent $${M}\\ \\mathrm{MeV}$; products $${ms.map((m) => `${m}\\ \\mathrm{MeV}`).join(", ")}$. How much kinetic energy do the products share?`,
        `静止粒子发生衰变 $${eq}$，各静能为：母粒子 $${M}\\ \\mathrm{MeV}$；产物 $${ms.map((m) => `${m}\\ \\mathrm{MeV}`).join("$、$")}$。产物共分得多少动能？`,
      ),
      Q,
      "MeV",
      [
        ...(massive.length > 1
          ? [slip(M - (massive[0] ?? 0), t("Subtract the rest energies of all the products.", "要减去所有产物的静能。"))]
          : []),
        slip(M + sum, t("The kinetic energy is the rest energy lost: subtract the products'.", "动能来自减少的静能：要减去产物的静能。")),
        ...(sum === 0
          ? [slip(M / 2, t("That is each photon's share; the question asks for the total.", "那是每个光子的份额；题目问的是总量。"))]
          : []),
      ],
      t(
        `The rest energy lost becomes kinetic energy:

$$Q = ${M} - (${restTex(ms)}) \\approx ${sq(Q, "MeV")}.$$

**Check.** $Q > 0$, so the decay can happen at rest; ${sum === 0 ? "all the rest energy becomes the photons' energy." : "the products' rest energy plus $Q$ gives back the parent's."} ✓`,
        `减少的静能转化为动能：

$$Q = ${M} - (${restTex(ms)}) \\approx ${sq(Q, "MeV")}.$$

**检验。** $Q > 0$，所以静止时能发生衰变；${sum === 0 ? "全部静能都变成光子的能量。" : "产物的静能加上 $Q$ 等于母粒子的静能。"}✓`,
      ),
    );
  },
};

/** twoBodyCases are a decay at rest into two bodies, the rest energies in MeV (parent, first, second), and whether the first product's total energy or its kinetic energy is asked. */
const twoBodyCases: readonly (readonly [string, number, number, number, "E" | "K"])[] = [
  ["\\pi^{+} \\to \\mu^{+} + \\nu_{\\mu}", 139.6, 105.7, 0, "K"],
  ["\\pi^{0} \\to \\gamma + \\gamma", 135.0, 0, 0, "E"],
  ["K^{+} \\to \\mu^{+} + \\nu_{\\mu}", 493.7, 105.7, 0, "K"],
  ["\\Lambda^{0} \\to p + \\pi^{-}", 1115.7, 938.3, 139.6, "K"],
  ["K^{0} \\to \\pi^{+} + \\pi^{-}", 497.6, 139.6, 139.6, "K"],
  ["\\eta \\to \\gamma + \\gamma", 547.9, 0, 0, "E"],
  ["K^{+} \\to \\pi^{+} + \\pi^{0}", 493.7, 139.6, 135.0, "E"],
  ["\\pi^{+} \\to \\nu_{\\mu} + \\mu^{+}", 139.6, 0, 105.7, "E"],
  ["\\Sigma^{+} \\to p + \\pi^{0}", 1189.4, 938.3, 135.0, "K"],
  ["\\tau^{-} \\to \\pi^{-} + \\nu_{\\tau}", 1776.9, 139.6, 0, "E"],
  ["\\Lambda^{0} \\to \\pi^{-} + p", 1115.7, 139.6, 938.3, "K"],
  ["K^{+} \\to \\nu_{\\mu} + \\mu^{+}", 493.7, 0, 105.7, "E"],
];

const twoBody: KnowledgePointDef = {
  id: "two-body-decay-at-rest",
  title: t("Two-body decay at rest", "静止粒子的两体衰变"),
  explanation: t(
    `When a particle of rest energy $Mc^{2}$ at rest decays into **two** bodies, momentum conservation makes them fly apart with equal and opposite momenta, so each energy is fixed. Solving $E_1 + E_2 = Mc^{2}$ with $E_1^{2} - E_2^{2} = (m_1c^{2})^{2} - (m_2c^{2})^{2}$:

$$E_1 = \\frac{(Mc^{2})^{2} + (m_1c^{2})^{2} - (m_2c^{2})^{2}}{2Mc^{2}}.$$

The kinetic energy is $K_1 = E_1 - m_1c^{2}$. Two equal masses, or two photons, share the energy equally: in $\\pi^{0} \\to \\gamma\\gamma$ each photon has $67.5\\ \\mathrm{MeV}$. The lighter product takes the larger share of the kinetic energy.

> **Watch out.** Products share the momentum equally, not the kinetic energy.`,
    `静能为 $Mc^{2}$ 的静止粒子衰变为**两个**粒子时，由动量守恒，两者动量等大反向地飞开，所以各自的能量是确定的。由 $E_1 + E_2 = Mc^{2}$ 和 $E_1^{2} - E_2^{2} = (m_1c^{2})^{2} - (m_2c^{2})^{2}$ 解得

$$E_1 = \\frac{(Mc^{2})^{2} + (m_1c^{2})^{2} - (m_2c^{2})^{2}}{2Mc^{2}}.$$

动能为 $K_1 = E_1 - m_1c^{2}$。两个质量相等的产物，或两个光子，平分能量：$\\pi^{0} \\to \\gamma\\gamma$ 中每个光子能量为 $67.5\\ \\mathrm{MeV}$。较轻的产物分得较多的动能。

> **注意。** 两个产物平分的是动量的大小，不是动能。`,
  ),
  generate(rng) {
    const [eq, M, m1, m2, what] = rng.cycle(twoBodyCases);
    const E1 = (M * M + m1 * m1 - m2 * m2) / (2 * M);
    const K1 = E1 - m1;
    const name = (m: number) => (m === 0 ? t("massless", "无质量") : t(`$${m}\\ \\mathrm{MeV}$`, `$${m}\\ \\mathrm{MeV}$`));
    const wantE = what === "E";
    return ask(
      t(
        `A particle at rest decays as $${eq}$. The rest energies are $${M}\\ \\mathrm{MeV}$ for the parent, ${name(m1).en} for the first product and ${name(m2).en} for the second. What is the ${wantE ? "total energy" : "kinetic energy"} of the first product?`,
        `静止粒子按 $${eq}$ 衰变。母粒子静能为 $${M}\\ \\mathrm{MeV}$，第一个产物为${name(m1)["zh-CN"]}，第二个产物为${name(m2)["zh-CN"]}。第一个产物的${wantE ? "总能量" : "动能"}是多少？`,
      ),
      wantE ? E1 : K1,
      "MeV",
      [
        ...(m1 !== m2
          ? [
              slip(
                wantE ? M / 2 : (M - m1 - m2) / 2,
                t("The products share momentum equally, not energy.", "两个产物平分的是动量，不是能量。"),
              ),
            ]
          : []),
        ...(m1 !== 0
          ? [
              wantE
                ? slip(K1, t("That is the kinetic energy; add the rest energy for the total.", "那是动能；总能量还要加上静能。"))
                : slip(E1, t("That is the total energy; subtract the rest energy.", "那是总能量；要减去静能。")),
            ]
          : []),
        ...(m1 === m2 && m1 === 0 ? [slip(M, t("Two photons share the energy.", "两个光子平分能量。"))] : []),
      ],
      t(
        `Equal and opposite momenta give

$$E_1 = \\frac{(Mc^{2})^{2} + (m_1c^{2})^{2} - (m_2c^{2})^{2}}{2Mc^{2}} = \\frac{${M}^{2} + ${m1}^{2} - ${m2}^{2}}{2 \\times ${M}} \\approx ${s(E1, 4)}\\ \\mathrm{MeV}.$$

${
  wantE
    ? ""
    : `Its kinetic energy is $K_1 = E_1 - m_1c^{2} = ${s(E1, 4)} - ${m1} \\approx ${sq(K1, "MeV")}$.

`
}**Check.** The second product has $E_2 = ${s(M - E1, 4)}\\ \\mathrm{MeV}$, and $\\sqrt{E_1^{2} - (m_1c^{2})^{2}} \\approx \\sqrt{E_2^{2} - (m_2c^{2})^{2}} \\approx ${s(Math.sqrt(E1 * E1 - m1 * m1))}\\ \\mathrm{MeV}$: equal momenta. ✓`,
        `动量等大反向，给出

$$E_1 = \\frac{(Mc^{2})^{2} + (m_1c^{2})^{2} - (m_2c^{2})^{2}}{2Mc^{2}} = \\frac{${M}^{2} + ${m1}^{2} - ${m2}^{2}}{2 \\times ${M}} \\approx ${s(E1, 4)}\\ \\mathrm{MeV}.$$

${
  wantE
    ? ""
    : `它的动能为 $K_1 = E_1 - m_1c^{2} = ${s(E1, 4)} - ${m1} \\approx ${sq(K1, "MeV")}$。

`
}**检验。** 第二个产物 $E_2 = ${s(M - E1, 4)}\\ \\mathrm{MeV}$，$\\sqrt{E_1^{2} - (m_1c^{2})^{2}} \\approx \\sqrt{E_2^{2} - (m_2c^{2})^{2}} \\approx ${s(Math.sqrt(E1 * E1 - m1 * m1))}\\ \\mathrm{MeV}$：动量相等。✓`,
      ),
    );
  },
};

/** thresholdCases are a reaction on a target at rest: the beam's and the target's rest energies, the sum of the products' rest energies, in MeV. */
const thresholdCases: readonly (readonly [string, number, number, number])[] = [
  ["p + p \\to p + p + \\pi^{0}", 938.3, 938.3, 938.3 * 2 + 135.0],
  ["p + p \\to p + n + \\pi^{+}", 938.3, 938.3, 938.3 + 939.6 + 139.6],
  ["p + p \\to p + p + p + \\bar{p}", 938.3, 938.3, 4 * 938.3],
  ["\\pi^{-} + p \\to K^{0} + \\Lambda^{0}", 139.6, 938.3, 497.6 + 1115.7],
  ["\\gamma + e^{-} \\to e^{-} + e^{-} + e^{+}", 0, 0.511, 3 * 0.511],
  ["\\pi^{-} + p \\to n + \\eta", 139.6, 938.3, 939.6 + 547.9],
  ["\\gamma + p \\to p + \\pi^{0}", 0, 938.3, 938.3 + 135.0],
  ["p + p \\to p + p + \\eta", 938.3, 938.3, 938.3 * 2 + 547.9],
  ["e^{+} + e^{-} \\to \\mu^{+} + \\mu^{-}", 0.511, 0.511, 2 * 105.7],
  ["\\gamma + p \\to n + \\pi^{+}", 0, 938.3, 939.6 + 139.6],
  ["K^{-} + p \\to \\Omega^{-} + K^{+} + K^{0}", 493.7, 938.3, 1672.5 + 493.7 + 497.6],
  ["p + p \\to p + p + \\pi^{+} + \\pi^{-}", 938.3, 938.3, 938.3 * 2 + 2 * 139.6],
];

const threshold: KnowledgePointDef = {
  id: "threshold-energy",
  title: t("Threshold energy of a reaction", "反应的阈能"),
  explanation: t(
    `To **create** new particles, a beam must bring enough energy. When it hits a target at rest, momentum must be conserved, so the products cannot all be left at rest: some energy is always kinetic, and the beam needs more than just the extra rest energy.

The quantity $E^{2} - (pc)^{2}$ for the whole system is invariant, so it may be worked out in the lab and in the frame where the products are at rest at threshold. That gives the beam's **threshold kinetic energy**

$$K_{\\text{th}} = \\frac{(\\sum m_f c^{2})^{2} - (m_b c^{2} + m_t c^{2})^{2}}{2m_t c^{2}},$$

with $m_b$ the beam, $m_t$ the target and $\\sum m_f$ all the products. For $p + p \\to p + p + \\pi^{0}$ it is about $280\\ \\mathrm{MeV}$, though the pion's rest energy is only $135\\ \\mathrm{MeV}$.

> **Watch out.** The threshold is not the Q value: a fixed target always needs more, because the products must keep the momentum.`,
    `要**产生**新粒子，入射粒子必须带来足够的能量。打在静止靶上时，动量必须守恒，所以产物不能全部静止：总有一部分能量是动能，入射粒子需要的能量比新增的静能多。

整个系统的 $E^{2} - (pc)^{2}$ 是不变量，可以分别在实验室系和阈值时产物静止的参考系中计算。由此得入射粒子的**阈动能**

$$K_{\\text{th}} = \\frac{(\\sum m_f c^{2})^{2} - (m_b c^{2} + m_t c^{2})^{2}}{2m_t c^{2}},$$

其中 $m_b$ 为入射粒子，$m_t$ 为靶粒子，$\\sum m_f$ 为全部产物。对 $p + p \\to p + p + \\pi^{0}$，它约为 $280\\ \\mathrm{MeV}$，尽管 π 介子的静能只有 $135\\ \\mathrm{MeV}$。

> **注意。** 阈能不是 Q 值：打静止靶总是需要更多能量，因为产物必须带走动量。`,
  ),
  generate(rng) {
    const [eq, mb, mt, mf] = rng.cycle(thresholdCases);
    const K = (mf * mf - (mb + mt) ** 2) / (2 * mt);
    return ask(
      t(
        `For the reaction $${eq}$, the first particle is the beam and the second a target at rest. The rest energies are: beam $${mb}\\ \\mathrm{MeV}$, target $${mt}\\ \\mathrm{MeV}$, products together $${s(mf, 5)}\\ \\mathrm{MeV}$. What is the threshold kinetic energy of the beam?`,
        `对反应 $${eq}$，第一个粒子是入射粒子，第二个是静止的靶。静能为：入射粒子 $${mb}\\ \\mathrm{MeV}$，靶 $${mt}\\ \\mathrm{MeV}$，产物合计 $${s(mf, 5)}\\ \\mathrm{MeV}$。入射粒子的阈动能是多少？`,
      ),
      K,
      "MeV",
      [
        slip(
          mf - mb - mt,
          t("That is only the extra rest energy; the products must also keep the momentum.", "那只是新增的静能；产物还必须带走动量。"),
        ),
        ...(mb > 0 && mb !== mt
          ? [slip((mf * mf - (mb + mt) ** 2) / (2 * mb), t("Divide by twice the target's rest energy.", "要除以靶粒子静能的两倍。"))]
          : []),
      ],
      t(
        `With $\\sum m_f c^{2} = ${s(mf, 5)}\\ \\mathrm{MeV}$ and $m_b c^{2} + m_t c^{2} = ${s(mb + mt, 5)}\\ \\mathrm{MeV}$:

$$K_{\\text{th}} = \\frac{${s(mf, 5)}^{2} - ${s(mb + mt, 5)}^{2}}{2 \\times ${mt}} \\approx ${sq(K, "MeV")}.$$

**Check.** It exceeds the extra rest energy, $${s(mf - mb - mt)}\\ \\mathrm{MeV}$, as it must on a fixed target. ✓`,
        `$\\sum m_f c^{2} = ${s(mf, 5)}\\ \\mathrm{MeV}$，$m_b c^{2} + m_t c^{2} = ${s(mb + mt, 5)}\\ \\mathrm{MeV}$：

$$K_{\\text{th}} = \\frac{${s(mf, 5)}^{2} - ${s(mb + mt, 5)}^{2}}{2 \\times ${mt}} \\approx ${sq(K, "MeV")}.$$

**检验。** 它大于新增的静能 $${s(mf - mb - mt)}\\ \\mathrm{MeV}$，打静止靶时必然如此。✓`,
      ),
    );
  },
};

/** massEnergyReactions teaches Q values, two-body decays and threshold energies. */
export const massEnergyReactions: TopicDef = {
  id: "mass-energy-in-reactions-and-decays",
  title: t("Mass and Energy in Reactions and Decays", "反应与衰变中的质量和能量"),
  summary: t(
    "Find the energy released when a particle decays, the energies of the two products of a decay at rest, and the threshold energy for creating particles on a fixed target.",
    "求粒子衰变释放的能量、静止粒子两体衰变中产物的能量，以及打静止靶产生粒子的阈能。",
  ),
  strand: "modern",
  prerequisites: ["relativistic-momentum-and-energy", "nuclear-binding-energy"],
  encompasses: [],
  intro: t(
    `A neutral pion lives for a hundred millionth of a microsecond and then vanishes into two flashes of gamma rays: all of its mass becomes energy. In accelerators the opposite happens, and energy becomes new particles.

Rest energies in MeV make the accounting simple, but momentum must balance too, and that sets how the energy is shared and how much a beam needs.

In this lesson we balance energy and momentum in particle decays and reactions.`,
    `中性 π 介子只存在约一亿分之一微秒，就化为两道 γ 射线：它的全部质量都变成了能量。加速器中发生的则相反，能量变成新的粒子。

用 MeV 表示静能使计算很简单，但动量也必须守恒，它决定了能量如何分配以及入射粒子需要多少能量。

这节课在粒子衰变和反应中平衡能量与动量。`,
  ),
  knowledgePoints: [decayEnergy, twoBody, threshold],
};

// ---------------------------------------------------------------- Compton scattering

/** lambdaC is the electron's Compton wavelength h/(mₑc) in pm. */
const lambdaC = (h / (me * c)) * 1e12;
/** rad converts degrees to radians. */
const rad = (deg: number) => (deg * Math.PI) / 180;
const comptonConsts = t(
  " (Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)",
  "（取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）",
);

/** r2 rounds a coordinate of a drawing to hundredths. */
const r2 = (x: number) => Math.round(x * 100) / 100;

/**
 * photonPath draws a photon as a wave from a point in a direction (degrees counterclockwise from the right, y up), of
 * the given length, wavelength and amplitude in drawing units, ending in an arrowhead.
 */
function photonPath(x0: number, y0: number, angle: number, length: number, wavelength: number, cls: string): string {
  const [dx, dy] = [Math.cos(rad(angle)), -Math.sin(rad(angle))];
  const [nx, ny] = [-dy, dx];
  const wave = length - 12;
  const points: string[] = [];
  for (let s = 0; s <= wave; s += 1) {
    const a = 5 * Math.sin((2 * Math.PI * s) / wavelength);
    points.push(`${r2(x0 + dx * s + nx * a)},${r2(y0 + dy * s + ny * a)}`);
  }
  const tip: [number, number] = [x0 + dx * length, y0 + dy * length];
  const back: [number, number] = [tip[0] - dx * 9, tip[1] - dy * 9];
  const head = [tip, [back[0] + nx * 4, back[1] + ny * 4], [back[0] - nx * 4, back[1] - ny * 4]].map(
    ([x, y]) => `${r2(x ?? 0)},${r2(y ?? 0)}`,
  );
  return `<g class="${cls}"><polyline points="${points.join(" ")}"/><line x1="${points.at(-1)?.split(",")[0]}" y1="${points.at(-1)?.split(",")[1]}" x2="${r2(back[0])}" y2="${r2(back[1])}"/><polygon points="${head.join(" ")}" fill="currentColor" stroke="none"/></g>`;
}

/**
 * comptonFigure draws Compton scattering: a photon of wavelength λ strikes an electron at rest, leaves at θ = 55° with a
 * visibly longer wavelength λ′, and the electron recoils below the axis at φ ≈ 62°, the angle momentum gives when the
 * shift is small.
 */
const comptonFigure: Figure = fig(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${photonPath(25, 110, 0, 117, 14, "accent")}<line x1="160" y1="110" x2="275" y2="110" stroke-dasharray="4 4"/>${photonPath(150 + 8 * Math.cos(rad(55)), 110 - 8 * Math.sin(rad(55)), 55, 112, 20, "result")}<g class="action" stroke-width="2"><line x1="150" y1="110" x2="${r2(150 + 56 * Math.cos(rad(62)))}" y2="${r2(110 + 56 * Math.sin(rad(62)))}"/><polygon points="${r2(150 + 65 * Math.cos(rad(62)))},${r2(110 + 65 * Math.sin(rad(62)))} ${r2(150 + 56 * Math.cos(rad(62)) - 4 * Math.sin(rad(62)))},${r2(110 + 56 * Math.sin(rad(62)) + 4 * Math.cos(rad(62)))} ${r2(150 + 56 * Math.cos(rad(62)) + 4 * Math.sin(rad(62)))},${r2(110 + 56 * Math.sin(rad(62)) - 4 * Math.cos(rad(62)))}" fill="currentColor" stroke="none"/></g><path d="M 186 110 A 36 36 0 0 0 ${r2(150 + 36 * Math.cos(rad(55)))} ${r2(110 - 36 * Math.sin(rad(55)))}"/><path d="M 178 110 A 28 28 0 0 1 ${r2(150 + 28 * Math.cos(rad(62)))} ${r2(110 + 28 * Math.sin(rad(62)))}"/><circle cx="150" cy="110" r="4" fill="currentColor" stroke="none"/><g stroke="none" fill="currentColor" font-style="italic"><text x="75" y="96">λ</text><text x="${r2(150 + 70 * Math.cos(rad(55)) - 16 * Math.sin(rad(55)))}" y="${r2(110 - 70 * Math.sin(rad(55)) - 16 * Math.cos(rad(55)))}">λ′</text><text x="${r2(150 + 47 * Math.cos(rad(27)))}" y="${r2(110 - 47 * Math.sin(rad(27)) + 4)}">θ</text><text x="${r2(150 + 40 * Math.cos(rad(31)))}" y="${r2(110 + 40 * Math.sin(rad(31)) + 5)}">φ</text></g><text x="134" y="128" stroke="none" fill="currentColor">e⁻</text></svg>`,
  "Compton scattering: a photon of wavelength λ comes in from the left and strikes an electron e⁻ at rest. The photon leaves at the scattering angle θ above its first direction with a longer wavelength λ′, and the electron recoils at an angle φ below it.",
  "康普顿散射：波长为 λ 的光子从左方射来，撞上静止的电子 e⁻。光子以散射角 θ 偏离原方向向上射出，波长变长为 λ′；电子以角 φ 向下反冲。",
);

/** shiftCases are an incident wavelength in pm (0: only the shift asked) and a scattering angle in degrees. */
const comptonShiftCases: readonly (readonly [number, number])[] = [
  [0, 90],
  [71, 90],
  [0, 180],
  [0, 60],
  [20, 180],
  [0, 45],
  [5, 120],
  [0, 30],
  [71, 135],
  [0, 150],
  [10, 60],
  [0, 120],
];

const comptonShift: KnowledgePointDef = {
  id: "compton-shift",
  title: t("The Compton shift", "康普顿位移"),
  figures: [comptonFigure],
  explanation: t(
    `When an X-ray photon scatters off a free electron, it gives the electron some energy and momentum, so it leaves with a **longer** wavelength.

{{figure 0}}

Conservation of relativistic energy and momentum gives the **Compton shift**

$$\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta),$$

where $\\theta$ is the photon's scattering angle. The constant $\\frac{h}{m_e c} \\approx 2.43\\ \\mathrm{pm}$ is the electron's **Compton wavelength**. The shift does not depend on the incident wavelength: it is $0$ straight ahead, $2.43\\ \\mathrm{pm}$ at $90^{\\circ}$, and the largest, $4.85\\ \\mathrm{pm}$, straight back.

> **Watch out.** The shift is tiny, so it shows only for short wavelengths such as X-rays; for visible light it is lost.`,
    `X 射线光子被自由电子散射时，把一部分能量和动量交给电子，所以离开时波长**变长**。

{{figure 0}}

由相对论能量和动量守恒得**康普顿位移**

$$\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta),$$

其中 $\\theta$ 是光子的散射角。常量 $\\frac{h}{m_e c} \\approx 2.43\\ \\mathrm{pm}$ 是电子的**康普顿波长**。位移与入射波长无关：正前方为 $0$，$90^{\\circ}$ 时为 $2.43\\ \\mathrm{pm}$，正后方最大，为 $4.85\\ \\mathrm{pm}$。

> **注意。** 位移很小，所以只在 X 射线等短波长时才明显；对可见光它可以忽略。`,
  ),
  generate(rng) {
    const [l0, th] = rng.cycle(comptonShiftCases);
    const dl = lambdaC * (1 - Math.cos(rad(th)));
    const shared = t(
      `The Compton wavelength is $\\frac{h}{m_e c} = \\frac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 3.0 \\times 10^{8}} \\approx ${s(lambdaC)}\\ \\mathrm{pm}$, and $1 - \\cos ${th}^{\\circ} = ${s(1 - Math.cos(rad(th)), 4)}$.`,
      `康普顿波长 $\\frac{h}{m_e c} = \\frac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 3.0 \\times 10^{8}} \\approx ${s(lambdaC)}\\ \\mathrm{pm}$，$1 - \\cos ${th}^{\\circ} = ${s(1 - Math.cos(rad(th)), 4)}$。`,
    );
    const mistakes = [
      ...(th !== 90 ? [slip(lambdaC * Math.cos(rad(th)) + l0, t("The factor is $1 - \\cos\\theta$.", "因子是 $1 - \\cos\\theta$。"))] : []),
      slip(
        lambdaC * (1 - Math.sin(rad(th))) + l0,
        t("The factor is $1 - \\cos\\theta$, with the scattering angle.", "因子是 $1 - \\cos\\theta$，θ 为散射角。"),
      ),
    ];
    if (l0 === 0)
      return ask(
        t(
          `X-rays are scattered by free electrons through $${th}^{\\circ}$. What is the Compton shift in wavelength?${comptonConsts.en}`,
          `X 射线被自由电子散射，散射角为 $${th}^{\\circ}$。康普顿位移是多少？${comptonConsts["zh-CN"]}`,
        ),
        dl,
        "pm",
        mistakes,
        t(
          `${shared.en}

$$\\Delta\\lambda = ${s(lambdaC)} \\times ${s(1 - Math.cos(rad(th)), 4)} \\approx ${sq(dl, "pm")}.$$

**Check.** The shift lies between $0$ and $2 \\times ${s(lambdaC)} = ${s(2 * lambdaC)}\\ \\mathrm{pm}$. ✓`,
          `${shared["zh-CN"]}

$$\\Delta\\lambda = ${s(lambdaC)} \\times ${s(1 - Math.cos(rad(th)), 4)} \\approx ${sq(dl, "pm")}.$$

**检验。** 位移在 $0$ 与 $2 \\times ${s(lambdaC)} = ${s(2 * lambdaC)}\\ \\mathrm{pm}$ 之间。✓`,
        ),
      );
    return ask(
      t(
        `X-rays of wavelength $${l0}\\ \\mathrm{pm}$ are scattered by free electrons through $${th}^{\\circ}$. What is the wavelength of the scattered X-rays?${comptonConsts.en}`,
        `波长为 $${l0}\\ \\mathrm{pm}$ 的 X 射线被自由电子散射，散射角为 $${th}^{\\circ}$。散射 X 射线的波长是多少？${comptonConsts["zh-CN"]}`,
      ),
      l0 + dl,
      "pm",
      [
        ...mistakes,
        slip(l0 - dl, t("The scattered photon has less energy, so a longer wavelength.", "散射光子能量减少，所以波长变长。")),
        slip(dl, t("That is the shift; add it to the incident wavelength.", "那是位移；要加上入射波长。")),
      ],
      t(
        `${shared.en} The shift is $\\Delta\\lambda \\approx ${s(dl)}\\ \\mathrm{pm}$, so

$$\\lambda' = \\lambda + \\Delta\\lambda = ${l0} + ${s(dl)} \\approx ${sq(l0 + dl, "pm")}.$$

**Check.** Longer than the incident wavelength, as the photon has lost energy. ✓`,
        `${shared["zh-CN"]}位移 $\\Delta\\lambda \\approx ${s(dl)}\\ \\mathrm{pm}$，所以

$$\\lambda' = \\lambda + \\Delta\\lambda = ${l0} + ${s(dl)} \\approx ${sq(l0 + dl, "pm")}.$$

**检验。** 比入射波长长，因为光子损失了能量。✓`,
      ),
    );
  },
};

/** comptonEnergyCases are a photon energy in keV, a scattering angle in degrees, and whether the electron's kinetic energy is asked. */
const comptonEnergyCases: readonly (readonly [number, number, boolean])[] = [
  [100, 90, false],
  [500, 180, true],
  [20, 180, false],
  [662, 90, true],
  [50, 60, false],
  [1000, 180, false],
  [200, 120, true],
  [30, 90, true],
  [511, 90, false],
  [150, 45, true],
  [80, 135, false],
  [300, 60, true],
];

const comptonEnergy: KnowledgePointDef = {
  id: "energy-of-a-compton-scattered-photon",
  title: t("Energy of a Compton-scattered photon", "康普顿散射光子的能量"),
  explanation: t(
    `To find the energies in Compton scattering, go through the wavelengths:

1. Find the incident wavelength from $\\lambda = \\frac{hc}{E}$. With $hc = 1240\\ \\mathrm{eV \\cdot nm} = 1240\\ \\mathrm{keV \\cdot pm}$, $\\lambda$ in pm is $\\frac{1240}{E}$ with $E$ in keV.
2. Add the shift: $\\lambda' = \\lambda + 2.43\\,(1 - \\cos\\theta)\\ \\mathrm{pm}$.
3. Convert back: $E' = \\frac{1240}{\\lambda'}$ in keV.

The electron recoils with the energy the photon lost, $K_e = E - E'$. A gamma ray loses a large fraction of its energy; a soft X-ray hardly any.

> **Watch out.** The **wavelength** shifts by a fixed amount; the energy does not drop by a fixed amount.`,
    `求康普顿散射中的能量，要通过波长来算：

1. 由 $\\lambda = \\frac{hc}{E}$ 求入射波长。$hc = 1240\\ \\mathrm{eV \\cdot nm} = 1240\\ \\mathrm{keV \\cdot pm}$，所以 $E$ 以 keV 为单位时，$\\lambda$（pm）为 $\\frac{1240}{E}$。
2. 加上位移：$\\lambda' = \\lambda + 2.43\\,(1 - \\cos\\theta)\\ \\mathrm{pm}$。
3. 再换算回来：$E' = \\frac{1240}{\\lambda'}$（keV）。

电子反冲获得光子失去的能量，$K_e = E - E'$。γ 射线会损失很大一部分能量；软 X 射线几乎不损失。

> **注意。** 位移固定的是**波长**；能量减少的量并不固定。`,
  ),
  generate(rng) {
    const [E, th, electron] = rng.cycle(comptonEnergyCases);
    const l = 1240 / E;
    const dl = 2.43 * (1 - Math.cos(rad(th)));
    const Ep = 1240 / (l + dl);
    const Ke = E - Ep;
    return ask(
      t(
        `A photon of energy $${E}\\ \\mathrm{keV}$ is Compton-scattered by a free electron through $${th}^{\\circ}$. What is ${electron ? "the kinetic energy of the recoiling electron" : "the energy of the scattered photon"}? (Take $hc = 1240\\ \\mathrm{keV \\cdot pm}$ and $\\frac{h}{m_e c} = 2.43\\ \\mathrm{pm}$.)`,
        `能量为 $${E}\\ \\mathrm{keV}$ 的光子被自由电子康普顿散射，散射角为 $${th}^{\\circ}$。${electron ? "反冲电子的动能" : "散射光子的能量"}是多少？（取 $hc = 1240\\ \\mathrm{keV \\cdot pm}$，$\\frac{h}{m_e c} = 2.43\\ \\mathrm{pm}$。）`,
      ),
      electron ? Ke : Ep,
      "keV",
      [
        electron
          ? slip(
              Ep,
              t(
                "That is the scattered photon's energy; the electron gets what the photon lost.",
                "那是散射光子的能量；电子得到的是光子失去的能量。",
              ),
            )
          : slip(Ke, t("That is the electron's share; the photon keeps the rest.", "那是电子分得的能量；光子保留其余部分。")),
        slip(
          electron ? 1240 / dl : E - 1240 / dl,
          t(
            "Convert the wavelengths, not the shift alone: $E' = \\frac{hc}{\\lambda + \\Delta\\lambda}$.",
            "要换算波长本身，而不是位移：$E' = \\frac{hc}{\\lambda + \\Delta\\lambda}$。",
          ),
        ),
      ],
      t(
        `$\\lambda = \\frac{1240}{${E}} = ${s(l, 4)}\\ \\mathrm{pm}$ and $\\Delta\\lambda = 2.43 \\times (1 - \\cos ${th}^{\\circ}) = ${s(dl, 4)}\\ \\mathrm{pm}$, so $\\lambda' = ${s(l + dl, 4)}\\ \\mathrm{pm}$.

$$E' = \\frac{1240}{${s(l + dl, 4)}} \\approx ${s(Ep)}\\ \\mathrm{keV}${electron ? `,\\qquad K_e = E - E' = ${E} - ${s(Ep, 4)} \\approx ${sq(Ke, "keV")}` : ""}.$$

**Check.** The photon and the electron together keep the $${E}\\ \\mathrm{keV}$ that came in: $${s(Ep)} + ${s(Ke)} \\approx ${E}$. ✓`,
        `$\\lambda = \\frac{1240}{${E}} = ${s(l, 4)}\\ \\mathrm{pm}$，$\\Delta\\lambda = 2.43 \\times (1 - \\cos ${th}^{\\circ}) = ${s(dl, 4)}\\ \\mathrm{pm}$，所以 $\\lambda' = ${s(l + dl, 4)}\\ \\mathrm{pm}$。

$$E' = \\frac{1240}{${s(l + dl, 4)}} \\approx ${s(Ep)}\\ \\mathrm{keV}${electron ? `,\\qquad K_e = E - E' = ${E} - ${s(Ep, 4)} \\approx ${sq(Ke, "keV")}` : ""}.$$

**检验。** 光子和电子的能量之和仍为入射的 $${E}\\ \\mathrm{keV}$：$${s(Ep)} + ${s(Ke)} \\approx ${E}$。✓`,
      ),
    );
  },
};

/** angleCases are an incident and a scattered wavelength in pm. */
const angleCases: readonly (readonly [number, number])[] = [
  [50, 52.43],
  [71, 72.2],
  [10, 14.0],
  [20, 21.5],
  [5, 8.64],
  [30, 30.5],
  [100, 103.6],
  [2, 4],
  [60, 63],
  [15, 15.8],
  [40, 44.5],
  [8, 9.2],
];

const comptonAngle: KnowledgePointDef = {
  id: "scattering-angle-from-the-compton-shift",
  title: t("The scattering angle from the shift", "由康普顿位移求散射角"),
  explanation: t(
    `Measuring the wavelength of scattered X-rays at an unknown angle gives the angle back. Solve the Compton formula for $\\cos\\theta$:

$$\\cos\\theta = 1 - \\frac{\\Delta\\lambda}{\\lambda_C},\\qquad \\lambda_C = \\frac{h}{m_e c} = 2.43\\ \\mathrm{pm}.$$

A shift of $\\lambda_C$ means $90^{\\circ}$; smaller shifts mean forward scattering, larger ones backward. No angle gives a shift above $2\\lambda_C = 4.86\\ \\mathrm{pm}$.

> **Watch out.** Subtract the wavelengths first: the formula uses the **shift** $\\lambda' - \\lambda$, not either wavelength.`,
    `在未知角度上测量散射 X 射线的波长，就能反过来求出角度。由康普顿公式解出 $\\cos\\theta$：

$$\\cos\\theta = 1 - \\frac{\\Delta\\lambda}{\\lambda_C},\\qquad \\lambda_C = \\frac{h}{m_e c} = 2.43\\ \\mathrm{pm}.$$

位移等于 $\\lambda_C$ 对应 $90^{\\circ}$；位移更小表示向前散射，更大表示向后散射。任何角度的位移都不超过 $2\\lambda_C = 4.86\\ \\mathrm{pm}$。

> **注意。** 先把两个波长相减：公式用的是**位移** $\\lambda' - \\lambda$，而不是其中任何一个波长。`,
  ),
  generate(rng) {
    const [l0, l1] = rng.cycle(angleCases);
    const dl = l1 - l0;
    const cos = 1 - dl / 2.43;
    const th = (Math.acos(cos) * 180) / Math.PI;
    return ask(
      t(
        `X-rays of wavelength $${l0}\\ \\mathrm{pm}$ scatter off free electrons, and at a certain angle the scattered wavelength is $${l1}\\ \\mathrm{pm}$. What is the scattering angle, in degrees? (Take $\\frac{h}{m_e c} = 2.43\\ \\mathrm{pm}$.)`,
        `波长为 $${l0}\\ \\mathrm{pm}$ 的 X 射线被自由电子散射，在某一角度上散射波长为 $${l1}\\ \\mathrm{pm}$。散射角是多少度？（取 $\\frac{h}{m_e c} = 2.43\\ \\mathrm{pm}$。）`,
      ),
      th,
      "°",
      [
        slip(
          (Math.acos(Math.max(-1, Math.min(1, dl / 2.43))) * 180) / Math.PI,
          t(
            "$\\cos\\theta = 1 - \\frac{\\Delta\\lambda}{\\lambda_C}$, not $\\frac{\\Delta\\lambda}{\\lambda_C}$.",
            "$\\cos\\theta = 1 - \\frac{\\Delta\\lambda}{\\lambda_C}$，不是 $\\frac{\\Delta\\lambda}{\\lambda_C}$。",
          ),
        ),
        slip(
          180 - th,
          t(
            "A larger shift means scattering further back; check the sign of $\\cos\\theta$.",
            "位移越大，散射越偏向后方；检查 $\\cos\\theta$ 的符号。",
          ),
        ),
      ],
      t(
        `The shift is $\\Delta\\lambda = ${l1} - ${l0} = ${s(dl, 4)}\\ \\mathrm{pm}$, so

$$\\cos\\theta = 1 - \\frac{${s(dl, 4)}}{2.43} \\approx ${s(cos, 4)},\\qquad \\theta \\approx ${s(th)}^{\\circ}.$$

**Check.** ${dl < 2.43 ? "The shift is less than $\\lambda_C$, so the angle is less than $90^{\\circ}$." : "The shift is more than $\\lambda_C$, so the angle is more than $90^{\\circ}$."} ✓`,
        `位移 $\\Delta\\lambda = ${l1} - ${l0} = ${s(dl, 4)}\\ \\mathrm{pm}$，所以

$$\\cos\\theta = 1 - \\frac{${s(dl, 4)}}{2.43} \\approx ${s(cos, 4)},\\qquad \\theta \\approx ${s(th)}^{\\circ}.$$

**检验。** ${dl < 2.43 ? "位移小于 $\\lambda_C$，所以角度小于 $90^{\\circ}$。" : "位移大于 $\\lambda_C$，所以角度大于 $90^{\\circ}$。"}✓`,
      ),
    );
  },
};

/** comptonScattering teaches the Compton shift, the energies after scattering and the angle from a shift. */
export const comptonScattering: TopicDef = {
  id: "compton-scattering",
  title: t("Compton Scattering", "康普顿散射"),
  summary: t(
    "Use Δλ = (h/mc)(1 − cos θ) to find the shifted wavelength, the energies of the scattered photon and the recoiling electron, and the angle from a measured shift.",
    "用 Δλ = (h/mc)(1 − cos θ) 求散射后的波长、散射光子和反冲电子的能量，并由测得的位移求散射角。",
  ),
  strand: "modern",
  prerequisites: ["relativistic-momentum-and-energy", "photon-momentum"],
  encompasses: [],
  intro: t(
    `In 1923 Arthur Compton shone X-rays on graphite and found that the scattered rays had longer wavelengths, by an amount that depended only on the angle. A wave theory could not explain it.

Treat each X-ray as a photon with energy and momentum colliding with an electron, use relativistic conservation laws, and the shift comes out exactly.

In this lesson we calculate Compton shifts and the energies they carry away.`,
    `1923 年，康普顿用 X 射线照射石墨，发现散射线的波长变长了，变长的量只与角度有关。波动理论无法解释这一点。

把每束 X 射线看作具有能量和动量的光子与电子碰撞，用相对论的守恒定律，就能准确地得出这个位移。

这节课计算康普顿位移以及它带走的能量。`,
  ),
  knowledgePoints: [comptonShift, comptonEnergy, comptonAngle],
};

// ---------------------------------------------------------------- Heisenberg uncertainty principle

const hbarTex = "\\hbar = 1.055 \\times 10^{-34}\\ \\mathrm{J \\cdot s}";
const takeHbar = t(` (Take $${hbarTex}$.)`, `（取 $${hbarTex}$。）`);

/** PositionCase is a particle (electron, proton or a body of given mass in kg) confined to Δx in m, and whether Δv or Δp is asked. */
const positionCases: readonly (readonly ["e" | "p" | number, number, "v" | "p"])[] = [
  ["e", 1e-10, "v"],
  ["p", 1e-14, "v"],
  ["e", 1e-9, "p"],
  ["e", 5e-11, "v"],
  ["p", 5e-15, "p"],
  [0.001, 1e-6, "v"],
  ["e", 1e-6, "v"],
  ["p", 1e-10, "v"],
  ["e", 2e-10, "p"],
  [1e-15, 1e-6, "v"],
  ["p", 2e-15, "v"],
  ["e", 1e-12, "p"],
];

const positionMomentum: KnowledgePointDef = {
  id: "position-momentum-uncertainty",
  title: t("Position and momentum uncertainty", "位置与动量的不确定关系"),
  explanation: t(
    `A matter wave confined to a region $\\Delta x$ must be made of many wavelengths, so its momentum is spread over a range $\\Delta p$. Heisenberg's **uncertainty principle** sets the limit

$$\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2},\\qquad \\hbar = \\frac{h}{2\\pi} = 1.055 \\times 10^{-34}\\ \\mathrm{J \\cdot s}.$$

The smallest possible spread is $\\Delta p = \\frac{\\hbar}{2\\Delta x}$, and the spread in speed is $\\Delta v = \\frac{\\Delta p}{m}$. For an electron in an atom it is enormous, about $6 \\times 10^{5}\\ \\mathrm{m/s}$; for a dust grain it is far too small ever to notice.

> **Watch out.** This is not a fault of instruments: a particle simply does not have an exact position and momentum at once.`,
    `限制在 $\\Delta x$ 范围内的物质波必须由许多波长叠加而成，所以它的动量分布在 $\\Delta p$ 的范围内。海森堡**不确定关系**给出极限

$$\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2},\\qquad \\hbar = \\frac{h}{2\\pi} = 1.055 \\times 10^{-34}\\ \\mathrm{J \\cdot s}.$$

最小的可能弥散为 $\\Delta p = \\frac{\\hbar}{2\\Delta x}$，速度的弥散为 $\\Delta v = \\frac{\\Delta p}{m}$。原子中的电子的速度弥散极大，约 $6 \\times 10^{5}\\ \\mathrm{m/s}$；尘埃颗粒的则小得永远无法察觉。

> **注意。** 这不是仪器的缺陷：粒子本来就不同时具有确定的位置和动量。`,
  ),
  generate(rng) {
    const [who, dx, what] = rng.cycle(positionCases);
    const dp = hbar / (2 * dx);
    const m = who === "e" ? me : who === "p" ? mp : who;
    const dv = dp / m;
    const body =
      who === "e"
        ? t("An electron (mass $9.11 \\times 10^{-31}\\ \\mathrm{kg}$)", "电子（质量 $9.11 \\times 10^{-31}\\ \\mathrm{kg}$）")
        : who === "p"
          ? t("A proton (mass $1.67 \\times 10^{-27}\\ \\mathrm{kg}$)", "质子（质量 $1.67 \\times 10^{-27}\\ \\mathrm{kg}$）")
          : t(`A grain of mass $${s(who)}\\ \\mathrm{kg}$`, `质量为 $${s(who)}\\ \\mathrm{kg}$ 的颗粒`);
    const wantV = what === "v";
    return ask(
      t(
        `${body.en} is known to lie within a region $\\Delta x = ${s(dx)}\\ \\mathrm{m}$. What is the smallest possible uncertainty in its ${wantV ? "speed" : "momentum"}?${takeHbar.en}`,
        `已知${body["zh-CN"]}位于 $\\Delta x = ${s(dx)}\\ \\mathrm{m}$ 的范围内。它的${wantV ? "速度" : "动量"}不确定量最小是多少？${takeHbar["zh-CN"]}`,
      ),
      wantV ? dv : dp,
      wantV ? "m/s" : "kg·m/s",
      [
        slip(wantV ? 2 * dv : 2 * dp, t("The limit is $\\frac{\\hbar}{2}$, not $\\hbar$.", "极限是 $\\frac{\\hbar}{2}$，不是 $\\hbar$。")),
        slip(
          wantV ? h / (2 * dx) / m : h / (2 * dx),
          t("Use $\\hbar = \\frac{h}{2\\pi}$, not $h$.", "要用 $\\hbar = \\frac{h}{2\\pi}$，不是 $h$。"),
        ),
      ],
      t(
        `$$\\Delta p = \\frac{\\hbar}{2\\Delta x} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(dx)}} \\approx ${s(dp)}\\ \\mathrm{kg \\cdot m/s}.$$

${
  wantV
    ? `Dividing by the mass: $\\Delta v = \\frac{\\Delta p}{m} \\approx ${sq(dv, "m/s")}$.

`
    : ""
}**Check.** ${wantV ? (dv > 1000 ? "For so light a particle in so small a region the spread is large: quantum effects matter." : "The spread is tiny: for such a body the uncertainty is beyond notice.") : "The tighter the region, the larger this momentum spread."} ✓`,
        `$$\\Delta p = \\frac{\\hbar}{2\\Delta x} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(dx)}} \\approx ${s(dp)}\\ \\mathrm{kg \\cdot m/s}.$$

${
  wantV
    ? `除以质量：$\\Delta v = \\frac{\\Delta p}{m} \\approx ${sq(dv, "m/s")}$。

`
    : ""
}**检验。** ${wantV ? (dv > 1000 ? "这么轻的粒子被限制在这么小的范围内，弥散很大：量子效应很重要。" : "弥散极小：对这样的物体，不确定性无法察觉。") : "范围越小，动量弥散越大。"}✓`,
      ),
    );
  },
};

/** TimeCase asks the energy spread in eV from a lifetime in s, the frequency spread in Hz, or the lifetime in s from an energy width in eV. */
type TimeCase =
  | { readonly ask: "E"; readonly dt: number }
  | { readonly ask: "f"; readonly dt: number }
  | { readonly ask: "t"; readonly dE: number };

const timeCases: readonly TimeCase[] = [
  { ask: "E", dt: 1e-8 },
  { ask: "t", dE: 1e-6 },
  { ask: "f", dt: 1e-8 },
  { ask: "E", dt: 1e-23 },
  { ask: "t", dE: 2.5e9 },
  { ask: "f", dt: 1e-9 },
  { ask: "E", dt: 2e-9 },
  { ask: "t", dE: 1.5e8 },
  { ask: "f", dt: 5e-12 },
  { ask: "E", dt: 1e-15 },
  { ask: "t", dE: 0.01 },
  { ask: "f", dt: 1e-3 },
];

const energyTime: KnowledgePointDef = {
  id: "energy-time-uncertainty",
  title: t("Energy and time uncertainty", "能量与时间的不确定关系"),
  explanation: t(
    `A state that lasts only a time $\\Delta t$ does not have a sharp energy:

$$\\Delta E\\,\\Delta t \\ge \\frac{\\hbar}{2}.$$

- An excited atom that lives about $10^{-8}\\ \\mathrm{s}$ has an energy spread of about $3 \\times 10^{-8}\\ \\mathrm{eV}$, so its spectral line has a **natural width**. In frequency, $\\Delta f = \\frac{\\Delta E}{h} = \\frac{1}{4\\pi\\Delta t}$.
- A short-lived particle with a broad energy width lives only $\\Delta t = \\frac{\\hbar}{2\\Delta E}$; particle physicists find lifetimes of $10^{-23}\\ \\mathrm{s}$ this way.

Convert with $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.

> **Watch out.** Short life means **wide** energy: the two vary inversely.`,
    `只持续 $\\Delta t$ 时间的状态没有确定的能量：

$$\\Delta E\\,\\Delta t \\ge \\frac{\\hbar}{2}.$$

- 寿命约 $10^{-8}\\ \\mathrm{s}$ 的激发态原子，能量弥散约 $3 \\times 10^{-8}\\ \\mathrm{eV}$，所以谱线有**自然宽度**。用频率表示，$\\Delta f = \\frac{\\Delta E}{h} = \\frac{1}{4\\pi\\Delta t}$。
- 能量宽度很大的短寿命粒子，寿命只有 $\\Delta t = \\frac{\\hbar}{2\\Delta E}$；粒子物理学家就是这样求出 $10^{-23}\\ \\mathrm{s}$ 的寿命的。

换算用 $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。

> **注意。** 寿命短意味着能量**宽**：两者成反比。`,
  ),
  generate(rng) {
    const f = rng.cycle(timeCases);
    if (f.ask === "E") {
      const dE = hbar / (2 * f.dt) / e;
      return ask(
        t(
          `A state lives for $${s(f.dt)}\\ \\mathrm{s}$. What is the smallest possible spread in its energy, in eV?${takeHbar.en.replace(".)", ", $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)")}`,
          `某状态的寿命为 $${s(f.dt)}\\ \\mathrm{s}$。它的能量弥散最小是多少（eV）？${takeHbar["zh-CN"].replace("。）", "，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）")}`,
        ),
        dE,
        "eV",
        [
          slip(2 * dE, t("The limit is $\\frac{\\hbar}{2}$, not $\\hbar$.", "极限是 $\\frac{\\hbar}{2}$，不是 $\\hbar$。")),
          slip(
            dE * e,
            t("That is in joules; divide by $1.6 \\times 10^{-19}$ for eV.", "那是焦耳；要除以 $1.6 \\times 10^{-19}$ 化为 eV。"),
            "J",
          ),
        ],
        t(
          `$$\\Delta E = \\frac{\\hbar}{2\\Delta t} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(f.dt)}} \\approx ${s(dE * e)}\\ \\mathrm{J},$$

which is $\\frac{${s(dE * e)}}{1.6 \\times 10^{-19}} \\approx ${sq(dE, "eV")}$.

**Check.** ${f.dt < 1e-20 ? "Such a short life gives a spread of many MeV, like the widths of short-lived particles." : "The shorter the life, the larger the spread."} ✓`,
          `$$\\Delta E = \\frac{\\hbar}{2\\Delta t} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(f.dt)}} \\approx ${s(dE * e)}\\ \\mathrm{J},$$

即 $\\frac{${s(dE * e)}}{1.6 \\times 10^{-19}} \\approx ${sq(dE, "eV")}$。

**检验。** ${f.dt < 1e-20 ? "这样短的寿命给出许多 MeV 的弥散，正如短寿命粒子的宽度。" : "寿命越短，弥散越大。"}✓`,
        ),
      );
    }
    if (f.ask === "f") {
      const df = 1 / (4 * Math.PI * f.dt);
      return ask(
        t(
          `An excited state lives for $${s(f.dt)}\\ \\mathrm{s}$ before emitting light. What is the smallest possible spread in the frequency of that light?`,
          `某激发态存在 $${s(f.dt)}\\ \\mathrm{s}$ 后发光。所发光的频率弥散最小是多少？`,
        ),
        df,
        "Hz",
        [
          slip(
            1 / f.dt,
            t(
              "$\\Delta f = \\frac{\\Delta E}{h} = \\frac{1}{4\\pi\\Delta t}$.",
              "$\\Delta f = \\frac{\\Delta E}{h} = \\frac{1}{4\\pi\\Delta t}$。",
            ),
          ),
          slip(
            1 / (2 * Math.PI * f.dt),
            t(
              "Keep the factor $\\frac{1}{2}$ of the limit: $\\frac{1}{4\\pi\\Delta t}$.",
              "保留极限中的因子 $\\frac{1}{2}$：$\\frac{1}{4\\pi\\Delta t}$。",
            ),
          ),
        ],
        t(
          `$\\Delta E = \\frac{\\hbar}{2\\Delta t}$ and $\\Delta f = \\frac{\\Delta E}{h}$, so with $\\hbar = \\frac{h}{2\\pi}$:

$$\\Delta f = \\frac{1}{4\\pi\\Delta t} = \\frac{1}{4\\pi \\times ${s(f.dt)}} \\approx ${sq(df, "Hz")}.$$

**Check.** $h$ cancels: the width depends only on the lifetime. ✓`,
          `$\\Delta E = \\frac{\\hbar}{2\\Delta t}$，$\\Delta f = \\frac{\\Delta E}{h}$，又 $\\hbar = \\frac{h}{2\\pi}$，所以

$$\\Delta f = \\frac{1}{4\\pi\\Delta t} = \\frac{1}{4\\pi \\times ${s(f.dt)}} \\approx ${sq(df, "Hz")}.$$

**检验。** $h$ 消去了：宽度只与寿命有关。✓`,
        ),
      );
    }
    const dt = hbar / (2 * f.dE * e);
    return ask(
      t(
        `A state has an energy width of $${s(f.dE)}\\ \\mathrm{eV}$. Roughly how long can it live, at most, by the uncertainty principle?${takeHbar.en.replace(".)", ", $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)")}`,
        `某状态的能量宽度为 $${s(f.dE)}\\ \\mathrm{eV}$。按不确定关系，它的寿命最多约为多少？${takeHbar["zh-CN"].replace("。）", "，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）")}`,
      ),
      dt,
      "s",
      [
        slip(2 * dt, t("The limit is $\\frac{\\hbar}{2}$, not $\\hbar$.", "极限是 $\\frac{\\hbar}{2}$，不是 $\\hbar$。")),
        slip(hbar / (2 * f.dE), t("Convert the energy to joules first.", "先把能量化为焦耳。")),
      ],
      t(
        `In joules the width is $${s(f.dE)} \\times 1.6 \\times 10^{-19} = ${s(f.dE * e)}\\ \\mathrm{J}$.

$$\\Delta t = \\frac{\\hbar}{2\\Delta E} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(f.dE * e)}} \\approx ${sq(dt, "s")}.$$

**Check.** ${f.dE > 1e6 ? "A width of many MeV means a life far shorter than light takes to cross an atom." : "A narrow width means a long life."} ✓`,
        `能量宽度化为焦耳：$${s(f.dE)} \\times 1.6 \\times 10^{-19} = ${s(f.dE * e)}\\ \\mathrm{J}$。

$$\\Delta t = \\frac{\\hbar}{2\\Delta E} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(f.dE * e)}} \\approx ${sq(dt, "s")}.$$

**检验。** ${f.dE > 1e6 ? "许多 MeV 的宽度意味着寿命比光穿过一个原子的时间还短得多。" : "宽度窄意味着寿命长。"}✓`,
      ),
    );
  },
};

/** confineCases are a particle (electron or nucleon) and the size of the region it is confined to, in m. */
const confineCases: readonly (readonly ["e" | "p", number])[] = [
  ["e", 1e-10],
  ["p", 1e-14],
  ["e", 5e-11],
  ["p", 5e-15],
  ["e", 1e-9],
  ["p", 2e-15],
  ["e", 2e-10],
  ["p", 1e-15],
  ["e", 1e-8],
  ["p", 3e-15],
  ["e", 3e-10],
  ["p", 8e-15],
];

const confinement: KnowledgePointDef = {
  id: "confinement-energy-estimate",
  title: t("The energy of a confined particle", "受限粒子的能量估计"),
  explanation: t(
    `A particle shut in a small region cannot be at rest: its momentum is at least spread over $\\Delta p \\approx \\frac{\\hbar}{2\\Delta x}$, and so its momentum is at least about that size. That gives a minimum kinetic energy, the **confinement energy**:

$$K \\approx \\frac{(\\Delta p)^{2}}{2m} = \\frac{\\hbar^{2}}{8m(\\Delta x)^{2}}.$$

For an electron in an atom, $\\Delta x \\approx 0.1\\ \\mathrm{nm}$, this is about $1\\ \\mathrm{eV}$, the scale of chemistry. For a proton in a nucleus, $\\Delta x \\approx 10\\ \\mathrm{fm}$, it is about $50\\ \\mathrm{keV}$, and in smaller nuclei it reaches the MeV scale of nuclear physics. This is why atoms do not collapse.

> **Watch out.** It is an estimate: the answer is right in size, not to the last figure. Halving the region multiplies the energy by four.`,
    `被关在小范围内的粒子不可能静止：它的动量至少分布在 $\\Delta p \\approx \\frac{\\hbar}{2\\Delta x}$ 的范围内，所以动量的大小至少也是这个量级。由此得到最小动能，即**束缚能**：

$$K \\approx \\frac{(\\Delta p)^{2}}{2m} = \\frac{\\hbar^{2}}{8m(\\Delta x)^{2}}.$$

原子中的电子 $\\Delta x \\approx 0.1\\ \\mathrm{nm}$，约为 $1\\ \\mathrm{eV}$，正是化学的能量尺度。原子核中的质子 $\\Delta x \\approx 10\\ \\mathrm{fm}$，约为 $50\\ \\mathrm{keV}$；在更小的核中达到核物理的 MeV 尺度。这就是原子不会坍缩的原因。

> **注意。** 这只是估计：答案的数量级对，不必精确到最后一位。范围减半，能量变为四倍。`,
  ),
  generate(rng) {
    const [who, dx] = rng.cycle(confineCases);
    const m = who === "e" ? me : mp;
    const dp = hbar / (2 * dx);
    const K = (dp * dp) / (2 * m) / e;
    const name =
      who === "e"
        ? t("an electron (mass $9.11 \\times 10^{-31}\\ \\mathrm{kg}$)", "电子（质量 $9.11 \\times 10^{-31}\\ \\mathrm{kg}$）")
        : t("a nucleon (mass $1.67 \\times 10^{-27}\\ \\mathrm{kg}$)", "核子（质量 $1.67 \\times 10^{-27}\\ \\mathrm{kg}$）");
    return ask(
      t(
        `Estimate the kinetic energy of ${name.en} confined to a region of size $${s(dx)}\\ \\mathrm{m}$, taking its momentum as $p \\approx \\Delta p = \\frac{\\hbar}{2\\Delta x}$. Give it in eV.${takeHbar.en.replace(".)", ", $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)")}`,
        `${name["zh-CN"]}被限制在大小为 $${s(dx)}\\ \\mathrm{m}$ 的范围内，取其动量 $p \\approx \\Delta p = \\frac{\\hbar}{2\\Delta x}$，估计它的动能（eV）。${takeHbar["zh-CN"].replace("。）", "，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）")}`,
      ),
      K,
      "eV",
      [
        slip(K * e, t("That is in joules; divide by $1.6 \\times 10^{-19}$.", "那是焦耳；要除以 $1.6 \\times 10^{-19}$。"), "J"),
        slip(
          4 * K,
          t(
            "Use $\\Delta p = \\frac{\\hbar}{2\\Delta x}$, with the factor 2.",
            "要用 $\\Delta p = \\frac{\\hbar}{2\\Delta x}$，含因子 2。",
          ),
        ),
        slip(2 * K, t("$K = \\frac{p^{2}}{2m}$: divide by $2m$.", "$K = \\frac{p^{2}}{2m}$：要除以 $2m$。")),
      ],
      t(
        `$\\Delta p = \\frac{\\hbar}{2\\Delta x} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(dx)}} \\approx ${s(dp)}\\ \\mathrm{kg \\cdot m/s}$.

$$K \\approx \\frac{(\\Delta p)^{2}}{2m} = \\frac{(${s(dp)})^{2}}{2 \\times ${who === "e" ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}"}} \\approx ${s(K * e)}\\ \\mathrm{J} \\approx ${sq(K, "eV")}.$$

**Check.** ${who === "e" ? "Electrons in atom-sized regions have energies of a few eV or so, the scale of chemistry." : "Nucleons in nucleus-sized regions have energies near the keV to MeV scale of nuclear physics."} ✓`,
        `$\\Delta p = \\frac{\\hbar}{2\\Delta x} = \\frac{1.055 \\times 10^{-34}}{2 \\times ${s(dx)}} \\approx ${s(dp)}\\ \\mathrm{kg \\cdot m/s}$。

$$K \\approx \\frac{(\\Delta p)^{2}}{2m} = \\frac{(${s(dp)})^{2}}{2 \\times ${who === "e" ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}"}} \\approx ${s(K * e)}\\ \\mathrm{J} \\approx ${sq(K, "eV")}.$$

**检验。** ${who === "e" ? "限制在原子大小范围内的电子，能量约为几 eV，正是化学的尺度。" : "限制在原子核大小范围内的核子，能量接近核物理的 keV 到 MeV 尺度。"}✓`,
      ),
    );
  },
};

/** uncertaintyPrinciple teaches the position–momentum and energy–time uncertainty relations and confinement energies. */
export const uncertaintyPrinciple: TopicDef = {
  id: "heisenberg-uncertainty-principle",
  title: t("The Heisenberg Uncertainty Principle", "海森堡不确定关系"),
  summary: t(
    "Use Δx Δp ≥ ħ/2 to find the least spread in momentum or speed, ΔE Δt ≥ ħ/2 for line widths and lifetimes, and estimate the energy of a confined particle.",
    "用 Δx Δp ≥ ħ/2 求动量或速度的最小弥散，用 ΔE Δt ≥ ħ/2 求谱线宽度和寿命，并估计受限粒子的能量。",
  ),
  strand: "modern",
  prerequisites: ["matter-waves"],
  encompasses: [],
  intro: t(
    `Pin an electron down to the size of an atom and its velocity becomes uncertain by hundreds of kilometres per second. This is not clumsy measurement: it follows from the electron being a wave.

Heisenberg's uncertainty principle puts a lower limit on how sharply position and momentum, or energy and time, can be defined together.

In this lesson we use the uncertainty principle to find spreads, lifetimes and the energies of confined particles.`,
    `把电子限制在原子大小的范围内，它的速度就有每秒数百千米的不确定性。这不是测量粗糙造成的：这是电子作为波的必然结果。

海森堡不确定关系给出了位置和动量、能量和时间能同时确定到什么程度的下限。

这节课用不确定关系求弥散、寿命和受限粒子的能量。`,
  ),
  knowledgePoints: [positionMomentum, energyTime, confinement],
};

// ---------------------------------------------------------------- the wave function

const waveFacts: readonly Fact[] = [
  fact(
    ["What does $|\\psi(x)|^{2}$ give for a particle?", "对粒子而言，$|\\psi(x)|^{2}$ 给出什么？"],
    ["The probability per unit length of finding it near $x$", "在 $x$ 附近单位长度内找到它的概率"],
    [
      ["Its charge per unit length", "它单位长度上的电荷"],
      ["The fraction of the particle at $x$", "粒子在 $x$ 处的那一部分"],
      ["Its energy at $x$", "它在 $x$ 处的能量"],
    ],
    [
      "Born's rule: $|\\psi|^{2}$ is a probability density; a measurement finds the whole particle in one place.",
      "玻恩规则：$|\\psi|^{2}$ 是概率密度；测量总在某一处发现整个粒子。",
    ],
  ),
  fact(
    ["What does normalizing a wave function mean?", "波函数归一化是什么意思？"],
    ["Choosing its constant so that $\\int |\\psi|^{2}\\,dx = 1$ over all space", "选取常数使 $\\int |\\psi|^{2}\\,dx$ 在全空间等于 1"],
    [
      ["Making its largest value equal to 1", "使它的最大值等于 1"],
      ["Making $\\int \\psi\\,dx = 0$", "使 $\\int \\psi\\,dx = 0$"],
      ["Making it zero outside a box", "使它在盒子外为零"],
    ],
    ["The particle is certainly somewhere, so the total probability must be 1.", "粒子一定在某处，所以总概率必须为 1。"],
  ),
  fact(
    ["What are the units of a wave function $\\psi(x)$ in one dimension?", "一维波函数 $\\psi(x)$ 的单位是什么？"],
    ["$\\mathrm{m^{-1/2}}$", "$\\mathrm{m^{-1/2}}$"],
    [
      ["None: it is a pure number", "没有单位：它是纯数"],
      ["$\\mathrm{m^{-1}}$", "$\\mathrm{m^{-1}}$"],
      ["$\\mathrm{J}$", "$\\mathrm{J}$"],
    ],
    [
      "$|\\psi|^{2}\\,dx$ is a pure probability, so $|\\psi|^{2}$ is per metre and $\\psi$ is per square root of a metre.",
      "$|\\psi|^{2}\\,dx$ 是纯粹的概率，所以 $|\\psi|^{2}$ 的单位是每米，$\\psi$ 的单位是每米的平方根。",
    ],
  ),
  fact(
    [
      "Why may $\\psi$ itself be negative or complex, while $|\\psi|^{2}$ may not?",
      "为什么 $\\psi$ 本身可以为负或为复数，而 $|\\psi|^{2}$ 不能？",
    ],
    ["Only $|\\psi|^{2}$ is a probability density; $\\psi$ is an amplitude", "只有 $|\\psi|^{2}$ 是概率密度；$\\psi$ 是振幅"],
    [
      ["Because $\\psi$ is never measured at all", "因为 $\\psi$ 完全不起作用"],
      ["Because negative values mean antiparticles", "因为负值代表反粒子"],
      ["Because $|\\psi|^{2}$ is an energy", "因为 $|\\psi|^{2}$ 是能量"],
    ],
    [
      "Probabilities cannot be negative, but amplitudes can: their signs and phases make interference.",
      "概率不能为负，但振幅可以：它们的正负和相位产生干涉。",
    ],
  ),
  fact(
    ["Which of these could be an acceptable wave function on the whole line?", "下列哪个可以是整条直线上合格的波函数？"],
    ["$A e^{-x^{2}/a^{2}}$", "$A e^{-x^{2}/a^{2}}$"],
    [
      ["$A e^{x/a}$", "$A e^{x/a}$"],
      ["$A x$", "$A x$"],
      ["$A$, a constant everywhere", "$A$，处处为常数"],
    ],
    [
      "A wave function must be normalizable: $|\\psi|^{2}$ must fall off so that its integral is finite.",
      "波函数必须可以归一化：$|\\psi|^{2}$ 必须衰减，使其积分有限。",
    ],
  ),
  fact(
    [
      "An electron's wave function is spread out. What happens when its position is measured?",
      "电子的波函数是弥散的。测量它的位置时会发生什么？",
    ],
    ["It is found at one place, at random, with probabilities from $|\\psi|^{2}$", "随机地在某一处发现它，概率由 $|\\psi|^{2}$ 给出"],
    [
      ["A spread-out fraction of its charge is found everywhere", "在各处都发现它的一部分电荷"],
      ["It is always found where $\\psi$ is largest", "总是在 $\\psi$ 最大处发现它"],
      ["It is always found at the average position", "总是在平均位置处发现它"],
    ],
    [
      "Each measurement gives one definite place; only the pattern of many repeated measurements follows $|\\psi|^{2}$.",
      "每次测量给出一个确定的位置；只有多次重复测量的分布才符合 $|\\psi|^{2}$。",
    ],
  ),
  fact(
    ["Where is a particle in the state $\\psi$ least likely to be found?", "处于状态 $\\psi$ 的粒子在哪里最不可能被发现？"],
    ["Where $\\psi = 0$, a node", "在 $\\psi = 0$ 处，即节点"],
    [
      ["Where $\\psi$ is most negative", "在 $\\psi$ 最负处"],
      ["Where $\\psi$ is largest", "在 $\\psi$ 最大处"],
      ["Wherever $\\psi$ changes fastest", "在 $\\psi$ 变化最快处"],
    ],
    [
      "The probability density $|\\psi|^{2}$ is zero at a node; a large negative $\\psi$ still has a large $|\\psi|^{2}$.",
      "概率密度 $|\\psi|^{2}$ 在节点处为零；$\\psi$ 很负时 $|\\psi|^{2}$ 仍很大。",
    ],
  ),
  fact(
    [
      "Which equation governs how a wave function changes and which states have definite energy?",
      "哪个方程决定波函数如何变化以及哪些状态有确定的能量？",
    ],
    ["The Schrödinger equation", "薛定谔方程"],
    [
      ["Maxwell's equations", "麦克斯韦方程组"],
      ["Newton's second law", "牛顿第二定律"],
      ["The Lorentz transformation", "洛伦兹变换"],
    ],
    [
      "$-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}\\psi}{dx^{2}} + U\\psi = E\\psi$ gives the states of definite energy, as Newton's law gives orbits.",
      "$-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}\\psi}{dx^{2}} + U\\psi = E\\psi$ 给出确定能量的状态，正如牛顿定律给出轨道。",
    ],
  ),
  fact(
    [
      "Two wave functions differ only by an overall factor of $-1$. How do their predictions differ?",
      "两个波函数只差一个整体因子 $-1$。它们的预言有什么不同？",
    ],
    ["Not at all", "完全没有不同"],
    [
      ["The particle is found on the other side", "粒子会在另一侧被发现"],
      ["Its energy changes sign", "它的能量变号"],
      ["Its momentum reverses", "它的动量反向"],
    ],
    [
      "Every probability uses $|\\psi|^{2}$, which an overall factor of $-1$ leaves unchanged.",
      "所有概率都用 $|\\psi|^{2}$，整体乘以 $-1$ 不改变它。",
    ],
  ),
  fact(
    ["Which conditions must a wave function obey where the potential is finite?", "在势能有限的地方，波函数必须满足什么条件？"],
    ["$\\psi$ and its slope are continuous", "$\\psi$ 及其斜率连续"],
    [
      ["$\\psi$ must be positive", "$\\psi$ 必须为正"],
      ["$\\psi$ must be constant", "$\\psi$ 必须为常数"],
      ["$\\psi$ may jump, but its slope may not", "$\\psi$ 可以跳变，但斜率不能"],
    ],
    [
      "The Schrödinger equation involves $\\frac{d^{2}\\psi}{dx^{2}}$, which is finite only if $\\psi$ and $\\frac{d\\psi}{dx}$ are both smooth.",
      "薛定谔方程含有 $\\frac{d^{2}\\psi}{dx^{2}}$，只有 $\\psi$ 和 $\\frac{d\\psi}{dx}$ 都连续时它才有限。",
    ],
  ),
];

const meaningKp: KnowledgePointDef = {
  id: "meaning-of-the-wave-function",
  title: t("The meaning of the wave function", "波函数的意义"),
  explanation: t(
    `In quantum mechanics a particle is described by a **wave function** $\\psi(x)$, found from the **Schrödinger equation**. By **Born's rule**,

$$|\\psi(x)|^{2}\\,dx = \\text{probability of finding the particle between } x \\text{ and } x + dx,$$

so $|\\psi|^{2}$ is a **probability density**, in units of per metre, and $\\psi$ has units $\\mathrm{m^{-1/2}}$. The particle is certainly somewhere, so $\\int |\\psi|^{2}\\,dx = 1$: the wave function is **normalized**.

$\\psi$ itself can be negative or complex; only $|\\psi|^{2}$ is observed. Where $\\psi = 0$, a **node**, the particle is never found. A measurement finds the whole particle at one place; only the pattern of many repeated measurements traces out $|\\psi|^{2}$.

> **Watch out.** $|\\psi|^{2}$ is not a fraction of the particle smeared out: each measurement finds all of it.`,
    `在量子力学中，粒子用**波函数** $\\psi(x)$ 描述，它由**薛定谔方程**求出。按**玻恩规则**，

$$|\\psi(x)|^{2}\\,dx = \\text{在 } x \\text{ 与 } x + dx \\text{ 之间找到粒子的概率},$$

所以 $|\\psi|^{2}$ 是**概率密度**，单位为每米，$\\psi$ 的单位为 $\\mathrm{m^{-1/2}}$。粒子一定在某处，所以 $\\int |\\psi|^{2}\\,dx = 1$：波函数是**归一化**的。

$\\psi$ 本身可以为负或为复数；只有 $|\\psi|^{2}$ 能被观测。在 $\\psi = 0$ 的**节点**处永远找不到粒子。一次测量在某一处发现整个粒子；只有多次重复测量的分布才描绘出 $|\\psi|^{2}$。

> **注意。** $|\\psi|^{2}$ 不是粒子被抹开后的一部分：每次测量都发现整个粒子。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(waveFacts),
      t("Only $|\\psi|^{2}$, a probability density integrating to 1, is observed.", "只有积分为 1 的概率密度 $|\\psi|^{2}$ 能被观测。"),
    );
  },
};

/** Shape is a wave function's form on its domain. */
type Shape = "const" | "linear" | "sine" | "exp" | "twoexp" | "parabola";

/** normCases are a shape and its length scale (L or a) in nm. */
const normCases: readonly (readonly [Shape, number])[] = [
  ["const", 2],
  ["linear", 1],
  ["sine", 0.5],
  ["exp", 0.2],
  ["twoexp", 4],
  ["parabola", 1],
  ["const", 0.25],
  ["linear", 2],
  ["sine", 2],
  ["exp", 0.5],
  ["twoexp", 0.1],
  ["parabola", 2],
];

/** shapeTex writes a shape's formula and domain; shapeNorm gives A, its power of nm, and the integral of the unnormalized |ψ|². */
const shapeTex = (k: Shape, L: number): [string, string] => {
  switch (k) {
    case "const":
      return [`\\psi = A`, `0 \\le x \\le ${L}\\ \\mathrm{nm}`];
    case "linear":
      return [`\\psi = Ax`, `0 \\le x \\le ${L}\\ \\mathrm{nm}`];
    case "sine":
      return [`\\psi = A\\sin\\frac{\\pi x}{${L}\\ \\mathrm{nm}}`, `0 \\le x \\le ${L}\\ \\mathrm{nm}`];
    case "exp":
      return [`\\psi = Ae^{-x/(${L}\\ \\mathrm{nm})}`, `x \\ge 0`];
    case "twoexp":
      return [`\\psi = Ae^{-|x|/(${L}\\ \\mathrm{nm})}`, `\\text{all } x`];
    case "parabola":
      return [`\\psi = Ax(${L}\\ \\mathrm{nm} - x)`, `0 \\le x \\le ${L}\\ \\mathrm{nm}`];
  }
};
const shapeNorm = (k: Shape, L: number): { A: number; power: string; integral: string } => {
  switch (k) {
    case "const":
      return { A: 1 / Math.sqrt(L), power: "-1/2", integral: `A^{2}L` };
    case "linear":
      return { A: Math.sqrt(3 / L ** 3), power: "-3/2", integral: `\\frac{A^{2}L^{3}}{3}` };
    case "sine":
      return { A: Math.sqrt(2 / L), power: "-1/2", integral: `\\frac{A^{2}L}{2}` };
    case "exp":
      return { A: Math.sqrt(2 / L), power: "-1/2", integral: `\\frac{A^{2}a}{2}` };
    case "twoexp":
      return { A: Math.sqrt(1 / L), power: "-1/2", integral: `A^{2}a` };
    case "parabola":
      return { A: Math.sqrt(30 / L ** 5), power: "-5/2", integral: `\\frac{A^{2}L^{5}}{30}` };
  }
};

const normalizing: KnowledgePointDef = {
  id: "normalizing-a-wave-function",
  title: t("Normalizing a wave function", "波函数的归一化"),
  explanation: t(
    `A wave function found up to a constant, $\\psi = A f(x)$, is normalized by requiring

$$\\int |\\psi|^{2}\\,dx = A^{2}\\int f(x)^{2}\\,dx = 1,\\qquad A = \\frac{1}{\\sqrt{\\int f^{2}\\,dx}}.$$

Useful integrals, over the domain where $\\psi$ is not zero:

| $\\psi$ | domain | $\\int |\\psi|^{2}dx$ |
| :--- | :--- | :--- |
| $A$ | $0$ to $L$ | $A^{2}L$ |
| $Ax$ | $0$ to $L$ | $\\frac{A^{2}L^{3}}{3}$ |
| $Ax(L - x)$ | $0$ to $L$ | $\\frac{A^{2}L^{5}}{30}$ |
| $A\\sin\\frac{n\\pi x}{L}$ | $0$ to $L$ | $\\frac{A^{2}L}{2}$ |
| $Ae^{-x/a}$ | $x \\ge 0$ | $\\frac{A^{2}a}{2}$ |
| $Ae^{-|x|/a}$ | all $x$ | $A^{2}a$ |

With lengths in nm, $A$ comes out in a power of $\\mathrm{nm}$ that keeps $|\\psi|^{2}dx$ a pure number.

> **Watch out.** Square $\\psi$ before integrating: normalization uses $\\int |\\psi|^{2}dx$, not $\\int \\psi\\,dx$.`,
    `只确定到一个常数的波函数 $\\psi = A f(x)$，用下式归一化：

$$\\int |\\psi|^{2}\\,dx = A^{2}\\int f(x)^{2}\\,dx = 1,\\qquad A = \\frac{1}{\\sqrt{\\int f^{2}\\,dx}}.$$

常用积分（在 $\\psi$ 不为零的区域上）：

| $\\psi$ | 区域 | $\\int |\\psi|^{2}dx$ |
| :--- | :--- | :--- |
| $A$ | $0$ 到 $L$ | $A^{2}L$ |
| $Ax$ | $0$ 到 $L$ | $\\frac{A^{2}L^{3}}{3}$ |
| $Ax(L - x)$ | $0$ 到 $L$ | $\\frac{A^{2}L^{5}}{30}$ |
| $A\\sin\\frac{n\\pi x}{L}$ | $0$ 到 $L$ | $\\frac{A^{2}L}{2}$ |
| $Ae^{-x/a}$ | $x \\ge 0$ | $\\frac{A^{2}a}{2}$ |
| $Ae^{-|x|/a}$ | 全部 $x$ | $A^{2}a$ |

长度用 nm 时，$A$ 的单位是 $\\mathrm{nm}$ 的某个幂，使 $|\\psi|^{2}dx$ 为纯数。

> **注意。** 积分前先把 $\\psi$ 平方：归一化用的是 $\\int |\\psi|^{2}dx$，不是 $\\int \\psi\\,dx$。`,
  ),
  generate(rng) {
    const [k, L] = rng.cycle(normCases);
    const [formula, domain] = shapeTex(k, L);
    const { A, power, integral } = shapeNorm(k, L);
    const unitTex = `\\mathrm{nm}^{${power}}`;
    return ask(
      t(
        `A particle's wave function is $${formula}$ for $${domain}$${k === "exp" || k === "twoexp" ? "" : ", and zero elsewhere"}. Find the positive normalization constant $A$, in $${unitTex}$.`,
        `粒子的波函数在 $${domain}$ 内为 $${formula}$${k === "exp" || k === "twoexp" ? "" : "，在其他地方为零"}。求正的归一化常数 $A$（单位 $${unitTex}$）。`,
      ),
      A,
      "",
      [
        slip(A * A, t("That is $A^{2}$; take the square root.", "那是 $A^{2}$；要开平方。")),
        ...(k === "sine" || k === "exp"
          ? [
              slip(
                1 / Math.sqrt(L),
                t(
                  "Over its domain $|\\psi|^{2}$ averages to half its peak: the integral has a factor $\\frac{1}{2}$.",
                  "在其区域上 $|\\psi|^{2}$ 的平均值是峰值的一半：积分有因子 $\\frac{1}{2}$。",
                ),
              ),
            ]
          : []),
        ...(k === "twoexp"
          ? [slip(Math.sqrt(2 / L), t("$\\psi$ extends to both sides of 0, doubling the integral.", "$\\psi$ 延伸到 0 的两侧，积分加倍。"))]
          : []),
        ...(k === "linear"
          ? [
              slip(
                Math.sqrt(2 / L ** 2),
                t(
                  "Square $\\psi$ before integrating: $\\int x^{2}dx = \\frac{L^{3}}{3}$.",
                  "积分前先平方：$\\int x^{2}dx = \\frac{L^{3}}{3}$。",
                ),
              ),
            ]
          : []),
        ...(k === "const"
          ? [slip(1 / L, t("$A^{2}L = 1$, so $A = \\frac{1}{\\sqrt{L}}$.", "$A^{2}L = 1$，所以 $A = \\frac{1}{\\sqrt{L}}$。"))]
          : []),
        ...(k === "parabola"
          ? [
              slip(
                Math.sqrt(6 / L ** 3),
                t(
                  "Square $\\psi$ before integrating: $\\int_0^{L} x^{2}(L - x)^{2}dx = \\frac{L^{5}}{30}$.",
                  "积分前先平方：$\\int_0^{L} x^{2}(L - x)^{2}dx = \\frac{L^{5}}{30}$。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `The integral of $|\\psi|^{2}$ over the domain is $${integral}$ with ${k === "exp" || k === "twoexp" ? "$a" : "$L"} = ${L}$. Setting it equal to 1:

$$A = ${s(A)}\\ ${unitTex}.$$

**Check.** Putting $A$ back, $(${s(A, 4)})^{2} \\times ${s(1 / (A * A), 4)} \\approx 1$, the total probability. ✓`,
        `$|\\psi|^{2}$ 在该区域上的积分为 $${integral}$，其中 ${k === "exp" || k === "twoexp" ? "$a" : "$L"} = ${L}$。令其等于 1：

$$A = ${s(A)}\\ ${unitTex}.$$

**检验。** 把 $A$ 代回，$(${s(A, 4)})^{2} \\times ${s(1 / (A * A), 4)} \\approx 1$，即总概率。✓`,
      ),
    );
  },
};

/** regionCases are a shape, its scale in nm, and the region asked about: [from, to] in nm (for twoexp, |x| below the second). */
const regionCases: readonly (readonly [Shape, number, number, number])[] = [
  ["const", 2, 0.5, 1.2],
  ["linear", 1, 0, 0.5],
  ["exp", 0.2, 0, 0.1],
  ["twoexp", 1, 0, 0.5],
  ["linear", 2, 1, 2],
  ["exp", 0.5, 0.5, 1],
  ["const", 0.8, 0, 0.2],
  ["twoexp", 0.4, 0, 0.4],
  ["linear", 3, 2, 3],
  ["exp", 1, 0, 2],
  ["twoexp", 2, 0, 0.1],
  ["linear", 1, 0.25, 0.75],
];

/** probability gives the probability of the region and how it is found. */
const probabilityOf = (k: Shape, L: number, a: number, b: number): [number, string] => {
  switch (k) {
    case "const":
      return [(b - a) / L, `\\frac{b - a}{L} = \\frac{${b} - ${a}}{${L}}`];
    case "linear":
      return [(b ** 3 - a ** 3) / L ** 3, `\\frac{b^{3} - a^{3}}{L^{3}} = \\frac{${b}^{3} - ${a}^{3}}{${L}^{3}}`];
    case "exp":
      return [
        Math.exp((-2 * a) / L) - Math.exp((-2 * b) / L),
        `e^{-2x_1/a} - e^{-2x_2/a} = e^{-${s((2 * a) / L, 3)}} - e^{-${s((2 * b) / L, 3)}}`,
      ];
    default:
      return [1 - Math.exp((-2 * b) / L), `1 - e^{-2d/a} = 1 - e^{-${s((2 * b) / L, 3)}}`];
  }
};

const regionProbability: KnowledgePointDef = {
  id: "probability-in-a-region",
  title: t("The probability of a region", "在某一区域内的概率"),
  explanation: t(
    `The probability of finding the particle between $x_1$ and $x_2$ is the area under $|\\psi|^{2}$:

$$P = \\int_{x_1}^{x_2} |\\psi(x)|^{2}\\,dx.$$

For the normalized forms above:

- $\\psi = \\frac{1}{\\sqrt{L}}$ on $0 \\le x \\le L$: $P = \\frac{x_2 - x_1}{L}$, even spread.
- $\\psi = \\sqrt{\\frac{3}{L^{3}}}\\,x$ on $0 \\le x \\le L$: $P = \\frac{x_2^{3} - x_1^{3}}{L^{3}}$, weighted towards $L$.
- $\\psi = \\sqrt{\\frac{2}{a}}\\,e^{-x/a}$ for $x \\ge 0$: $P = e^{-2x_1/a} - e^{-2x_2/a}$.
- $\\psi = \\frac{1}{\\sqrt{a}}e^{-|x|/a}$: the probability within $|x| < d$ is $1 - e^{-2d/a}$.

> **Watch out.** Integrate $|\\psi|^{2}$, not $\\psi$: for the exponential, the exponent doubles to $-\\frac{2x}{a}$.`,
    `在 $x_1$ 与 $x_2$ 之间找到粒子的概率是 $|\\psi|^{2}$ 曲线下的面积：

$$P = \\int_{x_1}^{x_2} |\\psi(x)|^{2}\\,dx.$$

对上面的归一化形式：

- $0 \\le x \\le L$ 上 $\\psi = \\frac{1}{\\sqrt{L}}$：$P = \\frac{x_2 - x_1}{L}$，均匀分布。
- $0 \\le x \\le L$ 上 $\\psi = \\sqrt{\\frac{3}{L^{3}}}\\,x$：$P = \\frac{x_2^{3} - x_1^{3}}{L^{3}}$，偏向 $L$ 一侧。
- $x \\ge 0$ 时 $\\psi = \\sqrt{\\frac{2}{a}}\\,e^{-x/a}$：$P = e^{-2x_1/a} - e^{-2x_2/a}$。
- $\\psi = \\frac{1}{\\sqrt{a}}e^{-|x|/a}$：在 $|x| < d$ 内的概率为 $1 - e^{-2d/a}$。

> **注意。** 要积分 $|\\psi|^{2}$，不是 $\\psi$：对指数函数，指数加倍为 $-\\frac{2x}{a}$。`,
  ),
  generate(rng) {
    const [k, L, a, b] = rng.cycle(regionCases);
    const [P, how] = probabilityOf(k, L, a, b);
    const [formula, domain] = shapeTex(k, L);
    const region =
      k === "twoexp"
        ? t(`within $|x| < ${b}\\ \\mathrm{nm}$`, `在 $|x| < ${b}\\ \\mathrm{nm}$ 内`)
        : t(
            `between $x = ${a}\\ \\mathrm{nm}$ and $x = ${b}\\ \\mathrm{nm}$`,
            `在 $x = ${a}\\ \\mathrm{nm}$ 与 $x = ${b}\\ \\mathrm{nm}$ 之间`,
          );
    const wrong =
      k === "const"
        ? (b - a) / L / 2
        : k === "linear"
          ? (b * b - a * a) / (L * L)
          : k === "exp"
            ? Math.exp(-a / L) - Math.exp(-b / L)
            : 1 - Math.exp(-b / L);
    return ask(
      t(
        `A particle has the normalized wave function $${formula}$ for $${domain}$${k === "exp" || k === "twoexp" ? "" : ", zero elsewhere"}. What is the probability of finding it ${region.en}?`,
        `粒子的归一化波函数在 $${domain}$ 内为 $${formula}$${k === "exp" || k === "twoexp" ? "" : "，其他地方为零"}。${region["zh-CN"]}找到它的概率是多少？`,
      ),
      P,
      "",
      [
        slip(
          wrong,
          k === "const"
            ? t("For an even spread the probability is the fraction of the length.", "均匀分布时，概率就是长度所占的比例。")
            : t("Integrate $|\\psi|^{2}$, not $\\psi$.", "要积分 $|\\psi|^{2}$，不是 $\\psi$。"),
        ),
        ...(k !== "const" ? [slip(1 - P, t("That is the probability of being outside the region.", "那是在该区域外的概率。"))] : []),
      ],
      t(
        `The probability is the area under $|\\psi|^{2}$ over the region:

$$P = ${how} \\approx ${s(P)}.$$

**Check.** $0 < P < 1$${k === "linear" ? ", and the region nearer $L$ carries more, as $|\\psi|^{2}$ grows like $x^{2}$" : k === "const" ? ", in proportion to the length" : ", the density falling away from $x = 0$"}. ✓`,
        `概率是 $|\\psi|^{2}$ 在该区域上的面积：

$$P = ${how} \\approx ${s(P)}.$$

**检验。** $0 < P < 1$${k === "linear" ? "；$|\\psi|^{2}$ 随 $x^{2}$ 增大，所以靠近 $L$ 的区域概率更大" : k === "const" ? "，与长度成正比" : "，概率密度从 $x = 0$ 向外递减"}。✓`,
      ),
    );
  },
};

/** waveFunction teaches the meaning of the wave function, normalization and probabilities of regions. */
export const waveFunction: TopicDef = {
  id: "wave-function-and-probability",
  title: t("The Wave Function and Probability", "波函数与概率"),
  summary: t(
    "Interpret |ψ|² as a probability density, normalize simple wave functions, and find the probability of finding a particle in a region.",
    "把 |ψ|² 理解为概率密度，对简单的波函数归一化，并求在某一区域内找到粒子的概率。",
  ),
  strand: "modern",
  prerequisites: ["heisenberg-uncertainty-principle"],
  encompasses: [],
  intro: t(
    `If an electron is a wave, what is waving? The answer, given by Max Born in 1926, is probability: the wave function tells where the electron is likely to be found, not where it is.

The square of the wave function is a probability density. Its total over all space must be one, and its area over a region gives the chance of finding the particle there.

In this lesson we interpret, normalize and use wave functions.`,
    `如果电子是波，那么是什么在波动？玻恩在 1926 年给出的答案是：概率。波函数告诉我们电子可能在哪里被发现，而不是它在哪里。

波函数的平方是概率密度。它在全空间的总和必须为一，在某一区域上的面积给出在那里找到粒子的机会。

这节课理解、归一化和使用波函数。`,
  ),
  knowledgePoints: [meaningKp, normalizing, regionProbability],
};

// ---------------------------------------------------------------- a particle in an infinite well

/** boxE is the energy in eV of level n of an electron in an infinite well of width L nm. */
const boxE = (n: number, L: number) => (n * n * h * h) / (8 * me * (L * 1e-9) ** 2) / e;

/** wellPsi draws the first three states of an infinite well at their energies in units of E₁, as ψ or as |ψ|². */
function wellStates(square: boolean): string {
  const marks: Parameters<typeof graph>[1][number][] = [
    {
      kind: "line",
      points: [
        [1, 0],
        [1, 11],
      ],
    },
  ];
  for (const n of [1, 2, 3]) {
    const level = n * n;
    marks.push({
      kind: "line",
      points: [
        [0, level],
        [1, level],
      ],
      dashed: true,
    });
    const pts: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const x = i / 60;
      const w = Math.sin(n * Math.PI * x);
      pts.push([x, level + (square ? 1.6 * w * w : 0.9 * w)]);
    }
    marks.push({ kind: "line", points: pts, accent: true });
    marks.push({ kind: "label", at: [1, level], text: `n = ${n}`, dir: "e" });
  }
  return graph({ xMax: 1, xStep: 0.25, yMin: 0, yMax: 11, yStep: 1, xName: "x/L", yName: "E/E₁", yLabelEvery: 1 }, marks);
}

const psiFigure = fig(
  wellStates(false),
  "An infinite well from x = 0 to x = L, with energy in units of E₁ up the side. Dashed lines mark the levels E₁, 4E₁ and 9E₁; on each is drawn its wave function: half a wavelength for n = 1, a full wavelength for n = 2, one and a half for n = 3, all zero at the walls.",
  "从 x = 0 到 x = L 的无限深势阱，纵轴为以 E₁ 为单位的能量。虚线标出能级 E₁、4E₁ 和 9E₁；每条能级上画出相应的波函数：n = 1 为半个波长，n = 2 为一个波长，n = 3 为一个半波长，在两壁处都为零。",
);

const densityFigure = fig(
  wellStates(true),
  "The same infinite well, with the probability densities |ψ|² drawn on the levels E₁, 4E₁ and 9E₁: one hump for n = 1, two for n = 2, three for n = 3, falling to zero at the walls and at the nodes between the humps.",
  "同一个无限深势阱，在能级 E₁、4E₁ 和 9E₁ 上画出概率密度 |ψ|²：n = 1 有一个峰，n = 2 有两个，n = 3 有三个；在两壁和各峰之间的节点处降为零。",
);

/** BoxCase is the width of a well in nm and the level asked, or a level's energy in eV given and the width asked. */
type BoxCase = { readonly kind: "E"; readonly L: number; readonly n: number } | { readonly kind: "L"; readonly E1: number };

const boxCases: readonly BoxCase[] = [
  { kind: "E", L: 1, n: 1 },
  { kind: "E", L: 0.5, n: 2 },
  { kind: "L", E1: 1 },
  { kind: "E", L: 0.2, n: 1 },
  { kind: "E", L: 2, n: 3 },
  { kind: "L", E1: 0.1 },
  { kind: "E", L: 0.1, n: 1 },
  { kind: "E", L: 1, n: 4 },
  { kind: "L", E1: 10 },
  { kind: "E", L: 5, n: 2 },
  { kind: "E", L: 0.3, n: 3 },
  { kind: "L", E1: 0.01 },
];

const boxEnergy: KnowledgePointDef = {
  id: "energy-levels-in-a-box",
  title: t("Energy levels in an infinite well", "无限深势阱中的能级"),
  explanation: t(
    `A particle trapped between two impenetrable walls a distance $L$ apart must have $\\psi = 0$ at both, so a whole number of half-wavelengths fits: $\\lambda_n = \\frac{2L}{n}$. With $p = \\frac{h}{\\lambda}$ and $E = \\frac{p^{2}}{2m}$:

$$E_n = \\frac{n^{2}h^{2}}{8mL^{2}},\\qquad n = 1, 2, 3, \\dots$$

{{figure 0}}

The energy is **quantized**, rising as $n^{2}$: $E_1, 4E_1, 9E_1, \\dots$ The lowest, $E_1$, is not zero: the **zero-point energy**, as the uncertainty principle requires. A narrower well raises every level, as $\\frac{1}{L^{2}}$. The normalized states are $\\psi_n = \\sqrt{\\frac{2}{L}}\\sin\\frac{n\\pi x}{L}$.

> **Watch out.** Energies grow as $n^{2}$, not $n$: the levels spread apart as they rise, unlike hydrogen's, which crowd together.`,
    `被关在相距 $L$ 的两堵不可穿透的墙之间的粒子，在两墙处 $\\psi = 0$，所以只能容纳整数个半波长：$\\lambda_n = \\frac{2L}{n}$。由 $p = \\frac{h}{\\lambda}$ 和 $E = \\frac{p^{2}}{2m}$ 得

$$E_n = \\frac{n^{2}h^{2}}{8mL^{2}},\\qquad n = 1, 2, 3, \\dots$$

{{figure 0}}

能量是**量子化**的，按 $n^{2}$ 增大：$E_1, 4E_1, 9E_1, \\dots$ 最低的 $E_1$ 不为零：这是**零点能**，正如不确定关系所要求的。阱越窄，每个能级越高，按 $\\frac{1}{L^{2}}$ 变化。归一化的状态为 $\\psi_n = \\sqrt{\\frac{2}{L}}\\sin\\frac{n\\pi x}{L}$。

> **注意。** 能量按 $n^{2}$ 而不是 $n$ 增大：能级越高间隔越大，与氢原子能级越高越密集相反。`,
  ),
  figures: [psiFigure],
  generate(rng) {
    const f = rng.cycle(boxCases);
    const consts = t(
      " (Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$, $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)",
      "（取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）",
    );
    if (f.kind === "E") {
      const E = boxE(f.n, f.L);
      return ask(
        t(
          `An electron is trapped in an infinite well of width $${f.L}\\ \\mathrm{nm}$. What is the energy of level $n = ${f.n}$, in eV?${consts.en}`,
          `电子被困在宽度为 $${f.L}\\ \\mathrm{nm}$ 的无限深势阱中。能级 $n = ${f.n}$ 的能量是多少（eV）？${consts["zh-CN"]}`,
        ),
        E,
        "eV",
        [
          ...(f.n > 1
            ? [
                slip(f.n * boxE(1, f.L), t("Energies grow as $n^{2}$, not $n$.", "能量按 $n^{2}$ 增大，不是 $n$。")),
                slip(boxE(1, f.L), t("That is the ground level; multiply by $n^{2}$.", "那是基态能级；要乘以 $n^{2}$。")),
              ]
            : [
                slip(
                  4 * E,
                  t(
                    "The well holds half a wavelength: $\\lambda = 2L$, so the 8 in $8mL^{2}$.",
                    "阱中容纳半个波长：$\\lambda = 2L$，所以 $8mL^{2}$ 中是 8。",
                  ),
                ),
              ]),
          slip(E * e, t("That is in joules; divide by $1.6 \\times 10^{-19}$.", "那是焦耳；要除以 $1.6 \\times 10^{-19}$。"), "J"),
        ],
        t(
          `With $L = ${f.L} \\times 10^{-9}\\ \\mathrm{m}$:

$$E_{${f.n}} = \\frac{${f.n}^{2} \\times (6.63 \\times 10^{-34})^{2}}{8 \\times 9.11 \\times 10^{-31} \\times (${s(f.L * 1e-9)})^{2}} \\approx ${s(E * e)}\\ \\mathrm{J} \\approx ${sq(E, "eV")}.$$

**Check.** An electron in a well about a nanometre wide has levels of a fraction of an eV to a few eV; ${f.n > 1 ? `this is $${f.n * f.n}$ times $E_1 = ${s(boxE(1, f.L))}\\ \\mathrm{eV}$` : "narrower wells give higher energies"}. ✓`,
          `$L = ${f.L} \\times 10^{-9}\\ \\mathrm{m}$：

$$E_{${f.n}} = \\frac{${f.n}^{2} \\times (6.63 \\times 10^{-34})^{2}}{8 \\times 9.11 \\times 10^{-31} \\times (${s(f.L * 1e-9)})^{2}} \\approx ${s(E * e)}\\ \\mathrm{J} \\approx ${sq(E, "eV")}.$$

**检验。** 约一纳米宽势阱中的电子，能级在零点几到几 eV 之间；${f.n > 1 ? `这是 $E_1 = ${s(boxE(1, f.L))}\\ \\mathrm{eV}$ 的 $${f.n * f.n}$ 倍` : "阱越窄能量越高"}。✓`,
        ),
      );
    }
    const L = Math.sqrt((h * h) / (8 * me * f.E1 * e)) * 1e9;
    return ask(
      t(
        `How wide must an infinite well be for an electron's ground-state energy to be $${f.E1}\\ \\mathrm{eV}$? Give it in nm.${consts.en}`,
        `无限深势阱要多宽，电子的基态能量才为 $${f.E1}\\ \\mathrm{eV}$？用 nm 表示。${consts["zh-CN"]}`,
      ),
      L,
      "nm",
      [
        slip(L * L, t("Take the square root: $L = \\frac{h}{\\sqrt{8mE_1}}$.", "要开平方：$L = \\frac{h}{\\sqrt{8mE_1}}$。")),
        slip(L * Math.sqrt(e), t("Convert the energy to joules first.", "先把能量化为焦耳。")),
      ],
      t(
        `Solve $E_1 = \\frac{h^{2}}{8mL^{2}}$ for $L$, with $E_1 = ${f.E1} \\times 1.6 \\times 10^{-19} = ${s(f.E1 * e)}\\ \\mathrm{J}$:

$$L = \\frac{h}{\\sqrt{8mE_1}} = \\frac{6.63 \\times 10^{-34}}{\\sqrt{8 \\times 9.11 \\times 10^{-31} \\times ${s(f.E1 * e)}}} \\approx ${s(L * 1e-9)}\\ \\mathrm{m} = ${sq(L, "nm")}.$$

**Check.** Larger energies need narrower wells: $L \\propto \\frac{1}{\\sqrt{E_1}}$. ✓`,
        `由 $E_1 = \\frac{h^{2}}{8mL^{2}}$ 解出 $L$，$E_1 = ${f.E1} \\times 1.6 \\times 10^{-19} = ${s(f.E1 * e)}\\ \\mathrm{J}$：

$$L = \\frac{h}{\\sqrt{8mE_1}} = \\frac{6.63 \\times 10^{-34}}{\\sqrt{8 \\times 9.11 \\times 10^{-31} \\times ${s(f.E1 * e)}}} \\approx ${s(L * 1e-9)}\\ \\mathrm{m} = ${sq(L, "nm")}.$$

**检验。** 能量越大，阱越窄：$L \\propto \\frac{1}{\\sqrt{E_1}}$。✓`,
      ),
    );
  },
};

/** photonBoxCases are a well's width in nm and the upper and lower levels of a transition. */
const photonBoxCases: readonly (readonly [number, number, number])[] = [
  [1, 2, 1],
  [0.5, 3, 1],
  [1, 3, 2],
  [2, 2, 1],
  [0.8, 4, 3],
  [1.5, 3, 1],
  [0.3, 2, 1],
  [1, 4, 1],
  [0.6, 3, 2],
  [2, 4, 2],
  [1.2, 2, 1],
  [0.7, 5, 4],
];

const boxPhoton: KnowledgePointDef = {
  id: "photons-from-a-box",
  title: t("Photons from transitions in a well", "势阱中跃迁发出的光子"),
  explanation: t(
    `An electron dropping from level $m$ to level $n$ of a well gives out a photon carrying the difference:

$$\\frac{hc}{\\lambda} = E_m - E_n = (m^{2} - n^{2})E_1.$$

Work out $E_1$ in eV, multiply by $m^{2} - n^{2}$, then $\\lambda = \\frac{1240\\ \\mathrm{eV \\cdot nm}}{\\Delta E}$. Absorption works the other way, lifting the electron by a photon of the same energy. Dye molecules, whose electrons roam along a chain about a nanometre long, owe their colours to this.

> **Watch out.** The factor is $m^{2} - n^{2}$, not $(m - n)^{2}$: from 3 to 2 it is $5$, not $1$.`,
    `电子从势阱的能级 $m$ 跃迁到能级 $n$，发出携带能量差的光子：

$$\\frac{hc}{\\lambda} = E_m - E_n = (m^{2} - n^{2})E_1.$$

先求出 $E_1$（eV），乘以 $m^{2} - n^{2}$，再求 $\\lambda = \\frac{1240\\ \\mathrm{eV \\cdot nm}}{\\Delta E}$。吸收过程相反，电子吸收同样能量的光子而跃升。染料分子中的电子沿约一纳米长的分子链运动，它们的颜色就来源于此。

> **注意。** 因子是 $m^{2} - n^{2}$，不是 $(m - n)^{2}$：从 3 到 2 是 $5$，不是 $1$。`,
  ),
  generate(rng) {
    const [L, m, n] = rng.cycle(photonBoxCases);
    const E1 = boxE(1, L);
    const dE = (m * m - n * n) * E1;
    const lambda = 1240 / dE;
    return ask(
      t(
        `An electron in an infinite well of width $${L}\\ \\mathrm{nm}$ drops from level $${m}$ to level $${n}$. What is the wavelength of the photon given out? (Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$, $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$, $hc = 1240\\ \\mathrm{eV \\cdot nm}$.)`,
        `宽度为 $${L}\\ \\mathrm{nm}$ 的无限深势阱中的电子从能级 $${m}$ 跃迁到能级 $${n}$。发出的光子波长是多少？（取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$，$hc = 1240\\ \\mathrm{eV \\cdot nm}$。）`,
      ),
      lambda,
      "nm",
      [
        slip(
          1240 / ((m - n) ** 2 * E1),
          t(
            "The energy difference is $(m^{2} - n^{2})E_1$, not $(m - n)^{2}E_1$.",
            "能量差是 $(m^{2} - n^{2})E_1$，不是 $(m - n)^{2}E_1$。",
          ),
        ),
        slip(
          1240 / (m * m * E1),
          t("Use the difference of the levels, not the upper level's energy.", "要用两能级之差，不是上能级的能量。"),
        ),
      ],
      t(
        `$E_1 = \\frac{h^{2}}{8mL^{2}} \\approx ${s(E1, 4)}\\ \\mathrm{eV}$ for this well, so the photon carries

$$\\Delta E = (${m}^{2} - ${n}^{2})E_1 = ${m * m - n * n} \\times ${s(E1, 4)} \\approx ${s(dE, 4)}\\ \\mathrm{eV},\\qquad \\lambda = \\frac{1240}{${s(dE, 4)}} \\approx ${sq(lambda, "nm")}.$$

**Check.** ${lambda > 380 && lambda < 750 ? "It is visible light, like the colours of dye molecules." : lambda < 380 ? "Narrow wells or large jumps give ultraviolet." : "Wide wells or small jumps give infrared."} ✓`,
        `该势阱的 $E_1 = \\frac{h^{2}}{8mL^{2}} \\approx ${s(E1, 4)}\\ \\mathrm{eV}$，所以光子携带

$$\\Delta E = (${m}^{2} - ${n}^{2})E_1 = ${m * m - n * n} \\times ${s(E1, 4)} \\approx ${s(dE, 4)}\\ \\mathrm{eV},\\qquad \\lambda = \\frac{1240}{${s(dE, 4)}} \\approx ${sq(lambda, "nm")}.$$

**检验。** ${lambda > 380 && lambda < 750 ? "这是可见光，正如染料分子的颜色。" : lambda < 380 ? "窄阱或大跃迁给出紫外光。" : "宽阱或小跃迁给出红外光。"}✓`,
      ),
    );
  },
};

/** boxRegionCases are a level and a region of the well as fractions of L. */
const boxRegionCases: readonly (readonly [number, number, number])[] = [
  [1, 0, 0.25],
  [1, 0.25, 0.75],
  [2, 0, 0.25],
  [2, 0.25, 0.5],
  [1, 0.4, 0.6],
  [3, 0, 1 / 3],
  [2, 0.4, 0.6],
  [1, 0, 0.1],
  [3, 0.4, 0.6],
  [1, 0, 0.5],
  [2, 0, 0.1],
  [3, 0, 0.5],
];

/** boxP is the probability of finding a particle in level n of an infinite well between a and b, as fractions of L. */
const boxP = (n: number, a: number, b: number) =>
  b - a - (Math.sin(2 * n * Math.PI * b) - Math.sin(2 * n * Math.PI * a)) / (2 * n * Math.PI);

/** frac writes a fraction of L. */
const frac = (x: number) => (Math.abs(x - 1 / 3) < 1e-9 ? "\\frac{L}{3}" : x === 0 ? "0" : `${x}L`);

const boxRegion: KnowledgePointDef = {
  id: "probability-in-a-box",
  title: t("Where the particle in a well is found", "势阱中粒子的位置概率"),
  explanation: t(
    `In level $n$, $|\\psi_n|^{2} = \\frac{2}{L}\\sin^{2}\\frac{n\\pi x}{L}$: $n$ humps, with nodes where the particle is never found.

{{figure 0}}

Integrating, the probability between $x = a$ and $x = b$ is

$$P = \\frac{b - a}{L} - \\frac{1}{2n\\pi}\\left[\\sin\\frac{2n\\pi b}{L} - \\sin\\frac{2n\\pi a}{L}\\right].$$

In the ground state the particle is most likely near the middle; in level 2 it is never found at the middle. For large $n$ the humps crowd together and the probability approaches the classical even spread, $\\frac{b - a}{L}$: the **correspondence principle**.

> **Watch out.** Work the sines in radians: $\\frac{2n\\pi b}{L}$ is an angle in radians.`,
    `在能级 $n$ 中，$|\\psi_n|^{2} = \\frac{2}{L}\\sin^{2}\\frac{n\\pi x}{L}$：有 $n$ 个峰，在节点处永远找不到粒子。

{{figure 0}}

积分得在 $x = a$ 与 $x = b$ 之间的概率为

$$P = \\frac{b - a}{L} - \\frac{1}{2n\\pi}\\left[\\sin\\frac{2n\\pi b}{L} - \\sin\\frac{2n\\pi a}{L}\\right].$$

基态时粒子最可能在中间附近；能级 2 时在正中间永远找不到它。$n$ 很大时峰变得密集，概率趋于经典的均匀分布 $\\frac{b - a}{L}$：这就是**对应原理**。

> **注意。** 正弦用弧度计算：$\\frac{2n\\pi b}{L}$ 是以弧度为单位的角。`,
  ),
  figures: [densityFigure],
  generate(rng) {
    const [n, a, b] = rng.cycle(boxRegionCases);
    const P = boxP(n, a, b);
    const pts: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const x = i / 60;
      pts.push([x, 2 * Math.sin(n * Math.PI * x) ** 2]);
    }
    const shade: [number, number][] = [[a, 0]];
    for (let i = 0; i <= 30; i++) {
      const x = a + ((b - a) * i) / 30;
      shade.push([x, 2 * Math.sin(n * Math.PI * x) ** 2]);
    }
    shade.push([b, 0]);
    const figure = fig(
      graph({ xMax: 1, xStep: 0.25, yMin: 0, yMax: 2.4, yStep: 0.5, xName: "x/L", yName: "|ψ|²·L" }, [
        { kind: "area", points: shade },
        { kind: "line", points: pts, accent: true },
      ]),
      `The probability density |ψ|² of level ${n} of an infinite well, from x = 0 to x = L, peaking at 2/L; the region from ${s(a, 3)}L to ${s(b, 3)}L is shaded.`,
      `无限深势阱能级 ${n} 的概率密度 |ψ|²，从 x = 0 到 x = L，峰值为 2/L；从 ${s(a, 3)}L 到 ${s(b, 3)}L 的区域涂上了阴影。`,
    );
    return drawn(
      ask(
        t(
          `A particle is in level $n = ${n}$ of an infinite well of width $L$. What is the probability of finding it between $x = ${frac(a)}$ and $x = ${frac(b)}$? The figure shows $|\\psi|^{2}$ with the region shaded.`,
          `粒子处于宽度为 $L$ 的无限深势阱的能级 $n = ${n}$。在 $x = ${frac(a)}$ 与 $x = ${frac(b)}$ 之间找到它的概率是多少？图中画出了 $|\\psi|^{2}$，并给该区域涂上了阴影。`,
        ),
        P,
        "",
        [
          ...(Math.abs(P - (b - a)) > 0.02
            ? [
                slip(
                  b - a,
                  t(
                    "That is the classical even spread; the quantum density has humps and nodes.",
                    "那是经典的均匀分布；量子的概率密度有峰和节点。",
                  ),
                ),
              ]
            : []),
          slip(
            b - a + (Math.sin(2 * n * Math.PI * b) - Math.sin(2 * n * Math.PI * a)) / (2 * n * Math.PI),
            t(
              "Subtract the sine term: $\\sin^{2}\\theta = \\frac{1 - \\cos 2\\theta}{2}$.",
              "正弦项要减去：$\\sin^{2}\\theta = \\frac{1 - \\cos 2\\theta}{2}$。",
            ),
          ),
        ],
        t(
          `With $a = ${s(a, 4)}L$ and $b = ${s(b, 4)}L$:

$$P = ${s(b - a, 4)} - \\frac{1}{${2 * n}\\pi}\\left[\\sin(${s(2 * n * b, 4)}\\pi) - \\sin(${s(2 * n * a, 4)}\\pi)\\right] \\approx ${s(P)}.$$

**Check.** Compare the classical $${s(b - a)}$: the region ${P > b - a ? "takes in more of the humps of" : "lies more towards the nodes of"} $|\\psi|^{2}$. ✓`,
          `$a = ${s(a, 4)}L$，$b = ${s(b, 4)}L$：

$$P = ${s(b - a, 4)} - \\frac{1}{${2 * n}\\pi}\\left[\\sin(${s(2 * n * b, 4)}\\pi) - \\sin(${s(2 * n * a, 4)}\\pi)\\right] \\approx ${s(P)}.$$

**检验。** 与经典值 $${s(b - a)}$ 比较：该区域${P > b - a ? "包含了 $|\\psi|^{2}$ 较多的峰" : "更靠近 $|\\psi|^{2}$ 的节点"}。✓`,
        ),
      ),
      figure,
    );
  },
};

/** infiniteWell teaches the energy levels, transitions and probabilities of a particle in an infinite well. */
export const infiniteWell: TopicDef = {
  id: "particle-in-an-infinite-well",
  title: t("A Particle in an Infinite Well", "无限深势阱中的粒子"),
  summary: t(
    "Find the energy levels Eₙ = n²h²/8mL² of a particle in a box, the wavelengths of its transitions, and the probability of finding it in part of the box.",
    "求盒中粒子的能级 Eₙ = n²h²/8mL²、跃迁的波长，以及在盒子某一部分找到它的概率。",
  ),
  strand: "modern",
  prerequisites: ["wave-function-and-probability", "bohr-model"],
  encompasses: [],
  intro: t(
    `Trap a matter wave between two walls and only standing waves survive, like the notes of a guitar string. Each fits a whole number of half-wavelengths, so each has its own energy, and no other energy is allowed.

This simplest model already shows the main features of quantum systems: quantized energies, a zero-point energy and probability densities with nodes.

In this lesson we work out the energies, spectra and probabilities of a particle in a box.`,
    `把物质波关在两堵墙之间，只有驻波能存在，就像吉他弦的音。每个驻波容纳整数个半波长，所以各有自己的能量，不允许其他能量。

这个最简单的模型已经显示了量子系统的主要特征：量子化的能量、零点能，以及带节点的概率密度。

这节课求盒中粒子的能量、光谱和概率。`,
  ),
  knowledgePoints: [boxEnergy, boxPhoton, boxRegion],
};

// ---------------------------------------------------------------- finite wells and tunnelling

/** kappa is the decay constant in 1/m of the wave function of a particle of mass m (kg) under a barrier U − E (J) above it. */
const kappa = (m: number, gap: number) => Math.sqrt(2 * m * gap) / hbar;
const tunnelConsts = t(
  ` (Take $${hbarTex}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$, $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)`,
  `（取 $${hbarTex}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）`,
);

/** finiteWell draws the ground state of a finite well: the walls of height U, the level E and ψ curving inside and dying away outside. */
function finiteWell(): string {
  const [a, b, level] = [1.2, 2.8, 1.2];
  const k = Math.PI / 2.4;
  const edge = Math.cos(k * ((b - a) / 2));
  const kap = k * Math.tan(k * ((b - a) / 2));
  const psi = (x: number) => {
    const u = x - 2;
    if (Math.abs(u) <= (b - a) / 2) return Math.cos(k * u);
    return edge * Math.exp(-kap * (Math.abs(u) - (b - a) / 2));
  };
  const pts: [number, number][] = [];
  for (let i = 0; i <= 80; i++) {
    const x = (4 * i) / 80;
    pts.push([x, level + 0.9 * psi(x)]);
  }
  return graph({ xMax: 4, xStep: 0.4, yMin: 0, yMax: 3.4, yStep: 0.4, xName: "x", yName: "E", xLabelEvery: 100, yLabelEvery: 100 }, [
    {
      kind: "line",
      points: [
        [0, 2.6],
        [a, 2.6],
        [a, 0],
        [b, 0],
        [b, 2.6],
        [4, 2.6],
      ],
    },
    {
      kind: "line",
      points: [
        [0, level],
        [4, level],
      ],
      dashed: true,
    },
    { kind: "line", points: pts, accent: true },
    { kind: "label", at: [4, 2.6], text: "U", dir: "n" },
    { kind: "label", at: [0.2, level], text: "E", dir: "n" },
    { kind: "label", at: [2, 2.25], text: "ψ", dir: "n" },
  ]);
}

const finiteFigure = fig(
  finiteWell(),
  "A finite well: the potential is zero between two walls and U outside them. A dashed line marks the ground level E, below U. On it the wave function ψ arches inside the well and does not stop at the walls but dies away smoothly into the walls on both sides.",
  "有限深势阱：两壁之间势能为零，外侧为 U。虚线标出低于 U 的基态能级 E。在它上面画出波函数 ψ：在阱内呈拱形，到达壁处并不终止，而是向两侧壁内平滑地衰减。",
);

/** depthCases are a particle (electron, gap in eV; or proton, gap in MeV) and its energy below the top of the barrier. */
const depthCases: readonly (readonly ["e" | "p", number])[] = [
  ["e", 1],
  ["e", 4],
  ["p", 10],
  ["e", 0.5],
  ["e", 10],
  ["p", 1],
  ["e", 0.1],
  ["e", 2.5],
  ["p", 30],
  ["e", 6],
  ["e", 0.02],
  ["p", 5],
];

const penetration: KnowledgePointDef = {
  id: "penetration-depth",
  title: t("How far a wave function reaches into a wall", "波函数深入势垒的距离"),
  explanation: t(
    `In a **finite** well the walls have height $U$. A particle with energy $E < U$ is still bound, but its wave function does not stop at the wall: inside it, where classically it could never be, it dies away as

$$\\psi \\propto e^{-\\kappa x},\\qquad \\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}.$$

{{figure 0}}

The **penetration depth** $\\delta = \\frac{1}{\\kappa}$ is how far in $\\psi$ falls by a factor $e$ (and $|\\psi|^{2}$ by $e^{2}$). For an electron $1\\ \\mathrm{eV}$ below the top it is about $0.2\\ \\mathrm{nm}$, an atom's width; for a heavier particle or a higher wall it is shorter.

Because $\\psi$ leaks out, the wave fits more room than the well, so every level lies **below** the infinite well's, and there are only finitely many bound levels.

> **Watch out.** Use the gap $U - E$, not $U$ or $E$ alone, and convert it to joules.`,
    `在**有限深**势阱中，壁的高度为 $U$。能量 $E < U$ 的粒子仍被束缚，但它的波函数不在壁处终止：在壁内——经典上粒子永远到不了的地方——它按下式衰减

$$\\psi \\propto e^{-\\kappa x},\\qquad \\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}.$$

{{figure 0}}

**穿透深度** $\\delta = \\frac{1}{\\kappa}$ 是 $\\psi$ 减小到 $\\frac{1}{e}$（$|\\psi|^{2}$ 减小到 $\\frac{1}{e^{2}}$）所深入的距离。对比势垒顶低 $1\\ \\mathrm{eV}$ 的电子，它约为 $0.2\\ \\mathrm{nm}$，相当于一个原子的宽度；粒子越重或壁越高，它越短。

由于 $\\psi$ 渗出阱外，波拥有比阱更大的空间，所以每个能级都**低于**无限深势阱的能级，而且束缚能级只有有限个。

> **注意。** 要用差值 $U - E$，而不是单独的 $U$ 或 $E$，并且要化为焦耳。`,
  ),
  figures: [finiteFigure],
  generate(rng) {
    const [who, gap] = rng.cycle(depthCases);
    const electron = who === "e";
    const m = electron ? me : mp;
    const gapJ = gap * e * (electron ? 1 : 1e6);
    const d = 1 / kappa(m, gapJ);
    const unit = electron ? "nm" : "fm";
    const scale = electron ? 1e9 : 1e15;
    return ask(
      t(
        `${electron ? "An electron" : "A proton (mass $1.67 \\times 10^{-27}\\ \\mathrm{kg}$)"} meets a barrier whose top is $${gap}\\ \\mathrm{${electron ? "eV" : "MeV"}}$ above its energy. What is the penetration depth $\\frac{1}{\\kappa}$ of its wave function into the barrier, in ${unit}?${tunnelConsts.en}`,
        `${electron ? "电子" : "质子（质量 $1.67 \\times 10^{-27}\\ \\mathrm{kg}$）"}遇到一个势垒，势垒顶比它的能量高 $${gap}\\ \\mathrm{${electron ? "eV" : "MeV"}}$。它的波函数深入势垒的穿透深度 $\\frac{1}{\\kappa}$ 是多少（${unit}）？${tunnelConsts["zh-CN"]}`,
      ),
      d * scale,
      unit,
      [
        slip(
          d * scale * Math.sqrt(2),
          t(
            "$\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}$: keep the 2 under the root.",
            "$\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}$：根号下有 2。",
          ),
        ),
        slip((hbar / (2 * m * gapJ)) * scale, t("Take the square root of $2m(U - E)$.", "要对 $2m(U - E)$ 开平方。")),
        slip(d * scale * 2 * Math.PI, t("Use $\\hbar$, not $h$.", "要用 $\\hbar$，不是 $h$。")),
      ],
      t(
        `$U - E = ${gap}\\ \\mathrm{${electron ? "eV" : "MeV"}} = ${s(gapJ)}\\ \\mathrm{J}$, so

$$\\kappa = \\frac{\\sqrt{2 \\times ${electron ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}"} \\times ${s(gapJ)}}}{1.055 \\times 10^{-34}} \\approx ${s(1 / d)}\\ \\mathrm{m^{-1}},\\qquad \\frac{1}{\\kappa} \\approx ${s(d)}\\ \\mathrm{m} = ${sq(d * scale, unit)}.$$

**Check.** ${electron ? "Electrons a few eV below a barrier reach into it a fraction of a nanometre, about an atom's size." : "A proton, far heavier and far deeper below, reaches only a few femtometres, a nucleus's size."} ✓`,
        `$U - E = ${gap}\\ \\mathrm{${electron ? "eV" : "MeV"}} = ${s(gapJ)}\\ \\mathrm{J}$，所以

$$\\kappa = \\frac{\\sqrt{2 \\times ${electron ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}"} \\times ${s(gapJ)}}}{1.055 \\times 10^{-34}} \\approx ${s(1 / d)}\\ \\mathrm{m^{-1}},\\qquad \\frac{1}{\\kappa} \\approx ${s(d)}\\ \\mathrm{m} = ${sq(d * scale, unit)}.$$

**检验。** ${electron ? "比势垒顶低几 eV 的电子只深入零点几纳米，约为原子大小。" : "质子重得多、又低得多，只深入几飞米，约为原子核大小。"}✓`,
      ),
    );
  },
};

/** TunnelCase is a barrier U − E in eV and a width in nm for T, or the width in nm added to a barrier, for the factor T falls by. */
type TunnelCase =
  | { readonly ask: "T"; readonly gap: number; readonly L: number }
  | { readonly ask: "ratio"; readonly gap: number; readonly dL: number };

const tunnelCases: readonly TunnelCase[] = [
  { ask: "T", gap: 1, L: 0.5 },
  { ask: "ratio", gap: 4, dL: 0.1 },
  { ask: "T", gap: 2, L: 0.3 },
  { ask: "T", gap: 0.5, L: 1 },
  { ask: "ratio", gap: 1, dL: 0.2 },
  { ask: "T", gap: 5, L: 0.2 },
  { ask: "T", gap: 3, L: 0.4 },
  { ask: "ratio", gap: 0.25, dL: 0.5 },
  { ask: "T", gap: 0.1, L: 2 },
  { ask: "T", gap: 4, L: 0.15 },
  { ask: "ratio", gap: 9, dL: 0.05 },
  { ask: "T", gap: 1.5, L: 0.6 },
];

const tunnelling: KnowledgePointDef = {
  id: "tunnelling-probability",
  title: t("The probability of tunnelling", "隧穿概率"),
  explanation: t(
    `A barrier of height $U$ and width $L$ stands in the way of a particle of energy $E < U$. Since $\\psi$ only dies away inside the barrier, a little of it emerges on the far side: the particle **tunnels** through with probability roughly

$$T \\approx e^{-2\\kappa L},\\qquad \\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}.$$

Because $T$ depends exponentially on $L$, widening the barrier by $\\Delta L$ multiplies $T$ by $e^{-2\\kappa\\Delta L}$, however wide it was before. The scanning tunnelling microscope uses this: a tenth of a nanometre change in the gap changes the current by a factor of about ten. Alpha decay and fusion in the Sun are tunnelling too.

> **Watch out.** The exponent is $2\\kappa L$, from $|\\psi|^{2}$; and an estimate this sensitive needs $\\kappa$ to several figures.`,
    `高为 $U$、宽为 $L$ 的势垒挡住了能量 $E < U$ 的粒子。由于 $\\psi$ 在势垒内只是衰减，有一小部分到达另一侧：粒子以约为下式的概率**隧穿**过去

$$T \\approx e^{-2\\kappa L},\\qquad \\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}.$$

由于 $T$ 与 $L$ 成指数关系，势垒加宽 $\\Delta L$ 会使 $T$ 乘以 $e^{-2\\kappa\\Delta L}$，无论原来多宽。扫描隧道显微镜利用了这一点：间隙变化零点一纳米，电流约变化十倍。α 衰变和太阳中的聚变也是隧穿。

> **注意。** 指数是 $2\\kappa L$，来自 $|\\psi|^{2}$；如此敏感的估计需要 $\\kappa$ 保留好几位有效数字。`,
  ),
  generate(rng) {
    const f = rng.cycle(tunnelCases);
    const k = kappa(me, f.gap * e);
    if (f.ask === "T") {
      const x = 2 * k * f.L * 1e-9;
      const T = Math.exp(-x);
      return quantityProblem({
        prompt: t(
          `An electron meets a barrier $${f.L}\\ \\mathrm{nm}$ wide whose top is $${f.gap}\\ \\mathrm{eV}$ above its energy. Estimate the probability that it tunnels through, using $T \\approx e^{-2\\kappa L}$.${tunnelConsts.en}`,
          `电子遇到一个宽 $${f.L}\\ \\mathrm{nm}$ 的势垒，势垒顶比它的能量高 $${f.gap}\\ \\mathrm{eV}$。用 $T \\approx e^{-2\\kappa L}$ 估计它隧穿过去的概率。${tunnelConsts["zh-CN"]}`,
        ),
        answer: sci(T),
        unit: "",
        tolerance: "0.03",
        mistakes: [
          slip(
            Math.exp(-x / 2),
            t(
              "The exponent is $2\\kappa L$: $|\\psi|^{2}$ falls twice as fast as $\\psi$.",
              "指数是 $2\\kappa L$：$|\\psi|^{2}$ 衰减得比 $\\psi$ 快一倍。",
            ),
          ),
          slip(x, t("That is the exponent; $T = e^{-2\\kappa L}$.", "那是指数；$T = e^{-2\\kappa L}$。")),
        ],
        solution: t(
          `$\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar} = \\frac{\\sqrt{2 \\times 9.11 \\times 10^{-31} \\times ${s(f.gap * e)}}}{1.055 \\times 10^{-34}} \\approx ${s(k, 4)}\\ \\mathrm{m^{-1}}$.

$$2\\kappa L = 2 \\times ${s(k, 4)} \\times ${s(f.L * 1e-9)} \\approx ${s(x, 4)},\\qquad T \\approx e^{-${s(x, 4)}} \\approx ${s(T)}.$$

**Check.** $T$ is small but not zero: ${T > 0.01 ? "thin, low barriers let a fair share through" : "each extra fraction of a nanometre cuts it sharply"}. ✓`,
          `$\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar} = \\frac{\\sqrt{2 \\times 9.11 \\times 10^{-31} \\times ${s(f.gap * e)}}}{1.055 \\times 10^{-34}} \\approx ${s(k, 4)}\\ \\mathrm{m^{-1}}$。

$$2\\kappa L = 2 \\times ${s(k, 4)} \\times ${s(f.L * 1e-9)} \\approx ${s(x, 4)},\\qquad T \\approx e^{-${s(x, 4)}} \\approx ${s(T)}.$$

**检验。** $T$ 很小但不为零：${T > 0.01 ? "又薄又低的势垒能让相当一部分通过" : "势垒每加宽零点几纳米，它都急剧减小"}。✓`,
        ),
      });
    }
    const x = 2 * k * f.dL * 1e-9;
    const ratio = Math.exp(x);
    return quantityProblem({
      prompt: t(
        `Electrons tunnel through a barrier whose top is $${f.gap}\\ \\mathrm{eV}$ above their energy. If the barrier is made $${f.dL}\\ \\mathrm{nm}$ wider, by what factor does the tunnelling probability fall, using $T \\approx e^{-2\\kappa L}$?${tunnelConsts.en}`,
        `电子隧穿一个势垒，势垒顶比电子能量高 $${f.gap}\\ \\mathrm{eV}$。若势垒加宽 $${f.dL}\\ \\mathrm{nm}$，用 $T \\approx e^{-2\\kappa L}$ 计算，隧穿概率减小为原来的几分之一（求减小的倍数）？${tunnelConsts["zh-CN"]}`,
      ),
      answer: sci(ratio),
      unit: "",
      tolerance: "0.03",
      mistakes: [
        slip(Math.exp(x / 2), t("The exponent is $2\\kappa\\Delta L$.", "指数是 $2\\kappa\\Delta L$。")),
        slip(
          1 / ratio,
          t(
            "That is the new $T$ as a fraction of the old; the question asks how many times smaller.",
            "那是新 $T$ 与原 $T$ 之比；题目问的是缩小的倍数。",
          ),
        ),
      ],
      solution: t(
        `$\\kappa = \\frac{\\sqrt{2 \\times 9.11 \\times 10^{-31} \\times ${s(f.gap * e)}}}{1.055 \\times 10^{-34}} \\approx ${s(k, 4)}\\ \\mathrm{m^{-1}}$. The ratio of the probabilities does not depend on the original width:

$$\\frac{T_{\\text{old}}}{T_{\\text{new}}} = e^{2\\kappa\\Delta L} = e^{2 \\times ${s(k, 4)} \\times ${s(f.dL * 1e-9)}} = e^{${s(x, 4)}} \\approx ${s(ratio)}.$$

**Check.** A barrier wider by less than a nanometre cuts the current by this large factor: the basis of the tunnelling microscope's sensitivity. ✓`,
        `$\\kappa = \\frac{\\sqrt{2 \\times 9.11 \\times 10^{-31} \\times ${s(f.gap * e)}}}{1.055 \\times 10^{-34}} \\approx ${s(k, 4)}\\ \\mathrm{m^{-1}}$。两概率之比与原来的宽度无关：

$$\\frac{T_{\\text{原}}}{T_{\\text{新}}} = e^{2\\kappa\\Delta L} = e^{2 \\times ${s(k, 4)} \\times ${s(f.dL * 1e-9)}} = e^{${s(x, 4)}} \\approx ${s(ratio)}.$$

**检验。** 势垒加宽不到一纳米就使电流减小这么多倍：这正是扫描隧道显微镜灵敏的原因。✓`,
      ),
    });
  },
};

const tunnelFacts: readonly Fact[] = [
  fact(
    [
      "How do the energy levels of a finite well compare with those of an infinite well of the same width?",
      "有限深势阱的能级与同宽度无限深势阱的能级相比如何？",
    ],
    ["Each is lower", "每个都更低"],
    [
      ["Each is higher", "每个都更高"],
      ["They are the same", "完全相同"],
      ["The ground level is higher, the rest lower", "基态更高，其余更低"],
    ],
    [
      "The wave leaks into the walls, so it has more room and a longer wavelength, which means less energy.",
      "波渗入壁内，所以空间更大、波长更长，能量也就更低。",
    ],
    finiteFigure,
  ),
  fact(
    ["How many bound levels does a finite well have?", "有限深势阱有多少个束缚能级？"],
    ["A limited number, at least one", "有限个，至少一个"],
    [
      ["Infinitely many, like the infinite well", "无穷多个，与无限深势阱一样"],
      ["Exactly one", "恰好一个"],
      ["None, since the particle can escape", "没有，因为粒子可以逃逸"],
    ],
    [
      "Only levels below the wall height $U$ are bound; above it the particle is free. A one-dimensional well always holds at least one.",
      "只有低于壁高 $U$ 的能级是束缚的；高于它粒子就自由了。一维势阱总至少有一个束缚能级。",
    ],
    finiteFigure,
  ),
  fact(
    ["In the figure, what is the wave function like inside the walls?", "图中，波函数在壁内是什么样的？"],
    ["It dies away exponentially", "按指数衰减"],
    [
      ["It is zero", "为零"],
      ["It oscillates with the same wavelength", "以同样的波长振荡"],
      ["It grows without limit", "无限增大"],
    ],
    [
      "Where $E < U$ the Schrödinger equation gives $\\psi \\propto e^{-\\kappa x}$: a decay, not a wave.",
      "在 $E < U$ 处，薛定谔方程给出 $\\psi \\propto e^{-\\kappa x}$：是衰减，不是波。",
    ],
    finiteFigure,
  ),
  fact(
    ["Which change most reduces the tunnelling probability through a barrier?", "哪种变化最能减小穿过势垒的隧穿概率？"],
    ["Doubling the barrier's width", "势垒宽度加倍"],
    [
      ["Lowering the barrier", "降低势垒"],
      ["Giving the particle more energy", "给粒子更多能量"],
      ["Using a lighter particle", "换用更轻的粒子"],
    ],
    [
      "$T \\approx e^{-2\\kappa L}$ falls exponentially with width; the other changes all reduce $\\kappa$ and raise $T$.",
      "$T \\approx e^{-2\\kappa L}$ 随宽度按指数减小；其他变化都使 $\\kappa$ 减小、$T$ 增大。",
    ],
  ),
  fact(
    ["Why do protons tunnel far less than electrons through the same barrier?", "为什么在同样的势垒下，质子的隧穿远少于电子？"],
    ["Their greater mass makes $\\kappa$ larger", "质量大使 $\\kappa$ 更大"],
    [
      ["Their positive charge", "它们带正电"],
      ["They are not waves", "它们不是波"],
      ["Their spin is different", "它们的自旋不同"],
    ],
    [
      "$\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}$ grows with $\\sqrt{m}$, and $T$ falls exponentially with $\\kappa$.",
      "$\\kappa = \\frac{\\sqrt{2m(U - E)}}{\\hbar}$ 随 $\\sqrt{m}$ 增大，$T$ 随 $\\kappa$ 按指数减小。",
    ],
  ),
  fact(
    ["Which of these depends on quantum tunnelling?", "下列哪一项依赖量子隧穿？"],
    ["Alpha decay of heavy nuclei", "重核的 α 衰变"],
    [
      ["The photoelectric effect", "光电效应"],
      ["Compton scattering", "康普顿散射"],
      ["Total internal reflection of light in glass", "光在玻璃中的全反射"],
    ],
    [
      "An alpha particle inside a nucleus has too little energy to climb the Coulomb barrier, yet escapes through it.",
      "原子核内的 α 粒子能量不足以越过库仑势垒，却能穿过它逃出。",
    ],
  ),
  fact(
    ["What makes the scanning tunnelling microscope so sensitive to height?", "扫描隧道显微镜为什么对高度如此敏感？"],
    ["The tunnelling current changes exponentially with the gap", "隧穿电流随间隙按指数变化"],
    [
      ["Its tip is sharper than an atom", "它的针尖比原子还尖"],
      ["It uses very short wavelength light", "它用波长很短的光"],
      ["Electrons travel faster near the surface", "电子在表面附近运动得更快"],
    ],
    [
      "Since $T \\approx e^{-2\\kappa L}$, a change of $0.1\\ \\mathrm{nm}$ in the gap changes the current by about ten times.",
      "由于 $T \\approx e^{-2\\kappa L}$，间隙变化 $0.1\\ \\mathrm{nm}$，电流约变化十倍。",
    ],
  ),
  fact(
    ["A particle tunnels through a barrier. How does its energy afterwards compare with before?", "粒子隧穿势垒后，能量与之前相比如何？"],
    ["It is the same", "相同"],
    [
      ["It is less, by the barrier height", "减少了势垒高度那么多"],
      ["It is more", "更多"],
      ["It is zero", "为零"],
    ],
    [
      "Tunnelling does not cost energy: the particle emerges with the energy it had, on the same level beyond the barrier.",
      "隧穿不消耗能量：粒子穿出后能量不变，仍在势垒另一侧的同一能级上。",
    ],
  ),
  fact(
    ["What happens to the bound levels as a finite well is made shallower?", "有限深势阱变浅时，束缚能级如何变化？"],
    ["Fewer remain bound", "剩下的束缚能级变少"],
    [
      ["More become bound", "更多能级变成束缚的"],
      ["They all rise above $U$ and stay bound", "全部升到 $U$ 以上并保持束缚"],
      ["Nothing changes", "没有变化"],
    ],
    [
      "Only levels below $U$ are bound; lowering $U$ pushes the top levels out of the well.",
      "只有低于 $U$ 的能级是束缚的；降低 $U$ 会把最上面的能级挤出势阱。",
    ],
  ),
  fact(
    [
      "Why could a classical ball never be found inside the walls of a well when $E < U$?",
      "当 $E < U$ 时，为什么经典小球永远不会出现在势阱壁内？",
    ],
    ["Its kinetic energy there would be negative", "那里它的动能将为负"],
    [
      ["The walls are solid", "壁是实心的"],
      ["Its speed there would exceed light", "那里它的速度会超过光速"],
      ["Its momentum would be zero", "它的动量会为零"],
    ],
    [
      "$K = E - U < 0$ is impossible for a classical particle; a quantum wave still reaches there, decaying.",
      "$K = E - U < 0$ 对经典粒子不可能；量子波仍能到达那里，只是在衰减。",
    ],
  ),
];

const tunnelFactsKp: KnowledgePointDef = {
  id: "finite-wells-and-tunnelling-facts",
  title: t("Finite wells and tunnelling in nature", "有限深势阱与自然界中的隧穿"),
  explanation: t(
    `Putting the ideas together:

- In a finite well $\\psi$ reaches into the walls, so every level is **lower** than in the infinite well, and only levels below $U$ are bound: a **limited number**, at least one in one dimension.
- Where $E < U$, $\\psi$ decays as $e^{-\\kappa x}$; a classical particle could never be there, as its kinetic energy would be negative.
- Through a barrier the probability $T \\approx e^{-2\\kappa L}$ falls fast with **width**, with **mass** and with **height** above the particle's energy. The particle emerges with the **same energy**.
- Tunnelling explains **alpha decay**, fusion in stars, the **scanning tunnelling microscope** and tunnel diodes and flash memory.

> **Watch out.** Tunnelling does not lower the barrier or borrow energy: the particle never has $E > U$.`,
    `综合起来：

- 在有限深势阱中，$\\psi$ 渗入壁内，所以每个能级都比无限深势阱的**低**，只有低于 $U$ 的能级是束缚的：数目**有限**，一维情况下至少一个。
- 在 $E < U$ 处，$\\psi$ 按 $e^{-\\kappa x}$ 衰减；经典粒子永远不会出现在那里，因为它的动能将为负。
- 穿过势垒的概率 $T \\approx e^{-2\\kappa L}$ 随**宽度**、**质量**以及高出粒子能量的**高度**迅速减小。粒子穿出时**能量不变**。
- 隧穿解释了 **α 衰变**、恒星中的聚变、**扫描隧道显微镜**，以及隧道二极管和闪存。

> **注意。** 隧穿不会降低势垒，也不借用能量：粒子的 $E$ 始终小于 $U$。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(tunnelFacts),
      t(
        "A finite well leaks: levels drop, and barriers pass a share falling as $e^{-2\\kappa L}$.",
        "有限深势阱会渗漏：能级降低，势垒按 $e^{-2\\kappa L}$ 透过一部分。",
      ),
    );
  },
};

/** finiteWellTopic teaches finite wells, penetration into walls and tunnelling. */
export const finiteWellTopic: TopicDef = {
  id: "finite-well-and-tunnelling",
  title: t("Finite Wells and Tunnelling", "有限深势阱与隧穿"),
  summary: t(
    "Find how far a wave function reaches into a wall, estimate tunnelling probabilities with T ≈ e^(−2κL), and explain finite wells and tunnelling in nature.",
    "求波函数深入壁内的距离，用 T ≈ e^(−2κL) 估计隧穿概率，并解释有限深势阱和自然界中的隧穿。",
  ),
  strand: "modern",
  prerequisites: ["particle-in-an-infinite-well"],
  encompasses: [],
  intro: t(
    `A ball rolling towards a hill too high for it always rolls back. An electron facing a barrier too high for it sometimes appears on the other side.

Real walls are never infinitely high. The wave function leaks into them, and if the wall is thin enough, out through them: quantum tunnelling, which powers the Sun and lets microscopes see single atoms.

In this lesson we work out how far waves reach into walls and how often particles tunnel through.`,
    `滚向高坡的小球，若坡太高，总会滚回来。而面对过高势垒的电子，有时却出现在另一侧。

真实的壁从来不是无限高的。波函数渗入其中，若壁足够薄，还能穿出去：这就是量子隧穿，它为太阳提供能量，也让显微镜看到单个原子。

这节课计算波深入壁内多远，以及粒子隧穿的频繁程度。`,
  ),
  knowledgePoints: [penetration, tunnelling, tunnelFactsKp],
};

// ---------------------------------------------------------------- the quantum harmonic oscillator

/** oscillatorFigure draws a parabolic potential with its equally spaced levels (n + ½)ħω. */
function oscillatorLevels(): string {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 60; i++) {
    const x = (4 * i) / 60;
    pts.push([x, 0.5 * ((x - 2) * 2.2) ** 2]);
  }
  const marks: Parameters<typeof graph>[1][number][] = [{ kind: "line", points: pts.filter((p) => p[1] <= 5) }];
  for (const n of [0, 1, 2, 3]) {
    const E = n + 0.5;
    const half = Math.sqrt(2 * E) / 2.2;
    marks.push({
      kind: "line",
      points: [
        [2 - half, E],
        [2 + half, E],
      ],
      accent: true,
    });
    marks.push({ kind: "label", at: [2 + half, E], text: `n = ${n}`, dir: "e" });
  }
  return graph({ xMax: 4, xStep: 0.5, yMin: 0, yMax: 5, yStep: 0.5, xName: "x", yName: "E/ħω", xLabelEvery: 100, yLabelEvery: 1 }, marks);
}

const oscillatorFigure = fig(
  oscillatorLevels(),
  "A parabolic potential U = ½kx² with its lowest four levels drawn across it at 0.5, 1.5, 2.5 and 3.5 in units of ħω, labelled n = 0 to 3: equally spaced, the lowest above the bottom.",
  "抛物线形势能 U = ½kx²，横画其最低的四个能级，位于 0.5、1.5、2.5 和 3.5（以 ħω 为单位），标为 n = 0 到 3：间距相等，最低能级在底部之上。",
);

/** OscCase gives ω in rad/s (or f in Hz) and the level n asked (−1: the spacing). */
const oscCases: readonly (readonly ["w" | "f", number, number])[] = [
  ["w", 1e15, 0],
  ["f", 5e13, 1],
  ["w", 2e14, 2],
  ["f", 1e14, 0],
  ["w", 5e14, -1],
  ["f", 8.66e13, 0],
  ["w", 3e15, 1],
  ["f", 2e13, 3],
  ["w", 1e14, 0],
  ["f", 6.5e13, -1],
  ["w", 8e14, 4],
  ["f", 1.2e14, 2],
];

const oscLevels: KnowledgePointDef = {
  id: "oscillator-energy-levels",
  title: t("Energy levels of a quantum oscillator", "量子谐振子的能级"),
  explanation: t(
    `A particle in the parabolic potential $U = \\frac{1}{2}kx^{2}$, with natural angular frequency $\\omega = \\sqrt{\\frac{k}{m}}$, has energies

$$E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega,\\qquad n = 0, 1, 2, \\dots$$

{{figure 0}}

The levels are **equally spaced** by $\\hbar\\omega$, which is Planck's quantum $hf$: the rule Planck guessed for blackbody radiation. The lowest, $\\frac{1}{2}\\hbar\\omega$, is the **zero-point energy**: even at absolute zero the oscillator cannot be still. Vibrating molecules and the atoms of a crystal are oscillators of this kind.

> **Watch out.** Counting starts at $n = 0$, and $\\hbar\\omega = hf$: use $\\hbar$ with $\\omega$, $h$ with $f$.`,
    `在抛物线势 $U = \\frac{1}{2}kx^{2}$ 中、固有角频率为 $\\omega = \\sqrt{\\frac{k}{m}}$ 的粒子，能量为

$$E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega,\\qquad n = 0, 1, 2, \\dots$$

{{figure 0}}

能级**等间距**，间隔为 $\\hbar\\omega$，也就是普朗克的能量子 $hf$：正是普朗克为黑体辐射猜出的规则。最低能级 $\\frac{1}{2}\\hbar\\omega$ 是**零点能**：即使在绝对零度，振子也不能静止。振动的分子和晶体中的原子就是这类振子。

> **注意。** 从 $n = 0$ 开始计数，且 $\\hbar\\omega = hf$：$\\hbar$ 与 $\\omega$ 搭配，$h$ 与 $f$ 搭配。`,
  ),
  figures: [oscillatorFigure],
  generate(rng) {
    const [kind, v, n] = rng.cycle(oscCases);
    const quantum = (kind === "w" ? hbar * v : h * v) / e;
    const E = n < 0 ? quantum : (n + 0.5) * quantum;
    const given =
      kind === "w"
        ? t(`angular frequency $\\omega = ${s(v)}\\ \\mathrm{rad/s}$`, `角频率 $\\omega = ${s(v)}\\ \\mathrm{rad/s}$`)
        : t(`frequency $f = ${s(v)}\\ \\mathrm{Hz}$`, `频率 $f = ${s(v)}\\ \\mathrm{Hz}$`);
    const what =
      n < 0
        ? t("the spacing between neighbouring levels", "相邻能级的间隔")
        : n === 0
          ? t("the zero-point energy", "零点能")
          : t(`the energy of level $n = ${n}$`, `能级 $n = ${n}$ 的能量`);
    return ask(
      t(
        `A quantum oscillator has natural ${given.en}. What is ${what.en}, in eV? (Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $${hbarTex}$, $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)`,
        `量子谐振子的固有${given["zh-CN"]}。${what["zh-CN"]}是多少（eV）？（取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$${hbarTex}$，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）`,
      ),
      E,
      "eV",
      [
        ...(n >= 0
          ? [
              slip(
                n === 0 ? quantum : n * quantum,
                n === 0
                  ? t(
                      "The lowest level is $\\frac{1}{2}\\hbar\\omega$, not $\\hbar\\omega$.",
                      "最低能级是 $\\frac{1}{2}\\hbar\\omega$，不是 $\\hbar\\omega$。",
                    )
                  : t(
                      "Add the half: $E_n = (n + \\frac{1}{2})\\hbar\\omega$.",
                      "要加上二分之一：$E_n = (n + \\frac{1}{2})\\hbar\\omega$。",
                    ),
              ),
            ]
          : [
              slip(
                quantum / 2,
                t(
                  "The spacing is a full $\\hbar\\omega$; $\\frac{1}{2}\\hbar\\omega$ is the zero-point energy.",
                  "间隔是整个 $\\hbar\\omega$；$\\frac{1}{2}\\hbar\\omega$ 是零点能。",
                ),
              ),
            ]),
        slip(
          kind === "w" ? E * 2 * Math.PI : E / (2 * Math.PI),
          kind === "w"
            ? t("With $\\omega$ use $\\hbar$, not $h$.", "与 $\\omega$ 搭配的是 $\\hbar$，不是 $h$。")
            : t("With $f$ use $h$, not $\\hbar$.", "与 $f$ 搭配的是 $h$，不是 $\\hbar$。"),
        ),
      ],
      t(
        `One quantum is ${kind === "w" ? `$\\hbar\\omega = 1.055 \\times 10^{-34} \\times ${s(v)}` : `$hf = 6.63 \\times 10^{-34} \\times ${s(v)}`} \\approx ${s(quantum * e)}\\ \\mathrm{J} = ${s(quantum, 4)}\\ \\mathrm{eV}$.

$$${n < 0 ? `\\Delta E = \\hbar\\omega` : `E_{${n}} = \\left(${n} + \\tfrac{1}{2}\\right)\\hbar\\omega = ${n + 0.5} \\times ${s(quantum, 4)}`} \\approx ${sq(E, "eV")}.$$

**Check.** ${n < 0 ? "Every neighbouring pair of levels is this far apart." : `It is $${n + 0.5}$ quanta, counting the half of the zero-point energy.`} ✓`,
        `一个能量子为 ${kind === "w" ? `$\\hbar\\omega = 1.055 \\times 10^{-34} \\times ${s(v)}` : `$hf = 6.63 \\times 10^{-34} \\times ${s(v)}`} \\approx ${s(quantum * e)}\\ \\mathrm{J} = ${s(quantum, 4)}\\ \\mathrm{eV}$。

$$${n < 0 ? `\\Delta E = \\hbar\\omega` : `E_{${n}} = \\left(${n} + \\tfrac{1}{2}\\right)\\hbar\\omega = ${n + 0.5} \\times ${s(quantum, 4)}`} \\approx ${sq(E, "eV")}.$$

**检验。** ${n < 0 ? "任意两个相邻能级都相隔这么多。" : `它是 $${n + 0.5}$ 个能量子，包括零点能的那一半。`}✓`,
      ),
    );
  },
};

/** vibrationCases are a spring constant in N/m and a (reduced) mass in kg of a vibrating molecule. */
const vibrationCases: readonly (readonly [number, number])[] = [
  [480, 1.63e-27],
  [1900, 1.14e-26],
  [520, 1.61e-27],
  [970, 8.37e-28],
  [1600, 1.33e-26],
  [410, 1.65e-27],
  [190, 3.8e-26],
  [575, 8.37e-28],
  [1140, 1.24e-26],
  [300, 1.6e-27],
  [2300, 1.17e-26],
  [760, 1.6e-27],
];

const oscPhoton: KnowledgePointDef = {
  id: "photons-from-an-oscillator",
  title: t("Light from vibrating molecules", "振动分子发出的光"),
  explanation: t(
    `A vibrating molecule behaves like a spring of stiffness $k$ joining its atoms, with the **reduced mass** $\\mu$ moving: $\\omega = \\sqrt{\\frac{k}{\\mu}}$. Light changes the vibration by one step at a time, $\\Delta n = \\pm 1$, so every photon it absorbs or emits carries exactly one quantum:

$$E_{\\gamma} = \\hbar\\omega,\\qquad \\lambda = \\frac{2\\pi c}{\\omega}.$$

For HCl, $k \\approx 480\\ \\mathrm{N/m}$ and $\\mu \\approx 1.63 \\times 10^{-27}\\ \\mathrm{kg}$, giving $\\lambda \\approx 3.5\\ \\mu\\mathrm{m}$, in the **infrared**: molecular vibrations are why greenhouse gases absorb infrared and why infrared spectra identify molecules.

> **Watch out.** $\\lambda = \\frac{c}{f} = \\frac{2\\pi c}{\\omega}$: do not forget the $2\\pi$ when you start from $\\omega$.`,
    `振动的分子就像用劲度系数为 $k$ 的弹簧把原子连在一起，运动的是**约化质量** $\\mu$：$\\omega = \\sqrt{\\frac{k}{\\mu}}$。光每次只使振动改变一级，$\\Delta n = \\pm 1$，所以它吸收或发出的每个光子恰好携带一个能量子：

$$E_{\\gamma} = \\hbar\\omega,\\qquad \\lambda = \\frac{2\\pi c}{\\omega}.$$

对 HCl，$k \\approx 480\\ \\mathrm{N/m}$，$\\mu \\approx 1.63 \\times 10^{-27}\\ \\mathrm{kg}$，得 $\\lambda \\approx 3.5\\ \\mu\\mathrm{m}$，在**红外**区：分子振动正是温室气体吸收红外线、红外光谱能鉴别分子的原因。

> **注意。** $\\lambda = \\frac{c}{f} = \\frac{2\\pi c}{\\omega}$：从 $\\omega$ 出发时别忘了 $2\\pi$。`,
  ),
  generate(rng) {
    const [k, mu] = rng.cycle(vibrationCases);
    const w = Math.sqrt(k / mu);
    const lambda = ((2 * Math.PI * c) / w) * 1e6;
    return ask(
      t(
        `A molecule vibrates like a spring of stiffness $${k}\\ \\mathrm{N/m}$ with reduced mass $${s(mu)}\\ \\mathrm{kg}$. What is the wavelength of the light it absorbs when its vibration goes up one level? (Take $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `某分子的振动相当于劲度系数为 $${k}\\ \\mathrm{N/m}$ 的弹簧，约化质量为 $${s(mu)}\\ \\mathrm{kg}$。它的振动升高一级时吸收的光波长是多少？（取 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      lambda,
      "µm",
      [
        slip(
          lambda / (2 * Math.PI),
          t("$\\lambda = \\frac{2\\pi c}{\\omega}$: include the $2\\pi$.", "$\\lambda = \\frac{2\\pi c}{\\omega}$：要包含 $2\\pi$。"),
        ),
        slip(
          ((2 * Math.PI * c) / Math.sqrt(mu / k)) * 1e6,
          t("$\\omega = \\sqrt{\\frac{k}{\\mu}}$, stiffness over mass.", "$\\omega = \\sqrt{\\frac{k}{\\mu}}$，劲度系数除以质量。"),
        ),
      ],
      t(
        `$\\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{${k}}{${s(mu)}}} \\approx ${s(w)}\\ \\mathrm{rad/s}$. The photon carries one quantum $\\hbar\\omega$, so its angular frequency is $\\omega$ too:

$$\\lambda = \\frac{2\\pi c}{\\omega} = \\frac{2\\pi \\times 3.0 \\times 10^{8}}{${s(w)}} \\approx ${s(lambda * 1e-6)}\\ \\mathrm{m} = ${sq(lambda, "µm")}.$$

**Check.** A few micrometres is the infrared, where molecular vibrations absorb. ✓`,
        `$\\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{${k}}{${s(mu)}}} \\approx ${s(w)}\\ \\mathrm{rad/s}$。光子携带一个能量子 $\\hbar\\omega$，所以它的角频率也是 $\\omega$：

$$\\lambda = \\frac{2\\pi c}{\\omega} = \\frac{2\\pi \\times 3.0 \\times 10^{8}}{${s(w)}} \\approx ${s(lambda * 1e-6)}\\ \\mathrm{m} = ${sq(lambda, "µm")}.$$

**检验。** 几微米属于红外区，分子振动正是在这里吸收。✓`,
      ),
    );
  },
};

/** spectrumCases are an absorbed wavelength in µm, a reduced mass in kg, and whether the stiffness (else the zero-point energy) is asked. */
const spectrumCases: readonly (readonly [number, number, boolean])[] = [
  [3.46, 1.63e-27, true],
  [4.67, 1.14e-26, false],
  [2.39, 8.37e-28, true],
  [3.6, 1.61e-27, false],
  [5.3, 1.24e-26, true],
  [3.0, 1.6e-27, false],
  [4.26, 1.33e-26, true],
  [2.5, 8.37e-28, false],
  [6.0, 1.2e-26, true],
  [3.8, 1.65e-27, false],
  [15, 1.33e-26, true],
  [9.6, 1.6e-26, false],
];

const oscSpectrum: KnowledgePointDef = {
  id: "oscillator-from-its-spectrum",
  title: t("A molecule's spring from its spectrum", "由光谱求分子的劲度系数"),
  explanation: t(
    `Run the argument backwards. The wavelength $\\lambda$ a molecule absorbs gives its vibration's angular frequency, $\\omega = \\frac{2\\pi c}{\\lambda}$. Then:

- the stiffness of the bond is $k = \\mu\\omega^{2}$;
- the zero-point energy is $E_0 = \\frac{1}{2}\\hbar\\omega = \\frac{1}{2}\\frac{hc}{\\lambda}$, half the photon's energy.

Chemists use such measured stiffnesses, a few hundred to a couple of thousand newtons per metre, to compare the strengths of bonds.

> **Watch out.** $k = \\mu\\omega^{2}$ needs the **angular** frequency; using $f$ makes $k$ too small by $(2\\pi)^{2} \\approx 39$.`,
    `把推理反过来。分子吸收的波长 $\\lambda$ 给出振动的角频率 $\\omega = \\frac{2\\pi c}{\\lambda}$。于是：

- 化学键的劲度系数为 $k = \\mu\\omega^{2}$；
- 零点能为 $E_0 = \\frac{1}{2}\\hbar\\omega = \\frac{1}{2}\\frac{hc}{\\lambda}$，是光子能量的一半。

化学家用这样测得的劲度系数（几百到两千多牛每米）来比较化学键的强弱。

> **注意。** $k = \\mu\\omega^{2}$ 要用**角**频率；用 $f$ 会使 $k$ 小 $(2\\pi)^{2} \\approx 39$ 倍。`,
  ),
  generate(rng) {
    const [l, mu, wantK] = rng.cycle(spectrumCases);
    const w = (2 * Math.PI * c) / (l * 1e-6);
    if (wantK) {
      const k = mu * w * w;
      return ask(
        t(
          `A molecule with reduced mass $${s(mu)}\\ \\mathrm{kg}$ absorbs infrared light of wavelength $${l}\\ \\mu\\mathrm{m}$ as its vibration rises one level. What is the stiffness $k$ of its bond? (Take $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
          `约化质量为 $${s(mu)}\\ \\mathrm{kg}$ 的分子吸收波长为 $${l}\\ \\mu\\mathrm{m}$ 的红外光，振动升高一级。它的化学键劲度系数 $k$ 是多少？（取 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
        ),
        k,
        "N/m",
        [
          slip(
            k / (4 * Math.PI * Math.PI),
            t(
              "Use the angular frequency: $k = \\mu\\omega^{2}$ with $\\omega = \\frac{2\\pi c}{\\lambda}$.",
              "要用角频率：$k = \\mu\\omega^{2}$，$\\omega = \\frac{2\\pi c}{\\lambda}$。",
            ),
          ),
          slip(mu * w, t("Square $\\omega$: $k = \\mu\\omega^{2}$.", "$\\omega$ 要平方：$k = \\mu\\omega^{2}$。")),
        ],
        t(
          `$\\omega = \\frac{2\\pi c}{\\lambda} = \\frac{2\\pi \\times 3.0 \\times 10^{8}}{${l} \\times 10^{-6}} \\approx ${s(w)}\\ \\mathrm{rad/s}$.

$$k = \\mu\\omega^{2} = ${s(mu)} \\times (${s(w)})^{2} \\approx ${sq(k, "N/m")}.$$

**Check.** Chemical bonds have stiffnesses from about a hundred to a couple of thousand N/m. ✓`,
          `$\\omega = \\frac{2\\pi c}{\\lambda} = \\frac{2\\pi \\times 3.0 \\times 10^{8}}{${l} \\times 10^{-6}} \\approx ${s(w)}\\ \\mathrm{rad/s}$。

$$k = \\mu\\omega^{2} = ${s(mu)} \\times (${s(w)})^{2} \\approx ${sq(k, "N/m")}.$$

**检验。** 化学键的劲度系数约在一百到两千多 N/m 之间。✓`,
        ),
      );
    }
    const E0 = 0.5 * (1240 / (l * 1000));
    return ask(
      t(
        `A molecule absorbs infrared light of wavelength $${l}\\ \\mu\\mathrm{m}$ as its vibration rises one level. What is the zero-point energy of the vibration, in eV? (Take $hc = 1240\\ \\mathrm{eV \\cdot nm}$.)`,
        `某分子吸收波长为 $${l}\\ \\mu\\mathrm{m}$ 的红外光，振动升高一级。该振动的零点能是多少（eV）？（取 $hc = 1240\\ \\mathrm{eV \\cdot nm}$。）`,
      ),
      E0,
      "eV",
      [
        slip(
          2 * E0,
          t(
            "That is the photon's energy, one full quantum; the zero-point energy is half of it.",
            "那是光子的能量，一个完整的能量子；零点能是它的一半。",
          ),
        ),
        slip(E0 * 1000, t(`Put the wavelength in nm: $${l}\\ \\mu\\mathrm{m} = ${l * 1000}\\ \\mathrm{nm}$.`, "波长要化为 nm。")),
      ],
      t(
        `The photon carries one quantum: $\\hbar\\omega = \\frac{hc}{\\lambda} = \\frac{1240}{${l * 1000}} \\approx ${s(2 * E0, 4)}\\ \\mathrm{eV}$.

$$E_0 = \\frac{1}{2}\\hbar\\omega \\approx ${sq(E0, "eV")}.$$

**Check.** A tenth of an eV or so: comparable with the thermal energy at room temperature, $0.025\\ \\mathrm{eV}$, so most molecules sit in their ground vibrational level. ✓`,
        `光子携带一个能量子：$\\hbar\\omega = \\frac{hc}{\\lambda} = \\frac{1240}{${l * 1000}} \\approx ${s(2 * E0, 4)}\\ \\mathrm{eV}$。

$$E_0 = \\frac{1}{2}\\hbar\\omega \\approx ${sq(E0, "eV")}.$$

**检验。** 约零点一 eV：与室温下的热能 $0.025\\ \\mathrm{eV}$ 相比较大，所以大多数分子处于振动基态。✓`,
      ),
    );
  },
};

/** harmonicOscillator teaches the quantum oscillator's levels, the photons of vibrating molecules and bond stiffnesses from spectra. */
export const harmonicOscillator: TopicDef = {
  id: "quantum-harmonic-oscillator",
  title: t("The Quantum Harmonic Oscillator", "量子谐振子"),
  summary: t(
    "Use Eₙ = (n + ½)ħω for energy levels and the zero-point energy, find the infrared wavelengths of vibrating molecules, and a bond's stiffness from its spectrum.",
    "用 Eₙ = (n + ½)ħω 求能级和零点能，求振动分子的红外波长，并由光谱求化学键的劲度系数。",
  ),
  strand: "modern",
  prerequisites: ["particle-in-an-infinite-well"],
  encompasses: [],
  intro: t(
    `Anything that sits at the bottom of a valley of potential energy, an atom in a crystal or two atoms joined in a molecule, vibrates like a mass on a spring when nudged.

In quantum mechanics its energy comes in equal steps of ħω, starting not at zero but at half a step: the oscillator can never be completely still.

In this lesson we find the levels of quantum oscillators and the light that vibrating molecules absorb.`,
    `凡是处于势能谷底的东西，晶体中的原子、分子中结合在一起的两个原子，受到轻推时都会像弹簧上的物体一样振动。

在量子力学中，它的能量按等间距 ħω 一级一级排列，且不从零开始，而从半级开始：振子永远不能完全静止。

这节课求量子谐振子的能级以及振动分子吸收的光。`,
  ),
  knowledgePoints: [oscLevels, oscPhoton, oscSpectrum],
};

// ---------------------------------------------------------------- hydrogen quantum numbers

const quantumFacts: readonly Fact[] = [
  fact(
    ["Which set of quantum numbers $(n, l, m_l)$ is allowed for hydrogen?", "下列哪组量子数 $(n, l, m_l)$ 对氢原子是允许的？"],
    ["$(3, 2, -1)$", "$(3, 2, -1)$"],
    [
      ["$(2, 2, 0)$", "$(2, 2, 0)$"],
      ["$(3, 1, 2)$", "$(3, 1, 2)$"],
      ["$(1, 0, 1)$", "$(1, 0, 1)$"],
    ],
    [
      "$l$ runs from $0$ to $n - 1$ and $m_l$ from $-l$ to $l$; only $(3, 2, -1)$ obeys both.",
      "$l$ 从 $0$ 到 $n - 1$，$m_l$ 从 $-l$ 到 $l$；只有 $(3, 2, -1)$ 两条都满足。",
    ],
  ),
  fact(
    ["Which set of quantum numbers $(n, l, m_l)$ is NOT allowed?", "下列哪组量子数 $(n, l, m_l)$ 是不允许的？"],
    ["$(2, 1, -2)$", "$(2, 1, -2)$"],
    [
      ["$(2, 1, -1)$", "$(2, 1, -1)$"],
      ["$(4, 3, 3)$", "$(4, 3, 3)$"],
      ["$(1, 0, 0)$", "$(1, 0, 0)$"],
    ],
    ["With $l = 1$, $m_l$ can only be $-1$, $0$ or $1$.", "$l = 1$ 时，$m_l$ 只能是 $-1$、$0$ 或 $1$。"],
  ),
  fact(
    ["What does the orbital quantum number $l$ fix?", "轨道量子数 $l$ 决定什么？"],
    ["The size of the orbital angular momentum, $\\sqrt{l(l + 1)}\\,\\hbar$", "轨道角动量的大小 $\\sqrt{l(l + 1)}\\,\\hbar$"],
    [
      ["The energy of the level in hydrogen", "氢原子能级的能量"],
      ["The component of angular momentum along $z$", "角动量沿 $z$ 方向的分量"],
      ["The direction of the electron's spin", "电子自旋的方向"],
    ],
    [
      "$n$ sets hydrogen's energy, $l$ the size $L = \\sqrt{l(l + 1)}\\,\\hbar$, and $m_l$ the component $L_z = m_l\\hbar$.",
      "$n$ 决定氢原子的能量，$l$ 决定大小 $L = \\sqrt{l(l + 1)}\\,\\hbar$，$m_l$ 决定分量 $L_z = m_l\\hbar$。",
    ],
  ),
  fact(
    ["What letter names a subshell with $l = 2$?", "$l = 2$ 的支壳层用什么字母表示？"],
    ["d", "d"],
    [
      ["p", "p"],
      ["f", "f"],
      ["s", "s"],
    ],
    ["The letters s, p, d, f stand for $l = 0, 1, 2, 3$.", "字母 s、p、d、f 分别代表 $l = 0, 1, 2, 3$。"],
  ),
  fact(
    ["What values can the spin quantum number $m_s$ of an electron take?", "电子的自旋量子数 $m_s$ 能取哪些值？"],
    ["$+\\frac{1}{2}$ or $-\\frac{1}{2}$", "$+\\frac{1}{2}$ 或 $-\\frac{1}{2}$"],
    [
      ["Any value from $-l$ to $l$", "从 $-l$ 到 $l$ 的任意值"],
      ["$0$ or $1$", "$0$ 或 $1$"],
      ["$-1$, $0$ or $+1$", "$-1$、$0$ 或 $+1$"],
    ],
    [
      "An electron has spin $\\frac{1}{2}$, with two possible components along $z$: up and down.",
      "电子的自旋为 $\\frac{1}{2}$，沿 $z$ 方向有两种可能的分量：向上和向下。",
    ],
  ),
  fact(
    [
      "In hydrogen, ignoring fine details, which quantum numbers does the energy depend on?",
      "不计精细效应，氢原子的能量与哪些量子数有关？",
    ],
    ["Only $n$", "只与 $n$ 有关"],
    [
      ["$n$ and $l$", "$n$ 和 $l$"],
      ["$n$, $l$ and $m_l$", "$n$、$l$ 和 $m_l$"],
      ["Only $l$", "只与 $l$ 有关"],
    ],
    [
      "Hydrogen's levels are $E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^{2}}$, the same for every $l$ and $m_l$ of a shell.",
      "氢原子能级为 $E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^{2}}$，同一壳层中各 $l$ 和 $m_l$ 的能量相同。",
    ],
  ),
  fact(
    ["Why can $L_z$ never equal the full size $L$ of the angular momentum?", "为什么 $L_z$ 永远不能等于角动量的大小 $L$？"],
    [
      "The largest $L_z = l\\hbar$ is less than $L = \\sqrt{l(l + 1)}\\,\\hbar$",
      "最大的 $L_z = l\\hbar$ 小于 $L = \\sqrt{l(l + 1)}\\,\\hbar$",
    ],
    [
      ["Because $m_l$ can be negative", "因为 $m_l$ 可以为负"],
      ["Because spin adds to it", "因为还要加上自旋"],
      ["It can, when $m_l = l$", "可以，当 $m_l = l$ 时"],
    ],
    [
      "If $L$ pointed exactly along $z$, $L_x$ and $L_y$ would both be known to be zero, which the uncertainty principle forbids.",
      "如果 $L$ 恰好沿 $z$ 方向，$L_x$ 和 $L_y$ 就都确定为零，不确定关系不允许这样。",
    ],
  ),
  fact(
    ["What is the $l$ of the ground state of hydrogen?", "氢原子基态的 $l$ 是多少？"],
    ["$0$", "$0$"],
    [
      ["$1$", "$1$"],
      ["$\\frac{1}{2}$", "$\\frac{1}{2}$"],
      ["It is undefined", "没有定义"],
    ],
    [
      "For $n = 1$, $l$ can only be $0$: the ground state has no orbital angular momentum, unlike Bohr's orbit with $L = \\hbar$.",
      "$n = 1$ 时 $l$ 只能为 $0$：基态没有轨道角动量，与玻尔轨道 $L = \\hbar$ 不同。",
    ],
  ),
  fact(
    [
      "Which quantum number sets the orientation of an orbital in a magnetic field along $z$?",
      "哪个量子数决定轨道在沿 $z$ 方向的磁场中的取向？",
    ],
    ["$m_l$", "$m_l$"],
    [
      ["$n$", "$n$"],
      ["$l$", "$l$"],
      ["$m_s$", "$m_s$"],
    ],
    [
      "$L_z = m_l\\hbar$; in a field the levels with different $m_l$ split apart (the Zeeman effect).",
      "$L_z = m_l\\hbar$；在磁场中，不同 $m_l$ 的能级分裂开（塞曼效应）。",
    ],
  ),
  fact(
    ["How many values of $l$ are there in the shell $n = 4$?", "$n = 4$ 的壳层中 $l$ 有几个取值？"],
    ["4", "4"],
    [
      ["3", "3"],
      ["5", "5"],
      ["7", "7"],
    ],
    ["$l = 0, 1, \\dots, n - 1$: for $n = 4$ that is $0, 1, 2, 3$.", "$l = 0, 1, \\dots, n - 1$：$n = 4$ 时为 $0, 1, 2, 3$。"],
  ),
];

const allowedQn: KnowledgePointDef = {
  id: "allowed-quantum-numbers",
  title: t("The quantum numbers of hydrogen", "氢原子的量子数"),
  explanation: t(
    `Solving the Schrödinger equation for hydrogen in three dimensions gives states labelled by three quantum numbers, plus the electron's spin:

| Number | Values | Fixes |
| :--- | :--- | :--- |
| $n$, principal | $1, 2, 3, \\dots$ | the energy $E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^{2}}$ |
| $l$, orbital | $0, 1, \\dots, n - 1$ | $L = \\sqrt{l(l + 1)}\\,\\hbar$ |
| $m_l$, magnetic | $-l, \\dots, 0, \\dots, l$ | $L_z = m_l\\hbar$ |
| $m_s$, spin | $+\\frac{1}{2}, -\\frac{1}{2}$ | $S_z = m_s\\hbar$ |

Subshells are named by letter: s, p, d, f for $l = 0, 1, 2, 3$, so $3d$ means $n = 3$, $l = 2$. In hydrogen the energy depends only on $n$.

> **Watch out.** $l$ stops at $n - 1$, not $n$; and $|m_l|$ can never exceed $l$.`,
    `在三维中求解氢原子的薛定谔方程，得到由三个量子数（加上电子自旋）标记的状态：

| 量子数 | 取值 | 决定 |
| :--- | :--- | :--- |
| $n$，主量子数 | $1, 2, 3, \\dots$ | 能量 $E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^{2}}$ |
| $l$，轨道量子数 | $0, 1, \\dots, n - 1$ | $L = \\sqrt{l(l + 1)}\\,\\hbar$ |
| $m_l$，磁量子数 | $-l, \\dots, 0, \\dots, l$ | $L_z = m_l\\hbar$ |
| $m_s$，自旋量子数 | $+\\frac{1}{2}, -\\frac{1}{2}$ | $S_z = m_s\\hbar$ |

支壳层用字母命名：s、p、d、f 对应 $l = 0, 1, 2, 3$，所以 $3d$ 表示 $n = 3$、$l = 2$。氢原子的能量只与 $n$ 有关。

> **注意。** $l$ 最大为 $n - 1$，不是 $n$；$|m_l|$ 永远不超过 $l$。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(quantumFacts),
      t(
        "$l$ runs from 0 to $n - 1$, $m_l$ from $-l$ to $l$, and $m_s = \\pm\\frac{1}{2}$.",
        "$l$ 从 0 到 $n - 1$，$m_l$ 从 $-l$ 到 $l$，$m_s = \\pm\\frac{1}{2}$。",
      ),
    );
  },
};

/** CountCase is a counting or angular momentum question. */
type CountCase =
  | { readonly kind: "shell"; readonly n: number }
  | { readonly kind: "subshell"; readonly n: number; readonly l: number }
  | { readonly kind: "L"; readonly l: number }
  | { readonly kind: "angle"; readonly l: number; readonly m: number };

const countCases: readonly CountCase[] = [
  { kind: "shell", n: 3 },
  { kind: "L", l: 2 },
  { kind: "angle", l: 1, m: 1 },
  { kind: "subshell", n: 4, l: 2 },
  { kind: "shell", n: 5 },
  { kind: "L", l: 3 },
  { kind: "angle", l: 2, m: 1 },
  { kind: "subshell", n: 5, l: 3 },
  { kind: "shell", n: 2 },
  { kind: "L", l: 1 },
  { kind: "angle", l: 3, m: -2 },
  { kind: "subshell", n: 3, l: 1 },
];
const letters = ["s", "p", "d", "f"];

const countingStates: KnowledgePointDef = {
  id: "counting-states-and-angular-momentum",
  title: t("Counting states and angular momentum", "状态计数与角动量"),
  explanation: t(
    `**Counting.** A subshell $l$ has $2l + 1$ values of $m_l$, each with two spins: $2(2l + 1)$ states. Summing over $l = 0$ to $n - 1$, shell $n$ has $n^{2}$ orbitals and

$$2n^{2}\\ \\text{states}:\\quad 2, 8, 18, 32, \\dots$$

**Angular momentum.** Its size is $L = \\sqrt{l(l + 1)}\\,\\hbar$ and its $z$ component $L_z = m_l\\hbar$, so the vector makes an angle with the $z$ axis given by

$$\\cos\\theta = \\frac{m_l}{\\sqrt{l(l + 1)}}.$$

Only these $2l + 1$ angles are allowed: **space quantization**.

> **Watch out.** The size is $\\sqrt{l(l + 1)}\\,\\hbar$, not $l\\hbar$: for $l = 1$ it is $1.41\\hbar$.`,
    `**计数。** 支壳层 $l$ 有 $2l + 1$ 个 $m_l$ 值，每个有两种自旋：共 $2(2l + 1)$ 个状态。对 $l = 0$ 到 $n - 1$ 求和，壳层 $n$ 有 $n^{2}$ 个轨道和

$$2n^{2}\\ \\text{个状态：}\\quad 2, 8, 18, 32, \\dots$$

**角动量。** 它的大小为 $L = \\sqrt{l(l + 1)}\\,\\hbar$，$z$ 分量为 $L_z = m_l\\hbar$，所以矢量与 $z$ 轴的夹角满足

$$\\cos\\theta = \\frac{m_l}{\\sqrt{l(l + 1)}}.$$

只允许这 $2l + 1$ 个角度：这就是**空间量子化**。

> **注意。** 大小是 $\\sqrt{l(l + 1)}\\,\\hbar$，不是 $l\\hbar$：$l = 1$ 时为 $1.41\\hbar$。`,
  ),
  generate(rng) {
    const f = rng.cycle(countCases);
    switch (f.kind) {
      case "shell":
        return ask(
          t(
            `How many electron states (counting spin) are there in the shell $n = ${f.n}$?`,
            `壳层 $n = ${f.n}$ 中有多少个电子状态（计入自旋）？`,
          ),
          2 * f.n * f.n,
          "",
          [
            slip(f.n * f.n, t("That counts orbitals; each holds two spins.", "那是轨道数；每个轨道有两种自旋。")),
            slip(2 * f.n, t("Sum over every $l$ and $m_l$: $2n^{2}$.", "要对所有 $l$ 和 $m_l$ 求和：$2n^{2}$。")),
          ],
          t(
            `The subshells $l = 0$ to $${f.n - 1}$ hold $2(2l + 1)$ states each: $${Array.from({ length: f.n }, (_, l) => 2 * (2 * l + 1)).join(" + ")} = ${2 * f.n * f.n}$.

$$2n^{2} = 2 \\times ${f.n}^{2} = ${2 * f.n * f.n}.$$

**Check.** The shells hold 2, 8, 18, 32, …, the lengths of the periods of the periodic table. ✓`,
            `支壳层 $l = 0$ 到 $${f.n - 1}$ 各有 $2(2l + 1)$ 个状态：$${Array.from({ length: f.n }, (_, l) => 2 * (2 * l + 1)).join(" + ")} = ${2 * f.n * f.n}$。

$$2n^{2} = 2 \\times ${f.n}^{2} = ${2 * f.n * f.n}.$$

**检验。** 各壳层容纳 2、8、18、32……个，与元素周期表各周期的长度相关。✓`,
          ),
        );
      case "subshell":
        return ask(
          t(
            `How many electron states (counting spin) are there in the $${f.n}${letters[f.l]}$ subshell?`,
            `$${f.n}${letters[f.l]}$ 支壳层中有多少个电子状态（计入自旋）？`,
          ),
          2 * (2 * f.l + 1),
          "",
          [
            slip(2 * f.l + 1, t("That counts orbitals; each holds two spins.", "那是轨道数；每个轨道有两种自旋。")),
            slip(
              2 * f.n * f.n,
              t("That is the whole shell; the subshell has only $2(2l + 1)$.", "那是整个壳层；支壳层只有 $2(2l + 1)$ 个。"),
            ),
          ],
          t(
            `The letter ${letters[f.l]} means $l = ${f.l}$, so $m_l$ runs from $-${f.l}$ to $${f.l}$: $2l + 1 = ${2 * f.l + 1}$ values, each with two spins.

$$2(2l + 1) = ${2 * (2 * f.l + 1)}.$$

**Check.** s, p, d, f subshells hold 2, 6, 10, 14 electrons, whatever $n$ is. ✓`,
            `字母 ${letters[f.l]} 表示 $l = ${f.l}$，所以 $m_l$ 从 $-${f.l}$ 到 $${f.l}$：共 $2l + 1 = ${2 * f.l + 1}$ 个值，每个有两种自旋。

$$2(2l + 1) = ${2 * (2 * f.l + 1)}.$$

**检验。** s、p、d、f 支壳层分别容纳 2、6、10、14 个电子，与 $n$ 无关。✓`,
          ),
        );
      case "L": {
        const L = Math.sqrt(f.l * (f.l + 1));
        return ask(
          t(
            `An electron is in a ${letters[f.l]} state ($l = ${f.l}$). What is the size of its orbital angular momentum, in units of $\\hbar$?`,
            `电子处于 ${letters[f.l]} 态（$l = ${f.l}$）。它的轨道角动量大小是多少（以 $\\hbar$ 为单位）？`,
          ),
          L,
          "",
          [
            slip(f.l, t("That is the largest $L_z$; the size is $\\sqrt{l(l + 1)}$.", "那是最大的 $L_z$；大小是 $\\sqrt{l(l + 1)}$。")),
            slip(
              f.l * (f.l + 1),
              t("Take the square root: $L = \\sqrt{l(l + 1)}\\,\\hbar$.", "要开平方：$L = \\sqrt{l(l + 1)}\\,\\hbar$。"),
            ),
          ],
          t(
            `$$L = \\sqrt{l(l + 1)}\\,\\hbar = \\sqrt{${f.l} \\times ${f.l + 1}}\\,\\hbar \\approx ${s(L)}\\,\\hbar.$$

Its largest component along $z$ is $l\\hbar = ${f.l}\\hbar$, smaller than this.

**Check.** $L$ lies between $l$ and $l + 1$ in units of $\\hbar$. ✓`,
            `$$L = \\sqrt{l(l + 1)}\\,\\hbar = \\sqrt{${f.l} \\times ${f.l + 1}}\\,\\hbar \\approx ${s(L)}\\,\\hbar.$$

它沿 $z$ 方向的最大分量为 $l\\hbar = ${f.l}\\hbar$，比它小。

**检验。** 以 $\\hbar$ 为单位，$L$ 介于 $l$ 和 $l + 1$ 之间。✓`,
          ),
        );
      }
      case "angle": {
        const L = Math.sqrt(f.l * (f.l + 1));
        const th = (Math.acos(f.m / L) * 180) / Math.PI;
        return ask(
          t(
            `An electron has $l = ${f.l}$ and $m_l = ${f.m}$. What angle does its orbital angular momentum make with the $z$ axis, in degrees?`,
            `电子的 $l = ${f.l}$，$m_l = ${f.m}$。它的轨道角动量与 $z$ 轴的夹角是多少度？`,
          ),
          th,
          "°",
          [
            ...(f.l !== Math.abs(f.m)
              ? [
                  slip(
                    (Math.acos(f.m / f.l) * 180) / Math.PI,
                    t("The size is $\\sqrt{l(l + 1)}\\,\\hbar$, not $l\\hbar$.", "大小是 $\\sqrt{l(l + 1)}\\,\\hbar$，不是 $l\\hbar$。"),
                  ),
                ]
              : [
                  slip(
                    0,
                    t(
                      "$L_z$ never equals $L$: the size is $\\sqrt{l(l + 1)}\\,\\hbar$.",
                      "$L_z$ 永远不等于 $L$：大小是 $\\sqrt{l(l + 1)}\\,\\hbar$。",
                    ),
                  ),
                ]),
            slip(
              (Math.asin(Math.abs(f.m) / L) * 180) / Math.PI,
              t(
                "$L_z$ is the side along $z$: $\\cos\\theta = \\frac{L_z}{L}$.",
                "$L_z$ 是沿 $z$ 方向的边：$\\cos\\theta = \\frac{L_z}{L}$。",
              ),
            ),
          ],
          t(
            `$L = \\sqrt{${f.l} \\times ${f.l + 1}}\\,\\hbar \\approx ${s(L, 4)}\\,\\hbar$ and $L_z = ${f.m}\\hbar$, so

$$\\cos\\theta = \\frac{${f.m}}{${s(L, 4)}} \\approx ${s(f.m / L, 4)},\\qquad \\theta \\approx ${s(th)}^{\\circ}.$$

**Check.** ${f.m > 0 ? "A positive $m_l$ points the vector into the upper half, below $90^{\\circ}$" : "A negative $m_l$ tips the vector past $90^{\\circ}$"}, and never all the way to the axis. ✓`,
            `$L = \\sqrt{${f.l} \\times ${f.l + 1}}\\,\\hbar \\approx ${s(L, 4)}\\,\\hbar$，$L_z = ${f.m}\\hbar$，所以

$$\\cos\\theta = \\frac{${f.m}}{${s(L, 4)}} \\approx ${s(f.m / L, 4)},\\qquad \\theta \\approx ${s(th)}^{\\circ}.$$

**检验。** ${f.m > 0 ? "$m_l$ 为正，矢量指向上半空间，夹角小于 $90^{\\circ}$" : "$m_l$ 为负，矢量偏过 $90^{\\circ}$"}，且永远不会与轴重合。✓`,
          ),
        );
      }
    }
  },
};

const ladderFigure = fig(
  energyLevels(hydrogenLevels(4), [
    { from: 3, to: 1, label: "3p→1s" },
    { from: 3, to: 2, label: "3d→2p" },
    { from: 2, to: 1, label: "2p→1s" },
  ]),
  "The energy levels of hydrogen from n = 1 to 4 and the level at infinity, with energies −13.6, −3.4, −1.51 and −0.85 eV. Three downward arrows mark allowed transitions: 3d to 2p, 2p to 1s and 3p to 1s.",
  "氢原子从 n = 1 到 4 以及无穷远处的能级，能量为 −13.6、−3.4、−1.51 和 −0.85 eV。三个向下的箭头标出允许的跃迁：3d 到 2p、2p 到 1s、3p 到 1s。",
);

const selectionFacts: readonly Fact[] = [
  fact(
    ["Which transition in hydrogen can give out a photon?", "氢原子中哪个跃迁能发出光子？"],
    ["3d → 2p", "3d → 2p"],
    [
      ["3d → 2s", "3d → 2s"],
      ["3s → 2s", "3s → 2s"],
      ["3d → 1s", "3d → 1s"],
    ],
    [
      "A photon carries one unit of angular momentum, so $\\Delta l = \\pm 1$: only d → p changes $l$ by one.",
      "光子带走一个单位的角动量，所以 $\\Delta l = \\pm 1$：只有 d → p 使 $l$ 改变一。",
    ],
  ),
  fact(
    ["Why is the transition 2s → 1s forbidden as a single-photon emission?", "为什么 2s → 1s 不能以发射单个光子的方式发生？"],
    ["Both states have $l = 0$, so $\\Delta l = 0$", "两个状态都是 $l = 0$，所以 $\\Delta l = 0$"],
    [
      ["The energy difference is too small", "能量差太小"],
      ["$n$ changes by one", "$n$ 改变了一"],
      ["The 2s state is the ground state", "2s 态是基态"],
    ],
    [
      "A photon has spin 1 and must change $l$ by one; s to s cannot, so the 2s state lives far longer.",
      "光子自旋为 1，必须使 $l$ 改变一；s 到 s 做不到，所以 2s 态寿命长得多。",
    ],
  ),
  fact(
    ["What is the selection rule for $m_l$ in a single-photon transition?", "单光子跃迁中 $m_l$ 的选择定则是什么？"],
    ["$\\Delta m_l = 0$ or $\\pm 1$", "$\\Delta m_l = 0$ 或 $\\pm 1$"],
    [
      ["$\\Delta m_l = \\pm 2$", "$\\Delta m_l = \\pm 2$"],
      ["$\\Delta m_l$ must be 0", "$\\Delta m_l$ 必须为 0"],
      ["Any change is allowed", "任何变化都允许"],
    ],
    ["The photon's one unit of angular momentum can change $L_z$ by at most $\\hbar$.", "光子的一个单位角动量最多使 $L_z$ 改变 $\\hbar$。"],
  ),
  fact(
    ["Is there a selection rule on $\\Delta n$ for hydrogen's photons?", "氢原子发光时 $\\Delta n$ 有选择定则吗？"],
    ["No: any change in $n$ is allowed if $\\Delta l = \\pm 1$", "没有：只要 $\\Delta l = \\pm 1$，$n$ 怎样变化都可以"],
    [
      ["Yes: $\\Delta n = \\pm 1$ only", "有：只能 $\\Delta n = \\pm 1$"],
      ["Yes: $\\Delta n$ must be even", "有：$\\Delta n$ 必须为偶数"],
      ["Yes: $n$ cannot change", "有：$n$ 不能改变"],
    ],
    [
      "The Lyman, Balmer and other series include jumps of any size in $n$; only $l$ is restricted.",
      "莱曼系、巴耳末系等包含 $n$ 任意大小的跃迁；受限制的只有 $l$。",
    ],
  ),
  fact(
    ["In the figure, what do the transitions 2p → 1s and 3p → 1s belong to?", "图中跃迁 2p → 1s 和 3p → 1s 属于什么？"],
    ["The Lyman series, in the ultraviolet", "莱曼系，在紫外区"],
    [
      ["The Balmer series, in the visible", "巴耳末系，在可见光区"],
      ["Forbidden transitions", "禁戒跃迁"],
      ["The Paschen series, in the infrared", "帕邢系，在红外区"],
    ],
    [
      "All jumps ending on $n = 1$ form the Lyman series; their photons have more than $10.2\\ \\mathrm{eV}$, ultraviolet.",
      "所有终止于 $n = 1$ 的跃迁构成莱曼系；它们的光子能量超过 $10.2\\ \\mathrm{eV}$，在紫外区。",
    ],
    ladderFigure,
  ),
  fact(
    ["In the figure, why may 3d → 2p happen but 3d → 1s not?", "图中为什么 3d → 2p 可以发生而 3d → 1s 不行？"],
    ["d → s changes $l$ by 2", "d → s 使 $l$ 改变 2"],
    [
      ["The energy gap to 1s is too large", "到 1s 的能隙太大"],
      ["$n$ would change by 2", "$n$ 会改变 2"],
      ["1s is already full", "1s 已经填满"],
    ],
    [
      "$\\Delta l$ must be $\\pm 1$: from $l = 2$ to $l = 0$ is a change of 2.",
      "$\\Delta l$ 必须为 $\\pm 1$：从 $l = 2$ 到 $l = 0$ 改变了 2。",
    ],
    ladderFigure,
  ),
  fact(
    [
      "In hydrogen, the photon from 3p → 2s and the photon from 3d → 2p: how do their energies compare (ignoring fine structure)?",
      "氢原子中 3p → 2s 与 3d → 2p 发出的光子能量相比如何（不计精细结构）？",
    ],
    ["They are equal", "相等"],
    [
      ["The 3d → 2p photon has more energy", "3d → 2p 的光子能量更大"],
      ["The 3p → 2s photon has more energy", "3p → 2s 的光子能量更大"],
      ["Only one of them can happen", "只有其中一个能发生"],
    ],
    [
      "Hydrogen's energy depends only on $n$, so both are 3 → 2 jumps of $1.89\\ \\mathrm{eV}$; both obey $\\Delta l = \\pm 1$.",
      "氢原子能量只与 $n$ 有关，所以两者都是 3 → 2 的 $1.89\\ \\mathrm{eV}$ 跃迁；两者都满足 $\\Delta l = \\pm 1$。",
    ],
    ladderFigure,
  ),
  fact(
    ["Which of these is an allowed transition?", "下列哪个是允许的跃迁？"],
    ["4f → 3d", "4f → 3d"],
    [
      ["4f → 3p", "4f → 3p"],
      ["4d → 3d", "4d → 3d"],
      ["4p → 3p", "4p → 3p"],
    ],
    ["Only f → d changes $l$ by exactly one ($3 \\to 2$).", "只有 f → d 使 $l$ 恰好改变一（$3 \\to 2$）。"],
  ),
  fact(
    ["Where do the selection rules for light come from?", "光的选择定则来自哪里？"],
    ["Conservation of angular momentum, with the photon carrying one unit", "角动量守恒，光子带走一个单位"],
    [
      ["Conservation of charge", "电荷守恒"],
      ["The Pauli principle", "泡利原理"],
      ["Conservation of mass", "质量守恒"],
    ],
    [
      "A photon has spin 1, so the atom's angular momentum must change by one unit when it emits or absorbs one.",
      "光子自旋为 1，所以原子发射或吸收光子时角动量必须改变一个单位。",
    ],
  ),
  fact(
    [
      "An atom in the 2s state of hydrogen cannot decay to 1s by giving out one photon. How does it usually decay?",
      "处于 2s 态的氢原子不能通过发射一个光子衰变到 1s。它通常怎样衰变？",
    ],
    ["By giving out two photons together, slowly", "同时发出两个光子，过程很慢"],
    [
      ["It never decays", "永远不会衰变"],
      ["By giving out one photon of double energy", "发出一个双倍能量的光子"],
      ["By first jumping up to 3s", "先跃迁到 3s"],
    ],
    [
      "Two photons together can carry zero net angular momentum, so 2s → 1s goes that way, with a lifetime of about a tenth of a second.",
      "两个光子合起来可以不带走净角动量，所以 2s → 1s 以这种方式进行，寿命约十分之一秒。",
    ],
  ),
];

const selectionRules: KnowledgePointDef = {
  id: "selection-rules",
  title: t("Selection rules", "选择定则"),
  explanation: t(
    `A photon carries one unit of angular momentum. So when an atom gives out or absorbs one photon, its angular momentum must change by one unit:

$$\\Delta l = \\pm 1,\\qquad \\Delta m_l = 0, \\pm 1,$$

with **no** restriction on $\\Delta n$. Transitions that break these rules are **forbidden**: far slower, or happening only by other routes.

{{figure 0}}

So p → s, d → p and f → d are allowed; s → s, d → s and p → p are not. The 2s state of hydrogen cannot reach 1s with one photon and lives about a tenth of a second, a hundred million times longer than 2p.

> **Watch out.** In hydrogen, $\\Delta l$ decides **whether** a jump happens; $n$ alone decides the photon's energy.`,
    `光子带有一个单位的角动量。所以原子发射或吸收一个光子时，角动量必须改变一个单位：

$$\\Delta l = \\pm 1,\\qquad \\Delta m_l = 0, \\pm 1,$$

$\\Delta n$ **没有**限制。违反这些规则的跃迁是**禁戒的**：慢得多，或只能通过其他途径发生。

{{figure 0}}

所以 p → s、d → p、f → d 是允许的；s → s、d → s、p → p 不允许。氢原子的 2s 态不能通过一个光子到达 1s，寿命约十分之一秒，比 2p 长一亿倍。

> **注意。** 在氢原子中，$\\Delta l$ 决定跃迁**能否**发生；光子能量只由 $n$ 决定。`,
  ),
  figures: [ladderFigure],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(selectionFacts),
      t("One photon changes $l$ by exactly one; $n$ may change by any amount.", "一个光子使 $l$ 恰好改变一；$n$ 可以改变任意多。"),
    );
  },
};

/** hydrogenQuantumNumbers teaches the quantum numbers of hydrogen, counting states and selection rules. */
export const hydrogenQuantumNumbers: TopicDef = {
  id: "hydrogen-quantum-numbers",
  title: t("Quantum Numbers of Hydrogen", "氢原子的量子数"),
  summary: t(
    "Use the quantum numbers n, l, m_l and m_s, count the 2n² states of a shell, find the size and direction of angular momentum, and apply the selection rules Δl = ±1.",
    "使用量子数 n、l、m_l 和 m_s，数出壳层的 2n² 个状态，求角动量的大小和方向，并应用选择定则 Δl = ±1。",
  ),
  strand: "modern",
  prerequisites: ["particle-in-an-infinite-well"],
  encompasses: [],
  intro: t(
    `Bohr's model labelled hydrogen's states by one number, n. The full quantum theory needs four: the shell, the shape of the orbital, its orientation and the electron's spin.

These numbers explain the fine details of spectra, why some lines are missing, and, as the next lesson shows, the structure of the periodic table.

In this lesson we use the quantum numbers of hydrogen to count states, find angular momenta and decide which transitions can happen.`,
    `玻尔模型用一个数 n 标记氢原子的状态。完整的量子理论需要四个：壳层、轨道的形状、它的取向和电子的自旋。

这些数解释了光谱的细节和某些谱线为何缺失，并且正如下节课所示，解释了元素周期表的结构。

这节课用氢原子的量子数计数状态、求角动量并判断哪些跃迁能够发生。`,
  ),
  knowledgePoints: [allowedQn, countingStates, selectionRules],
};

// ---------------------------------------------------------------- the Pauli principle and X-ray spectra

const configFacts: readonly Fact[] = [
  fact(
    ["What is the ground-state electron configuration of sodium (Z = 11)?", "钠（Z = 11）的基态电子排布是什么？"],
    ["$1s^{2}2s^{2}2p^{6}3s^{1}$", "$1s^{2}2s^{2}2p^{6}3s^{1}$"],
    [
      ["$1s^{2}2s^{2}2p^{7}$", "$1s^{2}2s^{2}2p^{7}$"],
      ["$1s^{2}2s^{2}2p^{6}3p^{1}$", "$1s^{2}2s^{2}2p^{6}3p^{1}$"],
      ["$1s^{2}2s^{8}3s^{1}$", "$1s^{2}2s^{8}3s^{1}$"],
    ],
    [
      "s holds 2 and p holds 6; after $1s^{2}2s^{2}2p^{6}$ (10 electrons) the eleventh goes into the lowest free subshell, 3s.",
      "s 容纳 2 个、p 容纳 6 个；$1s^{2}2s^{2}2p^{6}$（10 个电子）之后，第 11 个进入最低的空支壳层 3s。",
    ],
  ),
  fact(
    ["What does the Pauli exclusion principle say?", "泡利不相容原理说的是什么？"],
    ["No two electrons in an atom share all four quantum numbers", "原子中任何两个电子的四个量子数不能完全相同"],
    [
      ["No two electrons can share the same $n$", "任何两个电子的 $n$ 不能相同"],
      ["Electrons repel each other", "电子之间互相排斥"],
      ["An atom's electrons all have the same spin", "原子中所有电子的自旋都相同"],
    ],
    [
      "Each state $(n, l, m_l, m_s)$ holds at most one electron, so an orbital holds two, with opposite spins.",
      "每个状态 $(n, l, m_l, m_s)$ 最多容纳一个电子，所以一个轨道容纳两个自旋相反的电子。",
    ],
  ),
  fact(
    ["Why are the noble gases so unreactive?", "为什么稀有气体如此不活泼？"],
    ["Their outer shell or subshell is full, with a large gap to the next", "它们的外层（或支壳层）已满，与下一层之间能隙很大"],
    [
      ["They have no electrons to share", "它们没有电子可共享"],
      ["Their nuclei have no charge", "它们的原子核不带电"],
      ["Their electrons all have spin up", "它们的电子自旋都向上"],
    ],
    [
      "A filled p subshell (or 1s for helium) is tightly bound, and the next electron would need a new, much higher level.",
      "填满的 p 支壳层（氦为 1s）结合得很紧，下一个电子需要一个新的、高得多的能级。",
    ],
  ),
  fact(
    ["Lithium, sodium and potassium all react readily and have similar chemistry. Why?", "锂、钠、钾都很活泼，化学性质相似。为什么？"],
    ["Each has one s electron outside filled shells", "它们都在满壳层外有一个 s 电子"],
    [
      ["They have the same number of neutrons", "它们中子数相同"],
      ["Each has a full outer shell", "它们的外层都已满"],
      ["They have the same atomic mass", "它们原子质量相同"],
    ],
    [
      "Chemistry is set by the outer electrons: one loosely bound s electron, easily given away.",
      "化学性质由外层电子决定：一个结合松散、容易失去的 s 电子。",
    ],
  ),
  fact(
    ["Why does 4s fill before 3d in potassium (Z = 19)?", "为什么在钾（Z = 19）中 4s 先于 3d 填充？"],
    ["The 4s electron reaches nearer the nucleus and is less screened, so it lies lower", "4s 电子能更接近原子核、受屏蔽少，所以能量更低"],
    [
      ["4s has a smaller $n$ than 3d", "4s 的 $n$ 比 3d 小"],
      ["The Pauli principle forbids electrons in 3d", "泡利原理禁止电子进入 3d"],
      ["3d holds no electrons in any atom", "任何原子的 3d 都没有电子"],
    ],
    [
      "In many-electron atoms energy depends on $l$ too: low-$l$ orbitals penetrate the inner shells and feel more of the nucleus.",
      "多电子原子中能量还与 $l$ 有关：低 $l$ 轨道穿入内层，感受到更多的核电荷。",
    ],
  ),
  fact(
    ["How many electrons can the $n = 3$ shell hold?", "$n = 3$ 的壳层能容纳多少个电子？"],
    ["18", "18"],
    [
      ["8", "8"],
      ["9", "9"],
      ["6", "6"],
    ],
    ["$2n^{2} = 18$: 2 in 3s, 6 in 3p and 10 in 3d.", "$2n^{2} = 18$：3s 中 2 个，3p 中 6 个，3d 中 10 个。"],
  ),
  fact(
    ["What would happen to atoms if electrons did not obey the Pauli principle?", "如果电子不遵守泡利原理，原子会怎样？"],
    ["All electrons would fall into 1s and chemistry as we know it would vanish", "所有电子都落入 1s，我们所知的化学将不复存在"],
    [
      ["Atoms would be larger", "原子会更大"],
      ["Nothing would change", "没有变化"],
      ["Atoms would all be noble gases", "所有原子都成为稀有气体"],
    ],
    [
      "Without exclusion every electron would take the lowest state; the shell structure, and so the periodic table, comes from the Pauli principle.",
      "没有不相容原理，每个电子都会占据最低状态；壳层结构以及元素周期表都源于泡利原理。",
    ],
  ),
  fact(
    ["Which element has the configuration $1s^{2}2s^{2}2p^{4}$?", "电子排布为 $1s^{2}2s^{2}2p^{4}$ 的是哪种元素？"],
    ["Oxygen (Z = 8)", "氧（Z = 8）"],
    [
      ["Carbon (Z = 6)", "碳（Z = 6）"],
      ["Neon (Z = 10)", "氖（Z = 10）"],
      ["Sulfur (Z = 16)", "硫（Z = 16）"],
    ],
    ["Counting electrons: $2 + 2 + 4 = 8$, so $Z = 8$, oxygen.", "数电子数：$2 + 2 + 4 = 8$，所以 $Z = 8$，是氧。"],
  ),
  fact(
    ["What is the ground-state configuration of chlorine (Z = 17)?", "氯（Z = 17）的基态电子排布是什么？"],
    ["$1s^{2}2s^{2}2p^{6}3s^{2}3p^{5}$", "$1s^{2}2s^{2}2p^{6}3s^{2}3p^{5}$"],
    [
      ["$1s^{2}2s^{2}2p^{6}3s^{2}3p^{6}$", "$1s^{2}2s^{2}2p^{6}3s^{2}3p^{6}$"],
      ["$1s^{2}2s^{2}2p^{6}3s^{2}3d^{5}$", "$1s^{2}2s^{2}2p^{6}3s^{2}3d^{5}$"],
      ["$1s^{2}2s^{2}2p^{6}3s^{1}3p^{6}$", "$1s^{2}2s^{2}2p^{6}3s^{1}3p^{6}$"],
    ],
    [
      "After neon's 10 electrons, 3s takes 2 and 3p the remaining 5: one short of a full p subshell, which is why chlorine grabs an electron.",
      "在氖的 10 个电子之后，3s 容纳 2 个，3p 容纳其余 5 个：比满的 p 支壳层少一个，所以氯容易得到一个电子。",
    ],
  ),
  fact(
    [
      "Along a period of the periodic table, which subshells are being filled in the second and third periods?",
      "元素周期表第二、三周期中，正在填充的是哪些支壳层？",
    ],
    ["s then p of the same shell", "同一壳层的 s，然后是 p"],
    [
      ["d then f", "d，然后是 f"],
      ["Only s", "只有 s"],
      ["p then s", "p，然后是 s"],
    ],
    [
      "Each of these periods fills $ns$ (2 elements) then $np$ (6 elements): 8 elements in all.",
      "这两个周期都先填 $ns$（2 种元素）再填 $np$（6 种元素）：共 8 种元素。",
    ],
  ),
];

const configurations: KnowledgePointDef = {
  id: "electron-configurations",
  title: t("Electron configurations and the periodic table", "电子排布与元素周期表"),
  explanation: t(
    `The **Pauli exclusion principle**: no two electrons in an atom have the same four quantum numbers $(n, l, m_l, m_s)$. So each orbital holds at most **two** electrons with opposite spins, and subshells hold s: 2, p: 6, d: 10, f: 14.

In the ground state electrons fill the lowest free levels. In many-electron atoms the energy depends on $l$ as well as $n$, giving the order

$$1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, \\dots$$

Sodium is $1s^{2}2s^{2}2p^{6}3s^{1}$. The **periodic table** follows: a period ends when a p subshell is full (the unreactive **noble gases**), and elements with the same outer configuration, such as the alkali metals with one s electron, share their chemistry.

> **Watch out.** 4s fills before 3d: low-$l$ orbitals reach in towards the nucleus and lie lower.`,
    `**泡利不相容原理**：原子中任何两个电子的四个量子数 $(n, l, m_l, m_s)$ 不能完全相同。所以每个轨道最多容纳**两个**自旋相反的电子，各支壳层容纳 s：2、p：6、d：10、f：14。

基态时电子填充最低的空能级。多电子原子中能量既与 $n$ 有关也与 $l$ 有关，顺序为

$$1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, \\dots$$

钠为 $1s^{2}2s^{2}2p^{6}3s^{1}$。**元素周期表**由此而来：p 支壳层填满时一个周期结束（不活泼的**稀有气体**），外层排布相同的元素化学性质相似，例如外层有一个 s 电子的碱金属。

> **注意。** 4s 先于 3d 填充：低 $l$ 的轨道能深入原子核附近，能量更低。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(configFacts),
      t(
        "Fill the lowest subshells first, at most two electrons with opposite spins per orbital.",
        "先填最低的支壳层，每个轨道最多两个自旋相反的电子。",
      ),
    );
  },
};

/** moseleyCases are an element's name in both languages and Z, and what is asked: Kα energy, wavelength, or Z from an energy in keV. */
const moseleyCases: readonly (readonly [string, string, number, "E" | "l" | "Z"])[] = [
  ["copper", "铜", 29, "E"],
  ["molybdenum", "钼", 42, "l"],
  ["iron", "铁", 26, "Z"],
  ["silver", "银", 47, "E"],
  ["tungsten", "钨", 74, "l"],
  ["nickel", "镍", 28, "Z"],
  ["titanium", "钛", 22, "E"],
  ["zinc", "锌", 30, "l"],
  ["zirconium", "锆", 40, "Z"],
  ["cobalt", "钴", 27, "E"],
  ["chromium", "铬", 24, "l"],
  ["tin", "锡", 50, "Z"],
];

const moseley: KnowledgePointDef = {
  id: "moseleys-law",
  title: t("Moseley's law", "莫塞莱定律"),
  explanation: t(
    `When an electron is knocked out of the K shell ($n = 1$) of a heavy atom, an L electron ($n = 2$) drops into the hole and gives out a **Kα** X-ray. The L electron sees the nuclear charge $Z$ screened by the one remaining K electron, about $Z - 1$, so by Bohr's formula

$$E_{K\\alpha} \\approx 13.6\\ \\mathrm{eV}\\,(Z - 1)^{2}\\left(1 - \\frac{1}{4}\\right) = 10.2\\ \\mathrm{eV}\\,(Z - 1)^{2}.$$

This is **Moseley's law** (1913): $\\sqrt{f}$ grows in a straight line with $Z$. It showed that the order of the periodic table is the order of nuclear charge, and found gaps for undiscovered elements. The wavelength is $\\lambda = \\frac{hc}{E}$, with $hc = 1240\\ \\mathrm{keV \\cdot pm}$.

> **Watch out.** Use $Z - 1$, not $Z$: one K electron still screens the nucleus.`,
    `重原子 K 壳层（$n = 1$）的一个电子被打出后，L 壳层（$n = 2$）的电子落入空位，发出 **Kα** X 射线。L 电子感受到的核电荷 $Z$ 被剩下的一个 K 电子屏蔽，约为 $Z - 1$，所以按玻尔公式

$$E_{K\\alpha} \\approx 13.6\\ \\mathrm{eV}\\,(Z - 1)^{2}\\left(1 - \\frac{1}{4}\\right) = 10.2\\ \\mathrm{eV}\\,(Z - 1)^{2}.$$

这就是**莫塞莱定律**（1913 年）：$\\sqrt{f}$ 与 $Z$ 成线性关系。它表明元素周期表的顺序就是核电荷数的顺序，还找出了未发现元素的空缺。波长为 $\\lambda = \\frac{hc}{E}$，$hc = 1240\\ \\mathrm{keV \\cdot pm}$。

> **注意。** 要用 $Z - 1$，不是 $Z$：还有一个 K 电子在屏蔽原子核。`,
  ),
  generate(rng) {
    const [en, zh, Z, what] = rng.cycle(moseleyCases);
    const E = 10.2e-3 * (Z - 1) ** 2;
    const law = t(" (Use $E_{K\\alpha} = 10.2\\ \\mathrm{eV}\\,(Z - 1)^{2}$", "（用 $E_{K\\alpha} = 10.2\\ \\mathrm{eV}\\,(Z - 1)^{2}$");
    if (what === "Z") {
      const Er = Number(E.toPrecision(3));
      return ask(
        t(
          `An element's Kα X-rays have energy $${Er}\\ \\mathrm{keV}$. What is its atomic number $Z$?${law.en}.)`,
          `某元素的 Kα X 射线能量为 $${Er}\\ \\mathrm{keV}$。它的原子序数 $Z$ 是多少？${law["zh-CN"]}。）`,
        ),
        1 + Math.sqrt((Er * 1000) / 10.2),
        "",
        [
          slip(Math.sqrt((Er * 1000) / 10.2), t("That is $Z - 1$; add one.", "那是 $Z - 1$；还要加一。")),
          slip(
            Math.sqrt((Er * 1000) / 13.6),
            t(
              "For Kα the factor is $13.6 \\times \\frac{3}{4} = 10.2\\ \\mathrm{eV}$.",
              "对 Kα 而言系数是 $13.6 \\times \\frac{3}{4} = 10.2\\ \\mathrm{eV}$。",
            ),
          ),
        ],
        t(
          `$(Z - 1)^{2} = \\frac{${Er} \\times 10^{3}}{10.2} \\approx ${s((Er * 1000) / 10.2, 4)}$, so $Z - 1 \\approx ${s(Math.sqrt((Er * 1000) / 10.2))}$ and

$$Z \\approx ${s(1 + Math.sqrt((Er * 1000) / 10.2))} \\approx ${Z}.$$

**Check.** $Z = ${Z}$ is ${en}, and $10.2 \\times ${Z - 1}^{2}\\ \\mathrm{eV} \\approx ${s(E)}\\ \\mathrm{keV}$. ✓`,
          `$(Z - 1)^{2} = \\frac{${Er} \\times 10^{3}}{10.2} \\approx ${s((Er * 1000) / 10.2, 4)}$，所以 $Z - 1 \\approx ${s(Math.sqrt((Er * 1000) / 10.2))}$，

$$Z \\approx ${s(1 + Math.sqrt((Er * 1000) / 10.2))} \\approx ${Z}.$$

**检验。** $Z = ${Z}$ 是${zh}，$10.2 \\times ${Z - 1}^{2}\\ \\mathrm{eV} \\approx ${s(E)}\\ \\mathrm{keV}$。✓`,
        ),
      );
    }
    const wantE = what === "E";
    const lambda = 1240 / E;
    return ask(
      t(
        `What is the ${wantE ? "energy" : "wavelength"} of the Kα X-rays of ${en} ($Z = ${Z}$)?${law.en}${wantE ? "" : " and $hc = 1240\\ \\mathrm{keV \\cdot pm}$"}.)`,
        `${zh}（$Z = ${Z}$）的 Kα X 射线的${wantE ? "能量" : "波长"}是多少？${law["zh-CN"]}${wantE ? "" : "，$hc = 1240\\ \\mathrm{keV \\cdot pm}$"}。）`,
      ),
      wantE ? E : lambda,
      wantE ? "keV" : "pm",
      [
        slip(
          wantE ? 10.2e-3 * Z * Z : 1240 / (10.2e-3 * Z * Z),
          t("Use $Z - 1$: one K electron screens the nucleus.", "要用 $Z - 1$：一个 K 电子屏蔽了原子核。"),
        ),
        slip(
          wantE ? 13.6e-3 * (Z - 1) ** 2 : 1240 / (13.6e-3 * (Z - 1) ** 2),
          t(
            "From $n = 2$ to $n = 1$ gives $\\frac{3}{4}$ of $13.6\\ \\mathrm{eV}$: $10.2\\ \\mathrm{eV}$.",
            "从 $n = 2$ 到 $n = 1$ 给出 $13.6\\ \\mathrm{eV}$ 的 $\\frac{3}{4}$：$10.2\\ \\mathrm{eV}$。",
          ),
        ),
      ],
      t(
        `$$E_{K\\alpha} = 10.2 \\times (${Z} - 1)^{2}\\ \\mathrm{eV} = 10.2 \\times ${(Z - 1) ** 2}\\ \\mathrm{eV} \\approx ${s(E, 4)}\\ \\mathrm{keV}.$$

${
  wantE
    ? ""
    : `$\\lambda = \\frac{hc}{E} = \\frac{1240}{${s(E, 4)}} \\approx ${sq(lambda, "pm")}$.

`
}**Check.** Kα lines of metals lie between a few keV and tens of keV, hard X-rays${wantE ? "" : " with wavelengths of tens of picometres"}. ✓`,
        `$$E_{K\\alpha} = 10.2 \\times (${Z} - 1)^{2}\\ \\mathrm{eV} = 10.2 \\times ${(Z - 1) ** 2}\\ \\mathrm{eV} \\approx ${s(E, 4)}\\ \\mathrm{keV}.$$

${
  wantE
    ? ""
    : `$\\lambda = \\frac{hc}{E} = \\frac{1240}{${s(E, 4)}} \\approx ${sq(lambda, "pm")}$。

`
}**检验。** 金属的 Kα 线在几 keV 到几十 keV 之间，是硬 X 射线${wantE ? "" : "，波长为几十皮米"}。✓`,
      ),
    );
  },
};

/** xraySpectrum draws an X-ray tube's spectrum: a continuous hump from the cutoff wavelength with two sharp characteristic peaks. */
function xraySpectrum(): string {
  const pts: [number, number][] = [[20, 0]];
  for (let i = 1; i <= 80; i++) {
    const l = 20 + i * 1.5;
    const r = l / 20;
    pts.push([l, Math.min(2.2, ((3.2 * (1 - 1 / r)) / (r * r)) * 4)]);
  }
  const at = (l: number) => {
    const r = l / 20;
    return ((3.2 * (1 - 1 / r)) / (r * r)) * 4;
  };
  const marks: Parameters<typeof graph>[1][number][] = [
    { kind: "line", points: pts, accent: true },
    {
      kind: "line",
      points: [
        [63, at(63)],
        [63.4, 4.2],
        [63.8, at(63.8)],
      ],
      accent: true,
    },
    {
      kind: "line",
      points: [
        [71, at(71)],
        [71.2, 3.4],
        [71.4, at(71.4)],
      ],
      accent: true,
    },
    { kind: "label", at: [63.4, 4.2], text: "Kβ", dir: "w" },
    { kind: "label", at: [71.2, 3.4], text: "Kα", dir: "e" },
    { kind: "label", at: [20, 0], text: "λmin", dir: "n" },
  ];
  return graph({ xMax: 140, xStep: 20, yMin: 0, yMax: 4.8, yStep: 1, xName: "λ/pm", yName: "I", yLabelEvery: 100 }, marks);
}

const xrayFigure = fig(
  xraySpectrum(),
  "The spectrum of an X-ray tube: intensity against wavelength in pm. The continuous spectrum starts abruptly at the cutoff wavelength λmin = 20 pm, rises to a broad peak and falls slowly; two sharp spikes stand on it, Kβ at about 63 pm and Kα at about 71 pm.",
  "X 射线管的光谱：强度随波长（pm）的变化。连续谱在截止波长 λmin = 20 pm 处突然开始，升到一个宽峰后缓慢下降；其上有两个尖峰，Kβ 约在 63 pm，Kα 约在 71 pm。",
);

/** cutoffCases are a tube voltage in kV (asking the cutoff wavelength or frequency), or a cutoff wavelength in pm (asking the voltage). */
const cutoffCases: readonly (readonly ["l" | "f" | "V", number])[] = [
  ["l", 30],
  ["V", 50],
  ["f", 25],
  ["l", 100],
  ["V", 20],
  ["f", 60],
  ["l", 35],
  ["V", 12.4],
  ["f", 120],
  ["l", 8],
  ["V", 31],
  ["f", 40],
];

const cutoff: KnowledgePointDef = {
  id: "cutoff-wavelength-of-x-rays",
  title: t("The cutoff wavelength of an X-ray tube", "X 射线管的截止波长"),
  explanation: t(
    `An X-ray tube accelerates electrons through a voltage $V$ and stops them in a metal target. Its spectrum has two parts:

{{figure 0}}

- a **continuous** spectrum (bremsstrahlung, "braking radiation") from electrons slowing down. A single electron can give at most all of its energy $eV$ to one photon, so the spectrum stops sharply at the **cutoff wavelength**

$$\\lambda_{\\min} = \\frac{hc}{eV},\\qquad \\lambda_{\\min}\\ (\\mathrm{pm}) = \\frac{1240}{V\\ (\\mathrm{kV})};$$

- sharp **characteristic lines**, Kα and Kβ, from the target's atoms, which identify the element by Moseley's law.

Raising $V$ moves $\\lambda_{\\min}$ shorter but leaves the characteristic lines where they are.

> **Watch out.** $\\lambda_{\\min}$ depends only on the voltage, not on the target metal; the lines depend only on the metal.`,
    `X 射线管用电压 $V$ 加速电子，让它们在金属靶中停下来。它的光谱有两部分：

{{figure 0}}

- 电子减速产生的**连续谱**（轫致辐射）。一个电子最多把全部能量 $eV$ 交给一个光子，所以光谱在**截止波长**处突然终止

$$\\lambda_{\\min} = \\frac{hc}{eV},\\qquad \\lambda_{\\min}\\ (\\mathrm{pm}) = \\frac{1240}{V\\ (\\mathrm{kV})};$$

- 靶原子发出的尖锐**特征谱线** Kα 和 Kβ，按莫塞莱定律可以鉴别元素。

提高 $V$ 使 $\\lambda_{\\min}$ 变短，但特征谱线位置不变。

> **注意。** $\\lambda_{\\min}$ 只取决于电压，与靶金属无关；特征谱线只取决于金属。`,
  ),
  figures: [xrayFigure],
  generate(rng) {
    const [what, v] = rng.cycle(cutoffCases);
    const hcNote = t(" (Take $hc = 1240\\ \\mathrm{keV \\cdot pm}$.)", "（取 $hc = 1240\\ \\mathrm{keV \\cdot pm}$。）");
    if (what === "l") {
      const l = 1240 / v;
      return ask(
        t(
          `An X-ray tube runs at $${v}\\ \\mathrm{kV}$. What is the shortest wavelength in its spectrum?${hcNote.en}`,
          `X 射线管的工作电压为 $${v}\\ \\mathrm{kV}$。它的光谱中最短的波长是多少？${hcNote["zh-CN"]}`,
        ),
        l,
        "pm",
        [
          slip(
            1240 / (v * 1000),
            t(
              `With $hc = 1240\\ \\mathrm{keV \\cdot pm}$, put the energy in keV: $eV = ${v}\\ \\mathrm{keV}$.`,
              `$hc = 1240\\ \\mathrm{keV \\cdot pm}$ 时，能量要用 keV：$eV = ${v}\\ \\mathrm{keV}$。`,
            ),
          ),
          slip(v / 1240, t("$\\lambda = \\frac{hc}{E}$: divide $hc$ by the energy.", "$\\lambda = \\frac{hc}{E}$：用 $hc$ 除以能量。")),
        ],
        t(
          `The most energetic photon takes all of an electron's $eV = ${v}\\ \\mathrm{keV}$:

$$\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1240}{${v}} \\approx ${sq(l, "pm")}.$$

**Check.** Tens of kilovolts give cutoffs of tens of picometres: the higher the voltage, the shorter. ✓`,
          `能量最大的光子获得电子的全部能量 $eV = ${v}\\ \\mathrm{keV}$：

$$\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1240}{${v}} \\approx ${sq(l, "pm")}.$$

**检验。** 几十千伏给出几十皮米的截止波长：电压越高，截止波长越短。✓`,
        ),
      );
    }
    if (what === "f") {
      const f = (v * 1000 * e) / h;
      return ask(
        t(
          `An X-ray tube runs at $${v}\\ \\mathrm{kV}$. What is the highest frequency of the X-rays it produces? (Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
          `X 射线管的工作电压为 $${v}\\ \\mathrm{kV}$。它产生的 X 射线最高频率是多少？（取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。）`,
        ),
        f,
        "Hz",
        [
          slip(f / 1000, t(`Put the voltage in volts: $${v}\\ \\mathrm{kV} = ${v * 1000}\\ \\mathrm{V}$.`, "电压要化为伏特。")),
          slip(
            h / (v * 1000 * e),
            t("$f = \\frac{eV}{h}$: the energy over Planck's constant.", "$f = \\frac{eV}{h}$：能量除以普朗克常量。"),
          ),
        ],
        t(
          `An electron brings $eV = 1.6 \\times 10^{-19} \\times ${v * 1000} = ${s(v * 1000 * e)}\\ \\mathrm{J}$, the most any one photon can take:

$$f_{\\max} = \\frac{eV}{h} = \\frac{${s(v * 1000 * e)}}{6.63 \\times 10^{-34}} \\approx ${sq(f, "Hz")}.$$

**Check.** $\\frac{c}{f_{\\max}} \\approx ${s((c / f) * 1e12)}\\ \\mathrm{pm}$, the cutoff wavelength $\\frac{1240}{${v}}$ pm. ✓`,
          `一个电子带来 $eV = 1.6 \\times 10^{-19} \\times ${v * 1000} = ${s(v * 1000 * e)}\\ \\mathrm{J}$，这是一个光子能得到的最大能量：

$$f_{\\max} = \\frac{eV}{h} = \\frac{${s(v * 1000 * e)}}{6.63 \\times 10^{-34}} \\approx ${sq(f, "Hz")}.$$

**检验。** $\\frac{c}{f_{\\max}} \\approx ${s((c / f) * 1e12)}\\ \\mathrm{pm}$，正是截止波长 $\\frac{1240}{${v}}$ pm。✓`,
        ),
      );
    }
    const V = 1240 / v;
    return ask(
      t(
        `The continuous X-ray spectrum of a tube stops sharply at $${v}\\ \\mathrm{pm}$. What voltage is the tube running at?${hcNote.en}`,
        `某 X 射线管的连续谱在 $${v}\\ \\mathrm{pm}$ 处突然终止。该管的工作电压是多少？${hcNote["zh-CN"]}`,
      ),
      V,
      "kV",
      [
        slip(
          V * 1000,
          t(
            "$\\frac{1240}{\\lambda}$ in pm gives the energy in keV, so the voltage in kV.",
            "$\\frac{1240}{\\lambda}$（λ 以 pm 为单位）给出以 keV 为单位的能量，所以电压以 kV 为单位。",
          ),
          "V",
        ),
        slip(
          v / 1240,
          t(
            "$eV = \\frac{hc}{\\lambda_{\\min}}$: divide $hc$ by the wavelength.",
            "$eV = \\frac{hc}{\\lambda_{\\min}}$：用 $hc$ 除以波长。",
          ),
        ),
      ],
      t(
        `At the cutoff one photon takes the electron's whole energy, $eV = \\frac{hc}{\\lambda_{\\min}}$:

$$eV = \\frac{1240}{${v}} \\approx ${s(V)}\\ \\mathrm{keV},\\qquad V \\approx ${sq(V, "kV")}.$$

**Check.** $\\frac{1240}{${s(V, 4)}} \\approx ${v}\\ \\mathrm{pm}$. ✓`,
        `在截止波长处，一个光子获得电子的全部能量，$eV = \\frac{hc}{\\lambda_{\\min}}$：

$$eV = \\frac{1240}{${v}} \\approx ${s(V)}\\ \\mathrm{keV},\\qquad V \\approx ${sq(V, "kV")}.$$

**检验。** $\\frac{1240}{${s(V, 4)}} \\approx ${v}\\ \\mathrm{pm}$。✓`,
      ),
    );
  },
};

/** pauliAndXrays teaches the Pauli principle, electron configurations, Moseley's law and X-ray tube spectra. */
export const pauliAndXrays: TopicDef = {
  id: "pauli-principle-and-x-ray-spectra",
  title: t("The Pauli Principle and X-ray Spectra", "泡利原理与 X 射线谱"),
  summary: t(
    "Write electron configurations by the Pauli principle and explain the periodic table, find Kα X-ray energies with Moseley's law, and the cutoff wavelength of an X-ray tube.",
    "按泡利原理写出电子排布并解释元素周期表，用莫塞莱定律求 Kα X 射线能量，并求 X 射线管的截止波长。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-quantum-numbers"],
  encompasses: [],
  intro: t(
    `Why is sodium a soft, violent metal and neon an inert gas, though they differ by only one electron? The answer is a single rule: no two electrons in an atom may be in the same state.

The Pauli principle builds the shells of atoms and with them the periodic table. Knock out an inner electron, and the X-rays that follow reveal the atom's nuclear charge.

In this lesson we build electron configurations and read X-ray spectra.`,
    `钠是柔软而活泼的金属，氖是惰性气体，它们只差一个电子，为什么如此不同？答案是一条规则：原子中任何两个电子都不能处于同一状态。

泡利原理建立起原子的壳层，也就建立起元素周期表。打出一个内层电子，随后发出的 X 射线揭示出原子的核电荷数。

这节课写出电子排布并解读 X 射线谱。`,
  ),
  knowledgePoints: [configurations, moseley, cutoff],
};

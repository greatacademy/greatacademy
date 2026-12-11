import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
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

/** GRAV is the acceleration of free fall in m/s². */
const GRAV = 9.8;
/** DEG converts degrees to radians. */
const DEG = Math.PI / 180;
/** gTex states the acceleration of free fall. */
const gTex = "g = 9.8\\ \\mathrm{m/s^2}";

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss makes a likely wrong value with its reason in both locales. */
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
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-30);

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

/** both joins an explanation's shared opening with the parts that differ, in both locales. */
const both = (intro: Text, en: string, zh: string): Text => t(`${intro.en}\n\n${en}`, `${intro["zh-CN"]}\n\n${zh}`);

/** deg turns an angle in radians into degrees. */
const deg = (rad: number): number => rad / DEG;

/** bisect finds a root of f between lo and hi, where f changes sign, to well beyond eight figures. */
const bisect = (f: (x: number) => number, lo: number, hi: number): number => {
  let a = lo;
  let b = hi;
  const fa = f(a);
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    if (f(m) * fa > 0) a = m;
    else b = m;
  }
  return (a + b) / 2;
};

// The hanging chain

const chainIntro = t(
  `A uniform chain or cable hanging between two supports settles into the shape that makes its potential energy least **for its fixed length**. That is a variational problem with a constraint: make $\\int \\lambda g y\\,ds$ stationary while $\\int ds$ stays fixed. Adding a Lagrange multiplier and solving the Euler–Lagrange equation gives the **catenary**

$$y = c\\cosh\\frac{x}{c}, \\qquad c = \\frac{T_0}{\\lambda g},$$

measured from its lowest point, where $T_0$ is the tension there, which is horizontal, and $\\lambda$ the mass per unit length. The horizontal part of the tension is $T_0$ everywhere along the chain.`,
  `均匀的链条或缆索挂在两个支点之间，会停在**长度固定时**势能最小的形状上。这是带约束的变分问题：使 $\\int \\lambda g y\\,ds$ 取驻值，同时 $\\int ds$ 保持不变。引入拉格朗日乘子并解欧拉–拉格朗日方程，得到**悬链线**

$$y = c\\cosh\\frac{x}{c}, \\qquad c = \\frac{T_0}{\\lambda g}，$$

$x$ 从最低点量起，$T_0$ 是最低点的张力（沿水平方向），$\\lambda$ 是单位长度的质量。沿整条链，张力的水平分量处处等于 $T_0$。`,
);

/** chainCases are the mass per length in kg/m, the tension at the lowest point in N and half the span in m. */
const chainCases: readonly (readonly [number, number, number])[] = [
  [2, 196, 10],
  [1, 49, 8],
  [0.5, 98, 15],
  [3, 441, 12],
  [1.5, 147, 6],
  [0.8, 78.4, 20],
  [4, 588, 25],
  [2.5, 490, 30],
  [1.2, 176.4, 9],
  [0.2, 49, 30],
  [5, 1225, 40],
  [3, 294, 5],
];

/** chainPrompt states a chain's case in both locales. */
const chainPrompt = (lam: number, t0: number, a: number, en: string, zh: string): Text =>
  t(
    `A uniform chain of $${lam}\\ \\mathrm{kg/m}$ hangs between two supports at the same height, $${2 * a}\\ \\mathrm{m}$ apart. The tension at its lowest point is $${t0}\\ \\mathrm{N}$. ${en} (${gTex}.)`,
    `一条 $${lam}\\ \\mathrm{kg/m}$ 的均匀链条挂在等高的两个支点之间，两支点相距 $${2 * a}\\ \\mathrm{m}$，最低点的张力为 $${t0}\\ \\mathrm{N}$。${zh}（${gTex}。）`,
  );

const sagKP = quantityKP(
  "sag-of-a-hanging-chain",
  t("The sag of a hanging chain", "悬链的垂度"),
  both(
    chainIntro,
    `With supports at $x = \\pm a$ at the same height, the **sag**, the drop from the supports to the lowest point, is

$$s = c\\left(\\cosh\\frac{a}{c} - 1\\right).$$

For a tight chain, $a \\ll c$, this is close to the parabola's $\\frac{a^{2}}{2c}$, but the two part as the chain slackens.

> **Watch out.** $a$ is **half** the span. Subtract $c$: the formula $y = c\\cosh\\frac{x}{c}$ puts the lowest point at height $c$, not $0$.`,
    `两个支点在 $x = \\pm a$ 处且等高时，**垂度**即支点到最低点的落差为

$$s = c\\left(\\cosh\\frac{a}{c} - 1\\right)。$$

链条绷紧即 $a \\ll c$ 时，它接近抛物线给出的 $\\frac{a^{2}}{2c}$；链条越松，二者差得越多。

> **注意。** $a$ 是跨度的**一半**。要减去 $c$：公式 $y = c\\cosh\\frac{x}{c}$ 把最低点放在高度 $c$ 而不是 $0$。`,
  ),
  chainCases,
  ([lam, t0, a]) => {
    const c = t0 / (lam * GRAV);
    const value = c * (Math.cosh(a / c) - 1);
    return {
      prompt: chainPrompt(lam, t0, a, "How far below the supports is the lowest point?", "最低点比支点低多少？"),
      answer: value,
      unit: "m",
      mistakes: [
        miss(
          (a * a) / (2 * c),
          "a²/(2c) is the parabola's approximation; the chain is a catenary.",
          "a²/(2c) 是抛物线近似；链条是悬链线。",
        ),
        miss(
          c * (Math.cosh((2 * a) / c) - 1),
          "Measure x from the lowest point: the supports are at x = ±a, half the span.",
          "x 从最低点量起：支点在 x = ±a，是跨度的一半。",
        ),
        miss(
          c * Math.cosh(a / c),
          "c cosh(a/c) is the height of the supports above the axis; subtract the c of the lowest point.",
          "c cosh(a/c) 是支点在轴上方的高度；要减去最低点的 c。",
        ),
      ],
      reason: t(
        `$c = \\frac{T_0}{\\lambda g} = \\frac{${t0}}{${lam} \\times 9.8} = ${sh(c)}\\ \\mathrm{m}$, so

$$s = ${sh(c)}\\left(\\cosh\\frac{${a}}{${sh(c)}} - 1\\right) = ${qv(value, "m")}.$$`,
        `$c = \\frac{T_0}{\\lambda g} = \\frac{${t0}}{${lam} \\times 9.8} = ${sh(c)}\\ \\mathrm{m}$，所以

$$s = ${sh(c)}\\left(\\cosh\\frac{${a}}{${sh(c)}} - 1\\right) = ${qv(value, "m")}。$$`,
      ),
      check: t(
        `The parabola would give $\\frac{a^{2}}{2c} = ${sh((a * a) / (2 * c))}\\ \\mathrm{m}$, a little less: the catenary sags more, since $\\cosh u - 1 > \\frac{u^{2}}{2}$. ✓`,
        `抛物线给出 $\\frac{a^{2}}{2c} = ${sh((a * a) / (2 * c))}\\ \\mathrm{m}$，略小：因为 $\\cosh u - 1 > \\frac{u^{2}}{2}$，悬链线垂得更多。✓`,
      ),
    };
  },
);

const chainLengthKP = quantityKP(
  "length-of-a-hanging-chain",
  t("The length of a hanging chain", "悬链的长度"),
  both(
    chainIntro,
    `Along the catenary $ds = \\sqrt{1 + y'^{2}}\\,dx = \\cosh\\frac{x}{c}\\,dx$, so the length between supports at $x = \\pm a$ is

$$\\ell = \\int_{-a}^{a}\\cosh\\frac{x}{c}\\,dx = 2c\\sinh\\frac{a}{c}.$$

> **Watch out.** The chain is longer than the span $2a$. Integrate from $-a$ to $a$: $c\\sinh\\frac{a}{c}$ is only half the chain.`,
    `沿悬链线 $ds = \\sqrt{1 + y'^{2}}\\,dx = \\cosh\\frac{x}{c}\\,dx$，所以 $x = \\pm a$ 两支点之间的长度为

$$\\ell = \\int_{-a}^{a}\\cosh\\frac{x}{c}\\,dx = 2c\\sinh\\frac{a}{c}。$$

> **注意。** 链条比跨度 $2a$ 长。积分从 $-a$ 到 $a$：$c\\sinh\\frac{a}{c}$ 只是半条链。`,
  ),
  chainCases,
  ([lam, t0, a]) => {
    const c = t0 / (lam * GRAV);
    const value = 2 * c * Math.sinh(a / c);
    return {
      prompt: chainPrompt(lam, t0, a, "How long is the chain?", "链条有多长？"),
      answer: value,
      unit: "m",
      mistakes: [
        miss(c * Math.sinh(a / c), "c sinh(a/c) is half the chain; integrate from −a to a.", "c sinh(a/c) 是半条链；要从 −a 积分到 a。"),
        miss(2 * a, "The chain sags, so it is longer than the span.", "链条下垂，所以比跨度长。"),
        miss(2 * c * Math.sinh((2 * a) / c), "The supports are at ±a, half the span from the middle.", "支点在 ±a，距中点为跨度的一半。"),
      ],
      reason: t(
        `$c = \\frac{T_0}{\\lambda g} = ${sh(c)}\\ \\mathrm{m}$, so

$$\\ell = 2c\\sinh\\frac{a}{c} = 2 \\times ${sh(c)} \\times \\sinh\\frac{${a}}{${sh(c)}} = ${qv(value, "m")}.$$`,
        `$c = \\frac{T_0}{\\lambda g} = ${sh(c)}\\ \\mathrm{m}$，所以

$$\\ell = 2c\\sinh\\frac{a}{c} = 2 \\times ${sh(c)} \\times \\sinh\\frac{${a}}{${sh(c)}} = ${qv(value, "m")}。$$`,
      ),
      check: t(
        `The chain weighs $\\lambda g\\ell = ${sh(lam * GRAV * value)}\\ \\mathrm{N}$; each support holds half of it vertically, $${sh((lam * GRAV * value) / 2)}\\ \\mathrm{N}$, which is $T_0\\sinh\\frac{a}{c}$, the slope there times $T_0$. ✓`,
        `链重 $\\lambda g\\ell = ${sh(lam * GRAV * value)}\\ \\mathrm{N}$；每个支点竖直方向承担一半，$${sh((lam * GRAV * value) / 2)}\\ \\mathrm{N}$，等于 $T_0\\sinh\\frac{a}{c}$，即该处斜率乘 $T_0$。✓`,
      ),
    };
  },
);

const supportKP = quantityKP(
  "tension-at-the-supports-of-a-chain",
  t("The tension at the supports of a chain", "悬链支点处的张力"),
  both(
    chainIntro,
    `The tension along the chain is $T = T_0\\cosh\\frac{x}{c} = \\lambda g y$: it grows with height. At the supports

$$T = T_0\\cosh\\frac{a}{c} = T_0 + \\lambda g s,$$

where $s$ is the sag. Its horizontal part is $T_0$ and its vertical part holds half the chain's weight.

> **Watch out.** The support pulls along the chain, not straight up: half the weight is only the vertical part of the tension.`,
    `沿链条的张力为 $T = T_0\\cosh\\frac{x}{c} = \\lambda g y$，随高度增大。在支点处

$$T = T_0\\cosh\\frac{a}{c} = T_0 + \\lambda g s，$$

$s$ 是垂度。它的水平分量是 $T_0$，竖直分量承担半条链的重量。

> **注意。** 支点沿链条方向拉，而不是竖直向上：半条链的重量只是张力的竖直分量。`,
  ),
  chainCases,
  ([lam, t0, a]) => {
    const c = t0 / (lam * GRAV);
    const value = t0 * Math.cosh(a / c);
    const half = t0 * Math.sinh(a / c);
    return {
      prompt: chainPrompt(lam, t0, a, "What is the tension in the chain at each support?", "每个支点处链条的张力是多少？"),
      answer: value,
      unit: "N",
      mistakes: [
        miss(
          half,
          "Half the weight is only the vertical part; the horizontal part T₀ adds to it.",
          "半条链的重量只是竖直分量；还要合上水平分量 T₀。",
        ),
        miss(t0, "T₀ is the tension at the lowest point; it grows towards the supports.", "T₀ 是最低点的张力；越靠近支点越大。"),
        miss(t0 + half, "Add the two parts as vectors: √(T₀² + (W/2)²).", "两个分量要按矢量合成：√(T₀² + (W/2)²)。"),
      ],
      reason: t(
        `$c = \\frac{T_0}{\\lambda g} = ${sh(c)}\\ \\mathrm{m}$, so

$$T = T_0\\cosh\\frac{a}{c} = ${t0}\\cosh\\frac{${a}}{${sh(c)}} = ${qv(value, "N")}.$$`,
        `$c = \\frac{T_0}{\\lambda g} = ${sh(c)}\\ \\mathrm{m}$，所以

$$T = T_0\\cosh\\frac{a}{c} = ${t0}\\cosh\\frac{${a}}{${sh(c)}} = ${qv(value, "N")}。$$`,
      ),
      check: t(
        `Horizontal part $${t0}\\ \\mathrm{N}$, vertical part half the weight, $${sh(half)}\\ \\mathrm{N}$: $\\sqrt{${t0}^{2} + ${sh(half)}^{2}} = ${sh(Math.hypot(t0, half))}\\ \\mathrm{N}$. ✓`,
        `水平分量 $${t0}\\ \\mathrm{N}$，竖直分量为半条链重 $${sh(half)}\\ \\mathrm{N}$：$\\sqrt{${t0}^{2} + ${sh(half)}^{2}} = ${sh(Math.hypot(t0, half))}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** theHangingChain teaches the catenary as the shape of least potential energy for a fixed length. */
export const theHangingChain: TopicDef = {
  id: "the-hanging-chain",
  title: t("The Hanging Chain", "悬链线"),
  summary: t(
    "Find the catenary y = c cosh(x/c) with c = T₀/(λg) by varying the potential energy at fixed length, and use it for a chain's sag, length and the tension at its supports.",
    "在长度固定的条件下对势能变分，得到悬链线 y = c cosh(x/c)，c = T₀/(λg)，并用它求链条的垂度、长度和支点处的张力。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-of-variations"],
  encompasses: [],
  intro: t(
    `Power lines, suspension bridge cables before the deck is hung, and a necklace held by its ends all hang in the same curve. Galileo thought it a parabola; it is not.

The curve is found by asking which shape of fixed length has the least potential energy. The answer, the catenary, is the first variational problem with a constraint you meet, and its tension follows from it too.

In this lesson you find a chain's sag, its length, and the tension at its supports.`,
    `输电线、挂桥面之前的悬索桥主缆、两端提起的项链，都挂成同一种曲线。伽利略以为它是抛物线；其实不是。

这条曲线来自一个问题：长度固定时，什么形状的势能最小？答案即悬链线，它是你遇到的第一个带约束的变分问题，链中的张力也随之得出。

这节课求链条的垂度、长度和支点处的张力。`,
  ),
  knowledgePoints: [sagKP, chainLengthKP, supportKP],
};

// A soap film between two rings

const filmIntro = t(
  `A soap film stretched between two coaxial rings of radius $R$, a distance $d$ apart, takes the shape of least **area**, since its energy is surface tension times area. Of all surfaces of revolution $y(x)$ the area $2\\pi\\int y\\sqrt{1 + y'^{2}}\\,dx$ is stationary for the **catenoid**

$$y = c\\cosh\\frac{x}{c}, \\qquad R = c\\cosh\\frac{d}{2c},$$

with $x$ measured from the midplane and $c$ the radius of the film's narrowest **neck**. The second equation fixes $c$.`,
  `张在两个半径为 $R$、相距 $d$ 的同轴圆环之间的肥皂膜，取**面积**最小的形状，因为它的能量等于表面张力乘面积。在所有旋转曲面 $y(x)$ 中，使面积 $2\\pi\\int y\\sqrt{1 + y'^{2}}\\,dx$ 取驻值的是**悬链面**

$$y = c\\cosh\\frac{x}{c}, \\qquad R = c\\cosh\\frac{d}{2c}，$$

$x$ 从中间平面量起，$c$ 是膜最细的**颈部**的半径。第二个方程确定 $c$。`,
);

/** U_STAR solves u tanh u = 1, where the film between rings is at the edge of existing. */
const U_STAR = bisect((u) => u * Math.tanh(u) - 1, 0.5, 2);
/** GAP_RATIO is the widest gap over the ring radius for which a film can span two rings. */
const GAP_RATIO = (2 * U_STAR) / Math.cosh(U_STAR);

/** necks finds the neck radii of the two catenoids between rings of radius r a distance d apart: the stable wide one and the unstable narrow one. */
const necks = (r: number, d: number): readonly [number, number] => {
  const f = (c: number): number => c * Math.cosh(d / (2 * c)) - r;
  const cStar = d / (2 * U_STAR);
  return [bisect(f, cStar, r), bisect(f, d / 60, cStar)];
};

/** ringRadii are ring radii in cm. */
const ringRadii: readonly number[] = [5, 4, 10, 6, 8, 3, 12, 7.5, 2.5, 9, 15, 20];

const gapKP = quantityKP(
  "widest-gap-for-a-soap-film",
  t("The widest gap a soap film can span", "肥皂膜能跨越的最大间距"),
  both(
    filmIntro,
    `Write $u = \\frac{d}{2c}$. Then $\\frac{d}{R} = \\frac{2u}{\\cosh u}$, which rises to a greatest value and falls again. It is greatest where $u\\tanh u = 1$, at $u = 1.1997$:

$$d_{\\max} = \\frac{2 \\times 1.1997}{\\cosh 1.1997}R = 1.3255\\,R.$$

Pull the rings further apart and no catenoid joins them: the film snaps into two flat discs, one on each ring.

> **Watch out.** The limit is about $1.33R$, less than the diameter $2R$.`,
    `令 $u = \\frac{d}{2c}$，则 $\\frac{d}{R} = \\frac{2u}{\\cosh u}$，它先增大到最大值再减小。最大值在 $u\\tanh u = 1$ 处，$u = 1.1997$：

$$d_{\\max} = \\frac{2 \\times 1.1997}{\\cosh 1.1997}R = 1.3255\\,R。$$

再把两环拉开，就没有悬链面能连接它们：膜断开成两个平面圆片，各贴在一个环上。

> **注意。** 极限约为 $1.33R$，比直径 $2R$ 小。`,
  ),
  ringRadii,
  (r) => {
    const value = GAP_RATIO * r;
    return {
      prompt: t(
        `A soap film spans two coaxial wire rings of radius $${r}\\ \\mathrm{cm}$. How far apart can the rings be pulled before the film breaks into two flat discs?`,
        `肥皂膜张在两个半径为 $${r}\\ \\mathrm{cm}$ 的同轴铁丝环之间。两环最多能拉开多远，膜才会断成两个平面圆片？`,
      ),
      answer: value,
      unit: "cm",
      mistakes: [
        miss(2 * r, "The limit is not the diameter: no catenoid fits beyond d = 1.3255R.", "极限不是直径：d 超过 1.3255R 就没有悬链面。"),
        miss(r * U_STAR, "u = 1.1997 is d/(2c), not d/R; d/R = 2u/cosh u.", "u = 1.1997 是 d/(2c)，不是 d/R；d/R = 2u/cosh u。"),
        miss(
          (GAP_RATIO / 2) * r,
          "1.3255R is the whole gap between the rings, not half of it.",
          "1.3255R 是两环之间的整个间距，不是一半。",
        ),
      ],
      reason: t(
        `The film exists while $\\frac{d}{R} = \\frac{2u}{\\cosh u}$ can be met, up to its greatest value $1.3255$, so

$$d_{\\max} = 1.3255 \\times ${r} = ${qv(value, "cm")}.$$`,
        `只要 $\\frac{d}{R} = \\frac{2u}{\\cosh u}$ 能满足，膜就存在，其最大值为 $1.3255$，所以

$$d_{\\max} = 1.3255 \\times ${r} = ${qv(value, "cm")}。$$`,
      ),
      check: t(
        `At the limit the neck radius is $c = \\frac{d}{2u} = ${sh(value / (2 * U_STAR))}\\ \\mathrm{cm}$, and $c\\cosh 1.1997 = ${sh((value / (2 * U_STAR)) * Math.cosh(U_STAR))}\\ \\mathrm{cm} = R$. ✓`,
        `极限处颈部半径 $c = \\frac{d}{2u} = ${sh(value / (2 * U_STAR))}\\ \\mathrm{cm}$，$c\\cosh 1.1997 = ${sh((value / (2 * U_STAR)) * Math.cosh(U_STAR))}\\ \\mathrm{cm} = R$。✓`,
      ),
    };
  },
);

/** filmCases are the ring radius and the gap between the rings, both in cm. */
const filmCases: readonly (readonly [number, number])[] = [
  [5, 3],
  [4, 4],
  [10, 6],
  [6, 5],
  [8, 4],
  [3, 3.5],
  [12, 10],
  [5, 6],
  [7, 2],
  [9, 8],
  [6, 7],
  [10, 12],
];

const neckKP = quantityKP(
  "neck-radius-of-a-soap-film",
  t("The neck of a soap film", "肥皂膜的颈部"),
  both(
    filmIntro,
    `For a gap below $1.3255R$ the equation $R = c\\cosh\\frac{d}{2c}$ has **two** roots. The wider catenoid, with the larger $c$, is the film you see; the narrower one is a stationary surface too, but unstable, a saddle of the area.

There is no formula for $c$: try values. $c\\cosh\\frac{d}{2c}$ grows with $c$ on the stable branch, so raise $c$ if it comes out below $R$ and lower it if above.

> **Watch out.** Take the **larger** root. And the neck is narrower than the rings: $c < R$.`,
    `间距小于 $1.3255R$ 时，方程 $R = c\\cosh\\frac{d}{2c}$ 有**两个**根。较粗的悬链面即 $c$ 较大的那个，是你看到的膜；较细的那个也是驻值曲面，但不稳定，是面积的鞍点。

$c$ 没有公式可求：试值。在稳定分支上 $c\\cosh\\frac{d}{2c}$ 随 $c$ 增大，所以算出来小于 $R$ 就增大 $c$，大于 $R$ 就减小 $c$。

> **注意。** 取**较大**的根。颈部比圆环细：$c < R$。`,
  ),
  filmCases,
  ([r, d]) => {
    const [wide, narrow] = necks(r, d);
    return {
      prompt: t(
        `A soap film spans two coaxial rings of radius $${r}\\ \\mathrm{cm}$, $${d}\\ \\mathrm{cm}$ apart. What is the radius of the film's narrowest part, halfway between the rings?`,
        `肥皂膜张在两个半径为 $${r}\\ \\mathrm{cm}$、相距 $${d}\\ \\mathrm{cm}$ 的同轴圆环之间。膜在两环正中最细处的半径是多少？`,
      ),
      answer: wide,
      unit: "cm",
      mistakes: [
        miss(
          narrow,
          "That is the narrow, unstable catenoid; the film takes the wider root.",
          "这是较细的、不稳定的悬链面；肥皂膜取较大的根。",
        ),
        miss(r, "The film curves in towards the middle: its neck is narrower than the rings.", "膜向中间收缩：颈部比圆环细。"),
        miss(
          r / Math.cosh(d / (2 * r)),
          "c appears inside the cosh as well; solve R = c cosh(d/(2c)) for c, not with R inside.",
          "cosh 里面也是 c；要对 c 解 R = c cosh(d/(2c))，不能把 R 放进去。",
        ),
      ],
      reason: t(
        `Solve $${r} = c\\cosh\\frac{${d}}{2c}$ by trial on the stable branch: $c = ${sh(wide, 4)}\\ \\mathrm{cm}$. The other root, $${sh(narrow)}\\ \\mathrm{cm}$, is unstable. So the neck radius is $${qv(wide, "cm")}$.`,
        `在稳定分支上试值解 $${r} = c\\cosh\\frac{${d}}{2c}$：$c = ${sh(wide, 4)}\\ \\mathrm{cm}$。另一个根 $${sh(narrow)}\\ \\mathrm{cm}$ 不稳定。所以颈部半径为 $${qv(wide, "cm")}$。`,
      ),
      check: t(
        `$${sh(wide, 4)} \\times \\cosh\\frac{${d}}{2 \\times ${sh(wide, 4)}} = ${sh(wide * Math.cosh(d / (2 * wide)), 4)}\\ \\mathrm{cm} = R$. ✓`,
        `$${sh(wide, 4)} \\times \\cosh\\frac{${d}}{2 \\times ${sh(wide, 4)}} = ${sh(wide * Math.cosh(d / (2 * wide)), 4)}\\ \\mathrm{cm} = R$。✓`,
      ),
    };
  },
);

const filmAreaKP = quantityKP(
  "area-of-a-soap-film",
  t("The area of a soap film", "肥皂膜的面积"),
  both(
    filmIntro,
    `On the catenoid $\\sqrt{1 + y'^{2}} = \\cosh\\frac{x}{c}$, so the area is

$$A = 2\\pi\\int_{-d/2}^{d/2} c\\cosh^{2}\\frac{x}{c}\\,dx = \\pi c\\left(d + c\\sinh\\frac{d}{c}\\right).$$

Compare it with the two flat discs, $2\\pi R^{2}$, the other way to fill the rings: the catenoid is the true minimum only while its area is the smaller, which ends a little before the film can no longer exist.

> **Watch out.** The film is not a cylinder: its area is less than $2\\pi R d$ because it pinches in.`,
    `在悬链面上 $\\sqrt{1 + y'^{2}} = \\cosh\\frac{x}{c}$，所以面积为

$$A = 2\\pi\\int_{-d/2}^{d/2} c\\cosh^{2}\\frac{x}{c}\\,dx = \\pi c\\left(d + c\\sinh\\frac{d}{c}\\right)。$$

把它与两个平面圆片的面积 $2\\pi R^{2}$ 比较，那是填满两环的另一种方式：只有悬链面面积较小时它才是真正的最小值，这在膜不复存在之前不久就结束了。

> **注意。** 膜不是圆柱：它向内收缩，面积小于 $2\\pi R d$。`,
  ),
  filmCases,
  ([r, d]) => {
    const [c] = necks(r, d);
    const value = Math.PI * c * (d + c * Math.sinh(d / c));
    return {
      prompt: t(
        `A soap film spans two coaxial rings of radius $${r}\\ \\mathrm{cm}$, $${d}\\ \\mathrm{cm}$ apart; its neck radius is $${sh(c, 4)}\\ \\mathrm{cm}$. What is the area of the film?`,
        `肥皂膜张在两个半径为 $${r}\\ \\mathrm{cm}$、相距 $${d}\\ \\mathrm{cm}$ 的同轴圆环之间，颈部半径为 $${sh(c, 4)}\\ \\mathrm{cm}$。膜的面积是多少？`,
      ),
      answer: value,
      unit: "cm^2",
      mistakes: [
        miss(2 * Math.PI * r * d, "That is a cylinder; the film pinches in towards its neck.", "这是圆柱面；膜向颈部收缩。"),
        miss(
          2 * Math.PI * c * d,
          "The film is only c wide at the neck; it widens to R at the rings.",
          "膜只在颈部半径为 c，到圆环处增大到 R。",
        ),
        miss(
          2 * Math.PI * r * r,
          "2πR² is the area of the two flat discs, the other way to span the rings.",
          "2πR² 是两个平面圆片的面积，即填满两环的另一种方式。",
        ),
        miss(
          Math.PI * c * (d + c * Math.sinh(d / (2 * c))),
          "∫cosh²(x/c) dx over −d/2 to d/2 gives d/2 + (c/2) sinh(d/c); the sinh has d/c.",
          "∫cosh²(x/c) dx 从 −d/2 到 d/2 得 d/2 + (c/2) sinh(d/c)；sinh 里是 d/c。",
        ),
      ],
      reason: t(
        `$$A = \\pi c\\left(d + c\\sinh\\frac{d}{c}\\right) = \\pi \\times ${sh(c, 4)}\\left(${d} + ${sh(c, 4)}\\sinh\\frac{${d}}{${sh(c, 4)}}\\right) = ${qv(value, "cm^2")}.$$`,
        `$$A = \\pi c\\left(d + c\\sinh\\frac{d}{c}\\right) = \\pi \\times ${sh(c, 4)}\\left(${d} + ${sh(c, 4)}\\sinh\\frac{${d}}{${sh(c, 4)}}\\right) = ${qv(value, "cm^2")}。$$`,
      ),
      check: t(
        `It lies between the cylinders of radius $c$ and $R$: $${sh(2 * Math.PI * c * d)} < ${sh(value)} < ${sh(2 * Math.PI * r * d)}\\ \\mathrm{cm^2}$. ✓`,
        `它介于半径为 $c$ 和 $R$ 的圆柱面之间：$${sh(2 * Math.PI * c * d)} < ${sh(value)} < ${sh(2 * Math.PI * r * d)}\\ \\mathrm{cm^2}$。✓`,
      ),
    };
  },
);

/** soapFilmBetweenTwoRings teaches the catenoid, the minimal surface between two coaxial rings. */
export const soapFilmBetweenTwoRings: TopicDef = {
  id: "soap-film-between-two-rings",
  title: t("A Soap Film between Two Rings", "两环之间的肥皂膜"),
  summary: t(
    "Find the catenoid R = c cosh(d/2c) that a soap film forms between two rings, the widest gap 1.3255R it can span, the radius of its neck and its area πc(d + c sinh(d/c)).",
    "求肥皂膜在两环之间形成的悬链面 R = c cosh(d/2c)、它能跨越的最大间距 1.3255R、颈部半径以及面积 πc(d + c sinh(d/c))。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-of-variations"],
  encompasses: [],
  intro: t(
    `Dip two wire rings in soapy water, hold them face to face and draw them apart: a film joins them, waisted like an hourglass. Surface tension pulls it to the least area it can have.

Finding that surface is a problem in the calculus of variations, and it has surprises: two solutions or none, and a gap beyond which the film suddenly bursts into two flat discs.

In this lesson you find how far the rings can be drawn apart, the radius of the film's neck, and its area.`,
    `把两个铁丝环浸入肥皂水，面对面拿着再慢慢拉开：一张膜连着它们，中间收细像沙漏。表面张力把它拉到可能的最小面积。

找这张曲面是一个变分问题，而且有出人意料之处：可能有两个解，也可能没有解；间距超过某个值，膜会突然破成两个平面圆片。

这节课求两环能拉开多远、膜颈部的半径以及它的面积。`,
  ),
  knowledgePoints: [gapKP, neckKP, filmAreaKP],
};

// Isoperimetric problems

const isoIntro = t(
  `An **isoperimetric** problem asks for the curve of fixed length that encloses the most area. It is a variational problem with a constraint: make the area $\\int y\\,dx$ stationary while the length $\\int\\sqrt{1 + y'^{2}}\\,dx$ is held fixed. With a Lagrange multiplier $\\lambda$ the Euler–Lagrange equation for $y - \\lambda\\sqrt{1 + y'^{2}}$ says the curvature is constant: the best curve is an **arc of a circle**, of radius $\\lambda$.

- A closed loop of length $L$: a full circle, $A = \\frac{L^{2}}{4\\pi}$.
- A rope with its ends on two straight walls meeting at angle $\\alpha$: an arc of a circle centred where the walls meet, of radius $r = \\frac{L}{\\alpha}$, enclosing $A = \\frac{1}{2}r^{2}\\alpha = \\frac{L^{2}}{2\\alpha}$.`,
  `**等周**问题求长度固定、围出面积最大的曲线。这是带约束的变分问题：在长度 $\\int\\sqrt{1 + y'^{2}}\\,dx$ 不变的条件下使面积 $\\int y\\,dx$ 取驻值。引入拉格朗日乘子 $\\lambda$，对 $y - \\lambda\\sqrt{1 + y'^{2}}$ 写欧拉–拉格朗日方程，得出曲率为常数：最优曲线是半径为 $\\lambda$ 的**圆弧**。

- 长为 $L$ 的闭合环：整圆，$A = \\frac{L^{2}}{4\\pi}$。
- 两端搭在夹角为 $\\alpha$ 的两面直墙上的绳子：以两墙交点为圆心的圆弧，半径 $r = \\frac{L}{\\alpha}$，围出 $A = \\frac{1}{2}r^{2}\\alpha = \\frac{L^{2}}{2\\alpha}$。`,
);

/** loopLengths are lengths of rope in m. */
const loopLengths: readonly number[] = [10, 6, 25, 40, 3, 100, 12, 8, 50, 15, 2, 30];

const loopKP = quantityKP(
  "largest-area-inside-a-loop",
  t("The largest area inside a loop", "闭合环围出的最大面积"),
  both(
    isoIntro,
    `For a closed loop the circle wins: $L = 2\\pi r$ gives

$$A = \\pi r^{2} = \\frac{L^{2}}{4\\pi} \\approx 0.0796\\,L^{2}.$$

A square of the same perimeter encloses only $\\frac{L^{2}}{16} = 0.0625\\,L^{2}$.

> **Watch out.** The radius is $\\frac{L}{2\\pi}$, not $\\frac{L}{\\pi}$.`,
    `对闭合环，圆最好：$L = 2\\pi r$，所以

$$A = \\pi r^{2} = \\frac{L^{2}}{4\\pi} \\approx 0.0796\\,L^{2}。$$

同样周长的正方形只围出 $\\frac{L^{2}}{16} = 0.0625\\,L^{2}$。

> **注意。** 半径是 $\\frac{L}{2\\pi}$，不是 $\\frac{L}{\\pi}$。`,
  ),
  loopLengths,
  (len) => {
    const value = (len * len) / (4 * Math.PI);
    return {
      prompt: t(
        `A farmer has $${len}\\ \\mathrm{m}$ of fencing to make a closed pen in an open field. What is the largest area it can enclose?`,
        `农夫有 $${len}\\ \\mathrm{m}$ 长的篱笆，要在空旷的田里围一个封闭的圈。最多能围出多大面积？`,
      ),
      answer: value,
      unit: "m^2",
      mistakes: [
        miss((len * len) / 16, "A square is not the best shape: the circle encloses more.", "正方形不是最优形状：圆围得更多。"),
        miss((len * len) / Math.PI, "The radius is L/(2π): A = π(L/2π)² = L²/(4π).", "半径是 L/(2π)：A = π(L/2π)² = L²/(4π)。"),
        miss(
          (len * len) / (2 * Math.PI),
          "L²/(2π) is the half-disc against a wall; a closed loop gives L²/(4π).",
          "L²/(2π) 是靠墙的半圆；闭合环是 L²/(4π)。",
        ),
      ],
      reason: t(
        `The best loop is a circle of radius $r = \\frac{${len}}{2\\pi} = ${sh(len / (2 * Math.PI))}\\ \\mathrm{m}$:

$$A = \\frac{L^{2}}{4\\pi} = \\frac{${len}^{2}}{4\\pi} = ${qv(value, "m^2")}.$$`,
        `最优的环是半径 $r = \\frac{${len}}{2\\pi} = ${sh(len / (2 * Math.PI))}\\ \\mathrm{m}$ 的圆：

$$A = \\frac{L^{2}}{4\\pi} = \\frac{${len}^{2}}{4\\pi} = ${qv(value, "m^2")}。$$`,
      ),
      check: t(
        `A square pen of side $${sh(len / 4)}\\ \\mathrm{m}$ would hold $${sh((len * len) / 16)}\\ \\mathrm{m^2}$, about $21\\%$ less. ✓`,
        `边长 $${sh(len / 4)}\\ \\mathrm{m}$ 的正方形圈只能围出 $${sh((len * len) / 16)}\\ \\mathrm{m^2}$，少约 $21\\%$。✓`,
      ),
    };
  },
);

const wallKP = quantityKP(
  "largest-area-against-a-wall",
  t("The largest area against a straight wall", "靠直墙围出的最大面积"),
  both(
    isoIntro,
    `Against one straight wall, $\\alpha = \\pi$: the rope makes a **semicircle** centred on the wall, of radius $\\frac{L}{\\pi}$, and

$$A = \\frac{L^{2}}{2\\pi} \\approx 0.159\\,L^{2},$$

twice what the same rope encloses as a closed loop. Reflect the figure in the wall to see why: it is half of the best closed loop of length $2L$.

> **Watch out.** The best rectangle, twice as long as it is deep, gives only $\\frac{L^{2}}{8}$.`,
    `靠一面直墙时 $\\alpha = \\pi$：绳子围成以墙上一点为圆心、半径 $\\frac{L}{\\pi}$ 的**半圆**，

$$A = \\frac{L^{2}}{2\\pi} \\approx 0.159\\,L^{2}，$$

是同一根绳子围成闭合环时的两倍。把图形对墙作镜像就明白了：它是长 $2L$ 的最优闭合环的一半。

> **注意。** 最优矩形（长是宽的两倍）只能围出 $\\frac{L^{2}}{8}$。`,
  ),
  loopLengths,
  (len) => {
    const value = (len * len) / (2 * Math.PI);
    return {
      prompt: t(
        `A rope $${len}\\ \\mathrm{m}$ long is laid on the ground with both ends against a long straight wall, to enclose as much ground as possible between the rope and the wall. How much ground does it enclose?`,
        `一根 $${len}\\ \\mathrm{m}$ 长的绳子铺在地上，两端都靠着一面很长的直墙，要在绳子与墙之间围出尽量多的地面。能围出多少？`,
      ),
      answer: value,
      unit: "m^2",
      mistakes: [
        miss(
          (len * len) / (4 * Math.PI),
          "The wall closes the curve for free: the semicircle has radius L/π, not L/(2π).",
          "墙免费封住了曲线：半圆半径是 L/π，不是 L/(2π)。",
        ),
        miss((len * len) / 8, "The best rectangle is beaten by the semicircle.", "最优矩形不如半圆。"),
        miss((len * len) / Math.PI, "Half a circle of radius L/π is ½π(L/π)² = L²/(2π).", "半径 L/π 的半圆面积是 ½π(L/π)² = L²/(2π)。"),
      ],
      reason: t(
        `The rope forms a semicircle of radius $r = \\frac{${len}}{\\pi} = ${sh(len / Math.PI)}\\ \\mathrm{m}$:

$$A = \\frac{1}{2}\\pi r^{2} = \\frac{L^{2}}{2\\pi} = ${qv(value, "m^2")}.$$`,
        `绳子围成半径 $r = \\frac{${len}}{\\pi} = ${sh(len / Math.PI)}\\ \\mathrm{m}$ 的半圆：

$$A = \\frac{1}{2}\\pi r^{2} = \\frac{L^{2}}{2\\pi} = ${qv(value, "m^2")}。$$`,
      ),
      check: t(
        `A rectangle $${sh(len / 4)}\\ \\mathrm{m}$ deep and $${sh(len / 2)}\\ \\mathrm{m}$ long encloses $${sh((len * len) / 8)}\\ \\mathrm{m^2}$, less. ✓`,
        `深 $${sh(len / 4)}\\ \\mathrm{m}$、长 $${sh(len / 2)}\\ \\mathrm{m}$ 的矩形围出 $${sh((len * len) / 8)}\\ \\mathrm{m^2}$，更少。✓`,
      ),
    };
  },
);

/** wedgeCases are a rope's length in m and the angle between two walls in degrees. */
const wedgeCases: readonly (readonly [number, number])[] = [
  [10, 90],
  [6, 60],
  [20, 120],
  [8, 45],
  [15, 90],
  [12, 30],
  [5, 150],
  [30, 60],
  [9, 135],
  [4, 90],
  [25, 45],
  [18, 120],
];

const wedgeKP = quantityKP(
  "largest-area-in-a-corner",
  t("The largest area in a corner", "墙角处围出的最大面积"),
  both(
    isoIntro,
    `Between two walls meeting at angle $\\alpha$ (in radians), the rope makes an arc centred on the corner, so the region is a **sector**:

$$r = \\frac{L}{\\alpha}, \\qquad A = \\frac{L^{2}}{2\\alpha}.$$

The narrower the corner, the more the walls do and the more ground the same rope encloses.

> **Watch out.** Put $\\alpha$ in **radians**. In a right-angled corner, $\\alpha = \\frac{\\pi}{2}$, so $A = \\frac{L^{2}}{\\pi}$, a quarter circle.`,
    `在夹角为 $\\alpha$（弧度）的两面墙之间，绳子围成以墙角为圆心的圆弧，所围区域是**扇形**：

$$r = \\frac{L}{\\alpha}, \\qquad A = \\frac{L^{2}}{2\\alpha}。$$

墙角越窄，墙出力越多，同一根绳子围出的地面就越大。

> **注意。** $\\alpha$ 用**弧度**。直角墙角 $\\alpha = \\frac{\\pi}{2}$，所以 $A = \\frac{L^{2}}{\\pi}$，是四分之一圆。`,
  ),
  wedgeCases,
  ([len, angle]) => {
    const a = angle * DEG;
    const value = (len * len) / (2 * a);
    return {
      prompt: t(
        `Two long straight walls meet at an angle of $${angle}^{\\circ}$. A rope $${len}\\ \\mathrm{m}$ long has one end on each wall and encloses as much ground as possible in the corner. How much ground is that?`,
        `两面很长的直墙相交成 $${angle}^{\\circ}$。一根 $${len}\\ \\mathrm{m}$ 长的绳子两端各搭在一面墙上，在墙角处围出尽量多的地面。能围出多少？`,
      ),
      answer: value,
      unit: "m^2",
      mistakes: [
        miss((len * len) / (2 * angle), "Put the angle in radians.", "角度要换成弧度。"),
        miss(
          (len * len) / (2 * Math.PI),
          "L²/(2π) is the semicircle against one wall; the corner does more.",
          "L²/(2π) 是靠一面墙的半圆；墙角出力更多。",
        ),
        miss((len * len) / a, "The sector's area is ½r²α, not r²α.", "扇形面积是 ½r²α，不是 r²α。"),
      ],
      reason: t(
        `$\\alpha = ${angle}^{\\circ} = ${sh(a, 4)}\\ \\mathrm{rad}$, so the arc has radius $r = \\frac{${len}}{${sh(a, 4)}} = ${sh(len / a)}\\ \\mathrm{m}$ and

$$A = \\frac{L^{2}}{2\\alpha} = \\frac{${len}^{2}}{2 \\times ${sh(a, 4)}} = ${qv(value, "m^2")}.$$`,
        `$\\alpha = ${angle}^{\\circ} = ${sh(a, 4)}\\ \\mathrm{rad}$，所以圆弧半径 $r = \\frac{${len}}{${sh(a, 4)}} = ${sh(len / a)}\\ \\mathrm{m}$，

$$A = \\frac{L^{2}}{2\\alpha} = \\frac{${len}^{2}}{2 \\times ${sh(a, 4)}} = ${qv(value, "m^2")}。$$`,
      ),
      check: t(
        `The sector is $\\frac{${angle}}{360}$ of a disc of radius $${sh(len / a)}\\ \\mathrm{m}$: $\\frac{${angle}}{360}\\pi \\times ${sh(len / a)}^{2} = ${sh((angle / 360) * Math.PI * (len / a) ** 2)}\\ \\mathrm{m^2}$. ✓`,
        `扇形是半径 $${sh(len / a)}\\ \\mathrm{m}$ 的圆的 $\\frac{${angle}}{360}$：$\\frac{${angle}}{360}\\pi \\times ${sh(len / a)}^{2} = ${sh((angle / 360) * Math.PI * (len / a) ** 2)}\\ \\mathrm{m^2}$。✓`,
      ),
    };
  },
);

/** isoperimetricProblems teaches variational problems with a fixed length, whose answers are arcs of circles. */
export const isoperimetricProblems: TopicDef = {
  id: "isoperimetric-problems",
  title: t("Isoperimetric Problems", "等周问题"),
  summary: t(
    "Use a Lagrange multiplier to show that the curve of fixed length enclosing the most area is an arc of a circle, and find the area L²/(4π) of a loop, L²/(2π) against a wall and L²/(2α) in a corner.",
    "用拉格朗日乘子证明长度固定、围出面积最大的曲线是圆弧，并求闭合环的面积 L²/(4π)、靠墙的 L²/(2π) 和墙角处的 L²/(2α)。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-of-variations"],
  encompasses: [],
  intro: t(
    `Legend has it that Queen Dido, granted as much land as an oxhide could enclose, cut the hide into a thin strip and laid it in a half-circle against the sea. She had solved an isoperimetric problem.

Problems where a length, an area or a mass is held fixed while something else is made least or greatest run through physics: the hanging chain, the shape of a drop, the path of light. They are solved by adding a Lagrange multiplier to the functional.

In this lesson you find the greatest area a fixed length can enclose in the open, against a wall, and in a corner.`,
    `传说狄多女王获准占有一张牛皮所能围住的土地，她把牛皮切成细条，靠着海岸摆成半圆。她解的正是一个等周问题。

在保持长度、面积或质量不变的条件下，使另一个量最小或最大的问题遍布物理学：悬链、液滴的形状、光的路径。解法是在泛函上加一个拉格朗日乘子。

这节课求一定长度在空地上、靠墙和在墙角处能围出的最大面积。`,
  ),
  knowledgePoints: [loopKP, wallKP, wedgeKP],
};

// A pendulum on a sliding support

const cartIntro = t(
  `A pendulum of mass $m$ and length $L$ hangs from a cart of mass $M$ that slides freely on a level track. With the cart's position $X$ and the angle $\\theta$ as coordinates,

$$\\mathcal L = \\frac{1}{2}(M + m)\\dot X^{2} + mL\\dot X\\dot\\theta\\cos\\theta + \\frac{1}{2}mL^{2}\\dot\\theta^{2} + mgL\\cos\\theta.$$

$X$ is **cyclic**, so its momentum $p_X = (M + m)\\dot X + mL\\dot\\theta\\cos\\theta$, the total horizontal momentum, is conserved. Started at rest, it stays zero: the centre of mass never moves sideways.`,
  `质量为 $m$、长为 $L$ 的摆挂在质量为 $M$ 的小车上，小车可在水平轨道上自由滑动。以小车位置 $X$ 和摆角 $\\theta$ 为坐标，

$$\\mathcal L = \\frac{1}{2}(M + m)\\dot X^{2} + mL\\dot X\\dot\\theta\\cos\\theta + \\frac{1}{2}mL^{2}\\dot\\theta^{2} + mgL\\cos\\theta。$$

$X$ 是**循环坐标**，所以它的动量 $p_X = (M + m)\\dot X + mL\\dot\\theta\\cos\\theta$，即总的水平动量守恒。从静止开始时它一直为零：质心在水平方向不动。`,
);

/** cartCases are the cart's mass in kg, the bob's mass in kg, the length in m and the starting angle in degrees. */
const cartCases: readonly (readonly [number, number, number, number])[] = [
  [2, 0.5, 0.8, 20],
  [1, 1, 0.5, 30],
  [3, 1, 1.2, 15],
  [0.5, 0.2, 0.4, 40],
  [4, 2, 1, 25],
  [1.5, 0.3, 0.6, 35],
  [2, 2, 0.9, 10],
  [5, 1, 1.5, 30],
  [1, 0.4, 0.3, 45],
  [2.5, 1, 0.7, 20],
  [0.8, 0.8, 1, 50],
  [3, 0.6, 2, 12],
];

/** cartPrompt states a pendulum on a cart in both locales. */
const cartPrompt = (bigM: number, m: number, len: number, en: string, zh: string): Text =>
  t(
    `A bob of $${m}\\ \\mathrm{kg}$ hangs on a light rod $${len}\\ \\mathrm{m}$ long from a cart of $${bigM}\\ \\mathrm{kg}$ that rolls freely on a level track. ${en} (${gTex}.)`,
    `$${m}\\ \\mathrm{kg}$ 的摆球用 $${len}\\ \\mathrm{m}$ 长的轻杆挂在 $${bigM}\\ \\mathrm{kg}$ 的小车上，小车在水平轨道上自由滚动。${zh}（${gTex}。）`,
  );

const cartPeriodKP = quantityKP(
  "period-of-a-pendulum-on-a-free-cart",
  t("The period of a pendulum on a free cart", "自由小车上摆的周期"),
  both(
    cartIntro,
    `For small swings, eliminate $\\ddot X = -\\frac{mL}{M + m}\\ddot\\theta$ from the $\\theta$ equation:

$$\\ddot\\theta = -\\frac{(M + m)g}{ML}\\theta, \\qquad \\omega = \\sqrt{\\frac{(M + m)g}{ML}}.$$

The pendulum swings **faster** than on a fixed support, because the cart moves the other way. A very heavy cart, $M \\gg m$, gives back $\\sqrt{\\frac{g}{L}}$.

> **Watch out.** It is $\\frac{M + m}{M}$, the cart's mass underneath; with the masses swapped the factor is wrong.`,
    `小摆动时，从 $\\theta$ 的方程中消去 $\\ddot X = -\\frac{mL}{M + m}\\ddot\\theta$：

$$\\ddot\\theta = -\\frac{(M + m)g}{ML}\\theta, \\qquad \\omega = \\sqrt{\\frac{(M + m)g}{ML}}。$$

摆比挂在固定支点上摆得**快**，因为小车向反方向运动。小车很重 $M \\gg m$ 时，回到 $\\sqrt{\\frac{g}{L}}$。

> **注意。** 因子是 $\\frac{M + m}{M}$，分母是小车的质量；两个质量对调就错了。`,
  ),
  cartCases,
  ([bigM, m, len]) => {
    const w = Math.sqrt(((bigM + m) * GRAV) / (bigM * len));
    const value = (2 * Math.PI) / w;
    const fixed = 2 * Math.PI * Math.sqrt(len / GRAV);
    return {
      prompt: cartPrompt(bigM, m, len, "What is the period of small swings?", "小幅摆动的周期是多少？"),
      answer: value,
      unit: "s",
      mistakes: [
        miss(fixed, "The cart moves too, which shortens the period.", "小车也在动，周期因此变短。"),
        miss(
          2 * Math.PI * Math.sqrt((m * len) / ((bigM + m) * GRAV)),
          "The factor is (M + m)/M, with the cart's mass M below.",
          "因子是 (M + m)/M，分母是小车质量 M。",
        ),
        miss(
          fixed * Math.sqrt((bigM + m) / bigM),
          "The free cart makes the pendulum swing faster, not slower.",
          "自由小车使摆摆得更快，而不是更慢。",
        ),
      ],
      reason: t(
        `$$\\omega = \\sqrt{\\frac{(M + m)g}{ML}} = \\sqrt{\\frac{${bigM + m} \\times 9.8}{${bigM} \\times ${len}}} = ${sh(w)}\\ \\mathrm{rad/s}, \\qquad T = \\frac{2\\pi}{\\omega} = ${qv(value, "s")}.$$`,
        `$$\\omega = \\sqrt{\\frac{(M + m)g}{ML}} = \\sqrt{\\frac{${bigM + m} \\times 9.8}{${bigM} \\times ${len}}} = ${sh(w)}\\ \\mathrm{rad/s}, \\qquad T = \\frac{2\\pi}{\\omega} = ${qv(value, "s")}。$$`,
      ),
      check: t(
        `On a fixed support the period would be $2\\pi\\sqrt{L/g} = ${sh(fixed)}\\ \\mathrm{s}$; the free cart shortens it by $\\sqrt{\\frac{M}{M + m}} = ${sh(Math.sqrt(bigM / (bigM + m)))}$. ✓`,
        `挂在固定支点上周期是 $2\\pi\\sqrt{L/g} = ${sh(fixed)}\\ \\mathrm{s}$；自由小车使它缩短为 $\\sqrt{\\frac{M}{M + m}} = ${sh(Math.sqrt(bigM / (bigM + m)))}$ 倍。✓`,
      ),
    };
  },
);

const cartSwayKP = quantityKP(
  "sway-of-the-cart-under-a-pendulum",
  t("How far the cart sways", "小车摆动的幅度"),
  both(
    cartIntro,
    `With the total horizontal momentum zero, the centre of mass stays put: $MX + m(X + L\\sin\\theta)$ is constant. So as the bob swings out by $L\\sin\\theta$ the cart moves back by

$$X = \\frac{mL\\sin\\theta}{M + m}.$$

This holds at every angle, not only for small swings. The cart sways from $+X$ to $-X$ as the bob swings from $-\\theta_0$ to $\\theta_0$.

> **Watch out.** Divide by the **total** mass $M + m$: the cart and bob move about their common centre of mass.`,
    `总水平动量为零，质心不动：$MX + m(X + L\\sin\\theta)$ 为常数。所以摆球向外摆出 $L\\sin\\theta$ 时，小车向后移动

$$X = \\frac{mL\\sin\\theta}{M + m}。$$

这在任何角度都成立，不限于小摆动。摆球从 $-\\theta_0$ 摆到 $\\theta_0$ 时，小车从 $+X$ 摆到 $-X$。

> **注意。** 要除以**总**质量 $M + m$：小车和摆球都绕它们共同的质心运动。`,
  ),
  cartCases,
  ([bigM, m, len, th]) => {
    const s = Math.sin(th * DEG);
    const value = ((m * len * s) / (bigM + m)) * 100;
    return {
      prompt: cartPrompt(
        bigM,
        m,
        len,
        `Everything starts at rest with the rod at $${th}^{\\circ}$ from the vertical. How far is the cart from its starting point when the bob passes straight below the pivot?`,
        `起初一切静止，杆与竖直方向成 $${th}^{\\circ}$。摆球经过支点正下方时，小车离出发点多远？`,
      ),
      answer: value,
      unit: "cm",
      mistakes: [
        miss(
          ((m * len * s) / bigM) * 100,
          "The centre of mass is fixed: divide by the total mass M + m, not M.",
          "质心不动：要除以总质量 M + m，不是 M。",
        ),
        miss(len * s * 100, "The cart does not move as far as the bob; it is heavier.", "小车没有摆球移动得那么远；它更重。"),
        miss(
          ((m * len * (1 - Math.cos(th * DEG))) / (bigM + m)) * 100,
          "The sideways shift of the bob is L sinθ; L(1 − cosθ) is its rise.",
          "摆球的水平位移是 L sinθ；L(1 − cosθ) 是它升高的高度。",
        ),
      ],
      reason: t(
        `At the start the bob is $L\\sin${th}^{\\circ} = ${sh(len * s)}\\ \\mathrm{m}$ to one side of the pivot; at the bottom it is under it. Keeping the centre of mass fixed,

$$X = \\frac{mL\\sin\\theta_0}{M + m} = \\frac{${m} \\times ${sh(len * s)}}{${bigM + m}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}.$$`,
        `起初摆球在支点一侧 $L\\sin${th}^{\\circ} = ${sh(len * s)}\\ \\mathrm{m}$ 处；到最低点时在支点正下方。质心不动，

$$X = \\frac{mL\\sin\\theta_0}{M + m} = \\frac{${m} \\times ${sh(len * s)}}{${bigM + m}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}。$$`,
      ),
      check: t(
        `The bob moves $${sh(len * s - value / 100)}\\ \\mathrm{m}$ one way and the cart $${sh(value / 100)}\\ \\mathrm{m}$ the other; $${m} \\times ${sh(len * s - value / 100)} = ${bigM} \\times ${sh(value / 100)}$. ✓`,
        `摆球向一边移动 $${sh(len * s - value / 100)}\\ \\mathrm{m}$，小车向另一边移动 $${sh(value / 100)}\\ \\mathrm{m}$；$${m} \\times ${sh(len * s - value / 100)} = ${bigM} \\times ${sh(value / 100)}$。✓`,
      ),
    };
  },
);

const cartSpeedKP = quantityKP(
  "speed-of-the-cart-under-a-pendulum",
  t("The speed of the cart under a pendulum", "摆下方小车的速度"),
  both(
    cartIntro,
    `When the bob passes the bottom it moves horizontally, at $v$ one way while the cart moves at $V$ the other. Two conserved quantities fix both:

$$mv = MV, \\qquad mgL(1 - \\cos\\theta_0) = \\frac{1}{2}mv^{2} + \\frac{1}{2}MV^{2},$$

which give

$$V = m\\sqrt{\\frac{2gL(1 - \\cos\\theta_0)}{M(M + m)}}.$$

> **Watch out.** The energy is **shared**: the bob does not reach $\\sqrt{2gL(1 - \\cos\\theta_0)}$, because the cart takes some.`,
    `摆球经过最低点时沿水平方向运动，以 $v$ 向一边，小车以 $V$ 向另一边。两个守恒量确定二者：

$$mv = MV, \\qquad mgL(1 - \\cos\\theta_0) = \\frac{1}{2}mv^{2} + \\frac{1}{2}MV^{2}，$$

解得

$$V = m\\sqrt{\\frac{2gL(1 - \\cos\\theta_0)}{M(M + m)}}。$$

> **注意。** 能量是**共享**的：摆球达不到 $\\sqrt{2gL(1 - \\cos\\theta_0)}$，因为小车分走了一部分。`,
  ),
  cartCases,
  ([bigM, m, len, th]) => {
    const drop = GRAV * len * (1 - Math.cos(th * DEG));
    const value = m * Math.sqrt((2 * drop) / (bigM * (bigM + m)));
    const vFixed = Math.sqrt(2 * drop);
    return {
      prompt: cartPrompt(
        bigM,
        m,
        len,
        `Everything starts at rest with the rod at $${th}^{\\circ}$ from the vertical. How fast is the cart moving when the bob passes straight below the pivot?`,
        `起初一切静止，杆与竖直方向成 $${th}^{\\circ}$。摆球经过支点正下方时，小车的速度多大？`,
      ),
      answer: value,
      unit: "m/s",
      mistakes: [
        miss(
          (m / bigM) * vFixed,
          "The bob does not reach √(2gL(1 − cosθ₀)): the cart shares the energy.",
          "摆球达不到 √(2gL(1 − cosθ₀))：小车分走了能量。",
        ),
        miss(vFixed, "That is the speed of a bob on a fixed support, not the cart's.", "这是固定支点上摆球的速度，不是小车的。"),
        miss(
          Math.sqrt(drop / bigM) * Math.sqrt(m),
          "The energy is not split equally; momentum fixes the split mv = MV.",
          "能量不是平分的；动量 mv = MV 决定分配。",
        ),
        miss(
          (m / (bigM + m)) * vFixed,
          "The cart and bob do not move together: they move in opposite directions with mv = MV.",
          "小车和摆球不是一起运动的：它们反向运动，满足 mv = MV。",
        ),
      ],
      reason: t(
        `The bob falls $L(1 - \\cos${th}^{\\circ}) = ${sh(len * (1 - Math.cos(th * DEG)))}\\ \\mathrm{m}$. With $mv = MV$ and the energy shared,

$$V = m\\sqrt{\\frac{2gL(1 - \\cos\\theta_0)}{M(M + m)}} = ${m}\\sqrt{\\frac{2 \\times ${sh(drop)}}{${bigM} \\times ${bigM + m}}} = ${qv(value, "m/s")}.$$`,
        `摆球下降 $L(1 - \\cos${th}^{\\circ}) = ${sh(len * (1 - Math.cos(th * DEG)))}\\ \\mathrm{m}$。由 $mv = MV$ 且能量共享，

$$V = m\\sqrt{\\frac{2gL(1 - \\cos\\theta_0)}{M(M + m)}} = ${m}\\sqrt{\\frac{2 \\times ${sh(drop)}}{${bigM} \\times ${bigM + m}}} = ${qv(value, "m/s")}。$$`,
      ),
      check: t(
        `The bob moves at $v = \\frac{MV}{m} = ${sh((bigM * value) / m)}\\ \\mathrm{m/s}$; the kinetic energies add to $${sh(0.5 * m * ((bigM * value) / m) ** 2 + 0.5 * bigM * value * value)}\\ \\mathrm{J}$, which is $mgL(1 - \\cos\\theta_0) = ${sh(m * drop)}\\ \\mathrm{J}$. ✓`,
        `摆球速度 $v = \\frac{MV}{m} = ${sh((bigM * value) / m)}\\ \\mathrm{m/s}$；两者动能之和 $${sh(0.5 * m * ((bigM * value) / m) ** 2 + 0.5 * bigM * value * value)}\\ \\mathrm{J}$，等于 $mgL(1 - \\cos\\theta_0) = ${sh(m * drop)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** pendulumOnASlidingSupport teaches the pendulum hung from a freely sliding cart, with its cyclic coordinate. */
export const pendulumOnASlidingSupport: TopicDef = {
  id: "pendulum-on-a-sliding-support",
  title: t("A Pendulum on a Sliding Support", "滑动支点上的摆"),
  summary: t(
    "Write the Lagrangian of a pendulum hung from a free cart, use its conserved horizontal momentum, and find the period 2π√(ML/((M + m)g)), how far the cart sways and how fast it moves.",
    "写出挂在自由小车上的摆的拉格朗日量，利用守恒的水平动量，求周期 2π√(ML/((M + m)g))、小车摆动的幅度和速度。",
  ),
  strand: "mechanics",
  prerequisites: ["cyclic-coordinates-and-conserved-momenta"],
  encompasses: [],
  intro: t(
    `Hang a pendulum from a cart that can roll and the two move together: as the bob swings one way the cart slides the other. A crane carrying a swinging load and a person rocking on a skateboard do the same.

Two coordinates, coupled by a cross term in the kinetic energy, and one of them cyclic: this is the simplest system in which the Lagrangian method saves real work.

In this lesson you find the period of small swings, how far the cart sways, and how fast it moves.`,
    `把摆挂在能滚动的小车上，两者一起运动：摆球摆向一边，小车就滑向另一边。吊着摆动货物的起重机、在滑板上晃动的人也是如此。

两个坐标由动能中的交叉项耦合，其中一个是循环坐标：这是拉格朗日方法真正省事的最简单系统。

这节课求小幅摆动的周期、小车摆动的幅度以及它的速度。`,
  ),
  knowledgePoints: [cartPeriodKP, cartSwayKP, cartSpeedKP],
};

// The spherical pendulum

const sphereIntro = t(
  `A bob on a string of length $L$ free to swing in any direction has, in spherical angles,

$$\\mathcal L = \\frac{1}{2}mL^{2}\\left(\\dot\\theta^{2} + \\sin^{2}\\theta\\,\\dot\\varphi^{2}\\right) + mgL\\cos\\theta,$$

with $\\theta$ measured from the downward vertical. $\\varphi$ is cyclic, so $p_\\varphi = mL^{2}\\sin^{2}\\theta\\,\\dot\\varphi$, the angular momentum about the vertical, is conserved. The $\\theta$ equation is

$$\\ddot\\theta = \\sin\\theta\\cos\\theta\\,\\dot\\varphi^{2} - \\frac{g}{L}\\sin\\theta.$$`,
  `摆长为 $L$、可向任何方向摆动的摆球，用球面角表示为

$$\\mathcal L = \\frac{1}{2}mL^{2}\\left(\\dot\\theta^{2} + \\sin^{2}\\theta\\,\\dot\\varphi^{2}\\right) + mgL\\cos\\theta，$$

$\\theta$ 从竖直向下方向量起。$\\varphi$ 是循环坐标，所以绕竖直轴的角动量 $p_\\varphi = mL^{2}\\sin^{2}\\theta\\,\\dot\\varphi$ 守恒。$\\theta$ 的方程为

$$\\ddot\\theta = \\sin\\theta\\cos\\theta\\,\\dot\\varphi^{2} - \\frac{g}{L}\\sin\\theta。$$`,
);

/** coneCases are a string's length in m and the angle of steady conical motion from the vertical in degrees. */
const coneCases: readonly (readonly [number, number])[] = [
  [1, 30],
  [0.5, 45],
  [2, 20],
  [0.8, 60],
  [1.5, 15],
  [0.3, 50],
  [1.2, 70],
  [0.6, 35],
  [2.5, 40],
  [0.4, 25],
  [1, 55],
  [3, 10],
];

const noddingKP = quantityKP(
  "nodding-about-steady-conical-motion",
  t("Nodding about steady conical motion", "绕匀速圆锥运动的点头振动"),
  both(
    sphereIntro,
    `Steady conical motion at $\\theta_0$ needs $\\ddot\\theta = 0$: $\\dot\\varphi^{2} = \\Omega^{2} = \\frac{g}{L\\cos\\theta_0}$. Nudge it and $\\theta$ **nods** about $\\theta_0$. Keeping $p_\\varphi$ fixed and linearizing,

$$\\omega = \\Omega\\sqrt{1 + 3\\cos^{2}\\theta_0}.$$

Since $\\omega > \\Omega$ the nodding is not in step with the circling, which is why the orbit of a spherical pendulum is a rosette that turns round.

> **Watch out.** $p_\\varphi$, not $\\dot\\varphi$, stays fixed as $\\theta$ nods; holding $\\dot\\varphi$ fixed gives the wrong factor.`,
    `在 $\\theta_0$ 处的匀速圆锥运动要求 $\\ddot\\theta = 0$：$\\dot\\varphi^{2} = \\Omega^{2} = \\frac{g}{L\\cos\\theta_0}$。轻推一下，$\\theta$ 就绕 $\\theta_0$ **点头**振动。保持 $p_\\varphi$ 不变并线性化，

$$\\omega = \\Omega\\sqrt{1 + 3\\cos^{2}\\theta_0}。$$

由于 $\\omega > \\Omega$，点头振动与绕圈不同步，所以球面摆的轨迹是一朵不断转动的玫瑰线。

> **注意。** 点头时保持不变的是 $p_\\varphi$ 而不是 $\\dot\\varphi$；把 $\\dot\\varphi$ 当作不变会得到错误的因子。`,
  ),
  coneCases,
  ([len, th]) => {
    const c = Math.cos(th * DEG);
    const bigOmega = Math.sqrt(GRAV / (len * c));
    const w = bigOmega * Math.sqrt(1 + 3 * c * c);
    const value = (2 * Math.PI) / w;
    const s2 = 1 - c * c;
    return {
      prompt: t(
        `A spherical pendulum $${len}\\ \\mathrm{m}$ long circles steadily with its string at $${th}^{\\circ}$ to the vertical. It is nudged slightly. What is the period of the small nodding of the string about $${th}^{\\circ}$? (${gTex}.)`,
        `一个 $${len}\\ \\mathrm{m}$ 长的球面摆做匀速圆锥运动，摆线与竖直方向成 $${th}^{\\circ}$。轻推它一下。摆线绕 $${th}^{\\circ}$ 做小幅点头振动的周期是多少？（${gTex}。）`,
      ),
      answer: value,
      unit: "s",
      mistakes: [
        miss(
          (2 * Math.PI) / bigOmega,
          "That is the period of the circling; the nodding is faster, by √(1 + 3cos²θ₀).",
          "这是绕圈的周期；点头振动更快，快 √(1 + 3cos²θ₀) 倍。",
        ),
        miss(
          2 * Math.PI * Math.sqrt(len / GRAV),
          "The circling stiffens the motion: it is not a plane pendulum.",
          "绕圈运动使振动变硬：它不是平面摆。",
        ),
        miss(
          (2 * Math.PI) / (bigOmega * Math.sqrt(s2)),
          "Hold p_φ fixed, not φ̇; then the factor is √(1 + 3cos²θ₀).",
          "要保持 p_φ 不变而不是 φ̇；这样因子才是 √(1 + 3cos²θ₀)。",
        ),
      ],
      reason: t(
        `$\\Omega = \\sqrt{\\frac{g}{L\\cos\\theta_0}} = \\sqrt{\\frac{9.8}{${len} \\times ${sh(c, 4)}}} = ${sh(bigOmega)}\\ \\mathrm{rad/s}$, so

$$\\omega = \\Omega\\sqrt{1 + 3\\cos^{2}\\theta_0} = ${sh(w)}\\ \\mathrm{rad/s}, \\qquad T = \\frac{2\\pi}{\\omega} = ${qv(value, "s")}.$$`,
        `$\\Omega = \\sqrt{\\frac{g}{L\\cos\\theta_0}} = \\sqrt{\\frac{9.8}{${len} \\times ${sh(c, 4)}}} = ${sh(bigOmega)}\\ \\mathrm{rad/s}$，所以

$$\\omega = \\Omega\\sqrt{1 + 3\\cos^{2}\\theta_0} = ${sh(w)}\\ \\mathrm{rad/s}, \\qquad T = \\frac{2\\pi}{\\omega} = ${qv(value, "s")}。$$`,
      ),
      check: t(
        `For a small cone, $\\theta_0 \\to 0$, $\\omega \\to 2\\Omega$: the bob passes through the middle twice per turn, as an ellipse about its centre does. Here $\\frac{\\omega}{\\Omega} = ${sh(w / bigOmega)}$, between $1$ and $2$. ✓`,
        `圆锥很小即 $\\theta_0 \\to 0$ 时 $\\omega \\to 2\\Omega$：每绕一圈摆球两次经过中间，正如以中心为心的椭圆。这里 $\\frac{\\omega}{\\Omega} = ${sh(w / bigOmega)}$，介于 $1$ 和 $2$ 之间。✓`,
      ),
    };
  },
);

/** spinCases are a string's length in m and the rate of circling in rad/s, fast enough to lift the bob. */
const spinCases: readonly (readonly [number, number])[] = [
  [1, 4],
  [0.5, 6],
  [2, 3],
  [0.8, 5],
  [1.5, 3.5],
  [0.3, 8],
  [1.2, 4.5],
  [0.6, 7],
  [2.5, 2.5],
  [0.4, 6.5],
  [1, 6],
  [3, 2],
];

const coneAngleKP = quantityKP(
  "angle-of-steady-conical-motion",
  t("The angle of steady conical motion", "匀速圆锥运动的角度"),
  both(
    sphereIntro,
    `For the bob to circle at a fixed angle, $\\ddot\\theta = 0$ with $\\sin\\theta \\ne 0$:

$$\\cos\\theta_0 = \\frac{g}{L\\Omega^{2}}.$$

This needs $\\Omega > \\sqrt{\\frac{g}{L}}$; turned more slowly, the bob can only hang straight down. Faster turning raises the cone towards the horizontal.

> **Watch out.** $\\theta$ is from the **vertical**, so it is $\\cos\\theta_0$, not $\\sin\\theta_0$, that equals $\\frac{g}{L\\Omega^{2}}$.`,
    `摆球要在固定角度上绕圈，需 $\\ddot\\theta = 0$ 且 $\\sin\\theta \\ne 0$：

$$\\cos\\theta_0 = \\frac{g}{L\\Omega^{2}}。$$

这要求 $\\Omega > \\sqrt{\\frac{g}{L}}$；转得更慢，摆球只能竖直下垂。转得越快，圆锥越向水平方向张开。

> **注意。** $\\theta$ 从**竖直方向**量起，所以等于 $\\frac{g}{L\\Omega^{2}}$ 的是 $\\cos\\theta_0$，不是 $\\sin\\theta_0$。`,
  ),
  spinCases,
  ([len, w]) => {
    const ratio = GRAV / (len * w * w);
    const value = deg(Math.acos(ratio));
    return {
      prompt: t(
        `A bob on a string $${len}\\ \\mathrm{m}$ long circles steadily about the vertical through the support at $${w}\\ \\mathrm{rad/s}$. At what angle to the vertical is the string? (${gTex}.)`,
        `一根 $${len}\\ \\mathrm{m}$ 长的摆线下的摆球，绕过支点的竖直轴以 $${w}\\ \\mathrm{rad/s}$ 匀速绕圈。摆线与竖直方向成多大角度？（${gTex}。）`,
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.asin(ratio)),
          "θ is from the vertical: cosθ₀ = g/(LΩ²), not sinθ₀.",
          "θ 从竖直方向量起：cosθ₀ = g/(LΩ²)，不是 sinθ₀。",
        ),
        miss(
          deg(Math.atan((len * w * w) / GRAV)),
          "The bob's circle has radius L sinθ, not L: cosθ₀ = g/(LΩ²).",
          "摆球绕圈的半径是 L sinθ，不是 L：cosθ₀ = g/(LΩ²)。",
        ),
        miss(deg(Math.acos(GRAV / (len * w))), "Ω enters squared.", "Ω 要平方。"),
        miss(
          deg(Math.atan(ratio)),
          "Balancing tension along and across gives tanθ₀ = Ω²L sinθ₀/g, which reduces to cosθ₀ = g/(LΩ²), not tanθ₀ = g/(LΩ²).",
          "沿竖直和水平方向平衡拉力得 tanθ₀ = Ω²L sinθ₀/g，化简为 cosθ₀ = g/(LΩ²)，不是 tanθ₀ = g/(LΩ²)。",
        ),
      ],
      reason: t(
        `$$\\cos\\theta_0 = \\frac{g}{L\\Omega^{2}} = \\frac{9.8}{${len} \\times ${w}^{2}} = ${sh(ratio, 4)}, \\qquad \\theta_0 = ${qv(value, "°")}.$$`,
        `$$\\cos\\theta_0 = \\frac{g}{L\\Omega^{2}} = \\frac{9.8}{${len} \\times ${w}^{2}} = ${sh(ratio, 4)}, \\qquad \\theta_0 = ${qv(value, "°")}。$$`,
      ),
      check: t(
        `The string's tension $T$ holds the weight, $T\\cos\\theta_0 = mg$, and turns the bob, $T\\sin\\theta_0 = mL\\sin\\theta_0\\,\\Omega^{2}$; dividing, $\\cos\\theta_0 = \\frac{g}{L\\Omega^{2}}$ again. ✓`,
        `绳的张力 $T$ 承担重量 $T\\cos\\theta_0 = mg$，并提供向心力 $T\\sin\\theta_0 = mL\\sin\\theta_0\\,\\Omega^{2}$；两式相除仍得 $\\cos\\theta_0 = \\frac{g}{L\\Omega^{2}}$。✓`,
      ),
    };
  },
);

/** sweepCases are the angle at one instant in degrees, the turning rate then in rad/s and a second angle in degrees. */
const sweepCases: readonly (readonly [number, number, number])[] = [
  [30, 2, 60],
  [45, 3, 20],
  [60, 1.5, 30],
  [20, 5, 40],
  [50, 2.5, 70],
  [70, 1.2, 35],
  [35, 4, 55],
  [25, 6, 15],
  [80, 1, 45],
  [40, 2, 25],
  [15, 8, 30],
  [65, 1.8, 50],
];

const sweepKP = quantityKP(
  "turning-rate-of-a-spherical-pendulum",
  t("The turning rate of a spherical pendulum", "球面摆的绕转角速度"),
  both(
    sphereIntro,
    `Because $p_\\varphi = mL^{2}\\sin^{2}\\theta\\,\\dot\\varphi$ is conserved, the bob turns about the vertical faster when it is nearer the axis:

$$\\dot\\varphi_2 = \\dot\\varphi_1\\,\\frac{\\sin^{2}\\theta_1}{\\sin^{2}\\theta_2}.$$

It is the same law that speeds up a skater who pulls in both arms: the distance from the axis is $L\\sin\\theta$, and it enters squared.

> **Watch out.** Square the sines. And the rate goes **up** as $\\sin\\theta$ goes down.`,
    `由于 $p_\\varphi = mL^{2}\\sin^{2}\\theta\\,\\dot\\varphi$ 守恒，摆球离竖直轴越近，绕轴转得越快：

$$\\dot\\varphi_2 = \\dot\\varphi_1\\,\\frac{\\sin^{2}\\theta_1}{\\sin^{2}\\theta_2}。$$

这与滑冰者收拢双臂是同一规律：到轴的距离是 $L\\sin\\theta$，以平方出现。

> **注意。** 正弦要平方。$\\sin\\theta$ 变小时角速度**变大**。`,
  ),
  sweepCases,
  ([th1, w1, th2]) => {
    const s1 = Math.sin(th1 * DEG);
    const s2 = Math.sin(th2 * DEG);
    const value = (w1 * s1 * s1) / (s2 * s2);
    return {
      prompt: t(
        `A spherical pendulum swings in three dimensions. When its string is at $${th1}^{\\circ}$ to the vertical it is turning about the vertical at $${w1}\\ \\mathrm{rad/s}$. How fast is it turning about the vertical when the string is at $${th2}^{\\circ}$?`,
        `一个球面摆做三维摆动。摆线与竖直方向成 $${th1}^{\\circ}$ 时，它绕竖直轴转动的角速度为 $${w1}\\ \\mathrm{rad/s}$。摆线与竖直方向成 $${th2}^{\\circ}$ 时，绕竖直轴的角速度是多少？`,
      ),
      answer: value,
      unit: "rad/s",
      mistakes: [
        miss((w1 * s1) / s2, "The distance from the axis, L sinθ, enters squared.", "到轴的距离 L sinθ 要平方。"),
        miss(
          (w1 * s2 * s2) / (s1 * s1),
          "Nearer the axis the bob turns faster: the ratio is sin²θ₁/sin²θ₂.",
          "离轴越近转得越快：比值是 sin²θ₁/sin²θ₂。",
        ),
        miss(w1, "φ̇ is not conserved; p_φ = mL² sin²θ φ̇ is.", "守恒的不是 φ̇，而是 p_φ = mL² sin²θ φ̇。"),
      ],
      reason: t(
        `$p_\\varphi$ is conserved, so $\\sin^{2}\\theta\\,\\dot\\varphi$ is the same at both angles:

$$\\dot\\varphi_2 = ${w1} \\times \\frac{\\sin^{2}${th1}^{\\circ}}{\\sin^{2}${th2}^{\\circ}} = ${w1} \\times \\frac{${sh(s1 * s1, 4)}}{${sh(s2 * s2, 4)}} = ${qv(value, "rad/s")}.$$`,
        `$p_\\varphi$ 守恒，所以两个角度下 $\\sin^{2}\\theta\\,\\dot\\varphi$ 相同：

$$\\dot\\varphi_2 = ${w1} \\times \\frac{\\sin^{2}${th1}^{\\circ}}{\\sin^{2}${th2}^{\\circ}} = ${w1} \\times \\frac{${sh(s1 * s1, 4)}}{${sh(s2 * s2, 4)}} = ${qv(value, "rad/s")}。$$`,
      ),
      check: t(
        `$\\sin^{2}${th2}^{\\circ} \\times ${sh(value)} = ${sh(s2 * s2 * value, 4)}$ and $\\sin^{2}${th1}^{\\circ} \\times ${w1} = ${sh(s1 * s1 * w1, 4)}$: the same. ✓`,
        `$\\sin^{2}${th2}^{\\circ} \\times ${sh(value)} = ${sh(s2 * s2 * value, 4)}$，$\\sin^{2}${th1}^{\\circ} \\times ${w1} = ${sh(s1 * s1 * w1, 4)}$：相同。✓`,
      ),
    };
  },
);

/** theSphericalPendulum teaches the pendulum free to swing in any direction, with its conserved angular momentum. */
export const theSphericalPendulum: TopicDef = {
  id: "the-spherical-pendulum",
  title: t("The Spherical Pendulum", "球面摆"),
  summary: t(
    "Use the Lagrangian of a pendulum free to swing in any direction to find the angle of steady conical motion cosθ₀ = g/(LΩ²), the nodding frequency Ω√(1 + 3cos²θ₀) about it, and the turning rate from the conserved p_φ.",
    "用可向任何方向摆动的摆的拉格朗日量，求匀速圆锥运动的角度 cosθ₀ = g/(LΩ²)、绕它点头振动的频率 Ω√(1 + 3cos²θ₀)，以及由守恒的 p_φ 求绕转角速度。",
  ),
  strand: "mechanics",
  prerequisites: ["cyclic-coordinates-and-conserved-momenta"],
  encompasses: [],
  intro: t(
    `Set a pendulum swinging with a little sideways push and it no longer stays in a plane: its bob traces loops that slowly turn round. That is a spherical pendulum, and it has two degrees of freedom.

The Lagrangian sorts it out at once: the azimuth is cyclic, so the angular momentum about the vertical is conserved, and the remaining equation for the tilt behaves like a one-dimensional problem.

In this lesson you find the angle of steady conical motion, the frequency of nodding about it, and how the turning rate changes with the tilt.`,
    `给摆一点侧向的推力让它摆起来，它就不再留在一个平面内：摆球画出缓慢转动的环圈。这就是球面摆，它有两个自由度。

拉格朗日量立刻把它理清：方位角是循环坐标，所以绕竖直轴的角动量守恒，剩下的倾角方程就像一维问题。

这节课求匀速圆锥运动的角度、绕它点头振动的频率，以及绕转角速度如何随倾角变化。`,
  ),
  knowledgePoints: [coneAngleKP, noddingKP, sweepKP],
};

// Rolling in a curved trough

const troughIntro = t(
  `A ball or cylinder of radius $r$ rolls without slipping inside a bowl or trough of radius $R$. Its centre moves on a circle of radius $R - r$, at angle $\\varphi$ from the bottom, and rolling ties its spin to $\\dot\\varphi$: $r\\omega = (R - r)\\dot\\varphi$. Writing its moment of inertia as $I = kmr^{2}$,

$$\\mathcal L = \\frac{1}{2}(1 + k)m(R - r)^{2}\\dot\\varphi^{2} + mg(R - r)\\cos\\varphi.$$

The constraint leaves one coordinate; spin simply adds $k$ to the effective mass. For a solid sphere $k = \\frac{2}{5}$, a hollow sphere $\\frac{2}{3}$, a solid cylinder $\\frac{1}{2}$ and a thin pipe $1$.`,
  `半径为 $r$ 的球或圆柱在半径为 $R$ 的碗或槽内做纯滚动。它的中心在半径 $R - r$ 的圆上运动，与最低点成角 $\\varphi$；滚动把自转与 $\\dot\\varphi$ 联系起来：$r\\omega = (R - r)\\dot\\varphi$。把转动惯量写成 $I = kmr^{2}$，

$$\\mathcal L = \\frac{1}{2}(1 + k)m(R - r)^{2}\\dot\\varphi^{2} + mg(R - r)\\cos\\varphi。$$

约束只留下一个坐标；自转只是在等效质量上加了 $k$。实心球 $k = \\frac{2}{5}$，空心球 $\\frac{2}{3}$，实心圆柱 $\\frac{1}{2}$，薄壁管 $1$。`,
);

/** Roller is a body that rolls: its names in English and Chinese and its k in I = kmr². */
interface Roller {
  readonly en: string;
  readonly zh: string;
  readonly k: number;
  readonly kTex: string;
}

/** SOLID_BALL, HOLLOW_BALL, SOLID_CYLINDER and PIPE are the four rollers. */
const SOLID_BALL: Roller = { en: "solid ball", zh: "实心球", k: 0.4, kTex: "\\frac{2}{5}" };
const HOLLOW_BALL: Roller = { en: "thin hollow ball", zh: "薄壁空心球", k: 2 / 3, kTex: "\\frac{2}{3}" };
const SOLID_CYLINDER: Roller = { en: "solid cylinder", zh: "实心圆柱", k: 0.5, kTex: "\\frac{1}{2}" };
const PIPE: Roller = { en: "thin-walled pipe", zh: "薄壁管", k: 1, kTex: "1" };

/** troughCases are the roller, the trough's radius in m, the roller's radius in m, the release angle in degrees and the mass in kg. */
const troughCases: readonly (readonly [Roller, number, number, number, number])[] = [
  [SOLID_BALL, 0.5, 0.02, 20, 0.1],
  [SOLID_CYLINDER, 1.2, 0.1, 30, 2],
  [HOLLOW_BALL, 0.8, 0.05, 25, 0.06],
  [PIPE, 2, 0.15, 15, 3],
  [SOLID_BALL, 0.3, 0.03, 40, 0.2],
  [SOLID_CYLINDER, 0.6, 0.05, 45, 0.5],
  [HOLLOW_BALL, 1.5, 0.12, 35, 0.4],
  [PIPE, 0.9, 0.1, 50, 1.2],
  [SOLID_BALL, 2.5, 0.1, 10, 1],
  [SOLID_CYLINDER, 0.4, 0.02, 60, 0.3],
  [HOLLOW_BALL, 0.25, 0.02, 30, 0.03],
  [PIPE, 3, 0.25, 20, 5],
];

const rockKP = quantityKP(
  "period-of-a-body-rocking-in-a-trough",
  t("The period of a body rocking in a trough", "物体在槽中来回滚动的周期"),
  both(
    troughIntro,
    `For small $\\varphi$ the equation of motion is $(1 + k)(R - r)\\ddot\\varphi = -g\\varphi$, so

$$T = 2\\pi\\sqrt{\\frac{(1 + k)(R - r)}{g}}.$$

A frictionless bead sliding on the same path would have $k = 0$; the spin makes the rolling body slower.

> **Watch out.** The centre moves on radius $R - r$, not $R$. And do not leave out the $k$.`,
    `$\\varphi$ 很小时运动方程为 $(1 + k)(R - r)\\ddot\\varphi = -g\\varphi$，所以

$$T = 2\\pi\\sqrt{\\frac{(1 + k)(R - r)}{g}}。$$

沿同一路径无摩擦滑动的小珠相当于 $k = 0$；自转使滚动的物体变慢。

> **注意。** 中心在半径 $R - r$ 而不是 $R$ 的圆上运动。不要漏掉 $k$。`,
  ),
  troughCases,
  ([body, bigR, r]) => {
    const value = 2 * Math.PI * Math.sqrt(((1 + body.k) * (bigR - r)) / GRAV);
    return {
      prompt: t(
        `A ${body.en} of radius $${r}\\ \\mathrm{m}$ rolls without slipping back and forth at the bottom of a curved trough of radius $${bigR}\\ \\mathrm{m}$. What is the period of its small oscillations? (${gTex}.)`,
        `半径 $${r}\\ \\mathrm{m}$ 的${body.zh}在半径 $${bigR}\\ \\mathrm{m}$ 的弧形槽底部来回做纯滚动。它小幅振动的周期是多少？（${gTex}。）`,
      ),
      answer: value,
      unit: "s",
      mistakes: [
        miss(
          2 * Math.PI * Math.sqrt((bigR - r) / GRAV),
          "The body spins as it rolls: include the factor 1 + k.",
          "物体边滚边转：要加上因子 1 + k。",
        ),
        miss(
          2 * Math.PI * Math.sqrt(((1 + body.k) * bigR) / GRAV),
          "The centre moves on radius R − r, not R.",
          "中心在半径 R − r 而不是 R 的圆上运动。",
        ),
        miss(
          2 * Math.PI * Math.sqrt((bigR - r) / ((1 + body.k) * GRAV)),
          "Spin adds inertia, which makes the period longer, not shorter.",
          "自转增加了惯性，使周期变长而不是变短。",
        ),
      ],
      reason: t(
        `For a ${body.en} $k = ${body.kTex}$, so

$$T = 2\\pi\\sqrt{\\frac{(1 + k)(R - r)}{g}} = 2\\pi\\sqrt{\\frac{${sh(1 + body.k, 4)} \\times ${sh(bigR - r)}}{9.8}} = ${qv(value, "s")}.$$`,
        `${body.zh}的 $k = ${body.kTex}$，所以

$$T = 2\\pi\\sqrt{\\frac{(1 + k)(R - r)}{g}} = 2\\pi\\sqrt{\\frac{${sh(1 + body.k, 4)} \\times ${sh(bigR - r)}}{9.8}} = ${qv(value, "s")}。$$`,
      ),
      check: t(
        `A bead sliding without friction on the same circle would take $2\\pi\\sqrt{\\frac{R - r}{g}} = ${sh(2 * Math.PI * Math.sqrt((bigR - r) / GRAV))}\\ \\mathrm{s}$; the ${body.en} is slower by $\\sqrt{1 + k} = ${sh(Math.sqrt(1 + body.k))}$. ✓`,
        `在同一圆上无摩擦滑动的小珠周期为 $2\\pi\\sqrt{\\frac{R - r}{g}} = ${sh(2 * Math.PI * Math.sqrt((bigR - r) / GRAV))}\\ \\mathrm{s}$；${body.zh}慢 $\\sqrt{1 + k} = ${sh(Math.sqrt(1 + body.k))}$ 倍。✓`,
      ),
    };
  },
);

const troughSpeedKP = quantityKP(
  "speed-at-the-bottom-of-a-trough",
  t("The speed at the bottom of a trough", "槽底的速度"),
  both(
    troughIntro,
    `The Lagrangian has no explicit time, so the energy is conserved. Released from rest at $\\varphi_0$, the centre's speed $v = (R - r)\\dot\\varphi$ at the bottom satisfies $\\frac{1}{2}(1 + k)mv^{2} = mg(R - r)(1 - \\cos\\varphi_0)$:

$$v = \\sqrt{\\frac{2g(R - r)(1 - \\cos\\varphi_0)}{1 + k}}.$$

> **Watch out.** The centre falls $(R - r)(1 - \\cos\\varphi_0)$, and part of the energy goes into spin.`,
    `拉格朗日量不显含时间，所以能量守恒。从 $\\varphi_0$ 处由静止释放，到最低点时中心的速率 $v = (R - r)\\dot\\varphi$ 满足 $\\frac{1}{2}(1 + k)mv^{2} = mg(R - r)(1 - \\cos\\varphi_0)$：

$$v = \\sqrt{\\frac{2g(R - r)(1 - \\cos\\varphi_0)}{1 + k}}。$$

> **注意。** 中心下降 $(R - r)(1 - \\cos\\varphi_0)$，并且一部分能量变成了自转动能。`,
  ),
  troughCases,
  ([body, bigR, r, phi]) => {
    const drop = (bigR - r) * (1 - Math.cos(phi * DEG));
    const value = Math.sqrt((2 * GRAV * drop) / (1 + body.k));
    return {
      prompt: t(
        `A ${body.en} of radius $${r}\\ \\mathrm{m}$ is released from rest inside a curved trough of radius $${bigR}\\ \\mathrm{m}$, at $${phi}^{\\circ}$ from the bottom, and rolls without slipping. How fast is its centre moving at the bottom? (${gTex}.)`,
        `半径 $${r}\\ \\mathrm{m}$ 的${body.zh}在半径 $${bigR}\\ \\mathrm{m}$ 的弧形槽内、离最低点 $${phi}^{\\circ}$ 处由静止释放，做纯滚动。到最低点时它的中心速度多大？（${gTex}。）`,
      ),
      answer: value,
      unit: "m/s",
      mistakes: [
        miss(Math.sqrt(2 * GRAV * drop), "Part of the energy goes into spin: divide by 1 + k.", "一部分能量变成自转动能：要除以 1 + k。"),
        miss(
          Math.sqrt((2 * GRAV * bigR * (1 - Math.cos(phi * DEG))) / (1 + body.k)),
          "The centre falls (R − r)(1 − cosφ₀), on the smaller circle.",
          "中心沿较小的圆下降 (R − r)(1 − cosφ₀)。",
        ),
        miss(
          Math.sqrt((2 * GRAV * (bigR - r) * Math.sin(phi * DEG)) / (1 + body.k)),
          "The drop is (R − r)(1 − cosφ₀), not (R − r) sinφ₀.",
          "下降高度是 (R − r)(1 − cosφ₀)，不是 (R − r) sinφ₀。",
        ),
      ],
      reason: t(
        `The centre falls $(R - r)(1 - \\cos${phi}^{\\circ}) = ${sh(drop)}\\ \\mathrm{m}$, and $k = ${body.kTex}$:

$$v = \\sqrt{\\frac{2g \\times ${sh(drop)}}{1 + k}} = \\sqrt{\\frac{2 \\times 9.8 \\times ${sh(drop)}}{${sh(1 + body.k, 4)}}} = ${qv(value, "m/s")}.$$`,
        `中心下降 $(R - r)(1 - \\cos${phi}^{\\circ}) = ${sh(drop)}\\ \\mathrm{m}$，$k = ${body.kTex}$：

$$v = \\sqrt{\\frac{2g \\times ${sh(drop)}}{1 + k}} = \\sqrt{\\frac{2 \\times 9.8 \\times ${sh(drop)}}{${sh(1 + body.k, 4)}}} = ${qv(value, "m/s")}。$$`,
      ),
      check: t(
        `Of the energy $mg \\times ${sh(drop)}$, the fraction $\\frac{1}{1 + k} = ${sh(1 / (1 + body.k))}$ is in moving the centre and $\\frac{k}{1 + k} = ${sh(body.k / (1 + body.k))}$ in spin. ✓`,
        `在能量 $mg \\times ${sh(drop)}$ 中，$\\frac{1}{1 + k} = ${sh(1 / (1 + body.k))}$ 用于中心的平动，$\\frac{k}{1 + k} = ${sh(body.k / (1 + body.k))}$ 用于自转。✓`,
      ),
    };
  },
);

const troughForceKP = quantityKP(
  "push-of-the-trough-at-the-bottom",
  t("The push of the trough at the bottom", "槽底的支持力"),
  both(
    troughIntro,
    `The constraint force comes from Newton's law once the motion is known. At the bottom the centre moves on a circle of radius $R - r$ at speed $v$, so the normal force must exceed the weight by $\\frac{mv^{2}}{R - r}$:

$$N = mg + \\frac{mv^{2}}{R - r} = mg\\left[1 + \\frac{2(1 - \\cos\\varphi_0)}{1 + k}\\right].$$

(Friction does no work and points along the trough; at the bottom it is zero.)

> **Watch out.** The radius of the centre's circle is $R - r$, and $v^{2}$ is less than for sliding because of the spin.`,
    `运动求出后，约束力由牛顿定律得出。在最低点，中心以速率 $v$ 在半径 $R - r$ 的圆上运动，所以支持力比重力大 $\\frac{mv^{2}}{R - r}$：

$$N = mg + \\frac{mv^{2}}{R - r} = mg\\left[1 + \\frac{2(1 - \\cos\\varphi_0)}{1 + k}\\right]。$$

（摩擦力不做功，沿槽的方向；在最低点它为零。）

> **注意。** 中心所走圆的半径是 $R - r$；由于自转，$v^{2}$ 比滑动时小。`,
  ),
  troughCases,
  ([body, bigR, r, phi, m]) => {
    const f = 1 - Math.cos(phi * DEG);
    const value = m * GRAV * (1 + (2 * f) / (1 + body.k));
    return {
      prompt: t(
        `A ${body.en} of mass $${m}\\ \\mathrm{kg}$ and radius $${r}\\ \\mathrm{m}$ is released from rest inside a curved trough of radius $${bigR}\\ \\mathrm{m}$, at $${phi}^{\\circ}$ from the bottom, and rolls without slipping. How hard does the trough push on it at the bottom? (${gTex}.)`,
        `质量 $${m}\\ \\mathrm{kg}$、半径 $${r}\\ \\mathrm{m}$ 的${body.zh}在半径 $${bigR}\\ \\mathrm{m}$ 的弧形槽内、离最低点 $${phi}^{\\circ}$ 处由静止释放，做纯滚动。到最低点时槽对它的支持力多大？（${gTex}。）`,
      ),
      answer: value,
      unit: "N",
      mistakes: [
        miss(
          m * GRAV,
          "At the bottom the centre is turning: N exceeds the weight by mv²/(R − r).",
          "在最低点中心在转弯：N 比重力大 mv²/(R − r)。",
        ),
        miss(
          m * GRAV * (1 + 2 * f),
          "Part of the energy is in spin, so v² carries 1/(1 + k).",
          "一部分能量在自转中，所以 v² 带有 1/(1 + k)。",
        ),
        miss(
          m * GRAV * (1 + (2 * f * (bigR - r)) / ((1 + body.k) * bigR)),
          "The centre turns on a circle of radius R − r, not R.",
          "中心所走圆的半径是 R − r，不是 R。",
        ),
        miss(
          m * GRAV * (1 + f / (1 + body.k)),
          "The drop is (R − r)(1 − cosφ₀), so mv²/(R − r) = 2mg(1 − cosφ₀)/(1 + k): keep the 2.",
          "下降高度是 (R − r)(1 − cosφ₀)，所以 mv²/(R − r) = 2mg(1 − cosφ₀)/(1 + k)：要保留 2。",
        ),
      ],
      reason: t(
        `$v^{2} = \\frac{2g(R - r)(1 - \\cos\\varphi_0)}{1 + k}$, so $\\frac{mv^{2}}{R - r} = \\frac{2mg(1 - \\cos\\varphi_0)}{1 + k}$ and

$$N = mg\\left[1 + \\frac{2(1 - \\cos${phi}^{\\circ})}{1 + ${body.kTex}}\\right] = ${sh(m * GRAV)} \\times ${sh(1 + (2 * f) / (1 + body.k), 4)} = ${qv(value, "N")}.$$`,
        `$v^{2} = \\frac{2g(R - r)(1 - \\cos\\varphi_0)}{1 + k}$，所以 $\\frac{mv^{2}}{R - r} = \\frac{2mg(1 - \\cos\\varphi_0)}{1 + k}$，

$$N = mg\\left[1 + \\frac{2(1 - \\cos${phi}^{\\circ})}{1 + ${body.kTex}}\\right] = ${sh(m * GRAV)} \\times ${sh(1 + (2 * f) / (1 + body.k), 4)} = ${qv(value, "N")}。$$`,
      ),
      check: t(
        `The force does not depend on $R$ or $r$; and since $k > 0$ it is less than the $mg(3 - 2\\cos\\varphi_0) = ${sh(m * GRAV * (3 - 2 * Math.cos(phi * DEG)))}\\ \\mathrm{N}$ for a sliding bead. ✓`,
        `这个力与 $R$、$r$ 无关；由于 $k > 0$，它小于滑动小珠的 $mg(3 - 2\\cos\\varphi_0) = ${sh(m * GRAV * (3 - 2 * Math.cos(phi * DEG)))}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** rollingInACurvedTrough teaches a rolling constraint that leaves one coordinate, for a body rocking in a trough. */
export const rollingInACurvedTrough: TopicDef = {
  id: "rolling-in-a-curved-trough",
  title: t("Rolling in a Curved Trough", "在弧形槽中滚动"),
  summary: t(
    "Use the rolling constraint to write the Lagrangian of a ball or cylinder rolling inside a trough, and find its period 2π√((1 + k)(R − r)/g), its speed at the bottom and the push of the trough there.",
    "用纯滚动约束写出球或圆柱在槽内滚动的拉格朗日量，求它的周期 2π√((1 + k)(R − r)/g)、在最低点的速度和槽在那里的支持力。",
  ),
  strand: "mechanics",
  prerequisites: ["lagrangian-equations-of-motion"],
  encompasses: [],
  intro: t(
    `A marble rolling in a bowl, a pipe rocking in a gutter, a cylinder in a half-pipe: each has two motions, its centre going round and the body spinning, but rolling ties them together.

With the constraint built into the coordinates, the Lagrangian has one degree of freedom, and the spin simply adds to the inertia. The constraint force, once you want it, comes back from Newton's law.

In this lesson you find the period of a body rocking in a trough, its speed at the bottom, and the push of the trough there.`,
    `在碗里滚动的弹珠、在檐沟里来回滚的管子、在半管中的圆柱：每一个都有两种运动，中心绕圈和物体自转，但纯滚动把它们绑在一起。

把约束写进坐标，拉格朗日量就只有一个自由度，自转只是增加了惯性。需要约束力时，再由牛顿定律求回来。

这节课求物体在槽中来回滚动的周期、在最低点的速度以及槽在那里的支持力。`,
  ),
  knowledgePoints: [rockKP, troughSpeedKP, troughForceKP],
};

// Moments of inertia about any axis

const anyAxisIntro = t(
  `The inertia tensor gives the moment of inertia about **any** axis. For a unit vector $\\hat n$ along the axis, through the point the tensor is taken about,

$$I_{\\hat n} = \\hat n^{\\mathsf T}\\,\\mathbf I\\,\\hat n = \\sum_{ij} I_{ij}n_in_j.$$

To move the tensor from the centre of mass to a point displaced by $\\vec d$, use the **parallel-axis theorem** in tensor form:

$$I_{ij} = I^{\\mathrm{cm}}_{ij} + M\\left(d^{2}\\delta_{ij} - d_id_j\\right).$$

About its centre, a uniform rectangular block of sides $a$, $b$, $c$ along $x$, $y$, $z$ has principal moments $\\frac{M(b^{2} + c^{2})}{12}$, $\\frac{M(c^{2} + a^{2})}{12}$ and $\\frac{M(a^{2} + b^{2})}{12}$.`,
  `惯性张量给出绕**任意**轴的转动惯量。设 $\\hat n$ 是沿该轴的单位矢量，轴过张量所取的参考点，则

$$I_{\\hat n} = \\hat n^{\\mathsf T}\\,\\mathbf I\\,\\hat n = \\sum_{ij} I_{ij}n_in_j。$$

把张量从质心移到位移为 $\\vec d$ 的点，用张量形式的**平行轴定理**：

$$I_{ij} = I^{\\mathrm{cm}}_{ij} + M\\left(d^{2}\\delta_{ij} - d_id_j\\right)。$$

边长分别为 $a$、$b$、$c$（沿 $x$、$y$、$z$）的均匀长方体，绕其中心的主转动惯量为 $\\frac{M(b^{2} + c^{2})}{12}$、$\\frac{M(c^{2} + a^{2})}{12}$ 和 $\\frac{M(a^{2} + b^{2})}{12}$。`,
);

/** blockCases are a block's mass in kg and its sides a, b, c in m. */
const blockCases: readonly (readonly [number, number, number, number])[] = [
  [2, 0.3, 0.2, 0.1],
  [5, 0.4, 0.4, 0.2],
  [1, 0.1, 0.25, 0.05],
  [10, 0.5, 0.3, 0.6],
  [3, 0.2, 0.2, 0.2],
  [0.5, 0.08, 0.12, 0.3],
  [8, 0.6, 0.1, 0.4],
  [4, 0.15, 0.35, 0.25],
  [12, 1, 0.5, 0.2],
  [0.8, 0.05, 0.05, 0.4],
  [6, 0.45, 0.3, 0.15],
  [1.5, 0.22, 0.18, 0.3],
];

const edgeKP = quantityKP(
  "moment-of-a-block-about-an-edge",
  t("The moment of a block about an edge", "长方体绕棱的转动惯量"),
  both(
    anyAxisIntro,
    `An edge parallel to $z$ is displaced from the centre by $\\vec d = \\left(\\frac{a}{2}, \\frac{b}{2}, 0\\right)$. Only $I_{zz}$ matters for that axis, and $d^{2} - d_z^{2} = \\frac{a^{2} + b^{2}}{4}$:

$$I_{\\mathrm{edge}} = \\frac{M(a^{2} + b^{2})}{12} + \\frac{M(a^{2} + b^{2})}{4} = \\frac{M(a^{2} + b^{2})}{3}.$$

> **Watch out.** The edge's own length $c$ does not enter. The shift is the distance from the centre to the edge, $\\frac{1}{2}\\sqrt{a^{2} + b^{2}}$, not a whole side.`,
    `平行于 $z$ 的棱相对中心的位移为 $\\vec d = \\left(\\frac{a}{2}, \\frac{b}{2}, 0\\right)$。对这根轴只需 $I_{zz}$，且 $d^{2} - d_z^{2} = \\frac{a^{2} + b^{2}}{4}$：

$$I_{\\mathrm{edge}} = \\frac{M(a^{2} + b^{2})}{12} + \\frac{M(a^{2} + b^{2})}{4} = \\frac{M(a^{2} + b^{2})}{3}。$$

> **注意。** 棱本身的长度 $c$ 不出现。平移的距离是中心到棱的距离 $\\frac{1}{2}\\sqrt{a^{2} + b^{2}}$，不是一整条边。`,
  ),
  blockCases,
  ([m, a, b, c]) => {
    const s = a * a + b * b;
    const value = (m * s) / 3;
    return {
      prompt: t(
        `A uniform block of mass $${m}\\ \\mathrm{kg}$ measures $${a}\\ \\mathrm{m} \\times ${b}\\ \\mathrm{m} \\times ${c}\\ \\mathrm{m}$. What is its moment of inertia about one of its $${c}\\ \\mathrm{m}$ edges?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的均匀长方体尺寸为 $${a}\\ \\mathrm{m} \\times ${b}\\ \\mathrm{m} \\times ${c}\\ \\mathrm{m}$。它绕一条 $${c}\\ \\mathrm{m}$ 长的棱的转动惯量是多少？`,
      ),
      answer: value,
      unit: "kg·m^2",
      mistakes: [
        miss(
          (m * s) / 12,
          "That is about the parallel axis through the centre; add M d² for the shift to the edge.",
          "这是绕过中心的平行轴；移到棱上要加 M d²。",
        ),
        miss(
          (m * s) / 12 + m * s,
          "The edge is half a diagonal from the centre: d² = (a² + b²)/4.",
          "棱离中心半条对角线：d² = (a² + b²)/4。",
        ),
        miss(
          (m * (b * b + c * c)) / 3,
          "For an edge along c, the sides across it are a and b.",
          "对沿 c 方向的棱，横截面的两边是 a 和 b。",
        ),
      ],
      reason: t(
        `$$I = \\frac{M(a^{2} + b^{2})}{12} + M\\frac{a^{2} + b^{2}}{4} = \\frac{M(a^{2} + b^{2})}{3} = \\frac{${m} \\times ${sh(s, 4)}}{3} = ${qv(value, "kg·m^2")}.$$`,
        `$$I = \\frac{M(a^{2} + b^{2})}{12} + M\\frac{a^{2} + b^{2}}{4} = \\frac{M(a^{2} + b^{2})}{3} = \\frac{${m} \\times ${sh(s, 4)}}{3} = ${qv(value, "kg·m^2")}。$$`,
      ),
      check: t(
        `It is four times the moment about the parallel axis through the centre, $${sh((m * s) / 12)}\\ \\mathrm{kg \\cdot m^2}$, just as a rod about its end has four times its moment about its centre. ✓`,
        `它是绕过中心的平行轴的转动惯量 $${sh((m * s) / 12)}\\ \\mathrm{kg \\cdot m^2}$ 的四倍，正如细杆绕端点是绕中心的四倍。✓`,
      ),
    };
  },
);

/** plateCases are a plate's mass in kg and its sides in m. */
const plateCases: readonly (readonly [number, number, number])[] = [
  [2, 0.4, 0.3],
  [1, 0.5, 0.5],
  [5, 1, 0.5],
  [0.5, 0.2, 0.1],
  [3, 0.6, 0.8],
  [8, 1.2, 0.4],
  [0.2, 0.3, 0.21],
  [4, 0.9, 0.6],
  [1.5, 0.25, 0.75],
  [10, 2, 1],
  [0.8, 0.35, 0.15],
  [6, 0.7, 0.7],
];

const diagonalKP = quantityKP(
  "moment-of-a-plate-about-its-diagonal",
  t("The moment of a plate about its diagonal", "薄板绕对角线的转动惯量"),
  both(
    anyAxisIntro,
    `A thin rectangular plate $a \\times b$ in the $xy$ plane has, about its centre, $I_{xx} = \\frac{Mb^{2}}{12}$, $I_{yy} = \\frac{Ma^{2}}{12}$ and no product $I_{xy}$. Its diagonal points along $\\hat n = \\frac{(a, b, 0)}{\\sqrt{a^{2} + b^{2}}}$, so

$$I_{\\mathrm{diag}} = \\frac{a^{2}I_{xx} + b^{2}I_{yy}}{a^{2} + b^{2}} = \\frac{Ma^{2}b^{2}}{6(a^{2} + b^{2})}.$$

> **Watch out.** $\\hat n$ must be a **unit** vector; and $n_x^{2}$ multiplies $I_{xx}$, which contains $b^{2}$, not $a^{2}$.`,
    `$xy$ 平面内 $a \\times b$ 的矩形薄板，绕中心有 $I_{xx} = \\frac{Mb^{2}}{12}$、$I_{yy} = \\frac{Ma^{2}}{12}$，惯性积 $I_{xy}$ 为零。对角线方向为 $\\hat n = \\frac{(a, b, 0)}{\\sqrt{a^{2} + b^{2}}}$，所以

$$I_{\\mathrm{diag}} = \\frac{a^{2}I_{xx} + b^{2}I_{yy}}{a^{2} + b^{2}} = \\frac{Ma^{2}b^{2}}{6(a^{2} + b^{2})}。$$

> **注意。** $\\hat n$ 必须是**单位**矢量；$n_x^{2}$ 乘的是 $I_{xx}$，其中含 $b^{2}$ 而不是 $a^{2}$。`,
  ),
  plateCases,
  ([m, a, b]) => {
    const s = a * a + b * b;
    const value = (m * a * a * b * b) / (6 * s);
    return {
      prompt: t(
        `A thin uniform rectangular plate of mass $${m}\\ \\mathrm{kg}$ measures $${a}\\ \\mathrm{m} \\times ${b}\\ \\mathrm{m}$. What is its moment of inertia about one of its diagonals?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的均匀矩形薄板尺寸为 $${a}\\ \\mathrm{m} \\times ${b}\\ \\mathrm{m}$。它绕一条对角线的转动惯量是多少？`,
      ),
      answer: value,
      unit: "kg·m^2",
      mistakes: [
        miss(
          (m * s) / 12,
          "M(a² + b²)/12 is about the axis perpendicular to the plate; the diagonal lies in it.",
          "M(a² + b²)/12 是绕垂直于板的轴；对角线在板内。",
        ),
        miss(
          (m * (a ** 4 + b ** 4)) / (12 * s),
          "n_x² multiplies I_xx = Mb²/12, which holds b², not a².",
          "n_x² 乘的是 I_xx = Mb²/12，其中是 b² 而不是 a²。",
        ),
        miss((m * a * a * b * b) / 12, "Divide by a² + b²: the direction must be a unit vector.", "要除以 a² + b²：方向必须是单位矢量。"),
      ],
      reason: t(
        `$I_{xx} = \\frac{M \\times ${b}^{2}}{12}$ and $I_{yy} = \\frac{M \\times ${a}^{2}}{12}$, with $n_x^{2} = \\frac{${a}^{2}}{${sh(s, 4)}}$ and $n_y^{2} = \\frac{${b}^{2}}{${sh(s, 4)}}$:

$$I = \\frac{Ma^{2}b^{2}}{6(a^{2} + b^{2})} = \\frac{${m} \\times ${a}^{2} \\times ${b}^{2}}{6 \\times ${sh(s, 4)}} = ${qv(value, "kg·m^2")}.$$`,
        `$I_{xx} = \\frac{M \\times ${b}^{2}}{12}$，$I_{yy} = \\frac{M \\times ${a}^{2}}{12}$，$n_x^{2} = \\frac{${a}^{2}}{${sh(s, 4)}}$，$n_y^{2} = \\frac{${b}^{2}}{${sh(s, 4)}}$：

$$I = \\frac{Ma^{2}b^{2}}{6(a^{2} + b^{2})} = \\frac{${m} \\times ${a}^{2} \\times ${b}^{2}}{6 \\times ${sh(s, 4)}} = ${qv(value, "kg·m^2")}。$$`,
      ),
      check: t(
        `It lies between the plate's two in-plane principal moments, $${sh((m * Math.min(a, b) ** 2) / 12)}$ and $${sh((m * Math.max(a, b) ** 2) / 12)}\\ \\mathrm{kg \\cdot m^2}$, as a moment about a tilted axis must. ✓`,
        `它介于板在平面内的两个主转动惯量 $${sh((m * Math.min(a, b) ** 2) / 12)}$ 与 $${sh((m * Math.max(a, b) ** 2) / 12)}\\ \\mathrm{kg \\cdot m^2}$ 之间，斜轴的转动惯量理应如此。✓`,
      ),
    };
  },
);

const bodyDiagonalKP = quantityKP(
  "moment-of-a-block-about-its-body-diagonal",
  t("The moment of a block about its body diagonal", "长方体绕体对角线的转动惯量"),
  both(
    anyAxisIntro,
    `The body diagonal runs through the centre along $\\hat n = \\frac{(a, b, c)}{\\sqrt{a^{2} + b^{2} + c^{2}}}$. Weighting each principal moment by $n_i^{2}$,

$$I_{\\mathrm{diag}} = \\frac{a^{2}(b^{2} + c^{2}) + b^{2}(c^{2} + a^{2}) + c^{2}(a^{2} + b^{2})}{12(a^{2} + b^{2} + c^{2})}M = \\frac{M\\left(a^{2}b^{2} + b^{2}c^{2} + c^{2}a^{2}\\right)}{6(a^{2} + b^{2} + c^{2})}.$$

For a cube every axis through the centre gives $\\frac{Ma^{2}}{6}$: its tensor is a multiple of the identity.

> **Watch out.** It is a weighted average of the principal moments, not their plain average.`,
    `体对角线过中心，方向为 $\\hat n = \\frac{(a, b, c)}{\\sqrt{a^{2} + b^{2} + c^{2}}}$。以 $n_i^{2}$ 为权对各主转动惯量加权，

$$I_{\\mathrm{diag}} = \\frac{a^{2}(b^{2} + c^{2}) + b^{2}(c^{2} + a^{2}) + c^{2}(a^{2} + b^{2})}{12(a^{2} + b^{2} + c^{2})}M = \\frac{M\\left(a^{2}b^{2} + b^{2}c^{2} + c^{2}a^{2}\\right)}{6(a^{2} + b^{2} + c^{2})}。$$

对立方体，过中心的任何轴都给出 $\\frac{Ma^{2}}{6}$：它的张量是单位阵的倍数。

> **注意。** 这是主转动惯量的加权平均，不是简单平均。`,
  ),
  blockCases,
  ([m, a, b, c]) => {
    const s = a * a + b * b + c * c;
    const p = a * a * b * b + b * b * c * c + c * c * a * a;
    const value = (m * p) / (6 * s);
    return {
      prompt: t(
        `A uniform block of mass $${m}\\ \\mathrm{kg}$ measures $${a}\\ \\mathrm{m} \\times ${b}\\ \\mathrm{m} \\times ${c}\\ \\mathrm{m}$. What is its moment of inertia about the line joining two opposite corners?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的均匀长方体尺寸为 $${a}\\ \\mathrm{m} \\times ${b}\\ \\mathrm{m} \\times ${c}\\ \\mathrm{m}$。它绕连接两个相对顶点的直线的转动惯量是多少？`,
      ),
      answer: value,
      unit: "kg·m^2",
      mistakes: [
        miss(
          (m * s) / 18,
          "That is the plain average of the principal moments; weight each by n_i².",
          "这是主转动惯量的简单平均；要以 n_i² 加权。",
        ),
        miss(
          (m * s) / 12,
          "M(a² + b² + c²)/12 is not the moment about any axis; use nᵀIn.",
          "M(a² + b² + c²)/12 不是绕任何轴的转动惯量；要用 nᵀIn。",
        ),
        miss(
          (m * p) / (12 * s),
          "Each product a²b² appears twice in the sum, which gives 6 in the denominator.",
          "求和中每个 a²b² 出现两次，所以分母是 6。",
        ),
      ],
      reason: t(
        `$a^{2}b^{2} + b^{2}c^{2} + c^{2}a^{2} = ${sh(p, 4)}\\ \\mathrm{m^4}$ and $a^{2} + b^{2} + c^{2} = ${sh(s, 4)}\\ \\mathrm{m^2}$, so

$$I = \\frac{${m} \\times ${sh(p, 4)}}{6 \\times ${sh(s, 4)}} = ${qv(value, "kg·m^2")}.$$`,
        `$a^{2}b^{2} + b^{2}c^{2} + c^{2}a^{2} = ${sh(p, 4)}\\ \\mathrm{m^4}$，$a^{2} + b^{2} + c^{2} = ${sh(s, 4)}\\ \\mathrm{m^2}$，所以

$$I = \\frac{${m} \\times ${sh(p, 4)}}{6 \\times ${sh(s, 4)}} = ${qv(value, "kg·m^2")}。$$`,
      ),
      check: t(
        `The principal moments are $${sh((m * (b * b + c * c)) / 12)}$, $${sh((m * (c * c + a * a)) / 12)}$ and $${sh((m * (a * a + b * b)) / 12)}\\ \\mathrm{kg \\cdot m^2}$; the answer lies between the least and the greatest. ✓`,
        `主转动惯量为 $${sh((m * (b * b + c * c)) / 12)}$、$${sh((m * (c * c + a * a)) / 12)}$ 和 $${sh((m * (a * a + b * b)) / 12)}\\ \\mathrm{kg \\cdot m^2}$；答案介于最小值与最大值之间。✓`,
      ),
    };
  },
);

/** momentsOfInertiaAboutAnyAxis teaches the moment about any axis from the inertia tensor and its parallel-axis shift. */
export const momentsOfInertiaAboutAnyAxis: TopicDef = {
  id: "moments-of-inertia-about-any-axis",
  title: t("Moments of Inertia about Any Axis", "绕任意轴的转动惯量"),
  summary: t(
    "Find the moment of inertia about any axis as nᵀIn, and shift the inertia tensor with the parallel-axis theorem, for a block about an edge, a plate about its diagonal and a block about its body diagonal.",
    "用 nᵀIn 求绕任意轴的转动惯量，并用平行轴定理平移惯性张量，求长方体绕棱、薄板绕对角线和长方体绕体对角线的转动惯量。",
  ),
  strand: "mechanics",
  prerequisites: ["the-inertia-tensor"],
  encompasses: [],
  intro: t(
    `A table of moments of inertia lists a few axes for each shape. Real bodies turn about others: a door about its hinge edge, a book tossed about a slanting line, a box about its long diagonal.

The inertia tensor holds them all. Sandwich it between the axis's unit vector and you have the moment about that axis; shift it with the parallel-axis theorem and you can move the axis away from the centre.

In this lesson you find the moment of a block about an edge, of a plate about its diagonal and of a block about its body diagonal.`,
    `转动惯量表对每种形状只列出几根轴。真实的物体还绕别的轴转动：门绕铰链边，抛出的书绕一条斜线，箱子绕它的长对角线。

惯性张量把它们都包括了。用轴的单位矢量从两边夹住它，就得到绕该轴的转动惯量；用平行轴定理平移它，就能把轴移离中心。

这节课求长方体绕棱、薄板绕对角线和长方体绕体对角线的转动惯量。`,
  ),
  knowledgePoints: [edgeKP, diagonalKP, bodyDiagonalKP],
};

// Dynamic balance and bearing torques

const wobbleIntro = t(
  `When a body turns about an axis that is **not** a principal axis, its angular momentum $\\vec L = \\mathbf I\\vec\\omega$ does not point along $\\vec\\omega$. As the body turns, $\\vec L$ sweeps round with it, and turning $\\vec L$ needs a torque:

$$\\vec\\tau = \\frac{d\\vec L}{dt} = \\vec\\omega \\times \\vec L.$$

The bearings must supply it, and they feel it as a force that rotates with the shaft: the vibration of an unbalanced wheel. Take a uniform disc or cylinder of mass $M$, radius $R$ and thickness $h$, mounted on its shaft with its symmetry axis tilted by $\\alpha$. Its moments are $I_1 = \\frac{MR^{2}}{2}$ about the symmetry axis and $I_2 = \\frac{M(3R^{2} + h^{2})}{12}$ about a diameter.`,
  `物体绕**非**主轴转动时，它的角动量 $\\vec L = \\mathbf I\\vec\\omega$ 不沿 $\\vec\\omega$。物体转动时 $\\vec L$ 跟着它转，而转动 $\\vec L$ 需要力矩：

$$\\vec\\tau = \\frac{d\\vec L}{dt} = \\vec\\omega \\times \\vec L。$$

轴承必须提供它，并感受到一个随轴转动的力：这就是不平衡车轮的振动。取质量 $M$、半径 $R$、厚度 $h$ 的均匀圆盘或圆柱，装在轴上时其对称轴倾斜了 $\\alpha$。它绕对称轴的转动惯量为 $I_1 = \\frac{MR^{2}}{2}$，绕直径为 $I_2 = \\frac{M(3R^{2} + h^{2})}{12}$。`,
);

/** wobbleCases are a disc's mass in kg, radius in m, thickness in m, tilt in degrees, speed in revolutions per minute and the distance between its bearings in m. */
const wobbleCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [5, 0.2, 0.02, 3, 600, 0.3],
  [2, 0.15, 0.03, 5, 1200, 0.2],
  [10, 0.3, 0.05, 2, 900, 0.5],
  [1, 0.1, 0.01, 8, 3000, 0.1],
  [8, 0.25, 0.04, 4, 1500, 0.4],
  [3, 0.12, 0.02, 6, 2400, 0.15],
  [20, 0.4, 0.08, 1.5, 600, 0.6],
  [0.5, 0.05, 0.01, 10, 6000, 0.08],
  [12, 0.35, 0.06, 2.5, 1000, 0.45],
  [4, 0.18, 0.03, 7, 1800, 0.25],
  [6, 0.22, 0.12, 5, 1200, 0.3],
  [15, 0.3, 0.1, 3, 800, 0.5],
];

/** wobble works out a tilted disc: its two moments, the spin in rad/s and the torque on its bearings. */
const wobble = (m: number, r: number, h: number, tilt: number, rpm: number) => {
  const i1 = (m * r * r) / 2;
  const i2 = (m * (3 * r * r + h * h)) / 12;
  const w = (rpm * 2 * Math.PI) / 60;
  const a = tilt * DEG;
  const torque = (i1 - i2) * w * w * Math.sin(a) * Math.cos(a);
  return { i1, i2, w, a, torque };
};

const lAngleKP = quantityKP(
  "angle-between-l-and-omega",
  t("The angle between L and ω", "L 与 ω 之间的夹角"),
  both(
    wobbleIntro,
    `Split $\\vec\\omega$ along the symmetry axis, $\\omega\\cos\\alpha$, and across it, $\\omega\\sin\\alpha$. Each part is multiplied by its own moment:

$$L_1 = I_1\\omega\\cos\\alpha, \\qquad L_2 = I_2\\omega\\sin\\alpha.$$

So $\\vec L$ makes an angle $\\beta$ with the symmetry axis where $\\tan\\beta = \\frac{I_2}{I_1}\\tan\\alpha$, and the angle between $\\vec L$ and $\\vec\\omega$ is $\\alpha - \\beta$.

> **Watch out.** $\\beta$ is measured from the symmetry axis, not from the shaft; the angle you want is the difference.`,
    `把 $\\vec\\omega$ 分解为沿对称轴的 $\\omega\\cos\\alpha$ 和垂直于它的 $\\omega\\sin\\alpha$。各部分乘以各自的转动惯量：

$$L_1 = I_1\\omega\\cos\\alpha, \\qquad L_2 = I_2\\omega\\sin\\alpha。$$

所以 $\\vec L$ 与对称轴成角 $\\beta$，$\\tan\\beta = \\frac{I_2}{I_1}\\tan\\alpha$，$\\vec L$ 与 $\\vec\\omega$ 的夹角为 $\\alpha - \\beta$。

> **注意。** $\\beta$ 从对称轴量起，不是从转轴量起；所求的角是二者之差。`,
  ),
  wobbleCases,
  ([m, r, h, tilt, rpm]) => {
    const { i1, i2, a } = wobble(m, r, h, tilt, rpm);
    const beta = Math.atan((i2 / i1) * Math.tan(a));
    const value = deg(a - beta);
    return {
      prompt: t(
        `A uniform disc of mass $${m}\\ \\mathrm{kg}$, radius $${r}\\ \\mathrm{m}$ and thickness $${h}\\ \\mathrm{m}$ is mounted on a shaft through its centre, but its symmetry axis is tilted $${tilt}^{\\circ}$ from the shaft. It turns at $${rpm}\\ \\mathrm{rev/min}$. What is the angle between its angular momentum and its angular velocity?`,
        `质量 $${m}\\ \\mathrm{kg}$、半径 $${r}\\ \\mathrm{m}$、厚 $${h}\\ \\mathrm{m}$ 的均匀圆盘装在过其中心的轴上，但对称轴与转轴偏了 $${tilt}^{\\circ}$。它以 $${rpm}\\ \\mathrm{r/min}$ 转动。它的角动量与角速度之间的夹角是多少？`,
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(
          tilt,
          "L does not lie along the symmetry axis either: its angle from that axis is β, with tanβ = (I₂/I₁) tanα.",
          "L 也不沿对称轴：它与对称轴成 β，tanβ = (I₂/I₁) tanα。",
        ),
        miss(deg(beta), "β is measured from the symmetry axis; the angle from ω is α − β.", "β 从对称轴量起；与 ω 的夹角是 α − β。"),
        miss(
          deg(Math.atan((i1 / i2) * Math.tan(a)) - tilt),
          "The part across the symmetry axis has the smaller moment I₂: tanβ = (I₂/I₁) tanα.",
          "垂直于对称轴的部分对应较小的 I₂：tanβ = (I₂/I₁) tanα。",
        ),
      ],
      reason: t(
        `$I_1 = ${sh(i1)}\\ \\mathrm{kg \\cdot m^2}$ and $I_2 = ${sh(i2)}\\ \\mathrm{kg \\cdot m^2}$, so $\\tan\\beta = ${sh(i2 / i1, 4)} \\times \\tan${tilt}^{\\circ} = ${sh(Math.tan(beta), 4)}$ and $\\beta = ${sh(deg(beta), 4)}^{\\circ}$. The angle between $\\vec L$ and $\\vec\\omega$ is

$$${tilt}^{\\circ} - ${sh(deg(beta), 4)}^{\\circ} = ${qv(value, "°")}.$$`,
        `$I_1 = ${sh(i1)}\\ \\mathrm{kg \\cdot m^2}$，$I_2 = ${sh(i2)}\\ \\mathrm{kg \\cdot m^2}$，所以 $\\tan\\beta = ${sh(i2 / i1, 4)} \\times \\tan${tilt}^{\\circ} = ${sh(Math.tan(beta), 4)}$，$\\beta = ${sh(deg(beta), 4)}^{\\circ}$。$\\vec L$ 与 $\\vec\\omega$ 的夹角为

$$${tilt}^{\\circ} - ${sh(deg(beta), 4)}^{\\circ} = ${qv(value, "°")}。$$`,
      ),
      check: t(
        `The angle does not depend on the speed; and since $I_2 < I_1$, $\\vec L$ leans towards the symmetry axis, so the angle is less than the tilt $${tilt}^{\\circ}$. ✓`,
        `夹角与转速无关；由于 $I_2 < I_1$，$\\vec L$ 偏向对称轴，所以夹角小于倾角 $${tilt}^{\\circ}$。✓`,
      ),
    };
  },
);

const bearingTorqueKP = quantityKP(
  "torque-on-the-bearings-of-a-tilted-disc",
  t("The torque on the bearings of a tilted disc", "倾斜圆盘轴承上的力矩"),
  both(
    wobbleIntro,
    `The part of $\\vec L$ along $\\vec\\omega$ stays put; the part across it,

$$L_\\perp = (I_1 - I_2)\\,\\omega\\sin\\alpha\\cos\\alpha,$$

goes round once per turn. Turning a vector of length $L_\\perp$ at rate $\\omega$ takes a torque

$$\\tau = \\omega L_\\perp = (I_1 - I_2)\\,\\omega^{2}\\sin\\alpha\\cos\\alpha.$$

> **Watch out.** $\\omega$ enters **squared**, once in $L$ and once in its turning; and put it in rad/s.`,
    `$\\vec L$ 沿 $\\vec\\omega$ 的部分不变；垂直于它的部分

$$L_\\perp = (I_1 - I_2)\\,\\omega\\sin\\alpha\\cos\\alpha$$

每转一圈绕一周。以角速度 $\\omega$ 转动长度为 $L_\\perp$ 的矢量需要力矩

$$\\tau = \\omega L_\\perp = (I_1 - I_2)\\,\\omega^{2}\\sin\\alpha\\cos\\alpha。$$

> **注意。** $\\omega$ 以**平方**出现，一次在 $L$ 中，一次在它的转动中；要用 rad/s。`,
  ),
  wobbleCases,
  ([m, r, h, tilt, rpm]) => {
    const { i1, i2, w, a, torque } = wobble(m, r, h, tilt, rpm);
    return {
      prompt: t(
        `A uniform disc of mass $${m}\\ \\mathrm{kg}$, radius $${r}\\ \\mathrm{m}$ and thickness $${h}\\ \\mathrm{m}$ is mounted on a shaft through its centre, but its symmetry axis is tilted $${tilt}^{\\circ}$ from the shaft. It turns steadily at $${rpm}\\ \\mathrm{rev/min}$. What torque must the bearings exert on the shaft?`,
        `质量 $${m}\\ \\mathrm{kg}$、半径 $${r}\\ \\mathrm{m}$、厚 $${h}\\ \\mathrm{m}$ 的均匀圆盘装在过其中心的轴上，但对称轴与转轴偏了 $${tilt}^{\\circ}$。它以 $${rpm}\\ \\mathrm{r/min}$ 匀速转动。轴承必须对轴施加多大的力矩？`,
      ),
      answer: torque,
      unit: "N·m",
      mistakes: [
        miss(
          (i1 - i2) * w * Math.sin(a) * Math.cos(a),
          "That is L⊥; the torque is ω times it, so ω enters squared.",
          "这是 L⊥；力矩是它乘以 ω，所以 ω 要平方。",
        ),
        miss(
          i1 * w * w * Math.sin(a) * Math.cos(a),
          "The part across ω is (I₁ − I₂)ω sinα cosα: subtract I₂.",
          "垂直于 ω 的部分是 (I₁ − I₂)ω sinα cosα：要减去 I₂。",
        ),
        miss((i1 - i2) * rpm * rpm * Math.sin(a) * Math.cos(a), "Turn rev/min into rad/s first.", "先把 r/min 换成 rad/s。"),
        miss((i1 - i2) * w * w * Math.sin(a), "L⊥ carries both sinα and cosα.", "L⊥ 同时含 sinα 和 cosα。"),
      ],
      reason: t(
        `$\\omega = \\frac{${rpm} \\times 2\\pi}{60} = ${sh(w)}\\ \\mathrm{rad/s}$ and $I_1 - I_2 = ${sh(i1)} - ${sh(i2)} = ${sh(i1 - i2)}\\ \\mathrm{kg \\cdot m^2}$, so

$$\\tau = (I_1 - I_2)\\,\\omega^{2}\\sin\\alpha\\cos\\alpha = ${sh(i1 - i2)} \\times ${sh(w)}^{2} \\times \\sin${tilt}^{\\circ}\\cos${tilt}^{\\circ} = ${qv(torque, "N·m")}.$$`,
        `$\\omega = \\frac{${rpm} \\times 2\\pi}{60} = ${sh(w)}\\ \\mathrm{rad/s}$，$I_1 - I_2 = ${sh(i1)} - ${sh(i2)} = ${sh(i1 - i2)}\\ \\mathrm{kg \\cdot m^2}$，所以

$$\\tau = (I_1 - I_2)\\,\\omega^{2}\\sin\\alpha\\cos\\alpha = ${sh(i1 - i2)} \\times ${sh(w)}^{2} \\times \\sin${tilt}^{\\circ}\\cos${tilt}^{\\circ} = ${qv(torque, "N·m")}。$$`,
      ),
      check: t(
        `Doubling the speed would quadruple the torque, which is why a slightly crooked wheel that is quiet when slow shakes hard when fast. Here $L_\\perp = ${sh(torque / w)}\\ \\mathrm{kg \\cdot m^2/s}$ turning at $${sh(w)}\\ \\mathrm{rad/s}$. ✓`,
        `转速加倍，力矩变为四倍，所以略微歪斜的轮子慢转时安静、快转时剧烈抖动。这里 $L_\\perp = ${sh(torque / w)}\\ \\mathrm{kg \\cdot m^2/s}$，以 $${sh(w)}\\ \\mathrm{rad/s}$ 转动。✓`,
      ),
    };
  },
);

const bearingForceKP = quantityKP(
  "force-on-each-bearing-of-a-tilted-disc",
  t("The force on each bearing of a tilted disc", "倾斜圆盘每个轴承上的力"),
  both(
    wobbleIntro,
    `Two bearings a distance $D$ apart supply the torque as a **couple**: equal and opposite sideways forces, one at each bearing,

$$F = \\frac{\\tau}{D}.$$

The forces turn with the shaft, so each bearing is pushed round in a circle once per turn. That rotating load is what balancing a wheel removes, by adding small masses that make the shaft a principal axis.

> **Watch out.** A couple $F$ at arm $D$ gives torque $FD$: each bearing carries $\\frac{\\tau}{D}$, not $\\frac{\\tau}{2D}$.`,
    `相距 $D$ 的两个轴承以**力偶**提供力矩：每个轴承上一个大小相等、方向相反的侧向力，

$$F = \\frac{\\tau}{D}。$$

这些力随轴转动，所以每个轴承每转一圈都被推着转一圈。给车轮做动平衡，就是加上小配重让转轴成为主轴，以消除这种旋转载荷。

> **注意。** 力臂为 $D$ 的力偶 $F$ 给出力矩 $FD$：每个轴承承受 $\\frac{\\tau}{D}$，不是 $\\frac{\\tau}{2D}$。`,
  ),
  wobbleCases,
  ([m, r, h, tilt, rpm, d]) => {
    const { torque } = wobble(m, r, h, tilt, rpm);
    const value = torque / d;
    return {
      prompt: t(
        `A uniform disc of mass $${m}\\ \\mathrm{kg}$, radius $${r}\\ \\mathrm{m}$ and thickness $${h}\\ \\mathrm{m}$ is mounted at the middle of a shaft held by two bearings $${d}\\ \\mathrm{m}$ apart, with its symmetry axis tilted $${tilt}^{\\circ}$ from the shaft. It turns steadily at $${rpm}\\ \\mathrm{rev/min}$. Leaving out its weight, how large is the sideways force on each bearing?`,
        `质量 $${m}\\ \\mathrm{kg}$、半径 $${r}\\ \\mathrm{m}$、厚 $${h}\\ \\mathrm{m}$ 的均匀圆盘装在轴的中点，轴由相距 $${d}\\ \\mathrm{m}$ 的两个轴承支撑，圆盘对称轴与转轴偏了 $${tilt}^{\\circ}$。它以 $${rpm}\\ \\mathrm{r/min}$ 匀速转动。不计重力，每个轴承受到的侧向力多大？`,
      ),
      answer: value,
      unit: "N",
      mistakes: [
        miss(torque / (2 * d), "The two forces form a couple of arm D: each is τ/D.", "两个力组成力臂为 D 的力偶：每个是 τ/D。"),
        miss(torque * d, "A force is torque divided by the arm, not multiplied.", "力是力矩除以力臂，不是乘。"),
        miss((2 * torque) / d, "The couple's torque is F × D, so F = τ/D.", "力偶的力矩是 F × D，所以 F = τ/D。"),
      ],
      reason: t(
        `The torque is $\\tau = (I_1 - I_2)\\,\\omega^{2}\\sin\\alpha\\cos\\alpha = ${sh(torque)}\\ \\mathrm{N \\cdot m}$, supplied by a couple of arm $${d}\\ \\mathrm{m}$:

$$F = \\frac{\\tau}{D} = \\frac{${sh(torque)}}{${d}} = ${qv(value, "N")}.$$`,
        `力矩 $\\tau = (I_1 - I_2)\\,\\omega^{2}\\sin\\alpha\\cos\\alpha = ${sh(torque)}\\ \\mathrm{N \\cdot m}$，由力臂 $${d}\\ \\mathrm{m}$ 的力偶提供：

$$F = \\frac{\\tau}{D} = \\frac{${sh(torque)}}{${d}} = ${qv(value, "N")}。$$`,
      ),
      check: t(
        `Compare the disc's weight, $${sh(m * GRAV)}\\ \\mathrm{N}$: the rotating force is ${value > (m * GRAV) / 2 ? "larger than" : "smaller than"} the $${sh((m * GRAV) / 2)}\\ \\mathrm{N}$ each bearing carries at rest, and it grows as the square of the speed. ✓`,
        `与圆盘的重量 $${sh(m * GRAV)}\\ \\mathrm{N}$ 比较：这个旋转力${value > (m * GRAV) / 2 ? "大于" : "小于"}静止时每个轴承承担的 $${sh((m * GRAV) / 2)}\\ \\mathrm{N}$，并随转速的平方增大。✓`,
      ),
    };
  },
);

/** dynamicBalanceAndBearingTorques teaches the torque needed to turn a body steadily about an axis that is not principal. */
export const dynamicBalanceAndBearingTorques: TopicDef = {
  id: "dynamic-balance-and-bearing-torques",
  title: t("Dynamic Balance and Bearing Torques", "动平衡与轴承力矩"),
  summary: t(
    "Find the angle between L and ω for a disc tilted on its shaft, the torque (I₁ − I₂)ω² sinα cosα its bearings must supply, and the rotating force on each bearing.",
    "求在轴上倾斜的圆盘的 L 与 ω 之间的夹角、轴承必须提供的力矩 (I₁ − I₂)ω² sinα cosα，以及每个轴承上的旋转力。",
  ),
  strand: "mechanics",
  prerequisites: ["the-inertia-tensor"],
  encompasses: [],
  intro: t(
    `A wheel can be balanced statically, its centre of mass on the axle, and still shake the car at speed. The trouble is that it turns about an axis that is not one of its principal axes.

Then its angular momentum points off the axle and sweeps round with the wheel, and something must keep turning it: the bearings, which feel a rotating force that grows with the square of the speed.

In this lesson you find the angle between L and ω for a tilted disc, the torque on its bearings, and the force on each.`,
    `车轮可以静平衡，即质心在轮轴上，但高速时仍会让汽车抖动。问题在于它绕着一根不是主轴的轴转动。

这时它的角动量偏离轮轴，并随车轮一起转，必须有东西不断使它转向：轴承，它们感受到一个随转速平方增大的旋转力。

这节课求倾斜圆盘的 L 与 ω 之间的夹角、轴承上的力矩，以及每个轴承上的力。`,
  ),
  knowledgePoints: [lAngleKP, bearingTorqueKP, bearingForceKP],
};

// The centre of percussion

const percussionIntro = t(
  `Strike a body that is free to turn about a pivot with an impulse $J$, at right angles to the line from the pivot, at distance $x$ from it. Let the centre of mass be at distance $d$ from the pivot and $I_P$ be the moment of inertia about the pivot. Angular impulse about the pivot sets it turning, and linear impulse sets its centre of mass moving:

$$I_P\\,\\omega = Jx, \\qquad J + J_P = Md\\,\\omega,$$

where $J_P$ is the impulse the pivot supplies. So

$$J_P = J\\left(\\frac{Mdx}{I_P} - 1\\right).$$

The pivot feels nothing when $x = \\frac{I_P}{Md}$: the **centre of percussion**, the batter's "sweet spot". It is the same length as the equivalent simple pendulum of the body swinging about that pivot.`,
  `绕支点自由转动的物体，在距支点 $x$ 处受到垂直于支点连线的冲量 $J$。设质心距支点 $d$，绕支点的转动惯量为 $I_P$。对支点的角冲量使它转动，线冲量使它的质心运动：

$$I_P\\,\\omega = Jx, \\qquad J + J_P = Md\\,\\omega，$$

$J_P$ 是支点提供的冲量。所以

$$J_P = J\\left(\\frac{Mdx}{I_P} - 1\\right)。$$

当 $x = \\frac{I_P}{Md}$ 时支点毫无感觉：这就是**打击中心**，击球手所说的“甜点”。它等于物体绕该支点摆动的等值单摆的摆长。`,
);

/** gripCases are a rod's length in m and how far from one end it is held, in m. */
const gripCases: readonly (readonly [number, number])[] = [
  [1, 0.02],
  [1, 0.1],
  [0.8, 0.05],
  [1.2, 0.15],
  [0.9, 0.2],
  [1.5, 0.1],
  [0.6, 0.03],
  [2, 0.3],
  [0.75, 0.12],
  [1.1, 0.25],
  [0.5, 0.05],
  [1.8, 0.2],
];

const rodSpotKP = quantityKP(
  "centre-of-percussion-of-a-rod",
  t("The centre of percussion of a rod", "细杆的打击中心"),
  both(
    percussionIntro,
    `For a uniform rod of length $L$ held at a distance $p$ from one end, the centre of mass is $d = \\frac{L}{2} - p$ from the grip and $I_P = M\\left(\\frac{L^{2}}{12} + d^{2}\\right)$, so

$$x = \\frac{I_P}{Md} = d + \\frac{L^{2}}{12d}.$$

Held at its very end, $d = \\frac{L}{2}$ and $x = \\frac{2L}{3}$.

> **Watch out.** Measure $d$ and $x$ from the **grip**, not from the end of the rod. The sweet spot lies beyond the centre of mass.`,
    `长为 $L$ 的均匀细杆在离一端 $p$ 处被握住，质心离握点 $d = \\frac{L}{2} - p$，$I_P = M\\left(\\frac{L^{2}}{12} + d^{2}\\right)$，所以

$$x = \\frac{I_P}{Md} = d + \\frac{L^{2}}{12d}。$$

握在最末端时 $d = \\frac{L}{2}$，$x = \\frac{2L}{3}$。

> **注意。** $d$ 和 $x$ 都从**握点**量起，不是从杆端。甜点在质心之外。`,
  ),
  gripCases,
  ([len, p]) => {
    const d = len / 2 - p;
    const value = (d + (len * len) / (12 * d)) * 100;
    return {
      prompt: t(
        `A uniform rod $${len}\\ \\mathrm{m}$ long is held loosely, free to pivot, at a point $${p}\\ \\mathrm{m}$ from one end. How far from the grip should it strike a ball so that the hand feels no jolt?`,
        `一根 $${len}\\ \\mathrm{m}$ 长的均匀细杆在离一端 $${p}\\ \\mathrm{m}$ 处被松松地握住，可绕握点自由转动。要使手感觉不到震动，应在离握点多远处击球？`,
      ),
      answer: value,
      unit: "cm",
      mistakes: [
        miss(
          ((2 * len) / 3) * 100,
          "2L/3 holds only for a rod held at its very end; use d + L²/(12d).",
          "2L/3 只适用于握在最末端的杆；要用 d + L²/(12d)。",
        ),
        miss(
          d * 100,
          "Striking at the centre of mass jolts the hand; the sweet spot is further out.",
          "打在质心处手会受震；甜点在更外面。",
        ),
        miss(
          ((2 * (len - p)) / 3) * 100,
          "The part behind the grip counts too: use I_P of the whole rod about the grip.",
          "握点后面那段也要算：用整根杆绕握点的 I_P。",
        ),
      ],
      reason: t(
        `The centre of mass is $d = \\frac{${len}}{2} - ${p} = ${sh(d)}\\ \\mathrm{m}$ from the grip, so

$$x = d + \\frac{L^{2}}{12d} = ${sh(d)} + \\frac{${len}^{2}}{12 \\times ${sh(d)}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}.$$`,
        `质心离握点 $d = \\frac{${len}}{2} - ${p} = ${sh(d)}\\ \\mathrm{m}$，所以

$$x = d + \\frac{L^{2}}{12d} = ${sh(d)} + \\frac{${len}^{2}}{12 \\times ${sh(d)}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}。$$`,
      ),
      check: t(
        `The spot is on the rod, $${sh(value / 100)}\\ \\mathrm{m} \\le L - p = ${sh(len - p)}\\ \\mathrm{m}$, and beyond the centre of mass. Swinging about the grip, the rod has the period of a simple pendulum of length $${sh(value / 100)}\\ \\mathrm{m}$. ✓`,
        `甜点在杆上，$${sh(value / 100)}\\ \\mathrm{m} \\le L - p = ${sh(len - p)}\\ \\mathrm{m}$，且在质心之外。绕握点摆动时，杆的周期与摆长 $${sh(value / 100)}\\ \\mathrm{m}$ 的单摆相同。✓`,
      ),
    };
  },
);

/** batCases are a bat's names in English and Chinese, its mass in kg, its moment about its centre of mass in kg·m² and the distance from the grip to its centre of mass in m. */
const batCases: readonly (readonly [string, string, number, number, number])[] = [
  ["baseball bat", "棒球棒", 0.9, 0.045, 0.55],
  ["cricket bat", "板球拍", 1.2, 0.06, 0.53],
  ["tennis racket", "网球拍", 0.32, 0.0145, 0.33],
  ["softball bat", "垒球棒", 0.75, 0.038, 0.5],
  ["hockey stick", "曲棍球棒", 0.55, 0.05, 0.6],
  ["squash racket", "壁球拍", 0.15, 0.0062, 0.32],
  ["sledgehammer", "大锤", 4.5, 0.12, 0.65],
  ["badminton racket", "羽毛球拍", 0.09, 0.0018, 0.3],
  ["axe", "斧头", 1.6, 0.07, 0.5],
  ["wooden mallet", "木槌", 0.8, 0.02, 0.28],
  ["golf club", "高尔夫球杆", 0.35, 0.05, 0.75],
  ["table-tennis bat", "乒乓球拍", 0.09, 0.0003, 0.12],
];

const batSpotKP = quantityKP(
  "centre-of-percussion-of-a-bat",
  t("The centre of percussion of a bat", "球棒的打击中心"),
  both(
    percussionIntro,
    `For any body, use the parallel-axis theorem $I_P = I_{\\mathrm{cm}} + Md^{2}$:

$$x = \\frac{I_{\\mathrm{cm}} + Md^{2}}{Md} = d + \\frac{I_{\\mathrm{cm}}}{Md}.$$

A body with its mass spread far from the centre of mass, a large $I_{\\mathrm{cm}}$, has its sweet spot further out.

> **Watch out.** Use the moment about the **pivot**, $I_{\\mathrm{cm}} + Md^{2}$, and measure $x$ from the pivot.`,
    `对任何物体，用平行轴定理 $I_P = I_{\\mathrm{cm}} + Md^{2}$：

$$x = \\frac{I_{\\mathrm{cm}} + Md^{2}}{Md} = d + \\frac{I_{\\mathrm{cm}}}{Md}。$$

质量分布离质心越远（$I_{\\mathrm{cm}}$ 越大），甜点越靠外。

> **注意。** 要用绕**支点**的转动惯量 $I_{\\mathrm{cm}} + Md^{2}$，$x$ 也从支点量起。`,
  ),
  batCases,
  ([en, zh, m, icm, d]) => {
    const value = (d + icm / (m * d)) * 100;
    return {
      prompt: t(
        `A ${en} of mass $${m}\\ \\mathrm{kg}$ has its centre of mass $${d}\\ \\mathrm{m}$ from the point where it is held, and a moment of inertia of $${icm}\\ \\mathrm{kg \\cdot m^2}$ about its centre of mass. How far from the grip is its centre of percussion?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的${zh}，质心离握点 $${d}\\ \\mathrm{m}$，绕质心的转动惯量为 $${icm}\\ \\mathrm{kg \\cdot m^2}$。它的打击中心离握点多远？`,
      ),
      answer: value,
      unit: "cm",
      mistakes: [
        miss(
          (icm / (m * d)) * 100,
          "Use the moment about the grip, I_cm + Md²: x = d + I_cm/(Md).",
          "要用绕握点的转动惯量 I_cm + Md²：x = d + I_cm/(Md)。",
        ),
        miss(d * 100, "The centre of mass is not the sweet spot; it lies further out.", "质心不是甜点；甜点在更外面。"),
        miss(
          (d + icm / (m * d * d)) * 100,
          "I_cm/(Md) is a length; dividing by d² gives no length.",
          "I_cm/(Md) 是长度；除以 d² 就不是长度了。",
        ),
      ],
      reason: t(
        `$$x = d + \\frac{I_{\\mathrm{cm}}}{Md} = ${d} + \\frac{${icm}}{${m} \\times ${d}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}.$$`,
        `$$x = d + \\frac{I_{\\mathrm{cm}}}{Md} = ${d} + \\frac{${icm}}{${m} \\times ${d}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}。$$`,
      ),
      check: t(
        `$I_P = ${icm} + ${m} \\times ${d}^{2} = ${sh(icm + m * d * d)}\\ \\mathrm{kg \\cdot m^2}$, and $\\frac{I_P}{Md} = ${sh((icm + m * d * d) / (m * d))}\\ \\mathrm{m}$. ✓`,
        `$I_P = ${icm} + ${m} \\times ${d}^{2} = ${sh(icm + m * d * d)}\\ \\mathrm{kg \\cdot m^2}$，$\\frac{I_P}{Md} = ${sh((icm + m * d * d) / (m * d))}\\ \\mathrm{m}$。✓`,
      ),
    };
  },
);

/** joltCases are a rod's length in m, where it is struck from its pivoted end in m and the impulse in N·s. */
const joltCases: readonly (readonly [number, number, number])[] = [
  [1, 0.5, 2],
  [1, 0.9, 3],
  [0.8, 0.2, 1.5],
  [1.2, 1.1, 4],
  [0.9, 0.3, 2.5],
  [1.5, 0.5, 5],
  [0.6, 0.55, 1.2],
  [2, 0.8, 6],
  [1, 0.25, 1],
  [0.75, 0.7, 2],
  [1.4, 0.35, 3.5],
  [0.5, 0.45, 0.8],
];

const jointKP = quantityKP(
  "impulse-felt-at-a-pivot",
  t("The impulse felt at a pivot", "支点受到的冲量"),
  both(
    percussionIntro,
    `For a uniform rod of length $L$ pivoted at one end, $d = \\frac{L}{2}$ and $I_P = \\frac{ML^{2}}{3}$, so

$$J_P = J\\left(\\frac{3x}{2L} - 1\\right).$$

Struck nearer than $\\frac{2L}{3}$, the pivot pushes **against** the blow ($J_P < 0$); struck further out, the top of the rod would kick backwards, and the pivot must push it **along** the blow. Its size, $|J_P|$, is the jolt the hand feels.

> **Watch out.** The pivot's impulse is not $J$: the rod's own inertia takes part of the blow, and at the centre of percussion all of it.`,
    `对一端为支点、长为 $L$ 的均匀细杆，$d = \\frac{L}{2}$，$I_P = \\frac{ML^{2}}{3}$，所以

$$J_P = J\\left(\\frac{3x}{2L} - 1\\right)。$$

打在 $\\frac{2L}{3}$ 以内，支点**逆着**打击方向推（$J_P < 0$）；打在更外面，杆的上端会向后踢，支点要**顺着**打击方向推住它。其大小 $|J_P|$ 就是手感受到的震动。

> **注意。** 支点的冲量不是 $J$：杆本身的惯性承担了一部分打击，在打击中心则承担了全部。`,
  ),
  joltCases,
  ([len, x, j]) => {
    const signed = j * ((3 * x) / (2 * len) - 1);
    const value = Math.abs(signed);
    return {
      prompt: t(
        `A uniform rod $${len}\\ \\mathrm{m}$ long hangs from a frictionless pivot at its top end. It is struck sideways with an impulse of $${j}\\ \\mathrm{N \\cdot s}$ at $${x}\\ \\mathrm{m}$ below the pivot. How large an impulse does the pivot exert on the rod during the blow?`,
        `一根 $${len}\\ \\mathrm{m}$ 长的均匀细杆上端挂在无摩擦的支点上。在支点下方 $${x}\\ \\mathrm{m}$ 处，它受到 $${j}\\ \\mathrm{N \\cdot s}$ 的水平冲量。打击过程中支点对杆的冲量多大？`,
      ),
      answer: value,
      unit: "N·s",
      mistakes: [
        miss(j, "The rod's inertia takes part of the blow: J_P = J(3x/(2L) − 1).", "杆的惯性承担了一部分打击：J_P = J(3x/(2L) − 1)。"),
        miss(
          (j * 3 * x) / (2 * len),
          "That is the momentum the rod's centre gains, Mdω; subtract the blow J.",
          "这是杆质心获得的动量 Mdω；还要减去打击冲量 J。",
        ),
        miss(
          Math.abs(j * (x / len - 1)),
          "Use I_P = ML²/3 and d = L/2: the factor is 3x/(2L).",
          "用 I_P = ML²/3 和 d = L/2：因子是 3x/(2L)。",
        ),
      ],
      reason: t(
        `$$J_P = J\\left(\\frac{3x}{2L} - 1\\right) = ${j}\\left(\\frac{3 \\times ${x}}{2 \\times ${len}} - 1\\right) = ${sh(signed)}\\ \\mathrm{N \\cdot s},$$

so the pivot exerts $${qv(value, "N·s")}$, ${signed < 0 ? "against the blow" : "along the blow"}.`,
        `$$J_P = J\\left(\\frac{3x}{2L} - 1\\right) = ${j}\\left(\\frac{3 \\times ${x}}{2 \\times ${len}} - 1\\right) = ${sh(signed)}\\ \\mathrm{N \\cdot s}，$$

所以支点施加 $${qv(value, "N·s")}$，方向${signed < 0 ? "与打击相反" : "与打击相同"}。`,
      ),
      check: t(
        `The rod's centre gains momentum $Md\\omega = J\\frac{3x}{2L} = ${sh((j * 3 * x) / (2 * len))}\\ \\mathrm{N \\cdot s}$, which is the blow plus the pivot's impulse: $${j} + (${sh(signed)}) = ${sh(j + signed)}$. ✓`,
        `杆的质心获得动量 $Md\\omega = J\\frac{3x}{2L} = ${sh((j * 3 * x) / (2 * len))}\\ \\mathrm{N \\cdot s}$，等于打击冲量加支点冲量：$${j} + (${sh(signed)}) = ${sh(j + signed)}$。✓`,
      ),
    };
  },
);

/** centreOfPercussion teaches where to strike a pivoted body so that its pivot feels no impulse. */
export const centreOfPercussion: TopicDef = {
  id: "centre-of-percussion",
  title: t("The Centre of Percussion", "打击中心"),
  summary: t(
    "Combine linear and angular impulse for a body free to turn about a pivot, find its centre of percussion I_P/(Md) for a rod and for a bat, and the impulse the pivot feels when it is struck elsewhere.",
    "把线冲量与角冲量结合起来研究绕支点自由转动的物体，求细杆和球棒的打击中心 I_P/(Md)，以及打在别处时支点受到的冲量。",
  ),
  strand: "mechanics",
  prerequisites: ["physical-and-torsion-pendulums"],
  encompasses: [],
  intro: t(
    `Hit a ball with the wrong part of a bat and it stings your hands; hit it at the sweet spot and you hardly feel it. A door slammed by a push near its hinge strains the hinge; pushed at the right point it swings freely.

A blow sets a body both moving and turning. At one point, the centre of percussion, the two motions fit together so that the pivot need not push at all.

In this lesson you find the centre of percussion of a rod and of a bat, and the impulse a pivot feels when the blow lands elsewhere.`,
    `用球棒上不对的部位击球，手会被震得发麻；打在甜点上则几乎没有感觉。在铰链附近推门会拉扯铰链；在合适的位置推，门就自由地转开。

打击使物体既平动又转动。在一个点即打击中心，两种运动恰好配合，支点根本不需要用力。

这节课求细杆和球棒的打击中心，以及打击落在别处时支点受到的冲量。`,
  ),
  knowledgePoints: [rodSpotKP, batSpotKP, jointKP],
};

// The Hamilton–Jacobi equation

const hjIntro = t(
  `Hamilton's **principal function** $S(q, t)$ is the action $\\int_{t_0}^{t}\\mathcal L\\,dt'$ taken along the true path from a fixed start $(q_0, t_0)$ to the point $(q, t)$. It satisfies the **Hamilton–Jacobi equation**

$$\\frac{\\partial S}{\\partial t} + H\\left(q, \\frac{\\partial S}{\\partial q}, t\\right) = 0,$$

and its derivatives give the momenta at the two ends:

$$p = \\frac{\\partial S}{\\partial q}, \\qquad p_0 = -\\frac{\\partial S}{\\partial q_0}.$$

$S$ is the generating function of the canonical transformation that carries the state at $t$ back to the constant initial data. Knowing $S$ solves the motion.`,
  `哈密顿**主函数** $S(q, t)$ 是沿真实路径从固定起点 $(q_0, t_0)$ 到点 $(q, t)$ 的作用量 $\\int_{t_0}^{t}\\mathcal L\\,dt'$。它满足**哈密顿–雅可比方程**

$$\\frac{\\partial S}{\\partial t} + H\\left(q, \\frac{\\partial S}{\\partial q}, t\\right) = 0，$$

它的导数给出两端的动量：

$$p = \\frac{\\partial S}{\\partial q}, \\qquad p_0 = -\\frac{\\partial S}{\\partial q_0}。$$

$S$ 是把时刻 $t$ 的状态变回恒定初始数据的正则变换的生成函数。知道了 $S$，运动就解出来了。`,
);

/** freeCases are a mass in kg, a distance in m and a time in s. */
const freeCases: readonly (readonly [number, number, number])[] = [
  [0.2, 3, 2],
  [1, 5, 1],
  [0.5, 10, 4],
  [2, 1.5, 0.5],
  [0.1, 8, 2.5],
  [3, 4, 3],
  [0.05, 20, 5],
  [1.5, 6, 1.5],
  [0.8, 2, 0.4],
  [4, 0.5, 0.25],
  [0.3, 12, 6],
  [2.5, 9, 3],
];

const freeSKP = quantityKP(
  "principal-function-of-a-free-particle",
  t("The principal function of a free particle", "自由粒子的主函数"),
  both(
    hjIntro,
    `For a free particle $H = \\frac{p^{2}}{2m}$. The true path from $x_0$ at $t = 0$ to $x$ at $t$ is a straight run at $v = \\frac{x - x_0}{t}$, and $\\mathcal L = \\frac{1}{2}mv^{2}$ is constant, so

$$S = \\frac{m(x - x_0)^{2}}{2t}.$$

Check: $\\frac{\\partial S}{\\partial x} = \\frac{m(x - x_0)}{t} = mv = p$, and $\\frac{\\partial S}{\\partial t} = -\\frac{m(x - x_0)^{2}}{2t^{2}} = -\\frac{p^{2}}{2m} = -H$.

> **Watch out.** $S$ is the Lagrangian times the time, $\\frac{1}{2}mv^{2}t$, not $mv^{2}t$.`,
    `对自由粒子 $H = \\frac{p^{2}}{2m}$。从 $t = 0$ 时的 $x_0$ 到 $t$ 时的 $x$，真实路径是以 $v = \\frac{x - x_0}{t}$ 匀速直行，$\\mathcal L = \\frac{1}{2}mv^{2}$ 为常数，所以

$$S = \\frac{m(x - x_0)^{2}}{2t}。$$

验证：$\\frac{\\partial S}{\\partial x} = \\frac{m(x - x_0)}{t} = mv = p$，$\\frac{\\partial S}{\\partial t} = -\\frac{m(x - x_0)^{2}}{2t^{2}} = -\\frac{p^{2}}{2m} = -H$。

> **注意。** $S$ 是拉格朗日量乘以时间 $\\frac{1}{2}mv^{2}t$，不是 $mv^{2}t$。`,
  ),
  freeCases,
  ([m, dx, tt]) => {
    const value = (m * dx * dx) / (2 * tt);
    return {
      prompt: t(
        `A free particle of mass $${m}\\ \\mathrm{kg}$ travels $${dx}\\ \\mathrm{m}$ in $${tt}\\ \\mathrm{s}$. What is the value of Hamilton's principal function $S$ for this motion?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的自由粒子在 $${tt}\\ \\mathrm{s}$ 内走了 $${dx}\\ \\mathrm{m}$。这段运动的哈密顿主函数 $S$ 的值是多少？`,
      ),
      answer: value,
      unit: "J·s",
      mistakes: [
        miss((m * dx * dx) / tt, "S is ∫L dt with L = ½mv²: keep the ½.", "S 是 ∫L dt，L = ½mv²：要保留 ½。"),
        miss(
          (m * dx * dx) / (2 * tt * tt),
          "That is the energy; S is the energy times the time here.",
          "这是能量；这里 S 是能量乘以时间。",
        ),
        miss((m * dx) / tt, "That is the momentum ∂S/∂x, not S.", "这是动量 ∂S/∂x，不是 S。"),
      ],
      reason: t(
        `$$S = \\frac{m(x - x_0)^{2}}{2t} = \\frac{${m} \\times ${dx}^{2}}{2 \\times ${tt}} = ${qv(value, "J·s")}.$$`,
        `$$S = \\frac{m(x - x_0)^{2}}{2t} = \\frac{${m} \\times ${dx}^{2}}{2 \\times ${tt}} = ${qv(value, "J·s")}。$$`,
      ),
      check: t(
        `The speed is $${sh(dx / tt)}\\ \\mathrm{m/s}$, so $\\mathcal L = \\frac{1}{2}mv^{2} = ${sh(0.5 * m * (dx / tt) ** 2)}\\ \\mathrm{J}$ for $${tt}\\ \\mathrm{s}$: $${sh(0.5 * m * (dx / tt) ** 2 * tt)}\\ \\mathrm{J \\cdot s}$. ✓`,
        `速率为 $${sh(dx / tt)}\\ \\mathrm{m/s}$，所以 $\\mathcal L = \\frac{1}{2}mv^{2} = ${sh(0.5 * m * (dx / tt) ** 2)}\\ \\mathrm{J}$，持续 $${tt}\\ \\mathrm{s}$：$${sh(0.5 * m * (dx / tt) ** 2 * tt)}\\ \\mathrm{J \\cdot s}$。✓`,
      ),
    };
  },
);

/** throwCases are a mass in kg, the height reached in m (negative below the start) and the time in s. */
const throwCases: readonly (readonly [number, number, number])[] = [
  [0.5, 10, 2],
  [0.2, 3, 0.5],
  [1, 5, 3],
  [0.1, 20, 1],
  [2, 4, 1],
  [0.3, 1, 1.5],
  [0.15, 8, 2.5],
  [1.5, 2, 0.8],
  [0.4, 12, 2],
  [0.25, 15, 4],
  [0.6, 6, 1.2],
  [0.05, 30, 3],
];

const throwSKP = quantityKP(
  "principal-function-of-a-thrown-ball",
  t("The principal function of a thrown ball", "抛体的主函数"),
  both(
    hjIntro,
    `For a ball moving up and down, $\\mathcal L = \\frac{1}{2}m\\dot z^{2} - mgz$. The true path from $z = 0$ at $t = 0$ to height $h$ at time $t$ starts at $v_0 = \\frac{h}{t} + \\frac{gt}{2}$; integrating $\\mathcal L$ along it gives

$$S = \\frac{mh^{2}}{2t} - \\frac{mgth}{2} - \\frac{mg^{2}t^{3}}{24}.$$

The first term is the free particle's; gravity adds the others.

> **Watch out.** Integrate along the **true** path, which curves; the last term is negative.`,
    `对上下运动的球，$\\mathcal L = \\frac{1}{2}m\\dot z^{2} - mgz$。从 $t = 0$ 时 $z = 0$ 到时刻 $t$ 高度 $h$ 的真实路径，初速度为 $v_0 = \\frac{h}{t} + \\frac{gt}{2}$；沿它积分 $\\mathcal L$ 得

$$S = \\frac{mh^{2}}{2t} - \\frac{mgth}{2} - \\frac{mg^{2}t^{3}}{24}。$$

第一项是自由粒子的；其余各项来自重力。

> **注意。** 要沿弯曲的**真实**路径积分；最后一项为负。`,
  ),
  throwCases,
  ([m, h, tt]) => {
    const free = (m * h * h) / (2 * tt);
    const mid = (m * GRAV * tt * h) / 2;
    const last = (m * GRAV * GRAV * tt ** 3) / 24;
    const value = free - mid - last;
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ is thrown straight up and is $${h}\\ \\mathrm{m}$ above its starting point $${tt}\\ \\mathrm{s}$ later. What is Hamilton's principal function $S$ for this motion, taking the potential energy as $mgz$ with $z$ measured up from the start? (${gTex}.)`,
        `质量 $${m}\\ \\mathrm{kg}$ 的球竖直上抛，$${tt}\\ \\mathrm{s}$ 后在出发点上方 $${h}\\ \\mathrm{m}$ 处。取势能为 $mgz$，$z$ 从出发点向上量，这段运动的哈密顿主函数 $S$ 是多少？（${gTex}。）`,
      ),
      answer: value,
      unit: "J·s",
      mistakes: [
        miss(
          free,
          "Gravity changes the path and the Lagrangian: add −mgth/2 − mg²t³/24.",
          "重力改变了路径和拉格朗日量：要加上 −mgth/2 − mg²t³/24。",
        ),
        miss(free - mid + last, "The last term is −mg²t³/24.", "最后一项是 −mg²t³/24。"),
        miss(free - mid, "Keep the term −mg²t³/24 from the curving of the path.", "保留路径弯曲带来的 −mg²t³/24 项。"),
      ],
      reason: t(
        `$\\frac{mh^{2}}{2t} = ${sh(free)}$, $\\frac{mgth}{2} = ${sh(mid)}$ and $\\frac{mg^{2}t^{3}}{24} = ${sh(last)}$, all in $\\mathrm{J \\cdot s}$, so

$$S = ${sh(free)} - ${sh(mid)} - ${sh(last)} = ${qv(value, "J·s")}.$$`,
        `$\\frac{mh^{2}}{2t} = ${sh(free)}$，$\\frac{mgth}{2} = ${sh(mid)}$，$\\frac{mg^{2}t^{3}}{24} = ${sh(last)}$，单位都是 $\\mathrm{J \\cdot s}$，所以

$$S = ${sh(free)} - ${sh(mid)} - ${sh(last)} = ${qv(value, "J·s")}。$$`,
      ),
      check: t(
        `Directly: $v_0 = ${sh(h / tt + (GRAV * tt) / 2)}\\ \\mathrm{m/s}$, and $\\int_0^t \\mathcal L\\,dt = \\frac{1}{2}mv_0^{2}t - mgv_0t^{2} + \\frac{1}{3}mg^{2}t^{3} = ${sh(0.5 * m * (h / tt + (GRAV * tt) / 2) ** 2 * tt - m * GRAV * (h / tt + (GRAV * tt) / 2) * tt * tt + (m * GRAV * GRAV * tt ** 3) / 3)}\\ \\mathrm{J \\cdot s}$. ✓`,
        `直接计算：$v_0 = ${sh(h / tt + (GRAV * tt) / 2)}\\ \\mathrm{m/s}$，$\\int_0^t \\mathcal L\\,dt = \\frac{1}{2}mv_0^{2}t - mgv_0t^{2} + \\frac{1}{3}mg^{2}t^{3} = ${sh(0.5 * m * (h / tt + (GRAV * tt) / 2) ** 2 * tt - m * GRAV * (h / tt + (GRAV * tt) / 2) * tt * tt + (m * GRAV * GRAV * tt ** 3) / 3)}\\ \\mathrm{J \\cdot s}$。✓`,
      ),
    };
  },
);

/** endCases are a mass in kg, the height reached in m, the time in s and whether the momentum wanted is at the end. */
const endCases: readonly (readonly [number, number, number, boolean])[] = [
  [0.5, 10, 2, true],
  [0.2, 3, 0.5, false],
  [1, 5, 3, true],
  [0.1, 20, 1, false],
  [2, 4, 1, true],
  [0.3, 2, 1.5, false],
  [0.15, 8, 2.5, true],
  [1.5, 2, 0.8, false],
  [0.4, 12, 2, true],
  [0.25, 15, 4, false],
  [0.6, 6, 1.2, true],
  [0.05, 30, 3, false],
];

const endPKP = quantityKP(
  "momenta-from-the-principal-function",
  t("Momenta from the principal function", "由主函数求动量"),
  both(
    hjIntro,
    `Differentiate the thrown ball's $S = \\frac{m(z - z_0)^{2}}{2t} - \\frac{mgt(z + z_0)}{2} - \\frac{mg^{2}t^{3}}{24}$ with respect to each end, then set $z_0 = 0$ and $z = h$:

$$p = \\frac{\\partial S}{\\partial z} = \\frac{mh}{t} - \\frac{mgt}{2}, \\qquad p_0 = -\\frac{\\partial S}{\\partial z_0} = \\frac{mh}{t} + \\frac{mgt}{2}.$$

The average momentum $\\frac{mh}{t}$ is shifted down at the end and up at the start, by half the impulse $mgt$ of gravity.

> **Watch out.** Mind the sign: $p_0$ is **minus** $\\frac{\\partial S}{\\partial z_0}$. A negative $p$ means the ball is falling.`,
    `把抛体的 $S = \\frac{m(z - z_0)^{2}}{2t} - \\frac{mgt(z + z_0)}{2} - \\frac{mg^{2}t^{3}}{24}$ 对两端分别求导，再令 $z_0 = 0$、$z = h$：

$$p = \\frac{\\partial S}{\\partial z} = \\frac{mh}{t} - \\frac{mgt}{2}, \\qquad p_0 = -\\frac{\\partial S}{\\partial z_0} = \\frac{mh}{t} + \\frac{mgt}{2}。$$

平均动量 $\\frac{mh}{t}$ 在终点向下、在起点向上各偏移重力冲量 $mgt$ 的一半。

> **注意。** 注意符号：$p_0$ 是**负的** $\\frac{\\partial S}{\\partial z_0}$。$p$ 为负表示球在下落。`,
  ),
  endCases,
  ([m, h, tt, atEnd]) => {
    const avg = (m * h) / tt;
    const half = (m * GRAV * tt) / 2;
    const value = atEnd ? avg - half : avg + half;
    const which = atEnd
      ? ["at the end, when it is at that height", "终点即到达该高度时"]
      : ["at the start, when it is thrown", "起点即抛出时"];
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ moves under gravity alone from the ground to $${h}\\ \\mathrm{m}$ above it in $${tt}\\ \\mathrm{s}$. Using Hamilton's principal function, find its upward momentum ${which[0]}. (${gTex}.)`,
        `质量 $${m}\\ \\mathrm{kg}$ 的球只受重力，在 $${tt}\\ \\mathrm{s}$ 内从地面运动到其上方 $${h}\\ \\mathrm{m}$ 处。用哈密顿主函数求它在${which[1]}的向上动量。（${gTex}。）`,
      ),
      answer: value,
      unit: "kg·m/s",
      mistakes: [
        miss(avg, "mh/t is the average momentum; gravity shifts it by mgt/2 at each end.", "mh/t 是平均动量；重力使两端各偏移 mgt/2。"),
        miss(
          atEnd ? avg + half : avg - half,
          atEnd ? "At the end the ball has lost momentum: subtract mgt/2." : "At the start the ball has more momentum: add mgt/2.",
          atEnd ? "到终点时球失去了动量：要减去 mgt/2。" : "起点时球的动量更大：要加上 mgt/2。",
        ),
        miss(
          atEnd ? avg - 2 * half : avg + 2 * half,
          "Only half the impulse mgt separates each end from the average.",
          "每一端与平均值只差冲量 mgt 的一半。",
        ),
      ],
      reason: t(
        `$\\frac{mh}{t} = ${sh(avg)}$ and $\\frac{mgt}{2} = ${sh(half)}$, so

$$${atEnd ? "p = \\frac{\\partial S}{\\partial z}" : "p_0 = -\\frac{\\partial S}{\\partial z_0}"} = ${sh(avg)} ${atEnd ? "-" : "+"} ${sh(half)} = ${qv(value, "kg·m/s")}.$$`,
        `$\\frac{mh}{t} = ${sh(avg)}$，$\\frac{mgt}{2} = ${sh(half)}$，所以

$$${atEnd ? "p = \\frac{\\partial S}{\\partial z}" : "p_0 = -\\frac{\\partial S}{\\partial z_0}"} = ${sh(avg)} ${atEnd ? "-" : "+"} ${sh(half)} = ${qv(value, "kg·m/s")}。$$`,
      ),
      check: t(
        `The two end momenta differ by $mgt = ${sh(2 * half)}\\ \\mathrm{kg \\cdot m/s}$, the impulse of gravity, and average to $\\frac{mh}{t}$. ✓`,
        `两端动量相差 $mgt = ${sh(2 * half)}\\ \\mathrm{kg \\cdot m/s}$，即重力的冲量，平均值为 $\\frac{mh}{t}$。✓`,
      ),
    };
  },
);

/** theHamiltonJacobiEquation teaches Hamilton's principal function and the momenta it yields. */
export const theHamiltonJacobiEquation: TopicDef = {
  id: "the-hamilton-jacobi-equation",
  title: t("The Hamilton–Jacobi Equation", "哈密顿–雅可比方程"),
  summary: t(
    "Find Hamilton's principal function S, the action along the true path, for a free particle and a thrown ball, check it against ∂S/∂t + H = 0, and read the momenta at both ends from its derivatives.",
    "求自由粒子和抛体的哈密顿主函数 S，即沿真实路径的作用量，用 ∂S/∂t + H = 0 验证，并由它的导数读出两端的动量。",
  ),
  strand: "mechanics",
  prerequisites: ["canonical-transformations"],
  encompasses: [],
  intro: t(
    `Hamilton's equations turn mechanics into flow in phase space. Jacobi found a way to solve that flow all at once: look for the canonical transformation to coordinates that do not move at all.

Its generating function obeys one partial differential equation, the Hamilton–Jacobi equation, and turns out to be the action along the true path. The same equation reappears as the short-wavelength limit of the Schrödinger equation.

In this lesson you find the principal function of a free particle and a thrown ball, and the momenta that come out of it.`,
    `哈密顿方程把力学变成相空间中的流动。雅可比找到了一次解出这个流动的办法：寻找一个正则变换，使新坐标完全不动。

它的生成函数满足一个偏微分方程，即哈密顿–雅可比方程，而这个函数恰是沿真实路径的作用量。同一个方程又以薛定谔方程短波极限的形式重新出现。

这节课求自由粒子和抛体的主函数，以及由它得出的动量。`,
  ),
  knowledgePoints: [freeSKP, throwSKP, endPKP],
};

// Action–angle variables

/** H_PLANCK is Planck's constant in J·s, M_ELECTRON the electron's mass in kg and EV the electronvolt in J. */
const H_PLANCK = 6.626e-34;
const M_ELECTRON = 9.109e-31;
const EV = 1.602e-19;

const actionIntro = t(
  `For a periodic motion in one coordinate the **action** is the area of its closed orbit in phase space:

$$J = \\oint p\\,dq.$$

Taken as a new momentum, $J$ is constant; its conjugate, the **angle** $w$, grows steadily at the frequency of the motion:

$$\\nu = \\frac{\\partial H}{\\partial J}.$$

So writing the energy as a function of the action gives the frequency without solving the equations of motion. The action is also the quantity that stays fixed when the system changes slowly, and the one the old quantum theory set equal to $nh$.`,
  `对单个坐标的周期运动，**作用量**是它在相空间中闭合轨道的面积：

$$J = \\oint p\\,dq。$$

把 $J$ 当作新的动量，它是常数；与它共轭的**角变量** $w$ 以运动的频率均匀增长：

$$\\nu = \\frac{\\partial H}{\\partial J}。$$

所以把能量写成作用量的函数，不解运动方程就能得到频率。作用量也是系统缓慢变化时保持不变的量，旧量子论令它等于 $nh$。`,
);

/** boxCases are a mass in kg, a box's length in m and a speed in m/s. */
const boxCases: readonly (readonly [number, number, number])[] = [
  [0.1, 2, 3],
  [0.5, 1, 4],
  [0.05, 0.5, 10],
  [2, 3, 1.5],
  [0.2, 4, 2],
  [1, 0.8, 6],
  [0.01, 1.5, 20],
  [0.3, 2.5, 5],
  [4, 1, 0.5],
  [0.08, 0.6, 12],
  [1.5, 5, 2.5],
  [0.25, 1.2, 8],
];

const boxActionKP = quantityKP(
  "action-of-a-ball-between-walls",
  t("The action of a ball between walls", "两墙之间小球的作用量"),
  both(
    actionIntro,
    `A ball bouncing elastically between walls a distance $L$ apart has momentum $+p$ going one way and $-p$ coming back. Its phase-space orbit is a rectangle, $2p$ tall and $L$ wide:

$$J = \\oint p\\,dq = 2Lp = 2L\\sqrt{2mE}.$$

Then $E = \\frac{J^{2}}{8mL^{2}}$ and $\\nu = \\frac{\\partial E}{\\partial J} = \\frac{J}{4mL^{2}} = \\frac{v}{2L}$, the rate of round trips.

> **Watch out.** A full cycle is a **round trip**: there and back, $2L$.`,
    `在相距 $L$ 的两墙之间做弹性碰撞的小球，去时动量 $+p$，回来时 $-p$。它在相空间中的轨道是一个高 $2p$、宽 $L$ 的矩形：

$$J = \\oint p\\,dq = 2Lp = 2L\\sqrt{2mE}。$$

于是 $E = \\frac{J^{2}}{8mL^{2}}$，$\\nu = \\frac{\\partial E}{\\partial J} = \\frac{J}{4mL^{2}} = \\frac{v}{2L}$，即往返的频率。

> **注意。** 一个完整周期是**往返**一次：去和回，共 $2L$。`,
  ),
  boxCases,
  ([m, len, v]) => {
    const value = 2 * len * m * v;
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ bounces elastically back and forth at $${v}\\ \\mathrm{m/s}$ between two walls $${len}\\ \\mathrm{m}$ apart. What is the action $J = \\oint p\\,dq$ of its motion?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的小球以 $${v}\\ \\mathrm{m/s}$ 在相距 $${len}\\ \\mathrm{m}$ 的两墙之间来回做弹性碰撞。它运动的作用量 $J = \\oint p\\,dq$ 是多少？`,
      ),
      answer: value,
      unit: "J·s",
      mistakes: [
        miss(len * m * v, "A cycle is there and back: the orbit encloses 2Lp.", "一个周期是一去一回：轨道围出 2Lp。"),
        miss(
          (2 * len * m * v) / (2 * Math.PI),
          "J = ∮p dq has no 2π; dividing by 2π gives the other convention, I = J/(2π).",
          "J = ∮p dq 里没有 2π；除以 2π 是另一种约定 I = J/(2π)。",
        ),
        miss(4 * len * m * v, "The rectangle is 2p tall and L wide: area 2Lp.", "矩形高 2p、宽 L：面积 2Lp。"),
      ],
      reason: t(
        `$p = mv = ${sh(m * v)}\\ \\mathrm{kg \\cdot m/s}$, so

$$J = 2Lp = 2 \\times ${len} \\times ${sh(m * v)} = ${qv(value, "J·s")}.$$`,
        `$p = mv = ${sh(m * v)}\\ \\mathrm{kg \\cdot m/s}$，所以

$$J = 2Lp = 2 \\times ${len} \\times ${sh(m * v)} = ${qv(value, "J·s")}。$$`,
      ),
      check: t(
        `$\\nu = \\frac{J}{4mL^{2}} = ${sh(value / (4 * m * len * len))}\\ \\mathrm{Hz}$, which is $\\frac{v}{2L} = ${sh(v / (2 * len))}\\ \\mathrm{Hz}$, the round trips per second. ✓`,
        `$\\nu = \\frac{J}{4mL^{2}} = ${sh(value / (4 * m * len * len))}\\ \\mathrm{Hz}$，等于 $\\frac{v}{2L} = ${sh(v / (2 * len))}\\ \\mathrm{Hz}$，即每秒往返次数。✓`,
      ),
    };
  },
);

/** bounceCases are a mass in kg and the height of the bounce in m. */
const bounceCases: readonly (readonly [number, number])[] = [
  [0.1, 1],
  [0.05, 2],
  [0.5, 0.5],
  [0.2, 3],
  [1, 0.2],
  [0.06, 1.5],
  [0.3, 4],
  [0.02, 0.8],
  [2, 0.1],
  [0.15, 2.5],
  [0.4, 0.3],
  [0.08, 5],
];

const bounceKP = quantityKP(
  "action-of-a-bouncing-ball",
  t("The action of a bouncing ball", "弹跳小球的作用量"),
  both(
    actionIntro,
    `A ball bouncing elastically on a floor up to height $h$ has $p = \\pm m\\sqrt{2g(h - z)}$. Going up and coming down,

$$J = 2\\int_0^{h} m\\sqrt{2g(h - z)}\\,dz = \\frac{4}{3}m\\sqrt{2g}\\,h^{3/2}.$$

With $E = mgh$ this is $J \\propto E^{3/2}$, so $\\nu = \\frac{\\partial E}{\\partial J}$ falls as the bounce grows: $\\nu = \\frac{1}{2}\\sqrt{\\frac{g}{2h}}$, one bounce every $2\\sqrt{\\frac{2h}{g}}$.

> **Watch out.** The momentum is not constant: integrate, do not multiply the greatest momentum by $2h$.`,
    `在地板上弹性弹跳、最高到 $h$ 的小球，$p = \\pm m\\sqrt{2g(h - z)}$。上去再下来，

$$J = 2\\int_0^{h} m\\sqrt{2g(h - z)}\\,dz = \\frac{4}{3}m\\sqrt{2g}\\,h^{3/2}。$$

由 $E = mgh$，$J \\propto E^{3/2}$，所以 $\\nu = \\frac{\\partial E}{\\partial J}$ 随弹跳增高而减小：$\\nu = \\frac{1}{2}\\sqrt{\\frac{g}{2h}}$，每 $2\\sqrt{\\frac{2h}{g}}$ 弹一次。

> **注意。** 动量不是常数：要积分，不能用最大动量乘 $2h$。`,
  ),
  bounceCases,
  ([m, h]) => {
    const value = (4 / 3) * m * Math.sqrt(2 * GRAV) * h ** 1.5;
    return {
      prompt: t(
        `A ball of mass $${m}\\ \\mathrm{kg}$ bounces elastically on a floor, rising $${h}\\ \\mathrm{m}$ each time. What is the action $J = \\oint p\\,dz$ of its motion? (${gTex}.)`,
        `质量 $${m}\\ \\mathrm{kg}$ 的小球在地板上弹性弹跳，每次升高 $${h}\\ \\mathrm{m}$。它运动的作用量 $J = \\oint p\\,dz$ 是多少？（${gTex}。）`,
      ),
      answer: value,
      unit: "J·s",
      mistakes: [
        miss(value / 2, "A cycle is up and down: take twice the upward integral.", "一个周期是一上一下：要取上升积分的两倍。"),
        miss(
          2 * h * m * Math.sqrt(2 * GRAV * h),
          "The momentum falls to zero at the top: integrate m√(2g(h − z)).",
          "动量在最高点降为零：要积分 m√(2g(h − z))。",
        ),
        miss(
          (4 / 3) * m * Math.sqrt(GRAV) * h ** 1.5,
          "The speed at depth h − z below the top is √(2g(h − z)): keep the 2.",
          "离最高点 h − z 处的速率是 √(2g(h − z))：要保留 2。",
        ),
      ],
      reason: t(
        `$$J = \\frac{4}{3}m\\sqrt{2g}\\,h^{3/2} = \\frac{4}{3} \\times ${m} \\times \\sqrt{2 \\times 9.8} \\times ${h}^{3/2} = ${qv(value, "J·s")}.$$`,
        `$$J = \\frac{4}{3}m\\sqrt{2g}\\,h^{3/2} = \\frac{4}{3} \\times ${m} \\times \\sqrt{2 \\times 9.8} \\times ${h}^{3/2} = ${qv(value, "J·s")}。$$`,
      ),
      check: t(
        `From $J \\propto E^{3/2}$, $\\frac{\\partial J}{\\partial E} = \\frac{3J}{2E} = \\frac{3 \\times ${sh(value)}}{2 \\times ${sh(m * GRAV * h)}} = ${sh((3 * value) / (2 * m * GRAV * h))}\\ \\mathrm{s}$, which is the time between bounces, $2\\sqrt{\\frac{2h}{g}} = ${sh(2 * Math.sqrt((2 * h) / GRAV))}\\ \\mathrm{s}$. ✓`,
        `由 $J \\propto E^{3/2}$，$\\frac{\\partial J}{\\partial E} = \\frac{3J}{2E} = \\frac{3 \\times ${sh(value)}}{2 \\times ${sh(m * GRAV * h)}} = ${sh((3 * value) / (2 * m * GRAV * h))}\\ \\mathrm{s}$，正是两次弹跳之间的时间 $2\\sqrt{\\frac{2h}{g}} = ${sh(2 * Math.sqrt((2 * h) / GRAV))}\\ \\mathrm{s}$。✓`,
      ),
    };
  },
);

/** levelCases are a box's width in nm and a level number. */
const levelCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [0.5, 2],
  [2, 3],
  [0.3, 1],
  [1.5, 2],
  [0.8, 4],
  [0.2, 1],
  [3, 5],
  [0.6, 3],
  [1.2, 1],
  [0.4, 2],
  [2.5, 4],
];

const levelKP = quantityKP(
  "energy-levels-from-quantized-action",
  t("Energy levels from quantized action", "由量子化作用量求能级"),
  both(
    actionIntro,
    `The old quantum theory of Bohr and Sommerfeld kept only orbits whose action is a whole number of Planck's constants:

$$J = \\oint p\\,dq = nh.$$

For a particle in a box of width $L$, $J = 2Lp$, so $p = \\frac{nh}{2L}$ and

$$E_n = \\frac{p^{2}}{2m} = \\frac{n^{2}h^{2}}{8mL^{2}},$$

which is exactly what the Schrödinger equation gives for this case.

> **Watch out.** Use $h$, not $\\hbar$, with $\\oint p\\,dq$; and the round trip $2L$.`,
    `玻尔和索末菲的旧量子论只保留作用量为普朗克常量整数倍的轨道：

$$J = \\oint p\\,dq = nh。$$

对宽为 $L$ 的盒中粒子，$J = 2Lp$，所以 $p = \\frac{nh}{2L}$，

$$E_n = \\frac{p^{2}}{2m} = \\frac{n^{2}h^{2}}{8mL^{2}}，$$

这正好与薛定谔方程对此情形给出的结果相同。

> **注意。** 与 $\\oint p\\,dq$ 配合的是 $h$ 而不是 $\\hbar$；还要用往返路程 $2L$。`,
  ),
  levelCases,
  ([nm, n]) => {
    const len = nm * 1e-9;
    const value = (n * n * H_PLANCK * H_PLANCK) / (8 * M_ELECTRON * len * len) / EV;
    return {
      prompt: t(
        `An electron moves back and forth in a box $${nm}\\ \\mathrm{nm}$ wide. Setting its action $\\oint p\\,dq$ equal to $${n}h$, what is its energy, in eV? ($h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$, $1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$.)`,
        `电子在 $${nm}\\ \\mathrm{nm}$ 宽的盒中来回运动。令它的作用量 $\\oint p\\,dq$ 等于 $${n}h$，它的能量是多少 eV？（$h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$，$1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$。）`,
      ),
      answer: value,
      unit: "eV",
      mistakes: [
        miss(value * 4, "The cycle is a round trip, J = 2Lp, not Lp.", "一个周期是往返，J = 2Lp，不是 Lp。"),
        miss(value / (4 * Math.PI * Math.PI), "With J = ∮p dq the quantum is h, not ħ.", "用 J = ∮p dq 时量子是 h，不是 ħ。"),
        miss(value / n, "p is proportional to n, so the energy goes as n².", "p 正比于 n，所以能量按 n² 变化。"),
      ],
      reason: t(
        `$p = \\frac{${n}h}{2L} = \\frac{${n} \\times 6.626 \\times 10^{-34}}{2 \\times ${nm} \\times 10^{-9}} = ${sh((n * H_PLANCK) / (2 * len))}\\ \\mathrm{kg \\cdot m/s}$, so

$$E = \\frac{p^{2}}{2m} = ${sh(value * EV)}\\ \\mathrm{J} = ${qv(value, "eV")}.$$`,
        `$p = \\frac{${n}h}{2L} = \\frac{${n} \\times 6.626 \\times 10^{-34}}{2 \\times ${nm} \\times 10^{-9}} = ${sh((n * H_PLANCK) / (2 * len))}\\ \\mathrm{kg \\cdot m/s}$，所以

$$E = \\frac{p^{2}}{2m} = ${sh(value * EV)}\\ \\mathrm{J} = ${qv(value, "eV")}。$$`,
      ),
      check: t(
        `The lowest level in a $1\\ \\mathrm{nm}$ box is $0.376\\ \\mathrm{eV}$; this one is $n^{2} = ${n * n}$ times that, divided by $${nm}^{2}$: $${sh((0.376 * n * n) / (nm * nm))}\\ \\mathrm{eV}$. ✓`,
        `$1\\ \\mathrm{nm}$ 盒的最低能级为 $0.376\\ \\mathrm{eV}$；这一级是它的 $n^{2} = ${n * n}$ 倍再除以 $${nm}^{2}$：$${sh((0.376 * n * n) / (nm * nm))}\\ \\mathrm{eV}$。✓`,
      ),
    };
  },
);

/** actionAngleVariables teaches the action as the area of a phase-space orbit, the frequency from E(J) and the old quantum condition. */
export const actionAngleVariables: TopicDef = {
  id: "action-angle-variables",
  title: t("Action–Angle Variables", "作用量–角变量"),
  summary: t(
    "Find the action J = ∮p dq of a ball between walls and of a bouncing ball, get the frequency from ∂E/∂J, and quantize J = nh to find the energy levels of a particle in a box.",
    "求两墙之间小球和弹跳小球的作用量 J = ∮p dq，由 ∂E/∂J 得到频率，并令 J = nh 求盒中粒子的能级。",
  ),
  strand: "mechanics",
  prerequisites: ["adiabatic-invariants"],
  encompasses: [],
  intro: t(
    `For any motion that repeats, there is a best pair of canonical variables: an action that never changes and an angle that turns steadily. They strip a periodic motion down to its frequency.

They also bridge to quantum physics. Before the Schrödinger equation, Bohr and Sommerfeld found atomic energy levels by requiring the action to be a whole number of Planck's constants, and for simple systems the rule is exact.

In this lesson you find the action of a ball between walls and of a bouncing ball, and the energy levels of a particle in a box from quantized action.`,
    `对任何重复的运动，都有一对最好的正则变量：一个永不改变的作用量和一个均匀转动的角变量。它们把周期运动剥到只剩频率。

它们也是通向量子物理的桥梁。在薛定谔方程之前，玻尔和索末菲要求作用量等于普朗克常量的整数倍来求原子能级；对简单系统这条规则是精确的。

这节课求两墙之间小球和弹跳小球的作用量，并由量子化的作用量求盒中粒子的能级。`,
  ),
  knowledgePoints: [boxActionKP, bounceKP, levelKP],
};

// The double pendulum

const doubleIntro = t(
  `Two bobs hang one below the other on light rods of equal length $L$: the upper of mass $m_1$, the lower of mass $m_2$. For small angles $\\theta_1$, $\\theta_2$ from the vertical, the Lagrangian gives the mass and stiffness matrices

$$\\mathbf M = L^{2}\\begin{pmatrix} m_1 + m_2 & m_2 \\\\ m_2 & m_2 \\end{pmatrix}, \\qquad \\mathbf K = gL\\begin{pmatrix} m_1 + m_2 & 0 \\\\ 0 & m_2 \\end{pmatrix}.$$

Setting $\\det(\\mathbf K - \\omega^{2}\\mathbf M) = 0$ and writing $\\mu = \\frac{m_2}{m_1 + m_2}$,

$$\\omega^{2} = \\frac{g}{L\\left(1 \\pm \\sqrt{\\mu}\\right)}.$$

The $+$ sign is the slow mode, the $-$ sign the fast one.`,
  `两个摆球用等长 $L$ 的轻杆上下相连：上面的质量为 $m_1$，下面的为 $m_2$。对偏离竖直方向的小角度 $\\theta_1$、$\\theta_2$，拉格朗日量给出质量矩阵和刚度矩阵

$$\\mathbf M = L^{2}\\begin{pmatrix} m_1 + m_2 & m_2 \\\\ m_2 & m_2 \\end{pmatrix}, \\qquad \\mathbf K = gL\\begin{pmatrix} m_1 + m_2 & 0 \\\\ 0 & m_2 \\end{pmatrix}。$$

令 $\\det(\\mathbf K - \\omega^{2}\\mathbf M) = 0$，记 $\\mu = \\frac{m_2}{m_1 + m_2}$，

$$\\omega^{2} = \\frac{g}{L\\left(1 \\pm \\sqrt{\\mu}\\right)}。$$

取 $+$ 号的是慢模式，取 $-$ 号的是快模式。`,
);

/** doubleCases are the upper mass in kg, the lower mass in kg and the length of each rod in m. */
const doubleCases: readonly (readonly [number, number, number])[] = [
  [1, 1, 0.5],
  [2, 1, 1],
  [1, 2, 0.3],
  [3, 1, 0.8],
  [0.5, 0.5, 1.2],
  [1, 3, 0.6],
  [4, 1, 0.4],
  [2, 2, 2],
  [1, 0.5, 0.25],
  [0.2, 0.6, 1],
  [5, 2, 1.5],
  [1.5, 0.5, 0.7],
];

/** doubleModes works out a double pendulum's μ and the periods of its two modes. */
const doubleModes = (m1: number, m2: number, len: number) => {
  const mu = m2 / (m1 + m2);
  const r = Math.sqrt(mu);
  const slow = 2 * Math.PI * Math.sqrt((len * (1 + r)) / GRAV);
  const fast = 2 * Math.PI * Math.sqrt((len * (1 - r)) / GRAV);
  return { mu, r, slow, fast };
};

const slowModeKP = quantityKP(
  "slow-mode-of-a-double-pendulum",
  t("The slow mode of a double pendulum", "双摆的慢模式"),
  both(
    doubleIntro,
    `In the slow mode the two rods swing the **same** way, the lower further out. Its period is

$$T_{\\mathrm{slow}} = 2\\pi\\sqrt{\\frac{L(1 + \\sqrt{\\mu})}{g}},$$

longer than a single pendulum of length $L$ but shorter than one of length $2L$.

> **Watch out.** It is $\\sqrt{\\mu}$, the square root of the lower mass's share, and $\\mu$ uses the **total** mass.`,
    `在慢模式中两根杆向**同一**方向摆，下面的摆得更远。它的周期为

$$T_{\\mathrm{slow}} = 2\\pi\\sqrt{\\frac{L(1 + \\sqrt{\\mu})}{g}}，$$

比长为 $L$ 的单摆长，但比长为 $2L$ 的单摆短。

> **注意。** 是 $\\sqrt{\\mu}$，即下面质量所占份额的平方根；$\\mu$ 用的是**总**质量。`,
  ),
  doubleCases,
  ([m1, m2, len]) => {
    const { mu, r, slow } = doubleModes(m1, m2, len);
    return {
      prompt: t(
        `A double pendulum has two light rods each $${len}\\ \\mathrm{m}$ long, with $${m1}\\ \\mathrm{kg}$ at the joint and $${m2}\\ \\mathrm{kg}$ at the bottom. What is the period of its slower normal mode of small oscillation? (${gTex}.)`,
        `一个双摆由两根各长 $${len}\\ \\mathrm{m}$ 的轻杆组成，关节处有 $${m1}\\ \\mathrm{kg}$，底端有 $${m2}\\ \\mathrm{kg}$。它较慢的小振动简正模式的周期是多少？（${gTex}。）`,
      ),
      answer: slow,
      unit: "s",
      mistakes: [
        miss(
          2 * Math.PI * Math.sqrt(len / GRAV),
          "The two rods together swing more slowly than one rod of length L.",
          "两根杆一起摆，比一根长 L 的杆慢。",
        ),
        miss(
          2 * Math.PI * Math.sqrt((2 * len) / GRAV),
          "The double pendulum is not a rigid rod of length 2L; the joint bends.",
          "双摆不是长 2L 的刚性杆；关节会弯。",
        ),
        miss(
          2 * Math.PI * Math.sqrt((len * (1 + mu)) / GRAV),
          "The factor is 1 + √μ, the square root of the mass share.",
          "因子是 1 + √μ，要对质量份额开方。",
        ),
        miss(
          2 * Math.PI * Math.sqrt((len * (1 + Math.sqrt(m2 / m1))) / GRAV),
          "μ = m₂/(m₁ + m₂), with the total mass below.",
          "μ = m₂/(m₁ + m₂)，分母是总质量。",
        ),
      ],
      reason: t(
        `$\\mu = \\frac{${m2}}{${m1 + m2}} = ${sh(mu, 4)}$ and $\\sqrt{\\mu} = ${sh(r, 4)}$, so

$$T_{\\mathrm{slow}} = 2\\pi\\sqrt{\\frac{${len} \\times ${sh(1 + r, 4)}}{9.8}} = ${qv(slow, "s")}.$$`,
        `$\\mu = \\frac{${m2}}{${m1 + m2}} = ${sh(mu, 4)}$，$\\sqrt{\\mu} = ${sh(r, 4)}$，所以

$$T_{\\mathrm{slow}} = 2\\pi\\sqrt{\\frac{${len} \\times ${sh(1 + r, 4)}}{9.8}} = ${qv(slow, "s")}。$$`,
      ),
      check: t(
        `It lies between the single pendulums of length $L$ and $2L$, $${sh(2 * Math.PI * Math.sqrt(len / GRAV))}$ and $${sh(2 * Math.PI * Math.sqrt((2 * len) / GRAV))}\\ \\mathrm{s}$. ✓`,
        `它介于长 $L$ 和 $2L$ 的单摆周期 $${sh(2 * Math.PI * Math.sqrt(len / GRAV))}$ 与 $${sh(2 * Math.PI * Math.sqrt((2 * len) / GRAV))}\\ \\mathrm{s}$ 之间。✓`,
      ),
    };
  },
);

const fastModeKP = quantityKP(
  "fast-mode-of-a-double-pendulum",
  t("The fast mode of a double pendulum", "双摆的快模式"),
  both(
    doubleIntro,
    `In the fast mode the rods swing **opposite** ways, the joint going one way while the lower bob goes the other. Its period is

$$T_{\\mathrm{fast}} = 2\\pi\\sqrt{\\frac{L(1 - \\sqrt{\\mu})}{g}},$$

shorter than a single pendulum's. A light lower bob, small $\\mu$, brings both modes towards $2\\pi\\sqrt{\\frac{L}{g}}$.

> **Watch out.** The minus sign belongs to the fast mode: it makes the period shorter.`,
    `在快模式中两根杆向**相反**方向摆，关节向一边时下面的摆球向另一边。它的周期为

$$T_{\\mathrm{fast}} = 2\\pi\\sqrt{\\frac{L(1 - \\sqrt{\\mu})}{g}}，$$

比单摆短。下面的摆球很轻即 $\\mu$ 很小时，两个模式都趋于 $2\\pi\\sqrt{\\frac{L}{g}}$。

> **注意。** 负号属于快模式：它使周期变短。`,
  ),
  doubleCases,
  ([m1, m2, len]) => {
    const { mu, r, slow, fast } = doubleModes(m1, m2, len);
    return {
      prompt: t(
        `A double pendulum has two light rods each $${len}\\ \\mathrm{m}$ long, with $${m1}\\ \\mathrm{kg}$ at the joint and $${m2}\\ \\mathrm{kg}$ at the bottom. What is the period of its faster normal mode of small oscillation? (${gTex}.)`,
        `一个双摆由两根各长 $${len}\\ \\mathrm{m}$ 的轻杆组成，关节处有 $${m1}\\ \\mathrm{kg}$，底端有 $${m2}\\ \\mathrm{kg}$。它较快的小振动简正模式的周期是多少？（${gTex}。）`,
      ),
      answer: fast,
      unit: "s",
      mistakes: [
        miss(slow, "That is the slow mode, with 1 + √μ.", "这是慢模式，用的是 1 + √μ。"),
        miss(
          2 * Math.PI * Math.sqrt(len / GRAV),
          "The fast mode is quicker than a single pendulum of length L.",
          "快模式比长 L 的单摆更快。",
        ),
        miss(
          2 * Math.PI * Math.sqrt((len * (1 - mu)) / GRAV),
          "The factor is 1 − √μ, the square root of the mass share.",
          "因子是 1 − √μ，要对质量份额开方。",
        ),
      ],
      reason: t(
        `$\\mu = \\frac{${m2}}{${m1 + m2}} = ${sh(mu, 4)}$ and $\\sqrt{\\mu} = ${sh(r, 4)}$, so

$$T_{\\mathrm{fast}} = 2\\pi\\sqrt{\\frac{${len} \\times ${sh(1 - r, 4)}}{9.8}} = ${qv(fast, "s")}.$$`,
        `$\\mu = \\frac{${m2}}{${m1 + m2}} = ${sh(mu, 4)}$，$\\sqrt{\\mu} = ${sh(r, 4)}$，所以

$$T_{\\mathrm{fast}} = 2\\pi\\sqrt{\\frac{${len} \\times ${sh(1 - r, 4)}}{9.8}} = ${qv(fast, "s")}。$$`,
      ),
      check: t(
        `The two periods satisfy $\\frac{1}{T_{\\mathrm{slow}}^{2}} + \\frac{1}{T_{\\mathrm{fast}}^{2}} = \\frac{2g}{4\\pi^{2}L(1 - \\mu)}$: here both sides are $${sh(1 / (slow * slow) + 1 / (fast * fast), 4)}\\ \\mathrm{s^{-2}}$. ✓`,
        `两个周期满足 $\\frac{1}{T_{\\mathrm{slow}}^{2}} + \\frac{1}{T_{\\mathrm{fast}}^{2}} = \\frac{2g}{4\\pi^{2}L(1 - \\mu)}$：这里两边都是 $${sh(1 / (slow * slow) + 1 / (fast * fast), 4)}\\ \\mathrm{s^{-2}}$。✓`,
      ),
    };
  },
);

const doubleRatioKP = quantityKP(
  "shape-of-the-slow-mode-of-a-double-pendulum",
  t("The shape of the slow mode of a double pendulum", "双摆慢模式的形状"),
  both(
    doubleIntro,
    `Put $\\omega^{2}$ back into the first row of $(\\mathbf K - \\omega^{2}\\mathbf M)\\vec\\theta = 0$. With $\\lambda = \\frac{\\omega^{2}L}{g} = \\frac{1}{1 \\pm \\sqrt{\\mu}}$ it gives $(m_1 + m_2)(1 - \\lambda)\\theta_1 = m_2\\lambda\\theta_2$, so

$$\\frac{\\theta_2}{\\theta_1} = \\pm\\frac{1}{\\sqrt{\\mu}}.$$

In the slow mode the lower rod swings $\\frac{1}{\\sqrt{\\mu}}$ times as far as the upper, the same way; in the fast mode $\\frac{1}{\\sqrt{\\mu}}$ times as far, the other way. For equal masses the ratio is $\\sqrt{2}$.

> **Watch out.** The ratio is of **angles**, each rod's from the vertical; it is $\\frac{1}{\\sqrt{\\mu}}$, more than $1$.`,
    `把 $\\omega^{2}$ 代回 $(\\mathbf K - \\omega^{2}\\mathbf M)\\vec\\theta = 0$ 的第一行。记 $\\lambda = \\frac{\\omega^{2}L}{g} = \\frac{1}{1 \\pm \\sqrt{\\mu}}$，得 $(m_1 + m_2)(1 - \\lambda)\\theta_1 = m_2\\lambda\\theta_2$，所以

$$\\frac{\\theta_2}{\\theta_1} = \\pm\\frac{1}{\\sqrt{\\mu}}。$$

慢模式中下面的杆摆角是上面的 $\\frac{1}{\\sqrt{\\mu}}$ 倍，方向相同；快模式中也是 $\\frac{1}{\\sqrt{\\mu}}$ 倍，方向相反。等质量时比值为 $\\sqrt{2}$。

> **注意。** 比的是**角度**，各杆偏离竖直方向的角；它是 $\\frac{1}{\\sqrt{\\mu}}$，大于 $1$。`,
  ),
  doubleCases,
  ([m1, m2, len]) => {
    const { mu, r } = doubleModes(m1, m2, len);
    const value = 1 / r;
    return {
      prompt: t(
        `A double pendulum has two light rods each $${len}\\ \\mathrm{m}$ long, with $${m1}\\ \\mathrm{kg}$ at the joint and $${m2}\\ \\mathrm{kg}$ at the bottom. In its slower normal mode, what is the ratio $\\theta_2/\\theta_1$ of the lower rod's angle from the vertical to the upper rod's?`,
        `一个双摆由两根各长 $${len}\\ \\mathrm{m}$ 的轻杆组成，关节处有 $${m1}\\ \\mathrm{kg}$，底端有 $${m2}\\ \\mathrm{kg}$。在它较慢的简正模式中，下杆与竖直方向的夹角和上杆的之比 $\\theta_2/\\theta_1$ 是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(r, "The lower rod swings further: the ratio is 1/√μ, not √μ.", "下杆摆得更远：比值是 1/√μ，不是 √μ。"),
        miss(1 / mu, "Take the square root: 1/√μ.", "要开方：1/√μ。"),
        miss(1, "The rods do not swing as one: the lower one goes further.", "两杆不是一起摆的：下杆摆得更远。"),
      ],
      reason: t(
        `$\\mu = \\frac{${m2}}{${m1 + m2}} = ${sh(mu, 4)}$, so

$$\\frac{\\theta_2}{\\theta_1} = \\frac{1}{\\sqrt{\\mu}} = \\frac{1}{${sh(r, 4)}} = ${qv(value, "")}.$$`,
        `$\\mu = \\frac{${m2}}{${m1 + m2}} = ${sh(mu, 4)}$，所以

$$\\frac{\\theta_2}{\\theta_1} = \\frac{1}{\\sqrt{\\mu}} = \\frac{1}{${sh(r, 4)}} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `With $\\lambda = \\frac{1}{1 + \\sqrt{\\mu}} = ${sh(1 / (1 + r), 4)}$, the first row gives $\\frac{(m_1 + m_2)(1 - \\lambda)}{m_2\\lambda} = \\frac{${m1 + m2} \\times ${sh(1 - 1 / (1 + r), 4)}}{${m2} \\times ${sh(1 / (1 + r), 4)}} = ${sh(((m1 + m2) * (1 - 1 / (1 + r))) / (m2 / (1 + r)))}$. ✓`,
        `取 $\\lambda = \\frac{1}{1 + \\sqrt{\\mu}} = ${sh(1 / (1 + r), 4)}$，第一行给出 $\\frac{(m_1 + m_2)(1 - \\lambda)}{m_2\\lambda} = \\frac{${m1 + m2} \\times ${sh(1 - 1 / (1 + r), 4)}}{${m2} \\times ${sh(1 / (1 + r), 4)}} = ${sh(((m1 + m2) * (1 - 1 / (1 + r))) / (m2 / (1 + r)))}$。✓`,
      ),
    };
  },
);

/** theDoublePendulum teaches the two normal modes of a double pendulum with unequal masses. */
export const theDoublePendulum: TopicDef = {
  id: "the-double-pendulum",
  title: t("The Double Pendulum", "双摆"),
  summary: t(
    "Find the normal modes of a double pendulum from its mass and stiffness matrices: the periods 2π√(L(1 ± √μ)/g) of the slow and fast modes and the ratio 1/√μ of the angles in the slow mode.",
    "由质量矩阵和刚度矩阵求双摆的简正模式：慢模式和快模式的周期 2π√(L(1 ± √μ)/g)，以及慢模式中两角之比 1/√μ。",
  ),
  strand: "mechanics",
  prerequisites: ["small-oscillations-about-equilibrium"],
  encompasses: [],
  intro: t(
    `Hang a second pendulum from the bob of the first and the swinging becomes a tangle. Swung hard, the double pendulum is the textbook example of chaos; swung gently, it is two simple motions added together.

Those are its normal modes. Unlike coupled pendulums side by side, the double pendulum's coupling sits in the kinetic energy, so the mass matrix is not diagonal and the method has to handle it.

In this lesson you find the periods of the slow and fast modes and the shape of the slow one.`,
    `在第一个摆的摆球下再挂一个摆，摆动就纠缠起来。用力摆时，双摆是混沌的经典例子；轻轻摆时，它是两种简单运动的叠加。

这两种运动就是它的简正模式。与并排的耦合摆不同，双摆的耦合在动能里，所以质量矩阵不是对角的，方法必须处理这一点。

这节课求慢模式和快模式的周期，以及慢模式的形状。`,
  ),
  knowledgePoints: [slowModeKP, fastModeKP, doubleRatioKP],
};

// Hyperbolic orbits and flybys

const flybyIntro = t(
  `A spacecraft passing a planet with more than escape energy follows a **hyperbola** about it. Far away it moves at the **hyperbolic excess speed** $v_\\infty$; at closest approach, distance $r_p$ from the planet's centre, energy conservation gives

$$v_p^{2} = v_\\infty^{2} + \\frac{2GM}{r_p}.$$

The orbit's eccentricity is

$$e = 1 + \\frac{r_pv_\\infty^{2}}{GM} > 1,$$

and the planet turns the spacecraft's path through an angle $\\delta$ with $\\sin\\frac{\\delta}{2} = \\frac{1}{e}$. In the planet's frame the speed is unchanged; in the Sun's frame the turn adds or removes speed: a **gravity assist**.`,
  `以超过逃逸能量的能量经过行星的航天器，绕它走一条**双曲线**。在远处它以**双曲剩余速度** $v_\\infty$ 运动；在离行星中心 $r_p$ 的最近点，能量守恒给出

$$v_p^{2} = v_\\infty^{2} + \\frac{2GM}{r_p}。$$

轨道的偏心率为

$$e = 1 + \\frac{r_pv_\\infty^{2}}{GM} > 1，$$

行星使航天器的路径转过角 $\\delta$，$\\sin\\frac{\\delta}{2} = \\frac{1}{e}$。在行星参考系中速率不变；在太阳参考系中，这一转弯增加或减少速度：这就是**引力弹弓**。`,
);

/** flybyCases are a planet's names in English and Chinese, its GM in m³/s², the closest approach in km and the excess speed in km/s. */
const flybyCases: readonly (readonly [string, string, number, number, number])[] = [
  ["Earth", "地球", 3.986e14, 7000, 5],
  ["Jupiter", "木星", 1.267e17, 200000, 6],
  ["Venus", "金星", 3.249e14, 6500, 4],
  ["Mars", "火星", 4.283e13, 4000, 3],
  ["Saturn", "土星", 3.793e16, 100000, 8],
  ["Earth", "地球", 3.986e14, 10000, 9],
  ["Jupiter", "木星", 1.267e17, 500000, 10],
  ["Venus", "金星", 3.249e14, 8000, 7],
  ["Mars", "火星", 4.283e13, 6000, 2],
  ["Saturn", "土星", 3.793e16, 300000, 5],
  ["Earth", "地球", 3.986e14, 6800, 12],
  ["Neptune", "海王星", 6.837e15, 30000, 4],
];

/** flybyPrompt states a flyby in both locales. */
const flybyPrompt = (en: string, zh: string, gm: number, rp: number, vinf: number, qen: string, qzh: string): Text =>
  t(
    `A spacecraft approaches ${en} ($GM = ${sh(gm, 4)}\\ \\mathrm{m^3/s^2}$) at $${vinf}\\ \\mathrm{km/s}$ relative to the planet, from far away, and passes $${rp}\\ \\mathrm{km}$ from its centre at closest approach. ${qen}`,
    `航天器从远处以相对${zh}（$GM = ${sh(gm, 4)}\\ \\mathrm{m^3/s^2}$）$${vinf}\\ \\mathrm{km/s}$ 的速度飞近，最近时离行星中心 $${rp}\\ \\mathrm{km}$。${qzh}`,
  );

/** flyby works out a flyby in SI units: the escape term at closest approach, the speed there and the eccentricity. */
const flyby = (gm: number, rpKm: number, vKm: number) => {
  const rp = rpKm * 1e3;
  const v = vKm * 1e3;
  const esc2 = (2 * gm) / rp;
  const vp = Math.sqrt(v * v + esc2);
  const e = 1 + (rp * v * v) / gm;
  return { rp, v, esc2, vp, e };
};

const periapsisKP = quantityKP(
  "speed-at-closest-approach-in-a-flyby",
  t("The speed at closest approach in a flyby", "飞掠时最近点的速度"),
  both(
    flybyIntro,
    `The speed at closest approach comes from energy alone:

$$v_p = \\sqrt{v_\\infty^{2} + v_{\\mathrm{esc}}^{2}}, \\qquad v_{\\mathrm{esc}}^{2} = \\frac{2GM}{r_p}.$$

> **Watch out.** Add the **squares**, not the speeds. And put $r_p$ in metres, measured from the planet's **centre**.`,
    `最近点的速度只由能量决定：

$$v_p = \\sqrt{v_\\infty^{2} + v_{\\mathrm{esc}}^{2}}, \\qquad v_{\\mathrm{esc}}^{2} = \\frac{2GM}{r_p}。$$

> **注意。** 要把**平方**相加，而不是把速度相加。$r_p$ 用米，从行星**中心**量起。`,
  ),
  flybyCases,
  ([en, zh, gm, rpKm, vKm]) => {
    const { rp, v, esc2, vp } = flyby(gm, rpKm, vKm);
    const value = vp / 1e3;
    return {
      prompt: flybyPrompt(en, zh, gm, rpKm, vKm, "How fast is it moving at closest approach?", "它在最近点的速度多大？"),
      answer: value,
      unit: "km/s",
      mistakes: [
        miss(
          (v + Math.sqrt(esc2)) / 1e3,
          "Energies add, so add the squares of the speeds, not the speeds.",
          "相加的是能量，所以要把速度的平方相加，而不是速度。",
        ),
        miss(
          Math.sqrt(esc2) / 1e3,
          "Escape speed is for arriving from rest; add the excess speed's square.",
          "逃逸速度对应从静止落来；要加上剩余速度的平方。",
        ),
        miss(Math.sqrt(v * v + gm / rp) / 1e3, "The energy term is 2GM/r_p, from ½v² − GM/r.", "能量项是 2GM/r_p，来自 ½v² − GM/r。"),
      ],
      reason: t(
        `$\\frac{2GM}{r_p} = \\frac{2 \\times ${sh(gm, 4)}}{${sh(rp)}} = ${sh(esc2)}\\ \\mathrm{m^2/s^2}$ and $v_\\infty^{2} = ${sh(v * v)}\\ \\mathrm{m^2/s^2}$, so

$$v_p = \\sqrt{${sh(v * v)} + ${sh(esc2)}} = ${sh(vp)}\\ \\mathrm{m/s} = ${qv(value, "km/s")}.$$`,
        `$\\frac{2GM}{r_p} = \\frac{2 \\times ${sh(gm, 4)}}{${sh(rp)}} = ${sh(esc2)}\\ \\mathrm{m^2/s^2}$，$v_\\infty^{2} = ${sh(v * v)}\\ \\mathrm{m^2/s^2}$，所以

$$v_p = \\sqrt{${sh(v * v)} + ${sh(esc2)}} = ${sh(vp)}\\ \\mathrm{m/s} = ${qv(value, "km/s")}。$$`,
      ),
      check: t(
        `It exceeds both the excess speed, $${vKm}\\ \\mathrm{km/s}$, and the escape speed there, $${sh(Math.sqrt(esc2) / 1e3)}\\ \\mathrm{km/s}$, as it must on a hyperbola. ✓`,
        `它既大于剩余速度 $${vKm}\\ \\mathrm{km/s}$，也大于该处的逃逸速度 $${sh(Math.sqrt(esc2) / 1e3)}\\ \\mathrm{km/s}$，双曲线轨道理应如此。✓`,
      ),
    };
  },
);

const eccentricityKP = quantityKP(
  "eccentricity-of-a-flyby",
  t("The eccentricity of a flyby", "飞掠轨道的偏心率"),
  both(
    flybyIntro,
    `At closest approach $r_p = a(e - 1)$, with the hyperbola's semi-axis $a = \\frac{GM}{v_\\infty^{2}}$ from the energy $\\frac{1}{2}v_\\infty^{2} = \\frac{GM}{2a}$. So

$$e = 1 + \\frac{r_p}{a} = 1 + \\frac{r_pv_\\infty^{2}}{GM}.$$

A slow, close pass gives $e$ near $1$, nearly a parabola that swings right round; a fast, distant one gives a large $e$, a path barely bent.

> **Watch out.** The $1$ is part of it: every hyperbola has $e > 1$.`,
    `在最近点 $r_p = a(e - 1)$，双曲线的半轴 $a = \\frac{GM}{v_\\infty^{2}}$ 来自能量 $\\frac{1}{2}v_\\infty^{2} = \\frac{GM}{2a}$。所以

$$e = 1 + \\frac{r_p}{a} = 1 + \\frac{r_pv_\\infty^{2}}{GM}。$$

慢速近距离飞过时 $e$ 接近 $1$，近似抛物线，几乎绕一整圈；快速远距离飞过时 $e$ 很大，路径几乎不弯。

> **注意。** 不要漏掉 $1$：每条双曲线都有 $e > 1$。`,
  ),
  flybyCases,
  ([en, zh, gm, rpKm, vKm]) => {
    const { rp, v, e } = flyby(gm, rpKm, vKm);
    return {
      prompt: flybyPrompt(en, zh, gm, rpKm, vKm, "What is the eccentricity of its path about the planet?", "它绕行星的路径偏心率是多少？"),
      answer: e,
      unit: "",
      mistakes: [
        miss((rp * v * v) / gm, "That is r_p/a; the eccentricity is 1 + r_p/a.", "这是 r_p/a；偏心率是 1 + r_p/a。"),
        miss(
          1 + (rp * v * v) / (2 * gm),
          "a = GM/v∞², from ½v∞² = GM/(2a): no extra factor 2.",
          "a = GM/v∞²，由 ½v∞² = GM/(2a) 得出：没有额外的因子 2。",
        ),
        miss(
          1 + (rpKm * vKm * vKm) / gm,
          "Put r_p in m and v∞ in m/s to match GM in m³/s².",
          "r_p 用 m、v∞ 用 m/s，才能与以 m³/s² 计的 GM 匹配。",
        ),
      ],
      reason: t(
        `$$e = 1 + \\frac{r_pv_\\infty^{2}}{GM} = 1 + \\frac{${sh(rp)} \\times (${sh(v)})^{2}}{${sh(gm, 4)}} = ${qv(e, "")}.$$`,
        `$$e = 1 + \\frac{r_pv_\\infty^{2}}{GM} = 1 + \\frac{${sh(rp)} \\times (${sh(v)})^{2}}{${sh(gm, 4)}} = ${qv(e, "")}。$$`,
      ),
      check: t(
        `Angular momentum agrees: $r_pv_p = ${sh(rp * Math.sqrt(v * v + (2 * gm) / rp))}\\ \\mathrm{m^2/s}$, and $\\sqrt{GMa(e^{2} - 1)}$ with $a = ${sh(gm / (v * v))}\\ \\mathrm{m}$ gives $${sh(Math.sqrt(((gm * gm) / (v * v)) * (e * e - 1)))}\\ \\mathrm{m^2/s}$. ✓`,
        `角动量吻合：$r_pv_p = ${sh(rp * Math.sqrt(v * v + (2 * gm) / rp))}\\ \\mathrm{m^2/s}$，而 $\\sqrt{GMa(e^{2} - 1)}$ 取 $a = ${sh(gm / (v * v))}\\ \\mathrm{m}$ 得 $${sh(Math.sqrt(((gm * gm) / (v * v)) * (e * e - 1)))}\\ \\mathrm{m^2/s}$。✓`,
      ),
    };
  },
);

const turnKP = quantityKP(
  "turning-angle-of-a-flyby",
  t("The turning angle of a flyby", "飞掠的转向角"),
  both(
    flybyIntro,
    `The hyperbola's two asymptotes make angles $\\pm\\arccos\\left(-\\frac{1}{e}\\right)$ with the line to closest approach, so the path is turned through

$$\\delta = 2\\arcsin\\frac{1}{e}.$$

The turn rotates the velocity relative to the planet; added to the planet's own orbital velocity, that is how a flyby changes a spacecraft's speed about the Sun.

> **Watch out.** Double the angle: $\\arcsin\\frac{1}{e}$ is only half the turn.`,
    `双曲线的两条渐近线与最近点连线成 $\\pm\\arccos\\left(-\\frac{1}{e}\\right)$ 角，所以路径转过

$$\\delta = 2\\arcsin\\frac{1}{e}。$$

这一转弯旋转了相对行星的速度；把它加上行星自身的轨道速度，飞掠就改变了航天器绕太阳的速度。

> **注意。** 角度要加倍：$\\arcsin\\frac{1}{e}$ 只是转角的一半。`,
  ),
  flybyCases,
  ([en, zh, gm, rpKm, vKm]) => {
    const { e } = flyby(gm, rpKm, vKm);
    const half = Math.asin(1 / e);
    const value = deg(2 * half);
    return {
      prompt: flybyPrompt(
        en,
        zh,
        gm,
        rpKm,
        vKm,
        "Through what angle does the planet turn its direction of travel?",
        "行星使它的运动方向转过多大角度？",
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(deg(half), "arcsin(1/e) is half the turn; double it.", "arcsin(1/e) 是转角的一半；要加倍。"),
        miss(deg(2 * Math.acos(1 / e)), "sin(δ/2) = 1/e, not cos(δ/2).", "是 sin(δ/2) = 1/e，不是 cos(δ/2)。"),
        miss(
          180 - value,
          "δ is the angle between the incoming and outgoing directions, 2 arcsin(1/e).",
          "δ 是进入方向与离开方向之间的角，2 arcsin(1/e)。",
        ),
      ],
      reason: t(
        `$e = 1 + \\frac{r_pv_\\infty^{2}}{GM} = ${sh(e, 4)}$, so

$$\\delta = 2\\arcsin\\frac{1}{${sh(e, 4)}} = 2 \\times ${sh(deg(half), 4)}^{\\circ} = ${qv(value, "°")}.$$`,
        `$e = 1 + \\frac{r_pv_\\infty^{2}}{GM} = ${sh(e, 4)}$，所以

$$\\delta = 2\\arcsin\\frac{1}{${sh(e, 4)}} = 2 \\times ${sh(deg(half), 4)}^{\\circ} = ${qv(value, "°")}。$$`,
      ),
      check: t(
        `The turn is less than $180^{\\circ}$, as for any hyperbola, and the speed change it gives relative to the planet is $2v_\\infty\\sin\\frac{\\delta}{2} = \\frac{2v_\\infty}{e} = ${sh((2 * vKm) / e)}\\ \\mathrm{km/s}$. ✓`,
        `转角小于 $180^{\\circ}$，任何双曲线都是如此；它相对行星造成的速度变化为 $2v_\\infty\\sin\\frac{\\delta}{2} = \\frac{2v_\\infty}{e} = ${sh((2 * vKm) / e)}\\ \\mathrm{km/s}$。✓`,
      ),
    };
  },
);

/** hyperbolicOrbitsAndFlybys teaches unbound orbits: the speed at closest approach, the eccentricity and the turn of a flyby. */
export const hyperbolicOrbitsAndFlybys: TopicDef = {
  id: "hyperbolic-orbits-and-flybys",
  title: t("Hyperbolic Orbits and Flybys", "双曲线轨道与飞掠"),
  summary: t(
    "Treat a planetary flyby as a hyperbolic orbit: find the speed at closest approach √(v∞² + 2GM/r_p), the eccentricity 1 + r_p v∞²/GM and the turning angle 2 arcsin(1/e).",
    "把行星飞掠当作双曲线轨道：求最近点速度 √(v∞² + 2GM/r_p)、偏心率 1 + r_p v∞²/GM 和转向角 2 arcsin(1/e)。",
  ),
  strand: "mechanics",
  prerequisites: ["kepler-orbits"],
  encompasses: [],
  intro: t(
    `Comets on their first visit, meteoroids, and spacecraft swinging past planets all follow orbits that never close. With more than escape energy, the conic is a hyperbola.

Space missions live on them: Voyager and Cassini reached the outer planets by flying past one planet to be flung towards the next. The planet turns the spacecraft's path, and the turn, added to the planet's own motion, changes its speed about the Sun.

In this lesson you find the speed at closest approach, the eccentricity and the turning angle of a flyby.`,
    `初次造访的彗星、流星体以及掠过行星的航天器，走的都是永不闭合的轨道。能量超过逃逸能量时，这条圆锥曲线是双曲线。

航天任务正依赖它们：旅行者号和卡西尼号靠飞掠一颗行星被甩向下一颗，才到达外行星。行星使航天器的路径转弯，这一转弯加上行星自身的运动，改变了它绕太阳的速度。

这节课求飞掠时最近点的速度、偏心率和转向角。`,
  ),
  knowledgePoints: [periapsisKP, eccentricityKP, turnKP],
};

// Inertial oscillations and the geostrophic wind

/** OMEGA_EARTH is the Earth's rate of rotation in rad/s, and RHO_AIR the density of air in kg/m³. */
const OMEGA_EARTH = 7.29e-5;
const RHO_AIR = 1.2;

const coriolisIntro = t(
  `On the rotating Earth a body moving horizontally at latitude $\\lambda$ feels a horizontal Coriolis acceleration $fv$ at right angles to its velocity, to the right in the northern hemisphere, with the **Coriolis parameter**

$$f = 2\\Omega\\sin\\lambda, \\qquad \\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}.$$

Only the vertical part of $\\vec\\Omega$, $\\Omega\\sin\\lambda$, turns horizontal motion, which is why the effect vanishes at the equator and is strongest at the poles.`,
  `在转动的地球上，纬度 $\\lambda$ 处水平运动的物体受到垂直于其速度的水平科里奥利加速度 $fv$，北半球向右，其中**科里奥利参数**为

$$f = 2\\Omega\\sin\\lambda, \\qquad \\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}。$$

只有 $\\vec\\Omega$ 的竖直分量 $\\Omega\\sin\\lambda$ 使水平运动转弯，所以这一效应在赤道为零、在两极最强。`,
);

/** inertialCases are a latitude in degrees, a speed in m/s, a pressure difference in hPa and the distance it acts across in km. */
const inertialCases: readonly (readonly [number, number, number, number])[] = [
  [45, 0.2, 4, 300],
  [30, 0.1, 2, 100],
  [60, 0.5, 8, 500],
  [20, 0.05, 3, 200],
  [50, 0.3, 5, 400],
  [35, 0.15, 6, 250],
  [70, 0.4, 10, 600],
  [40, 0.25, 4, 150],
  [55, 0.1, 2, 200],
  [25, 0.2, 3, 300],
  [65, 0.08, 7, 350],
  [15, 0.12, 2, 400],
];

const inertialPeriodKP = quantityKP(
  "period-of-an-inertial-circle",
  t("The period of an inertial circle", "惯性圆周运动的周期"),
  both(
    coriolisIntro,
    `Water set moving and then left alone, with no pressure gradient or friction, is turned steadily by the Coriolis force alone. It goes round an **inertial circle** at angular rate $f$, so the period is

$$T = \\frac{2\\pi}{f} = \\frac{\\pi}{\\Omega\\sin\\lambda},$$

half a **pendulum day**. Ocean currents show these oscillations after storms.

> **Watch out.** The Coriolis parameter is $2\\Omega\\sin\\lambda$: the period is half that of a Foucault pendulum, $\\frac{2\\pi}{\\Omega\\sin\\lambda}$.`,
    `被推动后不再受压强梯度和摩擦的水，只被科里奥利力稳定地转向。它以角速度 $f$ 绕**惯性圆**运动，所以周期为

$$T = \\frac{2\\pi}{f} = \\frac{\\pi}{\\Omega\\sin\\lambda}，$$

是**摆日**的一半。风暴过后，洋流中会出现这种振荡。

> **注意。** 科里奥利参数是 $2\\Omega\\sin\\lambda$：周期是傅科摆 $\\frac{2\\pi}{\\Omega\\sin\\lambda}$ 的一半。`,
  ),
  inertialCases,
  ([lat]) => {
    const f = 2 * OMEGA_EARTH * Math.sin(lat * DEG);
    const value = (2 * Math.PI) / f / 3600;
    return {
      prompt: t(
        `After a storm passes, the surface water of the ocean at latitude $${lat}^{\\circ}\\ \\mathrm{N}$ keeps moving with no other force than the Coriolis force. What is the period of the circles it goes round, in hours? ($\\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.)`,
        `风暴过后，北纬 $${lat}^{\\circ}$ 处的海洋表层水在只受科里奥利力的情况下继续运动。它绕圈的周期是多少小时？（$\\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。）`,
      ),
      answer: value,
      unit: "h",
      mistakes: [
        miss(
          2 * value,
          "The Coriolis parameter is 2Ω sinλ: the period is half a pendulum day.",
          "科里奥利参数是 2Ω sinλ：周期是摆日的一半。",
        ),
        miss(
          Math.PI / OMEGA_EARTH / 3600,
          "Only the vertical part of the rotation, Ω sinλ, turns horizontal motion.",
          "只有转动的竖直分量 Ω sinλ 使水平运动转弯。",
        ),
        miss(
          (2 * Math.PI) / (2 * OMEGA_EARTH * Math.cos(lat * DEG)) / 3600,
          "Use sinλ: the effect vanishes at the equator.",
          "要用 sinλ：这一效应在赤道为零。",
        ),
      ],
      reason: t(
        `$f = 2\\Omega\\sin${lat}^{\\circ} = ${sh(f)}\\ \\mathrm{rad/s}$, so

$$T = \\frac{2\\pi}{f} = ${sh(value * 3600)}\\ \\mathrm{s} = ${qv(value, "h")}.$$`,
        `$f = 2\\Omega\\sin${lat}^{\\circ} = ${sh(f)}\\ \\mathrm{rad/s}$，所以

$$T = \\frac{2\\pi}{f} = ${sh(value * 3600)}\\ \\mathrm{s} = ${qv(value, "h")}。$$`,
      ),
      check: t(
        `At the pole it would be $\\frac{\\pi}{\\Omega} = 11.97\\ \\mathrm{h}$, half a day; at $${lat}^{\\circ}$ it is longer by $\\frac{1}{\\sin${lat}^{\\circ}} = ${sh(1 / Math.sin(lat * DEG))}$. ✓`,
        `在极点它是 $\\frac{\\pi}{\\Omega} = 11.97\\ \\mathrm{h}$，半天；在 $${lat}^{\\circ}$ 处长 $\\frac{1}{\\sin${lat}^{\\circ}} = ${sh(1 / Math.sin(lat * DEG))}$ 倍。✓`,
      ),
    };
  },
);

const inertialRadiusKP = quantityKP(
  "radius-of-an-inertial-circle",
  t("The radius of an inertial circle", "惯性圆的半径"),
  both(
    coriolisIntro,
    `On an inertial circle the Coriolis acceleration $fv$ supplies the centripetal acceleration $\\frac{v^{2}}{r}$:

$$r = \\frac{v}{f} = \\frac{v}{2\\Omega\\sin\\lambda}.$$

Because $f$ is so small, even slow currents trace circles kilometres across.

> **Watch out.** Divide by $f = 2\\Omega\\sin\\lambda$, with the 2.`,
    `在惯性圆上，科里奥利加速度 $fv$ 提供向心加速度 $\\frac{v^{2}}{r}$：

$$r = \\frac{v}{f} = \\frac{v}{2\\Omega\\sin\\lambda}。$$

由于 $f$ 很小，即使很慢的海流也画出几千米宽的圆。

> **注意。** 要除以带 2 的 $f = 2\\Omega\\sin\\lambda$。`,
  ),
  inertialCases,
  ([lat, v]) => {
    const f = 2 * OMEGA_EARTH * Math.sin(lat * DEG);
    const value = v / f / 1000;
    return {
      prompt: t(
        `Surface water at latitude $${lat}^{\\circ}\\ \\mathrm{N}$ moves at $${v}\\ \\mathrm{m/s}$ with no force on it but the Coriolis force. What is the radius of the circle it goes round, in km? ($\\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.)`,
        `北纬 $${lat}^{\\circ}$ 处的表层海水以 $${v}\\ \\mathrm{m/s}$ 运动，除科里奥利力外不受其他力。它绕圈的半径是多少 km？（$\\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。）`,
      ),
      answer: value,
      unit: "km",
      mistakes: [
        miss(2 * value, "f = 2Ω sinλ, with the 2.", "f = 2Ω sinλ，要带 2。"),
        miss(
          v / (2 * OMEGA_EARTH) / 1000,
          "Only Ω sinλ turns horizontal motion: f = 2Ω sinλ.",
          "只有 Ω sinλ 使水平运动转弯：f = 2Ω sinλ。",
        ),
        miss(v / f, "That is in metres; divide by 1000 for km.", "这是以米为单位的，换成 km 要除以 1000。"),
      ],
      reason: t(
        `$f = 2\\Omega\\sin${lat}^{\\circ} = ${sh(f)}\\ \\mathrm{rad/s}$, so

$$r = \\frac{v}{f} = \\frac{${v}}{${sh(f)}} = ${sh(value * 1000)}\\ \\mathrm{m} = ${qv(value, "km")}.$$`,
        `$f = 2\\Omega\\sin${lat}^{\\circ} = ${sh(f)}\\ \\mathrm{rad/s}$，所以

$$r = \\frac{v}{f} = \\frac{${v}}{${sh(f)}} = ${sh(value * 1000)}\\ \\mathrm{m} = ${qv(value, "km")}。$$`,
      ),
      check: t(
        `Going round at $${v}\\ \\mathrm{m/s}$, the circle's circumference $2\\pi r = ${sh(2 * Math.PI * value)}\\ \\mathrm{km}$ takes $${sh((2 * Math.PI * value * 1000) / v / 3600)}\\ \\mathrm{h}$, the period $\\frac{2\\pi}{f}$. ✓`,
        `以 $${v}\\ \\mathrm{m/s}$ 绕行，周长 $2\\pi r = ${sh(2 * Math.PI * value)}\\ \\mathrm{km}$ 需要 $${sh((2 * Math.PI * value * 1000) / v / 3600)}\\ \\mathrm{h}$，正是周期 $\\frac{2\\pi}{f}$。✓`,
      ),
    };
  },
);

const geostrophicKP = quantityKP(
  "geostrophic-wind-speed",
  t("The geostrophic wind speed", "地转风速"),
  both(
    coriolisIntro,
    `Away from the ground, large-scale winds settle into a balance between the pressure-gradient force and the Coriolis force. The wind then blows **along** the isobars, not across them, at the **geostrophic** speed

$$v = \\frac{1}{\\rho f}\\frac{\\Delta p}{\\Delta x},$$

with $\\rho \\approx 1.2\\ \\mathrm{kg/m^3}$ for air. That is why weather maps' winds circle round lows and highs.

> **Watch out.** $1\\ \\mathrm{hPa} = 100\\ \\mathrm{Pa}$, and the distance in metres.`,
    `离开地面后，大尺度的风会在压强梯度力与科里奥利力之间达到平衡。风于是**沿着**等压线而不是横穿等压线吹，速度为**地转**风速

$$v = \\frac{1}{\\rho f}\\frac{\\Delta p}{\\Delta x}，$$

空气的 $\\rho \\approx 1.2\\ \\mathrm{kg/m^3}$。所以天气图上的风绕着低压和高压打转。

> **注意。** $1\\ \\mathrm{hPa} = 100\\ \\mathrm{Pa}$，距离用米。`,
  ),
  inertialCases,
  ([lat, , dp, dx]) => {
    const f = 2 * OMEGA_EARTH * Math.sin(lat * DEG);
    const grad = (dp * 100) / (dx * 1000);
    const value = grad / (RHO_AIR * f);
    return {
      prompt: t(
        `At latitude $${lat}^{\\circ}\\ \\mathrm{N}$ the air pressure aloft changes by $${dp}\\ \\mathrm{hPa}$ over $${dx}\\ \\mathrm{km}$. What is the geostrophic wind speed? ($\\rho = 1.2\\ \\mathrm{kg/m^3}$, $\\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.)`,
        `在北纬 $${lat}^{\\circ}$，高空气压在 $${dx}\\ \\mathrm{km}$ 内变化 $${dp}\\ \\mathrm{hPa}$。地转风速是多少？（$\\rho = 1.2\\ \\mathrm{kg/m^3}$，$\\Omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。）`,
      ),
      answer: value,
      unit: "m/s",
      mistakes: [
        miss(grad / (RHO_AIR * OMEGA_EARTH * Math.sin(lat * DEG)), "f = 2Ω sinλ, with the 2.", "f = 2Ω sinλ，要带 2。"),
        miss(
          grad / (RHO_AIR * 2 * OMEGA_EARTH),
          "Only the vertical part of the rotation counts: multiply Ω by sinλ.",
          "只有转动的竖直分量起作用：Ω 要乘 sinλ。",
        ),
        miss(value / 100, "1 hPa is 100 Pa.", "1 hPa 是 100 Pa。"),
      ],
      reason: t(
        `$\\frac{\\Delta p}{\\Delta x} = \\frac{${dp * 100}\\ \\mathrm{Pa}}{${dx * 1000}\\ \\mathrm{m}} = ${sh(grad)}\\ \\mathrm{Pa/m}$ and $f = 2\\Omega\\sin${lat}^{\\circ} = ${sh(f)}\\ \\mathrm{s^{-1}}$, so

$$v = \\frac{${sh(grad)}}{1.2 \\times ${sh(f)}} = ${qv(value, "m/s")}.$$`,
        `$\\frac{\\Delta p}{\\Delta x} = \\frac{${dp * 100}\\ \\mathrm{Pa}}{${dx * 1000}\\ \\mathrm{m}} = ${sh(grad)}\\ \\mathrm{Pa/m}$，$f = 2\\Omega\\sin${lat}^{\\circ} = ${sh(f)}\\ \\mathrm{s^{-1}}$，所以

$$v = \\frac{${sh(grad)}}{1.2 \\times ${sh(f)}} = ${qv(value, "m/s")}。$$`,
      ),
      check: t(
        `Per unit mass, the Coriolis force $fv = ${sh(f * value)}\\ \\mathrm{m/s^2}$ balances the pressure force $\\frac{1}{\\rho}\\frac{\\Delta p}{\\Delta x} = ${sh(grad / RHO_AIR)}\\ \\mathrm{m/s^2}$. ✓`,
        `对单位质量，科里奥利力 $fv = ${sh(f * value)}\\ \\mathrm{m/s^2}$ 与压强力 $\\frac{1}{\\rho}\\frac{\\Delta p}{\\Delta x} = ${sh(grad / RHO_AIR)}\\ \\mathrm{m/s^2}$ 平衡。✓`,
      ),
    };
  },
);

/** inertialOscillationsAndGeostrophicWind teaches the Coriolis parameter in the ocean and the atmosphere: inertial circles and geostrophic balance. */
export const inertialOscillationsAndGeostrophicWind: TopicDef = {
  id: "inertial-oscillations-and-geostrophic-wind",
  title: t("Inertial Oscillations and the Geostrophic Wind", "惯性振荡与地转风"),
  summary: t(
    "Use the Coriolis parameter f = 2Ω sinλ to find the period 2π/f and radius v/f of inertial circles in the ocean, and the geostrophic wind speed (Δp/Δx)/(ρf).",
    "用科里奥利参数 f = 2Ω sinλ 求海洋中惯性圆的周期 2π/f 和半径 v/f，以及地转风速 (Δp/Δx)/(ρf)。",
  ),
  strand: "mechanics",
  prerequisites: ["centrifugal-and-coriolis-forces"],
  encompasses: [],
  intro: t(
    `The Coriolis force is too weak to steer a ball or a bath, but over hours and hundreds of kilometres it rules the ocean and the air. Currents left to themselves swing round in circles, and winds blow along the isobars instead of straight from high pressure to low.

Both come from one number, the Coriolis parameter at the latitude you are at.

In this lesson you find the period and radius of inertial circles in the ocean, and the speed of the geostrophic wind.`,
    `科里奥利力太弱，左右不了一个球或一缸洗澡水，但在几小时、几百千米的尺度上，它主宰着海洋和大气。不受其他力的海流绕圈打转，风沿着等压线吹，而不是从高压直接吹向低压。

二者都来自同一个数：所在纬度的科里奥利参数。

这节课求海洋中惯性圆的周期和半径，以及地转风的速度。`,
  ),
  knowledgePoints: [inertialPeriodKP, inertialRadiusKP, geostrophicKP],
};

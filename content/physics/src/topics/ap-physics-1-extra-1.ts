import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { QuantityProblem } from "@ga/subject-physics";
import { qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

/** arrow draws a straight arrow from one point to another with a filled head, in the class given. */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = "action") => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (da: number) => `${r2(x2 - 9 * Math.cos(a + da))} ${r2(y2 - 9 * Math.sin(a + da))}`;
  return `<g class="${cls}"><path d="M${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)}"/><path d="M${r2(x2)} ${r2(y2)} L${h(0.4)} L${h(-0.4)} Z" fill="currentColor"/></g>`;
};

/** ground draws a level surface with hatching below it from x1 to x2 at height y. */
const ground = (x1: number, x2: number, y: number) => {
  let hatch = "";
  for (let x = x1 + 6; x <= x2; x += 12) hatch += `M${r2(x)} ${r2(y)} l-6 7 `;
  return `<path d="M${r2(x1)} ${r2(y)} H${r2(x2)}"/><path d="${hatch}" stroke-width="1"/>`;
};

/** zigzag draws a spring as a zigzag between two points. */
const zigzag = (x1: number, y1: number, x2: number, y2: number, turns = 8) => {
  const [dx, dy] = [x2 - x1, y2 - y1];
  const len = Math.hypot(dx, dy);
  const [ux, uy] = [dx / len, dy / len];
  const [nx, ny] = [-uy, ux];
  const lead = Math.min(8, len * 0.15);
  const pts = [`M${r2(x1)} ${r2(y1)}`, `L${r2(x1 + ux * lead)} ${r2(y1 + uy * lead)}`];
  const step = (len - 2 * lead) / turns;
  for (let i = 0; i < turns; i++) {
    const s = lead + step * (i + 0.5);
    const side = i % 2 === 0 ? 7 : -7;
    pts.push(`L${r2(x1 + ux * s + nx * side)} ${r2(y1 + uy * s + ny * side)}`);
  }
  pts.push(`L${r2(x2 - ux * lead)} ${r2(y2 - uy * lead)}`, `L${r2(x2)} ${r2(y2)}`);
  return `<path d="${pts.join(" ")}"/>`;
};

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sh writes a floating-point value as LaTeX to four significant figures. */
const sh = (x: number) => show(fq(x));

/** sci writes a mantissa and a power of ten as LaTeX, such as "2.5 \times 10^{-6}". */
const sci = (m: number, e: number) => (e === 0 ? `${m}` : `${m} \\times 10^{${e}}`);

const g = 9.8;
const G = 6.67e-11;
const RHO_W = 1000;
const deg = (a: number) => (a * Math.PI) / 180;
const MICRO_N = "\u00b5N";

const takeG = t(" Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
const takeGW = t(
  " Take $g = 9.8\\ \\mathrm{m/s^2}$ and the density of water $1000\\ \\mathrm{kg/m^3}$.",
  "取 $g = 9.8\\ \\mathrm{m/s^2}$，水的密度为 $1000\\ \\mathrm{kg/m^3}$。",
);
const takeBigG = t(
  " Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.",
  "取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。",
);

/** ask joins a prompt in both locales with an optional note of constants. */
const ask = (en: string, zh: string, note?: Text): Text => (note ? t(`${en}${note.en}`, `${zh}${note["zh-CN"]}`) : t(en, zh));

/** QuantityKP describes a knowledge point whose problems are numerical, one for each of its cases. */
interface QuantityKP<C> {
  readonly id: string;
  readonly title: Text;
  readonly explanation: Text;
  readonly cases: readonly C[];
  readonly make: (c: C) => QuantityProblem;
  readonly figure?: (c: C) => Figure;
}

/** quantityKP makes a knowledge point that asks the case the seed selects, with its figure when it has one. */
function quantityKP<C>(def: QuantityKP<C>): KnowledgePointDef {
  return {
    id: def.id,
    title: def.title,
    explanation: def.explanation,
    generate(rng) {
      const c = rng.cycle(def.cases);
      const problem = quantityProblem(def.make(c));
      return def.figure ? { ...problem, figure: def.figure(c) } : problem;
    },
  };
}

// Projectiles launched from a height

/** LaunchCase is a launch at v m/s, th degrees above the horizontal, from h m above level ground. */
interface LaunchCase {
  readonly v: number;
  readonly th: number;
  readonly h: number;
}

/** flight works out the time of flight, the horizontal distance and the landing speed of a launch from a height. */
const flight = (c: LaunchCase) => {
  const [vx, vy] = [c.v * Math.cos(deg(c.th)), c.v * Math.sin(deg(c.th))];
  const T = (vy + Math.sqrt(vy * vy + 2 * g * c.h)) / g;
  return { vx, vy, T, x: vx * T, land: Math.sqrt(c.v * c.v + 2 * g * c.h) };
};

/** launchFigure draws the cliff, the launch angle and the path to scale. */
const launchFigure = (c: LaunchCase) => {
  const f = flight(c);
  const top = (f.vy * f.vy) / (2 * g);
  const s = Math.min(210 / (f.x + 0.0001), 120 / (c.h + top));
  const [x0, y0] = [50, 20 + top * s];
  const yb = y0 + c.h * s;
  let path = `M${x0} ${r2(y0)}`;
  for (let i = 1; i <= 30; i++) {
    const tt = (f.T * i) / 30;
    path += ` L${r2(x0 + f.vx * tt * s)} ${r2(y0 - (f.vy * tt - 0.5 * g * tt * tt) * s)}`;
  }
  const body = [
    `<path d="M10 ${r2(y0)} H${x0} V${r2(yb)}"/>`,
    ground(x0, 280, yb),
    `<path class="accent" d="${path}" stroke-dasharray="5 4"/>`,
    arrow(x0, y0, x0 + 40 * Math.cos(deg(c.th)), y0 - 40 * Math.sin(deg(c.th))),
    `<path d="M${x0} ${r2(y0)} H${x0 + 50}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(x0 + 58, y0 + 4, "θ", "start"),
    label(x0 + 30 * Math.cos(deg(c.th)) - 14, y0 - 30 * Math.sin(deg(c.th)) - 6, "v₀"),
    `<path d="M${x0 - 22} ${r2(y0)} V${r2(yb)}" stroke-width="1"/>`,
    label(x0 - 28, (y0 + yb) / 2 + 4, "h", "end"),
  ].join("");
  return fig(
    svg(290, Math.max(r2(yb) + 20, 110), body),
    "A body launched at speed v₀, at angle θ above the horizontal, from the top of a cliff of height h, and its curved path down to the level ground below.",
    "物体从高为 h 的崖顶以速度 v₀ 沿与水平方向成 θ 角斜向上抛出，沿曲线落到下方的水平地面上。",
  );
};

const launchTimeCases: readonly LaunchCase[] = [
  { v: 12, th: 30, h: 20 },
  { v: 15, th: 45, h: 10 },
  { v: 20, th: 30, h: 25 },
  { v: 10, th: 60, h: 15 },
  { v: 18, th: 37, h: 30 },
  { v: 8, th: 30, h: 12 },
  { v: 25, th: 53, h: 40 },
  { v: 14, th: 40, h: 8 },
  { v: 16, th: 20, h: 18 },
  { v: 22, th: 35, h: 35 },
  { v: 9, th: 50, h: 6 },
  { v: 30, th: 30, h: 45 },
];

const launchTime = quantityKP({
  id: "time-of-flight-from-a-height",
  title: t("Time of flight from a height", "从高处抛出的飞行时间"),
  explanation: t(
    `A body launched at speed $v_0$, at angle $\\theta$ above the horizontal, from a height $h$ above level ground has a vertical velocity $v_0\\sin\\theta$ upwards to start with. Taking upwards as positive, its height above the ground is
$$y = h + v_0\\sin\\theta\\, t - \\tfrac12 g t^{2}.$$
It lands when $y = 0$. This is a quadratic in $t$; its positive root is
$$t = \\frac{v_0\\sin\\theta + \\sqrt{v_0^{2}\\sin^{2}\\theta + 2gh}}{g}.$$
The horizontal motion plays no part in the time: only the vertical launch speed and the drop decide it.

> **Watch out.** The level-ground time $\\frac{2v_0\\sin\\theta}{g}$ only brings the body back to the height it left from; it still has $h$ to fall. Keep the signs straight: the launch velocity is up, $g$ and the drop are down.`,
    `物体从离水平地面高 $h$ 处，以速度 $v_0$ 沿与水平方向成 $\\theta$ 角斜向上抛出，竖直方向的初速度为向上的 $v_0\\sin\\theta$。取向上为正，它离地的高度为
$$y = h + v_0\\sin\\theta\\, t - \\tfrac12 g t^{2}$$
落地时 $y = 0$。这是关于 $t$ 的二次方程，取正根：
$$t = \\frac{v_0\\sin\\theta + \\sqrt{v_0^{2}\\sin^{2}\\theta + 2gh}}{g}$$
水平运动与时间无关：只有竖直方向的初速度和下落的高度决定飞行时间。

> **注意。** 平地上的时间 $\\frac{2v_0\\sin\\theta}{g}$ 只让物体回到抛出点的高度，它还要再下落 $h$。注意符号：初速度向上，$g$ 和下落的高度向下。`,
  ),
  cases: launchTimeCases,
  figure: launchFigure,
  make(c) {
    const f = flight(c);
    return {
      prompt: ask(
        `A stone is thrown at $${c.v}\\ \\mathrm{m/s}$, $${c.th}^\\circ$ above the horizontal, from the top of a cliff $${c.h}\\ \\mathrm{m}$ above level ground. Ignoring air resistance, how long is it in the air?`,
        `从高 $${c.h}\\ \\mathrm{m}$ 的崖顶以 $${c.v}\\ \\mathrm{m/s}$ 的速度、沿与水平方向成 $${c.th}^\\circ$ 角斜向上抛出一块石头，下方是水平地面。不计空气阻力，石头在空中运动多长时间？`,
        takeG,
      ),
      answer: fq(f.T),
      unit: "s",
      mistakes: [
        {
          value: fq((2 * f.vy) / g),
          why: t(
            "That only brings the stone back to the height of the cliff top; it still has the cliff to fall.",
            "这只是石头回到崖顶高度的时间，它还要再下落一个崖高。",
          ),
        },
        {
          value: fq(Math.sqrt((2 * c.h) / g)),
          why: t(
            "That is the time to fall the cliff from rest; the stone is first thrown upwards.",
            "这是从静止下落一个崖高的时间；石头先被斜向上抛出。",
          ),
        },
        {
          value: fq((f.vx + Math.sqrt(f.vx * f.vx + 2 * g * c.h)) / g),
          why: t(
            "The vertical launch speed is $v_0\\sin\\theta$, not $v_0\\cos\\theta$.",
            "竖直方向的初速度是 $v_0\\sin\\theta$，不是 $v_0\\cos\\theta$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The vertical launch speed is $v_0\\sin\\theta = ${c.v}\\sin ${c.th}^\\circ \\approx ${sh(f.vy)}\\ \\mathrm{m/s}$ upwards. With upwards positive, the stone lands when $0 = ${c.h} + ${sh(f.vy)}\\,t - 4.9\\,t^{2}$.\n\nThe positive root is $t = \\frac{${sh(f.vy)} + \\sqrt{${sh(f.vy)}^{2} + 2(9.8)(${c.h})}}{9.8} \\approx ${qty(fq(f.T), "s")}$.`,
          `竖直方向的初速度为 $v_0\\sin\\theta = ${c.v}\\sin ${c.th}^\\circ \\approx ${sh(f.vy)}\\ \\mathrm{m/s}$，向上。取向上为正，落地时 $0 = ${c.h} + ${sh(f.vy)}\\,t - 4.9\\,t^{2}$。\n\n取正根：$t = \\frac{${sh(f.vy)} + \\sqrt{${sh(f.vy)}^{2} + 2(9.8)(${c.h})}}{9.8} \\approx ${qty(fq(f.T), "s")}$。`,
        ),
        t(
          `At $t = ${sh(f.T)}\\ \\mathrm{s}$ the height is $${c.h} + ${sh(f.vy)}(${sh(f.T)}) - 4.9(${sh(f.T)})^{2} \\approx 0$, and the time is longer than the $${sh((2 * f.vy) / g)}\\ \\mathrm{s}$ needed to come back to the cliff top. ✓`,
          `$t = ${sh(f.T)}\\ \\mathrm{s}$ 时高度为 $${c.h} + ${sh(f.vy)}(${sh(f.T)}) - 4.9(${sh(f.T)})^{2} \\approx 0$，且比回到崖顶高度所需的 $${sh((2 * f.vy) / g)}\\ \\mathrm{s}$ 长。✓`,
        ),
      ),
    };
  },
});

const launchRangeCases: readonly LaunchCase[] = [
  { v: 10, th: 30, h: 15 },
  { v: 14, th: 45, h: 20 },
  { v: 20, th: 25, h: 10 },
  { v: 12, th: 60, h: 30 },
  { v: 16, th: 37, h: 12 },
  { v: 8, th: 45, h: 25 },
  { v: 24, th: 30, h: 50 },
  { v: 11, th: 53, h: 5 },
  { v: 18, th: 15, h: 22 },
  { v: 26, th: 40, h: 16 },
  { v: 6, th: 30, h: 9 },
  { v: 15, th: 20, h: 35 },
];

const launchRange = quantityKP({
  id: "landing-distance-from-a-height",
  title: t("How far away it lands", "落地点的水平距离"),
  explanation: t(
    `While the body is in the air, nothing pushes it sideways, so its horizontal velocity $v_0\\cos\\theta$ stays the same. Its horizontal distance from the foot of the cliff when it lands is
$$x = v_0\\cos\\theta \\cdot t,$$
where $t$ is the whole time of flight down to the ground, found from the vertical motion. So first find $t$ from $0 = h + v_0\\sin\\theta\\, t - \\frac12 g t^{2}$, then multiply.

> **Watch out.** The range rule $\\frac{v_0^{2}\\sin 2\\theta}{g}$ is for landing at the launch height only. From a cliff the body flies longer and lands farther away.`,
    `物体在空中时水平方向不受力，水平速度 $v_0\\cos\\theta$ 保持不变。它落地时离崖脚的水平距离为
$$x = v_0\\cos\\theta \\cdot t$$
其中 $t$ 是直到落地的整个飞行时间，由竖直运动求出。所以先由 $0 = h + v_0\\sin\\theta\\, t - \\frac12 g t^{2}$ 求 $t$，再相乘。

> **注意。** 射程公式 $\\frac{v_0^{2}\\sin 2\\theta}{g}$ 只适用于落回抛出点的高度。从崖顶抛出，物体飞得更久，落得更远。`,
  ),
  cases: launchRangeCases,
  figure: launchFigure,
  make(c) {
    const f = flight(c);
    return {
      prompt: ask(
        `A ball is kicked at $${c.v}\\ \\mathrm{m/s}$, $${c.th}^\\circ$ above the horizontal, from the edge of a platform $${c.h}\\ \\mathrm{m}$ above level ground. Ignoring air resistance, how far from the foot of the platform does it land?`,
        `从离水平地面高 $${c.h}\\ \\mathrm{m}$ 的平台边缘，以 $${c.v}\\ \\mathrm{m/s}$ 的速度沿与水平方向成 $${c.th}^\\circ$ 角斜向上踢出一个球。不计空气阻力，球落地点离平台脚多远？`,
        takeG,
      ),
      answer: fq(f.x),
      unit: "m",
      mistakes: [
        {
          value: fq((c.v * c.v * Math.sin(2 * deg(c.th))) / g),
          why: t(
            "$\\frac{v_0^2\\sin 2\\theta}{g}$ is the range back to the launch height; the ball still falls the platform's height.",
            "$\\frac{v_0^2\\sin 2\\theta}{g}$ 是落回抛出点高度时的射程；球还要再下落一个平台的高度。",
          ),
        },
        {
          value: fq(f.vy * f.T),
          why: t(
            "The horizontal velocity is $v_0\\cos\\theta$, not $v_0\\sin\\theta$.",
            "水平速度是 $v_0\\cos\\theta$，不是 $v_0\\sin\\theta$。",
          ),
        },
        {
          value: fq(f.vx * Math.sqrt((2 * c.h) / g)),
          why: t("That uses the time to fall the height from rest; the ball first rises.", "这用的是从静止下落该高度的时间；球先上升。"),
        },
      ],
      solution: withCheck(
        t(
          `The components of the launch velocity are $v_x = ${c.v}\\cos ${c.th}^\\circ \\approx ${sh(f.vx)}\\ \\mathrm{m/s}$ and $v_y = ${c.v}\\sin ${c.th}^\\circ \\approx ${sh(f.vy)}\\ \\mathrm{m/s}$. From $0 = ${c.h} + ${sh(f.vy)}\\,t - 4.9\\,t^{2}$, the time of flight is $t \\approx ${sh(f.T)}\\ \\mathrm{s}$.\n\n$x = v_x t = ${sh(f.vx)} \\times ${sh(f.T)} \\approx ${qty(fq(f.x), "m")}$.`,
          `初速度的分量为 $v_x = ${c.v}\\cos ${c.th}^\\circ \\approx ${sh(f.vx)}\\ \\mathrm{m/s}$，$v_y = ${c.v}\\sin ${c.th}^\\circ \\approx ${sh(f.vy)}\\ \\mathrm{m/s}$。由 $0 = ${c.h} + ${sh(f.vy)}\\,t - 4.9\\,t^{2}$ 得飞行时间 $t \\approx ${sh(f.T)}\\ \\mathrm{s}$。\n\n$x = v_x t = ${sh(f.vx)} \\times ${sh(f.T)} \\approx ${qty(fq(f.x), "m")}$。`,
        ),
        t(
          `From the platform the ball lands farther than it would on level ground, $\\frac{v_0^2\\sin 2\\theta}{g} \\approx ${sh((c.v * c.v * Math.sin(2 * deg(c.th))) / g)}\\ \\mathrm{m}$, and it does. ✓`,
          `从平台抛出，球应比在平地上落得远（平地射程 $\\frac{v_0^2\\sin 2\\theta}{g} \\approx ${sh((c.v * c.v * Math.sin(2 * deg(c.th))) / g)}\\ \\mathrm{m}$），确实如此。✓`,
        ),
      ),
    };
  },
});

const launchSpeedCases: readonly LaunchCase[] = [
  { v: 12, th: 30, h: 20 },
  { v: 15, th: 60, h: 10 },
  { v: 8, th: 45, h: 30 },
  { v: 20, th: 20, h: 15 },
  { v: 10, th: 37, h: 40 },
  { v: 25, th: 30, h: 8 },
  { v: 6, th: 53, h: 18 },
  { v: 14, th: 15, h: 25 },
  { v: 18, th: 45, h: 50 },
  { v: 9, th: 30, h: 12 },
  { v: 22, th: 40, h: 35 },
  { v: 5, th: 60, h: 6 },
];

const launchSpeed = quantityKP({
  id: "landing-speed-from-a-height",
  title: t("Speed on landing from a height", "从高处抛出的落地速度"),
  explanation: t(
    `The quickest way to the landing speed is energy. With no air resistance, only gravity does work, so the kinetic energy gained equals the potential energy lost over the drop $h$:
$$\\tfrac12 m v^{2} = \\tfrac12 m v_0^{2} + mgh \\quad\\Rightarrow\\quad v = \\sqrt{v_0^{2} + 2gh}.$$
The launch angle does not matter: thrown up, level or down, the body lands with the same speed, though in a different direction. The same comes from the components: $v_x = v_0\\cos\\theta$ is unchanged and $v_y^{2} = v_0^{2}\\sin^{2}\\theta + 2gh$, so $v_x^{2} + v_y^{2} = v_0^{2} + 2gh$.

> **Watch out.** Speeds do not add: $v_0 + \\sqrt{2gh}$ is wrong because the two velocities are not along the same line. Squares of speeds add, through the energy.`,
    `求落地速度最快的方法是用能量。不计空气阻力时只有重力做功，增加的动能等于下落 $h$ 减少的势能：
$$\\tfrac12 m v^{2} = \\tfrac12 m v_0^{2} + mgh \\quad\\Rightarrow\\quad v = \\sqrt{v_0^{2} + 2gh}$$
抛射角无关紧要：向上抛、水平抛或向下抛，落地速度的大小都相同，只是方向不同。用分量也能得到：$v_x = v_0\\cos\\theta$ 不变，$v_y^{2} = v_0^{2}\\sin^{2}\\theta + 2gh$，所以 $v_x^{2} + v_y^{2} = v_0^{2} + 2gh$。

> **注意。** 速度不能直接相加：$v_0 + \\sqrt{2gh}$ 是错的，因为两个速度不在同一直线上。相加的是速度的平方，通过能量来加。`,
  ),
  cases: launchSpeedCases,
  make(c) {
    const f = flight(c);
    return {
      prompt: ask(
        `A ball is thrown at $${c.v}\\ \\mathrm{m/s}$, $${c.th}^\\circ$ above the horizontal, from a window $${c.h}\\ \\mathrm{m}$ above level ground. Ignoring air resistance, how fast is it moving when it reaches the ground?`,
        `从离水平地面 $${c.h}\\ \\mathrm{m}$ 高的窗口，以 $${c.v}\\ \\mathrm{m/s}$ 的速度沿与水平方向成 $${c.th}^\\circ$ 角斜向上抛出一个球。不计空气阻力，球落地时的速度多大？`,
        takeG,
      ),
      answer: fq(f.land),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt(2 * g * c.h)),
          why: t("That leaves out the launch speed: the ball starts with kinetic energy.", "这漏掉了初速度：球一开始就有动能。"),
        },
        {
          value: fq(c.v + Math.sqrt(2 * g * c.h)),
          why: t(
            "Speeds in different directions do not add; add the energies, that is, the squares.",
            "方向不同的速度不能直接相加；要把能量（即速度的平方）相加。",
          ),
        },
        {
          value: fq(Math.sqrt(f.vy * f.vy + 2 * g * c.h)),
          why: t(
            "That is only the vertical component; the horizontal $v_0\\cos\\theta$ is still there.",
            "这只是竖直分量，水平分量 $v_0\\cos\\theta$ 仍然存在。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Only gravity does work, so $\\frac12 mv^{2} = \\frac12 mv_0^{2} + mgh$ and the mass cancels; the angle plays no part.\n\n$v = \\sqrt{${c.v}^{2} + 2(9.8)(${c.h})} \\approx ${qty(fq(f.land), "m/s")}$.`,
          `只有重力做功，$\\frac12 mv^{2} = \\frac12 mv_0^{2} + mgh$，质量约去，抛射角不起作用。\n\n$v = \\sqrt{${c.v}^{2} + 2(9.8)(${c.h})} \\approx ${qty(fq(f.land), "m/s")}$。`,
        ),
        t(
          `By components: $v_x \\approx ${sh(f.vx)}$ and $v_y = \\sqrt{${sh(f.vy)}^{2} + 2(9.8)(${c.h})} \\approx ${sh(Math.sqrt(f.vy * f.vy + 2 * g * c.h))}$, and $\\sqrt{v_x^2 + v_y^2} \\approx ${sh(f.land)}\\ \\mathrm{m/s}$, the same. ✓`,
          `用分量验算：$v_x \\approx ${sh(f.vx)}$，$v_y = \\sqrt{${sh(f.vy)}^{2} + 2(9.8)(${c.h})} \\approx ${sh(Math.sqrt(f.vy * f.vy + 2 * g * c.h))}$，$\\sqrt{v_x^2 + v_y^2} \\approx ${sh(f.land)}\\ \\mathrm{m/s}$，一致。✓`,
        ),
      ),
    };
  },
});

/** projectilesLaunchedFromAHeight is the topic of angled launches from a cliff or a platform down to lower ground. */
export const projectilesLaunchedFromAHeight: TopicDef = {
  id: "projectiles-launched-from-a-height",
  title: t("Projectiles Launched from a Height", "从高处斜抛的物体"),
  summary: t(
    "Find the time of flight, the landing distance and the landing speed of a body thrown at an angle from a cliff or a platform.",
    "求从崖顶或平台斜向上抛出的物体的飞行时间、落地距离和落地速度。",
  ),
  strand: "mechanics",
  prerequisites: ["angled-launch"],
  encompasses: [],
  intro: t(
    `A ball kicked from a raised pitch, a stone thrown from a cliff, a shot put released above the ground: most real launches do not land at the height they left from. The vertical motion now ends below the start, so the time of flight comes from a quadratic, and the rules for level ground no longer apply. Here we find how long such a body flies, how far it goes and how fast it lands.`,
    `从高处的球场踢出的球、从崖顶扔出的石头、在离地一定高度推出的铅球：现实中的抛射大多不会落回出发时的高度。竖直运动的终点低于起点，飞行时间要由二次方程求出，平地上的规律不再适用。本课求这样的物体飞多久、飞多远、落地时多快。`,
  ),
  knowledgePoints: [launchTime, launchRange, launchSpeed],
};

// Stacked blocks with friction

/** stackFigure draws a block of mass m on a board of mass M on a smooth floor, with the pull on the board or the block. */
const stackFigure = (onTop: boolean) => {
  const body = [
    ground(10, 290, 130),
    `<rect x="50" y="104" width="190" height="26"/>`,
    `<rect class="accent" x="110" y="66" width="60" height="38"/>`,
    label(140, 90, "m"),
    label(145, 122, "M"),
    onTop ? arrow(170, 85, 230, 85) : arrow(240, 117, 290, 117),
    label(onTop ? 222 : 282, onTop ? 77 : 109, "F"),
  ].join("");
  return fig(
    svg(300, 145, body),
    onTop
      ? "A block of mass m rests on a board of mass M, which lies on a smooth floor; a horizontal force F pulls the block."
      : "A block of mass m rests on a board of mass M, which lies on a smooth floor; a horizontal force F pulls the board.",
    onTop
      ? "质量为 m 的物块放在质量为 M 的木板上，木板放在光滑地面上；水平力 F 拉物块。"
      : "质量为 m 的物块放在质量为 M 的木板上，木板放在光滑地面上；水平力 F 拉木板。",
  );
};

/** StackCase is a block of m kg on a board of M kg, with a coefficient of friction mu between them and a pull of F newtons. */
interface StackCase {
  readonly m: number;
  readonly M: number;
  readonly mu: number;
  readonly F: number;
}

const togetherCases: readonly StackCase[] = [
  { m: 2, M: 4, mu: 0.3, F: 0 },
  { m: 1, M: 3, mu: 0.4, F: 0 },
  { m: 3, M: 5, mu: 0.2, F: 0 },
  { m: 0.5, M: 2, mu: 0.5, F: 0 },
  { m: 4, M: 6, mu: 0.25, F: 0 },
  { m: 2, M: 8, mu: 0.15, F: 0 },
  { m: 1.5, M: 2.5, mu: 0.35, F: 0 },
  { m: 5, M: 10, mu: 0.2, F: 0 },
  { m: 3, M: 3, mu: 0.4, F: 0 },
  { m: 1, M: 6, mu: 0.3, F: 0 },
  { m: 2.5, M: 5, mu: 0.45, F: 0 },
  { m: 6, M: 4, mu: 0.3, F: 0 },
];

const largestPull = quantityKP({
  id: "largest-pull-to-move-together",
  title: t("The largest pull for the pair to move together", "两者一起运动的最大拉力"),
  explanation: t(
    `A block of mass $m$ rests on a board of mass $M$ on a smooth floor, and a force $F$ pulls the board. The only horizontal force on the block is the friction from the board, so the block can speed up at most at
$$a_{\\max} = \\frac{\\mu_s m g}{m} = \\mu_s g.$$
While the two move together they share one acceleration $a = \\frac{F}{m + M}$. They stop moving together when this reaches $\\mu_s g$, so the largest pull is
$$F_{\\max} = (m + M)\\mu_s g.$$
Pull harder and the board slides out from under the block.

> **Watch out.** $\\mu_s m g$ is the largest friction on the block, not the largest pull: the pull must also speed up the board. Treat the pair as one body for $a$, and the block alone for the limit.`,
    `质量为 $m$ 的物块放在质量为 $M$ 的木板上，木板在光滑地面上，力 $F$ 拉木板。物块在水平方向只受木板的摩擦力，所以它的加速度最大为
$$a_{\\max} = \\frac{\\mu_s m g}{m} = \\mu_s g$$
两者一起运动时加速度相同，$a = \\frac{F}{m + M}$。当它达到 $\\mu_s g$ 时两者开始相对滑动，所以最大拉力为
$$F_{\\max} = (m + M)\\mu_s g$$
再用力拉，木板就会从物块下面滑出。

> **注意。** $\\mu_s m g$ 是物块受到的最大摩擦力，不是最大拉力：拉力还要使木板加速。求 $a$ 时把两者看作整体，求极限时单独分析物块。`,
  ),
  cases: togetherCases,
  figure: () => stackFigure(false),
  make(c) {
    const F = (c.m + c.M) * c.mu * g;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ block rests on a $${c.M}\\ \\mathrm{kg}$ board lying on a smooth floor. The coefficient of static friction between block and board is $${c.mu}$. A horizontal force pulls the board. What is the largest force for which the block and board move together?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的物块放在质量为 $${c.M}\\ \\mathrm{kg}$ 的木板上，木板放在光滑地面上，物块与木板间的静摩擦因数为 $${c.mu}$。用水平力拉木板，要使物块与木板一起运动，拉力最大为多少？`,
        takeG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(c.mu * c.m * g),
          why: t(
            "That is the largest friction on the block; the pull must also speed up the board.",
            "这是物块受到的最大摩擦力；拉力还要使木板加速。",
          ),
        },
        {
          value: fq(c.mu * c.M * g),
          why: t(
            "The friction depends on the block's weight, and the pull accelerates both bodies.",
            "摩擦力取决于物块的重力，而拉力要使两个物体都加速。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Only friction pushes the block forward, so its acceleration is at most $\\mu_s g = ${c.mu} \\times 9.8 = ${sh(c.mu * g)}\\ \\mathrm{m/s^2}$.\n\nMoving together, the pair has this acceleration when $F = (m + M)a = ${c.m + c.M} \\times ${sh(c.mu * g)} \\approx ${qty(fq(F), "N")}$.`,
          `只有摩擦力使物块向前加速，所以它的加速度最大为 $\\mu_s g = ${c.mu} \\times 9.8 = ${sh(c.mu * g)}\\ \\mathrm{m/s^2}$。\n\n两者一起运动时达到这个加速度需要 $F = (m + M)a = ${c.m + c.M} \\times ${sh(c.mu * g)} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `At this pull the block needs $ma = ${c.m} \\times ${sh(c.mu * g)} \\approx ${sh(c.m * c.mu * g)}\\ \\mathrm{N}$ of friction, exactly $\\mu_s mg$, the most the board can give. ✓`,
          `此时物块需要的摩擦力为 $ma = ${c.m} \\times ${sh(c.mu * g)} \\approx ${sh(c.m * c.mu * g)}\\ \\mathrm{N}$，正好等于木板能提供的最大值 $\\mu_s mg$。✓`,
        ),
      ),
    };
  },
});

const frictionCases: readonly StackCase[] = [
  { m: 2, M: 4, mu: 0.5, F: 12 },
  { m: 1, M: 3, mu: 0.6, F: 10 },
  { m: 3, M: 5, mu: 0.4, F: 16 },
  { m: 0.5, M: 2, mu: 0.5, F: 6 },
  { m: 4, M: 6, mu: 0.3, F: 20 },
  { m: 2, M: 8, mu: 0.4, F: 15 },
  { m: 1.5, M: 2.5, mu: 0.5, F: 8 },
  { m: 5, M: 10, mu: 0.3, F: 30 },
  { m: 3, M: 3, mu: 0.6, F: 18 },
  { m: 1, M: 6, mu: 0.5, F: 14 },
  { m: 2.5, M: 5, mu: 0.4, F: 9 },
  { m: 6, M: 4, mu: 0.4, F: 25 },
];

const frictionOnTop = quantityKP({
  id: "friction-on-the-top-block",
  title: t("Friction on the top block", "上面物块受到的摩擦力"),
  explanation: t(
    `When a pull $F$ on the board is small enough, block and board move together with $a = \\frac{F}{m + M}$. The block is sped up by friction alone, so the friction on it is just what it needs:
$$f = ma = \\frac{m}{m + M}F.$$
This is **static** friction, and it is usually less than its greatest value $\\mu_s m g$; check that $f \\le \\mu_s mg$, or the block slips and the friction becomes kinetic, $\\mu_k mg$. By Newton's third law the block pushes back on the board with the same force, so the board feels $F - f = Ma$.

> **Watch out.** Static friction is not $\\mu_s N$ unless the block is on the point of slipping. It is whatever the motion needs, up to that limit.`,
    `作用在木板上的拉力 $F$ 足够小时，物块与木板一起运动，$a = \\frac{F}{m + M}$。物块只靠摩擦力加速，所以它受到的摩擦力正好是它所需要的：
$$f = ma = \\frac{m}{m + M}F$$
这是**静摩擦力**，通常小于最大值 $\\mu_s m g$；要检验 $f \\le \\mu_s mg$，否则物块会滑动，摩擦力变为滑动摩擦力 $\\mu_k mg$。由牛顿第三定律，物块以同样大小的力反作用于木板，木板受到的合力为 $F - f = Ma$。

> **注意。** 除非物块恰好要滑动，静摩擦力不等于 $\\mu_s N$。它等于运动所需要的值，最大不超过这个极限。`,
  ),
  cases: frictionCases,
  figure: () => stackFigure(false),
  make(c) {
    const a = c.F / (c.m + c.M);
    const f = c.m * a;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ block rests on a $${c.M}\\ \\mathrm{kg}$ board lying on a smooth floor. The coefficient of static friction between them is $${c.mu}$. A horizontal force of $${c.F}\\ \\mathrm{N}$ pulls the board, and the two move together. What is the friction force on the block?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的物块放在质量为 $${c.M}\\ \\mathrm{kg}$ 的木板上，木板放在光滑地面上，两者间的静摩擦因数为 $${c.mu}$。用 $${c.F}\\ \\mathrm{N}$ 的水平力拉木板，两者一起运动。物块受到的摩擦力多大？`,
        takeG,
      ),
      answer: fq(f),
      unit: "N",
      mistakes: [
        {
          value: fq(c.mu * c.m * g),
          why: t(
            "Static friction is only $\\mu_s mg$ when the block is about to slip; here it is just what the block's acceleration needs.",
            "只有物块恰好要滑动时静摩擦力才是 $\\mu_s mg$；这里它只等于物块加速所需的力。",
          ),
        },
        {
          value: fq(c.F),
          why: t("The pull acts on the board; friction only has to speed up the block.", "拉力作用在木板上；摩擦力只需使物块加速。"),
        },
        {
          value: fq(c.M * a),
          why: t("That is the net force on the board; the block's mass is $m$.", "这是木板受到的合力；物块的质量是 $m$。"),
        },
      ],
      solution: withCheck(
        t(
          `Together, the pair accelerates at $a = \\frac{F}{m + M} = \\frac{${c.F}}{${c.m + c.M}} \\approx ${sh(a)}\\ \\mathrm{m/s^2}$.\n\nFriction alone speeds up the block: $f = ma = ${c.m} \\times ${sh(a)} \\approx ${qty(fq(f), "N")}$, forwards.`,
          `整体的加速度为 $a = \\frac{F}{m + M} = \\frac{${c.F}}{${c.m + c.M}} \\approx ${sh(a)}\\ \\mathrm{m/s^2}$。\n\n只有摩擦力使物块加速：$f = ma = ${c.m} \\times ${sh(a)} \\approx ${qty(fq(f), "N")}$，方向向前。`,
        ),
        t(
          `The most static friction can give is $\\mu_s mg \\approx ${sh(c.mu * c.m * g)}\\ \\mathrm{N}$, more than $${sh(f)}\\ \\mathrm{N}$, so the block does not slip; and the board's net force $${c.F} - ${sh(f)} \\approx ${sh(c.F - f)}\\ \\mathrm{N}$ gives it the same $a$. ✓`,
          `静摩擦力最大为 $\\mu_s mg \\approx ${sh(c.mu * c.m * g)}\\ \\mathrm{N}$，大于 $${sh(f)}\\ \\mathrm{N}$，物块不滑动；木板受到的合力 $${c.F} - ${sh(f)} \\approx ${sh(c.F - f)}\\ \\mathrm{N}$ 给出同样的 $a$。✓`,
        ),
      ),
    };
  },
});

const slipCases: readonly StackCase[] = [
  { m: 2, M: 4, mu: 0.3, F: 30 },
  { m: 1, M: 3, mu: 0.4, F: 25 },
  { m: 3, M: 5, mu: 0.2, F: 24 },
  { m: 0.5, M: 2, mu: 0.5, F: 20 },
  { m: 4, M: 6, mu: 0.25, F: 40 },
  { m: 2, M: 8, mu: 0.15, F: 22 },
  { m: 1.5, M: 2.5, mu: 0.35, F: 18 },
  { m: 5, M: 10, mu: 0.2, F: 45 },
  { m: 3, M: 3, mu: 0.4, F: 36 },
  { m: 1, M: 6, mu: 0.3, F: 35 },
  { m: 2.5, M: 5, mu: 0.3, F: 28 },
  { m: 6, M: 4, mu: 0.2, F: 32 },
];

const slipAccel = quantityKP({
  id: "accelerations-when-the-blocks-slip",
  title: t("Accelerations once the block slips", "相对滑动时的加速度"),
  explanation: t(
    `When the pull on the board is more than $(m + M)\\mu g$, the board slides under the block. Now each body has its own acceleration, and the friction between them is kinetic, $f = \\mu_k mg$:

- the block is pushed forward by friction only: $a_m = \\mu_k g$;
- the board is pulled by $F$ and held back by the block's friction: $a_M = \\frac{F - \\mu_k mg}{M}$.

The board runs ahead, and the block slides backwards relative to it while still speeding up relative to the floor.

> **Watch out.** Once they slip, do not treat the pair as one body: $\\frac{F}{m + M}$ is wrong. The friction on the board comes from the block, and its normal force is the block's weight $mg$, not $(m + M)g$.`,
    `当拉木板的力大于 $(m + M)\\mu g$ 时，木板从物块下面滑出。这时两者的加速度不同，它们之间是滑动摩擦力 $f = \\mu_k mg$：

- 物块只受摩擦力向前推：$a_m = \\mu_k g$；
- 木板受拉力 $F$，并受物块的摩擦力阻碍：$a_M = \\frac{F - \\mu_k mg}{M}$。

木板跑在前面，物块相对木板向后滑，但相对地面仍在加速。

> **注意。** 一旦相对滑动，就不能把两者看作整体，$\\frac{F}{m + M}$ 是错的。木板受到的摩擦力来自物块，对应的压力是物块的重力 $mg$，不是 $(m + M)g$。`,
  ),
  cases: slipCases,
  figure: () => stackFigure(false),
  make(c) {
    const aM = (c.F - c.mu * c.m * g) / c.M;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ block rests on a $${c.M}\\ \\mathrm{kg}$ board lying on a smooth floor. The coefficient of kinetic friction between them is $${c.mu}$. A horizontal force of $${c.F}\\ \\mathrm{N}$ pulls the board, which slides out from under the block. What is the acceleration of the board?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的物块放在质量为 $${c.M}\\ \\mathrm{kg}$ 的木板上，木板放在光滑地面上，两者间的动摩擦因数为 $${c.mu}$。用 $${c.F}\\ \\mathrm{N}$ 的水平力拉木板，木板从物块下面滑出。木板的加速度多大？`,
        takeG,
      ),
      answer: fq(aM),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq(c.F / (c.m + c.M)),
          why: t("They slip, so they no longer share one acceleration.", "两者相对滑动，加速度不再相同。"),
        },
        {
          value: fq((c.F - c.mu * (c.m + c.M) * g) / c.M),
          why: t(
            "The friction on the board comes from the block, whose normal force is $mg$; the floor is smooth.",
            "木板受到的摩擦力来自物块，压力是 $mg$；地面是光滑的。",
          ),
        },
        {
          value: fq(c.F / c.M),
          why: t("The block's friction holds the board back.", "物块对木板的摩擦力阻碍木板运动。"),
        },
        {
          value: fq(c.mu * g),
          why: t("That is the block's acceleration; the question asks for the board's.", "这是物块的加速度；题目问的是木板的。"),
        },
      ],
      solution: withCheck(
        t(
          `The kinetic friction between block and board is $\\mu_k mg = ${c.mu} \\times ${c.m} \\times 9.8 \\approx ${sh(c.mu * c.m * g)}\\ \\mathrm{N}$; on the board it points backwards.\n\n$a_M = \\frac{F - \\mu_k mg}{M} = \\frac{${c.F} - ${sh(c.mu * c.m * g)}}{${c.M}} \\approx ${qty(fq(aM), "m/s^2")}$.`,
          `物块与木板间的滑动摩擦力为 $\\mu_k mg = ${c.mu} \\times ${c.m} \\times 9.8 \\approx ${sh(c.mu * c.m * g)}\\ \\mathrm{N}$，作用在木板上时方向向后。\n\n$a_M = \\frac{F - \\mu_k mg}{M} = \\frac{${c.F} - ${sh(c.mu * c.m * g)}}{${c.M}} \\approx ${qty(fq(aM), "m/s^2")}$。`,
        ),
        t(
          `The block accelerates at only $\\mu_k g = ${sh(c.mu * g)}\\ \\mathrm{m/s^2}$, less than the board's $${sh(aM)}\\ \\mathrm{m/s^2}$, so the board does run ahead, as slipping requires. ✓`,
          `物块的加速度只有 $\\mu_k g = ${sh(c.mu * g)}\\ \\mathrm{m/s^2}$，小于木板的 $${sh(aM)}\\ \\mathrm{m/s^2}$，木板确实跑在前面，与相对滑动相符。✓`,
        ),
      ),
    };
  },
});

/** stackedBlocksWithFriction is the topic of a block on a board, moving together or slipping. */
export const stackedBlocksWithFriction: TopicDef = {
  id: "stacked-blocks-with-friction",
  title: t("Stacked Blocks with Friction", "叠放物体与摩擦力"),
  summary: t(
    "Find when a block on a pulled board moves with it, the static friction between them, and the accelerations once the board slides out.",
    "判断木板被拉动时上面的物块是否随之运动，求两者间的静摩擦力，以及相对滑动后的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["connected-bodies", "friction"],
  encompasses: [],
  intro: t(
    `Pull a tablecloth slowly and the plates go with it; jerk it and they stay behind. A box on the bed of a lorry, a book on a sliding tray, a block on a board: one body rides on another, held only by friction between them. Here we find how hard the lower body can be pulled before the upper one slips, the friction that carries it until then, and how each moves once it slips.`,
    `慢慢拉桌布，盘子跟着走；猛地一拉，盘子留在原处。货车车厢里的箱子、托盘上的书、木板上的物块：一个物体放在另一个物体上，只靠两者间的摩擦力带动。本课求下面的物体最多能用多大的力拉而上面的物体不打滑、打滑前带动它的摩擦力，以及打滑后两者各自怎样运动。`,
  ),
  knowledgePoints: [largestPull, frictionOnTop, slipAccel],
};

// Bodies linked across a slope

/** SlopeLinkCase is a block of m1 kg on a slope of th degrees, tied over a pulley at the top to a hanging m2 kg, with friction mu. */
interface SlopeLinkCase {
  readonly m1: number;
  readonly m2: number;
  readonly th: number;
  readonly mu: number;
}

/** slopeLinkFigure draws the slope at its angle, the block, the pulley at the top and the hanging mass. */
const slopeLinkFigure = (c: SlopeLinkCase) => {
  const a = deg(c.th);
  const L = 200;
  const [x0, y0] = [20, 170];
  const [xt, yt] = [x0 + L * Math.cos(a), y0 - L * Math.sin(a)];
  const s = 0.55 * L;
  const [bx, by] = [x0 + s * Math.cos(a), y0 - s * Math.sin(a)];
  const [ux, uy] = [Math.cos(a), -Math.sin(a)];
  const [nx, ny] = [-Math.sin(a), -Math.cos(a)];
  const w = 34;
  const h = 22;
  const corner = (p: number, q: number) => `${r2(bx + ux * p + nx * q)} ${r2(by + uy * p + ny * q)}`;
  const d = 8 / Math.cos(a) + 2;
  const [px, py] = [xt + (h / 2 - 9) * nx + d * ux, yt + (h / 2 - 9) * ny + d * uy];
  const hx = px + 9;
  const body = [
    `<path d="M${x0} ${y0} H${r2(xt)} L${r2(xt)} ${r2(yt)} Z"/>`,
    `<path class="accent" d="M${corner(-w / 2, 0)} L${corner(w / 2, 0)} L${corner(w / 2, h)} L${corner(-w / 2, h)} Z"/>`,
    `<path d="M${r2(xt)} ${r2(yt)} L${r2(px)} ${r2(py)}" stroke-width="1"/>`,
    `<circle cx="${r2(px)}" cy="${r2(py)}" r="9"/>`,
    `<path d="M${corner(w / 2, h / 2)} L${r2(px + 9 * nx)} ${r2(py + 9 * ny)}" stroke-width="1"/>`,
    `<path d="M${r2(px + 9)} ${r2(py)} V${r2(py + 70)}" stroke-width="1"/>`,
    `<rect class="accent" x="${r2(hx - 13)}" y="${r2(py + 70)}" width="26" height="26"/>`,
    label(hx, py + 88, "m₂"),
    label(bx + nx * (h + 14), by + ny * (h + 14) + 4, "m₁"),
    label(x0 + 48, y0 - 6, "θ", "start"),
  ].join("");
  return fig(
    svg(300, 200, body),
    "A block of mass m₁ on a slope at angle θ is tied by a string over a pulley at the top of the slope to a mass m₂ hanging beside it.",
    "倾角为 θ 的斜面上有质量为 m₁ 的物块，用细绳跨过斜面顶端的滑轮与竖直悬挂的质量为 m₂ 的物体相连。",
  );
};

const smoothCases: readonly SlopeLinkCase[] = [
  { m1: 4, m2: 3, th: 30, mu: 0 },
  { m1: 2, m2: 2, th: 37, mu: 0 },
  { m1: 5, m2: 1, th: 30, mu: 0 },
  { m1: 3, m2: 4, th: 53, mu: 0 },
  { m1: 6, m2: 2, th: 45, mu: 0 },
  { m1: 1, m2: 2, th: 30, mu: 0 },
  { m1: 8, m2: 3, th: 20, mu: 0 },
  { m1: 2.5, m2: 1.5, th: 37, mu: 0 },
  { m1: 4, m2: 5, th: 60, mu: 0 },
  { m1: 10, m2: 2, th: 25, mu: 0 },
  { m1: 3, m2: 1, th: 45, mu: 0 },
  { m1: 1.5, m2: 3, th: 40, mu: 0 },
];

const linkAccel = quantityKP({
  id: "acceleration-across-a-smooth-slope",
  title: t("Acceleration of a block linked over the top of a slope", "跨过斜面顶端相连的物体的加速度"),
  explanation: t(
    `A block of mass $m_1$ on a smooth slope of angle $\\theta$ is tied by a light string, over a light smooth pulley at the top, to a hanging mass $m_2$. Along the string, two forces drive the pair in opposite senses: the hanging weight $m_2 g$, and the component of the block's weight down the slope, $m_1 g\\sin\\theta$. The tension is internal, and both bodies move with the same size of acceleration, so
$$a = \\frac{m_2 g - m_1 g\\sin\\theta}{m_1 + m_2}.$$
If this comes out positive, $m_2$ falls and the block goes up the slope; if negative, the block slides down and lifts $m_2$.

> **Watch out.** Only the part of the block's weight along the slope, $m_1 g\\sin\\theta$, acts along the string; the rest is balanced by the normal force. Do not use $m_1 g$ or $m_1 g\\cos\\theta$.`,
    `质量为 $m_1$ 的物块放在倾角为 $\\theta$ 的光滑斜面上，用轻绳跨过斜面顶端的光滑轻滑轮与悬挂的质量为 $m_2$ 的物体相连。沿绳方向有两个方向相反的驱动力：悬挂物体的重力 $m_2 g$，和物块重力沿斜面向下的分力 $m_1 g\\sin\\theta$。拉力是内力，两个物体加速度大小相同，所以
$$a = \\frac{m_2 g - m_1 g\\sin\\theta}{m_1 + m_2}$$
结果为正时 $m_2$ 下降、物块沿斜面上滑；为负时物块下滑，把 $m_2$ 提起。

> **注意。** 只有物块重力沿斜面的分力 $m_1 g\\sin\\theta$ 沿绳起作用，其余部分与支持力平衡。不要用 $m_1 g$ 或 $m_1 g\\cos\\theta$。`,
  ),
  cases: smoothCases,
  figure: slopeLinkFigure,
  make(c) {
    const s = Math.sin(deg(c.th));
    const a = (c.m2 * g - c.m1 * g * s) / (c.m1 + c.m2);
    const up = a > 0;
    return {
      prompt: ask(
        `A $${c.m1}\\ \\mathrm{kg}$ block on a smooth slope at $${c.th}^\\circ$ to the horizontal is tied by a light string, over a light smooth pulley at the top of the slope, to a $${c.m2}\\ \\mathrm{kg}$ mass hanging freely. The system is released from rest. Find the size of the acceleration.`,
        `质量为 $${c.m1}\\ \\mathrm{kg}$ 的物块放在倾角为 $${c.th}^\\circ$ 的光滑斜面上，用轻绳跨过斜面顶端的光滑轻滑轮与自由悬挂的 $${c.m2}\\ \\mathrm{kg}$ 物体相连。由静止释放，求加速度的大小。`,
        takeG,
      ),
      answer: fq(Math.abs(a)),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq((Math.abs(c.m2 - c.m1) * g) / (c.m1 + c.m2)),
          why: t(
            "Only the component $m_1 g\\sin\\theta$ of the block's weight acts along the slope.",
            "物块的重力只有沿斜面的分力 $m_1 g\\sin\\theta$ 起作用。",
          ),
        },
        {
          value: fq(Math.abs(c.m2 * g - c.m1 * g * Math.cos(deg(c.th))) / (c.m1 + c.m2)),
          why: t(
            "The component along the slope is $m_1 g\\sin\\theta$; $m_1 g\\cos\\theta$ presses into the slope.",
            "沿斜面的分力是 $m_1 g\\sin\\theta$；$m_1 g\\cos\\theta$ 是垂直压向斜面的分力。",
          ),
        },
        {
          value: fq(Math.abs(c.m2 * g - c.m1 * g * s) / c.m2),
          why: t("The net force accelerates both bodies, $m_1 + m_2$ in all.", "合力使两个物体一起加速，总质量是 $m_1 + m_2$。"),
        },
      ],
      solution: withCheck(
        t(
          `Along the string the hanging weight is $m_2 g = ${sh(c.m2 * g)}\\ \\mathrm{N}$ and the block's weight down the slope is $m_1 g\\sin\\theta = ${c.m1} \\times 9.8 \\times \\sin ${c.th}^\\circ \\approx ${sh(c.m1 * g * s)}\\ \\mathrm{N}$. ${up ? "The hanging weight is larger, so it falls and the block moves up the slope." : "The block's pull is larger, so it slides down and lifts the hanging mass."}\n\n$a = \\frac{|${sh(c.m2 * g)} - ${sh(c.m1 * g * s)}|}{${c.m1} + ${c.m2}} \\approx ${qty(fq(Math.abs(a)), "m/s^2")}$.`,
          `沿绳方向，悬挂物体的重力 $m_2 g = ${sh(c.m2 * g)}\\ \\mathrm{N}$，物块重力沿斜面向下的分力 $m_1 g\\sin\\theta = ${c.m1} \\times 9.8 \\times \\sin ${c.th}^\\circ \\approx ${sh(c.m1 * g * s)}\\ \\mathrm{N}$。${up ? "悬挂物体的重力较大，它下降，物块沿斜面上滑。" : "物块的下滑分力较大，它下滑并把悬挂物体提起。"}\n\n$a = \\frac{|${sh(c.m2 * g)} - ${sh(c.m1 * g * s)}|}{${c.m1} + ${c.m2}} \\approx ${qty(fq(Math.abs(a)), "m/s^2")}$。`,
        ),
        t(
          `The acceleration is less than $g = 9.8\\ \\mathrm{m/s^2}$, as it must be when one driving force is partly opposed by the other and both masses are moved. ✓`,
          `加速度小于 $g = 9.8\\ \\mathrm{m/s^2}$，这是必然的：一个驱动力被另一个部分抵消，且要带动两个物体。✓`,
        ),
      ),
    };
  },
});

const tensionCases: readonly SlopeLinkCase[] = [
  { m1: 4, m2: 3, th: 30, mu: 0 },
  { m1: 2, m2: 3, th: 37, mu: 0 },
  { m1: 5, m2: 4, th: 30, mu: 0 },
  { m1: 3, m2: 5, th: 53, mu: 0 },
  { m1: 6, m2: 5, th: 45, mu: 0 },
  { m1: 1, m2: 2, th: 30, mu: 0 },
  { m1: 8, m2: 4, th: 20, mu: 0 },
  { m1: 2.5, m2: 2, th: 37, mu: 0 },
  { m1: 4, m2: 6, th: 60, mu: 0 },
  { m1: 10, m2: 5, th: 25, mu: 0 },
  { m1: 3, m2: 3, th: 45, mu: 0 },
  { m1: 1.5, m2: 3, th: 40, mu: 0 },
];

const linkTension = quantityKP({
  id: "tension-across-a-smooth-slope",
  title: t("Tension in a string over the top of a slope", "跨过斜面顶端的绳中拉力"),
  explanation: t(
    `To find the tension, take one body on its own once $a$ is known. When the hanging mass falls with acceleration $a$,
$$m_2 g - T = m_2 a \\quad\\Rightarrow\\quad T = m_2(g - a).$$
Putting in $a$ gives the tidy result
$$T = \\frac{m_1 m_2 g(1 + \\sin\\theta)}{m_1 + m_2},$$
which holds whichever way the pair moves. The tension lies between the two pulls: less than $m_2 g$ when $m_2$ falls, more than $m_1 g\\sin\\theta$ when the block is dragged up.

> **Watch out.** The tension is not the hanging weight $m_2 g$ unless nothing accelerates. A falling mass is held back by less than its weight.`,
    `求出 $a$ 后，单独分析一个物体就能求拉力。悬挂物体以加速度 $a$ 下降时
$$m_2 g - T = m_2 a \\quad\\Rightarrow\\quad T = m_2(g - a)$$
代入 $a$ 得到简洁的结果
$$T = \\frac{m_1 m_2 g(1 + \\sin\\theta)}{m_1 + m_2}$$
无论两者向哪个方向运动它都成立。拉力介于两个驱动力之间：$m_2$ 下降时小于 $m_2 g$，物块被拉上斜面时大于 $m_1 g\\sin\\theta$。

> **注意。** 除非没有加速度，拉力并不等于悬挂物体的重力 $m_2 g$。正在加速下落的物体受到的拉力小于它的重力。`,
  ),
  cases: tensionCases,
  figure: slopeLinkFigure,
  make(c) {
    const s = Math.sin(deg(c.th));
    const T = (c.m1 * c.m2 * g * (1 + s)) / (c.m1 + c.m2);
    const a = (c.m2 * g - c.m1 * g * s) / (c.m1 + c.m2);
    return {
      prompt: ask(
        `A $${c.m1}\\ \\mathrm{kg}$ block on a smooth slope at $${c.th}^\\circ$ to the horizontal is tied by a light string, over a light smooth pulley at the top of the slope, to a $${c.m2}\\ \\mathrm{kg}$ mass hanging freely. The system is released from rest. Find the tension in the string while they move.`,
        `质量为 $${c.m1}\\ \\mathrm{kg}$ 的物块放在倾角为 $${c.th}^\\circ$ 的光滑斜面上，用轻绳跨过斜面顶端的光滑轻滑轮与自由悬挂的 $${c.m2}\\ \\mathrm{kg}$ 物体相连。由静止释放，求运动过程中绳的拉力。`,
        takeG,
      ),
      answer: fq(T),
      unit: "N",
      mistakes: [
        {
          value: fq(c.m2 * g),
          why: t("The hanging mass accelerates, so the tension is not its weight.", "悬挂物体在加速运动，拉力不等于它的重力。"),
        },
        {
          value: fq(c.m1 * g * s),
          why: t("That is the block's weight along the slope; the block accelerates too.", "这是物块重力沿斜面的分力；物块也在加速。"),
        },
        {
          value: fq(c.m2 * (g + Math.abs(a))),
          why: t("The sign of $a$ is reversed: work out which way the pair moves first.", "$a$ 的方向弄反了：先判断两者向哪个方向运动。"),
        },
      ],
      solution: withCheck(
        t(
          `First, $a = \\frac{m_2 g - m_1 g\\sin\\theta}{m_1 + m_2} = \\frac{${sh(c.m2 * g)} - ${sh(c.m1 * g * s)}}{${c.m1 + c.m2}} \\approx ${sh(a)}\\ \\mathrm{m/s^2}$, positive when $m_2$ falls.\n\nFor the hanging mass, $T = m_2(g - a) = ${c.m2}(9.8 - (${sh(a)})) \\approx ${qty(fq(T), "N")}$.`,
          `先求 $a = \\frac{m_2 g - m_1 g\\sin\\theta}{m_1 + m_2} = \\frac{${sh(c.m2 * g)} - ${sh(c.m1 * g * s)}}{${c.m1 + c.m2}} \\approx ${sh(a)}\\ \\mathrm{m/s^2}$，$m_2$ 下降时为正。\n\n对悬挂物体，$T = m_2(g - a) = ${c.m2}(9.8 - (${sh(a)})) \\approx ${qty(fq(T), "N")}$。`,
        ),
        t(
          `For the block, $T - m_1 g\\sin\\theta = ${sh(T)} - ${sh(c.m1 * g * s)} \\approx ${sh(T - c.m1 * g * s)}\\ \\mathrm{N}$ should equal $m_1 a = ${sh(c.m1 * a)}\\ \\mathrm{N}$, and it does. ✓`,
          `对物块，$T - m_1 g\\sin\\theta = ${sh(T)} - ${sh(c.m1 * g * s)} \\approx ${sh(T - c.m1 * g * s)}\\ \\mathrm{N}$ 应等于 $m_1 a = ${sh(c.m1 * a)}\\ \\mathrm{N}$，确实相等。✓`,
        ),
      ),
    };
  },
});

const roughCases: readonly SlopeLinkCase[] = [
  { m1: 4, m2: 0, th: 30, mu: 0.2 },
  { m1: 2, m2: 0, th: 37, mu: 0.3 },
  { m1: 5, m2: 0, th: 30, mu: 0.4 },
  { m1: 3, m2: 0, th: 53, mu: 0.25 },
  { m1: 6, m2: 0, th: 45, mu: 0.1 },
  { m1: 10, m2: 0, th: 20, mu: 0.5 },
  { m1: 8, m2: 0, th: 25, mu: 0.3 },
  { m1: 2.5, m2: 0, th: 40, mu: 0.2 },
  { m1: 1.5, m2: 0, th: 30, mu: 0.6 },
  { m1: 12, m2: 0, th: 15, mu: 0.35 },
  { m1: 7, m2: 0, th: 35, mu: 0.15 },
  { m1: 3.5, m2: 0, th: 50, mu: 0.4 },
];

const roughStart = quantityKP({
  id: "hanging-mass-to-start-a-block-up-a-rough-slope",
  title: t("The hanging mass that starts a block up a rough slope", "使物块沿粗糙斜面上滑的悬挂质量"),
  explanation: t(
    `On a rough slope, friction opposes whichever way the block tends to move. For the hanging mass to start the block **up** the slope, its weight must overcome both the block's weight along the slope and the greatest static friction, which now points **down** the slope:
$$m_2 g = m_1 g\\sin\\theta + \\mu_s m_1 g\\cos\\theta \\quad\\Rightarrow\\quad m_2 = m_1(\\sin\\theta + \\mu_s\\cos\\theta).$$
The normal force on the block is $m_1 g\\cos\\theta$, since the string pulls along the slope. Any hanging mass between $m_1(\\sin\\theta - \\mu_s\\cos\\theta)$ and this value leaves the block at rest.

> **Watch out.** Friction points down the slope when the block is about to move up. Using $\\sin\\theta - \\mu_s\\cos\\theta$ gives the least mass that stops it sliding down instead.`,
    `在粗糙斜面上，摩擦力阻碍物块的运动趋势。要让悬挂物体把物块**向上**拉动，它的重力必须克服物块重力沿斜面的分力和最大静摩擦力，此时摩擦力沿斜面**向下**：
$$m_2 g = m_1 g\\sin\\theta + \\mu_s m_1 g\\cos\\theta \\quad\\Rightarrow\\quad m_2 = m_1(\\sin\\theta + \\mu_s\\cos\\theta)$$
绳沿斜面拉，所以物块受到的支持力为 $m_1 g\\cos\\theta$。悬挂质量介于 $m_1(\\sin\\theta - \\mu_s\\cos\\theta)$ 与这个值之间时，物块保持静止。

> **注意。** 物块将要上滑时摩擦力沿斜面向下。用 $\\sin\\theta - \\mu_s\\cos\\theta$ 求出的是使物块不下滑的最小质量。`,
  ),
  cases: roughCases,
  figure: slopeLinkFigure,
  make(c) {
    const [s, co] = [Math.sin(deg(c.th)), Math.cos(deg(c.th))];
    const m2 = c.m1 * (s + c.mu * co);
    return {
      prompt: ask(
        `A $${c.m1}\\ \\mathrm{kg}$ block rests on a rough slope at $${c.th}^\\circ$ to the horizontal; the coefficient of static friction is $${c.mu}$. A light string runs from the block up the slope, over a light smooth pulley at the top, to a hanging pan. What is the smallest mass in the pan, pan included, that starts the block moving up the slope?`,
        `质量为 $${c.m1}\\ \\mathrm{kg}$ 的物块静止在倾角为 $${c.th}^\\circ$ 的粗糙斜面上，静摩擦因数为 $${c.mu}$。轻绳从物块沿斜面向上，跨过斜面顶端的光滑轻滑轮连着一个悬挂的盘子。盘子连同其中物体的质量至少多大，才能使物块开始沿斜面上滑？`,
      ),
      answer: fq(m2),
      unit: "kg",
      mistakes: [
        {
          value: fq(c.m1 * s),
          why: t("That leaves out friction, which holds the block back.", "这漏掉了阻碍物块运动的摩擦力。"),
        },
        {
          value: fq(c.m1 * (s - c.mu * co)),
          why: t(
            "When the block is about to move up, friction points down the slope: add it.",
            "物块将要上滑时，摩擦力沿斜面向下，要加上它。",
          ),
        },
        {
          value: fq(c.m1 * (s + c.mu)),
          why: t(
            "The normal force is $m_1 g\\cos\\theta$, so friction is $\\mu_s m_1 g\\cos\\theta$.",
            "支持力是 $m_1 g\\cos\\theta$，所以摩擦力是 $\\mu_s m_1 g\\cos\\theta$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `About to move up, the block is held back by $m_1 g\\sin\\theta$ and by the greatest static friction $\\mu_s m_1 g\\cos\\theta$, both down the slope. The string's pull, $m_2 g$, must equal their sum.\n\n$m_2 = m_1(\\sin\\theta + \\mu_s\\cos\\theta) = ${c.m1}(\\sin ${c.th}^\\circ + ${c.mu}\\cos ${c.th}^\\circ) \\approx ${qty(fq(m2), "kg")}$.`,
          `物块将要上滑时，阻碍它的是沿斜面向下的 $m_1 g\\sin\\theta$ 和最大静摩擦力 $\\mu_s m_1 g\\cos\\theta$。绳的拉力 $m_2 g$ 必须等于两者之和。\n\n$m_2 = m_1(\\sin\\theta + \\mu_s\\cos\\theta) = ${c.m1}(\\sin ${c.th}^\\circ + ${c.mu}\\cos ${c.th}^\\circ) \\approx ${qty(fq(m2), "kg")}$。`,
        ),
        t(
          `Without friction it would take only $m_1\\sin\\theta \\approx ${sh(c.m1 * s)}\\ \\mathrm{kg}$; friction against the motion must raise this, and $${sh(m2)} > ${sh(c.m1 * s)}$. ✓`,
          `没有摩擦时只需 $m_1\\sin\\theta \\approx ${sh(c.m1 * s)}\\ \\mathrm{kg}$；阻碍运动的摩擦力必然使它增大，$${sh(m2)} > ${sh(c.m1 * s)}$。✓`,
        ),
      ),
    };
  },
});

/** bodiesLinkedAcrossASlope is the topic of a block on a slope tied over a pulley at the top to a hanging mass. */
export const bodiesLinkedAcrossASlope: TopicDef = {
  id: "bodies-linked-across-a-slope",
  title: t("Bodies Linked over the Top of a Slope", "跨过斜面顶端相连的物体"),
  summary: t(
    "Find the acceleration and the tension when a block on a slope is tied over a pulley to a hanging mass, and the mass that starts it up a rough slope.",
    "求斜面上的物块跨过滑轮与悬挂物体相连时的加速度和绳中拉力，以及使它沿粗糙斜面上滑的悬挂质量。",
  ),
  strand: "mechanics",
  prerequisites: ["connected-bodies", "slopes-with-friction"],
  encompasses: [],
  intro: t(
    `A cable car hauled up a hill by a falling counterweight, a sledge dragged up a bank by a rope over a post, a trolley on a ramp tied to a weight in a lab: a body on a slope linked over the top to a hanging mass. Two pulls compete along the string, the hanging weight and the slope's share of the block's weight, and on a rough slope friction joins in. Here we find how the pair moves, the tension that links them, and the weight that just starts the block up.`,
    `靠下落的配重拉上山的缆车、用绕过木桩的绳拉上斜坡的雪橇、实验室里与砝码相连的斜面小车：斜面上的物体跨过顶端与悬挂物体相连。沿绳有两个相互竞争的力：悬挂物体的重力，和物块重力沿斜面的分力；在粗糙斜面上还要加上摩擦力。本课求两者怎样运动、连接它们的绳的拉力，以及恰好使物块上滑的悬挂重量。`,
  ),
  knowledgePoints: [linkAccel, linkTension, roughStart],
};

// Gravitational forces from two bodies

const M_EARTH = 5.97e24;
const M_MOON = 7.35e22;
const D_MOON = 3.84e8;

/** SpacecraftCase is a spacecraft of m kg on the line from the Earth to the Moon, x × 10⁸ m from the Earth's centre. */
interface SpacecraftCase {
  readonly m: number;
  readonly x: number;
}

const spacecraftCases: readonly SpacecraftCase[] = [
  { m: 1000, x: 2.5 },
  { m: 2000, x: 2.8 },
  { m: 500, x: 3 },
  { m: 1500, x: 2.6 },
  { m: 3000, x: 3.1 },
  { m: 800, x: 3.2 },
  { m: 1200, x: 3.6 },
  { m: 2500, x: 3.7 },
  { m: 600, x: 3.3 },
  { m: 4000, x: 2.9 },
  { m: 1800, x: 3.75 },
  { m: 900, x: 3.8 },
];

const netPull = quantityKP({
  id: "net-gravitational-force-between-two-bodies",
  title: t("The net pull of two bodies on a line", "两个天体在连线上的合引力"),
  explanation: t(
    `Every mass pulls on every other, and the pulls simply add as vectors. On the line between two bodies of masses $M_1$ and $M_2$ a distance $D$ apart, a body of mass $m$ at distance $x$ from $M_1$ is pulled towards $M_1$ by $\\frac{GM_1 m}{x^{2}}$ and towards $M_2$ by $\\frac{GM_2 m}{(D - x)^{2}}$. These point in **opposite** directions, so the net force is their difference,
$$F = \\left|\\frac{GM_1 m}{x^{2}} - \\frac{GM_2 m}{(D - x)^{2}}\\right|,$$
towards whichever pull is larger. Distances are measured between centres.

> **Watch out.** Between the two bodies the pulls oppose each other: subtract, do not add. And use the distance to each centre, $x$ and $D - x$, not $D$ for both.`,
    `任意两个质量之间都有引力，几个引力按矢量相加。质量为 $M_1$、$M_2$ 的两个天体相距 $D$，质量为 $m$ 的物体在两者连线上、距 $M_1$ 为 $x$ 处，受到指向 $M_1$ 的引力 $\\frac{GM_1 m}{x^{2}}$ 和指向 $M_2$ 的引力 $\\frac{GM_2 m}{(D - x)^{2}}$。两者方向**相反**，合力等于它们的差：
$$F = \\left|\\frac{GM_1 m}{x^{2}} - \\frac{GM_2 m}{(D - x)^{2}}\\right|$$
方向指向较大的那个引力。距离都从球心量起。

> **注意。** 在两个天体之间，两个引力方向相反，要相减而不是相加。到两个球心的距离分别是 $x$ 和 $D - x$，不能都用 $D$。`,
  ),
  cases: spacecraftCases,
  make(c) {
    const x = c.x * 1e8;
    const FE = (G * M_EARTH * c.m) / (x * x);
    const FM = (G * M_MOON * c.m) / ((D_MOON - x) * (D_MOON - x));
    const F = Math.abs(FE - FM);
    const toEarth = FE > FM;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ spacecraft is on the line between the centres of the Earth and the Moon, $${sci(c.x, 8)}\\ \\mathrm{m}$ from the Earth's centre. The Earth's mass is $5.97 \\times 10^{24}\\ \\mathrm{kg}$, the Moon's is $7.35 \\times 10^{22}\\ \\mathrm{kg}$, and their centres are $3.84 \\times 10^{8}\\ \\mathrm{m}$ apart. Find the size of the net gravitational force on the spacecraft.`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的飞船位于地球中心与月球中心的连线上，距地球中心 $${sci(c.x, 8)}\\ \\mathrm{m}$。地球质量为 $5.97 \\times 10^{24}\\ \\mathrm{kg}$，月球质量为 $7.35 \\times 10^{22}\\ \\mathrm{kg}$，两者中心相距 $3.84 \\times 10^{8}\\ \\mathrm{m}$。求飞船受到的合引力的大小。`,
        takeBigG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(FE + FM),
          why: t("The two pulls point in opposite directions: subtract them.", "两个引力方向相反，应当相减。"),
        },
        {
          value: fq(toEarth ? FE : FM),
          why: t(
            `That is only the ${toEarth ? "Earth's" : "Moon's"} pull; the ${toEarth ? "Moon" : "Earth"} pulls the other way.`,
            `这只是${toEarth ? "地球" : "月球"}的引力；${toEarth ? "月球" : "地球"}向另一侧拉它。`,
          ),
        },
        {
          value: fq(Math.abs(FE - (G * M_MOON * c.m) / (x * x))),
          why: t("The Moon's distance from the spacecraft is $D - x$, not $x$.", "月球到飞船的距离是 $D - x$，不是 $x$。"),
        },
      ],
      solution: withCheck(
        t(
          `The Earth pulls with $\\frac{GM_E m}{x^{2}} \\approx ${sh(FE)}\\ \\mathrm{N}$. The Moon is $D - x = ${sh((D_MOON - x) / 1e8)} \\times 10^{8}\\ \\mathrm{m}$ away and pulls the other way with $\\frac{GM_M m}{(D - x)^{2}} \\approx ${sh(FM)}\\ \\mathrm{N}$.\n\nThe net force is $|${sh(FE)} - ${sh(FM)}| \\approx ${qty(fq(F), "N")}$, towards the ${toEarth ? "Earth" : "Moon"}.`,
          `地球的引力为 $\\frac{GM_E m}{x^{2}} \\approx ${sh(FE)}\\ \\mathrm{N}$。月球距飞船 $D - x = ${sh((D_MOON - x) / 1e8)} \\times 10^{8}\\ \\mathrm{m}$，向另一侧的引力为 $\\frac{GM_M m}{(D - x)^{2}} \\approx ${sh(FM)}\\ \\mathrm{N}$。\n\n合力为 $|${sh(FE)} - ${sh(FM)}| \\approx ${qty(fq(F), "N")}$，指向${toEarth ? "地球" : "月球"}。`,
        ),
        t(
          `The pulls balance about $3.46 \\times 10^{8}\\ \\mathrm{m}$ from the Earth. The spacecraft is ${toEarth ? "nearer the Earth than that, so the Earth wins" : "beyond that point, so the Moon wins"}, as found. ✓`,
          `两个引力在距地球约 $3.46 \\times 10^{8}\\ \\mathrm{m}$ 处平衡。飞船${toEarth ? "比这个位置更靠近地球，所以地球的引力较大" : "在这个位置之外，所以月球的引力较大"}，与结果相符。✓`,
        ),
      ),
    };
  },
});

/** BalanceCase is a pair of bodies of M1 and M2 × 10³⁰ kg whose centres are D × 10¹¹ m apart. */
interface BalanceCase {
  readonly M1: number;
  readonly M2: number;
  readonly D: number;
}

const balanceCases: readonly BalanceCase[] = [
  { M1: 4, M2: 1, D: 3 },
  { M1: 9, M2: 1, D: 2 },
  { M1: 16, M2: 1, D: 5 },
  { M1: 2, M2: 0.5, D: 4 },
  { M1: 25, M2: 1, D: 6 },
  { M1: 3, M2: 0.75, D: 8 },
  { M1: 1.8, M2: 0.2, D: 3 },
  { M1: 6.4, M2: 0.1, D: 4 },
  { M1: 10, M2: 0.4, D: 5 },
  { M1: 2.5, M2: 1, D: 3.5 },
  { M1: 4.5, M2: 0.5, D: 9 },
  { M1: 3.6, M2: 0.9, D: 1.5 },
];

const balancePoint = quantityKP({
  id: "where-two-gravitational-pulls-balance",
  title: t("Where two gravitational pulls balance", "两个引力平衡的位置"),
  explanation: t(
    `Between two bodies there is one point where their pulls on any mass cancel. At distance $x$ from $M_1$,
$$\\frac{GM_1 m}{x^{2}} = \\frac{GM_2 m}{(D - x)^{2}} \\quad\\Rightarrow\\quad \\frac{x}{D - x} = \\sqrt{\\frac{M_1}{M_2}}.$$
So
$$x = \\frac{D}{1 + \\sqrt{M_2/M_1}}.$$
The test mass $m$ cancels: the point is the same for any body. It lies nearer the smaller mass, but not as near as the ratio of the masses suggests, because distance enters squared.

> **Watch out.** Distances divide in the ratio of the **square roots** of the masses, not of the masses themselves. And the point is not halfway unless the masses are equal.`,
    `在两个天体之间有一个点，任何物体在那里受到的两个引力相互抵消。设该点距 $M_1$ 为 $x$：
$$\\frac{GM_1 m}{x^{2}} = \\frac{GM_2 m}{(D - x)^{2}} \\quad\\Rightarrow\\quad \\frac{x}{D - x} = \\sqrt{\\frac{M_1}{M_2}}$$
所以
$$x = \\frac{D}{1 + \\sqrt{M_2/M_1}}$$
试探物体的质量 $m$ 约去了：这个点对任何物体都一样。它更靠近质量较小的天体，但没有质量之比显示的那么近，因为距离是以平方出现的。

> **注意。** 两段距离之比等于质量之比的**平方根**，而不是质量之比本身。除非两个质量相等，这个点不在正中间。`,
  ),
  cases: balanceCases,
  make(c) {
    const D = c.D * 1e11;
    const x = D / (1 + Math.sqrt(c.M2 / c.M1));
    return {
      prompt: ask(
        `Two stars of masses $${sci(c.M1, 30)}\\ \\mathrm{kg}$ and $${sci(c.M2, 30)}\\ \\mathrm{kg}$ have centres $${sci(c.D, 11)}\\ \\mathrm{m}$ apart. On the line between them, how far from the centre of the heavier star is the point where their gravitational pulls on a small body cancel?`,
        `两颗恒星的质量分别为 $${sci(c.M1, 30)}\\ \\mathrm{kg}$ 和 $${sci(c.M2, 30)}\\ \\mathrm{kg}$，中心相距 $${sci(c.D, 11)}\\ \\mathrm{m}$。在两者连线上，它们对一个小物体的引力相互抵消的点距较重恒星的中心多远？`,
      ),
      answer: fq(x),
      unit: "m",
      mistakes: [
        {
          value: fq((D * c.M1) / (c.M1 + c.M2)),
          why: t(
            "The distances divide in the ratio of the square roots of the masses, since gravity goes as $\\frac{1}{r^2}$.",
            "引力与 $\\frac{1}{r^2}$ 成正比，所以两段距离之比等于质量之比的平方根。",
          ),
        },
        {
          value: fq(D / 2),
          why: t("The point is only halfway when the masses are equal.", "只有两个质量相等时，这个点才在正中间。"),
        },
        {
          value: fq(D - x),
          why: t("That is the distance from the lighter star; the point lies nearer it.", "这是到较轻恒星的距离；平衡点离它更近。"),
        },
      ],
      solution: withCheck(
        t(
          `Setting the pulls equal, $\\frac{x}{D - x} = \\sqrt{\\frac{M_1}{M_2}} = \\sqrt{\\frac{${c.M1}}{${c.M2}}} \\approx ${sh(Math.sqrt(c.M1 / c.M2))}$.\n\n$x = \\frac{D}{1 + \\sqrt{M_2/M_1}} = \\frac{${sci(c.D, 11)}}{1 + ${sh(Math.sqrt(c.M2 / c.M1))}} \\approx ${qty(fq(x), "m")}$.`,
          `令两个引力相等：$\\frac{x}{D - x} = \\sqrt{\\frac{M_1}{M_2}} = \\sqrt{\\frac{${c.M1}}{${c.M2}}} \\approx ${sh(Math.sqrt(c.M1 / c.M2))}$。\n\n$x = \\frac{D}{1 + \\sqrt{M_2/M_1}} = \\frac{${sci(c.D, 11)}}{1 + ${sh(Math.sqrt(c.M2 / c.M1))}} \\approx ${qty(fq(x), "m")}$。`,
        ),
        t(
          `The ratio of the squared distances is $\\left(\\frac{x}{D - x}\\right)^{2} \\approx ${sh((x / (D - x)) ** 2)}$, equal to $\\frac{M_1}{M_2} = ${sh(c.M1 / c.M2)}$, so the pulls do cancel. ✓`,
          `距离平方之比 $\\left(\\frac{x}{D - x}\\right)^{2} \\approx ${sh((x / (D - x)) ** 2)}$，等于 $\\frac{M_1}{M_2} = ${sh(c.M1 / c.M2)}$，两个引力确实抵消。✓`,
        ),
      ),
    };
  },
});

/** CornerCase is a small sphere of m kg with a sphere of MA kg a m away and a sphere of MB kg b m away at right angles. */
interface CornerCase {
  readonly m: number;
  readonly MA: number;
  readonly a: number;
  readonly MB: number;
  readonly b: number;
}

const cornerCases: readonly CornerCase[] = [
  { m: 1, MA: 100, a: 0.2, MB: 50, b: 0.1 },
  { m: 2, MA: 200, a: 0.1, MB: 100, b: 0.15 },
  { m: 0.5, MA: 150, a: 0.1, MB: 150, b: 0.2 },
  { m: 1, MA: 80, a: 0.05, MB: 120, b: 0.1 },
  { m: 3, MA: 100, a: 0.2, MB: 200, b: 0.25 },
  { m: 2, MA: 60, a: 0.1, MB: 90, b: 0.12 },
  { m: 1.5, MA: 120, a: 0.15, MB: 90, b: 0.1 },
  { m: 0.8, MA: 200, a: 0.25, MB: 40, b: 0.05 },
  { m: 2.5, MA: 50, a: 0.1, MB: 150, b: 0.3 },
  { m: 1, MA: 300, a: 0.3, MB: 100, b: 0.1 },
  { m: 4, MA: 70, a: 0.2, MB: 50, b: 0.14 },
  { m: 1.2, MA: 160, a: 0.2, MB: 80, b: 0.08 },
];

/** cornerFigure draws the small sphere at the corner with the two large spheres along perpendicular lines. */
const cornerFigure = (c: CornerCase) => {
  const s = Math.min(170 / c.a, 120 / c.b);
  const [x0, y0] = [40, 150];
  const [xa, yb] = [x0 + c.a * s, y0 - c.b * s];
  const body = [
    `<path d="M${x0 + 5} ${y0} H${r2(xa - 14)} M${x0} ${y0 - 5} V${r2(yb + 12)}" stroke-dasharray="4 3" stroke-width="1"/>`,
    `<circle class="accent" cx="${x0}" cy="${y0}" r="5"/>`,
    `<circle cx="${r2(xa)}" cy="${y0}" r="14"/>`,
    `<circle cx="${x0}" cy="${r2(yb)}" r="12"/>`,
    label(x0 - 12, y0 + 18, "m"),
    label(xa, y0 + 4.5, "A"),
    label(x0, yb + 4.5, "B"),
    label((x0 + xa) / 2, y0 + 18, "a"),
    label(x0 - 10, (y0 + yb) / 2 + 4, "b", "end"),
  ].join("");
  return fig(
    svg(260, 180, body),
    "A small sphere m at a corner, with large sphere A a distance a away along one line and large sphere B a distance b away along a line at right angles to it.",
    "小球 m 位于直角的顶点，大球 A 沿一条线距它 a，大球 B 沿与之垂直的另一条线距它 b。",
  );
};

const cornerPull = quantityKP({
  id: "net-gravitational-force-at-right-angles",
  title: t("The net pull of two bodies at right angles", "互相垂直的两个引力的合力"),
  explanation: t(
    `When two bodies pull a mass $m$ along lines at right angles, the two pulls are perpendicular vectors. Find each from Newton's law of gravitation,
$$F_A = \\frac{GM_A m}{a^{2}}, \\qquad F_B = \\frac{GM_B m}{b^{2}},$$
then add them by Pythagoras:
$$F = \\sqrt{F_A^{2} + F_B^{2}},$$
at an angle $\\tan^{-1}\\frac{F_B}{F_A}$ from the line to A. Between ordinary objects these forces are tiny, millionths of a newton, which is why Cavendish needed a delicate torsion balance to measure $G$.

> **Watch out.** Perpendicular forces do not add as numbers: $F_A + F_B$ overstates the pull. Square, add, then take the square root.`,
    `两个物体沿互相垂直的直线吸引质量为 $m$ 的物体时，两个引力是互相垂直的矢量。先由万有引力定律分别求出
$$F_A = \\frac{GM_A m}{a^{2}}, \\qquad F_B = \\frac{GM_B m}{b^{2}}$$
再用勾股定理相加：
$$F = \\sqrt{F_A^{2} + F_B^{2}}$$
方向与指向 A 的直线成 $\\tan^{-1}\\frac{F_B}{F_A}$ 角。普通物体之间的引力非常小，只有百万分之几牛，所以卡文迪什要用精密的扭秤才能测出 $G$。

> **注意。** 互相垂直的力不能按数值相加：$F_A + F_B$ 偏大。要先平方、相加，再开方。`,
  ),
  cases: cornerCases,
  figure: cornerFigure,
  make(c) {
    const FA = (G * c.MA * c.m) / (c.a * c.a);
    const FB = (G * c.MB * c.m) / (c.b * c.b);
    const F = Math.hypot(FA, FB);
    const u = 1e6;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ lead sphere sits at the corner of a right angle. A $${c.MA}\\ \\mathrm{kg}$ sphere A is $${c.a}\\ \\mathrm{m}$ away along one arm and a $${c.MB}\\ \\mathrm{kg}$ sphere B is $${c.b}\\ \\mathrm{m}$ away along the other, distances between centres. Find the size of the net gravitational force of A and B on the small sphere, in micronewtons.`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的铅球位于一个直角的顶点。质量为 $${c.MA}\\ \\mathrm{kg}$ 的球 A 沿一条边距它 $${c.a}\\ \\mathrm{m}$，质量为 $${c.MB}\\ \\mathrm{kg}$ 的球 B 沿另一条边距它 $${c.b}\\ \\mathrm{m}$（均为球心间距离）。求 A、B 对小球的合引力的大小，以微牛为单位。`,
        takeBigG,
      ),
      answer: fq(F * u),
      unit: MICRO_N,
      mistakes: [
        {
          value: fq((FA + FB) * u),
          why: t("The two pulls are at right angles: add them by Pythagoras.", "两个引力互相垂直，要用勾股定理相加。"),
        },
        {
          value: fq(Math.abs(FA - FB) * u),
          why: t("The pulls are perpendicular, not opposite.", "两个引力互相垂直，不是方向相反。"),
        },
        {
          value: fq(G * c.m * Math.hypot(c.MA / c.a, c.MB / c.b) * u),
          why: t("Gravity falls off as the square of the distance.", "引力与距离的平方成反比。"),
        },
      ],
      solution: withCheck(
        t(
          `$F_A = \\frac{GM_A m}{a^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${c.MA} \\times ${c.m}}{${c.a}^{2}} \\approx ${sh(FA * u)}\\ \\mathrm{\\mu N}$ and $F_B = \\frac{GM_B m}{b^{2}} \\approx ${sh(FB * u)}\\ \\mathrm{\\mu N}$, at right angles.\n\n$F = \\sqrt{F_A^{2} + F_B^{2}} \\approx ${qty(fq(F * u), MICRO_N)}$.`,
          `$F_A = \\frac{GM_A m}{a^{2}} = \\frac{6.67 \\times 10^{-11} \\times ${c.MA} \\times ${c.m}}{${c.a}^{2}} \\approx ${sh(FA * u)}\\ \\mathrm{\\mu N}$，$F_B = \\frac{GM_B m}{b^{2}} \\approx ${sh(FB * u)}\\ \\mathrm{\\mu N}$，两者互相垂直。\n\n$F = \\sqrt{F_A^{2} + F_B^{2}} \\approx ${qty(fq(F * u), MICRO_N)}$。`,
        ),
        t(
          `The resultant of two perpendicular forces lies between the larger one, $${sh(Math.max(FA, FB) * u)}$, and their sum, $${sh((FA + FB) * u)}$; $${sh(F * u)}\\ \\mathrm{\\mu N}$ does. ✓`,
          `两个互相垂直的力的合力介于较大的那个力 $${sh(Math.max(FA, FB) * u)}$ 与两者之和 $${sh((FA + FB) * u)}$ 之间；$${sh(F * u)}\\ \\mathrm{\\mu N}$ 符合。✓`,
        ),
      ),
    };
  },
});

/** gravitationalForcesOfTwoBodies is the topic of adding the gravitational pulls of two bodies on a third. */
export const gravitationalForcesOfTwoBodies: TopicDef = {
  id: "gravitational-forces-of-two-bodies",
  title: t("Gravitational Forces of Two Bodies", "两个物体的引力的合成"),
  summary: t(
    "Add the gravitational pulls of two bodies on a third: on the line between them, at the point where they balance, and at right angles.",
    "把两个物体对第三个物体的引力相加：在两者连线上、在引力平衡点，以及两个引力互相垂直时。",
  ),
  strand: "mechanics",
  prerequisites: ["universal-gravitation"],
  encompasses: [],
  intro: t(
    `A spacecraft on its way to the Moon is pulled back by the Earth and forward by the Moon; somewhere on the way the two pulls balance. Newton's law gives the pull of one body on another, and pulls from several bodies add as vectors, like any other forces. Here we add two pulls along a line, find where they cancel, and combine two pulls at right angles.`,
    `飞往月球的飞船被地球向后拉、被月球向前拉，途中某处两个引力恰好平衡。牛顿的万有引力定律给出一个物体对另一个物体的引力，几个物体的引力像其他力一样按矢量相加。本课把同一直线上的两个引力相加，求它们抵消的位置，并合成两个互相垂直的引力。`,
  ),
  knowledgePoints: [netPull, balancePoint, cornerPull],
};

// Work by external forces on a system

/** LiftCase is a crate of m kg pulled straight up by a steady force of F newtons through h metres from rest. */
interface LiftCase {
  readonly m: number;
  readonly F: number;
  readonly h: number;
}

const liftCases: readonly LiftCase[] = [
  { m: 20, F: 250, h: 3 },
  { m: 10, F: 130, h: 5 },
  { m: 50, F: 600, h: 2 },
  { m: 5, F: 70, h: 4 },
  { m: 30, F: 350, h: 6 },
  { m: 8, F: 100, h: 2.5 },
  { m: 15, F: 200, h: 3.5 },
  { m: 40, F: 450, h: 1.5 },
  { m: 2, F: 30, h: 10 },
  { m: 25, F: 300, h: 4 },
  { m: 60, F: 700, h: 2 },
  { m: 12, F: 150, h: 8 },
];

const liftSpeed = quantityKP({
  id: "speed-after-a-lifting-force",
  title: t("Speed after an outside force lifts a load", "外力提升物体后的速度"),
  explanation: t(
    `Choose a **system** and sort the forces: those inside it trade energy between its parts; those from outside change its total energy. For a crate and the Earth together, gravity is internal and shows up as potential energy, while a rope's pull $F$ comes from outside. The work it does goes into the system's energy:
$$W_{\\text{ext}} = \\Delta K + \\Delta U \\quad\\Rightarrow\\quad Fh = \\tfrac12 mv^{2} + mgh,$$
so a load lifted from rest through $h$ moves at $v = \\sqrt{\\frac{2(F - mg)h}{m}}$. Only the excess of the pull over the weight speeds it up.

> **Watch out.** Count gravity once: either as potential energy of the crate–Earth system, or as work done by an outside force on the crate alone, never both. Leaving it out altogether gives $\\sqrt{2Fh/m}$, too fast.`,
    `先选定**系统**，再把力分类：系统内部的力只在各部分之间转移能量；来自外部的力改变系统的总能量。把箱子和地球看作一个系统，重力是内力，以势能的形式出现；绳的拉力 $F$ 来自外部，它做的功变为系统的能量：
$$W_{\\text{外}} = \\Delta K + \\Delta U \\quad\\Rightarrow\\quad Fh = \\tfrac12 mv^{2} + mgh$$
所以物体从静止被提升 $h$ 后速度为 $v = \\sqrt{\\frac{2(F - mg)h}{m}}$。只有拉力超出重力的部分使它加速。

> **注意。** 重力只能算一次：要么作为箱子与地球系统的势能，要么作为外力对箱子单独做的功，不能两者都算。完全不算重力会得到偏大的 $\\sqrt{2Fh/m}$。`,
  ),
  cases: liftCases,
  make(c) {
    const v = Math.sqrt((2 * (c.F - c.m * g) * c.h) / c.m);
    return {
      prompt: ask(
        `A crane cable lifts a $${c.m}\\ \\mathrm{kg}$ crate straight up from rest with a steady force of $${c.F}\\ \\mathrm{N}$. Taking the crate and the Earth as the system, use energy to find how fast the crate is moving after it has risen $${c.h}\\ \\mathrm{m}$.`,
        `起重机的钢索以 $${c.F}\\ \\mathrm{N}$ 的恒力把质量为 $${c.m}\\ \\mathrm{kg}$ 的箱子由静止竖直向上提起。以箱子和地球为系统，用能量求箱子上升 $${c.h}\\ \\mathrm{m}$ 时的速度。`,
        takeG,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt((2 * c.F * c.h) / c.m)),
          why: t(
            "Part of the cable's work becomes potential energy $mgh$; only the rest is kinetic.",
            "钢索做的功有一部分变为势能 $mgh$，只有其余部分变为动能。",
          ),
        },
        {
          value: fq(Math.sqrt(((c.F - c.m * g) * c.h) / c.m)),
          why: t("Kinetic energy is $\\frac12 mv^2$: do not drop the factor 2.", "动能是 $\\frac12 mv^2$，不要漏掉因子 2。"),
        },
        {
          value: fq(Math.sqrt(2 * g * c.h)),
          why: t(
            "That is the speed of a fall through $h$; here the cable's work drives the motion.",
            "这是下落 $h$ 获得的速度；这里驱动运动的是钢索做的功。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The cable is the only outside force on the crate–Earth system, and it does work $Fh = ${c.F} \\times ${c.h} = ${sh(c.F * c.h)}\\ \\mathrm{J}$. Of this, $mgh = ${c.m} \\times 9.8 \\times ${c.h} = ${sh(c.m * g * c.h)}\\ \\mathrm{J}$ becomes potential energy.\n\nThe rest is kinetic: $\\frac12 mv^{2} = ${sh(c.F * c.h - c.m * g * c.h)}\\ \\mathrm{J}$, so $v = \\sqrt{\\frac{2 \\times ${sh(c.F * c.h - c.m * g * c.h)}}{${c.m}}} \\approx ${qty(fq(v), "m/s")}$.`,
          `钢索是作用在箱子与地球系统上的唯一外力，它做的功为 $Fh = ${c.F} \\times ${c.h} = ${sh(c.F * c.h)}\\ \\mathrm{J}$。其中 $mgh = ${c.m} \\times 9.8 \\times ${c.h} = ${sh(c.m * g * c.h)}\\ \\mathrm{J}$ 变为势能。\n\n其余变为动能：$\\frac12 mv^{2} = ${sh(c.F * c.h - c.m * g * c.h)}\\ \\mathrm{J}$，所以 $v = \\sqrt{\\frac{2 \\times ${sh(c.F * c.h - c.m * g * c.h)}}{${c.m}}} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `By forces: $a = \\frac{F - mg}{m} \\approx ${sh((c.F - c.m * g) / c.m)}\\ \\mathrm{m/s^2}$ and $v = \\sqrt{2ah} \\approx ${sh(v)}\\ \\mathrm{m/s}$, the same. ✓`,
          `用力的方法验算：$a = \\frac{F - mg}{m} \\approx ${sh((c.F - c.m * g) / c.m)}\\ \\mathrm{m/s^2}$，$v = \\sqrt{2ah} \\approx ${sh(v)}\\ \\mathrm{m/s}$，一致。✓`,
        ),
      ),
    };
  },
});

/** DragCase is a box of m kg dragged at steady speed L m up a slope of th degrees with friction mu. */
interface DragCase {
  readonly m: number;
  readonly L: number;
  readonly th: number;
  readonly mu: number;
}

const dragCases: readonly DragCase[] = [
  { m: 20, L: 5, th: 30, mu: 0.2 },
  { m: 10, L: 8, th: 20, mu: 0.3 },
  { m: 50, L: 3, th: 37, mu: 0.25 },
  { m: 15, L: 6, th: 25, mu: 0.4 },
  { m: 30, L: 4, th: 15, mu: 0.5 },
  { m: 8, L: 10, th: 30, mu: 0.1 },
  { m: 40, L: 2.5, th: 45, mu: 0.2 },
  { m: 25, L: 12, th: 10, mu: 0.35 },
  { m: 5, L: 7, th: 40, mu: 0.3 },
  { m: 60, L: 2, th: 20, mu: 0.6 },
  { m: 12, L: 9, th: 35, mu: 0.15 },
  { m: 35, L: 4.5, th: 28, mu: 0.45 },
];

const dragWork = quantityKP({
  id: "work-to-drag-up-a-rough-slope",
  title: t("Work to drag a load up a rough slope", "把物体拉上粗糙斜面所做的功"),
  explanation: t(
    `Take the box, the slope and the Earth as one system. Friction between box and slope is then internal: it turns kinetic energy into **thermal energy** $\\Delta E_{\\text{th}} = f d$, warming both surfaces. The person's pull is the outside force, so
$$W_{\\text{ext}} = \\Delta K + \\Delta U + \\Delta E_{\\text{th}}.$$
Dragged a distance $L$ up a slope of angle $\\theta$ at steady speed, $\\Delta K = 0$, the box rises $L\\sin\\theta$, and the kinetic friction is $\\mu mg\\cos\\theta$, so
$$W = mgL\\sin\\theta + \\mu mg\\cos\\theta\\, L.$$

> **Watch out.** The rise is $L\\sin\\theta$, not $L$, and the normal force on a slope is $mg\\cos\\theta$, so friction is $\\mu mg\\cos\\theta$. The thermal energy is part of what the person pays for.`,
    `把箱子、斜面和地球看作一个系统。箱子与斜面间的摩擦力是内力，它把动能变为**内能**（热能）$\\Delta E_{\\text{热}} = f d$，使两个表面变热。人的拉力是外力，所以
$$W_{\\text{外}} = \\Delta K + \\Delta U + \\Delta E_{\\text{热}}$$
沿倾角为 $\\theta$ 的斜面匀速拉动距离 $L$ 时，$\\Delta K = 0$，箱子升高 $L\\sin\\theta$，滑动摩擦力为 $\\mu mg\\cos\\theta$，所以
$$W = mgL\\sin\\theta + \\mu mg\\cos\\theta\\, L$$

> **注意。** 升高的高度是 $L\\sin\\theta$ 而不是 $L$；斜面上的支持力是 $mg\\cos\\theta$，所以摩擦力是 $\\mu mg\\cos\\theta$。产生的内能也是人要付出的一部分。`,
  ),
  cases: dragCases,
  make(c) {
    const [s, co] = [Math.sin(deg(c.th)), Math.cos(deg(c.th))];
    const U = c.m * g * c.L * s;
    const E = c.mu * c.m * g * co * c.L;
    return {
      prompt: ask(
        `A worker drags a $${c.m}\\ \\mathrm{kg}$ box at steady speed $${c.L}\\ \\mathrm{m}$ up a ramp at $${c.th}^\\circ$ to the horizontal, pulling parallel to the ramp. The coefficient of kinetic friction is $${c.mu}$. How much work does the worker do?`,
        `工人沿斜面方向拉着质量为 $${c.m}\\ \\mathrm{kg}$ 的箱子，在倾角为 $${c.th}^\\circ$ 的斜坡上匀速向上拉动 $${c.L}\\ \\mathrm{m}$，动摩擦因数为 $${c.mu}$。工人做了多少功？`,
        takeG,
      ),
      answer: fq(U + E),
      unit: "J",
      mistakes: [
        {
          value: fq(U),
          why: t(
            "That is only the potential energy gained; friction turns more into thermal energy.",
            "这只是增加的势能；摩擦力还把一部分能量变为内能。",
          ),
        },
        {
          value: fq(U + c.mu * c.m * g * c.L),
          why: t(
            "On a slope the normal force is $mg\\cos\\theta$, so friction is $\\mu mg\\cos\\theta$.",
            "斜面上的支持力是 $mg\\cos\\theta$，所以摩擦力是 $\\mu mg\\cos\\theta$。",
          ),
        },
        {
          value: fq(c.m * g * c.L + E),
          why: t("The box rises $L\\sin\\theta$, not $L$.", "箱子升高的是 $L\\sin\\theta$，不是 $L$。"),
        },
      ],
      solution: withCheck(
        t(
          `At steady speed $\\Delta K = 0$. The box rises $L\\sin\\theta = ${sh(c.L * s)}\\ \\mathrm{m}$, gaining $\\Delta U = ${sh(U)}\\ \\mathrm{J}$; friction $\\mu mg\\cos\\theta \\approx ${sh(c.mu * c.m * g * co)}\\ \\mathrm{N}$ over $${c.L}\\ \\mathrm{m}$ makes $\\Delta E_{\\text{th}} \\approx ${sh(E)}\\ \\mathrm{J}$.\n\n$W = \\Delta U + \\Delta E_{\\text{th}} \\approx ${sh(U)} + ${sh(E)} \\approx ${qty(fq(U + E), "J")}$.`,
          `匀速运动，$\\Delta K = 0$。箱子升高 $L\\sin\\theta = ${sh(c.L * s)}\\ \\mathrm{m}$，$\\Delta U = ${sh(U)}\\ \\mathrm{J}$；摩擦力 $\\mu mg\\cos\\theta \\approx ${sh(c.mu * c.m * g * co)}\\ \\mathrm{N}$ 作用 $${c.L}\\ \\mathrm{m}$，产生 $\\Delta E_{\\text{热}} \\approx ${sh(E)}\\ \\mathrm{J}$。\n\n$W = \\Delta U + \\Delta E_{\\text{热}} \\approx ${sh(U)} + ${sh(E)} \\approx ${qty(fq(U + E), "J")}$。`,
        ),
        t(
          `By forces: the steady pull is $mg\\sin\\theta + \\mu mg\\cos\\theta \\approx ${sh((U + E) / c.L)}\\ \\mathrm{N}$, and times $${c.L}\\ \\mathrm{m}$ it gives the same work. ✓`,
          `用力验算：匀速时拉力为 $mg\\sin\\theta + \\mu mg\\cos\\theta \\approx ${sh((U + E) / c.L)}\\ \\mathrm{N}$，乘以 $${c.L}\\ \\mathrm{m}$ 得到同样的功。✓`,
        ),
      ),
    };
  },
});

/** RampCase is a block sent up a slope of th degrees at v m/s, with friction mu. */
interface RampCase {
  readonly v: number;
  readonly th: number;
  readonly mu: number;
}

const rampCases: readonly RampCase[] = [
  { v: 6, th: 30, mu: 0.2 },
  { v: 8, th: 20, mu: 0.3 },
  { v: 5, th: 37, mu: 0.25 },
  { v: 10, th: 25, mu: 0.4 },
  { v: 4, th: 15, mu: 0.5 },
  { v: 12, th: 30, mu: 0.1 },
  { v: 7, th: 45, mu: 0.2 },
  { v: 9, th: 10, mu: 0.35 },
  { v: 3, th: 40, mu: 0.3 },
  { v: 11, th: 20, mu: 0.15 },
  { v: 5.5, th: 35, mu: 0.45 },
  { v: 14, th: 28, mu: 0.25 },
];

const rampDistance = quantityKP({
  id: "distance-up-a-rough-slope",
  title: t("How far a block slides up a rough slope", "物块沿粗糙斜面上滑的距离"),
  explanation: t(
    `A block sent up a rough slope with speed $v$ slows to a stop. With the block, slope and Earth as the system there is no outside work, so its kinetic energy becomes potential and thermal energy:
$$\\tfrac12 mv^{2} = mg\\,d\\sin\\theta + \\mu mg\\cos\\theta\\, d \\quad\\Rightarrow\\quad d = \\frac{v^{2}}{2g(\\sin\\theta + \\mu\\cos\\theta)}.$$
The mass cancels. On the way up, gravity's component and friction both act down the slope; friction always opposes the sliding.

> **Watch out.** Going up, friction points down the slope and adds to $\\sin\\theta$. And $\\frac{v^2}{2g}$ is the height a frictionless block would reach, not the distance along the slope.`,
    `以速度 $v$ 沿粗糙斜面向上滑出的物块会减速并停下。以物块、斜面和地球为系统，没有外力做功，动能变为势能和内能：
$$\\tfrac12 mv^{2} = mg\\,d\\sin\\theta + \\mu mg\\cos\\theta\\, d \\quad\\Rightarrow\\quad d = \\frac{v^{2}}{2g(\\sin\\theta + \\mu\\cos\\theta)}$$
质量约去了。上滑时，重力沿斜面的分力和摩擦力都沿斜面向下；摩擦力总是阻碍相对滑动。

> **注意。** 上滑时摩擦力沿斜面向下，与 $\\sin\\theta$ 相加。$\\frac{v^2}{2g}$ 是没有摩擦时物块能达到的高度，不是沿斜面的距离。`,
  ),
  cases: rampCases,
  make(c) {
    const [s, co] = [Math.sin(deg(c.th)), Math.cos(deg(c.th))];
    const d = (c.v * c.v) / (2 * g * (s + c.mu * co));
    return {
      prompt: ask(
        `A block is sent up a rough ramp at $${c.th}^\\circ$ to the horizontal with a speed of $${c.v}\\ \\mathrm{m/s}$. The coefficient of kinetic friction is $${c.mu}$. Using energy, find how far along the ramp it slides before stopping.`,
        `物块以 $${c.v}\\ \\mathrm{m/s}$ 的速度沿倾角为 $${c.th}^\\circ$ 的粗糙斜坡向上滑出，动摩擦因数为 $${c.mu}$。用能量求它沿斜坡滑行多远后停下。`,
        takeG,
      ),
      answer: fq(d),
      unit: "m",
      mistakes: [
        {
          value: fq((c.v * c.v) / (2 * g * s)),
          why: t("That leaves out the thermal energy friction makes.", "这漏掉了摩擦产生的内能。"),
        },
        {
          value: fq((c.v * c.v) / (2 * g * (s - c.mu * co))),
          why: t(
            "Going up, friction points down the slope: it adds to $\\sin\\theta$.",
            "上滑时摩擦力沿斜面向下，要与 $\\sin\\theta$ 相加。",
          ),
        },
        {
          value: fq((c.v * c.v) / (2 * g * (s + c.mu))),
          why: t("Friction is $\\mu mg\\cos\\theta$ on a slope.", "斜面上的摩擦力是 $\\mu mg\\cos\\theta$。"),
        },
      ],
      solution: withCheck(
        t(
          `No outside force does work, so $\\frac12 mv^{2} = mgd\\sin\\theta + \\mu mg\\cos\\theta\\, d$. Dividing by $m$: $\\frac12(${c.v})^{2} = 9.8\\,d(\\sin ${c.th}^\\circ + ${c.mu}\\cos ${c.th}^\\circ) \\approx ${sh(g * (s + c.mu * co))}\\,d$.\n\n$d = \\frac{${sh(0.5 * c.v * c.v)}}{${sh(g * (s + c.mu * co))}} \\approx ${qty(fq(d), "m")}$.`,
          `没有外力做功，所以 $\\frac12 mv^{2} = mgd\\sin\\theta + \\mu mg\\cos\\theta\\, d$。两边除以 $m$：$\\frac12(${c.v})^{2} = 9.8\\,d(\\sin ${c.th}^\\circ + ${c.mu}\\cos ${c.th}^\\circ) \\approx ${sh(g * (s + c.mu * co))}\\,d$。\n\n$d = \\frac{${sh(0.5 * c.v * c.v)}}{${sh(g * (s + c.mu * co))}} \\approx ${qty(fq(d), "m")}$。`,
        ),
        t(
          `By forces: the deceleration is $g(\\sin\\theta + \\mu\\cos\\theta) \\approx ${sh(g * (s + c.mu * co))}\\ \\mathrm{m/s^2}$, and $\\frac{v^2}{2a} \\approx ${sh(d)}\\ \\mathrm{m}$, the same. ✓`,
          `用力验算：减速度为 $g(\\sin\\theta + \\mu\\cos\\theta) \\approx ${sh(g * (s + c.mu * co))}\\ \\mathrm{m/s^2}$，$\\frac{v^2}{2a} \\approx ${sh(d)}\\ \\mathrm{m}$，一致。✓`,
        ),
      ),
    };
  },
});

/** workByExternalForcesOnASystem is the topic of choosing a system and accounting for outside work, potential and thermal energy. */
export const workByExternalForcesOnASystem: TopicDef = {
  id: "work-by-external-forces-on-a-system",
  title: t("Energy of a System and Outside Work", "系统的能量与外力做功"),
  summary: t(
    "Choose a system, then balance the work of outside forces against changes in its kinetic, potential and thermal energy.",
    "选定系统，用外力做的功与系统动能、势能和内能的变化相平衡。",
  ),
  strand: "mechanics",
  prerequisites: ["conservation-of-mechanical-energy", "slopes-with-friction"],
  encompasses: [],
  intro: t(
    `Energy is conserved, but only for everything at once. To use it on a real problem we draw a boundary round a **system**: forces inside it pass energy between its parts, as gravity does between kinetic and potential energy, or as friction does when it turns motion into warmth; forces from outside add or remove energy by doing work. Here we lift, drag and slide loads and balance the books: outside work equals the change in kinetic, potential and thermal energy.`,
    `能量守恒，但要把所有东西都算进去。要把它用于实际问题，先划出一个**系统**的边界：系统内部的力在各部分之间转移能量，像重力在动能与势能之间转移能量，或摩擦力把运动变为热；来自外部的力通过做功使系统的能量增加或减少。本课提升、拖拉和滑动物体，并把账算平：外力做的功等于动能、势能和内能变化之和。`,
  ),
  knowledgePoints: [liftSpeed, dragWork, rampDistance],
};

// Energy in vertical loops

/** LoopCase is a cart of m kg on a smooth track with a loop of radius R m, starting h m above the bottom of the loop. */
interface LoopCase {
  readonly m: number;
  readonly R: number;
  readonly h: number;
}

/** loopFigure draws the track descending from its start to a loop, with the height and the radius marked, to scale. */
const loopFigure = (c: LoopCase) => {
  const top = Math.max(c.h, 2 * c.R);
  const s = 150 / top;
  const base = 175;
  const r = c.R * s;
  const xl = 200;
  const [x0, y0] = [30, base - c.h * s];
  const body = [
    ground(10, 290, base),
    `<path d="M${x0} ${r2(y0)} C${x0 + 60} ${r2(y0)}, ${xl - 100} ${base}, ${xl} ${base}"/>`,
    `<circle cx="${xl}" cy="${r2(base - r)}" r="${r2(r)}"/>`,
    `<path d="M${xl} ${base} H${r2(xl + r + 30)}"/>`,
    `<rect class="accent" x="${x0 - 10}" y="${r2(y0 - 12)}" width="20" height="12"/>`,
    `<path d="M${xl} ${r2(base - r)} L${r2(xl + r * 0.71)} ${r2(base - r - r * 0.71)}" stroke-width="1"/>`,
    label(xl + r * 0.35 + 6, base - r - r * 0.35 + 2, "R", "start"),
    `<path d="M${x0 + 20} ${r2(y0)} H${x0 + 40} M${x0 + 30} ${r2(y0)} V${base}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(x0 + 36, (y0 + base) / 2 + 4, "h", "start"),
  ].join("");
  return fig(
    svg(300, 195, body),
    "A cart starts at height h above the bottom of a smooth track, runs down and goes round a vertical loop of radius R.",
    "小车从光滑轨道上离最低点高 h 处出发，沿轨道下滑后进入半径为 R 的竖直圆环。",
  );
};

const leastCases: readonly LoopCase[] = [
  { m: 1, R: 2, h: 0 },
  { m: 1, R: 1.5, h: 1 },
  { m: 1, R: 3, h: 4 },
  { m: 1, R: 0.8, h: 0.5 },
  { m: 1, R: 5, h: 6 },
  { m: 1, R: 2.5, h: 2 },
  { m: 1, R: 4, h: 0 },
  { m: 1, R: 1.2, h: 2 },
  { m: 1, R: 6, h: 10 },
  { m: 1, R: 3.5, h: 3 },
  { m: 1, R: 1, h: 0.4 },
  { m: 1, R: 2.2, h: 4.5 },
];

const leastSpeed = quantityKP({
  id: "least-starting-speed-for-a-loop",
  title: t("The least starting speed to go round a loop", "通过圆环最高点的最小初速度"),
  explanation: t(
    `To stay on the track at the top of a vertical loop of radius $R$, the cart needs the track to push on it or at least to just touch it: gravity alone must not be more than the centripetal force needed. At the limit the normal force is zero and
$$mg = \\frac{mv_{\\text{top}}^{2}}{R} \\quad\\Rightarrow\\quad v_{\\text{top}}^{2} = gR.$$
On a smooth track energy is conserved. A cart starting at height $h$ above the bottom with speed $v_0$ reaches the top, at height $2R$, if
$$\\tfrac12 v_0^{2} + gh = \\tfrac12 gR + 2gR \\quad\\Rightarrow\\quad v_0 = \\sqrt{g(5R - 2h)}.$$
Starting from rest, the least height is $h = 2.5R$.

> **Watch out.** The cart cannot reach the top at rest: it would leave the track before then. Its speed at the top must be at least $\\sqrt{gR}$, which takes an extra $\\frac12 R$ of height.`,
    `要在半径为 $R$ 的竖直圆环最高点不脱离轨道，轨道必须对小车有压力或至少恰好接触：重力不能大于所需的向心力。临界时支持力为零：
$$mg = \\frac{mv_{\\text{顶}}^{2}}{R} \\quad\\Rightarrow\\quad v_{\\text{顶}}^{2} = gR$$
光滑轨道上机械能守恒。小车从离最低点高 $h$ 处以速度 $v_0$ 出发，要到达高为 $2R$ 的最高点，需要
$$\\tfrac12 v_0^{2} + gh = \\tfrac12 gR + 2gR \\quad\\Rightarrow\\quad v_0 = \\sqrt{g(5R - 2h)}$$
从静止出发时，最小高度为 $h = 2.5R$。

> **注意。** 小车不可能以零速度到达最高点：在那之前它就会脱离轨道。它在最高点的速度至少为 $\\sqrt{gR}$，这需要额外 $\\frac12 R$ 的高度。`,
  ),
  cases: leastCases,
  figure: loopFigure,
  make(c) {
    const v0 = Math.sqrt(g * (5 * c.R - 2 * c.h));
    const where =
      c.h === 0
        ? t("at the bottom of the track", "在轨道最低点")
        : t(`$${c.h}\\ \\mathrm{m}$ above the bottom of the loop`, `在离圆环最低点 $${c.h}\\ \\mathrm{m}$ 高处`);
    const reach = Math.sqrt(Math.max(2 * g * (2 * c.R - c.h), 0));
    return {
      prompt: ask(
        `A cart is launched ${where.en} on a smooth track that leads into a vertical loop of radius $${c.R}\\ \\mathrm{m}$. What is the least launch speed for the cart to go all the way round the loop without leaving the track?`,
        `小车${where["zh-CN"]}沿光滑轨道出发，轨道通向半径为 $${c.R}\\ \\mathrm{m}$ 的竖直圆环。小车至少要以多大的速度出发，才能不脱离轨道地通过整个圆环？`,
        takeG,
      ),
      answer: fq(v0),
      unit: "m/s",
      mistakes: [
        ...(reach > 0
          ? [
              {
                value: fq(reach),
                why: t(
                  "That just gets the cart to the height of the top with no speed left; it would fall off before then.",
                  "这只够小车到达最高点的高度且速度为零；在那之前它就会脱离轨道。",
                ),
              },
            ]
          : []),
        {
          value: fq(Math.sqrt(g * c.R)),
          why: t("That is the least speed at the top; the cart must also climb to it.", "这是最高点的最小速度；小车还要爬升到那里。"),
        },
        {
          value: fq(Math.sqrt(g * (4 * c.R - 2 * c.h) + g * c.R * 2)),
          why: t(
            "The kinetic energy needed at the top is $\\frac12 m(gR)$: keep the half.",
            "最高点所需的动能是 $\\frac12 m(gR)$，不要漏掉 $\\frac12$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `At the top the speed must be at least $\\sqrt{gR}$, so $v_{\\text{top}}^{2} = 9.8 \\times ${c.R} = ${sh(g * c.R)}\\ \\mathrm{m^2/s^2}$. The top is $2R = ${2 * c.R}\\ \\mathrm{m}$ above the bottom, $${sh(2 * c.R - c.h)}\\ \\mathrm{m}$ above the start.\n\nEnergy per kilogram: $\\frac12 v_0^{2} + g(${c.h}) = \\frac12(${sh(g * c.R)}) + g(${2 * c.R})$, so $v_0 = \\sqrt{9.8(5 \\times ${c.R} - 2 \\times ${c.h})} \\approx ${qty(fq(v0), "m/s")}$.`,
          `最高点的速度至少为 $\\sqrt{gR}$，$v_{\\text{顶}}^{2} = 9.8 \\times ${c.R} = ${sh(g * c.R)}\\ \\mathrm{m^2/s^2}$。最高点离最低点 $2R = ${2 * c.R}\\ \\mathrm{m}$，比出发点高 $${sh(2 * c.R - c.h)}\\ \\mathrm{m}$。\n\n按每千克的能量：$\\frac12 v_0^{2} + g(${c.h}) = \\frac12(${sh(g * c.R)}) + g(${2 * c.R})$，所以 $v_0 = \\sqrt{9.8(5 \\times ${c.R} - 2 \\times ${c.h})} \\approx ${qty(fq(v0), "m/s")}$。`,
        ),
        t(
          `Starting from rest the cart would need a height of $2.5R = ${sh(2.5 * c.R)}\\ \\mathrm{m}$; it starts ${c.h === 0 ? "at the bottom" : `at $${c.h}\\ \\mathrm{m}$`}, and the launch speed supplies the missing $${sh(2.5 * c.R - c.h)}\\ \\mathrm{m}$: $\\sqrt{2g(${sh(2.5 * c.R - c.h)})} \\approx ${sh(v0)}$. ✓`,
          `从静止出发需要 $2.5R = ${sh(2.5 * c.R)}\\ \\mathrm{m}$ 的高度；小车从${c.h === 0 ? "最低点" : ` $${c.h}\\ \\mathrm{m}$ 高处`}出发，初速度补上所缺的 $${sh(2.5 * c.R - c.h)}\\ \\mathrm{m}$：$\\sqrt{2g(${sh(2.5 * c.R - c.h)})} \\approx ${sh(v0)}$。✓`,
        ),
      ),
    };
  },
});

const topCases: readonly LoopCase[] = [
  { m: 0.5, R: 2, h: 6 },
  { m: 2, R: 1.5, h: 5 },
  { m: 1, R: 3, h: 9 },
  { m: 0.2, R: 0.8, h: 3 },
  { m: 5, R: 4, h: 12 },
  { m: 1.5, R: 2.5, h: 7 },
  { m: 0.8, R: 1, h: 4 },
  { m: 3, R: 5, h: 15 },
  { m: 0.4, R: 1.2, h: 3.6 },
  { m: 2.5, R: 6, h: 20 },
  { m: 1.2, R: 3.5, h: 10 },
  { m: 0.6, R: 2.2, h: 8 },
];

const pushTop = quantityKP({
  id: "push-of-the-track-at-the-top-of-a-loop",
  title: t("The push of the track at the top of a loop", "圆环最高点轨道对小车的压力"),
  explanation: t(
    `At the top of the loop both the weight and the track's push $N$ point down, towards the centre, and together they provide the centripetal force:
$$N + mg = \\frac{mv^{2}}{R}.$$
The speed there comes from energy: released from rest at height $h$, the cart is $h - 2R$ lower at the top, so $v^{2} = 2g(h - 2R)$. Then
$$N = \\frac{mv^{2}}{R} - mg = mg\\left(\\frac{2h}{R} - 5\\right).$$
When $h = 2.5R$ this is zero: the least height again.

> **Watch out.** At the top the weight points towards the centre and helps: subtract it from $\\frac{mv^2}{R}$, do not add it. And the drop to the top is $h - 2R$, not $h$.`,
    `在圆环最高点，重力和轨道的压力 $N$ 都向下指向圆心，两者一起提供向心力：
$$N + mg = \\frac{mv^{2}}{R}$$
那里的速度由能量求出：从高 $h$ 处由静止释放，小车在最高点比出发点低 $h - 2R$，所以 $v^{2} = 2g(h - 2R)$。于是
$$N = \\frac{mv^{2}}{R} - mg = mg\\left(\\frac{2h}{R} - 5\\right)$$
当 $h = 2.5R$ 时它为零：又得到最小高度。

> **注意。** 在最高点重力指向圆心，起帮助作用：要从 $\\frac{mv^2}{R}$ 中减去它，而不是加上。下降到最高点的高度是 $h - 2R$，不是 $h$。`,
  ),
  cases: topCases,
  figure: loopFigure,
  make(c) {
    const v2 = 2 * g * (c.h - 2 * c.R);
    const N = (c.m * v2) / c.R - c.m * g;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ cart is released from rest on a smooth track $${c.h}\\ \\mathrm{m}$ above the bottom of a vertical loop of radius $${c.R}\\ \\mathrm{m}$. How hard does the track push on the cart at the top of the loop?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的小车从光滑轨道上离竖直圆环最低点 $${c.h}\\ \\mathrm{m}$ 高处由静止释放，圆环半径为 $${c.R}\\ \\mathrm{m}$。在圆环最高点，轨道对小车的压力多大？`,
        takeG,
      ),
      answer: fq(N),
      unit: "N",
      mistakes: [
        {
          value: fq((c.m * v2) / c.R),
          why: t(
            "The weight also points to the centre at the top and supplies part of the centripetal force.",
            "在最高点重力也指向圆心，提供了一部分向心力。",
          ),
        },
        {
          value: fq((c.m * v2) / c.R + c.m * g),
          why: t("At the top the weight helps: subtract it.", "在最高点重力起帮助作用，要减去它。"),
        },
        {
          value: fq((c.m * 2 * g * c.h) / c.R - c.m * g),
          why: t(
            "The top of the loop is $2R$ above the bottom; the drop to it is $h - 2R$.",
            "圆环最高点离最低点 $2R$；下降到那里的高度是 $h - 2R$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The cart falls $h - 2R = ${sh(c.h - 2 * c.R)}\\ \\mathrm{m}$ to the top, so $v^{2} = 2g(h - 2R) = ${sh(v2)}\\ \\mathrm{m^2/s^2}$.\n\nAt the top, $N + mg = \\frac{mv^{2}}{R}$: $N = \\frac{${c.m} \\times ${sh(v2)}}{${c.R}} - ${c.m} \\times 9.8 \\approx ${qty(fq(N), "N")}$, downwards.`,
          `小车下降到最高点的高度为 $h - 2R = ${sh(c.h - 2 * c.R)}\\ \\mathrm{m}$，所以 $v^{2} = 2g(h - 2R) = ${sh(v2)}\\ \\mathrm{m^2/s^2}$。\n\n在最高点 $N + mg = \\frac{mv^{2}}{R}$：$N = \\frac{${c.m} \\times ${sh(v2)}}{${c.R}} - ${c.m} \\times 9.8 \\approx ${qty(fq(N), "N")}$，方向向下。`,
        ),
        t(
          `The shortcut $N = mg\\left(\\frac{2h}{R} - 5\\right) = ${sh(c.m * g)}\\left(${sh((2 * c.h) / c.R)} - 5\\right) \\approx ${sh(N)}\\ \\mathrm{N}$ agrees, and it is positive since $h > 2.5R$. ✓`,
          `用 $N = mg\\left(\\frac{2h}{R} - 5\\right) = ${sh(c.m * g)}\\left(${sh((2 * c.h) / c.R)} - 5\\right) \\approx ${sh(N)}\\ \\mathrm{N}$ 验算一致，且由于 $h > 2.5R$，它为正。✓`,
        ),
      ),
    };
  },
});

const bottomCases: readonly LoopCase[] = [
  { m: 0.5, R: 2, h: 5 },
  { m: 2, R: 1.5, h: 4 },
  { m: 1, R: 3, h: 8 },
  { m: 0.2, R: 0.8, h: 2 },
  { m: 5, R: 4, h: 10 },
  { m: 1.5, R: 2.5, h: 6.5 },
  { m: 0.8, R: 1, h: 3 },
  { m: 3, R: 5, h: 14 },
  { m: 0.4, R: 1.2, h: 3 },
  { m: 2.5, R: 6, h: 16 },
  { m: 1.2, R: 3.5, h: 9 },
  { m: 0.6, R: 2.2, h: 7 },
];

const pushBottom = quantityKP({
  id: "push-of-the-track-at-the-bottom-of-a-loop",
  title: t("The push of the track at the bottom of a loop", "圆环最低点轨道对小车的支持力"),
  explanation: t(
    `At the bottom of the loop the track's push $N$ points up, towards the centre, and the weight points down, away from it. The net force towards the centre is the centripetal force:
$$N - mg = \\frac{mv^{2}}{R}.$$
Released from rest at height $h$ above the bottom on a smooth track, the cart arrives with $v^{2} = 2gh$, so
$$N = mg + \\frac{2mgh}{R} = mg\\left(1 + \\frac{2h}{R}\\right).$$
Riders feel this as being pressed into the seat several times harder than their weight.

> **Watch out.** At the bottom the weight points away from the centre: the track must hold up the weight **and** supply the centripetal force, so add them.`,
    `在圆环最低点，轨道的支持力 $N$ 向上指向圆心，重力向下背离圆心。指向圆心的合力就是向心力：
$$N - mg = \\frac{mv^{2}}{R}$$
从光滑轨道上离最低点高 $h$ 处由静止释放，小车到达最低点时 $v^{2} = 2gh$，所以
$$N = mg + \\frac{2mgh}{R} = mg\\left(1 + \\frac{2h}{R}\\right)$$
乘客感到被压在座椅上的力比自身重力大好几倍。

> **注意。** 在最低点重力背离圆心：轨道既要托住重力，**又**要提供向心力，所以两者相加。`,
  ),
  cases: bottomCases,
  figure: loopFigure,
  make(c) {
    const N = c.m * g * (1 + (2 * c.h) / c.R);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ cart is released from rest on a smooth track $${c.h}\\ \\mathrm{m}$ above the bottom of a vertical loop of radius $${c.R}\\ \\mathrm{m}$. How hard does the track push on the cart at the bottom of the loop?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的小车从光滑轨道上离竖直圆环最低点 $${c.h}\\ \\mathrm{m}$ 高处由静止释放，圆环半径为 $${c.R}\\ \\mathrm{m}$。在圆环最低点，轨道对小车的支持力多大？`,
        takeG,
      ),
      answer: fq(N),
      unit: "N",
      mistakes: [
        {
          value: fq((2 * c.m * g * c.h) / c.R),
          why: t("That is only the centripetal force; the track must also hold up the weight.", "这只是向心力；轨道还要托住小车的重力。"),
        },
        {
          value: fq(c.m * g),
          why: t("The cart moves in a circle, so the push is more than its weight.", "小车做圆周运动，支持力大于重力。"),
        },
        {
          value: fq(Math.abs((2 * c.m * g * c.h) / c.R - c.m * g)),
          why: t("At the bottom the weight points away from the centre: add it.", "在最低点重力背离圆心，要加上它。"),
        },
      ],
      solution: withCheck(
        t(
          `Falling $${c.h}\\ \\mathrm{m}$ on the smooth track gives $v^{2} = 2gh = ${sh(2 * g * c.h)}\\ \\mathrm{m^2/s^2}$ at the bottom, so the centripetal force needed is $\\frac{mv^{2}}{R} = ${sh((2 * c.m * g * c.h) / c.R)}\\ \\mathrm{N}$.\n\n$N = mg + \\frac{mv^{2}}{R} = ${sh(c.m * g)} + ${sh((2 * c.m * g * c.h) / c.R)} \\approx ${qty(fq(N), "N")}$, upwards.`,
          `沿光滑轨道下降 $${c.h}\\ \\mathrm{m}$，到最低点时 $v^{2} = 2gh = ${sh(2 * g * c.h)}\\ \\mathrm{m^2/s^2}$，所需向心力为 $\\frac{mv^{2}}{R} = ${sh((2 * c.m * g * c.h) / c.R)}\\ \\mathrm{N}$。\n\n$N = mg + \\frac{mv^{2}}{R} = ${sh(c.m * g)} + ${sh((2 * c.m * g * c.h) / c.R)} \\approx ${qty(fq(N), "N")}$，方向向上。`,
        ),
        t(
          `$N = mg\\left(1 + \\frac{2h}{R}\\right)$: the push is $${sh(1 + (2 * c.h) / c.R)}$ times the weight $${sh(c.m * g)}\\ \\mathrm{N}$, and $${sh(1 + (2 * c.h) / c.R)} \\times ${sh(c.m * g)} \\approx ${sh(N)}$. ✓`,
          `$N = mg\\left(1 + \\frac{2h}{R}\\right)$：支持力是重力 $${sh(c.m * g)}\\ \\mathrm{N}$ 的 $${sh(1 + (2 * c.h) / c.R)}$ 倍，$${sh(1 + (2 * c.h) / c.R)} \\times ${sh(c.m * g)} \\approx ${sh(N)}$。✓`,
        ),
      ),
    };
  },
});

/** energyInVerticalLoops is the topic of carts going round vertical loops, joining energy and circular motion. */
export const energyInVerticalLoops: TopicDef = {
  id: "energy-in-vertical-loops",
  title: t("Energy in Vertical Loops", "竖直圆环中的能量"),
  summary: t(
    "Join conservation of energy with circular motion to find the least speed to go round a loop and the push of the track at its top and bottom.",
    "把机械能守恒与圆周运动结合，求通过圆环的最小速度，以及圆环最高点和最低点轨道对小车的作用力。",
  ),
  strand: "mechanics",
  prerequisites: ["vertical-circles", "conservation-of-mechanical-energy"],
  encompasses: [],
  intro: t(
    `A roller coaster loop, a toy car track, a skateboarder in a full pipe: each goes round a vertical circle after running down a slope. Energy tells us the speed at each point of the loop; circular motion tells us the force that speed needs. Together they say how high the start must be, and how hard the track presses on the rider at the top and at the bottom.`,
    `过山车的回环、玩具车的轨道、在全管中滑行的滑板手：都是从斜坡上冲下后绕竖直圆周运动。能量告诉我们圆环上各点的速度，圆周运动告诉我们这个速度需要多大的力。两者结合，就能求出出发点至少要多高，以及轨道在最高点和最低点对乘客的作用力有多大。`,
  ),
  knowledgePoints: [leastSpeed, pushTop, pushBottom],
};

// The ballistic pendulum

/** ballisticFigure draws a block hung on two strings, a bullet flying in, and the block swung up through a height h. */
const ballisticFigure = () => {
  const body = [
    `<path d="M80 20 H220" stroke-width="2"/>`,
    `<path d="M120 20 V120 M180 20 V120" stroke-width="1"/>`,
    `<rect class="accent" x="110" y="120" width="80" height="34"/>`,
    label(150, 142, "M"),
    `<path d="M120 20 L165 107 M180 20 L225 107" stroke-width="1" stroke-dasharray="4 3"/>`,
    `<rect x="155" y="107" width="80" height="34" stroke-dasharray="4 3"/>`,
    arrow(30, 137, 90, 137),
    `<circle cx="22" cy="137" r="4" fill="currentColor" stroke="none"/>`,
    label(22, 127, "m"),
    label(60, 128, "v"),
    `<path d="M250 141 H262 M250 154 H262 M256 141 V154" stroke-width="1"/>`,
    label(268, 152, "h", "start"),
  ].join("");
  return fig(
    svg(290, 170, body),
    "A bullet of mass m flies at speed v into a block of mass M hanging on two strings; dashed, the block with the bullet has swung up and to the side, its height raised by h.",
    "质量为 m 的子弹以速度 v 射入用两根细绳悬挂的质量为 M 的木块；虚线表示木块连同子弹摆起后的位置，高度升高了 h。",
  );
};

/** BallisticCase is a bullet of m grams at v m/s into a block of M kg, with a swing height of h cm where asked. */
interface BallisticCase {
  readonly m: number;
  readonly v: number;
  readonly M: number;
  readonly h: number;
}

const swingCases: readonly BallisticCase[] = [
  { m: 10, v: 400, M: 2, h: 0 },
  { m: 15, v: 300, M: 2.5, h: 0 },
  { m: 8, v: 500, M: 4, h: 0 },
  { m: 20, v: 250, M: 3, h: 0 },
  { m: 5, v: 600, M: 1.5, h: 0 },
  { m: 12, v: 350, M: 2, h: 0 },
  { m: 25, v: 200, M: 5, h: 0 },
  { m: 9, v: 450, M: 3, h: 0 },
  { m: 30, v: 180, M: 2, h: 0 },
  { m: 6, v: 700, M: 2.4, h: 0 },
  { m: 18, v: 320, M: 3.6, h: 0 },
  { m: 14, v: 280, M: 1.4, h: 0 },
];

const swingHeight = quantityKP({
  id: "height-of-a-ballistic-pendulum-swing",
  title: t("How high a ballistic pendulum swings", "冲击摆摆起的高度"),
  explanation: t(
    `In a **ballistic pendulum** a bullet of mass $m$ and speed $v$ buries itself in a hanging block of mass $M$, which then swings up. Two different laws govern the two stages:

1. **The collision** is over in a moment, before the strings turn; no outside force acts along the motion, so momentum is conserved: $mv = (m + M)V$. Kinetic energy is **not** conserved: the collision is perfectly inelastic.
2. **The swing**: only gravity does work, so mechanical energy is conserved: $\\frac12(m + M)V^{2} = (m + M)gh$, giving $h = \\frac{V^{2}}{2g}$.

> **Watch out.** Do not use energy across the collision: most of the bullet's kinetic energy becomes heat and deformation inside the block. Use momentum for the impact, then energy for the swing.`,
    `在**冲击摆**中，质量为 $m$、速度为 $v$ 的子弹射入悬挂的质量为 $M$ 的木块并留在其中，木块随后摆起。两个阶段遵循不同的规律：

1. **碰撞**瞬间完成，绳还来不及转动；沿运动方向没有外力，动量守恒：$mv = (m + M)V$。动能**不**守恒：这是完全非弹性碰撞。
2. **摆动**：只有重力做功，机械能守恒：$\\frac12(m + M)V^{2} = (m + M)gh$，得 $h = \\frac{V^{2}}{2g}$。

> **注意。** 不能对碰撞过程用能量守恒：子弹的大部分动能在木块内部变成了热和形变。碰撞用动量，摆动用能量。`,
  ),
  cases: swingCases,
  figure: ballisticFigure,
  make(c) {
    const m = c.m / 1000;
    const V = (m * c.v) / (m + c.M);
    const h = (V * V) / (2 * g);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{g}$ bullet moving horizontally at $${c.v}\\ \\mathrm{m/s}$ lodges in a $${c.M}\\ \\mathrm{kg}$ block hanging at rest on light strings. How high does the block, with the bullet, rise as it swings? Give the answer in centimetres.`,
        `质量为 $${c.m}\\ \\mathrm{g}$ 的子弹以 $${c.v}\\ \\mathrm{m/s}$ 的速度水平射入用轻绳悬挂、静止的 $${c.M}\\ \\mathrm{kg}$ 木块并留在其中。木块连同子弹摆起的高度是多少？以厘米为单位。`,
        takeG,
      ),
      answer: fq(h * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq(((m * c.v * c.v) / (2 * (m + c.M) * g)) * 100),
          why: t(
            "Kinetic energy is not conserved in the collision; use momentum to find the speed just after it.",
            "碰撞中动能不守恒；要用动量求碰撞后瞬间的速度。",
          ),
        },
        {
          value: fq((V / (2 * g)) * 100),
          why: t("The height is $\\frac{V^2}{2g}$: square the speed.", "高度是 $\\frac{V^2}{2g}$，速度要平方。"),
        },
      ],
      solution: withCheck(
        t(
          `Momentum in the collision: $V = \\frac{mv}{m + M} = \\frac{${sh(m)} \\times ${c.v}}{${sh(m + c.M)}} \\approx ${sh(V)}\\ \\mathrm{m/s}$.\n\nEnergy in the swing: $h = \\frac{V^{2}}{2g} = \\frac{${sh(V)}^{2}}{19.6} \\approx ${sh(h)}\\ \\mathrm{m} = ${qty(fq(h * 100), "cm")}$.`,
          `碰撞过程动量守恒：$V = \\frac{mv}{m + M} = \\frac{${sh(m)} \\times ${c.v}}{${sh(m + c.M)}} \\approx ${sh(V)}\\ \\mathrm{m/s}$。\n\n摆动过程机械能守恒：$h = \\frac{V^{2}}{2g} = \\frac{${sh(V)}^{2}}{19.6} \\approx ${sh(h)}\\ \\mathrm{m} = ${qty(fq(h * 100), "cm")}$。`,
        ),
        t(
          `Working back, $\\frac{m + M}{m}\\sqrt{2gh} = ${sh((m + c.M) / m)} \\times ${sh(Math.sqrt(2 * g * h))} \\approx ${sh(c.v)}\\ \\mathrm{m/s}$, the bullet's speed. ✓`,
          `反推：$\\frac{m + M}{m}\\sqrt{2gh} = ${sh((m + c.M) / m)} \\times ${sh(Math.sqrt(2 * g * h))} \\approx ${sh(c.v)}\\ \\mathrm{m/s}$，正是子弹的速度。✓`,
        ),
      ),
    };
  },
});

const bulletCases: readonly BallisticCase[] = [
  { m: 10, v: 0, M: 2, h: 8 },
  { m: 15, v: 0, M: 2.5, h: 12 },
  { m: 8, v: 0, M: 4, h: 5 },
  { m: 20, v: 0, M: 3, h: 10 },
  { m: 5, v: 0, M: 1.5, h: 15 },
  { m: 12, v: 0, M: 2, h: 6 },
  { m: 25, v: 0, M: 5, h: 9 },
  { m: 9, v: 0, M: 3, h: 4 },
  { m: 30, v: 0, M: 2, h: 20 },
  { m: 6, v: 0, M: 2.4, h: 7 },
  { m: 18, v: 0, M: 3.6, h: 11 },
  { m: 14, v: 0, M: 1.4, h: 18 },
];

const bulletSpeed = quantityKP({
  id: "speed-of-a-bullet-from-the-swing",
  title: t("Measuring a bullet's speed with a ballistic pendulum", "用冲击摆测子弹的速度"),
  explanation: t(
    `The ballistic pendulum was invented to measure the speed of bullets, too fast to time directly. Work backwards through the two stages:

1. From the swing height, energy gives the speed just after impact: $V = \\sqrt{2gh}$.
2. From momentum in the collision, $mv = (m + M)V$, so
$$v = \\frac{m + M}{m}\\sqrt{2gh}.$$
Because $M$ is many times $m$, a fast bullet gives the block only a slow swing, easy to measure.

> **Watch out.** $\\sqrt{2gh}$ is the speed of the block after the impact, not of the bullet before it. And energy cannot carry you back across the collision: $\\sqrt{\\frac{m + M}{m}\\,2gh}$ is far too small.`,
    `冲击摆是为测量子弹速度而发明的，子弹太快，无法直接计时。沿两个阶段倒推：

1. 由摆起的高度，用能量求碰撞后瞬间的速度：$V = \\sqrt{2gh}$。
2. 由碰撞过程动量守恒 $mv = (m + M)V$ 得
$$v = \\frac{m + M}{m}\\sqrt{2gh}$$
由于 $M$ 是 $m$ 的许多倍，飞快的子弹只让木块缓慢摆动，便于测量。

> **注意。** $\\sqrt{2gh}$ 是碰撞后木块的速度，不是碰撞前子弹的速度。也不能用能量倒推穿过碰撞过程：$\\sqrt{\\frac{m + M}{m}\\,2gh}$ 太小了。`,
  ),
  cases: bulletCases,
  figure: ballisticFigure,
  make(c) {
    const m = c.m / 1000;
    const h = c.h / 100;
    const V = Math.sqrt(2 * g * h);
    const v = ((m + c.M) / m) * V;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{g}$ bullet is fired horizontally into a $${c.M}\\ \\mathrm{kg}$ block hanging at rest on light strings, and stays in it. The block swings up through a height of $${c.h}\\ \\mathrm{cm}$. How fast was the bullet moving?`,
        `质量为 $${c.m}\\ \\mathrm{g}$ 的子弹水平射入用轻绳悬挂、静止的 $${c.M}\\ \\mathrm{kg}$ 木块并留在其中，木块摆起的高度为 $${c.h}\\ \\mathrm{cm}$。子弹的速度多大？`,
        takeG,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(V),
          why: t(
            "That is the block's speed just after the impact; momentum gives the bullet's.",
            "这是碰撞后瞬间木块的速度；子弹的速度要由动量求出。",
          ),
        },
        {
          value: fq(Math.sqrt(((m + c.M) / m) * 2 * g * h)),
          why: t(
            "Kinetic energy is lost in the collision, so energy cannot be used across it.",
            "碰撞中动能有损失，不能对碰撞过程用能量守恒。",
          ),
        },
        {
          value: fq((c.M / m) * V),
          why: t("After the impact the bullet moves with the block: the mass is $m + M$.", "碰撞后子弹与木块一起运动，质量是 $m + M$。"),
        },
      ],
      solution: withCheck(
        t(
          `The swing gives the speed just after impact: $V = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times ${sh(h)}} \\approx ${sh(V)}\\ \\mathrm{m/s}$.\n\nMomentum in the impact: $v = \\frac{m + M}{m}V = \\frac{${sh(m + c.M)}}{${sh(m)}} \\times ${sh(V)} \\approx ${qty(fq(v), "m/s")}$.`,
          `由摆动求碰撞后瞬间的速度：$V = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times ${sh(h)}} \\approx ${sh(V)}\\ \\mathrm{m/s}$。\n\n碰撞过程动量守恒：$v = \\frac{m + M}{m}V = \\frac{${sh(m + c.M)}}{${sh(m)}} \\times ${sh(V)} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `The bullet's momentum $${sh(m)} \\times ${sh(v)} \\approx ${sh(m * v)}\\ \\mathrm{kg \\cdot m/s}$ equals that of block and bullet afterwards, $${sh(m + c.M)} \\times ${sh(V)} \\approx ${sh((m + c.M) * V)}$. ✓`,
          `子弹的动量 $${sh(m)} \\times ${sh(v)} \\approx ${sh(m * v)}\\ \\mathrm{kg \\cdot m/s}$ 等于碰撞后木块与子弹的动量 $${sh(m + c.M)} \\times ${sh(V)} \\approx ${sh((m + c.M) * V)}$。✓`,
        ),
      ),
    };
  },
});

const lostCases: readonly BallisticCase[] = [
  { m: 10, v: 300, M: 2, h: 0 },
  { m: 15, v: 400, M: 2.5, h: 0 },
  { m: 8, v: 350, M: 4, h: 0 },
  { m: 20, v: 200, M: 3, h: 0 },
  { m: 5, v: 500, M: 1.5, h: 0 },
  { m: 12, v: 450, M: 2, h: 0 },
  { m: 25, v: 250, M: 5, h: 0 },
  { m: 9, v: 600, M: 3, h: 0 },
  { m: 30, v: 150, M: 0.5, h: 0 },
  { m: 6, v: 800, M: 2.4, h: 0 },
  { m: 50, v: 120, M: 0.45, h: 0 },
  { m: 40, v: 220, M: 1.2, h: 0 },
];

const energyLost = quantityKP({
  id: "energy-lost-in-a-ballistic-pendulum",
  title: t("Energy lost when the bullet lodges", "子弹嵌入时损失的能量"),
  explanation: t(
    `Before the impact the kinetic energy is $\\frac12 mv^{2}$; just after, it is $\\frac12(m + M)V^{2}$ with $V = \\frac{mv}{m + M}$, which is
$$\\tfrac12(m + M)V^{2} = \\frac{m}{m + M}\\cdot\\tfrac12 mv^{2}.$$
Only the fraction $\\frac{m}{m + M}$ survives; the rest,
$$\\Delta K = \\frac{M}{m + M}\\cdot\\tfrac12 mv^{2},$$
becomes heat, sound and the work of tearing into the block. With a heavy block nearly all of it is lost.

> **Watch out.** Momentum is conserved in the collision but kinetic energy is not; the loss is not zero. Nor is it all of $\\frac12 mv^{2}$: the block and bullet keep some to swing with.`,
    `碰撞前的动能是 $\\frac12 mv^{2}$；碰撞后瞬间是 $\\frac12(m + M)V^{2}$，其中 $V = \\frac{mv}{m + M}$，即
$$\\tfrac12(m + M)V^{2} = \\frac{m}{m + M}\\cdot\\tfrac12 mv^{2}$$
只剩下 $\\frac{m}{m + M}$ 的部分；其余的
$$\\Delta K = \\frac{M}{m + M}\\cdot\\tfrac12 mv^{2}$$
变成了热、声音以及子弹钻入木块所做的功。木块很重时，几乎全部动能都损失了。

> **注意。** 碰撞中动量守恒，但动能不守恒，损失不为零。损失也不是全部的 $\\frac12 mv^{2}$：木块和子弹还保留一部分用来摆动。`,
  ),
  cases: lostCases,
  make(c) {
    const m = c.m / 1000;
    const K = 0.5 * m * c.v * c.v;
    const lost = (K * c.M) / (m + c.M);
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{g}$ bullet moving horizontally at $${c.v}\\ \\mathrm{m/s}$ lodges in a $${c.M}\\ \\mathrm{kg}$ block hanging at rest on strings. How much kinetic energy is turned into other forms in the impact?`,
        `质量为 $${c.m}\\ \\mathrm{g}$ 的子弹以 $${c.v}\\ \\mathrm{m/s}$ 的速度水平射入用细绳悬挂、静止的 $${c.M}\\ \\mathrm{kg}$ 木块并留在其中。碰撞中有多少动能转化为其他形式的能量？`,
      ),
      answer: fq(lost),
      unit: "J",
      mistakes: [
        {
          value: fq(K),
          why: t(
            "Not all is lost: block and bullet keep some kinetic energy to swing with.",
            "并没有全部损失：木块和子弹保留一部分动能用来摆动。",
          ),
        },
        {
          value: fq(K - lost),
          why: t("That is the kinetic energy left after the impact, not the energy lost.", "这是碰撞后剩下的动能，不是损失的能量。"),
        },
      ],
      solution: withCheck(
        t(
          `Before: $K = \\frac12 mv^{2} = \\frac12 \\times ${sh(m)} \\times ${c.v}^{2} = ${sh(K)}\\ \\mathrm{J}$. After: $V = \\frac{mv}{m + M} \\approx ${sh((m * c.v) / (m + c.M))}\\ \\mathrm{m/s}$, and $\\frac12(m + M)V^{2} \\approx ${sh(K - lost)}\\ \\mathrm{J}$.\n\nThe energy turned into other forms is $${sh(K)} - ${sh(K - lost)} \\approx ${qty(fq(lost), "J")}$.`,
          `碰撞前：$K = \\frac12 mv^{2} = \\frac12 \\times ${sh(m)} \\times ${c.v}^{2} = ${sh(K)}\\ \\mathrm{J}$。碰撞后：$V = \\frac{mv}{m + M} \\approx ${sh((m * c.v) / (m + c.M))}\\ \\mathrm{m/s}$，$\\frac12(m + M)V^{2} \\approx ${sh(K - lost)}\\ \\mathrm{J}$。\n\n转化为其他形式的能量为 $${sh(K)} - ${sh(K - lost)} \\approx ${qty(fq(lost), "J")}$。`,
        ),
        t(
          `The fraction lost should be $\\frac{M}{m + M} = ${sh(c.M / (m + c.M))}$, and $${sh(lost)} \\div ${sh(K)} \\approx ${sh(lost / K)}$. ✓`,
          `损失的比例应为 $\\frac{M}{m + M} = ${sh(c.M / (m + c.M))}$，而 $${sh(lost)} \\div ${sh(K)} \\approx ${sh(lost / K)}$。✓`,
        ),
      ),
    };
  },
});

/** ballisticPendulum is the topic of a bullet lodging in a hanging block: momentum for the impact, energy for the swing. */
export const ballisticPendulum: TopicDef = {
  id: "ballistic-pendulum",
  title: t("The Ballistic Pendulum", "冲击摆"),
  summary: t(
    "Use momentum for the impact and energy for the swing to find how high a struck block rises, how fast the bullet was, and the energy lost.",
    "碰撞用动量、摆动用能量，求被击中的木块摆起的高度、子弹的速度以及损失的能量。",
  ),
  strand: "mechanics",
  prerequisites: ["elastic-and-inelastic-collisions", "conservation-of-mechanical-energy"],
  encompasses: [],
  intro: t(
    `In 1742 Benjamin Robins fired musket balls into a heavy wooden block hung as a pendulum and measured how far it swung. From that swing he worked out speeds no clock of his day could time. The method joins two laws, each in its own stage: momentum is conserved in the sudden impact, and mechanical energy in the swing that follows. Here we use them both ways, and find where the missing energy goes.`,
    `1742 年，本杰明·罗宾斯把火枪子弹射入一块像摆一样悬挂的重木块，测出它摆起的幅度，由此算出了当时任何钟表都无法测量的速度。这种方法把两条定律结合起来，各管一个阶段：突然的碰撞中动量守恒，随后的摆动中机械能守恒。本课正着用、倒着用这两条定律，并找出损失的能量去了哪里。`,
  ),
  knowledgePoints: [swingHeight, bulletSpeed, energyLost],
};

// Collisions through a spring

/** springCartsFigure draws cart 1 moving towards cart 2 at rest, which carries a spring on its front. */
const springCartsFigure = () => {
  const body = [
    ground(10, 290, 140),
    `<rect class="accent" x="30" y="100" width="60" height="32"/>`,
    `<circle cx="45" cy="135" r="5"/><circle cx="75" cy="135" r="5"/>`,
    label(60, 121, "m₁"),
    arrow(60, 88, 100, 88),
    label(80, 80, "v"),
    `<rect x="190" y="100" width="70" height="32"/>`,
    `<circle cx="205" cy="135" r="5"/><circle cx="245" cy="135" r="5"/>`,
    label(225, 121, "m₂"),
    zigzag(130, 116, 190, 116, 7),
    `<path d="M130 106 V126" stroke-width="2"/>`,
    label(160, 100, "k"),
  ].join("");
  return fig(
    svg(300, 155, body),
    "Cart 1 of mass m₁ rolls at speed v towards cart 2 of mass m₂, at rest, which has a spring of constant k fixed to its front.",
    "质量为 m₁ 的小车 1 以速度 v 驶向静止的质量为 m₂ 的小车 2，小车 2 前端装有劲度系数为 k 的弹簧。",
  );
};

/** SpringCartCase is cart 1 of m1 kg at v m/s meeting cart 2 of m2 kg at rest, with a spring of k N/m and a later speed u of cart 2. */
interface SpringCartCase {
  readonly m1: number;
  readonly m2: number;
  readonly v: number;
  readonly k: number;
  readonly u: number;
}

const storedCases: readonly SpringCartCase[] = [
  { m1: 2, m2: 3, v: 4, k: 0, u: 0 },
  { m1: 1, m2: 1, v: 6, k: 0, u: 0 },
  { m1: 0.5, m2: 1.5, v: 3, k: 0, u: 0 },
  { m1: 4, m2: 2, v: 5, k: 0, u: 0 },
  { m1: 3, m2: 3, v: 2, k: 0, u: 0 },
  { m1: 1.2, m2: 0.8, v: 5, k: 0, u: 0 },
  { m1: 0.8, m2: 2, v: 4, k: 0, u: 0 },
  { m1: 5, m2: 1, v: 3, k: 0, u: 0 },
  { m1: 2.5, m2: 1.5, v: 6, k: 0, u: 0 },
  { m1: 1, m2: 4, v: 8, k: 0, u: 0 },
  { m1: 6, m2: 3, v: 2.5, k: 0, u: 0 },
  { m1: 0.4, m2: 0.6, v: 7, k: 0, u: 0 },
];

const springStored = quantityKP({
  id: "energy-stored-at-greatest-compression",
  title: t("Energy in the spring at its greatest compression", "弹簧压缩最大时储存的能量"),
  explanation: t(
    `Cart 1 runs into a spring on the front of cart 2, at rest on a smooth track. While the spring is squeezed it pushes cart 1 back and cart 2 forward. The spring is shortest at the moment the two carts move **at the same speed**: before then cart 1 gains on cart 2, after it falls behind. Momentum is conserved throughout, so that common speed is
$$V = \\frac{m_1 v}{m_1 + m_2},$$
and the kinetic energy missing at that moment is stored in the spring:
$$E = \\tfrac12 m_1 v^{2} - \\tfrac12(m_1 + m_2)V^{2} = \\frac{m_2}{m_1 + m_2}\\cdot\\tfrac12 m_1 v^{2}.$$

> **Watch out.** At greatest compression the carts are not at rest; they share a speed $V$. So the spring holds only part of the first cart's kinetic energy, not all of it.`,
    `小车 1 撞上静止在光滑轨道上的小车 2 前端的弹簧。弹簧被压缩时，把小车 1 向后推、把小车 2 向前推。两车**速度相同**的瞬间弹簧最短：在此之前小车 1 追近小车 2，之后落后。整个过程动量守恒，所以共同速度为
$$V = \\frac{m_1 v}{m_1 + m_2}$$
这一瞬间减少的动能储存在弹簧中：
$$E = \\tfrac12 m_1 v^{2} - \\tfrac12(m_1 + m_2)V^{2} = \\frac{m_2}{m_1 + m_2}\\cdot\\tfrac12 m_1 v^{2}$$

> **注意。** 压缩最大时两车并不静止，而是以共同速度 $V$ 运动。所以弹簧只储存了小车 1 动能的一部分，而不是全部。`,
  ),
  cases: storedCases,
  figure: springCartsFigure,
  make(c) {
    const K = 0.5 * c.m1 * c.v * c.v;
    const V = (c.m1 * c.v) / (c.m1 + c.m2);
    const E = K - 0.5 * (c.m1 + c.m2) * V * V;
    return {
      prompt: ask(
        `On a smooth track a $${c.m1}\\ \\mathrm{kg}$ cart moving at $${c.v}\\ \\mathrm{m/s}$ runs into a light spring fixed to the front of a $${c.m2}\\ \\mathrm{kg}$ cart at rest. How much energy is stored in the spring when it is most compressed?`,
        `在光滑轨道上，质量为 $${c.m1}\\ \\mathrm{kg}$、速度为 $${c.v}\\ \\mathrm{m/s}$ 的小车撞上固定在静止的 $${c.m2}\\ \\mathrm{kg}$ 小车前端的轻弹簧。弹簧压缩最大时储存了多少能量？`,
      ),
      answer: fq(E),
      unit: "J",
      mistakes: [
        {
          value: fq(K),
          why: t(
            "At greatest compression the carts still move together at $V$, so not all the kinetic energy is in the spring.",
            "压缩最大时两车仍以共同速度 $V$ 运动，动能并没有全部储存在弹簧中。",
          ),
        },
        {
          value: fq(K - E),
          why: t(
            "That is the kinetic energy the carts still have; the spring holds the rest.",
            "这是两车仍具有的动能；弹簧储存的是其余部分。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `At greatest compression both carts move at $V = \\frac{m_1 v}{m_1 + m_2} = \\frac{${c.m1} \\times ${c.v}}{${c.m1 + c.m2}} \\approx ${sh(V)}\\ \\mathrm{m/s}$, by conservation of momentum.\n\n$E = \\frac12 m_1 v^{2} - \\frac12(m_1 + m_2)V^{2} = ${sh(K)} - ${sh(K - E)} \\approx ${qty(fq(E), "J")}$.`,
          `压缩最大时，由动量守恒，两车速度均为 $V = \\frac{m_1 v}{m_1 + m_2} = \\frac{${c.m1} \\times ${c.v}}{${c.m1 + c.m2}} \\approx ${sh(V)}\\ \\mathrm{m/s}$。\n\n$E = \\frac12 m_1 v^{2} - \\frac12(m_1 + m_2)V^{2} = ${sh(K)} - ${sh(K - E)} \\approx ${qty(fq(E), "J")}$。`,
        ),
        t(
          `The shortcut $\\frac{m_2}{m_1 + m_2}\\cdot\\frac12 m_1 v^{2} = ${sh(c.m2 / (c.m1 + c.m2))} \\times ${sh(K)} \\approx ${sh(E)}\\ \\mathrm{J}$ agrees. ✓`,
          `用 $\\frac{m_2}{m_1 + m_2}\\cdot\\frac12 m_1 v^{2} = ${sh(c.m2 / (c.m1 + c.m2))} \\times ${sh(K)} \\approx ${sh(E)}\\ \\mathrm{J}$ 验算一致。✓`,
        ),
      ),
    };
  },
});

const compressionCases: readonly SpringCartCase[] = [
  { m1: 2, m2: 3, v: 4, k: 600, u: 0 },
  { m1: 1, m2: 1, v: 6, k: 900, u: 0 },
  { m1: 0.5, m2: 1.5, v: 3, k: 200, u: 0 },
  { m1: 4, m2: 2, v: 5, k: 1500, u: 0 },
  { m1: 3, m2: 3, v: 2, k: 400, u: 0 },
  { m1: 1.2, m2: 0.8, v: 5, k: 800, u: 0 },
  { m1: 0.8, m2: 2, v: 4, k: 500, u: 0 },
  { m1: 5, m2: 1, v: 3, k: 1000, u: 0 },
  { m1: 2.5, m2: 1.5, v: 6, k: 2000, u: 0 },
  { m1: 1, m2: 4, v: 8, k: 2500, u: 0 },
  { m1: 6, m2: 3, v: 2.5, k: 1200, u: 0 },
  { m1: 0.4, m2: 0.6, v: 7, k: 300, u: 0 },
];

const springCompression = quantityKP({
  id: "greatest-compression-in-a-spring-collision",
  title: t("The greatest compression of the spring", "弹簧的最大压缩量"),
  explanation: t(
    `Once the stored energy $E$ is known, the spring's greatest compression follows from $E = \\frac12 kx^{2}$:
$$x = \\sqrt{\\frac{2E}{k}}, \\qquad E = \\frac{m_2}{m_1 + m_2}\\cdot\\tfrac12 m_1 v^{2}.$$
So the method is: momentum for the common speed, energy for what the spring holds, then Hooke's spring energy for the compression. A light second cart moves off easily and squeezes the spring little; a heavy one acts almost like a wall.

> **Watch out.** Setting $\\frac12 kx^{2} = \\frac12 m_1 v^{2}$ treats cart 2 as fixed; it is not, so the compression is smaller.`,
    `求出储存的能量 $E$ 后，由 $E = \\frac12 kx^{2}$ 得弹簧的最大压缩量：
$$x = \\sqrt{\\frac{2E}{k}}, \\qquad E = \\frac{m_2}{m_1 + m_2}\\cdot\\tfrac12 m_1 v^{2}$$
方法是：用动量求共同速度，用能量求弹簧储存的能量，再用弹性势能公式求压缩量。第二辆车很轻时容易被推走，弹簧压缩得少；很重时几乎就像一堵墙。

> **注意。** 令 $\\frac12 kx^{2} = \\frac12 m_1 v^{2}$ 相当于把小车 2 当作固定不动；它并不固定，所以压缩量更小。`,
  ),
  cases: compressionCases,
  figure: springCartsFigure,
  make(c) {
    const K = 0.5 * c.m1 * c.v * c.v;
    const E = (K * c.m2) / (c.m1 + c.m2);
    const x = Math.sqrt((2 * E) / c.k);
    return {
      prompt: ask(
        `On a smooth track a $${c.m1}\\ \\mathrm{kg}$ cart moving at $${c.v}\\ \\mathrm{m/s}$ runs into a light spring of constant $${c.k}\\ \\mathrm{N/m}$ fixed to the front of a $${c.m2}\\ \\mathrm{kg}$ cart at rest. By how much is the spring compressed at most? Give the answer in centimetres.`,
        `在光滑轨道上，质量为 $${c.m1}\\ \\mathrm{kg}$、速度为 $${c.v}\\ \\mathrm{m/s}$ 的小车撞上固定在静止的 $${c.m2}\\ \\mathrm{kg}$ 小车前端、劲度系数为 $${c.k}\\ \\mathrm{N/m}$ 的轻弹簧。弹簧的最大压缩量是多少？以厘米为单位。`,
      ),
      answer: fq(x * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq(Math.sqrt((2 * K) / c.k) * 100),
          why: t("Cart 2 moves too, so the spring holds only part of the kinetic energy.", "小车 2 也在运动，弹簧只储存了一部分动能。"),
        },
        {
          value: fq(Math.sqrt(E / c.k) * 100),
          why: t("Spring energy is $\\frac12 kx^2$: keep the half.", "弹性势能是 $\\frac12 kx^2$，不要漏掉 $\\frac12$。"),
        },
      ],
      solution: withCheck(
        t(
          `At greatest compression the carts share $V = \\frac{m_1 v}{m_1 + m_2} \\approx ${sh((c.m1 * c.v) / (c.m1 + c.m2))}\\ \\mathrm{m/s}$, and the spring holds $E = \\frac{m_2}{m_1 + m_2}\\cdot\\frac12 m_1 v^{2} \\approx ${sh(E)}\\ \\mathrm{J}$.\n\n$x = \\sqrt{\\frac{2E}{k}} = \\sqrt{\\frac{2 \\times ${sh(E)}}{${c.k}}} \\approx ${sh(x)}\\ \\mathrm{m} = ${qty(fq(x * 100), "cm")}$.`,
          `压缩最大时两车的共同速度为 $V = \\frac{m_1 v}{m_1 + m_2} \\approx ${sh((c.m1 * c.v) / (c.m1 + c.m2))}\\ \\mathrm{m/s}$，弹簧储存的能量为 $E = \\frac{m_2}{m_1 + m_2}\\cdot\\frac12 m_1 v^{2} \\approx ${sh(E)}\\ \\mathrm{J}$。\n\n$x = \\sqrt{\\frac{2E}{k}} = \\sqrt{\\frac{2 \\times ${sh(E)}}{${c.k}}} \\approx ${sh(x)}\\ \\mathrm{m} = ${qty(fq(x * 100), "cm")}$。`,
        ),
        t(
          `$\\frac12 kx^{2} = \\frac12 \\times ${c.k} \\times ${sh(x)}^{2} \\approx ${sh(0.5 * c.k * x * x)}\\ \\mathrm{J}$, the energy the spring must hold. ✓`,
          `$\\frac12 kx^{2} = \\frac12 \\times ${c.k} \\times ${sh(x)}^{2} \\approx ${sh(0.5 * c.k * x * x)}\\ \\mathrm{J}$，正是弹簧应储存的能量。✓`,
        ),
      ),
    };
  },
});

const partwayCases: readonly SpringCartCase[] = [
  { m1: 2, m2: 3, v: 4, k: 0, u: 1 },
  { m1: 1, m2: 1, v: 6, k: 0, u: 2 },
  { m1: 0.5, m2: 1.5, v: 3, k: 0, u: 0.5 },
  { m1: 4, m2: 2, v: 5, k: 0, u: 2 },
  { m1: 3, m2: 3, v: 2, k: 0, u: 0.4 },
  { m1: 1.2, m2: 0.8, v: 5, k: 0, u: 1.5 },
  { m1: 0.8, m2: 2, v: 4, k: 0, u: 0.6 },
  { m1: 5, m2: 1, v: 3, k: 0, u: 2 },
  { m1: 2.5, m2: 1.5, v: 6, k: 0, u: 3 },
  { m1: 1, m2: 4, v: 8, k: 0, u: 1 },
  { m1: 6, m2: 3, v: 2.5, k: 0, u: 1 },
  { m1: 0.4, m2: 0.6, v: 7, k: 0, u: 2 },
];

const springPartway = quantityKP({
  id: "energy-in-the-spring-partway-through",
  title: t("Energy in the spring partway through the collision", "碰撞过程中某一时刻弹簧的能量"),
  explanation: t(
    `At any moment while the spring is squeezed, momentum fixes one speed from the other. If cart 2 has reached speed $u$, cart 1 has slowed to
$$v_1 = v - \\frac{m_2}{m_1}u,$$
since $m_1 v = m_1 v_1 + m_2 u$. The spring holds whatever kinetic energy is missing:
$$E_{\\text{spring}} = \\tfrac12 m_1 v^{2} - \\tfrac12 m_1 v_1^{2} - \\tfrac12 m_2 u^{2}.$$
This is how one tracks the energy through the whole collision: it climbs to its greatest value when the speeds are equal, then falls back to zero as the spring pushes the carts apart.

> **Watch out.** Both carts are moving: subtract the kinetic energy of each. Find cart 1's speed from momentum first; it is not still $v$.`,
    `弹簧被压缩的任一时刻，动量守恒把两个速度联系起来。若小车 2 已达到速度 $u$，由 $m_1 v = m_1 v_1 + m_2 u$，小车 1 减速到
$$v_1 = v - \\frac{m_2}{m_1}u$$
弹簧储存的就是减少的动能：
$$E_{\\text{弹}} = \\tfrac12 m_1 v^{2} - \\tfrac12 m_1 v_1^{2} - \\tfrac12 m_2 u^{2}$$
用这种方法可以追踪整个碰撞过程中的能量：两车速度相等时它达到最大，然后随着弹簧把两车推开又减小到零。

> **注意。** 两辆车都在运动，要减去每辆车的动能。先由动量求出小车 1 的速度，它已不再是 $v$。`,
  ),
  cases: partwayCases,
  figure: springCartsFigure,
  make(c) {
    const v1 = c.v - (c.m2 / c.m1) * c.u;
    const E = 0.5 * c.m1 * c.v * c.v - 0.5 * c.m1 * v1 * v1 - 0.5 * c.m2 * c.u * c.u;
    return {
      prompt: ask(
        `On a smooth track a $${c.m1}\\ \\mathrm{kg}$ cart moving at $${c.v}\\ \\mathrm{m/s}$ runs into a light spring fixed to the front of a $${c.m2}\\ \\mathrm{kg}$ cart at rest. At the moment the second cart has reached $${c.u}\\ \\mathrm{m/s}$, how much energy is stored in the spring?`,
        `在光滑轨道上，质量为 $${c.m1}\\ \\mathrm{kg}$、速度为 $${c.v}\\ \\mathrm{m/s}$ 的小车撞上固定在静止的 $${c.m2}\\ \\mathrm{kg}$ 小车前端的轻弹簧。当第二辆车的速度达到 $${c.u}\\ \\mathrm{m/s}$ 时，弹簧储存了多少能量？`,
      ),
      answer: fq(E),
      unit: "J",
      mistakes: [
        {
          value: fq(0.5 * c.m1 * c.v * c.v - 0.5 * c.m2 * c.u * c.u),
          why: t("Cart 1 is still moving; subtract its kinetic energy too.", "小车 1 仍在运动，也要减去它的动能。"),
        },
        {
          value: fq(0.5 * c.m1 * c.v * c.v - 0.5 * c.m1 * v1 * v1),
          why: t("Cart 2 has kinetic energy now; subtract it too.", "小车 2 现在也有动能，也要减去。"),
        },
        {
          value: fq(0.5 * c.m1 * (c.v - c.u) ** 2),
          why: t(
            "Find cart 1's speed from momentum: it drops by $\\frac{m_2}{m_1}u$, not by $u$.",
            "小车 1 的速度要由动量求出：它减少 $\\frac{m_2}{m_1}u$，而不是 $u$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Momentum: $${c.m1} \\times ${c.v} = ${c.m1}v_1 + ${c.m2} \\times ${c.u}$, so $v_1 = ${sh(v1)}\\ \\mathrm{m/s}$.\n\n$E_{\\text{spring}} = \\frac12(${c.m1})(${c.v})^{2} - \\frac12(${c.m1})(${sh(v1)})^{2} - \\frac12(${c.m2})(${c.u})^{2} \\approx ${qty(fq(E), "J")}$.`,
          `动量守恒：$${c.m1} \\times ${c.v} = ${c.m1}v_1 + ${c.m2} \\times ${c.u}$，所以 $v_1 = ${sh(v1)}\\ \\mathrm{m/s}$。\n\n$E_{\\text{弹}} = \\frac12(${c.m1})(${c.v})^{2} - \\frac12(${c.m1})(${sh(v1)})^{2} - \\frac12(${c.m2})(${c.u})^{2} \\approx ${qty(fq(E), "J")}$。`,
        ),
        t(
          `The spring can never hold more than at greatest compression, $\\frac{m_2}{m_1 + m_2}\\cdot\\frac12 m_1 v^{2} \\approx ${sh((0.5 * c.m1 * c.v * c.v * c.m2) / (c.m1 + c.m2))}\\ \\mathrm{J}$, and $${sh(E)}\\ \\mathrm{J}$ is no more than that. ✓`,
          `弹簧储存的能量不会超过压缩最大时的 $\\frac{m_2}{m_1 + m_2}\\cdot\\frac12 m_1 v^{2} \\approx ${sh((0.5 * c.m1 * c.v * c.v * c.m2) / (c.m1 + c.m2))}\\ \\mathrm{J}$，$${sh(E)}\\ \\mathrm{J}$ 没有超过。✓`,
        ),
      ),
    };
  },
});

/** collisionsThroughASpring is the topic of two carts colliding through a spring, tracking momentum and stored energy. */
export const collisionsThroughASpring: TopicDef = {
  id: "collisions-through-a-spring",
  title: t("Collisions through a Spring", "通过弹簧发生的碰撞"),
  summary: t(
    "Track momentum and energy as two carts collide through a spring: the energy stored at greatest compression, the compression itself, and the energy partway through.",
    "追踪两车通过弹簧碰撞过程中的动量与能量：压缩最大时储存的能量、最大压缩量，以及过程中某一时刻弹簧的能量。",
  ),
  strand: "mechanics",
  prerequisites: ["elastic-and-inelastic-collisions", "elastic-potential-energy"],
  encompasses: [],
  intro: t(
    `When two carts meet through a spring buffer, the collision takes time and we can watch it happen. The spring squeezes, stores energy, and pushes the carts apart; momentum is conserved at every instant, while kinetic energy dips into the spring and comes back. This slow-motion collision shows what happens inside every elastic one, and here we follow the energy through it.`,
    `两辆小车通过弹簧缓冲相碰时，碰撞需要一段时间，我们可以看清它的过程。弹簧被压缩、储存能量，再把两车推开；每一时刻动量都守恒，而动能先有一部分存入弹簧，随后又释放出来。这种“慢镜头”的碰撞显示了每次弹性碰撞内部发生的事情，本课就跟踪其中的能量。`,
  ),
  knowledgePoints: [springStored, springCompression, springPartway],
};

// Rods swinging on a pivot

/** rodFigure draws a uniform rod pivoted at its left end, below the horizontal by the angle given, with a small mass on its end if asked. */
const rodFigure = (below: number, endMass: boolean, fromVertical: boolean) => {
  const [x0, y0] = [60, 50];
  const L = 180;
  const a = deg(below);
  const [x1, y1] = [x0 + L * Math.cos(a), y0 + L * Math.sin(a)];
  const body = [
    `<path d="M${x0 - 20} ${y0 - 18} H${x0 + 20}" stroke-width="2"/>`,
    `<path d="M${x0} ${y0} L${x0 - 10} ${y0 - 18} M${x0} ${y0} L${x0 + 10} ${y0 - 18}" stroke-width="1"/>`,
    `<path class="accent" d="M${x0} ${y0} L${r2(x1)} ${r2(y1)}" stroke-width="5" stroke-linecap="round"/>`,
    `<circle cx="${x0}" cy="${y0}" r="3.5" fill="currentColor" stroke="none"/>`,
    endMass ? `<circle cx="${r2(x1)}" cy="${r2(y1)}" r="8" fill="currentColor" stroke="none"/>` : "",
    fromVertical
      ? `<path d="M${x0} ${y0} V${y0 + L}" stroke-width="1" stroke-dasharray="4 3"/>${label(x0 + 14 * Math.cos(deg((90 + below) / 2)) + 4, y0 + 40 * Math.sin(deg((90 + below) / 2)) + 4, "φ", "start")}`
      : `<path d="M${x0} ${y0} H${x0 + L}" stroke-width="1" stroke-dasharray="4 3"/>${below > 0 ? label(x0 + 52, y0 + 18, "θ", "start") : ""}`,
    label((x0 + x1) / 2 + 10 * Math.sin(a), (y0 + y1) / 2 - 10 * Math.cos(a) - 2, "L"),
    endMass ? label(x1 + 14, y1 + 4, "M", "start") : "",
  ].join("");
  return fig(
    svg(280, fromVertical ? 240 : below > 0 ? 220 : 110, body),
    fromVertical
      ? "A uniform rod of length L hangs from a pivot at its top end; it is pulled aside to an angle φ from the vertical, shown dashed, and released."
      : endMass
        ? "A uniform rod of length L, pivoted at its left end, is held horizontal with a small mass M fixed to its far end, then released."
        : below > 0
          ? "A uniform rod of length L, pivoted at its left end, is released from rest at an angle θ below the horizontal."
          : "A uniform rod of length L, pivoted at its left end, is held horizontal and released from rest.",
    fromVertical
      ? "长为 L 的均匀细杆上端装在转轴上，把它拉开到与竖直方向（虚线）成 φ 角后释放。"
      : endMass
        ? "长为 L 的均匀细杆左端装在转轴上，远端固定一个质量为 M 的小物体，杆处于水平位置后释放。"
        : below > 0
          ? "长为 L 的均匀细杆左端装在转轴上，在水平线下方 θ 角处由静止释放。"
          : "长为 L 的均匀细杆左端装在转轴上，在水平位置由静止释放。",
  );
};

/** RodCase is a uniform rod of m kg and L m, an angle th in degrees, and a small end mass of M kg where asked. */
interface RodCase {
  readonly L: number;
  readonly th: number;
  readonly m: number;
  readonly M: number;
}

const rodAlphaCases: readonly RodCase[] = [
  { L: 1, th: 0, m: 0, M: 0 },
  { L: 0.8, th: 30, m: 0, M: 0 },
  { L: 1.5, th: 0, m: 0, M: 0 },
  { L: 2, th: 45, m: 0, M: 0 },
  { L: 0.6, th: 20, m: 0, M: 0 },
  { L: 1.2, th: 60, m: 0, M: 0 },
  { L: 0.5, th: 0, m: 0, M: 0 },
  { L: 3, th: 30, m: 0, M: 0 },
  { L: 0.9, th: 40, m: 0, M: 0 },
  { L: 1.8, th: 15, m: 0, M: 0 },
  { L: 2.4, th: 0, m: 0, M: 0 },
  { L: 0.75, th: 53, m: 0, M: 0 },
];

const rodAlpha = quantityKP({
  id: "angular-acceleration-of-a-released-rod",
  title: t("Angular acceleration of a rod released on a pivot", "绕端点转动的细杆释放时的角加速度"),
  explanation: t(
    `A uniform rod of mass $m$ and length $L$ turns about a pivot at one end, where its rotational inertia is $I = \\frac13 mL^{2}$. Its weight acts at its centre, $\\frac L2$ from the pivot. Released at an angle $\\theta$ below the horizontal, the weight's lever arm is $\\frac L2\\cos\\theta$, so
$$\\alpha = \\frac{\\tau}{I} = \\frac{mg\\frac L2\\cos\\theta}{\\frac13 mL^{2}} = \\frac{3g\\cos\\theta}{2L}.$$
The mass cancels, and a short rod swings faster. The tip moves at $L\\alpha = \\frac32 g\\cos\\theta$: when the rod is horizontal its far end starts down **faster** than a stone dropped beside it.

> **Watch out.** About an end, $I = \\frac13 mL^{2}$, not $\\frac{1}{12}mL^{2}$, which is about the centre. And the lever arm is the horizontal distance to the line of the weight, $\\frac L2\\cos\\theta$.`,
    `质量为 $m$、长为 $L$ 的均匀细杆绕一端的转轴转动，对该轴的转动惯量为 $I = \\frac13 mL^{2}$。重力作用在中点，离转轴 $\\frac L2$。在水平线下方 $\\theta$ 角处释放时，重力的力臂是 $\\frac L2\\cos\\theta$，所以
$$\\alpha = \\frac{\\tau}{I} = \\frac{mg\\frac L2\\cos\\theta}{\\frac13 mL^{2}} = \\frac{3g\\cos\\theta}{2L}$$
质量约去了，杆越短转得越快。杆端的加速度为 $L\\alpha = \\frac32 g\\cos\\theta$：杆水平时，它的远端开始下落得比旁边自由落下的石子**更快**。

> **注意。** 对端点 $I = \\frac13 mL^{2}$，而不是对中点的 $\\frac{1}{12}mL^{2}$。力臂是转轴到重力作用线的水平距离 $\\frac L2\\cos\\theta$。`,
  ),
  cases: rodAlphaCases,
  figure: (c) => rodFigure(c.th, false, false),
  make(c) {
    const co = Math.cos(deg(c.th));
    const alpha = (3 * g * co) / (2 * c.L);
    const where =
      c.th === 0
        ? t("held horizontal", "处于水平位置")
        : t(`held at $${c.th}^\\circ$ below the horizontal`, `处于水平线下方 $${c.th}^\\circ$ 处`);
    return {
      prompt: ask(
        `A uniform rod $${c.L}\\ \\mathrm{m}$ long is pivoted freely at one end. It is ${where.en} and released from rest. What is its angular acceleration at the moment of release?`,
        `长 $${c.L}\\ \\mathrm{m}$ 的均匀细杆一端装在光滑转轴上，${where["zh-CN"]}，由静止释放。释放瞬间它的角加速度多大？`,
        takeG,
      ),
      answer: fq(alpha),
      unit: "rad/s^2",
      mistakes: [
        {
          value: fq((6 * g * co) / c.L),
          why: t(
            "$\\frac{1}{12}mL^2$ is about the centre; about the end it is $\\frac13 mL^2$.",
            "$\\frac{1}{12}mL^2$ 是对中点的转动惯量；对端点是 $\\frac13 mL^2$。",
          ),
        },
        {
          value: fq((3 * g * co) / c.L),
          why: t(
            "The weight acts at the centre, $\\frac L2$ from the pivot, not at the end.",
            "重力作用在中点，离转轴 $\\frac L2$，不是在末端。",
          ),
        },
        ...(c.th > 0
          ? [
              {
                value: fq((3 * g) / (2 * c.L)),
                why: t(
                  "Tilted down, the lever arm of the weight shrinks to $\\frac L2\\cos\\theta$.",
                  "杆向下倾斜时，重力的力臂缩短为 $\\frac L2\\cos\\theta$。",
                ),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `The torque of the weight is $mg\\cdot\\frac L2\\cos\\theta$ and the rotational inertia about the end is $\\frac13 mL^{2}$; the mass cancels.\n\n$\\alpha = \\frac{3g\\cos\\theta}{2L} = \\frac{3 \\times 9.8 \\times \\cos ${c.th}^\\circ}{2 \\times ${c.L}} \\approx ${qty(fq(alpha), "rad/s^2")}$.`,
          `重力的力矩为 $mg\\cdot\\frac L2\\cos\\theta$，对端点的转动惯量为 $\\frac13 mL^{2}$，质量约去。\n\n$\\alpha = \\frac{3g\\cos\\theta}{2L} = \\frac{3 \\times 9.8 \\times \\cos ${c.th}^\\circ}{2 \\times ${c.L}} \\approx ${qty(fq(alpha), "rad/s^2")}$。`,
        ),
        t(
          `The centre's acceleration across the rod is $\\frac L2\\alpha \\approx ${sh((c.L / 2) * alpha)}\\ \\mathrm{m/s^2}$, less than $g\\cos\\theta \\approx ${sh(g * co)}$, as it must be: the pivot holds the rod up a little. ✓`,
          `中点垂直于杆方向的加速度为 $\\frac L2\\alpha \\approx ${sh((c.L / 2) * alpha)}\\ \\mathrm{m/s^2}$，小于 $g\\cos\\theta \\approx ${sh(g * co)}$，这是必然的：转轴对杆有向上的支持。✓`,
        ),
      ),
    };
  },
});

const rodTipCases: readonly RodCase[] = [
  { L: 1, th: 90, m: 0, M: 0 },
  { L: 0.8, th: 60, m: 0, M: 0 },
  { L: 1.5, th: 90, m: 0, M: 0 },
  { L: 2, th: 45, m: 0, M: 0 },
  { L: 0.6, th: 120, m: 0, M: 0 },
  { L: 1.2, th: 30, m: 0, M: 0 },
  { L: 0.5, th: 150, m: 0, M: 0 },
  { L: 3, th: 60, m: 0, M: 0 },
  { L: 0.9, th: 90, m: 0, M: 0 },
  { L: 1.8, th: 75, m: 0, M: 0 },
  { L: 2.4, th: 40, m: 0, M: 0 },
  { L: 0.75, th: 100, m: 0, M: 0 },
];

const rodTip = quantityKP({
  id: "speed-of-the-tip-of-a-swinging-rod",
  title: t("Speed of the tip of a swinging rod", "摆动细杆末端的速度"),
  explanation: t(
    `A rod hanging from a pivot at its top end is pulled aside to an angle $\\varphi$ from the vertical and let go. As it swings down, its centre falls $\\frac L2(1 - \\cos\\varphi)$, and that potential energy becomes **rotational** kinetic energy about the pivot:
$$mg\\frac L2(1 - \\cos\\varphi) = \\tfrac12\\cdot\\tfrac13 mL^{2}\\,\\omega^{2} \\quad\\Rightarrow\\quad \\omega = \\sqrt{\\frac{3g(1 - \\cos\\varphi)}{L}}.$$
At the bottom the tip moves at $v = L\\omega = \\sqrt{3gL(1 - \\cos\\varphi)}$, faster than a stone falling the same height as the tip, $\\sqrt{2gL(1 - \\cos\\varphi)}$.

> **Watch out.** The height lost is that of the centre of mass, $\\frac L2(1 - \\cos\\varphi)$, not of the tip. And all of the kinetic energy is rotation about the pivot, $\\frac12 I\\omega^{2}$ with $I = \\frac13 mL^{2}$.`,
    `上端装在转轴上的悬挂细杆被拉开到与竖直方向成 $\\varphi$ 角后释放。摆下时它的质心下降 $\\frac L2(1 - \\cos\\varphi)$，这部分势能变为绕转轴的**转动**动能：
$$mg\\frac L2(1 - \\cos\\varphi) = \\tfrac12\\cdot\\tfrac13 mL^{2}\\,\\omega^{2} \\quad\\Rightarrow\\quad \\omega = \\sqrt{\\frac{3g(1 - \\cos\\varphi)}{L}}$$
到最低点时杆端的速度为 $v = L\\omega = \\sqrt{3gL(1 - \\cos\\varphi)}$，比下落与杆端相同高度的石子的速度 $\\sqrt{2gL(1 - \\cos\\varphi)}$ 更快。

> **注意。** 减少的高度是质心下降的 $\\frac L2(1 - \\cos\\varphi)$，不是杆端下降的高度。全部动能都是绕转轴的转动动能 $\\frac12 I\\omega^{2}$，其中 $I = \\frac13 mL^{2}$。`,
  ),
  cases: rodTipCases,
  figure: (c) => rodFigure(90 - c.th, false, true),
  make(c) {
    const k = 1 - Math.cos(deg(c.th));
    const v = Math.sqrt(3 * g * c.L * k);
    return {
      prompt: ask(
        `A uniform rod $${c.L}\\ \\mathrm{m}$ long hangs from a frictionless pivot at its top end. It is pulled aside to $${c.th}^\\circ$ from the vertical and released from rest. How fast is its lower tip moving as the rod passes through the vertical?`,
        `长 $${c.L}\\ \\mathrm{m}$ 的均匀细杆上端挂在光滑转轴上。把它拉开到与竖直方向成 $${c.th}^\\circ$ 角后由静止释放。细杆经过竖直位置时，下端的速度多大？`,
        takeG,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt(2 * g * c.L * k)),
          why: t(
            "That treats the tip as falling freely; the rod's energy is shared along its length.",
            "这是把杆端当作自由下落；杆的能量分布在整个杆上。",
          ),
        },
        {
          value: fq(v / 2),
          why: t(
            "That is the speed of the centre; the tip is twice as far from the pivot.",
            "这是中点的速度；杆端离转轴的距离是中点的两倍。",
          ),
        },
        {
          value: fq(2 * Math.sqrt(g * c.L * k)),
          why: t(
            "The rod turns about its end, so its kinetic energy is $\\frac12\\cdot\\frac13 mL^2\\omega^2$, not $\\frac12 mv_{\\text{centre}}^2$.",
            "细杆绕端点转动，动能是 $\\frac12\\cdot\\frac13 mL^2\\omega^2$，不是 $\\frac12 mv_{\\text{中点}}^2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The centre falls $\\frac L2(1 - \\cos ${c.th}^\\circ) \\approx ${sh((c.L / 2) * k)}\\ \\mathrm{m}$. Energy: $mg \\times ${sh((c.L / 2) * k)} = \\frac16 mL^{2}\\omega^{2}$, so $\\omega = \\sqrt{\\frac{3g(1 - \\cos\\varphi)}{L}} \\approx ${sh(v / c.L)}\\ \\mathrm{rad/s}$.\n\nThe tip moves at $v = L\\omega = ${c.L} \\times ${sh(v / c.L)} \\approx ${qty(fq(v), "m/s")}$.`,
          `质心下降 $\\frac L2(1 - \\cos ${c.th}^\\circ) \\approx ${sh((c.L / 2) * k)}\\ \\mathrm{m}$。由能量守恒：$mg \\times ${sh((c.L / 2) * k)} = \\frac16 mL^{2}\\omega^{2}$，所以 $\\omega = \\sqrt{\\frac{3g(1 - \\cos\\varphi)}{L}} \\approx ${sh(v / c.L)}\\ \\mathrm{rad/s}$。\n\n杆端的速度为 $v = L\\omega = ${c.L} \\times ${sh(v / c.L)} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `The tip's speed should be $\\sqrt{\\frac32}$ times that of a stone falling the tip's height, $${sh(Math.sqrt(2 * g * c.L * k))}\\ \\mathrm{m/s}$: $1.225 \\times ${sh(Math.sqrt(2 * g * c.L * k))} \\approx ${sh(v)}$. ✓`,
          `杆端的速度应是下落同样高度的石子速度 $${sh(Math.sqrt(2 * g * c.L * k))}\\ \\mathrm{m/s}$ 的 $\\sqrt{\\frac32}$ 倍：$1.225 \\times ${sh(Math.sqrt(2 * g * c.L * k))} \\approx ${sh(v)}$。✓`,
        ),
      ),
    };
  },
});

const rodMassCases: readonly RodCase[] = [
  { L: 1, th: 0, m: 2, M: 1 },
  { L: 0.8, th: 0, m: 1.5, M: 0.5 },
  { L: 1.5, th: 0, m: 3, M: 2 },
  { L: 2, th: 0, m: 4, M: 1 },
  { L: 0.6, th: 0, m: 1, M: 1 },
  { L: 1.2, th: 0, m: 2.4, M: 0.6 },
  { L: 0.5, th: 0, m: 0.5, M: 1 },
  { L: 3, th: 0, m: 6, M: 3 },
  { L: 0.9, th: 0, m: 1.8, M: 0.3 },
  { L: 1.8, th: 0, m: 3.6, M: 2.4 },
  { L: 2.4, th: 0, m: 2, M: 2 },
  { L: 0.75, th: 0, m: 1.2, M: 0.4 },
];

const rodMass = quantityKP({
  id: "rod-with-a-mass-on-its-end",
  title: t("A pivoted rod with a mass on its end", "末端带有小物体的转动细杆"),
  explanation: t(
    `Fix a small mass $M$ to the far end of a uniform rod of mass $m$, pivoted at its other end. Torques add and rotational inertias add. With the rod horizontal,
$$\\tau = mg\\frac L2 + MgL, \\qquad I = \\tfrac13 mL^{2} + ML^{2},$$
so at release
$$\\alpha = \\frac{\\tau}{I} = \\frac{g}{L}\\cdot\\frac{\\frac12 m + M}{\\frac13 m + M}.$$
This lies between $\\frac{g}{L}$, for the end mass alone, and $\\frac{3g}{2L}$, for the bare rod: adding mass at the end slows the start of the swing.

> **Watch out.** Both parts count in both sums. The end mass adds $ML^{2}$ to the rotational inertia as well as $MgL$ to the torque; the rod adds $\\frac13 mL^{2}$ and $mg\\frac L2$.`,
    `在质量为 $m$ 的均匀细杆远端固定一个质量为 $M$ 的小物体，杆的另一端装在转轴上。力矩可以相加，转动惯量也可以相加。杆水平时
$$\\tau = mg\\frac L2 + MgL, \\qquad I = \\tfrac13 mL^{2} + ML^{2}$$
所以释放瞬间
$$\\alpha = \\frac{\\tau}{I} = \\frac{g}{L}\\cdot\\frac{\\frac12 m + M}{\\frac13 m + M}$$
它介于只有末端物体时的 $\\frac{g}{L}$ 和只有细杆时的 $\\frac{3g}{2L}$ 之间：在末端加上质量会使摆动开始得更慢。

> **注意。** 两部分在两个和式中都要算进去。末端物体既给力矩加上 $MgL$，也给转动惯量加上 $ML^{2}$；细杆贡献 $mg\\frac L2$ 和 $\\frac13 mL^{2}$。`,
  ),
  cases: rodMassCases,
  figure: () => rodFigure(0, true, false),
  make(c) {
    const alpha = ((c.m / 2 + c.M) * g) / (c.L * (c.m / 3 + c.M));
    return {
      prompt: ask(
        `A uniform rod of mass $${c.m}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ is pivoted freely at one end, and a small $${c.M}\\ \\mathrm{kg}$ mass is fixed to its other end. The rod is held horizontal and released. What is its angular acceleration at the moment of release?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$、长为 $${c.L}\\ \\mathrm{m}$ 的均匀细杆一端装在光滑转轴上，另一端固定一个质量为 $${c.M}\\ \\mathrm{kg}$ 的小物体。使杆处于水平位置后释放，释放瞬间它的角加速度多大？`,
        takeG,
      ),
      answer: fq(alpha),
      unit: "rad/s^2",
      mistakes: [
        {
          value: fq((3 * g) / (2 * c.L)),
          why: t("That is the bare rod; the end mass adds torque and inertia.", "这是只有细杆时的结果；末端物体增加了力矩和转动惯量。"),
        },
        {
          value: fq(g / c.L),
          why: t("That ignores the rod's own mass.", "这忽略了细杆自身的质量。"),
        },
        {
          value: fq(((c.m / 2 + c.M) * g) / (c.L * (c.m / 12 + c.M))),
          why: t(
            "About its end the rod's rotational inertia is $\\frac13 mL^2$, not $\\frac{1}{12}mL^2$.",
            "细杆对端点的转动惯量是 $\\frac13 mL^2$，不是 $\\frac{1}{12}mL^2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Torque: $\\tau = mg\\frac L2 + MgL = ${sh((c.m * g * c.L) / 2)} + ${sh(c.M * g * c.L)} = ${sh((c.m / 2 + c.M) * g * c.L)}\\ \\mathrm{N \\cdot m}$. Rotational inertia: $I = \\frac13 mL^{2} + ML^{2} = ${sh((c.m * c.L * c.L) / 3)} + ${sh(c.M * c.L * c.L)} = ${sh((c.m / 3 + c.M) * c.L * c.L)}\\ \\mathrm{kg \\cdot m^2}$.\n\n$\\alpha = \\frac{\\tau}{I} \\approx ${qty(fq(alpha), "rad/s^2")}$.`,
          `力矩：$\\tau = mg\\frac L2 + MgL = ${sh((c.m * g * c.L) / 2)} + ${sh(c.M * g * c.L)} = ${sh((c.m / 2 + c.M) * g * c.L)}\\ \\mathrm{N \\cdot m}$。转动惯量：$I = \\frac13 mL^{2} + ML^{2} = ${sh((c.m * c.L * c.L) / 3)} + ${sh(c.M * c.L * c.L)} = ${sh((c.m / 3 + c.M) * c.L * c.L)}\\ \\mathrm{kg \\cdot m^2}$。\n\n$\\alpha = \\frac{\\tau}{I} \\approx ${qty(fq(alpha), "rad/s^2")}$。`,
        ),
        t(
          `The answer lies between $\\frac{g}{L} = ${sh(g / c.L)}$ for the end mass alone and $\\frac{3g}{2L} = ${sh((3 * g) / (2 * c.L))}$ for the bare rod, as it must. ✓`,
          `结果介于只有末端物体时的 $\\frac{g}{L} = ${sh(g / c.L)}$ 与只有细杆时的 $\\frac{3g}{2L} = ${sh((3 * g) / (2 * c.L))}$ 之间，理应如此。✓`,
        ),
      ),
    };
  },
});

/** rodsSwingingOnAPivot is the topic of rods turning about one end under their own weight. */
export const rodsSwingingOnAPivot: TopicDef = {
  id: "rods-swinging-on-a-pivot",
  title: t("Rods Swinging on a Pivot", "绕端点摆动的细杆"),
  summary: t(
    "Find the angular acceleration of a rod released on a pivot at its end, the speed of its tip at the bottom of its swing, and the effect of a mass on its end.",
    "求绕端点转动的细杆释放时的角加速度、摆到最低点时杆端的速度，以及末端加上小物体后的影响。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-kinetic-energy"],
  encompasses: [],
  intro: t(
    `A drawbridge lowered from upright, a falling tree, a swinging gate arm, a leg swinging from the hip: each is a long body turning about one end under its own weight. Torque and rotational inertia give how fast it starts to turn; energy gives how fast it is moving lower down. These bodies show the surprises of rotation, such as a falling rod whose tip outruns a dropped stone.`,
    `从竖直位置放下的吊桥、倒下的树、摆动的栏杆、绕髋关节摆动的腿：都是一个长物体在自身重力作用下绕一端转动。力矩和转动惯量告诉我们它开始转动得多快，能量告诉我们它转到下方时有多快。这类物体展示了转动中出人意料的现象，比如下落细杆的末端会比自由落下的石子更快。`,
  ),
  knowledgePoints: [rodAlpha, rodTip, rodMass],
};

// Energy when angular momentum is conserved

/** SpinCase is a body of I1 kg·m² turning at w1 rad/s whose rotational inertia changes to I2, or a disc of I2 dropped onto it. */
interface SpinCase {
  readonly I1: number;
  readonly I2: number;
  readonly w1: number;
}

const pullCases: readonly SpinCase[] = [
  { I1: 4, I2: 1.5, w1: 3 },
  { I1: 3.5, I2: 1.2, w1: 2 },
  { I1: 5, I2: 2, w1: 4 },
  { I1: 2.4, I2: 0.8, w1: 5 },
  { I1: 6, I2: 2.5, w1: 1.5 },
  { I1: 3, I2: 1, w1: 2.5 },
  { I1: 8, I2: 3.2, w1: 2 },
  { I1: 4.5, I2: 1.8, w1: 3.5 },
  { I1: 2, I2: 0.9, w1: 6 },
  { I1: 7, I2: 2.8, w1: 1.2 },
  { I1: 3.2, I2: 1.6, w1: 4.5 },
  { I1: 5.5, I2: 2.2, w1: 2.8 },
];

const pullEnergy = quantityKP({
  id: "kinetic-energy-after-pulling-in",
  title: t("Kinetic energy after a spinning body pulls in", "旋转物体收拢后的动能"),
  explanation: t(
    `A skater spinning with arms out pulls them in. No outside torque acts about the vertical axis, so angular momentum is conserved and the spin speeds up:
$$I_1\\omega_1 = I_2\\omega_2 \\quad\\Rightarrow\\quad \\omega_2 = \\frac{I_1}{I_2}\\omega_1.$$
Kinetic energy is **not** conserved. Writing $K = \\frac{L^{2}}{2I}$ with $L$ fixed,
$$K_2 = \\frac{I_1}{I_2}K_1 = \\frac{(I_1\\omega_1)^{2}}{2I_2}:$$
halving the rotational inertia doubles the kinetic energy.

> **Watch out.** Angular momentum stays the same, not kinetic energy. And use the new angular speed: $\\frac12 I_2\\omega_1^{2}$ mixes the new inertia with the old speed.`,
    `张开双臂旋转的滑冰运动员把手臂收拢。绕竖直轴没有外力矩，角动量守恒，旋转加快：
$$I_1\\omega_1 = I_2\\omega_2 \\quad\\Rightarrow\\quad \\omega_2 = \\frac{I_1}{I_2}\\omega_1$$
动能**不**守恒。在 $L$ 不变时写成 $K = \\frac{L^{2}}{2I}$，得
$$K_2 = \\frac{I_1}{I_2}K_1 = \\frac{(I_1\\omega_1)^{2}}{2I_2}$$
转动惯量减半，动能加倍。

> **注意。** 保持不变的是角动量，不是动能。要用新的角速度：$\\frac12 I_2\\omega_1^{2}$ 把新的转动惯量与旧的角速度混在一起了。`,
  ),
  cases: pullCases,
  make(c) {
    const K1 = 0.5 * c.I1 * c.w1 * c.w1;
    const K2 = (K1 * c.I1) / c.I2;
    return {
      prompt: ask(
        `A skater with rotational inertia $${c.I1}\\ \\mathrm{kg \\cdot m^2}$ spins at $${c.w1}\\ \\mathrm{rad/s}$ on smooth ice. She pulls in her arms, bringing her rotational inertia down to $${c.I2}\\ \\mathrm{kg \\cdot m^2}$. What is her rotational kinetic energy now?`,
        `转动惯量为 $${c.I1}\\ \\mathrm{kg \\cdot m^2}$ 的滑冰运动员在光滑冰面上以 $${c.w1}\\ \\mathrm{rad/s}$ 的角速度旋转。她收拢双臂，转动惯量减小到 $${c.I2}\\ \\mathrm{kg \\cdot m^2}$。她现在的转动动能是多少？`,
      ),
      answer: fq(K2),
      unit: "J",
      mistakes: [
        {
          value: fq(K1),
          why: t("Kinetic energy is not conserved here; angular momentum is.", "这里动能不守恒，守恒的是角动量。"),
        },
        {
          value: fq(0.5 * c.I2 * c.w1 * c.w1),
          why: t(
            "She spins faster now: use $\\omega_2 = \\frac{I_1}{I_2}\\omega_1$.",
            "她现在转得更快，要用 $\\omega_2 = \\frac{I_1}{I_2}\\omega_1$。",
          ),
        },
        {
          value: fq((K1 * c.I2) / c.I1),
          why: t(
            "Pulling in raises the kinetic energy, by the factor $\\frac{I_1}{I_2}$.",
            "收拢手臂使动能增大，倍数为 $\\frac{I_1}{I_2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Angular momentum is conserved: $\\omega_2 = \\frac{I_1}{I_2}\\omega_1 = \\frac{${c.I1}}{${c.I2}} \\times ${c.w1} \\approx ${sh((c.I1 / c.I2) * c.w1)}\\ \\mathrm{rad/s}$.\n\n$K_2 = \\frac12 I_2\\omega_2^{2} = \\frac12 \\times ${c.I2} \\times ${sh((c.I1 / c.I2) * c.w1)}^{2} \\approx ${qty(fq(K2), "J")}$.`,
          `角动量守恒：$\\omega_2 = \\frac{I_1}{I_2}\\omega_1 = \\frac{${c.I1}}{${c.I2}} \\times ${c.w1} \\approx ${sh((c.I1 / c.I2) * c.w1)}\\ \\mathrm{rad/s}$。\n\n$K_2 = \\frac12 I_2\\omega_2^{2} = \\frac12 \\times ${c.I2} \\times ${sh((c.I1 / c.I2) * c.w1)}^{2} \\approx ${qty(fq(K2), "J")}$。`,
        ),
        t(
          `At first $K_1 = \\frac12 I_1\\omega_1^{2} = ${sh(K1)}\\ \\mathrm{J}$, and $K_2$ should be $\\frac{I_1}{I_2} = ${sh(c.I1 / c.I2)}$ times that: $${sh(c.I1 / c.I2)} \\times ${sh(K1)} \\approx ${sh(K2)}$. ✓`,
          `开始时 $K_1 = \\frac12 I_1\\omega_1^{2} = ${sh(K1)}\\ \\mathrm{J}$，$K_2$ 应是它的 $\\frac{I_1}{I_2} = ${sh(c.I1 / c.I2)}$ 倍：$${sh(c.I1 / c.I2)} \\times ${sh(K1)} \\approx ${sh(K2)}$。✓`,
        ),
      ),
    };
  },
});

const workCases: readonly SpinCase[] = [
  { I1: 3, I2: 1.2, w1: 4 },
  { I1: 5, I2: 2.5, w1: 2 },
  { I1: 2.8, I2: 0.7, w1: 3 },
  { I1: 6, I2: 2, w1: 2.5 },
  { I1: 4, I2: 1.6, w1: 1.5 },
  { I1: 2.5, I2: 1, w1: 5 },
  { I1: 9, I2: 3, w1: 1.2 },
  { I1: 3.6, I2: 1.5, w1: 3.2 },
  { I1: 1.8, I2: 0.6, w1: 6 },
  { I1: 7.5, I2: 2.5, w1: 2 },
  { I1: 4.2, I2: 2.1, w1: 4 },
  { I1: 5, I2: 1.25, w1: 1.6 },
];

const pullWork = quantityKP({
  id: "work-done-pulling-in-while-spinning",
  title: t("Work done in pulling in while spinning", "旋转时收拢所做的功"),
  explanation: t(
    `Where does a spinning skater's extra kinetic energy come from? From her muscles. While turning, each part of her arms needs a centripetal pull to keep it on its circle; pulling them **inwards** against that need takes work. With no outside torque, that work is exactly the gain in rotational kinetic energy:
$$W = K_2 - K_1 = \\tfrac12 I_1\\omega_1^{2}\\left(\\frac{I_1}{I_2} - 1\\right).$$
Letting the arms out again, the spin slows and the energy returns to her.

> **Watch out.** "Angular momentum is conserved" does not mean no work is done. The skater's internal forces do positive work as the inertia falls.`,
    `旋转的滑冰运动员多出来的动能从哪里来？来自她的肌肉。旋转时，手臂的各部分需要向心的拉力才能保持在圆周上；把它们**向内**拉需要做功。没有外力矩时，这个功正好等于转动动能的增加量：
$$W = K_2 - K_1 = \\tfrac12 I_1\\omega_1^{2}\\left(\\frac{I_1}{I_2} - 1\\right)$$
再把手臂伸开，旋转变慢，能量又回到她身上。

> **注意。** “角动量守恒”并不意味着不做功。转动惯量减小时，运动员体内的力做正功。`,
  ),
  cases: workCases,
  make(c) {
    const K1 = 0.5 * c.I1 * c.w1 * c.w1;
    const K2 = (K1 * c.I1) / c.I2;
    return {
      prompt: ask(
        `A dancer with rotational inertia $${c.I1}\\ \\mathrm{kg \\cdot m^2}$ spins on one foot at $${c.w1}\\ \\mathrm{rad/s}$, with no torque from the floor about the vertical axis. She draws in her arms and leg until her rotational inertia is $${c.I2}\\ \\mathrm{kg \\cdot m^2}$. How much work does she do?`,
        `转动惯量为 $${c.I1}\\ \\mathrm{kg \\cdot m^2}$ 的舞者单脚以 $${c.w1}\\ \\mathrm{rad/s}$ 的角速度旋转，地面对竖直轴没有力矩。她收拢手臂和腿，直到转动惯量变为 $${c.I2}\\ \\mathrm{kg \\cdot m^2}$。她做了多少功？`,
      ),
      answer: fq(K2 - K1),
      unit: "J",
      mistakes: [
        {
          value: Q.zero,
          why: t(
            "Angular momentum is conserved, but her muscles still do work: the kinetic energy rises.",
            "角动量守恒，但她的肌肉仍然做功：动能增加了。",
          ),
        },
        {
          value: fq(K2),
          why: t("She already had $K_1$; the work is only the increase.", "她原来就有动能 $K_1$；做的功只是增加量。"),
        },
        {
          value: fq(0.5 * (c.I1 - c.I2) * c.w1 * c.w1),
          why: t("Her angular speed changes too: find $\\omega_2$ from angular momentum.", "她的角速度也变了，要由角动量求 $\\omega_2$。"),
        },
      ],
      solution: withCheck(
        t(
          `At first $K_1 = \\frac12 \\times ${c.I1} \\times ${c.w1}^{2} = ${sh(K1)}\\ \\mathrm{J}$. Angular momentum fixes $\\omega_2 = \\frac{${c.I1}}{${c.I2}} \\times ${c.w1} \\approx ${sh((c.I1 / c.I2) * c.w1)}\\ \\mathrm{rad/s}$, so $K_2 = \\frac12 \\times ${c.I2} \\times ${sh((c.I1 / c.I2) * c.w1)}^{2} \\approx ${sh(K2)}\\ \\mathrm{J}$.\n\nThe work she does is $W = K_2 - K_1 \\approx ${qty(fq(K2 - K1), "J")}$.`,
          `开始时 $K_1 = \\frac12 \\times ${c.I1} \\times ${c.w1}^{2} = ${sh(K1)}\\ \\mathrm{J}$。由角动量守恒，$\\omega_2 = \\frac{${c.I1}}{${c.I2}} \\times ${c.w1} \\approx ${sh((c.I1 / c.I2) * c.w1)}\\ \\mathrm{rad/s}$，所以 $K_2 = \\frac12 \\times ${c.I2} \\times ${sh((c.I1 / c.I2) * c.w1)}^{2} \\approx ${sh(K2)}\\ \\mathrm{J}$。\n\n她做的功为 $W = K_2 - K_1 \\approx ${qty(fq(K2 - K1), "J")}$。`,
        ),
        t(
          `The shortcut $\\frac12 I_1\\omega_1^{2}\\left(\\frac{I_1}{I_2} - 1\\right) = ${sh(K1)} \\times ${sh(c.I1 / c.I2 - 1)} \\approx ${sh(K2 - K1)}\\ \\mathrm{J}$ agrees. ✓`,
          `用 $\\frac12 I_1\\omega_1^{2}\\left(\\frac{I_1}{I_2} - 1\\right) = ${sh(K1)} \\times ${sh(c.I1 / c.I2 - 1)} \\approx ${sh(K2 - K1)}\\ \\mathrm{J}$ 验算一致。✓`,
        ),
      ),
    };
  },
});

const joinCases: readonly SpinCase[] = [
  { I1: 0.02, I2: 0.03, w1: 40 },
  { I1: 0.05, I2: 0.05, w1: 20 },
  { I1: 0.1, I2: 0.04, w1: 15 },
  { I1: 0.012, I2: 0.006, w1: 60 },
  { I1: 0.08, I2: 0.12, w1: 25 },
  { I1: 0.3, I2: 0.1, w1: 10 },
  { I1: 0.15, I2: 0.35, w1: 12 },
  { I1: 0.025, I2: 0.075, w1: 30 },
  { I1: 0.5, I2: 0.2, w1: 8 },
  { I1: 0.04, I2: 0.01, w1: 50 },
  { I1: 0.2, I2: 0.6, w1: 18 },
  { I1: 0.06, I2: 0.09, w1: 35 },
];

const joinLost = quantityKP({
  id: "energy-lost-when-spinning-discs-join",
  title: t("Energy lost when spinning discs join", "转动圆盘结合时损失的能量"),
  explanation: t(
    `A disc of rotational inertia $I_1$ spinning at $\\omega_1$ is dropped onto a disc of $I_2$ at rest on the same axle. Friction between them drags them to a common angular speed; it is internal, so angular momentum is conserved:
$$\\omega = \\frac{I_1\\omega_1}{I_1 + I_2}.$$
This is the rotational twin of a perfectly inelastic collision, and like it, it loses kinetic energy to heat in the rubbing surfaces:
$$\\Delta K = \\tfrac12 I_1\\omega_1^{2} - \\tfrac12(I_1 + I_2)\\omega^{2} = \\frac{I_2}{I_1 + I_2}\\cdot\\tfrac12 I_1\\omega_1^{2}.$$

> **Watch out.** Conserving angular momentum does not conserve kinetic energy. The loss is not zero, nor all of it: the joined discs keep a fraction $\\frac{I_1}{I_1 + I_2}$.`,
    `转动惯量为 $I_1$、以 $\\omega_1$ 旋转的圆盘，落到同一转轴上静止的转动惯量为 $I_2$ 的圆盘上。两者间的摩擦使它们达到共同的角速度；摩擦力是内力，所以角动量守恒：
$$\\omega = \\frac{I_1\\omega_1}{I_1 + I_2}$$
这是完全非弹性碰撞在转动中的对应，和它一样，摩擦面上会有动能变成热：
$$\\Delta K = \\tfrac12 I_1\\omega_1^{2} - \\tfrac12(I_1 + I_2)\\omega^{2} = \\frac{I_2}{I_1 + I_2}\\cdot\\tfrac12 I_1\\omega_1^{2}$$

> **注意。** 角动量守恒并不意味着动能守恒。损失不为零，也不是全部：结合后的圆盘保留了 $\\frac{I_1}{I_1 + I_2}$ 的部分。`,
  ),
  cases: joinCases,
  make(c) {
    const K = 0.5 * c.I1 * c.w1 * c.w1;
    const lost = (K * c.I2) / (c.I1 + c.I2);
    const w = (c.I1 * c.w1) / (c.I1 + c.I2);
    return {
      prompt: ask(
        `A disc with rotational inertia $${c.I1}\\ \\mathrm{kg \\cdot m^2}$ spins at $${c.w1}\\ \\mathrm{rad/s}$ on a frictionless axle. A second disc of rotational inertia $${c.I2}\\ \\mathrm{kg \\cdot m^2}$, not turning, is dropped onto it, and the two soon turn together. How much kinetic energy is turned into heat?`,
        `转动惯量为 $${c.I1}\\ \\mathrm{kg \\cdot m^2}$ 的圆盘在光滑转轴上以 $${c.w1}\\ \\mathrm{rad/s}$ 的角速度旋转。把一个不转动的、转动惯量为 $${c.I2}\\ \\mathrm{kg \\cdot m^2}$ 的圆盘放落到它上面，两者很快一起转动。有多少动能变成了热？`,
      ),
      answer: fq(lost),
      unit: "J",
      mistakes: [
        {
          value: Q.zero,
          why: t("Angular momentum is conserved, but the rubbing turns kinetic energy into heat.", "角动量守恒，但摩擦把动能变成了热。"),
        },
        {
          value: fq(K),
          why: t("The joined discs still turn and keep some kinetic energy.", "结合后的圆盘仍在转动，保留了一部分动能。"),
        },
        {
          value: fq(K - lost),
          why: t("That is the kinetic energy left, not the energy lost.", "这是剩下的动能，不是损失的能量。"),
        },
      ],
      solution: withCheck(
        t(
          `Angular momentum: $\\omega = \\frac{I_1\\omega_1}{I_1 + I_2} = \\frac{${c.I1} \\times ${c.w1}}{${sh(c.I1 + c.I2)}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$.\n\nBefore, $K = ${sh(K)}\\ \\mathrm{J}$; after, $\\frac12(I_1 + I_2)\\omega^{2} \\approx ${sh(K - lost)}\\ \\mathrm{J}$. The heat is $${sh(K)} - ${sh(K - lost)} \\approx ${qty(fq(lost), "J")}$.`,
          `角动量守恒：$\\omega = \\frac{I_1\\omega_1}{I_1 + I_2} = \\frac{${c.I1} \\times ${c.w1}}{${sh(c.I1 + c.I2)}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$。\n\n结合前 $K = ${sh(K)}\\ \\mathrm{J}$；结合后 $\\frac12(I_1 + I_2)\\omega^{2} \\approx ${sh(K - lost)}\\ \\mathrm{J}$。产生的热为 $${sh(K)} - ${sh(K - lost)} \\approx ${qty(fq(lost), "J")}$。`,
        ),
        t(
          `The fraction lost should be $\\frac{I_2}{I_1 + I_2} = ${sh(c.I2 / (c.I1 + c.I2))}$, and $${sh(lost)} \\div ${sh(K)} \\approx ${sh(lost / K)}$. ✓`,
          `损失的比例应为 $\\frac{I_2}{I_1 + I_2} = ${sh(c.I2 / (c.I1 + c.I2))}$，而 $${sh(lost)} \\div ${sh(K)} \\approx ${sh(lost / K)}$。✓`,
        ),
      ),
    };
  },
});

/** energyWhenAngularMomentumIsConserved is the topic of kinetic energy gained or lost while angular momentum stays fixed. */
export const energyWhenAngularMomentumIsConserved: TopicDef = {
  id: "energy-when-angular-momentum-is-conserved",
  title: t("Energy When Angular Momentum Is Conserved", "角动量守恒时的能量"),
  summary: t(
    "Find how rotational kinetic energy changes when a spinning body pulls in, the work that takes, and the energy lost when spinning discs join.",
    "求旋转物体收拢时转动动能的变化、所需的功，以及转动圆盘结合时损失的能量。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-momentum", "rotational-kinetic-energy"],
  encompasses: [],
  intro: t(
    `A skater pulls in her arms and spins faster; a clutch plate drops onto a spinning one and they turn together. In both, angular momentum is conserved, but kinetic energy is not: it rises in the first and falls in the second. Here we follow the energy through such changes, find where the extra comes from, and where the missing goes.`,
    `滑冰运动员收拢手臂，转得更快；离合器的压盘落到旋转的盘上，两者一起转动。两种情况角动量都守恒，但动能不守恒：前者增加，后者减少。本课追踪这些变化中的能量，找出多出来的能量从哪里来，减少的能量到哪里去。`,
  ),
  knowledgePoints: [pullEnergy, pullWork, joinLost],
};

// Springs in series and in parallel

/** springsFigure draws two springs holding a load from a ceiling, one below the other or side by side with a bar. */
const springsFigure = (series: boolean) => {
  const ceiling = `<path d="M40 20 H200" stroke-width="2"/><path d="M46 20 l-6 -7 M58 20 l-6 -7 M70 20 l-6 -7 M82 20 l-6 -7 M94 20 l-6 -7 M106 20 l-6 -7 M118 20 l-6 -7 M130 20 l-6 -7 M142 20 l-6 -7 M154 20 l-6 -7 M166 20 l-6 -7 M178 20 l-6 -7 M190 20 l-6 -7 M202 20 l-6 -7" stroke-width="1"/>`;
  const body = series
    ? [
        ceiling,
        zigzag(120, 20, 120, 80, 7),
        label(136, 54, "k₁", "start"),
        `<circle cx="120" cy="84" r="4"/>`,
        zigzag(120, 88, 120, 148, 7),
        label(136, 122, "k₂", "start"),
        `<rect class="accent" x="98" y="148" width="44" height="34"/>`,
        label(120, 170, "m"),
      ]
    : [
        ceiling,
        zigzag(85, 20, 85, 110, 9),
        label(68, 68, "k₁", "end"),
        zigzag(155, 20, 155, 110, 9),
        label(172, 68, "k₂", "start"),
        `<path d="M70 110 H170" stroke-width="4"/>`,
        `<path d="M120 110 V130" stroke-width="1"/>`,
        `<rect class="accent" x="98" y="130" width="44" height="34"/>`,
        label(120, 152, "m"),
      ];
  return fig(
    svg(240, series ? 195 : 178, body.join("")),
    series
      ? "A load of mass m hangs from two springs joined end to end: spring k₁ hangs from the ceiling, and spring k₂ hangs from the bottom of it."
      : "A load of mass m hangs from the middle of a light bar held level by two springs side by side, of constants k₁ and k₂, from the ceiling.",
    series
      ? "质量为 m 的物体挂在首尾相连的两根弹簧下：弹簧 k₁ 挂在天花板上，弹簧 k₂ 挂在它的下端。"
      : "两根劲度系数分别为 k₁、k₂ 的弹簧并排挂在天花板上，下端连着一根保持水平的轻杆，质量为 m 的物体挂在杆的中间。",
  );
};

/** SpringPairCase is two springs of k1 and k2 N/m, joined in series or in parallel, holding m kg. */
interface SpringPairCase {
  readonly k1: number;
  readonly k2: number;
  readonly m: number;
  readonly series: boolean;
}

const seriesCases: readonly SpringPairCase[] = [
  { k1: 200, k2: 300, m: 2, series: true },
  { k1: 400, k2: 400, m: 3, series: true },
  { k1: 150, k2: 450, m: 1.5, series: true },
  { k1: 600, k2: 300, m: 4, series: true },
  { k1: 250, k2: 750, m: 2.5, series: true },
  { k1: 120, k2: 180, m: 1.2, series: true },
  { k1: 500, k2: 125, m: 3, series: true },
  { k1: 900, k2: 450, m: 6, series: true },
  { k1: 80, k2: 320, m: 0.8, series: true },
  { k1: 350, k2: 140, m: 2, series: true },
  { k1: 1000, k2: 1500, m: 8, series: true },
  { k1: 240, k2: 360, m: 1.8, series: true },
];

const seriesK = quantityKP({
  id: "spring-constant-of-springs-in-series",
  title: t("The spring constant of springs in series", "串联弹簧的劲度系数"),
  explanation: t(
    `Join two springs end to end and hang a load $F$ from the bottom. Each spring carries the **whole** load, so each stretches by its own amount, and the stretches add:
$$x = \\frac{F}{k_1} + \\frac{F}{k_2}.$$
The pair acts as one spring with $x = \\frac{F}{k}$, so
$$\\frac{1}{k} = \\frac{1}{k_1} + \\frac{1}{k_2}, \\qquad k = \\frac{k_1 k_2}{k_1 + k_2}.$$
Springs in series are **softer** than either one alone: two equal springs in series have half the constant.

> **Watch out.** In series the spring constants do not add; their reciprocals do. Adding $k_1 + k_2$ belongs to springs side by side.`,
    `把两根弹簧首尾相连，下端挂上拉力 $F$。每根弹簧都承受**全部**拉力，各自伸长自己的量，总伸长是两者之和：
$$x = \\frac{F}{k_1} + \\frac{F}{k_2}$$
两根弹簧合起来相当于一根满足 $x = \\frac{F}{k}$ 的弹簧，所以
$$\\frac{1}{k} = \\frac{1}{k_1} + \\frac{1}{k_2}, \\qquad k = \\frac{k_1 k_2}{k_1 + k_2}$$
串联的弹簧比其中任何一根都**软**：两根相同的弹簧串联，劲度系数减半。

> **注意。** 串联时劲度系数不能直接相加，相加的是它们的倒数。$k_1 + k_2$ 属于并排的弹簧。`,
  ),
  cases: seriesCases,
  figure: () => springsFigure(true),
  make(c) {
    const k = (c.k1 * c.k2) / (c.k1 + c.k2);
    const x = (c.m * g) / k;
    return {
      prompt: ask(
        `Two light springs, of constants $${c.k1}\\ \\mathrm{N/m}$ and $${c.k2}\\ \\mathrm{N/m}$, are joined end to end and hung from a ceiling, and a $${c.m}\\ \\mathrm{kg}$ load hangs at rest from the bottom. What is the spring constant of the pair, and so how far below its unloaded position does the load hang? Give the distance in centimetres.`,
        `劲度系数分别为 $${c.k1}\\ \\mathrm{N/m}$ 和 $${c.k2}\\ \\mathrm{N/m}$ 的两根轻弹簧首尾相连挂在天花板上，下端挂着静止的 $${c.m}\\ \\mathrm{kg}$ 物体。这一对弹簧的劲度系数是多少？物体比不挂重物时下降了多少？以厘米为单位给出距离。`,
        takeG,
      ),
      answer: fq(x * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq(((c.m * g) / (c.k1 + c.k2)) * 100),
          why: t(
            "Adding the constants is for springs side by side; in series the stretches add.",
            "劲度系数相加适用于并排的弹簧；串联时是伸长量相加。",
          ),
        },
        {
          value: fq(((c.m * g) / Math.max(c.k1, c.k2)) * 100),
          why: t("Both springs stretch, and each carries the whole load.", "两根弹簧都伸长，并且每根都承受全部拉力。"),
        },
        {
          value: fq(((c.m * g) / ((c.k1 + c.k2) / 2)) * 100),
          why: t(
            "The springs do not average: $\\frac1k = \\frac{1}{k_1} + \\frac{1}{k_2}$.",
            "劲度系数不是取平均：$\\frac1k = \\frac{1}{k_1} + \\frac{1}{k_2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `In series: $k = \\frac{k_1 k_2}{k_1 + k_2} = \\frac{${c.k1} \\times ${c.k2}}{${c.k1 + c.k2}} \\approx ${sh(k)}\\ \\mathrm{N/m}$.\n\nThe load stretches the pair by $x = \\frac{mg}{k} = \\frac{${sh(c.m * g)}}{${sh(k)}} \\approx ${sh(x)}\\ \\mathrm{m} = ${qty(fq(x * 100), "cm")}$.`,
          `串联：$k = \\frac{k_1 k_2}{k_1 + k_2} = \\frac{${c.k1} \\times ${c.k2}}{${c.k1 + c.k2}} \\approx ${sh(k)}\\ \\mathrm{N/m}$。\n\n物体使这对弹簧伸长 $x = \\frac{mg}{k} = \\frac{${sh(c.m * g)}}{${sh(k)}} \\approx ${sh(x)}\\ \\mathrm{m} = ${qty(fq(x * 100), "cm")}$。`,
        ),
        t(
          `Spring by spring: $\\frac{${sh(c.m * g)}}{${c.k1}} + \\frac{${sh(c.m * g)}}{${c.k2}} \\approx ${sh((c.m * g) / c.k1)} + ${sh((c.m * g) / c.k2)} = ${sh(x)}\\ \\mathrm{m}$. ✓`,
          `逐根计算：$\\frac{${sh(c.m * g)}}{${c.k1}} + \\frac{${sh(c.m * g)}}{${c.k2}} \\approx ${sh((c.m * g) / c.k1)} + ${sh((c.m * g) / c.k2)} = ${sh(x)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    };
  },
});

const parallelCases: readonly SpringPairCase[] = [
  { k1: 200, k2: 300, m: 4, series: false },
  { k1: 400, k2: 400, m: 6, series: false },
  { k1: 150, k2: 450, m: 3, series: false },
  { k1: 600, k2: 300, m: 9, series: false },
  { k1: 250, k2: 750, m: 5, series: false },
  { k1: 120, k2: 180, m: 2.4, series: false },
  { k1: 500, k2: 125, m: 7, series: false },
  { k1: 900, k2: 450, m: 12, series: false },
  { k1: 80, k2: 320, m: 2, series: false },
  { k1: 350, k2: 140, m: 3.5, series: false },
  { k1: 1000, k2: 1500, m: 15, series: false },
  { k1: 240, k2: 360, m: 4.5, series: false },
];

const parallelX = quantityKP({
  id: "stretch-of-springs-in-parallel",
  title: t("The stretch of springs side by side", "并联弹簧的伸长量"),
  explanation: t(
    `Hang two springs side by side and fix a level bar across their lower ends. Both stretch by the **same** amount $x$, and between them they carry the load:
$$F = k_1 x + k_2 x = (k_1 + k_2)x.$$
So springs in parallel act as one spring of constant
$$k = k_1 + k_2,$$
**stiffer** than either alone. The stiffer spring carries the larger share of the load, $k_1 x$ against $k_2 x$.

> **Watch out.** Side by side, the stretches are equal and the forces share the load; the reciprocal rule is for springs end to end.`,
    `把两根弹簧并排挂起，在它们的下端固定一根保持水平的杆。两根弹簧伸长**相同**的量 $x$，共同承担负载：
$$F = k_1 x + k_2 x = (k_1 + k_2)x$$
所以并联的弹簧相当于一根劲度系数为
$$k = k_1 + k_2$$
的弹簧，比其中任何一根都**硬**。较硬的弹簧承担较大的份额：$k_1 x$ 对 $k_2 x$。

> **注意。** 并排时伸长量相等，拉力分担负载；倒数相加的规律适用于首尾相连的弹簧。`,
  ),
  cases: parallelCases,
  figure: () => springsFigure(false),
  make(c) {
    const x = (c.m * g) / (c.k1 + c.k2);
    return {
      prompt: ask(
        `Two light springs, of constants $${c.k1}\\ \\mathrm{N/m}$ and $${c.k2}\\ \\mathrm{N/m}$, hang side by side from a ceiling, joined at their lower ends by a light bar that stays level. A $${c.m}\\ \\mathrm{kg}$ load hangs at rest from the bar. How far does each spring stretch? Give the answer in centimetres.`,
        `劲度系数分别为 $${c.k1}\\ \\mathrm{N/m}$ 和 $${c.k2}\\ \\mathrm{N/m}$ 的两根轻弹簧并排挂在天花板上，下端用一根保持水平的轻杆连接。杆上挂着静止的 $${c.m}\\ \\mathrm{kg}$ 物体。每根弹簧伸长多少？以厘米为单位。`,
        takeG,
      ),
      answer: fq(x * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq(((c.m * g * (c.k1 + c.k2)) / (c.k1 * c.k2)) * 100),
          why: t(
            "That is the rule for springs end to end; side by side the constants add.",
            "这是首尾相连的弹簧的规律；并排时劲度系数相加。",
          ),
        },
        {
          value: fq(((c.m * g) / (2 * Math.min(c.k1, c.k2))) * 100),
          why: t("The springs do not share the load equally; they share the stretch.", "两根弹簧并不平分负载，它们的伸长量相等。"),
        },
        {
          value: fq((c.m / (c.k1 + c.k2)) * 100),
          why: t("The load is the weight $mg$, not the mass.", "负载是重力 $mg$，不是质量。"),
        },
      ],
      solution: withCheck(
        t(
          `Side by side the springs stretch equally, so they act as one spring of $k = k_1 + k_2 = ${c.k1 + c.k2}\\ \\mathrm{N/m}$.\n\n$x = \\frac{mg}{k} = \\frac{${sh(c.m * g)}}{${c.k1 + c.k2}} \\approx ${sh(x)}\\ \\mathrm{m} = ${qty(fq(x * 100), "cm")}$.`,
          `并排时两根弹簧伸长相等，相当于一根劲度系数为 $k = k_1 + k_2 = ${c.k1 + c.k2}\\ \\mathrm{N/m}$ 的弹簧。\n\n$x = \\frac{mg}{k} = \\frac{${sh(c.m * g)}}{${c.k1 + c.k2}} \\approx ${sh(x)}\\ \\mathrm{m} = ${qty(fq(x * 100), "cm")}$。`,
        ),
        t(
          `The springs pull up with $${c.k1} \\times ${sh(x)} \\approx ${sh(c.k1 * x)}\\ \\mathrm{N}$ and $${c.k2} \\times ${sh(x)} \\approx ${sh(c.k2 * x)}\\ \\mathrm{N}$, together $${sh(c.m * g)}\\ \\mathrm{N}$, the weight. ✓`,
          `两根弹簧向上的拉力分别为 $${c.k1} \\times ${sh(x)} \\approx ${sh(c.k1 * x)}\\ \\mathrm{N}$ 和 $${c.k2} \\times ${sh(x)} \\approx ${sh(c.k2 * x)}\\ \\mathrm{N}$，合计 $${sh(c.m * g)}\\ \\mathrm{N}$，正是重力。✓`,
        ),
      ),
    };
  },
});

const periodPairCases: readonly SpringPairCase[] = [
  { k1: 200, k2: 300, m: 0.5, series: true },
  { k1: 200, k2: 300, m: 0.5, series: false },
  { k1: 400, k2: 400, m: 1, series: true },
  { k1: 400, k2: 400, m: 2, series: false },
  { k1: 150, k2: 450, m: 0.3, series: true },
  { k1: 150, k2: 450, m: 1.2, series: false },
  { k1: 600, k2: 300, m: 1.5, series: true },
  { k1: 600, k2: 300, m: 0.8, series: false },
  { k1: 80, k2: 320, m: 0.4, series: true },
  { k1: 250, k2: 750, m: 2.5, series: false },
  { k1: 1000, k2: 1500, m: 3, series: true },
  { k1: 120, k2: 180, m: 0.6, series: false },
];

const periodPair = quantityKP({
  id: "period-on-a-pair-of-springs",
  title: t("The period of a mass on a pair of springs", "挂在两根弹簧上的物体的周期"),
  explanation: t(
    `A mass on a pair of springs oscillates just as on one spring of the combined constant:
$$T = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad k = \\frac{k_1 k_2}{k_1 + k_2}\\ \\text{(in series)}, \\qquad k = k_1 + k_2\\ \\text{(in parallel)}.$$
So the same two springs give a longer period in series, where they are softer, and a shorter one in parallel, where they are stiffer. For two equal springs the constants differ by a factor of $4$, so the periods differ by a factor of $2$.

> **Watch out.** First combine the springs, then use $T = 2\\pi\\sqrt{m/k}$ once. Do not add the periods of the two springs.`,
    `挂在一对弹簧上的物体，振动起来就像挂在一根劲度系数为组合值的弹簧上：
$$T = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad k = \\frac{k_1 k_2}{k_1 + k_2}\\ \\text{（串联）}, \\qquad k = k_1 + k_2\\ \\text{（并联）}$$
所以同样两根弹簧，串联时较软，周期较长；并联时较硬，周期较短。两根相同的弹簧，两种接法的劲度系数相差 $4$ 倍，周期相差 $2$ 倍。

> **注意。** 先把弹簧组合起来，再用一次 $T = 2\\pi\\sqrt{m/k}$。不要把两根弹簧各自的周期相加。`,
  ),
  cases: periodPairCases,
  figure: (c) => springsFigure(c.series),
  make(c) {
    const ks = (c.k1 * c.k2) / (c.k1 + c.k2);
    const kp = c.k1 + c.k2;
    const k = c.series ? ks : kp;
    const T = 2 * Math.PI * Math.sqrt(c.m / k);
    const how = c.series
      ? t("joined end to end, hanging from a ceiling", "首尾相连挂在天花板上")
      : t("side by side from a ceiling, joined at the bottom by a light level bar", "并排挂在天花板上，下端用保持水平的轻杆连接");
    const other = c.series ? kp : ks;
    const kLine = c.series
      ? t(
          `In series, $k = \\frac{k_1 k_2}{k_1 + k_2} = \\frac{${c.k1} \\times ${c.k2}}{${c.k1 + c.k2}} \\approx ${sh(k)}\\ \\mathrm{N/m}$.`,
          `串联：$k = \\frac{k_1 k_2}{k_1 + k_2} = \\frac{${c.k1} \\times ${c.k2}}{${c.k1 + c.k2}} \\approx ${sh(k)}\\ \\mathrm{N/m}$。`,
        )
      : t(`In parallel, $k = k_1 + k_2 = ${kp}\\ \\mathrm{N/m}$.`, `并联：$k = k_1 + k_2 = ${kp}\\ \\mathrm{N/m}$。`);
    return {
      prompt: ask(
        `Two light springs, of constants $${c.k1}\\ \\mathrm{N/m}$ and $${c.k2}\\ \\mathrm{N/m}$, are ${how.en}. A $${c.m}\\ \\mathrm{kg}$ mass hung from them is pulled down a little and released. What is the period of its oscillation?`,
        `劲度系数分别为 $${c.k1}\\ \\mathrm{N/m}$ 和 $${c.k2}\\ \\mathrm{N/m}$ 的两根轻弹簧${how["zh-CN"]}。挂在下面的 $${c.m}\\ \\mathrm{kg}$ 物体被稍稍拉下后释放，它振动的周期是多少？`,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(2 * Math.PI * Math.sqrt(c.m / other)),
          why: c.series
            ? t(
                "End to end the springs are softer: $\\frac1k = \\frac{1}{k_1} + \\frac{1}{k_2}$.",
                "首尾相连时弹簧更软：$\\frac1k = \\frac{1}{k_1} + \\frac{1}{k_2}$。",
              )
            : t("Side by side the springs are stiffer: $k = k_1 + k_2$.", "并排时弹簧更硬：$k = k_1 + k_2$。"),
        },
        {
          value: fq(2 * Math.PI * (Math.sqrt(c.m / c.k1) + Math.sqrt(c.m / c.k2))),
          why: t("Periods do not add; combine the springs first.", "周期不能相加，要先把弹簧组合起来。"),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt(k / c.m)),
          why: t("$T = 2\\pi\\sqrt{m/k}$: the mass goes on top.", "$T = 2\\pi\\sqrt{m/k}$：质量在分子上。"),
        },
      ],
      solution: withCheck(
        t(
          `${kLine.en}\n\n$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${c.m}}{${sh(k)}}} \\approx ${qty(fq(T), "s")}$.`,
          `${kLine["zh-CN"]}\n\n$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${c.m}}{${sh(k)}}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `On the softer spring alone, $k_{\\min} = ${Math.min(c.k1, c.k2)}\\ \\mathrm{N/m}$, the period would be $${sh(2 * Math.PI * Math.sqrt(c.m / Math.min(c.k1, c.k2)))}\\ \\mathrm{s}$; the pair is ${c.series ? "softer still, so its period is longer" : "stiffer, so its period is shorter"}, as found. ✓`,
          `只挂在较软的那根弹簧上，$k_{\\min} = ${Math.min(c.k1, c.k2)}\\ \\mathrm{N/m}$，周期为 $${sh(2 * Math.PI * Math.sqrt(c.m / Math.min(c.k1, c.k2)))}\\ \\mathrm{s}$；这对弹簧${c.series ? "更软，所以周期更长" : "更硬，所以周期更短"}，与结果相符。✓`,
        ),
      ),
    };
  },
});

/** springsInSeriesAndParallel is the topic of combining two springs end to end or side by side. */
export const springsInSeriesAndParallel: TopicDef = {
  id: "springs-in-series-and-parallel",
  title: t("Springs in Series and in Parallel", "弹簧的串联与并联"),
  summary: t(
    "Combine two springs end to end or side by side into one spring constant, and use it for stretches and periods.",
    "把首尾相连或并排的两根弹簧合成一个劲度系数，并用它求伸长量和周期。",
  ),
  strand: "mechanics",
  prerequisites: ["mass-on-a-spring"],
  encompasses: [],
  intro: t(
    `A car sits on four springs side by side; a bungee cord is many lengths of elastic end to end; a lab trolley may be held between two springs. Whenever springs work together, they act as one spring with a constant of its own. Here we find that constant for springs joined end to end and side by side, and use it for how far a load stretches them and how fast it oscillates.`,
    `汽车坐在四根并排的弹簧上；蹦极绳由许多段弹性绳首尾相连；实验小车可以夹在两根弹簧之间。几根弹簧一起工作时，它们就相当于一根有自己劲度系数的弹簧。本课求首尾相连和并排两种接法的劲度系数，并用它求负载使弹簧伸长多少、振动有多快。`,
  ),
  knowledgePoints: [seriesK, parallelX, periodPair],
};

// Gauge pressure and manometers

const P0 = 1.01e5;

const takeP0 = t(
  " Take $g = 9.8\\ \\mathrm{m/s^2}$ and atmospheric pressure $1.01 \\times 10^{5}\\ \\mathrm{Pa}$.",
  "取 $g = 9.8\\ \\mathrm{m/s^2}$，大气压为 $1.01 \\times 10^{5}\\ \\mathrm{Pa}$。",
);

/** manometerFigure draws a gas bulb joined to a U-tube open to the air, the liquid higher on the side shown by `up`. */
const manometerFigure = (up: "open" | "gas") => {
  const [hiY, loY] = [70, 120];
  const [gasY, openY] = up === "open" ? [loY, hiY] : [hiY, loY];
  const body = [
    `<circle cx="45" cy="60" r="28"/>`,
    label(45, 64, "p"),
    `<path d="M72 55 H122 V170 a8 8 0 0 0 16 0 V20 M72 65 H110 V170 a20 20 0 0 0 40 0 V20" stroke-width="1.5"/>`,
    `<path class="accent" d="M110 ${gasY} H122 V170 a8 8 0 0 0 16 0 V${openY} H150 V170 a20 20 0 0 1 -40 0 Z" fill="currentColor" fill-opacity="0.25" stroke="none"/>`,
    `<path d="M104 ${gasY} H170 M104 ${openY} H170" stroke-width="1" stroke-dasharray="3 3"/>`,
    `<path d="M178 ${hiY} V${loY} M172 ${hiY} H184 M172 ${loY} H184" stroke-width="1"/>`,
    label(190, (hiY + loY) / 2 + 4, "h", "start"),
    arrow(144, 4, 144, 18, "result"),
    label(160, 14, "p₀", "start"),
  ].join("");
  return fig(
    svg(220, 200, body),
    up === "open"
      ? "A bulb of gas at pressure p is joined to one arm of a U-tube of liquid whose other arm is open to the air; the liquid stands higher, by h, in the open arm."
      : "A bulb of gas at pressure p is joined to one arm of a U-tube of liquid whose other arm is open to the air; the liquid stands higher, by h, in the arm joined to the gas.",
    up === "open"
      ? "一个装有压强为 p 的气体的球泡连在 U 形管的一臂上，另一臂与大气相通；开口一臂中的液面高出 h。"
      : "一个装有压强为 p 的气体的球泡连在 U 形管的一臂上，另一臂与大气相通；与气体相连的一臂中的液面高出 h。",
  );
};

/** ManometerCase is a U-tube of the liquid named, of density rho kg/m³, its levels h cm apart, higher on the side `up`. */
interface ManometerCase {
  readonly liquid: "water" | "mercury" | "oil";
  readonly rho: number;
  readonly h: number;
  readonly up: "open" | "gas";
}

const liquidName = {
  water: t("water", "水"),
  mercury: t("mercury", "水银"),
  oil: t("oil", "油"),
};

const manometerCases: readonly ManometerCase[] = [
  { liquid: "mercury", rho: 13600, h: 12, up: "open" },
  { liquid: "water", rho: 1000, h: 45, up: "open" },
  { liquid: "mercury", rho: 13600, h: 8, up: "gas" },
  { liquid: "oil", rho: 800, h: 60, up: "open" },
  { liquid: "mercury", rho: 13600, h: 25, up: "open" },
  { liquid: "water", rho: 1000, h: 30, up: "gas" },
  { liquid: "mercury", rho: 13600, h: 15, up: "gas" },
  { liquid: "water", rho: 1000, h: 80, up: "open" },
  { liquid: "oil", rho: 900, h: 40, up: "gas" },
  { liquid: "mercury", rho: 13600, h: 32, up: "open" },
  { liquid: "water", rho: 1000, h: 55, up: "gas" },
  { liquid: "mercury", rho: 13600, h: 5, up: "open" },
];

const manometerGas = quantityKP({
  id: "gas-pressure-from-an-open-manometer",
  title: t("Gas pressure from an open manometer", "由开口压强计求气体的压强"),
  explanation: t(
    `An **open manometer** is a U-tube of liquid with one arm joined to a gas and the other open to the air. Points at the same level in the same still liquid are at the same pressure. Take the lower of the two surfaces:

- if the liquid stands **higher in the open arm**, by $h$, the gas pushes harder than the air: $p = p_0 + \\rho g h$;
- if it stands **higher on the gas side**, the gas pushes less: $p = p_0 - \\rho g h$.

The difference $p - p_0 = \\pm\\rho g h$ is the **gauge pressure**, what a manometer or a tyre gauge reads; $p$ itself is the **absolute pressure**.

> **Watch out.** The manometer measures a difference from the air's pressure. To get the gas's absolute pressure, add $p_0$; and check which side is higher before choosing the sign.`,
    `**开口压强计**是一根装有液体的 U 形管，一臂与气体相连，另一臂与大气相通。同一种静止液体中同一高度的各点压强相等。取两个液面中较低的那个：

- 若**开口一臂**液面高出 $h$，气体的压强比大气大：$p = p_0 + \\rho g h$；
- 若**与气体相连一臂**液面较高，气体的压强比大气小：$p = p_0 - \\rho g h$。

差值 $p - p_0 = \\pm\\rho g h$ 叫**表压**，是压强计或轮胎气压表的读数；$p$ 本身是**绝对压强**。

> **注意。** 压强计测的是与大气压的差。要得到气体的绝对压强，须加上 $p_0$；选正负号之前先看清哪一侧液面高。`,
  ),
  cases: manometerCases,
  figure: (c) => manometerFigure(c.up),
  make(c) {
    const dp = c.rho * g * (c.h / 100);
    const p = c.up === "open" ? P0 + dp : P0 - dp;
    const side = c.up === "open" ? t("the open arm", "开口的一臂") : t("the arm joined to the gas", "与气体相连的一臂");
    const name = liquidName[c.liquid];
    const rhoNote =
      c.liquid === "water"
        ? t("", "")
        : t(` The density of the ${name.en} is $${c.rho}\\ \\mathrm{kg/m^3}$.`, `${name["zh-CN"]}的密度为 $${c.rho}\\ \\mathrm{kg/m^3}$。`);
    const signEn = c.up === "open" ? "+" : "-";
    return {
      prompt: ask(
        `A container of gas is joined to one arm of a U-tube of ${name.en}; the other arm is open to the air. The ${name.en} stands $${c.h}\\ \\mathrm{cm}$ higher in ${side.en} than in the other.${rhoNote.en} What is the absolute pressure of the gas, in kilopascals?`,
        `一个装有气体的容器连在装有${name["zh-CN"]}的 U 形管的一臂上，另一臂与大气相通。${side["zh-CN"]}中的${name["zh-CN"]}面比另一臂高 $${c.h}\\ \\mathrm{cm}$。${rhoNote["zh-CN"]}气体的绝对压强是多少千帕？`,
        takeP0,
      ),
      answer: fq(p / 1000),
      unit: "kPa",
      mistakes: [
        {
          value: fq(dp / 1000),
          why: t(
            "That is the gauge pressure; add or subtract it from atmospheric pressure for the absolute.",
            "这是表压；要在大气压的基础上加上或减去它，才是绝对压强。",
          ),
        },
        {
          value: fq((c.up === "open" ? P0 - dp : P0 + dp) / 1000),
          why:
            c.up === "open"
              ? t(
                  "The liquid is pushed up the open arm, so the gas pushes harder than the air.",
                  "液体被推向开口的一臂，说明气体的压强比大气大。",
                )
              : t(
                  "The liquid is drawn up towards the gas, so the gas pushes less than the air.",
                  "液体被吸向气体一侧，说明气体的压强比大气小。",
                ),
        },
        {
          value: fq((c.up === "open" ? P0 + c.rho * g * c.h : P0 - c.rho * g * c.h) / 1000),
          why: t("Change centimetres to metres before using $\\rho g h$.", "用 $\\rho g h$ 之前要把厘米换算成米。"),
        },
      ],
      solution: withCheck(
        t(
          `The difference of levels gives $\\rho g h = ${c.rho} \\times 9.8 \\times ${sh(c.h / 100)} \\approx ${sh(dp)}\\ \\mathrm{Pa}$. The liquid is higher in ${side.en}, so the gas pushes ${c.up === "open" ? "harder" : "less"} than the air.\n\n$p = p_0 ${signEn} \\rho g h = 1.01 \\times 10^{5} ${signEn} ${sh(dp)} \\approx ${sh(p)}\\ \\mathrm{Pa} = ${qty(fq(p / 1000), "kPa")}$.`,
          `液面高度差给出 $\\rho g h = ${c.rho} \\times 9.8 \\times ${sh(c.h / 100)} \\approx ${sh(dp)}\\ \\mathrm{Pa}$。${side["zh-CN"]}中液面较高，所以气体的压强比大气${c.up === "open" ? "大" : "小"}。\n\n$p = p_0 ${signEn} \\rho g h = 1.01 \\times 10^{5} ${signEn} ${sh(dp)} \\approx ${sh(p)}\\ \\mathrm{Pa} = ${qty(fq(p / 1000), "kPa")}$。`,
        ),
        t(
          `At the level of the lower surface, the open side carries $p_0$ plus ${c.up === "open" ? "the column $h$" : "nothing"}, and the gas side carries $p$ plus ${c.up === "open" ? "nothing" : "the column $h$"}; with $p \\approx ${sh(p)}\\ \\mathrm{Pa}$ both come to $${sh(c.up === "open" ? p : P0)}\\ \\mathrm{Pa}$. ✓`,
          `在较低液面的高度上，开口一侧的压强为 $p_0$${c.up === "open" ? "加上液柱 $h$" : ""}，气体一侧为 $p$${c.up === "open" ? "" : "加上液柱 $h$"}；取 $p \\approx ${sh(p)}\\ \\mathrm{Pa}$，两侧都是 $${sh(c.up === "open" ? p : P0)}\\ \\mathrm{Pa}$。✓`,
        ),
      ),
    };
  },
});

/** WindowCase is a window of area A m² in a wall, its centre d m below the water, with air at atmospheric pressure behind it. */
interface WindowCase {
  readonly A: number;
  readonly d: number;
  readonly what: "aquarium" | "submarine" | "dam";
}

const windowWhat = {
  aquarium: t("the viewing window of an aquarium tank", "水族馆水箱的观察窗"),
  submarine: t("a hatch on the deck of a small submarine", "小型潜艇甲板上的舱盖"),
  dam: t("an inspection gate in a dam", "水坝上的检修闸门"),
};

const windowCases: readonly WindowCase[] = [
  { A: 2, d: 3, what: "aquarium" },
  { A: 0.5, d: 40, what: "submarine" },
  { A: 1.2, d: 8, what: "dam" },
  { A: 3.5, d: 2.5, what: "aquarium" },
  { A: 0.6, d: 25, what: "submarine" },
  { A: 1.5, d: 12, what: "dam" },
  { A: 4, d: 4, what: "aquarium" },
  { A: 0.8, d: 60, what: "submarine" },
  { A: 2.5, d: 6, what: "dam" },
  { A: 1.8, d: 5, what: "aquarium" },
  { A: 0.4, d: 90, what: "submarine" },
  { A: 0.9, d: 15, what: "dam" },
];

const windowForce = quantityKP({
  id: "net-force-on-a-window-under-water",
  title: t("The net force on a window under water", "水下窗户受到的合力"),
  explanation: t(
    `A window under water has water on one side and air at atmospheric pressure on the other. On the water side the pressure is $p_0 + \\rho g d$; on the air side it is $p_0$. The air's push cancels the part $p_0$, so the **net** force depends only on the gauge pressure:
$$F = (p_0 + \\rho g d)A - p_0 A = \\rho g d\\,A.$$
For a window small compared with its depth, $d$ is the depth of its centre. Even a few metres down, the force on a large window is tens of thousands of newtons, which is why aquarium glass is so thick.

> **Watch out.** Atmospheric pressure acts on both sides, so it does not belong in the net force. Using $p_0 + \\rho g d$ alone gives the push of the water side only.`,
    `水下的窗户一侧是水，另一侧是大气压下的空气。水一侧的压强是 $p_0 + \\rho g d$，空气一侧是 $p_0$。空气的推力抵消了 $p_0$ 那一部分，所以**合**力只取决于表压：
$$F = (p_0 + \\rho g d)A - p_0 A = \\rho g d\\,A$$
窗户比它所在的深度小得多时，$d$ 取窗户中心的深度。即使只在几米深处，大窗户受到的力也有几万牛，所以水族馆的玻璃那么厚。

> **注意。** 大气压作用在窗户两侧，不应计入合力。只用 $p_0 + \\rho g d$ 得到的只是水一侧的推力。`,
  ),
  cases: windowCases,
  make(c) {
    const F = RHO_W * g * c.d * c.A;
    const w = windowWhat[c.what];
    return {
      prompt: ask(
        `The centre of ${w.en}, of area $${c.A}\\ \\mathrm{m^2}$, is $${c.d}\\ \\mathrm{m}$ below the surface of the water. Behind it is air at atmospheric pressure. What is the net force of the water and the air on it?`,
        `${w["zh-CN"]}面积为 $${c.A}\\ \\mathrm{m^2}$，中心在水面下 $${c.d}\\ \\mathrm{m}$ 处，另一侧是大气压下的空气。水和空气对它的合力是多少？`,
        takeGW,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq((P0 + RHO_W * g * c.d) * c.A),
          why: t(
            "The air behind the window pushes back with $p_0 A$; only the gauge pressure counts.",
            "窗户后面的空气以 $p_0 A$ 向回推；只有表压起作用。",
          ),
        },
        {
          value: fq(RHO_W * g * c.d),
          why: t("That is a pressure; multiply by the area for the force.", "这是压强，乘以面积才是力。"),
        },
        {
          value: fq(RHO_W * c.d * c.A),
          why: t("Pressure in a liquid is $\\rho g d$: include $g$.", "液体压强是 $\\rho g d$，不要漏掉 $g$。"),
        },
      ],
      solution: withCheck(
        t(
          `The gauge pressure at the centre is $\\rho g d = 1000 \\times 9.8 \\times ${c.d} = ${sh(RHO_W * g * c.d)}\\ \\mathrm{Pa}$; atmospheric pressure acts on both faces and cancels.\n\n$F = \\rho g d\\,A = ${sh(RHO_W * g * c.d)} \\times ${c.A} \\approx ${qty(fq(F), "N")}$, pushing towards the air.`,
          `窗户中心处的表压为 $\\rho g d = 1000 \\times 9.8 \\times ${c.d} = ${sh(RHO_W * g * c.d)}\\ \\mathrm{Pa}$；大气压作用在两面，相互抵消。\n\n$F = \\rho g d\\,A = ${sh(RHO_W * g * c.d)} \\times ${c.A} \\approx ${qty(fq(F), "N")}$，指向空气一侧。`,
        ),
        t(
          `Face by face: the water pushes $(${sh(P0 + RHO_W * g * c.d)}) \\times ${c.A} \\approx ${sh((P0 + RHO_W * g * c.d) * c.A)}\\ \\mathrm{N}$, the air $1.01 \\times 10^{5} \\times ${c.A} = ${sh(P0 * c.A)}\\ \\mathrm{N}$; the difference is $${sh(F)}\\ \\mathrm{N}$. ✓`,
          `逐面计算：水的推力为 $(${sh(P0 + RHO_W * g * c.d)}) \\times ${c.A} \\approx ${sh((P0 + RHO_W * g * c.d) * c.A)}\\ \\mathrm{N}$，空气的推力为 $1.01 \\times 10^{5} \\times ${c.A} = ${sh(P0 * c.A)}\\ \\mathrm{N}$；两者之差为 $${sh(F)}\\ \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

/** layersFigure draws an open tank with a layer of oil, of depth ho, floating on water of depth hw, to scale. */
const layersFigure = (ho: number, hw: number) => {
  const s = 120 / (ho + hw);
  const [top, bot] = [30, 150];
  const yi = top + ho * s;
  const body = [
    `<path d="M40 15 V${bot} H180 V15" stroke-width="2"/>`,
    `<rect x="40" y="${top}" width="140" height="${r2(yi - top)}" class="action" fill="currentColor" fill-opacity="0.15" stroke="none"/>`,
    `<rect x="40" y="${r2(yi)}" width="140" height="${r2(bot - yi)}" class="accent" fill="currentColor" fill-opacity="0.25" stroke="none"/>`,
    `<path d="M40 ${top} H180 M40 ${r2(yi)} H180" stroke-width="1"/>`,
    label(110, (top + yi) / 2 + 4, "ρ₁"),
    label(110, (yi + bot) / 2 + 4, "ρ₂"),
    `<path d="M192 ${top} V${r2(yi)} M186 ${top} H198 M186 ${r2(yi)} H198 M192 ${r2(yi)} V${bot} M186 ${bot} H198" stroke-width="1"/>`,
    label(204, (top + yi) / 2 + 4, "h₁", "start"),
    label(204, (yi + bot) / 2 + 4, "h₂", "start"),
    `<circle cx="110" cy="${bot - 4}" r="3" fill="currentColor" stroke="none"/>`,
    label(122, bot - 6, "P", "start"),
  ].join("");
  return fig(
    svg(240, 165, body),
    "An open tank holds a layer of oil, of density ρ₁ and depth h₁, floating on water, of density ρ₂ and depth h₂; point P is on the bottom.",
    "敞口水箱中，密度为 ρ₁、深 h₁ 的一层油浮在密度为 ρ₂、深 h₂ 的水上；P 点在箱底。",
  );
};

/** LayerCase is a layer of oil of density rho kg/m³ and ho cm on water of hw cm in an open tank. */
interface LayerCase {
  readonly rho: number;
  readonly ho: number;
  readonly hw: number;
}

const layerCases: readonly LayerCase[] = [
  { rho: 800, ho: 20, hw: 50 },
  { rho: 900, ho: 30, hw: 40 },
  { rho: 850, ho: 15, hw: 80 },
  { rho: 700, ho: 40, hw: 60 },
  { rho: 920, ho: 25, hw: 35 },
  { rho: 800, ho: 50, hw: 100 },
  { rho: 880, ho: 10, hw: 45 },
  { rho: 750, ho: 35, hw: 25 },
  { rho: 820, ho: 60, hw: 90 },
  { rho: 900, ho: 45, hw: 150 },
  { rho: 780, ho: 18, hw: 72 },
  { rho: 860, ho: 70, hw: 30 },
];

const layerPressure = quantityKP({
  id: "pressure-under-layered-liquids",
  title: t("Pressure under layers of liquid", "分层液体下方的压强"),
  explanation: t(
    `Going down through still liquid, pressure grows by $\\rho g\\,\\Delta h$ for each layer, with the density **of that layer**. Under a layer of oil of depth $h_1$ on water of depth $h_2$, open to the air,
$$p = p_0 + \\rho_{\\text{oil}}\\,g h_1 + \\rho_{\\text{water}}\\,g h_2.$$
Each layer's weight presses on everything below it, so the layers simply add.

> **Watch out.** Use each liquid's own density for its own depth: neither water's density for the whole height nor oil's. And an open tank has the air's pressure $p_0$ on top.`,
    `在静止液体中向下，每经过一层，压强增加 $\\rho g\\,\\Delta h$，其中 $\\rho$ 是**该层**液体的密度。敞口容器中深 $h_1$ 的油浮在深 $h_2$ 的水上，底部的压强为
$$p = p_0 + \\rho_{\\text{油}}\\,g h_1 + \\rho_{\\text{水}}\\,g h_2$$
每一层的重力压在它下面的所有东西上，所以各层的压强直接相加。

> **注意。** 每种液体的深度要用它自己的密度：不能对整个高度都用水的密度，也不能都用油的密度。敞口容器的液面上还有大气压 $p_0$。`,
  ),
  cases: layerCases,
  figure: (c) => layersFigure(c.ho, c.hw),
  make(c) {
    const po = c.rho * g * (c.ho / 100);
    const pw = RHO_W * g * (c.hw / 100);
    const p = P0 + po + pw;
    return {
      prompt: ask(
        `An open tank holds water $${c.hw}\\ \\mathrm{cm}$ deep, with a layer of oil $${c.ho}\\ \\mathrm{cm}$ deep floating on it. The oil's density is $${c.rho}\\ \\mathrm{kg/m^3}$ and the water's $1000\\ \\mathrm{kg/m^3}$. What is the absolute pressure on the bottom of the tank, in kilopascals?`,
        `敞口水箱中有深 $${c.hw}\\ \\mathrm{cm}$ 的水，水面上浮着一层深 $${c.ho}\\ \\mathrm{cm}$ 的油。油的密度为 $${c.rho}\\ \\mathrm{kg/m^3}$，水的密度为 $1000\\ \\mathrm{kg/m^3}$。箱底受到的绝对压强是多少千帕？`,
        takeP0,
      ),
      answer: fq(p / 1000),
      unit: "kPa",
      mistakes: [
        {
          value: fq((po + pw) / 1000),
          why: t("The tank is open: add the air's pressure on top.", "水箱是敞口的，要加上液面上的大气压。"),
        },
        {
          value: fq((P0 + RHO_W * g * ((c.ho + c.hw) / 100)) / 1000),
          why: t("The top layer is oil, lighter than water: use its own density.", "上层是比水轻的油，要用油自己的密度。"),
        },
        {
          value: fq((P0 + pw) / 1000),
          why: t("The oil's weight presses on the water too.", "油的重力也压在水上。"),
        },
      ],
      solution: withCheck(
        t(
          `The oil adds $\\rho_{\\text{oil}} g h_1 = ${c.rho} \\times 9.8 \\times ${sh(c.ho / 100)} \\approx ${sh(po)}\\ \\mathrm{Pa}$, and the water $\\rho_{\\text{water}} g h_2 = 1000 \\times 9.8 \\times ${sh(c.hw / 100)} = ${sh(pw)}\\ \\mathrm{Pa}$.\n\n$p = 1.01 \\times 10^{5} + ${sh(po)} + ${sh(pw)} \\approx ${sh(p)}\\ \\mathrm{Pa} = ${qty(fq(p / 1000), "kPa")}$.`,
          `油产生的压强为 $\\rho_{\\text{油}} g h_1 = ${c.rho} \\times 9.8 \\times ${sh(c.ho / 100)} \\approx ${sh(po)}\\ \\mathrm{Pa}$，水产生的为 $\\rho_{\\text{水}} g h_2 = 1000 \\times 9.8 \\times ${sh(c.hw / 100)} = ${sh(pw)}\\ \\mathrm{Pa}$。\n\n$p = 1.01 \\times 10^{5} + ${sh(po)} + ${sh(pw)} \\approx ${sh(p)}\\ \\mathrm{Pa} = ${qty(fq(p / 1000), "kPa")}$。`,
        ),
        t(
          `The answer lies between the values for oil all the way down, $${sh((P0 + c.rho * g * ((c.ho + c.hw) / 100)) / 1000)}\\ \\mathrm{kPa}$, and water all the way, $${sh((P0 + RHO_W * g * ((c.ho + c.hw) / 100)) / 1000)}\\ \\mathrm{kPa}$, as it must. ✓`,
          `结果介于全部是油时的 $${sh((P0 + c.rho * g * ((c.ho + c.hw) / 100)) / 1000)}\\ \\mathrm{kPa}$ 与全部是水时的 $${sh((P0 + RHO_W * g * ((c.ho + c.hw) / 100)) / 1000)}\\ \\mathrm{kPa}$ 之间，理应如此。✓`,
        ),
      ),
    };
  },
});

/** gaugePressureAndManometers is the topic of absolute and gauge pressure: manometers, windows under water and layered liquids. */
export const gaugePressureAndManometers: TopicDef = {
  id: "gauge-pressure-and-manometers",
  title: t("Gauge Pressure and Manometers", "表压与压强计"),
  summary: t(
    "Tell absolute from gauge pressure: read a gas's pressure from an open manometer, find the net force on a window under water, and the pressure under layers of liquid.",
    "区分绝对压强与表压：由开口压强计读出气体的压强，求水下窗户受到的合力，以及分层液体下方的压强。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure-in-a-liquid"],
  encompasses: [],
  intro: t(
    `A tyre gauge reading $200\\ \\mathrm{kPa}$ does not mean the air in the tyre is at $200\\ \\mathrm{kPa}$: it reads how much more than the air outside. Most pressure gauges measure such a difference, the **gauge pressure**, and most forces on walls depend only on it, because the atmosphere pushes on both sides. Here we move between gauge and absolute pressure with manometers, underwater windows and layered liquids.`,
    `轮胎气压表读数为 $200\\ \\mathrm{kPa}$，并不是说轮胎里的空气压强是 $200\\ \\mathrm{kPa}$，而是比外面的空气大这么多。大多数压强计测的都是这样的差值，即**表压**；而作用在器壁上的力大多也只取决于它，因为大气从两侧都在推。本课借助压强计、水下窗户和分层液体，在表压与绝对压强之间转换。`,
  ),
  knowledgePoints: [manometerGas, windowForce, layerPressure],
};

// Jets from a tank

/** jetFigure draws a tank on a stand with a jet leaving a hole d below the surface and y above the floor, landing x away, to scale. */
const jetFigure = (d: number, y: number) => {
  const s = 130 / (d + y + 0.15 * (d + y));
  const floor = 170;
  const hy = floor - y * s;
  const top = hy - d * s;
  const x = 2 * Math.sqrt(d * y);
  const pts: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const X = (x * i) / 20;
    const Y = (X * X) / (4 * d);
    pts.push(`${i === 0 ? "M" : "L"}${r2(90 + X * s)} ${r2(hy + Y * s)}`);
  }
  const body = [
    ground(10, Math.max(300, 100 + x * s + 20), floor),
    `<path d="M30 ${r2(top - 15)} V${r2(hy + 15)} H90 V${r2(top - 15)}" stroke-width="2"/>`,
    `<rect x="30" y="${r2(top)}" width="60" height="${r2(hy + 15 - top)}" class="accent" fill="currentColor" fill-opacity="0.25" stroke="none"/>`,
    `<path d="M30 ${r2(top)} H90" stroke-width="1"/>`,
    `<path d="M40 ${r2(hy + 15)} V${floor} M80 ${r2(hy + 15)} V${floor}" stroke-width="2"/>`,
    `<path class="accent" d="${pts.join(" ")}"/>`,
    `<path d="M20 ${r2(top)} V${r2(hy)} M14 ${r2(top)} H26 M14 ${r2(hy)} H26" stroke-width="1"/>`,
    label(10, (top + hy) / 2 + 4, "d", "end"),
    `<path d="M100 ${r2(hy)} H110 M105 ${r2(hy)} V${floor}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(98, (hy + floor) / 2 + 4, "y", "end"),
    `<path d="M90 ${floor + 14} H${r2(90 + x * s)} M90 ${floor + 9} V${floor + 19} M${r2(90 + x * s)} ${floor + 9} V${floor + 19}" stroke-width="1"/>`,
    label(90 + (x * s) / 2, floor + 28, "x"),
  ].join("");
  return fig(
    svg(Math.max(310, 110 + x * s + 20), 205, body),
    "A tank of water stands on legs; a small hole in its side, a depth d below the water surface and a height y above the floor, shoots a jet that lands a distance x from the tank's side.",
    "水箱放在支架上；侧壁上的小孔在水面下 d 深、离地面 y 高处，射出的水流落在离箱壁 x 远的地方。",
  );
};

/** JetCase is a hole d m below the surface and y m above the floor, of area A cm², with t seconds of flow where asked. */
interface JetCase {
  readonly d: number;
  readonly y: number;
  readonly A: number;
  readonly s: number;
}

const rangeCases: readonly JetCase[] = [
  { d: 0.5, y: 0.8, A: 0, s: 0 },
  { d: 0.2, y: 1.2, A: 0, s: 0 },
  { d: 1, y: 0.5, A: 0, s: 0 },
  { d: 0.8, y: 1.5, A: 0, s: 0 },
  { d: 0.3, y: 0.6, A: 0, s: 0 },
  { d: 1.5, y: 1, A: 0, s: 0 },
  { d: 0.45, y: 2, A: 0, s: 0 },
  { d: 0.6, y: 0.9, A: 0, s: 0 },
  { d: 1.2, y: 1.8, A: 0, s: 0 },
  { d: 0.25, y: 0.4, A: 0, s: 0 },
  { d: 2, y: 0.7, A: 0, s: 0 },
  { d: 0.7, y: 1.3, A: 0, s: 0 },
];

const jetRange = quantityKP({
  id: "range-of-a-jet-from-a-tank",
  title: t("How far a jet from a tank reaches", "水箱射出的水流能射多远"),
  explanation: t(
    `Water leaves a small hole a depth $d$ below the surface of a wide open tank with **Torricelli's speed**, the speed of a fall through $d$:
$$v = \\sqrt{2gd}.$$
It leaves horizontally, so from a height $y$ above the floor it is a horizontal launch: it falls for $t = \\sqrt{2y/g}$ and travels
$$x = vt = \\sqrt{2gd}\\sqrt{\\frac{2y}{g}} = 2\\sqrt{dy}.$$
Remarkably, $g$ cancels. A hole halfway down a tank standing on the floor gives the longest jet.

> **Watch out.** Two different heights enter: the depth $d$ below the surface sets the speed, and the height $y$ above the floor sets the time of fall. Do not mix them.`,
    `水从宽敞口水箱水面下 $d$ 深处的小孔流出，速度为**托里拆利速度**，即下落 $d$ 高度所得的速度：
$$v = \\sqrt{2gd}$$
水流水平射出，从离地面 $y$ 高处开始就是一次平抛：下落时间 $t = \\sqrt{2y/g}$，水平射程
$$x = vt = \\sqrt{2gd}\\sqrt{\\frac{2y}{g}} = 2\\sqrt{dy}$$
值得注意的是 $g$ 约去了。对放在地面上的水箱，开在一半深度处的孔射得最远。

> **注意。** 这里有两个不同的高度：水面下的深度 $d$ 决定速度，离地面的高度 $y$ 决定下落时间。不要混用。`,
  ),
  cases: rangeCases,
  figure: (c) => jetFigure(c.d, c.y),
  make(c) {
    const v = Math.sqrt(2 * g * c.d);
    const x = 2 * Math.sqrt(c.d * c.y);
    return {
      prompt: ask(
        `A wide open tank of water stands on a stand. A small hole in its side is $${c.d}\\ \\mathrm{m}$ below the water surface and $${c.y}\\ \\mathrm{m}$ above the floor. How far from the side of the tank does the jet land?`,
        `一个宽大的敞口水箱放在支架上，侧壁上的小孔在水面下 $${c.d}\\ \\mathrm{m}$、离地面 $${c.y}\\ \\mathrm{m}$ 处。水流落地处离箱壁多远？`,
        takeG,
      ),
      answer: fq(x),
      unit: "m",
      mistakes: [
        {
          value: fq(2 * Math.sqrt(c.d * (c.d + c.y))),
          why: t(
            "The jet falls only from the hole, a height $y$, not from the water surface.",
            "水流只从小孔处下落，高度是 $y$，不是从水面算起。",
          ),
        },
        {
          value: fq(Math.sqrt(c.d * c.y)),
          why: t(
            "$x = \\sqrt{2gd}\\sqrt{2y/g} = 2\\sqrt{dy}$: keep the factor $2$.",
            "$x = \\sqrt{2gd}\\sqrt{2y/g} = 2\\sqrt{dy}$，不要漏掉系数 $2$。",
          ),
        },
        {
          value: fq(Math.sqrt(g * c.d) * Math.sqrt((2 * c.y) / g)),
          why: t("Torricelli's speed is $\\sqrt{2gd}$, as for a fall through $d$.", "托里拆利速度是 $\\sqrt{2gd}$，与下落 $d$ 高度相同。"),
        },
      ],
      solution: withCheck(
        t(
          `The water leaves at $v = \\sqrt{2gd} = \\sqrt{2 \\times 9.8 \\times ${c.d}} \\approx ${sh(v)}\\ \\mathrm{m/s}$, horizontally, and falls $${c.y}\\ \\mathrm{m}$ in $t = \\sqrt{\\frac{2y}{g}} \\approx ${sh(Math.sqrt((2 * c.y) / g))}\\ \\mathrm{s}$.\n\n$x = vt \\approx ${sh(v)} \\times ${sh(Math.sqrt((2 * c.y) / g))} \\approx ${qty(fq(x), "m")}$.`,
          `水以 $v = \\sqrt{2gd} = \\sqrt{2 \\times 9.8 \\times ${c.d}} \\approx ${sh(v)}\\ \\mathrm{m/s}$ 的速度水平射出，下落 $${c.y}\\ \\mathrm{m}$ 所用时间为 $t = \\sqrt{\\frac{2y}{g}} \\approx ${sh(Math.sqrt((2 * c.y) / g))}\\ \\mathrm{s}$。\n\n$x = vt \\approx ${sh(v)} \\times ${sh(Math.sqrt((2 * c.y) / g))} \\approx ${qty(fq(x), "m")}$。`,
        ),
        t(
          `The shortcut $x = 2\\sqrt{dy} = 2\\sqrt{${c.d} \\times ${c.y}} \\approx ${sh(x)}\\ \\mathrm{m}$ agrees. ✓`,
          `用 $x = 2\\sqrt{dy} = 2\\sqrt{${c.d} \\times ${c.y}} \\approx ${sh(x)}\\ \\mathrm{m}$ 验算一致。✓`,
        ),
      ),
    };
  },
});

const flowCases: readonly JetCase[] = [
  { d: 0.5, y: 0, A: 2, s: 10 },
  { d: 1.2, y: 0, A: 1.5, s: 20 },
  { d: 2, y: 0, A: 0.8, s: 30 },
  { d: 0.8, y: 0, A: 3, s: 5 },
  { d: 3, y: 0, A: 0.5, s: 60 },
  { d: 0.3, y: 0, A: 4, s: 15 },
  { d: 1.5, y: 0, A: 1, s: 40 },
  { d: 0.6, y: 0, A: 2.5, s: 12 },
  { d: 4, y: 0, A: 0.6, s: 25 },
  { d: 0.9, y: 0, A: 1.2, s: 50 },
  { d: 2.5, y: 0, A: 2, s: 8 },
  { d: 0.4, y: 0, A: 5, s: 6 },
];

const jetFlow = quantityKP({
  id: "water-flowing-from-a-hole",
  title: t("How much water flows from a hole", "从小孔流出多少水"),
  explanation: t(
    `Water leaves a hole of area $A$ at depth $d$ at $v = \\sqrt{2gd}$, so the volume flowing out each second, the **volume flow rate**, is
$$Q = Av = A\\sqrt{2gd}.$$
While the tank is wide and the level barely drops, the flow is steady, and in a time $t$ a volume $Qt$ flows out. Since the speed goes as $\\sqrt d$, a hole four times as deep lets out only twice as much water.

> **Watch out.** Convert the area to square metres before multiplying: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$. And $1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L}$.`,
    `水从深 $d$ 处面积为 $A$ 的小孔以 $v = \\sqrt{2gd}$ 流出，所以每秒流出的体积即**体积流量**为
$$Q = Av = A\\sqrt{2gd}$$
水箱很宽、液面几乎不降时，流动是稳定的，时间 $t$ 内流出的体积为 $Qt$。由于速度与 $\\sqrt d$ 成正比，深度为四倍的孔流出的水只有两倍。

> **注意。** 相乘之前要把面积换算成平方米：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。还有 $1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L}$。`,
  ),
  cases: flowCases,
  make(c) {
    const v = Math.sqrt(2 * g * c.d);
    const Q = c.A * 1e-4 * v;
    const V = Q * c.s * 1000;
    return {
      prompt: ask(
        `A small hole of area $${c.A}\\ \\mathrm{cm^2}$ is opened in the side of a large tank, $${c.d}\\ \\mathrm{m}$ below the water surface. Taking the water level as steady and the jet as filling the hole, how many litres flow out in $${c.s}\\ \\mathrm{s}$?`,
        `在大水箱的侧壁上水面下 $${c.d}\\ \\mathrm{m}$ 处开一个面积为 $${c.A}\\ \\mathrm{cm^2}$ 的小孔。设水面高度不变，水流充满小孔，$${c.s}\\ \\mathrm{s}$ 内流出多少升水？`,
        takeG,
      ),
      answer: fq(V),
      unit: "L",
      mistakes: [
        {
          value: fq(c.A * 1e-4 * Math.sqrt(g * c.d) * c.s * 1000),
          why: t("The outflow speed is $\\sqrt{2gd}$.", "流出的速度是 $\\sqrt{2gd}$。"),
        },
        {
          value: fq(c.A * 1e-4 * 2 * g * c.d * c.s * 1000),
          why: t("Take the square root: $v = \\sqrt{2gd}$.", "要开平方：$v = \\sqrt{2gd}$。"),
        },
        {
          value: fq(Q * 1000),
          why: t("That is the flow in one second; multiply by the time.", "这是一秒内的流量，要乘以时间。"),
        },
      ],
      solution: withCheck(
        t(
          `The water leaves at $v = \\sqrt{2gd} = \\sqrt{2 \\times 9.8 \\times ${c.d}} \\approx ${sh(v)}\\ \\mathrm{m/s}$, so $Q = Av = ${sh(c.A * 1e-4)}\\ \\mathrm{m^2} \\times ${sh(v)} \\approx ${sh(Q)}\\ \\mathrm{m^3/s}$.\n\nIn $${c.s}\\ \\mathrm{s}$: $V = Qt \\approx ${sh(Q * c.s)}\\ \\mathrm{m^3} = ${qty(fq(V), "L")}$.`,
          `水流出的速度为 $v = \\sqrt{2gd} = \\sqrt{2 \\times 9.8 \\times ${c.d}} \\approx ${sh(v)}\\ \\mathrm{m/s}$，所以 $Q = Av = ${sh(c.A * 1e-4)}\\ \\mathrm{m^2} \\times ${sh(v)} \\approx ${sh(Q)}\\ \\mathrm{m^3/s}$。\n\n$${c.s}\\ \\mathrm{s}$ 内：$V = Qt \\approx ${sh(Q * c.s)}\\ \\mathrm{m^3} = ${qty(fq(V), "L")}$。`,
        ),
        t(
          `In centimetres: the water moves $${sh(v * 100)}\\ \\mathrm{cm}$ a second through $${c.A}\\ \\mathrm{cm^2}$, $${sh(v * 100 * c.A)}\\ \\mathrm{cm^3}$ a second; over $${c.s}\\ \\mathrm{s}$ that is $${sh(v * 100 * c.A * c.s)}\\ \\mathrm{cm^3} = ${sh(V)}\\ \\mathrm{L}$. ✓`,
          `用厘米计算：水每秒流过 $${sh(v * 100)}\\ \\mathrm{cm}$，通过 $${c.A}\\ \\mathrm{cm^2}$ 的孔，每秒 $${sh(v * 100 * c.A)}\\ \\mathrm{cm^3}$；$${c.s}\\ \\mathrm{s}$ 内共 $${sh(v * 100 * c.A * c.s)}\\ \\mathrm{cm^3} = ${sh(V)}\\ \\mathrm{L}$。✓`,
        ),
      ),
    };
  },
});

/** DepthCase is a jet landing x m from a tank from a hole y m above the floor. */
interface DepthCase {
  readonly x: number;
  readonly y: number;
}

const depthCases: readonly DepthCase[] = [
  { x: 1.2, y: 0.9 },
  { x: 0.8, y: 1 },
  { x: 2, y: 1.25 },
  { x: 1.5, y: 0.5 },
  { x: 0.9, y: 0.45 },
  { x: 2.4, y: 1.6 },
  { x: 1, y: 2 },
  { x: 1.8, y: 0.75 },
  { x: 0.6, y: 0.3 },
  { x: 3, y: 1.5 },
  { x: 1.4, y: 1.4 },
  { x: 2.2, y: 0.8 },
];

const jetDepth = quantityKP({
  id: "depth-of-a-hole-from-its-jet",
  title: t("Depth of a hole found from its jet", "由水流求小孔的深度"),
  explanation: t(
    `Turn the jet around: measure where it lands and find how deep the hole is. From the height $y$ of the hole above the floor, the water falls for $t = \\sqrt{2y/g}$, so it left at $v = \\frac{x}{t}$. Torricelli's $v^{2} = 2gd$ then gives the depth:
$$d = \\frac{v^{2}}{2g} = \\frac{x^{2}}{4y}.$$
So a tank's water level can be read from where its jet lands, without seeing inside.

> **Watch out.** This $d$ is the depth of the hole below the water surface, not its height above the floor; and the speed comes from the horizontal motion, $v = x/t$.`,
    `反过来用水流：测出它的落点，求出小孔有多深。由小孔离地面的高度 $y$，水下落的时间为 $t = \\sqrt{2y/g}$，所以射出的速度为 $v = \\frac{x}{t}$。再由托里拆利公式 $v^{2} = 2gd$ 得深度：
$$d = \\frac{v^{2}}{2g} = \\frac{x^{2}}{4y}$$
这样，看不到水箱内部，也能由水流落点读出水面的高度。

> **注意。** 这里的 $d$ 是小孔在水面下的深度，不是它离地面的高度；速度由水平运动求出：$v = x/t$。`,
  ),
  cases: depthCases,
  figure: (c) => jetFigure((c.x * c.x) / (4 * c.y), c.y),
  make(c) {
    const tf = Math.sqrt((2 * c.y) / g);
    const v = c.x / tf;
    const d = (c.x * c.x) / (4 * c.y);
    return {
      prompt: ask(
        `A jet of water shoots horizontally from a small hole in the side of a wide open tank. The hole is $${c.y}\\ \\mathrm{m}$ above the floor, and the jet lands $${c.x}\\ \\mathrm{m}$ from the side of the tank. How far below the water surface is the hole? Give the answer in centimetres.`,
        `一股水流从宽大敞口水箱侧壁的小孔水平射出。小孔离地面 $${c.y}\\ \\mathrm{m}$，水流落在离箱壁 $${c.x}\\ \\mathrm{m}$ 处。小孔在水面下多深？以厘米为单位。`,
        takeG,
      ),
      answer: fq(d * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq(((c.x * c.x) / (2 * c.y)) * 100),
          why: t("$d = \\frac{v^2}{2g}$ gives $\\frac{x^2}{4y}$.", "$d = \\frac{v^2}{2g}$ 化简得 $\\frac{x^2}{4y}$。"),
        },
        {
          value: fq(((c.x * c.x) / (4 * c.y)) * 100 + c.y * 100),
          why: t(
            "That is the height of the water surface above the floor, not the depth of the hole.",
            "这是水面离地面的高度，不是小孔的深度。",
          ),
        },
        {
          value: fq((c.x / (4 * c.y)) * 100),
          why: t("The landing distance enters squared: $d = \\frac{x^2}{4y}$.", "落点距离要平方：$d = \\frac{x^2}{4y}$。"),
        },
      ],
      solution: withCheck(
        t(
          `The water falls $${c.y}\\ \\mathrm{m}$ in $t = \\sqrt{\\frac{2y}{g}} \\approx ${sh(tf)}\\ \\mathrm{s}$, so it left at $v = \\frac{x}{t} = \\frac{${c.x}}{${sh(tf)}} \\approx ${sh(v)}\\ \\mathrm{m/s}$.\n\nTorricelli: $d = \\frac{v^{2}}{2g} = \\frac{${sh(v)}^{2}}{19.6} \\approx ${sh(d)}\\ \\mathrm{m} = ${qty(fq(d * 100), "cm")}$.`,
          `水下落 $${c.y}\\ \\mathrm{m}$ 用时 $t = \\sqrt{\\frac{2y}{g}} \\approx ${sh(tf)}\\ \\mathrm{s}$，所以射出速度为 $v = \\frac{x}{t} = \\frac{${c.x}}{${sh(tf)}} \\approx ${sh(v)}\\ \\mathrm{m/s}$。\n\n由托里拆利公式：$d = \\frac{v^{2}}{2g} = \\frac{${sh(v)}^{2}}{19.6} \\approx ${sh(d)}\\ \\mathrm{m} = ${qty(fq(d * 100), "cm")}$。`,
        ),
        t(
          `Forward again: $2\\sqrt{dy} = 2\\sqrt{${sh(d)} \\times ${c.y}} \\approx ${sh(2 * Math.sqrt(d * c.y))}\\ \\mathrm{m}$, the landing distance. ✓`,
          `正向验算：$2\\sqrt{dy} = 2\\sqrt{${sh(d)} \\times ${c.y}} \\approx ${sh(2 * Math.sqrt(d * c.y))}\\ \\mathrm{m}$，正是落点距离。✓`,
        ),
      ),
    };
  },
});

/** jetsFromATank is the topic of water leaving a hole in a tank: Torricelli's speed, the jet's range, the flow and the depth. */
export const jetsFromATank: TopicDef = {
  id: "jets-from-a-tank",
  title: t("Jets from a Tank", "水箱射出的水流"),
  summary: t(
    "Join Torricelli's speed to a horizontal launch and a flow rate: how far a jet reaches, how much water it carries, and how deep its hole is.",
    "把托里拆利速度与平抛运动、流量结合起来：水流射多远、流出多少水，以及小孔有多深。",
  ),
  strand: "mechanics",
  prerequisites: ["bernoullis-equation", "horizontal-launch"],
  encompasses: [],
  intro: t(
    `Punch holes one above another in a tall can of water and the jets arc out to different distances: the deep ones fast but from low down, the shallow ones slow from high up. Bernoulli's equation gives the speed at each hole, and projectile motion takes it from there. Here we put the two together to predict jets, the water they carry, and what a jet reveals about the tank.`,
    `在一个高高的水罐上开几个上下排列的孔，射出的水流落在不同的距离：深处的孔流速大但位置低，浅处的孔流速小但位置高。伯努利方程给出每个孔处的流速，之后就是抛体运动。本课把两者结合起来，预测水流的落点、流出的水量，以及水流透露的水箱情况。`,
  ),
  knowledgePoints: [jetRange, jetFlow, jetDepth],
};

// Forces on submerged bodies

/** hungBodyFigure draws a beaker of water on a scale with a body hung from a string inside it, not touching the bottom. */
const hungBodyFigure = () => {
  const body = [
    `<path d="M150 10 V90" stroke-width="1"/>`,
    `<path d="M120 10 H180" stroke-width="2"/>`,
    `<path d="M90 50 V150 H210 V50" stroke-width="2"/>`,
    `<rect x="90" y="70" width="120" height="80" class="accent" fill="currentColor" fill-opacity="0.2" stroke="none"/>`,
    `<path d="M90 70 H210" stroke-width="1"/>`,
    `<rect x="132" y="90" width="36" height="30" class="action" fill="currentColor" fill-opacity="0.5"/>`,
    `<rect x="70" y="150" width="160" height="18"/>`,
    `<rect x="130" y="154" width="40" height="10" stroke-width="1"/>`,
    ground(50, 250, 168),
  ].join("");
  return fig(
    svg(300, 180, body),
    "A beaker of water stands on a scale; a body hangs from a string into the water, fully under it and clear of the bottom.",
    "一杯水放在秤上；一个物体用细绳吊着浸在水中，完全没入且不碰杯底。",
  );
};

/** HungCase is a beaker and water of M kg on a scale, and a body of V cm³ and density rho kg/m³ hung fully in the water. */
interface HungCase {
  readonly M: number;
  readonly V: number;
  readonly rho: number;
}

const hungCases: readonly HungCase[] = [
  { M: 1.2, V: 200, rho: 2700 },
  { M: 0.8, V: 150, rho: 7800 },
  { M: 2, V: 500, rho: 2700 },
  { M: 1.5, V: 300, rho: 8900 },
  { M: 0.6, V: 100, rho: 11300 },
  { M: 2.5, V: 400, rho: 7800 },
  { M: 1, V: 250, rho: 2500 },
  { M: 3, V: 800, rho: 2700 },
  { M: 0.9, V: 120, rho: 8900 },
  { M: 1.8, V: 350, rho: 4500 },
  { M: 2.2, V: 600, rho: 2500 },
  { M: 1.4, V: 180, rho: 7800 },
];

const hungScale = quantityKP({
  id: "scale-reading-with-a-hung-body",
  title: t("The scale under a beaker with a body hung in it", "吊着物体的水杯下秤的读数"),
  explanation: t(
    `Lower a body on a string into a beaker of water standing on a scale. The water pushes up on the body with the buoyant force $F_b = \\rho_{\\text{water}} g V$. By **Newton's third law** the body pushes down on the water with an equal force, and the water passes it on to the beaker and the scale. So the scale reads
$$N = Mg + \\rho_{\\text{water}} g V,$$
where $Mg$ is the weight of beaker and water. The rest of the body's weight is held by the string, not the scale.

> **Watch out.** The scale does not feel the body's whole weight while the string holds it, nor nothing at all: it gains exactly the buoyant force, whatever the body is made of.`,
    `把用细绳吊着的物体放进放在秤上的一杯水中。水对物体有向上的浮力 $F_b = \\rho_{\\text{水}} g V$。由**牛顿第三定律**，物体对水有大小相等、方向向下的力，水再把它传给杯子和秤。所以秤的读数为
$$N = Mg + \\rho_{\\text{水}} g V$$
其中 $Mg$ 是杯子和水的重力。物体其余的重力由细绳承担，而不是秤。

> **注意。** 细绳吊着物体时，秤既不会增加物体的全部重力，也不是一点不增加：它增加的正好是浮力，与物体是什么材料无关。`,
  ),
  cases: hungCases,
  figure: hungBodyFigure,
  make(c) {
    const V = c.V * 1e-6;
    const Fb = RHO_W * g * V;
    const N = c.M * g + Fb;
    return {
      prompt: ask(
        `A beaker of water stands on a scale; beaker and water together have a mass of $${c.M}\\ \\mathrm{kg}$. A metal block of volume $${c.V}\\ \\mathrm{cm^3}$ and density $${c.rho}\\ \\mathrm{kg/m^3}$, hanging from a string, is lowered until it is completely under water, not touching the beaker. What force does the scale now support?`,
        `一杯水放在秤上，杯子和水的总质量为 $${c.M}\\ \\mathrm{kg}$。把一个体积为 $${c.V}\\ \\mathrm{cm^3}$、密度为 $${c.rho}\\ \\mathrm{kg/m^3}$ 的金属块用细绳吊着放入水中，直到完全浸没且不碰杯子。此时秤承受的力是多少？`,
        takeGW,
      ),
      answer: fq(N),
      unit: "N",
      mistakes: [
        {
          value: fq(c.M * g),
          why: t(
            "The water pushes up on the block, so the block pushes down on the water: the scale gains the buoyant force.",
            "水向上推金属块，金属块也向下推水：秤的读数增加了浮力。",
          ),
        },
        {
          value: fq(c.M * g + c.rho * g * V),
          why: t(
            "The string holds most of the block's weight; the scale gains only the buoyant force.",
            "金属块的大部分重力由细绳承担；秤只增加了浮力。",
          ),
        },
        {
          value: fq(c.M * g + c.rho * g * V - Fb),
          why: t(
            "That is the tension in the string added; the string pulls on the block, not on the scale.",
            "这是把细绳的拉力加上了；细绳拉的是金属块，不是秤。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The buoyant force on the block is $F_b = \\rho_{\\text{water}} g V = 1000 \\times 9.8 \\times ${sci(c.V, -6)} \\approx ${sh(Fb)}\\ \\mathrm{N}$, and by Newton's third law the block pushes down on the water just as hard.\n\nThe scale supports $N = Mg + F_b = ${sh(c.M * g)} + ${sh(Fb)} \\approx ${qty(fq(N), "N")}$.`,
          `金属块受到的浮力为 $F_b = \\rho_{\\text{水}} g V = 1000 \\times 9.8 \\times ${sci(c.V, -6)} \\approx ${sh(Fb)}\\ \\mathrm{N}$，由牛顿第三定律，金属块对水有同样大小的向下的力。\n\n秤承受的力为 $N = Mg + F_b = ${sh(c.M * g)} + ${sh(Fb)} \\approx ${qty(fq(N), "N")}$。`,
        ),
        t(
          `Take beaker, water and block together: the scale and the string hold up their whole weight $${sh(c.M * g + c.rho * g * V)}\\ \\mathrm{N}$. The string holds $${sh(c.rho * g * V)} - ${sh(Fb)} = ${sh(c.rho * g * V - Fb)}\\ \\mathrm{N}$, leaving $${sh(N)}\\ \\mathrm{N}$ for the scale. ✓`,
          `把杯子、水和金属块看作整体：秤和细绳共同承担它们的总重力 $${sh(c.M * g + c.rho * g * V)}\\ \\mathrm{N}$。细绳承担 $${sh(c.rho * g * V)} - ${sh(Fb)} = ${sh(c.rho * g * V - Fb)}\\ \\mathrm{N}$，剩下 $${sh(N)}\\ \\mathrm{N}$ 由秤承担。✓`,
        ),
      ),
    };
  },
});

/** FloatCase is a ball of V cm³ and density rho kg/m³, lighter than water, held under it. */
interface FloatCase {
  readonly V: number;
  readonly rho: number;
}

const tetherCases: readonly FloatCase[] = [
  { V: 500, rho: 200 },
  { V: 1000, rho: 600 },
  { V: 2000, rho: 100 },
  { V: 300, rho: 400 },
  { V: 800, rho: 750 },
  { V: 1500, rho: 250 },
  { V: 250, rho: 900 },
  { V: 4000, rho: 50 },
  { V: 600, rho: 500 },
  { V: 1200, rho: 300 },
  { V: 3000, rho: 150 },
  { V: 750, rho: 800 },
];

const tether = quantityKP({
  id: "tension-holding-a-float-under-water",
  title: t("The string holding a float under water", "把浮体拉在水下的细绳"),
  explanation: t(
    `A ball lighter than water, tied by a string to the bottom of a tank, sits at rest completely under water. Three forces act on it: the buoyant force $\\rho_{\\text{water}} g V$ up, its weight $\\rho_{\\text{ball}} g V$ down, and the string's tension $T$ down. In equilibrium
$$T = \\rho_{\\text{water}} g V - \\rho_{\\text{ball}} g V = (\\rho_{\\text{water}} - \\rho_{\\text{ball}})\\,g V.$$
The lighter the ball, the harder the string must pull.

> **Watch out.** The string pulls **down** on a float, so the buoyant force must balance both the weight and the tension. Its tension is not the whole buoyant force: the weight helps hold the ball down.`,
    `一个比水轻的球用细绳系在水箱底部，静止地完全浸没在水中。它受到三个力：向上的浮力 $\\rho_{\\text{水}} g V$、向下的重力 $\\rho_{\\text{球}} g V$ 和细绳向下的拉力 $T$。平衡时
$$T = \\rho_{\\text{水}} g V - \\rho_{\\text{球}} g V = (\\rho_{\\text{水}} - \\rho_{\\text{球}})\\,g V$$
球越轻，细绳拉得越紧。

> **注意。** 细绳对浮体的拉力**向下**，所以浮力要同时平衡重力和拉力。拉力不等于全部浮力：重力也帮着把球往下拉。`,
  ),
  cases: tetherCases,
  make(c) {
    const V = c.V * 1e-6;
    const T = (RHO_W - c.rho) * g * V;
    return {
      prompt: ask(
        `A ball of volume $${c.V}\\ \\mathrm{cm^3}$ and density $${c.rho}\\ \\mathrm{kg/m^3}$ is tied by a light string to the bottom of a tank, and rests completely under the water. What is the tension in the string?`,
        `体积为 $${c.V}\\ \\mathrm{cm^3}$、密度为 $${c.rho}\\ \\mathrm{kg/m^3}$ 的球用轻绳系在水箱底部，静止地完全浸没在水中。细绳的拉力多大？`,
        takeGW,
      ),
      answer: fq(T),
      unit: "N",
      mistakes: [
        {
          value: fq(RHO_W * g * V),
          why: t("That is the buoyant force; the ball's weight takes part of it.", "这是浮力；球的重力抵消了其中一部分。"),
        },
        {
          value: fq(c.rho * g * V),
          why: t(
            "That is the ball's weight; the string holds down the excess of buoyancy over weight.",
            "这是球的重力；细绳承担的是浮力超出重力的部分。",
          ),
        },
        {
          value: fq((RHO_W + c.rho) * g * V),
          why: t(
            "The weight acts down like the tension; the two together balance the buoyant force.",
            "重力和拉力都向下，两者合起来与浮力平衡。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Up: the buoyant force $\\rho_{\\text{water}} g V = 1000 \\times 9.8 \\times ${sci(c.V, -6)} \\approx ${sh(RHO_W * g * V)}\\ \\mathrm{N}$. Down: the weight $\\rho_{\\text{ball}} g V \\approx ${sh(c.rho * g * V)}\\ \\mathrm{N}$ and the tension $T$.\n\n$T = ${sh(RHO_W * g * V)} - ${sh(c.rho * g * V)} \\approx ${qty(fq(T), "N")}$.`,
          `向上：浮力 $\\rho_{\\text{水}} g V = 1000 \\times 9.8 \\times ${sci(c.V, -6)} \\approx ${sh(RHO_W * g * V)}\\ \\mathrm{N}$。向下：重力 $\\rho_{\\text{球}} g V \\approx ${sh(c.rho * g * V)}\\ \\mathrm{N}$ 和拉力 $T$。\n\n$T = ${sh(RHO_W * g * V)} - ${sh(c.rho * g * V)} \\approx ${qty(fq(T), "N")}$。`,
        ),
        t(
          `In one step: $(\\rho_{\\text{water}} - \\rho_{\\text{ball}})gV = ${RHO_W - c.rho} \\times 9.8 \\times ${sci(c.V, -6)} \\approx ${sh(T)}\\ \\mathrm{N}$. ✓`,
          `一步计算：$(\\rho_{\\text{水}} - \\rho_{\\text{球}})gV = ${RHO_W - c.rho} \\times 9.8 \\times ${sci(c.V, -6)} \\approx ${sh(T)}\\ \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

const riseCases: readonly FloatCase[] = [
  { V: 0, rho: 200 },
  { V: 0, rho: 600 },
  { V: 0, rho: 400 },
  { V: 0, rho: 750 },
  { V: 0, rho: 250 },
  { V: 0, rho: 900 },
  { V: 0, rho: 500 },
  { V: 0, rho: 800 },
  { V: 0, rho: 300 },
  { V: 0, rho: 650 },
  { V: 0, rho: 350 },
  { V: 0, rho: 850 },
];

const rise = quantityKP({
  id: "acceleration-of-a-released-float",
  title: t("Acceleration of a float let go under water", "在水下松开的浮体的加速度"),
  explanation: t(
    `Cut the string holding a float under water. At the first instant it is still at rest, so there is no drag yet: only the buoyant force and the weight act, and
$$a = \\frac{\\rho_{\\text{water}} g V - \\rho_{\\text{ball}} g V}{\\rho_{\\text{ball}} V} = \\left(\\frac{\\rho_{\\text{water}}}{\\rho_{\\text{ball}}} - 1\\right)g,$$
upwards. The volume cancels. A ball a fifth as dense as water starts up at $4g$; as it speeds up, drag soon cuts this down.

> **Watch out.** Divide the net force by the ball's own mass $\\rho_{\\text{ball}} V$, not by the mass of the water it displaces; this is why light balls can start upward much faster than $g$.`,
    `剪断把浮体拉在水下的细绳。在刚剪断的瞬间它仍静止，还没有阻力：只受浮力和重力，
$$a = \\frac{\\rho_{\\text{水}} g V - \\rho_{\\text{球}} g V}{\\rho_{\\text{球}} V} = \\left(\\frac{\\rho_{\\text{水}}}{\\rho_{\\text{球}}} - 1\\right)g$$
方向向上。体积约去了。密度为水的五分之一的球，开始上升的加速度为 $4g$；速度增大后，阻力很快使加速度变小。

> **注意。** 合力要除以球自身的质量 $\\rho_{\\text{球}} V$，而不是它排开的水的质量；正因如此，很轻的球开始上升时的加速度可以远大于 $g$。`,
  ),
  cases: riseCases,
  make(c) {
    const a = (RHO_W / c.rho - 1) * g;
    return {
      prompt: ask(
        `A solid ball of density $${c.rho}\\ \\mathrm{kg/m^3}$ is held completely under water by a string, which is then cut. What is the ball's acceleration at the instant it is released, before any drag acts?`,
        `一个密度为 $${c.rho}\\ \\mathrm{kg/m^3}$ 的实心球被细绳拉着完全浸没在水中，然后剪断细绳。在球刚被释放、还没有受到阻力的瞬间，它的加速度多大？`,
        takeGW,
      ),
      answer: fq(a),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq((1 - c.rho / RHO_W) * g),
          why: t(
            "Divide the net force by the ball's own mass $\\rho_{\\text{ball}} V$, not the water's.",
            "合力要除以球自身的质量 $\\rho_{\\text{球}} V$，不是水的质量。",
          ),
        },
        {
          value: fq((RHO_W / c.rho) * g),
          why: t("The weight acts too: subtract it from the buoyant force.", "重力也在起作用，要从浮力中减去。"),
        },
        {
          value: fq(g),
          why: t("The net force is the buoyant force minus the weight, not the weight.", "合力是浮力减去重力，不是重力。"),
        },
      ],
      solution: withCheck(
        t(
          `For a volume $V$: buoyant force $1000\\,gV$ up, weight $${c.rho}\\,gV$ down, so the net force is $${RHO_W - c.rho}\\,gV$ up, on a mass of $${c.rho}\\,V$.\n\n$a = \\frac{${RHO_W - c.rho}}{${c.rho}} \\times 9.8 \\approx ${qty(fq(a), "m/s^2")}$, upwards.`,
          `设体积为 $V$：浮力 $1000\\,gV$ 向上，重力 $${c.rho}\\,gV$ 向下，合力为 $${RHO_W - c.rho}\\,gV$ 向上，作用在质量 $${c.rho}\\,V$ 上。\n\n$a = \\frac{${RHO_W - c.rho}}{${c.rho}} \\times 9.8 \\approx ${qty(fq(a), "m/s^2")}$，方向向上。`,
        ),
        t(
          `Take $1\\ \\mathrm{m^3}$: the net force $${sh((RHO_W - c.rho) * g)}\\ \\mathrm{N}$ divided by the mass $${c.rho}\\ \\mathrm{kg}$ gives $${sh(a)}\\ \\mathrm{m/s^2}$. ✓`,
          `取 $1\\ \\mathrm{m^3}$：合力 $${sh((RHO_W - c.rho) * g)}\\ \\mathrm{N}$ 除以质量 $${c.rho}\\ \\mathrm{kg}$ 得 $${sh(a)}\\ \\mathrm{m/s^2}$。✓`,
        ),
      ),
    };
  },
});

/** forcesOnSubmergedBodies is the topic of buoyancy with Newton's laws: scales, tethers and released floats. */
export const forcesOnSubmergedBodies: TopicDef = {
  id: "forces-on-submerged-bodies",
  title: t("Forces on Submerged Bodies", "浸没物体的受力"),
  summary: t(
    "Join buoyancy to Newton's laws: the scale under a beaker with a body hung in it, the string holding a float down, and the float's acceleration when let go.",
    "把浮力与牛顿运动定律结合起来：吊着物体的水杯下秤的读数、拉住浮体的细绳的拉力，以及浮体松开时的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["buoyancy", "newtons-third-law"],
  encompasses: [],
  intro: t(
    `Dip your finger into a glass of water on a kitchen scale and the reading goes up, though you touch only the water. The buoyant force is a force like any other: it has a partner by Newton's third law, it enters free-body diagrams, and it accelerates bodies by Newton's second. Here we use it in all three ways, with scales, strings and floats let go.`,
    `把手指伸进放在厨房秤上的一杯水里，虽然你只碰到了水，读数却增大了。浮力和其他力一样：由牛顿第三定律它有反作用力，它出现在受力分析图中，也按牛顿第二定律使物体加速。本课用秤、细绳和松开的浮体，从这三个方面使用浮力。`,
  ),
  knowledgePoints: [hungScale, tether, rise],
};

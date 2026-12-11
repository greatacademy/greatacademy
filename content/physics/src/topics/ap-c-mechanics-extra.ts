import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Point } from "@ga/subject-math";
import { Q } from "@ga/subject-math";
import { qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const arrowHead = (x: number, y: number, dx: number, dy: number) => {
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  const back: Point = [x - ux * 8, y - uy * 8];
  return `<polygon points="${r2(x)},${r2(y)} ${r2(back[0] - uy * 3.5)},${r2(back[1] + ux * 3.5)} ${r2(back[0] + uy * 3.5)},${r2(back[1] - ux * 3.5)}" fill="currentColor" stroke="none"/>`;
};

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sci writes a mantissa and a power of ten as LaTeX, such as "2.5 \times 10^{-6}". */
const sci = (m: number, e: number) => (e === 0 ? `${m}` : `${m} \\times 10^{${e}}`);

/** deg turns degrees into radians. */
const deg = (x: number) => (x * Math.PI) / 180;
/** todeg turns radians into degrees. */
const todeg = (x: number) => (x * 180) / Math.PI;

/** maybe gives a mistake for the value x, or none when x is infinite or zero, as when a wrong formula divides by zero or two terms cancel. */
const maybe = (x: number, why: Text) => (Number.isFinite(x) && Math.abs(x) > 1e-9 ? [{ value: fq(x), why }] : []);

const takeG = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
const G = 9.8;

/** term writes c tᵖ (or c xᵖ) as LaTeX with its sign, such as "+ 3t^{2}" or "- t", for a sum written term by term. */
const term = (c: number, p: number, v: string, first: boolean) => {
  const mag = Math.abs(c);
  const body = p === 0 ? `${mag}` : `${mag === 1 ? "" : mag}${p === 0.5 ? `\\sqrt{${v}}` : p === 1 ? v : `${v}^{${p}}`}`;
  return first ? `${c < 0 ? "-" : ""}${body}` : ` ${c < 0 ? "-" : "+"} ${body}`;
};

/** poly writes a sum of terms c vᵖ as LaTeX, leaving out zero coefficients. */
const poly = (terms: readonly (readonly [number, number])[], v = "t") => {
  const kept = terms.filter(([c]) => c !== 0);
  return kept.length === 0 ? "0" : kept.map(([c, p], i) => term(c, p, v, i === 0)).join("");
};

/** at evaluates a sum of terms c vᵖ at v = x. */
const at = (terms: readonly (readonly [number, number])[], x: number) => terms.reduce((s, [c, p]) => s + c * x ** p, 0);
/** dpoly differentiates a sum of terms c vᵖ. */
const dpoly = (terms: readonly (readonly [number, number])[]) =>
  terms.filter(([, p]) => p !== 0).map(([c, p]) => [Math.round(c * p * 1e9) / 1e9, p - 1] as const);
/** ipoly integrates a sum of terms c vᵖ, with no constant. */
const ipoly = (terms: readonly (readonly [number, number])[]) => terms.map(([c, p]) => [c / (p + 1), p + 1] as const);

// Acceleration that depends on position or speed

const posCases: readonly { readonly b: number; readonly n: number; readonly v0: number; readonly X: number }[] = [
  { b: 2, n: 1, v0: 0, X: 3 },
  { b: 0.5, n: 2, v0: 1, X: 4 },
  { b: 3, n: 1, v0: 2, X: 2 },
  { b: -1.5, n: 1, v0: 5, X: 2 },
  { b: 6, n: 0.5, v0: 0, X: 4 },
  { b: -0.2, n: 2, v0: 6, X: 5 },
  { b: 1.5, n: 1, v0: 3, X: 4 },
  { b: 4, n: 0.5, v0: 1, X: 9 },
  { b: 0.1, n: 3, v0: 2, X: 4 },
  { b: -2, n: 1, v0: 8, X: 3 },
  { b: 0.75, n: 2, v0: 0, X: 4 },
  { b: -0.5, n: 0.5, v0: 4, X: 4 },
];

const speedFromPosition: KnowledgePointDef = {
  id: "speed-from-an-acceleration-depending-on-position",
  title: t("Speed from an acceleration that depends on position", "由随位置变化的加速度求速度"),
  explanation: t(
    `When the acceleration is given as a function of position, $a(x)$, we cannot integrate it over time, because we do not know $x(t)$. The chain rule removes time:
$$a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}.$$
Separating and integrating from the start to $x$,
$$\\int_{v_0}^{v} v\\,dv = \\int_{x_0}^{x} a(x)\\,dx \\quad\\Rightarrow\\quad \\tfrac{1}{2}v^2 - \\tfrac{1}{2}v_0^2 = \\int_{x_0}^{x} a\\,dx.$$
For $a = bx^n$ starting at $x = 0$: $v^2 = v_0^2 + \\frac{2b}{n+1}x^{n+1}$. (Multiplied by $m$, this is the work–energy theorem.)

> **Watch out.** $v^2 = v_0^2 + 2ax$ holds only for constant acceleration; with $a(x)$, integrate $a$ over $x$ instead of multiplying the final acceleration by the distance.`,
    `当加速度以位置的函数 $a(x)$ 给出时，不能对时间积分，因为不知道 $x(t)$。用链式法则消去时间：
$$a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}。$$
分离变量，从起点积分到 $x$：
$$\\int_{v_0}^{v} v\\,dv = \\int_{x_0}^{x} a(x)\\,dx \\quad\\Rightarrow\\quad \\tfrac{1}{2}v^2 - \\tfrac{1}{2}v_0^2 = \\int_{x_0}^{x} a\\,dx。$$
若 $a = bx^n$ 且从 $x = 0$ 出发，则 $v^2 = v_0^2 + \\frac{2b}{n+1}x^{n+1}$。（两边乘以 $m$ 就是动能定理。）

> **注意。** $v^2 = v_0^2 + 2ax$ 只适用于匀加速运动；对 $a(x)$ 要把 $a$ 对 $x$ 积分，而不是用末加速度乘以位移。`,
  ),
  generate(rng) {
    const c = rng.cycle(posCases);
    const integral = (c.b * c.X ** (c.n + 1)) / (c.n + 1);
    const v = Math.sqrt(c.v0 ** 2 + 2 * integral);
    const aEnd = c.b * c.X ** c.n;
    const law = poly([[c.b, c.n]], "x");
    return quantityProblem({
      prompt: t(
        `A particle moves along the $x$-axis with acceleration $a = ${law}$, where $a$ is in $\\mathrm{m/s^2}$ and $x$ in metres. At $x = 0$ it moves in the $+x$ direction at $${c.v0}\\ \\mathrm{m/s}$. Find its speed at $x = ${c.X}\\ \\mathrm{m}$.`,
        `质点沿 $x$ 轴运动，加速度 $a = ${law}$（$a$ 以 $\\mathrm{m/s^2}$ 为单位，$x$ 以米为单位）。在 $x = 0$ 处它以 $${c.v0}\\ \\mathrm{m/s}$ 沿 $+x$ 方向运动。求它在 $x = ${c.X}\\ \\mathrm{m}$ 处的速率。`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        ...maybe(
          Math.sqrt(Math.max(0, c.v0 ** 2 + 2 * aEnd * c.X)),
          t(
            "The acceleration changes along the way: integrate $a\\,dx$ instead of using the final acceleration throughout.",
            "加速度沿途在变化：要对 $a\\,dx$ 积分，而不是全程都用末加速度。",
          ),
        ),
        ...maybe(
          Math.sqrt(Math.max(0, c.v0 ** 2 + integral)),
          t(
            "$\\int v\\,dv = \\frac{1}{2}v^2$: the integral of $a\\,dx$ equals half the change in $v^2$.",
            "$\\int v\\,dv = \\frac{1}{2}v^2$：$a\\,dx$ 的积分等于 $v^2$ 变化量的一半。",
          ),
        ),
        ...maybe(
          Math.sqrt(Math.max(0, c.v0 ** 2 + 2 * c.b * c.X ** (c.n + 1))),
          t("Integrating $x^n$ gives $\\frac{x^{n+1}}{n+1}$: divide by $n+1$.", "$x^n$ 的积分是 $\\frac{x^{n+1}}{n+1}$：要除以 $n+1$。"),
        ),
        ...maybe(
          Math.max(0, c.v0 + integral),
          t(
            "The integral of $a\\,dx$ changes $\\frac{1}{2}v^2$, not $v$ itself.",
            "$a\\,dx$ 的积分改变的是 $\\frac{1}{2}v^2$，而不是 $v$ 本身。",
          ),
        ),
      ],
      solution: withCheck(
        t(
          `$a = v\\frac{dv}{dx}$, so $\\frac{1}{2}v^2 - \\frac{1}{2}v_0^2 = \\int_0^{${c.X}} ${law}\\,dx = \\frac{${c.b}}{${c.n + 1}}(${c.X})^{${c.n + 1}} = ${show(fq(integral))}\\ \\mathrm{m^2/s^2}$.\n\n$v^2 = ${c.v0 ** 2} + 2 \\times (${show(fq(integral))}) = ${show(fq(v * v))}$, so $v \\approx ${qty(fq(v), "m/s")}$.`,
          `$a = v\\frac{dv}{dx}$，所以 $\\frac{1}{2}v^2 - \\frac{1}{2}v_0^2 = \\int_0^{${c.X}} ${law}\\,dx = \\frac{${c.b}}{${c.n + 1}}(${c.X})^{${c.n + 1}} = ${show(fq(integral))}\\ \\mathrm{m^2/s^2}$。\n\n$v^2 = ${c.v0 ** 2} + 2 \\times (${show(fq(integral))}) = ${show(fq(v * v))}$，所以 $v \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `Per kilogram, the work done is $\\int a\\,dx = ${show(fq(integral))}\\ \\mathrm{J}$, which must equal the gain in $\\frac{1}{2}v^2$; ${c.b > 0 ? "the push speeds it up" : "the pull slows it down"}, as the answer shows. ✓`,
          `每千克所做的功为 $\\int a\\,dx = ${show(fq(integral))}\\ \\mathrm{J}$，它应等于 $\\frac{1}{2}v^2$ 的增量；${c.b > 0 ? "加速度沿 $+x$，速率变大" : "加速度沿 $-x$，速率变小"}，与答案一致。✓`,
        ),
      ),
    });
  },
};

const linCases: readonly { readonly v0: number; readonly k: number; readonly v1: number; readonly ask: "time" | "dist" | "stop" }[] = [
  { v0: 12, k: 0.5, v1: 6, ask: "time" },
  { v0: 20, k: 0.2, v1: 5, ask: "dist" },
  { v0: 8, k: 0.4, v1: 0, ask: "stop" },
  { v0: 15, k: 0.1, v1: 3, ask: "time" },
  { v0: 30, k: 0.25, v1: 10, ask: "dist" },
  { v0: 6, k: 1.5, v1: 0, ask: "stop" },
  { v0: 25, k: 0.05, v1: 20, ask: "time" },
  { v0: 9, k: 0.3, v1: 2, ask: "dist" },
  { v0: 40, k: 0.8, v1: 0, ask: "stop" },
  { v0: 5, k: 2, v1: 1, ask: "time" },
  { v0: 18, k: 0.6, v1: 9, ask: "dist" },
  { v0: 3, k: 0.15, v1: 0, ask: "stop" },
];

const linearSlowing: KnowledgePointDef = {
  id: "slowing-with-deceleration-proportional-to-speed",
  title: t("Slowing down with a deceleration proportional to speed", "减速度与速率成正比的减速运动"),
  explanation: t(
    `A boat coasting after its engine stops, or a block sliding through thick oil, slows with $a = -kv$. Two ways of separating the variables answer two kinds of question.

**In time:** $\\frac{dv}{dt} = -kv$ gives $\\int_{v_0}^{v}\\frac{dv}{v} = -kt$, so
$$v = v_0e^{-kt}, \\qquad t = \\frac{1}{k}\\ln\\frac{v_0}{v}.$$
**In distance:** $v\\frac{dv}{dx} = -kv$ gives $\\frac{dv}{dx} = -k$, so the speed falls *linearly with distance*:
$$v = v_0 - kx, \\qquad x = \\frac{v_0 - v}{k}.$$
The body never quite stops in time, yet it covers only a finite distance $\\frac{v_0}{k}$.

> **Watch out.** The deceleration is not constant, so $v^2 = v_0^2 - 2ax$ and $x = \\frac{v_0 + v}{2}t$ do not hold.`,
    `发动机熄火后滑行的小船，或在稠油中滑动的木块，按 $a = -kv$ 减速。用两种方式分离变量，可回答两类问题。

**对时间：**由 $\\frac{dv}{dt} = -kv$ 得 $\\int_{v_0}^{v}\\frac{dv}{v} = -kt$，所以
$$v = v_0e^{-kt}，\\qquad t = \\frac{1}{k}\\ln\\frac{v_0}{v}。$$
**对位移：**由 $v\\frac{dv}{dx} = -kv$ 得 $\\frac{dv}{dx} = -k$，所以速率*随位移线性减小*：
$$v = v_0 - kx，\\qquad x = \\frac{v_0 - v}{k}。$$
物体在有限时间内永远不会完全停下，却只走过有限的距离 $\\frac{v_0}{k}$。

> **注意。** 减速度不是恒量，所以 $v^2 = v_0^2 - 2ax$ 和 $x = \\frac{v_0 + v}{2}t$ 都不成立。`,
  ),
  generate(rng) {
    const c = rng.cycle(linCases);
    const setup = t(
      `A boat moving at $${c.v0}\\ \\mathrm{m/s}$ cuts its engine and then slows with acceleration $a = -kv$, where $k = ${c.k}\\ \\mathrm{s^{-1}}$.`,
      `一艘以 $${c.v0}\\ \\mathrm{m/s}$ 行驶的船关闭发动机，此后加速度为 $a = -kv$，其中 $k = ${c.k}\\ \\mathrm{s^{-1}}$。`,
    );
    if (c.ask === "time") {
      const T = Math.log(c.v0 / c.v1) / c.k;
      return quantityProblem({
        prompt: t(
          `${setup.en} How long does it take to slow to $${c.v1}\\ \\mathrm{m/s}$?`,
          `${setup["zh-CN"]}它减速到 $${c.v1}\\ \\mathrm{m/s}$ 需要多长时间？`,
        ),
        answer: fq(T),
        unit: "s",
        mistakes: [
          {
            value: fq((c.v0 - c.v1) / c.k),
            why: t(
              "$\\frac{v_0 - v}{k}$ is the distance, from $\\frac{dv}{dx} = -k$; in time the speed falls exponentially.",
              "$\\frac{v_0 - v}{k}$ 是位移，来自 $\\frac{dv}{dx} = -k$；对时间而言速率按指数规律减小。",
            ),
          },
          {
            value: fq((c.v0 - c.v1) / (c.k * c.v0)),
            why: t(
              "The deceleration $kv$ shrinks as the boat slows; it is not $kv_0$ throughout.",
              "减速度 $kv$ 随船变慢而减小，并非始终为 $kv_0$。",
            ),
          },
          {
            value: fq(Math.log(c.v0 / c.v1) * c.k),
            why: t("From $\\ln\\frac{v_0}{v} = kt$, divide by $k$.", "由 $\\ln\\frac{v_0}{v} = kt$，要除以 $k$。"),
          },
        ],
        solution: withCheck(
          t(
            `$v = v_0e^{-kt}$, so $t = \\frac{1}{k}\\ln\\frac{v_0}{v} = \\frac{1}{${c.k}}\\ln\\frac{${c.v0}}{${c.v1}} \\approx ${qty(fq(T), "s")}$.`,
            `$v = v_0e^{-kt}$，所以 $t = \\frac{1}{k}\\ln\\frac{v_0}{v} = \\frac{1}{${c.k}}\\ln\\frac{${c.v0}}{${c.v1}} \\approx ${qty(fq(T), "s")}$。`,
          ),
          t(
            `$${c.v0}e^{-${c.k} \\times ${show(fq(T))}} \\approx ${show(fq(c.v0 * Math.exp(-c.k * T)))}\\ \\mathrm{m/s}$. ✓`,
            `$${c.v0}e^{-${c.k} \\times ${show(fq(T))}} \\approx ${show(fq(c.v0 * Math.exp(-c.k * T)))}\\ \\mathrm{m/s}$。✓`,
          ),
        ),
      });
    }
    if (c.ask === "dist") {
      const X = (c.v0 - c.v1) / c.k;
      const T = Math.log(c.v0 / c.v1) / c.k;
      return quantityProblem({
        prompt: t(
          `${setup.en} How far does it travel while slowing to $${c.v1}\\ \\mathrm{m/s}$?`,
          `${setup["zh-CN"]}它减速到 $${c.v1}\\ \\mathrm{m/s}$ 的过程中前进了多远？`,
        ),
        answer: fq(X),
        unit: "m",
        mistakes: [
          {
            value: fq(((c.v0 + c.v1) / 2) * T),
            why: t(
              "The average speed is not $\\frac{v_0 + v}{2}$ when the deceleration changes.",
              "减速度变化时，平均速度不是 $\\frac{v_0 + v}{2}$。",
            ),
          },
          {
            value: fq((c.v0 ** 2 - c.v1 ** 2) / (2 * c.k * c.v0)),
            why: t(
              "$v^2 = v_0^2 - 2ax$ needs a constant deceleration; here $\\frac{dv}{dx} = -k$.",
              "$v^2 = v_0^2 - 2ax$ 要求减速度恒定；这里 $\\frac{dv}{dx} = -k$。",
            ),
          },
          {
            value: fq(c.v0 / c.k),
            why: t(
              `$\\frac{v_0}{k}$ is the whole distance to a stop; it only slows to $${c.v1}\\ \\mathrm{m/s}$.`,
              `$\\frac{v_0}{k}$ 是一直到停下的全程；它只减速到 $${c.v1}\\ \\mathrm{m/s}$。`,
            ),
          },
        ],
        solution: withCheck(
          t(
            `$v\\frac{dv}{dx} = -kv$, so $\\frac{dv}{dx} = -k$ and $x = \\frac{v_0 - v}{k} = \\frac{${c.v0} - ${c.v1}}{${c.k}} = ${qty(fq(X), "m")}$.`,
            `$v\\frac{dv}{dx} = -kv$，所以 $\\frac{dv}{dx} = -k$，$x = \\frac{v_0 - v}{k} = \\frac{${c.v0} - ${c.v1}}{${c.k}} = ${qty(fq(X), "m")}$。`,
          ),
          t(
            `In time, $x(t) = \\frac{v_0}{k}(1 - e^{-kt})$ with $e^{-kt} = \\frac{v}{v_0}$ gives $\\frac{${c.v0}}{${c.k}}(1 - \\frac{${c.v1}}{${c.v0}})$, the same. ✓`,
            `对时间积分，$x(t) = \\frac{v_0}{k}(1 - e^{-kt})$，代入 $e^{-kt} = \\frac{v}{v_0}$ 得 $\\frac{${c.v0}}{${c.k}}(1 - \\frac{${c.v1}}{${c.v0}})$，结果相同。✓`,
          ),
        ),
      });
    }
    const X = c.v0 / c.k;
    return quantityProblem({
      prompt: t(`${setup.en} How far does it travel in all after the engine is cut?`, `${setup["zh-CN"]}关闭发动机后它总共还能前进多远？`),
      answer: fq(X),
      unit: "m",
      mistakes: [
        {
          value: fq(c.v0 / (2 * c.k)),
          why: t(
            "That treats the deceleration as constant at $kv_0$; it falls as the boat slows, so the boat goes twice as far.",
            "这是把减速度当作恒为 $kv_0$；实际上它随船变慢而减小，船走得远一倍。",
          ),
        },
        {
          value: fq(c.v0 * c.k),
          why: t(
            "From $\\frac{dv}{dx} = -k$, the distance is $\\frac{v_0}{k}$: divide by $k$.",
            "由 $\\frac{dv}{dx} = -k$，距离为 $\\frac{v_0}{k}$：要除以 $k$。",
          ),
        },
        {
          value: fq(c.v0 ** 2 / c.k),
          why: t(
            "Check the units: $\\frac{v_0}{k}$ is in metres, $\\frac{v_0^2}{k}$ is not.",
            "检查单位：$\\frac{v_0}{k}$ 的单位是米，$\\frac{v_0^2}{k}$ 不是。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{dv}{dx} = -k$, so $v = v_0 - kx$, which reaches zero at $x = \\frac{v_0}{k} = \\frac{${c.v0}}{${c.k}} = ${qty(fq(X), "m")}$.`,
          `$\\frac{dv}{dx} = -k$，所以 $v = v_0 - kx$，在 $x = \\frac{v_0}{k} = \\frac{${c.v0}}{${c.k}} = ${qty(fq(X), "m")}$ 处减为零。`,
        ),
        t(
          `$\\int_0^\\infty v_0e^{-kt}\\,dt = \\frac{v_0}{k}$: the time is endless but the distance finite. ✓`,
          `$\\int_0^\\infty v_0e^{-kt}\\,dt = \\frac{v_0}{k}$：时间无限，距离却有限。✓`,
        ),
      ),
    });
  },
};

const quadCases: readonly { readonly v0: number; readonly c: number; readonly x: number; readonly v1: number }[] = [
  { v0: 400, c: 2, x: 0.5, v1: 0 },
  { v0: 30, c: 0.02, x: 0, v1: 10 },
  { v0: 50, c: 0.05, x: 20, v1: 0 },
  { v0: 12, c: 0.1, x: 0, v1: 3 },
  { v0: 250, c: 5, x: 0.2, v1: 0 },
  { v0: 8, c: 0.04, x: 0, v1: 2 },
  { v0: 20, c: 0.01, x: 60, v1: 0 },
  { v0: 600, c: 10, x: 0, v1: 60 },
  { v0: 15, c: 0.2, x: 4, v1: 0 },
  { v0: 40, c: 0.025, x: 0, v1: 25 },
  { v0: 6, c: 0.5, x: 1.5, v1: 0 },
  { v0: 100, c: 1.2, x: 0, v1: 20 },
];

const quadraticSlowing: KnowledgePointDef = {
  id: "slowing-with-deceleration-proportional-to-speed-squared",
  title: t("Slowing down with a deceleration proportional to speed squared", "减速度与速率平方成正比的减速运动"),
  explanation: t(
    `Fast bodies in a fluid, a bullet in water for instance, slow with a drag proportional to $v^2$: $a = -cv^2$. Written in distance,
$$v\\frac{dv}{dx} = -cv^2 \\quad\\Rightarrow\\quad \\int_{v_0}^{v}\\frac{dv}{v} = -c\\int_0^x dx,$$
so the speed falls *exponentially with distance*:
$$v = v_0e^{-cx}, \\qquad x = \\frac{1}{c}\\ln\\frac{v_0}{v}.$$
Here $c$ has units of $\\mathrm{m^{-1}}$; $\\frac{1}{c}$ is the distance in which the speed falls by a factor $e$.

> **Watch out.** Divide $v\\frac{dv}{dx} = -cv^2$ by $v$ first: it is $\\frac{dv}{v}$ that integrates to a logarithm. And $cx$ in the exponent has no units, so $c$ is per metre, not per second.`,
    `在流体中快速运动的物体（例如水中的子弹）受到与 $v^2$ 成正比的阻力，减速度 $a = -cv^2$。对位移写出：
$$v\\frac{dv}{dx} = -cv^2 \\quad\\Rightarrow\\quad \\int_{v_0}^{v}\\frac{dv}{v} = -c\\int_0^x dx，$$
所以速率*随位移按指数规律减小*：
$$v = v_0e^{-cx}，\\qquad x = \\frac{1}{c}\\ln\\frac{v_0}{v}。$$
这里 $c$ 的单位是 $\\mathrm{m^{-1}}$；$\\frac{1}{c}$ 是速率减小到原来 $\\frac{1}{e}$ 所经过的距离。

> **注意。** 先把 $v\\frac{dv}{dx} = -cv^2$ 两边除以 $v$：积分成对数的是 $\\frac{dv}{v}$。指数中的 $cx$ 没有单位，所以 $c$ 的单位是每米，而不是每秒。`,
  ),
  generate(rng) {
    const c = rng.cycle(quadCases);
    const setup = t(
      `A body enters a fluid at $${c.v0}\\ \\mathrm{m/s}$ and slows with acceleration $a = -cv^2$, where $c = ${c.c}\\ \\mathrm{m^{-1}}$; no other force acts along its path.`,
      `物体以 $${c.v0}\\ \\mathrm{m/s}$ 进入流体，此后加速度为 $a = -cv^2$，其中 $c = ${c.c}\\ \\mathrm{m^{-1}}$；沿运动方向没有其他力。`,
    );
    if (c.v1 === 0) {
      const v = c.v0 * Math.exp(-c.c * c.x);
      return quantityProblem({
        prompt: t(
          `${setup.en} Find its speed after it has gone $${c.x}\\ \\mathrm{m}$.`,
          `${setup["zh-CN"]}求它前进 $${c.x}\\ \\mathrm{m}$ 后的速率。`,
        ),
        answer: fq(v),
        unit: "m/s",
        mistakes: [
          ...maybe(
            Math.max(0, c.v0 - c.c * c.v0 ** 2 * c.x),
            t(
              "The drag falls as the body slows: integrate instead of keeping the first deceleration.",
              "阻力随物体变慢而减小：要积分，不能一直用初始的减速度。",
            ),
          ),
          ...maybe(
            c.v0 * Math.exp((-c.c * c.x) / 2),
            t(
              "Divide $v\\frac{dv}{dx} = -cv^2$ by $v$: the exponent is $-cx$, not $-\\frac{cx}{2}$.",
              "把 $v\\frac{dv}{dx} = -cv^2$ 两边除以 $v$：指数是 $-cx$，不是 $-\\frac{cx}{2}$。",
            ),
          ),
          ...maybe(
            c.v0 / (1 + c.c * c.v0 * c.x),
            t(
              "$\\frac{v_0}{1 + cv_0t}$ is the speed after a time $t$; in distance the speed falls exponentially.",
              "$\\frac{v_0}{1 + cv_0t}$ 是经过时间 $t$ 后的速率；对位移而言，速率按指数规律减小。",
            ),
          ),
        ],
        solution: withCheck(
          t(
            `$v\\frac{dv}{dx} = -cv^2$ gives $\\frac{dv}{v} = -c\\,dx$, so $v = v_0e^{-cx} = ${c.v0}e^{-${c.c} \\times ${c.x}} = ${c.v0}e^{-${show(fq(c.c * c.x))}} \\approx ${qty(fq(v), "m/s")}$.`,
            `由 $v\\frac{dv}{dx} = -cv^2$ 得 $\\frac{dv}{v} = -c\\,dx$，所以 $v = v_0e^{-cx} = ${c.v0}e^{-${c.c} \\times ${c.x}} = ${c.v0}e^{-${show(fq(c.c * c.x))}} \\approx ${qty(fq(v), "m/s")}$。`,
          ),
          t(
            `$\\frac{1}{c}\\ln\\frac{v_0}{v} = \\frac{1}{${c.c}}\\ln\\frac{${c.v0}}{${show(fq(v))}} \\approx ${show(fq(c.x))}\\ \\mathrm{m}$, the distance given. ✓`,
            `$\\frac{1}{c}\\ln\\frac{v_0}{v} = \\frac{1}{${c.c}}\\ln\\frac{${c.v0}}{${show(fq(v))}} \\approx ${show(fq(c.x))}\\ \\mathrm{m}$，正是给定的距离。✓`,
          ),
        ),
      });
    }
    const X = Math.log(c.v0 / c.v1) / c.c;
    return quantityProblem({
      prompt: t(
        `${setup.en} How far does it go while slowing to $${c.v1}\\ \\mathrm{m/s}$?`,
        `${setup["zh-CN"]}它减速到 $${c.v1}\\ \\mathrm{m/s}$ 的过程中前进了多远？`,
      ),
      answer: fq(X),
      unit: "m",
      mistakes: [
        {
          value: fq((c.v0 - c.v1) / (c.c * c.v0 ** 2)),
          why: t(
            "The deceleration $cv^2$ falls as the body slows; it is not $cv_0^2$ throughout.",
            "减速度 $cv^2$ 随物体变慢而减小，并非始终为 $cv_0^2$。",
          ),
        },
        {
          value: fq(Math.log(c.v0 / c.v1) * c.c),
          why: t("From $\\ln\\frac{v_0}{v} = cx$, divide by $c$.", "由 $\\ln\\frac{v_0}{v} = cx$，要除以 $c$。"),
        },
        {
          value: fq((c.v0 - c.v1) / c.c),
          why: t(
            "Speed falls linearly with distance only when the drag goes with $v$; with $v^2$ it falls exponentially.",
            "只有阻力与 $v$ 成正比时速率才随位移线性减小；与 $v^2$ 成正比时按指数规律减小。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$v = v_0e^{-cx}$, so $x = \\frac{1}{c}\\ln\\frac{v_0}{v} = \\frac{1}{${c.c}}\\ln\\frac{${c.v0}}{${c.v1}} \\approx ${qty(fq(X), "m")}$.`,
          `$v = v_0e^{-cx}$，所以 $x = \\frac{1}{c}\\ln\\frac{v_0}{v} = \\frac{1}{${c.c}}\\ln\\frac{${c.v0}}{${c.v1}} \\approx ${qty(fq(X), "m")}$。`,
        ),
        t(
          `$${c.v0}e^{-${c.c} \\times ${show(fq(X))}} \\approx ${show(fq(c.v0 * Math.exp(-c.c * X)))}\\ \\mathrm{m/s}$. ✓`,
          `$${c.v0}e^{-${c.c} \\times ${show(fq(X))}} \\approx ${show(fq(c.v0 * Math.exp(-c.c * X)))}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

/** accelerationDependingOnPositionOrSpeed is the topic of motion whose acceleration is given as a function of position or of speed, solved by separating variables. */
export const accelerationDependingOnPositionOrSpeed: TopicDef = {
  id: "acceleration-depending-on-position-or-speed",
  title: t("Acceleration Depending on Position or Speed", "随位置或速率变化的加速度"),
  summary: t(
    "Use $a = v\\,dv/dx$ to find speeds from an acceleration $a(x)$, and separate variables when $a = -kv$ or $a = -cv^2$ to find times and distances.",
    "用 $a = v\\,dv/dx$ 由加速度 $a(x)$ 求速率；当 $a = -kv$ 或 $a = -cv^2$ 时分离变量，求时间和距离。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-kinematics"],
  encompasses: [{ topic: "calculus-kinematics", weight: 0.3 }],
  intro: t(
    `So far the acceleration has been given as a function of time, and we integrated it over time. Nature rarely does that: a spring's push depends on where the body is, and drag depends on how fast it goes.

The trick is to let the chain rule trade time for position, $a = v\\,dv/dx$, or to put all the $v$'s on one side. In this lesson we solve such motions by separating variables.`,
    `到目前为止，加速度都以时间的函数给出，我们对时间积分。自然界却很少这样：弹簧的推力取决于物体的位置，阻力取决于物体的快慢。

诀窍是用链式法则把时间换成位置，$a = v\\,dv/dx$，或者把所有 $v$ 移到一边。这节课用分离变量求解这类运动。`,
  ),
  knowledgePoints: [speedFromPosition, linearSlowing, quadraticSlowing],
};

// Motion in a plane with calculus

type Poly = readonly (readonly [number, number])[];

const planeCases: readonly { readonly x: Poly; readonly y: Poly; readonly T: number }[] = [
  {
    x: [
      [3, 2],
      [1, 1],
    ],
    y: [[2, 1]],
    T: 2,
  },
  {
    x: [[4, 1]],
    y: [
      [-4.9, 2],
      [20, 1],
    ],
    T: 1.5,
  },
  {
    x: [[1, 3]],
    y: [
      [2, 2],
      [-3, 1],
    ],
    T: 2,
  },
  {
    x: [
      [2, 2],
      [-5, 1],
    ],
    y: [[1, 3]],
    T: 1,
  },
  {
    x: [[6, 1]],
    y: [
      [0.5, 3],
      [1, 2],
    ],
    T: 2,
  },
  {
    x: [
      [0.5, 3],
      [2, 1],
    ],
    y: [
      [-1, 2],
      [8, 1],
    ],
    T: 3,
  },
  {
    x: [[5, 2]],
    y: [
      [-2, 3],
      [10, 1],
    ],
    T: 1,
  },
  {
    x: [
      [1, 2],
      [3, 1],
    ],
    y: [[4, 2]],
    T: 2.5,
  },
  {
    x: [
      [-1, 3],
      [12, 1],
    ],
    y: [[3, 2]],
    T: 2,
  },
  {
    x: [[2, 3]],
    y: [
      [-4.9, 2],
      [15, 1],
    ],
    T: 1,
  },
  {
    x: [
      [1.5, 2],
      [-2, 1],
    ],
    y: [[0.25, 4]],
    T: 2,
  },
  {
    x: [[7, 1]],
    y: [
      [1, 3],
      [-6, 2],
    ],
    T: 3,
  },
];

const rVec = (c: { readonly x: Poly; readonly y: Poly }, v = "\\vec{r}") =>
  `${v}(t) = (${poly(c.x)})\\,\\hat{\\imath} + (${poly(c.y)})\\,\\hat{\\jmath}`;

const vecFromPosition: KnowledgePointDef = {
  id: "velocity-from-a-position-vector",
  title: t("Velocity from a position vector", "由位置矢量求速度"),
  explanation: t(
    `In a plane the position is a vector, $\\vec{r}(t) = x(t)\\,\\hat{\\imath} + y(t)\\,\\hat{\\jmath}$. Velocity is its derivative, taken component by component, since $\\hat{\\imath}$ and $\\hat{\\jmath}$ do not change:
$$\\vec{v} = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt}\\,\\hat{\\imath} + \\frac{dy}{dt}\\,\\hat{\\jmath}, \\qquad v = \\sqrt{v_x^2 + v_y^2}.$$
Differentiate each component, evaluate at the instant asked, and only then combine them into a speed.

> **Watch out.** The speed at an instant is not $\\frac{|\\vec{r}|}{t}$, which is at best an average; and do not add $v_x + v_y$: the components are at right angles.`,
    `在平面内，位置是矢量 $\\vec{r}(t) = x(t)\\,\\hat{\\imath} + y(t)\\,\\hat{\\jmath}$。速度是它的导数，可以逐个分量求导，因为 $\\hat{\\imath}$ 和 $\\hat{\\jmath}$ 不变：
$$\\vec{v} = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt}\\,\\hat{\\imath} + \\frac{dy}{dt}\\,\\hat{\\jmath}，\\qquad v = \\sqrt{v_x^2 + v_y^2}。$$
先对每个分量求导，代入所求时刻，最后才合成速率。

> **注意。** 某一时刻的速率不是 $\\frac{|\\vec{r}|}{t}$，那最多是一种平均值；也不要把 $v_x + v_y$ 相加：两个分量互相垂直。`,
  ),
  generate(rng) {
    const c = rng.cycle(planeCases);
    const [dx, dy] = [dpoly(c.x), dpoly(c.y)];
    const [vx, vy] = [at(dx, c.T), at(dy, c.T)];
    const v = Math.hypot(vx, vy);
    const [X, Y] = [at(c.x, c.T), at(c.y, c.T)];
    return quantityProblem({
      prompt: t(
        `A particle moves in a plane with position $${rVec(c)}$, in metres, with $t$ in seconds. Find its speed at $t = ${c.T}\\ \\mathrm{s}$.`,
        `质点在平面内运动，位置为 $${rVec(c)}$（以米为单位，$t$ 以秒为单位）。求它在 $t = ${c.T}\\ \\mathrm{s}$ 时的速率。`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        ...maybe(
          Math.hypot(X, Y) / c.T,
          t(
            "$\\frac{|\\vec{r}|}{t}$ is an average from the origin, not the speed at that instant: differentiate.",
            "$\\frac{|\\vec{r}|}{t}$ 是相对原点的平均值，不是该时刻的速率：要求导。",
          ),
        ),
        ...maybe(
          Math.abs(vx) + Math.abs(vy),
          t(
            "The components are at right angles: combine them with Pythagoras, not by adding.",
            "两个分量互相垂直：用勾股定理合成，而不是相加。",
          ),
        ),
        ...maybe(
          Math.hypot(X, Y),
          t(
            "That is the distance from the origin; the speed is the size of $\\frac{d\\vec{r}}{dt}$.",
            "那是到原点的距离；速率是 $\\frac{d\\vec{r}}{dt}$ 的大小。",
          ),
        ),
        ...maybe(
          Math.abs(vx) === v ? 0 : Math.abs(vx),
          t("Include the $y$-component of the velocity as well.", "还要计入速度的 $y$ 分量。"),
        ),
      ],
      solution: withCheck(
        t(
          `$v_x = \\frac{dx}{dt} = ${poly(dx)}$ and $v_y = \\frac{dy}{dt} = ${poly(dy)}$. At $t = ${c.T}$: $v_x = ${show(fq(vx))}\\ \\mathrm{m/s}$, $v_y = ${show(fq(vy))}\\ \\mathrm{m/s}$.\n\n$v = \\sqrt{(${show(fq(vx))})^2 + (${show(fq(vy))})^2} \\approx ${qty(fq(v), "m/s")}$.`,
          `$v_x = \\frac{dx}{dt} = ${poly(dx)}$，$v_y = \\frac{dy}{dt} = ${poly(dy)}$。在 $t = ${c.T}$ 时：$v_x = ${show(fq(vx))}\\ \\mathrm{m/s}$，$v_y = ${show(fq(vy))}\\ \\mathrm{m/s}$。\n\n$v = \\sqrt{(${show(fq(vx))})^2 + (${show(fq(vy))})^2} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `Over a short step from $t = ${c.T}$ to $${c.T + 0.001}\\ \\mathrm{s}$ the particle moves about $${show(fq(Math.hypot(at(c.x, c.T + 0.001) - X, at(c.y, c.T + 0.001) - Y) * 1000))}\\ \\mathrm{mm}$, a speed of about $${show(fq(Math.hypot(at(c.x, c.T + 0.001) - X, at(c.y, c.T + 0.001) - Y) * 1000), 3)}\\ \\mathrm{m/s}$. ✓`,
          `从 $t = ${c.T}$ 到 $${c.T + 0.001}\\ \\mathrm{s}$ 的一小段时间内，质点移动约 $${show(fq(Math.hypot(at(c.x, c.T + 0.001) - X, at(c.y, c.T + 0.001) - Y) * 1000))}\\ \\mathrm{mm}$，速率约为 $${show(fq(Math.hypot(at(c.x, c.T + 0.001) - X, at(c.y, c.T + 0.001) - Y) * 1000), 3)}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

const accCases: readonly { readonly x: Poly; readonly y: Poly; readonly T: number }[] = [
  {
    x: [
      [3, 2],
      [1, 1],
    ],
    y: [[1, 3]],
    T: 2,
  },
  {
    x: [[2, 3]],
    y: [
      [-4.9, 2],
      [20, 1],
    ],
    T: 1,
  },
  {
    x: [
      [1, 3],
      [4, 1],
    ],
    y: [[2, 2]],
    T: 1.5,
  },
  { x: [[0.5, 4]], y: [[3, 2]], T: 2 },
  {
    x: [[5, 1]],
    y: [
      [1, 3],
      [-2, 2],
    ],
    T: 2,
  },
  {
    x: [
      [-1, 3],
      [6, 2],
    ],
    y: [[2, 3]],
    T: 1,
  },
  {
    x: [[4, 2]],
    y: [
      [-3, 2],
      [9, 1],
    ],
    T: 3,
  },
  { x: [[0.2, 5]], y: [[1, 2]], T: 2 },
  {
    x: [
      [2, 2],
      [7, 1],
    ],
    y: [
      [0.5, 3],
      [1, 1],
    ],
    T: 4,
  },
  {
    x: [[1, 3]],
    y: [
      [-1, 3],
      [6, 2],
    ],
    T: 2,
  },
  {
    x: [[1.5, 2]],
    y: [
      [0.25, 4],
      [-2, 1],
    ],
    T: 2,
  },
  {
    x: [
      [3, 3],
      [-2, 2],
    ],
    y: [[8, 1]],
    T: 1,
  },
];

const accFromPosition: KnowledgePointDef = {
  id: "acceleration-from-a-position-vector",
  title: t("Acceleration from a position vector", "由位置矢量求加速度"),
  explanation: t(
    `Differentiating twice gives the acceleration vector:
$$\\vec{a} = \\frac{d\\vec{v}}{dt} = \\frac{d^2\\vec{r}}{dt^2} = \\frac{d^2x}{dt^2}\\,\\hat{\\imath} + \\frac{d^2y}{dt^2}\\,\\hat{\\jmath}, \\qquad a = \\sqrt{a_x^2 + a_y^2}.$$
Terms of first degree in $t$ drop out on the second derivative; a term $ct^2$ gives the constant $2c$, and $ct^3$ gives $6ct$, which grows with time. By Newton's second law, $\\vec{F} = m\\vec{a}$ follows at once.

> **Watch out.** Differentiate twice before substituting the time. The size of the acceleration has nothing to do with the speed: a fast body may have no acceleration at all.`,
    `求两次导数得到加速度矢量：
$$\\vec{a} = \\frac{d\\vec{v}}{dt} = \\frac{d^2\\vec{r}}{dt^2} = \\frac{d^2x}{dt^2}\\,\\hat{\\imath} + \\frac{d^2y}{dt^2}\\,\\hat{\\jmath}，\\qquad a = \\sqrt{a_x^2 + a_y^2}。$$
$t$ 的一次项在第二次求导后消失；$ct^2$ 项给出常量 $2c$，$ct^3$ 项给出随时间增大的 $6ct$。由牛顿第二定律，立刻得到 $\\vec{F} = m\\vec{a}$。

> **注意。** 先求两次导数，再代入时间。加速度的大小与速率无关：运动很快的物体也可能完全没有加速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(accCases);
    const [dx, dy] = [dpoly(c.x), dpoly(c.y)];
    const [ddx, ddy] = [dpoly(dx), dpoly(dy)];
    const [ax, ay] = [at(ddx, c.T), at(ddy, c.T)];
    const a = Math.hypot(ax, ay);
    const [vx, vy] = [at(dx, c.T), at(dy, c.T)];
    return quantityProblem({
      prompt: t(
        `A particle moves in a plane with position $${rVec(c)}$, in metres, with $t$ in seconds. Find the size of its acceleration at $t = ${c.T}\\ \\mathrm{s}$.`,
        `质点在平面内运动，位置为 $${rVec(c)}$（以米为单位，$t$ 以秒为单位）。求它在 $t = ${c.T}\\ \\mathrm{s}$ 时加速度的大小。`,
      ),
      answer: fq(a),
      unit: "m/s^2",
      mistakes: [
        ...maybe(
          Math.hypot(vx, vy),
          t("That is the speed, the first derivative; the acceleration is the second.", "那是速率，即一阶导数；加速度是二阶导数。"),
        ),
        ...maybe(
          Math.abs(ax) + Math.abs(ay),
          t("Combine the components with Pythagoras, not by adding.", "用勾股定理合成分量，而不是相加。"),
        ),
        ...maybe(
          Math.hypot(vx, vy) / c.T,
          t(
            "$\\frac{v}{t}$ is an average from rest, and only if it started from rest; differentiate the velocity.",
            "$\\frac{v}{t}$ 是平均值，而且只在从静止出发时才成立；要对速度求导。",
          ),
        ),
        ...maybe(
          Math.hypot(at(ddx, 0), at(ddy, 0)),
          t(
            "Substitute the time asked: terms in $t^3$ give accelerations that grow.",
            "要代入所求的时刻：$t^3$ 项给出的加速度随时间增大。",
          ),
        ),
      ],
      solution: withCheck(
        t(
          `$\\vec{v} = (${poly(dx)})\\,\\hat{\\imath} + (${poly(dy)})\\,\\hat{\\jmath}$ and $\\vec{a} = (${poly(ddx)})\\,\\hat{\\imath} + (${poly(ddy)})\\,\\hat{\\jmath}$.\n\nAt $t = ${c.T}$: $a_x = ${show(fq(ax))}$, $a_y = ${show(fq(ay))}\\ \\mathrm{m/s^2}$, so $a = \\sqrt{(${show(fq(ax))})^2 + (${show(fq(ay))})^2} \\approx ${qty(fq(a), "m/s^2")}$.`,
          `$\\vec{v} = (${poly(dx)})\\,\\hat{\\imath} + (${poly(dy)})\\,\\hat{\\jmath}$，$\\vec{a} = (${poly(ddx)})\\,\\hat{\\imath} + (${poly(ddy)})\\,\\hat{\\jmath}$。\n\n在 $t = ${c.T}$ 时：$a_x = ${show(fq(ax))}$，$a_y = ${show(fq(ay))}\\ \\mathrm{m/s^2}$，所以 $a = \\sqrt{(${show(fq(ax))})^2 + (${show(fq(ay))})^2} \\approx ${qty(fq(a), "m/s^2")}$。`,
        ),
        t(
          `The change in velocity over the next millisecond, divided by $0.001\\ \\mathrm{s}$, is about $${show(fq(Math.hypot(at(dx, c.T + 0.001) - vx, at(dy, c.T + 0.001) - vy) * 1000), 3)}\\ \\mathrm{m/s^2}$. ✓`,
          `此后一毫秒内速度的变化除以 $0.001\\ \\mathrm{s}$，约为 $${show(fq(Math.hypot(at(dx, c.T + 0.001) - vx, at(dy, c.T + 0.001) - vy) * 1000), 3)}\\ \\mathrm{m/s^2}$。✓`,
        ),
      ),
    });
  },
};

const dispCases: readonly { readonly x: Poly; readonly y: Poly; readonly T: number }[] = [
  { x: [[3, 0]], y: [[2, 1]], T: 4 },
  {
    x: [[2, 1]],
    y: [
      [6, 0],
      [-1, 1],
    ],
    T: 3,
  },
  { x: [[3, 2]], y: [[4, 0]], T: 2 },
  {
    x: [[5, 0]],
    y: [
      [20, 0],
      [-9.8, 1],
    ],
    T: 2,
  },
  {
    x: [
      [1, 1],
      [2, 0],
    ],
    y: [[3, 2]],
    T: 2,
  },
  {
    x: [[6, 1]],
    y: [
      [-2, 1],
      [8, 0],
    ],
    T: 5,
  },
  {
    x: [
      [4, 0],
      [-1, 1],
    ],
    y: [[1, 2]],
    T: 3,
  },
  {
    x: [[0.5, 2]],
    y: [
      [2, 1],
      [1, 0],
    ],
    T: 4,
  },
  {
    x: [[12, 0]],
    y: [
      [15, 0],
      [-9.8, 1],
    ],
    T: 3,
  },
  {
    x: [
      [2, 2],
      [-1, 0],
    ],
    y: [[3, 1]],
    T: 1.5,
  },
  { x: [[4, 3]], y: [[-6, 1]], T: 1 },
  { x: [[1, 0]], y: [[0.75, 2]], T: 4 },
];

const dispFromVelocity: KnowledgePointDef = {
  id: "displacement-from-a-velocity-vector",
  title: t("Displacement from a velocity vector", "由速度矢量求位移"),
  explanation: t(
    `Integration undoes differentiation, component by component. If $\\vec{v}(t) = v_x(t)\\,\\hat{\\imath} + v_y(t)\\,\\hat{\\jmath}$, the displacement from $t = 0$ to $t = T$ is
$$\\Delta\\vec{r} = \\int_0^T \\vec{v}\\,dt = \\left(\\int_0^T v_x\\,dt\\right)\\hat{\\imath} + \\left(\\int_0^T v_y\\,dt\\right)\\hat{\\jmath},$$
and its size is $\\sqrt{\\Delta x^2 + \\Delta y^2}$. To find the position, add the starting position $\\vec{r}_0$.

> **Watch out.** Do not multiply the final speed by the time: the velocity changes. Integrate each component separately, then combine.`,
    `积分是求导的逆运算，同样逐个分量进行。若 $\\vec{v}(t) = v_x(t)\\,\\hat{\\imath} + v_y(t)\\,\\hat{\\jmath}$，则从 $t = 0$ 到 $t = T$ 的位移为
$$\\Delta\\vec{r} = \\int_0^T \\vec{v}\\,dt = \\left(\\int_0^T v_x\\,dt\\right)\\hat{\\imath} + \\left(\\int_0^T v_y\\,dt\\right)\\hat{\\jmath}，$$
其大小为 $\\sqrt{\\Delta x^2 + \\Delta y^2}$。要求位置，还要加上初位置 $\\vec{r}_0$。

> **注意。** 不要用末速率乘以时间：速度在变化。先分别对每个分量积分，再合成。`,
  ),
  generate(rng) {
    const c = rng.cycle(dispCases);
    const [Dx, Dy] = [at(ipoly(c.x), c.T), at(ipoly(c.y), c.T)];
    const d = Math.hypot(Dx, Dy);
    const [vx, vy] = [at(c.x, c.T), at(c.y, c.T)];
    return quantityProblem({
      prompt: t(
        `A particle's velocity is $${rVec(c, "\\vec{v}")}$, in metres per second, with $t$ in seconds. Find the size of its displacement from $t = 0$ to $t = ${c.T}\\ \\mathrm{s}$.`,
        `质点的速度为 $${rVec(c, "\\vec{v}")}$（以米每秒为单位，$t$ 以秒为单位）。求它从 $t = 0$ 到 $t = ${c.T}\\ \\mathrm{s}$ 的位移大小。`,
      ),
      answer: fq(d),
      unit: "m",
      mistakes: [
        ...maybe(
          Math.hypot(vx, vy) * c.T,
          t(
            "The velocity changes: integrate it rather than multiplying the final speed by the time.",
            "速度在变化：要积分，而不是用末速率乘以时间。",
          ),
        ),
        ...maybe(
          Math.abs(Dx) + Math.abs(Dy),
          t("Combine the components of the displacement with Pythagoras.", "用勾股定理合成位移的分量。"),
        ),
        ...maybe(
          Math.hypot(vx, vy),
          t("That is the speed at the end; the displacement is the integral of the velocity.", "那是末速率；位移是速度的积分。"),
        ),
      ],
      solution: withCheck(
        t(
          `$\\Delta x = \\int_0^{${c.T}} (${poly(c.x)})\\,dt = ${show(fq(Dx))}\\ \\mathrm{m}$ and $\\Delta y = \\int_0^{${c.T}} (${poly(c.y)})\\,dt = ${show(fq(Dy))}\\ \\mathrm{m}$.\n\n$|\\Delta\\vec{r}| = \\sqrt{(${show(fq(Dx))})^2 + (${show(fq(Dy))})^2} \\approx ${qty(fq(d), "m")}$.`,
          `$\\Delta x = \\int_0^{${c.T}} (${poly(c.x)})\\,dt = ${show(fq(Dx))}\\ \\mathrm{m}$，$\\Delta y = \\int_0^{${c.T}} (${poly(c.y)})\\,dt = ${show(fq(Dy))}\\ \\mathrm{m}$。\n\n$|\\Delta\\vec{r}| = \\sqrt{(${show(fq(Dx))})^2 + (${show(fq(Dy))})^2} \\approx ${qty(fq(d), "m")}$。`,
        ),
        t(
          `Differentiating $\\Delta x(t)$ and $\\Delta y(t)$ gives back $${poly(c.x)}$ and $${poly(c.y)}$, the velocity given. ✓`,
          `对 $\\Delta x(t)$ 和 $\\Delta y(t)$ 求导，得回 $${poly(c.x)}$ 和 $${poly(c.y)}$，正是给定的速度。✓`,
        ),
      ),
    });
  },
};

/** motionInAPlaneWithCalculus is the topic of velocity, acceleration and displacement vectors in a plane found by differentiating and integrating components. */
export const motionInAPlaneWithCalculus: TopicDef = {
  id: "motion-in-a-plane-with-calculus",
  title: t("Motion in a Plane with Calculus", "用微积分描述平面运动"),
  summary: t(
    "Differentiate a position vector component by component for velocity and acceleration, and integrate a velocity vector for displacement.",
    "对位置矢量逐个分量求导得到速度和加速度，对速度矢量积分得到位移。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-kinematics", "vector-components"],
  encompasses: [{ topic: "calculus-kinematics", weight: 0.3 }],
  intro: t(
    `A projectile, a car on a winding road, a drone: in a plane, position, velocity and acceleration are vectors. Because the unit vectors $\\hat{\\imath}$ and $\\hat{\\jmath}$ do not change, calculus works on each component separately, and the components are combined only at the end.

In this lesson we differentiate and integrate vectors.`,
    `抛体、在弯曲道路上行驶的汽车、无人机：在平面内，位置、速度和加速度都是矢量。由于单位矢量 $\\hat{\\imath}$ 和 $\\hat{\\jmath}$ 不变，微积分可以对每个分量分别进行，最后才把分量合成。

这节课对矢量求导和积分。`,
  ),
  knowledgePoints: [vecFromPosition, accFromPosition, dispFromVelocity],
};

// Tangential and centripetal acceleration

/** curveFigure draws a body on a circular path with its velocity, its tangential and centripetal accelerations and their resultant. */
const curveFigure = (at_: number, ac: number) => {
  const [cx, cy, R] = [70, 150, 120];
  const [px, py] = [cx + R * Math.cos(deg(50)), cy - R * Math.sin(deg(50))];
  const tx = -Math.sin(deg(50));
  const ty = -Math.cos(deg(50));
  const s = 55 / Math.max(Math.abs(at_), ac);
  const [ux, uy] = [(cx - px) / R, (cy - py) / R];
  const lt = Math.sign(at_) * Math.max(34, Math.abs(at_) * s);
  const lc = Math.max(34, ac * s);
  const tipT: Point = [px + tx * lt, py + ty * lt];
  const tipC: Point = [px + ux * lc, py + uy * lc];
  const tipA: Point = [px + tx * lt + ux * lc, py + ty * lt + uy * lc];
  const sg = Math.sign(at_);
  const la = Math.hypot(lt, lc);
  const put = (dx: number, dy: number, text: string) => label(px + dx, py + dy + 4, text);
  const arrow = (to: Point, w: number, dash = "") =>
    `<path d="M${r2(px)} ${r2(py)} L${r2(to[0])} ${r2(to[1])}" stroke-width="${w}"${dash}/>${arrowHead(to[0], to[1], to[0] - px, to[1] - py)}`;
  const body = [
    `<path d="M${r2(cx + R)} ${cy} A${R} ${R} 0 0 0 ${r2(cx + R * Math.cos(deg(95)))} ${r2(cy - R * Math.sin(deg(95)))}" stroke-width="1.5"/>`,
    `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(cx - 2, cy + 16, "O"),
    `<path d="M${cx} ${cy} L${r2(px)} ${r2(py)}" stroke-width="1" stroke-dasharray="4 3"/>`,
    label(r2(cx + 0.3 * (px - cx) + 10), r2(cy + 0.3 * (py - cy) + 8), "r"),
    `<circle cx="${r2(px)}" cy="${r2(py)}" r="5" fill="currentColor" stroke="none"/>`,
    arrow(tipT, 1.5),
    put(sg * tx * (Math.abs(lt) + 10) - ux * 12, sg * ty * (Math.abs(lt) + 10) - uy * 12, 'a<tspan dy="3" font-size="10">t</tspan>'),
    arrow(tipC, 1.5),
    put(ux * (lc + 6) - sg * tx * 16, uy * (lc + 6) - sg * ty * 16, 'a<tspan dy="3" font-size="10">c</tspan>'),
    `<path d="M${r2(tipT[0])} ${r2(tipT[1])} L${r2(tipA[0])} ${r2(tipA[1])} M${r2(tipC[0])} ${r2(tipC[1])} L${r2(tipA[0])} ${r2(tipA[1])}" stroke-width="1" stroke-dasharray="3 3"/>`,
    arrow(tipA, 2.5),
    put((tipA[0] - px) * (1 + 12 / la), (tipA[1] - py) * (1 + 12 / la), "a"),
    put(-ux * 28 + 36 * tx, -uy * 28 + 36 * ty, "v"),
    `<path d="M${r2(px - ux * 26)} ${r2(py - uy * 26)} L${r2(px - ux * 26 + 26 * tx)} ${r2(py - uy * 26 + 26 * ty)}" stroke-width="1"/>`,
    arrowHead(px - ux * 26 + 26 * tx, py - uy * 26 + 26 * ty, tx, ty),
  ].join("");
  return fig(
    svg(230, 175, body),
    "A body moving round a circle of radius r about O, with its tangential acceleration a_t along the path, its centripetal acceleration a_c towards O, and their resultant a.",
    "物体绕 O 做半径为 r 的圆周运动，图中画出沿轨迹的切向加速度 a_t、指向 O 的向心加速度 a_c 以及它们的合加速度 a。",
  );
};

const curveCases: readonly { readonly r: number; readonly v: number; readonly at: number }[] = [
  { r: 50, v: 10, at: 1.5 },
  { r: 200, v: 25, at: 2 },
  { r: 30, v: 6, at: 1 },
  { r: 80, v: 20, at: -3 },
  { r: 120, v: 15, at: 2.5 },
  { r: 15, v: 5, at: 0.8 },
  { r: 400, v: 40, at: -4 },
  { r: 60, v: 12, at: 3 },
  { r: 25, v: 9, at: -1.5 },
  { r: 150, v: 30, at: 1.2 },
  { r: 10, v: 4, at: 2 },
  { r: 90, v: 18, at: -2.4 },
];

const totalOnACurve: KnowledgePointDef = {
  id: "total-acceleration-on-a-curve",
  title: t("Total acceleration on a curve", "曲线运动中的合加速度"),
  explanation: t(
    `When a body moves on a circle at a changing speed, its acceleration has two perpendicular parts:
- the **tangential** part, along the path, which changes the speed: $a_t = \\frac{dv}{dt}$;
- the **centripetal** part, towards the centre, which changes the direction: $a_c = \\frac{v^2}{r}$.

Being at right angles, they combine by Pythagoras:
$$a = \\sqrt{a_t^2 + a_c^2}.$$
When the body slows down, $a_t$ points backwards along the path, but its size enters the same way.

> **Watch out.** Uniform circular motion has only $a_c$; once the speed changes, the acceleration no longer points at the centre. Do not add $a_t + a_c$ as numbers.`,
    `物体以变化的速率做圆周运动时，加速度有两个互相垂直的部分：
- **切向**部分，沿轨迹，改变速率的大小：$a_t = \\frac{dv}{dt}$；
- **向心**部分，指向圆心，改变速度的方向：$a_c = \\frac{v^2}{r}$。

两者互相垂直，用勾股定理合成：
$$a = \\sqrt{a_t^2 + a_c^2}。$$
物体减速时，$a_t$ 沿轨迹指向后方，但它的大小以同样方式计入。

> **注意。** 匀速圆周运动只有 $a_c$；一旦速率变化，加速度就不再指向圆心。不要把 $a_t + a_c$ 当作数相加。`,
  ),
  generate(rng) {
    const c = rng.cycle(curveCases);
    const ac = c.v ** 2 / c.r;
    const a = Math.hypot(c.at, ac);
    const doing = c.at > 0 ? t("speeding up", "加速") : t("braking", "减速");
    return {
      ...quantityProblem({
        prompt: t(
          `A car rounds a bend of radius $${c.r}\\ \\mathrm{m}$. At the moment its speed is $${c.v}\\ \\mathrm{m/s}$ it is ${doing.en} at $${Math.abs(c.at)}\\ \\mathrm{m/s^2}$. Find the size of its total acceleration.`,
          `汽车驶过半径为 $${c.r}\\ \\mathrm{m}$ 的弯道。在速率为 $${c.v}\\ \\mathrm{m/s}$ 的时刻，它正以 $${Math.abs(c.at)}\\ \\mathrm{m/s^2}$ 的变化率${doing["zh-CN"]}。求它的合加速度大小。`,
        ),
        answer: fq(a),
        unit: "m/s^2",
        mistakes: [
          {
            value: fq(ac),
            why: t(
              "$\\frac{v^2}{r}$ is only the centripetal part; the change of speed adds a tangential part.",
              "$\\frac{v^2}{r}$ 只是向心部分；速率的变化还带来切向部分。",
            ),
          },
          {
            value: fq(Math.abs(c.at) + ac),
            why: t("The two parts are at right angles: combine them with Pythagoras.", "两部分互相垂直：用勾股定理合成。"),
          },
          ...maybe(
            Math.abs(Math.abs(c.at) - ac),
            t(
              "Braking reverses the tangential part, but it is still at right angles to the centripetal part: square and add.",
              "减速使切向部分反向，但它仍与向心部分垂直：平方后相加。",
            ),
          ),
          {
            value: fq(Math.hypot(c.at, c.v / c.r)),
            why: t(
              "The centripetal acceleration is $\\frac{v^2}{r}$, not $\\frac{v}{r}$.",
              "向心加速度是 $\\frac{v^2}{r}$，不是 $\\frac{v}{r}$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$a_c = \\frac{v^2}{r} = \\frac{${c.v}^2}{${c.r}} = ${show(fq(ac))}\\ \\mathrm{m/s^2}$ and $a_t = ${Math.abs(c.at)}\\ \\mathrm{m/s^2}$.\n\n$a = \\sqrt{${Math.abs(c.at)}^2 + ${show(fq(ac))}^2} \\approx ${qty(fq(a), "m/s^2")}$.`,
            `$a_c = \\frac{v^2}{r} = \\frac{${c.v}^2}{${c.r}} = ${show(fq(ac))}\\ \\mathrm{m/s^2}$，$a_t = ${Math.abs(c.at)}\\ \\mathrm{m/s^2}$。\n\n$a = \\sqrt{${Math.abs(c.at)}^2 + ${show(fq(ac))}^2} \\approx ${qty(fq(a), "m/s^2")}$。`,
          ),
          t(
            `The total is larger than either part, $${Math.abs(c.at)}$ and $${show(fq(ac))}$, and smaller than their sum. ✓`,
            `合加速度比两部分 $${Math.abs(c.at)}$ 和 $${show(fq(ac))}$ 都大，又比它们的和小。✓`,
          ),
        ),
      }),
      figure: curveFigure(c.at, ac),
    };
  },
};

const spinCases: readonly { readonly s: Poly; readonly r: number; readonly T: number }[] = [
  { s: [[1.5, 2]], r: 20, T: 4 },
  { s: [[0.5, 3]], r: 50, T: 3 },
  {
    s: [
      [2, 2],
      [3, 1],
    ],
    r: 40,
    T: 2,
  },
  {
    s: [
      [0.2, 3],
      [1, 1],
    ],
    r: 10,
    T: 2,
  },
  { s: [[0.25, 2]], r: 5, T: 6 },
  { s: [[1, 3]], r: 100, T: 2 },
  { s: [[3, 2]], r: 60, T: 2.5 },
  { s: [[0.1, 4]], r: 30, T: 3 },
  {
    s: [
      [0.75, 2],
      [2, 1],
    ],
    r: 25,
    T: 4,
  },
  { s: [[0.4, 3]], r: 12, T: 2 },
  { s: [[4, 2]], r: 150, T: 3 },
  {
    s: [
      [0.05, 3],
      [4, 1],
    ],
    r: 45,
    T: 5,
  },
];

const speedingRound: KnowledgePointDef = {
  id: "acceleration-when-speeding-up-round-a-circle",
  title: t("Acceleration when speeding up round a circle", "沿圆周加速时的加速度"),
  explanation: t(
    `If the distance travelled along a circle of radius $r$ is $s(t)$, then the speed and the tangential acceleration are its derivatives:
$$v = \\frac{ds}{dt}, \\qquad a_t = \\frac{dv}{dt} = \\frac{d^2s}{dt^2},$$
and at each instant the centripetal acceleration is $a_c = \\frac{v^2}{r}$. The total is $a = \\sqrt{a_t^2 + a_c^2}$. As the body speeds up, $a_c$ grows as $v^2$, so the acceleration turns more and more towards the centre.

> **Watch out.** Find $v$ at the instant asked before working out $\\frac{v^2}{r}$; and $a_t$ is the second derivative of $s$, not $\\frac{v}{t}$ unless the tangential acceleration is constant from rest.`,
    `若沿半径为 $r$ 的圆周走过的路程为 $s(t)$，则速率和切向加速度是它的导数：
$$v = \\frac{ds}{dt}，\\qquad a_t = \\frac{dv}{dt} = \\frac{d^2s}{dt^2}，$$
每一时刻的向心加速度为 $a_c = \\frac{v^2}{r}$，合加速度 $a = \\sqrt{a_t^2 + a_c^2}$。物体越来越快时，$a_c$ 按 $v^2$ 增大，加速度越来越偏向圆心。

> **注意。** 先求出所求时刻的 $v$，再算 $\\frac{v^2}{r}$；$a_t$ 是 $s$ 的二阶导数，只有从静止开始且切向加速度恒定时才等于 $\\frac{v}{t}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(spinCases);
    const ds = dpoly(c.s);
    const v = at(ds, c.T);
    const aT = at(dpoly(ds), c.T);
    const ac = v ** 2 / c.r;
    const a = Math.hypot(aT, ac);
    return quantityProblem({
      prompt: t(
        `A go-kart starts on a circular track of radius $${c.r}\\ \\mathrm{m}$. The distance it has travelled along the track is $s = ${poly(c.s)}$, with $s$ in metres and $t$ in seconds. Find the size of its acceleration at $t = ${c.T}\\ \\mathrm{s}$.`,
        `卡丁车在半径为 $${c.r}\\ \\mathrm{m}$ 的圆形赛道上出发，沿赛道走过的路程为 $s = ${poly(c.s)}$（$s$ 以米为单位，$t$ 以秒为单位）。求它在 $t = ${c.T}\\ \\mathrm{s}$ 时加速度的大小。`,
      ),
      answer: fq(a),
      unit: "m/s^2",
      mistakes: [
        ...maybe(
          Math.abs(aT),
          t(
            "Only the tangential part: a body moving on a circle also has $\\frac{v^2}{r}$ towards the centre.",
            "这只是切向部分：沿圆周运动的物体还有指向圆心的 $\\frac{v^2}{r}$。",
          ),
        ),
        ...maybe(
          ac,
          t(
            "Only the centripetal part: the speed is changing, so there is a tangential part too.",
            "这只是向心部分：速率在变化，所以还有切向部分。",
          ),
        ),
        ...maybe(Math.abs(aT) + ac, t("The parts are at right angles: combine them with Pythagoras.", "两部分互相垂直：用勾股定理合成。")),
        ...maybe(
          Math.hypot(aT, at(c.s, c.T) ** 2 / c.r),
          t(
            "Use the speed $\\frac{ds}{dt}$ in $\\frac{v^2}{r}$, not the distance $s$.",
            "$\\frac{v^2}{r}$ 中要用速率 $\\frac{ds}{dt}$，而不是路程 $s$。",
          ),
        ),
      ],
      solution: withCheck(
        t(
          `$v = \\frac{ds}{dt} = ${poly(ds)} = ${show(fq(v))}\\ \\mathrm{m/s}$ and $a_t = \\frac{dv}{dt} = ${poly(dpoly(ds))} = ${show(fq(aT))}\\ \\mathrm{m/s^2}$ at $t = ${c.T}$.\n\n$a_c = \\frac{v^2}{r} = \\frac{${show(fq(v))}^2}{${c.r}} = ${show(fq(ac))}\\ \\mathrm{m/s^2}$, so $a = \\sqrt{${show(fq(aT))}^2 + ${show(fq(ac))}^2} \\approx ${qty(fq(a), "m/s^2")}$.`,
          `在 $t = ${c.T}$ 时，$v = \\frac{ds}{dt} = ${poly(ds)} = ${show(fq(v))}\\ \\mathrm{m/s}$，$a_t = \\frac{dv}{dt} = ${poly(dpoly(ds))} = ${show(fq(aT))}\\ \\mathrm{m/s^2}$。\n\n$a_c = \\frac{v^2}{r} = \\frac{${show(fq(v))}^2}{${c.r}} = ${show(fq(ac))}\\ \\mathrm{m/s^2}$，所以 $a = \\sqrt{${show(fq(aT))}^2 + ${show(fq(ac))}^2} \\approx ${qty(fq(a), "m/s^2")}$。`,
        ),
        t(
          `The acceleration makes an angle $\\arctan\\frac{a_c}{a_t} \\approx ${show(fq(todeg(Math.atan2(ac, aT))), 3)}^\\circ$ with the path, turned towards the centre as it should be for a body going round. ✓`,
          `加速度与轨迹的夹角为 $\\arctan\\frac{a_c}{a_t} \\approx ${show(fq(todeg(Math.atan2(ac, aT))), 3)}^\\circ$，偏向圆心，符合沿圆周运动的物体。✓`,
        ),
      ),
    });
  },
};

const angleCases: readonly { readonly r: number; readonly v: number; readonly at: number }[] = [
  { r: 50, v: 10, at: 3 },
  { r: 100, v: 20, at: 1.5 },
  { r: 20, v: 6, at: -1.2 },
  { r: 80, v: 12, at: -3 },
  { r: 40, v: 4, at: 0.5 },
  { r: 250, v: 25, at: 1 },
  { r: 30, v: 15, at: -2 },
  { r: 9, v: 3, at: 2 },
  { r: 60, v: 6, at: 1.5 },
  { r: 200, v: 40, at: -5 },
  { r: 12, v: 6, at: 1 },
  { r: 75, v: 15, at: 4 },
];

const accAngle: KnowledgePointDef = {
  id: "angle-between-acceleration-and-velocity",
  title: t("The angle between acceleration and velocity", "加速度与速度的夹角"),
  explanation: t(
    `The velocity always points along the path. The acceleration has $a_t$ along the path and $a_c$ at right angles to it, so the angle $\\varphi$ between $\\vec{a}$ and $\\vec{v}$ satisfies
$$\\tan\\varphi = \\frac{a_c}{|a_t|} = \\frac{v^2}{r|a_t|}$$
when the body speeds up; when it slows down, $\\vec{a}$ leans backwards and the angle with $\\vec{v}$ is $180^\\circ - \\varphi$. At $90^\\circ$ the motion is uniform; below $90^\\circ$ the body speeds up; above $90^\\circ$ it slows down.

> **Watch out.** The angle is measured from the velocity, along the path, not from the radius. Braking puts the acceleration more than $90^\\circ$ from the velocity.`,
    `速度总沿轨迹方向。加速度沿轨迹有 $a_t$，垂直于轨迹有 $a_c$，所以物体加速时 $\\vec{a}$ 与 $\\vec{v}$ 的夹角 $\\varphi$ 满足
$$\\tan\\varphi = \\frac{a_c}{|a_t|} = \\frac{v^2}{r|a_t|}；$$
物体减速时 $\\vec{a}$ 向后倾斜，与 $\\vec{v}$ 的夹角为 $180^\\circ - \\varphi$。夹角为 $90^\\circ$ 时是匀速运动；小于 $90^\\circ$ 时加速；大于 $90^\\circ$ 时减速。

> **注意。** 夹角从速度（沿轨迹）量起，而不是从半径量起。减速时加速度与速度的夹角大于 $90^\\circ$。`,
  ),
  generate(rng) {
    const c = rng.cycle(angleCases);
    const ac = c.v ** 2 / c.r;
    const phi = todeg(Math.atan2(ac, c.at));
    const doing = c.at > 0 ? t("speeding up", "加速") : t("slowing down", "减速");
    return {
      ...quantityProblem({
        prompt: t(
          `A cyclist rides round a circular track of radius $${c.r}\\ \\mathrm{m}$. At the moment the speed is $${c.v}\\ \\mathrm{m/s}$, the cyclist is ${doing.en} at $${Math.abs(c.at)}\\ \\mathrm{m/s^2}$. Find the angle between the acceleration and the velocity, in degrees.`,
          `骑车人在半径为 $${c.r}\\ \\mathrm{m}$ 的圆形跑道上骑行。在速率为 $${c.v}\\ \\mathrm{m/s}$ 的时刻，骑车人正以 $${Math.abs(c.at)}\\ \\mathrm{m/s^2}$ 的变化率${doing["zh-CN"]}。求加速度与速度的夹角（以度为单位）。`,
        ),
        answer: fq(phi),
        unit: "°",
        mistakes: [
          {
            value: fq(90 - todeg(Math.atan(ac / Math.abs(c.at)))),
            why: t("That is the angle from the radius; the velocity is along the path.", "那是与半径的夹角；速度沿轨迹方向。"),
          },
          ...maybe(
            c.at < 0 ? todeg(Math.atan(ac / Math.abs(c.at))) : 0,
            t(
              "When slowing, the tangential part points backwards: the angle with the velocity is more than $90^\\circ$.",
              "减速时切向部分指向后方：与速度的夹角大于 $90^\\circ$。",
            ),
          ),
          {
            value: fq(todeg(Math.atan2(c.v / c.r, c.at))),
            why: t(
              "The centripetal acceleration is $\\frac{v^2}{r}$, not $\\frac{v}{r}$.",
              "向心加速度是 $\\frac{v^2}{r}$，不是 $\\frac{v}{r}$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$a_c = \\frac{${c.v}^2}{${c.r}} = ${show(fq(ac))}\\ \\mathrm{m/s^2}$, at right angles to the path, and $|a_t| = ${Math.abs(c.at)}\\ \\mathrm{m/s^2}$ ${c.at > 0 ? "forwards" : "backwards"} along it.\n\n${c.at > 0 ? `$\\varphi = \\arctan\\frac{${show(fq(ac))}}{${c.at}} \\approx ${qty(fq(phi), "°")}$.` : `$\\arctan\\frac{${show(fq(ac))}}{${Math.abs(c.at)}} \\approx ${show(fq(180 - phi))}^\\circ$ from the backward direction, so $\\varphi = 180^\\circ - ${show(fq(180 - phi))}^\\circ \\approx ${qty(fq(phi), "°")}$.`}`,
            `$a_c = \\frac{${c.v}^2}{${c.r}} = ${show(fq(ac))}\\ \\mathrm{m/s^2}$，垂直于轨迹；$|a_t| = ${Math.abs(c.at)}\\ \\mathrm{m/s^2}$，沿轨迹${c.at > 0 ? "向前" : "向后"}。\n\n${c.at > 0 ? `$\\varphi = \\arctan\\frac{${show(fq(ac))}}{${c.at}} \\approx ${qty(fq(phi), "°")}$。` : `与向后方向的夹角为 $\\arctan\\frac{${show(fq(ac))}}{${Math.abs(c.at)}} \\approx ${show(fq(180 - phi))}^\\circ$，所以 $\\varphi = 180^\\circ - ${show(fq(180 - phi))}^\\circ \\approx ${qty(fq(phi), "°")}$。`}`,
          ),
          t(
            `The cyclist is ${doing.en}, and the angle is ${c.at > 0 ? "less" : "more"} than $90^\\circ$, as it should be. ✓`,
            `骑车人在${doing["zh-CN"]}，夹角${c.at > 0 ? "小于" : "大于"} $90^\\circ$，符合预期。✓`,
          ),
        ),
      }),
      figure: curveFigure(c.at, ac),
    };
  },
};

/** tangentialAndCentripetalAcceleration is the topic of circular motion at a changing speed, with tangential and centripetal parts of the acceleration. */
export const tangentialAndCentripetalAcceleration: TopicDef = {
  id: "tangential-and-centripetal-acceleration",
  title: t("Tangential and Centripetal Acceleration", "切向加速度与向心加速度"),
  summary: t(
    "Split the acceleration of a body on a curve into $a_t = dv/dt$ along the path and $a_c = v^2/r$ towards the centre, combine them, and find the angle the acceleration makes with the velocity.",
    "把曲线运动物体的加速度分解为沿轨迹的 $a_t = dv/dt$ 和指向圆心的 $a_c = v^2/r$，将它们合成，并求加速度与速度的夹角。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-acceleration", "calculus-kinematics"],
  encompasses: [{ topic: "centripetal-acceleration", weight: 0.3 }],
  intro: t(
    `A car accelerating out of a bend is pushed back into its seat and sideways at the same time. Its acceleration has two jobs: changing the speed and changing the direction. In uniform circular motion only the second is at work; in general both are.

In this lesson we split the acceleration along and across the path.`,
    `从弯道加速驶出的汽车，乘客同时被压向椅背和推向一侧。加速度有两项任务：改变速率和改变方向。匀速圆周运动中只有后者起作用；一般情况下两者都有。

这节课把加速度分解为沿轨迹和垂直于轨迹的两部分。`,
  ),
  knowledgePoints: [totalOnACurve, speedingRound, accAngle],
};

// Motion of the centre of mass

const signed = (x: number) => (x < 0 ? `-${Math.abs(x)}` : x > 0 ? `+${x}` : "0");

const vcmCases: readonly { readonly m: readonly number[]; readonly v: readonly number[] }[] = [
  { m: [2, 3], v: [4, -1] },
  { m: [1, 4], v: [6, 0] },
  { m: [5, 2], v: [-2, 3] },
  { m: [3, 3, 4], v: [2, -2, 1] },
  { m: [0.5, 1.5], v: [8, -4] },
  { m: [10, 2], v: [1, -5] },
  { m: [2, 1, 1], v: [3, -3, 6] },
  { m: [4, 6], v: [-3, -1] },
  { m: [1.2, 0.8], v: [5, -2.5] },
  { m: [3, 5, 2], v: [-1, 2, -4] },
  { m: [6, 1], v: [0.5, 7] },
  { m: [2.5, 1.5], v: [-2, 6] },
];

const vcmKP: KnowledgePointDef = {
  id: "velocity-of-the-centre-of-mass",
  title: t("The velocity of the centre of mass", "质心的速度"),
  explanation: t(
    `Differentiating $x_{cm} = \\frac{\\sum m_ix_i}{M}$ with respect to time gives the velocity of the centre of mass:
$$v_{cm} = \\frac{\\sum m_iv_i}{M} = \\frac{p_{total}}{M}.$$
So the total momentum of a system is as if all its mass $M$ moved with the centre of mass. Velocities along a line carry signs: one direction is positive, the other negative.

> **Watch out.** It is a weighted average, not the plain average of the velocities; and a body moving the other way subtracts.`,
    `把 $x_{cm} = \\frac{\\sum m_ix_i}{M}$ 对时间求导，得到质心的速度：
$$v_{cm} = \\frac{\\sum m_iv_i}{M} = \\frac{p_{总}}{M}。$$
因此，系统的总动量就如同全部质量 $M$ 以质心速度运动。沿一条直线的速度带有正负号：一个方向为正，另一个方向为负。

> **注意。** 这是加权平均，不是速度的简单平均；反向运动的物体要相减。`,
  ),
  generate(rng) {
    const c = rng.cycle(vcmCases);
    const M = c.m.reduce((a, b) => a + b, 0);
    const p = c.m.reduce((s, m, i) => s + m * (c.v[i] ?? 0), 0);
    const vcm = p / M;
    const list = c.m.map((m, i) => `$${m}\\ \\mathrm{kg}$ at $${signed(c.v[i] ?? 0)}\\ \\mathrm{m/s}$`);
    const listZh = c.m.map((m, i) => `质量 $${m}\\ \\mathrm{kg}$、速度 $${signed(c.v[i] ?? 0)}\\ \\mathrm{m/s}$`);
    const terms = c.m.map((m, i) => `${m} \\times (${c.v[i]})`).join(" + ");
    return quantityProblem({
      prompt: t(
        `Gliders on an air track move with masses and velocities ${list.join(", ")} (positive to the right). Find the velocity of their centre of mass, with its sign.`,
        `气垫导轨上的滑块分别为：${listZh.join("；")}（向右为正）。求它们质心的速度（带正负号）。`,
      ),
      answer: fq(vcm),
      unit: "m/s",
      mistakes: [
        ...maybe(
          c.v.reduce((a, b) => a + b, 0) / c.v.length,
          t(
            "Weight each velocity by its mass: the plain average treats every glider as equally heavy.",
            "每个速度要按质量加权：简单平均把每个滑块都当作一样重。",
          ),
        ),
        ...maybe(p, t("That is the total momentum; divide by the total mass.", "那是总动量；还要除以总质量。")),
        ...maybe(
          c.m.reduce((s, m, i) => s + m * Math.abs(c.v[i] ?? 0), 0) / M,
          t("Velocities to the left are negative: they subtract.", "向左的速度为负：要相减。"),
        ),
        ...maybe(-vcm, t("Check the sign: positive is to the right.", "检查正负号：向右为正。")),
      ],
      solution: withCheck(
        t(
          `$v_{cm} = \\frac{\\sum m_iv_i}{M} = \\frac{${terms}}{${show(fq(M))}} = \\frac{${show(fq(p))}}{${show(fq(M))}} \\approx ${qty(fq(vcm), "m/s")}$.`,
          `$v_{cm} = \\frac{\\sum m_iv_i}{M} = \\frac{${terms}}{${show(fq(M))}} = \\frac{${show(fq(p))}}{${show(fq(M))}} \\approx ${qty(fq(vcm), "m/s")}$。`,
        ),
        t(
          `$Mv_{cm} = ${show(fq(M))} \\times ${show(fq(vcm))} \\approx ${show(fq(p))}\\ \\mathrm{kg \\cdot m/s}$, the total momentum. ✓`,
          `$Mv_{cm} = ${show(fq(M))} \\times ${show(fq(vcm))} \\approx ${show(fq(p))}\\ \\mathrm{kg \\cdot m/s}$，正是总动量。✓`,
        ),
      ),
    });
  },
};

const acmCases: readonly { readonly m1: number; readonly m2: number; readonly F1: number; readonly F2: number; readonly Fs: number }[] = [
  { m1: 2, m2: 3, F1: 10, F2: 0, Fs: 4 },
  { m1: 1, m2: 4, F1: 15, F2: 5, Fs: 6 },
  { m1: 5, m2: 5, F1: 32, F2: 10, Fs: 12 },
  { m1: 3, m2: 1, F1: 12, F2: 0, Fs: 9 },
  { m1: 0.5, m2: 1.5, F1: 7, F2: 2, Fs: 3 },
  { m1: 4, m2: 2, F1: 9, F2: 3, Fs: 5 },
  { m1: 2, m2: 2, F1: 20, F2: 4, Fs: 15 },
  { m1: 6, m2: 4, F1: 23, F2: 0, Fs: 10 },
  { m1: 1.5, m2: 2.5, F1: 11, F2: 6, Fs: 2 },
  { m1: 8, m2: 2, F1: 42, F2: 10, Fs: 20 },
  { m1: 3, m2: 3, F1: 21, F2: 0, Fs: 7 },
  { m1: 2, m2: 8, F1: 15, F2: 4, Fs: 6 },
];

const acmKP: KnowledgePointDef = {
  id: "acceleration-of-the-centre-of-mass",
  title: t("The acceleration of the centre of mass", "质心的加速度"),
  explanation: t(
    `Differentiating once more, $Ma_{cm} = \\sum m_ia_i = \\sum \\vec{F}_i$, the sum of all forces on all parts. Internal forces come in third-law pairs and cancel, so only external forces remain:
$$\\vec{F}_{ext} = M\\vec{a}_{cm}.$$
However the parts of a system pull and push on each other, its centre of mass moves like a single particle of mass $M$ acted on by the external forces alone.

> **Watch out.** Leave out internal forces, such as the force of a spring joining two blocks: they change how each block moves, but not how the centre of mass moves.`,
    `再求一次导数，$Ma_{cm} = \\sum m_ia_i = \\sum \\vec{F}_i$，即作用在各部分上所有力之和。内力按牛顿第三定律成对出现、相互抵消，只剩下外力：
$$\\vec{F}_{外} = M\\vec{a}_{cm}。$$
不论系统各部分之间怎样推拉，其质心都像一个质量为 $M$、只受外力作用的质点那样运动。

> **注意。** 不要计入内力，例如连接两个木块的弹簧的力：它们改变每个木块的运动，却不改变质心的运动。`,
  ),
  generate(rng) {
    const c = rng.cycle(acmCases);
    const M = c.m1 + c.m2;
    const a = (c.F1 - c.F2) / M;
    const second =
      c.F2 > 0
        ? t(` and a force of $${c.F2}\\ \\mathrm{N}$ pulls block B to the left`, `，同时一个 $${c.F2}\\ \\mathrm{N}$ 的力向左拉木块 B`)
        : t("", "");
    return quantityProblem({
      prompt: t(
        `Block A ($${c.m1}\\ \\mathrm{kg}$) and block B ($${c.m2}\\ \\mathrm{kg}$) lie on frictionless ice, joined by a spring. A force of $${c.F1}\\ \\mathrm{N}$ pulls block A to the right${second.en}. At one instant the spring is stretched and pulls on each block with $${c.Fs}\\ \\mathrm{N}$. Find the size of the acceleration of the centre of mass of the two blocks.`,
        `木块 A（$${c.m1}\\ \\mathrm{kg}$）和木块 B（$${c.m2}\\ \\mathrm{kg}$）放在光滑冰面上，用弹簧相连。一个 $${c.F1}\\ \\mathrm{N}$ 的力向右拉木块 A${second["zh-CN"]}。某一时刻弹簧处于伸长状态，对每个木块的拉力为 $${c.Fs}\\ \\mathrm{N}$。求两个木块质心加速度的大小。`,
      ),
      answer: fq(a),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq((c.F1 - c.F2 + c.Fs) / M),
          why: t(
            "The spring's forces are internal: they cancel in pairs and do not move the centre of mass.",
            "弹簧的力是内力：它们成对抵消，不影响质心的运动。",
          ),
        },
        {
          value: fq((c.F1 - c.Fs) / c.m1),
          why: t(
            "That is the acceleration of block A alone; the centre of mass responds to the external forces on the whole mass.",
            "那是木块 A 单独的加速度；质心对整个质量所受的外力作出响应。",
          ),
        },
        {
          value: fq(c.F1 / c.m1),
          why: t(
            "Divide by the total mass of both blocks, and leave out only the internal forces.",
            "要除以两个木块的总质量，只略去内力。",
          ),
        },
        ...maybe(
          c.F2 > 0 ? (c.F1 + c.F2) / M : 0,
          t("The two external forces point opposite ways: subtract them.", "两个外力方向相反：要相减。"),
        ),
      ],
      solution: withCheck(
        t(
          `The spring's pulls are internal and cancel. The net external force is $${c.F2 > 0 ? `${c.F1} - ${c.F2} = ${c.F1 - c.F2}` : c.F1}\\ \\mathrm{N}$, so $a_{cm} = \\frac{F_{ext}}{M} = \\frac{${c.F1 - c.F2}}{${M}} = ${qty(fq(a), "m/s^2")}$.`,
          `弹簧的拉力是内力，相互抵消。合外力为 $${c.F2 > 0 ? `${c.F1} - ${c.F2} = ${c.F1 - c.F2}` : c.F1}\\ \\mathrm{N}$，所以 $a_{cm} = \\frac{F_{外}}{M} = \\frac{${c.F1 - c.F2}}{${M}} = ${qty(fq(a), "m/s^2")}$。`,
        ),
        t(
          `Block A accelerates at $\\frac{${c.F1} - ${c.Fs}}{${c.m1}} = ${show(fq((c.F1 - c.Fs) / c.m1))}$ and block B at $\\frac{${c.Fs}${c.F2 > 0 ? ` - ${c.F2}` : ""}}{${c.m2}} = ${show(fq((c.Fs - c.F2) / c.m2))}\\ \\mathrm{m/s^2}$; weighted by mass, $\\frac{${c.m1} \\times ${show(fq((c.F1 - c.Fs) / c.m1))} + ${c.m2} \\times ${show(fq((c.Fs - c.F2) / c.m2))}}{${M}} = ${show(fq(a))}$. ✓`,
          `木块 A 的加速度为 $\\frac{${c.F1} - ${c.Fs}}{${c.m1}} = ${show(fq((c.F1 - c.Fs) / c.m1))}$，木块 B 为 $\\frac{${c.Fs}${c.F2 > 0 ? ` - ${c.F2}` : ""}}{${c.m2}} = ${show(fq((c.Fs - c.F2) / c.m2))}\\ \\mathrm{m/s^2}$；按质量加权，$\\frac{${c.m1} \\times ${show(fq((c.F1 - c.Fs) / c.m1))} + ${c.m2} \\times ${show(fq((c.Fs - c.F2) / c.m2))}}{${M}} = ${show(fq(a))}$。✓`,
        ),
      ),
    });
  },
};

/** shellFigure draws a shell that bursts at the top of its path, one piece falling straight down or flying back along the path, the other landing beyond. */
const shellFigure = (R: number, x2: number, back: boolean) => {
  const k = 290 / Math.max(x2, R);
  const [x0, y0, H] = [20, 140, 95];
  const X = (x: number) => x0 + x * k;
  const curve = (from: number, to: number, apex: number, half: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 24; i++) {
      const x = from + ((to - from) * i) / 24;
      pts.push(`${r2(X(x))} ${r2(y0 - H * (1 - ((x - apex) / half) ** 2))}`);
    }
    return `M${pts.join(" L")}`;
  };
  const top: Point = [X(R / 2), y0 - H];
  const backPts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const x = (R / 2) * (1 - u);
    backPts.push(`${r2(X(x))} ${r2(y0 - H * (1 - u * u) + 10 * Math.sin(Math.PI * u))}`);
  }
  const body = [
    `<path d="M10 ${y0} H330" stroke-width="1"/>`,
    `<path d="${curve(0, R / 2, R / 2, R / 2)}" stroke-width="1.5"/>`,
    `<path d="${curve(R / 2, R, R / 2, R / 2)}" stroke-width="1" stroke-dasharray="4 3"/>`,
    `<path d="${curve(R / 2, x2, R / 2, x2 - R / 2)}" stroke-width="1.5"/>`,
    back
      ? `<path d="M${backPts.join(" L")}" stroke-width="1.5" stroke-dasharray="1 3"/>`
      : `<path d="M${r2(top[0])} ${r2(top[1])} V${y0}" stroke-width="1.5" stroke-dasharray="1 3"/>`,
    `<circle cx="${r2(top[0])}" cy="${r2(top[1])}" r="5" fill="currentColor" stroke="none"/>`,
    back ? label(X(R / 4) + 14, y0 - H * 0.75 + 22, "1") : label(top[0] - 10, y0 - 20, "1"),
    label(X(x2) - 4, y0 - 24, "2"),
    label(X(R), y0 + 16, "C"),
    `<circle cx="${r2(X(R))}" cy="${y0}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(X(0), y0 + 16, "O"),
  ].join("");
  return fig(
    svg(340, 170, body),
    `A shell fired from O bursts at the top of its path into two pieces: piece 1 ${back ? "flies back along the path to O" : "falls straight down"}, and piece 2 lands beyond C, the landing point of the centre of mass, where the unburst shell would have landed.`,
    `从 O 点射出的炮弹在最高点炸成两块：碎片 1 ${back ? "沿原路飞回 O 点" : "竖直落下"}，碎片 2 落在 C 点之外；C 点是质心的落点，也就是炮弹不爆炸时的落点。`,
  );
};

const shellCases: readonly { readonly v0: number; readonly th: number; readonly f: number; readonly back: boolean }[] = [
  { v0: 20, th: 45, f: 0.5, back: false },
  { v0: 30, th: 30, f: 0.4, back: false },
  { v0: 25, th: 60, f: 0.6, back: true },
  { v0: 40, th: 45, f: 0.25, back: false },
  { v0: 15, th: 40, f: 0.5, back: true },
  { v0: 35, th: 50, f: 0.3, back: false },
  { v0: 50, th: 30, f: 0.2, back: true },
  { v0: 18, th: 55, f: 0.7, back: false },
  { v0: 22, th: 35, f: 0.45, back: true },
  { v0: 28, th: 45, f: 0.6, back: false },
  { v0: 45, th: 25, f: 0.35, back: true },
  { v0: 32, th: 65, f: 0.5, back: false },
];

const shellKP: KnowledgePointDef = {
  id: "where-the-pieces-of-a-shell-land",
  title: t("Where the pieces of a burst shell land", "炸开的炮弹碎片落在哪里"),
  explanation: t(
    `When a shell bursts in flight, the forces of the explosion are internal. The only external force is still gravity, so the centre of mass of the pieces carries on along the parabola the shell would have followed, and lands where the shell would have landed, at the range $R = \\frac{v_0^2\\sin 2\\theta}{g}$.

If the pieces land at the same time, their centre of mass is on the ground then too:
$$MR = m_1x_1 + m_2x_2 \\quad\\Rightarrow\\quad x_2 = \\frac{MR - m_1x_1}{m_2}.$$
If the burst is at the top, a piece that falls straight down lands at $\\frac{R}{2}$, and a piece that flies straight back lands at the launch point.

> **Watch out.** This works only while both pieces are in the air under gravity alone, and here they land together; the heavier the piece left behind, the farther the other must go.`,
    `炮弹在空中炸开时，爆炸力是内力。外力仍然只有重力，所以碎片的质心沿炮弹本来的抛物线继续运动，并落在炮弹本来的落点，即射程 $R = \\frac{v_0^2\\sin 2\\theta}{g}$ 处。

若碎片同时落地，那时它们的质心也在地面上：
$$MR = m_1x_1 + m_2x_2 \\quad\\Rightarrow\\quad x_2 = \\frac{MR - m_1x_1}{m_2}。$$
若在最高点炸开，竖直落下的碎片落在 $\\frac{R}{2}$ 处，沿原路飞回的碎片落在发射点。

> **注意。** 这只在两块碎片都只受重力、在空中运动时才成立，而这里它们同时落地；留在后面的碎片越重，另一块就得飞得越远。`,
  ),
  generate(rng) {
    const c = rng.cycle(shellCases);
    const R = (c.v0 ** 2 * Math.sin(deg(2 * c.th))) / G;
    const x1 = c.back ? 0 : R / 2;
    const x2 = (R - c.f * x1) / (1 - c.f);
    const what = c.back
      ? t("flies straight back along the path and lands at the gun", "沿原路飞回，落在炮口处")
      : t("falls straight down from rest", "从静止竖直落下");
    const pct = Math.round(c.f * 100);
    return {
      ...quantityProblem({
        prompt: t(
          `A shell is fired at $${c.v0}\\ \\mathrm{m/s}$ at $${c.th}^\\circ$ above level ground. At the top of its path it bursts into two pieces; one, with $${pct}\\%$ of the mass, ${what.en}. How far from the gun does the other piece land? In the figure, C marks the centre of mass of the pieces when they land. Ignore air resistance. ${takeG.en}`,
          `炮弹以 $${c.v0}\\ \\mathrm{m/s}$、仰角 $${c.th}^\\circ$ 从水平地面射出。它在最高点炸成两块；其中质量占 $${pct}\\%$ 的一块${what["zh-CN"]}。另一块落在离炮多远处？图中 C 标出碎片落地时的质心。不计空气阻力。${takeG["zh-CN"]}`,
        ),
        answer: fq(x2),
        unit: "m",
        mistakes: [
          {
            value: fq(R),
            why: t("That is where the centre of mass lands; the other piece lands beyond it.", "那是质心的落点；另一块落在它之外。"),
          },
          ...maybe(
            (R - x1 * 0.5) / 0.5,
            t("The pieces are not equal: weight their landing points by their masses.", "两块碎片质量不相等：要按质量对落点加权。"),
          ),
          ...maybe(
            R / (1 - c.f),
            t(
              "The first piece does not land at the gun's own position unless it flies back; include $m_1x_1$.",
              "第一块碎片只有飞回时才落在炮口处；要计入 $m_1x_1$。",
            ),
          ),
          ...maybe(
            c.f * R + (1 - c.f) * x1,
            t("Solve $MR = m_1x_1 + m_2x_2$ for $x_2$: divide by $m_2$.", "由 $MR = m_1x_1 + m_2x_2$ 解出 $x_2$：要除以 $m_2$。"),
          ),
        ],
        solution: withCheck(
          t(
            `$R = \\frac{v_0^2\\sin 2\\theta}{g} = \\frac{${c.v0}^2 \\sin ${2 * c.th}^\\circ}{9.8} = ${show(fq(R))}\\ \\mathrm{m}$. The first piece lands at $x_1 = ${c.back ? "0" : `\\frac{R}{2} = ${show(fq(x1))}\\ \\mathrm{m}`}$, at the same time as the second.\n\n$x_2 = \\frac{MR - m_1x_1}{m_2} = \\frac{${show(fq(R))} - ${c.f} \\times ${show(fq(x1))}}{${show(fq(1 - c.f))}} \\approx ${qty(fq(x2), "m")}$.`,
            `$R = \\frac{v_0^2\\sin 2\\theta}{g} = \\frac{${c.v0}^2 \\sin ${2 * c.th}^\\circ}{9.8} = ${show(fq(R))}\\ \\mathrm{m}$。第一块落在 $x_1 = ${c.back ? "0" : `\\frac{R}{2} = ${show(fq(x1))}\\ \\mathrm{m}`}$ 处，与第二块同时落地。\n\n$x_2 = \\frac{MR - m_1x_1}{m_2} = \\frac{${show(fq(R))} - ${c.f} \\times ${show(fq(x1))}}{${show(fq(1 - c.f))}} \\approx ${qty(fq(x2), "m")}$。`,
          ),
          t(
            `The centre of mass of the pieces, $${c.f} \\times ${show(fq(x1))} + ${show(fq(1 - c.f))} \\times ${show(fq(x2))} \\approx ${show(fq(c.f * x1 + (1 - c.f) * x2))}\\ \\mathrm{m}$, is at the range $R$. ✓`,
            `碎片的质心位于 $${c.f} \\times ${show(fq(x1))} + ${show(fq(1 - c.f))} \\times ${show(fq(x2))} \\approx ${show(fq(c.f * x1 + (1 - c.f) * x2))}\\ \\mathrm{m}$，正是射程 $R$。✓`,
          ),
        ),
      }),
      figure: shellFigure(R, x2, c.back),
    };
  },
};

/** motionOfTheCentreOfMass is the topic of the velocity and acceleration of the centre of mass of a system and of pieces that fly apart. */
export const motionOfTheCentreOfMass: TopicDef = {
  id: "motion-of-the-centre-of-mass",
  title: t("Motion of the Centre of Mass", "质心的运动"),
  summary: t(
    "Find the velocity of the centre of mass from $\\sum m_iv_i/M$, its acceleration from the external forces alone, and where the pieces of a burst shell land.",
    "由 $\\sum m_iv_i/M$ 求质心的速度，只由外力求质心的加速度，并求炸开的炮弹碎片落在哪里。",
  ),
  strand: "mechanics",
  prerequisites: ["centre-of-mass", "explosions-and-recoil", "angled-launch"],
  encompasses: [{ topic: "centre-of-mass", weight: 0.2 }],
  intro: t(
    `A diver tumbles through the air, arms and legs flailing, yet one point of the diver follows a perfect parabola: the centre of mass. Internal forces can rearrange a system, but only external forces can move its centre of mass.

In this lesson we find how the centre of mass of a system moves.`,
    `跳水运动员在空中翻滚，手脚乱舞，但有一个点始终沿着完美的抛物线运动：质心。内力可以改变系统内部的布局，只有外力才能改变质心的运动。

这节课研究系统的质心怎样运动。`,
  ),
  knowledgePoints: [vcmKP, acmKP, shellKP],
};

// Systems with mass flow

const beltCases: readonly { readonly rate: number; readonly perMin: boolean; readonly v: number }[] = [
  { rate: 50, perMin: false, v: 2 },
  { rate: 20, perMin: false, v: 1.5 },
  { rate: 1200, perMin: true, v: 3 },
  { rate: 8, perMin: false, v: 0.75 },
  { rate: 300, perMin: true, v: 1.2 },
  { rate: 120, perMin: false, v: 2.5 },
  { rate: 2.5, perMin: false, v: 4 },
  { rate: 900, perMin: true, v: 0.8 },
  { rate: 35, perMin: false, v: 1.8 },
  { rate: 4800, perMin: true, v: 2 },
  { rate: 15, perMin: false, v: 6 },
  { rate: 600, perMin: true, v: 5 },
];

const rateText = (c: { readonly rate: number; readonly perMin: boolean }) =>
  c.perMin
    ? t(`$${c.rate}\\ \\mathrm{kg}$ per minute`, `每分钟 $${c.rate}\\ \\mathrm{kg}$`)
    : t(`$${c.rate}\\ \\mathrm{kg/s}$`, `$${c.rate}\\ \\mathrm{kg/s}$`);

const beltForce: KnowledgePointDef = {
  id: "force-to-keep-a-conveyor-moving",
  title: t("The force to keep a conveyor moving", "使传送带保持运动所需的力"),
  explanation: t(
    `Gravel dropped straight down onto a moving belt arrives with no horizontal speed and must be brought up to the belt's speed $v$. In a time $dt$ a mass $dm$ gains momentum $v\\,dm$, so the belt must push it with
$$F = \\frac{dp}{dt} = v\\frac{dm}{dt}.$$
To keep the belt at steady speed, the motor must supply this extra force. Convert the mass rate to $\\mathrm{kg/s}$ first.

> **Watch out.** The force is not the weight of the gravel: weight acts downwards and is held up by the belt's frame. Nor is the gravel accelerated from $0$ to $v$ at a "half" rate: $F = v\\frac{dm}{dt}$ exactly.`,
    `竖直落到运动传送带上的砂石到达时没有水平速度，必须被加速到传送带的速度 $v$。在时间 $dt$ 内，质量 $dm$ 获得动量 $v\\,dm$，所以传送带必须对它施加
$$F = \\frac{dp}{dt} = v\\frac{dm}{dt}$$
的力。要让传送带保持匀速，电动机必须额外提供这个力。先把质量流率换算成 $\\mathrm{kg/s}$。

> **注意。** 这个力不是砂石的重力：重力竖直向下，由传送带的支架承担。也不要把它当作以"一半"的速率从 $0$ 加速到 $v$：$F = v\\frac{dm}{dt}$ 是精确的。`,
  ),
  generate(rng) {
    const c = rng.cycle(beltCases);
    const mu = c.perMin ? c.rate / 60 : c.rate;
    const F = mu * c.v;
    const rt = rateText(c);
    return quantityProblem({
      prompt: t(
        `Gravel falls straight down onto a horizontal conveyor belt at ${rt.en}. The belt moves at a steady $${c.v}\\ \\mathrm{m/s}$. What extra horizontal force must the motor exert on the belt to keep its speed steady?`,
        `砂石以${rt["zh-CN"]}的速率竖直落到水平传送带上，传送带以 $${c.v}\\ \\mathrm{m/s}$ 匀速运动。电动机必须对传送带额外施加多大的水平力才能保持其速度不变？`,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(F / 2),
          why: t(
            "$F = v\\frac{dm}{dt}$ is the whole rate of change of momentum; there is no factor $\\frac{1}{2}$ in the force.",
            "$F = v\\frac{dm}{dt}$ 就是动量的全部变化率；力里没有 $\\frac{1}{2}$ 这个因子。",
          ),
        },
        {
          value: fq(mu * G),
          why: t(
            "That is the weight of gravel arriving each second, a vertical force; the belt must give it horizontal momentum.",
            "那是每秒落下的砂石的重力，是竖直方向的力；传送带要给砂石的是水平动量。",
          ),
        },
        {
          value: fq(mu * c.v ** 2),
          why: t(
            "$\\frac{dm}{dt}v^2$ is a power, in watts; the force is $\\frac{dm}{dt}v$.",
            "$\\frac{dm}{dt}v^2$ 是功率，单位是瓦；力是 $\\frac{dm}{dt}v$。",
          ),
        },
        ...maybe(c.perMin ? c.rate * c.v : 0, t("Convert the mass rate to kilograms per second first.", "先把质量流率换算成千克每秒。")),
      ],
      solution: withCheck(
        t(
          `${c.perMin ? `$\\frac{dm}{dt} = \\frac{${c.rate}}{60} = ${show(fq(mu))}\\ \\mathrm{kg/s}$. ` : ""}$F = v\\frac{dm}{dt} = ${c.v} \\times ${show(fq(mu))} = ${qty(fq(F), "N")}$.`,
          `${c.perMin ? `$\\frac{dm}{dt} = \\frac{${c.rate}}{60} = ${show(fq(mu))}\\ \\mathrm{kg/s}$。` : ""}$F = v\\frac{dm}{dt} = ${c.v} \\times ${show(fq(mu))} = ${qty(fq(F), "N")}$。`,
        ),
        t(
          `In one second, $${show(fq(mu))}\\ \\mathrm{kg}$ gains $${show(fq(mu))} \\times ${c.v} = ${show(fq(F))}\\ \\mathrm{kg \\cdot m/s}$ of momentum: an impulse of $${show(fq(F))}\\ \\mathrm{N \\cdot s}$ each second. ✓`,
          `每秒有 $${show(fq(mu))}\\ \\mathrm{kg}$ 砂石获得 $${show(fq(mu))} \\times ${c.v} = ${show(fq(F))}\\ \\mathrm{kg \\cdot m/s}$ 的动量：每秒冲量为 $${show(fq(F))}\\ \\mathrm{N \\cdot s}$。✓`,
        ),
      ),
    });
  },
};

const beltPowerCases: readonly { readonly rate: number; readonly perMin: boolean; readonly v: number; readonly heat: boolean }[] = [
  { rate: 40, perMin: false, v: 2, heat: false },
  { rate: 25, perMin: false, v: 3, heat: true },
  { rate: 1800, perMin: true, v: 1.5, heat: false },
  { rate: 12, perMin: false, v: 5, heat: true },
  { rate: 600, perMin: true, v: 2.4, heat: false },
  { rate: 90, perMin: false, v: 1.2, heat: true },
  { rate: 6, perMin: false, v: 8, heat: false },
  { rate: 2400, perMin: true, v: 0.9, heat: true },
  { rate: 75, perMin: false, v: 2.2, heat: false },
  { rate: 3, perMin: false, v: 10, heat: true },
  { rate: 360, perMin: true, v: 4, heat: false },
  { rate: 150, perMin: false, v: 0.6, heat: true },
];

const beltPower: KnowledgePointDef = {
  id: "power-to-load-a-conveyor",
  title: t("The power to load a conveyor", "装料传送带所需的功率"),
  explanation: t(
    `The extra force $F = v\\frac{dm}{dt}$ acts on a belt moving at $v$, so the motor supplies extra power
$$P = Fv = v^2\\frac{dm}{dt}.$$
But the gravel gains kinetic energy only at the rate $\\frac{d}{dt}\\left(\\frac{1}{2}mv^2\\right) = \\frac{1}{2}v^2\\frac{dm}{dt}$. The other half is turned into heat by friction while each piece slides on the belt before it catches up, whatever the friction coefficient.

> **Watch out.** The motor's power is twice the rate at which the gravel gains kinetic energy; the difference, $\\frac{1}{2}v^2\\frac{dm}{dt}$, is lost as heat.`,
    `额外的力 $F = v\\frac{dm}{dt}$ 作用在以速度 $v$ 运动的传送带上，所以电动机额外提供的功率为
$$P = Fv = v^2\\frac{dm}{dt}。$$
但砂石获得动能的速率只有 $\\frac{d}{dt}\\left(\\frac{1}{2}mv^2\\right) = \\frac{1}{2}v^2\\frac{dm}{dt}$。另一半在每块砂石赶上传送带之前于带上滑动时，被摩擦转化为内能，与摩擦因数无关。

> **注意。** 电动机的功率是砂石动能增加速率的两倍；两者之差 $\\frac{1}{2}v^2\\frac{dm}{dt}$ 以热的形式损失。`,
  ),
  generate(rng) {
    const c = rng.cycle(beltPowerCases);
    const mu = c.perMin ? c.rate / 60 : c.rate;
    const P = mu * c.v ** 2;
    const ans = c.heat ? P / 2 : P;
    const rt = rateText(c);
    const ask = c.heat
      ? t(
          "At what rate is energy turned into heat as the gravel slides on the belt before moving with it?",
          "砂石在随传送带一起运动之前于带上滑动，能量以多大的速率转化为内能？",
        )
      : t(
          "What extra power must the motor supply to keep the belt's speed steady?",
          "电动机必须额外提供多大的功率才能使传送带速度保持不变？",
        );
    return quantityProblem({
      prompt: t(
        `Gravel falls straight down onto a horizontal conveyor belt at ${rt.en}; the belt moves at a steady $${c.v}\\ \\mathrm{m/s}$. ${ask.en}`,
        `砂石以${rt["zh-CN"]}的速率竖直落到水平传送带上，传送带以 $${c.v}\\ \\mathrm{m/s}$ 匀速运动。${ask["zh-CN"]}`,
      ),
      answer: fq(ans),
      unit: "W",
      mistakes: [
        c.heat
          ? {
              value: fq(P),
              why: t(
                "That is the motor's whole extra power; half of it becomes kinetic energy of the gravel.",
                "那是电动机额外提供的全部功率；其中一半成为砂石的动能。",
              ),
            }
          : {
              value: fq(P / 2),
              why: t(
                "That is only the rate the gravel gains kinetic energy; as much again is lost to friction while it slides.",
                "那只是砂石动能增加的速率；砂石滑动时还有同样多的能量因摩擦损失。",
              ),
            },
        {
          value: fq(mu * c.v),
          why: t(
            "$v\\frac{dm}{dt}$ is the force; the power is that force times the speed.",
            "$v\\frac{dm}{dt}$ 是力；功率是这个力乘以速度。",
          ),
        },
        ...maybe(
          c.perMin ? (c.heat ? (c.rate * c.v ** 2) / 2 : c.rate * c.v ** 2) : 0,
          t("Convert the mass rate to kilograms per second first.", "先把质量流率换算成千克每秒。"),
        ),
      ],
      solution: withCheck(
        t(
          `${c.perMin ? `$\\frac{dm}{dt} = \\frac{${c.rate}}{60} = ${show(fq(mu))}\\ \\mathrm{kg/s}$. ` : ""}The motor supplies $P = v^2\\frac{dm}{dt} = ${c.v}^2 \\times ${show(fq(mu))} = ${show(fq(P))}\\ \\mathrm{W}$${c.heat ? `, of which the gravel gains kinetic energy at $\\frac{1}{2}v^2\\frac{dm}{dt} = ${show(fq(P / 2))}\\ \\mathrm{W}$. The rest, $${qty(fq(ans), "W")}$, becomes heat.` : `, so $P = ${qty(fq(ans), "W")}$.`}`,
          `${c.perMin ? `$\\frac{dm}{dt} = \\frac{${c.rate}}{60} = ${show(fq(mu))}\\ \\mathrm{kg/s}$。` : ""}电动机提供 $P = v^2\\frac{dm}{dt} = ${c.v}^2 \\times ${show(fq(mu))} = ${show(fq(P))}\\ \\mathrm{W}$${c.heat ? `，其中砂石动能增加的速率为 $\\frac{1}{2}v^2\\frac{dm}{dt} = ${show(fq(P / 2))}\\ \\mathrm{W}$。其余 $${qty(fq(ans), "W")}$ 转化为内能。` : `，所以 $P = ${qty(fq(ans), "W")}$。`}`,
        ),
        t(
          `The force is $v\\frac{dm}{dt} = ${show(fq(mu * c.v))}\\ \\mathrm{N}$, and $Fv = ${show(fq(mu * c.v))} \\times ${c.v} = ${show(fq(P))}\\ \\mathrm{W}$, split equally between kinetic energy and heat. ✓`,
          `力为 $v\\frac{dm}{dt} = ${show(fq(mu * c.v))}\\ \\mathrm{N}$，$Fv = ${show(fq(mu * c.v))} \\times ${c.v} = ${show(fq(P))}\\ \\mathrm{W}$，动能和内能各占一半。✓`,
        ),
      ),
    });
  },
};

const cartCases: readonly { readonly m0: number; readonly v0: number; readonly mu: number; readonly T: number; readonly leak: boolean }[] =
  [
    { m0: 2000, v0: 3, mu: 20, T: 50, leak: false },
    { m0: 500, v0: 4, mu: 2, T: 60, leak: true },
    { m0: 1200, v0: 5, mu: 15, T: 40, leak: false },
    { m0: 8000, v0: 2, mu: 100, T: 30, leak: false },
    { m0: 300, v0: 6, mu: 1.5, T: 100, leak: true },
    { m0: 1500, v0: 2.5, mu: 10, T: 75, leak: false },
    { m0: 4000, v0: 1.5, mu: 50, T: 40, leak: false },
    { m0: 900, v0: 3.5, mu: 5, T: 80, leak: true },
    { m0: 2500, v0: 4, mu: 25, T: 20, leak: false },
    { m0: 600, v0: 2, mu: 4, T: 50, leak: false },
    { m0: 10000, v0: 1.2, mu: 40, T: 90, leak: true },
    { m0: 3000, v0: 6, mu: 60, T: 25, leak: false },
  ];

const cartKP: KnowledgePointDef = {
  id: "cart-gaining-or-losing-mass",
  title: t("A cart gaining or losing mass", "质量增加或减少的车厢"),
  explanation: t(
    `An open wagon coasts on a level frictionless track while grain pours in from straight above. The grain brings no horizontal momentum, and no horizontal external force acts, so the horizontal momentum of wagon plus grain stays the same:
$$m_0v_0 = (m_0 + \\mu t)v \\quad\\Rightarrow\\quad v = \\frac{m_0v_0}{m_0 + \\mu t},$$
where $\\mu = \\frac{dm}{dt}$. The wagon slows because it must share its momentum with the new mass.

If instead sand leaks out through a hole in the floor, each grain leaves with the wagon's own speed, taking its own momentum with it: the wagon's speed does not change.

> **Watch out.** Losing mass does not speed the wagon up: a leak through the floor pushes on nothing. Only mass thrown backwards relative to the wagon, as by a rocket, speeds it up.`,
    `一节敞口车厢在水平光滑轨道上滑行，粮食从正上方落入车中。粮食没有水平动量，水平方向也不受外力，所以车厢与粮食的水平总动量不变：
$$m_0v_0 = (m_0 + \\mu t)v \\quad\\Rightarrow\\quad v = \\frac{m_0v_0}{m_0 + \\mu t}，$$
其中 $\\mu = \\frac{dm}{dt}$。车厢变慢，是因为它要与新加入的质量分享动量。

如果改为沙子从车底的孔漏出，每粒沙子离开时都带着车厢自身的速度和自己的那份动量：车厢的速度不变。

> **注意。** 质量减少并不会使车厢加速：从车底漏出的沙子没有推任何东西。只有相对车厢向后抛出的质量（如火箭）才能使它加速。`,
  ),
  generate(rng) {
    const c = rng.cycle(cartCases);
    const added = c.mu * c.T;
    const v = c.leak ? c.v0 : (c.m0 * c.v0) / (c.m0 + added);
    return quantityProblem({
      prompt: c.leak
        ? t(
            `An open wagon of total mass $${c.m0}\\ \\mathrm{kg}$, loaded with sand, coasts at $${c.v0}\\ \\mathrm{m/s}$ on a level frictionless track. Sand leaks out through a hole in its floor at $${c.mu}\\ \\mathrm{kg/s}$. Find the wagon's speed after $${c.T}\\ \\mathrm{s}$.`,
            `一节装沙的敞口车厢总质量为 $${c.m0}\\ \\mathrm{kg}$，在水平光滑轨道上以 $${c.v0}\\ \\mathrm{m/s}$ 滑行。沙子以 $${c.mu}\\ \\mathrm{kg/s}$ 的速率从车底的孔漏出。求 $${c.T}\\ \\mathrm{s}$ 后车厢的速率。`,
          )
        : t(
            `An open wagon of mass $${c.m0}\\ \\mathrm{kg}$ coasts at $${c.v0}\\ \\mathrm{m/s}$ on a level frictionless track. Grain pours into it from straight above at $${c.mu}\\ \\mathrm{kg/s}$. Find the wagon's speed after $${c.T}\\ \\mathrm{s}$.`,
            `一节质量为 $${c.m0}\\ \\mathrm{kg}$ 的敞口车厢在水平光滑轨道上以 $${c.v0}\\ \\mathrm{m/s}$ 滑行。粮食以 $${c.mu}\\ \\mathrm{kg/s}$ 的速率从正上方落入车中。求 $${c.T}\\ \\mathrm{s}$ 后车厢的速率。`,
          ),
      answer: fq(v),
      unit: "m/s",
      mistakes: c.leak
        ? [
            {
              value: fq((c.m0 * c.v0) / (c.m0 - added)),
              why: t(
                "The leaking sand carries its own momentum away at the wagon's speed; it pushes nothing, so the wagon does not speed up.",
                "漏出的沙子以车厢的速度带走了自己的动量；它没有推任何东西，所以车厢不会加速。",
              ),
            },
            {
              value: fq((c.m0 * c.v0) / (c.m0 + added)),
              why: t(
                "Mass is leaving, not arriving, and it leaves at the wagon's speed: the speed stays the same.",
                "质量是离开而不是加入，而且以车厢的速度离开：速率保持不变。",
              ),
            },
          ]
        : [
            {
              value: fq(c.v0),
              why: t(
                "The grain arrives with no horizontal momentum and must be brought up to speed: the wagon slows.",
                "粮食到达时没有水平动量，需要被带到车厢的速度：车厢会变慢。",
              ),
            },
            {
              value: fq((c.m0 * c.v0) / (c.m0 - added)),
              why: t("The mass grows: divide by $m_0 + \\mu t$.", "质量在增加：要除以 $m_0 + \\mu t$。"),
            },
            ...maybe(
              c.v0 * (1 - added / c.m0),
              t(
                "Momentum is conserved, so $v$ goes as $\\frac{1}{m}$; it does not fall in proportion to the mass added.",
                "动量守恒，所以 $v$ 与 $\\frac{1}{m}$ 成正比；它并不按加入的质量成比例减小。",
              ),
            ),
          ],
      solution: withCheck(
        c.leak
          ? t(
              `Each grain of sand leaves with the wagon's velocity, so it takes away exactly its own share of momentum and exerts no horizontal force on the wagon. The speed stays $${qty(fq(v), "m/s")}$.`,
              `每粒沙子离开时都具有车厢的速度，只带走自己那份动量，对车厢没有水平作用力。速率保持 $${qty(fq(v), "m/s")}$。`,
            )
          : t(
              `After $${c.T}\\ \\mathrm{s}$ the wagon holds $${c.mu} \\times ${c.T} = ${show(fq(added))}\\ \\mathrm{kg}$ of grain. Horizontal momentum is conserved: $v = \\frac{m_0v_0}{m_0 + \\mu t} = \\frac{${c.m0} \\times ${c.v0}}{${c.m0} + ${show(fq(added))}} \\approx ${qty(fq(v), "m/s")}$.`,
              `$${c.T}\\ \\mathrm{s}$ 后车厢中有 $${c.mu} \\times ${c.T} = ${show(fq(added))}\\ \\mathrm{kg}$ 粮食。水平动量守恒：$v = \\frac{m_0v_0}{m_0 + \\mu t} = \\frac{${c.m0} \\times ${c.v0}}{${c.m0} + ${show(fq(added))}} \\approx ${qty(fq(v), "m/s")}$。`,
            ),
        c.leak
          ? t(
              `Wagon and sand together: momentum $${c.m0} \\times ${c.v0}$ is kept, and every part still moves at $${c.v0}\\ \\mathrm{m/s}$ horizontally. ✓`,
              `把车厢和沙子作为整体：动量 $${c.m0} \\times ${c.v0}$ 不变，每一部分在水平方向上仍以 $${c.v0}\\ \\mathrm{m/s}$ 运动。✓`,
            )
          : t(
              `$${show(fq(c.m0 + added))} \\times ${show(fq(v))} \\approx ${show(fq(c.m0 * c.v0))}\\ \\mathrm{kg \\cdot m/s}$, the momentum at the start. ✓`,
              `$${show(fq(c.m0 + added))} \\times ${show(fq(v))} \\approx ${show(fq(c.m0 * c.v0))}\\ \\mathrm{kg \\cdot m/s}$，等于开始时的动量。✓`,
            ),
      ),
    });
  },
};

/** systemsWithMassFlow is the topic of conveyors and carts whose mass changes, by $F = v\,dm/dt$ and conservation of momentum. */
export const systemsWithMassFlow: TopicDef = {
  id: "systems-with-mass-flow",
  title: t("Conveyors and Other Systems with Mass Flow", "传送带及其他质量流动的系统"),
  summary: t(
    "Find the force $v\\,dm/dt$ and the power $v^2\\,dm/dt$ needed to load a conveyor, where half the power becomes heat, and the speed of a cart that gains or loses mass.",
    "求装料传送带所需的力 $v\\,dm/dt$ 和功率 $v^2\\,dm/dt$（其中一半变为内能），以及质量增加或减少的车厢的速率。",
  ),
  strand: "mechanics",
  prerequisites: ["impulse-by-integration", "power", "conservation-of-momentum"],
  encompasses: [{ topic: "impulse-by-integration", weight: 0.2 }],
  intro: t(
    `Newton wrote his second law as $F = \\frac{dp}{dt}$, and the difference from $F = ma$ shows when mass is added or lost. A conveyor loading a ship, a wagon under a grain chute, a snowplough: each must keep bringing new mass up to speed.

In this lesson we apply $F = \\frac{dp}{dt}$ to systems whose mass changes.`,
    `牛顿把第二定律写成 $F = \\frac{dp}{dt}$；当质量增加或减少时，它与 $F = ma$ 的区别就显现出来。给船装货的传送带、粮食漏斗下的车厢、扫雪车：它们都要不断把新加入的质量带到自己的速度。

这节课把 $F = \\frac{dp}{dt}$ 用于质量变化的系统。`,
  ),
  knowledgePoints: [beltForce, beltPower, cartKP],
};

// Rotation with varying angular acceleration

const thetaCases: readonly { readonly th: Poly; readonly T: number }[] = [
  {
    th: [
      [2, 3],
      [1, 1],
    ],
    T: 2,
  },
  {
    th: [
      [0.5, 3],
      [4, 2],
    ],
    T: 3,
  },
  {
    th: [
      [3, 2],
      [5, 1],
    ],
    T: 4,
  },
  { th: [[0.1, 4]], T: 3 },
  {
    th: [
      [-1, 3],
      [12, 2],
    ],
    T: 2,
  },
  {
    th: [
      [1.5, 2],
      [-2, 1],
    ],
    T: 5,
  },
  {
    th: [
      [0.2, 3],
      [6, 1],
    ],
    T: 5,
  },
  { th: [[4, 2]], T: 1.5 },
  {
    th: [
      [-0.5, 3],
      [9, 2],
      [2, 1],
    ],
    T: 4,
  },
  {
    th: [
      [1, 3],
      [-3, 2],
      [10, 1],
    ],
    T: 2,
  },
  {
    th: [
      [0.25, 4],
      [1, 1],
    ],
    T: 2,
  },
  {
    th: [
      [6, 1],
      [0.8, 3],
    ],
    T: 2.5,
  },
];

const omegaKP: KnowledgePointDef = {
  id: "angular-velocity-from-an-angle-function",
  title: t("Angular velocity from the angle turned", "由转过的角度求角速度"),
  explanation: t(
    `Rotation has the same calculus as motion along a line, with $\\theta$, $\\omega$ and $\\alpha$ in place of $x$, $v$ and $a$:
$$\\omega = \\frac{d\\theta}{dt}, \\qquad \\alpha = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}.$$
Given the angle turned, $\\theta(t)$ in radians, differentiate it and substitute the time to find the angular velocity at that instant, in $\\mathrm{rad/s}$.

> **Watch out.** $\\frac{\\theta}{t}$ is the average angular velocity since $t = 0$, not the value at that instant. The equations of uniform angular acceleration hold only when $\\alpha$ is constant.`,
    `转动与直线运动有相同的微积分关系，只是用 $\\theta$、$\\omega$、$\\alpha$ 代替 $x$、$v$、$a$：
$$\\omega = \\frac{d\\theta}{dt}，\\qquad \\alpha = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}。$$
已知转过的角度 $\\theta(t)$（以弧度为单位），对它求导并代入时间，就得到该时刻的角速度，单位为 $\\mathrm{rad/s}$。

> **注意。** $\\frac{\\theta}{t}$ 是从 $t = 0$ 起的平均角速度，不是该时刻的值。匀变速转动的公式只在 $\\alpha$ 恒定时成立。`,
  ),
  generate(rng) {
    const c = rng.cycle(thetaCases);
    const d = dpoly(c.th);
    const w = at(d, c.T);
    return quantityProblem({
      prompt: t(
        `A turntable starts turning at $t = 0$, and the angle it has turned is $\\theta = ${poly(c.th)}$, with $\\theta$ in radians and $t$ in seconds. Find its angular velocity at $t = ${c.T}\\ \\mathrm{s}$.`,
        `转台在 $t = 0$ 开始转动，转过的角度为 $\\theta = ${poly(c.th)}$（$\\theta$ 以弧度为单位，$t$ 以秒为单位）。求它在 $t = ${c.T}\\ \\mathrm{s}$ 时的角速度。`,
      ),
      answer: fq(w),
      unit: "rad/s",
      mistakes: [
        ...maybe(
          at(c.th, c.T) / c.T,
          t(
            "$\\frac{\\theta}{t}$ is the average since the start; differentiate for the value at that instant.",
            "$\\frac{\\theta}{t}$ 是从开始起的平均值；要求导才得到该时刻的值。",
          ),
        ),
        ...maybe(
          at(c.th, c.T),
          t("That is the angle turned; the angular velocity is its derivative.", "那是转过的角度；角速度是它的导数。"),
        ),
        ...maybe(
          at(dpoly(d), c.T),
          t("That is the angular acceleration, the second derivative; differentiate once.", "那是角加速度，即二阶导数；只需求一次导数。"),
        ),
      ],
      solution: withCheck(
        t(
          `$\\omega = \\frac{d\\theta}{dt} = ${poly(d)}$. At $t = ${c.T}$: $\\omega = ${qty(fq(w), "rad/s")}$.`,
          `$\\omega = \\frac{d\\theta}{dt} = ${poly(d)}$。在 $t = ${c.T}$ 时：$\\omega = ${qty(fq(w), "rad/s")}$。`,
        ),
        t(
          `From $t = ${c.T}$ to $${c.T + 0.001}\\ \\mathrm{s}$ the table turns $${show(fq((at(c.th, c.T + 0.001) - at(c.th, c.T)) * 1000))}\\ \\mathrm{mrad}$, a rate of about $${show(fq((at(c.th, c.T + 0.001) - at(c.th, c.T)) * 1000), 3)}\\ \\mathrm{rad/s}$. ✓`,
          `从 $t = ${c.T}$ 到 $${c.T + 0.001}\\ \\mathrm{s}$，转台转过 $${show(fq((at(c.th, c.T + 0.001) - at(c.th, c.T)) * 1000))}\\ \\mathrm{mrad}$，转动速率约为 $${show(fq((at(c.th, c.T + 0.001) - at(c.th, c.T)) * 1000), 3)}\\ \\mathrm{rad/s}$。✓`,
        ),
      ),
    });
  },
};

const alphaCases: readonly { readonly w: Poly; readonly T: number; readonly r: number }[] = [
  {
    w: [
      [3, 2],
      [2, 1],
    ],
    T: 2,
    r: 0,
  },
  {
    w: [
      [0.5, 3],
      [10, 0],
    ],
    T: 2,
    r: 0.3,
  },
  {
    w: [
      [4, 1],
      [-0.2, 2],
    ],
    T: 5,
    r: 0,
  },
  { w: [[1, 3]], T: 1.5, r: 0.5 },
  {
    w: [
      [2, 2],
      [-1, 1],
      [3, 0],
    ],
    T: 3,
    r: 0,
  },
  { w: [[6, 1]], T: 4, r: 0.2 },
  { w: [[0.1, 4]], T: 2, r: 0 },
  {
    w: [
      [-0.5, 2],
      [8, 1],
    ],
    T: 3,
    r: 0.4,
  },
  {
    w: [
      [1.5, 2],
      [4, 1],
    ],
    T: 1,
    r: 0,
  },
  {
    w: [
      [0.3, 3],
      [-2, 1],
      [20, 0],
    ],
    T: 4,
    r: 0.25,
  },
  {
    w: [
      [5, 1],
      [0.4, 3],
    ],
    T: 2,
    r: 0,
  },
  {
    w: [
      [2, 3],
      [-6, 2],
    ],
    T: 3,
    r: 0.15,
  },
];

const alphaKP: KnowledgePointDef = {
  id: "angular-acceleration-from-an-angular-velocity-function",
  title: t("Angular acceleration from the angular velocity", "由角速度求角加速度"),
  explanation: t(
    `The angular acceleration is the rate of change of angular velocity, $\\alpha = \\frac{d\\omega}{dt}$, in $\\mathrm{rad/s^2}$. A point at distance $r$ from the axis then has tangential acceleration
$$a_t = r\\alpha,$$
along its circle, just as its speed is $v = r\\omega$. Differentiate $\\omega(t)$, substitute the time, and multiply by $r$ if the point's acceleration along its path is wanted.

> **Watch out.** $\\frac{\\omega}{t}$ is an average, and only from rest; differentiate instead. And $r\\alpha$ is only the tangential part: the point also has $r\\omega^2$ towards the axis.`,
    `角加速度是角速度的变化率 $\\alpha = \\frac{d\\omega}{dt}$，单位为 $\\mathrm{rad/s^2}$。距转轴 $r$ 处的点沿其圆周的切向加速度为
$$a_t = r\\alpha，$$
正如它的速率为 $v = r\\omega$。对 $\\omega(t)$ 求导、代入时间；若要求该点沿轨迹的加速度，再乘以 $r$。

> **注意。** $\\frac{\\omega}{t}$ 是平均值，而且只在从静止开始时成立；要求导。$r\\alpha$ 只是切向部分：该点还有指向转轴的 $r\\omega^2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(alphaCases);
    const d = dpoly(c.w);
    const al = at(d, c.T);
    const w = at(c.w, c.T);
    const ans = c.r > 0 ? al * c.r : al;
    return quantityProblem({
      prompt:
        c.r > 0
          ? t(
              `The angular velocity of a wheel is $\\omega = ${poly(c.w)}$, with $\\omega$ in $\\mathrm{rad/s}$ and $t$ in seconds. Find the tangential acceleration of a point on its rim, $${c.r}\\ \\mathrm{m}$ from the axis, at $t = ${c.T}\\ \\mathrm{s}$.`,
              `轮子的角速度为 $\\omega = ${poly(c.w)}$（$\\omega$ 以 $\\mathrm{rad/s}$ 为单位，$t$ 以秒为单位）。求轮缘上距转轴 $${c.r}\\ \\mathrm{m}$ 的一点在 $t = ${c.T}\\ \\mathrm{s}$ 时的切向加速度。`,
            )
          : t(
              `The angular velocity of a wheel is $\\omega = ${poly(c.w)}$, with $\\omega$ in $\\mathrm{rad/s}$ and $t$ in seconds. Find its angular acceleration at $t = ${c.T}\\ \\mathrm{s}$.`,
              `轮子的角速度为 $\\omega = ${poly(c.w)}$（$\\omega$ 以 $\\mathrm{rad/s}$ 为单位，$t$ 以秒为单位）。求它在 $t = ${c.T}\\ \\mathrm{s}$ 时的角加速度。`,
            ),
      answer: fq(ans),
      unit: c.r > 0 ? "m/s^2" : "rad/s^2",
      mistakes: [
        ...maybe(
          (w / c.T) * (c.r || 1),
          t(
            "$\\frac{\\omega}{t}$ is an average from the start; differentiate for the value at that instant.",
            "$\\frac{\\omega}{t}$ 是从开始起的平均值；要求导才得到该时刻的值。",
          ),
        ),
        ...maybe(
          w * (c.r || 1),
          t(
            "That uses the angular velocity itself; the angular acceleration is its derivative.",
            "那用的是角速度本身；角加速度是它的导数。",
          ),
        ),
        ...maybe(
          c.r > 0 ? w ** 2 * c.r : 0,
          t(
            "$r\\omega^2$ is the centripetal acceleration, towards the axis; along the rim it is $r\\alpha$.",
            "$r\\omega^2$ 是指向转轴的向心加速度；沿轮缘方向的是 $r\\alpha$。",
          ),
        ),
        ...maybe(c.r > 0 ? al / c.r : 0, t("Multiply by $r$: $a_t = r\\alpha$.", "要乘以 $r$：$a_t = r\\alpha$。")),
      ],
      solution: withCheck(
        t(
          `$\\alpha = \\frac{d\\omega}{dt} = ${poly(d)}$. At $t = ${c.T}$: $\\alpha = ${c.r > 0 ? `${show(fq(al))}\\ \\mathrm{rad/s^2}$, so $a_t = r\\alpha = ${c.r} \\times ${show(fq(al))} = ${qty(fq(ans), "m/s^2")}$.` : `${qty(fq(al), "rad/s^2")}$.`}`,
          `$\\alpha = \\frac{d\\omega}{dt} = ${poly(d)}$。在 $t = ${c.T}$ 时：$\\alpha = ${c.r > 0 ? `${show(fq(al))}\\ \\mathrm{rad/s^2}$，所以 $a_t = r\\alpha = ${c.r} \\times ${show(fq(al))} = ${qty(fq(ans), "m/s^2")}$。` : `${qty(fq(al), "rad/s^2")}$。`}`,
        ),
        t(
          `Over the next millisecond $\\omega$ changes by $${show(fq((at(c.w, c.T + 0.001) - w) * 1000))}\\ \\mathrm{mrad/s}$, a rate of about $${show(fq((at(c.w, c.T + 0.001) - w) * 1000), 3)}\\ \\mathrm{rad/s^2}$. ✓`,
          `此后一毫秒内 $\\omega$ 变化 $${show(fq((at(c.w, c.T + 0.001) - w) * 1000))}\\ \\mathrm{mrad/s}$，变化率约为 $${show(fq((at(c.w, c.T + 0.001) - w) * 1000), 3)}\\ \\mathrm{rad/s^2}$。✓`,
        ),
      ),
    });
  },
};

const turnCases: readonly { readonly w: Poly; readonly T: number }[] = [
  { w: [[2, 1]], T: 10 },
  { w: [[0.5, 2]], T: 6 },
  {
    w: [
      [3, 1],
      [5, 0],
    ],
    T: 8,
  },
  { w: [[0.2, 3]], T: 5 },
  {
    w: [
      [-0.3, 2],
      [6, 1],
    ],
    T: 10,
  },
  {
    w: [
      [1.5, 2],
      [2, 0],
    ],
    T: 4,
  },
  {
    w: [
      [12, 0],
      [-0.5, 1],
    ],
    T: 20,
  },
  {
    w: [
      [0.1, 3],
      [1, 1],
    ],
    T: 6,
  },
  { w: [[4, 1]], T: 7 },
  {
    w: [
      [0.6, 2],
      [-1, 1],
    ],
    T: 9,
  },
  {
    w: [
      [20, 0],
      [-2, 1],
    ],
    T: 8,
  },
  { w: [[0.05, 4]], T: 4 },
];

const turnsKP: KnowledgePointDef = {
  id: "turns-made-with-a-varying-angular-velocity",
  title: t("Turns made with a varying angular velocity", "角速度变化时转过的圈数"),
  explanation: t(
    `The angle turned is the integral of the angular velocity:
$$\\Delta\\theta = \\int_0^T \\omega\\,dt,$$
the area under the $\\omega$–$t$ graph, in radians. One revolution is $2\\pi\\ \\mathrm{rad}$, so the number of turns is $N = \\frac{\\Delta\\theta}{2\\pi}$.

> **Watch out.** Do not multiply the final angular velocity by the time, and do not use $\\frac{\\omega_0 + \\omega}{2}t$ unless $\\omega$ changes at a steady rate. Divide radians by $2\\pi$, not by $360$, to get turns.`,
    `转过的角度是角速度的积分：
$$\\Delta\\theta = \\int_0^T \\omega\\,dt，$$
即 $\\omega$–$t$ 图线下的面积，单位为弧度。一圈是 $2\\pi\\ \\mathrm{rad}$，所以圈数为 $N = \\frac{\\Delta\\theta}{2\\pi}$。

> **注意。** 不要用末角速度乘以时间；除非 $\\omega$ 均匀变化，也不要用 $\\frac{\\omega_0 + \\omega}{2}t$。把弧度换成圈数要除以 $2\\pi$，而不是 $360$。`,
  ),
  generate(rng) {
    const c = rng.cycle(turnCases);
    const th = at(ipoly(c.w), c.T);
    const N = th / (2 * Math.PI);
    const wT = at(c.w, c.T);
    const w0 = at(c.w, 0);
    return quantityProblem({
      prompt: t(
        `The angular velocity of a drill is $\\omega = ${poly(c.w)}$, with $\\omega$ in $\\mathrm{rad/s}$ and $t$ in seconds. How many revolutions does it make from $t = 0$ to $t = ${c.T}\\ \\mathrm{s}$?`,
        `钻头的角速度为 $\\omega = ${poly(c.w)}$（$\\omega$ 以 $\\mathrm{rad/s}$ 为单位，$t$ 以秒为单位）。从 $t = 0$ 到 $t = ${c.T}\\ \\mathrm{s}$ 它转了多少圈？`,
      ),
      answer: fq(N),
      unit: "",
      mistakes: [
        ...maybe(
          th,
          t("That is the angle in radians; divide by $2\\pi$ for revolutions.", "那是以弧度为单位的角度；要除以 $2\\pi$ 才是圈数。"),
        ),
        ...maybe(
          (wT * c.T) / (2 * Math.PI),
          t(
            "The angular velocity changes: integrate instead of multiplying the final value by the time.",
            "角速度在变化：要积分，而不是用末值乘以时间。",
          ),
        ),
        ...maybe(
          (((w0 + wT) / 2) * c.T) / (2 * Math.PI),
          t(
            "$\\frac{\\omega_0 + \\omega}{2}t$ holds only when $\\omega$ changes at a steady rate; integrate.",
            "$\\frac{\\omega_0 + \\omega}{2}t$ 只在 $\\omega$ 均匀变化时成立；要积分。",
          ),
        ),
        ...maybe(th / 360, t("Radians, not degrees: one revolution is $2\\pi$.", "这是弧度而不是度：一圈是 $2\\pi$。")),
      ],
      solution: withCheck(
        t(
          `$\\Delta\\theta = \\int_0^{${c.T}} (${poly(c.w)})\\,dt = ${show(fq(th))}\\ \\mathrm{rad}$, so $N = \\frac{${show(fq(th))}}{2\\pi} \\approx ${show(fq(N))}$ revolutions.`,
          `$\\Delta\\theta = \\int_0^{${c.T}} (${poly(c.w)})\\,dt = ${show(fq(th))}\\ \\mathrm{rad}$，所以 $N = \\frac{${show(fq(th))}}{2\\pi} \\approx ${show(fq(N))}$ 圈。`,
        ),
        t(
          `The angular velocity runs from $${show(fq(w0))}$ to $${show(fq(wT))}\\ \\mathrm{rad/s}$; the average, $\\frac{${show(fq(th))}}{${c.T}} = ${show(fq(th / c.T))}\\ \\mathrm{rad/s}$, lies ${Math.abs(th / c.T - (w0 + wT) / 2) < 1e-9 ? "exactly halfway, since $\\omega$ is linear in $t$" : "between them"}. ✓`,
          `角速度从 $${show(fq(w0))}$ 变到 $${show(fq(wT))}\\ \\mathrm{rad/s}$；平均值 $\\frac{${show(fq(th))}}{${c.T}} = ${show(fq(th / c.T))}\\ \\mathrm{rad/s}$ ${Math.abs(th / c.T - (w0 + wT) / 2) < 1e-9 ? "恰好在正中间，因为 $\\omega$ 是 $t$ 的一次函数" : "介于两者之间"}。✓`,
        ),
      ),
    });
  },
};

/** rotationWithVaryingAngularAcceleration is the topic of angular velocity, angular acceleration and angle turned found by differentiating and integrating functions of time. */
export const rotationWithVaryingAngularAcceleration: TopicDef = {
  id: "rotation-with-varying-angular-acceleration",
  title: t("Rotation with Varying Angular Acceleration", "角加速度变化的转动"),
  summary: t(
    "Differentiate $\\theta(t)$ for the angular velocity and $\\omega(t)$ for the angular and tangential accelerations, and integrate $\\omega(t)$ for the turns made.",
    "对 $\\theta(t)$ 求导得角速度，对 $\\omega(t)$ 求导得角加速度和切向加速度，对 $\\omega(t)$ 积分得转过的圈数。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-kinematics", "calculus-kinematics"],
  encompasses: [{ topic: "rotational-kinematics", weight: 0.3 }],
  intro: t(
    `A motor spinning up does not gain speed at a steady rate: it pulls hard at first and then levels off. The equations of uniform angular acceleration no longer apply, but the calculus of linear motion carries over word for word, with angles in place of distances.

In this lesson we differentiate and integrate rotations.`,
    `正在启动的电动机并不是均匀地加快的：起初加速很猛，之后逐渐平稳。匀变速转动的公式不再适用，但直线运动的微积分关系可以逐字搬过来，只是用角度代替距离。

这节课对转动求导和积分。`,
  ),
  knowledgePoints: [omegaKP, alphaKP, turnsKP],
};

// Work and power of a torque

const flyCases: readonly { readonly I: number; readonly tau: number; readonly N: number }[] = [
  { I: 2, tau: 5, N: 10 },
  { I: 0.5, tau: 1.2, N: 4 },
  { I: 8, tau: 20, N: 25 },
  { I: 0.12, tau: 0.3, N: 6 },
  { I: 3.5, tau: 14, N: 2 },
  { I: 15, tau: 40, N: 50 },
  { I: 0.8, tau: 2.5, N: 12 },
  { I: 1.2, tau: 6, N: 3 },
  { I: 25, tau: 100, N: 8 },
  { I: 0.05, tau: 0.08, N: 20 },
  { I: 6, tau: 9, N: 15 },
  { I: 0.3, tau: 0.75, N: 1.5 },
];

const steadyTorqueWork: KnowledgePointDef = {
  id: "work-done-by-a-steady-torque",
  title: t("Work done by a steady torque", "恒定力矩做的功"),
  explanation: t(
    `A force $F$ at the rim of a wheel of radius $r$ that turns through $\\theta$ moves its point of action a distance $r\\theta$, doing work $Fr\\theta$. With $\\tau = Fr$, a steady torque does work
$$W = \\tau\\theta,$$
with $\\theta$ in radians. By the work–energy theorem for rotation, the work goes into rotational kinetic energy: $\\tau\\theta = \\frac{1}{2}I\\omega^2 - \\frac{1}{2}I\\omega_0^2$.

> **Watch out.** Turn revolutions into radians, $\\theta = 2\\pi N$, before multiplying by the torque; and remember the $\\frac{1}{2}$ in the kinetic energy.`,
    `作用在半径为 $r$ 的轮缘上的力 $F$，在轮子转过 $\\theta$ 时使作用点移动 $r\\theta$，做功 $Fr\\theta$。由 $\\tau = Fr$，恒定力矩做的功为
$$W = \\tau\\theta，$$
$\\theta$ 以弧度为单位。由转动的动能定理，这些功转化为转动动能：$\\tau\\theta = \\frac{1}{2}I\\omega^2 - \\frac{1}{2}I\\omega_0^2$。

> **注意。** 与力矩相乘之前，先把圈数换成弧度，$\\theta = 2\\pi N$；也别忘了动能中的 $\\frac{1}{2}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(flyCases);
    const th = 2 * Math.PI * c.N;
    const W = c.tau * th;
    const w = Math.sqrt((2 * W) / c.I);
    return quantityProblem({
      prompt: t(
        `A motor turns a flywheel, moment of inertia $${c.I}\\ \\mathrm{kg \\cdot m^2}$, from rest with a steady torque of $${c.tau}\\ \\mathrm{N \\cdot m}$. Ignoring friction, find the flywheel's angular velocity after $${c.N}$ revolutions.`,
        `电动机以 $${c.tau}\\ \\mathrm{N \\cdot m}$ 的恒定力矩使转动惯量为 $${c.I}\\ \\mathrm{kg \\cdot m^2}$ 的飞轮从静止开始转动。不计摩擦，求飞轮转过 $${c.N}$ 圈后的角速度。`,
      ),
      answer: fq(w),
      unit: "rad/s",
      mistakes: [
        {
          value: fq(Math.sqrt((2 * c.tau * c.N) / c.I)),
          why: t("Turn revolutions into radians: $\\theta = 2\\pi N$.", "把圈数换成弧度：$\\theta = 2\\pi N$。"),
        },
        {
          value: fq(Math.sqrt(W / c.I)),
          why: t(
            "The kinetic energy is $\\frac{1}{2}I\\omega^2$: $\\omega = \\sqrt{\\frac{2W}{I}}$.",
            "动能是 $\\frac{1}{2}I\\omega^2$：$\\omega = \\sqrt{\\frac{2W}{I}}$。",
          ),
        },
        {
          value: fq(W / c.I),
          why: t("Work equals $\\frac{1}{2}I\\omega^2$, so take the square root.", "功等于 $\\frac{1}{2}I\\omega^2$，所以要开平方。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\theta = 2\\pi \\times ${c.N} = ${show(fq(th))}\\ \\mathrm{rad}$, so $W = \\tau\\theta = ${c.tau} \\times ${show(fq(th))} = ${show(fq(W))}\\ \\mathrm{J}$. Then $\\frac{1}{2}I\\omega^2 = W$ gives $\\omega = \\sqrt{\\frac{2 \\times ${show(fq(W))}}{${c.I}}} \\approx ${qty(fq(w), "rad/s")}$.`,
          `$\\theta = 2\\pi \\times ${c.N} = ${show(fq(th))}\\ \\mathrm{rad}$，所以 $W = \\tau\\theta = ${c.tau} \\times ${show(fq(th))} = ${show(fq(W))}\\ \\mathrm{J}$。由 $\\frac{1}{2}I\\omega^2 = W$ 得 $\\omega = \\sqrt{\\frac{2 \\times ${show(fq(W))}}{${c.I}}} \\approx ${qty(fq(w), "rad/s")}$。`,
        ),
        t(
          `By kinematics: $\\alpha = \\frac{\\tau}{I} = ${show(fq(c.tau / c.I))}\\ \\mathrm{rad/s^2}$ and $\\omega = \\sqrt{2\\alpha\\theta} = ${show(fq(Math.sqrt(2 * (c.tau / c.I) * th)))}\\ \\mathrm{rad/s}$. ✓`,
          `用运动学验算：$\\alpha = \\frac{\\tau}{I} = ${show(fq(c.tau / c.I))}\\ \\mathrm{rad/s^2}$，$\\omega = \\sqrt{2\\alpha\\theta} = ${show(fq(Math.sqrt(2 * (c.tau / c.I) * th)))}\\ \\mathrm{rad/s}$。✓`,
        ),
      ),
    });
  },
};

const varTorqueCases: readonly { readonly tau: Poly; readonly Th: number }[] = [
  { tau: [[2, 1]], Th: 3 },
  {
    tau: [
      [5, 0],
      [-0.5, 1],
    ],
    Th: 6,
  },
  { tau: [[0.3, 2]], Th: 4 },
  { tau: [[4, 0.5]], Th: 9 },
  {
    tau: [
      [1, 1],
      [0.2, 2],
    ],
    Th: 5,
  },
  {
    tau: [
      [12, 0],
      [-0.1, 2],
    ],
    Th: 10,
  },
  { tau: [[0.5, 3]], Th: 2 },
  {
    tau: [
      [3, 1],
      [1, 0],
    ],
    Th: 4,
  },
  {
    tau: [
      [6, 0.5],
      [2, 0],
    ],
    Th: 4,
  },
  {
    tau: [
      [0.05, 3],
      [1.5, 1],
    ],
    Th: 6,
  },
  {
    tau: [
      [8, 0],
      [-0.4, 2],
    ],
    Th: 3,
  },
  {
    tau: [
      [0.6, 2],
      [-1, 1],
    ],
    Th: 5,
  },
];

const varTorqueWork: KnowledgePointDef = {
  id: "work-done-by-a-varying-torque",
  title: t("Work done by a varying torque", "变力矩做的功"),
  explanation: t(
    `When the torque changes as the body turns, add up $\\tau\\,d\\theta$ over each small turn:
$$W = \\int_{\\theta_1}^{\\theta_2} \\tau(\\theta)\\,d\\theta,$$
the area under the $\\tau$–$\\theta$ graph. It is the rotational form of $W = \\int F\\,dx$, and it equals the change in rotational kinetic energy when no other torque acts.

> **Watch out.** Do not multiply the final torque by the angle: that is right only when the torque is steady. The average of the first and last torques works only when $\\tau$ is linear in $\\theta$.`,
    `当力矩随转动而变化时，把每一小段转动的 $\\tau\\,d\\theta$ 加起来：
$$W = \\int_{\\theta_1}^{\\theta_2} \\tau(\\theta)\\,d\\theta，$$
即 $\\tau$–$\\theta$ 图线下的面积。它是 $W = \\int F\\,dx$ 的转动形式；没有其他力矩作用时，它等于转动动能的变化。

> **注意。** 不要用末力矩乘以角度：只有力矩恒定时这才正确。只有当 $\\tau$ 是 $\\theta$ 的一次函数时，才能用首末力矩的平均值。`,
  ),
  generate(rng) {
    const c = rng.cycle(varTorqueCases);
    const W = at(ipoly(c.tau), c.Th);
    const t1 = at(c.tau, c.Th);
    const t0 = at(c.tau, 0);
    return quantityProblem({
      prompt: t(
        `A spring-loaded hinge exerts a torque $\\tau = ${poly(c.tau, "\\theta")}$ on a door, with $\\tau$ in $\\mathrm{N \\cdot m}$ and $\\theta$ in radians. Find the work the torque does as the door turns from $\\theta = 0$ to $\\theta = ${c.Th}\\ \\mathrm{rad}$.`,
        `弹簧铰链对门施加的力矩为 $\\tau = ${poly(c.tau, "\\theta")}$（$\\tau$ 以 $\\mathrm{N \\cdot m}$ 为单位，$\\theta$ 以弧度为单位）。求门从 $\\theta = 0$ 转到 $\\theta = ${c.Th}\\ \\mathrm{rad}$ 的过程中力矩做的功。`,
      ),
      answer: fq(W),
      unit: "J",
      mistakes: [
        ...maybe(
          t1 * c.Th,
          t(
            "The torque changes: integrate it instead of multiplying the final torque by the angle.",
            "力矩在变化：要积分，而不是用末力矩乘以角度。",
          ),
        ),
        ...maybe(
          ((t0 + t1) / 2) * c.Th,
          t(
            "The average of the first and last torques works only for a linear torque; integrate.",
            "首末力矩的平均值只适用于一次函数的力矩；要积分。",
          ),
        ),
        ...maybe(
          t0 * c.Th,
          t("The torque at the start does not last: integrate over the whole turn.", "开始时的力矩并不保持不变：要对整个转动过程积分。"),
        ),
        ...maybe(Math.max(0, at(dpoly(c.tau), c.Th)), t("Integrate the torque, do not differentiate it.", "要对力矩积分，而不是求导。")),
      ],
      solution: withCheck(
        t(
          `$W = \\int_0^{${c.Th}} (${poly(c.tau, "\\theta")})\\,d\\theta = ${qty(fq(W), "J")}$.`,
          `$W = \\int_0^{${c.Th}} (${poly(c.tau, "\\theta")})\\,d\\theta = ${qty(fq(W), "J")}$。`,
        ),
        t(
          `The torque runs from $${show(fq(t0))}$ to $${show(fq(t1))}\\ \\mathrm{N \\cdot m}$, and the average torque $\\frac{W}{\\theta} = ${show(fq(W / c.Th))}\\ \\mathrm{N \\cdot m}$ lies between them. ✓`,
          `力矩从 $${show(fq(t0))}$ 变到 $${show(fq(t1))}\\ \\mathrm{N \\cdot m}$，平均力矩 $\\frac{W}{\\theta} = ${show(fq(W / c.Th))}\\ \\mathrm{N \\cdot m}$ 介于两者之间。✓`,
        ),
      ),
    });
  },
};

const powerCases: readonly { readonly tau: number; readonly rpm: number; readonly ask: "P" | "tau" }[] = [
  { tau: 200, rpm: 3000, ask: "P" },
  { tau: 15, rpm: 1500, ask: "tau" },
  { tau: 350, rpm: 2400, ask: "P" },
  { tau: 0.8, rpm: 6000, ask: "tau" },
  { tau: 45, rpm: 900, ask: "P" },
  { tau: 1200, rpm: 600, ask: "tau" },
  { tau: 2.5, rpm: 12000, ask: "P" },
  { tau: 90, rpm: 1800, ask: "tau" },
  { tau: 500, rpm: 120, ask: "P" },
  { tau: 4, rpm: 2800, ask: "tau" },
  { tau: 60, rpm: 4500, ask: "P" },
  { tau: 250, rpm: 75, ask: "tau" },
];

const torquePower: KnowledgePointDef = {
  id: "power-delivered-by-a-torque",
  title: t("Power delivered by a torque", "力矩的功率"),
  explanation: t(
    `Differentiating $dW = \\tau\\,d\\theta$ with respect to time gives the power of a torque:
$$P = \\tau\\omega,$$
the rotational form of $P = Fv$. Engines and motors are rated by their speed in revolutions per minute, so first turn it into radians per second: $\\omega = \\frac{2\\pi N}{60}$.

> **Watch out.** $\\tau \\times \\mathrm{rpm}$ is not in watts: multiply by $\\frac{2\\pi}{60}$ first.`,
    `把 $dW = \\tau\\,d\\theta$ 对时间求导，得到力矩的功率：
$$P = \\tau\\omega，$$
即 $P = Fv$ 的转动形式。发动机和电动机的转速以每分钟转数标出，所以先把它换成弧度每秒：$\\omega = \\frac{2\\pi N}{60}$。

> **注意。** $\\tau \\times$ 转每分 的单位不是瓦：要先乘以 $\\frac{2\\pi}{60}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(powerCases);
    const w = (2 * Math.PI * c.rpm) / 60;
    const P = c.tau * w;
    if (c.ask === "P") {
      return quantityProblem({
        prompt: t(
          `An engine delivers a torque of $${c.tau}\\ \\mathrm{N \\cdot m}$ to its shaft, which turns at $${c.rpm}$ revolutions per minute. Find the power it delivers.`,
          `发动机对转轴输出 $${c.tau}\\ \\mathrm{N \\cdot m}$ 的力矩，转轴转速为每分钟 $${c.rpm}$ 转。求它输出的功率。`,
        ),
        answer: fq(P),
        unit: "W",
        mistakes: [
          {
            value: fq(c.tau * c.rpm),
            why: t(
              "Turn revolutions per minute into radians per second: $\\omega = \\frac{2\\pi N}{60}$.",
              "把转每分换成弧度每秒：$\\omega = \\frac{2\\pi N}{60}$。",
            ),
          },
          {
            value: fq((c.tau * c.rpm) / 60),
            why: t("Revolutions per second are not radians per second: multiply by $2\\pi$.", "转每秒不是弧度每秒：要乘以 $2\\pi$。"),
          },
          { value: fq(c.tau * 2 * Math.PI * c.rpm), why: t("Divide by $60$: the speed is per minute.", "要除以 $60$：转速是每分钟的。") },
        ],
        solution: withCheck(
          t(
            `$\\omega = \\frac{2\\pi \\times ${c.rpm}}{60} = ${show(fq(w))}\\ \\mathrm{rad/s}$, so $P = \\tau\\omega = ${c.tau} \\times ${show(fq(w))} \\approx ${qty(fq(P), "W")}$.`,
            `$\\omega = \\frac{2\\pi \\times ${c.rpm}}{60} = ${show(fq(w))}\\ \\mathrm{rad/s}$，所以 $P = \\tau\\omega = ${c.tau} \\times ${show(fq(w))} \\approx ${qty(fq(P), "W")}$。`,
          ),
          t(
            `In one second the shaft turns $${show(fq(w))}\\ \\mathrm{rad}$, and the torque does $\\tau\\theta = ${show(fq(P))}\\ \\mathrm{J}$ of work. ✓`,
            `每秒转轴转过 $${show(fq(w))}\\ \\mathrm{rad}$，力矩做功 $\\tau\\theta = ${show(fq(P))}\\ \\mathrm{J}$。✓`,
          ),
        ),
      });
    }
    const Pr = Math.round(P);
    const tau = Pr / w;
    return quantityProblem({
      prompt: t(
        `An electric motor delivers $${Pr}\\ \\mathrm{W}$ while turning at $${c.rpm}$ revolutions per minute. Find the torque on its shaft.`,
        `电动机以每分钟 $${c.rpm}$ 转的转速输出 $${Pr}\\ \\mathrm{W}$ 的功率。求其转轴上的力矩。`,
      ),
      answer: fq(tau),
      unit: "N·m",
      mistakes: [
        {
          value: fq(Pr / c.rpm),
          why: t("Turn revolutions per minute into radians per second before dividing.", "相除之前，先把转每分换成弧度每秒。"),
        },
        {
          value: fq((Pr * 60) / c.rpm),
          why: t("Revolutions per second are not radians per second: divide by $2\\pi$ as well.", "转每秒不是弧度每秒：还要除以 $2\\pi$。"),
        },
        {
          value: fq(Pr * w),
          why: t(
            "$P = \\tau\\omega$, so $\\tau = \\frac{P}{\\omega}$: divide.",
            "$P = \\tau\\omega$，所以 $\\tau = \\frac{P}{\\omega}$：要相除。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\omega = \\frac{2\\pi \\times ${c.rpm}}{60} = ${show(fq(w))}\\ \\mathrm{rad/s}$, so $\\tau = \\frac{P}{\\omega} = \\frac{${Pr}}{${show(fq(w))}} \\approx ${qty(fq(tau), "N·m")}$.`,
          `$\\omega = \\frac{2\\pi \\times ${c.rpm}}{60} = ${show(fq(w))}\\ \\mathrm{rad/s}$，所以 $\\tau = \\frac{P}{\\omega} = \\frac{${Pr}}{${show(fq(w))}} \\approx ${qty(fq(tau), "N·m")}$。`,
        ),
        t(
          `$\\tau\\omega = ${show(fq(tau))} \\times ${show(fq(w))} \\approx ${show(fq(tau * w))}\\ \\mathrm{W}$. ✓`,
          `$\\tau\\omega = ${show(fq(tau))} \\times ${show(fq(w))} \\approx ${show(fq(tau * w))}\\ \\mathrm{W}$。✓`,
        ),
      ),
    });
  },
};

/** workAndPowerOfATorque is the topic of the work $\tau\theta$ and $\int\tau\,d\theta$ done by a torque and its power $\tau\omega$. */
export const workAndPowerOfATorque: TopicDef = {
  id: "work-and-power-of-a-torque",
  title: t("Work and Power of a Torque", "力矩的功和功率"),
  summary: t(
    "Find the work $\\tau\\theta$ of a steady torque and $\\int\\tau\\,d\\theta$ of a varying one, and the power $\\tau\\omega$ of an engine or motor.",
    "求恒定力矩的功 $\\tau\\theta$ 和变力矩的功 $\\int\\tau\\,d\\theta$，以及发动机或电动机的功率 $\\tau\\omega$。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-kinetic-energy", "work-by-a-variable-force"],
  encompasses: [{ topic: "rotational-kinetic-energy", weight: 0.2 }],
  intro: t(
    `A car's engine is described by two numbers: its torque, how hard it twists the shaft, and its power, how fast it does work. They are linked by the shaft's speed, just as force and power are linked by speed in a straight line.

In this lesson we find the work and power of torques.`,
    `汽车发动机常用两个数来描述：力矩，即它扭转转轴有多大力；功率，即它做功有多快。两者通过转轴的转速联系起来，正如直线运动中力与功率通过速度联系起来。

这节课求力矩的功和功率。`,
  ),
  knowledgePoints: [steadyTorqueWork, varTorqueWork, torquePower],
};

// Pulleys with mass

/** pulleyFigure draws a wheel on a fixed axle with one hanging mass on a rope wound round it, or two masses on a rope over it. */
const pulleyFigure = (two: boolean) => {
  const [cx, cy, r] = [120, 50, 30];
  const body = [
    `<path d="M80 12 H160" stroke-width="2"/>`,
    `<path d="M${cx} 12 V${cy}" stroke-width="1"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${r}"/>`,
    `<circle cx="${cx}" cy="${cy}" r="3" fill="currentColor" stroke="none"/>`,
    label(cx - 12, cy + 18, "M"),
    two
      ? [
          `<path d="M${cx - r} ${cy} V140 M${cx + r} ${cy} V112"/>`,
          `<rect x="${cx - r - 16}" y="140" width="32" height="32"/>`,
          label(cx - r, 161, "m₁"),
          `<rect x="${cx + r - 13}" y="112" width="26" height="26"/>`,
          label(cx + r, 130, "m₂"),
        ].join("")
      : [
          `<path d="M${cx + r} ${cy} V130"/>`,
          `<rect x="${cx + r - 15}" y="130" width="30" height="30"/>`,
          label(cx + r, 150, "m"),
          `<path d="M${cx + r + 26} 134 V164" stroke-width="1"/>`,
          arrowHead(cx + r + 26, 168, 0, 1),
          label(cx + r + 34, 154, "a", "start"),
        ].join(""),
  ].join("");
  return fig(
    svg(240, 182, body),
    two
      ? "A wheel of mass M on a fixed axle, with a rope over it carrying mass m₁ on the left, lower, and the lighter mass m₂ on the right."
      : "A wheel of mass M on a fixed axle, with a rope wound round it and a mass m hanging from the rope, accelerating downwards.",
    two
      ? "质量为 M 的轮子装在固定轴上，绳子跨过它，左侧挂质量 m₁（位置较低），右侧挂较轻的质量 m₂。"
      : "质量为 M 的轮子装在固定轴上，绳子绕在轮上，下端挂着质量为 m 的物体，向下加速。",
  );
};

const shapes: readonly { readonly k: number; readonly en: string; readonly zh: string; readonly I: string }[] = [
  { k: 0.5, en: "a uniform solid disc", zh: "均匀实心圆盘", I: "\\frac{1}{2}Mr^2" },
  { k: 1, en: "a thin hoop with light spokes", zh: "带轻辐条的薄圆环", I: "Mr^2" },
];

const wheelCases: readonly { readonly m: number; readonly M: number; readonly r: number; readonly s: number; readonly ask: "a" | "T" }[] = [
  { m: 2, M: 4, r: 0.2, s: 0, ask: "a" },
  { m: 1, M: 3, r: 0.1, s: 1, ask: "a" },
  { m: 5, M: 6, r: 0.25, s: 0, ask: "T" },
  { m: 0.5, M: 2, r: 0.15, s: 0, ask: "a" },
  { m: 3, M: 3, r: 0.3, s: 1, ask: "T" },
  { m: 4, M: 10, r: 0.4, s: 0, ask: "a" },
  { m: 1.5, M: 1, r: 0.12, s: 1, ask: "a" },
  { m: 6, M: 8, r: 0.5, s: 0, ask: "T" },
  { m: 0.8, M: 1.2, r: 0.08, s: 1, ask: "T" },
  { m: 10, M: 5, r: 0.2, s: 0, ask: "a" },
  { m: 2.5, M: 4, r: 0.35, s: 1, ask: "a" },
  { m: 1, M: 7, r: 0.15, s: 0, ask: "T" },
];

const wheelKP: KnowledgePointDef = {
  id: "mass-hanging-from-a-wheel",
  title: t("A mass hanging from a wheel", "挂在轮上的物体"),
  explanation: t(
    `A rope wound round a wheel of radius $r$ and moment of inertia $I$ carries a hanging mass $m$. Write Newton's second law for each body, with the rope taut and not slipping, $a = r\\alpha$:
$$mg - T = ma, \\qquad Tr = I\\alpha = \\frac{Ia}{r}.$$
Adding $T = \\frac{Ia}{r^2}$ to the first equation gives
$$a = \\frac{mg}{m + I/r^2}.$$
The wheel acts like extra mass $\\frac{I}{r^2}$ to be accelerated: $\\frac{1}{2}M$ for a disc, $M$ for a hoop.

> **Watch out.** The tension is less than $mg$, or the mass would not accelerate; and the wheel's whole mass $M$ counts in full only for a hoop.`,
    `绳子绕在半径为 $r$、转动惯量为 $I$ 的轮上，下端挂着质量为 $m$ 的物体。对每个物体写出牛顿第二定律，绳子拉紧且不打滑，$a = r\\alpha$：
$$mg - T = ma，\\qquad Tr = I\\alpha = \\frac{Ia}{r}。$$
把 $T = \\frac{Ia}{r^2}$ 代入第一式得
$$a = \\frac{mg}{m + I/r^2}。$$
轮子就像需要被加速的额外质量 $\\frac{I}{r^2}$：圆盘为 $\\frac{1}{2}M$，圆环为 $M$。

> **注意。** 张力小于 $mg$，否则物体不会加速；只有对圆环，轮子的全部质量 $M$ 才全额计入。`,
  ),
  generate(rng) {
    const c = rng.cycle(wheelCases);
    const sh = shapes[c.s] ?? shapes[0];
    const k = sh?.k ?? 0.5;
    const extra = k * c.M;
    const a = (c.m * G) / (c.m + extra);
    const T = extra * a;
    const ans = c.ask === "a" ? a : T;
    const unit = c.ask === "a" ? "m/s^2" : "N";
    const aWrong = (c.m * G) / (c.m + c.M);
    return {
      ...quantityProblem({
        prompt: t(
          `A rope is wound round ${sh?.en} of mass $${c.M}\\ \\mathrm{kg}$ and radius $${c.r}\\ \\mathrm{m}$, free to turn on a fixed frictionless axle ($I = ${sh?.I}$). A mass of $${c.m}\\ \\mathrm{kg}$ hangs from the rope and is released. Find ${c.ask === "a" ? "its acceleration" : "the tension in the rope"}. ${takeG.en}`,
          `绳子绕在质量为 $${c.M}\\ \\mathrm{kg}$、半径为 $${c.r}\\ \\mathrm{m}$ 的${sh?.zh}上，它可绕固定的光滑轴自由转动（$I = ${sh?.I}$）。绳下挂一个 $${c.m}\\ \\mathrm{kg}$ 的物体，由静止释放。求${c.ask === "a" ? "物体的加速度" : "绳中的张力"}。${takeG["zh-CN"]}`,
        ),
        answer: fq(ans),
        unit,
        mistakes:
          c.ask === "a"
            ? [
                {
                  value: fq(G),
                  why: t("The rope holds the mass back: the wheel must be spun up as well.", "绳子拉住了物体：还要使轮子转起来。"),
                },
                ...maybe(
                  k === 1 ? 0 : aWrong,
                  t(
                    `The wheel adds $\\frac{I}{r^2} = ${k === 1 ? "M" : "\\frac{1}{2}M"}$, not its whole mass.`,
                    `轮子增加的是 $\\frac{I}{r^2} = ${k === 1 ? "M" : "\\frac{1}{2}M"}$，而不是它的全部质量。`,
                  ),
                ),
                ...maybe(
                  (c.m * G) / extra,
                  t(
                    "The hanging mass must be accelerated too: divide $mg$ by $m + \\frac{I}{r^2}$.",
                    "悬挂的物体也要被加速：要用 $mg$ 除以 $m + \\frac{I}{r^2}$。",
                  ),
                ),
              ]
            : [
                {
                  value: fq(c.m * G),
                  why: t("If the tension were $mg$, the mass would not accelerate.", "如果张力等于 $mg$，物体就不会加速。"),
                },
                ...maybe(
                  k === 1 ? 0 : c.M * aWrong,
                  t(
                    `The wheel adds $\\frac{I}{r^2} = \\frac{1}{2}M$, not its whole mass.`,
                    `轮子增加的是 $\\frac{I}{r^2} = \\frac{1}{2}M$，而不是它的全部质量。`,
                  ),
                ),
                ...maybe(
                  c.m * G + c.m * a,
                  t(
                    "The mass accelerates downwards, so $T = m(g - a)$, less than its weight.",
                    "物体向下加速，所以 $T = m(g - a)$，小于其重力。",
                  ),
                ),
              ],
        solution: withCheck(
          t(
            `$\\frac{I}{r^2} = ${k === 1 ? "M" : "\\frac{1}{2}M"} = ${show(fq(extra))}\\ \\mathrm{kg}$, so $a = \\frac{mg}{m + I/r^2} = \\frac{${c.m} \\times 9.8}{${c.m} + ${show(fq(extra))}} \\approx ${show(fq(a))}\\ \\mathrm{m/s^2}$.${c.ask === "T" ? ` Then $T = \\frac{I}{r^2}a = ${show(fq(extra))} \\times ${show(fq(a))} \\approx ${qty(fq(T), "N")}$.` : ""}`,
            `$\\frac{I}{r^2} = ${k === 1 ? "M" : "\\frac{1}{2}M"} = ${show(fq(extra))}\\ \\mathrm{kg}$，所以 $a = \\frac{mg}{m + I/r^2} = \\frac{${c.m} \\times 9.8}{${c.m} + ${show(fq(extra))}} \\approx ${show(fq(a))}\\ \\mathrm{m/s^2}$。${c.ask === "T" ? `于是 $T = \\frac{I}{r^2}a = ${show(fq(extra))} \\times ${show(fq(a))} \\approx ${qty(fq(T), "N")}$。` : ""}`,
          ),
          t(
            `For the hanging mass, $mg - T = ${show(fq(c.m * G))} - ${show(fq(T))} = ${show(fq(c.m * G - T))}\\ \\mathrm{N}$, and $ma = ${c.m} \\times ${show(fq(a))} = ${show(fq(c.m * a))}\\ \\mathrm{N}$. ✓`,
            `对悬挂物体，$mg - T = ${show(fq(c.m * G))} - ${show(fq(T))} = ${show(fq(c.m * G - T))}\\ \\mathrm{N}$，而 $ma = ${c.m} \\times ${show(fq(a))} = ${show(fq(c.m * a))}\\ \\mathrm{N}$。✓`,
          ),
        ),
      }),
      figure: pulleyFigure(false),
    };
  },
};

const atwoodCases: readonly { readonly m1: number; readonly m2: number; readonly M: number; readonly ask: "a" | "T1" | "T2" }[] = [
  { m1: 3, m2: 2, M: 2, ask: "a" },
  { m1: 5, m2: 1, M: 4, ask: "T1" },
  { m1: 1.5, m2: 1, M: 1, ask: "a" },
  { m1: 4, m2: 3, M: 6, ask: "T2" },
  { m1: 8, m2: 2, M: 2, ask: "a" },
  { m1: 2, m2: 1.2, M: 0.8, ask: "T1" },
  { m1: 6, m2: 5, M: 3, ask: "a" },
  { m1: 0.6, m2: 0.4, M: 0.5, ask: "T2" },
  { m1: 10, m2: 4, M: 8, ask: "a" },
  { m1: 2.5, m2: 0.5, M: 1, ask: "T1" },
  { m1: 7, m2: 3, M: 10, ask: "a" },
  { m1: 3, m2: 1, M: 5, ask: "T2" },
];

const atwoodKP: KnowledgePointDef = {
  id: "atwood-machine-with-a-wheel-of-mass",
  title: t("An Atwood machine whose pulley has mass", "滑轮有质量的阿特伍德机"),
  explanation: t(
    `When a pulley has mass, the tensions on its two sides differ: their difference supplies the torque that spins it up. For masses $m_1 > m_2$ over a uniform disc of mass $M$ and radius $r$:
$$m_1g - T_1 = m_1a, \\qquad T_2 - m_2g = m_2a, \\qquad (T_1 - T_2)r = I\\frac{a}{r}.$$
Adding them, with $I = \\frac{1}{2}Mr^2$,
$$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\frac{1}{2}M}.$$
Then $T_1 = m_1(g - a)$ and $T_2 = m_2(g + a)$.

> **Watch out.** With a heavy pulley the two tensions are not equal; a single tension is right only for a light pulley.`,
    `当滑轮有质量时，两侧绳子的张力不同：它们的差提供了使滑轮转起来的力矩。对跨过质量为 $M$、半径为 $r$ 的均匀圆盘的两个物体 $m_1 > m_2$：
$$m_1g - T_1 = m_1a，\\qquad T_2 - m_2g = m_2a，\\qquad (T_1 - T_2)r = I\\frac{a}{r}。$$
三式相加，并取 $I = \\frac{1}{2}Mr^2$，得
$$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\frac{1}{2}M}。$$
于是 $T_1 = m_1(g - a)$，$T_2 = m_2(g + a)$。

> **注意。** 滑轮有质量时两侧张力不相等；只有轻滑轮才能只用一个张力。`,
  ),
  generate(rng) {
    const c = rng.cycle(atwoodCases);
    const a = ((c.m1 - c.m2) * G) / (c.m1 + c.m2 + c.M / 2);
    const T1 = c.m1 * (G - a);
    const T2 = c.m2 * (G + a);
    const aLight = ((c.m1 - c.m2) * G) / (c.m1 + c.m2);
    const aFull = ((c.m1 - c.m2) * G) / (c.m1 + c.m2 + c.M);
    const ans = c.ask === "a" ? a : c.ask === "T1" ? T1 : T2;
    const ofA = (x: number) => (c.ask === "a" ? x : c.ask === "T1" ? c.m1 * (G - x) : c.m2 * (G + x));
    const which =
      c.ask === "a"
        ? t("the acceleration of the masses", "两物体的加速度")
        : c.ask === "T1"
          ? t(`the tension in the rope holding the $${c.m1}\\ \\mathrm{kg}$ mass`, `拉着 $${c.m1}\\ \\mathrm{kg}$ 物体的绳子中的张力`)
          : t(`the tension in the rope holding the $${c.m2}\\ \\mathrm{kg}$ mass`, `拉着 $${c.m2}\\ \\mathrm{kg}$ 物体的绳子中的张力`);
    return {
      ...quantityProblem({
        prompt: t(
          `Masses of $${c.m1}\\ \\mathrm{kg}$ and $${c.m2}\\ \\mathrm{kg}$ hang from a light rope over a pulley, a uniform disc of mass $${c.M}\\ \\mathrm{kg}$ that turns on a frictionless axle; the rope does not slip. Find ${which.en}. ${takeG.en}`,
          `质量为 $${c.m1}\\ \\mathrm{kg}$ 和 $${c.m2}\\ \\mathrm{kg}$ 的两个物体用轻绳跨过滑轮悬挂，滑轮是质量为 $${c.M}\\ \\mathrm{kg}$ 的均匀圆盘，绕光滑轴转动；绳子不打滑。求${which["zh-CN"]}。${takeG["zh-CN"]}`,
        ),
        answer: fq(ans),
        unit: c.ask === "a" ? "m/s^2" : "N",
        mistakes: [
          {
            value: fq(ofA(aLight)),
            why: t(
              "The pulley has mass: add $\\frac{1}{2}M$ to the masses being accelerated.",
              "滑轮有质量：被加速的质量中要加上 $\\frac{1}{2}M$。",
            ),
          },
          {
            value: fq(ofA(aFull)),
            why: t(
              "A disc adds $\\frac{I}{r^2} = \\frac{1}{2}M$, not its whole mass.",
              "圆盘增加的是 $\\frac{I}{r^2} = \\frac{1}{2}M$，而不是它的全部质量。",
            ),
          },
          ...(c.ask === "a"
            ? maybe(
                (c.m1 * G) / (c.m1 + c.m2 + c.M / 2),
                t(
                  "The weights pull opposite ways round the pulley: use $(m_1 - m_2)g$.",
                  "两个重力绕滑轮的方向相反：要用 $(m_1 - m_2)g$。",
                ),
              )
            : maybe(
                c.ask === "T1" ? c.m1 * G : c.m2 * G,
                t("The mass accelerates, so the tension is not its weight.", "物体在加速，所以张力不等于它的重力。"),
              )),
        ],
        solution: withCheck(
          t(
            `$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\frac{1}{2}M} = \\frac{${show(fq(c.m1 - c.m2))} \\times 9.8}{${show(fq(c.m1 + c.m2 + c.M / 2))}} \\approx ${show(fq(a))}\\ \\mathrm{m/s^2}$.${c.ask === "T1" ? ` $T_1 = m_1(g - a) = ${c.m1} \\times (9.8 - ${show(fq(a))}) \\approx ${qty(fq(T1), "N")}$.` : c.ask === "T2" ? ` $T_2 = m_2(g + a) = ${c.m2} \\times (9.8 + ${show(fq(a))}) \\approx ${qty(fq(T2), "N")}$.` : ""}`,
            `$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\frac{1}{2}M} = \\frac{${show(fq(c.m1 - c.m2))} \\times 9.8}{${show(fq(c.m1 + c.m2 + c.M / 2))}} \\approx ${show(fq(a))}\\ \\mathrm{m/s^2}$。${c.ask === "T1" ? `$T_1 = m_1(g - a) = ${c.m1} \\times (9.8 - ${show(fq(a))}) \\approx ${qty(fq(T1), "N")}$。` : c.ask === "T2" ? `$T_2 = m_2(g + a) = ${c.m2} \\times (9.8 + ${show(fq(a))}) \\approx ${qty(fq(T2), "N")}$。` : ""}`,
          ),
          t(
            `$T_1 \\approx ${show(fq(T1))}\\ \\mathrm{N}$ and $T_2 \\approx ${show(fq(T2))}\\ \\mathrm{N}$; their difference, $${show(fq(T1 - T2))}\\ \\mathrm{N}$, equals $\\frac{1}{2}Ma = ${show(fq((c.M / 2) * a))}\\ \\mathrm{N}$, which spins up the pulley. ✓`,
            `$T_1 \\approx ${show(fq(T1))}\\ \\mathrm{N}$，$T_2 \\approx ${show(fq(T2))}\\ \\mathrm{N}$；两者之差 $${show(fq(T1 - T2))}\\ \\mathrm{N}$ 等于 $\\frac{1}{2}Ma = ${show(fq((c.M / 2) * a))}\\ \\mathrm{N}$，它使滑轮转起来。✓`,
          ),
        ),
      }),
      figure: pulleyFigure(true),
    };
  },
};

const dropCases: readonly { readonly m: number; readonly M: number; readonly h: number; readonly s: number }[] = [
  { m: 2, M: 4, h: 1, s: 0 },
  { m: 1, M: 2, h: 2, s: 1 },
  { m: 0.5, M: 3, h: 0.8, s: 0 },
  { m: 3, M: 1, h: 1.5, s: 1 },
  { m: 5, M: 6, h: 0.5, s: 0 },
  { m: 0.2, M: 0.6, h: 1.2, s: 1 },
  { m: 4, M: 10, h: 2.5, s: 0 },
  { m: 1.5, M: 1.5, h: 3, s: 1 },
  { m: 8, M: 4, h: 0.6, s: 0 },
  { m: 0.4, M: 1, h: 2, s: 0 },
  { m: 2.5, M: 5, h: 1.8, s: 1 },
  { m: 6, M: 2, h: 4, s: 0 },
];

const dropKP: KnowledgePointDef = {
  id: "speed-of-a-mass-unwinding-a-wheel",
  title: t("The speed of a mass unwinding a wheel", "带动轮子转动的下落物体的速率"),
  explanation: t(
    `Energy gives the speed without finding the acceleration. As the hanging mass falls $h$ from rest, the gravitational energy it loses becomes kinetic energy of both the mass and the wheel, with $\\omega = \\frac{v}{r}$:
$$mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2 = \\frac{1}{2}\\left(m + \\frac{I}{r^2}\\right)v^2 \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2mgh}{m + I/r^2}}.$$
The wheel's radius cancels: only its shape and mass matter.

> **Watch out.** $\\sqrt{2gh}$ is the speed of free fall; part of the energy goes into spinning the wheel.`,
    `用能量可以不求加速度而直接求速率。悬挂物体从静止下落 $h$ 时，它减少的重力势能转化为物体和轮子二者的动能，其中 $\\omega = \\frac{v}{r}$：
$$mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2 = \\frac{1}{2}\\left(m + \\frac{I}{r^2}\\right)v^2 \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2mgh}{m + I/r^2}}。$$
轮子的半径被约去：只有它的形状和质量有关。

> **注意。** $\\sqrt{2gh}$ 是自由落体的速率；一部分能量用于使轮子转动。`,
  ),
  generate(rng) {
    const c = rng.cycle(dropCases);
    const sh = shapes[c.s] ?? shapes[0];
    const k = sh?.k ?? 0.5;
    const extra = k * c.M;
    const v = Math.sqrt((2 * c.m * G * c.h) / (c.m + extra));
    return quantityProblem({
      prompt: t(
        `A mass of $${c.m}\\ \\mathrm{kg}$ hangs from a rope wound round ${sh?.en} of mass $${c.M}\\ \\mathrm{kg}$ on a fixed frictionless axle ($I = ${sh?.I}$). It is released from rest. How fast is it moving after falling $${c.h}\\ \\mathrm{m}$? ${takeG.en}`,
        `一个 $${c.m}\\ \\mathrm{kg}$ 的物体挂在绳下，绳子绕在质量为 $${c.M}\\ \\mathrm{kg}$ 的${sh?.zh}上，它装在固定的光滑轴上（$I = ${sh?.I}$）。物体由静止释放。下落 $${c.h}\\ \\mathrm{m}$ 后它的速率是多少？${takeG["zh-CN"]}`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt(2 * G * c.h)),
          why: t(
            "Part of the energy spins the wheel; the mass falls more slowly than in free fall.",
            "一部分能量使轮子转动；物体下落得比自由落体慢。",
          ),
        },
        ...maybe(
          k === 1 ? 0 : Math.sqrt((2 * c.m * G * c.h) / (c.m + c.M)),
          t(
            "A disc's kinetic energy is $\\frac{1}{2}\\cdot\\frac{1}{2}Mv^2$: it adds $\\frac{1}{2}M$, not $M$.",
            "圆盘的动能是 $\\frac{1}{2}\\cdot\\frac{1}{2}Mv^2$：它增加的是 $\\frac{1}{2}M$，而不是 $M$。",
          ),
        ),
        {
          value: fq(Math.sqrt((c.m * G * c.h) / (c.m + extra))),
          why: t(
            "Kinetic energy is $\\frac{1}{2}mv^2$: keep the factor $2$ in $v = \\sqrt{\\frac{2mgh}{m + I/r^2}}$.",
            "动能是 $\\frac{1}{2}mv^2$：$v = \\sqrt{\\frac{2mgh}{m + I/r^2}}$ 中要保留因子 $2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{I}{r^2} = ${k === 1 ? "M" : "\\frac{1}{2}M"} = ${show(fq(extra))}\\ \\mathrm{kg}$. $v = \\sqrt{\\frac{2mgh}{m + I/r^2}} = \\sqrt{\\frac{2 \\times ${c.m} \\times 9.8 \\times ${c.h}}{${show(fq(c.m + extra))}}} \\approx ${qty(fq(v), "m/s")}$.`,
          `$\\frac{I}{r^2} = ${k === 1 ? "M" : "\\frac{1}{2}M"} = ${show(fq(extra))}\\ \\mathrm{kg}$。$v = \\sqrt{\\frac{2mgh}{m + I/r^2}} = \\sqrt{\\frac{2 \\times ${c.m} \\times 9.8 \\times ${c.h}}{${show(fq(c.m + extra))}}} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `With $a = \\frac{mg}{m + I/r^2} = ${show(fq((c.m * G) / (c.m + extra)))}\\ \\mathrm{m/s^2}$, $\\sqrt{2ah} = ${show(fq(Math.sqrt((2 * c.m * G * c.h) / (c.m + extra))))}\\ \\mathrm{m/s}$. ✓`,
          `由 $a = \\frac{mg}{m + I/r^2} = ${show(fq((c.m * G) / (c.m + extra)))}\\ \\mathrm{m/s^2}$，$\\sqrt{2ah} = ${show(fq(Math.sqrt((2 * c.m * G * c.h) / (c.m + extra))))}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

/** pulleysWithMass is the topic of a hanging mass on a wheel and an Atwood machine whose pulley has a moment of inertia. */
export const pulleysWithMass: TopicDef = {
  id: "pulleys-with-mass",
  title: t("Pulleys with Mass", "有质量的滑轮"),
  summary: t(
    "Combine $F = ma$ for hanging masses with $\\tau = I\\alpha$ for the wheel to find accelerations and tensions, and find speeds from energy.",
    "把悬挂物体的 $F = ma$ 与轮子的 $\\tau = I\\alpha$ 结合，求加速度和张力，并用能量求速率。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-kinetic-energy", "energy-of-connected-bodies"],
  encompasses: [
    { topic: "newtons-second-law-for-rotation", weight: 0.3 },
    { topic: "energy-of-connected-bodies", weight: 0.2 },
  ],
  intro: t(
    `In earlier problems pulleys were light: they turned the rope without taking any effort. A real pulley is a wheel that must itself be spun up, and it takes its share of the force and the energy.

In this lesson we treat pulleys as rotating bodies.`,
    `之前的题目中滑轮都是轻的：它只改变绳子的方向，不消耗任何力。真实的滑轮是一个本身也需要被转起来的轮子，它要分去一部分力和能量。

这节课把滑轮当作转动的物体来处理。`,
  ),
  knowledgePoints: [wheelKP, atwoodKP, dropKP],
};

// Rolling with slipping

const bodies: readonly { readonly b: number; readonly en: string; readonly zh: string; readonly I: string }[] = [
  { b: 0.4, en: "solid ball", zh: "实心球", I: "\\frac{2}{5}mR^2" },
  { b: 0.5, en: "solid cylinder", zh: "实心圆柱", I: "\\frac{1}{2}mR^2" },
  { b: 1, en: "thin hoop", zh: "薄圆环", I: "mR^2" },
  { b: 2 / 3, en: "thin hollow ball", zh: "薄壁空心球", I: "\\frac{2}{3}mR^2" },
];
const bodyB = ["\\frac{2}{5}", "\\frac{1}{2}", "1", "\\frac{2}{3}"];

const skidCases: readonly { readonly s: number; readonly v0: number; readonly spin: boolean; readonly R: number }[] = [
  { s: 0, v0: 7, spin: false, R: 0.11 },
  { s: 1, v0: 6, spin: false, R: 0.1 },
  { s: 2, v0: 5, spin: false, R: 0.3 },
  { s: 3, v0: 3, spin: false, R: 0.12 },
  { s: 0, v0: 4, spin: true, R: 0.1 },
  { s: 2, v0: 3, spin: true, R: 0.25 },
  { s: 0, v0: 10, spin: false, R: 0.0286 },
  { s: 1, v0: 2.4, spin: true, R: 0.08 },
  { s: 3, v0: 5, spin: true, R: 0.12 },
  { s: 2, v0: 1.8, spin: false, R: 0.4 },
  { s: 1, v0: 9, spin: false, R: 0.2 },
  { s: 0, v0: 6, spin: true, R: 0.11 },
];

const skidKP: KnowledgePointDef = {
  id: "speed-when-rolling-begins",
  title: t("The speed when rolling begins", "开始纯滚动时的速率"),
  explanation: t(
    `A bowling ball thrown without spin first skids. Sliding friction $\\mu mg$ slows its centre and, with torque $\\mu mgR$, spins it up, until $v = \\omega R$ and it rolls without slipping. Take $I = \\beta mR^2$. Friction acts at the contact point, so it exerts no torque about that point, and the angular momentum about the contact point is conserved:
$$mv_0R = mvR + I\\frac{v}{R} \\quad\\Rightarrow\\quad v = \\frac{v_0}{1 + \\beta}.$$
A body set down spinning at $\\omega_0$ with no forward speed is dragged forwards by friction in the same way: $I\\omega_0 = (1 + \\beta)mvR$, so $v = \\frac{\\beta\\omega_0R}{1 + \\beta}$.

> **Watch out.** Kinetic energy is not conserved while it skids: friction turns some into heat, so do not set $\\frac{1}{2}mv_0^2$ equal to the rolling energy.`,
    `不带旋转地掷出的保龄球先是滑动。滑动摩擦力 $\\mu mg$ 使球心减速，同时以力矩 $\\mu mgR$ 使球转起来，直到 $v = \\omega R$，开始纯滚动。设 $I = \\beta mR^2$。摩擦力作用在接触点上，对该点没有力矩，所以对接触点的角动量守恒：
$$mv_0R = mvR + I\\frac{v}{R} \\quad\\Rightarrow\\quad v = \\frac{v_0}{1 + \\beta}。$$
以角速度 $\\omega_0$ 旋转、没有前进速度地放到地面上的物体，同样被摩擦力向前拖动：$I\\omega_0 = (1 + \\beta)mvR$，所以 $v = \\frac{\\beta\\omega_0R}{1 + \\beta}$。

> **注意。** 滑动过程中动能不守恒：摩擦把一部分动能转化为内能，所以不能令 $\\frac{1}{2}mv_0^2$ 等于滚动时的动能。`,
  ),
  generate(rng) {
    const c = rng.cycle(skidCases);
    const body = bodies[c.s] ?? bodies[0];
    const b = body?.b ?? 0.4;
    const w0 = c.v0 / c.R;
    const v = c.spin ? (b * c.v0) / (1 + b) : c.v0 / (1 + b);
    return quantityProblem({
      prompt: c.spin
        ? t(
            `A ${body?.en} of radius $${c.R}\\ \\mathrm{m}$ ($I = ${body?.I}$), spinning at $${show(fq(w0))}\\ \\mathrm{rad/s}$ about a horizontal axis, is set down on a level floor with no forward speed. It skids, then rolls without slipping. Find its speed once it rolls.`,
            `一个半径为 $${c.R}\\ \\mathrm{m}$ 的${body?.zh}（$I = ${body?.I}$）绕水平轴以 $${show(fq(w0))}\\ \\mathrm{rad/s}$ 旋转，没有前进速度地放到水平地面上。它先打滑，然后开始纯滚动。求它纯滚动时的速率。`,
          )
        : t(
            `A ${body?.en} ($I = ${body?.I}$) is launched along a level floor at $${c.v0}\\ \\mathrm{m/s}$ without spinning. It skids, then rolls without slipping. Find its speed once it rolls.`,
            `一个${body?.zh}（$I = ${body?.I}$）以 $${c.v0}\\ \\mathrm{m/s}$ 的速度不带旋转地沿水平地面射出。它先滑动，然后开始纯滚动。求它纯滚动时的速率。`,
          ),
      answer: fq(v),
      unit: "m/s",
      mistakes: c.spin
        ? [
            {
              value: fq(c.v0),
              why: t(
                "$\\omega_0R$ is the rim speed while it spins in place; friction only gradually brings the centre up to speed.",
                "$\\omega_0R$ 是原地旋转时轮缘的速率；摩擦只是逐渐使中心加速。",
              ),
            },
            {
              value: fq(c.v0 / (1 + b)),
              why: t(
                "Here the angular momentum about the contact point starts as $I\\omega_0 = \\beta mR^2\\omega_0$: the factor $\\beta$ goes on top.",
                "这里对接触点的角动量起初为 $I\\omega_0 = \\beta mR^2\\omega_0$：因子 $\\beta$ 在分子上。",
              ),
            },
            {
              value: fq(c.v0 * Math.sqrt(b / (1 + b))),
              why: t(
                "Energy is lost to friction while it skids; use angular momentum about the contact point.",
                "打滑时有能量因摩擦损失；要用对接触点的角动量。",
              ),
            },
          ]
        : [
            {
              value: fq(c.v0),
              why: t("Friction slows the centre while it spins the body up.", "摩擦力在使物体转起来的同时也使中心减速。"),
            },
            {
              value: fq((b * c.v0) / (1 + b)),
              why: t(
                "The factor is $\\frac{1}{1 + \\beta}$: the body keeps most of its speed.",
                "因子是 $\\frac{1}{1 + \\beta}$：物体保留了大部分速度。",
              ),
            },
            {
              value: fq(c.v0 / Math.sqrt(1 + b)),
              why: t(
                "Energy is lost to friction while it skids; use angular momentum about the contact point.",
                "滑动时有能量因摩擦损失；要用对接触点的角动量。",
              ),
            },
          ],
      solution: withCheck(
        c.spin
          ? t(
              `For a ${body?.en}, $\\beta = ${bodyB[c.s]}$. About the contact point, $\\beta mR^2\\omega_0 = (1 + \\beta)mvR$, so $v = \\frac{\\beta\\omega_0R}{1 + \\beta} = \\frac{${show(fq(b))} \\times ${show(fq(c.v0))}}{${show(fq(1 + b))}} \\approx ${qty(fq(v), "m/s")}$.`,
              `对${body?.zh}，$\\beta = ${bodyB[c.s]}$。对接触点，$\\beta mR^2\\omega_0 = (1 + \\beta)mvR$，所以 $v = \\frac{\\beta\\omega_0R}{1 + \\beta} = \\frac{${show(fq(b))} \\times ${show(fq(c.v0))}}{${show(fq(1 + b))}} \\approx ${qty(fq(v), "m/s")}$。`,
            )
          : t(
              `For a ${body?.en}, $\\beta = ${bodyB[c.s]}$. About the contact point, $mv_0R = (1 + \\beta)mvR$, so $v = \\frac{v_0}{1 + \\beta} = \\frac{${c.v0}}{${show(fq(1 + b))}} \\approx ${qty(fq(v), "m/s")}$.`,
              `对${body?.zh}，$\\beta = ${bodyB[c.s]}$。对接触点，$mv_0R = (1 + \\beta)mvR$，所以 $v = \\frac{v_0}{1 + \\beta} = \\frac{${c.v0}}{${show(fq(1 + b))}} \\approx ${qty(fq(v), "m/s")}$。`,
            ),
        c.spin
          ? t(
              `With friction $f$: $v = \\frac{f}{m}t$ and $\\omega R = \\omega_0R - \\frac{f}{\\beta m}t$; these meet when $\\frac{ft}{m}(1 + \\frac{1}{\\beta}) = \\omega_0R$, giving $v = \\frac{\\omega_0R}{1 + 1/\\beta} \\approx ${show(fq(v))}\\ \\mathrm{m/s}$. ✓`,
              `设摩擦力为 $f$：$v = \\frac{f}{m}t$，$\\omega R = \\omega_0R - \\frac{f}{\\beta m}t$；两者相等时 $\\frac{ft}{m}(1 + \\frac{1}{\\beta}) = \\omega_0R$，得 $v = \\frac{\\omega_0R}{1 + 1/\\beta} \\approx ${show(fq(v))}\\ \\mathrm{m/s}$。✓`,
            )
          : t(
              `With friction $f$: $v = v_0 - \\frac{f}{m}t$ and $\\omega R = \\frac{f}{\\beta m}t$; these meet when $\\frac{ft}{m}(1 + \\frac{1}{\\beta}) = v_0$, giving $v = v_0 - \\frac{v_0}{1 + 1/\\beta} \\approx ${show(fq(c.v0 - c.v0 / (1 + 1 / b)))}\\ \\mathrm{m/s}$. ✓`,
              `设摩擦力为 $f$：$v = v_0 - \\frac{f}{m}t$，$\\omega R = \\frac{f}{\\beta m}t$；两者相等时 $\\frac{ft}{m}(1 + \\frac{1}{\\beta}) = v_0$，得 $v = v_0 - \\frac{v_0}{1 + 1/\\beta} \\approx ${show(fq(c.v0 - c.v0 / (1 + 1 / b)))}\\ \\mathrm{m/s}$。✓`,
            ),
      ),
    });
  },
};

const skidTimeCases: readonly { readonly s: number; readonly v0: number; readonly mu: number; readonly ask: "t" | "d" }[] = [
  { s: 0, v0: 7, mu: 0.1, ask: "t" },
  { s: 1, v0: 4, mu: 0.2, ask: "d" },
  { s: 2, v0: 3, mu: 0.3, ask: "t" },
  { s: 3, v0: 5, mu: 0.15, ask: "d" },
  { s: 0, v0: 8, mu: 0.05, ask: "d" },
  { s: 1, v0: 6, mu: 0.25, ask: "t" },
  { s: 2, v0: 2, mu: 0.4, ask: "d" },
  { s: 3, v0: 3.5, mu: 0.2, ask: "t" },
  { s: 0, v0: 5, mu: 0.3, ask: "t" },
  { s: 1, v0: 9, mu: 0.12, ask: "d" },
  { s: 2, v0: 6, mu: 0.1, ask: "t" },
  { s: 0, v0: 10, mu: 0.08, ask: "d" },
];

const skidTimeKP: KnowledgePointDef = {
  id: "time-and-distance-before-rolling",
  title: t("Time and distance before rolling begins", "开始纯滚动前的时间和距离"),
  explanation: t(
    `While a body launched without spin skids, friction $\\mu mg$ gives its centre a deceleration $\\mu g$, and it rolls once its speed has fallen to $\\frac{v_0}{1 + \\beta}$. So the skid lasts
$$t = \\frac{v_0 - v}{\\mu g} = \\frac{\\beta v_0}{(1 + \\beta)\\mu g},$$
and, at steady deceleration, covers $d = \\frac{v_0 + v}{2}t$.

> **Watch out.** It does not skid until it stops: it stops skidding as soon as $v = \\omega R$, when friction stops acting.`,
    `不带旋转地射出的物体在滑动时，摩擦力 $\\mu mg$ 使其中心以 $\\mu g$ 减速；当速率降到 $\\frac{v_0}{1 + \\beta}$ 时开始纯滚动。所以滑动持续
$$t = \\frac{v_0 - v}{\\mu g} = \\frac{\\beta v_0}{(1 + \\beta)\\mu g}，$$
匀减速期间滑过的距离为 $d = \\frac{v_0 + v}{2}t$。

> **注意。** 它不会一直滑到停下：一旦 $v = \\omega R$ 就不再滑动，摩擦力也随之消失。`,
  ),
  generate(rng) {
    const c = rng.cycle(skidTimeCases);
    const body = bodies[c.s] ?? bodies[0];
    const b = body?.b ?? 0.4;
    const v = c.v0 / (1 + b);
    const T = (c.v0 - v) / (c.mu * G);
    const d = ((c.v0 + v) / 2) * T;
    const ans = c.ask === "t" ? T : d;
    const stopT = c.v0 / (c.mu * G);
    return quantityProblem({
      prompt: t(
        `A ${body?.en} ($I = ${body?.I}$) is launched without spin along a level floor at $${c.v0}\\ \\mathrm{m/s}$; the coefficient of sliding friction is $${c.mu}$. ${c.ask === "t" ? "For how long does it skid before rolling without slipping?" : "How far does it skid before rolling without slipping?"} ${takeG.en}`,
        `一个${body?.zh}（$I = ${body?.I}$）以 $${c.v0}\\ \\mathrm{m/s}$ 的速度不带旋转地沿水平地面射出，滑动摩擦因数为 $${c.mu}$。${c.ask === "t" ? "它滑动多长时间后开始纯滚动？" : "它滑动多远后开始纯滚动？"}${takeG["zh-CN"]}`,
      ),
      answer: fq(ans),
      unit: c.ask === "t" ? "s" : "m",
      mistakes:
        c.ask === "t"
          ? [
              {
                value: fq(stopT),
                why: t(
                  "It does not skid until it stops: it rolls once $v = \\frac{v_0}{1 + \\beta}$.",
                  "它不会一直滑到停下：当 $v = \\frac{v_0}{1 + \\beta}$ 时就开始纯滚动。",
                ),
              },
              {
                value: fq(v / (c.mu * G)),
                why: t("The time is the speed lost, $v_0 - v$, divided by $\\mu g$.", "时间等于损失的速率 $v_0 - v$ 除以 $\\mu g$。"),
              },
              { value: fq((c.v0 - v) / c.mu), why: t("The deceleration is $\\mu g$, not $\\mu$.", "减速度是 $\\mu g$，而不是 $\\mu$。") },
            ]
          : [
              {
                value: fq(c.v0 ** 2 / (2 * c.mu * G)),
                why: t(
                  "It does not skid until it stops: it rolls once $v = \\frac{v_0}{1 + \\beta}$.",
                  "它不会一直滑到停下：当 $v = \\frac{v_0}{1 + \\beta}$ 时就开始纯滚动。",
                ),
              },
              {
                value: fq(c.v0 * T),
                why: t(
                  "Its speed falls during the skid: use the average speed $\\frac{v_0 + v}{2}$.",
                  "滑动时速率在减小：要用平均速率 $\\frac{v_0 + v}{2}$。",
                ),
              },
              {
                value: fq(v * T),
                why: t("Use the average of the speeds at the start and end of the skid.", "要用滑动开始和结束时速率的平均值。"),
              },
            ],
      solution: withCheck(
        t(
          `$\\beta = ${bodyB[c.s]}$, so rolling begins at $v = \\frac{${c.v0}}{${show(fq(1 + b))}} = ${show(fq(v))}\\ \\mathrm{m/s}$. $t = \\frac{v_0 - v}{\\mu g} = \\frac{${show(fq(c.v0 - v))}}{${c.mu} \\times 9.8} \\approx ${show(fq(T))}\\ \\mathrm{s}$.${c.ask === "d" ? ` $d = \\frac{v_0 + v}{2}t = ${show(fq((c.v0 + v) / 2))} \\times ${show(fq(T))} \\approx ${qty(fq(d), "m")}$.` : ""}`,
          `$\\beta = ${bodyB[c.s]}$，所以纯滚动开始时 $v = \\frac{${c.v0}}{${show(fq(1 + b))}} = ${show(fq(v))}\\ \\mathrm{m/s}$。$t = \\frac{v_0 - v}{\\mu g} = \\frac{${show(fq(c.v0 - v))}}{${c.mu} \\times 9.8} \\approx ${show(fq(T))}\\ \\mathrm{s}$。${c.ask === "d" ? `$d = \\frac{v_0 + v}{2}t = ${show(fq((c.v0 + v) / 2))} \\times ${show(fq(T))} \\approx ${qty(fq(d), "m")}$。` : ""}`,
        ),
        t(
          `At that time the spin has grown to $\\omega R = \\frac{\\mu g t}{\\beta} = \\frac{${c.mu} \\times 9.8 \\times ${show(fq(T))}}{${show(fq(b))}} \\approx ${show(fq((c.mu * G * T) / b))}\\ \\mathrm{m/s}$, equal to $v$. ✓`,
          `那时旋转已增大到 $\\omega R = \\frac{\\mu g t}{\\beta} = \\frac{${c.mu} \\times 9.8 \\times ${show(fq(T))}}{${show(fq(b))}} \\approx ${show(fq((c.mu * G * T) / b))}\\ \\mathrm{m/s}$，与 $v$ 相等。✓`,
        ),
      ),
    });
  },
};

const skidHeatCases: readonly { readonly s: number; readonly m: number; readonly v0: number }[] = [
  { s: 0, m: 7, v0: 8 },
  { s: 1, m: 2, v0: 5 },
  { s: 2, m: 1.5, v0: 4 },
  { s: 3, m: 0.6, v0: 6 },
  { s: 0, m: 0.17, v0: 3 },
  { s: 1, m: 10, v0: 2 },
  { s: 2, m: 4, v0: 3 },
  { s: 3, m: 0.45, v0: 9 },
  { s: 0, m: 5, v0: 6 },
  { s: 1, m: 0.8, v0: 7 },
  { s: 2, m: 0.3, v0: 10 },
  { s: 0, m: 1.2, v0: 4.5 },
];

const skidHeatKP: KnowledgePointDef = {
  id: "energy-lost-before-rolling",
  title: t("Energy lost before rolling begins", "开始纯滚动前损失的能量"),
  explanation: t(
    `Once it rolls, a body launched at $v_0$ without spin moves at $v = \\frac{v_0}{1 + \\beta}$ and has kinetic energy $\\frac{1}{2}(1 + \\beta)mv^2 = \\frac{1}{2}\\frac{mv_0^2}{1 + \\beta}$. The rest was turned into heat by sliding friction:
$$\\Delta E = \\frac{1}{2}mv_0^2 - \\frac{1}{2}\\frac{mv_0^2}{1 + \\beta} = \\frac{\\beta}{1 + \\beta}\\cdot\\frac{1}{2}mv_0^2,$$
whatever the coefficient of friction.

> **Watch out.** Count the rotational energy too: the rolling body has $\\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$, not just $\\frac{1}{2}mv^2$.`,
    `不带旋转地以 $v_0$ 射出的物体开始纯滚动后，速率为 $v = \\frac{v_0}{1 + \\beta}$，动能为 $\\frac{1}{2}(1 + \\beta)mv^2 = \\frac{1}{2}\\frac{mv_0^2}{1 + \\beta}$。其余的动能被滑动摩擦转化为内能：
$$\\Delta E = \\frac{1}{2}mv_0^2 - \\frac{1}{2}\\frac{mv_0^2}{1 + \\beta} = \\frac{\\beta}{1 + \\beta}\\cdot\\frac{1}{2}mv_0^2，$$
与摩擦因数无关。

> **注意。** 也要计入转动动能：滚动物体的动能是 $\\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$，而不只是 $\\frac{1}{2}mv^2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(skidHeatCases);
    const body = bodies[c.s] ?? bodies[0];
    const b = body?.b ?? 0.4;
    const K0 = 0.5 * c.m * c.v0 ** 2;
    const v = c.v0 / (1 + b);
    const loss = (b / (1 + b)) * K0;
    return quantityProblem({
      prompt: t(
        `A ${body?.en} of mass $${c.m}\\ \\mathrm{kg}$ ($I = ${body?.I}$) is launched without spin along a level floor at $${c.v0}\\ \\mathrm{m/s}$. It skids, then rolls without slipping. How much kinetic energy is turned into heat while it skids?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的${body?.zh}（$I = ${body?.I}$）以 $${c.v0}\\ \\mathrm{m/s}$ 的速度不带旋转地沿水平地面射出。它先滑动，然后开始纯滚动。滑动过程中有多少动能转化为内能？`,
      ),
      answer: fq(loss),
      unit: "J",
      mistakes: [
        {
          value: fq(K0 - 0.5 * c.m * v ** 2),
          why: t(
            "The rolling body also has rotational energy $\\frac{1}{2}I\\omega^2$; subtract its whole kinetic energy.",
            "滚动的物体还有转动动能 $\\frac{1}{2}I\\omega^2$；要减去它的全部动能。",
          ),
        },
        {
          value: fq(K0),
          why: t(
            "Not all the energy is lost: it keeps rolling at $\\frac{v_0}{1 + \\beta}$.",
            "并非全部能量都损失了：它仍以 $\\frac{v_0}{1 + \\beta}$ 滚动。",
          ),
        },
        {
          value: fq(K0 / (1 + b)),
          why: t("That is the energy left once it rolls; the loss is the rest.", "那是开始纯滚动后剩下的能量；损失的是其余部分。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\beta = ${bodyB[c.s]}$. $\\frac{1}{2}mv_0^2 = ${show(fq(K0))}\\ \\mathrm{J}$, and $\\Delta E = \\frac{\\beta}{1 + \\beta}\\cdot\\frac{1}{2}mv_0^2 = \\frac{${show(fq(b))}}{${show(fq(1 + b))}} \\times ${show(fq(K0))} \\approx ${qty(fq(loss), "J")}$.`,
          `$\\beta = ${bodyB[c.s]}$。$\\frac{1}{2}mv_0^2 = ${show(fq(K0))}\\ \\mathrm{J}$，$\\Delta E = \\frac{\\beta}{1 + \\beta}\\cdot\\frac{1}{2}mv_0^2 = \\frac{${show(fq(b))}}{${show(fq(1 + b))}} \\times ${show(fq(K0))} \\approx ${qty(fq(loss), "J")}$。`,
        ),
        t(
          `Rolling at $v = ${show(fq(v))}\\ \\mathrm{m/s}$ it keeps $\\frac{1}{2}(1 + \\beta)mv^2 = ${show(fq(0.5 * (1 + b) * c.m * v ** 2))}\\ \\mathrm{J}$; with the heat, $${show(fq(0.5 * (1 + b) * c.m * v ** 2 + loss))}\\ \\mathrm{J}$, the energy at launch. ✓`,
          `以 $v = ${show(fq(v))}\\ \\mathrm{m/s}$ 滚动时保留 $\\frac{1}{2}(1 + \\beta)mv^2 = ${show(fq(0.5 * (1 + b) * c.m * v ** 2))}\\ \\mathrm{J}$；加上内能共 $${show(fq(0.5 * (1 + b) * c.m * v ** 2 + loss))}\\ \\mathrm{J}$，等于射出时的能量。✓`,
        ),
      ),
    });
  },
};

/** rollingWithSlipping is the topic of a body that skids before it rolls: its final speed, the time and distance of the skid, and the energy lost. */
export const rollingWithSlipping: TopicDef = {
  id: "rolling-with-slipping",
  title: t("Rolling with Slipping", "有滑动的滚动"),
  summary: t(
    "Find the speed $v_0/(1 + \\beta)$ at which a skidding body starts to roll, how long and how far it skids, and the energy friction turns into heat.",
    "求滑动的物体开始纯滚动时的速率 $v_0/(1 + \\beta)$、滑动的时间和距离，以及摩擦转化成的内能。",
  ),
  strand: "mechanics",
  prerequisites: ["rolling-without-slipping", "angular-momentum"],
  encompasses: [{ topic: "rolling-without-slipping", weight: 0.2 }],
  intro: t(
    `A bowling ball leaves the bowler's hand sliding, not rolling. For the first metres it skids along the lane, friction slowing it and spinning it up, until it suddenly rolls and friction stops acting.

In this lesson we follow a body from skidding to rolling.`,
    `保龄球离开投球手时是在滑动而不是滚动。最初几米它在球道上打滑，摩擦力使它减速并使它转起来，直到它突然开始纯滚动，摩擦力随之消失。

这节课跟踪一个物体从滑动到纯滚动的过程。`,
  ),
  knowledgePoints: [skidKP, skidTimeKP, skidHeatKP],
};

// Angular impulse

const steadyImpCases: readonly {
  readonly I: number;
  readonly w0: number;
  readonly tau: number;
  readonly dt: number;
  readonly ask: "w" | "t";
}[] = [
  { I: 2, w0: 0, tau: 4, dt: 5, ask: "w" },
  { I: 0.5, w0: 30, tau: -1.5, dt: 0, ask: "t" },
  { I: 4, w0: 10, tau: 6, dt: 3, ask: "w" },
  { I: 12, w0: 25, tau: -20, dt: 0, ask: "t" },
  { I: 0.08, w0: 0, tau: 0.2, dt: 2.5, ask: "w" },
  { I: 1.5, w0: 60, tau: -4.5, dt: 0, ask: "t" },
  { I: 6, w0: 8, tau: -3, dt: 4, ask: "w" },
  { I: 0.3, w0: 100, tau: -0.6, dt: 0, ask: "t" },
  { I: 25, w0: 2, tau: 50, dt: 1.5, ask: "w" },
  { I: 0.02, w0: 400, tau: -0.05, dt: 0, ask: "t" },
  { I: 3, w0: 0, tau: 7.5, dt: 6, ask: "w" },
  { I: 9, w0: 15, tau: -12, dt: 0, ask: "t" },
];

const steadyImpKP: KnowledgePointDef = {
  id: "angular-impulse-of-a-steady-torque",
  title: t("The angular impulse of a steady torque", "恒定力矩的角冲量"),
  explanation: t(
    `Newton's second law for rotation, $\\tau = \\frac{dL}{dt}$, integrated over time gives the angular impulse–momentum theorem:
$$\\int \\tau\\,dt = \\Delta L = I\\omega - I\\omega_0.$$
For a steady torque the angular impulse is $\\tau\\Delta t$, in $\\mathrm{N \\cdot m \\cdot s}$. A torque against the spin is negative and takes angular momentum away; the time to stop is $\\Delta t = \\frac{I\\omega_0}{|\\tau|}$.

> **Watch out.** The angular impulse changes the angular momentum, not the angular velocity: divide by $I$, and add the angular velocity already there.`,
    `把转动的牛顿第二定律 $\\tau = \\frac{dL}{dt}$ 对时间积分，得到角冲量–角动量定理：
$$\\int \\tau\\,dt = \\Delta L = I\\omega - I\\omega_0。$$
恒定力矩的角冲量是 $\\tau\\Delta t$，单位为 $\\mathrm{N \\cdot m \\cdot s}$。与转动方向相反的力矩为负，带走角动量；停下所需的时间为 $\\Delta t = \\frac{I\\omega_0}{|\\tau|}$。

> **注意。** 角冲量改变的是角动量，而不是角速度：要除以 $I$，并加上原有的角速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(steadyImpCases);
    if (c.ask === "w") {
      const w = c.w0 + (c.tau * c.dt) / c.I;
      const dir = c.tau < 0 ? t("against its spin", "与其转动方向相反") : t("in the direction of its spin", "与其转动方向相同");
      return quantityProblem({
        prompt: t(
          `A wheel with moment of inertia $${c.I}\\ \\mathrm{kg \\cdot m^2}$ ${c.w0 === 0 ? "starts from rest" : `turns at $${c.w0}\\ \\mathrm{rad/s}$`}. A steady torque of $${Math.abs(c.tau)}\\ \\mathrm{N \\cdot m}$ acts on it ${dir.en} for $${c.dt}\\ \\mathrm{s}$. Find its angular velocity afterwards.`,
          `转动惯量为 $${c.I}\\ \\mathrm{kg \\cdot m^2}$ 的轮子${c.w0 === 0 ? "从静止开始" : `以 $${c.w0}\\ \\mathrm{rad/s}$ 转动`}。$${Math.abs(c.tau)}\\ \\mathrm{N \\cdot m}$ 的恒定力矩${dir["zh-CN"]}地作用在它上面 $${c.dt}\\ \\mathrm{s}$。求此后它的角速度。`,
        ),
        answer: fq(w),
        unit: "rad/s",
        mistakes: [
          ...maybe(
            c.w0 === 0 ? 0 : (c.tau * c.dt) / c.I,
            t(
              "The angular impulse changes the angular velocity: add the angular velocity it already had.",
              "角冲量改变的是角速度的变化量：要加上原有的角速度。",
            ),
          ),
          ...maybe(
            c.w0 + c.tau * c.dt,
            t("$\\tau\\Delta t$ is a change of angular momentum: divide by $I$.", "$\\tau\\Delta t$ 是角动量的变化：要除以 $I$。"),
          ),
          ...maybe(
            c.w0 + c.tau / c.I,
            t(
              "$\\frac{\\tau}{I}$ is the angular acceleration; the change in angular velocity is $\\frac{\\tau\\Delta t}{I}$.",
              "$\\frac{\\tau}{I}$ 是角加速度；角速度的变化是 $\\frac{\\tau\\Delta t}{I}$。",
            ),
          ),
          ...maybe(
            c.tau < 0 ? c.w0 - (c.tau * c.dt) / c.I : 0,
            t("A torque against the spin slows the wheel: subtract.", "与转动方向相反的力矩使轮子减速：要相减。"),
          ),
        ],
        solution: withCheck(
          t(
            `$\\tau\\Delta t = ${show(fq(c.tau))} \\times ${c.dt} = ${show(fq(c.tau * c.dt))}\\ \\mathrm{N \\cdot m \\cdot s}$, so $\\omega = \\omega_0 + \\frac{\\tau\\Delta t}{I} = ${c.w0} + \\frac{${show(fq(c.tau * c.dt))}}{${c.I}} = ${qty(fq(w), "rad/s")}$.`,
            `$\\tau\\Delta t = ${show(fq(c.tau))} \\times ${c.dt} = ${show(fq(c.tau * c.dt))}\\ \\mathrm{N \\cdot m \\cdot s}$，所以 $\\omega = \\omega_0 + \\frac{\\tau\\Delta t}{I} = ${c.w0} + \\frac{${show(fq(c.tau * c.dt))}}{${c.I}} = ${qty(fq(w), "rad/s")}$。`,
          ),
          t(
            `$\\alpha = \\frac{\\tau}{I} = ${show(fq(c.tau / c.I))}\\ \\mathrm{rad/s^2}$, and $\\omega_0 + \\alpha t = ${show(fq(c.w0 + (c.tau / c.I) * c.dt))}\\ \\mathrm{rad/s}$. ✓`,
            `$\\alpha = \\frac{\\tau}{I} = ${show(fq(c.tau / c.I))}\\ \\mathrm{rad/s^2}$，$\\omega_0 + \\alpha t = ${show(fq(c.w0 + (c.tau / c.I) * c.dt))}\\ \\mathrm{rad/s}$。✓`,
          ),
        ),
      });
    }
    const L = c.I * c.w0;
    const T = L / Math.abs(c.tau);
    return quantityProblem({
      prompt: t(
        `A grinding wheel with moment of inertia $${c.I}\\ \\mathrm{kg \\cdot m^2}$ turns at $${c.w0}\\ \\mathrm{rad/s}$ when its motor is switched off. A steady friction torque of $${Math.abs(c.tau)}\\ \\mathrm{N \\cdot m}$ then acts on it. How long does it take to stop?`,
        `转动惯量为 $${c.I}\\ \\mathrm{kg \\cdot m^2}$ 的砂轮在电动机关闭时以 $${c.w0}\\ \\mathrm{rad/s}$ 转动。此后有 $${Math.abs(c.tau)}\\ \\mathrm{N \\cdot m}$ 的恒定摩擦力矩作用在它上面。它经过多长时间停下？`,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(c.w0 / Math.abs(c.tau)),
          why: t(
            "The torque removes angular momentum $I\\omega_0$, not angular velocity: multiply by $I$.",
            "力矩带走的是角动量 $I\\omega_0$，而不是角速度：要乘以 $I$。",
          ),
        },
        {
          value: fq(Math.abs(c.tau) / L),
          why: t(
            "$\\Delta t = \\frac{I\\omega_0}{\\tau}$: angular momentum divided by torque.",
            "$\\Delta t = \\frac{I\\omega_0}{\\tau}$：角动量除以力矩。",
          ),
        },
        {
          value: fq((c.I * c.w0 ** 2) / (2 * Math.abs(c.tau))),
          why: t(
            "That is the angle turned before stopping; the time is $\\frac{I\\omega_0}{\\tau}$.",
            "那是停下前转过的角度；时间是 $\\frac{I\\omega_0}{\\tau}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$L_0 = I\\omega_0 = ${c.I} \\times ${c.w0} = ${show(fq(L))}\\ \\mathrm{kg \\cdot m^2/s}$. The angular impulse must remove it all: $\\Delta t = \\frac{L_0}{\\tau} = \\frac{${show(fq(L))}}{${Math.abs(c.tau)}} \\approx ${qty(fq(T), "s")}$.`,
          `$L_0 = I\\omega_0 = ${c.I} \\times ${c.w0} = ${show(fq(L))}\\ \\mathrm{kg \\cdot m^2/s}$。角冲量必须把它全部带走：$\\Delta t = \\frac{L_0}{\\tau} = \\frac{${show(fq(L))}}{${Math.abs(c.tau)}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `$\\alpha = \\frac{\\tau}{I} = ${show(fq(Math.abs(c.tau) / c.I))}\\ \\mathrm{rad/s^2}$, and $\\frac{\\omega_0}{\\alpha} = ${show(fq(c.w0 / (Math.abs(c.tau) / c.I)))}\\ \\mathrm{s}$. ✓`,
          `$\\alpha = \\frac{\\tau}{I} = ${show(fq(Math.abs(c.tau) / c.I))}\\ \\mathrm{rad/s^2}$，$\\frac{\\omega_0}{\\alpha} = ${show(fq(c.w0 / (Math.abs(c.tau) / c.I)))}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

const varImpCases: readonly { readonly tau: Poly; readonly T: number; readonly I: number }[] = [
  { tau: [[2, 1]], T: 3, I: 0.5 },
  { tau: [[0.6, 2]], T: 5, I: 2 },
  {
    tau: [
      [8, 0],
      [-2, 1],
    ],
    T: 3,
    I: 2,
  },
  { tau: [[3, 0.5]], T: 4, I: 0.8 },
  {
    tau: [
      [1.5, 1],
      [0.5, 2],
    ],
    T: 2,
    I: 0.25,
  },
  {
    tau: [
      [10, 0],
      [-0.4, 2],
    ],
    T: 4,
    I: 4,
  },
  { tau: [[0.2, 3]], T: 3, I: 0.3 },
  {
    tau: [
      [6, 1],
      [-1, 2],
    ],
    T: 5,
    I: 3,
  },
  {
    tau: [
      [4, 0],
      [1, 1],
    ],
    T: 2.5,
    I: 1.5,
  },
  {
    tau: [
      [0.9, 2],
      [2, 0],
    ],
    T: 2,
    I: 0.6,
  },
  {
    tau: [
      [5, 0.5],
      [-1, 1],
    ],
    T: 9,
    I: 6,
  },
  { tau: [[0.05, 4]], T: 4, I: 0.4 },
];

const varImpKP: KnowledgePointDef = {
  id: "angular-impulse-of-a-varying-torque",
  title: t("The angular impulse of a varying torque", "变力矩的角冲量"),
  explanation: t(
    `When the torque changes with time, the angular impulse is the integral
$$\\Delta L = \\int_0^T \\tau(t)\\,dt,$$
the area under the $\\tau$–$t$ graph. For a body of fixed moment of inertia that starts from rest, $\\omega = \\frac{\\Delta L}{I}$.

> **Watch out.** Multiplying the final torque by the time is right only for a steady torque; and $\\Delta L$ is angular momentum, so divide by $I$ for the angular velocity.`,
    `当力矩随时间变化时，角冲量是积分
$$\\Delta L = \\int_0^T \\tau(t)\\,dt，$$
即 $\\tau$–$t$ 图线下的面积。对转动惯量不变、从静止开始的物体，$\\omega = \\frac{\\Delta L}{I}$。

> **注意。** 用末力矩乘以时间只适用于恒定力矩；$\\Delta L$ 是角动量，要除以 $I$ 才得到角速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(varImpCases);
    const L = at(ipoly(c.tau), c.T);
    const w = L / c.I;
    return quantityProblem({
      prompt: t(
        `A motor applies a torque $\\tau = ${poly(c.tau)}$ to a turntable at rest, with $\\tau$ in $\\mathrm{N \\cdot m}$ and $t$ in seconds. The turntable's moment of inertia is $${c.I}\\ \\mathrm{kg \\cdot m^2}$. Ignoring friction, find its angular velocity at $t = ${c.T}\\ \\mathrm{s}$.`,
        `电动机对静止的转台施加力矩 $\\tau = ${poly(c.tau)}$（$\\tau$ 以 $\\mathrm{N \\cdot m}$ 为单位，$t$ 以秒为单位）。转台的转动惯量为 $${c.I}\\ \\mathrm{kg \\cdot m^2}$。不计摩擦，求它在 $t = ${c.T}\\ \\mathrm{s}$ 时的角速度。`,
      ),
      answer: fq(w),
      unit: "rad/s",
      mistakes: [
        ...maybe(
          (at(c.tau, c.T) * c.T) / c.I,
          t(
            "The torque changes: integrate it over time instead of multiplying the final torque by the time.",
            "力矩在变化：要对时间积分，而不是用末力矩乘以时间。",
          ),
        ),
        ...maybe(L, t("That is the angular momentum; divide by $I$ for the angular velocity.", "那是角动量；要除以 $I$ 才得到角速度。")),
        ...maybe(
          at(c.tau, c.T) / c.I,
          t(
            "$\\frac{\\tau}{I}$ is the angular acceleration at that moment; integrate the torque for the angular velocity.",
            "$\\frac{\\tau}{I}$ 是该时刻的角加速度；要对力矩积分才得到角速度。",
          ),
        ),
      ],
      solution: withCheck(
        t(
          `$\\Delta L = \\int_0^{${c.T}} (${poly(c.tau)})\\,dt = ${show(fq(L))}\\ \\mathrm{kg \\cdot m^2/s}$, so $\\omega = \\frac{\\Delta L}{I} = \\frac{${show(fq(L))}}{${c.I}} \\approx ${qty(fq(w), "rad/s")}$.`,
          `$\\Delta L = \\int_0^{${c.T}} (${poly(c.tau)})\\,dt = ${show(fq(L))}\\ \\mathrm{kg \\cdot m^2/s}$，所以 $\\omega = \\frac{\\Delta L}{I} = \\frac{${show(fq(L))}}{${c.I}} \\approx ${qty(fq(w), "rad/s")}$。`,
        ),
        t(
          `The average torque, $\\frac{\\Delta L}{T} = ${show(fq(L / c.T))}\\ \\mathrm{N \\cdot m}$, lies between the torques at the start and end, $${show(fq(at(c.tau, 0)))}$ and $${show(fq(at(c.tau, c.T)))}\\ \\mathrm{N \\cdot m}$. ✓`,
          `平均力矩 $\\frac{\\Delta L}{T} = ${show(fq(L / c.T))}\\ \\mathrm{N \\cdot m}$ 介于开始和结束时的力矩 $${show(fq(at(c.tau, 0)))}$ 与 $${show(fq(at(c.tau, c.T)))}\\ \\mathrm{N \\cdot m}$ 之间。✓`,
        ),
      ),
    });
  },
};

/** torqueGraphFigure draws a torque–time graph made of straight pieces through the given points. */
const torqueGraphFigure = (pts: readonly (readonly [number, number])[], tMax: number, tauMax: number) => {
  const [x0, y0, W, H] = [44, 150, 250, 120];
  const X = (s: number) => x0 + (s / tMax) * W;
  const Y = (v: number) => y0 - (v / tauMax) * H;
  const path = pts.map(([s, v], i) => `${i === 0 ? "M" : "L"}${r2(X(s))} ${r2(Y(v))}`).join(" ");
  const ticks = [...new Set(pts.map(([s]) => s).filter((s) => s > 0))]
    .map((s) => `<path d="M${r2(X(s))} ${y0} v4" stroke-width="1"/>${label(X(s), y0 + 17, `${s}`)}`)
    .join("");
  const levels = [...new Set(pts.map(([, v]) => v).filter((v) => v > 0))]
    .map((v) => `<path d="M${x0} ${r2(Y(v))} h-4" stroke-width="1"/>${label(x0 - 7, Y(v) + 4, `${v}`, "end")}`)
    .join("");
  const body = [
    `<path d="M${x0} ${y0} H${x0 + W + 14}" stroke-width="1"/>`,
    arrowHead(x0 + W + 18, y0, 1, 0),
    `<path d="M${x0} ${y0} V${y0 - H - 14}" stroke-width="1"/>`,
    arrowHead(x0, y0 - H - 18, 0, -1),
    label(x0 + W + 24, y0 + 4, "t (s)", "start"),
    label(x0 + 6, y0 - H - 22, "τ (N·m)", "start"),
    `<path d="${path}" stroke-width="2"/>`,
    ticks,
    levels,
    label(x0 - 7, y0 + 4, "0", "end"),
  ].join("");
  return svg(370, 178, body);
};

const graphCases: readonly { readonly pts: readonly (readonly [number, number])[]; readonly I: number; readonly w0: number }[] = [
  {
    pts: [
      [0, 0],
      [2, 6],
      [4, 0],
    ],
    I: 2,
    w0: 0,
  },
  {
    pts: [
      [0, 0],
      [1, 4],
      [3, 4],
      [4, 0],
    ],
    I: 0.5,
    w0: 0,
  },
  {
    pts: [
      [0, 8],
      [5, 8],
      [7, 0],
    ],
    I: 4,
    w0: 0,
  },
  {
    pts: [
      [0, 0],
      [3, 9],
      [3, 0],
    ],
    I: 1.5,
    w0: 2,
  },
  {
    pts: [
      [0, 2],
      [4, 10],
      [6, 0],
    ],
    I: 3,
    w0: 0,
  },
  {
    pts: [
      [0, 0],
      [2, 5],
      [5, 5],
    ],
    I: 1,
    w0: 4,
  },
  {
    pts: [
      [0, 12],
      [3, 0],
    ],
    I: 6,
    w0: 0,
  },
  {
    pts: [
      [0, 0],
      [1, 3],
      [2, 3],
      [3, 6],
      [4, 0],
    ],
    I: 0.8,
    w0: 0,
  },
  {
    pts: [
      [0, 4],
      [2, 4],
      [2, 8],
      [4, 8],
      [5, 0],
    ],
    I: 2.5,
    w0: 0,
  },
  {
    pts: [
      [0, 0],
      [5, 10],
      [6, 0],
    ],
    I: 5,
    w0: 3,
  },
  {
    pts: [
      [0, 6],
      [6, 0],
    ],
    I: 1.2,
    w0: 0,
  },
  {
    pts: [
      [0, 0],
      [2, 8],
      [4, 8],
      [8, 0],
    ],
    I: 10,
    w0: 1.5,
  },
];

const graphKP: KnowledgePointDef = {
  id: "angular-impulse-from-a-torque-graph",
  title: t("Angular impulse from a torque–time graph", "由力矩–时间图求角冲量"),
  explanation: t(
    `The angular impulse is the area under the torque–time graph. For a graph made of straight pieces, split the area into rectangles and triangles: a rectangle gives $\\tau\\Delta t$, a triangle $\\frac{1}{2}\\tau\\Delta t$. Then
$$\\omega = \\omega_0 + \\frac{\\text{area}}{I}.$$

> **Watch out.** Do not multiply the greatest torque by the whole time: triangles count half. And add the angular velocity the body had to begin with.`,
    `角冲量是力矩–时间图线下的面积。对由直线段组成的图线，把面积分成矩形和三角形：矩形给出 $\\tau\\Delta t$，三角形给出 $\\frac{1}{2}\\tau\\Delta t$。于是
$$\\omega = \\omega_0 + \\frac{\\text{面积}}{I}。$$

> **注意。** 不要用最大力矩乘以全部时间：三角形只算一半。还要加上物体开始时的角速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(graphCases);
    let area = 0;
    for (let i = 1; i < c.pts.length; i++) {
      const [s0, v0] = c.pts[i - 1] ?? [0, 0];
      const [s1, v1] = c.pts[i] ?? [0, 0];
      area += ((v0 + v1) / 2) * (s1 - s0);
    }
    const tMax = Math.max(...c.pts.map(([s]) => s));
    const tauMax = Math.max(...c.pts.map(([, v]) => v));
    const w = c.w0 + area / c.I;
    const desc = c.pts.map(([s, v]) => `(${s}\\ \\mathrm{s}, ${v}\\ \\mathrm{N \\cdot m})`).join(", ");
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the torque on a wheel with moment of inertia $${c.I}\\ \\mathrm{kg \\cdot m^2}$, ${c.w0 === 0 ? "which starts from rest" : `which is turning at $${c.w0}\\ \\mathrm{rad/s}$ at $t = 0$`}; the torque acts in the direction of its spin. Find the wheel's angular velocity at $t = ${tMax}\\ \\mathrm{s}$.`,
          `图中给出作用在转动惯量为 $${c.I}\\ \\mathrm{kg \\cdot m^2}$ 的轮子上的力矩，${c.w0 === 0 ? "轮子从静止开始" : `$t = 0$ 时轮子以 $${c.w0}\\ \\mathrm{rad/s}$ 转动`}；力矩与转动方向相同。求 $t = ${tMax}\\ \\mathrm{s}$ 时轮子的角速度。`,
        ),
        answer: fq(w),
        unit: "rad/s",
        mistakes: [
          ...maybe(
            c.w0 + (tauMax * tMax) / c.I,
            t("The torque is not at its greatest all the time: add up the area piece by piece.", "力矩并非一直最大：要逐段累加面积。"),
          ),
          ...maybe(area, t("The area is the change of angular momentum; divide by $I$.", "面积是角动量的变化；要除以 $I$。")),
          ...maybe(c.w0 === 0 ? 0 : area / c.I, t("Add the angular velocity it had at the start.", "要加上开始时的角速度。")),
          ...maybe(
            c.w0 + (2 * area) / c.I,
            t("A triangle's area is $\\frac{1}{2}\\tau\\Delta t$.", "三角形的面积是 $\\frac{1}{2}\\tau\\Delta t$。"),
          ),
        ],
        solution: withCheck(
          t(
            `The graph passes through $${desc}$. The area under it is $${show(fq(area))}\\ \\mathrm{N \\cdot m \\cdot s}$, so $\\omega = \\omega_0 + \\frac{\\text{area}}{I} = ${c.w0} + \\frac{${show(fq(area))}}{${c.I}} = ${qty(fq(w), "rad/s")}$.`,
            `图线经过 $${desc}$。图线下的面积为 $${show(fq(area))}\\ \\mathrm{N \\cdot m \\cdot s}$，所以 $\\omega = \\omega_0 + \\frac{\\text{面积}}{I} = ${c.w0} + \\frac{${show(fq(area))}}{${c.I}} = ${qty(fq(w), "rad/s")}$。`,
          ),
          t(
            `The area, $${show(fq(area))}$, is less than the rectangle $\\tau_{max}T = ${tauMax} \\times ${tMax} = ${tauMax * tMax}$ that encloses the graph. ✓`,
            `面积 $${show(fq(area))}$ 小于包住图线的矩形 $\\tau_{max}T = ${tauMax} \\times ${tMax} = ${tauMax * tMax}$。✓`,
          ),
        ),
      }),
      figure: fig(
        torqueGraphFigure(c.pts, tMax, tauMax),
        `A torque–time graph made of straight pieces through ${c.pts.map(([s, v]) => `(${s} s, ${v} N·m)`).join(", ")}.`,
        `由直线段组成的力矩–时间图，经过 ${c.pts.map(([s, v]) => `(${s} s，${v} N·m)`).join("、")}。`,
      ),
    };
  },
};

/** angularImpulse is the topic of the angular impulse $\int\tau\,dt$ of steady and varying torques and its change of angular momentum. */
export const angularImpulse: TopicDef = {
  id: "angular-impulse",
  title: t("Angular Impulse", "角冲量"),
  summary: t(
    "Find the change of angular momentum $\\int\\tau\\,dt$ from a steady torque, a torque given as a function of time, and a torque–time graph.",
    "由恒定力矩、随时间变化的力矩函数和力矩–时间图求角动量的变化 $\\int\\tau\\,dt$。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-momentum", "impulse-by-integration"],
  encompasses: [{ topic: "angular-momentum", weight: 0.2 }],
  intro: t(
    `A push on a merry-go-round changes its spin by an amount that depends on how hard and how long you push. Just as an impulse $\\int F\\,dt$ changes momentum, an angular impulse $\\int \\tau\\,dt$ changes angular momentum.

In this lesson we find angular impulses and what they do.`,
    `推一下旋转木马，它的转动改变多少取决于推得多用力、推多久。正如冲量 $\\int F\\,dt$ 改变动量，角冲量 $\\int \\tau\\,dt$ 改变角动量。

这节课求角冲量及其效果。`,
  ),
  knowledgePoints: [steadyImpKP, varImpKP, graphKP],
};

// Oscillations from potential energy

const potCases: readonly { readonly kind: 0 | 1; readonly a: number; readonly b: number; readonly m: number }[] = [
  { kind: 0, a: 8, b: 2, m: 0.5 },
  { kind: 1, a: 2, b: 4, m: 0.1 },
  { kind: 0, a: 27, b: 3, m: 2 },
  { kind: 1, a: 9, b: 6, m: 0.25 },
  { kind: 0, a: 2, b: 8, m: 0.2 },
  { kind: 1, a: 4, b: 16, m: 1 },
  { kind: 0, a: 50, b: 2, m: 4 },
  { kind: 1, a: 1, b: 1, m: 0.05 },
  { kind: 0, a: 4, b: 1, m: 0.3 },
  { kind: 1, a: 8, b: 8, m: 0.9 },
  { kind: 0, a: 1, b: 9, m: 0.1 },
  { kind: 1, a: 3, b: 12, m: 1.5 },
];

const potKP: KnowledgePointDef = {
  id: "period-from-a-potential-energy-function",
  title: t("The period from a potential energy function", "由势能函数求周期"),
  explanation: t(
    `Near a minimum $x_0$ of a potential energy $U(x)$, expand in a Taylor series: $U'(x_0) = 0$, so
$$U(x) \\approx U(x_0) + \\frac{1}{2}U''(x_0)(x - x_0)^2, \\qquad F = -\\frac{dU}{dx} \\approx -U''(x_0)(x - x_0).$$
The force is that of a spring with $k = U''(x_0)$, so small oscillations are simple harmonic with
$$\\omega = \\sqrt{\\frac{U''(x_0)}{m}}, \\qquad T = \\frac{2\\pi}{\\omega}.$$
First solve $U'(x) = 0$ for the equilibrium, then evaluate the second derivative there.

> **Watch out.** $k$ is the second derivative at the minimum, not $U$ or $U'$ there, and not its value at some other point; and the period carries the factor $2\\pi$.`,
    `在势能 $U(x)$ 的极小点 $x_0$ 附近作泰勒展开：$U'(x_0) = 0$，所以
$$U(x) \\approx U(x_0) + \\frac{1}{2}U''(x_0)(x - x_0)^2，\\qquad F = -\\frac{dU}{dx} \\approx -U''(x_0)(x - x_0)。$$
这个力相当于劲度系数 $k = U''(x_0)$ 的弹簧的力，所以小振动是简谐运动，
$$\\omega = \\sqrt{\\frac{U''(x_0)}{m}}，\\qquad T = \\frac{2\\pi}{\\omega}。$$
先解 $U'(x) = 0$ 求平衡位置，再在该处求二阶导数。

> **注意。** $k$ 是极小点处的二阶导数，不是该处的 $U$ 或 $U'$，也不是其他点处的值；周期中还有因子 $2\\pi$。`,
  ),
  generate(rng) {
    const c = rng.cycle(potCases);
    const x0 = c.kind === 0 ? Math.sqrt(c.a / c.b) : (2 * c.a) / c.b;
    const U2 = c.kind === 0 ? (2 * c.a) / x0 ** 3 : (6 * c.a) / x0 ** 4 - (2 * c.b) / x0 ** 3;
    const w = Math.sqrt(U2 / c.m);
    const T = (2 * Math.PI) / w;
    const U = c.kind === 0 ? `\\frac{${c.a}}{x} + ${c.b === 1 ? "" : c.b}x` : `\\frac{${c.a}}{x^2} - \\frac{${c.b}}{x}`;
    const Ud = c.kind === 0 ? `-\\frac{${c.a}}{x^2} + ${c.b}` : `-\\frac{${2 * c.a}}{x^3} + \\frac{${c.b}}{x^2}`;
    const Udd = c.kind === 0 ? `\\frac{${2 * c.a}}{x^3}` : `\\frac{${6 * c.a}}{x^4} - \\frac{${2 * c.b}}{x^3}`;
    const U2at1 = c.kind === 0 ? 2 * c.a : 6 * c.a - 2 * c.b;
    return quantityProblem({
      prompt: t(
        `A particle of mass $${c.m}\\ \\mathrm{kg}$ moves along the $x$-axis ($x > 0$) with potential energy $U = ${U}$, with $U$ in joules and $x$ in metres. Find the period of its small oscillations about its stable equilibrium.`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的质点沿 $x$ 轴（$x > 0$）运动，势能为 $U = ${U}$（$U$ 以焦耳为单位，$x$ 以米为单位）。求它在稳定平衡位置附近做小振动的周期。`,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(w),
          why: t("That is the angular frequency; the period is $\\frac{2\\pi}{\\omega}$.", "那是角频率；周期是 $\\frac{2\\pi}{\\omega}$。"),
        },
        {
          value: fq(1 / w),
          why: t("Keep the factor $2\\pi$: $T = 2\\pi\\sqrt{\\frac{m}{k}}$.", "要保留因子 $2\\pi$：$T = 2\\pi\\sqrt{\\frac{m}{k}}$。"),
        },
        ...maybe(
          U2at1 > 0 && Math.abs(x0 - 1) > 1e-9 ? 2 * Math.PI * Math.sqrt(c.m / U2at1) : 0,
          t(
            `Evaluate $U''$ at the equilibrium, $x_0 = ${show(fq(x0))}\\ \\mathrm{m}$, not at $x = 1$.`,
            `要在平衡位置 $x_0 = ${show(fq(x0))}\\ \\mathrm{m}$ 处求 $U''$，而不是在 $x = 1$ 处。`,
          ),
        ),
        {
          value: fq(2 * Math.PI * Math.sqrt((2 * c.m) / U2)),
          why: t(
            "$U \\approx \\frac{1}{2}U''(x - x_0)^2$, so $k = U''$ itself, not $\\frac{1}{2}U''$.",
            "$U \\approx \\frac{1}{2}U''(x - x_0)^2$，所以 $k = U''$ 本身，而不是 $\\frac{1}{2}U''$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$U' = ${Ud} = 0$ at $x_0 = ${show(fq(x0))}\\ \\mathrm{m}$. $U'' = ${Udd}$, so $k = U''(x_0) = ${show(fq(U2))}\\ \\mathrm{N/m}$. Then $\\omega = \\sqrt{\\frac{${show(fq(U2))}}{${c.m}}} = ${show(fq(w))}\\ \\mathrm{rad/s}$ and $T = \\frac{2\\pi}{\\omega} \\approx ${qty(fq(T), "s")}$.`,
          `$U' = ${Ud}$ 在 $x_0 = ${show(fq(x0))}\\ \\mathrm{m}$ 处为零。$U'' = ${Udd}$，所以 $k = U''(x_0) = ${show(fq(U2))}\\ \\mathrm{N/m}$。于是 $\\omega = \\sqrt{\\frac{${show(fq(U2))}}{${c.m}}} = ${show(fq(w))}\\ \\mathrm{rad/s}$，$T = \\frac{2\\pi}{\\omega} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `$U''(x_0) > 0$, so $x_0$ is a minimum and the equilibrium is stable; $2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${c.m}}{${show(fq(U2))}}} \\approx ${show(fq(2 * Math.PI * Math.sqrt(c.m / U2)))}\\ \\mathrm{s}$. ✓`,
          `$U''(x_0) > 0$，所以 $x_0$ 是极小点，平衡是稳定的；$2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${c.m}}{${show(fq(U2))}}} \\approx ${show(fq(2 * Math.PI * Math.sqrt(c.m / U2)))}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

const tunnelCases: readonly {
  readonly en: string;
  readonly zh: string;
  readonly R: number;
  readonly g: number;
  readonly ask: "cross" | "v" | "T";
}[] = [
  { en: "the Earth", zh: "地球", R: 6.37e6, g: 9.8, ask: "cross" },
  { en: "the Moon", zh: "月球", R: 1.74e6, g: 1.62, ask: "v" },
  { en: "Mars", zh: "火星", R: 3.39e6, g: 3.71, ask: "T" },
  { en: "the Earth", zh: "地球", R: 6.37e6, g: 9.8, ask: "v" },
  { en: "Mercury", zh: "水星", R: 2.44e6, g: 3.7, ask: "cross" },
  { en: "the Moon", zh: "月球", R: 1.74e6, g: 1.62, ask: "T" },
  { en: "Mars", zh: "火星", R: 3.39e6, g: 3.71, ask: "v" },
  { en: "Venus", zh: "金星", R: 6.05e6, g: 8.87, ask: "cross" },
  { en: "Mercury", zh: "水星", R: 2.44e6, g: 3.7, ask: "T" },
  { en: "the Moon", zh: "月球", R: 1.74e6, g: 1.62, ask: "cross" },
  { en: "Venus", zh: "金星", R: 6.05e6, g: 8.87, ask: "v" },
  { en: "the Earth", zh: "地球", R: 6.37e6, g: 9.8, ask: "T" },
];

const tunnelKP: KnowledgePointDef = {
  id: "falling-through-a-tunnel-in-a-planet",
  title: t("Falling through a tunnel in a planet", "穿过行星隧道的下落"),
  explanation: t(
    `Inside a uniform planet of radius $R$, only the mass closer to the centre pulls, so gravity at distance $r$ from the centre is $mg\\frac{r}{R}$, where $g$ is the field at the surface. In a straight frictionless tunnel through the centre, a dropped body feels
$$F = -\\frac{mg}{R}x,$$
a spring force with $k = \\frac{mg}{R}$. It oscillates from one end to the other with
$$\\omega = \\sqrt{\\frac{g}{R}}, \\qquad T = 2\\pi\\sqrt{\\frac{R}{g}},$$
the same period as a satellite skimming the surface. It crosses in half a period and passes the centre at $v = \\omega R = \\sqrt{gR}$.

> **Watch out.** Gravity is not constant along the tunnel: it falls to zero at the centre, so $\\sqrt{2gR}$ is wrong. A trip to the far side takes half a period, not a whole one.`,
    `在半径为 $R$ 的均匀行星内部，只有离中心更近的那部分质量产生引力，所以距中心 $r$ 处的重力为 $mg\\frac{r}{R}$，其中 $g$ 是表面的重力加速度。在穿过中心的光滑直隧道中，由静止释放的物体受力
$$F = -\\frac{mg}{R}x，$$
相当于劲度系数 $k = \\frac{mg}{R}$ 的弹簧的力。它在隧道两端之间振动，
$$\\omega = \\sqrt{\\frac{g}{R}}，\\qquad T = 2\\pi\\sqrt{\\frac{R}{g}}，$$
与贴着表面飞行的卫星周期相同。它用半个周期到达另一端，经过中心时速率为 $v = \\omega R = \\sqrt{gR}$。

> **注意。** 隧道中重力不是恒定的：它在中心减小到零，所以 $\\sqrt{2gR}$ 是错的。到达另一端用半个周期，而不是一个周期。`,
  ),
  generate(rng) {
    const c = rng.cycle(tunnelCases);
    const w = Math.sqrt(c.g / c.R);
    const T = (2 * Math.PI) / w;
    const Rtxt = `${show(fq(c.R / 1e6), 3)} \\times 10^{6}`;
    const ask =
      c.ask === "cross"
        ? t("How long, in minutes, does it take to reach the far side?", "它经过多少分钟到达另一端？")
        : c.ask === "T"
          ? t("Find the period, in minutes, of its motion back and forth.", "求它往返运动的周期（以分钟为单位）。")
          : t("How fast is it moving as it passes the centre?", "它经过中心时的速率是多少？");
    const ans = c.ask === "cross" ? T / 120 : c.ask === "T" ? T / 60 : w * c.R;
    return quantityProblem({
      prompt: t(
        `Imagine a straight frictionless tunnel through the centre of ${c.en}, treated as a uniform sphere of radius $${Rtxt}\\ \\mathrm{m}$ with $g = ${c.g}\\ \\mathrm{m/s^2}$ at its surface. A stone is dropped from rest into one end. ${ask.en}`,
        `设想一条穿过${c.zh}中心的光滑直隧道，把${c.zh}当作半径为 $${Rtxt}\\ \\mathrm{m}$ 的均匀球体，其表面 $g = ${c.g}\\ \\mathrm{m/s^2}$。一块石头从一端由静止落入隧道。${ask["zh-CN"]}`,
      ),
      answer: fq(ans),
      unit: c.ask === "v" ? "m/s" : "min",
      mistakes:
        c.ask === "v"
          ? [
              {
                value: fq(Math.sqrt(2 * c.g * c.R)),
                why: t(
                  "Gravity falls to zero at the centre; $\\sqrt{2gR}$ assumes it stays at $g$.",
                  "重力在中心减小到零；$\\sqrt{2gR}$ 假设它始终为 $g$。",
                ),
              },
              {
                value: fq(Math.sqrt((c.g * c.R) / 2)),
                why: t(
                  "The energy given up is $\\frac{1}{2}kR^2 = \\frac{1}{2}mgR$, so $v = \\sqrt{gR}$.",
                  "释放的能量是 $\\frac{1}{2}kR^2 = \\frac{1}{2}mgR$，所以 $v = \\sqrt{gR}$。",
                ),
              },
              {
                value: fq(w),
                why: t("Multiply $\\omega$ by the amplitude $R$: $v = \\omega R$.", "要用 $\\omega$ 乘以振幅 $R$：$v = \\omega R$。"),
              },
            ]
          : [
              {
                value: fq(c.ask === "cross" ? T / 60 : T / 120),
                why:
                  c.ask === "cross"
                    ? t(
                        "A whole period brings it back; the far side is half a period away.",
                        "一个完整周期后它回到起点；到达另一端只需半个周期。",
                      )
                    : t(
                        "Half a period takes it only to the far side; a period is the round trip.",
                        "半个周期只到达另一端；周期是往返一次。",
                      ),
              },
              {
                value: fq(c.ask === "cross" ? T / 2 : T),
                why: t("That is in seconds; give the time in minutes.", "那是以秒为单位的；要以分钟为单位。"),
              },
              {
                value: fq(((c.ask === "cross" ? 0.5 : 1) * Math.sqrt((2 * c.R) / c.g)) / 60),
                why: t(
                  "Gravity is not constant inside: the motion is simple harmonic, $T = 2\\pi\\sqrt{\\frac{R}{g}}$.",
                  "内部重力不是恒定的：运动是简谐的，$T = 2\\pi\\sqrt{\\frac{R}{g}}$。",
                ),
              },
            ],
      solution: withCheck(
        t(
          `$\\omega = \\sqrt{\\frac{g}{R}} = \\sqrt{\\frac{${c.g}}{${Rtxt}}} = ${show(fq(w))}\\ \\mathrm{rad/s}$, so $T = \\frac{2\\pi}{\\omega} = ${show(fq(T))}\\ \\mathrm{s}$. ${c.ask === "cross" ? `It reaches the far side in $\\frac{T}{2} = ${show(fq(T / 2))}\\ \\mathrm{s} \\approx ${qty(fq(ans), "min")}$.` : c.ask === "T" ? `That is $${qty(fq(ans), "min")}$.` : `At the centre, $v = \\omega R = ${show(fq(w))} \\times ${Rtxt} \\approx ${qty(fq(ans), "m/s")}$.`}`,
          `$\\omega = \\sqrt{\\frac{g}{R}} = \\sqrt{\\frac{${c.g}}{${Rtxt}}} = ${show(fq(w))}\\ \\mathrm{rad/s}$，所以 $T = \\frac{2\\pi}{\\omega} = ${show(fq(T))}\\ \\mathrm{s}$。${c.ask === "cross" ? `它在 $\\frac{T}{2} = ${show(fq(T / 2))}\\ \\mathrm{s} \\approx ${qty(fq(ans), "min")}$ 后到达另一端。` : c.ask === "T" ? `即 $${qty(fq(ans), "min")}$。` : `经过中心时 $v = \\omega R = ${show(fq(w))} \\times ${Rtxt} \\approx ${qty(fq(ans), "m/s")}$。`}`,
        ),
        c.ask === "v"
          ? t(
              `Energy: the stone gives up $\\frac{1}{2}kR^2 = \\frac{1}{2}mgR$, so $v = \\sqrt{gR} = ${show(fq(Math.sqrt(c.g * c.R)))}\\ \\mathrm{m/s}$. ✓`,
              `用能量验算：石头释放 $\\frac{1}{2}kR^2 = \\frac{1}{2}mgR$ 的能量，所以 $v = \\sqrt{gR} = ${show(fq(Math.sqrt(c.g * c.R)))}\\ \\mathrm{m/s}$。✓`,
            )
          : t(
              `A satellite skimming the surface has $\\frac{v^2}{R} = g$ and period $\\frac{2\\pi R}{\\sqrt{gR}} = ${show(fq((2 * Math.PI * c.R) / Math.sqrt(c.g * c.R)))}\\ \\mathrm{s}$, the same as $T$. ✓`,
              `贴着表面飞行的卫星满足 $\\frac{v^2}{R} = g$，周期为 $\\frac{2\\pi R}{\\sqrt{gR}} = ${show(fq((2 * Math.PI * c.R) / Math.sqrt(c.g * c.R)))}\\ \\mathrm{s}$，与 $T$ 相同。✓`,
            ),
      ),
    });
  },
};

/** uTubeFigure draws a U-tube with the liquid pushed down in the left arm and up in the right, the length L measured along the liquid column. */
const uTubeFigure = () => {
  const body = [
    `<path d="M60 20 V130 A50 50 0 0 0 160 130 V20 M84 20 V130 A26 26 0 0 0 136 130 V20" stroke-width="1.5"/>`,
    `<path d="M60 84 H84 M136 36 H160" stroke-width="1.5"/>`,
    `<path d="M72 84 V130 A38 38 0 0 0 148 130 V36" stroke-width="1" stroke-dasharray="4 3"/>`,
    `<path d="M40 60 H200" stroke-width="0.8" stroke-dasharray="2 3"/>`,
    `<path d="M178 40 V56" stroke-width="1"/>`,
    arrowHead(178, 36, 0, -1),
    arrowHead(178, 60, 0, 1),
    label(186, 52, "x", "start"),
    label(110, 196, "L"),
  ].join("");
  return fig(
    svg(240, 204, body),
    "A U-tube of uniform bore. The liquid stands a distance x above the equilibrium level in the right arm and x below it in the left; L is the length of the whole liquid column measured along the tube.",
    "内径均匀的 U 形管。右管液面比平衡位置高 x，左管低 x；L 是沿管测量的整个液柱的长度。",
  );
};

const tubeCases: readonly { readonly L: number; readonly V: number; readonly A: number }[] = [
  { L: 0.4, V: 0, A: 0 },
  { L: 0, V: 120, A: 2 },
  { L: 1.2, V: 0, A: 0 },
  { L: 0, V: 50, A: 1 },
  { L: 0.25, V: 0, A: 0 },
  { L: 0, V: 300, A: 4 },
  { L: 0.8, V: 0, A: 0 },
  { L: 0, V: 90, A: 1.5 },
  { L: 2, V: 0, A: 0 },
  { L: 0, V: 160, A: 5 },
  { L: 0.6, V: 0, A: 0 },
  { L: 0, V: 450, A: 3 },
];

const tubeKP: KnowledgePointDef = {
  id: "liquid-oscillating-in-a-u-tube",
  title: t("Liquid oscillating in a U-tube", "U 形管中振荡的液体"),
  explanation: t(
    `Liquid of density $\\rho$ fills a length $L$ of a U-tube of cross-section $A$. When one surface rises $x$, the other falls $x$, so a column $2x$ high is unbalanced and pushes back with force $\\rho gA(2x)$. The whole liquid, of mass $\\rho AL$, moves together:
$$\\rho AL\\,\\ddot{x} = -2\\rho gA\\,x \\quad\\Rightarrow\\quad \\omega = \\sqrt{\\frac{2g}{L}}, \\qquad T = 2\\pi\\sqrt{\\frac{L}{2g}}.$$
The density and the bore cancel; only the length of the column matters. If you are given the volume $V$, then $L = \\frac{V}{A}$.

> **Watch out.** The restoring column is $2x$ high, not $x$: the surface on the other side falls as this one rises. And all the liquid moves, not only the part above the equilibrium level.`,
    `密度为 $\\rho$ 的液体充满横截面积为 $A$ 的 U 形管中长为 $L$ 的一段。当一侧液面升高 $x$ 时，另一侧下降 $x$，于是高为 $2x$ 的液柱不再平衡，产生回复力 $\\rho gA(2x)$。全部液体（质量 $\\rho AL$）一起运动：
$$\\rho AL\\,\\ddot{x} = -2\\rho gA\\,x \\quad\\Rightarrow\\quad \\omega = \\sqrt{\\frac{2g}{L}}，\\qquad T = 2\\pi\\sqrt{\\frac{L}{2g}}。$$
密度和管径都被约去，只有液柱的长度有关。若已知体积 $V$，则 $L = \\frac{V}{A}$。

> **注意。** 产生回复力的液柱高 $2x$ 而不是 $x$：这一侧升高时另一侧下降。而且全部液体都在运动，不只是平衡位置以上的部分。`,
  ),
  generate(rng) {
    const c = rng.cycle(tubeCases);
    const L = c.L > 0 ? c.L : c.V / c.A / 100;
    const T = 2 * Math.PI * Math.sqrt(L / (2 * G));
    return {
      ...quantityProblem({
        prompt:
          c.L > 0
            ? t(
                `Water fills a length of $${c.L}\\ \\mathrm{m}$, measured along the tube, of a U-tube of uniform bore. The water on one side is pushed down a little and let go. Ignoring friction, find the period of its oscillation. ${takeG.en}`,
                `水充满内径均匀的 U 形管中沿管测量长为 $${c.L}\\ \\mathrm{m}$ 的一段。把一侧的水面稍稍压下后放开。不计摩擦，求水振荡的周期。${takeG["zh-CN"]}`,
              )
            : t(
                `A U-tube of uniform cross-section $${c.A}\\ \\mathrm{cm^2}$ holds $${c.V}\\ \\mathrm{cm^3}$ of mercury. The mercury on one side is pushed down a little and let go. Ignoring friction, find the period of its oscillation. ${takeG.en}`,
                `横截面积均匀、为 $${c.A}\\ \\mathrm{cm^2}$ 的 U 形管中装有 $${c.V}\\ \\mathrm{cm^3}$ 水银。把一侧的水银面稍稍压下后放开。不计摩擦，求水银振荡的周期。${takeG["zh-CN"]}`,
              ),
        answer: fq(T),
        unit: "s",
        mistakes: [
          {
            value: fq(2 * Math.PI * Math.sqrt(L / G)),
            why: t(
              "The unbalanced column is $2x$ high, so $\\omega^2 = \\frac{2g}{L}$, not $\\frac{g}{L}$.",
              "不平衡的液柱高 $2x$，所以 $\\omega^2 = \\frac{2g}{L}$，而不是 $\\frac{g}{L}$。",
            ),
          },
          {
            value: fq(2 * Math.PI * Math.sqrt((2 * L) / G)),
            why: t(
              "$\\omega^2 = \\frac{2g}{L}$, so $T = 2\\pi\\sqrt{\\frac{L}{2g}}$: the $2$ goes under $g$.",
              "$\\omega^2 = \\frac{2g}{L}$，所以 $T = 2\\pi\\sqrt{\\frac{L}{2g}}$：$2$ 在 $g$ 一侧。",
            ),
          },
          { value: fq(Math.sqrt(L / (2 * G))), why: t("Keep the factor $2\\pi$.", "要保留因子 $2\\pi$。") },
          ...maybe(
            c.L > 0 ? 0 : 2 * Math.PI * Math.sqrt(c.V / c.A / (2 * G)),
            t("$\\frac{V}{A}$ is in centimetres: turn it into metres.", "$\\frac{V}{A}$ 的单位是厘米：要换算成米。"),
          ),
        ],
        solution: withCheck(
          t(
            `${c.L > 0 ? "" : `The column is $L = \\frac{V}{A} = \\frac{${c.V}}{${c.A}} = ${show(fq(L * 100))}\\ \\mathrm{cm} = ${show(fq(L))}\\ \\mathrm{m}$ long; the density cancels. `}$T = 2\\pi\\sqrt{\\frac{L}{2g}} = 2\\pi\\sqrt{\\frac{${show(fq(L))}}{2 \\times 9.8}} \\approx ${qty(fq(T), "s")}$.`,
            `${c.L > 0 ? "" : `液柱长 $L = \\frac{V}{A} = \\frac{${c.V}}{${c.A}} = ${show(fq(L * 100))}\\ \\mathrm{cm} = ${show(fq(L))}\\ \\mathrm{m}$；密度被约去。`}$T = 2\\pi\\sqrt{\\frac{L}{2g}} = 2\\pi\\sqrt{\\frac{${show(fq(L))}}{2 \\times 9.8}} \\approx ${qty(fq(T), "s")}$。`,
          ),
          t(
            `It is the period of a pendulum of length $\\frac{L}{2} = ${show(fq(L / 2))}\\ \\mathrm{m}$: $2\\pi\\sqrt{\\frac{${show(fq(L / 2))}}{9.8}} \\approx ${show(fq(2 * Math.PI * Math.sqrt(L / 2 / G)))}\\ \\mathrm{s}$. ✓`,
            `它等于摆长 $\\frac{L}{2} = ${show(fq(L / 2))}\\ \\mathrm{m}$ 的单摆的周期：$2\\pi\\sqrt{\\frac{${show(fq(L / 2))}}{9.8}} \\approx ${show(fq(2 * Math.PI * Math.sqrt(L / 2 / G)))}\\ \\mathrm{s}$。✓`,
          ),
        ),
      }),
      figure: uTubeFigure(),
    };
  },
};

/** oscillationsFromPotentialEnergy is the topic of small oscillations found from a potential energy, $\omega = \sqrt{U''/m}$, through a tunnel in a planet and of liquid in a U-tube. */
export const oscillationsFromPotentialEnergy: TopicDef = {
  id: "oscillations-from-potential-energy",
  title: t("Oscillations from Potential Energy", "由势能求振动"),
  summary: t(
    "Find the period of small oscillations from $\\omega = \\sqrt{U''(x_0)/m}$, of a body falling through a tunnel in a planet, and of liquid in a U-tube.",
    "由 $\\omega = \\sqrt{U''(x_0)/m}$ 求小振动的周期，并求穿过行星隧道下落的物体和 U 形管中液体的振动周期。",
  ),
  strand: "mechanics",
  prerequisites: ["shm-from-the-differential-equation", "gravitation-with-calculus"],
  encompasses: [{ topic: "shm-from-the-differential-equation", weight: 0.2 }],
  intro: t(
    `Almost anything disturbed a little from a stable equilibrium oscillates: atoms in a molecule, water in a pipe, a stone in a tunnel through a planet. Near the bottom of any potential well the energy is close to a parabola, so the motion is simple harmonic.

In this lesson we find the period of such oscillations from the forces or the potential energy.`,
    `几乎任何物体在稳定平衡位置附近受到小扰动都会振动：分子中的原子、管中的水、穿过行星隧道的石头。在任何势阱的底部附近，势能都接近抛物线，所以运动是简谐的。

这节课由力或势能求这类振动的周期。`,
  ),
  knowledgePoints: [potKP, tunnelKP, tubeKP],
};

// Energy of elliptical orbits

const GN = 6.67e-11;

const centres: readonly {
  readonly en: string;
  readonly zh: string;
  readonly M: number;
  readonly Mm: number;
  readonly Me: number;
  readonly R: number;
}[] = [
  { en: "the Earth", zh: "地球", M: 5.97e24, Mm: 5.97, Me: 24, R: 6.37e6 },
  { en: "Mars", zh: "火星", M: 6.42e23, Mm: 6.42, Me: 23, R: 3.39e6 },
  { en: "the Moon", zh: "月球", M: 7.35e22, Mm: 7.35, Me: 22, R: 1.74e6 },
];

const ellipseCases: readonly { readonly c: number; readonly m: number; readonly hp: number; readonly ha: number }[] = [
  { c: 0, m: 1000, hp: 300, ha: 2000 },
  { c: 0, m: 500, hp: 200, ha: 35786 },
  { c: 1, m: 800, hp: 400, ha: 6000 },
  { c: 0, m: 2500, hp: 500, ha: 1500 },
  { c: 2, m: 300, hp: 100, ha: 3000 },
  { c: 0, m: 4000, hp: 1000, ha: 20000 },
  { c: 1, m: 1200, hp: 300, ha: 1200 },
  { c: 2, m: 1500, hp: 50, ha: 500 },
  { c: 0, m: 150, hp: 600, ha: 7000 },
  { c: 1, m: 600, hp: 2000, ha: 20000 },
  { c: 0, m: 6000, hp: 250, ha: 400 },
  { c: 2, m: 900, hp: 200, ha: 10000 },
];

const kmLine = (c: { readonly hp: number; readonly ha: number }) =>
  t(
    `$${c.hp}\\ \\mathrm{km}$ above the surface at its lowest and $${c.ha}\\ \\mathrm{km}$ at its highest`,
    `最低点离表面 $${c.hp}\\ \\mathrm{km}$，最高点离表面 $${c.ha}\\ \\mathrm{km}$`,
  );

const ellipseEnergyKP: KnowledgePointDef = {
  id: "energy-of-an-elliptical-orbit",
  title: t("The energy of an elliptical orbit", "椭圆轨道的能量"),
  explanation: t(
    `At periapsis and apoapsis the velocity is at right angles to the radius, so conservation of angular momentum gives $v_pr_p = v_ar_a$, and conservation of energy
$$\\frac{1}{2}mv_p^2 - \\frac{GMm}{r_p} = \\frac{1}{2}mv_a^2 - \\frac{GMm}{r_a}.$$
Solving these two gives the total energy, which depends only on the semi-major axis $a = \\frac{r_p + r_a}{2}$:
$$E = -\\frac{GMm}{2a} = -\\frac{GMm}{r_p + r_a}.$$
For a circle, $a = r$ and this is the familiar $-\\frac{GMm}{2r}$.

> **Watch out.** Distances are from the centre of the planet: add its radius to heights above the surface. And $2a = r_p + r_a$, so the energy is $-\\frac{GMm}{r_p + r_a}$, not $-\\frac{GMm}{2(r_p + r_a)}$.`,
    `在近点和远点，速度与半径垂直，所以角动量守恒给出 $v_pr_p = v_ar_a$，能量守恒给出
$$\\frac{1}{2}mv_p^2 - \\frac{GMm}{r_p} = \\frac{1}{2}mv_a^2 - \\frac{GMm}{r_a}。$$
联立两式可得总能量，它只取决于半长轴 $a = \\frac{r_p + r_a}{2}$：
$$E = -\\frac{GMm}{2a} = -\\frac{GMm}{r_p + r_a}。$$
对圆轨道，$a = r$，这就是熟悉的 $-\\frac{GMm}{2r}$。

> **注意。** 距离是从行星中心算起的：离表面的高度要加上行星半径。$2a = r_p + r_a$，所以能量是 $-\\frac{GMm}{r_p + r_a}$，而不是 $-\\frac{GMm}{2(r_p + r_a)}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(ellipseCases);
    const p = centres[c.c] ?? centres[0];
    const M = p?.M ?? 5.97e24;
    const R = p?.R ?? 6.37e6;
    const rp = R + c.hp * 1e3;
    const ra = R + c.ha * 1e3;
    const E = (-GN * M * c.m) / (rp + ra);
    return quantityProblem({
      prompt: t(
        `A satellite of mass $${c.m}\\ \\mathrm{kg}$ orbits ${p?.en} (mass $${sci(p?.Mm ?? 5.97, p?.Me ?? 24)}\\ \\mathrm{kg}$, radius $${show(fq(R / 1e3))}\\ \\mathrm{km}$) on an ellipse, ${kmLine(c).en}. Find its total mechanical energy, taking the potential energy as zero far away. Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的卫星沿椭圆轨道绕${p?.zh}（质量 $${sci(p?.Mm ?? 5.97, p?.Me ?? 24)}\\ \\mathrm{kg}$，半径 $${show(fq(R / 1e3))}\\ \\mathrm{km}$）运行，${kmLine(c)["zh-CN"]}。取无穷远处势能为零，求它的总机械能。取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。`,
      ),
      answer: fq(E),
      unit: "J",
      mistakes: [
        {
          value: fq((-GN * M * c.m) / (c.hp * 1e3 + c.ha * 1e3)),
          why: t(
            "Measure the distances from the planet's centre: add its radius to each height.",
            "距离要从行星中心算起：每个高度都要加上行星半径。",
          ),
        },
        {
          value: fq((-GN * M * c.m) / (2 * (rp + ra))),
          why: t("$2a = r_p + r_a$, so $E = -\\frac{GMm}{r_p + r_a}$.", "$2a = r_p + r_a$，所以 $E = -\\frac{GMm}{r_p + r_a}$。"),
        },
        {
          value: fq((-GN * M * c.m) / (2 * rp)),
          why: t(
            "That is the energy of a circular orbit at periapsis; the ellipse's energy depends on $a = \\frac{r_p + r_a}{2}$.",
            "那是近点处圆轨道的能量；椭圆轨道的能量取决于 $a = \\frac{r_p + r_a}{2}$。",
          ),
        },
        { value: fq((GN * M * c.m) / (rp + ra)), why: t("A bound orbit has negative total energy.", "束缚轨道的总能量为负。") },
      ],
      solution: withCheck(
        t(
          `$r_p = ${show(fq(rp))}\\ \\mathrm{m}$ and $r_a = ${show(fq(ra))}\\ \\mathrm{m}$, so $E = -\\frac{GMm}{r_p + r_a} = -\\frac{6.67 \\times 10^{-11} \\times ${sci(p?.Mm ?? 5.97, p?.Me ?? 24)} \\times ${c.m}}{${show(fq(rp + ra))}} \\approx ${qty(fq(E), "J")}$.`,
          `$r_p = ${show(fq(rp))}\\ \\mathrm{m}$，$r_a = ${show(fq(ra))}\\ \\mathrm{m}$，所以 $E = -\\frac{GMm}{r_p + r_a} = -\\frac{6.67 \\times 10^{-11} \\times ${sci(p?.Mm ?? 5.97, p?.Me ?? 24)} \\times ${c.m}}{${show(fq(rp + ra))}} \\approx ${qty(fq(E), "J")}$。`,
        ),
        t(
          `The energy lies between those of circular orbits at $r_p$ and $r_a$: $${show(fq((-GN * M * c.m) / (2 * rp)))}$ and $${show(fq((-GN * M * c.m) / (2 * ra)))}\\ \\mathrm{J}$. ✓`,
          `这个能量介于半径为 $r_p$ 和 $r_a$ 的圆轨道能量 $${show(fq((-GN * M * c.m) / (2 * rp)))}$ 与 $${show(fq((-GN * M * c.m) / (2 * ra)))}\\ \\mathrm{J}$ 之间。✓`,
        ),
      ),
    });
  },
};

const visCases: readonly { readonly c: number; readonly hp: number; readonly ha: number; readonly h: number }[] = [
  { c: 0, hp: 300, ha: 2000, h: 1000 },
  { c: 0, hp: 200, ha: 35786, h: 20000 },
  { c: 1, hp: 400, ha: 6000, h: 2000 },
  { c: 0, hp: 500, ha: 1500, h: 500 },
  { c: 2, hp: 100, ha: 3000, h: 1500 },
  { c: 0, hp: 1000, ha: 20000, h: 20000 },
  { c: 1, hp: 300, ha: 1200, h: 800 },
  { c: 2, hp: 50, ha: 500, h: 50 },
  { c: 0, hp: 600, ha: 7000, h: 3000 },
  { c: 1, hp: 2000, ha: 20000, h: 10000 },
  { c: 0, hp: 250, ha: 400, h: 300 },
  { c: 2, hp: 200, ha: 10000, h: 5000 },
];

const visKP: KnowledgePointDef = {
  id: "speed-anywhere-on-an-elliptical-orbit",
  title: t("The speed anywhere on an elliptical orbit", "椭圆轨道上任意位置的速率"),
  explanation: t(
    `The total energy is the same at every point of the orbit, $\\frac{1}{2}mv^2 - \\frac{GMm}{r} = -\\frac{GMm}{2a}$, so the speed at distance $r$ from the centre is
$$v = \\sqrt{GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)},$$
with $a = \\frac{r_p + r_a}{2}$. The satellite is fastest at periapsis and slowest at apoapsis.

> **Watch out.** $\\sqrt{\\frac{GM}{r}}$ is the speed of a circular orbit at $r$; on an ellipse the speed also depends on $a$. Use distances from the centre, in metres.`,
    `总能量在轨道上每一点都相同，$\\frac{1}{2}mv^2 - \\frac{GMm}{r} = -\\frac{GMm}{2a}$，所以距中心 $r$ 处的速率为
$$v = \\sqrt{GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)}，$$
其中 $a = \\frac{r_p + r_a}{2}$。卫星在近点最快，在远点最慢。

> **注意。** $\\sqrt{\\frac{GM}{r}}$ 是半径为 $r$ 的圆轨道的速率；在椭圆轨道上，速率还取决于 $a$。距离要从中心算起，以米为单位。`,
  ),
  generate(rng) {
    const c = rng.cycle(visCases);
    const p = centres[c.c] ?? centres[0];
    const M = p?.M ?? 5.97e24;
    const R = p?.R ?? 6.37e6;
    const rp = R + c.hp * 1e3;
    const ra = R + c.ha * 1e3;
    const r = R + c.h * 1e3;
    const a = (rp + ra) / 2;
    const v = Math.sqrt(GN * M * (2 / r - 1 / a));
    return quantityProblem({
      prompt: t(
        `A satellite orbits ${p?.en} (mass $${sci(p?.Mm ?? 5.97, p?.Me ?? 24)}\\ \\mathrm{kg}$, radius $${show(fq(R / 1e3))}\\ \\mathrm{km}$) on an ellipse, ${kmLine(c).en}. How fast is it moving when it is $${c.h}\\ \\mathrm{km}$ above the surface? Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.`,
        `卫星沿椭圆轨道绕${p?.zh}（质量 $${sci(p?.Mm ?? 5.97, p?.Me ?? 24)}\\ \\mathrm{kg}$，半径 $${show(fq(R / 1e3))}\\ \\mathrm{km}$）运行，${kmLine(c)["zh-CN"]}。它离表面 $${c.h}\\ \\mathrm{km}$ 时速率是多少？取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        ...maybe(
          Math.abs(r - a) < 1 ? 0 : Math.sqrt((GN * M) / r),
          t(
            "$\\sqrt{\\frac{GM}{r}}$ is for a circular orbit; on the ellipse use $\\sqrt{GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)}$.",
            "$\\sqrt{\\frac{GM}{r}}$ 适用于圆轨道；在椭圆轨道上要用 $\\sqrt{GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)}$。",
          ),
        ),
        ...maybe(
          Math.sqrt(GN * M * (2 / r - 2 / (rp + ra) / 2)),
          t(
            "$a$ is half of $r_p + r_a$: $\\frac{1}{a} = \\frac{2}{r_p + r_a}$.",
            "$a$ 是 $r_p + r_a$ 的一半：$\\frac{1}{a} = \\frac{2}{r_p + r_a}$。",
          ),
        ),
        ...maybe(
          Math.sqrt(GN * M * (2 / (c.h * 1e3) - 1 / a)),
          t("Measure $r$ from the planet's centre, not from its surface.", "$r$ 要从行星中心算起，而不是从表面算起。"),
        ),
        ...maybe(
          Math.sqrt((2 * GN * M) / r),
          t("That is the escape speed; a bound orbit has $\\frac{1}{a}$ subtracted.", "那是逃逸速度；束缚轨道还要减去 $\\frac{1}{a}$。"),
        ),
      ],
      solution: withCheck(
        t(
          `$a = \\frac{r_p + r_a}{2} = \\frac{${show(fq(rp))} + ${show(fq(ra))}}{2} = ${show(fq(a))}\\ \\mathrm{m}$ and $r = ${show(fq(r))}\\ \\mathrm{m}$. $v = \\sqrt{GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)} \\approx ${qty(fq(v), "m/s")}$.`,
          `$a = \\frac{r_p + r_a}{2} = \\frac{${show(fq(rp))} + ${show(fq(ra))}}{2} = ${show(fq(a))}\\ \\mathrm{m}$，$r = ${show(fq(r))}\\ \\mathrm{m}$。$v = \\sqrt{GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `It lies between the speeds at apoapsis and periapsis, $${show(fq(Math.sqrt(GN * M * (2 / ra - 1 / a))))}$ and $${show(fq(Math.sqrt(GN * M * (2 / rp - 1 / a))))}\\ \\mathrm{m/s}$, whose product with their radii agree: $v_pr_p = v_ar_a = ${show(fq(Math.sqrt(GN * M * (2 / rp - 1 / a)) * rp))}$. ✓`,
          `它介于远点和近点的速率 $${show(fq(Math.sqrt(GN * M * (2 / ra - 1 / a))))}$ 与 $${show(fq(Math.sqrt(GN * M * (2 / rp - 1 / a))))}\\ \\mathrm{m/s}$ 之间，二者与各自半径的乘积相等：$v_pr_p = v_ar_a = ${show(fq(Math.sqrt(GN * M * (2 / rp - 1 / a)) * rp))}$。✓`,
        ),
      ),
    });
  },
};

const burnCases: readonly { readonly c: number; readonly h1: number; readonly h2: number }[] = [
  { c: 0, h1: 300, h2: 35786 },
  { c: 0, h1: 200, h2: 2000 },
  { c: 1, h1: 300, h2: 17000 },
  { c: 0, h1: 500, h2: 20200 },
  { c: 2, h1: 100, h2: 2000 },
  { c: 0, h1: 400, h2: 1000 },
  { c: 1, h1: 500, h2: 5000 },
  { c: 2, h1: 50, h2: 300 },
  { c: 0, h1: 1000, h2: 10000 },
  { c: 1, h1: 200, h2: 1000 },
  { c: 0, h1: 250, h2: 384000 },
  { c: 2, h1: 200, h2: 6000 },
];

const burnKP: KnowledgePointDef = {
  id: "speed-boost-to-raise-an-orbit",
  title: t("The speed boost that raises an orbit", "抬高轨道所需的速度增量"),
  explanation: t(
    `To move from a circular orbit of radius $r_1$ to a higher one at $r_2$, a spacecraft first fires its engine forwards to enter an ellipse with periapsis $r_1$ and apoapsis $r_2$, the transfer orbit. At periapsis of that ellipse the vis-viva equation with $a = \\frac{r_1 + r_2}{2}$ gives
$$v_p = \\sqrt{GM\\left(\\frac{2}{r_1} - \\frac{2}{r_1 + r_2}\\right)} = \\sqrt{\\frac{GM}{r_1}}\\sqrt{\\frac{2r_2}{r_1 + r_2}},$$
so the boost needed is $\\Delta v = v_p - \\sqrt{\\frac{GM}{r_1}}$.

> **Watch out.** The boost is not the difference between the two circular speeds: the higher circle is slower. The spacecraft must speed up to climb, and it slows as it climbs.`,
    `要从半径为 $r_1$ 的圆轨道转移到更高的半径为 $r_2$ 的圆轨道，航天器先向前点火，进入近点为 $r_1$、远点为 $r_2$ 的椭圆，即转移轨道。在这个椭圆的近点，用 $a = \\frac{r_1 + r_2}{2}$ 代入活力公式得
$$v_p = \\sqrt{GM\\left(\\frac{2}{r_1} - \\frac{2}{r_1 + r_2}\\right)} = \\sqrt{\\frac{GM}{r_1}}\\sqrt{\\frac{2r_2}{r_1 + r_2}}，$$
所以所需的速度增量为 $\\Delta v = v_p - \\sqrt{\\frac{GM}{r_1}}$。

> **注意。** 速度增量不是两个圆轨道速率之差：较高的圆轨道速率反而较小。航天器必须加速才能上升，上升时又会变慢。`,
  ),
  generate(rng) {
    const c = rng.cycle(burnCases);
    const p = centres[c.c] ?? centres[0];
    const M = p?.M ?? 5.97e24;
    const R = p?.R ?? 6.37e6;
    const r1 = R + c.h1 * 1e3;
    const r2 = R + c.h2 * 1e3;
    const v1 = Math.sqrt((GN * M) / r1);
    const vp = v1 * Math.sqrt((2 * r2) / (r1 + r2));
    const dv = vp - v1;
    return quantityProblem({
      prompt: t(
        `A spacecraft is in a circular orbit $${c.h1}\\ \\mathrm{km}$ above ${p?.en} (mass $${sci(p?.Mm ?? 5.97, p?.Me ?? 24)}\\ \\mathrm{kg}$, radius $${show(fq(R / 1e3))}\\ \\mathrm{km}$). A short burn puts it on an ellipse whose highest point is $${c.h2}\\ \\mathrm{km}$ above the surface. By how much must the burn increase its speed? Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.`,
        `航天器在${p?.zh}（质量 $${sci(p?.Mm ?? 5.97, p?.Me ?? 24)}\\ \\mathrm{kg}$，半径 $${show(fq(R / 1e3))}\\ \\mathrm{km}$）上方 $${c.h1}\\ \\mathrm{km}$ 的圆轨道上运行。一次短时点火使它进入最高点离表面 $${c.h2}\\ \\mathrm{km}$ 的椭圆轨道。点火必须使它的速率增加多少？取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。`,
      ),
      answer: fq(dv),
      unit: "m/s",
      mistakes: [
        {
          value: fq(vp),
          why: t(
            "That is the speed after the burn; subtract the circular speed it already had.",
            "那是点火后的速率；要减去原来的圆轨道速率。",
          ),
        },
        {
          value: fq(v1 - Math.sqrt((GN * M) / r2)),
          why: t(
            "The difference of the circular speeds is not the boost: the craft must speed up to climb onto the ellipse.",
            "两个圆轨道速率之差不是所需的速度增量：航天器必须加速才能进入椭圆轨道上升。",
          ),
        },
        {
          value: fq(v1 * (Math.SQRT2 - 1)),
          why: t(
            "$\\sqrt{2}$ times the circular speed would escape altogether; the ellipse needs only $\\sqrt{\\frac{2r_2}{r_1 + r_2}}$ times it.",
            "圆轨道速率的 $\\sqrt{2}$ 倍就会完全逃逸；椭圆轨道只需要它的 $\\sqrt{\\frac{2r_2}{r_1 + r_2}}$ 倍。",
          ),
        },
        ...maybe(
          Math.sqrt((GN * M) / (c.h1 * 1e3)) * (Math.sqrt((2 * c.h2) / (c.h1 + c.h2)) - 1),
          t("Measure the radii from the planet's centre.", "半径要从行星中心算起。"),
        ),
      ],
      solution: withCheck(
        t(
          `$r_1 = ${show(fq(r1))}\\ \\mathrm{m}$, $r_2 = ${show(fq(r2))}\\ \\mathrm{m}$. The circular speed is $\\sqrt{\\frac{GM}{r_1}} = ${show(fq(v1))}\\ \\mathrm{m/s}$; at periapsis of the ellipse $v_p = ${show(fq(v1))} \\times \\sqrt{\\frac{2r_2}{r_1 + r_2}} = ${show(fq(vp))}\\ \\mathrm{m/s}$. So $\\Delta v \\approx ${qty(fq(dv), "m/s")}$.`,
          `$r_1 = ${show(fq(r1))}\\ \\mathrm{m}$，$r_2 = ${show(fq(r2))}\\ \\mathrm{m}$。圆轨道速率 $\\sqrt{\\frac{GM}{r_1}} = ${show(fq(v1))}\\ \\mathrm{m/s}$；椭圆近点处 $v_p = ${show(fq(v1))} \\times \\sqrt{\\frac{2r_2}{r_1 + r_2}} = ${show(fq(vp))}\\ \\mathrm{m/s}$。所以 $\\Delta v \\approx ${qty(fq(dv), "m/s")}$。`,
        ),
        t(
          `At apoapsis $v_a = \\frac{v_pr_1}{r_2} = ${show(fq((vp * r1) / r2))}\\ \\mathrm{m/s}$, and energy checks: $\\frac{1}{2}v_p^2 - \\frac{GM}{r_1}$ and $\\frac{1}{2}v_a^2 - \\frac{GM}{r_2}$ both equal $${show(fq((-GN * M) / (r1 + r2)))}\\ \\mathrm{J/kg}$. ✓`,
          `在远点 $v_a = \\frac{v_pr_1}{r_2} = ${show(fq((vp * r1) / r2))}\\ \\mathrm{m/s}$，能量验算：$\\frac{1}{2}v_p^2 - \\frac{GM}{r_1}$ 与 $\\frac{1}{2}v_a^2 - \\frac{GM}{r_2}$ 都等于 $${show(fq((-GN * M) / (r1 + r2)))}\\ \\mathrm{J/kg}$。✓`,
        ),
      ),
    });
  },
};

/** energyOfEllipticalOrbits is the topic of the energy $-GMm/2a$ of an elliptical orbit, the speed at any point and the boost onto a transfer orbit. */
export const energyOfEllipticalOrbits: TopicDef = {
  id: "energy-of-elliptical-orbits",
  title: t("Energy of Elliptical Orbits", "椭圆轨道的能量"),
  summary: t(
    "Use conservation of energy and angular momentum to find the energy $-GMm/2a$ of an elliptical orbit, the speed anywhere on it, and the boost that raises an orbit.",
    "用能量守恒和角动量守恒求椭圆轨道的能量 $-GMm/2a$、轨道上任意位置的速率，以及抬高轨道所需的速度增量。",
  ),
  strand: "mechanics",
  prerequisites: ["gravitation-with-calculus", "keplers-laws"],
  encompasses: [
    { topic: "gravitation-with-calculus", weight: 0.2 },
    { topic: "keplers-laws", weight: 0.2 },
  ],
  intro: t(
    `Most orbits are not circles. A satellite on its way to geostationary orbit, a comet, a probe to Mars: each follows an ellipse, racing at its closest point and dawdling at its farthest. Two conservation laws, of energy and of angular momentum, tell us everything about its speed.

In this lesson we apply them to elliptical orbits.`,
    `大多数轨道不是圆。前往地球同步轨道的卫星、彗星、飞往火星的探测器：它们都沿椭圆运行，在最近点飞驰，在最远点缓行。能量守恒和角动量守恒这两条定律告诉我们关于其速率的一切。

这节课把它们用于椭圆轨道。`,
  ),
  knowledgePoints: [ellipseEnergyKP, visKP, burnKP],
};

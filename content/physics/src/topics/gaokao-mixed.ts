import type { KnowledgePointDef } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a last set of exam models across mechanics, heat and induction.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

const G = 6.67e-11;

// Binary stars

const binaryExplanation = t(
  `Two stars of masses $m_1$ and $m_2$ a distance $L$ apart circle their common centre of mass with the **same period** $T$, the gravity between them supplying each one's centripetal force:

$$\\frac{Gm_1m_2}{L^2} = m_1\\omega^2r_1 = m_2\\omega^2r_2, \\qquad r_1 + r_2 = L.$$

So $m_1r_1 = m_2r_2$: the heavier star moves on the smaller circle, $r_1 = \\dfrac{m_2}{m_1 + m_2}L$, and the speeds are in the same ratio, $\\dfrac{v_1}{v_2} = \\dfrac{r_1}{r_2} = \\dfrac{m_2}{m_1}$. Adding the two equations gives the total mass from the period:

$$m_1 + m_2 = \\frac{4\\pi^2L^3}{GT^2}.$$

> **Watch out.** The distance in Newton's law is $L$, but each star's orbit has radius $r_1$ or $r_2$, not $L$.`,
  `质量为 $m_1$、$m_2$、相距 $L$ 的两颗星绕它们的共同质心做圆周运动，**周期相同**，彼此间的万有引力提供各自的向心力：

$$\\frac{Gm_1m_2}{L^2} = m_1\\omega^2r_1 = m_2\\omega^2r_2, \\qquad r_1 + r_2 = L.$$

所以 $m_1r_1 = m_2r_2$：质量大的星轨道半径小，$r_1 = \\dfrac{m_2}{m_1 + m_2}L$，线速度之比 $\\dfrac{v_1}{v_2} = \\dfrac{r_1}{r_2} = \\dfrac{m_2}{m_1}$。两式相加，由周期得总质量：

$$m_1 + m_2 = \\frac{4\\pi^2L^3}{GT^2}.$$

> **注意。** 万有引力公式中的距离是 $L$，而每颗星的轨道半径是 $r_1$ 或 $r_2$，不是 $L$。`,
);

const ratioCases = [
  [2, 1, 150],
  [3, 1, 200],
  [3, 2, 100],
  [4, 1, 250],
  [5, 3, 160],
  [3, 2, 300],
  [5, 1, 120],
  [4, 3, 140],
  [5, 2, 210],
  [2, 1, 90],
  [7, 3, 400],
  [6, 5, 220],
] as const;

const binaryKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Radii and speeds of the two stars", "两星的轨道半径与线速度"),
  explanation: binaryExplanation,
  generate(rng) {
    const [a, b, L] = rng.cycle(ratioCases);
    const r1 = n(L)
      .mul(n(b))
      .div(n(a + b));
    const ratio = n(b).div(n(a));
    return multistep(
      {
        prompt: t(
          `Two stars whose masses are in the ratio $m_1 : m_2 = ${a} : ${b}$ are $${qty(L, "Gm")}$ apart and circle their common centre of mass.`,
          `质量之比为 $m_1 : m_2 = ${a} : ${b}$ 的两颗星相距 $${qty(L, "Gm")}$，绕它们的共同质心做匀速圆周运动。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the radius of the first star's orbit?", "第一颗星的轨道半径是多少？"),
            answer: r1,
            unit: "Gm",
            mistakes: [
              {
                value: n(L)
                  .mul(n(a))
                  .div(n(a + b)),
                why: t("The heavier star moves on the smaller circle: $m_1r_1 = m_2r_2$.", "质量大的星轨道半径小：$m_1r_1 = m_2r_2$。"),
              },
            ],
            solution: t(
              `Both stars have the same $\\omega$ and feel the same force, so $m_1r_1 = m_2r_2$ with $r_1 + r_2 = L$:

$$r_1 = \\frac{m_2}{m_1 + m_2}L = \\frac{${b}}{${a + b}}\\times${L} ${approx(r1)} ${qty(r1, "Gm")}.$$

**Check.** The heavier first star is nearer the centre of mass: $r_1 < \\dfrac{L}{2}$. ✓`,
              `两星角速度相同，所受引力大小相等，所以 $m_1r_1 = m_2r_2$，且 $r_1 + r_2 = L$：

$$r_1 = \\frac{m_2}{m_1 + m_2}L = \\frac{${b}}{${a + b}}\\times${L} ${approx(r1)} ${qty(r1, "Gm")}.$$

**检验。** 质量较大的第一颗星离质心较近：$r_1 < \\dfrac{L}{2}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the ratio $v_1 : v_2$ of their speeds?", "两星线速度之比 $v_1 : v_2$ 是多少？"),
            answer: ratio,
            unit: "",
            mistakes: [
              {
                value: n(a).div(n(b)),
                why: t(
                  "With the same $\\omega$, $v = \\omega r$: the speeds go as the radii, inversely as the masses.",
                  "角速度相同，$v = \\omega r$：线速度与半径成正比，与质量成反比。",
                ),
              },
            ],
            solution: t(
              `With a common $\\omega$, $v = \\omega r$:

$$\\frac{v_1}{v_2} = \\frac{r_1}{r_2} = \\frac{m_2}{m_1} = \\frac{${b}}{${a}} ${approx(ratio)} ${show(ratio)}.$$

**Check.** The momenta $m_1v_1$ and $m_2v_2$ are equal and opposite: the centre of mass stays put. ✓`,
              `角速度相同，$v = \\omega r$：

$$\\frac{v_1}{v_2} = \\frac{r_1}{r_2} = \\frac{m_2}{m_1} = \\frac{${b}}{${a}} ${approx(ratio)} ${show(ratio)}.$$

**检验。** 两星动量 $m_1v_1$ 与 $m_2v_2$ 等大反向：质心保持静止。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const massCases = [
  [150, 365, 50],
  [100, 200, 40],
  [200, 400, 50],
  [120, 150, 30],
  [300, 800, 100],
  [80, 100, 20],
  [150, 250, 60],
  [250, 500, 100],
  [100, 120, 25],
  [180, 300, 60],
  [60, 50, 20],
  [400, 1000, 150],
] as const;

const binaryHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The masses from the period", "由周期求质量"),
  explanation: binaryExplanation,
  generate(rng) {
    const [L, days, r1] = rng.cycle(massCases);
    const Lm = L * 1e9;
    const T = days * 86400;
    const M = (4 * Math.PI ** 2 * Lm ** 3) / (G * T ** 2);
    const total = sci(M / 1e30);
    const m2 = sci((M * r1) / L / 1e30);
    return multistep(
      {
        prompt: t(
          `Two stars $${qty(L, "Gm")}$ apart circle each other every $${days}$ days. The first star's orbit about their centre of mass has a radius of $${qty(r1, "Gm")}$. Take $G = 6.67\\times10^{-11}\\ \\mathrm{N\\,m^2/kg^2}$ and $1$ day $= 86\\,400\\ \\mathrm{s}$.`,
          `相距 $${qty(L, "Gm")}$ 的两颗星互相绕转，周期为 $${days}$ 天。第一颗星绕共同质心的轨道半径为 $${qty(r1, "Gm")}$。取 $G = 6.67\\times10^{-11}\\ \\mathrm{N\\,m^2/kg^2}$，$1$ 天 $= 86\\,400\\ \\mathrm{s}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is their total mass, in units of $10^{30}\\ \\mathrm{kg}$?",
              "两星的总质量是多少？（以 $10^{30}\\ \\mathrm{kg}$ 为单位）",
            ),
            answer: total,
            unit: "",
            mistakes: [
              {
                value: sci(M / 1e30 / (4 * Math.PI ** 2)),
                why: t("$\\omega = \\dfrac{2\\pi}{T}$: keep the $4\\pi^2$.", "$\\omega = \\dfrac{2\\pi}{T}$：别丢掉 $4\\pi^2$。"),
              },
            ],
            solution: t(
              `Adding $\\dfrac{Gm_2}{L^2} = \\omega^2r_1$ and $\\dfrac{Gm_1}{L^2} = \\omega^2r_2$ gives $G(m_1 + m_2) = \\omega^2L^3$:

$$m_1 + m_2 = \\frac{4\\pi^2L^3}{GT^2} = \\frac{4\\pi^2\\times(${L}\\times10^9)^3}{6.67\\times10^{-11}\\times(${days}\\times86\\,400)^2} ${approx(total)} ${show(total)}\\times10^{30}\\ \\mathrm{kg}.$$

**Check.** It is Kepler's third law with $L$ in place of the radius and the total mass in place of the Sun's. ✓`,
              `把 $\\dfrac{Gm_2}{L^2} = \\omega^2r_1$ 与 $\\dfrac{Gm_1}{L^2} = \\omega^2r_2$ 相加，得 $G(m_1 + m_2) = \\omega^2L^3$：

$$m_1 + m_2 = \\frac{4\\pi^2L^3}{GT^2} = \\frac{4\\pi^2\\times(${L}\\times10^9)^3}{6.67\\times10^{-11}\\times(${days}\\times86\\,400)^2} ${approx(total)} ${show(total)}\\times10^{30}\\ \\mathrm{kg}.$$

**检验。** 这就是开普勒第三定律，只是用 $L$ 代替轨道半径，用总质量代替太阳质量。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What is the second star's mass, in the same units?",
              "第二颗星的质量是多少？（同样以 $10^{30}\\ \\mathrm{kg}$ 为单位）",
            ),
            answer: m2,
            unit: "",
            mistakes: [
              {
                value: sci((M * (L - r1)) / L / 1e30),
                why: t(
                  "Star 1's radius sets the share of star 2: $m_2 = \\dfrac{r_1}{L}(m_1 + m_2)$.",
                  "第一颗星的半径决定第二颗星的份额：$m_2 = \\dfrac{r_1}{L}(m_1 + m_2)$。",
                ),
              },
            ],
            solution: t(
              `From $m_1r_1 = m_2r_2$, $r_1 = \\dfrac{m_2}{m_1 + m_2}L$, so

$$m_2 = \\frac{r_1}{L}(m_1 + m_2) = \\frac{${r1}}{${L}}\\times${show(total)} ${approx(m2)} ${show(m2)}\\times10^{30}\\ \\mathrm{kg}.$$

**Check.** Star 1 is the one ${r1 * 2 < L ? "nearer the centre, so it is the heavier" : "farther from the centre, so it is the lighter"}. ✓`,
              `由 $m_1r_1 = m_2r_2$，$r_1 = \\dfrac{m_2}{m_1 + m_2}L$，所以

$$m_2 = \\frac{r_1}{L}(m_1 + m_2) = \\frac{${r1}}{${L}}\\times${show(total)} ${approx(m2)} ${show(m2)}\\times10^{30}\\ \\mathrm{kg}.$$

**检验。** 第一颗星${r1 * 2 < L ? "离质心较近，所以质量较大" : "离质心较远，所以质量较小"}。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoBinaryStars asks the radii, speeds and masses of two stars circling their centre of mass. */
export const gaokaoBinaryStars = examTopic(
  "gaokao-binary-stars",
  t("Gaokao: Binary Stars", "高考：双星问题"),
  t(
    "Exam questions on binary stars: the radius of each orbit and the ratio of the speeds from the masses, and the total and separate masses from the period.",
    "双星的高考题：由质量求各自的轨道半径和线速度之比，以及由周期求总质量和各自的质量。",
  ),
  "mechanics",
  ["satellite-orbits"],
  [],
  t(
    "One period, one force, two radii: the papers weigh the stars by their orbits.",
    "周期相同、引力相同、半径不同：高考由轨道称出星体的质量。",
  ),
  [binaryKp, binaryHarderKp],
);

// The force of a jet

const jetExplanation = t(
  `A stream of fluid striking a surface is handled with the **impulse–momentum theorem** applied to the fluid that arrives in a short time $\\Delta t$. A jet of speed $v$ and cross-section $S$ brings a mass $\\Delta m = \\rho Sv\\Delta t$; if it is stopped,

$$F\\Delta t = \\Delta m\\,v \\quad\\Rightarrow\\quad F = \\rho Sv^2.$$

If it bounces straight back at the same speed, the change of momentum doubles, and so does the force. Rain falling at $v$ that collects to a depth $h$ in a time $t$ brings $\\rho\\dfrac{h}{t}$ of mass per unit area per second, and so presses with $p = \\rho\\dfrac{h}{t}v$.

> **Watch out.** The force goes as $v^2$, not $v$: a faster jet brings more water each second **and** each part of it carries more momentum.`,
  `流体冲击物体的问题，对短时间 $\\Delta t$ 内到达的流体用**动量定理**。速度为 $v$、横截面积为 $S$ 的水柱在 $\\Delta t$ 内带来的质量 $\\Delta m = \\rho Sv\\Delta t$；若水速减为零，

$$F\\Delta t = \\Delta m\\,v \\quad\\Rightarrow\\quad F = \\rho Sv^2.$$

若水以同样的速率反弹，动量变化加倍，力也加倍。以速度 $v$ 落下的雨滴在时间 $t$ 内积水深度为 $h$，每秒落在单位面积上的质量为 $\\rho\\dfrac{h}{t}$，所以压强 $p = \\rho\\dfrac{h}{t}v$。

> **注意。** 力与 $v^2$ 成正比，而不是与 $v$：水速越大，每秒到达的水越多，**而且**每份水的动量也越大。`,
);

const jetCases = [
  [10, 2],
  [20, 1],
  [15, 2],
  [8, 5],
  [25, 1],
  [12, 3],
  [30, "0.5"],
  [5, 10],
  [40, "0.2"],
  [16, 4],
  [6, 8],
  [50, "0.1"],
] as const;

const jetKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A water jet against a wall", "水柱冲击墙壁"),
  explanation: jetExplanation,
  generate(rng) {
    const [v, Scm] = rng.cycle(jetCases);
    const S = n(Scm).div(n(10000));
    const rate = n(1000).mul(S).mul(n(v));
    const F = rate.mul(n(v));
    return multistep(
      {
        prompt: t(
          `A water jet of cross-section $${Scm}\\ \\mathrm{cm^2}$ strikes a wall head-on at $${qty(v, "m/s")}$ and flows away along the wall with no speed left in its original direction. The density of water is $1.0\\times10^3\\ \\mathrm{kg/m^3}$.`,
          `横截面积为 $${Scm}\\ \\mathrm{cm^2}$ 的水柱以 $${qty(v, "m/s")}$ 的速度垂直冲击墙壁，之后沿墙壁流走，原方向的速度变为零。水的密度为 $1.0\\times10^3\\ \\mathrm{kg/m^3}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What mass of water reaches the wall each second, in kilograms?", "每秒到达墙壁的水的质量是多少千克？"),
            answer: rate,
            unit: "",
            mistakes: [
              {
                value: n(1000).mul(n(Scm)).mul(n(v)),
                why: t(
                  "Turn square centimetres into square metres: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.",
                  "平方厘米要化成平方米：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。",
                ),
              },
            ],
            solution: t(
              `In one second a column $v\\times1\\ \\mathrm{s}$ long arrives:

$$\\frac{\\Delta m}{\\Delta t} = \\rho Sv = 1000\\times${show(S)}\\times${v} ${approx(rate)} ${show(rate)}\\ \\mathrm{kg/s}.$$

**Check.** $\\mathrm{kg/m^3}\\times\\mathrm{m^2}\\times\\mathrm{m/s} = \\mathrm{kg/s}$. ✓`,
              `每秒到达的是一段长 $v\\times1\\ \\mathrm{s}$ 的水柱：

$$\\frac{\\Delta m}{\\Delta t} = \\rho Sv = 1000\\times${show(S)}\\times${v} ${approx(rate)} ${show(rate)}\\ \\mathrm{kg/s}.$$

**检验。** $\\mathrm{kg/m^3}\\times\\mathrm{m^2}\\times\\mathrm{m/s} = \\mathrm{kg/s}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("With what force does the jet push on the wall?", "水柱对墙壁的冲击力是多大？"),
            answer: F,
            unit: "N",
            mistakes: [
              {
                value: F.mul(n(2)),
                why: t(
                  "The water does not bounce back: its momentum changes by $\\Delta m\\,v$, not $2\\Delta m\\,v$.",
                  "水没有反弹：动量变化为 $\\Delta m\\,v$，而不是 $2\\Delta m\\,v$。",
                ),
              },
            ],
            solution: t(
              `The wall stops $${show(rate)}\\ \\mathrm{kg}$ of water each second, each moving at $${v}\\ \\mathrm{m/s}$. By the impulse–momentum theorem,

$$F = \\frac{\\Delta m}{\\Delta t}v = \\rho Sv^2 = ${show(rate)}\\times${v} ${approx(F)} ${qty(F, "N")},$$

and by Newton's third law the water pushes the wall with the same force.

**Check.** Doubling the speed would make the force four times as large. ✓`,
              `墙壁每秒使 $${show(rate)}\\ \\mathrm{kg}$ 速度为 $${v}\\ \\mathrm{m/s}$ 的水停下。由动量定理，

$$F = \\frac{\\Delta m}{\\Delta t}v = \\rho Sv^2 = ${show(rate)}\\times${v} ${approx(F)} ${qty(F, "N")},$$

由牛顿第三定律，水对墙壁的冲击力也是这么大。

**检验。** 速度加倍，冲击力变为四倍。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const rainCases = [
  [45, 1, 10],
  [36, 1, 8],
  [72, 2, 10],
  [90, 1, 12],
  [18, "0.5", 9],
  [60, 1, 6],
  [54, 1, 10],
  [120, 2, 9],
  [30, "0.5", 12],
  [27, 1, 8],
  [80, 2, 9],
  [100, 1, 7],
] as const;

const jetHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The pressure of rain", "雨滴的压强"),
  explanation: jetExplanation,
  generate(rng) {
    const [h, hours, v] = rng.cycle(rainCases);
    const perSecond = n(1000)
      .mul(n(h))
      .div(n(1000))
      .div(n(hours).mul(n(3600)));
    const p = perSecond.mul(n(v));
    return multistep(
      {
        prompt: t(
          `In a heavy shower, $${h}\\ \\mathrm{mm}$ of rain collects in a level open tank in $${hours}\\ \\mathrm{h}$. The drops fall vertically at $${qty(v, "m/s")}$ and come to rest on landing. The density of water is $1.0\\times10^3\\ \\mathrm{kg/m^3}$.`,
          `一场大雨中，水平放置的敞口容器在 $${hours}\\ \\mathrm{h}$ 内积水 $${h}\\ \\mathrm{mm}$。雨滴以 $${qty(v, "m/s")}$ 的速度竖直落下，落到水面后速度变为零。水的密度为 $1.0\\times10^3\\ \\mathrm{kg/m^3}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What mass of rain lands on each square metre per second, in kilograms?", "每秒落在每平方米上的雨水质量是多少千克？"),
            answer: perSecond,
            unit: "",
            mistakes: [
              {
                value: n(1000)
                  .mul(n(h))
                  .div(n(1000))
                  .div(n(hours).mul(n(60))),
                why: t("An hour is $3600\\ \\mathrm{s}$.", "一小时是 $3600\\ \\mathrm{s}$。"),
              },
            ],
            solution: t(
              `On one square metre, $${h}\\ \\mathrm{mm}$ of water has mass $1000\\times${show(n(h).div(n(1000)))} = ${h}\\ \\mathrm{kg}$, collected in $${hours}\\times3600\\ \\mathrm{s}$:

$$\\frac{\\Delta m}{S\\Delta t} = \\frac{${h}}{${show(n(hours).mul(n(3600)))}} ${approx(perSecond)} ${show(perSecond)}\\ \\mathrm{kg/(m^2\\,s)}.$$

**Check.** One millimetre of rain is one kilogram per square metre. ✓`,
              `每平方米上 $${h}\\ \\mathrm{mm}$ 深的水质量为 $1000\\times${show(n(h).div(n(1000)))} = ${h}\\ \\mathrm{kg}$，在 $${hours}\\times3600\\ \\mathrm{s}$ 内积成：

$$\\frac{\\Delta m}{S\\Delta t} = \\frac{${h}}{${show(n(hours).mul(n(3600)))}} ${approx(perSecond)} ${show(perSecond)}\\ \\mathrm{kg/(m^2\\,s)}.$$

**检验。** 一毫米降水就是每平方米一千克水。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What pressure do the falling drops exert, in pascals?", "雨滴产生的平均压强是多少帕？"),
            answer: p,
            unit: "Pa",
            mistakes: [
              {
                value: p.mul(n(2)),
                why: t(
                  "The drops come to rest; they do not bounce back, so the change of momentum is $\\Delta m\\,v$, not $2\\Delta m\\,v$.",
                  "雨滴落下后静止而不反弹，动量变化是 $\\Delta m\\,v$，不是 $2\\Delta m\\,v$。",
                ),
              },
            ],
            solution: t(
              `Each second the drops on a square metre lose momentum $${show(perSecond)}\\times${v}$, so

$$p = \\frac{\\Delta m}{S\\Delta t}v = ${show(perSecond)}\\times${v} ${approx(p)} ${qty(p, "Pa")}.$$

**Check.** Tiny beside the atmosphere's $10^5\\ \\mathrm{Pa}$: rain does not press noticeably on a roof. ✓`,
              `每秒落在每平方米上的雨滴动量减少 $${show(perSecond)}\\times${v}$，所以

$$p = \\frac{\\Delta m}{S\\Delta t}v = ${show(perSecond)}\\times${v} ${approx(p)} ${qty(p, "Pa")}.$$

**检验。** 与大气压 $10^5\\ \\mathrm{Pa}$ 相比微不足道：雨滴对屋顶的压强很小。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoForceOfAJet asks the force of a water jet on a wall and the pressure of falling rain from the impulse–momentum theorem. */
export const gaokaoForceOfAJet = examTopic(
  "gaokao-force-of-a-jet",
  t("Gaokao: The Force of a Jet", "高考：流体的冲击力"),
  t(
    "Exam questions on streams of fluid: the mass arriving each second and the force of a water jet on a wall, and the pressure of falling rain, from the impulse–momentum theorem.",
    "流体冲击的高考题：由动量定理求每秒到达的水的质量和水柱对墙壁的冲击力，以及雨滴产生的压强。",
  ),
  "mechanics",
  ["impulse"],
  [],
  t(
    "Take the fluid of a short time as one body: the papers ask the force as $\\rho Sv^2$.",
    "取一小段时间内的流体为研究对象：高考考查 $\\rho Sv^2$ 这样的冲击力。",
  ),
  [jetKp, jetHarderKp],
);

// Balls on a light rod

const rodExplanation = t(
  `Balls joined by a **light rod** turning about a fixed axis all have the **same angular velocity**, so their speeds are in the ratio of their distances from the axis, $v = \\omega r$.

Each ball's mechanical energy is **not** conserved: the rod does work on them. But the rod is light and the axis smooth, so the work it does on the balls adds up to zero, and the **system's** mechanical energy is conserved:

$$\\sum m_igh_i \\text{ lost} = \\sum \\tfrac{1}{2}m_iv_i^2.$$

The work the rod does on one ball is its gain of kinetic energy less the work gravity does on it.

> **Watch out.** A rod, unlike a string, can push as well as pull: it can do positive work on one ball and negative work on another.`,
  `用**轻杆**连接、绕固定轴转动的几个小球**角速度相同**，线速度与到轴的距离成正比，$v = \\omega r$。

每个小球的机械能**不**守恒：杆对它们做功。但杆是轻的、转轴光滑，杆对各球做功之和为零，所以**系统**的机械能守恒：

$$\\sum m_igh_i \\text{（减少）} = \\sum \\tfrac{1}{2}m_iv_i^2.$$

杆对某个小球做的功，等于该球动能的增加减去重力对它做的功。

> **注意。** 杆与绳不同，既能拉也能推：它可以对一个球做正功、对另一个球做负功。`,
);

const endCases = [
  [1, 1, "0.6"],
  [2, 1, "0.5"],
  [1, 2, "0.8"],
  [2, 2, 1],
  ["0.5", 1, "0.4"],
  [3, 1, "0.6"],
  [1, 3, "0.5"],
  [2, 3, "0.9"],
  [3, 2, "0.75"],
  ["0.5", "0.5", "1.2"],
  [1, 4, "0.6"],
  [4, 1, "0.3"],
] as const;

const rodKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A ball at the end and one in the middle", "杆端与杆中点各有一球"),
  explanation: rodExplanation,
  generate(rng) {
    const [mA, mB, L] = rng.cycle(endCases);
    // ω²L²(mA + mB/4)/2 = gL(mA + mB/2)
    const A = n(mA);
    const B = n(mB);
    const v2 = n(20)
      .mul(n(L))
      .mul(A.add(B.div(n(2))))
      .div(A.add(B.div(n(4))));
    const vA = sci(Math.sqrt(v2.toNumber()));
    const W = A.mul(v2)
      .div(n(2))
      .sub(A.mul(n(10)).mul(n(L)));
    return multistep(
      {
        prompt: t(
          `A light rod $${qty(L, "m")}$ long turns freely about a smooth axis at one end. Ball A of $${qty(mA, "kg")}$ is fixed at its far end and ball B of $${qty(mB, "kg")}$ at its middle. The rod is released from rest horizontal. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `长 $${qty(L, "m")}$ 的轻杆可绕一端的光滑转轴自由转动，另一端固定质量为 $${qty(mA, "kg")}$ 的小球 A，中点固定质量为 $${qty(mB, "kg")}$ 的小球 B。把杆从水平位置由静止释放。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast is A moving when the rod hangs vertically?", "杆转到竖直位置时 A 的速度是多大？"),
            answer: vA,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(20 * Number(L))),
                why: t(
                  "A does not swing freely: B shares the energy, and the rod links their speeds.",
                  "A 不是自由摆动：B 也要分得能量，且杆把两球的速度联系在一起。",
                ),
              },
            ],
            solution: t(
              `With $v_B = \\dfrac{v_A}{2}$, the system's mechanical energy is conserved:

$$m_AgL + m_Bg\\frac{L}{2} = \\tfrac{1}{2}m_Av_A^2 + \\tfrac{1}{2}m_B\\left(\\frac{v_A}{2}\\right)^2,$$

$$v_A^2 = \\frac{2gL\\left(m_A + \\frac{m_B}{2}\\right)}{m_A + \\frac{m_B}{4}} = ${show(v2)}, \\qquad v_A ${approx(vA)} ${qty(vA, "m/s")}.$$

**Check.** More than $\\sqrt{2gL} = ${show(sci(Math.sqrt(20 * Number(L))))}\\ \\mathrm{m/s}$, A's speed swinging alone: B, moving slowly, passes energy on to A. ✓`,
              `$v_B = \\dfrac{v_A}{2}$，系统机械能守恒：

$$m_AgL + m_Bg\\frac{L}{2} = \\tfrac{1}{2}m_Av_A^2 + \\tfrac{1}{2}m_B\\left(\\frac{v_A}{2}\\right)^2,$$

$$v_A^2 = \\frac{2gL\\left(m_A + \\frac{m_B}{2}\\right)}{m_A + \\frac{m_B}{4}} = ${show(v2)}, \\qquad v_A ${approx(vA)} ${qty(vA, "m/s")}.$$

**检验。** 大于 A 单独摆下时的 $\\sqrt{2gL} = ${show(sci(Math.sqrt(20 * Number(L))))}\\ \\mathrm{m/s}$：运动较慢的 B 把能量传给了 A。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much work does the rod do on A during the swing?", "下摆过程中杆对 A 做了多少功？"),
            answer: W,
            unit: "J",
            mistakes: [
              {
                value: n(0),
                why: t(
                  "The rod can push and pull along its length as it turns: it does work on each ball.",
                  "杆在转动中可以推、拉小球：它对每个球都做功。",
                ),
              },
            ],
            solution: t(
              `By the work–energy theorem for A alone, $W_{\\text{rod}} + m_AgL = \\tfrac{1}{2}m_Av_A^2$:

$$W_{\\text{rod}} = \\tfrac{1}{2}\\times${mA}\\times${show(v2)} - ${mA}\\times10\\times${L} ${approx(W)} ${qty(W, "J")}.$$

**Check.** The rod does $${show(W.neg())}\\ \\mathrm{J}$ on B, so its total work is zero, as for a light rod it must be. ✓`,
              `对 A 单独用动能定理，$W_{\\text{杆}} + m_AgL = \\tfrac{1}{2}m_Av_A^2$：

$$W_{\\text{杆}} = \\tfrac{1}{2}\\times${mA}\\times${show(v2)} - ${mA}\\times10\\times${L} ${approx(W)} ${qty(W, "J")}.$$

**检验。** 杆对 B 做功 $${show(W.neg())}\\ \\mathrm{J}$，总功为零，轻杆理应如此。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const seesawCases = [
  [1, 2, "0.5"],
  [1, 3, "0.4"],
  [2, 3, "0.5"],
  ["0.5", 1, "0.6"],
  [1, 4, "0.3"],
  [2, 5, "0.7"],
  [1, 2, "0.9"],
  [3, 5, "0.4"],
  ["0.5", 2, "0.5"],
  [2, 6, "0.6"],
  [1, 5, "0.8"],
  [3, 4, "0.7"],
] as const;

const rodHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Two balls about the middle", "绕中点转动的两球"),
  explanation: rodExplanation,
  generate(rng) {
    const [m1, m2, L] = rng.cycle(seesawCases);
    const vv = n(20)
      .mul(n(L))
      .mul(n(m2).sub(n(m1)))
      .div(n(m1).add(n(m2)));
    const v = sci(Math.sqrt(vv.toNumber()));
    const F = n(m2).mul(n(10).add(vv.div(n(L))));
    return multistep(
      {
        prompt: t(
          `A light rod turns about a smooth axis at its middle, with a ball of $${qty(m1, "kg")}$ at one end and a ball of $${qty(m2, "kg")}$ at the other, each $${qty(L, "m")}$ from the axis. It is released from rest horizontal, and the heavier ball swings down. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `轻杆可绕中点的光滑转轴转动，两端分别固定质量为 $${qty(m1, "kg")}$ 和 $${qty(m2, "kg")}$ 的小球，到转轴的距离都是 $${qty(L, "m")}$。把杆从水平位置由静止释放，较重的球向下摆。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast are the balls moving when the rod is vertical?", "杆转到竖直位置时两球的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: sci(
                  Math.sqrt(
                    vv
                      .mul(n(m1).add(n(m2)))
                      .div(n(m2))
                      .toNumber(),
                  ),
                ),
                why: t("The lighter ball rises and gains energy too: include both.", "较轻的球上升，也获得动能：两球都要算上。"),
              },
            ],
            solution: t(
              `Both balls move at the same speed $v$. The heavier falls $L$ and the lighter rises $L$:

$$(m_2 - m_1)gL = \\tfrac{1}{2}(m_1 + m_2)v^2 \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2gL(m_2 - m_1)}{m_1 + m_2}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** With equal balls the rod would stay balanced, and $v = 0$. ✓`,
              `两球速度大小相同为 $v$。重球下降 $L$，轻球上升 $L$：

$$(m_2 - m_1)gL = \\tfrac{1}{2}(m_1 + m_2)v^2 \\quad\\Rightarrow\\quad v = \\sqrt{\\frac{2gL(m_2 - m_1)}{m_1 + m_2}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 两球质量相等时杆保持平衡，$v = 0$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("With what force does the rod pull on the lower ball at that moment?", "此时杆对下方小球的拉力是多大？"),
            answer: F,
            unit: "N",
            mistakes: [
              {
                value: n(m2).mul(n(10)),
                why: t("The ball moves on a circle: the rod must also supply the centripetal force.", "小球做圆周运动：杆还要提供向心力。"),
              },
            ],
            solution: t(
              `At the bottom the net upward force is the centripetal force, $F - m_2g = m_2\\dfrac{v^2}{L}$:

$$F = m_2\\left(g + \\frac{v^2}{L}\\right) = ${m2}\\times\\left(10 + \\frac{${show(vv)}}{${L}}\\right) ${approx(F)} ${qty(F, "N")}.$$

**Check.** It is more than the ball's weight $${show(n(m2).mul(n(10)))}\\ \\mathrm{N}$. ✓`,
              `在最低点，向上的合力提供向心力，$F - m_2g = m_2\\dfrac{v^2}{L}$：

$$F = m_2\\left(g + \\frac{v^2}{L}\\right) = ${m2}\\times\\left(10 + \\frac{${show(vv)}}{${L}}\\right) ${approx(F)} ${qty(F, "N")}.$$

**检验。** 它大于小球的重力 $${show(n(m2).mul(n(10)))}\\ \\mathrm{N}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoBallsOnALightRod asks the speeds of balls on a light rod by conservation of the system's energy, and the work and force of the rod. */
export const gaokaoBallsOnALightRod = examTopic(
  "gaokao-balls-on-a-light-rod",
  t("Gaokao: Balls on a Light Rod", "高考：轻杆连接体"),
  t(
    "Exam questions on balls joined by a light rod: their speeds from the system's mechanical energy, the work the rod does on one ball, and the force it exerts at the bottom.",
    "轻杆连接小球的高考题：由系统机械能守恒求速度、杆对某个球做的功，以及最低点杆的作用力。",
  ),
  "mechanics",
  ["conservation-of-mechanical-energy"],
  [],
  t(
    "One angular velocity, energy kept by the system, not by each ball: the papers swing the rod and ask the speeds.",
    "角速度相同，系统机械能守恒而单个球不守恒：高考让杆摆下，考查速度。",
  ),
  [rodKp, rodHarderKp],
);

// Gas in two chambers

const twoGasExplanation = t(
  `When a free piston divides a cylinder into two chambers, each chamber holds its own fixed amount of gas, and at equilibrium the **pressures on both sides are equal** (a light, smooth piston in a horizontal cylinder). At constant temperature, Boyle's law applies to each gas separately:

$$p_AV_A = p_A'V_A', \\qquad p_BV_B = p_B'V_B'.$$

The lengths are linked by the cylinder: whatever one chamber loses, the other gains, or both lose what an outer piston is pushed in. Solve the two laws together with that geometric condition.

> **Watch out.** Apply Boyle's law to each gas separately; the two gases are not one, even though they end at one pressure.`,
  `活塞把汽缸分成两部分时，每部分封闭着一定质量的气体，平衡时**两侧压强相等**（水平汽缸中轻质、光滑的活塞）。温度不变时，对每部分气体分别用玻意耳定律：

$$p_AV_A = p_A'V_A', \\qquad p_BV_B = p_B'V_B'.$$

汽缸把两段长度联系起来：一部分减少多少，另一部分就增加多少；或者外侧活塞推进的距离由两部分共同减少。把两个方程和这个几何关系联立求解。

> **注意。** 对两部分气体要分别用玻意耳定律；它们最终压强相同，但不是同一部分气体。`,
);

const pushCases = [
  [20, 30, 10],
  [30, 30, 12],
  [25, 15, 8],
  [40, 20, 15],
  [10, 30, 8],
  [20, 20, 10],
  [30, 20, 10],
  [15, 25, 8],
  [25, 25, 10],
  [40, 40, 20],
  [12, 18, 6],
  [35, 25, 12],
] as const;

const twoGasKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("An outer piston pushed in", "推动外侧活塞"),
  explanation: twoGasExplanation,
  generate(rng) {
    const [LA, LB, d] = rng.cycle(pushCases);
    const p = n(LA + LB).div(n(LA + LB - d));
    const LB2 = n(LB).div(p);
    const moved = n(LB).sub(LB2);
    return multistep(
      {
        prompt: t(
          `A horizontal cylinder, closed at its right end, holds two gases separated by a smooth free piston: gas A, $${qty(LA, "cm")}$ long, between an outer piston on the left and the free piston, and gas B, $${qty(LB, "cm")}$ long, between the free piston and the closed end. Both are at atmospheric pressure $p_0$. The outer piston is pushed slowly $${qty(d, "cm")}$ to the right; the temperature stays constant.`,
          `右端封闭的水平汽缸中，光滑的自由活塞把气体分为两部分：左侧外活塞与自由活塞之间的气体 A 长 $${qty(LA, "cm")}$，自由活塞与封闭端之间的气体 B 长 $${qty(LB, "cm")}$，压强都是大气压 $p_0$。把外活塞缓慢向右推 $${qty(d, "cm")}$，温度保持不变。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the final pressure, in units of $p_0$?", "最终气体的压强是多少？（以 $p_0$ 为单位）"),
            answer: p,
            unit: "",
            mistakes: [
              {
                value: n(LA).div(n(LA - d)),
                why: t("The free piston moves too: both gases are compressed.", "自由活塞也会移动：两部分气体都被压缩。"),
              },
            ],
            solution: t(
              `The two gases end at the same pressure $p$. By Boyle's law, $L_A' = \\dfrac{p_0L_A}{p}$ and $L_B' = \\dfrac{p_0L_B}{p}$, and together they lose $${d}\\ \\mathrm{cm}$:

$$\\frac{p_0(L_A + L_B)}{p} = L_A + L_B - d \\quad\\Rightarrow\\quad p = \\frac{${LA + LB}}{${LA + LB - d}}p_0 ${approx(p)} ${show(p)}p_0.$$

**Check.** With equal pressures on both sides, the two gases behave as one of length $${LA + LB}\\ \\mathrm{cm}$. ✓`,
              `两部分气体最终压强相同，设为 $p$。由玻意耳定律，$L_A' = \\dfrac{p_0L_A}{p}$，$L_B' = \\dfrac{p_0L_B}{p}$，两者共减少 $${d}\\ \\mathrm{cm}$：

$$\\frac{p_0(L_A + L_B)}{p} = L_A + L_B - d \\quad\\Rightarrow\\quad p = \\frac{${LA + LB}}{${LA + LB - d}}p_0 ${approx(p)} ${show(p)}p_0.$$

**检验。** 两侧压强始终相等，两部分气体相当于一段长 $${LA + LB}\\ \\mathrm{cm}$ 的气体。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How far does the free piston move?", "自由活塞移动了多远？"),
            answer: moved,
            unit: "cm",
            mistakes: [
              {
                value: n(d),
                why: t(
                  "Gas A is compressed too, so the free piston moves less than the outer one.",
                  "气体 A 也被压缩，自由活塞移动的距离小于外活塞。",
                ),
              },
            ],
            solution: t(
              `Gas B shrinks to $L_B' = \\dfrac{L_B}{${show(p)}} = ${show(LB2)}\\ \\mathrm{cm}$, so the free piston moves

$$\\Delta x = ${LB} - ${show(LB2)} ${approx(moved)} ${qty(moved, "cm")}.$$

**Check.** Gas A shrinks by the rest, $${show(n(d).sub(moved))}\\ \\mathrm{cm}$, in proportion to its length. ✓`,
              `气体 B 缩短为 $L_B' = \\dfrac{L_B}{${show(p)}} = ${show(LB2)}\\ \\mathrm{cm}$，所以自由活塞移动

$$\\Delta x = ${LB} - ${show(LB2)} ${approx(moved)} ${qty(moved, "cm")}.$$

**检验。** 气体 A 缩短其余的 $${show(n(d).sub(moved))}\\ \\mathrm{cm}$，与原长成正比。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const pinCases = [
  [3, 20, 1, 40],
  [2, 30, 1, 20],
  [4, 10, 1, 30],
  [3, 30, 2, 15],
  [5, 12, 1, 24],
  [2, 40, 1, 20],
  [6, 10, 2, 20],
  [3, 25, 1, 50],
  [4, 15, 2, 30],
  [5, 20, 3, 10],
  [2, 15, 1, 45],
  [3, 18, 1, 36],
] as const;

const twoGasHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A pinned piston released", "拔去销钉"),
  explanation: twoGasExplanation,
  generate(rng) {
    const [pA, LA, pB, LB] = rng.cycle(pinCases);
    const p = n(pA * LA + pB * LB).div(n(LA + LB));
    const LA2 = n(pA * LA).div(p);
    return multistep(
      {
        prompt: t(
          `A closed horizontal cylinder is divided by a piston held by a pin. On the left, gas A is $${qty(LA, "cm")}$ long at $${pA}\\ \\mathrm{atm}$; on the right, gas B is $${qty(LB, "cm")}$ long at $${pB}\\ \\mathrm{atm}$. The pin is removed and the smooth piston slides until it comes to rest; the temperature stays constant.`,
          `两端封闭的水平汽缸被用销钉固定的活塞分为两部分：左侧气体 A 长 $${qty(LA, "cm")}$，压强为 $${pA}\\ \\mathrm{atm}$；右侧气体 B 长 $${qty(LB, "cm")}$，压强为 $${pB}\\ \\mathrm{atm}$。拔去销钉，光滑活塞滑动后静止，温度保持不变。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the final pressure?", "最终的压强是多少？"),
            answer: p,
            unit: "atm",
            mistakes: [
              {
                value: n(pA + pB).div(n(2)),
                why: t(
                  "Weight each pressure by its gas's length: $p = \\dfrac{p_AL_A + p_BL_B}{L_A + L_B}$.",
                  "要按气体长度加权：$p = \\dfrac{p_AL_A + p_BL_B}{L_A + L_B}$。",
                ),
              },
            ],
            solution: t(
              `At rest the pressures are equal, $p$. Boyle's law for each gas, with the total length fixed:

$$\\frac{p_AL_A}{p} + \\frac{p_BL_B}{p} = L_A + L_B \\quad\\Rightarrow\\quad p = \\frac{${pA}\\times${LA} + ${pB}\\times${LB}}{${LA + LB}} ${approx(p)} ${qty(p, "atm")}.$$

**Check.** It lies between $${pB}$ and $${pA}\\ \\mathrm{atm}$. ✓`,
              `静止时两侧压强相等，设为 $p$。对每部分气体用玻意耳定律，总长度不变：

$$\\frac{p_AL_A}{p} + \\frac{p_BL_B}{p} = L_A + L_B \\quad\\Rightarrow\\quad p = \\frac{${pA}\\times${LA} + ${pB}\\times${LB}}{${LA + LB}} ${approx(p)} ${qty(p, "atm")}.$$

**检验。** 它介于 $${pB}$ 与 $${pA}\\ \\mathrm{atm}$ 之间。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long is gas A now?", "气体 A 现在长多少？"),
            answer: LA2,
            unit: "cm",
            mistakes: [
              {
                value: n(LA + LB).div(n(2)),
                why: t("The piston stops where the pressures are equal, not at the middle.", "活塞停在两侧压强相等处，而不是正中间。"),
              },
            ],
            solution: t(
              `$$L_A' = \\frac{p_AL_A}{p} = \\frac{${pA}\\times${LA}}{${show(p)}} ${approx(LA2)} ${qty(LA2, "cm")}.$$

**Check.** Gas A was at the higher pressure, so it expands; gas B takes the remaining $${show(n(LA + LB).sub(LA2))}\\ \\mathrm{cm}$. ✓`,
              `$$L_A' = \\frac{p_AL_A}{p} = \\frac{${pA}\\times${LA}}{${show(p)}} ${approx(LA2)} ${qty(LA2, "cm")}.$$

**检验。** 气体 A 原来压强较大，所以膨胀；气体 B 占其余的 $${show(n(LA + LB).sub(LA2))}\\ \\mathrm{cm}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoGasInTwoChambers asks the pressures and lengths of two gases divided by a piston, at constant temperature. */
export const gaokaoGasInTwoChambers = examTopic(
  "gaokao-gas-in-two-chambers",
  t("Gaokao: Gas in Two Chambers", "高考：活塞分隔的两部分气体"),
  t(
    "Exam questions on two gases divided by a piston at constant temperature: the pressure and the piston's movement when an outer piston is pushed in, and where a released piston comes to rest.",
    "活塞分隔两部分气体的等温高考题：推动外活塞后的压强和自由活塞的移动，以及拔去销钉后活塞停在哪里。",
  ),
  "thermal",
  ["boyles-law"],
  [],
  t(
    "Boyle's law twice, one pressure, one cylinder: the papers link two gases through a piston.",
    "两次玻意耳定律、同一压强、同一汽缸：高考用活塞把两部分气体联系起来。",
  ),
  [twoGasKp, twoGasHarderKp],
);

// Self-induction

const selfExplanation = t(
  `A coil **opposes changes** of its own current. In a circuit with a coil of resistance $R_L$ in parallel with a lamp of resistance $R$:

- **Switching on.** The coil's current cannot jump: at first it is zero, and the lamp takes all the current, then the coil's current grows to its steady value and the lamp's falls.
- **Steady.** The coil acts as a plain resistor $R_L$.
- **Switching off.** The source is cut, but the coil keeps its current $I_L$ for an instant and drives it round through the lamp, in the **opposite direction** to before. If $I_L$ was larger than the lamp's own steady current, the lamp **flashes** brighter before going out; this needs $R_L < R$.

> **Watch out.** After switching off, the lamp's current starts at the coil's former current $I_L$, not at the lamp's own, and flows the other way.`,
  `线圈**阻碍**自身电流的变化。线圈（电阻 $R_L$）与灯泡（电阻 $R$）并联时：

- **闭合开关。** 线圈电流不能突变：开始时为零，电流全部通过灯泡，之后线圈电流增大到稳定值，灯泡电流减小。
- **稳定后。** 线圈相当于电阻 $R_L$。
- **断开开关。** 电源断开，但线圈在这一瞬间保持电流 $I_L$，并通过灯泡形成回路，灯泡中电流**反向**。若 $I_L$ 大于灯泡原来的稳定电流，灯泡会**闪亮**一下再熄灭，这要求 $R_L < R$。

> **注意。** 断开开关后，灯泡电流从线圈原来的电流 $I_L$ 开始，而不是从灯泡自己原来的电流开始，且方向相反。`,
);

const selfCases = [
  [6, 1, 2, 6],
  [9, 1, 2, 8],
  [12, 2, 3, 6],
  [6, "0.5", 1, 4],
  [3, "0.5", 1, 3],
  [12, 1, 2, 10],
  [9, 2, 3, 12],
  [6, 1, 1, 5],
  [4, "0.5", 2, 8],
  [10, 1, 4, 12],
  [8, 2, 2, 6],
  [15, 2, 3, 9],
] as const;

const parallel = (a: Q, b: Q): Q => a.mul(b).div(a.add(b));

const selfKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The flash on switching off", "断电时的闪亮"),
  explanation: selfExplanation,
  generate(rng) {
    const [E, r, RL, R] = rng.cycle(selfCases);
    const Rp = parallel(n(RL), n(R));
    const U = n(E)
      .mul(Rp)
      .div(Rp.add(n(r)));
    const Ilamp = U.div(n(R));
    const IL = U.div(n(RL));
    return multistep(
      {
        prompt: t(
          `A coil of resistance $${qty(RL, "Ω")}$ and a lamp of resistance $${qty(R, "Ω")}$ are in parallel, connected through a switch to a source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$. The switch has been closed for a long time.`,
          `电阻为 $${qty(RL, "Ω")}$ 的线圈与电阻为 $${qty(R, "Ω")}$ 的灯泡并联，通过开关接在电动势为 $${qty(E, "V")}$、内阻为 $${qty(r, "Ω")}$ 的电源上。开关已闭合很长时间。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What current flows through the lamp?", "通过灯泡的电流是多大？"),
            answer: Ilamp,
            unit: "A",
            mistakes: [
              {
                value: n(E).div(n(R).add(n(r))),
                why: t("Once steady, the coil carries current too, in parallel with the lamp.", "稳定后线圈也有电流，与灯泡并联。"),
              },
            ],
            solution: t(
              `Once steady, the coil is a plain $${RL}\\ \\Omega$ resistor. The parallel pair is $${show(Rp)}\\ \\Omega$, so the voltage across them is

$$U = \\frac{E R_{\\parallel}}{R_{\\parallel} + r} = ${show(U)}\\ \\mathrm{V}, \\qquad I_{\\text{lamp}} = \\frac{U}{R} ${approx(Ilamp)} ${qty(Ilamp, "A")}.$$

**Check.** The coil carries $\\dfrac{U}{R_L} = ${show(IL)}\\ \\mathrm{A}$, and the two add up to $\\dfrac{E}{R_{\\parallel} + r}$. ✓`,
              `稳定后线圈相当于 $${RL}\\ \\Omega$ 的电阻。并联电阻为 $${show(Rp)}\\ \\Omega$，两端电压

$$U = \\frac{E R_{\\text{并}}}{R_{\\text{并}} + r} = ${show(U)}\\ \\mathrm{V}, \\qquad I_{\\text{灯}} = \\frac{U}{R} ${approx(Ilamp)} ${qty(Ilamp, "A")}.$$

**检验。** 线圈电流 $\\dfrac{U}{R_L} = ${show(IL)}\\ \\mathrm{A}$，两者之和等于 $\\dfrac{E}{R_{\\text{并}} + r}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("The switch is opened. How large is the lamp's current just afterwards?", "断开开关。断开瞬间通过灯泡的电流是多大？"),
            answer: IL,
            unit: "A",
            mistakes: [
              {
                value: Ilamp,
                why: t(
                  "The coil keeps its own current $I_L$ and drives it through the lamp.",
                  "线圈保持自己的电流 $I_L$，并让它通过灯泡。",
                ),
              },
            ],
            solution: t(
              `The source is cut off, but the coil keeps its current for an instant, and the only path for it is through the lamp:

$$I = I_L = \\frac{U}{R_L} = \\frac{${show(U)}}{${RL}} ${approx(IL)} ${qty(IL, "A")},$$

flowing through the lamp in the opposite direction to before.

**Check.** It is larger than the lamp's steady $${show(Ilamp)}\\ \\mathrm{A}$, because $R_L < R$: the lamp flashes before it goes out. ✓`,
              `电源被断开，但线圈在这一瞬间保持原来的电流，唯一的通路是经过灯泡：

$$I = I_L = \\frac{U}{R_L} = \\frac{${show(U)}}{${RL}} ${approx(IL)} ${qty(IL, "A")},$$

灯泡中的电流方向与原来相反。

**检验。** 由于 $R_L < R$，它大于灯泡原来的 $${show(Ilamp)}\\ \\mathrm{A}$：灯泡闪亮一下再熄灭。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** selfOnExplanation teaches the two moments of switching on, without repeating the first part's list. */
const selfOnExplanation = t(
  `When the switch is **closed**, a coil in parallel with a lamp sets up two different circuits, one after the other.

At the **first instant** the coil's current is still zero, since it cannot jump, so the coil is like a break in the circuit: the source drives its current through the lamp alone, $I_0 = \\frac{E}{R + r}$, and the lamp lights brightly.

Once the current is **steady**, the coil is just its resistance $R_L$ in parallel with the lamp. The pair has a smaller resistance $R_{\\parallel}$, the voltage across it falls to $U = \\frac{ER_{\\parallel}}{R_{\\parallel} + r}$, and the lamp's current falls to $\\frac{U}{R}$: the lamp dims.

> **Watch out.** At the first instant the coil is an open circuit, not a short circuit: it carries no current, however small $R_L$ is.`,
  `**闭合**开关时，与灯泡并联的线圈先后形成两种不同的电路。

**闭合瞬间**线圈电流不能突变，仍为零，线圈相当于断路：电源的电流全部通过灯泡，$I_0 = \\frac{E}{R + r}$，灯泡很亮。

电流**稳定后**，线圈只相当于与灯泡并联的电阻 $R_L$。并联电阻 $R_{\\text{并}}$ 更小，并联部分的电压降为 $U = \\frac{ER_{\\text{并}}}{R_{\\text{并}} + r}$，灯泡电流降为 $\\frac{U}{R}$：灯泡变暗。

> **注意。** 闭合瞬间线圈相当于断路而不是短路：不论 $R_L$ 多小，它都没有电流。`,
);

const selfHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Switching on", "闭合开关时"),
  explanation: selfOnExplanation,
  generate(rng) {
    const [E, r, RL, R] = rng.cycle(selfCases);
    const I0 = n(E).div(n(R).add(n(r)));
    const Rp = parallel(n(RL), n(R));
    const U = n(E)
      .mul(Rp)
      .div(Rp.add(n(r)));
    const Ilamp = U.div(n(R));
    return multistep(
      {
        prompt: t(
          `A coil of resistance $${qty(RL, "Ω")}$ and large self-inductance is in parallel with a lamp of resistance $${qty(R, "Ω")}$. They are connected through a switch to a source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$, and the switch is closed.`,
          `自感系数很大、电阻为 $${qty(RL, "Ω")}$ 的线圈与电阻为 $${qty(R, "Ω")}$ 的灯泡并联，通过开关接在电动势为 $${qty(E, "V")}$、内阻为 $${qty(r, "Ω")}$ 的电源上，闭合开关。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What current flows through the lamp just after the switch is closed?", "闭合开关瞬间通过灯泡的电流是多大？"),
            answer: I0,
            unit: "A",
            mistakes: [
              {
                value: Ilamp,
                why: t("At first the coil carries no current: it opposes the change.", "开始时线圈中没有电流：它阻碍电流的变化。"),
              },
            ],
            solution: t(
              `At the first instant the coil's current is still zero, so the lamp alone completes the circuit:

$$I_0 = \\frac{E}{R + r} = \\frac{${E}}{${R} + ${r}} ${approx(I0)} ${qty(I0, "A")}.$$

**Check.** The coil's current then grows from zero, as its induced emf opposes the change. ✓`,
              `闭合瞬间线圈中电流仍为零，电路只经过灯泡：

$$I_0 = \\frac{E}{R + r} = \\frac{${E}}{${R} + ${r}} ${approx(I0)} ${qty(I0, "A")}.$$

**检验。** 之后线圈电流从零开始增大，自感电动势阻碍这一变化。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What current flows through the lamp once the circuit is steady?", "电路稳定后通过灯泡的电流是多大？"),
            answer: Ilamp,
            unit: "A",
            mistakes: [
              {
                value: I0,
                why: t(
                  "Once steady, the coil takes a share of the current, and the voltage across the pair falls.",
                  "稳定后线圈分走一部分电流，并联部分的电压降低。",
                ),
              },
            ],
            solution: t(
              `Steady, the coil is a $${RL}\\ \\Omega$ resistor in parallel with the lamp, $R_{\\parallel} = ${show(Rp)}\\ \\Omega$:

$$U = \\frac{ER_{\\parallel}}{R_{\\parallel} + r} = ${show(U)}\\ \\mathrm{V}, \\qquad I_{\\text{lamp}} = \\frac{U}{R} ${approx(Ilamp)} ${qty(Ilamp, "A")}.$$

**Check.** Less than at the first instant: the lamp lights brightly, then dims. ✓`,
              `稳定后线圈相当于与灯泡并联的 $${RL}\\ \\Omega$ 电阻，$R_{\\text{并}} = ${show(Rp)}\\ \\Omega$：

$$U = \\frac{ER_{\\text{并}}}{R_{\\text{并}} + r} = ${show(U)}\\ \\mathrm{V}, \\qquad I_{\\text{灯}} = \\frac{U}{R} ${approx(Ilamp)} ${qty(Ilamp, "A")}.$$

**检验。** 比闭合瞬间小：灯泡先亮，然后逐渐变暗。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoSelfInduction asks the lamp's current when a coil in parallel with it is switched on and off. */
export const gaokaoSelfInduction = examTopic(
  "gaokao-self-induction",
  t("Gaokao: Self-Induction", "高考：自感现象"),
  t(
    "Exam questions on self-induction: the lamp's current in parallel with a coil at the instant of switching on, when steady, and just after switching off, when it may flash.",
    "自感现象的高考题：与线圈并联的灯泡在闭合瞬间、稳定时以及断开瞬间的电流，断开时灯泡可能闪亮。",
  ),
  "electricity-and-magnetism",
  ["self-and-mutual-induction"],
  [],
  t(
    "The coil's current cannot jump: the papers switch the circuit on and off and ask the lamp.",
    "线圈电流不能突变：高考接通和断开电路，考查灯泡的变化。",
  ),
  [selfKp, selfHarderKp],
);

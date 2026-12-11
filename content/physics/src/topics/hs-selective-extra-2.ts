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
/** rad turns degrees into radians. */
const rad = (d: number): number => (d * Math.PI) / 180;
/** deg turns radians into degrees. */
const deg = (r: number): number => (r * 180) / Math.PI;
/** r3 rounds a number to three significant figures, as it is printed in a prompt. */
const r3 = (x: number): number => Number(x.toPrecision(3));

/** G is the acceleration of free fall in m/s² that these Chinese senior school problems take. */
const G = 10;
/** C_LIGHT is the speed of light in m/s, E_C the elementary charge in C and H_PLANCK Planck's constant in J·s. */
const C_LIGHT = 3.0e8;
const E_C = 1.6e-19;
const H_PLANCK = 6.63e-34;
/** C_WATER is the specific heat capacity of water in J/(kg·°C), and L_ICE the specific latent heat of fusion of ice in J/kg. */
const C_WATER = 4200;
const L_ICE = 3.34e5;
/** U_MEV is the energy in MeV of one atomic mass unit. */
const U_MEV = 931.5;

/** gTex, cTex, eTex and hTex state constants learners are given. */
const gTex = "$g = 10\\ \\mathrm{m/s^2}$";
const cTex = "$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$";
const eTex = "$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$";
const hTex = "$h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$";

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

// Rocket propulsion

/** rocketIntro is the shared opening of the rocket knowledge points. */
const rocketIntro = t(
  `A rocket pushes its exhaust gas backwards, and the gas pushes the rocket forwards: this is **recoil**. During a brief burst no outside force matters, so the total momentum of rocket and gas stays what it was.

If a rocket of total mass $M$ at rest throws out gas of mass $\\Delta m$ at speed $u$ relative to the ground, the rest of it, of mass $M - \\Delta m$, moves the other way with

$$v = \\frac{\\Delta m\\,u}{M - \\Delta m}$$

A rocket goes faster the faster its gas leaves and the larger the share of its mass that is fuel.`,
  `火箭向后推出燃气，燃气向前推火箭：这就是**反冲**。在短暂的喷气过程中外力可以忽略，所以火箭和燃气的总动量保持不变。

如果总质量为 $M$ 的静止火箭以相对地面的速度 $u$ 喷出质量为 $\\Delta m$ 的燃气，剩下质量为 $M - \\Delta m$ 的部分向相反方向运动，速度为

$$v = \\frac{\\Delta m\\,u}{M - \\Delta m}$$

燃气喷出得越快、燃料在火箭质量中占的比例越大，火箭获得的速度就越大。`,
);

/** burstCases are a rocket's total mass in kg, the gas thrown out in kg, and the gas's speed relative to the ground in m/s. */
const burstCases: readonly (readonly [number, number, number])[] = [
  [300, 30, 2000],
  [500, 40, 1800],
  [1200, 200, 2500],
  [80, 5, 600],
  [2000, 300, 3000],
  [150, 12, 1500],
  [60, 4, 900],
  [900, 150, 2200],
  [400, 50, 2400],
  [1000, 80, 2800],
  [250, 25, 1200],
  [700, 140, 2600],
];

const burstKP = quantityKP(
  "speed-of-a-rocket-after-one-burst",
  t("The speed of a rocket after one burst", "一次喷气后火箭的速度"),
  both(
    rocketIntro,
    `The momentum before is zero, so afterwards $(M - \\Delta m)v = \\Delta m\\,u$.

> **Watch out.** After the burst only $M - \\Delta m$ is left to move; dividing by the starting mass $M$ gives too small a speed.`,
    `喷气前总动量为零，所以喷气后 $(M - \\Delta m)v = \\Delta m\\,u$。

> **注意。** 喷气后在运动的只剩 $M - \\Delta m$；除以原来的总质量 $M$ 会使速度偏小。`,
  ),
  burstCases,
  ([M, dm, u]) => {
    const v = (dm * u) / (M - dm);
    return {
      prompt: t(
        `A rocket of total mass $${M}\\ \\mathrm{kg}$ is at rest. In one brief burst it throws out $${dm}\\ \\mathrm{kg}$ of gas at $${u}\\ \\mathrm{m/s}$ relative to the ground. How fast does the rocket move afterwards? (Ignore gravity and air resistance during the burst.)`,
        `总质量为 $${M}\\ \\mathrm{kg}$ 的火箭静止。它在一次短暂的喷气中以相对地面 $${u}\\ \\mathrm{m/s}$ 的速度喷出 $${dm}\\ \\mathrm{kg}$ 燃气。喷气后火箭的速度是多少？（喷气过程中忽略重力和空气阻力。）`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss((dm * u) / M, "Only M − Δm is left to move after the burst.", "喷气后在运动的只有 M − Δm。"),
        miss(
          ((M - dm) * u) / dm,
          "The masses are swapped: the light gas moves fast, the heavy rocket slowly.",
          "质量用反了：质量小的燃气速度大，质量大的火箭速度小。",
        ),
      ],
      reason: t(
        `$$v = \\frac{\\Delta m\\,u}{M - \\Delta m} = \\frac{${dm} \\times ${u}}{${M} - ${dm}} = ${qv(v, "m/s")}$$`,
        `$$v = \\frac{\\Delta m\\,u}{M - \\Delta m} = \\frac{${dm} \\times ${u}}{${M} - ${dm}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `The rocket carries $${M - dm} \\times ${sh(v)} = ${sh((M - dm) * v)}\\ \\mathrm{kg \\cdot m/s}$ forwards and the gas $${dm} \\times ${u} = ${sh(dm * u)}\\ \\mathrm{kg \\cdot m/s}$ backwards: the total is still zero. ✓`,
        `火箭向前的动量为 $${M - dm} \\times ${sh(v)} = ${sh((M - dm) * v)}\\ \\mathrm{kg \\cdot m/s}$，燃气向后的动量为 $${dm} \\times ${u} = ${sh(dm * u)}\\ \\mathrm{kg \\cdot m/s}$：总动量仍为零。✓`,
      ),
    };
  },
);

/** relativeCases are a rocket's total mass in kg, the gas thrown out in kg, the gas's speed relative to the rocket in m/s, and the rocket's speed before in m/s. */
const relativeCases: readonly (readonly [number, number, number, number])[] = [
  [500, 20, 2000, 100],
  [800, 40, 2500, 200],
  [1200, 60, 3000, 50],
  [300, 15, 1600, 140],
  [2000, 150, 2800, 400],
  [150, 6, 1500, 30],
  [1000, 25, 2400, 250],
  [600, 45, 2000, 80],
  [2500, 100, 3000, 600],
  [400, 32, 1800, 150],
  [900, 27, 2200, 300],
  [1600, 200, 2600, 10],
];

const relativeKP = quantityKP(
  "gas-speed-relative-to-the-rocket",
  t("Gas speed relative to the rocket", "燃气相对火箭的速度"),
  both(
    rocketIntro,
    `Engineers quote the gas's speed **relative to the rocket**. If a rocket moving at $v_0$ throws out $\\Delta m$ backwards at $u$ relative to the rocket after the burst, the gas moves at $v - u$ over the ground, and

$$Mv_0 = (M - \\Delta m)v + \\Delta m(v - u) \\quad\\Rightarrow\\quad v = v_0 + \\frac{\\Delta m\\,u}{M}$$

> **Watch out.** A speed relative to the rocket is not a speed over the ground: write the gas's ground velocity as $v - u$ before using conservation of momentum.`,
    `工程上给出的是燃气**相对火箭**的速度。如果以 $v_0$ 运动的火箭向后喷出 $\\Delta m$ 燃气，燃气相对喷气后火箭的速度为 $u$，那么燃气对地的速度为 $v - u$，于是

$$Mv_0 = (M - \\Delta m)v + \\Delta m(v - u) \\quad\\Rightarrow\\quad v = v_0 + \\frac{\\Delta m\\,u}{M}$$

> **注意。** 相对火箭的速度不是对地速度：用动量守恒之前，先把燃气的对地速度写成 $v - u$。`,
  ),
  relativeCases,
  ([M, dm, u, v0]) => {
    const v = v0 + (dm * u) / M;
    return {
      prompt: t(
        `A rocket of total mass $${M}\\ \\mathrm{kg}$ moves at $${v0}\\ \\mathrm{m/s}$. In a brief burst it throws out $${dm}\\ \\mathrm{kg}$ of gas backwards at $${u}\\ \\mathrm{m/s}$ relative to the rocket after the burst. What is the rocket's speed afterwards? (Ignore gravity and air resistance during the burst.)`,
        `总质量为 $${M}\\ \\mathrm{kg}$ 的火箭以 $${v0}\\ \\mathrm{m/s}$ 的速度运动。它在一次短暂的喷气中向后喷出 $${dm}\\ \\mathrm{kg}$ 燃气，燃气相对喷气后火箭的速度为 $${u}\\ \\mathrm{m/s}$。喷气后火箭的速度是多少？（喷气过程中忽略重力和空气阻力。）`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          v0 + (dm * u) / (M - dm),
          "u is relative to the rocket, not the ground: the gas moves at v − u over the ground.",
          "u 是相对火箭的速度，不是对地速度：燃气对地速度为 v − u。",
        ),
        miss((dm * u) / M, "The rocket was already moving: add the gain to v₀.", "火箭原来就在运动：要把增加的速度加到 v₀ 上。"),
        miss(v0 - (dm * u) / M, "Throwing gas backwards speeds the rocket up, not down.", "向后喷气使火箭加速，而不是减速。"),
      ],
      reason: t(
        `$$${M} \\times ${v0} = (${M} - ${dm})v + ${dm}(v - ${u}) \\quad\\Rightarrow\\quad v = ${v0} + \\frac{${dm} \\times ${u}}{${M}} = ${qv(v, "m/s")}$$`,
        `$$${M} \\times ${v0} = (${M} - ${dm})v + ${dm}(v - ${u}) \\quad\\Rightarrow\\quad v = ${v0} + \\frac{${dm} \\times ${u}}{${M}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `The gas moves at $${sh(v - u)}\\ \\mathrm{m/s}$ over the ground, and $${M - dm} \\times ${sh(v)} + ${dm} \\times (${sh(v - u)}) = ${sh(M * v0)}\\ \\mathrm{kg \\cdot m/s}$, the momentum before. ✓`,
        `燃气对地速度为 $${sh(v - u)}\\ \\mathrm{m/s}$，而 $${M - dm} \\times ${sh(v)} + ${dm} \\times (${sh(v - u)}) = ${sh(M * v0)}\\ \\mathrm{kg \\cdot m/s}$，等于喷气前的动量。✓`,
      ),
    };
  },
);

/** thrustCases are a rocket's mass in kg, the rate it burns fuel in kg/s, and the gas's speed relative to the rocket in m/s. */
const thrustCases: readonly (readonly [number, number, number])[] = [
  [20000, 120, 2500],
  [50000, 300, 2800],
  [8000, 50, 2000],
  [3000, 20, 2400],
  [100000, 600, 3000],
  [12000, 90, 2200],
  [500, 4, 1800],
  [40000, 250, 2600],
  [1500, 10, 2500],
  [60000, 420, 2700],
  [2500, 19, 2000],
  [30000, 200, 3200],
];

const thrustKP = quantityKP(
  "thrust-of-a-rocket-engine",
  t("The thrust of a rocket engine", "火箭发动机的推力"),
  both(
    rocketIntro,
    `A running engine throws out mass all the time, at a rate $\\mu$ in kilograms per second. In a time $\\Delta t$ it gives gas of mass $\\mu\\Delta t$ the speed $u$, so by the momentum theorem the force on the gas is $\\frac{\\mu\\Delta t\\,u}{\\Delta t} = \\mu u$, and the gas pushes the rocket forwards with the same **thrust** $F = \\mu u$. At lift-off the weight acts too:

$$a = \\frac{\\mu u - Mg}{M}$$

> **Watch out.** The thrust must first hold up the weight: subtract $Mg$ before dividing by the mass.`,
    `工作中的发动机不断喷出燃气，每秒喷出的质量为 $\\mu$。在时间 $\\Delta t$ 内，它使质量为 $\\mu\\Delta t$ 的燃气获得速度 $u$，由动量定理，燃气受力 $\\frac{\\mu\\Delta t\\,u}{\\Delta t} = \\mu u$，燃气反过来以同样大小的**推力** $F = \\mu u$ 向前推火箭。起飞时还受重力：

$$a = \\frac{\\mu u - Mg}{M}$$

> **注意。** 推力先要托住重力：除以质量之前要减去 $Mg$。`,
  ),
  thrustCases,
  ([M, mu, u]) => {
    const F = mu * u;
    const a = (F - M * G) / M;
    return {
      prompt: t(
        `A rocket of mass $${M}\\ \\mathrm{kg}$ stands on the launch pad. Its engine burns $${mu}\\ \\mathrm{kg}$ of fuel a second and throws the gas out downwards at $${u}\\ \\mathrm{m/s}$ relative to the rocket. What is its acceleration as it lifts off? (Take ${gTex}, and ignore the mass lost so far.)`,
        `质量为 $${M}\\ \\mathrm{kg}$ 的火箭立在发射台上。发动机每秒燃烧 $${mu}\\ \\mathrm{kg}$ 燃料，以相对火箭 $${u}\\ \\mathrm{m/s}$ 的速度向下喷出燃气。火箭刚起飞时的加速度是多少？（取 ${gTex}，不计已经减少的质量。）`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        miss(F / M, "The thrust must also hold up the weight: subtract Mg first.", "推力还要托住重力：先减去 Mg。"),
        miss((F + M * G) / M, "The weight acts downwards, against the thrust: subtract it.", "重力向下，与推力方向相反：要减去它。"),
      ],
      reason: t(
        `$$F = \\mu u = ${mu} \\times ${u} = ${qv(F, "N")}, \\qquad a = \\frac{${sh(F)} - ${M} \\times 10}{${M}} = ${qv(a, "m/s^2")}$$`,
        `$$F = \\mu u = ${mu} \\times ${u} = ${qv(F, "N")}, \\qquad a = \\frac{${sh(F)} - ${M} \\times 10}{${M}} = ${qv(a, "m/s^2")}$$`,
      ),
      check: t(
        `The thrust $${qv(F, "N")}$ exceeds the weight $${qv(M * G, "N")}$, so the rocket does rise, and $${M} \\times ${sh(a)} = ${sh(F - M * G)}\\ \\mathrm{N}$ is the net force. ✓`,
        `推力 $${qv(F, "N")}$ 大于重力 $${qv(M * G, "N")}$，火箭确实能升起，而 $${M} \\times ${sh(a)} = ${sh(F - M * G)}\\ \\mathrm{N}$ 正是合力。✓`,
      ),
    };
  },
);

/** rocketPropulsion teaches the recoil of a rocket: its speed after a burst, gas speeds relative to the rocket, and the thrust of an engine. */
export const rocketPropulsion: TopicDef = {
  id: "rocket-propulsion",
  title: t("Rocket Propulsion", "火箭"),
  summary: t(
    "Apply conservation of momentum to a rocket: its speed after a burst of gas, the speed when the gas's speed is given relative to the rocket, and the thrust μu of a running engine.",
    "对火箭应用动量守恒：一次喷气后的速度、燃气速度相对火箭给出时的速度，以及工作中的发动机的推力 μu。",
  ),
  strand: "mechanics",
  prerequisites: ["explosions-and-recoil", "applying-the-momentum-theorem"],
  encompasses: [],
  intro: t(
    `A rocket needs nothing to push against. In empty space it throws its own mass backwards, and conservation of momentum carries it forwards.

Chinese rockets of the Song dynasty used the same idea with gunpowder in bamboo tubes; today's launchers throw out tonnes of gas a second at thousands of metres a second.

In this lesson you find a rocket's speed after a burst of gas, handle a gas speed given relative to the rocket, and work out the thrust of an engine.`,
    `火箭不需要任何东西可推。在空旷的太空中，它把自身的一部分质量向后抛出，动量守恒就使它向前运动。

宋代的火箭用竹筒装火药，用的是同一个原理；今天的运载火箭每秒以每秒数千米的速度喷出数吨燃气。

这节课求一次喷气后火箭的速度，处理相对火箭给出的燃气速度，并求发动机的推力。`,
  ),
  knowledgePoints: [burstKP, relativeKP, thrustKP],
};

// Light through a parallel-sided block

/** blockIntro is the shared opening of the parallel-sided block knowledge points. */
const blockIntro = t(
  `A ray that enters a glass block with parallel faces at angle $i$ bends towards the normal to an angle $r$ with $\\sin i = n\\sin r$. At the far face it meets the normal at $r$ again and leaves at $i$: it comes out **parallel** to the way it went in, but shifted sideways.

Inside, it travels a path $\\frac{d}{\\cos r}$ through a block of thickness $d$, at the reduced speed $\\frac{c}{n}$.`,
  `光线以入射角 $i$ 射入两面平行的玻璃砖，向法线偏折，折射角 $r$ 满足 $\\sin i = n\\sin r$。在另一面它以入射角 $r$ 射出，折射角又是 $i$：出射光线与入射光线**平行**，只是向旁边平移了一段。

在厚度为 $d$ 的玻璃砖内，光线走过的路程为 $\\frac{d}{\\cos r}$，速度减小为 $\\frac{c}{n}$。`,
);

/** shiftCases are a block's thickness in cm, the angle of incidence in degrees and the glass's refractive index. */
const shiftCases: readonly (readonly [number, number, number])[] = [
  [6, 60, 1.5],
  [4, 45, 1.5],
  [5, 30, 1.6],
  [8, 53, 1.5],
  [3, 60, 1.73],
  [10, 40, 1.5],
  [2, 70, 1.6],
  [5, 50, 1.4],
  [12, 30, 1.5],
  [7, 45, 1.65],
  [4, 65, 1.5],
  [9, 35, 1.55],
];

const shiftKP = quantityKP(
  "sideways-shift-through-a-block",
  t("The sideways shift through a block", "光通过平行玻璃砖的侧移"),
  both(
    blockIntro,
    `The path in the glass, of length $\\frac{d}{\\cos r}$, makes an angle $i - r$ with the line the ray would have followed, so the two parallel rays are a distance apart

$$s = \\frac{d\\sin(i - r)}{\\cos r}$$

> **Watch out.** The shift is measured **across** the rays, at right angles to them, not along the face of the block.`,
    `玻璃中的光路长 $\\frac{d}{\\cos r}$，与原来光线的延长线成 $i - r$ 角，所以两条平行光线之间的距离为

$$s = \\frac{d\\sin(i - r)}{\\cos r}$$

> **注意。** 侧移是垂直于光线量的距离，不是沿玻璃砖表面量的距离。`,
  ),
  shiftCases,
  ([d, i, n]) => {
    const r = deg(Math.asin(Math.sin(rad(i)) / n));
    const s = (d * Math.sin(rad(i - r))) / Math.cos(rad(r));
    return {
      prompt: t(
        `A ray in air meets a glass block with parallel faces, $${d}\\ \\mathrm{cm}$ thick, at $${i}^{\\circ}$ to the normal. The glass has refractive index $${n}$. How far is the ray that comes out shifted sideways from the line of the ray that went in, measured at right angles to the rays?`,
        `空气中的一条光线以 $${i}^{\\circ}$ 的入射角射到厚 $${d}\\ \\mathrm{cm}$ 的平行玻璃砖上，玻璃的折射率为 $${n}$。出射光线相对入射光线的延长线侧移了多少（垂直于光线量）？`,
      ),
      answer: s * 10,
      unit: "mm",
      mistakes: [
        miss(
          d * Math.sin(rad(i - r)) * 10,
          "The path in the glass is d/cos r long, not d: divide by cos r.",
          "玻璃中的光路长 d/cos r，不是 d：要除以 cos r。",
        ),
        miss(
          d * (Math.tan(rad(i)) - Math.tan(rad(r))) * 10,
          "d(tan i − tan r) is the distance along the face of the block; the shift is measured across the rays.",
          "d(tan i − tan r) 是沿玻璃砖表面的距离；侧移要垂直于光线量。",
        ),
      ],
      reason: t(
        `First the angle in the glass:

$$\\sin r = \\frac{\\sin ${i}^{\\circ}}{${n}} = ${sh(Math.sin(rad(i)) / n)}, \\qquad r = ${sh(r)}^{\\circ}$$

then the shift:

$$s = \\frac{${d} \\times \\sin ${sh(i - r)}^{\\circ}}{\\cos ${sh(r)}^{\\circ}} = ${qv(s, "cm")} = ${qv(s * 10, "mm")}$$`,
        `先求玻璃中的折射角：

$$\\sin r = \\frac{\\sin ${i}^{\\circ}}{${n}} = ${sh(Math.sin(rad(i)) / n)}, \\qquad r = ${sh(r)}^{\\circ}$$

再求侧移：

$$s = \\frac{${d} \\times \\sin ${sh(i - r)}^{\\circ}}{\\cos ${sh(r)}^{\\circ}} = ${qv(s, "cm")} = ${qv(s * 10, "mm")}$$`,
      ),
      check: t(
        `The shift is less than the path in the glass, $\\frac{${d}}{\\cos ${sh(r)}^{\\circ}} = ${qv(d / Math.cos(rad(r)), "cm")}$, as it must be. ✓`,
        `侧移小于玻璃中的光路长 $\\frac{${d}}{\\cos ${sh(r)}^{\\circ}} = ${qv(d / Math.cos(rad(r)), "cm")}$，理应如此。✓`,
      ),
    };
  },
);

/** crossCases are a block's thickness in cm, the angle of incidence in degrees and the glass's refractive index. */
const crossCases: readonly (readonly [number, number, number])[] = [
  [5, 60, 1.5],
  [3, 45, 1.5],
  [6, 30, 1.6],
  [10, 53, 1.5],
  [4, 20, 1.5],
  [8, 40, 1.73],
  [2, 70, 1.6],
  [12, 50, 1.4],
  [7, 30, 1.5],
  [9, 45, 1.65],
  [6, 65, 1.5],
  [15, 35, 1.55],
];

const crossKP = quantityKP(
  "time-to-cross-a-block",
  t("The time to cross a block", "光穿过玻璃砖的时间"),
  both(
    blockIntro,
    `The time in the block is the path over the speed:

$$t = \\frac{d/\\cos r}{c/n} = \\frac{nd}{c\\cos r}$$

> **Watch out.** Two things make the time longer than $\\frac{d}{c}$: the slant path and the slower speed. Use both.`,
    `光在玻璃砖中的时间等于路程除以速度：

$$t = \\frac{d/\\cos r}{c/n} = \\frac{nd}{c\\cos r}$$

> **注意。** 有两个原因使时间比 $\\frac{d}{c}$ 长：光路是斜的，速度又变小了。两者都要考虑。`,
  ),
  crossCases,
  ([d, i, n]) => {
    const r = deg(Math.asin(Math.sin(rad(i)) / n));
    const tt = (n * (d / 100)) / (C_LIGHT * Math.cos(rad(r)));
    return {
      prompt: t(
        `Light in air meets a glass block with parallel faces, $${d}\\ \\mathrm{cm}$ thick, at $${i}^{\\circ}$ to the normal. The glass has refractive index $${n}$. How long does the light take to cross the block? (${cTex}.)`,
        `空气中的光以 $${i}^{\\circ}$ 的入射角射到厚 $${d}\\ \\mathrm{cm}$ 的平行玻璃砖上，玻璃的折射率为 $${n}$。光穿过玻璃砖要多长时间？（${cTex}。）`,
      ),
      answer: tt * 1e12,
      unit: "ps",
      mistakes: [
        miss(((n * (d / 100)) / C_LIGHT) * 1e12, "The ray crosses on a slant, along d/cos r.", "光线是斜着穿过的，路程为 d/cos r。"),
        miss(
          (d / 100 / (C_LIGHT * Math.cos(rad(r)))) * 1e12,
          "Light in glass is slower, c/n, not c.",
          "光在玻璃中速度较小，为 c/n，不是 c。",
        ),
        miss(
          (d / 100 / C_LIGHT) * 1e12,
          "Both the slant path and the slower speed lengthen the time.",
          "斜的光路和较小的速度都会使时间变长。",
        ),
      ],
      reason: t(
        `$$\\sin r = \\frac{\\sin ${i}^{\\circ}}{${n}}, \\qquad r = ${sh(r)}^{\\circ}$$

$$t = \\frac{nd}{c\\cos r} = \\frac{${n} \\times ${sh(d / 100)}}{3.0 \\times 10^{8} \\times \\cos ${sh(r)}^{\\circ}} = ${qv(tt, "s")} = ${qv(tt * 1e12, "ps")}$$`,
        `$$\\sin r = \\frac{\\sin ${i}^{\\circ}}{${n}}, \\qquad r = ${sh(r)}^{\\circ}$$

$$t = \\frac{nd}{c\\cos r} = \\frac{${n} \\times ${sh(d / 100)}}{3.0 \\times 10^{8} \\times \\cos ${sh(r)}^{\\circ}} = ${qv(tt, "s")} = ${qv(tt * 1e12, "ps")}$$`,
      ),
      check: t(
        `The path $${qv(d / Math.cos(rad(r)), "cm")}$ at $${qv(C_LIGHT / n, "m/s")}$ takes the same time. ✓`,
        `以 $${qv(C_LIGHT / n, "m/s")}$ 的速度走 $${qv(d / Math.cos(rad(r)), "cm")}$ 的路程，用的时间相同。✓`,
      ),
    };
  },
);

/** raiseCases are a slab's thickness in cm and its refractive index. */
const raiseCases: readonly (readonly [number, number])[] = [
  [3, 1.5],
  [6, 1.5],
  [4, 1.6],
  [5, 1.2],
  [2, 1.8],
  [8, 1.6],
  [10, 1.5],
  [4.5, 1.33],
  [7, 1.3],
  [12, 1.75],
  [9, 1.45],
  [1.5, 1.5],
];

const raiseKP = quantityKP(
  "mark-seen-through-a-glass-slab",
  t("A mark seen through a glass slab", "透过玻璃板看到的记号"),
  both(
    blockIntro,
    `Looking straight down, the rays from a mark under a slab of thickness $d$ bend away from the normal as they leave the top face, and they seem to come from a point only $\\frac{d}{n}$ below it. So the mark appears **raised** by

$$\\Delta h = d - \\frac{d}{n} = d\\left(1 - \\frac{1}{n}\\right)$$

> **Watch out.** $\\frac{d}{n}$ is the apparent depth below the top face; the rise is what is left of $d$.`,
    `竖直向下看，压在厚度为 $d$ 的玻璃板下的记号发出的光从上表面射出时偏离法线，看上去好像来自上表面下方只有 $\\frac{d}{n}$ 处。所以记号看起来**升高**了

$$\\Delta h = d - \\frac{d}{n} = d\\left(1 - \\frac{1}{n}\\right)$$

> **注意。** $\\frac{d}{n}$ 是到上表面的视深；升高的是 $d$ 减去它剩下的部分。`,
  ),
  raiseCases,
  ([d, n]) => {
    const dh = d * (1 - 1 / n);
    return {
      prompt: t(
        `A glass slab $${d}\\ \\mathrm{cm}$ thick, of refractive index $${n}$, lies on a mark on a page. Looking straight down through it, how far does the mark appear to be raised?`,
        `厚 $${d}\\ \\mathrm{cm}$、折射率为 $${n}$ 的玻璃板压在纸面的一个记号上。竖直向下透过玻璃板看，记号看起来升高了多少？`,
      ),
      answer: dh * 10,
      unit: "mm",
      mistakes: [
        miss(
          (d / n) * 10,
          "d/n is the apparent depth below the top face; the rise is d − d/n.",
          "d/n 是到上表面的视深；升高量是 d − d/n。",
        ),
        miss(
          d * (n - 1) * 10,
          "The rise is d(1 − 1/n), not d(n − 1): divide by n, don't multiply.",
          "升高量是 d(1 − 1/n)，不是 d(n − 1)：要除以 n，不要乘。",
        ),
      ],
      reason: t(
        `$$\\Delta h = d\\left(1 - \\frac{1}{n}\\right) = ${d} \\times \\left(1 - \\frac{1}{${n}}\\right) = ${qv(dh, "cm")} = ${qv(dh * 10, "mm")}$$`,
        `$$\\Delta h = d\\left(1 - \\frac{1}{n}\\right) = ${d} \\times \\left(1 - \\frac{1}{${n}}\\right) = ${qv(dh, "cm")} = ${qv(dh * 10, "mm")}$$`,
      ),
      check: t(
        `The apparent depth $${qv(d / n, "cm")}$ and the rise $${qv(dh, "cm")}$ add up to the thickness $${d}\\ \\mathrm{cm}$. ✓`,
        `视深 $${qv(d / n, "cm")}$ 与升高量 $${qv(dh, "cm")}$ 之和等于厚度 $${d}\\ \\mathrm{cm}$。✓`,
      ),
    };
  },
);

/** lightThroughAParallelSidedBlock teaches the sideways shift of a ray through a parallel-sided block, the time to cross it, and the rise of a mark seen through a slab. */
export const lightThroughAParallelSidedBlock: TopicDef = {
  id: "light-through-a-parallel-sided-block",
  title: t("Light through a Parallel-Sided Block", "光通过平行玻璃砖"),
  summary: t(
    "Follow a ray through a glass block with parallel faces: the sideways shift d sin(i − r)/cos r, the time to cross it, and how far a mark under a slab appears raised.",
    "追踪光线通过两面平行的玻璃砖：侧移 d sin(i − r)/cos r、穿过玻璃砖的时间，以及玻璃板下的记号看起来升高多少。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["refractive-index-and-speed"],
  encompasses: [],
  intro: t(
    `Look at a pencil through a thick glass window at a slant and the pencil seems to jump sideways. Look straight down through a glass paperweight and the print under it seems to float up.

Both come from refraction at two parallel faces: the light bends in, then bends back by the same amount.

In this lesson you work out the sideways shift of a ray through a block, the time light takes to cross it, and how far a mark under a slab appears raised.`,
    `斜着透过厚玻璃窗看铅笔，铅笔好像错开了一段。竖直向下透过玻璃镇纸看，下面的字好像浮了起来。

两者都来自两个平行表面上的折射：光线进去时偏折，出来时又偏折回同样的角度。

这节课求光线通过玻璃砖的侧移、光穿过它所用的时间，以及玻璃板下的记号看起来升高多少。`,
  ),
  knowledgePoints: [shiftKP, crossKP, raiseKP],
};

// Light in optical fibres

/** fibreIntro is the shared opening of the optical fibre knowledge points. */
const fibreIntro = t(
  `An optical fibre is a thin glass **core** of index $n_1$ inside a **cladding** of smaller index $n_2$. Light that meets the wall between them at more than the critical angle $C$, with

$$\\sin C = \\frac{n_2}{n_1}$$

is totally reflected, again and again, and so is guided along the fibre. Inside a straight fibre, a ray reflected at an angle of incidence $\\alpha \\ge C$ travels at $90^{\\circ} - \\alpha$ to the axis.`,
  `光导纤维由折射率为 $n_1$ 的细玻璃**内芯**和折射率较小、为 $n_2$ 的**外套**组成。光射到两者的界面上，入射角大于临界角 $C$ 时，其中

$$\\sin C = \\frac{n_2}{n_1}$$

光被全反射，一次又一次，于是沿光纤传播。在直的光纤中，以入射角 $\\alpha \\ge C$ 反射的光线与轴线成 $90^{\\circ} - \\alpha$ 角。`,
);

/** entryCases are the indices of a fibre's core and cladding. */
const entryCases: readonly (readonly [number, number])[] = [
  [1.5, 1.4],
  [1.48, 1.46],
  [1.6, 1.45],
  [1.55, 1.5],
  [1.52, 1.42],
  [1.46, 1.4],
  [1.62, 1.52],
  [1.5, 1.45],
  [1.58, 1.38],
  [1.47, 1.44],
  [1.53, 1.48],
  [1.65, 1.55],
];

const entryKP = quantityKP(
  "largest-entry-angle-of-a-fibre",
  t("The largest entry angle of a fibre", "光纤的最大入射角"),
  both(
    fibreIntro,
    `Light enters the flat end from air at angle $\\theta$ and refracts to $\\beta$ with $\\sin\\theta = n_1\\sin\\beta$. It meets the wall at $90^{\\circ} - \\beta$, which must be at least $C$, so $\\beta \\le 90^{\\circ} - C$ and

$$\\sin\\theta_{\\max} = n_1\\cos C = \\sqrt{n_1^2 - n_2^2}$$

> **Watch out.** The critical angle is measured at the **wall**, not at the end face; refraction at the end face turns $90^{\\circ} - C$ into the larger $\\theta_{\\max}$.`,
    `光从空气以 $\\theta$ 角射到平的端面上，折射角 $\\beta$ 满足 $\\sin\\theta = n_1\\sin\\beta$。它射到侧壁上的入射角为 $90^{\\circ} - \\beta$，这个角不能小于 $C$，所以 $\\beta \\le 90^{\\circ} - C$，

$$\\sin\\theta_{\\max} = n_1\\cos C = \\sqrt{n_1^2 - n_2^2}$$

> **注意。** 临界角是在**侧壁**上的，不是在端面上的；端面的折射又把 $90^{\\circ} - C$ 变成更大的 $\\theta_{\\max}$。`,
  ),
  entryCases,
  ([n1, n2]) => {
    const C = deg(Math.asin(n2 / n1));
    const s = Math.sqrt(n1 * n1 - n2 * n2);
    const th = deg(Math.asin(s));
    return {
      prompt: t(
        `A straight optical fibre has a core of refractive index $${n1}$ and a cladding of index $${n2}$. Light from air falls on its flat end. What is the largest angle to the axis at which the light can enter and still be guided along the fibre?`,
        `一根直光纤的内芯折射率为 $${n1}$，外套折射率为 $${n2}$。光从空气射到它平的端面上。要使光仍能沿光纤传播，光与轴线的夹角最大是多少？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(
          C,
          "That is the critical angle at the wall; the entry angle is found by refraction at the end.",
          "这是侧壁上的临界角；入射角要由端面的折射求出。",
        ),
        miss(
          90 - C,
          "90° − C is the largest angle inside the core; it grows on refraction into air.",
          "90° − C 是内芯中的最大角度；折射到空气中时角度会变大。",
        ),
      ],
      reason: t(
        `$$\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{${n1}^2 - ${n2}^2} = ${sh(s)}, \\qquad \\theta_{\\max} = ${qv(th, "°")}$$`,
        `$$\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{${n1}^2 - ${n2}^2} = ${sh(s)}, \\qquad \\theta_{\\max} = ${qv(th, "°")}$$`,
      ),
      check: t(
        `The critical angle is $C = ${sh(C)}^{\\circ}$, so inside the core the ray is at $${sh(90 - C)}^{\\circ}$ to the axis, and $${n1} \\times \\sin ${sh(90 - C)}^{\\circ} = ${sh(n1 * Math.cos(rad(C)))}$ matches $\\sin\\theta_{\\max}$. ✓`,
        `临界角 $C = ${sh(C)}^{\\circ}$，所以内芯中光线与轴线成 $${sh(90 - C)}^{\\circ}$，而 $${n1} \\times \\sin ${sh(90 - C)}^{\\circ} = ${sh(n1 * Math.cos(rad(C)))}$，与 $\\sin\\theta_{\\max}$ 相符。✓`,
      ),
    };
  },
);

/** delayCases are the indices of a fibre's core and cladding and its length in km. */
const delayCases: readonly (readonly [number, number, number])[] = [
  [1.5, 1.4, 1],
  [1.48, 1.46, 10],
  [1.6, 1.45, 2],
  [1.55, 1.5, 5],
  [1.52, 1.42, 3],
  [1.46, 1.4, 8],
  [1.62, 1.52, 4],
  [1.5, 1.45, 6],
  [1.58, 1.38, 1.5],
  [1.47, 1.44, 20],
  [1.53, 1.48, 12],
  [1.65, 1.55, 2.5],
];

const delayKP = quantityKP(
  "longest-time-along-a-fibre",
  t("The longest time along a fibre", "光在光纤中传播的最长时间"),
  both(
    fibreIntro,
    `A ray along the axis covers the length $L$ at speed $\\frac{c}{n_1}$. A ray at angle $90^{\\circ} - \\alpha$ to the axis zig-zags along a path $\\frac{L}{\\sin\\alpha}$; the longest path belongs to the steepest ray still guided, $\\alpha = C$:

$$t_{\\max} = \\frac{L/\\sin C}{c/n_1} = \\frac{n_1^2L}{n_2c}$$

Pulses spread out because their rays take different times, which limits how fast data can be sent.

> **Watch out.** The zig-zag path is $\\frac{L}{\\sin C}$, longer than $L$; and the speed in the core is $\\frac{c}{n_1}$, not $c$.`,
    `沿轴线传播的光以速度 $\\frac{c}{n_1}$ 走过长度 $L$。与轴线成 $90^{\\circ} - \\alpha$ 角的光线沿折线前进，路程为 $\\frac{L}{\\sin\\alpha}$；最长的路程属于仍能传播的最斜的光线，即 $\\alpha = C$：

$$t_{\\max} = \\frac{L/\\sin C}{c/n_1} = \\frac{n_1^2L}{n_2c}$$

不同光线用时不同，所以光脉冲会展宽，这限制了传输数据的速度。

> **注意。** 折线路程是 $\\frac{L}{\\sin C}$，比 $L$ 长；内芯中的光速是 $\\frac{c}{n_1}$，不是 $c$。`,
  ),
  delayCases,
  ([n1, n2, L]) => {
    const Lm = L * 1000;
    const tmax = (n1 * n1 * Lm) / (n2 * C_LIGHT);
    return {
      prompt: t(
        `A straight optical fibre $${L}\\ \\mathrm{km}$ long has a core of refractive index $${n1}$ and a cladding of index $${n2}$. What is the longest time a guided ray can take to travel from one end to the other? (${cTex}.)`,
        `一根长 $${L}\\ \\mathrm{km}$ 的直光纤，内芯折射率为 $${n1}$，外套折射率为 $${n2}$。能沿光纤传播的光从一端到另一端最长要多少时间？（${cTex}。）`,
      ),
      answer: tmax * 1e6,
      unit: "µs",
      mistakes: [
        miss(((n1 * Lm) / C_LIGHT) * 1e6, "That is the ray along the axis, the quickest one.", "这是沿轴线传播的光，用时最短。"),
        miss(
          ((n1 * n1 * Lm) / C_LIGHT) * 1e6,
          "The steepest ray meets the wall at C, with sin C = n₂/n₁; its path is n₁L/n₂.",
          "最斜的光线在侧壁上的入射角为 C，sin C = n₂/n₁；它的路程为 n₁L/n₂。",
        ),
        miss(
          (Lm / C_LIGHT) * 1e6,
          "Light in the core is slower, c/n₁, and the steep ray's path is longer than L.",
          "内芯中光速较小，为 c/n₁，倾斜光线的路程也比 L 长。",
        ),
      ],
      reason: t(
        `$$t_{\\max} = \\frac{n_1^2L}{n_2c} = \\frac{${n1}^2 \\times ${sh(Lm)}}{${n2} \\times 3.0 \\times 10^{8}} = ${qv(tmax, "s")} = ${qv(tmax * 1e6, "µs")}$$`,
        `$$t_{\\max} = \\frac{n_1^2L}{n_2c} = \\frac{${n1}^2 \\times ${sh(Lm)}}{${n2} \\times 3.0 \\times 10^{8}} = ${qv(tmax, "s")} = ${qv(tmax * 1e6, "µs")}$$`,
      ),
      check: t(
        `The ray along the axis takes $${qv(((n1 * Lm) / C_LIGHT) * 1e6, "µs")}$; the steepest is slower by the factor $\\frac{${n1}}{${n2}}$. ✓`,
        `沿轴线的光用时 $${qv(((n1 * Lm) / C_LIGHT) * 1e6, "µs")}$；最斜的光线用时是它的 $\\frac{${n1}}{${n2}}$ 倍。✓`,
      ),
    };
  },
);

/** coreCases are a cladding's refractive index and the angle to the axis in degrees at which light from air must still be guided. */
const coreCases: readonly (readonly [number, number])[] = [
  [1.4, 30],
  [1.45, 20],
  [1.5, 25],
  [1.42, 40],
  [1.46, 15],
  [1.38, 35],
  [1.52, 20],
  [1.44, 45],
  [1.48, 28],
  [1.35, 22],
  [1.55, 18],
  [1.41, 33],
];

const coreKP = quantityKP(
  "smallest-index-of-a-fibre-core",
  t("The smallest index of a fibre core", "光纤内芯的最小折射率"),
  both(
    fibreIntro,
    `To guide light that enters from air at up to $\\theta$ to the axis, a fibre needs $\\sin\\theta \\le \\sqrt{n_1^2 - n_2^2}$, so its core needs an index of at least

$$n_1 = \\sqrt{n_2^2 + \\sin^2\\theta}$$

> **Watch out.** The light meets the wall inside the core, against the cladding, not against air: use $n_2$ for the outside.`,
    `要使从空气以不超过 $\\theta$ 的角度射入的光都能传播，光纤需满足 $\\sin\\theta \\le \\sqrt{n_1^2 - n_2^2}$，所以内芯的折射率至少为

$$n_1 = \\sqrt{n_2^2 + \\sin^2\\theta}$$

> **注意。** 光在内芯中射到的侧壁外面是外套，不是空气：外侧要用 $n_2$。`,
  ),
  coreCases,
  ([n2, th]) => {
    const s = Math.sin(rad(th));
    const n1 = Math.sqrt(n2 * n2 + s * s);
    return {
      prompt: t(
        `A fibre's cladding has refractive index $${n2}$. Light from air falling on its flat end at up to $${th}^{\\circ}$ to the axis must all be guided. What is the smallest refractive index the core can have?`,
        `一根光纤外套的折射率为 $${n2}$。从空气以不超过 $${th}^{\\circ}$ 的角度（与轴线的夹角）射到其平端面上的光都必须能沿光纤传播。内芯的折射率最小是多少？`,
      ),
      answer: n1,
      unit: "",
      mistakes: [
        miss(Math.sqrt(1 + s * s), "The core is surrounded by the cladding, not by air: use n₂.", "内芯外面是外套，不是空气：要用 n₂。"),
        miss(
          n2 / Math.cos(rad(th)),
          "θ is the angle in air; inside the core the ray is at a smaller angle, found by refraction.",
          "θ 是空气中的角度；内芯中光线的角度更小，要由折射求出。",
        ),
      ],
      reason: t(
        `$$n_1 = \\sqrt{n_2^2 + \\sin^2\\theta} = \\sqrt{${n2}^2 + \\sin^2 ${th}^{\\circ}} = ${sh(n1, 4)}$$`,
        `$$n_1 = \\sqrt{n_2^2 + \\sin^2\\theta} = \\sqrt{${n2}^2 + \\sin^2 ${th}^{\\circ}} = ${sh(n1, 4)}$$`,
      ),
      check: t(
        `With this core, $\\sqrt{${sh(n1, 4)}^2 - ${n2}^2} = ${sh(Math.sqrt(n1 * n1 - n2 * n2), 3)} = \\sin ${th}^{\\circ}$: the ray at $${th}^{\\circ}$ is just guided. ✓`,
        `用这个内芯，$\\sqrt{${sh(n1, 4)}^2 - ${n2}^2} = ${sh(Math.sqrt(n1 * n1 - n2 * n2), 3)} = \\sin ${th}^{\\circ}$：以 $${th}^{\\circ}$ 射入的光恰好能传播。✓`,
      ),
    };
  },
);

/** lightInOpticalFibres teaches the largest entry angle of a fibre, the longest time along it, and the smallest index its core needs. */
export const lightInOpticalFibres: TopicDef = {
  id: "light-in-optical-fibres",
  title: t("Light in Optical Fibres", "光在光导纤维中的传播"),
  summary: t(
    "Use total internal reflection at the core's wall: the largest entry angle sin θ = √(n₁² − n₂²), the longest time n₁²L/(n₂c) along a fibre, and the smallest core index for a given entry angle.",
    "利用内芯侧壁上的全反射：最大入射角 sin θ = √(n₁² − n₂²)、光在光纤中传播的最长时间 n₁²L/(n₂c)，以及给定入射角所需内芯的最小折射率。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["total-internal-reflection"],
  encompasses: [],
  intro: t(
    `Nearly every message you send crosses the world as flashes of light in glass fibres thinner than a hair. Doctors look inside the body through bundles of the same fibres.

A fibre keeps light in by total internal reflection, but only light that enters within a certain cone, and rays at different angles arrive at different times.

In this lesson you find the largest angle at which light can enter a fibre, the longest time a ray takes along it, and the smallest core index a fibre needs.`,
    `你发出的几乎每一条消息，都以光脉冲的形式在比头发还细的玻璃纤维中传遍世界。医生也用同样的光纤束观察人体内部。

光纤靠全反射把光留在里面，但只有在一定锥角内射入的光才能被传导，而不同角度的光线到达的时间也不同。

这节课求光射入光纤的最大角度、光线在光纤中传播的最长时间，以及光纤内芯所需的最小折射率。`,
  ),
  knowledgePoints: [entryKP, delayKP, coreKP],
};

// Particles sent from one point into a magnetic field

/** sourceIntro is the shared opening of the point-source knowledge points. */
const sourceIntro = t(
  `A source that sends identical charged particles at the same speed $v$ in **every** direction across a uniform field $B$ gives them all circles of the same radius

$$r = \\frac{mv}{qB}$$

turning the same way. Every circle passes through the source, so their centres lie on a circle of radius $r$ about it: picture one circle **rotating** about the source. The points the particles can reach fill a disc of radius $2r$ about the source.`,
  `一个粒子源以相同速率 $v$ 向**各个**方向发射相同的带电粒子，粒子进入匀强磁场 $B$ 后，都沿半径相同的圆周运动，

$$r = \\frac{mv}{qB}$$

转动方向也相同。每个圆都经过粒子源，所以圆心都在以粒子源为圆心、半径为 $r$ 的圆上：可以想象一个圆绕粒子源**旋转**。粒子能到达的点填满以粒子源为圆心、半径为 $2r$ 的圆。`,
);

/** edgeCases are the charge-to-mass ratio in units of 10⁸ C/kg, the speed in units of 10⁶ m/s, and the field in T. */
const edgeCases: readonly (readonly [number, number, number])[] = [
  [1, 1, 0.5],
  [0.5, 2, 0.4],
  [0.96, 1.2, 0.3],
  [2, 3, 0.25],
  [1, 0.8, 0.2],
  [0.48, 1, 0.4],
  [1.5, 2.4, 0.6],
  [0.25, 0.5, 0.1],
  [1, 4, 0.8],
  [0.8, 1.6, 0.25],
  [3, 6, 0.8],
  [0.6, 0.9, 0.2],
];

const edgeKP = quantityKP(
  "farthest-exit-point-on-a-straight-edge",
  t("The farthest exit point on a straight edge", "从直边界射出的最远点"),
  both(
    sourceIntro,
    `If the source sits on a straight edge of the field and sends particles into the field in every direction, each comes back out through the edge at a distance from the source equal to the chord of its circle. The longest chord is a **diameter**, so the farthest exit point is $2r$ from the source.

> **Watch out.** The farthest point is a diameter away, $2r$, not the radius $r$ and not the length of the arc.`,
    `如果粒子源在磁场的直边界上，向磁场内各个方向发射粒子，每个粒子都从边界射出，射出点到粒子源的距离等于轨迹圆的弦长。最长的弦是**直径**，所以最远的射出点距粒子源 $2r$。

> **注意。** 最远点在一条直径之外，是 $2r$，不是半径 $r$，也不是弧长。`,
  ),
  edgeCases,
  ([qm, v6, B]) => {
    const r = (v6 * 1e6) / (qm * 1e8 * B);
    return {
      prompt: t(
        `A uniform magnetic field of $${B}\\ \\mathrm{T}$ fills the region on one side of a straight edge. A source on the edge sends positive particles with charge-to-mass ratio $${qm} \\times 10^{8}\\ \\mathrm{C/kg}$ into the field in every direction in the plane at right angles to the field, all at $${v6} \\times 10^{6}\\ \\mathrm{m/s}$. What is the greatest distance from the source at which particles leave the field through the edge?`,
        `磁感应强度为 $${B}\\ \\mathrm{T}$ 的匀强磁场充满一条直边界的一侧。边界上的粒子源在垂直于磁场的平面内向磁场中各个方向发射比荷为 $${qm} \\times 10^{8}\\ \\mathrm{C/kg}$ 的正粒子，速率都是 $${v6} \\times 10^{6}\\ \\mathrm{m/s}$。粒子从边界射出的点到粒子源的最大距离是多少？`,
      ),
      answer: 2 * r * 100,
      unit: "cm",
      mistakes: [
        miss(r * 100, "That is the radius; the longest chord is a diameter, 2r.", "这是半径；最长的弦是直径 2r。"),
        miss(
          Math.PI * r * 100,
          "πr is the length of the half-circle path, not the distance to the exit point.",
          "πr 是半圆轨迹的长度，不是到射出点的距离。",
        ),
        miss(
          Math.SQRT2 * r * 100,
          "√2 r is the chord of a quarter circle; the longest chord is a diameter.",
          "√2 r 是四分之一圆的弦；最长的弦是直径。",
        ),
      ],
      reason: t(
        `$$r = \\frac{v}{(q/m)B} = \\frac{${v6} \\times 10^{6}}{${qm} \\times 10^{8} \\times ${B}} = ${qv(r, "m")}, \\qquad 2r = ${qv(2 * r * 100, "cm")}$$`,
        `$$r = \\frac{v}{(q/m)B} = \\frac{${v6} \\times 10^{6}}{${qm} \\times 10^{8} \\times ${B}} = ${qv(r, "m")}, \\qquad 2r = ${qv(2 * r * 100, "cm")}$$`,
      ),
      check: t(
        `The particle that goes out along the diameter starts at right angles to the edge and turns through half a circle before leaving. ✓`,
        `沿直径射出的粒子是垂直于边界射入的，转过半个圆周后射出。✓`,
      ),
    };
  },
);

/** shortestCases are the charge-to-mass ratio in units of 10⁸ C/kg, the speed in units of 10⁶ m/s, the field in T, and the source's distance from the edge in cm. */
const shortestCases: readonly (readonly [number, number, number, number])[] = [
  [1, 1, 0.5, 1.5],
  [0.5, 2, 0.4, 5],
  [1, 2, 0.2, 10],
  [2, 3, 0.25, 6],
  [1, 0.8, 0.2, 3],
  [0.48, 1, 0.5, 4],
  [1.5, 2.4, 0.6, 1.5],
  [0.25, 0.5, 0.1, 12],
  [1, 4, 0.8, 8],
  [0.8, 1.6, 0.4, 7],
  [3, 6, 0.5, 2.5],
  [0.6, 0.9, 0.15, 9],
];

const shortestKP = quantityKP(
  "shortest-time-to-leave-the-field",
  t("The shortest time to leave the field", "粒子离开磁场的最短时间"),
  both(
    sourceIntro,
    `All the particles move at the same speed, so the one that leaves first has the shortest **arc**, and for arcs less than a half circle the shortest arc has the shortest **chord**. If the source is a distance $d$ from a straight edge, the shortest chord is $d$, at right angles to the edge. Its arc turns through $\\varphi$ with

$$\\sin\\frac{\\varphi}{2} = \\frac{d}{2r}, \\qquad t = \\frac{\\varphi}{2\\pi}T = \\frac{\\varphi m}{qB}$$

> **Watch out.** The chord subtends **twice** the angle whose sine is $\\frac{d}{2r}$; and the path is an arc, so $\\frac{d}{v}$ is too short.`,
    `所有粒子速率相同，所以最先离开的粒子轨迹**弧长**最短；对于小于半圆的弧，弧最短就是**弦**最短。如果粒子源到直边界的距离为 $d$，最短的弦就是垂直于边界的 $d$。这段弧转过的角 $\\varphi$ 满足

$$\\sin\\frac{\\varphi}{2} = \\frac{d}{2r}, \\qquad t = \\frac{\\varphi}{2\\pi}T = \\frac{\\varphi m}{qB}$$

> **注意。** 弦所对的圆心角是正弦为 $\\frac{d}{2r}$ 的角的**两倍**；轨迹是弧，所以 $\\frac{d}{v}$ 偏短。`,
  ),
  shortestCases,
  ([qm, v6, B, dcm]) => {
    const r = (v6 * 1e6) / (qm * 1e8 * B);
    const d = dcm / 100;
    const phi = 2 * Math.asin(d / (2 * r));
    const w = qm * 1e8 * B;
    const tt = phi / w;
    return {
      prompt: t(
        `A source inside a uniform magnetic field of $${B}\\ \\mathrm{T}$ is $${dcm}\\ \\mathrm{cm}$ from the field's straight edge. It sends particles with charge-to-mass ratio $${qm} \\times 10^{8}\\ \\mathrm{C/kg}$ in every direction in the plane at right angles to the field, all at $${v6} \\times 10^{6}\\ \\mathrm{m/s}$. What is the shortest time any particle takes to leave the field through that edge?`,
        `匀强磁场（磁感应强度 $${B}\\ \\mathrm{T}$）中的一个粒子源到磁场直边界的距离为 $${dcm}\\ \\mathrm{cm}$。它在垂直于磁场的平面内向各个方向发射比荷为 $${qm} \\times 10^{8}\\ \\mathrm{C/kg}$ 的粒子，速率都是 $${v6} \\times 10^{6}\\ \\mathrm{m/s}$。粒子从这条边界离开磁场的最短时间是多少？`,
      ),
      answer: tt * 1e9,
      unit: "ns",
      mistakes: [
        miss(
          (d / (v6 * 1e6)) * 1e9,
          "The particle moves on an arc, which is longer than the straight distance d.",
          "粒子沿弧运动，弧比直线距离 d 长。",
        ),
        miss(
          (Math.asin(d / (2 * r)) / w) * 1e9,
          "The chord subtends twice the angle whose sine is d/2r.",
          "弦所对的圆心角是正弦为 d/2r 的角的两倍。",
        ),
      ],
      reason: t(
        `$$r = \\frac{v}{(q/m)B} = ${qv(r * 100, "cm")}, \\qquad \\sin\\frac{\\varphi}{2} = \\frac{${dcm}}{2 \\times ${sh(r * 100)}}, \\qquad \\varphi = ${sh(phi)}\\ \\mathrm{rad}$$

$$t = \\frac{\\varphi}{(q/m)B} = \\frac{${sh(phi)}}{${qm} \\times 10^{8} \\times ${B}} = ${qv(tt, "s")} = ${qv(tt * 1e9, "ns")}$$`,
        `$$r = \\frac{v}{(q/m)B} = ${qv(r * 100, "cm")}, \\qquad \\sin\\frac{\\varphi}{2} = \\frac{${dcm}}{2 \\times ${sh(r * 100)}}, \\qquad \\varphi = ${sh(phi)}\\ \\mathrm{rad}$$

$$t = \\frac{\\varphi}{(q/m)B} = \\frac{${sh(phi)}}{${qm} \\times 10^{8} \\times ${B}} = ${qv(tt, "s")} = ${qv(tt * 1e9, "ns")}$$`,
      ),
      check: t(
        `The arc $r\\varphi = ${qv(r * phi * 100, "cm")}$ at $${v6} \\times 10^{6}\\ \\mathrm{m/s}$ takes the same time, and it is a little longer than the chord $${dcm}\\ \\mathrm{cm}$. ✓`,
        `弧长 $r\\varphi = ${qv(r * phi * 100, "cm")}$，以 $${v6} \\times 10^{6}\\ \\mathrm{m/s}$ 运动用时相同，且比弦长 $${dcm}\\ \\mathrm{cm}$ 略长。✓`,
      ),
    };
  },
);

/** screenCases are the radius of the particles' circles and the source's distance from a screen, both in cm. */
const screenCases: readonly (readonly [number, number])[] = [
  [10, 16],
  [10, 12],
  [10, 18],
  [8, 12],
  [8, 10],
  [12, 20],
  [15, 24],
  [6, 9],
  [5, 8],
  [20, 30],
  [9, 15],
  [12, 15],
];

const screenKP = quantityKP(
  "length-of-a-screen-the-particles-hit",
  t("The length of a screen the particles hit", "粒子打中屏的长度"),
  both(
    sourceIntro,
    `Put a long flat screen in the field a distance $d$ from the source, with $r < d < 2r$, and let each particle stop where it first hits the side facing the source. On one side of the foot of the perpendicular, the farthest point struck is a **diameter** from the source:

$$x_1 = \\sqrt{(2r)^2 - d^2}$$

On the other side the particles curve away, and the farthest point is where a circle just **touches** the screen. That circle's centre is $r$ from the screen, so $d - r$ from the source's level, and

$$x_2 = \\sqrt{r^2 - (d - r)^2}$$

The length struck is $x_1 + x_2$.

> **Watch out.** The two sides are not alike: the curving makes one side reach out to a diameter and the other only to a touching circle.`,
    `在磁场中距粒子源 $d$ 处放一块很长的平板屏，$r < d < 2r$，粒子打到屏朝向粒子源的一面就停下。在垂足的一侧，打中的最远点与粒子源相距一条**直径**：

$$x_1 = \\sqrt{(2r)^2 - d^2}$$

在另一侧粒子向外偏转，最远点是轨迹圆恰好与屏**相切**的地方。这个圆的圆心到屏的距离为 $r$，所以与粒子源所在平行线相距 $d - r$，

$$x_2 = \\sqrt{r^2 - (d - r)^2}$$

被打中的长度为 $x_1 + x_2$。

> **注意。** 两侧并不对称：偏转使一侧能达到一条直径远，另一侧只能达到相切的圆。`,
  ),
  screenCases,
  ([r, d]) => {
    const x1 = Math.sqrt(4 * r * r - d * d);
    const x2 = Math.sqrt(r * r - (d - r) * (d - r));
    const L = x1 + x2;
    return {
      prompt: t(
        `A point source in a uniform magnetic field sends identical positive particles in every direction in the plane at right angles to the field; each moves on a circle of radius $${r}\\ \\mathrm{cm}$. A long flat screen lies in that plane, perpendicular to it, $${d}\\ \\mathrm{cm}$ from the source, and a particle stops where it first hits the screen's side facing the source. What length of the screen is struck?`,
        `匀强磁场中的点状粒子源在垂直于磁场的平面内向各个方向发射相同的正粒子，粒子都沿半径为 $${r}\\ \\mathrm{cm}$ 的圆周运动。一块很长的平板屏与该平面垂直，到粒子源的距离为 $${d}\\ \\mathrm{cm}$，粒子第一次打到屏朝向粒子源的一面就停下。屏上被打中的长度是多少？`,
      ),
      answer: L,
      unit: "cm",
      mistakes: [
        miss(
          x1,
          "That is only the side reached by a diameter; the other side adds the touching circle's reach.",
          "这只是直径所能达到的一侧；另一侧还要加上相切圆所达到的距离。",
        ),
        miss(
          2 * x1,
          "The two sides are not alike: on one side the particles curve away and reach only a touching circle.",
          "两侧并不对称：一侧的粒子向外偏转，只能达到相切的圆。",
        ),
        miss(2 * r, "Add the reaches on the two sides of the foot of the perpendicular.", "要把垂足两侧达到的距离相加。"),
      ],
      reason: t(
        `$$x_1 = \\sqrt{(2 \\times ${r})^2 - ${d}^2} = ${qv(x1, "cm")}, \\qquad x_2 = \\sqrt{${r}^2 - (${d} - ${r})^2} = ${qv(x2, "cm")}$$

$$L = x_1 + x_2 = ${qv(L, "cm")}$$`,
        `$$x_1 = \\sqrt{(2 \\times ${r})^2 - ${d}^2} = ${qv(x1, "cm")}, \\qquad x_2 = \\sqrt{${r}^2 - (${d} - ${r})^2} = ${qv(x2, "cm")}$$

$$L = x_1 + x_2 = ${qv(L, "cm")}$$`,
      ),
      check: t(
        `Both reaches are within the disc of radius $2r = ${2 * r}\\ \\mathrm{cm}$ the particles can reach: $\\sqrt{${sh(x1)}^2 + ${d}^2} = ${2 * r}$. ✓`,
        `两侧都在粒子能到达的半径为 $2r = ${2 * r}\\ \\mathrm{cm}$ 的圆内：$\\sqrt{${sh(x1)}^2 + ${d}^2} = ${2 * r}$。✓`,
      ),
    };
  },
);

/** particlesFromAPointSource teaches particles sent from one point in every direction into a magnetic field: the farthest exit on an edge, the shortest time to leave, and the length of a screen struck. */
export const particlesFromAPointSource: TopicDef = {
  id: "particles-from-a-point-source",
  title: t("Particles Sent from One Point", "从一点向各方向发射的粒子"),
  summary: t(
    "Picture one circle of radius mv/qB rotating about a source that sends particles in every direction: the farthest exit point 2r on an edge, the shortest time to leave through an edge, and the length of a screen the particles strike.",
    "想象半径为 mv/qB 的圆绕向各方向发射粒子的粒子源旋转：直边界上最远的射出点 2r、从边界离开的最短时间，以及粒子打中屏的长度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["particles-in-a-bounded-field"],
  encompasses: [],
  intro: t(
    `A radioactive speck or an ion source does not aim its particles; it sprays them in every direction. In a magnetic field each one curves on a circle of the same size, and together they light up a region with sharp edges.

Finding those edges is a matter of imagining one circle rolling round the source and asking where it reaches first, farthest, or just touches.

In this lesson you find the farthest exit point on a field's edge, the shortest time to leave the field, and how much of a screen the particles strike.`,
    `放射性微粒或离子源并不瞄准，它向各个方向喷射粒子。在磁场中每个粒子都沿同样大小的圆周偏转，合起来照亮一块边界分明的区域。

要找出这些边界，就想象一个圆绕粒子源转动，看它最先、最远到达哪里，或恰好与什么相切。

这节课求磁场边界上最远的射出点、粒子离开磁场的最短时间，以及屏上被粒子打中的长度。`,
  ),
  knowledgePoints: [edgeKP, shortestKP, screenKP],
};

// The magnetohydrodynamic generator

/** mhdIntro is the shared opening of the magnetohydrodynamic generator knowledge points. */
const mhdIntro = t(
  `In a **magnetohydrodynamic generator** a hot, ionised gas (a plasma) is blown at speed $v$ between two parallel metal plates a distance $d$ apart, in a uniform field $B$ at right angles to both the flow and the plates' normal. The Lorentz force drives positive ions to one plate and negative ones to the other, until the electric field between the plates balances it:

$$q\\frac{U}{d} = qvB \\quad\\Rightarrow\\quad E = Bdv$$

This is the generator's emf. The plasma between the plates, of resistivity $\\rho$, is the **internal resistance**: with plates of area $S$, $r = \\frac{\\rho d}{S}$.`,
  `在**磁流体发电机**中，高温电离气体（等离子体）以速度 $v$ 喷入相距 $d$ 的两块平行金属板之间，匀强磁场 $B$ 既垂直于气流又垂直于板的法线。洛伦兹力把正离子推向一块板，把负离子推向另一块板，直到两板之间的电场力与它平衡：

$$q\\frac{U}{d} = qvB \\quad\\Rightarrow\\quad E = Bdv$$

这就是发电机的电动势。两板之间电阻率为 $\\rho$ 的等离子体就是**内阻**：板的面积为 $S$ 时，$r = \\frac{\\rho d}{S}$。`,
);

/** mhdEmfCases are the field in T, the plates' separation in cm and the plasma's speed in m/s. */
const mhdEmfCases: readonly (readonly [number, number, number])[] = [
  [2, 20, 1000],
  [1.5, 30, 800],
  [3, 25, 1200],
  [2.5, 40, 600],
  [1, 50, 1500],
  [4, 15, 900],
  [2, 35, 700],
  [3.5, 20, 1100],
  [1.2, 60, 1000],
  [5, 12, 2000],
  [2.2, 45, 500],
  [0.8, 80, 1300],
];

const mhdEmfKP = quantityKP(
  "emf-of-a-magnetohydrodynamic-generator",
  t("The emf of a magnetohydrodynamic generator", "磁流体发电机的电动势"),
  both(
    mhdIntro,
    `The emf does not depend on the charge of the ions or on how many there are: only on $B$, $d$ and $v$.

> **Watch out.** Put the plates' separation in metres before multiplying.`,
    `电动势与离子的电荷量和数目无关：只取决于 $B$、$d$ 和 $v$。

> **注意。** 相乘之前先把板间距换算成米。`,
  ),
  mhdEmfCases,
  ([B, dcm, v]) => {
    const E = B * (dcm / 100) * v;
    return {
      prompt: t(
        `In a magnetohydrodynamic generator, plasma flows at $${v}\\ \\mathrm{m/s}$ between two parallel plates $${dcm}\\ \\mathrm{cm}$ apart, in a uniform field of $${B}\\ \\mathrm{T}$ at right angles to the flow and parallel to the plates. What is the generator's emf?`,
        `磁流体发电机中，等离子体以 $${v}\\ \\mathrm{m/s}$ 的速度流过相距 $${dcm}\\ \\mathrm{cm}$ 的两块平行金属板之间，匀强磁场 $${B}\\ \\mathrm{T}$ 垂直于气流、平行于板面。发电机的电动势是多少？`,
      ),
      answer: E,
      unit: "V",
      mistakes: [
        miss(B * dcm * v, "The separation must be in metres, not centimetres.", "板间距要用米，不能用厘米。"),
        miss(
          (B * v) / (dcm / 100),
          "The field between the plates is U/d, so U = Bvd: multiply by d.",
          "两板间的电场为 U/d，所以 U = Bvd：要乘以 d。",
        ),
      ],
      reason: t(
        `$$E = Bdv = ${B} \\times ${sh(dcm / 100)} \\times ${v} = ${qv(E, "V")}$$`,
        `$$E = Bdv = ${B} \\times ${sh(dcm / 100)} \\times ${v} = ${qv(E, "V")}$$`,
      ),
      check: t(
        `The field between the plates is then $\\frac{${sh(E)}}{${sh(dcm / 100)}} = ${qv(E / (dcm / 100), "V/m")} = vB$, so the forces on an ion balance. ✓`,
        `这时两板间的电场为 $\\frac{${sh(E)}}{${sh(dcm / 100)}} = ${qv(E / (dcm / 100), "V/m")} = vB$，离子所受的力平衡。✓`,
      ),
    };
  },
);

/** mhdCurrentCases are the field in T, the separation in cm, the speed in m/s, the plasma's resistivity in Ω·m, the plates' area in m² and the load in Ω. */
const mhdCurrentCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [2, 20, 1000, 0.5, 0.4, 2],
  [1.5, 30, 800, 0.2, 0.36, 1],
  [3, 25, 1200, 1, 0.5, 5],
  [2.5, 40, 600, 0.3, 0.6, 2.3],
  [1, 50, 1500, 0.4, 1, 3],
  [4, 15, 900, 2, 0.5, 4.4],
  [2, 35, 700, 0.6, 0.7, 2.7],
  [3.5, 20, 1100, 0.25, 0.25, 1.5],
  [1.2, 60, 1000, 0.5, 1.2, 0.75],
  [5, 10, 2000, 1.5, 0.3, 9.5],
  [2.2, 45, 500, 0.8, 0.9, 3.6],
  [0.8, 80, 1300, 0.1, 0.4, 1.8],
];

const mhdCurrentKP = quantityKP(
  "current-from-a-magnetohydrodynamic-generator",
  t("The current from a magnetohydrodynamic generator", "磁流体发电机输出的电流"),
  both(
    mhdIntro,
    `Join the plates through a load $R$ and the generator acts like a cell of emf $Bdv$ and internal resistance $\\frac{\\rho d}{S}$:

$$I = \\frac{Bdv}{R + \\dfrac{\\rho d}{S}}$$

> **Watch out.** The current crosses the plasma from plate to plate, a length $d$ through an area $S$: the internal resistance is $\\frac{\\rho d}{S}$, not $\\frac{\\rho S}{d}$.`,
    `用负载 $R$ 把两板连起来，发电机就相当于一个电动势为 $Bdv$、内阻为 $\\frac{\\rho d}{S}$ 的电源：

$$I = \\frac{Bdv}{R + \\dfrac{\\rho d}{S}}$$

> **注意。** 电流从一块板穿过等离子体流到另一块板，长度为 $d$，横截面积为 $S$：内阻是 $\\frac{\\rho d}{S}$，不是 $\\frac{\\rho S}{d}$。`,
  ),
  mhdCurrentCases,
  ([B, dcm, v, rho, S, R]) => {
    const d = dcm / 100;
    const E = B * d * v;
    const r = (rho * d) / S;
    const I = E / (R + r);
    return {
      prompt: t(
        `A magnetohydrodynamic generator has plates of area $${S}\\ \\mathrm{m^2}$ that are $${dcm}\\ \\mathrm{cm}$ apart, in a field of $${B}\\ \\mathrm{T}$. Plasma of resistivity $${rho}\\ \\Omega \\cdot \\mathrm{m}$ flows between them at $${v}\\ \\mathrm{m/s}$. The plates are joined through a load of $${R}\\ \\Omega$. What current flows in the load?`,
        `磁流体发电机的两块金属板面积为 $${S}\\ \\mathrm{m^2}$，相距 $${dcm}\\ \\mathrm{cm}$，处在 $${B}\\ \\mathrm{T}$ 的磁场中。电阻率为 $${rho}\\ \\Omega \\cdot \\mathrm{m}$ 的等离子体以 $${v}\\ \\mathrm{m/s}$ 的速度从两板间流过。两板通过 $${R}\\ \\Omega$ 的负载相连。负载中的电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss(
          E / R,
          "The plasma between the plates has resistance too: add ρd/S to the load.",
          "两板间的等离子体也有电阻：要把 ρd/S 加到负载上。",
        ),
        miss(
          E / (R + (rho * S) / d),
          "The current crosses a length d through an area S: r = ρd/S.",
          "电流穿过长度 d、横截面积 S：r = ρd/S。",
        ),
      ],
      reason: t(
        `$$E = Bdv = ${qv(E, "V")}, \\qquad r = \\frac{\\rho d}{S} = \\frac{${rho} \\times ${sh(d)}}{${S}} = ${qv(r, "Ω")}$$

$$I = \\frac{E}{R + r} = \\frac{${sh(E)}}{${R} + ${sh(r)}} = ${qv(I, "A")}$$`,
        `$$E = Bdv = ${qv(E, "V")}, \\qquad r = \\frac{\\rho d}{S} = \\frac{${rho} \\times ${sh(d)}}{${S}} = ${qv(r, "Ω")}$$

$$I = \\frac{E}{R + r} = \\frac{${sh(E)}}{${R} + ${sh(r)}} = ${qv(I, "A")}$$`,
      ),
      check: t(
        `The voltage across the load, $IR = ${qv(I * R, "V")}$, and the drop inside, $Ir = ${qv(I * r, "V")}$, add up to the emf. ✓`,
        `负载两端的电压 $IR = ${qv(I * R, "V")}$ 与内部的电压降 $Ir = ${qv(I * r, "V")}$ 之和等于电动势。✓`,
      ),
    };
  },
);

/** mhdPowerCases are the field in T, the separation in cm, the speed in m/s, the internal resistance in Ω and the load in Ω. */
const mhdPowerCases: readonly (readonly [number, number, number, number, number])[] = [
  [2, 20, 1000, 0.25, 2],
  [1.5, 30, 800, 0.2, 1],
  [3, 25, 1200, 1, 5],
  [2.5, 40, 600, 0.2, 1.8],
  [1, 50, 1500, 0.2, 3],
  [4, 15, 900, 0.6, 4.4],
  [2, 35, 700, 0.3, 2.7],
  [3.5, 20, 1100, 0.25, 1.5],
  [1.2, 60, 1000, 0.25, 0.75],
  [5, 10, 2000, 0.5, 9.5],
  [2.2, 45, 500, 0.4, 3.6],
  [0.8, 80, 1300, 0.2, 1.8],
];

const mhdPowerKP = quantityKP(
  "power-delivered-by-a-magnetohydrodynamic-generator",
  t("The power a magnetohydrodynamic generator delivers", "磁流体发电机的输出功率"),
  both(
    mhdIntro,
    `The power delivered to the load is

$$P = I^2R = \\left(\\frac{Bdv}{R + r}\\right)^2R$$

The rest of the generator's power, $I^2r$, heats the plasma. The energy comes from the flowing gas, which the magnetic force on the current slows down.

> **Watch out.** $\\frac{E^2}{R}$ would be the power only if the generator had no internal resistance; the voltage across the load is less than $E$.`,
    `输送给负载的功率为

$$P = I^2R = \\left(\\frac{Bdv}{R + r}\\right)^2R$$

发电机的其余功率 $I^2r$ 使等离子体发热。能量来自流动的气体，电流受到的磁场力使气流减速。

> **注意。** 只有发电机没有内阻时功率才是 $\\frac{E^2}{R}$；负载两端的电压小于 $E$。`,
  ),
  mhdPowerCases,
  ([B, dcm, v, r, R]) => {
    const E = B * (dcm / 100) * v;
    const I = E / (R + r);
    const P = I * I * R;
    return {
      prompt: t(
        `A magnetohydrodynamic generator has plates $${dcm}\\ \\mathrm{cm}$ apart in a field of $${B}\\ \\mathrm{T}$, with plasma flowing between them at $${v}\\ \\mathrm{m/s}$. The plasma between the plates has a resistance of $${r}\\ \\Omega$. What power does the generator deliver to a load of $${R}\\ \\Omega$?`,
        `磁流体发电机的两板相距 $${dcm}\\ \\mathrm{cm}$，处在 $${B}\\ \\mathrm{T}$ 的磁场中，等离子体以 $${v}\\ \\mathrm{m/s}$ 的速度从两板间流过。两板间等离子体的电阻为 $${r}\\ \\Omega$。发电机输送给 $${R}\\ \\Omega$ 负载的功率是多少？`,
      ),
      answer: P / 1000,
      unit: "kW",
      mistakes: [
        miss(
          (E * E) / R / 1000,
          "E²/R ignores the internal resistance: the load gets less than E.",
          "E²/R 忽略了内阻：负载两端的电压小于 E。",
        ),
        miss(
          (E * I) / 1000,
          "EI is the generator's total power; the load gets I²R of it.",
          "EI 是发电机的总功率；负载得到的是其中的 I²R。",
        ),
      ],
      reason: t(
        `$$E = Bdv = ${qv(E, "V")}, \\qquad I = \\frac{E}{R + r} = \\frac{${sh(E)}}{${R} + ${r}} = ${qv(I, "A")}$$

$$P = I^2R = ${sh(I)}^2 \\times ${R} = ${qv(P, "W")} = ${qv(P / 1000, "kW")}$$`,
        `$$E = Bdv = ${qv(E, "V")}, \\qquad I = \\frac{E}{R + r} = \\frac{${sh(E)}}{${R} + ${r}} = ${qv(I, "A")}$$

$$P = I^2R = ${sh(I)}^2 \\times ${R} = ${qv(P, "W")} = ${qv(P / 1000, "kW")}$$`,
      ),
      check: t(
        `The total $EI = ${qv((E * I) / 1000, "kW")}$ is the load's share plus $I^2r = ${qv((I * I * r) / 1000, "kW")}$ in the plasma. ✓`,
        `总功率 $EI = ${qv((E * I) / 1000, "kW")}$ 等于负载得到的功率加上等离子体中的 $I^2r = ${qv((I * I * r) / 1000, "kW")}$。✓`,
      ),
    };
  },
);

/** magnetohydrodynamicGenerator teaches the emf Bdv of a magnetohydrodynamic generator, the current it drives through a load, and the power it delivers. */
export const magnetohydrodynamicGenerator: TopicDef = {
  id: "magnetohydrodynamic-generator",
  title: t("The Magnetohydrodynamic Generator", "磁流体发电机"),
  summary: t(
    "Balance the Lorentz force on the ions of a plasma against the electric field between two plates: the emf Bdv, the current through a load with the plasma as internal resistance ρd/S, and the power delivered.",
    "让等离子体中离子所受的洛伦兹力与两板间的电场力平衡：电动势 Bdv、把等离子体作为内阻 ρd/S 时负载中的电流，以及输出功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["hall-effect", "emf-and-internal-resistance"],
  encompasses: [],
  intro: t(
    `An ordinary generator turns a coil in a magnetic field. A magnetohydrodynamic generator has no moving parts at all: the conductor that moves through the field is a jet of hot, ionised gas.

The magnetic force sorts the gas's positive and negative ions onto two plates, which become the terminals of a source of current.

In this lesson you find such a generator's emf, the current it drives through a load, and the power it delivers.`,
    `普通发电机让线圈在磁场中转动。磁流体发电机则完全没有转动部件：在磁场中运动的导体是一股高温电离气体。

磁场力把气体中的正、负离子分别赶到两块板上，两块板就成了电源的两极。

这节课求这种发电机的电动势、它在负载中产生的电流和输出功率。`,
  ),
  knowledgePoints: [mhdEmfKP, mhdCurrentKP, mhdPowerKP],
};

// The electromagnetic rail launcher

/** railIntro is the shared opening of the rail launcher knowledge points. */
const railIntro = t(
  `An **electromagnetic rail launcher** has two long parallel rails a distance $L$ apart, joined by a sliding metal projectile (the armature), in a field $B$ at right angles to the rails' plane. A current $I$ runs along one rail, across the projectile and back along the other, and the field pushes the projectile along the rails with

$$F = BIL$$

With constant $B$ and $I$ and no friction, the work done over a length $x$ of rail, $BILx$, all becomes kinetic energy.`,
  `**电磁炮**有两根相距 $L$ 的平行长导轨，一个可以滑动的金属弹体横跨在两导轨上，磁场 $B$ 垂直于导轨平面。电流 $I$ 沿一根导轨流过来，横穿弹体，再沿另一根导轨流回，磁场沿导轨推动弹体，力的大小为

$$F = BIL$$

若 $B$ 和 $I$ 不变、不计摩擦，在长 $x$ 的导轨上做的功 $BILx$ 全部转化为动能。`,
);

/** launchCases are the field in T, the current in kA, the rails' separation in m, the rails' length in m and the projectile's mass in g. */
const launchCases: readonly (readonly [number, number, number, number, number])[] = [
  [2, 10, 0.2, 5, 50],
  [5, 20, 0.1, 10, 100],
  [1, 50, 0.3, 4, 200],
  [10, 4, 0.15, 6, 30],
  [3, 15, 0.25, 8, 150],
  [4, 8, 0.2, 3, 20],
  [2.5, 40, 0.12, 12, 400],
  [6, 5, 0.3, 2, 40],
  [1.5, 30, 0.4, 7, 250],
  [8, 12, 0.1, 9, 80],
  [2, 25, 0.5, 2.5, 500],
  [0.5, 100, 0.2, 15, 60],
];

const launchKP = quantityKP(
  "launch-speed-of-a-rail-launcher",
  t("The launch speed of a rail launcher", "电磁炮的发射速度"),
  both(
    railIntro,
    `By the work–energy theorem, $BILx = \\frac{1}{2}mv^2$, so

$$v = \\sqrt{\\frac{2BILx}{m}}$$

> **Watch out.** The work equals $\\frac{1}{2}mv^2$, not $mv^2$; and convert grams and kiloamperes before using the formula.`,
    `由动能定理，$BILx = \\frac{1}{2}mv^2$，所以

$$v = \\sqrt{\\frac{2BILx}{m}}$$

> **注意。** 功等于 $\\frac{1}{2}mv^2$，不是 $mv^2$；使用公式前要换算克和千安。`,
  ),
  launchCases,
  ([B, IkA, L, x, mg]) => {
    const I = IkA * 1000;
    const m = mg / 1000;
    const F = B * I * L;
    const v = Math.sqrt((2 * F * x) / m);
    return {
      prompt: t(
        `A rail launcher has rails $${L}\\ \\mathrm{m}$ apart and $${x}\\ \\mathrm{m}$ long, in a field of $${B}\\ \\mathrm{T}$ at right angles to the rails' plane. A current of $${IkA}\\ \\mathrm{kA}$ drives a projectile of mass $${mg}\\ \\mathrm{g}$ from rest along the whole length. Taking the current as constant and ignoring friction, what is the launch speed?`,
        `电磁炮的导轨相距 $${L}\\ \\mathrm{m}$、长 $${x}\\ \\mathrm{m}$，处在垂直于导轨平面、磁感应强度为 $${B}\\ \\mathrm{T}$ 的磁场中。$${IkA}\\ \\mathrm{kA}$ 的电流推动质量为 $${mg}\\ \\mathrm{g}$ 的弹体从静止沿整根导轨加速。电流视为不变、不计摩擦，弹体的发射速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(Math.sqrt((F * x) / m), "The work BILx equals ½mv², so v² = 2BILx/m.", "功 BILx 等于 ½mv²，所以 v² = 2BILx/m。"),
        miss(
          Math.sqrt((2 * B * I * x) / m),
          "The force is BIL: include the length L of the projectile between the rails.",
          "力是 BIL：要乘以两导轨间弹体的长度 L。",
        ),
      ],
      reason: t(
        `$$F = BIL = ${B} \\times ${sh(I)} \\times ${L} = ${qv(F, "N")}$$

$$v = \\sqrt{\\frac{2Fx}{m}} = \\sqrt{\\frac{2 \\times ${sh(F)} \\times ${x}}{${sh(m)}}} = ${qv(v, "m/s")}$$`,
        `$$F = BIL = ${B} \\times ${sh(I)} \\times ${L} = ${qv(F, "N")}$$

$$v = \\sqrt{\\frac{2Fx}{m}} = \\sqrt{\\frac{2 \\times ${sh(F)} \\times ${x}}{${sh(m)}}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `The kinetic energy $\\frac{1}{2} \\times ${sh(m)} \\times ${sh(v)}^2 = ${qv(0.5 * m * v * v, "J")}$ equals the work $Fx = ${qv(F * x, "J")}$. ✓`,
        `动能 $\\frac{1}{2} \\times ${sh(m)} \\times ${sh(v)}^2 = ${qv(0.5 * m * v * v, "J")}$ 等于功 $Fx = ${qv(F * x, "J")}$。✓`,
      ),
    };
  },
);

/** currentCases are the field in T, the rails' separation in m, their length in m, the projectile's mass in g and the speed wanted in m/s. */
const currentCases: readonly (readonly [number, number, number, number, number])[] = [
  [2, 0.2, 5, 50, 1000],
  [5, 0.1, 10, 100, 2000],
  [1, 0.3, 4, 200, 800],
  [10, 0.15, 6, 30, 1500],
  [3, 0.25, 8, 150, 1200],
  [4, 0.2, 3, 20, 900],
  [2.5, 0.12, 12, 400, 600],
  [6, 0.3, 2, 45, 1100],
  [1.5, 0.4, 7, 250, 700],
  [8, 0.1, 9, 80, 2500],
  [2, 0.5, 2.5, 500, 400],
  [0.5, 0.2, 15, 60, 1800],
];

const currentKP = quantityKP(
  "current-for-a-launch-speed",
  t("The current for a launch speed", "达到发射速度所需的电流"),
  both(
    railIntro,
    `To reach a speed $v$ at the end of rails of length $x$, the current must be

$$I = \\frac{mv^2}{2BLx}$$

Since $v^2$ grows with $I$, doubling the speed needs four times the current, or rails four times as long.

> **Watch out.** Solve $BILx = \\frac{1}{2}mv^2$ for $I$; the half is easy to drop.`,
    `要在长 $x$ 的导轨末端达到速度 $v$，电流应为

$$I = \\frac{mv^2}{2BLx}$$

由于 $v^2$ 与 $I$ 成正比，速度加倍需要四倍的电流，或者四倍长的导轨。

> **注意。** 由 $BILx = \\frac{1}{2}mv^2$ 解出 $I$；那个二分之一很容易漏掉。`,
  ),
  currentCases,
  ([B, L, x, mg, v]) => {
    const m = mg / 1000;
    const I = (m * v * v) / (2 * B * L * x);
    return {
      prompt: t(
        `A rail launcher has rails $${L}\\ \\mathrm{m}$ apart and $${x}\\ \\mathrm{m}$ long, in a field of $${B}\\ \\mathrm{T}$ at right angles to the rails' plane. What constant current will drive a projectile of mass $${mg}\\ \\mathrm{g}$ from rest to $${v}\\ \\mathrm{m/s}$ along the whole length? (Ignore friction.)`,
        `电磁炮的导轨相距 $${L}\\ \\mathrm{m}$、长 $${x}\\ \\mathrm{m}$，处在垂直于导轨平面、磁感应强度为 $${B}\\ \\mathrm{T}$ 的磁场中。要使质量为 $${mg}\\ \\mathrm{g}$ 的弹体从静止沿整根导轨加速到 $${v}\\ \\mathrm{m/s}$，需要多大的恒定电流？（不计摩擦。）`,
      ),
      answer: I / 1000,
      unit: "kA",
      mistakes: [
        miss((m * v * v) / (B * L * x) / 1000, "The kinetic energy is ½mv², not mv².", "动能是 ½mv²，不是 mv²。"),
        miss((mg * v * v) / (2 * B * L * x) / 1000, "Convert the mass to kilograms first.", "先把质量换算成千克。"),
      ],
      reason: t(
        `$$I = \\frac{mv^2}{2BLx} = \\frac{${sh(m)} \\times ${v}^2}{2 \\times ${B} \\times ${L} \\times ${x}} = ${qv(I, "A")} = ${qv(I / 1000, "kA")}$$`,
        `$$I = \\frac{mv^2}{2BLx} = \\frac{${sh(m)} \\times ${v}^2}{2 \\times ${B} \\times ${L} \\times ${x}} = ${qv(I, "A")} = ${qv(I / 1000, "kA")}$$`,
      ),
      check: t(
        `The work $BILx = ${qv(B * I * L * x, "J")}$ equals $\\frac{1}{2}mv^2 = ${qv(0.5 * m * v * v, "J")}$. ✓`,
        `功 $BILx = ${qv(B * I * L * x, "J")}$ 等于 $\\frac{1}{2}mv^2 = ${qv(0.5 * m * v * v, "J")}$。✓`,
      ),
    };
  },
);

/** capCases are the field in T, the rails' separation in m, the capacitance in F, the capacitor's starting voltage in V and the projectile's mass in g. */
const capCases: readonly (readonly [number, number, number, number, number])[] = [
  [1, 0.2, 1, 100, 50],
  [2, 0.1, 0.5, 200, 25],
  [0.5, 0.4, 2, 50, 100],
  [1.5, 0.3, 0.2, 400, 40],
  [1, 0.5, 1, 60, 200],
  [2, 0.2, 0.1, 500, 10],
  [0.8, 0.25, 3, 40, 150],
  [1.2, 0.15, 0.4, 300, 30],
  [2.5, 0.1, 0.6, 250, 60],
  [0.6, 0.5, 1.5, 80, 300],
  [1, 0.3, 0.8, 150, 80],
  [3, 0.1, 0.3, 350, 25],
];

const capKP = quantityKP(
  "launch-by-a-discharging-capacitor",
  t("Launch by a discharging capacitor", "电容器放电驱动的发射"),
  both(
    railIntro,
    `Real launchers are driven by a bank of capacitors. A capacitor $C$ charged to $U_0$ discharges through the projectile, which speeds up; as it moves it makes a back emf $BLv$. The current stops when the capacitor's voltage has fallen to $BLv$. The force acts for a varying time, so use the **momentum theorem**: the impulse $\\sum BIL\\,\\Delta t = BLq$, where $q = C(U_0 - BLv)$ is the charge that has flowed:

$$BLC(U_0 - BLv) = mv \\quad\\Rightarrow\\quad v = \\frac{BLCU_0}{m + B^2L^2C}$$

> **Watch out.** The capacitor does not empty: it stops discharging once its voltage equals the back emf $BLv$.`,
    `实际的电磁炮由电容器组供电。电容为 $C$、充电到 $U_0$ 的电容器通过弹体放电，弹体加速；弹体运动时产生反电动势 $BLv$。当电容器的电压降到 $BLv$ 时电流停止。力的作用时间是变化的，所以用**动量定理**：冲量 $\\sum BIL\\,\\Delta t = BLq$，其中 $q = C(U_0 - BLv)$ 是流过的电荷量：

$$BLC(U_0 - BLv) = mv \\quad\\Rightarrow\\quad v = \\frac{BLCU_0}{m + B^2L^2C}$$

> **注意。** 电容器的电荷不会放完：当它的电压等于反电动势 $BLv$ 时就不再放电。`,
  ),
  capCases,
  ([B, L, C, U0, mg]) => {
    const m = mg / 1000;
    const v = (B * L * C * U0) / (m + B * B * L * L * C);
    return {
      prompt: t(
        `A capacitor of $${C}\\ \\mathrm{F}$ charged to $${U0}\\ \\mathrm{V}$ is connected across two smooth rails $${L}\\ \\mathrm{m}$ apart, in a field of $${B}\\ \\mathrm{T}$ at right angles to the rails' plane, through a metal rod of mass $${mg}\\ \\mathrm{g}$ resting across them. The rails are long. What is the rod's final speed? (Ignore resistance and friction.)`,
        `把电容为 $${C}\\ \\mathrm{F}$、充电到 $${U0}\\ \\mathrm{V}$ 的电容器接在相距 $${L}\\ \\mathrm{m}$ 的两根光滑长导轨上，导轨处在垂直于导轨平面、磁感应强度为 $${B}\\ \\mathrm{T}$ 的磁场中，导轨上横放一根质量为 $${mg}\\ \\mathrm{g}$ 的金属棒。金属棒最终的速度是多少？（不计电阻和摩擦。）`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          (B * L * C * U0) / m,
          "The capacitor does not empty: it stops once its voltage equals the back emf BLv.",
          "电容器的电荷不会放完：电压等于反电动势 BLv 时就停止放电。",
        ),
        miss(
          Math.sqrt((C * U0 * U0) / m),
          "The capacitor's energy does not all become kinetic energy; use the momentum theorem, BLq = mv.",
          "电容器的能量并不全部变成动能；要用动量定理 BLq = mv。",
        ),
      ],
      reason: t(
        `$$v = \\frac{BLCU_0}{m + B^2L^2C} = \\frac{${B} \\times ${L} \\times ${C} \\times ${U0}}{${sh(m)} + ${B}^2 \\times ${L}^2 \\times ${C}} = ${qv(v, "m/s")}$$`,
        `$$v = \\frac{BLCU_0}{m + B^2L^2C} = \\frac{${B} \\times ${L} \\times ${C} \\times ${U0}}{${sh(m)} + ${B}^2 \\times ${L}^2 \\times ${C}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `The capacitor ends at $BLv = ${qv(B * L * v, "V")}$, so $q = ${C} \\times (${U0} - ${sh(B * L * v)}) = ${qv(C * (U0 - B * L * v), "C")}$, and $BLq = ${sh(B * L * C * (U0 - B * L * v))}\\ \\mathrm{N \\cdot s}$ equals $mv = ${sh(m * v)}\\ \\mathrm{kg \\cdot m/s}$. ✓`,
        `电容器最后的电压为 $BLv = ${qv(B * L * v, "V")}$，所以 $q = ${C} \\times (${U0} - ${sh(B * L * v)}) = ${qv(C * (U0 - B * L * v), "C")}$，而 $BLq = ${sh(B * L * C * (U0 - B * L * v))}\\ \\mathrm{N \\cdot s}$ 等于 $mv = ${sh(m * v)}\\ \\mathrm{kg \\cdot m/s}$。✓`,
      ),
    };
  },
);

/** electromagneticRailLauncher teaches the rail launcher: its launch speed, the current for a speed, and the final speed when a capacitor drives it. */
export const electromagneticRailLauncher: TopicDef = {
  id: "electromagnetic-rail-launcher",
  title: t("The Electromagnetic Rail Launcher", "电磁炮"),
  summary: t(
    "Use the Ampère force BIL on a projectile between two rails: its launch speed √(2BILx/m), the current for a given speed, and the final speed BLCU₀/(m + B²L²C) when a capacitor drives it.",
    "利用两导轨间弹体所受的安培力 BIL：发射速度 √(2BILx/m)、达到给定速度所需的电流，以及电容器驱动时的最终速度 BLCU₀/(m + B²L²C)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["force-on-a-current-carrying-wire", "work-energy-theorem", "impulse"],
  encompasses: [],
  intro: t(
    `A rail launcher fires a projectile with no explosive at all. A huge current runs along one rail, through the projectile and back along the other, and the magnetic force pushes the projectile out at kilometres a second.

The same force on a current that turns a motor here acts in a straight line, over metres of rail and a few thousandths of a second.

In this lesson you find a rail launcher's launch speed, the current a given speed needs, and the final speed when a capacitor drives it.`,
    `电磁炮发射弹体完全不用火药。巨大的电流沿一根导轨流过来，穿过弹体，再沿另一根导轨流回，磁场力以每秒数千米的速度把弹体推出去。

使电动机转动的那个电流所受的力，在这里沿直线作用，作用在几米长的导轨上，只持续千分之几秒。

这节课求电磁炮的发射速度、达到给定速度所需的电流，以及电容器驱动时的最终速度。`,
  ),
  knowledgePoints: [launchKP, currentKP, capKP],
};

// Induced electric fields and the betatron

/** inducedIntro is the shared opening of the induced electric field knowledge points. */
const inducedIntro = t(
  `Maxwell saw that a **changing magnetic field makes an electric field** in the space around it, whether or not a wire is there. Its field lines are closed loops round the changing flux, and it is this **induced electric field** that drives the charges in a loop when the field through the loop changes.

For a field filling a cylinder of radius $R$ and changing at a steady rate $k = \\frac{\\Delta B}{\\Delta t}$, the induced field circles the axis, and round a circle of radius $r$ about the axis

$$E\\cdot 2\\pi r = \\frac{\\Delta\\Phi}{\\Delta t} = \\begin{cases} \\pi r^2k, & r \\le R \\\\ \\pi R^2k, & r > R \\end{cases}$$`,
  `麦克斯韦认为，**变化的磁场在周围空间产生电场**，不论那里有没有导线。这种电场的电场线是围绕变化磁通量的闭合曲线；当穿过线圈的磁场变化时，正是这种**感生电场**推动线圈中的电荷。

如果磁场充满半径为 $R$ 的圆柱形区域，并以恒定的变化率 $k = \\frac{\\Delta B}{\\Delta t}$ 变化，感生电场就绕轴线环绕，沿以轴线为中心、半径为 $r$ 的圆周有

$$E\\cdot 2\\pi r = \\frac{\\Delta\\Phi}{\\Delta t} = \\begin{cases} \\pi r^2k, & r \\le R \\\\ \\pi R^2k, & r > R \\end{cases}$$`,
);

/** ringCases are the radius of the field's region in cm, the field's rate of change in T/s and a loop's radius in cm. */
const ringCases: readonly (readonly [number, number, number])[] = [
  [10, 0.5, 5],
  [10, 0.5, 20],
  [8, 2, 4],
  [6, 1.5, 12],
  [20, 0.2, 10],
  [5, 4, 15],
  [12, 0.8, 6],
  [15, 0.3, 30],
  [4, 5, 3],
  [10, 1.2, 25],
  [25, 0.1, 20],
  [3, 7, 9],
];

const ringKP = quantityKP(
  "emf-round-a-loop-in-a-changing-field",
  t("The emf round a loop in a changing field", "变化磁场中线圈的感应电动势"),
  both(
    inducedIntro,
    `The emf round a loop is the rate of change of the flux through it. Only the part of the loop's area that the field fills counts.

> **Watch out.** A loop larger than the field region gets the flux of the region, $\\pi R^2k$, however big the loop is.`,
    `线圈中的感应电动势等于穿过它的磁通量的变化率。只有线圈面积中有磁场的那部分才算数。

> **注意。** 线圈比磁场区域大时，磁通量只是磁场区域的 $\\pi R^2k$，不论线圈多大。`,
  ),
  ringCases,
  ([Rcm, k, rcm]) => {
    const R = Rcm / 100;
    const r = rcm / 100;
    const E = Math.PI * Math.min(r, R) ** 2 * k;
    return {
      prompt: t(
        `A uniform magnetic field fills a long cylindrical region of radius $${Rcm}\\ \\mathrm{cm}$ and grows steadily at $${k}\\ \\mathrm{T/s}$. A circular loop of radius $${rcm}\\ \\mathrm{cm}$ lies at right angles to the field, centred on the region's axis. What emf is induced in it?`,
        `匀强磁场充满半径为 $${Rcm}\\ \\mathrm{cm}$ 的长圆柱形区域，并以 $${k}\\ \\mathrm{T/s}$ 的变化率均匀增大。一个半径为 $${rcm}\\ \\mathrm{cm}$ 的圆形线圈垂直于磁场放置，圆心在区域的轴线上。线圈中的感应电动势是多少？`,
      ),
      answer: E * 1000,
      unit: "mV",
      mistakes: [
        miss(
          Math.PI * r * r * k * 1000,
          "Only the area the field fills counts: the flux is at most πR²k.",
          "只有有磁场的面积才算数：磁通量变化率最多为 πR²k。",
        ),
        miss(
          2 * Math.PI * r * k * 1000,
          "The emf is the rate of change of flux, an area times k, not the circumference.",
          "电动势是磁通量的变化率，是面积乘以 k，不是周长。",
        ),
        miss(
          Math.PI * R * R * k * 1000,
          "A loop inside the region encloses only its own area of field.",
          "在区域内的线圈只包围它自己面积内的磁场。",
        ),
      ],
      reason: t(
        `$$E = \\frac{\\Delta\\Phi}{\\Delta t} = \\pi(${sh(Math.min(r, R))})^2 \\times ${k} = ${qv(E, "V")} = ${qv(E * 1000, "mV")}$$`,
        `$$E = \\frac{\\Delta\\Phi}{\\Delta t} = \\pi(${sh(Math.min(r, R))})^2 \\times ${k} = ${qv(E, "V")} = ${qv(E * 1000, "mV")}$$`,
      ),
      check: t(
        `${r <= R ? "The loop lies inside the field region, so all its area counts." : "The loop is larger than the field region, so only the region's area counts."} ✓`,
        `${r <= R ? "线圈在磁场区域内，它的全部面积都算数。" : "线圈比磁场区域大，只有区域的面积算数。"}✓`,
      ),
    };
  },
);

/** fieldCases are the radius of the field's region in cm, the field's rate of change in T/s and the distance from the axis in cm. */
const fieldCases: readonly (readonly [number, number, number])[] = [
  [10, 20, 5],
  [10, 24, 20],
  [8, 50, 4],
  [6, 30, 12],
  [20, 11, 10],
  [5, 80, 15],
  [12, 25, 6],
  [15, 6, 30],
  [4, 90, 2],
  [10, 40, 25],
  [25, 4, 20],
  [3, 60, 9],
];

const fieldKP = quantityKP(
  "strength-of-an-induced-electric-field",
  t("The strength of an induced electric field", "感生电场的场强"),
  both(
    inducedIntro,
    `Divide the emf round the circle by its circumference $2\\pi r$:

$$E = \\frac{rk}{2}\\ \\ (r \\le R), \\qquad E = \\frac{R^2k}{2r}\\ \\ (r > R)$$

It grows from zero on the axis to a greatest value at the edge of the region, then falls off outside, where there is no magnetic field but still an electric field.

> **Watch out.** The induced field is there even outside the region of magnetic field; outside, it falls as $\\frac{1}{r}$.`,
    `把沿圆周的电动势除以周长 $2\\pi r$：

$$E = \\frac{rk}{2}\\ \\ (r \\le R), \\qquad E = \\frac{R^2k}{2r}\\ \\ (r > R)$$

它从轴线上的零增大到区域边缘的最大值，然后在区域外减小；那里没有磁场，却仍有电场。

> **注意。** 即使在磁场区域之外也有感生电场；在区域外它按 $\\frac{1}{r}$ 减小。`,
  ),
  fieldCases,
  ([Rcm, k, rcm]) => {
    const R = Rcm / 100;
    const r = rcm / 100;
    const E = r <= R ? (r * k) / 2 : (R * R * k) / (2 * r);
    return {
      prompt: t(
        `A uniform magnetic field fills a long cylindrical region of radius $${Rcm}\\ \\mathrm{cm}$ and grows steadily at $${k}\\ \\mathrm{T/s}$. What is the strength of the induced electric field $${rcm}\\ \\mathrm{cm}$ from the axis?`,
        `匀强磁场充满半径为 $${Rcm}\\ \\mathrm{cm}$ 的长圆柱形区域，并以 $${k}\\ \\mathrm{T/s}$ 的变化率均匀增大。距轴线 $${rcm}\\ \\mathrm{cm}$ 处感生电场的场强是多少？`,
      ),
      answer: E,
      unit: "V/m",
      mistakes: [
        miss((r * k) / 2, "Outside the region the flux stops growing with r: E = R²k/2r.", "在区域外，磁通量不再随 r 增大：E = R²k/2r。"),
        miss(
          r * k,
          "The emf πr²k is spread round the whole circumference 2πr, which gives rk/2.",
          "电动势 πr²k 分布在整个周长 2πr 上，得到 rk/2。",
        ),
        miss(
          Math.PI * Math.min(r, R) ** 2 * k,
          "That is the emf round the circle; divide by its circumference for the field.",
          "这是沿圆周的电动势；除以周长才得到场强。",
        ),
      ],
      reason: t(
        r <= R
          ? `The point is inside the region:

$$E = \\frac{rk}{2} = \\frac{${sh(r)} \\times ${k}}{2} = ${qv(E, "V/m")}$$`
          : `The point is outside the region:

$$E = \\frac{R^2k}{2r} = \\frac{${sh(R)}^2 \\times ${k}}{2 \\times ${sh(r)}} = ${qv(E, "V/m")}$$`,
        r <= R
          ? `该点在磁场区域内：

$$E = \\frac{rk}{2} = \\frac{${sh(r)} \\times ${k}}{2} = ${qv(E, "V/m")}$$`
          : `该点在磁场区域外：

$$E = \\frac{R^2k}{2r} = \\frac{${sh(R)}^2 \\times ${k}}{2 \\times ${sh(r)}} = ${qv(E, "V/m")}$$`,
      ),
      check: t(
        `Round the circle, $E \\cdot 2\\pi r = ${qv(E * 2 * Math.PI * r, "V")}$, which is the rate of change of the flux inside it. ✓`,
        `沿圆周 $E \\cdot 2\\pi r = ${qv(E * 2 * Math.PI * r, "V")}$，正是圆内磁通量的变化率。✓`,
      ),
    };
  },
);

/** betatronCases are an electron's orbit radius in cm, the rate of change of the average field inside the orbit in T/s, and the number of turns. */
const betatronCases: readonly (readonly [number, number, number])[] = [
  [50, 100, 100000],
  [40, 150, 200000],
  [30, 200, 50000],
  [60, 80, 300000],
  [20, 500, 40000],
  [80, 50, 120000],
  [35, 120, 250000],
  [45, 90, 150000],
  [25, 300, 80000],
  [70, 60, 400000],
  [55, 110, 60000],
  [15, 800, 30000],
];

const betatronKP = quantityKP(
  "energy-gained-in-a-betatron",
  t("The energy gained in a betatron", "电子感应加速器中电子获得的能量"),
  both(
    inducedIntro,
    `A **betatron** keeps electrons on a fixed circle of radius $r$ in an evacuated ring while the field inside the orbit grows. The induced field round the orbit pushes them along, and in one turn an electron gains the energy $e$ times the emf round the orbit:

$$\\Delta E_{\\text{turn}} = e\\frac{\\Delta\\Phi}{\\Delta t} = e\\,\\pi r^2\\frac{\\Delta \\bar B}{\\Delta t}$$

where $\\bar B$ is the average field inside the orbit. An emf of $1\\ \\mathrm{V}$ gives $1\\ \\mathrm{eV}$ a turn, and after $N$ turns the electron has gained $N$ times that.

> **Watch out.** The gain per turn is small; the large energy comes from hundreds of thousands of turns.`,
    `**电子感应加速器**让电子在真空环形室中沿半径为 $r$ 的固定圆周运动，同时轨道内的磁场增强。沿轨道的感生电场推动电子，电子每转一圈获得的能量等于 $e$ 乘以沿轨道的电动势：

$$\\Delta E_{\\text{每圈}} = e\\frac{\\Delta\\Phi}{\\Delta t} = e\\,\\pi r^2\\frac{\\Delta \\bar B}{\\Delta t}$$

其中 $\\bar B$ 是轨道内的平均磁场。$1\\ \\mathrm{V}$ 的电动势使电子每圈获得 $1\\ \\mathrm{eV}$，转 $N$ 圈后获得的能量是它的 $N$ 倍。

> **注意。** 每圈获得的能量很小；巨大的能量来自几十万圈的累积。`,
  ),
  betatronCases,
  ([rcm, k, N]) => {
    const r = rcm / 100;
    const emf = Math.PI * r * r * k;
    const EMeV = (N * emf) / 1e6;
    return {
      prompt: t(
        `In a betatron, electrons go round an orbit of radius $${rcm}\\ \\mathrm{cm}$ while the average magnetic field inside the orbit grows at $${k}\\ \\mathrm{T/s}$. How much energy does an electron gain in $${N}$ turns?`,
        `在电子感应加速器中，电子沿半径为 $${rcm}\\ \\mathrm{cm}$ 的轨道运动，轨道内的平均磁场以 $${k}\\ \\mathrm{T/s}$ 的变化率增大。电子转 $${N}$ 圈获得多少能量？`,
      ),
      answer: EMeV,
      unit: "MeV",
      mistakes: [
        miss(emf / 1e6, "That is the gain in one turn; multiply by the number of turns.", "这是一圈获得的能量；要乘以圈数。"),
        miss(
          (N * 2 * Math.PI * r * k) / 1e6,
          "The emf is the rate of change of flux, πr² times the rate, not the circumference.",
          "电动势是磁通量的变化率，是 πr² 乘以变化率，不是周长。",
        ),
      ],
      reason: t(
        `$$\\varepsilon = \\pi r^2\\frac{\\Delta \\bar B}{\\Delta t} = \\pi \\times ${sh(r)}^2 \\times ${k} = ${qv(emf, "V")}$$

so each turn gives $${sh(emf)}\\ \\mathrm{eV}$, and

$$E = ${N} \\times ${sh(emf)}\\ \\mathrm{eV} = ${qv(N * emf, "eV")} = ${qv(EMeV, "MeV")}$$`,
        `$$\\varepsilon = \\pi r^2\\frac{\\Delta \\bar B}{\\Delta t} = \\pi \\times ${sh(r)}^2 \\times ${k} = ${qv(emf, "V")}$$

所以每圈获得 $${sh(emf)}\\ \\mathrm{eV}$，

$$E = ${N} \\times ${sh(emf)}\\ \\mathrm{eV} = ${qv(N * emf, "eV")} = ${qv(EMeV, "MeV")}$$`,
      ),
      check: t(
        `Dividing back, $\\frac{${sh(EMeV)} \\times 10^{6}}{${N}} = ${sh(emf)}\\ \\mathrm{eV}$ a turn, the emf round the orbit. ✓`,
        `反过来除，$\\frac{${sh(EMeV)} \\times 10^{6}}{${N}} = ${sh(emf)}\\ \\mathrm{eV}$ 每圈，正是沿轨道的电动势。✓`,
      ),
    };
  },
);

/** inducedElectricFieldsAndTheBetatron teaches the induced electric field of a changing magnetic field: the emf round a loop, the field's strength inside and outside, and the energy a betatron gives. */
export const inducedElectricFieldsAndTheBetatron: TopicDef = {
  id: "induced-electric-fields-and-the-betatron",
  title: t("Induced Electric Fields and the Betatron", "感生电场与电子感应加速器"),
  summary: t(
    "Find the electric field a changing magnetic field makes: the emf round a loop in or around the field, the field rk/2 inside and R²k/2r outside, and the energy an electron gains in a betatron.",
    "求变化的磁场产生的电场：磁场内外线圈中的感应电动势、区域内 rk/2 和区域外 R²k/2r 的场强，以及电子在电子感应加速器中获得的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["faradays-law"],
  encompasses: [],
  intro: t(
    `When the field through a still loop changes, a current flows, yet no magnetic force can push charges that are not moving. Something else must drive them: an electric field made by the changing magnetic field itself.

That induced electric field fills space whether or not a wire is there, and a betatron uses it to drive electrons round a ring to millions of electronvolts.

In this lesson you find the emf round a loop in a changing field, the strength of the induced field inside and outside the field region, and the energy a betatron gives an electron.`,
    `当穿过静止线圈的磁场变化时会产生电流，然而磁场力不能推动静止的电荷。一定有别的东西在推动它们：变化的磁场本身产生的电场。

这种感生电场充满空间，不论那里有没有导线；电子感应加速器就用它推动电子沿环形轨道运动，加速到数百万电子伏。

这节课求变化磁场中线圈的感应电动势、磁场区域内外感生电场的场强，以及电子感应加速器使电子获得的能量。`,
  ),
  knowledgePoints: [ringKP, fieldKP, betatronKP],
};

// Average and effective values of alternating current

/** acIntro is the shared opening of the knowledge points on the values of alternating current. */
const acIntro = t(
  `A coil of $N$ turns and area $S$ turning at $\\omega$ in a uniform field $B$ makes the peak emf $E_{\\text{m}} = NBS\\omega$. Three different averages answer three different questions:

- the **instantaneous** value $e = E_{\\text{m}}\\sin\\omega t$, for a moment;
- the **effective** value $E = \\frac{E_{\\text{m}}}{\\sqrt{2}}$, for heat, power and meter readings;
- the **average** value $\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t}$, for the **charge** that flows, $q = \\bar I\\Delta t = \\frac{N\\Delta\\Phi}{R + r}$.`,
  `一个 $N$ 匝、面积为 $S$ 的线圈在匀强磁场 $B$ 中以角速度 $\\omega$ 转动，产生的电动势峰值为 $E_{\\text{m}} = NBS\\omega$。三种不同的值回答三种不同的问题：

- **瞬时值** $e = E_{\\text{m}}\\sin\\omega t$，对应某一时刻；
- **有效值** $E = \\frac{E_{\\text{m}}}{\\sqrt{2}}$，用于计算热量、功率和电表读数；
- **平均值** $\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t}$，用于计算流过的**电荷量** $q = \\bar I\\Delta t = \\frac{N\\Delta\\Phi}{R + r}$。`,
);

/** coilCases are a coil's turns, the field in T, its area in cm², its angular velocity in rad/s, the external resistance and the coil's resistance in Ω. */
const coilCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [100, 0.5, 200, 100, 7, 1],
  [50, 0.4, 400, 50, 8, 2],
  [200, 0.2, 100, 120, 14, 2],
  [10, 1, 500, 314, 4, 1],
  [150, 0.3, 300, 60, 25, 5],
  [80, 0.25, 250, 220, 15, 1],
  [120, 0.6, 150, 40, 10, 2],
  [500, 0.1, 80, 150, 40, 10],
  [60, 0.8, 120, 80, 7, 1],
  [300, 0.05, 600, 100, 21, 3],
  [40, 0.5, 900, 25, 3, 0.5],
  [250, 0.15, 200, 90, 35, 5],
];

const averageKP = quantityKP(
  "average-emf-over-a-quarter-turn",
  t("The average emf over a quarter turn", "转过四分之一周的平均电动势"),
  both(
    acIntro,
    `Turning from the neutral plane, where the flux is $BS$, through $90^{\\circ}$ to where it is zero takes a quarter period, $\\Delta t = \\frac{\\pi}{2\\omega}$:

$$\\bar E = N\\frac{BS}{\\pi/(2\\omega)} = \\frac{2NBS\\omega}{\\pi} = \\frac{2}{\\pi}E_{\\text{m}}$$

> **Watch out.** The average $\\frac{2}{\\pi}E_{\\text{m}} \\approx 0.637E_{\\text{m}}$ is not the effective value $\\frac{E_{\\text{m}}}{\\sqrt 2} \\approx 0.707E_{\\text{m}}$.`,
    `从磁通量为 $BS$ 的中性面转过 $90^{\\circ}$ 到磁通量为零，用时四分之一周期，$\\Delta t = \\frac{\\pi}{2\\omega}$：

$$\\bar E = N\\frac{BS}{\\pi/(2\\omega)} = \\frac{2NBS\\omega}{\\pi} = \\frac{2}{\\pi}E_{\\text{m}}$$

> **注意。** 平均值 $\\frac{2}{\\pi}E_{\\text{m}} \\approx 0.637E_{\\text{m}}$ 不是有效值 $\\frac{E_{\\text{m}}}{\\sqrt 2} \\approx 0.707E_{\\text{m}}$。`,
  ),
  coilCases,
  ([N, B, Scm, w]) => {
    const S = Scm / 1e4;
    const Em = N * B * S * w;
    const avg = (2 * Em) / Math.PI;
    return {
      prompt: t(
        `A coil of $${N}$ turns and area $${Scm}\\ \\mathrm{cm^2}$ turns at $${w}\\ \\mathrm{rad/s}$ in a uniform field of $${B}\\ \\mathrm{T}$. What is the average emf as it turns through $90^{\\circ}$ from the neutral plane?`,
        `一个 $${N}$ 匝、面积为 $${Scm}\\ \\mathrm{cm^2}$ 的线圈在 $${B}\\ \\mathrm{T}$ 的匀强磁场中以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动。线圈从中性面转过 $90^{\\circ}$ 的过程中，平均电动势是多少？`,
      ),
      answer: avg,
      unit: "V",
      mistakes: [
        miss(
          Em / Math.SQRT2,
          "That is the effective value, for heat and power; the average comes from NΔΦ/Δt.",
          "这是有效值，用于热量和功率；平均值要由 NΔΦ/Δt 求。",
        ),
        miss(Em, "That is the peak, reached only as the coil passes 90°.", "这是峰值，只在线圈转到 90° 时达到。"),
        miss(Em / 2, "Average the emf over time with NΔΦ/Δt; it is not half the peak.", "平均电动势要用 NΔΦ/Δt 求；它不是峰值的一半。"),
      ],
      reason: t(
        `$$\\Delta\\Phi = BS = ${B} \\times ${sh(S)} = ${qv(B * S, "Wb")}, \\qquad \\Delta t = \\frac{\\pi}{2 \\times ${w}} = ${qv(Math.PI / (2 * w), "s")}$$

$$\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t} = \\frac{2NBS\\omega}{\\pi} = ${qv(avg, "V")}$$`,
        `$$\\Delta\\Phi = BS = ${B} \\times ${sh(S)} = ${qv(B * S, "Wb")}, \\qquad \\Delta t = \\frac{\\pi}{2 \\times ${w}} = ${qv(Math.PI / (2 * w), "s")}$$

$$\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t} = \\frac{2NBS\\omega}{\\pi} = ${qv(avg, "V")}$$`,
      ),
      check: t(
        `The peak is $E_{\\text{m}} = ${qv(Em, "V")}$, and $\\frac{2}{\\pi} \\times ${sh(Em)} = ${sh(avg)}$, less than the effective value $${qv(Em / Math.SQRT2, "V")}$. ✓`,
        `峰值 $E_{\\text{m}} = ${qv(Em, "V")}$，$\\frac{2}{\\pi} \\times ${sh(Em)} = ${sh(avg)}$，小于有效值 $${qv(Em / Math.SQRT2, "V")}$。✓`,
      ),
    };
  },
);

const chargeKP = quantityKP(
  "charge-through-the-circuit-in-a-quarter-turn",
  t("The charge through the circuit in a quarter turn", "转过四分之一周流过电路的电荷量"),
  both(
    acIntro,
    `In a quarter turn from the neutral plane the flux changes by $BS$, so the charge that flows is

$$q = \\frac{N\\Delta\\Phi}{R + r} = \\frac{NBS}{R + r}$$

It does not depend on how fast the coil turns: turning faster makes a larger current for a shorter time.

> **Watch out.** Charge goes with the **average** current. Using the effective value gives a wrong answer.`,
    `从中性面转过四分之一周，磁通量变化 $BS$，所以流过的电荷量为

$$q = \\frac{N\\Delta\\Phi}{R + r} = \\frac{NBS}{R + r}$$

它与线圈转得多快无关：转得快，电流大，但时间短。

> **注意。** 电荷量对应的是电流的**平均值**。用有效值算会得到错误的结果。`,
  ),
  coilCases,
  ([N, B, Scm, w, R, r]) => {
    const S = Scm / 1e4;
    const q = (N * B * S) / (R + r);
    const Em = N * B * S * w;
    return {
      prompt: t(
        `A coil of $${N}$ turns, area $${Scm}\\ \\mathrm{cm^2}$ and resistance $${r}\\ \\Omega$ turns at $${w}\\ \\mathrm{rad/s}$ in a uniform field of $${B}\\ \\mathrm{T}$, connected to an external resistor of $${R}\\ \\Omega$. How much charge flows through the resistor as the coil turns through $90^{\\circ}$ from the neutral plane?`,
        `一个 $${N}$ 匝、面积为 $${Scm}\\ \\mathrm{cm^2}$、电阻为 $${r}\\ \\Omega$ 的线圈在 $${B}\\ \\mathrm{T}$ 的匀强磁场中以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动，外接 $${R}\\ \\Omega$ 的电阻。线圈从中性面转过 $90^{\\circ}$ 的过程中，流过电阻的电荷量是多少？`,
      ),
      answer: q * 1000,
      unit: "mC",
      mistakes: [
        miss(
          ((N * B * S) / R) * 1000,
          "The coil's own resistance is in the circuit too: divide by R + r.",
          "线圈自身的电阻也在电路中：要除以 R + r。",
        ),
        miss(
          (Em / Math.SQRT2 / (R + r)) * (Math.PI / (2 * w)) * 1000,
          "Charge goes with the average current, not the effective one.",
          "电荷量对应电流的平均值，不是有效值。",
        ),
      ],
      reason: t(
        `$$q = \\frac{NBS}{R + r} = \\frac{${N} \\times ${B} \\times ${sh(S)}}{${R} + ${r}} = ${qv(q, "C")} = ${qv(q * 1000, "mC")}$$`,
        `$$q = \\frac{NBS}{R + r} = \\frac{${N} \\times ${B} \\times ${sh(S)}}{${R} + ${r}} = ${qv(q, "C")} = ${qv(q * 1000, "mC")}$$`,
      ),
      check: t(
        `The average current $\\frac{${sh((2 * Em) / Math.PI)}}{${R + r}} = ${qv((2 * Em) / Math.PI / (R + r), "A")}$ for the quarter period $${qv(Math.PI / (2 * w), "s")}$ gives the same charge. ✓`,
        `平均电流 $\\frac{${sh((2 * Em) / Math.PI)}}{${R + r}} = ${qv((2 * Em) / Math.PI / (R + r), "A")}$ 乘以四分之一周期 $${qv(Math.PI / (2 * w), "s")}$，得到同样的电荷量。✓`,
      ),
    };
  },
);

const heatKP = quantityKP(
  "heat-in-the-resistor-in-one-turn",
  t("The heat in the resistor in one turn", "转一周电阻中产生的热量"),
  both(
    acIntro,
    `Heat needs the **effective** current $I = \\frac{E_{\\text{m}}}{\\sqrt 2(R + r)}$. In one turn, of period $T = \\frac{2\\pi}{\\omega}$, the external resistor gets

$$Q_R = I^2RT$$

> **Watch out.** Using the average emf for heat gives too little, and using the peak gives twice too much.`,
    `计算热量要用电流的**有效值** $I = \\frac{E_{\\text{m}}}{\\sqrt 2(R + r)}$。转一周的时间为周期 $T = \\frac{2\\pi}{\\omega}$，外电阻产生的热量为

$$Q_R = I^2RT$$

> **注意。** 用电动势的平均值算热量会偏小，用峰值算会大一倍。`,
  ),
  coilCases,
  ([N, B, Scm, w, R, r]) => {
    const S = Scm / 1e4;
    const Em = N * B * S * w;
    const I = Em / (Math.SQRT2 * (R + r));
    const T = (2 * Math.PI) / w;
    const Q = I * I * R * T;
    const avgI = (2 * Em) / Math.PI / (R + r);
    return {
      prompt: t(
        `A coil of $${N}$ turns, area $${Scm}\\ \\mathrm{cm^2}$ and resistance $${r}\\ \\Omega$ turns at $${w}\\ \\mathrm{rad/s}$ in a uniform field of $${B}\\ \\mathrm{T}$, connected to an external resistor of $${R}\\ \\Omega$. How much heat is produced in the external resistor in one turn?`,
        `一个 $${N}$ 匝、面积为 $${Scm}\\ \\mathrm{cm^2}$、电阻为 $${r}\\ \\Omega$ 的线圈在 $${B}\\ \\mathrm{T}$ 的匀强磁场中以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动，外接 $${R}\\ \\Omega$ 的电阻。线圈转一周，外电阻中产生多少热量？`,
      ),
      answer: Q,
      unit: "J",
      mistakes: [
        miss(2 * Q, "The peak current flows only for a moment: use the effective value, Iₘ/√2.", "峰值电流只在一瞬间：要用有效值 Iₘ/√2。"),
        miss(avgI * avgI * R * T, "Heat needs the effective value, not the average.", "计算热量要用有效值，不是平均值。"),
        miss(
          I * I * (R + r) * T,
          "That includes the heat in the coil; the question asks about the external resistor.",
          "这包括了线圈中的热量；题目问的是外电阻。",
        ),
      ],
      reason: t(
        `$$E_{\\text{m}} = NBS\\omega = ${qv(Em, "V")}, \\qquad I = \\frac{E_{\\text{m}}}{\\sqrt 2(R + r)} = ${qv(I, "A")}, \\qquad T = \\frac{2\\pi}{${w}} = ${qv(T, "s")}$$

$$Q_R = I^2RT = ${sh(I)}^2 \\times ${R} \\times ${sh(T)} = ${qv(Q, "J")}$$`,
        `$$E_{\\text{m}} = NBS\\omega = ${qv(Em, "V")}, \\qquad I = \\frac{E_{\\text{m}}}{\\sqrt 2(R + r)} = ${qv(I, "A")}, \\qquad T = \\frac{2\\pi}{${w}} = ${qv(T, "s")}$$

$$Q_R = I^2RT = ${sh(I)}^2 \\times ${R} \\times ${sh(T)} = ${qv(Q, "J")}$$`,
      ),
      check: t(
        `The resistor gets the share $\\frac{R}{R + r} = \\frac{${R}}{${R + r}}$ of the total heat $I^2(R + r)T = ${qv(I * I * (R + r) * T, "J")}$. ✓`,
        `外电阻得到总热量 $I^2(R + r)T = ${qv(I * I * (R + r) * T, "J")}$ 中的 $\\frac{R}{R + r} = \\frac{${R}}{${R + r}}$。✓`,
      ),
    };
  },
);

/** averageAndEffectiveValuesOfAc teaches when to use the average and when the effective value of an alternating emf: the average emf over a quarter turn, the charge that flows, and the heat in one turn. */
export const averageAndEffectiveValuesOfAc: TopicDef = {
  id: "average-and-effective-values-of-ac",
  title: t("Average and Effective Values of Alternating Current", "交变电流的平均值与有效值"),
  summary: t(
    "Choose the right value of a coil's alternating emf: the average 2NBSω/π over a quarter turn, the charge NBS/(R + r) that flows, and the heat in one turn from the effective value.",
    "选用线圈交变电动势的正确数值：转过四分之一周的平均值 2NBSω/π、流过的电荷量 NBS/(R + r)，以及由有效值求出的转一周产生的热量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["describing-alternating-current"],
  encompasses: [],
  intro: t(
    `An alternating emf has no single value. Its peak, its effective value and its average over part of a turn are all different numbers, and each answers its own question.

Heat and power need the effective value; the charge that flows needs the average, found from the change of flux; a moment needs the instantaneous value.

In this lesson you find the average emf over a quarter turn, the charge that flows, and the heat produced in one turn.`,
    `交变电动势没有唯一的数值。峰值、有效值和转过一部分时的平均值是不同的数，各自回答各自的问题。

热量和功率要用有效值；流过的电荷量要用由磁通量变化求出的平均值；某一时刻要用瞬时值。

这节课求转过四分之一周的平均电动势、流过的电荷量，以及转一周产生的热量。`,
  ),
  knowledgePoints: [averageKP, chargeKP, heatKP],
};

// A transformer with a load in its primary circuit

/** primaryIntro is the shared opening of the knowledge points on a transformer with a load in its primary circuit. */
const primaryIntro = t(
  `For an ideal transformer with $n_1$ turns on the primary and $n_2$ on the secondary,

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}, \\qquad \\frac{I_1}{I_2} = \\frac{n_2}{n_1}$$

When something else, a resistor or a lamp, is in series with the primary, the supply voltage is **shared** between it and the primary, so $U_1$ is no longer the supply voltage. The way through is to follow the **currents**: the primary current is fixed by the secondary current through the turns ratio.`,
  `对于原线圈 $n_1$ 匝、副线圈 $n_2$ 匝的理想变压器，

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}, \\qquad \\frac{I_1}{I_2} = \\frac{n_2}{n_1}$$

当原线圈电路中串联了别的元件（电阻或灯泡）时，电源电压由它和原线圈**分担**，$U_1$ 就不再等于电源电压。解题的关键是抓住**电流**：原线圈电流由副线圈电流通过匝数比决定。`,
);

/** equivalentCases are the primary turns, the secondary turns and the load on the secondary in Ω. */
const equivalentCases: readonly (readonly [number, number, number])[] = [
  [1000, 100, 8],
  [500, 100, 4],
  [200, 800, 100],
  [1200, 400, 10],
  [300, 100, 16],
  [440, 22, 3],
  [600, 200, 12],
  [100, 500, 250],
  [900, 300, 5],
  [800, 200, 6],
  [250, 50, 3],
  [150, 450, 180],
];

const equivalentKP = quantityKP(
  "resistance-seen-through-a-transformer",
  t("The resistance seen through a transformer", "通过变压器看到的等效电阻"),
  both(
    primaryIntro,
    `Seen from the primary side, a load $R$ on the secondary behaves like a resistance

$$R' = \\frac{U_1}{I_1} = \\frac{(n_1/n_2)U_2}{(n_2/n_1)I_2} = \\left(\\frac{n_1}{n_2}\\right)^2R$$

A step-down transformer makes a small load look large to the supply.

> **Watch out.** The ratio enters **squared**: once from the voltage and once from the current.`,
    `从原线圈一侧看，副线圈上的负载 $R$ 相当于一个电阻

$$R' = \\frac{U_1}{I_1} = \\frac{(n_1/n_2)U_2}{(n_2/n_1)I_2} = \\left(\\frac{n_1}{n_2}\\right)^2R$$

降压变压器使小负载在电源看来变得很大。

> **注意。** 匝数比要**平方**：电压带来一次，电流又带来一次。`,
  ),
  equivalentCases,
  ([n1, n2, R]) => {
    const Rp = (n1 / n2) ** 2 * R;
    return {
      prompt: t(
        `An ideal transformer has $${n1}$ turns on its primary and $${n2}$ on its secondary, and a load of $${R}\\ \\Omega$ across the secondary. What resistance does the primary circuit see, that is, what is $\\frac{U_1}{I_1}$?`,
        `理想变压器原线圈 $${n1}$ 匝，副线圈 $${n2}$ 匝，副线圈接 $${R}\\ \\Omega$ 的负载。从原线圈电路看，等效电阻 $\\frac{U_1}{I_1}$ 是多少？`,
      ),
      answer: Rp,
      unit: "Ω",
      mistakes: [
        miss(
          (n1 / n2) * R,
          "The ratio enters twice, from the voltage and from the current: square it.",
          "匝数比要用两次，电压一次、电流一次：要平方。",
        ),
        miss(
          (n2 / n1) ** 2 * R,
          "The ratio is upside down: a step-down transformer makes the load look larger.",
          "匝数比倒过来了：降压变压器使负载看起来更大。",
        ),
      ],
      reason: t(
        `$$R' = \\left(\\frac{n_1}{n_2}\\right)^2R = \\left(\\frac{${n1}}{${n2}}\\right)^2 \\times ${R} = ${qv(Rp, "Ω")}$$`,
        `$$R' = \\left(\\frac{n_1}{n_2}\\right)^2R = \\left(\\frac{${n1}}{${n2}}\\right)^2 \\times ${R} = ${qv(Rp, "Ω")}$$`,
      ),
      check: t(
        `Take $U_2 = ${R}\\ \\mathrm{V}$, so $I_2 = 1\\ \\mathrm{A}$; then $U_1 = ${sh((n1 / n2) * R)}\\ \\mathrm{V}$, $I_1 = ${sh(n2 / n1)}\\ \\mathrm{A}$, and $\\frac{U_1}{I_1} = ${sh(Rp)}\\ \\Omega$. ✓`,
        `设 $U_2 = ${R}\\ \\mathrm{V}$，则 $I_2 = 1\\ \\mathrm{A}$；于是 $U_1 = ${sh((n1 / n2) * R)}\\ \\mathrm{V}$，$I_1 = ${sh(n2 / n1)}\\ \\mathrm{A}$，$\\frac{U_1}{I_1} = ${sh(Rp)}\\ \\Omega$。✓`,
      ),
    };
  },
);

/** seriesCases are the supply's rms voltage in V, the resistor in series with the primary in Ω, the primary and secondary turns, and the load in Ω. */
const seriesCases: readonly (readonly [number, number, number, number, number])[] = [
  [220, 100, 1000, 100, 10],
  [220, 50, 500, 100, 8],
  [110, 20, 400, 100, 5],
  [240, 60, 600, 200, 20],
  [100, 10, 300, 100, 6],
  [220, 200, 1100, 110, 15],
  [36, 4, 200, 100, 4],
  [220, 80, 880, 220, 12],
  [120, 30, 300, 150, 9],
  [50, 5, 100, 50, 2],
  [220, 150, 660, 110, 25],
  [200, 40, 800, 400, 30],
];

const seriesKP = quantityKP(
  "voltage-with-a-resistor-in-the-primary",
  t("The output voltage with a resistor in the primary", "原线圈串联电阻时的输出电压"),
  both(
    primaryIntro,
    `With a resistor $R_1$ in series with the primary, the supply $U$ drives a current through $R_1$ and the load as the primary sees it:

$$I_1 = \\frac{U}{R_1 + (n_1/n_2)^2R_2}, \\qquad I_2 = \\frac{n_1}{n_2}I_1, \\qquad U_2 = I_2R_2$$

> **Watch out.** Part of the supply voltage is lost across $R_1$, so $U_2$ is less than $\\frac{n_2}{n_1}U$.`,
    `原线圈串联电阻 $R_1$ 时，电源 $U$ 推动电流通过 $R_1$ 和从原线圈看到的负载：

$$I_1 = \\frac{U}{R_1 + (n_1/n_2)^2R_2}, \\qquad I_2 = \\frac{n_1}{n_2}I_1, \\qquad U_2 = I_2R_2$$

> **注意。** 一部分电源电压降在 $R_1$ 上，所以 $U_2$ 小于 $\\frac{n_2}{n_1}U$。`,
  ),
  seriesCases,
  ([U, R1, n1, n2, R2]) => {
    const k = n1 / n2;
    const I1 = U / (R1 + k * k * R2);
    const I2 = k * I1;
    const U2 = I2 * R2;
    return {
      prompt: t(
        `An AC supply of $${U}\\ \\mathrm{V}$ (rms) is connected to the primary of an ideal transformer through a resistor of $${R1}\\ \\Omega$. The primary has $${n1}$ turns and the secondary $${n2}$, with a load of $${R2}\\ \\Omega$ across it. What is the voltage across the load?`,
        `$${U}\\ \\mathrm{V}$（有效值）的交流电源通过 $${R1}\\ \\Omega$ 的电阻接到理想变压器的原线圈上。原线圈 $${n1}$ 匝，副线圈 $${n2}$ 匝，副线圈接 $${R2}\\ \\Omega$ 的负载。负载两端的电压是多少？`,
      ),
      answer: U2,
      unit: "V",
      mistakes: [
        miss(
          (U * n2) / n1,
          "Part of the supply voltage is lost across the resistor in the primary circuit.",
          "一部分电源电压降在原线圈电路的电阻上。",
        ),
        miss(
          (n2 / n1) * ((U * k * R2) / (R1 + k * R2)),
          "Seen from the primary, the load is (n₁/n₂)²R₂: the ratio enters squared.",
          "从原线圈看，负载是 (n₁/n₂)²R₂：匝数比要平方。",
        ),
        miss(I1 * R2, "The secondary current is (n₁/n₂)I₁, not I₁.", "副线圈电流是 (n₁/n₂)I₁，不是 I₁。"),
      ],
      reason: t(
        `$$I_1 = \\frac{${U}}{${R1} + (${n1}/${n2})^2 \\times ${R2}} = ${qv(I1, "A")}, \\qquad I_2 = \\frac{${n1}}{${n2}} \\times ${sh(I1)} = ${qv(I2, "A")}$$

$$U_2 = I_2R_2 = ${sh(I2)} \\times ${R2} = ${qv(U2, "V")}$$`,
        `$$I_1 = \\frac{${U}}{${R1} + (${n1}/${n2})^2 \\times ${R2}} = ${qv(I1, "A")}, \\qquad I_2 = \\frac{${n1}}{${n2}} \\times ${sh(I1)} = ${qv(I2, "A")}$$

$$U_2 = I_2R_2 = ${sh(I2)} \\times ${R2} = ${qv(U2, "V")}$$`,
      ),
      check: t(
        `The primary voltage is $U_1 = \\frac{${n1}}{${n2}} \\times ${sh(U2)} = ${qv(k * U2, "V")}$, and with $I_1R_1 = ${qv(I1 * R1, "V")}$ it makes up the supply's $${U}\\ \\mathrm{V}$. ✓`,
        `原线圈电压 $U_1 = \\frac{${n1}}{${n2}} \\times ${sh(U2)} = ${qv(k * U2, "V")}$，与 $I_1R_1 = ${qv(I1 * R1, "V")}$ 之和等于电源的 $${U}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** lampCases are the lamps' rated voltage in V, the number in parallel on the secondary and the number in series with the primary. */
const lampCases: readonly (readonly [number, number, number])[] = [
  [6, 3, 1],
  [12, 2, 1],
  [3, 4, 1],
  [9, 3, 2],
  [6, 5, 2],
  [2.5, 4, 3],
  [12, 4, 1],
  [24, 2, 2],
  [4.5, 6, 1],
  [6, 2, 3],
  [3.8, 3, 1],
  [36, 3, 1],
];

const lampKP = quantityKP(
  "identical-lamps-on-both-sides-of-a-transformer",
  t("Identical lamps on both sides of a transformer", "变压器两侧的相同灯泡"),
  both(
    primaryIntro,
    `A classic case: $m$ identical lamps in series with the primary, $k$ more in parallel across the secondary, and **all** lit normally. Each carries its rated current $I_{\\text{L}}$ at its rated voltage $U_{\\text{L}}$. So $I_1 = I_{\\text{L}}$ and $I_2 = kI_{\\text{L}}$, which fixes the turns ratio:

$$\\frac{n_1}{n_2} = \\frac{I_2}{I_1} = k, \\qquad U_1 = kU_{\\text{L}}, \\qquad U = mU_{\\text{L}} + kU_{\\text{L}}$$

> **Watch out.** Find the turns ratio from the **currents**; the supply voltage then has to cover the lamps in the primary circuit as well as the primary coil.`,
    `一个典型情形：原线圈串联 $m$ 个相同的灯泡，副线圈并联 $k$ 个同样的灯泡，**全部**正常发光。每个灯泡都在额定电压 $U_{\\text{L}}$ 下通过额定电流 $I_{\\text{L}}$。所以 $I_1 = I_{\\text{L}}$，$I_2 = kI_{\\text{L}}$，由此确定匝数比：

$$\\frac{n_1}{n_2} = \\frac{I_2}{I_1} = k, \\qquad U_1 = kU_{\\text{L}}, \\qquad U = mU_{\\text{L}} + kU_{\\text{L}}$$

> **注意。** 匝数比要由**电流**求；电源电压既要加在原线圈上，也要加在原线圈电路中的灯泡上。`,
  ),
  lampCases,
  ([UL, k, m]) => {
    const U = (m + k) * UL;
    return {
      prompt: t(
        `${["One lamp is", "Two identical lamps are", "Three identical lamps are"][m - 1]} connected in series with the primary of an ideal transformer, and $${k}$ more of the same lamps are connected in parallel across the secondary. When the primary circuit is connected to an AC supply, every lamp lights normally at its rated voltage of $${UL}\\ \\mathrm{V}$. What is the supply voltage?`,
        `理想变压器的原线圈串联 ${m} 个灯泡，副线圈并联 $${k}$ 个同样的灯泡。原线圈电路接交流电源后，所有灯泡都在额定电压 $${UL}\\ \\mathrm{V}$ 下正常发光。电源电压是多少？`,
      ),
      answer: U,
      unit: "V",
      mistakes: [
        miss(
          k * UL,
          "That is the primary coil's voltage; the lamps in the primary circuit need their share too.",
          "这是原线圈的电压；原线圈电路中的灯泡也要分得电压。",
        ),
        miss(
          UL * (m + 1 / k),
          "The turns ratio comes from the currents: n₁/n₂ = I₂/I₁ = k, a step-down.",
          "匝数比由电流求：n₁/n₂ = I₂/I₁ = k，是降压变压器。",
        ),
        miss(
          (m + 1) * UL,
          "The primary coil's voltage is kU_L, not U_L: the transformer steps down by k.",
          "原线圈电压是 kU_L，不是 U_L：变压器降压比为 k。",
        ),
      ],
      reason: t(
        `$$\\frac{n_1}{n_2} = \\frac{I_2}{I_1} = \\frac{${k}I_{\\text{L}}}{I_{\\text{L}}} = ${k}, \\qquad U_1 = ${k} \\times ${UL} = ${qv(k * UL, "V")}$$

$$U = ${m} \\times ${UL} + ${sh(k * UL)} = ${qv(U, "V")}$$`,
        `$$\\frac{n_1}{n_2} = \\frac{I_2}{I_1} = \\frac{${k}I_{\\text{L}}}{I_{\\text{L}}} = ${k}, \\qquad U_1 = ${k} \\times ${UL} = ${qv(k * UL, "V")}$$

$$U = ${m} \\times ${UL} + ${sh(k * UL)} = ${qv(U, "V")}$$`,
      ),
      check: t(
        `Power in equals power out: the primary coil takes $${sh(k * UL)}I_{\\text{L}}$ and the $${k}$ lamps on the secondary take $${k} \\times ${UL}I_{\\text{L}}$, the same. ✓`,
        `输入功率等于输出功率：原线圈输入 $${sh(k * UL)}I_{\\text{L}}$，副线圈上 $${k}$ 个灯泡消耗 $${k} \\times ${UL}I_{\\text{L}}$，两者相等。✓`,
      ),
    };
  },
);

/** transformerWithALoadInThePrimary teaches a transformer with a load in its primary circuit: the resistance seen through it, the output voltage, and identical lamps on both sides. */
export const transformerWithALoadInThePrimary: TopicDef = {
  id: "transformer-with-a-load-in-the-primary",
  title: t("A Transformer with a Load in the Primary", "原线圈电路中有负载的变压器"),
  summary: t(
    "Follow the currents through a transformer whose primary shares the supply with another load: the resistance (n₁/n₂)²R seen through it, the output voltage with a resistor in the primary, and identical lamps lit on both sides.",
    "抓住电流分析原线圈与其他负载分担电源电压的变压器：从原线圈看到的电阻 (n₁/n₂)²R、原线圈串联电阻时的输出电压，以及两侧相同灯泡都正常发光的情形。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["transformers"],
  encompasses: [],
  intro: t(
    `The rule $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$ is about the voltage across the primary coil, which is the supply's voltage only when nothing else is in the primary circuit.

Put a lamp or a resistor in series with the primary and the supply's voltage is shared. Then the currents, tied together by the turns ratio, are the way in.

In this lesson you find the resistance a load presents through a transformer, the output voltage with a resistor in the primary, and the supply voltage when identical lamps on both sides are lit.`,
    `规律 $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$ 说的是原线圈两端的电压，只有原线圈电路中没有别的元件时，它才等于电源电压。

在原线圈上串联一个灯泡或电阻，电源电压就被分担了。这时由匝数比联系起来的电流才是突破口。

这节课求负载通过变压器呈现的电阻、原线圈串联电阻时的输出电压，以及两侧相同灯泡都正常发光时的电源电压。`,
  ),
  knowledgePoints: [equivalentKP, seriesKP, lampKP],
};

// Work, heat and internal energy

/** workHeatIntro is the shared opening of the knowledge points on work, heat and internal energy. */
const workHeatIntro = t(
  `There are two ways to change a body's internal energy: **doing work** on it and **heat transfer** to it. In Joule's experiments, a body that exchanges no heat with its surroundings, an **adiabatic** process, changed its internal energy by exactly the work done on it, however the work was done:

$$\\Delta U = W \\quad (\\text{no heat})$$

Work and heat are two ways of transferring the same thing, energy, and both are measured in joules.`,
  `改变物体内能有两种方式：**做功**和**热传递**。在焦耳的实验中，与外界没有热交换的物体（**绝热**过程），内能的变化恰好等于外界对它做的功，不论用什么方式做功：

$$\\Delta U = W \\quad (\\text{绝热})$$

做功和热传递是传递同一种东西——能量——的两种方式，都用焦耳来量度。`,
);

/** jouleCases are the falling mass in kg, its height of fall in m, the number of falls and the mass of water in kg. */
const jouleCases: readonly (readonly [number, number, number, number])[] = [
  [20, 2, 20, 0.5],
  [10, 1.5, 30, 0.4],
  [15, 2, 25, 1],
  [25, 1.2, 40, 0.8],
  [5, 2.5, 50, 0.3],
  [30, 1, 20, 0.6],
  [12, 1.8, 35, 0.5],
  [8, 2, 60, 0.75],
  [40, 1.5, 12, 0.9],
  [18, 2.2, 15, 0.45],
  [22, 1.6, 40, 1.2],
  [6, 3, 80, 0.7],
];

const jouleKP = quantityKP(
  "temperature-rise-in-joules-experiment",
  t("The temperature rise in Joule's experiment", "焦耳实验中水温的升高"),
  both(
    workHeatIntro,
    `In Joule's paddle-wheel experiment a weight of mass $m$ falls a height $h$ and turns paddles in insulated water. If it falls $n$ times and all the work becomes the water's internal energy,

$$nmgh = Mc\\Delta T \\quad\\Rightarrow\\quad \\Delta T = \\frac{nmgh}{Mc}$$

where $M$ is the mass of the water and $c$ its specific heat capacity. The rise is small, which is why Joule needed many falls and a very fine thermometer.

> **Watch out.** Each fall adds $mgh$; count all $n$ of them.`,
    `在焦耳的叶轮实验中，质量为 $m$ 的重物下落高度 $h$，带动绝热容器中水里的叶轮转动。如果它下落 $n$ 次，所做的功全部变成水的内能，

$$nmgh = Mc\\Delta T \\quad\\Rightarrow\\quad \\Delta T = \\frac{nmgh}{Mc}$$

其中 $M$ 是水的质量，$c$ 是水的比热容。升温很小，所以焦耳要让重物下落很多次，还要用很精密的温度计。

> **注意。** 每下落一次做功 $mgh$；要把 $n$ 次都算上。`,
  ),
  jouleCases,
  ([m, h, n, M]) => {
    const W = n * m * G * h;
    const dT = W / (M * C_WATER);
    return {
      prompt: t(
        `In a paddle-wheel experiment like Joule's, a $${m}\\ \\mathrm{kg}$ weight falls $${h}\\ \\mathrm{m}$, turning paddles in $${M}\\ \\mathrm{kg}$ of water in an insulated vessel. The weight is wound up and dropped $${n}$ times. If all the work goes into the water, by how much does its temperature rise? (Take ${gTex}; water's specific heat capacity is $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$.)`,
        `在类似焦耳的叶轮实验中，$${m}\\ \\mathrm{kg}$ 的重物下落 $${h}\\ \\mathrm{m}$，带动绝热容器中 $${M}\\ \\mathrm{kg}$ 水里的叶轮转动。重物被提起后共下落 $${n}$ 次。如果所做的功全部给了水，水温升高多少？（取 ${gTex}，水的比热容为 $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$。）`,
      ),
      answer: dT,
      unit: "°C",
      mistakes: [
        miss((m * G * h) / (M * C_WATER), "That is one fall; the weight falls n times.", "这是下落一次的结果；重物下落了 n 次。"),
        miss((n * m * h) / (M * C_WATER), "The work in each fall is mgh: include g.", "每次下落做的功是 mgh：要乘以 g。"),
      ],
      reason: t(
        `$$W = nmgh = ${n} \\times ${m} \\times 10 \\times ${h} = ${qv(W, "J")}$$

$$\\Delta T = \\frac{W}{Mc} = \\frac{${sh(W)}}{${M} \\times 4200} = ${qv(dT, "°C")}$$`,
        `$$W = nmgh = ${n} \\times ${m} \\times 10 \\times ${h} = ${qv(W, "J")}$$

$$\\Delta T = \\frac{W}{Mc} = \\frac{${sh(W)}}{${M} \\times 4200} = ${qv(dT, "°C")}$$`,
      ),
      check: t(
        `Warming $${M}\\ \\mathrm{kg}$ of water by $${sh(dT)}\\ ^{\\circ}\\mathrm{C}$ takes $${M} \\times 4200 \\times ${sh(dT)} = ${qv(W, "J")}$, the work done. ✓`,
        `使 $${M}\\ \\mathrm{kg}$ 水升温 $${sh(dT)}\\ ^{\\circ}\\mathrm{C}$ 需要 $${M} \\times 4200 \\times ${sh(dT)} = ${qv(W, "J")}$，正是所做的功。✓`,
      ),
    };
  },
);

/** adiabaticCases are whether the gas is compressed by a force or expands against a pressure, then either the force in N and the distance in cm, or the pressure in kPa, the piston's area in cm² and its travel in cm. */
const adiabaticCases: readonly (
  | { readonly kind: "push"; readonly F: number; readonly x: number }
  | { readonly kind: "expand"; readonly p: number; readonly S: number; readonly h: number }
)[] = [
  { kind: "push", F: 200, x: 10 },
  { kind: "expand", p: 100, S: 50, h: 4 },
  { kind: "push", F: 350, x: 6 },
  { kind: "expand", p: 120, S: 20, h: 15 },
  { kind: "push", F: 80, x: 20 },
  { kind: "expand", p: 200, S: 30, h: 5 },
  { kind: "push", F: 500, x: 3 },
  { kind: "expand", p: 150, S: 40, h: 8 },
  { kind: "push", F: 120, x: 15 },
  { kind: "expand", p: 101, S: 100, h: 2 },
  { kind: "push", F: 260, x: 12 },
  { kind: "expand", p: 180, S: 25, h: 9 },
];

const adiabaticKP = quantityKP(
  "internal-energy-change-without-heat",
  t("The change of internal energy without heat", "没有热传递时内能的变化"),
  both(
    workHeatIntro,
    `For a gas in an insulated cylinder:

- pushing the piston in with an average force $F$ through a distance $x$ does work $W = Fx$ **on** the gas, and its internal energy **rises** by that much;
- when the gas expands and pushes a piston of area $S$ out by $h$ against a steady pressure $p$, the gas does work $pSh$ and its internal energy **falls** by that much.

> **Watch out.** The sign matters: work done **by** the gas lowers its internal energy, so $\\Delta U$ is negative.`,
    `对于绝热汽缸中的气体：

- 用平均力 $F$ 把活塞推进距离 $x$，外界对气体做功 $W = Fx$，气体的内能**增加**这么多；
- 气体膨胀，在恒定压强 $p$ 下把面积为 $S$ 的活塞推出 $h$，气体对外做功 $pSh$，内能**减少**这么多。

> **注意。** 符号很重要：气体对外做功，内能减少，$\\Delta U$ 为负。`,
  ),
  adiabaticCases,
  (c) => {
    if (c.kind === "push") {
      const W = c.F * (c.x / 100);
      return {
        prompt: t(
          `A gas is sealed in a cylinder that lets no heat in or out. A piston is pushed in with an average force of $${c.F}\\ \\mathrm{N}$ through $${c.x}\\ \\mathrm{cm}$. By how much does the gas's internal energy change? (Give a fall as a negative value.)`,
          `气体封闭在与外界没有热交换的汽缸中。用 $${c.F}\\ \\mathrm{N}$ 的平均力把活塞推进 $${c.x}\\ \\mathrm{cm}$。气体的内能变化多少？（减少记为负值。）`,
        ),
        answer: W,
        unit: "J",
        mistakes: [
          miss(-W, "Work done on the gas raises its internal energy: ΔU is positive.", "外界对气体做功，内能增加：ΔU 为正。"),
          miss(0, "With no heat, the internal energy still changes by the work done.", "没有热传递时，内能仍然因做功而变化。"),
          miss(c.F * c.x, "Convert the distance to metres.", "要把距离换算成米。"),
        ],
        reason: t(
          `$$\\Delta U = W = Fx = ${c.F} \\times ${sh(c.x / 100)} = ${qv(W, "J")}$$`,
          `$$\\Delta U = W = Fx = ${c.F} \\times ${sh(c.x / 100)} = ${qv(W, "J")}$$`,
        ),
        check: t(
          `Work is done on the gas and no heat leaves, so its internal energy, and its temperature, rise. ✓`,
          `外界对气体做功，又没有热量散失，所以气体的内能和温度都升高。✓`,
        ),
      };
    }
    const W = c.p * 1000 * (c.S / 1e4) * (c.h / 100);
    return {
      prompt: t(
        `A gas is sealed in a cylinder that lets no heat in or out. It expands and pushes a piston of area $${c.S}\\ \\mathrm{cm^2}$ out by $${c.h}\\ \\mathrm{cm}$ against a steady pressure of $${c.p}\\ \\mathrm{kPa}$. By how much does the gas's internal energy change? (Give a fall as a negative value.)`,
        `气体封闭在与外界没有热交换的汽缸中。气体膨胀，在 $${c.p}\\ \\mathrm{kPa}$ 的恒定压强下把面积为 $${c.S}\\ \\mathrm{cm^2}$ 的活塞推出 $${c.h}\\ \\mathrm{cm}$。气体的内能变化多少？（减少记为负值。）`,
      ),
      answer: -W,
      unit: "J",
      mistakes: [
        miss(W, "The gas does the work, so its internal energy falls: ΔU is negative.", "气体对外做功，内能减少：ΔU 为负。"),
        miss(0, "With no heat, the internal energy still changes by the work done.", "没有热传递时，内能仍然因做功而变化。"),
        miss(-c.p * 1000 * (c.h / 100), "The force on the piston is pS: include the area.", "活塞受力为 pS：要乘以面积。"),
      ],
      reason: t(
        `$$W_{\\text{by gas}} = pSh = ${sh(c.p * 1000)} \\times ${sh(c.S / 1e4)} \\times ${sh(c.h / 100)} = ${qv(W, "J")}, \\qquad \\Delta U = ${qv(-W, "J")}$$`,
        `$$W_{\\text{气体对外}} = pSh = ${sh(c.p * 1000)} \\times ${sh(c.S / 1e4)} \\times ${sh(c.h / 100)} = ${qv(W, "J")}, \\qquad \\Delta U = ${qv(-W, "J")}$$`,
      ),
      check: t(
        `The gas gives out energy as work and takes in no heat, so it cools as it expands. ✓`,
        `气体以做功的方式放出能量，又没有吸热，所以膨胀时温度降低。✓`,
      ),
    };
  },
);

/** impactCases are a metal's name in both locales, its specific heat capacity in J/(kg·°C), a bullet's speed in m/s and the share of its kinetic energy that stays in the bullet as internal energy. */
const impactCases: readonly (readonly [string, string, number, number, number])[] = [
  ["lead", "铅", 130, 300, 0.7],
  ["lead", "铅", 130, 200, 0.6],
  ["copper", "铜", 390, 400, 0.4],
  ["copper", "铜", 390, 500, 0.4],
  ["iron", "铁", 460, 600, 0.3],
  ["lead", "铅", 130, 250, 0.8],
  ["iron", "铁", 460, 450, 0.35],
  ["copper", "铜", 390, 350, 0.7],
  ["lead", "铅", 130, 360, 0.4],
  ["aluminium", "铝", 880, 700, 0.55],
  ["iron", "铁", 460, 300, 0.9],
  ["aluminium", "铝", 880, 500, 0.6],
];

const impactKP = quantityKP(
  "warming-of-a-bullet-that-stops",
  t("The warming of a bullet that stops", "子弹停下时的升温"),
  both(
    workHeatIntro,
    `A bullet that slams into a target and stops loses its kinetic energy $\\frac{1}{2}mv^2$ to friction and deformation. If a share $\\eta$ stays in the bullet as internal energy,

$$\\eta\\cdot\\frac{1}{2}mv^2 = mc\\Delta T \\quad\\Rightarrow\\quad \\Delta T = \\frac{\\eta v^2}{2c}$$

The mass cancels: every bullet of the same metal and speed warms by the same amount.

> **Watch out.** Only the share $\\eta$ stays in the bullet; the rest warms the target and the air.`,
    `子弹射入靶子停下，它的动能 $\\frac{1}{2}mv^2$ 因摩擦和形变而损失。如果其中 $\\eta$ 的部分留在子弹中成为它的内能，

$$\\eta\\cdot\\frac{1}{2}mv^2 = mc\\Delta T \\quad\\Rightarrow\\quad \\Delta T = \\frac{\\eta v^2}{2c}$$

质量消去了：同种金属、同样速度的子弹升温都一样。

> **注意。** 只有 $\\eta$ 的部分留在子弹中；其余的使靶子和空气变热。`,
  ),
  impactCases,
  ([en, zh, c, v, eta]) => {
    const dT = (eta * v * v) / (2 * c);
    return {
      prompt: t(
        `A ${en} bullet travelling at $${v}\\ \\mathrm{m/s}$ hits a target and stops. $${sh(eta * 100)}\\%$ of its kinetic energy stays in the bullet as internal energy. By how much does the bullet's temperature rise? (The specific heat capacity of ${en} is $${c}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$.)`,
        `一颗${zh}制子弹以 $${v}\\ \\mathrm{m/s}$ 的速度射中靶子后停下，它的动能有 $${sh(eta * 100)}\\%$ 留在子弹中成为内能。子弹的温度升高多少？（${zh}的比热容为 $${c}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$。）`,
      ),
      answer: dT,
      unit: "°C",
      mistakes: [
        miss((v * v) / (2 * c), "Only the given share of the kinetic energy stays in the bullet.", "只有给定比例的动能留在子弹中。"),
        miss((eta * v * v) / c, "The kinetic energy is ½mv², not mv².", "动能是 ½mv²，不是 mv²。"),
      ],
      reason: t(
        `$$\\Delta T = \\frac{\\eta v^2}{2c} = \\frac{${eta} \\times ${v}^2}{2 \\times ${c}} = ${qv(dT, "°C")}$$`,
        `$$\\Delta T = \\frac{\\eta v^2}{2c} = \\frac{${eta} \\times ${v}^2}{2 \\times ${c}} = ${qv(dT, "°C")}$$`,
      ),
      check: t(
        `For each kilogram, $${eta} \\times \\frac{1}{2} \\times ${v}^2 = ${qv(0.5 * eta * v * v, "J")}$ warms it by $\\frac{${sh(0.5 * eta * v * v)}}{${c}} = ${sh(dT)}\\ ^{\\circ}\\mathrm{C}$. ✓`,
        `每千克子弹得到 $${eta} \\times \\frac{1}{2} \\times ${v}^2 = ${qv(0.5 * eta * v * v, "J")}$，升温 $\\frac{${sh(0.5 * eta * v * v)}}{${c}} = ${sh(dT)}\\ ^{\\circ}\\mathrm{C}$。✓`,
      ),
    };
  },
);

/** workHeatAndInternalEnergy teaches the two ways of changing internal energy: Joule's experiment, adiabatic work on a gas, and the warming of a bullet that stops. */
export const workHeatAndInternalEnergy: TopicDef = {
  id: "work-heat-and-internal-energy",
  title: t("Work, Heat and Internal Energy", "功、热和内能的改变"),
  summary: t(
    "Change internal energy by work alone: the temperature rise in Joule's paddle-wheel experiment, the change ΔU = W of an insulated gas with its sign, and the warming of a bullet that stops.",
    "只靠做功改变内能：焦耳叶轮实验中水温的升高、绝热气体内能的变化 ΔU = W 及其正负，以及子弹停下时的升温。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-internal-energy", "specific-heat-middle", "work-energy-theorem"],
  encompasses: [],
  intro: t(
    `Rub your hands and they warm; hold them to a fire and they warm too. The same change of internal energy can come from work or from heat.

Joule showed in the 1840s that a given amount of work always makes the same amount of warming, however it is done, and so that heat is a form of energy transfer, not a substance.

In this lesson you find the warming in Joule's paddle-wheel experiment, the change of internal energy of an insulated gas when work is done, and the warming of a bullet that stops.`,
    `搓手手会变热；把手凑近火也会变热。同样的内能变化，可以来自做功，也可以来自热传递。

焦耳在19世纪40年代证明，一定量的功总是产生同样多的升温，不论用什么方式做功；所以热量是传递能量的一种方式，而不是一种物质。

这节课求焦耳叶轮实验中水的升温、做功时绝热气体内能的变化，以及子弹停下时的升温。`,
  ),
  knowledgePoints: [jouleKP, adiabaticKP, impactKP],
};

// The first law with the gas laws

/** gasFirstLawIntro is the shared opening of the knowledge points that join the first law to the gas laws. */
const gasFirstLawIntro = t(
  `The first law of thermodynamics, $\\Delta U = W + Q$, with $W$ the work done **on** the gas and $Q$ the heat it takes in, joins with the gas laws:

- at constant pressure $p$, a gas that expands by $\\Delta V$ does work $p\\Delta V$, so $W = -p\\Delta V$; and $\\frac{V}{T}$ stays the same;
- at constant volume no work is done, so $Q = \\Delta U$;
- an ideal gas's internal energy depends only on its temperature, and for a given gas it is proportional to $T$: $U = \\alpha T$.`,
  `热力学第一定律 $\\Delta U = W + Q$（$W$ 是外界对气体做的功，$Q$ 是气体吸收的热量）与气体实验定律联系起来：

- 在压强 $p$ 不变时，气体膨胀 $\\Delta V$ 对外做功 $p\\Delta V$，所以 $W = -p\\Delta V$；同时 $\\frac{V}{T}$ 不变；
- 在体积不变时不做功，所以 $Q = \\Delta U$；
- 理想气体的内能只与温度有关，对一定质量的气体，它与 $T$ 成正比：$U = \\alpha T$。`,
);

/** pistonCases are the piston's mass in kg, its area in cm², the gas column's height in cm, the starting and final temperatures in K, and the heat taken in in J; the outside pressure is 1.0 × 10⁵ Pa. */
const pistonCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [10, 50, 30, 300, 360, 120],
  [5, 20, 40, 280, 350, 80],
  [20, 100, 25, 300, 390, 300],
  [8, 40, 50, 320, 400, 250],
  [2, 10, 60, 300, 375, 60],
  [15, 50, 20, 290, 348, 90],
  [4, 25, 36, 270, 330, 70],
  [30, 150, 24, 300, 350, 400],
  [12, 60, 45, 300, 340, 180],
  [6, 30, 28, 280, 320, 50],
  [25, 80, 32, 310, 372, 320],
  [3, 15, 48, 300, 380, 85],
];

const pistonKP = quantityKP(
  "heating-a-gas-under-a-piston",
  t("Heating a gas under a piston", "加热活塞下的气体"),
  both(
    gasFirstLawIntro,
    `A gas under a free piston of mass $m$ and area $S$ stays at the pressure $p = p_0 + \\frac{mg}{S}$. Heated from $T_1$ to $T_2$, its column grows from $h_1$ to $h_2 = h_1\\frac{T_2}{T_1}$, so it does work $pS(h_2 - h_1)$, and

$$\\Delta U = Q - pS(h_2 - h_1)$$

> **Watch out.** The gas holds up the piston as well as the air: its pressure includes $\\frac{mg}{S}$.`,
    `活塞质量为 $m$、面积为 $S$，可以自由移动，下面的气体压强保持为 $p = p_0 + \\frac{mg}{S}$。从 $T_1$ 加热到 $T_2$，气柱高度从 $h_1$ 增加到 $h_2 = h_1\\frac{T_2}{T_1}$，气体对外做功 $pS(h_2 - h_1)$，所以

$$\\Delta U = Q - pS(h_2 - h_1)$$

> **注意。** 气体既要顶住大气，也要托住活塞：它的压强包括 $\\frac{mg}{S}$。`,
  ),
  pistonCases,
  ([m, Scm, h1, T1, T2, Q]) => {
    const S = Scm / 1e4;
    const p = 1e5 + (m * G) / S;
    const h2 = (h1 * T2) / T1;
    const dh = (h2 - h1) / 100;
    const W = p * S * dh;
    const dU = Q - W;
    return {
      prompt: t(
        `A vertical cylinder open to the air at the top holds gas under a smooth piston of mass $${m}\\ \\mathrm{kg}$ and area $${Scm}\\ \\mathrm{cm^2}$; the gas column is $${h1}\\ \\mathrm{cm}$ high at $${T1}\\ \\mathrm{K}$. The gas is slowly heated to $${T2}\\ \\mathrm{K}$ and takes in $${Q}\\ \\mathrm{J}$ of heat. By how much does its internal energy change? (The air's pressure is $1.0 \\times 10^{5}\\ \\mathrm{Pa}$; take ${gTex}.)`,
        `上端开口的竖直汽缸中，质量为 $${m}\\ \\mathrm{kg}$、面积为 $${Scm}\\ \\mathrm{cm^2}$ 的光滑活塞下封有气体；温度为 $${T1}\\ \\mathrm{K}$ 时气柱高 $${h1}\\ \\mathrm{cm}$。缓慢加热气体到 $${T2}\\ \\mathrm{K}$，气体吸收 $${Q}\\ \\mathrm{J}$ 的热量。气体的内能变化多少？（大气压强为 $1.0 \\times 10^{5}\\ \\mathrm{Pa}$，取 ${gTex}。）`,
      ),
      answer: dU,
      unit: "J",
      mistakes: [
        miss(Q + W, "The gas does the work as it expands, so W = −pΔV: subtract it.", "气体膨胀对外做功，W = −pΔV：要减去它。"),
        miss(
          Q - 1e5 * S * dh,
          "The gas's pressure includes the piston's weight: p = p₀ + mg/S.",
          "气体压强要包括活塞的重力：p = p₀ + mg/S。",
        ),
        miss(Q, "The gas also does work as it lifts the piston.", "气体推起活塞时还对外做了功。"),
      ],
      reason: t(
        `$$p = p_0 + \\frac{mg}{S} = ${sh(p)}\\ \\mathrm{Pa}, \\qquad h_2 = ${h1} \\times \\frac{${T2}}{${T1}} = ${qv(h2, "cm")}$$

$$W_{\\text{by gas}} = pS\\Delta h = ${sh(p)} \\times ${sh(S)} \\times ${sh(dh)} = ${qv(W, "J")}, \\qquad \\Delta U = ${Q} - ${sh(W)} = ${qv(dU, "J")}$$`,
        `$$p = p_0 + \\frac{mg}{S} = ${sh(p)}\\ \\mathrm{Pa}, \\qquad h_2 = ${h1} \\times \\frac{${T2}}{${T1}} = ${qv(h2, "cm")}$$

$$W_{\\text{气体对外}} = pS\\Delta h = ${sh(p)} \\times ${sh(S)} \\times ${sh(dh)} = ${qv(W, "J")}, \\qquad \\Delta U = ${Q} - ${sh(W)} = ${qv(dU, "J")}$$`,
      ),
      check: t(
        `The temperature rose, so the internal energy must rise: $\\Delta U = ${sh(dU)}\\ \\mathrm{J}$ is positive, and less than the heat taken in. ✓`,
        `温度升高，内能必然增加：$\\Delta U = ${sh(dU)}\\ \\mathrm{J}$ 为正，且小于吸收的热量。✓`,
      ),
    };
  },
);

/** isobaricCases are α in J/K, the pressure in kPa, the starting volume in L, and the starting and final temperatures in K. */
const isobaricCases: readonly (readonly [number, number, number, number, number])[] = [
  [5, 100, 2, 300, 360],
  [3, 150, 1, 300, 400],
  [10, 200, 3, 300, 330],
  [8, 120, 4, 320, 400],
  [2, 100, 1.5, 250, 300],
  [6, 300, 1, 300, 450],
  [4, 80, 5, 280, 350],
  [12, 250, 2, 300, 340],
  [7, 110, 3.5, 290, 348],
  [9, 160, 2.5, 320, 380],
  [15, 400, 1.2, 300, 375],
  [2.5, 90, 2, 270, 360],
];

const isobaricKP = quantityKP(
  "heat-for-a-gas-at-constant-pressure",
  t("The heat for a gas at constant pressure", "气体等压变化吸收的热量"),
  both(
    gasFirstLawIntro,
    `Heat a gas with $U = \\alpha T$ at constant pressure from $T_1$ to $T_2$. Its volume grows to $V_2 = V_1\\frac{T_2}{T_1}$, so it does work $p(V_2 - V_1)$, and the heat it needs is

$$Q = \\Delta U - W = \\alpha(T_2 - T_1) + p(V_2 - V_1)$$

That is more than the $\\alpha(T_2 - T_1)$ needed at constant volume, because some of the heat goes out again as work.

> **Watch out.** At constant pressure the heat must supply the work as well as the rise in internal energy: **add** $p\\Delta V$.`,
    `在压强不变时把 $U = \\alpha T$ 的气体从 $T_1$ 加热到 $T_2$。体积增大到 $V_2 = V_1\\frac{T_2}{T_1}$，气体对外做功 $p(V_2 - V_1)$，所需热量为

$$Q = \\Delta U - W = \\alpha(T_2 - T_1) + p(V_2 - V_1)$$

这比体积不变时所需的 $\\alpha(T_2 - T_1)$ 多，因为一部分热量又以做功的方式输出了。

> **注意。** 等压时热量既要提供内能的增加，也要提供对外做的功：要**加上** $p\\Delta V$。`,
  ),
  isobaricCases,
  ([alpha, pk, V1L, T1, T2]) => {
    const p = pk * 1000;
    const V1 = V1L / 1000;
    const V2 = (V1 * T2) / T1;
    const dU = alpha * (T2 - T1);
    const Wb = p * (V2 - V1);
    const Q = dU + Wb;
    return {
      prompt: t(
        `A gas's internal energy is $U = \\alpha T$ with $\\alpha = ${alpha}\\ \\mathrm{J/K}$. At a constant pressure of $${pk}\\ \\mathrm{kPa}$ it is heated from $${T1}\\ \\mathrm{K}$ to $${T2}\\ \\mathrm{K}$; its volume at the start is $${V1L}\\ \\mathrm{L}$. How much heat does it take in?`,
        `某气体的内能 $U = \\alpha T$，$\\alpha = ${alpha}\\ \\mathrm{J/K}$。在 $${pk}\\ \\mathrm{kPa}$ 的恒定压强下把它从 $${T1}\\ \\mathrm{K}$ 加热到 $${T2}\\ \\mathrm{K}$；开始时体积为 $${V1L}\\ \\mathrm{L}$。气体吸收多少热量？`,
      ),
      answer: Q,
      unit: "J",
      mistakes: [
        miss(dU, "That would be the heat at constant volume; here the gas also does work.", "这是体积不变时的热量；这里气体还对外做功。"),
        miss(dU - Wb, "The work done by the gas must also be supplied as heat: add pΔV.", "气体对外做的功也要由热量提供：要加上 pΔV。"),
        miss(Wb, "The internal energy rises too, by α(T₂ − T₁).", "内能也增加了 α(T₂ − T₁)。"),
      ],
      reason: t(
        `$$V_2 = ${V1L} \\times \\frac{${T2}}{${T1}} = ${qv(V2 * 1000, "L")}, \\qquad p\\Delta V = ${sh(p)} \\times ${sh(V2 - V1)} = ${qv(Wb, "J")}$$

$$Q = \\alpha(T_2 - T_1) + p\\Delta V = ${alpha} \\times ${T2 - T1} + ${sh(Wb)} = ${qv(Q, "J")}$$`,
        `$$V_2 = ${V1L} \\times \\frac{${T2}}{${T1}} = ${qv(V2 * 1000, "L")}, \\qquad p\\Delta V = ${sh(p)} \\times ${sh(V2 - V1)} = ${qv(Wb, "J")}$$

$$Q = \\alpha(T_2 - T_1) + p\\Delta V = ${alpha} \\times ${T2 - T1} + ${sh(Wb)} = ${qv(Q, "J")}$$`,
      ),
      check: t(
        `First law: $\\Delta U = W + Q = -${sh(Wb)} + ${sh(Q)} = ${sh(dU)}\\ \\mathrm{J} = \\alpha\\Delta T$. ✓`,
        `第一定律：$\\Delta U = W + Q = -${sh(Wb)} + ${sh(Q)} = ${sh(dU)}\\ \\mathrm{J} = \\alpha\\Delta T$。✓`,
      ),
    };
  },
);

/** twoStepCases are the starting pressure in kPa, volume in L and temperature in K, the factor by which the pressure rises at constant volume, the factor by which the volume then grows at constant pressure, and α in J/K. */
const twoStepCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [100, 2, 300, 2, 1.5, 1],
  [100, 1, 300, 1.5, 2, 0.5],
  [200, 3, 300, 2, 2, 3],
  [150, 2, 250, 1.2, 1.5, 1.8],
  [100, 4, 320, 1.5, 1.25, 1.9],
  [120, 2.5, 300, 2.5, 1.2, 1.5],
  [80, 5, 280, 1.4, 1.5, 2.1],
  [250, 1, 300, 1.6, 1.5, 1.25],
  [100, 3, 270, 3, 1.1, 1.7],
  [300, 2, 350, 1.25, 1.6, 2.6],
  [90, 6, 300, 2, 1.3, 2.7],
  [160, 1.5, 290, 1.8, 1.4, 1.2],
];

const twoStepKP = quantityKP(
  "heat-for-a-two-step-process",
  t("The heat for a two-step process", "两步过程吸收的热量"),
  both(
    gasFirstLawIntro,
    `A gas goes from $A$ to $B$ at constant volume and then from $B$ to $C$ at constant pressure. Find each state's temperature from $\\frac{pV}{T}$ = constant, then add the steps:

$$Q = Q_{AB} + Q_{BC} = \\alpha(T_C - T_A) + p_B(V_C - V_B)$$

Only the constant-pressure step does work, at the pressure $p_B$ of that step.

> **Watch out.** The work is done at the **new** pressure $p_B$, not the starting pressure $p_A$.`,
    `气体从 $A$ 经等容过程到 $B$，再经等压过程到 $C$。先由 $\\frac{pV}{T}$ 为常量求出各状态的温度，再把两步相加：

$$Q = Q_{AB} + Q_{BC} = \\alpha(T_C - T_A) + p_B(V_C - V_B)$$

只有等压过程做功，压强是这一步的 $p_B$。

> **注意。** 做功时的压强是**新的**压强 $p_B$，不是开始的压强 $p_A$。`,
  ),
  twoStepCases,
  ([pAk, VAL, TA, f, g, alpha]) => {
    const pA = pAk * 1000;
    const VA = VAL / 1000;
    const pB = f * pA;
    const TB = f * TA;
    const VC = g * VA;
    const TC = g * TB;
    const Wb = pB * (VC - VA);
    const Q = alpha * (TC - TA) + Wb;
    return {
      prompt: t(
        `A gas with internal energy $U = \\alpha T$, $\\alpha = ${alpha}\\ \\mathrm{J/K}$, starts at $${pAk}\\ \\mathrm{kPa}$, $${VAL}\\ \\mathrm{L}$ and $${TA}\\ \\mathrm{K}$. At constant volume its pressure is raised to $${sh(f * pAk)}\\ \\mathrm{kPa}$; then at that constant pressure its volume grows to $${sh(g * VAL)}\\ \\mathrm{L}$. How much heat does it take in altogether?`,
        `内能为 $U = \\alpha T$（$\\alpha = ${alpha}\\ \\mathrm{J/K}$）的气体，开始时为 $${pAk}\\ \\mathrm{kPa}$、$${VAL}\\ \\mathrm{L}$、$${TA}\\ \\mathrm{K}$。先保持体积不变，使压强升到 $${sh(f * pAk)}\\ \\mathrm{kPa}$；再保持这个压强不变，使体积增大到 $${sh(g * VAL)}\\ \\mathrm{L}$。气体一共吸收多少热量？`,
      ),
      answer: Q,
      unit: "J",
      mistakes: [
        miss(alpha * (TC - TA), "In the second step the gas also does work, p_B(V_C − V_B).", "第二步中气体还对外做功 p_B(V_C − V_B)。"),
        miss(
          alpha * (TC - TA) + pA * (VC - VA),
          "The expansion happens at the new pressure p_B, not p_A.",
          "膨胀是在新的压强 p_B 下进行的，不是 p_A。",
        ),
        miss(
          alpha * (TC - TA) - Wb,
          "The work done by the gas must be supplied as heat: add it.",
          "气体对外做的功要由热量提供：要加上它。",
        ),
      ],
      reason: t(
        `$$T_B = ${TA} \\times ${f} = ${qv(TB, "K")}, \\qquad T_C = ${sh(TB)} \\times ${g} = ${qv(TC, "K")}$$

$$Q = \\alpha(T_C - T_A) + p_B(V_C - V_B) = ${alpha} \\times ${sh(TC - TA)} + ${sh(pB)} \\times ${sh(VC - VA)} = ${qv(Q, "J")}$$`,
        `$$T_B = ${TA} \\times ${f} = ${qv(TB, "K")}, \\qquad T_C = ${sh(TB)} \\times ${g} = ${qv(TC, "K")}$$

$$Q = \\alpha(T_C - T_A) + p_B(V_C - V_B) = ${alpha} \\times ${sh(TC - TA)} + ${sh(pB)} \\times ${sh(VC - VA)} = ${qv(Q, "J")}$$`,
      ),
      check: t(
        `The first step takes $\\alpha(T_B - T_A) = ${qv(alpha * (TB - TA), "J")}$ and the second $\\alpha(T_C - T_B) + p_B\\Delta V = ${qv(alpha * (TC - TB) + Wb, "J")}$; together $${qv(Q, "J")}$. ✓`,
        `第一步吸热 $\\alpha(T_B - T_A) = ${qv(alpha * (TB - TA), "J")}$，第二步吸热 $\\alpha(T_C - T_B) + p_B\\Delta V = ${qv(alpha * (TC - TB) + Wb, "J")}$；合计 $${qv(Q, "J")}$。✓`,
      ),
    };
  },
);

/** firstLawWithTheGasLaws teaches the first law joined to the gas laws: heating a gas under a piston, the heat at constant pressure, and a two-step process. */
export const firstLawWithTheGasLaws: TopicDef = {
  id: "first-law-with-the-gas-laws",
  title: t("The First Law with the Gas Laws", "热力学第一定律与气体实验定律"),
  summary: t(
    "Join ΔU = W + Q to the gas laws: the change of internal energy of a gas heated under a piston, the heat α(T₂ − T₁) + pΔV at constant pressure, and the heat for a constant-volume step followed by a constant-pressure one.",
    "把 ΔU = W + Q 与气体实验定律结合：活塞下被加热气体的内能变化、等压过程的热量 α(T₂ − T₁) + pΔV，以及先等容后等压过程的热量。",
  ),
  strand: "thermal",
  prerequisites: ["first-law-of-thermodynamics"],
  encompasses: [],
  intro: t(
    `The gas laws say how a gas's pressure, volume and temperature change together; the first law says where its energy goes. Most problems about gases in cylinders need both.

The gas laws give the new volume, and so the work; the temperature gives the internal energy; the first law balances the books.

In this lesson you find the change of internal energy of a gas heated under a piston, the heat a gas needs at constant pressure, and the heat for a process in two steps.`,
    `气体实验定律说明气体的压强、体积和温度怎样一起变化；热力学第一定律说明能量去了哪里。大多数汽缸中气体的问题两者都要用到。

气体实验定律给出新的体积，从而求出功；温度给出内能；第一定律把账算平。

这节课求活塞下被加热气体的内能变化、气体等压变化所需的热量，以及两步过程的热量。`,
  ),
  knowledgePoints: [pistonKP, isobaricKP, twoStepKP],
};

// Refrigerators and air conditioners

/** fridgeIntro is the shared opening of the refrigerator knowledge points. */
const fridgeIntro = t(
  `Heat does not flow by itself from cold to hot, but a **refrigerator** or **air conditioner** can move it there by using work. Each cycle its working fluid takes heat $Q_{\\text{c}}$ from the cold inside, the compressor does work $W$ on it, and it gives out heat $Q_{\\text{h}}$ to the warm outside. By conservation of energy,

$$Q_{\\text{h}} = Q_{\\text{c}} + W$$

An air conditioner's label gives its **energy efficiency ratio**, the heat removed per unit of electrical energy: $\\text{EER} = \\frac{Q_{\\text{c}}}{W}$, often 3 or more.`,
  `热量不能自发地从低温物体传到高温物体，但**电冰箱**或**空调**可以借助做功把热量搬过去。每个循环中，工作物质从低温的内部吸收热量 $Q_{\\text{c}}$，压缩机对它做功 $W$，它向高温的外部放出热量 $Q_{\\text{h}}$。由能量守恒，

$$Q_{\\text{h}} = Q_{\\text{c}} + W$$

空调的标签上标有**能效比**，即每消耗一份电能搬走的热量：$\\text{EER} = \\frac{Q_{\\text{c}}}{W}$，通常为 3 或更高。`,
);

/** outCases are the heat removed from inside per second in W, the electrical power in W and the running time in h. */
const outCases: readonly (readonly [number, number, number])[] = [
  [300, 100, 2],
  [450, 150, 1],
  [200, 80, 5],
  [3500, 1000, 3],
  [2600, 800, 4],
  [500, 120, 6],
  [5000, 1500, 2],
  [240, 60, 10],
  [3200, 1100, 1.5],
  [600, 200, 8],
  [7000, 2000, 1],
  [150, 50, 12],
];

const outKP = quantityKP(
  "heat-a-refrigerator-gives-out",
  t("The heat a refrigerator gives out", "电冰箱放出的热量"),
  both(
    fridgeIntro,
    `Running for a time $t$, a machine that removes heat from inside at a rate $P_{\\text{c}}$ and uses electrical power $P$ gives out to the outside

$$Q_{\\text{h}} = (P_{\\text{c}} + P)t$$

This is why the back of a fridge is warm, and why a fridge with its door open warms the kitchen: everything it takes from the inside comes back, plus the work.

> **Watch out.** The heat given out is **more** than the heat removed: add the work.`,
    `运行时间 $t$，以 $P_{\\text{c}}$ 的速率从内部吸热、消耗电功率 $P$ 的机器向外部放出的热量为

$$Q_{\\text{h}} = (P_{\\text{c}} + P)t$$

所以冰箱背后是热的；打开门的冰箱会使厨房变暖：它从内部取走的热量都放回来了，还要加上所做的功。

> **注意。** 放出的热量**多于**吸收的热量：要加上功。`,
  ),
  outCases,
  ([Pc, P, h]) => {
    const tt = h * 3600;
    const Qh = (Pc + P) * tt;
    return {
      prompt: t(
        `An air conditioner removes heat from a room at $${Pc}\\ \\mathrm{W}$ while drawing $${P}\\ \\mathrm{W}$ of electrical power. How much heat does it give out to the outside air in $${h}\\ \\mathrm{h}$?`,
        `一台空调以 $${Pc}\\ \\mathrm{W}$ 的速率从室内吸热，同时消耗 $${P}\\ \\mathrm{W}$ 的电功率。它在 $${h}\\ \\mathrm{h}$ 内向室外空气放出多少热量？`,
      ),
      answer: Qh / 1e6,
      unit: "MJ",
      mistakes: [
        miss((Pc * tt) / 1e6, "The heat given out includes the work done by the compressor.", "放出的热量还包括压缩机所做的功。"),
        miss(
          ((Pc - P) * tt) / 1e6,
          "Energy is conserved: the work is added to the heat removed, not taken from it.",
          "能量守恒：功要加到吸收的热量上，而不是减去。",
        ),
        miss(
          (P * tt) / 1e6,
          "The electrical energy is only part of it; the heat taken from the room comes out too.",
          "电能只是一部分；从室内吸收的热量也要放出。",
        ),
      ],
      reason: t(
        `$$Q_{\\text{h}} = (P_{\\text{c}} + P)t = (${Pc} + ${P}) \\times ${sh(tt)} = ${qv(Qh, "J")} = ${qv(Qh / 1e6, "MJ")}$$`,
        `$$Q_{\\text{h}} = (P_{\\text{c}} + P)t = (${Pc} + ${P}) \\times ${sh(tt)} = ${qv(Qh, "J")} = ${qv(Qh / 1e6, "MJ")}$$`,
      ),
      check: t(
        `The heat removed, $${qv((Pc * tt) / 1e6, "MJ")}$, and the electrical energy, $${qv((P * tt) / 1e6, "MJ")}$, add up to the heat given out. ✓`,
        `吸收的热量 $${qv((Pc * tt) / 1e6, "MJ")}$ 与电能 $${qv((P * tt) / 1e6, "MJ")}$ 之和等于放出的热量。✓`,
      ),
    };
  },
);

/** eerCases are an air conditioner's cooling power in W, its energy efficiency ratio and the running time in h. */
const eerCases: readonly (readonly [number, number, number])[] = [
  [3500, 3.5, 8],
  [2600, 3.2, 6],
  [5000, 4, 10],
  [7200, 3.6, 5],
  [2300, 2.9, 4],
  [3200, 4.2, 12],
  [12000, 3, 3],
  [2500, 5, 9],
  [4500, 3.8, 7],
  [1800, 3.4, 6],
  [6000, 4.6, 8],
  [3600, 2.8, 2],
];

const eerKP = quantityKP(
  "electricity-used-by-an-air-conditioner",
  t("The electricity an air conditioner uses", "空调消耗的电能"),
  both(
    fridgeIntro,
    `An air conditioner of cooling power $P_{\\text{c}}$ and ratio $\\text{EER}$ draws the electrical power $P = \\frac{P_{\\text{c}}}{\\text{EER}}$, so in a time $t$ it uses

$$E = \\frac{P_{\\text{c}}t}{\\text{EER}}$$

A higher ratio moves the same heat with less electricity. In kilowatt-hours, put $P$ in kW and $t$ in hours.

> **Watch out.** The cooling power is not the electrical power: **divide** by the ratio.`,
    `制冷量为 $P_{\\text{c}}$、能效比为 $\\text{EER}$ 的空调消耗的电功率为 $P = \\frac{P_{\\text{c}}}{\\text{EER}}$，所以在时间 $t$ 内消耗的电能为

$$E = \\frac{P_{\\text{c}}t}{\\text{EER}}$$

能效比越高，搬走同样多的热量用电越少。以千瓦时为单位时，$P$ 用千瓦、$t$ 用小时。

> **注意。** 制冷量不是电功率：要**除以**能效比。`,
  ),
  eerCases,
  ([Pc, eer, h]) => {
    const kWh = ((Pc / eer) * h) / 1000;
    return {
      prompt: t(
        `An air conditioner with a cooling power of $${Pc}\\ \\mathrm{W}$ has an energy efficiency ratio of $${eer}$. How much electrical energy does it use in $${h}\\ \\mathrm{h}$ of cooling?`,
        `一台空调的制冷量为 $${Pc}\\ \\mathrm{W}$，能效比为 $${eer}$。它制冷 $${h}\\ \\mathrm{h}$ 消耗多少电能？`,
      ),
      answer: kWh,
      unit: "kWh",
      mistakes: [
        miss(
          (Pc * h) / 1000,
          "The cooling power is the heat moved; the electricity used is that divided by the ratio.",
          "制冷量是搬走的热量；消耗的电能要除以能效比。",
        ),
        miss((Pc * eer * h) / 1000, "Divide by the ratio: a higher ratio means less electricity.", "要除以能效比：能效比越高，用电越少。"),
      ],
      reason: t(
        `$$P = \\frac{P_{\\text{c}}}{\\text{EER}} = \\frac{${Pc}}{${eer}} = ${qv(Pc / eer, "W")}, \\qquad E = Pt = ${sh(Pc / eer / 1000)}\\ \\mathrm{kW} \\times ${h}\\ \\mathrm{h} = ${qv(kWh, "kWh")}$$`,
        `$$P = \\frac{P_{\\text{c}}}{\\text{EER}} = \\frac{${Pc}}{${eer}} = ${qv(Pc / eer, "W")}, \\qquad E = Pt = ${sh(Pc / eer / 1000)}\\ \\mathrm{kW} \\times ${h}\\ \\mathrm{h} = ${qv(kWh, "kWh")}$$`,
      ),
      check: t(
        `The heat moved, $${sh((Pc * h) / 1000)}\\ \\mathrm{kWh}$, is $${eer}$ times the electricity used. ✓`,
        `搬走的热量 $${sh((Pc * h) / 1000)}\\ \\mathrm{kWh}$ 是所用电能的 $${eer}$ 倍。✓`,
      ),
    };
  },
);

/** freezeCases are the mass of water in kg, its starting temperature in °C, the freezer's electrical power in W and the ratio of heat removed to electrical energy. */
const freezeCases: readonly (readonly [number, number, number, number])[] = [
  [1, 20, 100, 2],
  [0.5, 25, 80, 2.5],
  [2, 15, 150, 2],
  [0.8, 30, 120, 1.5],
  [1.5, 10, 100, 3],
  [0.3, 20, 60, 2],
  [1.2, 18, 90, 2.4],
  [0.6, 12, 75, 1.8],
  [2.5, 22, 200, 2.2],
  [0.4, 35, 50, 2.6],
  [1, 5, 110, 1.6],
  [3, 16, 250, 2.8],
];

const freezeKP = quantityKP(
  "time-to-freeze-water",
  t("The time to freeze water", "使水结冰所需的时间"),
  both(
    fridgeIntro,
    `To turn water at $t\\ ^{\\circ}\\mathrm{C}$ into ice at $0\\ ^{\\circ}\\mathrm{C}$, a freezer must remove the heat to cool it and then the latent heat to freeze it:

$$Q_{\\text{c}} = m(c\\,\\Delta T + L)$$

If it removes heat at $\\varepsilon$ times its electrical power $P$, the time is $t = \\frac{Q_{\\text{c}}}{\\varepsilon P}$.

> **Watch out.** Freezing takes far more heat than cooling to $0\\ ^{\\circ}\\mathrm{C}$: do not leave out the latent heat.`,
    `要把 $t\\ ^{\\circ}\\mathrm{C}$ 的水变成 $0\\ ^{\\circ}\\mathrm{C}$ 的冰，冰柜要先取走使它降温的热量，再取走使它凝固的潜热：

$$Q_{\\text{c}} = m(c\\,\\Delta T + L)$$

如果它吸热的速率是电功率 $P$ 的 $\\varepsilon$ 倍，所需时间为 $t = \\frac{Q_{\\text{c}}}{\\varepsilon P}$。

> **注意。** 凝固所需取走的热量远多于降温到 $0\\ ^{\\circ}\\mathrm{C}$ 的热量：不要漏掉潜热。`,
  ),
  freezeCases,
  ([m, T, P, eps]) => {
    const Q = m * (C_WATER * T + L_ICE);
    const tt = Q / (eps * P);
    return {
      prompt: t(
        `A freezer draws $${P}\\ \\mathrm{W}$ and removes heat at $${eps}$ times its electrical power. How long does it take to turn $${m}\\ \\mathrm{kg}$ of water at $${T}\\ ^{\\circ}\\mathrm{C}$ into ice at $0\\ ^{\\circ}\\mathrm{C}$? (Water's specific heat capacity is $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$ and ice's latent heat of fusion $3.34 \\times 10^{5}\\ \\mathrm{J/kg}$; ignore other heat flows.)`,
        `一台冰柜的电功率为 $${P}\\ \\mathrm{W}$，吸热速率是电功率的 $${eps}$ 倍。把 $${m}\\ \\mathrm{kg}$、$${T}\\ ^{\\circ}\\mathrm{C}$ 的水变成 $0\\ ^{\\circ}\\mathrm{C}$ 的冰需要多长时间？（水的比热容为 $4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，冰的熔化热为 $3.34 \\times 10^{5}\\ \\mathrm{J/kg}$；不计其他热交换。）`,
      ),
      answer: tt / 60,
      unit: "min",
      mistakes: [
        miss(
          (m * C_WATER * T) / (eps * P) / 60,
          "Cooling to 0 °C is not enough: the water must also give up its latent heat to freeze.",
          "降到 0 °C 还不够：水还要放出潜热才能结冰。",
        ),
        miss(
          Q / P / 60,
          "The freezer removes ε times its electrical power, not just its electrical power.",
          "冰柜吸热的速率是电功率的 ε 倍，不只是电功率。",
        ),
      ],
      reason: t(
        `$$Q_{\\text{c}} = m(c\\,\\Delta T + L) = ${m} \\times (4200 \\times ${T} + 3.34 \\times 10^{5}) = ${qv(Q, "J")}$$

$$t = \\frac{Q_{\\text{c}}}{\\varepsilon P} = \\frac{${sh(Q)}}{${eps} \\times ${P}} = ${qv(tt, "s")} = ${qv(tt / 60, "min")}$$`,
        `$$Q_{\\text{c}} = m(c\\,\\Delta T + L) = ${m} \\times (4200 \\times ${T} + 3.34 \\times 10^{5}) = ${qv(Q, "J")}$$

$$t = \\frac{Q_{\\text{c}}}{\\varepsilon P} = \\frac{${sh(Q)}}{${eps} \\times ${P}} = ${qv(tt, "s")} = ${qv(tt / 60, "min")}$$`,
      ),
      check: t(
        `Freezing takes $${qv(m * L_ICE, "J")}$ of the total, far more than the $${qv(m * C_WATER * T, "J")}$ for cooling. ✓`,
        `总热量中凝固占 $${qv(m * L_ICE, "J")}$，远多于降温的 $${qv(m * C_WATER * T, "J")}$。✓`,
      ),
    };
  },
);

/** refrigeratorsAndAirConditioners teaches machines that move heat from cold to hot by work: the heat a refrigerator gives out, the electricity an air conditioner uses, and the time to freeze water. */
export const refrigeratorsAndAirConditioners: TopicDef = {
  id: "refrigerators-and-air-conditioners",
  title: t("Refrigerators and Air Conditioners", "电冰箱与空调"),
  summary: t(
    "Use Q_h = Q_c + W for machines that move heat from cold to hot: the heat an air conditioner gives out, the electricity it uses from its energy efficiency ratio, and the time a freezer takes to turn water into ice.",
    "对把热量从低温处搬到高温处的机器应用 Q_h = Q_c + W：空调放出的热量、由能效比求出的耗电量，以及冰柜把水变成冰所需的时间。",
  ),
  strand: "thermal",
  prerequisites: ["second-law-and-heat-engines"],
  encompasses: [],
  intro: t(
    `The second law says heat does not flow by itself from a cold body to a hot one. A refrigerator does exactly that, every minute, but not by itself: it uses work from the mains.

Conservation of energy then tells us where everything goes, and an air conditioner's label tells us how much heat it moves for each unit of electricity.

In this lesson you find the heat an air conditioner gives out, the electricity it uses, and the time a freezer takes to turn water into ice.`,
    `热力学第二定律说，热量不能自发地从低温物体传到高温物体。电冰箱每时每刻都在这样做，但不是自发的：它要利用电网提供的功。

能量守恒告诉我们能量都去了哪里，空调的标签告诉我们每消耗一份电能能搬走多少热量。

这节课求空调放出的热量、消耗的电能，以及冰柜把水变成冰所需的时间。`,
  ),
  knowledgePoints: [outKP, eerKP, freezeKP],
};

// Photocells and the saturation current

/** photocellIntro is the shared opening of the photocell knowledge points. */
const photocellIntro = t(
  `In a **photocell**, light falls on a metal cathode and frees photoelectrons, which an anode collects. As the forward voltage is raised the current grows until **every** freed electron reaches the anode; then it stays at the **saturation current** $I_{\\text{s}}$. Each electron carries charge $e$, so the number freed each second is

$$n = \\frac{I_{\\text{s}}}{e}$$

A photon of wavelength $\\lambda$ carries energy $h\\nu = \\frac{hc}{\\lambda}$; in electronvolts, $h\\nu \\approx \\frac{1240}{\\lambda/\\mathrm{nm}}\\ \\mathrm{eV}$.`,
  `在**光电管**中，光照射金属阴极，打出光电子，由阳极收集。正向电压增大时电流随之增大，直到打出的电子**全部**到达阳极；此后电流保持为**饱和电流** $I_{\\text{s}}$ 不变。每个电子带电荷量 $e$，所以每秒打出的电子数为

$$n = \\frac{I_{\\text{s}}}{e}$$

波长为 $\\lambda$ 的光子能量为 $h\\nu = \\frac{hc}{\\lambda}$；以电子伏为单位，$h\\nu \\approx \\frac{1240}{\\lambda/\\mathrm{nm}}\\ \\mathrm{eV}$。`,
);

/** saturationCases are saturation currents in µA. */
const saturationCases: readonly number[] = [0.32, 1.6, 4.8, 0.8, 12, 2.4, 0.16, 6.4, 20, 3.2, 9.6, 0.48];

const saturationKP = quantityKP(
  "electrons-per-second-from-a-saturation-current",
  t("Electrons per second from a saturation current", "由饱和电流求每秒发射的电子数"),
  both(
    photocellIntro,
    `The saturation current counts the electrons freed: brighter light of the same colour frees more electrons each second and gives a larger saturation current.

> **Watch out.** Put the current in amperes before dividing by $e$; a microampere is $10^{-6}\\ \\mathrm{A}$.`,
    `饱和电流反映打出的电子数：同种颜色的光越强，每秒打出的电子越多，饱和电流越大。

> **注意。** 除以 $e$ 之前先把电流换算成安培；$1\\ \\mu\\mathrm{A} = 10^{-6}\\ \\mathrm{A}$。`,
  ),
  saturationCases,
  (Iu) => {
    const I = Iu * 1e-6;
    const n = I / E_C;
    return {
      prompt: t(
        `The saturation current of a photocell is $${Iu}\\ \\mu\\mathrm{A}$. How many photoelectrons leave the cathode each second? (${eTex}.)`,
        `一个光电管的饱和电流为 $${Iu}\\ \\mu\\mathrm{A}$。阴极每秒发射多少个光电子？（${eTex}。）`,
      ),
      answer: n,
      unit: "s^-1",
      mistakes: [
        miss(Iu / E_C, "Convert microamperes to amperes first.", "先把微安换算成安培。"),
        miss(
          I * E_C,
          "The number is the charge per second divided by the charge of one electron.",
          "电子数等于每秒的电荷量除以一个电子的电荷量。",
        ),
      ],
      reason: t(
        `$$n = \\frac{I_{\\text{s}}}{e} = \\frac{${sh(I)}}{1.6 \\times 10^{-19}} = ${sh(n)}\\ \\mathrm{s^{-1}}$$`,
        `$$n = \\frac{I_{\\text{s}}}{e} = \\frac{${sh(I)}}{1.6 \\times 10^{-19}} = ${sh(n)}\\ \\mathrm{s^{-1}}$$`,
      ),
      check: t(
        `$${sh(n)}$ electrons a second, each with $1.6 \\times 10^{-19}\\ \\mathrm{C}$, carry $${qv(n * E_C, "A")}$. ✓`,
        `每秒 $${sh(n)}$ 个电子，每个带 $1.6 \\times 10^{-19}\\ \\mathrm{C}$，形成 $${qv(n * E_C, "A")}$ 的电流。✓`,
      ),
    };
  },
);

/** yieldCases are the light's power on the cathode in mW, its wavelength in nm and the saturation current in µA. */
const yieldCases: readonly (readonly [number, number, number])[] = [
  [1, 400, 3.2],
  [2, 500, 4],
  [0.5, 300, 6],
  [5, 450, 10],
  [1.5, 350, 8.4],
  [3, 420, 2.5],
  [0.8, 250, 16],
  [4, 480, 12],
  [2.5, 380, 1.6],
  [10, 520, 20],
  [0.2, 320, 1.2],
  [6, 410, 30],
];

const yieldKP = quantityKP(
  "share-of-photons-that-free-electrons",
  t("The share of photons that free electrons", "打出电子的光子所占比例"),
  both(
    photocellIntro,
    `Light of power $P$ and wavelength $\\lambda$ brings $N = \\frac{P}{hc/\\lambda} = \\frac{P\\lambda}{hc}$ photons a second. Not every photon frees an electron; the share that does is

$$\\eta = \\frac{n}{N} = \\frac{I_{\\text{s}}/e}{P\\lambda/(hc)}$$

> **Watch out.** Count both in the same way, per second: electrons from the current, photons from the power.`,
    `功率为 $P$、波长为 $\\lambda$ 的光每秒射来 $N = \\frac{P}{hc/\\lambda} = \\frac{P\\lambda}{hc}$ 个光子。并不是每个光子都能打出电子；打出电子的光子所占的比例为

$$\\eta = \\frac{n}{N} = \\frac{I_{\\text{s}}/e}{P\\lambda/(hc)}$$

> **注意。** 两者都按每秒计数：电子数由电流求，光子数由功率求。`,
  ),
  yieldCases,
  ([PmW, lnm, Iu]) => {
    const P = PmW / 1000;
    const lam = lnm * 1e-9;
    const N = (P * lam) / (H_PLANCK * C_LIGHT);
    const n = (Iu * 1e-6) / E_C;
    const eta = (n / N) * 100;
    return {
      prompt: t(
        `Light of wavelength $${lnm}\\ \\mathrm{nm}$ falls on a photocell's cathode with a power of $${PmW}\\ \\mathrm{mW}$, and the saturation current is $${Iu}\\ \\mu\\mathrm{A}$. What percentage of the photons free an electron? (${hTex}, ${cTex}, ${eTex}.)`,
        `波长为 $${lnm}\\ \\mathrm{nm}$ 的光以 $${PmW}\\ \\mathrm{mW}$ 的功率照射光电管的阴极，饱和电流为 $${Iu}\\ \\mu\\mathrm{A}$。百分之几的光子打出了电子？（${hTex}，${cTex}，${eTex}。）`,
      ),
      answer: eta,
      unit: "%",
      mistakes: [
        miss(n / N, "That is the fraction; as a percentage, multiply by 100.", "这是小数；化成百分数要乘以 100。"),
        miss(
          (N / n) * 100,
          "The ratio is upside down: electrons freed over photons arriving.",
          "比值倒过来了：应是打出的电子数除以射来的光子数。",
        ),
      ],
      reason: t(
        `$$N = \\frac{P\\lambda}{hc} = \\frac{${sh(P)} \\times ${sh(lam)}}{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}} = ${sh(N)}\\ \\mathrm{s^{-1}}, \\qquad n = \\frac{I_{\\text{s}}}{e} = ${sh(n)}\\ \\mathrm{s^{-1}}$$

$$\\eta = \\frac{n}{N} = ${qv(eta, "%")}$$`,
        `$$N = \\frac{P\\lambda}{hc} = \\frac{${sh(P)} \\times ${sh(lam)}}{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}} = ${sh(N)}\\ \\mathrm{s^{-1}}, \\qquad n = \\frac{I_{\\text{s}}}{e} = ${sh(n)}\\ \\mathrm{s^{-1}}$$

$$\\eta = \\frac{n}{N} = ${qv(eta, "%")}$$`,
      ),
      check: t(
        `Fewer electrons than photons, as there must be: the share is below $100\\%$. ✓`,
        `电子数少于光子数，理应如此：比例小于 $100\\%$。✓`,
      ),
    };
  },
);

/** anodeCases are the cathode's work function in eV, the light's wavelength in nm, the voltage between the electrodes in V, and whether the anode is the higher (forward) or lower (reverse). */
const anodeCases: readonly (readonly [number, number, number, boolean])[] = [
  [2.25, 400, 3, true],
  [2.25, 300, 1.5, false],
  [1.9, 500, 2, true],
  [4.5, 200, 1, false],
  [2.3, 350, 5, true],
  [3.2, 250, 1.2, false],
  [2.0, 450, 4, true],
  [4.2, 220, 0.8, false],
  [2.5, 310, 2.5, true],
  [1.8, 410, 0.6, false],
  [3.7, 280, 6, true],
  [2.7, 330, 0.5, false],
];

const anodeKP = quantityKP(
  "energy-of-electrons-reaching-the-anode",
  t("The energy of electrons reaching the anode", "到达阳极的电子的能量"),
  both(
    photocellIntro,
    `The fastest photoelectrons leave the cathode with $E_{\\text{k}} = h\\nu - W_0$. Between cathode and anode the field changes their energy by $eU$:

- with the anode **higher** (forward voltage), they gain $eU$: $E_{\\text{k}}' = h\\nu - W_0 + eU$;
- with the anode **lower** (reverse voltage, less than the stopping voltage), they lose $eU$: $E_{\\text{k}}' = h\\nu - W_0 - eU$.

In electronvolts, a voltage of $U$ volts changes the energy by $U$ electronvolts.

> **Watch out.** First take off the work function, then add or subtract $eU$ according to which electrode is higher.`,
    `最快的光电子离开阴极时的动能为 $E_{\\text{k}} = h\\nu - W_0$。在阴极和阳极之间，电场使它们的能量改变 $eU$：

- 阳极电势**高**（正向电压）时，增加 $eU$：$E_{\\text{k}}' = h\\nu - W_0 + eU$；
- 阳极电势**低**（反向电压，小于遏止电压）时，减少 $eU$：$E_{\\text{k}}' = h\\nu - W_0 - eU$。

以电子伏为单位，$U$ 伏的电压使能量改变 $U$ 电子伏。

> **注意。** 先减去逸出功，再根据哪个电极电势高加上或减去 $eU$。`,
  ),
  anodeCases,
  ([W0, lnm, U, forward]) => {
    const hv = 1240 / lnm;
    const Ek = hv - W0;
    const Ea = forward ? Ek + U : Ek - U;
    return {
      prompt: t(
        `Light of wavelength $${lnm}\\ \\mathrm{nm}$ falls on a photocell's cathode, whose work function is $${W0}\\ \\mathrm{eV}$. The anode is $${U}\\ \\mathrm{V}$ ${forward ? "higher" : "lower"} in potential than the cathode. What is the greatest kinetic energy of the electrons that reach the anode? (Take $hc = 1240\\ \\mathrm{eV \\cdot nm}$.)`,
        `波长为 $${lnm}\\ \\mathrm{nm}$ 的光照射光电管的阴极，阴极的逸出功为 $${W0}\\ \\mathrm{eV}$。阳极电势比阴极${forward ? "高" : "低"} $${U}\\ \\mathrm{V}$。到达阳极的电子的最大动能是多少？（取 $hc = 1240\\ \\mathrm{eV \\cdot nm}$。）`,
      ),
      answer: Ea,
      unit: "eV",
      mistakes: [
        miss(Ek, "The field between the electrodes changes the electrons' energy by eU.", "两极间的电场使电子的能量改变 eU。"),
        miss(
          forward ? Ek - U : Ek + U,
          forward
            ? "With the anode higher, the field speeds the electrons up."
            : "With the anode lower, the field slows the electrons down.",
          forward ? "阳极电势高时，电场使电子加速。" : "阳极电势低时，电场使电子减速。",
        ),
        miss(
          forward ? hv + U : hv - U,
          "Part of the photon's energy, the work function, is spent freeing the electron.",
          "光子能量中有一部分即逸出功用来使电子逸出。",
        ),
      ],
      reason: t(
        `$$h\\nu = \\frac{1240}{${lnm}} = ${qv(hv, "eV")}, \\qquad E_{\\text{k}} = ${sh(hv)} - ${W0} = ${qv(Ek, "eV")}$$

$$E_{\\text{k}}' = ${sh(Ek)} ${forward ? "+" : "-"} ${U} = ${qv(Ea, "eV")}$$`,
        `$$h\\nu = \\frac{1240}{${lnm}} = ${qv(hv, "eV")}, \\qquad E_{\\text{k}} = ${sh(hv)} - ${W0} = ${qv(Ek, "eV")}$$

$$E_{\\text{k}}' = ${sh(Ek)} ${forward ? "+" : "-"} ${U} = ${qv(Ea, "eV")}$$`,
      ),
      check: t(
        forward
          ? `The forward voltage only adds energy, so the answer is more than $E_{\\text{k}} = ${sh(Ek)}\\ \\mathrm{eV}$. ✓`
          : `The reverse voltage $${U}\\ \\mathrm{V}$ is below the stopping voltage $${sh(Ek)}\\ \\mathrm{V}$, so some electrons still arrive, with less energy. ✓`,
        forward
          ? `正向电压只会增加能量，所以结果大于 $E_{\\text{k}} = ${sh(Ek)}\\ \\mathrm{eV}$。✓`
          : `反向电压 $${U}\\ \\mathrm{V}$ 小于遏止电压 $${sh(Ek)}\\ \\mathrm{V}$，所以仍有电子到达，能量减小了。✓`,
      ),
    };
  },
);

/** photocellsAndSaturationCurrent teaches what a photocell's current counts: electrons per second from the saturation current, the share of photons that free electrons, and the energy of electrons reaching the anode. */
export const photocellsAndSaturationCurrent: TopicDef = {
  id: "photocells-and-saturation-current",
  title: t("Photocells and the Saturation Current", "光电管与饱和电流"),
  summary: t(
    "Count with a photocell: electrons per second I_s/e from the saturation current, the share of photons that free an electron, and the kinetic energy hν − W₀ ± eU of electrons reaching the anode.",
    "用光电管计数：由饱和电流求每秒发射的电子数 I_s/e、打出电子的光子所占比例，以及到达阳极的电子的动能 hν − W₀ ± eU。",
  ),
  strand: "modern",
  prerequisites: ["stopping-voltage-and-photoelectric-graphs"],
  encompasses: [],
  intro: t(
    `A photocell turns light into a current, and the current tells us how many electrons the light frees. Comparing that with the number of photons arriving shows how good the cathode is.

The voltage between the electrodes then speeds the electrons up or slows them down on their way across.

In this lesson you find the electrons freed each second from the saturation current, the share of photons that free an electron, and the energy of the electrons that reach the anode.`,
    `光电管把光变成电流，而电流告诉我们光打出了多少电子。把它与射来的光子数比较，就能看出阴极的性能。

两极之间的电压又使电子在途中加速或减速。

这节课由饱和电流求每秒打出的电子数，求打出电子的光子所占比例，以及到达阳极的电子的能量。`,
  ),
  knowledgePoints: [saturationKP, yieldKP, anodeKP],
};

// Artificial transmutation and the neutron

/** nucleiIntro is the shared opening of the knowledge points on artificial transmutation and the neutron. */
const nucleiIntro = t(
  `In 1919 Rutherford fired $\\alpha$ particles at nitrogen and knocked out protons: the first **artificial transmutation** of one element into another. In 1932 Chadwick found that the strange radiation from beryllium struck by $\\alpha$ particles was a stream of uncharged particles of about the proton's mass, **neutrons**. In every nuclear reaction the mass numbers and the charge numbers balance, and the energy released is

$$Q = (m_{\\text{before}} - m_{\\text{after}})c^2, \\qquad 1\\ \\mathrm{u} \\leftrightarrow 931.5\\ \\mathrm{MeV}$$`,
  `1919 年，卢瑟福用 $\\alpha$ 粒子轰击氮，打出了质子：这是第一次用**人工方法**使一种元素变成另一种元素。1932 年，查德威克发现 $\\alpha$ 粒子轰击铍时产生的奇怪射线是一束不带电、质量与质子相近的粒子流，即**中子**。在每个核反应中，质量数和电荷数都守恒，释放的能量为

$$Q = (m_{\\text{前}} - m_{\\text{后}})c^2, \\qquad 1\\ \\mathrm{u} \\leftrightarrow 931.5\\ \\mathrm{MeV}$$`,
);

/** recoilCases are a target nucleus's name in both locales, its mass in u, the neutrons' speed in units of 10⁷ m/s and the neutron's mass in u used to make the data. */
const recoilCases: readonly (readonly [string, string, number, number, number])[] = [
  ["nitrogen", "氮", 14, 3.5, 1.15],
  ["carbon", "碳", 12, 3, 1.05],
  ["helium", "氦", 4, 2, 0.95],
  ["beryllium", "铍", 9, 2.5, 1.1],
  ["oxygen", "氧", 16, 4, 1.0],
  ["lithium", "锂", 7, 1.5, 0.9],
  ["nitrogen", "氮", 14, 2, 0.98],
  ["carbon", "碳", 12, 4.5, 1.2],
  ["helium", "氦", 4, 3, 1.08],
  ["oxygen", "氧", 16, 2.5, 1.12],
  ["beryllium", "铍", 9, 3.2, 0.93],
  ["lithium", "锂", 7, 4, 1.03],
];

const recoilKP = quantityKP(
  "mass-of-the-neutron-from-recoils",
  t("The mass of the neutron from recoils", "由反冲速度求中子的质量"),
  both(
    nucleiIntro,
    `Chadwick weighed the neutron with collisions. A neutron of mass $m$ and speed $v$ hitting a nucleus of mass $M$ at rest head-on and elastically gives it the greatest recoil speed

$$v' = \\frac{2m}{m + M}v$$

Doing this with hydrogen ($M = 1\\ \\mathrm{u}$) and with a heavier nucleus of mass $M$, the unknown $v$ cancels in the ratio $R = \\frac{v_{\\text{H}}}{v_{M}} = \\frac{m + M}{m + 1}$, so

$$m = \\frac{M - R}{R - 1}\\ \\mathrm{u}$$

> **Watch out.** The recoil speeds are not inversely as the masses: the neutron's own mass $m$ appears in both denominators.`,
    `查德威克用碰撞“称”出了中子的质量。质量为 $m$、速度为 $v$ 的中子与质量为 $M$ 的静止原子核发生弹性正碰，使后者获得最大的反冲速度

$$v' = \\frac{2m}{m + M}v$$

分别用氢核（$M = 1\\ \\mathrm{u}$）和质量为 $M$ 的较重原子核做实验，在比值 $R = \\frac{v_{\\text{H}}}{v_{M}} = \\frac{m + M}{m + 1}$ 中未知的 $v$ 消去了，所以

$$m = \\frac{M - R}{R - 1}\\ \\mathrm{u}$$

> **注意。** 反冲速度并不与质量成反比：两个分母中都有中子自身的质量 $m$。`,
  ),
  recoilCases,
  ([en, zh, M, v7, m0]) => {
    const v = v7 * 1e7;
    const vH = r3((2 * m0 * v) / (m0 + 1));
    const vM = r3((2 * m0 * v) / (m0 + M));
    const R = vH / vM;
    const m = (M - R) / (R - 1);
    const Rs = vM / vH;
    return {
      prompt: t(
        `Neutrons, all of the same speed, strike hydrogen nuclei ($1\\ \\mathrm{u}$) and, in a second experiment, ${en} nuclei ($${M}\\ \\mathrm{u}$), both at rest. The greatest recoil speeds are $${sh(vH)}\\ \\mathrm{m/s}$ for hydrogen and $${sh(vM)}\\ \\mathrm{m/s}$ for ${en}. Taking the fastest recoils to come from head-on elastic collisions, what is the neutron's mass, in u?`,
        `速度相同的中子分别轰击静止的氢核（$1\\ \\mathrm{u}$）和静止的${zh}核（$${M}\\ \\mathrm{u}$）。氢核的最大反冲速度为 $${sh(vH)}\\ \\mathrm{m/s}$，${zh}核的为 $${sh(vM)}\\ \\mathrm{m/s}$。认为最大的反冲速度来自弹性正碰，中子的质量是多少（以 u 为单位）？`,
      ),
      answer: m,
      unit: "",
      mistakes: [
        miss(
          M / R,
          "The recoil speeds are not inversely as the target masses: the neutron's mass is in both denominators.",
          "反冲速度并不与靶核质量成反比：两个分母中都有中子的质量。",
        ),
        miss(
          (M - Rs) / (Rs - 1),
          "The ratio is upside down: hydrogen, the lighter target, recoils faster.",
          "比值倒过来了：较轻的氢核反冲得更快。",
        ),
      ],
      reason: t(
        `$$R = \\frac{v_{\\text{H}}}{v_{M}} = \\frac{${sh(vH)}}{${sh(vM)}} = ${sh(R, 4)}, \\qquad m = \\frac{M - R}{R - 1} = \\frac{${M} - ${sh(R, 4)}}{${sh(R, 4)} - 1} = ${sh(m)}\\ \\mathrm{u}$$`,
        `$$R = \\frac{v_{\\text{H}}}{v_{M}} = \\frac{${sh(vH)}}{${sh(vM)}} = ${sh(R, 4)}, \\qquad m = \\frac{M - R}{R - 1} = \\frac{${M} - ${sh(R, 4)}}{${sh(R, 4)} - 1} = ${sh(m)}\\ \\mathrm{u}$$`,
      ),
      check: t(
        `With $m = ${sh(m)}$, $\\frac{m + ${M}}{m + 1} = ${sh((m + M) / (m + 1), 4)}$, the measured ratio; and $m$ is close to a proton's mass, as Chadwick found. ✓`,
        `取 $m = ${sh(m)}$，$\\frac{m + ${M}}{m + 1} = ${sh((m + M) / (m + 1), 4)}$，正是测得的比值；$m$ 与质子质量相近，与查德威克的结果一致。✓`,
      ),
    };
  },
);

/** Reaction is a nuclear reaction written in LaTeX, with the masses in u of what goes in and what comes out. */
interface Reaction {
  readonly tex: string;
  readonly before: readonly number[];
  readonly after: readonly number[];
}

/** reactions are twelve nuclear reactions with atomic masses in u. */
const reactions: readonly Reaction[] = [
  {
    tex: "^{14}_{7}\\mathrm{N} + ^{4}_{2}\\mathrm{He} \\to ^{17}_{8}\\mathrm{O} + ^{1}_{1}\\mathrm{H}",
    before: [14.003074, 4.002603],
    after: [16.999132, 1.007825],
  },
  {
    tex: "^{9}_{4}\\mathrm{Be} + ^{4}_{2}\\mathrm{He} \\to ^{12}_{6}\\mathrm{C} + ^{1}_{0}\\mathrm{n}",
    before: [9.012183, 4.002603],
    after: [12.0, 1.008665],
  },
  {
    tex: "^{27}_{13}\\mathrm{Al} + ^{4}_{2}\\mathrm{He} \\to ^{30}_{15}\\mathrm{P} + ^{1}_{0}\\mathrm{n}",
    before: [26.981538, 4.002603],
    after: [29.978314, 1.008665],
  },
  {
    tex: "^{7}_{3}\\mathrm{Li} + ^{1}_{1}\\mathrm{H} \\to 2\\,^{4}_{2}\\mathrm{He}",
    before: [7.016003, 1.007825],
    after: [4.002603, 4.002603],
  },
  {
    tex: "^{6}_{3}\\mathrm{Li} + ^{1}_{0}\\mathrm{n} \\to ^{4}_{2}\\mathrm{He} + ^{3}_{1}\\mathrm{H}",
    before: [6.015123, 1.008665],
    after: [4.002603, 3.016049],
  },
  {
    tex: "^{10}_{5}\\mathrm{B} + ^{1}_{0}\\mathrm{n} \\to ^{7}_{3}\\mathrm{Li} + ^{4}_{2}\\mathrm{He}",
    before: [10.012937, 1.008665],
    after: [7.016003, 4.002603],
  },
  {
    tex: "^{14}_{7}\\mathrm{N} + ^{1}_{0}\\mathrm{n} \\to ^{14}_{6}\\mathrm{C} + ^{1}_{1}\\mathrm{H}",
    before: [14.003074, 1.008665],
    after: [14.003242, 1.007825],
  },
  {
    tex: "^{2}_{1}\\mathrm{H} + ^{2}_{1}\\mathrm{H} \\to ^{3}_{2}\\mathrm{He} + ^{1}_{0}\\mathrm{n}",
    before: [2.014102, 2.014102],
    after: [3.016029, 1.008665],
  },
  {
    tex: "^{19}_{9}\\mathrm{F} + ^{1}_{1}\\mathrm{H} \\to ^{16}_{8}\\mathrm{O} + ^{4}_{2}\\mathrm{He}",
    before: [18.998403, 1.007825],
    after: [15.994915, 4.002603],
  },
  {
    tex: "^{3}_{2}\\mathrm{He} + ^{2}_{1}\\mathrm{H} \\to ^{4}_{2}\\mathrm{He} + ^{1}_{1}\\mathrm{H}",
    before: [3.016029, 2.014102],
    after: [4.002603, 1.007825],
  },
  {
    tex: "^{2}_{1}\\mathrm{H} + ^{3}_{1}\\mathrm{H} \\to ^{4}_{2}\\mathrm{He} + ^{1}_{0}\\mathrm{n}",
    before: [2.014102, 3.016049],
    after: [4.002603, 1.008665],
  },
  {
    tex: "^{11}_{5}\\mathrm{B} + ^{1}_{1}\\mathrm{H} \\to 3\\,^{4}_{2}\\mathrm{He}",
    before: [11.009305, 1.007825],
    after: [4.002603, 4.002603, 4.002603],
  },
];

/** sum adds a list of numbers. */
const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);

const qKP = quantityKP(
  "energy-balance-of-a-nuclear-reaction",
  t("The energy balance of a nuclear reaction", "核反应的能量收支"),
  both(
    nucleiIntro,
    `Add the masses before and after. If the products are lighter, the reaction **releases** energy; if they are heavier, as in Rutherford's first transmutation, the bombarding particle must **supply** it, and $Q$ is negative.

> **Watch out.** Use the masses, not the mass numbers, which always balance; and turn the mass difference in u into MeV with $931.5$.`,
    `把反应前后的质量分别相加。如果产物更轻，反应**放出**能量；如果产物更重，比如卢瑟福的第一个人工转变，就要由入射粒子**提供**能量，$Q$ 为负。

> **注意。** 要用质量，不要用质量数，质量数总是守恒的；还要用 $931.5$ 把以 u 为单位的质量差换算成 MeV。`,
  ),
  reactions,
  (r) => {
    const mb = sum(r.before);
    const ma = sum(r.after);
    const dm = mb - ma;
    const Q = dm * U_MEV;
    const list = (xs: readonly number[]): string => xs.map((x) => x.toFixed(6)).join(" + ");
    return {
      prompt: t(
        `For the reaction $${r.tex}$, the atomic masses before are $${list(r.before)}\\ \\mathrm{u}$ and after are $${list(r.after)}\\ \\mathrm{u}$. How much energy does the reaction release? (Take $1\\ \\mathrm{u}$ as $931.5\\ \\mathrm{MeV}$; give energy that must be supplied as a negative value.)`,
        `对于核反应 $${r.tex}$，反应前的原子质量为 $${list(r.before)}\\ \\mathrm{u}$，反应后为 $${list(r.after)}\\ \\mathrm{u}$。这个反应放出多少能量？（$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$；需要吸收的能量记为负值。）`,
      ),
      answer: Q,
      unit: "MeV",
      mistakes: [
        miss(
          -Q,
          "Q is the mass before minus the mass after: lighter products mean energy released.",
          "Q 等于反应前的质量减去反应后的质量：产物更轻，就放出能量。",
        ),
        miss(dm, "That is the mass difference in u; multiply by 931.5 for MeV.", "这是以 u 为单位的质量差；乘以 931.5 才是 MeV。"),
      ],
      reason: t(
        `$$\\Delta m = ${mb.toFixed(6)} - ${ma.toFixed(6)} = ${dm.toFixed(6)}\\ \\mathrm{u}, \\qquad Q = ${dm.toFixed(6)} \\times 931.5 = ${qv(Q, "MeV")}$$`,
        `$$\\Delta m = ${mb.toFixed(6)} - ${ma.toFixed(6)} = ${dm.toFixed(6)}\\ \\mathrm{u}, \\qquad Q = ${dm.toFixed(6)} \\times 931.5 = ${qv(Q, "MeV")}$$`,
      ),
      check: t(
        Q > 0
          ? `The products are lighter, so energy is released and $Q$ is positive. ✓`
          : `The products are heavier, so energy must be supplied and $Q$ is negative. ✓`,
        Q > 0 ? `产物更轻，所以放出能量，$Q$ 为正。✓` : `产物更重，所以要吸收能量，$Q$ 为负。✓`,
      ),
    };
  },
);

/** moderatorCases are a moderator's name in both locales, the mass number of its nuclei, a neutron's starting energy in MeV and the number of head-on collisions. */
const moderatorCases: readonly (readonly [string, string, number, number, number])[] = [
  ["graphite (carbon-12)", "石墨（碳 12）", 12, 2, 10],
  ["heavy water (deuterium)", "重水（氘）", 2, 2, 5],
  ["beryllium", "铍", 9, 1, 8],
  ["graphite (carbon-12)", "石墨（碳 12）", 12, 1, 20],
  ["heavy water (deuterium)", "重水（氘）", 2, 1.5, 7],
  ["beryllium", "铍", 9, 2, 15],
  ["graphite (carbon-12)", "石墨（碳 12）", 12, 3, 30],
  ["heavy water (deuterium)", "重水（氘）", 2, 3, 9],
  ["beryllium", "铍", 9, 1.5, 4],
  ["graphite (carbon-12)", "石墨（碳 12）", 12, 0.5, 6],
  ["oxygen-16", "氧 16", 16, 2, 12],
  ["oxygen-16", "氧 16", 16, 1, 25],
];

const moderatorKP = quantityKP(
  "slowing-neutrons-in-a-moderator",
  t("Slowing neutrons in a moderator", "中子在慢化剂中减速"),
  both(
    nucleiIntro,
    `A reactor needs slow neutrons, but fission gives fast ones, so they are slowed in a **moderator** by collisions with its nuclei. In a head-on elastic collision with a nucleus of mass number $A$ at rest, a neutron's velocity becomes $\\frac{1 - A}{1 + A}v$, so it keeps the fraction

$$\\left(\\frac{A - 1}{A + 1}\\right)^2$$

of its kinetic energy, and after $n$ such collisions $E_n = E_0\\left(\\frac{A - 1}{A + 1}\\right)^{2n}$. Light nuclei take the most energy each time.

> **Watch out.** The energy goes with the **square** of the speed, and each collision multiplies by the fraction again.`,
    `反应堆需要慢中子，而裂变产生的是快中子，所以要让它们在**慢化剂**中与原子核碰撞而减速。中子与质量数为 $A$ 的静止原子核发生弹性正碰后，速度变为 $\\frac{1 - A}{1 + A}v$，所以动能剩下

$$\\left(\\frac{A - 1}{A + 1}\\right)^2$$

经过 $n$ 次这样的碰撞，$E_n = E_0\\left(\\frac{A - 1}{A + 1}\\right)^{2n}$。轻原子核每次带走的能量最多。

> **注意。** 动能与速度的**平方**成正比，每次碰撞都要再乘一次这个比例。`,
  ),
  moderatorCases,
  ([en, zh, A, E0, n]) => {
    const f = (A - 1) / (A + 1);
    const En = E0 * 1e6 * f ** (2 * n);
    return {
      prompt: t(
        `A neutron of $${E0}\\ \\mathrm{MeV}$ is slowed in ${en}. If it makes $${n}$ head-on elastic collisions with nuclei of mass number $${A}$ at rest, what is its kinetic energy afterwards?`,
        `一个 $${E0}\\ \\mathrm{MeV}$ 的中子在${zh}中减速。如果它与质量数为 $${A}$ 的静止原子核发生 $${n}$ 次弹性正碰，之后它的动能是多少？`,
      ),
      answer: En,
      unit: "eV",
      mistakes: [
        miss(
          E0 * 1e6 * f ** 2,
          "That is after one collision; each of the n collisions multiplies by the fraction.",
          "这是一次碰撞后的结果；n 次碰撞每次都要乘以这个比例。",
        ),
        miss(
          E0 * 1e6 * f ** n,
          "The energy goes with the square of the speed: the fraction kept each time is ((A − 1)/(A + 1))².",
          "动能与速度的平方成正比：每次剩下的比例是 ((A − 1)/(A + 1))²。",
        ),
      ],
      reason: t(
        `$$\\left(\\frac{A - 1}{A + 1}\\right)^2 = \\left(\\frac{${A - 1}}{${A + 1}}\\right)^2 = ${sh(f * f, 4)}, \\qquad E_n = ${E0} \\times 10^{6} \\times ${sh(f * f, 4)}^{${n}} = ${qv(En, "eV")}$$`,
        `$$\\left(\\frac{A - 1}{A + 1}\\right)^2 = \\left(\\frac{${A - 1}}{${A + 1}}\\right)^2 = ${sh(f * f, 4)}, \\qquad E_n = ${E0} \\times 10^{6} \\times ${sh(f * f, 4)}^{${n}} = ${qv(En, "eV")}$$`,
      ),
      check: t(
        `Each collision keeps $${sh(f * f * 100)}\\%$, so after $${n}$ the neutron has $${sh((En / (E0 * 1e6)) * 100)}\\%$ of its first energy. ✓`,
        `每次碰撞剩下 $${sh(f * f * 100)}\\%$，所以 $${n}$ 次后中子剩下最初能量的 $${sh((En / (E0 * 1e6)) * 100)}\\%$。✓`,
      ),
    };
  },
);

/** artificialTransmutationAndTheNeutron teaches the discovery of the neutron and artificial transmutation: the neutron's mass from recoils, the energy balance of a reaction, and slowing neutrons in a moderator. */
export const artificialTransmutationAndTheNeutron: TopicDef = {
  id: "artificial-transmutation-and-the-neutron",
  title: t("Artificial Transmutation and the Neutron", "原子核的人工转变与中子"),
  summary: t(
    "Follow how nuclei were changed and the neutron found: Chadwick's mass of the neutron from recoil speeds, the energy Q = Δm × 931.5 MeV released or needed by a reaction, and the energy left after collisions in a moderator.",
    "了解原子核的人工转变和中子的发现：由反冲速度求中子质量（查德威克的方法）、核反应放出或吸收的能量 Q = Δm × 931.5 MeV，以及中子在慢化剂中碰撞后剩下的能量。",
  ),
  strand: "modern",
  prerequisites: ["nuclear-binding-energy", "elastic-and-inelastic-collisions"],
  encompasses: [],
  intro: t(
    `For centuries alchemists tried to turn one element into another. In 1919 Rutherford did it, by firing α particles at nitrogen; within twenty years such reactions had revealed the neutron and led to nuclear reactors.

The tools are the ones you already have: conservation of momentum and energy in collisions, and the equivalence of mass and energy.

In this lesson you find the neutron's mass as Chadwick did, the energy a nuclear reaction releases or needs, and how quickly a moderator slows neutrons down.`,
    `几百年来，炼金术士一直想把一种元素变成另一种元素。1919 年，卢瑟福用 α 粒子轰击氮做到了这一点；不到二十年，这类反应就揭示了中子，并导致了核反应堆的出现。

所用的工具你都已经具备：碰撞中的动量守恒和能量守恒，以及质能关系。

这节课像查德威克那样求中子的质量，求核反应放出或吸收的能量，并看看慢化剂使中子减速有多快。`,
  ),
  knowledgePoints: [recoilKP, qKP, moderatorKP],
};

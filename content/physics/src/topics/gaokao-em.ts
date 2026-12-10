import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: exam topics of electricity and magnetism, calculations in parts in the style of the papers.

const n = (x: number | string): Q => toQ(String(x));
const half = n("0.5");

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

/** sq is √x to ten significant figures. */
const sq = (x: Q): Q => sci(Math.sqrt(x.toNumber()));

// Accelerated, then deflected

const deflectCases = [
  [500, 20, 10, 2],
  [1000, 50, 8, 2],
  [400, 30, 6, 2],
  [800, 40, 10, 3],
  [200, 10, 5, 1],
  [600, 60, 12, 4],
  [1000, 100, 10, 4],
  [300, 15, 8, 2],
  [1200, 80, 10, 3],
  [250, 25, 5, 2],
  [900, 90, 6, 2],
  [1500, 120, 10, 4],
] as const;
const ratios = ["1e8", "2e8", "5e7", "4e7"] as const;

const deflectScene = (qm: string, U1: number, U2: number, L: number, d: number, screen?: number): Text =>
  t(
    `A positive particle with charge-to-mass ratio $\\frac{q}{m} = ${qty(qm, "C/kg")}$ starts from rest, is accelerated through $U_1 = ${qty(U1, "V")}$, then enters midway between two parallel plates along their axis. The plates are $L = ${qty(L, "cm")}$ long and $d = ${qty(d, "cm")}$ apart, with $U_2 = ${qty(U2, "V")}$ across them, and the particle leaves from between them.${screen === undefined ? "" : ` A screen stands $D = ${qty(screen, "cm")}$ beyond the end of the plates, perpendicular to their axis.`} Gravity is neglected.`,
    `比荷 $\\frac{q}{m} = ${qty(qm, "C/kg")}$ 的带正电粒子从静止开始经 $U_1 = ${qty(U1, "V")}$ 的电压加速后，沿中线射入两平行金属板之间。板长 $L = ${qty(L, "cm")}$，板间距 $d = ${qty(d, "cm")}$，两板间电压 $U_2 = ${qty(U2, "V")}$，粒子能从板间射出。${screen === undefined ? "" : `在板右端外 $D = ${qty(screen, "cm")}$ 处有一块垂直于中线的荧光屏。`}不计重力。`,
  );

const sideways = (U1: number, U2: number, L: number, d: number) => {
  const y = n(U2 * L * L).div(n(4 * d * U1));
  return {
    y,
    problem: quantityProblem({
      prompt: t("How far sideways is the particle displaced when it leaves the plates?", "粒子射出两板时的侧移量是多少？"),
      answer: y,
      unit: "cm",
      mistakes: [
        {
          value: y.mul(n(2)),
          why: t(
            "The sideways distance is $\\frac{1}{2}at^2$: keep the $\\frac{1}{2}$.",
            "侧移量是 $\\frac{1}{2}at^2$：不要漏掉 $\\frac{1}{2}$。",
          ),
        },
        {
          value: n(U2 * L * L).div(n(4 * d * U2)),
          why: t("$U_1$ accelerates and $U_2$ deflects: put each in its place.", "$U_1$ 加速、$U_2$ 偏转：不要用错。"),
        },
      ],
      solution: t(
        `Accelerated, $qU_1 = \\tfrac{1}{2}mv_0^2$. Between the plates it takes $t = \\frac{L}{v_0}$ and accelerates sideways at $a = \\frac{qU_2}{md}$, so

$$y = \\tfrac{1}{2}at^2 = \\frac{U_2 L^2}{4dU_1} = \\frac{${U2}\\times${L}^2}{4\\times${d}\\times${U1}}\\ \\mathrm{cm} ${approx(y)} ${qty(y, "cm")},$$

whatever the particle's charge and mass.

**Check.** It is less than $\\frac{d}{2} = ${show(n(d).div(n(2)))}\\ \\mathrm{cm}$, so the particle does leave the plates. ✓`,
        `加速过程 $qU_1 = \\tfrac{1}{2}mv_0^2$。在板间运动时间 $t = \\frac{L}{v_0}$，侧向加速度 $a = \\frac{qU_2}{md}$，所以

$$y = \\tfrac{1}{2}at^2 = \\frac{U_2 L^2}{4dU_1} = \\frac{${U2}\\times${L}^2}{4\\times${d}\\times${U1}}\\ \\mathrm{cm} ${approx(y)} ${qty(y, "cm")},$$

与粒子的电荷量和质量无关。

**检验。** 它小于 $\\frac{d}{2} = ${show(n(d).div(n(2)))}\\ \\mathrm{cm}$，粒子确实能射出两板。✓`,
      ),
    }),
  };
};

const deflectExplanation = t(
  `A particle accelerated through $U_1$ and then deflected between plates is the commonest field question of the papers:

1. **Acceleration**: $qU_1 = \\tfrac{1}{2}mv_0^2$, so $v_0 = \\sqrt{\\frac{2qU_1}{m}}$.
2. **Deflection**: across the plates it moves like a projectile, $t = \\frac{L}{v_0}$, $a = \\frac{qU_2}{md}$, and $y = \\frac{U_2L^2}{4dU_1}$, $\\tan\\theta = \\frac{U_2L}{2dU_1}$.
3. **Beyond the plates** it moves straight, as if from the **midpoint** of the plates, so on a screen $D$ away $Y = \\left(\\frac{L}{2} + D\\right)\\tan\\theta$.

> **Watch out.** $y$ and $\\theta$ depend only on the voltages and the plates, not on $q$ or $m$: every particle accelerated through the same $U_1$ follows the same path.`,
  `粒子先经电压 $U_1$ 加速，再在平行板间偏转，是高考最常见的电场题：

1. **加速**：$qU_1 = \\tfrac{1}{2}mv_0^2$，所以 $v_0 = \\sqrt{\\frac{2qU_1}{m}}$。
2. **偏转**：在板间做类平抛运动，$t = \\frac{L}{v_0}$，$a = \\frac{qU_2}{md}$，$y = \\frac{U_2L^2}{4dU_1}$，$\\tan\\theta = \\frac{U_2L}{2dU_1}$。
3. **出板后**做匀速直线运动，好像从板的**中点**沿直线射出，所以在距板端 $D$ 的屏上 $Y = \\left(\\frac{L}{2} + D\\right)\\tan\\theta$。

> **注意。** $y$ 和 $\\theta$ 只与电压和极板有关，与 $q$、$m$ 无关：经同一电压 $U_1$ 加速的粒子运动轨迹都相同。`,
);

const deflectKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Speed after acceleration and the sideways displacement", "加速后的速度与侧移量"),
  explanation: deflectExplanation,
  generate(rng) {
    const [U1, U2, L, d] = rng.cycle(deflectCases);
    const qm = rng.pick(ratios);
    const v0 = sq(n(2).mul(n(qm)).mul(n(U1)));
    return multistep({ prompt: deflectScene(qm, U1, U2, L, d) }, [
      part(
        quantityProblem({
          prompt: t("With what speed does it enter the plates?", "粒子射入两板时的速度是多大？"),
          answer: v0,
          unit: "m/s",
          mistakes: [
            {
              value: sq(n(qm).mul(n(U1))),
              why: t(
                "$qU_1 = \\frac{1}{2}mv_0^2$, so $v_0^2 = \\frac{2qU_1}{m}$: keep the 2.",
                "$qU_1 = \\frac{1}{2}mv_0^2$，所以 $v_0^2 = \\frac{2qU_1}{m}$：不要漏掉 2。",
              ),
            },
          ],
          solution: t(
            `The field does work $qU_1$, which becomes kinetic energy:

$$qU_1 = \\tfrac{1}{2}mv_0^2 \\;\\Rightarrow\\; v_0 = \\sqrt{2\\cdot\\frac{q}{m}\\cdot U_1} = \\sqrt{2\\times${show(n(qm))}\\times${U1}} ${approx(v0)} ${qty(v0, "m/s")}.$$

**Check.** $\\frac{v_0^2}{2U_1} = \\frac{(${show(v0)})^2}{${2 * U1}} ${approx(n(qm))} ${show(n(qm))}\\ \\mathrm{C/kg}$, the ratio given. ✓`,
            `电场力做功 $qU_1$，转化为动能：

$$qU_1 = \\tfrac{1}{2}mv_0^2 \\;\\Rightarrow\\; v_0 = \\sqrt{2\\cdot\\frac{q}{m}\\cdot U_1} = \\sqrt{2\\times${show(n(qm))}\\times${U1}} ${approx(v0)} ${qty(v0, "m/s")}.$$

**检验。** $\\frac{v_0^2}{2U_1} = \\frac{(${show(v0)})^2}{${2 * U1}} ${approx(n(qm))} ${show(n(qm))}\\ \\mathrm{C/kg}$，正是已知的比荷。✓`,
          ),
        }),
      ),
      part(sideways(U1, U2, L, d).problem),
    ]);
  },
};

const deflectHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Where the particle strikes a screen beyond the plates", "粒子打在板外荧光屏上的位置"),
  explanation: deflectExplanation,
  generate(rng) {
    const [U1, U2, L, d] = rng.cycle(deflectCases);
    const qm = rng.pick(ratios);
    const D = rng.pick([10, 15, 20, 25]);
    const { y, problem } = sideways(U1, U2, L, d);
    const tan = n(U2 * L).div(n(2 * d * U1));
    const Y = y.add(n(D).mul(tan));
    return multistep({ prompt: deflectScene(qm, U1, U2, L, d, D) }, [
      part(problem),
      part(
        quantityProblem({
          prompt: t("How far from the axis does it strike the screen?", "粒子打在屏上的点离中线多远？"),
          answer: Y,
          unit: "cm",
          mistakes: [
            {
              value: n(D).mul(tan),
              why: t("Add the displacement $y$ it already has when it leaves the plates.", "还要加上射出两板时已有的侧移量 $y$。"),
            },
            {
              value: n(D + L).mul(tan),
              why: t(
                "The straight path seems to come from the plates' midpoint, $\\frac{L}{2}$ back, not from their start.",
                "射出后的直线好像从板的中点射出，往回只有 $\\frac{L}{2}$，不是从板的左端。",
              ),
            },
          ],
          solution: t(
            `On leaving, $\\tan\\theta = \\frac{v_y}{v_0} = \\frac{U_2L}{2dU_1} = ${show(tan)}$. It then moves straight, adding $D\\tan\\theta$ to its displacement:

$$Y = y + D\\tan\\theta = ${show(y)} + ${D}\\times${show(tan)} ${approx(Y)} ${qty(Y, "cm")}.$$

**Check.** The path extended back meets the axis at the plates' midpoint: $\\left(\\frac{L}{2} + D\\right)\\tan\\theta = ${show(n(L).div(n(2)).add(n(D)))}\\times${show(tan)} ${approx(Y)} ${show(Y)}$. ✓`,
            `射出时 $\\tan\\theta = \\frac{v_y}{v_0} = \\frac{U_2L}{2dU_1} = ${show(tan)}$。之后做匀速直线运动，侧移再增加 $D\\tan\\theta$：

$$Y = y + D\\tan\\theta = ${show(y)} + ${D}\\times${show(tan)} ${approx(Y)} ${qty(Y, "cm")}.$$

**检验。** 出射直线反向延长交于板的中点：$\\left(\\frac{L}{2} + D\\right)\\tan\\theta = ${show(n(L).div(n(2)).add(n(D)))}\\times${show(tan)} ${approx(Y)} ${show(Y)}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoAccelerateThenDeflect asks a particle accelerated, then deflected between plates: speed, displacement and screen. */
export const gaokaoAccelerateThenDeflect = examTopic(
  "gaokao-accelerate-then-deflect",
  t("Gaokao: Accelerated, Then Deflected", "高考：带电粒子的加速与偏转"),
  t(
    "Exam questions on a charged particle accelerated through one voltage and deflected by another: its speed, its sideways displacement and where it strikes a screen.",
    "带电粒子加速与偏转的高考题：加速后的速度、射出极板时的侧移量和打在屏上的位置。",
  ),
  "electricity-and-magnetism",
  ["motion-of-charged-particles"],
  ["uniform-field-and-potential-difference", "horizontal-launch"],
  t(
    "The cathode-ray tube and the oscilloscope work this way: a voltage speeds the particles up and another bends their path. The papers join the two stages through the speed between them.",
    "示波管就是这样工作的：一个电压使粒子加速，另一个电压使它偏转。高考用两段之间的速度把它们联系起来。",
  ),
  [deflectKp, deflectHarderKp],
);

// Particles in a bounded magnetic field

const fieldCases = [
  ["1e8", "0.1", "1e6"],
  ["1e8", "0.2", "2e6"],
  ["2e8", "0.5", "1e7"],
  ["5e7", "0.2", "1e6"],
  ["1e8", "0.5", "5e6"],
  ["4e7", "0.25", "2e6"],
  ["2e8", "0.1", "4e6"],
  ["1e8", "0.4", "2e6"],
  ["5e7", "0.4", "4e6"],
  ["1e8", "0.25", "5e6"],
  ["2e8", "0.2", "2e6"],
  ["4e7", "0.5", "1e6"],
] as const;

const fieldExplanation = t(
  `A charged particle moving across a uniform magnetic field moves in a circle, the Lorentz force giving the centripetal force:

$$qvB = \\frac{mv^2}{r} \\;\\Rightarrow\\; r = \\frac{mv}{qB}, \\qquad T = \\frac{2\\pi m}{qB}.$$

In a bounded field, draw the arc: find its **centre** where the perpendiculars to the velocities at entry and exit meet, find the **radius** from the geometry, and the time from the angle turned, $t = \\frac{\\theta}{2\\pi}T$. Entering a straight boundary at right angles, the particle turns half a circle; aimed at the centre of a circular field, it leaves along a radius, and $\\tan\\frac{\\theta}{2} = \\frac{R}{r}$.

> **Watch out.** The period does not depend on the speed: a faster particle has a larger circle, but takes the same time to go round it.`,
  `带电粒子垂直射入匀强磁场后做匀速圆周运动，洛伦兹力提供向心力：

$$qvB = \\frac{mv^2}{r} \\;\\Rightarrow\\; r = \\frac{mv}{qB}, \\qquad T = \\frac{2\\pi m}{qB}.$$

在有界磁场中要画出轨迹：入射点和出射点速度的垂线交点就是**圆心**，由几何关系求**半径**，由转过的圆心角求时间，$t = \\frac{\\theta}{2\\pi}T$。垂直直线边界射入时，粒子转过半个圆周；对准圆形磁场的圆心射入时，必沿半径方向射出，且 $\\tan\\frac{\\theta}{2} = \\frac{R}{r}$。

> **注意。** 周期与速度无关：速度越大圆越大，但转一圈的时间相同。`,
);

const fieldKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Entering a straight boundary at right angles", "垂直直线边界射入磁场"),
  explanation: fieldExplanation,
  generate(rng) {
    const [qm, B, v] = rng.cycle(fieldCases);
    const r = n(v).div(n(qm).mul(n(B)));
    const time = sci(Math.PI / n(qm).mul(n(B)).toNumber());
    return multistep(
      {
        prompt: t(
          `A uniform magnetic field $B = ${qty(B, "T")}$ fills the region on one side of a straight boundary. A positive particle with $\\frac{q}{m} = ${qty(qm, "C/kg")}$ enters it through the boundary at $v = ${qty(v, "m/s")}$, perpendicular to both the boundary and the field. Gravity is neglected.`,
          `直线边界一侧存在磁感应强度 $B = ${qty(B, "T")}$ 的匀强磁场。比荷 $\\frac{q}{m} = ${qty(qm, "C/kg")}$ 的带正电粒子以 $v = ${qty(v, "m/s")}$ 的速度垂直边界、垂直磁场射入磁场。不计重力。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How far from its entry point does it leave the field?", "粒子离开磁场的位置与射入点相距多远？"),
            answer: r.mul(n(2)),
            unit: "m",
            mistakes: [
              {
                value: r,
                why: t(
                  "That is the radius; it leaves after half a circle, a diameter away.",
                  "那是半径；粒子转过半个圆周，出射点与射入点相距一个直径。",
                ),
              },
            ],
            solution: t(
              `The Lorentz force gives the centripetal force, $qvB = \\frac{mv^2}{r}$:

$$r = \\frac{v}{\\frac{q}{m}B} = \\frac{${show(n(v))}}{${show(n(qm))}\\times${B}} ${approx(r)} ${qty(r, "m")}.$$

Entering at right angles, it turns half a circle and leaves a diameter away, $2r ${approx(r.mul(n(2)))} ${qty(r.mul(n(2)), "m")}$.

**Check.** $\\frac{q}{m}rB = ${show(n(qm))}\\times${show(r)}\\times${B} ${approx(n(v))} ${show(n(v))}\\ \\mathrm{m/s}$, the speed given. ✓`,
              `洛伦兹力提供向心力，$qvB = \\frac{mv^2}{r}$：

$$r = \\frac{v}{\\frac{q}{m}B} = \\frac{${show(n(v))}}{${show(n(qm))}\\times${B}} ${approx(r)} ${qty(r, "m")}.$$

垂直边界射入，粒子转过半个圆周，从相距一个直径处射出，$2r ${approx(r.mul(n(2)))} ${qty(r.mul(n(2)), "m")}$。

**检验。** $\\frac{q}{m}rB = ${show(n(qm))}\\times${show(r)}\\times${B} ${approx(n(v))} ${show(n(v))}\\ \\mathrm{m/s}$，正是已知的速度。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long does it spend in the field?", "粒子在磁场中运动的时间是多少？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: time.mul(n(2)),
                why: t("It goes round only half a circle: $t = \\frac{T}{2}$.", "粒子只转过半个圆周：$t = \\frac{T}{2}$。"),
              },
            ],
            solution: t(
              `The period is $T = \\frac{2\\pi m}{qB}$, and it spends half of it in the field:

$$t = \\frac{T}{2} = \\frac{\\pi}{\\frac{q}{m}B} = \\frac{\\pi}{${show(n(qm))}\\times${B}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** Half the circumference over the speed gives the same, $\\frac{\\pi r}{v} = \\frac{\\pi\\times${show(r)}}{${show(n(v))}} ${approx(time)} ${show(time)}\\ \\mathrm{s}$. ✓`,
              `周期 $T = \\frac{2\\pi m}{qB}$，粒子在磁场中运动半个周期：

$$t = \\frac{T}{2} = \\frac{\\pi}{\\frac{q}{m}B} = \\frac{\\pi}{${show(n(qm))}\\times${B}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** 用半个圆周长除以速度也一样，$\\frac{\\pi r}{v} = \\frac{\\pi\\times${show(r)}}{${show(n(v))}} ${approx(time)} ${show(time)}\\ \\mathrm{s}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const deflections = [
  { deg: 60, rOverR: Math.sqrt(3), rText: "\\sqrt{3}R" },
  { deg: 90, rOverR: 1, rText: "R" },
  { deg: 120, rOverR: 1 / Math.sqrt(3), rText: "\\frac{\\sqrt{3}}{3}R" },
] as const;
const circleRadii = ["0.1", "0.2", "0.3"] as const;

const fieldHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Aimed at the centre of a circular field", "对准圆形磁场圆心射入"),
  explanation: fieldExplanation,
  generate(rng) {
    const [qm, B] = rng.cycle(fieldCases);
    const { deg, rOverR, rText } = rng.pick(deflections);
    const R = n(rng.pick(circleRadii));
    const r = sci(rOverR * R.toNumber());
    const v = n(qm).mul(n(B)).mul(r);
    const time = sci(((deg / 180) * Math.PI) / n(qm).mul(n(B)).toNumber());
    return multistep(
      {
        prompt: t(
          `A uniform magnetic field $B = ${qty(B, "T")}$ fills a circular region of radius $R = ${qty(R, "m")}$. A positive particle with $\\frac{q}{m} = ${qty(qm, "C/kg")}$ enters it aimed at the centre, perpendicular to the field, and leaves the region having turned through $${deg}^\\circ$. Gravity is neglected.`,
          `半径 $R = ${qty(R, "m")}$ 的圆形区域内有磁感应强度 $B = ${qty(B, "T")}$ 的匀强磁场。比荷 $\\frac{q}{m} = ${qty(qm, "C/kg")}$ 的带正电粒子对准圆心、垂直磁场射入，射出磁场时速度方向偏转了 $${deg}^\\circ$。不计重力。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the particle's speed?", "粒子的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: n(qm).mul(n(B)).mul(R),
                why: t(
                  "The particle's circle is not the field's: its radius is $R/\\tan\\frac{\\theta}{2}$.",
                  "粒子轨迹圆不是磁场圆：轨迹半径为 $R/\\tan\\frac{\\theta}{2}$。",
                ),
              },
            ],
            solution: t(
              `Aimed at the centre, it leaves along a radius. The centre of its arc and the two radii of the field make $\\tan\\frac{${deg}^\\circ}{2} = \\frac{R}{r}$, so $r = ${rText} ${approx(r)} ${qty(r, "m")}$. Then $qvB = \\frac{mv^2}{r}$:

$$v = \\frac{q}{m}Br = ${show(n(qm))}\\times${B}\\times${show(r)} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{R}{r} = \\frac{${show(R)}}{${show(r)}} ${approx(sci(R.toNumber() / r.toNumber()))} ${show(sci(R.toNumber() / r.toNumber()))} = \\tan ${deg / 2}^\\circ$. ✓`,
              `对准圆心射入，必沿半径方向射出。轨迹圆心与磁场的两条半径构成的几何关系为 $\\tan\\frac{${deg}^\\circ}{2} = \\frac{R}{r}$，所以 $r = ${rText} ${approx(r)} ${qty(r, "m")}$。再由 $qvB = \\frac{mv^2}{r}$：

$$v = \\frac{q}{m}Br = ${show(n(qm))}\\times${B}\\times${show(r)} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{R}{r} = \\frac{${show(R)}}{${show(r)}} ${approx(sci(R.toNumber() / r.toNumber()))} ${show(sci(R.toNumber() / r.toNumber()))} = \\tan ${deg / 2}^\\circ$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long does it spend in the field?", "粒子在磁场中运动的时间是多少？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: sci((2 * Math.PI) / n(qm).mul(n(B)).toNumber()),
                why: t("It turns only through the angle of deflection, not a whole circle.", "粒子只转过偏转角，不是整个圆周。"),
              },
            ],
            solution: t(
              `The angle turned at the centre of the arc equals the deflection, $${deg}^\\circ$, a fraction $\\frac{${deg}}{360}$ of the period $T = \\frac{2\\pi m}{qB}$:

$$t = \\frac{${deg}}{360}\\cdot\\frac{2\\pi}{\\frac{q}{m}B} ${approx(time)} ${qty(time, "s")}.$$

**Check.** The arc $r\\theta$ over the speed gives the same: $\\frac{${show(r)}\\times${show(sci((deg / 180) * Math.PI))}}{${show(v)}} ${approx(time)} ${show(time)}\\ \\mathrm{s}$. ✓`,
              `轨迹圆心角等于速度偏转角 $${deg}^\\circ$，是周期 $T = \\frac{2\\pi m}{qB}$ 的 $\\frac{${deg}}{360}$：

$$t = \\frac{${deg}}{360}\\cdot\\frac{2\\pi}{\\frac{q}{m}B} ${approx(time)} ${qty(time, "s")}.$$

**检验。** 用弧长 $r\\theta$ 除以速度也一样：$\\frac{${show(r)}\\times${show(sci((deg / 180) * Math.PI))}}{${show(v)}} ${approx(time)} ${show(time)}\\ \\mathrm{s}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoParticlesInMagneticFields asks particles in bounded fields: where they leave, how fast they go and how long they stay. */
export const gaokaoParticlesInMagneticFields = examTopic(
  "gaokao-particles-in-magnetic-fields",
  t("Gaokao: Particles in Bounded Magnetic Fields", "高考：带电粒子在有界磁场中的运动"),
  t(
    "Exam questions on charged particles in bounded magnetic fields: where they leave, their speed from the deflection and the time spent in the field.",
    "带电粒子在有界磁场中运动的高考题：出射位置、由偏转角求速度和在磁场中运动的时间。",
  ),
  "electricity-and-magnetism",
  ["particles-in-a-bounded-field"],
  ["circular-motion-in-a-magnetic-field", "lorentz-force"],
  t(
    "Every paper has a particle bending in a magnetic field. The physics is one equation, $qvB = \\frac{mv^2}{r}$; the question is in the geometry: the centre of the arc, its radius and the angle it turns.",
    "每份试卷都有粒子在磁场中偏转的题。物理只有一个方程 $qvB = \\frac{mv^2}{r}$，难点在几何：找圆心、求半径和圆心角。",
  ),
  [fieldKp, fieldHarderKp],
);

// A rod on rails

const rodCases = [
  ["0.5", "0.4", 2, "0.2", "0.1"],
  ["1", "0.5", 1, "0.5", "0.2"],
  ["0.5", "1", 4, "1", "0.5"],
  ["2", "0.5", 1, "2", "1"],
  ["1", "0.2", 2, "0.1", "0.05"],
  ["0.4", "0.5", 1, "0.2", "0.1"],
  ["0.5", "0.2", 1, "0.05", "0.1"],
  ["1", "1", 5, "2", "0.4"],
  ["0.8", "0.5", 2, "0.4", "0.2"],
  ["0.2", "0.5", 1, "0.1", "0.02"],
  ["2", "0.25", 1, "0.5", "0.5"],
  ["0.5", "0.8", 2, "0.4", "0.2"],
] as const;

const rodExplanation = t(
  `A rod sliding on rails across a field makes an emf $E = BLv$, drives a current $I = \\frac{BLv}{R}$, and feels a force $BIL = \\frac{B^2L^2v}{R}$ against its motion.

- **Pulled by a steady force $F$**, it speeds up less and less until $F = \\frac{B^2L^2v}{R}$: its terminal speed is $v_m = \\frac{FR}{B^2L^2}$.
- **Left to slide**, it slows to rest; all its kinetic energy becomes heat, shared by the resistances in proportion to them. The **impulse** of the magnetic force, $BL\\cdot q$, equals the momentum lost, so the charge through the circuit is $q = \\frac{mv_0}{BL}$, and since $q = \\frac{\\Delta\\Phi}{R_{\\text{total}}} = \\frac{BLx}{R_{\\text{total}}}$ the distance is $x = \\frac{qR_{\\text{total}}}{BL}$.

> **Watch out.** The force on the rod changes as it slows, so the motion is not uniformly accelerated: use energy for heat and momentum for charge, not the equations of constant acceleration.`,
  `导体棒在磁场中沿导轨运动时产生电动势 $E = BLv$，电流 $I = \\frac{BLv}{R}$，所受安培力 $BIL = \\frac{B^2L^2v}{R}$ 阻碍其运动。

- **受恒力 $F$ 拉动**时，加速度越来越小，直到 $F = \\frac{B^2L^2v}{R}$，达到最大速度 $v_m = \\frac{FR}{B^2L^2}$。
- **以初速度滑行**时，棒减速到停下，动能全部转化为焦耳热，按电阻比例分配。安培力的**冲量** $BL\\cdot q$ 等于动量的减少，所以通过电路的电荷量 $q = \\frac{mv_0}{BL}$；又因为 $q = \\frac{\\Delta\\Phi}{R_{\\text{总}}} = \\frac{BLx}{R_{\\text{总}}}$，滑行距离 $x = \\frac{qR_{\\text{总}}}{BL}$。

> **注意。** 棒减速时安培力随之变化，不是匀变速运动：求热量用能量，求电荷量用动量定理，不能用匀变速运动公式。`,
);

const rodKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Terminal speed of a rod pulled by a steady force", "恒力拉动导体棒的最大速度"),
  explanation: rodExplanation,
  generate(rng) {
    const [B, L, R, F, m] = rng.cycle(rodCases);
    const k = n(B).pow(2).mul(n(L).pow(2)).div(n(R));
    const vm = n(F).div(k);
    const frac = rng.pick([
      [1, 4],
      [1, 2],
      [3, 4],
    ] as const);
    const v1 = vm.mul(n(frac[0])).div(n(frac[1]));
    const a = n(F).sub(k.mul(v1)).div(n(m));
    return multistep(
      {
        prompt: t(
          `Two smooth horizontal rails $L = ${qty(L, "m")}$ apart are joined at one end by a resistor $R = ${qty(R, "Ω")}$, in a vertical field $B = ${qty(B, "T")}$. A rod of mass $${qty(m, "kg")}$ lies across them, and a steady horizontal force $F = ${qty(F, "N")}$ along the rails pulls it from rest. Other resistances are neglected.`,
          `间距 $L = ${qty(L, "m")}$ 的两根光滑水平导轨一端接有电阻 $R = ${qty(R, "Ω")}$，处在竖直向下、磁感应强度 $B = ${qty(B, "T")}$ 的匀强磁场中。质量为 $${qty(m, "kg")}$ 的导体棒垂直放在导轨上，在沿导轨的水平恒力 $F = ${qty(F, "N")}$ 作用下由静止开始运动。其余电阻不计。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the rod's greatest speed?", "导体棒的最大速度是多少？"),
            answer: vm,
            unit: "m/s",
            mistakes: [
              {
                value: n(F)
                  .mul(n(R))
                  .div(n(B).mul(n(L))),
                why: t(
                  "The magnetic force is $\\frac{B^2L^2v}{R}$: square both $B$ and $L$.",
                  "安培力是 $\\frac{B^2L^2v}{R}$：$B$ 和 $L$ 都要平方。",
                ),
              },
            ],
            solution: t(
              `At speed $v$ the current is $I = \\frac{BLv}{R}$ and the force against the rod $BIL = \\frac{B^2L^2v}{R}$. It stops speeding up when this equals $F$:

$$v_m = \\frac{FR}{B^2L^2} = \\frac{${F}\\times${R}}{${B}^2\\times${L}^2} ${approx(vm)} ${qty(vm, "m/s")}.$$

**Check.** At $v_m$ the current is $\\frac{BLv_m}{R} = ${show(n(B).mul(n(L)).mul(vm).div(n(R)))}\\ \\mathrm{A}$ and the force $BIL ${approx(n(F))} ${F}\\ \\mathrm{N} = F$. ✓`,
              `速度为 $v$ 时电流 $I = \\frac{BLv}{R}$，安培力 $BIL = \\frac{B^2L^2v}{R}$。它增大到等于 $F$ 时，棒不再加速：

$$v_m = \\frac{FR}{B^2L^2} = \\frac{${F}\\times${R}}{${B}^2\\times${L}^2} ${approx(vm)} ${qty(vm, "m/s")}.$$

**检验。** 速度为 $v_m$ 时电流 $\\frac{BLv_m}{R} = ${show(n(B).mul(n(L)).mul(vm).div(n(R)))}\\ \\mathrm{A}$，安培力 $BIL ${approx(n(F))} ${F}\\ \\mathrm{N} = F$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `What is its acceleration when its speed is $${qty(v1, "m/s")}$?`,
              `速度为 $${qty(v1, "m/s")}$ 时导体棒的加速度是多大？`,
            ),
            answer: a,
            unit: "m/s^2",
            mistakes: [{ value: n(F).div(n(m)), why: t("The magnetic force acts as soon as the rod moves.", "棒一运动就受到安培力。") }],
            solution: t(
              `At $v = ${show(v1)}\\ \\mathrm{m/s}$ the magnetic force is $\\frac{B^2L^2v}{R} = ${show(k.mul(v1))}\\ \\mathrm{N}$. By Newton's second law:

$$a = \\frac{F - \\frac{B^2L^2v}{R}}{m} = \\frac{${F} - ${show(k.mul(v1))}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** At ${frac[0]}/${frac[1]} of the greatest speed the force against it is ${frac[0]}/${frac[1]} of $F$, leaving $${show(n(F).sub(k.mul(v1)))}\\ \\mathrm{N}$ to accelerate it. ✓`,
              `$v = ${show(v1)}\\ \\mathrm{m/s}$ 时安培力 $\\frac{B^2L^2v}{R} = ${show(k.mul(v1))}\\ \\mathrm{N}$。由牛顿第二定律：

$$a = \\frac{F - \\frac{B^2L^2v}{R}}{m} = \\frac{${F} - ${show(k.mul(v1))}}{${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 速度为最大速度的 ${frac[0]}/${frac[1]} 时，安培力也是 $F$ 的 ${frac[0]}/${frac[1]}，剩下 $${show(n(F).sub(k.mul(v1)))}\\ \\mathrm{N}$ 产生加速度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const rodHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A rod sliding to rest: heat, charge and distance", "导体棒滑行到停下：热量、电荷量和距离"),
  explanation: rodExplanation,
  generate(rng) {
    const [B, L, R, , m] = rng.cycle(rodCases);
    const r = rng.pick(["0.5", "1", "2"] as const);
    const v0 = n(rng.pick([2, 4, 5, 6, 8, 10]));
    const total = n(R).add(n(r));
    const heatR = half.mul(n(m)).mul(v0.pow(2)).mul(n(R)).div(total);
    const q = n(m)
      .mul(v0)
      .div(n(B).mul(n(L)));
    const x = q.mul(total).div(n(B).mul(n(L)));
    return multistep(
      {
        prompt: t(
          `Two smooth horizontal rails $L = ${qty(L, "m")}$ apart are joined at one end by a resistor $R = ${qty(R, "Ω")}$, in a vertical field $B = ${qty(B, "T")}$. A rod of mass $${qty(m, "kg")}$ and resistance $r = ${qty(r, "Ω")}$ lies across them and is given a speed $v_0 = ${qty(v0, "m/s")}$ along the rails, then left to slide until it stops.`,
          `间距 $L = ${qty(L, "m")}$ 的两根光滑水平导轨一端接有电阻 $R = ${qty(R, "Ω")}$，处在竖直方向、磁感应强度 $B = ${qty(B, "T")}$ 的匀强磁场中。质量为 $${qty(m, "kg")}$、电阻为 $r = ${qty(r, "Ω")}$ 的导体棒垂直放在导轨上，获得沿导轨的初速度 $v_0 = ${qty(v0, "m/s")}$ 后滑行至停下。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How much heat is made in the resistor $R$?", "电阻 $R$ 上产生的焦耳热是多少？"),
            answer: heatR,
            unit: "J",
            mistakes: [
              {
                value: half.mul(n(m)).mul(v0.pow(2)),
                why: t(
                  "That is the heat in the whole circuit; the rod's resistance takes its share.",
                  "那是整个电路的热量；导体棒的电阻也分去一部分。",
                ),
              },
            ],
            solution: t(
              `All the kinetic energy becomes heat, $\\tfrac{1}{2}mv_0^2 = ${show(half.mul(n(m)).mul(v0.pow(2)))}\\ \\mathrm{J}$. The same current flows through $R$ and $r$, so they share it in proportion to their resistances:

$$Q_R = \\frac{R}{R + r}\\cdot\\tfrac{1}{2}mv_0^2 = \\frac{${R}}{${show(total)}}\\times${show(half.mul(n(m)).mul(v0.pow(2)))} ${approx(heatR)} ${qty(heatR, "J")}.$$

**Check.** The rod's share is $${show(half.mul(n(m)).mul(v0.pow(2)).sub(heatR))}\\ \\mathrm{J}$, and $\\frac{${show(heatR)}}{${show(half.mul(n(m)).mul(v0.pow(2)).sub(heatR))}} = \\frac{R}{r}$. ✓`,
              `动能全部转化为焦耳热，$\\tfrac{1}{2}mv_0^2 = ${show(half.mul(n(m)).mul(v0.pow(2)))}\\ \\mathrm{J}$。$R$ 与 $r$ 串联、电流相同，热量按电阻比例分配：

$$Q_R = \\frac{R}{R + r}\\cdot\\tfrac{1}{2}mv_0^2 = \\frac{${R}}{${show(total)}}\\times${show(half.mul(n(m)).mul(v0.pow(2)))} ${approx(heatR)} ${qty(heatR, "J")}.$$

**检验。** 导体棒上的热量为 $${show(half.mul(n(m)).mul(v0.pow(2)).sub(heatR))}\\ \\mathrm{J}$，两者之比 $\\frac{${show(heatR)}}{${show(half.mul(n(m)).mul(v0.pow(2)).sub(heatR))}} = \\frac{R}{r}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much charge passes through the resistor?", "通过电阻的电荷量是多少？"),
            answer: q,
            unit: "C",
            mistakes: [
              {
                value: n(m).mul(v0).mul(n(B)).mul(n(L)),
                why: t(
                  "Momentum theorem: $BL\\,q = mv_0$, so $q = \\frac{mv_0}{BL}$.",
                  "动量定理：$BL\\,q = mv_0$，所以 $q = \\frac{mv_0}{BL}$。",
                ),
              },
            ],
            solution: t(
              `The magnetic force $BIL$ is the only horizontal force. Its impulse $\\sum BIL\\,\\Delta t = BL\\,q$ takes away all the momentum:

$$BL\\,q = mv_0 \\;\\Rightarrow\\; q = \\frac{mv_0}{BL} = \\frac{${m}\\times${show(v0)}}{${B}\\times${L}} ${approx(q)} ${qty(q, "C")}.$$

**Check.** $${B}\\times${L}\\times${show(q)} ${approx(n(m).mul(v0))} ${show(n(m).mul(v0))}\\ \\mathrm{kg\\cdot m/s} = mv_0$. ✓`,
              `水平方向只受安培力 $BIL$，其冲量 $\\sum BIL\\,\\Delta t = BL\\,q$ 使动量减为零：

$$BL\\,q = mv_0 \\;\\Rightarrow\\; q = \\frac{mv_0}{BL} = \\frac{${m}\\times${show(v0)}}{${B}\\times${L}} ${approx(q)} ${qty(q, "C")}.$$

**检验。** $${B}\\times${L}\\times${show(q)} ${approx(n(m).mul(v0))} ${show(n(m).mul(v0))}\\ \\mathrm{kg\\cdot m/s} = mv_0$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How far does the rod slide?", "导体棒滑行的距离是多少？"),
            answer: x,
            unit: "m",
            mistakes: [
              {
                value: q.mul(n(R)).div(n(B).mul(n(L))),
                why: t("The charge is driven through both resistances: use $R + r$.", "电荷流过的是 $R + r$ 的总电阻。"),
              },
              {
                value: v0.pow(2).div(n(2)),
                why: t(
                  "The deceleration is not constant: use the charge, not constant acceleration.",
                  "减速度不是恒定的：要用电荷量，不能用匀变速公式。",
                ),
              },
            ],
            solution: t(
              `The charge through the circuit is the change of flux over the total resistance, $q = \\frac{\\Delta\\Phi}{R + r} = \\frac{BLx}{R + r}$:

$$x = \\frac{q(R + r)}{BL} = \\frac{${show(q)}\\times${show(total)}}{${B}\\times${L}} ${approx(x)} ${qty(x, "m")}.$$

**Check.** Together, $x = \\frac{mv_0(R + r)}{B^2L^2} = \\frac{${m}\\times${show(v0)}\\times${show(total)}}{${B}^2\\times${L}^2} ${approx(x)} ${show(x)}$. ✓`,
              `通过电路的电荷量等于磁通量变化除以总电阻，$q = \\frac{\\Delta\\Phi}{R + r} = \\frac{BLx}{R + r}$：

$$x = \\frac{q(R + r)}{BL} = \\frac{${show(q)}\\times${show(total)}}{${B}\\times${L}} ${approx(x)} ${qty(x, "m")}.$$

**检验。** 合起来 $x = \\frac{mv_0(R + r)}{B^2L^2} = \\frac{${m}\\times${show(v0)}\\times${show(total)}}{${B}^2\\times${L}^2} ${approx(x)} ${show(x)}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoRodsOnRails asks rods on rails in a field: terminal speed, acceleration, heat, charge and distance. */
export const gaokaoRodsOnRails = examTopic(
  "gaokao-rods-on-rails",
  t("Gaokao: Rods on Rails", "高考：导体棒切割磁感线"),
  t(
    "Exam questions on a rod moving on rails in a magnetic field: terminal speed, acceleration on the way, and the heat, charge and distance of a rod sliding to rest.",
    "导体棒在导轨上切割磁感线的高考题：最大速度、运动中的加速度，以及滑行到停下时的热量、电荷量和距离。",
  ),
  "electricity-and-magnetism",
  ["rods-on-rails", "work-energy-theorem"],
  ["motional-emf", "impulse"],
  t(
    "The rod on rails is the last calculation of many papers: it joins induction with Newton's laws, energy and momentum. Each tool answers a different part.",
    "导体棒切割磁感线常是试卷的压轴计算题：它把电磁感应与牛顿运动定律、能量和动量结合起来，每一问各用一种工具。",
  ),
  [rodKp, rodHarderKp],
);

// The velocity selector and the mass spectrometer

const selectorCases = [
  [200, 1, "0.2", "0.5"],
  [400, 2, "0.1", "0.4"],
  [300, 1, "0.3", "0.2"],
  [500, 1, "0.5", "0.1"],
  [100, 1, "0.1", "0.2"],
  [600, 2, "0.2", "0.3"],
  [800, 2, "0.4", "0.5"],
  [240, 1, "0.4", "0.25"],
  [1000, 2, "0.5", "0.4"],
  [150, 1, "0.3", "0.1"],
  [360, 1, "0.6", "0.3"],
  [900, 3, "0.5", "0.2"],
] as const;

const selectorExplanation = t(
  `In a **velocity selector**, crossed fields push a particle both ways: it goes straight only if $qE = qvB_1$, that is $v = \\frac{E}{B_1} = \\frac{U}{dB_1}$, whatever its charge or mass.

In the **mass spectrometer** beyond it, a field $B_2$ bends the selected particles into half circles of radius $r = \\frac{mv}{qB_2}$; they land a diameter $2r$ from the slit. Particles of the same charge and speed land at distances in proportion to their masses, so two isotopes land $\\Delta x = \\frac{2v\\,\\Delta m}{qB_2}$ apart.

> **Watch out.** The selector's field is $B_1$ and the spectrometer's is $B_2$; the selected speed uses $B_1$, the radius $B_2$.`,
  `**速度选择器**中，电场力和洛伦兹力方向相反：只有 $qE = qvB_1$，即 $v = \\frac{E}{B_1} = \\frac{U}{dB_1}$ 的粒子才能沿直线通过，与电荷量和质量无关。

后面的**质谱仪**中，磁场 $B_2$ 使选出的粒子做半径 $r = \\frac{mv}{qB_2}$ 的半圆运动，打在距狭缝一个直径 $2r$ 处。电荷量和速度相同的粒子，落点距离与质量成正比，所以两种同位素落点相距 $\\Delta x = \\frac{2v\\,\\Delta m}{qB_2}$。

> **注意。** 速度选择器中的磁场是 $B_1$，质谱仪中的是 $B_2$；求选出的速度用 $B_1$，求半径用 $B_2$。`,
);

const selectorScene = (U: number, d: number, B1: string, B2: string): Text =>
  t(
    `Singly charged positive ions pass straight through a velocity selector whose plates are $${qty(d, "cm")}$ apart with $${qty(U, "V")}$ across them, in a field $B_1 = ${qty(B1, "T")}$. They then enter a field $B_2 = ${qty(B2, "T")}$ at right angles through a slit and land on a plate after half a circle. Take $e = ${qty("1.6e-19", "C")}$ and $1\\ \\mathrm{u} = ${qty("1.66e-27", "kg")}$.`,
    `一价正离子沿直线通过速度选择器，选择器两板间距 $${qty(d, "cm")}$、电压 $${qty(U, "V")}$，磁场 $B_1 = ${qty(B1, "T")}$。然后经狭缝垂直射入磁感应强度 $B_2 = ${qty(B2, "T")}$ 的匀强磁场，做半个圆周运动后打在底片上。取 $e = ${qty("1.6e-19", "C")}$，$1\\ \\mathrm{u} = ${qty("1.66e-27", "kg")}$。`,
  );

const selectedSpeed = (U: number, d: number, B1: string) => {
  const v = n(U).div(n(d).div(n(100)).mul(n(B1)));
  return {
    v,
    problem: quantityProblem({
      prompt: t("At what speed do the ions pass through the selector?", "通过速度选择器的离子速度是多大？"),
      answer: v,
      unit: "m/s",
      mistakes: [{ value: n(U).div(n(d).mul(n(B1))), why: t("The plates' gap must be in metres.", "板间距要换算成米。") }],
      solution: t(
        `The field between the plates is $E = \\frac{U}{d} = \\frac{${U}}{${show(n(d).div(n(100)))}} = ${show(n(U).div(n(d).div(n(100))))}\\ \\mathrm{V/m}$. An ion goes straight when $qE = qvB_1$:

$$v = \\frac{E}{B_1} = \\frac{${show(n(U).div(n(d).div(n(100))))}}{${B1}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $vB_1 = ${show(v)}\\times${B1} ${approx(n(U).div(n(d).div(n(100))))} ${show(n(U).div(n(d).div(n(100))))}\\ \\mathrm{V/m} = E$. ✓`,
        `两板间电场 $E = \\frac{U}{d} = \\frac{${U}}{${show(n(d).div(n(100)))}} = ${show(n(U).div(n(d).div(n(100))))}\\ \\mathrm{V/m}$。离子沿直线运动时 $qE = qvB_1$：

$$v = \\frac{E}{B_1} = \\frac{${show(n(U).div(n(d).div(n(100))))}}{${B1}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $vB_1 = ${show(v)}\\times${B1} ${approx(n(U).div(n(d).div(n(100))))} ${show(n(U).div(n(d).div(n(100))))}\\ \\mathrm{V/m} = E$。✓`,
      ),
    }),
  };
};

const ions = [
  { en: "neon-20", zh: "氖 20", u: 20, other: 22, otherEn: "neon-22", otherZh: "氖 22" },
  { en: "chlorine-35", zh: "氯 35", u: 35, other: 37, otherEn: "chlorine-37", otherZh: "氯 37" },
  { en: "carbon-12", zh: "碳 12", u: 12, other: 14, otherEn: "carbon-14", otherZh: "碳 14" },
  { en: "lithium-6", zh: "锂 6", u: 6, other: 7, otherEn: "lithium-7", otherZh: "锂 7" },
] as const;
const e = n("1.6e-19");
const amu = n("1.66e-27");

const selectorKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Selected speed and the landing point", "选出的速度与落点位置"),
  explanation: selectorExplanation,
  generate(rng) {
    const [U, d, B1, B2] = rng.cycle(selectorCases);
    const ion = rng.pick(ions);
    const { v, problem } = selectedSpeed(U, d, B1);
    const r = n(ion.u)
      .mul(amu)
      .mul(v)
      .div(e.mul(n(B2)));
    return multistep(
      {
        prompt: t(
          `${selectorScene(U, d, B1, B2).en} The ions are ${ion.en}, of mass $${ion.u}\\ \\mathrm{u}$.`,
          `${selectorScene(U, d, B1, B2)["zh-CN"]}离子为${ion.zh}，质量为 $${ion.u}\\ \\mathrm{u}$。`,
        ),
      },
      [
        part(problem),
        part(
          quantityProblem({
            prompt: t("How far from the slit do they land?", "离子打在底片上的位置距狭缝多远？"),
            answer: r.mul(n(2)),
            unit: "m",
            mistakes: [
              { value: r, why: t("They land after half a circle, a diameter from the slit.", "离子转过半个圆周，落点距狭缝一个直径。") },
              {
                value: n(ion.u)
                  .mul(amu)
                  .mul(v)
                  .div(e.mul(n(B1)))
                  .mul(n(2)),
                why: t("In the spectrometer the field is $B_2$.", "质谱仪中的磁场是 $B_2$。"),
              },
            ],
            solution: t(
              `In $B_2$ the ions move in circles of radius $r = \\frac{mv}{eB_2} = \\frac{${ion.u}\\times${show(amu)}\\times${show(v)}}{${show(e)}\\times${B2}} ${approx(r)} ${show(r)}\\ \\mathrm{m}$. After half a circle they land a diameter from the slit:

$$2r ${approx(r.mul(n(2)))} ${qty(r.mul(n(2)), "m")}.$$

**Check.** $\\frac{e B_2 r}{m} = \\frac{${show(e)}\\times${B2}\\times${show(r)}}{${show(n(ion.u).mul(amu))}} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$, the selected speed. ✓`,
              `离子在 $B_2$ 中做圆周运动，半径 $r = \\frac{mv}{eB_2} = \\frac{${ion.u}\\times${show(amu)}\\times${show(v)}}{${show(e)}\\times${B2}} ${approx(r)} ${show(r)}\\ \\mathrm{m}$。转过半个圆周后落在距狭缝一个直径处：

$$2r ${approx(r.mul(n(2)))} ${qty(r.mul(n(2)), "m")}.$$

**检验。** $\\frac{e B_2 r}{m} = \\frac{${show(e)}\\times${B2}\\times${show(r)}}{${show(n(ion.u).mul(amu))}} ${approx(v)} ${show(v)}\\ \\mathrm{m/s}$，正是选出的速度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const selectorHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("How far apart two isotopes land", "两种同位素落点的间距"),
  explanation: selectorExplanation,
  generate(rng) {
    const [U, d, B1, B2] = rng.cycle(selectorCases);
    const ion = rng.pick(ions);
    const { v, problem } = selectedSpeed(U, d, B1);
    const dx = n(2 * (ion.other - ion.u))
      .mul(amu)
      .mul(v)
      .div(e.mul(n(B2)));
    return multistep(
      {
        prompt: t(
          `${selectorScene(U, d, B1, B2).en} The beam holds ${ion.en} and ${ion.otherEn}, of masses $${ion.u}\\ \\mathrm{u}$ and $${ion.other}\\ \\mathrm{u}$.`,
          `${selectorScene(U, d, B1, B2)["zh-CN"]}离子束中含有${ion.zh}和${ion.otherZh}，质量分别为 $${ion.u}\\ \\mathrm{u}$ 和 $${ion.other}\\ \\mathrm{u}$。`,
        ),
      },
      [
        part(problem),
        part(
          quantityProblem({
            prompt: t("How far apart do the two isotopes land?", "两种同位素在底片上的落点相距多远？"),
            answer: dx,
            unit: "m",
            mistakes: [
              {
                value: dx.div(n(2)),
                why: t(
                  "Each lands a diameter away: the gap is twice the difference of the radii.",
                  "落点距狭缝一个直径：间距是半径差的两倍。",
                ),
              },
            ],
            solution: t(
              `Both have the same charge and speed, so their diameters $\\frac{2mv}{eB_2}$ differ only by their masses:

$$\\Delta x = \\frac{2v\\,\\Delta m}{eB_2} = \\frac{2\\times${show(v)}\\times${ion.other - ion.u}\\times${show(amu)}}{${show(e)}\\times${B2}} ${approx(dx)} ${qty(dx, "m")}.$$

**Check.** The two diameters are $${show(
                n(2 * ion.u)
                  .mul(amu)
                  .mul(v)
                  .div(e.mul(n(B2))),
              )}\\ \\mathrm{m}$ and $${show(
                n(2 * ion.other)
                  .mul(amu)
                  .mul(v)
                  .div(e.mul(n(B2))),
              )}\\ \\mathrm{m}$, whose difference is $${show(dx)}\\ \\mathrm{m}$. ✓`,
              `两种离子电荷量和速度相同，直径 $\\frac{2mv}{eB_2}$ 只因质量不同而不同：

$$\\Delta x = \\frac{2v\\,\\Delta m}{eB_2} = \\frac{2\\times${show(v)}\\times${ion.other - ion.u}\\times${show(amu)}}{${show(e)}\\times${B2}} ${approx(dx)} ${qty(dx, "m")}.$$

**检验。** 两个直径分别为 $${show(
                n(2 * ion.u)
                  .mul(amu)
                  .mul(v)
                  .div(e.mul(n(B2))),
              )}\\ \\mathrm{m}$ 和 $${show(
                n(2 * ion.other)
                  .mul(amu)
                  .mul(v)
                  .div(e.mul(n(B2))),
              )}\\ \\mathrm{m}$，之差为 $${show(dx)}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoSelectorAndSpectrometer asks a velocity selector followed by a mass spectrometer: speed, landing point and isotopes. */
export const gaokaoSelectorAndSpectrometer = examTopic(
  "gaokao-selector-and-spectrometer",
  t("Gaokao: Velocity Selector and Mass Spectrometer", "高考：速度选择器与质谱仪"),
  t(
    "Exam questions on ions that pass a velocity selector and land in a mass spectrometer: the selected speed, the landing point and the gap between isotopes.",
    "速度选择器与质谱仪的高考题：选出的速度、落点位置和同位素落点的间距。",
  ),
  "electricity-and-magnetism",
  ["velocity-selector", "mass-spectrometer"],
  ["circular-motion-in-a-magnetic-field"],
  t(
    "Crossed fields choose one speed; a field beyond bends the chosen ions by their masses. The papers ask each stage and how they join.",
    "正交的电场和磁场选出一种速度；后面的磁场再按质量把离子分开。高考分别考查两个阶段及其联系。",
  ),
  [selectorKp, selectorHarderKp],
);

// Power in a closed circuit

const powerCases = [
  [6, 1, 2],
  [12, 2, 4],
  [9, 1, 5],
  [10, 1, 4],
  [8, 2, 2],
  [12, 1, 3],
  [6, "0.5", "2.5"],
  [15, 2, 3],
  [20, 2, 8],
  [9, "1.5", "1.5"],
  [24, 2, 6],
  [4, "0.5", "1.5"],
] as const;

const powerExplanation = t(
  `In a circuit of a source of emf $E$ and internal resistance $r$, the current is $I = \\frac{E}{R_{\\text{external}} + r}$. A variable resistor $R_x$ in series with a fixed $R_0$:

- takes the greatest power when $R_x = R_0 + r$, treating $R_0$ as part of the source: then $P_{\\max} = \\frac{E^2}{4(R_0 + r)}$;
- leaves the greatest power to the **fixed** resistor $R_0$ when the current is greatest, at $R_x = 0$: then $P_0 = \\left(\\frac{E}{R_0 + r}\\right)^2R_0$.

> **Watch out.** "Match the resistance" applies to a **variable** resistor; a fixed resistor takes most power simply when most current flows through it.`,
  `电动势为 $E$、内阻为 $r$ 的电源接外电阻时，电流 $I = \\frac{E}{R_{\\text{外}} + r}$。可变电阻 $R_x$ 与定值电阻 $R_0$ 串联时：

- 把 $R_0$ 看作电源内阻的一部分，$R_x = R_0 + r$ 时 $R_x$ 消耗的功率最大，$P_{\\max} = \\frac{E^2}{4(R_0 + r)}$；
- **定值**电阻 $R_0$ 在电流最大、即 $R_x = 0$ 时功率最大，$P_0 = \\left(\\frac{E}{R_0 + r}\\right)^2R_0$。

> **注意。** "电阻相等时功率最大"只适用于**可变**电阻；定值电阻在通过它的电流最大时功率最大。`,
);

const powerScene = (E: number | string, r: number | string, R0: number | string): Text =>
  t(
    `A source of emf $E = ${qty(E, "V")}$ and internal resistance $r = ${qty(r, "Ω")}$ is connected in series with a fixed resistor $R_0 = ${qty(R0, "Ω")}$ and a rheostat $R_x$ that can be set from $0$ to $${qty(20, "Ω")}$.`,
    `电动势 $E = ${qty(E, "V")}$、内阻 $r = ${qty(r, "Ω")}$ 的电源与定值电阻 $R_0 = ${qty(R0, "Ω")}$ 和阻值可在 $0$ 到 $${qty(20, "Ω")}$ 之间调节的滑动变阻器 $R_x$ 串联。`,
  );

const powerKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Greatest power in the rheostat", "滑动变阻器消耗的最大功率"),
  explanation: powerExplanation,
  generate(rng) {
    const [E, r, R0] = rng.cycle(powerCases);
    const Rx = n(R0).add(n(r));
    const P = n(E).pow(2).div(n(4).mul(Rx));
    return multistep({ prompt: powerScene(E, r, R0) }, [
      part(
        quantityProblem({
          prompt: t("To what value should $R_x$ be set for it to take the greatest power?", "$R_x$ 调到多大时它消耗的功率最大？"),
          answer: Rx,
          unit: "Ω",
          mistakes: [
            {
              value: n(r),
              why: t(
                "Treat $R_0$ as part of the source: the source's resistance is then $R_0 + r$.",
                "把 $R_0$ 看作电源内阻的一部分：等效内阻为 $R_0 + r$。",
              ),
            },
            { value: n(0), why: t("At $R_x = 0$ it takes no power at all.", "$R_x = 0$ 时它根本不消耗功率。") },
          ],
          solution: t(
            `Treat $R_0$ and the source together as a source of emf $E$ and internal resistance $R_0 + r$. The power in $R_x$ is $\\left(\\frac{E}{R_x + R_0 + r}\\right)^2R_x$, greatest when $R_x$ equals that resistance:

$$R_x = R_0 + r = ${show(n(R0))} + ${show(n(r))} ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**Check.** That is inside the rheostat's range, $0$ to $20\\ \\Omega$. ✓`,
            `把 $R_0$ 和电源合起来看作电动势为 $E$、内阻为 $R_0 + r$ 的等效电源。$R_x$ 的功率 $\\left(\\frac{E}{R_x + R_0 + r}\\right)^2R_x$ 在 $R_x$ 等于等效内阻时最大：

$$R_x = R_0 + r = ${show(n(R0))} + ${show(n(r))} ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**检验。** 这个值在滑动变阻器的调节范围 $0$ 到 $20\\ \\Omega$ 之内。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is that greatest power?", "这个最大功率是多少？"),
          answer: P,
          unit: "W",
          mistakes: [
            {
              value: n(E).pow(2).div(Rx),
              why: t("The current is $\\frac{E}{2(R_0 + r)}$, half of what it would be with no load.", "电流是 $\\frac{E}{2(R_0 + r)}$。"),
            },
          ],
          solution: t(
            `The total resistance is $2(R_0 + r)$, so $I = \\frac{E}{2(R_0 + r)} = ${show(n(E).div(Rx.mul(n(2))))}\\ \\mathrm{A}$, and

$$P_{\\max} = I^2R_x = \\frac{E^2}{4(R_0 + r)} = \\frac{${show(n(E))}^2}{4\\times${show(Rx)}} ${approx(P)} ${qty(P, "W")}.$$

**Check.** $I^2R_x = ${show(n(E).div(Rx.mul(n(2))))}^2\\times${show(Rx)} ${approx(P)} ${show(P)}\\ \\mathrm{W}$. ✓`,
            `总电阻为 $2(R_0 + r)$，电流 $I = \\frac{E}{2(R_0 + r)} = ${show(n(E).div(Rx.mul(n(2))))}\\ \\mathrm{A}$，

$$P_{\\max} = I^2R_x = \\frac{E^2}{4(R_0 + r)} = \\frac{${show(n(E))}^2}{4\\times${show(Rx)}} ${approx(P)} ${qty(P, "W")}.$$

**检验。** $I^2R_x = ${show(n(E).div(Rx.mul(n(2))))}^2\\times${show(Rx)} ${approx(P)} ${show(P)}\\ \\mathrm{W}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const powerHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Greatest power in the fixed resistor, and the terminal voltage", "定值电阻的最大功率与路端电压"),
  explanation: powerExplanation,
  generate(rng) {
    const [E, r, R0] = rng.cycle(powerCases);
    const I = n(E).div(n(R0).add(n(r)));
    const P0 = I.pow(2).mul(n(R0));
    const U = I.mul(n(R0));
    return multistep({ prompt: powerScene(E, r, R0) }, [
      part(
        quantityProblem({
          prompt: t("What is the greatest power the fixed resistor $R_0$ can take?", "定值电阻 $R_0$ 消耗的最大功率是多少？"),
          answer: P0,
          unit: "W",
          mistakes: [
            {
              value: n(E)
                .pow(2)
                .div(n(4).mul(n(R0))),
              why: t(
                "$R_0$ is fixed: its power is greatest at the greatest current, when $R_x = 0$.",
                "$R_0$ 是定值电阻：电流最大即 $R_x = 0$ 时功率最大。",
              ),
            },
            { value: n(E).pow(2).div(n(R0)), why: t("The internal resistance takes part of the emf.", "内阻也分去一部分电压。") },
          ],
          solution: t(
            `The power $I^2R_0$ of a fixed resistor is greatest when the current is, with $R_x = 0$:

$$I = \\frac{E}{R_0 + r} = ${show(I)}\\ \\mathrm{A}, \\qquad P_0 = I^2R_0 = ${show(I)}^2\\times${show(n(R0))} ${approx(P0)} ${qty(P0, "W")}.$$

**Check.** The source then gives $EI = ${show(n(E).mul(I))}\\ \\mathrm{W}$, of which $I^2r = ${show(I.pow(2).mul(n(r)))}\\ \\mathrm{W}$ is lost inside, leaving $${show(P0)}\\ \\mathrm{W}$. ✓`,
            `定值电阻的功率 $I^2R_0$ 在电流最大即 $R_x = 0$ 时最大：

$$I = \\frac{E}{R_0 + r} = ${show(I)}\\ \\mathrm{A}, \\qquad P_0 = I^2R_0 = ${show(I)}^2\\times${show(n(R0))} ${approx(P0)} ${qty(P0, "W")}.$$

**检验。** 这时电源总功率 $EI = ${show(n(E).mul(I))}\\ \\mathrm{W}$，内阻消耗 $I^2r = ${show(I.pow(2).mul(n(r)))}\\ \\mathrm{W}$，剩下 $${show(P0)}\\ \\mathrm{W}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the source's terminal voltage then?", "这时电源的路端电压是多少？"),
          answer: U,
          unit: "V",
          mistakes: [
            {
              value: n(E),
              why: t("Current flows, so part of the emf is lost inside: $U = E - Ir$.", "有电流时内阻上有电压降：$U = E - Ir$。"),
            },
          ],
          solution: t(
            `The terminal voltage is the emf less the drop across the internal resistance:

$$U = E - Ir = ${show(n(E))} - ${show(I)}\\times${show(n(r))} ${approx(U)} ${qty(U, "V")}.$$

**Check.** It is also the voltage across $R_0$, $IR_0 = ${show(I)}\\times${show(n(R0))} ${approx(U)} ${show(U)}\\ \\mathrm{V}$. ✓`,
            `路端电压等于电动势减去内阻上的电压：

$$U = E - Ir = ${show(n(E))} - ${show(I)}\\times${show(n(r))} ${approx(U)} ${qty(U, "V")}.$$

**检验。** 它也是 $R_0$ 两端的电压，$IR_0 = ${show(I)}\\times${show(n(R0))} ${approx(U)} ${show(U)}\\ \\mathrm{V}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoPowerInACircuit asks the power taken by a rheostat or a fixed resistor in a closed circuit. */
export const gaokaoPowerInACircuit = examTopic(
  "gaokao-power-in-a-circuit",
  t("Gaokao: Power in a Closed Circuit", "高考：闭合电路中的功率"),
  t(
    "Exam questions on a source with internal resistance feeding a fixed resistor and a rheostat: when each takes the greatest power, and how much.",
    "闭合电路功率的高考题：电源接定值电阻和滑动变阻器时，各自何时消耗最大功率、最大功率是多少。",
  ),
  "electricity-and-magnetism",
  ["dynamic-circuit-analysis"],
  ["emf-and-internal-resistance", "electrical-power"],
  t(
    "Which resistance takes the most power from a source? The answer differs for a resistor you can vary and one you cannot, and the papers test the difference.",
    "电源输出给哪个电阻的功率最大？可变电阻和定值电阻的答案不同，高考正是考查这一区别。",
  ),
  [powerKp, powerHarderKp],
);

// Power transmission

const lineCases = [
  [50000, 250, 10, 15],
  [100000, 500, 10, 10],
  [40000, 400, 5, 20],
  [60000, 300, 10, 12],
  [80000, 400, 10, 8],
  [120000, 600, 10, 5],
  [30000, 250, 6, 10],
  [66000, 330, 10, 11],
  [200000, 500, 8, 10],
  [36000, 240, 5, 4],
  [44000, 220, 10, 10],
  [150000, 500, 15, 15],
] as const;

const lineExplanation = t(
  `Power is sent at a high voltage to keep the current, and the loss, small. With an ideal step-up transformer of ratio $n_1:n_2$, the line voltage is $U_2 = \\frac{n_2}{n_1}U_1$ and the line current $I = \\frac{P}{U_2}$.

- The line of resistance $r$ loses $P_{\\text{lost}} = I^2r$, and the voltage $Ir$.
- The step-down transformer receives $U_3 = U_2 - Ir$, and gives the users $U_4$ with $\\frac{n_3}{n_4} = \\frac{U_3}{U_4}$.

> **Watch out.** The power lost is $I^2r$ with the **line's** current and resistance; $\\frac{U^2}{r}$ with the transmission voltage is wrong, since $U_2$ is not across the line.`,
  `输电时用高电压以减小电流，从而减小损耗。理想升压变压器匝数比为 $n_1:n_2$ 时，输电电压 $U_2 = \\frac{n_2}{n_1}U_1$，输电电流 $I = \\frac{P}{U_2}$。

- 电阻为 $r$ 的输电线损失功率 $P_{\\text{损}} = I^2r$，损失电压 $Ir$。
- 降压变压器输入电压 $U_3 = U_2 - Ir$，给用户的电压为 $U_4$，$\\frac{n_3}{n_4} = \\frac{U_3}{U_4}$。

> **注意。** 损失功率是 $I^2r$，用的是**输电线**的电流和电阻；用输电电压算 $\\frac{U^2}{r}$ 是错的，因为 $U_2$ 并不加在输电线两端。`,
);

const lineScene = (P: number, U1: number, k: number, r: number): Text =>
  t(
    `A power station's generator gives $${qty(P / 1000, "kW")}$ at $${qty(U1, "V")}$. An ideal transformer steps the voltage up $1:${k}$, and the power is sent along lines of total resistance $${qty(r, "Ω")}$ to an ideal step-down transformer that supplies users at $${qty(220, "V")}$.`,
    `某发电站发电机输出功率为 $${qty(P / 1000, "kW")}$，输出电压为 $${qty(U1, "V")}$。经匝数比为 $1:${k}$ 的理想升压变压器升压后，通过总电阻为 $${qty(r, "Ω")}$ 的输电线送到理想降压变压器，给用户提供 $${qty(220, "V")}$ 的电压。`,
  );

const lineLoss = (P: number, U1: number, k: number, r: number) => {
  const I = n(P).div(n(U1 * k));
  const loss = I.pow(2).mul(n(r));
  return {
    I,
    loss,
    problem: quantityProblem({
      prompt: t("How much power is lost in the lines?", "输电线上损失的功率是多少？"),
      answer: loss,
      unit: "W",
      mistakes: [
        {
          value: n(U1 * k)
            .pow(2)
            .div(n(r)),
          why: t("The transmission voltage is not across the lines: use $I^2r$.", "输电电压并不加在输电线两端：要用 $I^2r$。"),
        },
        {
          value: n(P).div(n(U1)).pow(2).mul(n(r)),
          why: t("That is the generator's current; the line current is $k$ times smaller.", "那是发电机的输出电流；输电电流要小 $k$ 倍。"),
        },
      ],
      solution: t(
        `Stepped up, the line voltage is $U_2 = ${k}\\times${U1} = ${U1 * k}\\ \\mathrm{V}$, and the line current $I = \\frac{P}{U_2} = \\frac{${P}}{${U1 * k}} = ${show(I)}\\ \\mathrm{A}$.

$$P_{\\text{lost}} = I^2r = ${show(I)}^2\\times${r} ${approx(loss)} ${qty(loss, "W")}.$$

**Check.** The fraction lost, $\\frac{${show(loss)}}{${P}} ${approx(loss.div(n(P)))} ${show(loss.div(n(P)))}$, is small, as transmission at a high voltage intends. ✓`,
        `升压后输电电压 $U_2 = ${k}\\times${U1} = ${U1 * k}\\ \\mathrm{V}$，输电电流 $I = \\frac{P}{U_2} = \\frac{${P}}{${U1 * k}} = ${show(I)}\\ \\mathrm{A}$。

$$P_{\\text{损}} = I^2r = ${show(I)}^2\\times${r} ${approx(loss)} ${qty(loss, "W")}.$$

**检验。** 损失的比例 $\\frac{${show(loss)}}{${P}} ${approx(loss.div(n(P)))} ${show(loss.div(n(P)))}$ 很小，这正是高压输电的目的。✓`,
      ),
    }),
  };
};

const lineKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Line current and the power lost", "输电电流与损失功率"),
  explanation: lineExplanation,
  generate(rng) {
    const [P, U1, k, r] = rng.cycle(lineCases);
    const { I, problem } = lineLoss(P, U1, k, r);
    return multistep({ prompt: lineScene(P, U1, k, r) }, [
      part(
        quantityProblem({
          prompt: t("What is the current in the transmission lines?", "输电线中的电流是多大？"),
          answer: I,
          unit: "A",
          mistakes: [
            { value: n(P).div(n(U1)), why: t("That is the generator's current, before the step-up.", "那是升压前发电机的输出电流。") },
          ],
          solution: t(
            `An ideal transformer keeps the power, so the line carries $P$ at the stepped-up voltage $U_2 = ${k}\\times${U1} = ${U1 * k}\\ \\mathrm{V}$:

$$I = \\frac{P}{U_2} = \\frac{${P}}{${U1 * k}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** The generator's current is $\\frac{${P}}{${U1}} = ${show(n(P).div(n(U1)))}\\ \\mathrm{A}$, and stepping the voltage up $${k}$ times steps the current down $${k}$ times. ✓`,
            `理想变压器功率不变，输电线以升压后的电压 $U_2 = ${k}\\times${U1} = ${U1 * k}\\ \\mathrm{V}$ 输送功率 $P$：

$$I = \\frac{P}{U_2} = \\frac{${P}}{${U1 * k}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 发电机输出电流 $\\frac{${P}}{${U1}} = ${show(n(P).div(n(U1)))}\\ \\mathrm{A}$，电压升高 $${k}$ 倍，电流减小为 $\\frac{1}{${k}}$。✓`,
          ),
        }),
      ),
      part(problem),
    ]);
  },
};

const lineHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The voltage reaching the users and the step-down ratio", "降压变压器的输入电压与匝数比"),
  explanation: lineExplanation,
  generate(rng) {
    const [P, U1, k, r] = rng.cycle(lineCases);
    const { I, problem } = lineLoss(P, U1, k, r);
    const U3 = n(U1 * k).sub(I.mul(n(r)));
    const ratio = U3.div(n(220));
    return multistep({ prompt: lineScene(P, U1, k, r) }, [
      part(problem),
      part(
        quantityProblem({
          prompt: t("What voltage reaches the step-down transformer?", "降压变压器的输入电压是多少？"),
          answer: U3,
          unit: "V",
          mistakes: [{ value: n(U1 * k), why: t("Part of the voltage, $Ir$, is lost along the lines.", "输电线上损失了 $Ir$ 的电压。") }],
          solution: t(
            `The lines drop $Ir = ${show(I)}\\times${r} = ${show(I.mul(n(r)))}\\ \\mathrm{V}$ of the $${U1 * k}\\ \\mathrm{V}$ sent:

$$U_3 = U_2 - Ir = ${U1 * k} - ${show(I.mul(n(r)))} ${approx(U3)} ${qty(U3, "V")}.$$

**Check.** The power arriving, $U_3I = ${show(U3.mul(I))}\\ \\mathrm{W}$, is the power sent less the power lost, $${P} - ${show(I.pow(2).mul(n(r)))}$. ✓`,
            `输电线上的电压降 $Ir = ${show(I)}\\times${r} = ${show(I.mul(n(r)))}\\ \\mathrm{V}$：

$$U_3 = U_2 - Ir = ${U1 * k} - ${show(I.mul(n(r)))} ${approx(U3)} ${qty(U3, "V")}.$$

**检验。** 到达的功率 $U_3I = ${show(U3.mul(I))}\\ \\mathrm{W}$，等于输送功率减去损失功率 $${P} - ${show(I.pow(2).mul(n(r)))}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "What turns ratio $n_3:n_4$ must the step-down transformer have? Give $\\frac{n_3}{n_4}$.",
            "降压变压器的匝数比 $n_3:n_4$ 应为多少？请给出 $\\frac{n_3}{n_4}$。",
          ),
          answer: ratio,
          unit: "",
          mistakes: [
            {
              value: n(U1 * k).div(n(220)),
              why: t(
                "The step-down transformer receives $U_3$, after the loss on the lines.",
                "降压变压器的输入电压是扣除线路损失后的 $U_3$。",
              ),
            },
          ],
          solution: t(
            `For an ideal transformer the voltages are in the ratio of the turns:

$$\\frac{n_3}{n_4} = \\frac{U_3}{U_4} = \\frac{${show(U3)}}{220} ${approx(ratio)} ${show(ratio)}.$$

**Check.** $\\frac{${show(U3)}}{${show(ratio)}} ${approx(n(220))} 220\\ \\mathrm{V}$, the users' voltage. ✓`,
            `理想变压器的电压之比等于匝数之比：

$$\\frac{n_3}{n_4} = \\frac{U_3}{U_4} = \\frac{${show(U3)}}{220} ${approx(ratio)} ${show(ratio)}.$$

**检验。** $\\frac{${show(U3)}}{${show(ratio)}} ${approx(n(220))} 220\\ \\mathrm{V}$，正是用户电压。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoPowerTransmission asks a line from a station to its users: current, power lost, voltage arriving and turns ratio. */
export const gaokaoPowerTransmission = examTopic(
  "gaokao-power-transmission",
  t("Gaokao: Power Transmission", "高考：远距离输电"),
  t(
    "Exam questions on sending power through step-up and step-down transformers: the line current, the power lost, the voltage arriving and the step-down ratio.",
    "远距离输电的高考题：输电电流、损失功率、降压变压器的输入电压和匝数比。",
  ),
  "electricity-and-magnetism",
  ["power-transmission"],
  ["transformers"],
  t(
    "Between the generator and the user stand two transformers and a long line. The papers ask for each voltage, current and power along the way, joined by the line's loss.",
    "发电机和用户之间有两个变压器和一段长输电线。高考依次考查各处的电压、电流和功率，用线路损失把它们联系起来。",
  ),
  [lineKp, lineHarderKp],
);

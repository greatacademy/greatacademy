import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a third set of exam topics of the required experiments.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// The parallelogram of forces

const forceCases = [
  ["3.00", "4.00", "4.90"],
  ["6.00", "8.00", "10.10"],
  ["1.50", "2.00", "2.45"],
  ["2.40", "3.20", "4.05"],
  ["4.50", "6.00", "7.40"],
  ["1.20", "1.60", "2.05"],
  ["3.60", "4.80", "6.10"],
  ["2.10", "2.80", "3.45"],
  ["0.90", "1.20", "1.55"],
  ["5.40", "7.20", "8.90"],
  ["2.70", "3.60", "4.55"],
  ["4.20", "5.60", "7.10"],
] as const;

const forceExplanation = t(
  `Two spring balances pull a knot to a point $O$ with forces $F_1$ and $F_2$; then one balance alone pulls it to the **same point**, reading $F'$. The parallelogram rule predicts the resultant $F$ of $F_1$ and $F_2$; the experiment compares it with $F'$, which is the resultant measured.

At an angle $\\theta$ between them,

$$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta},$$

which for $\\theta = 90^\\circ$ is $\\sqrt{F_1^2 + F_2^2}$.

> **Watch out.** The knot must reach the same point both times, so that the single force has the same effect as the two together.`,
  `用两个弹簧测力计以 $F_1$、$F_2$ 把结点拉到 $O$ 点；再用一个测力计把结点拉到**同一位置**，读数为 $F'$。按平行四边形定则作出 $F_1$、$F_2$ 的合力 $F$（理论值），与实际测得的合力 $F'$ 比较。

两力夹角为 $\\theta$ 时

$$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta},$$

$\\theta = 90^\\circ$ 时为 $\\sqrt{F_1^2 + F_2^2}$。

> **注意。** 两次必须把结点拉到同一位置，一个力的作用效果才与两个力共同的效果相同。`,
);

const forceKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The resultant by the parallelogram rule, and the difference from the measurement", "平行四边形定则作出的合力与实测值的差别"),
  explanation: forceExplanation,
  generate(rng) {
    const [F1, F2, Fm] = rng.cycle(forceCases);
    const F = sci(Math.sqrt(Number(F1) ** 2 + Number(F2) ** 2));
    const diff = n(Fm).sub(F).abs().div(F).mul(n(100));
    return multistep(
      {
        prompt: t(
          `In checking the parallelogram rule, two spring balances at right angles pull the knot to $O$ with $F_1 = ${qty(F1, "N")}$ and $F_2 = ${qty(F2, "N")}$. One balance alone, pulling the knot to the same point, reads $F' = ${qty(Fm, "N")}$.`,
          `验证力的平行四边形定则的实验中，两个弹簧测力计互成直角，以 $F_1 = ${qty(F1, "N")}$、$F_2 = ${qty(F2, "N")}$ 把结点拉到 $O$ 点。用一个测力计把结点拉到同一位置时读数为 $F' = ${qty(Fm, "N")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What resultant does the parallelogram rule give?", "按平行四边形定则，合力的理论值是多少？"),
            answer: F,
            unit: "N",
            mistakes: [
              {
                value: n(F1).add(n(F2)),
                why: t(
                  "Forces add as vectors: at right angles, $\\sqrt{F_1^2 + F_2^2}$.",
                  "力按矢量相加：互成直角时为 $\\sqrt{F_1^2 + F_2^2}$。",
                ),
              },
            ],
            solution: t(
              `At right angles the parallelogram is a rectangle, whose diagonal is

$$F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{${F1}^2 + ${F2}^2} ${approx(F)} ${qty(F, "N")}.$$

**Check.** It lies between $|F_1 - F_2|$ and $F_1 + F_2$, as every resultant must. ✓`,
              `互成直角时平行四边形是矩形，对角线

$$F = \\sqrt{F_1^2 + F_2^2} = \\sqrt{${F1}^2 + ${F2}^2} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 它介于 $|F_1 - F_2|$ 和 $F_1 + F_2$ 之间，任何合力都是如此。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("By what percentage does the measured $F'$ differ from it?", "实测值 $F'$ 与理论值相差百分之几？"),
            answer: diff,
            unit: "%",
            mistakes: [
              {
                value: n(Fm).sub(F).abs().div(n(Fm)).mul(n(100)),
                why: t("Compare with the predicted value: divide by $F$.", "与理论值比较：要除以 $F$。"),
              },
            ],
            solution: t(
              `The relative difference is

$$\\frac{|F' - F|}{F}\\times100\\% = \\frac{|${Fm} - ${show(F)}|}{${show(F)}}\\times100\\% ${approx(diff)} ${qty(diff, "%")}.$$

**Check.** A few per cent lies within the error of reading spring balances: the rule is confirmed. ✓`,
              `相对差为

$$\\frac{|F' - F|}{F}\\times100\\% = \\frac{|${Fm} - ${show(F)}|}{${show(F)}}\\times100\\% ${approx(diff)} ${qty(diff, "%")}.$$

**检验。** 几个百分点在弹簧测力计读数的误差范围内：平行四边形定则得到验证。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const angleCases = [
  [3, 5, 60],
  [4, 4, 120],
  [5, 3, 120],
  [6, 2, 60],
  [2, 2, 60],
  [5, 5, 120],
  [3, 8, 60],
  [6, 6, 120],
  [4, 7, 60],
  [8, 3, 120],
  [1, 3, 60],
  [7, 5, 120],
] as const;

const forceHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Forces at an angle other than a right angle", "不互成直角的两个力"),
  explanation: forceExplanation,
  generate(rng) {
    const [F1, F2, th] = rng.cycle(angleCases);
    const c = th === 60 ? 0.5 : -0.5;
    const F2r = F1 * F1 + F2 * F2 + 2 * F1 * F2 * c;
    const F = sci(Math.sqrt(F2r));
    const s = Math.sqrt(3) / 2;
    const alpha = sci((Math.atan2(F2 * s, F1 + F2 * c) * 180) / Math.PI);
    return multistep(
      {
        prompt: t(
          `Two spring balances pull a knot with $F_1 = ${qty(F1, "N")}$ and $F_2 = ${qty(F2, "N")}$, at $${th}^\\circ$ to each other.`,
          `两个弹簧测力计拉结点的力分别为 $F_1 = ${qty(F1, "N")}$ 和 $F_2 = ${qty(F2, "N")}$，两力夹角为 $${th}^\\circ$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is their resultant?", "它们的合力是多大？"),
            answer: F,
            unit: "N",
            mistakes: [
              {
                value: sci(Math.sqrt(F1 * F1 + F2 * F2)),
                why: t("They are not at right angles: include $2F_1F_2\\cos\\theta$.", "两力不垂直：要加上 $2F_1F_2\\cos\\theta$。"),
              },
            ],
            solution: t(
              `By the parallelogram rule, with $\\cos${th}^\\circ = ${c}$,

$$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta} = \\sqrt{${F1}^2 + ${F2}^2 + 2\\times${F1}\\times${F2}\\times(${c})} ${approx(F)} ${qty(F, "N")}.$$

**Check.** ${th === 60 ? "At $60^\\circ$ the forces mostly agree, so the resultant is more than either alone." : "At $120^\\circ$ they partly oppose, so the resultant is less than their sum by much."} ✓`,
              `由平行四边形定则，$\\cos${th}^\\circ = ${c}$，

$$F = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta} = \\sqrt{${F1}^2 + ${F2}^2 + 2\\times${F1}\\times${F2}\\times(${c})} ${approx(F)} ${qty(F, "N")}.$$

**检验。** ${th === 60 ? "夹角 $60^\\circ$ 时两力方向大体一致，合力大于任何一个分力。" : "夹角 $120^\\circ$ 时两力部分抵消，合力远小于两力之和。"}✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What angle does the resultant make with $F_1$?", "合力与 $F_1$ 的夹角是多少？"),
            answer: alpha,
            unit: "°",
            mistakes: [
              {
                value: sci(th / 2),
                why: t("The resultant bisects the angle only when the forces are equal.", "只有两力相等时合力才平分夹角。"),
              },
            ],
            solution: t(
              `Resolve along $F_1$ and across it: along, $F_1 + F_2\\cos\\theta = ${show(sci(F1 + F2 * c))}\\ \\mathrm{N}$; across, $F_2\\sin\\theta = ${show(sci(F2 * s))}\\ \\mathrm{N}$. So

$$\\alpha = \\arctan\\frac{${show(sci(F2 * s))}}{${show(sci(F1 + F2 * c))}} ${approx(alpha)} ${qty(alpha, "°")}.$$

**Check.** The resultant leans towards the larger force${F1 === F2 ? ", and with equal forces it bisects the angle" : ""}. ✓`,
              `沿 $F_1$ 方向和垂直方向分解：沿 $F_1$ 方向 $F_1 + F_2\\cos\\theta = ${show(sci(F1 + F2 * c))}\\ \\mathrm{N}$，垂直方向 $F_2\\sin\\theta = ${show(sci(F2 * s))}\\ \\mathrm{N}$。所以

$$\\alpha = \\arctan\\frac{${show(sci(F2 * s))}}{${show(sci(F1 + F2 * c))}} ${approx(alpha)} ${qty(alpha, "°")}.$$

**检验。** 合力偏向较大的分力${F1 === F2 ? "；两力相等时合力平分夹角" : ""}。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabParallelogramOfForces asks the experiment checking the parallelogram rule with spring balances. */
export const gaokaoLabParallelogramOfForces = examTopic(
  "gaokao-lab-parallelogram-of-forces",
  t("Gaokao Experiment: The Parallelogram of Forces", "高考实验：验证力的平行四边形定则"),
  t(
    "Exam questions on checking the parallelogram rule with spring balances: the predicted resultant, its difference from the measured one, and forces at other angles.",
    "验证力的平行四边形定则的高考题：合力的理论值、与实测值的差别，以及其他夹角时的合力。",
  ),
  "mechanics",
  ["composition-and-resolution-of-forces"],
  [],
  t(
    "One force with the same effect as two: the papers ask the prediction, the measurement and how they compare.",
    "一个力与两个力的作用效果相同：高考考查理论值、实测值及两者的比较。",
  ),
  [forceKp, forceHarderKp],
);

// The factors of centripetal force

const centCases = [
  [1, 2, 2, 1],
  [2, 1, 1, 2],
  [1, 3, 3, 1],
  [1, 1, 2, 1],
  [1, 1, 1, 2],
  [2, 1, 2, 1],
  [3, 1, 1, 3],
  [1, 2, 3, 1],
  [1, 3, 1, 2],
  [2, 3, 3, 1],
  [1, 1, 3, 1],
  [3, 2, 1, 2],
] as const;

const centExplanation = t(
  `In the centripetal force apparatus, two balls turn on two arms, each arm driven by a belt from a pulley on the handle. A belt moves both its pulleys at the same rim speed, so a pulley of radius $R$ turns at $\\omega \\propto \\frac{1}{R}$. The force on each ball shows on a scale, in proportion to

$$F = m\\omega^2r.$$

Changing one factor at a time, with the others the same on both sides, shows $F \\propto m$, $F \\propto r$ and $F \\propto \\omega^2$: a method of **control of variables**.

> **Watch out.** Belted pulleys share their rim speed, not their angular speed: halving a pulley's radius doubles its $\\omega$ and quadruples the force.`,
  `向心力演示器中，两个小球分别在两条横臂上转动，每条横臂由皮带与手柄上的塔轮相连。皮带传动的两轮边缘线速度相等，所以半径为 $R$ 的塔轮角速度 $\\omega \\propto \\frac{1}{R}$。标尺显示每个小球所受的向心力，它与

$$F = m\\omega^2r$$

成正比。每次只改变一个因素、其余因素两侧相同，就可以得出 $F \\propto m$、$F \\propto r$、$F \\propto \\omega^2$：这是**控制变量法**。

> **注意。** 皮带相连的两轮线速度相等，不是角速度相等：塔轮半径减半，角速度加倍，向心力变为四倍。`,
);

const centKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The ratio of the forces from the pulleys", "由塔轮求向心力之比"),
  explanation: centExplanation,
  generate(rng) {
    const [m1, m2, R2, R1] = rng.cycle(centCases);
    const wRatio = n(R2).div(n(R1));
    const ratio = n(m1).mul(wRatio.pow(2)).div(n(m2));
    return multistep(
      {
        prompt: t(
          `In the centripetal force apparatus, ball A of mass $${m1}m$ and ball B of mass $${m2}m$ turn at the same radius. A's arm is driven by a pulley of radius $${R1}R$ and B's by one of radius $${R2}R$; the pulleys on the handle are belted to them with equal radii.`
            .replace("1m", "m")
            .replace("1R", "R"),
          `向心力演示器中，质量为 $${m1}m$ 的小球 A 与质量为 $${m2}m$ 的小球 B 在相同半径处转动。A 所在横臂的塔轮半径为 $${R1}R$，B 的为 $${R2}R$，手柄上与它们用皮带相连的两轮半径相同。`
            .replace("1m", "m")
            .replace("1R", "R"),
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the ratio of A's angular speed to B's?", "A 与 B 的角速度之比是多少？"),
            answer: wRatio,
            unit: "",
            mistakes: [
              {
                value: n(R1).div(n(R2)),
                why: t(
                  "Equal rim speeds: the smaller pulley turns faster, $\\omega \\propto \\frac{1}{R}$.",
                  "线速度相等：半径小的塔轮转得快，$\\omega \\propto \\frac{1}{R}$。",
                ),
              },
            ],
            solution: t(
              `The handle turns both driving pulleys together, and they have equal radii, so both belts move at the same speed $v$. Each arm's pulley turns at $\\omega = \\frac{v}{R}$:

$$\\frac{\\omega_A}{\\omega_B} = \\frac{R_B}{R_A} = \\frac{${R2}}{${R1}} ${approx(wRatio)} ${show(wRatio)}.$$

**Check.** The arm with the smaller pulley turns faster. ✓`,
              `手柄带动两个主动轮一起转动，它们半径相同，所以两条皮带速度 $v$ 相同。每个横臂的塔轮角速度 $\\omega = \\frac{v}{R}$：

$$\\frac{\\omega_A}{\\omega_B} = \\frac{R_B}{R_A} = \\frac{${R2}}{${R1}} ${approx(wRatio)} ${show(wRatio)}.$$

**检验。** 塔轮小的横臂转得快。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the ratio of the force on A to that on B?", "A 与 B 所受向心力之比是多少？"),
            answer: ratio,
            unit: "",
            mistakes: [
              {
                value: n(m1).mul(wRatio).div(n(m2)),
                why: t(
                  "The force goes as $\\omega^2$: square the ratio of angular speeds.",
                  "向心力与 $\\omega^2$ 成正比：角速度之比要平方。",
                ),
              },
            ],
            solution: t(
              `With equal radii, $F = m\\omega^2r$ gives

$$\\frac{F_A}{F_B} = \\frac{m_A}{m_B}\\left(\\frac{\\omega_A}{\\omega_B}\\right)^2 = \\frac{${m1}}{${m2}}\\times${show(wRatio)}^2 ${approx(ratio)} ${show(ratio)}.$$

**Check.** The scales should show the same ratio of marks, which is what the apparatus checks. ✓`,
              `半径相同，由 $F = m\\omega^2r$ 得

$$\\frac{F_A}{F_B} = \\frac{m_A}{m_B}\\left(\\frac{\\omega_A}{\\omega_B}\\right)^2 = \\frac{${m1}}{${m2}}\\times${show(wRatio)}^2 ${approx(ratio)} ${show(ratio)}.$$

**检验。** 两侧标尺露出的格数之比应与此相同，演示器验证的正是这一点。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const rCases = [
  [20, "0.10", "0.15", 2],
  [30, "0.20", "0.10", 3],
  [50, "0.10", "0.20", 2],
  [40, "0.15", "0.05", 2],
  [10, "0.12", "0.18", 3],
  [25, "0.08", "0.16", 2],
  [60, "0.20", "0.15", 4],
  [15, "0.10", "0.10", 3],
  [35, "0.14", "0.07", 2],
  [45, "0.06", "0.12", 3],
  [80, "0.20", "0.10", 2],
  [12, "0.15", "0.15", 2],
] as const;

const centHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A force from the scale, and the angular speed", "由标尺示数求向心力与角速度"),
  explanation: centExplanation,
  generate(rng) {
    const [mg, r1, r2, k] = rng.cycle(rCases);
    const m = n(mg).div(n(1000));
    const F1 = rng.pick([1, 2, 3]);
    const F2 = n(F1)
      .mul(n(r2))
      .div(n(r1))
      .mul(n(k * k));
    const w1 = sci(Math.sqrt(F1 / (m.toNumber() * Number(r1))));
    return multistep(
      {
        prompt: t(
          `In the centripetal force apparatus, two equal balls of mass $${qty(mg, "g")}$ turn at radii $r_A = ${qty(r1, "m")}$ and $r_B = ${qty(r2, "m")}$. B's arm turns ${k} times as fast as A's. The scale shows the force on A as $${qty(F1, "N")}$.`,
          `向心力演示器中，两个质量都为 $${qty(mg, "g")}$ 的小球分别在半径 $r_A = ${qty(r1, "m")}$ 和 $r_B = ${qty(r2, "m")}$ 处转动，B 所在横臂的角速度是 A 的 ${k} 倍。标尺显示 A 所受的向心力为 $${qty(F1, "N")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What force should the scale show for B?", "标尺应显示 B 所受的向心力为多少？"),
            answer: F2,
            unit: "N",
            mistakes: [
              {
                value: n(F1).mul(n(r2)).div(n(r1)).mul(n(k)),
                why: t(`The force goes as $\\omega^2$: multiply by $${k}^2$.`, `向心力与 $\\omega^2$ 成正比：要乘 $${k}^2$。`),
              },
            ],
            solution: t(
              `With equal masses, $F = m\\omega^2r$ gives $\\frac{F_B}{F_A} = \\left(\\frac{\\omega_B}{\\omega_A}\\right)^2\\frac{r_B}{r_A}$:

$$F_B = ${F1}\\times${k}^2\\times\\frac{${r2}}{${r1}} ${approx(F2)} ${qty(F2, "N")}.$$

**Check.** Each factor acts separately: ${k}^2 from the speed and $\\frac{${r2}}{${r1}}$ from the radius. ✓`,
              `两球质量相等，由 $F = m\\omega^2r$ 得 $\\frac{F_B}{F_A} = \\left(\\frac{\\omega_B}{\\omega_A}\\right)^2\\frac{r_B}{r_A}$：

$$F_B = ${F1}\\times${k}^2\\times\\frac{${r2}}{${r1}} ${approx(F2)} ${qty(F2, "N")}.$$

**检验。** 两个因素分别起作用：角速度贡献 ${k}^2，半径贡献 $\\frac{${r2}}{${r1}}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is A's angular speed?", "A 的角速度是多大？"),
            answer: w1,
            unit: "rad/s",
            mistakes: [{ value: sci(Math.sqrt(F1 / (Number(mg) * Number(r1)))), why: t("Change grams to kilograms.", "克要换算成千克。") }],
            solution: t(
              `From $F_A = m\\omega_A^2r_A$ with $m = ${show(m)}\\ \\mathrm{kg}$:

$$\\omega_A = \\sqrt{\\frac{F_A}{mr_A}} = \\sqrt{\\frac{${F1}}{${show(m)}\\times${r1}}} ${approx(w1)} ${qty(w1, "rad/s")}.$$

**Check.** $m\\omega_A^2r_A = ${show(m)}\\times${show(w1)}^2\\times${r1} ${approx(n(F1))} ${F1}\\ \\mathrm{N}$. ✓`,
              `由 $F_A = m\\omega_A^2r_A$，$m = ${show(m)}\\ \\mathrm{kg}$：

$$\\omega_A = \\sqrt{\\frac{F_A}{mr_A}} = \\sqrt{\\frac{${F1}}{${show(m)}\\times${r1}}} ${approx(w1)} ${qty(w1, "rad/s")}.$$

**检验。** $m\\omega_A^2r_A = ${show(m)}\\times${show(w1)}^2\\times${r1} ${approx(n(F1))} ${F1}\\ \\mathrm{N}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabCentripetalForce asks the centripetal force apparatus: ratios of angular speed and force, and forces read from the scale. */
export const gaokaoLabCentripetalForce = examTopic(
  "gaokao-lab-centripetal-force",
  t("Gaokao Experiment: The Factors of Centripetal Force", "高考实验：探究向心力大小的影响因素"),
  t(
    "Exam questions on the centripetal force apparatus: angular speeds from belted pulleys, the ratio of forces, a force from the scale and an angular speed.",
    "向心力演示器的高考题：由皮带塔轮求角速度之比、向心力之比、由标尺示数求向心力与角速度。",
  ),
  "mechanics",
  ["centripetal-force"],
  [],
  t(
    "Control of variables on a turning apparatus: the papers ask which factor changed and by how much the force must change.",
    "在转动的演示器上控制变量：高考考查改变了哪个因素、向心力应改变多少。",
  ),
  [centKp, centHarderKp],
);

// Boyle's law with a syringe

const syringeCases = [
  [20, "1.0", 16],
  [20, "1.0", 10],
  [30, "1.0", 24],
  [40, "1.0", 25],
  [10, "1.0", 8],
  [25, "1.0", 20],
  [16, "1.0", 10],
  [30, "1.0", 20],
  [12, "1.0", 8],
  [24, "1.0", 15],
  [50, "1.0", 40],
  [36, "1.0", 30],
] as const;

const syringeExplanation = t(
  `A syringe sealed to a pressure gauge holds a fixed mass of air. Pushing the plunger **slowly** keeps the temperature constant, and the readings of pressure $p$ and volume $V$ then satisfy Boyle's law, $pV = \\text{const}$. Plotted as $p$ against $\\frac{1}{V}$, the points lie on a straight line through the origin, whose slope is $pV$.

If air leaks out, the product $pV$ falls, and so does the slope; if the temperature rises, it grows.

> **Watch out.** Plot $p$ against $\\frac{1}{V}$, not against $V$: a straight line is what shows the law, and $p$ against $V$ is a curve.`,
  `注射器与压强计相连，封闭一定质量的空气。**缓慢**推动活塞使温度保持不变，测得的压强 $p$ 和体积 $V$ 满足玻意耳定律 $pV = \\text{常量}$。作 $p$–$\\frac{1}{V}$ 图像，各点在一条过原点的直线上，斜率为 $pV$。

若漏气，$pV$ 减小，斜率变小；若温度升高，斜率变大。

> **注意。** 要作 $p$–$\\frac{1}{V}$ 图像而不是 $p$–$V$ 图像：直线才能直观地说明规律，$p$–$V$ 图像是曲线。`,
);

const syringeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The pressure after compression, and the slope of the line", "压缩后的压强与图线的斜率"),
  explanation: syringeExplanation,
  generate(rng) {
    const [V1, p1, V2] = rng.cycle(syringeCases);
    const p2 = n(p1).mul(n(V1)).div(n(V2));
    const slope = n(p1).mul(n(V1));
    return multistep(
      {
        prompt: t(
          `In checking Boyle's law with a syringe, the air inside is at $${p1}\\times10^5\\ \\mathrm{Pa}$ when its volume is $${qty(V1, "mL")}$. The plunger is then pushed in slowly to $${qty(V2, "mL")}$.`,
          `用注射器验证玻意耳定律的实验中，注射器内空气体积为 $${qty(V1, "mL")}$ 时压强为 $${p1}\\times10^5\\ \\mathrm{Pa}$。然后缓慢推动活塞，使体积变为 $${qty(V2, "mL")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What pressure should the gauge read, in units of $10^5\\ \\mathrm{Pa}$?",
              "压强计的示数应为多少？（以 $10^5\\ \\mathrm{Pa}$ 为单位）",
            ),
            answer: p2,
            unit: "",
            mistakes: [
              {
                value: n(p1).mul(n(V2)).div(n(V1)),
                why: t(
                  "Smaller volume, larger pressure: $p_2 = \\frac{p_1V_1}{V_2}$.",
                  "体积减小，压强增大：$p_2 = \\frac{p_1V_1}{V_2}$。",
                ),
              },
            ],
            solution: t(
              `Slowly, at constant temperature, $p_1V_1 = p_2V_2$:

$$p_2 = \\frac{p_1V_1}{V_2} = \\frac{${p1}\\times${V1}}{${V2}} ${approx(p2)} ${show(p2)}\\times10^5\\ \\mathrm{Pa}.$$

**Check.** The volume fell to $\\frac{${V2}}{${V1}}$ of itself, and the pressure rose by the inverse factor. ✓`,
              `缓慢压缩，温度不变，$p_1V_1 = p_2V_2$：

$$p_2 = \\frac{p_1V_1}{V_2} = \\frac{${p1}\\times${V1}}{${V2}} ${approx(p2)} ${show(p2)}\\times10^5\\ \\mathrm{Pa}.$$

**检验。** 体积变为原来的 $\\frac{${V2}}{${V1}}$，压强按反比增大。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "On a graph of $p$ (in $10^5\\ \\mathrm{Pa}$) against $\\frac{1}{V}$ (in $\\mathrm{mL^{-1}}$), what is the slope of the line?",
              "在 $p$（单位 $10^5\\ \\mathrm{Pa}$）–$\\frac{1}{V}$（单位 $\\mathrm{mL^{-1}}$）图像中，直线的斜率是多少？",
            ),
            answer: slope,
            unit: "",
            mistakes: [
              {
                value: n(p1).div(n(V1)),
                why: t(
                  "$p = \\frac{C}{V}$: the slope against $\\frac{1}{V}$ is the product $pV$.",
                  "$p = \\frac{C}{V}$：对 $\\frac{1}{V}$ 的斜率是乘积 $pV$。",
                ),
              },
            ],
            solution: t(
              `Boyle's law $p = \\frac{C}{V}$ is a straight line through the origin in $p$ against $\\frac{1}{V}$, with slope $C = pV$:

$$k = p_1V_1 = ${p1}\\times${V1} ${approx(slope)} ${show(slope)}.$$

**Check.** The second point gives the same: $${show(p2)}\\times${V2} = ${show(p2.mul(n(V2)))}$. ✓`,
              `玻意耳定律 $p = \\frac{C}{V}$ 在 $p$–$\\frac{1}{V}$ 图像中是过原点的直线，斜率 $C = pV$：

$$k = p_1V_1 = ${p1}\\times${V1} ${approx(slope)} ${show(slope)}.$$

**检验。** 第二个点得出同样的结果：$${show(p2)}\\times${V2} = ${show(p2.mul(n(V2)))}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const syringeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A leak, read from the products $pV$", "由 $pV$ 的乘积判断漏气"),
  explanation: syringeExplanation,
  generate(rng) {
    const [V1, p1, V2] = rng.cycle(syringeCases);
    const leak = rng.pick([5, 10, 20]);
    const p2 = n(p1)
      .mul(n(V1))
      .mul(n(100 - leak))
      .div(n(100))
      .div(n(V2));
    const ideal = n(p1).mul(n(V1)).div(n(V2));
    return multistep(
      {
        prompt: t(
          `In checking Boyle's law with a syringe, the air inside is at $${p1}\\times10^5\\ \\mathrm{Pa}$ when its volume is $${qty(V1, "mL")}$. After the plunger is pushed slowly to $${qty(V2, "mL")}$, the gauge reads $${show(p2)}\\times10^5\\ \\mathrm{Pa}$.`,
          `用注射器验证玻意耳定律的实验中，注射器内空气体积为 $${qty(V1, "mL")}$ 时压强为 $${p1}\\times10^5\\ \\mathrm{Pa}$。缓慢推动活塞使体积变为 $${qty(V2, "mL")}$ 后，压强计示数为 $${show(p2)}\\times10^5\\ \\mathrm{Pa}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What pressure would Boyle's law predict, in units of $10^5\\ \\mathrm{Pa}$?",
              "按玻意耳定律，压强应为多少？（以 $10^5\\ \\mathrm{Pa}$ 为单位）",
            ),
            answer: ideal,
            unit: "",
            mistakes: [
              { value: p2, why: t("That is the reading; the prediction assumes no air escaped.", "那是读数；预测值假设没有漏气。") },
            ],
            solution: t(
              `If the mass of air stayed the same, $p_1V_1 = p_2V_2$:

$$p_2 = \\frac{${p1}\\times${V1}}{${V2}} ${approx(ideal)} ${show(ideal)}\\times10^5\\ \\mathrm{Pa}.$$

**Check.** The reading, $${show(p2)}$, is lower: the product $pV$ has fallen. ✓`,
              `若气体质量不变，$p_1V_1 = p_2V_2$：

$$p_2 = \\frac{${p1}\\times${V1}}{${V2}} ${approx(ideal)} ${show(ideal)}\\times10^5\\ \\mathrm{Pa}.$$

**检验。** 读数 $${show(p2)}$ 较小：$pV$ 的乘积减小了。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "If the drop is due to a leak at constant temperature, what percentage of the air escaped?",
              "若压强偏小是温度不变时漏气造成的，漏掉的空气占原来的百分之几？",
            ),
            answer: n(leak),
            unit: "%",
            mistakes: [
              {
                value: n(100 - leak),
                why: t(
                  "That is the share that stayed; the question asks the share that escaped.",
                  "那是剩下的比例；题目问的是漏掉的比例。",
                ),
              },
            ],
            solution: t(
              `At constant temperature the mass of gas is in proportion to $pV$. Before, $pV = ${show(n(p1).mul(n(V1)))}$; after, $${show(p2)}\\times${V2} = ${show(p2.mul(n(V2)))}$. The share remaining is $\\frac{${show(p2.mul(n(V2)))}}{${show(n(p1).mul(n(V1)))}} = ${show(p2.mul(n(V2)).div(n(p1).mul(n(V1))))}$, so the share escaped is

$$\\left(1 - ${show(p2.mul(n(V2)).div(n(p1).mul(n(V1))))}\\right)\\times100\\% = ${qty(leak, "%")}.$$

**Check.** A leak lowers the slope of the $p$–$\\frac{1}{V}$ line in the same proportion. ✓`,
              `温度不变时气体质量与 $pV$ 成正比。原来 $pV = ${show(n(p1).mul(n(V1)))}$，后来 $${show(p2)}\\times${V2} = ${show(p2.mul(n(V2)))}$。剩下的比例为 $\\frac{${show(p2.mul(n(V2)))}}{${show(n(p1).mul(n(V1)))}} = ${show(p2.mul(n(V2)).div(n(p1).mul(n(V1))))}$，所以漏掉的比例为

$$\\left(1 - ${show(p2.mul(n(V2)).div(n(p1).mul(n(V1))))}\\right)\\times100\\% = ${qty(leak, "%")}.$$

**检验。** 漏气使 $p$–$\\frac{1}{V}$ 图线的斜率按同样的比例减小。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabBoylesLaw asks the syringe experiment of Boyle's law: predictions, the slope of p against 1/V, and a leak. */
export const gaokaoLabBoylesLaw = examTopic(
  "gaokao-lab-boyles-law",
  t("Gaokao Experiment: Boyle's Law", "高考实验：探究气体等温变化的规律"),
  t(
    "Exam questions on the syringe experiment of Boyle's law: the pressure after compression, the slope of $p$ against $\\frac{1}{V}$, and how a leak shows in the data.",
    "用注射器探究气体等温变化规律的高考题：压缩后的压强、$p$–$\\frac{1}{V}$ 图像的斜率，以及数据中漏气的表现。",
  ),
  "thermal",
  ["boyles-law"],
  [],
  t(
    "A straight line through the origin, and what bends its slope: the papers ask the graph and the errors.",
    "一条过原点的直线以及使斜率改变的原因：高考考查图像和误差。",
  ),
  [syringeKp, syringeHarderKp],
);

// The voltage–turns ratio of a transformer

const coilCases = [
  [400, 200, 12, "5.6"],
  [800, 400, 8, "3.8"],
  [200, 400, 4, "7.6"],
  [400, 100, 16, "3.7"],
  [800, 200, 12, "2.8"],
  [100, 400, 2, "7.5"],
  [400, 800, 6, "11.4"],
  [200, 100, 10, "4.7"],
  [800, 100, 16, "1.9"],
  [100, 200, 3, "5.7"],
  [400, 1400, 2, "6.6"],
  [1400, 400, 14, "3.8"],
] as const;

const coilExplanation = t(
  `In the experiment of the transformer, a low alternating voltage $U_1$ is put on a coil of $n_1$ turns on a removable iron core, and a voltmeter for alternating current reads $U_2$ across a coil of $n_2$ turns. An ideal transformer would give

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}.$$

A real one gives a slightly smaller $U_2$: some of the magnetic flux leaks out of the core, and the coils and core waste a little energy.

An unknown number of turns can be found by winding a test coil of $n_0$ turns on the core: it reads $U_0 = U_1\\frac{n_0}{n_1}$, the **volts per turn**.

> **Watch out.** Use only a low voltage, under $12\\ \\mathrm{V}$, and alternating current: a steady current makes no changing flux and no output.`,
  `探究变压器电压与匝数关系的实验中，在可拆变压器上把低压交流电压 $U_1$ 加在 $n_1$ 匝的线圈上，用交流电压表测 $n_2$ 匝线圈两端的电压 $U_2$。理想变压器满足

$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}.$$

实际测得的 $U_2$ 略小：有漏磁，线圈和铁芯也有能量损耗。

未知匝数可以这样测：在铁芯上绕 $n_0$ 匝的测试线圈，它的电压 $U_0 = U_1\\frac{n_0}{n_1}$，即**每匝的电压**。

> **注意。** 只能用低于 $12\\ \\mathrm{V}$ 的低压交流电：恒定电流不产生变化的磁通，副线圈没有输出。`,
);

const coilKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The ideal output and how close the real one comes", "理想输出电压与实测值的接近程度"),
  explanation: coilExplanation,
  generate(rng) {
    const [n1, n2, U1, Um] = rng.cycle(coilCases);
    const U2 = n(U1).mul(n(n2)).div(n(n1));
    const pct = n(Um).div(U2).mul(n(100));
    return multistep(
      {
        prompt: t(
          `In the experiment of the transformer, $${qty(U1, "V")}$ of alternating voltage is put on a coil of ${n1} turns, and a voltmeter reads $${qty(Um, "V")}$ across a coil of ${n2} turns on the same core.`,
          `探究变压器电压与匝数关系的实验中，把 $${qty(U1, "V")}$ 的交流电压加在 ${n1} 匝的线圈上，同一铁芯上 ${n2} 匝线圈两端的电压表示数为 $${qty(Um, "V")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What voltage would an ideal transformer give?", "若为理想变压器，输出电压应为多少？"),
            answer: U2,
            unit: "V",
            mistakes: [
              {
                value: n(U1).mul(n(n1)).div(n(n2)),
                why: t("Voltage goes with turns: $U_2 = U_1\\frac{n_2}{n_1}$.", "电压与匝数成正比：$U_2 = U_1\\frac{n_2}{n_1}$。"),
              },
            ],
            solution: t(
              `For an ideal transformer each turn has the same voltage, so

$$U_2 = U_1\\frac{n_2}{n_1} = ${U1}\\times\\frac{${n2}}{${n1}} ${approx(U2)} ${qty(U2, "V")}.$$

**Check.** ${n2 > n1 ? "More turns on the output: a step-up, so $U_2 > U_1$." : "Fewer turns on the output: a step-down, so $U_2 < U_1$."} ✓`,
              `理想变压器每匝的电压相同，所以

$$U_2 = U_1\\frac{n_2}{n_1} = ${U1}\\times\\frac{${n2}}{${n1}} ${approx(U2)} ${qty(U2, "V")}.$$

**检验。** ${n2 > n1 ? "副线圈匝数多：升压，$U_2 > U_1$。" : "副线圈匝数少：降压，$U_2 < U_1$。"}✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What percentage of the ideal voltage does the meter show?", "电压表示数是理想值的百分之几？"),
            answer: pct,
            unit: "%",
            mistakes: [
              {
                value: U2.div(n(Um)).mul(n(100)),
                why: t("Measured over ideal: the reading goes on top.", "实测值比理想值：读数在分子上。"),
              },
            ],
            solution: t(
              `$$\\frac{U_{\\text{measured}}}{U_{\\text{ideal}}} = \\frac{${Um}}{${show(U2)}}\\times100\\% ${approx(pct)} ${qty(pct, "%")}.$$

It is a little under $100\\%$, because some flux leaks from the core and the coils and core waste energy.

**Check.** It is less than $100\\%$: a real transformer never gives more than the ideal. ✓`,
              `$$\\frac{U_{\\text{实}}}{U_{\\text{理}}} = \\frac{${Um}}{${show(U2)}}\\times100\\% ${approx(pct)} ${qty(pct, "%")}.$$

它略小于 $100\\%$，因为有漏磁，线圈和铁芯也有能量损耗。

**检验。** 小于 $100\\%$：实际变压器的输出不会超过理想值。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const coilHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Counting the turns of a coil with a test coil", "用测试线圈测定线圈匝数"),
  explanation: coilExplanation,
  generate(rng) {
    const [n1, n2, U1] = rng.cycle(coilCases);
    const n0 = rng.pick([10, 20, 50]);
    const U0 = n(U1).mul(n(n0)).div(n(n1));
    const U2 = n(U1).mul(n(n2)).div(n(n1));
    return multistep(
      {
        prompt: t(
          `A transformer's two coils have unknown turns. A test coil of ${n0} turns is wound on its core. With $${qty(U1, "V")}$ of alternating voltage on the first coil, the test coil reads $${qty(U0, "V")}$ and the second coil reads $${qty(U2, "V")}$. Treat the transformer as ideal.`,
          `一个变压器的两个线圈匝数未知。在铁芯上绕一个 ${n0} 匝的测试线圈。在第一个线圈上加 $${qty(U1, "V")}$ 的交流电压时，测试线圈两端电压为 $${qty(U0, "V")}$，第二个线圈两端电压为 $${qty(U2, "V")}$。把变压器看作理想变压器。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How many turns has the first coil?", "第一个线圈有多少匝？"),
            answer: n(n1),
            unit: "",
            mistakes: [
              {
                value: U0.mul(n(n0)).div(n(U1)),
                why: t("Turns go with voltage: $n_1 = n_0\\frac{U_1}{U_0}$.", "匝数与电压成正比：$n_1 = n_0\\frac{U_1}{U_0}$。"),
              },
            ],
            solution: t(
              `Each turn has $\\frac{U_0}{n_0} = \\frac{${show(U0)}}{${n0}} = ${show(U0.div(n(n0)))}\\ \\mathrm{V}$. The first coil has $${U1}\\ \\mathrm{V}$, so

$$n_1 = n_0\\frac{U_1}{U_0} = ${n0}\\times\\frac{${U1}}{${show(U0)}} ${approx(n(n1))} ${n1}.$$

**Check.** $${n1}\\times${show(U0.div(n(n0)))} = ${U1}\\ \\mathrm{V}$. ✓`,
              `每匝的电压为 $\\frac{U_0}{n_0} = \\frac{${show(U0)}}{${n0}} = ${show(U0.div(n(n0)))}\\ \\mathrm{V}$。第一个线圈两端为 $${U1}\\ \\mathrm{V}$，所以

$$n_1 = n_0\\frac{U_1}{U_0} = ${n0}\\times\\frac{${U1}}{${show(U0)}} ${approx(n(n1))} ${n1}.$$

**检验。** $${n1}\\times${show(U0.div(n(n0)))} = ${U1}\\ \\mathrm{V}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How many turns has the second coil?", "第二个线圈有多少匝？"),
            answer: n(n2),
            unit: "",
            mistakes: [
              {
                value: n(n0).mul(U0).div(U2),
                why: t(
                  "Divide the coil's voltage by the volts per turn: $n_2 = n_0\\frac{U_2}{U_0}$.",
                  "用线圈电压除以每匝的电压：$n_2 = n_0\\frac{U_2}{U_0}$。",
                ),
              },
            ],
            solution: t(
              `The same volts per turn hold for every coil on the core:

$$n_2 = n_0\\frac{U_2}{U_0} = ${n0}\\times\\frac{${show(U2)}}{${show(U0)}} ${approx(n(n2))} ${n2}.$$

**Check.** $\\frac{U_1}{U_2} = \\frac{${U1}}{${show(U2)}} = ${show(n(U1).div(U2))} = \\frac{${n1}}{${n2}}$. ✓`,
              `铁芯上每个线圈每匝的电压都相同：

$$n_2 = n_0\\frac{U_2}{U_0} = ${n0}\\times\\frac{${show(U2)}}{${show(U0)}} ${approx(n(n2))} ${n2}.$$

**检验。** $\\frac{U_1}{U_2} = \\frac{${U1}}{${show(U2)}} = ${show(n(U1).div(U2))} = \\frac{${n1}}{${n2}}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabTransformer asks the experiment of a transformer's voltages and turns, and counting turns with a test coil. */
export const gaokaoLabTransformer = examTopic(
  "gaokao-lab-transformer",
  t("Gaokao Experiment: Voltage and Turns of a Transformer", "高考实验：探究变压器电压与线圈匝数的关系"),
  t(
    "Exam questions on the transformer experiment: the ideal output, how close the real one comes, and counting a coil's turns with a test coil.",
    "探究变压器电压与匝数关系的高考题：理想输出电压、实测值与理想值的接近程度，以及用测试线圈测定匝数。",
  ),
  "electricity-and-magnetism",
  ["transformers"],
  [],
  t(
    "Volts per turn, the same on every coil of a core: the papers ask the ratio, the shortfall and the count.",
    "每匝电压在同一铁芯的各线圈上都相同：高考考查电压比、实测值的不足和匝数的测定。",
  ),
  [coilKp, coilHarderKp],
);

// The charge of a capacitor from a current–time graph

const dischargeCases = [
  [8, "0.2", "0.4", 40],
  [6, "0.1", "0.5", 36],
  [10, "0.2", "0.2", 50],
  [12, "0.5", "0.2", 30],
  [9, "0.1", "0.2", 45],
  [8, "0.4", "0.1", 25],
  [5, "0.2", "0.5", 32],
  [6, "0.5", "0.4", 24],
  [10, "0.1", "0.4", 40],
  [4, "0.2", "0.25", 35],
  [12, "0.2", "0.5", 48],
  [3, "0.1", "0.5", 30],
] as const;

const dischargeExplanation = t(
  `A capacitor charged to $U$ discharges through a resistor $R$, and a current sensor records $I$ against $t$. The current starts at $I_0 = \\frac{U}{R}$ and falls away. Since $Q = \\int I\\,dt$, the **area under the curve** is the charge the capacitor held. Counting squares under the curve (more than half counts as one) and multiplying by the charge of one square gives $Q$, and then

$$C = \\frac{Q}{U}.$$

> **Watch out.** One square's charge is its height times its width, in amperes times seconds: read both scales of the graph.`,
  `电容器充电到 $U$ 后通过电阻 $R$ 放电，电流传感器记录 $I$–$t$ 图像。电流从 $I_0 = \\frac{U}{R}$ 开始逐渐减小。由 $Q = \\int I\\,dt$，**图线与坐标轴围成的面积**就是电容器原来所带的电荷量。数出图线下的格数（超过半格的算一格），乘以每格代表的电荷量得 $Q$，再由

$$C = \\frac{Q}{U}$$

求电容。

> **注意。** 每一小格代表的电荷量等于它的高乘宽（安乘秒）：要读清两个坐标轴的标度。`,
);

const dischargeScene = (U: number, h: string, w: string, N: number): Text =>
  t(
    `A capacitor charged to $${qty(U, "V")}$ discharges through a resistor, and a sensor plots the current against time. Each small square of the graph is $${qty(h, "mA")}$ high and $${qty(w, "s")}$ wide, and about ${N} squares lie under the curve.`,
    `电容器充电到 $${qty(U, "V")}$ 后通过电阻放电，传感器画出电流随时间变化的图像。图中每小格高 $${qty(h, "mA")}$、宽 $${qty(w, "s")}$，图线下约有 ${N} 格。`,
  );

const dischargeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The charge from the area, and the capacitance", "由面积求电荷量与电容"),
  explanation: dischargeExplanation,
  generate(rng) {
    const [U, h, w, N] = rng.cycle(dischargeCases);
    const one = n(h).div(n(1000)).mul(n(w));
    const Q = one.mul(n(N));
    const C = Q.div(n(U)).mul(n(1000000));
    return multistep({ prompt: dischargeScene(U, h, w, N) }, [
      part(
        quantityProblem({
          prompt: t("About how much charge did the capacitor hold?", "电容器原来所带的电荷量约为多少？"),
          answer: Q.mul(n(1000000)),
          unit: "µC",
          mistakes: [
            {
              value: n(h).mul(n(w)).mul(n(N)).mul(n(1000000)),
              why: t("Change milliamperes to amperes before multiplying.", "相乘前要把毫安换算成安。"),
            },
          ],
          solution: t(
            `Each square stands for $${h}\\ \\mathrm{mA}\\times${w}\\ \\mathrm{s} = ${show(one.mul(n(1000000)))}\\ \\mathrm{\\mu C}$. The area under the curve is ${N} squares:

$$Q = ${N}\\times${show(one.mul(n(1000000)))}\\ \\mathrm{\\mu C} ${approx(Q.mul(n(1000000)))} ${qty(Q.mul(n(1000000)), "µC")}.$$

**Check.** The area under a current–time graph is charge, as distance is the area under a speed–time graph. ✓`,
            `每格代表 $${h}\\ \\mathrm{mA}\\times${w}\\ \\mathrm{s} = ${show(one.mul(n(1000000)))}\\ \\mathrm{\\mu C}$。图线下的面积为 ${N} 格：

$$Q = ${N}\\times${show(one.mul(n(1000000)))}\\ \\mathrm{\\mu C} ${approx(Q.mul(n(1000000)))} ${qty(Q.mul(n(1000000)), "µC")}.$$

**检验。** $I$–$t$ 图像下的面积是电荷量，就像 $v$–$t$ 图像下的面积是位移。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the capacitance?", "电容器的电容约为多少？"),
          answer: C,
          unit: "µF",
          mistakes: [
            {
              value: Q.mul(n(U)).mul(n(1000000)),
              why: t("$C = \\frac{Q}{U}$: divide by the voltage.", "$C = \\frac{Q}{U}$：要除以电压。"),
            },
          ],
          solution: t(
            `The capacitor held $Q = ${show(Q.mul(n(1000000)))}\\ \\mathrm{\\mu C}$ at $${U}\\ \\mathrm{V}$:

$$C = \\frac{Q}{U} = \\frac{${show(Q.mul(n(1000000)))}\\ \\mathrm{\\mu C}}{${U}\\ \\mathrm{V}} ${approx(C)} ${qty(C, "µF")}.$$

**Check.** $CU = ${show(C)}\\times${U} = ${show(C.mul(n(U)))}\\ \\mathrm{\\mu C}$, the area. ✓`,
            `电容器在 $${U}\\ \\mathrm{V}$ 时带电 $Q = ${show(Q.mul(n(1000000)))}\\ \\mathrm{\\mu C}$：

$$C = \\frac{Q}{U} = \\frac{${show(Q.mul(n(1000000)))}\\ \\mathrm{\\mu C}}{${U}\\ \\mathrm{V}} ${approx(C)} ${qty(C, "µF")}.$$

**检验。** $CU = ${show(C)}\\times${U} = ${show(C.mul(n(U)))}\\ \\mathrm{\\mu C}$，正是面积。✓`,
          ),
        }),
      ),
    ]);
  },
};

const dischargeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The resistor from the first current, and the energy stored", "由初始电流求电阻与储存的能量"),
  explanation: dischargeExplanation,
  generate(rng) {
    const [U, h, w, N] = rng.cycle(dischargeCases);
    const I0 = rng.pick([2, 3, 4]);
    const I0mA = n(h).mul(n(I0 * 5));
    const R = n(U).div(I0mA.div(n(1000)));
    const Q = n(h).div(n(1000)).mul(n(w)).mul(n(N));
    const E = Q.mul(n(U)).div(n(2)).mul(n(1000));
    return multistep(
      {
        prompt: t(
          `${dischargeScene(U, h, w, N).en} The curve starts at $${qty(I0mA, "mA")}$.`,
          `${dischargeScene(U, h, w, N)["zh-CN"]}图线起点的电流为 $${qty(I0mA, "mA")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the resistance it discharges through?", "放电电阻的阻值是多少？"),
            answer: R,
            unit: "Ω",
            mistakes: [{ value: n(U).div(I0mA), why: t("Change milliamperes to amperes.", "毫安要换算成安。") }],
            solution: t(
              `At the start the capacitor's whole voltage is across the resistor, so $I_0 = \\frac{U}{R}$:

$$R = \\frac{U}{I_0} = \\frac{${U}}{${show(I0mA.div(n(1000)))}} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** As the charge drains, the voltage and so the current fall: the curve starts at its highest. ✓`,
              `开始放电时电容器的全部电压加在电阻上，$I_0 = \\frac{U}{R}$：

$$R = \\frac{U}{I_0} = \\frac{${U}}{${show(I0mA.div(n(1000)))}} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** 电荷减少，电压和电流随之减小：图线起点最高。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much energy was stored in the capacitor, in millijoules?", "电容器原来储存的能量是多少毫焦？"),
            answer: E,
            unit: "",
            mistakes: [
              {
                value: Q.mul(n(U)).mul(n(1000)),
                why: t(
                  "The stored energy is $\\tfrac{1}{2}QU$: the voltage falls as the charge leaves.",
                  "储存的能量是 $\\tfrac{1}{2}QU$：电荷流走时电压随之下降。",
                ),
              },
            ],
            solution: t(
              `The charge from the area is $Q = ${N}\\times${h}\\ \\mathrm{mA}\\times${w}\\ \\mathrm{s} = ${show(Q.mul(n(1000000)))}\\ \\mathrm{\\mu C}$. The stored energy is

$$E = \\tfrac{1}{2}QU = \\tfrac{1}{2}\\times${show(Q)}\\times${U}\\ \\mathrm{J} ${approx(E)} ${show(E)}\\ \\mathrm{mJ}.$$

**Check.** All of it becomes heat in the resistor during the discharge. ✓`,
              `由面积得 $Q = ${N}\\times${h}\\ \\mathrm{mA}\\times${w}\\ \\mathrm{s} = ${show(Q.mul(n(1000000)))}\\ \\mathrm{\\mu C}$。储存的能量

$$E = \\tfrac{1}{2}QU = \\tfrac{1}{2}\\times${show(Q)}\\times${U}\\ \\mathrm{J} ${approx(E)} ${show(E)}\\ \\mathrm{mJ}.$$

**检验。** 放电过程中这些能量全部在电阻中转化为热。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabCapacitorDischarge asks a capacitor's discharge recorded by a current sensor: charge from area, capacitance, resistance and energy. */
export const gaokaoLabCapacitorDischarge = examTopic(
  "gaokao-lab-capacitor-discharge",
  t("Gaokao Experiment: Observing a Capacitor's Discharge", "高考实验：观察电容器的充、放电现象"),
  t(
    "Exam questions on a capacitor's discharge recorded by a current sensor: the charge from the area under the curve, the capacitance, the resistance and the energy stored.",
    "用电流传感器观察电容器放电的高考题：由图线下面积求电荷量、电容、放电电阻和储存的能量。",
  ),
  "electricity-and-magnetism",
  ["capacitors"],
  [],
  t(
    "Charge is the area under a current–time curve: the papers ask the counting of squares and what follows from it.",
    "电荷量是 $I$–$t$ 图线下的面积：高考考查数格子和由此推出的量。",
  ),
  [dischargeKp, dischargeHarderKp],
);

// Ammeter inside or outside

const connCases = [
  [10, "0.5", 3000],
  [20, "0.2", 5000],
  [500, 1, 3000],
  [1000, 2, 10000],
  [5, "0.1", 1000],
  [200, "0.5", 2000],
  [50, 1, 5000],
  [2000, 2, 15000],
  [15, "0.3", 3000],
  [800, 1, 6000],
  [30, "0.2", 6000],
  [1500, "0.5", 9000],
] as const;

const connExplanation = t(
  `To measure a resistor $R_x$ with a voltmeter (resistance $R_V$) and an ammeter (resistance $R_A$), there are two ways:

- **Ammeter inside**: the voltmeter is across both $R_x$ and the ammeter, so it reads too much. $R_{\\text{meas}} = R_x + R_A$, too large.
- **Ammeter outside**: the voltmeter is across $R_x$ only, but the ammeter also counts the voltmeter's current. $R_{\\text{meas}} = \\frac{R_xR_V}{R_x + R_V}$, too small.

The relative errors are $\\frac{R_A}{R_x}$ inside and about $\\frac{R_x}{R_V}$ outside: a **large** resistor is measured with the ammeter inside, a **small** one with it outside. The dividing value is $R_x = \\sqrt{R_AR_V}$.

> **Watch out.** "Large measured inside, small measured outside, inside reads high, outside reads low": each way has its own sign of error.`,
  `用电压表（内阻 $R_V$）和电流表（内阻 $R_A$）测电阻 $R_x$ 有两种接法：

- **电流表内接**：电压表并联在 $R_x$ 和电流表两端，示数偏大。$R_{\\text{测}} = R_x + R_A$，偏大。
- **电流表外接**：电压表只并联在 $R_x$ 两端，但电流表示数包含了电压表的电流。$R_{\\text{测}} = \\frac{R_xR_V}{R_x + R_V}$，偏小。

相对误差内接为 $\\frac{R_A}{R_x}$，外接约为 $\\frac{R_x}{R_V}$：**大**电阻用内接法，**小**电阻用外接法，分界值为 $R_x = \\sqrt{R_AR_V}$。

> **注意。** “大内偏大，小外偏小”：两种接法的误差方向不同。`,
);

const connScene = (Rx: number, RA: number | string, RV: number): Text =>
  t(
    `A resistor of $${qty(Rx, "Ω")}$ is measured with an ammeter of resistance $${qty(RA, "Ω")}$ and a voltmeter of resistance $${qty(RV, "Ω")}$.`,
    `用内阻为 $${qty(RA, "Ω")}$ 的电流表和内阻为 $${qty(RV, "Ω")}$ 的电压表测量阻值为 $${qty(Rx, "Ω")}$ 的电阻。`,
  );

const connKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The value measured each way", "两种接法的测量值"),
  explanation: connExplanation,
  generate(rng) {
    const [Rx, RA, RV] = rng.cycle(connCases);
    const inside = n(Rx).add(n(RA));
    const outside = n(Rx * RV).div(n(Rx + RV));
    return multistep({ prompt: connScene(Rx, RA, RV) }, [
      part(
        quantityProblem({
          prompt: t("What value is measured with the ammeter inside?", "电流表内接时的测量值是多少？"),
          answer: inside,
          unit: "Ω",
          mistakes: [
            {
              value: outside,
              why: t(
                "That is the outside connection; inside, the ammeter's resistance adds on.",
                "那是外接法的结果；内接时要加上电流表的内阻。",
              ),
            },
          ],
          solution: t(
            `With the ammeter inside, the voltmeter reads the voltage across $R_x$ and the ammeter together, while the current is the true one:

$$R_{\\text{meas}} = R_x + R_A = ${Rx} + ${RA} ${approx(inside)} ${qty(inside, "Ω")}.$$

**Check.** It is too large, by $R_A$. ✓`,
            `电流表内接时，电压表测的是 $R_x$ 与电流表两端的总电压，电流是真实值：

$$R_{\\text{测}} = R_x + R_A = ${Rx} + ${RA} ${approx(inside)} ${qty(inside, "Ω")}.$$

**检验。** 测量值偏大，多出 $R_A$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What value is measured with the ammeter outside?", "电流表外接时的测量值是多少？"),
          answer: outside,
          unit: "Ω",
          mistakes: [
            {
              value: n(Rx),
              why: t(
                "The ammeter also carries the voltmeter's current: the result is $R_x$ in parallel with $R_V$.",
                "电流表示数还包括电压表的电流：结果是 $R_x$ 与 $R_V$ 的并联值。",
              ),
            },
          ],
          solution: t(
            `With the ammeter outside, the voltmeter reads the true voltage, but the ammeter carries the currents of both $R_x$ and the voltmeter. The ratio is their parallel resistance:

$$R_{\\text{meas}} = \\frac{R_xR_V}{R_x + R_V} = \\frac{${Rx}\\times${RV}}{${Rx} + ${RV}} ${approx(outside)} ${qty(outside, "Ω")}.$$

**Check.** It is too small, since a parallel resistance is less than either. ✓`,
            `电流表外接时，电压表示数是真实值，但电流表通过的是 $R_x$ 和电压表的总电流。比值是两者的并联电阻：

$$R_{\\text{测}} = \\frac{R_xR_V}{R_x + R_V} = \\frac{${Rx}\\times${RV}}{${Rx} + ${RV}} ${approx(outside)} ${qty(outside, "Ω")}.$$

**检验。** 测量值偏小，因为并联电阻比任何一个都小。✓`,
          ),
        }),
      ),
    ]);
  },
};

const connHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Choosing the connection by the dividing value", "用临界值选择接法"),
  explanation: connExplanation,
  generate(rng) {
    const [Rx, RA, RV] = rng.cycle(connCases);
    const critical = sci(Math.sqrt(Number(RA) * RV));
    const errIn = n(RA).div(n(Rx)).mul(n(100));
    const errOut = n(Rx)
      .div(n(Rx + RV))
      .mul(n(100));
    const best = errIn.toNumber() < errOut.toNumber() ? errIn : errOut;
    const worse = errIn.toNumber() < errOut.toNumber() ? errOut : errIn;
    return multistep({ prompt: connScene(Rx, RA, RV) }, [
      part(
        quantityProblem({
          prompt: t("What is the dividing value of resistance between the two connections?", "两种接法的临界电阻值是多少？"),
          answer: critical,
          unit: "Ω",
          mistakes: [
            {
              value: n(RA).add(n(RV)).div(n(2)),
              why: t("The dividing value is the geometric mean, $\\sqrt{R_AR_V}$.", "临界值是几何平均值 $\\sqrt{R_AR_V}$。"),
            },
          ],
          solution: t(
            `The two relative errors, $\\frac{R_A}{R_x}$ and $\\frac{R_x}{R_V}$, are equal when $R_x^2 = R_AR_V$:

$$R_0 = \\sqrt{R_AR_V} = \\sqrt{${RA}\\times${RV}} ${approx(critical)} ${qty(critical, "Ω")}.$$

**Check.** Here $R_x = ${Rx}\\ \\Omega$ is ${Rx > critical.toNumber() ? "larger, so the ammeter goes inside" : "smaller, so the ammeter goes outside"}. ✓`,
            `两种相对误差 $\\frac{R_A}{R_x}$ 与 $\\frac{R_x}{R_V}$ 相等时 $R_x^2 = R_AR_V$：

$$R_0 = \\sqrt{R_AR_V} = \\sqrt{${RA}\\times${RV}} ${approx(critical)} ${qty(critical, "Ω")}.$$

**检验。** 这里 $R_x = ${Rx}\\ \\Omega$ ${Rx > critical.toNumber() ? "较大，应采用电流表内接法" : "较小，应采用电流表外接法"}。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "With the better connection, what is the relative error of the measurement?",
            "采用较好的接法时，测量的相对误差是百分之几？",
          ),
          answer: best,
          unit: "%",
          mistakes: [
            {
              value: worse,
              why: t("That is the other connection's error; the better one has the smaller.", "那是另一种接法的误差；较好的接法误差较小。"),
            },
          ],
          solution: t(
            `Inside, the error is $\\frac{R_A}{R_x} = \\frac{${RA}}{${Rx}} = ${show(errIn)}\\%$. Outside, it is $\\frac{R_x}{R_x + R_V} = \\frac{${Rx}}{${Rx + RV}} = ${show(errOut)}\\%$. The better connection is ${errIn.toNumber() < errOut.toNumber() ? "inside" : "outside"}, with

$$${qty(best, "%")}.$$

**Check.** It agrees with the dividing value: $R_x$ is ${Rx > critical.toNumber() ? "above" : "below"} $${show(critical)}\\ \\Omega$. ✓`,
            `内接时误差 $\\frac{R_A}{R_x} = \\frac{${RA}}{${Rx}} = ${show(errIn)}\\%$；外接时误差 $\\frac{R_x}{R_x + R_V} = \\frac{${Rx}}{${Rx + RV}} = ${show(errOut)}\\%$。较好的是${errIn.toNumber() < errOut.toNumber() ? "内接法" : "外接法"}，误差为

$$${qty(best, "%")}.$$

**检验。** 与临界值的判断一致：$R_x$ ${Rx > critical.toNumber() ? "大于" : "小于"} $${show(critical)}\\ \\Omega$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabAmmeterInsideOrOutside asks measuring a resistor with the ammeter inside or outside: the values, the dividing value and the error. */
export const gaokaoLabAmmeterInsideOrOutside = examTopic(
  "gaokao-lab-ammeter-inside-or-outside",
  t("Gaokao Experiment: Ammeter Inside or Outside", "高考实验：伏安法测电阻的内接与外接"),
  t(
    "Exam questions on measuring a resistor with a voltmeter and an ammeter: the value measured each way, the dividing value, and the error of the better connection.",
    "伏安法测电阻的高考题：内接和外接的测量值、临界电阻值和较好接法的相对误差。",
  ),
  "electricity-and-magnetism",
  ["ammeters-and-voltmeters"],
  [],
  t(
    "Every meter has resistance, and the connection decides which one spoils the reading: the papers ask which to choose and by how much.",
    "电表都有内阻，接法决定由哪只表带来误差：高考考查选择哪种接法以及误差多大。",
  ),
  [connKp, connHarderKp],
);

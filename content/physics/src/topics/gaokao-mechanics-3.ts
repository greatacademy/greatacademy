import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a third set of exam topics of mechanics.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

const deg = (rad: number): Q => sci((rad * 180) / Math.PI);

// Crossing a river

const riverCases = [
  [100, 5, 3],
  [120, 4, 3],
  [60, 5, 4],
  [200, 10, 6],
  [80, 4, 2],
  [150, 5, 3],
  [90, 3, 1],
  [300, 10, 8],
  [50, 5, 4],
  [240, 6, 3],
  [180, 4, 3],
  [400, 8, 4],
] as const;

const riverExplanation = t(
  `A boat that moves at $v_b$ relative to the water crosses a river of width $d$ flowing at $v_w$. Its motion is the sum of two independent motions: across, with the part of $v_b$ pointing across, and along, with the water plus the part of $v_b$ along the bank.

- **Shortest time**: point the boat straight across. Then $t_{\\min} = \\frac{d}{v_b}$, whatever the current, and it drifts $v_wt_{\\min}$ downstream.
- **Shortest path** (possible only if $v_b > v_w$): point the boat upstream so that its velocity over the ground is straight across, $\\cos\\alpha = \\frac{v_w}{v_b}$ with $\\alpha$ measured from the bank upstream. Then the speed across is $\\sqrt{v_b^2 - v_w^2}$.

> **Watch out.** The current does not change the crossing time of a boat pointed straight across; it only carries the boat downstream.`,
  `小船在静水中的速度为 $v_b$，渡过宽为 $d$、水流速度为 $v_w$ 的河。小船的运动是两个独立运动的合成：垂直河岸方向以 $v_b$ 的横向分量运动，沿河岸方向以水速加上 $v_b$ 的沿岸分量运动。

- **渡河时间最短**：船头垂直河岸。$t_{\\min} = \\frac{d}{v_b}$，与水速无关，船被冲向下游 $v_wt_{\\min}$。
- **渡河位移最短**（只有 $v_b > v_w$ 时才可能）：船头偏向上游，使合速度垂直河岸，$\\cos\\alpha = \\frac{v_w}{v_b}$，$\\alpha$ 为船头与上游河岸的夹角。此时横渡速度为 $\\sqrt{v_b^2 - v_w^2}$。

> **注意。** 船头垂直河岸时，水流不改变渡河时间，只把船冲向下游。`,
);

const riverScene = (d: number, vb: number, vw: number): Text =>
  t(
    `A river $${qty(d, "m")}$ wide flows at $${qty(vw, "m/s")}$. A boat moves at $${qty(vb, "m/s")}$ relative to the water.`,
    `河宽 $${qty(d, "m")}$，水流速度为 $${qty(vw, "m/s")}$。小船在静水中的速度为 $${qty(vb, "m/s")}$。`,
  );

const riverKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Crossing in the shortest time", "最短时间渡河"),
  explanation: riverExplanation,
  generate(rng) {
    const [d, vb, vw] = rng.cycle(riverCases);
    const time = n(d).div(n(vb));
    const drift = time.mul(n(vw));
    return multistep({ prompt: riverScene(d, vb, vw) }, [
      part(
        quantityProblem({
          prompt: t("What is the shortest time in which the boat can cross?", "小船渡河的最短时间是多少？"),
          answer: time,
          unit: "s",
          mistakes: [
            {
              value: n(d).div(sci(Math.sqrt(vb * vb + vw * vw))),
              why: t(
                "Only the boat's own velocity carries it across; the current is along the bank.",
                "只有船本身的速度使它横渡；水流沿河岸方向。",
              ),
            },
          ],
          solution: t(
            `The crossing depends only on the velocity across the river. It is largest, $v_b$, when the boat points straight across:

$$t_{\\min} = \\frac{d}{v_b} = \\frac{${d}}{${vb}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** Any other heading gives a smaller part of $v_b$ across, and a longer time. ✓`,
            `渡河时间只由垂直河岸的速度决定。船头垂直河岸时它最大，为 $v_b$：

$$t_{\\min} = \\frac{d}{v_b} = \\frac{${d}}{${vb}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** 船头取其他方向时，$v_b$ 的横向分量更小，时间更长。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How far downstream does it land, crossing in that time?", "以最短时间渡河时，小船到达对岸的位置在出发点下游多远处？"),
          answer: drift,
          unit: "m",
          mistakes: [
            {
              value: n(d).mul(n(vw)).div(n(vb)).add(n(d)),
              why: t("The drift is only the current's part: $v_wt$.", "下游的距离只是水流造成的：$v_wt$。"),
            },
          ],
          solution: t(
            `Meanwhile the current carries it along the bank at $${vw}\\ \\mathrm{m/s}$:

$$x = v_wt_{\\min} = ${vw}\\times${show(time)} ${approx(drift)} ${qty(drift, "m")}.$$

**Check.** Its whole displacement is $\\sqrt{${d}^2 + ${show(drift)}^2}\\ \\mathrm{m}$, along the direction of the combined velocity. ✓`,
            `这段时间内水流使船沿河岸以 $${vw}\\ \\mathrm{m/s}$ 运动：

$$x = v_wt_{\\min} = ${vw}\\times${show(time)} ${approx(drift)} ${qty(drift, "m")}.$$

**检验。** 总位移为 $\\sqrt{${d}^2 + ${show(drift)}^2}\\ \\mathrm{m}$，沿合速度方向。✓`,
          ),
        }),
      ),
    ]);
  },
};

const riverHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Crossing by the shortest path", "最短位移渡河"),
  explanation: riverExplanation,
  generate(rng) {
    const [d, vb, vw] = rng.cycle(riverCases);
    const alpha = deg(Math.acos(vw / vb));
    const across = sci(Math.sqrt(vb * vb - vw * vw));
    const time = n(d).div(across);
    return multistep(
      {
        prompt: t(
          `${riverScene(d, vb, vw).en} It is to land directly opposite its starting point.`,
          `${riverScene(d, vb, vw)["zh-CN"]}要求小船到达正对岸。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("At what angle to the bank, upstream, must the boat point?", "船头应与上游河岸成多大角度？"),
            answer: alpha,
            unit: "°",
            mistakes: [
              {
                value: deg(Math.asin(vw / vb)),
                why: t(
                  "Measured from the bank, $\\cos\\alpha = \\frac{v_w}{v_b}$: the part of $v_b$ along the bank cancels the current.",
                  "从河岸量起，$\\cos\\alpha = \\frac{v_w}{v_b}$：$v_b$ 沿河岸的分量抵消水流。",
                ),
              },
            ],
            solution: t(
              `The velocity over the ground must be straight across, so the part of $v_b$ along the bank, upstream, cancels the current: $v_b\\cos\\alpha = v_w$, and

$$\\alpha = \\arccos\\frac{${vw}}{${vb}} ${approx(alpha)} ${qty(alpha, "°")}.$$

**Check.** A faster current needs a smaller angle to the bank, and if $v_w \\ge v_b$ no angle works. ✓`,
              `合速度必须垂直河岸，所以 $v_b$ 沿河岸向上游的分量要抵消水流：$v_b\\cos\\alpha = v_w$，

$$\\alpha = \\arccos\\frac{${vw}}{${vb}} ${approx(alpha)} ${qty(alpha, "°")}.$$

**检验。** 水流越快，船头与河岸的夹角越小；若 $v_w \\ge v_b$，则无法到达正对岸。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long does this crossing take?", "这样渡河需要多长时间？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: n(d).div(n(vb)),
                why: t(
                  "That is the shortest time; on this heading only part of $v_b$ points across.",
                  "那是最短时间；这一航向下只有 $v_b$ 的一部分垂直河岸。",
                ),
              },
            ],
            solution: t(
              `The speed across is the remaining part of $v_b$: $v = \\sqrt{v_b^2 - v_w^2} = \\sqrt{${vb}^2 - ${vw}^2} = ${show(across)}\\ \\mathrm{m/s}$. So

$$t = \\frac{d}{v} = \\frac{${d}}{${show(across)}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** It is longer than the shortest time, $\\frac{${d}}{${vb}} = ${show(n(d).div(n(vb)))}\\ \\mathrm{s}$: the shortest path is not the quickest. ✓`,
              `横渡速度是 $v_b$ 的另一个分量：$v = \\sqrt{v_b^2 - v_w^2} = \\sqrt{${vb}^2 - ${vw}^2} = ${show(across)}\\ \\mathrm{m/s}$。所以

$$t = \\frac{d}{v} = \\frac{${d}}{${show(across)}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** 它比最短时间 $\\frac{${d}}{${vb}} = ${show(n(d).div(n(vb)))}\\ \\mathrm{s}$ 长：位移最短并不是时间最短。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoCrossingARiver asks a boat crossing a river in the shortest time or by the shortest path. */
export const gaokaoCrossingARiver = examTopic(
  "gaokao-crossing-a-river",
  t("Gaokao: Crossing a River", "高考：小船渡河"),
  t(
    "Exam questions on a boat crossing a river: the shortest time and the drift downstream, the heading for the shortest path and the time it takes.",
    "小船渡河的高考题：最短时间与冲向下游的距离、最短位移时的航向与所需时间。",
  ),
  "mechanics",
  ["relative-velocity"],
  [],
  t(
    "Two independent motions, across and along: the papers ask the quickest crossing and the straightest.",
    "垂直河岸和沿河岸两个独立运动：高考考查最快的渡河和最直的渡河。",
  ),
  [riverKp, riverHarderKp],
);

// A ball bouncing off the floor

const bounceCases = [
  ["0.5", 5, "3.2", "0.1"],
  ["0.2", "1.8", "0.8", "0.05"],
  ["0.1", "3.2", "1.8", "0.02"],
  ["0.4", "1.25", "0.45", "0.1"],
  ["0.6", 5, "1.8", "0.2"],
  ["0.05", "0.8", "0.45", "0.01"],
  ["1", "4.05", "2.45", "0.2"],
  ["0.3", "2.45", "1.25", "0.04"],
  ["0.2", 5, "4.05", "0.05"],
  ["0.5", "1.8", "1.25", "0.1"],
  ["0.25", "3.2", "0.8", "0.06"],
  ["0.4", "4.05", "1.8", "0.08"],
] as const;

const bounceExplanation = t(
  `A ball falls from $h_1$, hits the floor at $v_1 = \\sqrt{2gh_1}$, and rebounds at $v_2 = \\sqrt{2gh_2}$ to a height $h_2$. Taking **upward** as positive, the change of momentum is

$$\\Delta p = mv_2 - (-mv_1) = m(v_1 + v_2).$$

During the contact time $\\Delta t$, the floor's average force $F$ and gravity act together: $(F - mg)\\Delta t = m(v_1 + v_2)$, so $F = \\frac{m(v_1 + v_2)}{\\Delta t} + mg$.

> **Watch out.** The velocity reverses: the speeds add in $\\Delta p$. And gravity acts during the contact too, so the floor's force is larger than $\\frac{\\Delta p}{\\Delta t}$.`,
  `小球从 $h_1$ 高处落下，以 $v_1 = \\sqrt{2gh_1}$ 撞击地面，以 $v_2 = \\sqrt{2gh_2}$ 反弹到 $h_2$ 高处。取**向上**为正，动量的变化为

$$\\Delta p = mv_2 - (-mv_1) = m(v_1 + v_2).$$

在接触时间 $\\Delta t$ 内，地面的平均作用力 $F$ 与重力同时作用：$(F - mg)\\Delta t = m(v_1 + v_2)$，所以 $F = \\frac{m(v_1 + v_2)}{\\Delta t} + mg$。

> **注意。** 速度反向：$\\Delta p$ 中两个速度大小相加。接触过程中重力也在作用，所以地面的作用力大于 $\\frac{\\Delta p}{\\Delta t}$。`,
);

const bounceScene = (m: string, h1: number | string, h2: string, dt: string): Text =>
  t(
    `A ball of mass $${qty(m, "kg")}$ is dropped from $${qty(h1, "m")}$ onto a floor, and rebounds to $${qty(h2, "m")}$. It is in contact with the floor for $${qty(dt, "s")}$. Take $g = ${qty(10, "m/s^2")}$ and neglect air resistance.`,
    `质量为 $${qty(m, "kg")}$ 的小球从 $${qty(h1, "m")}$ 高处由静止落到地面，反弹到 $${qty(h2, "m")}$ 高处，与地面接触的时间为 $${qty(dt, "s")}$。取 $g = ${qty(10, "m/s^2")}$，不计空气阻力。`,
  );

const bounceKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The change of momentum and the floor's force", "动量的变化与地面的作用力"),
  explanation: bounceExplanation,
  generate(rng) {
    const [m, h1, h2, dt] = rng.cycle(bounceCases);
    const v1 = sci(Math.sqrt(20 * Number(h1)));
    const v2 = sci(Math.sqrt(20 * Number(h2)));
    const dp = n(m).mul(v1.add(v2));
    const F = dp.div(n(dt)).add(n(m).mul(n(10)));
    return multistep({ prompt: bounceScene(m, h1, h2, dt) }, [
      part(
        quantityProblem({
          prompt: t("What is the size of the ball's change of momentum at the bounce?", "碰撞过程中小球动量变化量的大小是多少？"),
          answer: dp,
          unit: "kg·m/s",
          mistakes: [
            {
              value: n(m).mul(v1.sub(v2)),
              why: t(
                "The velocity reverses: with upward positive, $\\Delta p = mv_2 - (-mv_1)$.",
                "速度反向：取向上为正，$\\Delta p = mv_2 - (-mv_1)$。",
              ),
            },
          ],
          solution: t(
            `It arrives at $v_1 = \\sqrt{2gh_1} = ${show(v1)}\\ \\mathrm{m/s}$ downward and leaves at $v_2 = \\sqrt{2gh_2} = ${show(v2)}\\ \\mathrm{m/s}$ upward. With upward positive,

$$\\Delta p = m(v_1 + v_2) = ${m}\\times(${show(v1)} + ${show(v2)}) ${approx(dp)} ${qty(dp, "kg·m/s")}.$$

**Check.** The change is upward, the direction of the floor's push. ✓`,
            `小球以 $v_1 = \\sqrt{2gh_1} = ${show(v1)}\\ \\mathrm{m/s}$ 向下撞地，以 $v_2 = \\sqrt{2gh_2} = ${show(v2)}\\ \\mathrm{m/s}$ 向上弹起。取向上为正，

$$\\Delta p = m(v_1 + v_2) = ${m}\\times(${show(v1)} + ${show(v2)}) ${approx(dp)} ${qty(dp, "kg·m/s")}.$$

**检验。** 动量变化向上，与地面作用力的方向一致。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the average force of the floor on the ball?", "地面对小球的平均作用力是多大？"),
          answer: F,
          unit: "N",
          mistakes: [
            { value: dp.div(n(dt)), why: t("Gravity also acts during the contact: add $mg$.", "接触过程中重力也在作用：要加上 $mg$。") },
          ],
          solution: t(
            `By the impulse–momentum theorem, with upward positive, $(F - mg)\\Delta t = \\Delta p$:

$$F = \\frac{\\Delta p}{\\Delta t} + mg = \\frac{${show(dp)}}{${dt}} + ${show(n(m).mul(n(10)))} ${approx(F)} ${qty(F, "N")}.$$

**Check.** It is many times the weight $${show(n(m).mul(n(10)))}\\ \\mathrm{N}$: a short contact means a large force. ✓`,
            `由动量定理，取向上为正，$(F - mg)\\Delta t = \\Delta p$：

$$F = \\frac{\\Delta p}{\\Delta t} + mg = \\frac{${show(dp)}}{${dt}} + ${show(n(m).mul(n(10)))} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 它是重力 $${show(n(m).mul(n(10)))}\\ \\mathrm{N}$ 的许多倍：接触时间短，作用力就大。✓`,
          ),
        }),
      ),
    ]);
  },
};

const bounceHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The energy lost and the impulse of gravity over the whole trip", "损失的能量与全过程中重力的冲量"),
  explanation: bounceExplanation,
  generate(rng) {
    const [m, h1, h2, dt] = rng.cycle(bounceCases);
    const lost = n(m)
      .mul(n(10))
      .mul(n(h1).sub(n(h2)));
    const tDown = sci(Math.sqrt((2 * Number(h1)) / 10));
    const tUp = sci(Math.sqrt((2 * Number(h2)) / 10));
    const total = tDown.add(tUp).add(n(dt));
    const Ig = n(m).mul(n(10)).mul(total);
    return multistep({ prompt: bounceScene(m, h1, h2, dt) }, [
      part(
        quantityProblem({
          prompt: t("How much mechanical energy is lost in the bounce?", "碰撞中损失了多少机械能？"),
          answer: lost,
          unit: "J",
          mistakes: [
            {
              value: n(m).mul(n(10)).mul(n(h2)),
              why: t(
                "Compare the heights at the start and at the top of the rebound: $mg(h_1 - h_2)$.",
                "比较开始与反弹最高点的高度：$mg(h_1 - h_2)$。",
              ),
            },
          ],
          solution: t(
            `At rest at the start and at the top of the rebound, the ball has only potential energy, so the loss is

$$\\Delta E = mg(h_1 - h_2) = ${m}\\times10\\times(${h1} - ${h2}) ${approx(lost)} ${qty(lost, "J")}.$$

**Check.** The same from the speeds: $\\tfrac{1}{2}m(v_1^2 - v_2^2) = \\tfrac{1}{2}\\times${m}\\times(${show(n(20).mul(n(h1)))} - ${show(n(20).mul(n(h2)))}) = ${show(lost)}\\ \\mathrm{J}$. ✓`,
            `开始时和反弹到最高点时小球都静止，只有重力势能，所以损失的机械能为

$$\\Delta E = mg(h_1 - h_2) = ${m}\\times10\\times(${h1} - ${h2}) ${approx(lost)} ${qty(lost, "J")}.$$

**检验。** 用速度算也一样：$\\tfrac{1}{2}m(v_1^2 - v_2^2) = \\tfrac{1}{2}\\times${m}\\times(${show(n(20).mul(n(h1)))} - ${show(n(20).mul(n(h2)))}) = ${show(lost)}\\ \\mathrm{J}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "What is the impulse of gravity from the release to the top of the rebound?",
            "从释放到反弹至最高点，重力的冲量是多大？",
          ),
          answer: Ig,
          unit: "N·s",
          mistakes: [
            {
              value: n(m).mul(n(10)).mul(tDown.add(tUp)),
              why: t("Gravity acts during the contact too: include $\\Delta t$.", "接触过程中重力也在作用：要算上 $\\Delta t$。"),
            },
          ],
          solution: t(
            `The fall takes $\\sqrt{\\frac{2h_1}{g}} = ${show(tDown)}\\ \\mathrm{s}$, the rise $\\sqrt{\\frac{2h_2}{g}} = ${show(tUp)}\\ \\mathrm{s}$, and the contact $${dt}\\ \\mathrm{s}$; gravity acts all the while:

$$I_G = mg\\,t = ${show(n(m).mul(n(10)))}\\times${show(total)} ${approx(Ig)} ${qty(Ig, "N·s")}.$$

**Check.** The ball starts and ends at rest, so the floor's impulse is the same size upward: the floor's average force times $${dt}\\ \\mathrm{s}$ gives $${show(Ig)}\\ \\mathrm{N\\cdot s}$. ✓`,
            `下落用时 $\\sqrt{\\frac{2h_1}{g}} = ${show(tDown)}\\ \\mathrm{s}$，上升用时 $\\sqrt{\\frac{2h_2}{g}} = ${show(tUp)}\\ \\mathrm{s}$，接触 $${dt}\\ \\mathrm{s}$；重力始终在作用：

$$I_G = mg\\,t = ${show(n(m).mul(n(10)))}\\times${show(total)} ${approx(Ig)} ${qty(Ig, "N·s")}.$$

**检验。** 小球始末都静止，所以地面的冲量与它大小相等、方向向上：地面平均作用力乘 $${dt}\\ \\mathrm{s}$ 正是 $${show(Ig)}\\ \\mathrm{N\\cdot s}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoBallBouncingOffTheFloor asks the impulse and average force of a bounce, the energy lost and gravity's impulse. */
export const gaokaoBallBouncingOffTheFloor = examTopic(
  "gaokao-ball-bouncing-off-the-floor",
  t("Gaokao: A Ball Bouncing off the Floor", "高考：小球与地面的碰撞"),
  t(
    "Exam questions on a ball that falls and rebounds: the change of momentum, the floor's average force, the energy lost and the impulse of gravity over the whole trip.",
    "小球落地反弹的高考题：动量的变化、地面的平均作用力、损失的机械能和全过程中重力的冲量。",
  ),
  "mechanics",
  ["impulse"],
  [],
  t(
    "A reversed velocity and a gravity that never stops: the papers test both signs and both forces.",
    "速度反向、重力始终作用：高考考查正负号和两个力。",
  ),
  [bounceKp, bounceHarderKp],
);

// A satellite changing orbit

const orbitCases = [
  [4, 90],
  [9, 90],
  [4, 120],
  ["2.25", 100],
  [16, 90],
  [4, 100],
  [9, 120],
  ["6.25", 90],
  [4, 96],
  ["2.25", 120],
  [16, 100],
  ["6.25", 120],
] as const;

const orbitExplanation = t(
  `For circular orbits about the same planet, gravity provides the centripetal force, $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$, so

$$v = \\sqrt{\\frac{GM}{r}} \\propto \\frac{1}{\\sqrt{r}}, \\qquad T = 2\\pi\\sqrt{\\frac{r^3}{GM}} \\propto r^{3/2}.$$

The higher orbit is slower and has the longer period. To move from radius $r_1$ out to $r_2$, a satellite fires its engine to join an ellipse whose semi-major axis is $a = \\frac{r_1 + r_2}{2}$; by Kepler's third law its period is $T_1\\left(\\frac{a}{r_1}\\right)^{3/2}$, and the transfer takes half of it.

> **Watch out.** Speeding up moves a satellite to a *higher*, slower orbit: on the ellipse it slows as it climbs.`,
  `绕同一行星做圆周运动的卫星，由万有引力提供向心力，$\\frac{GMm}{r^2} = \\frac{mv^2}{r}$，所以

$$v = \\sqrt{\\frac{GM}{r}} \\propto \\frac{1}{\\sqrt{r}}, \\qquad T = 2\\pi\\sqrt{\\frac{r^3}{GM}} \\propto r^{3/2}.$$

轨道越高，速度越小，周期越长。卫星从半径 $r_1$ 变轨到 $r_2$ 时，先点火加速进入半长轴 $a = \\frac{r_1 + r_2}{2}$ 的椭圆轨道；由开普勒第三定律，椭圆轨道的周期为 $T_1\\left(\\frac{a}{r_1}\\right)^{3/2}$，变轨用时为它的一半。

> **注意。** 加速使卫星进入*更高*、更慢的轨道：在椭圆轨道上它边升高边减速。`,
);

const orbitKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Speed and period on two circular orbits", "两个圆轨道上的速度与周期"),
  explanation: orbitExplanation,
  generate(rng) {
    const [k, T1] = rng.cycle(orbitCases);
    const vRatio = sci(1 / Math.sqrt(Number(k)));
    const T2 = sci(T1 * Number(k) ** 1.5);
    return multistep(
      {
        prompt: t(
          `A satellite on a circular orbit about the Earth has a period of $${qty(T1, "min")}$. It is moved to a circular orbit of ${k} times the radius.`,
          `一颗卫星绕地球做匀速圆周运动，周期为 $${qty(T1, "min")}$。后来它变轨到半径为原来 ${k} 倍的圆轨道上。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the ratio of its new speed to its old?", "变轨后与变轨前的速度之比是多少？"),
            answer: vRatio,
            unit: "",
            mistakes: [
              {
                value: sci(Math.sqrt(Number(k))),
                why: t(
                  "A higher orbit is slower: $v \\propto \\frac{1}{\\sqrt{r}}$.",
                  "轨道越高速度越小：$v \\propto \\frac{1}{\\sqrt{r}}$。",
                ),
              },
            ],
            solution: t(
              `From $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$, $v = \\sqrt{\\frac{GM}{r}}$, so

$$\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}} = \\sqrt{\\frac{1}{${k}}} ${approx(vRatio)} ${show(vRatio)}.$$

**Check.** It is less than 1: the higher orbit is slower. ✓`,
              `由 $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$ 得 $v = \\sqrt{\\frac{GM}{r}}$，所以

$$\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}} = \\sqrt{\\frac{1}{${k}}} ${approx(vRatio)} ${show(vRatio)}.$$

**检验。** 比值小于 1：轨道越高越慢。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is its new period?", "变轨后的周期是多少？"),
            answer: T2,
            unit: "min",
            mistakes: [
              { value: sci(T1 * Number(k)), why: t("$T \\propto r^{3/2}$, not $r$.", "$T \\propto r^{3/2}$，不是与 $r$ 成正比。") },
            ],
            solution: t(
              `By Kepler's third law, $T^2 \\propto r^3$:

$$T_2 = T_1\\left(\\frac{r_2}{r_1}\\right)^{3/2} = ${T1}\\times${k}^{3/2} ${approx(T2)} ${qty(T2, "min")}.$$

**Check.** $\\frac{T_2^2}{r_2^3} = \\frac{${show(T2)}^2}{${k}^3} = ${show(T2.pow(2).div(n(k).pow(3)))} = \\frac{T_1^2}{r_1^3}$, in units of the old radius. ✓`,
              `由开普勒第三定律 $T^2 \\propto r^3$：

$$T_2 = T_1\\left(\\frac{r_2}{r_1}\\right)^{3/2} = ${T1}\\times${k}^{3/2} ${approx(T2)} ${qty(T2, "min")}.$$

**检验。** 以原半径为单位，$\\frac{T_2^2}{r_2^3} = \\frac{${show(T2)}^2}{${k}^3} = ${show(T2.pow(2).div(n(k).pow(3)))} = \\frac{T_1^2}{r_1^3}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const orbitHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The transfer ellipse", "变轨用的椭圆轨道"),
  explanation: orbitExplanation,
  generate(rng) {
    const [k, T1] = rng.cycle(orbitCases);
    const a = (1 + Number(k)) / 2;
    const Te = sci(T1 * a ** 1.5);
    const transfer = Te.div(n(2));
    return multistep(
      {
        prompt: t(
          `A satellite on a circular orbit of radius $r$ about the Earth has a period of $${qty(T1, "min")}$. To reach a circular orbit of radius $${k}r$, it fires its engine once to join an ellipse that touches both circles, and once more at the far end.`,
          `一颗卫星在半径为 $r$ 的圆轨道上绕地球运动，周期为 $${qty(T1, "min")}$。为了进入半径为 $${k}r$ 的圆轨道，它先点火进入与两圆都相切的椭圆轨道，到达远地点时再点火一次。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the period of the ellipse?", "椭圆轨道的周期是多少？"),
            answer: Te,
            unit: "min",
            mistakes: [
              {
                value: sci(T1 * Number(k) ** 1.5),
                why: t(
                  "The ellipse's semi-major axis is $\\frac{r_1 + r_2}{2}$, not $r_2$.",
                  "椭圆的半长轴是 $\\frac{r_1 + r_2}{2}$，不是 $r_2$。",
                ),
              },
            ],
            solution: t(
              `The ellipse's major axis runs from $r$ to $${k}r$, so its semi-major axis is $a = \\frac{1 + ${k}}{2}r = ${show(n(a))}r$. Kepler's third law holds for ellipses with $a$ in place of $r$:

$$T_e = T_1\\left(\\frac{a}{r}\\right)^{3/2} = ${T1}\\times${show(n(a))}^{3/2} ${approx(Te)} ${qty(Te, "min")}.$$

**Check.** It lies between the periods of the two circles, $${T1}\\ \\mathrm{min}$ and $${show(sci(T1 * Number(k) ** 1.5))}\\ \\mathrm{min}$. ✓`,
              `椭圆的长轴从 $r$ 到 $${k}r$，半长轴 $a = \\frac{1 + ${k}}{2}r = ${show(n(a))}r$。开普勒第三定律对椭圆同样成立，用 $a$ 代替 $r$：

$$T_e = T_1\\left(\\frac{a}{r}\\right)^{3/2} = ${T1}\\times${show(n(a))}^{3/2} ${approx(Te)} ${qty(Te, "min")}.$$

**检验。** 它介于两个圆轨道的周期 $${T1}\\ \\mathrm{min}$ 和 $${show(sci(T1 * Number(k) ** 1.5))}\\ \\mathrm{min}$ 之间。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "How long does the transfer from the inner circle to the outer take?",
              "从内圆轨道到外圆轨道的变轨过程需要多长时间？",
            ),
            answer: transfer,
            unit: "min",
            mistakes: [
              {
                value: Te,
                why: t(
                  "The transfer is from one end of the ellipse to the other: half a period.",
                  "变轨只从椭圆的一端到另一端：半个周期。",
                ),
              },
            ],
            solution: t(
              `The satellite goes from the near end of the ellipse to the far end, half of it:

$$t = \\frac{T_e}{2} = \\frac{${show(Te)}}{2} ${approx(transfer)} ${qty(transfer, "min")}.$$

**Check.** By Kepler's second law it moves fast near the Earth and slowly far out, but each half of the ellipse still takes half the period. ✓`,
              `卫星从椭圆的近地点运动到远地点，经过半个椭圆：

$$t = \\frac{T_e}{2} = \\frac{${show(Te)}}{2} ${approx(transfer)} ${qty(transfer, "min")}.$$

**检验。** 由开普勒第二定律，它近地时快、远地时慢，但半个椭圆仍然用时半个周期。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoSatelliteChangingOrbit asks a satellite moving between circular orbits, directly and by a transfer ellipse. */
export const gaokaoSatelliteChangingOrbit = examTopic(
  "gaokao-satellite-changing-orbit",
  t("Gaokao: A Satellite Changing Orbit", "高考：卫星变轨"),
  t(
    "Exam questions on a satellite changing orbit: speeds and periods on two circles, the period of the transfer ellipse and the time the transfer takes.",
    "卫星变轨的高考题：两个圆轨道上的速度与周期、椭圆转移轨道的周期和变轨所需的时间。",
  ),
  "mechanics",
  ["keplers-laws"],
  ["satellite-orbits"],
  t(
    "Higher is slower, and an ellipse obeys Kepler's third law with its semi-major axis: the papers ask both.",
    "轨道越高越慢，椭圆轨道用半长轴满足开普勒第三定律：高考对两者都会考查。",
  ),
  [orbitKp, orbitHarderKp],
);

// A car on a banked bend

const bendCases = [
  [40, "0.25", "0.5"],
  [90, "0.1", "0.4"],
  [50, "0.2", "0.5"],
  [100, "0.25", "0.4"],
  [60, "0.15", "0.6"],
  [80, "0.2", "0.4"],
  [120, "0.3", "0.5"],
  [45, "0.2", "0.6"],
  [160, "0.1", "0.5"],
  [200, "0.2", "0.3"],
  [72, "0.25", "0.6"],
  [250, "0.1", "0.4"],
] as const;

const bendExplanation = t(
  `A road banked at angle $\\theta$ round a bend of radius $r$ lets the normal force supply the centripetal force. At the **design speed** no friction is needed:

$$mg\\tan\\theta = \\frac{mv_0^2}{r}, \\qquad v_0 = \\sqrt{gr\\tan\\theta}.$$

Faster than this, friction acts down the slope; the greatest speed, with friction $\\mu N$, satisfies

$$v_{\\max}^2 = gr\\,\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}.$$

> **Watch out.** The centripetal force is horizontal, towards the centre of the bend: resolve forces horizontally and vertically, not along the slope.`,
  `倾角为 $\\theta$、半径为 $r$ 的倾斜弯道，让支持力提供向心力。以**设计速度**行驶时不需要摩擦力：

$$mg\\tan\\theta = \\frac{mv_0^2}{r}, \\qquad v_0 = \\sqrt{gr\\tan\\theta}.$$

速度更大时，摩擦力沿斜面向下；摩擦力达到 $\\mu N$ 时速度最大，满足

$$v_{\\max}^2 = gr\\,\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}.$$

> **注意。** 向心力沿水平方向指向弯道圆心：要沿水平和竖直方向分解力，不要沿斜面分解。`,
);

const bendScene = (r: number, tan: string, mu: string): Text =>
  t(
    `A bend of radius $${qty(r, "m")}$ is banked so that $\\tan\\theta = ${tan}$. The coefficient of friction between the tyres and the road is $${mu}$. Take $g = ${qty(10, "m/s^2")}$.`,
    `半径为 $${qty(r, "m")}$ 的弯道路面向内倾斜，$\\tan\\theta = ${tan}$。轮胎与路面间的动摩擦因数（最大静摩擦因数）为 $${mu}$。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const bendKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The design speed", "设计速度"),
  explanation: bendExplanation,
  generate(rng) {
    const [r, tan, mu] = rng.cycle(bendCases);
    const v0 = sci(Math.sqrt(10 * r * Number(tan)));
    const flat = sci(Math.sqrt(10 * r * Number(mu)));
    return multistep({ prompt: bendScene(r, tan, mu) }, [
      part(
        quantityProblem({
          prompt: t("At what speed can a car take the bend with no friction needed?", "汽车以多大速度转弯时恰好不需要摩擦力？"),
          answer: v0,
          unit: "m/s",
          mistakes: [
            {
              value: sci(10 * r * Number(tan)),
              why: t("$v^2 = gr\\tan\\theta$: take the square root.", "$v^2 = gr\\tan\\theta$：还要开平方。"),
            },
          ],
          solution: t(
            `With no friction, the normal force's vertical part holds up the weight, $N\\cos\\theta = mg$, and its horizontal part turns the car, $N\\sin\\theta = \\frac{mv^2}{r}$. Dividing, $\\tan\\theta = \\frac{v^2}{gr}$:

$$v_0 = \\sqrt{gr\\tan\\theta} = \\sqrt{10\\times${r}\\times${tan}} ${approx(v0)} ${qty(v0, "m/s")}.$$

**Check.** The mass cancels: every car has the same design speed. ✓`,
            `没有摩擦力时，支持力的竖直分量与重力平衡，$N\\cos\\theta = mg$，水平分量提供向心力，$N\\sin\\theta = \\frac{mv^2}{r}$。两式相除得 $\\tan\\theta = \\frac{v^2}{gr}$：

$$v_0 = \\sqrt{gr\\tan\\theta} = \\sqrt{10\\times${r}\\times${tan}} ${approx(v0)} ${qty(v0, "m/s")}.$$

**检验。** 质量约去了：所有汽车的设计速度相同。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "On a flat road with the same friction, what would be the greatest safe speed round the same bend?",
            "若是同样摩擦因数的水平弯道，汽车转弯的最大安全速度是多少？",
          ),
          answer: flat,
          unit: "m/s",
          mistakes: [
            {
              value: v0,
              why: t(
                "On a flat road friction alone turns the car: $\\mu mg = \\frac{mv^2}{r}$.",
                "水平路面上只靠摩擦力转弯：$\\mu mg = \\frac{mv^2}{r}$。",
              ),
            },
          ],
          solution: t(
            `On a flat road only friction can turn the car, at most $\\mu mg$:

$$\\mu mg = \\frac{mv^2}{r}, \\qquad v = \\sqrt{\\mu gr} = \\sqrt{${mu}\\times10\\times${r}} ${approx(flat)} ${qty(flat, "m/s")}.$$

**Check.** Banking adds the normal force's push to friction, so a banked bend allows more than this. ✓`,
            `水平路面上只有摩擦力能提供向心力，最大为 $\\mu mg$：

$$\\mu mg = \\frac{mv^2}{r}, \\qquad v = \\sqrt{\\mu gr} = \\sqrt{${mu}\\times10\\times${r}} ${approx(flat)} ${qty(flat, "m/s")}.$$

**检验。** 倾斜路面让支持力也参与提供向心力，所以允许的速度比这更大。✓`,
          ),
        }),
      ),
    ]);
  },
};

const bendHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The greatest speed on the banked bend", "倾斜弯道上的最大速度"),
  explanation: bendExplanation,
  generate(rng) {
    const [r, tan, mu] = rng.cycle(bendCases);
    const T = Number(tan);
    const m = Number(mu);
    const vmax2 = sci((10 * r * (T + m)) / (1 - m * T));
    const vmax = sci(Math.sqrt(vmax2.toNumber()));
    const v0 = Math.sqrt(10 * r * T);
    const ratio = sci(vmax.toNumber() / v0);
    return multistep({ prompt: bendScene(r, tan, mu) }, [
      part(
        quantityProblem({
          prompt: t(
            "What is the greatest speed at which a car can take the bend without sliding outward?",
            "汽车不向外侧滑动的最大转弯速度是多少？",
          ),
          answer: vmax,
          unit: "m/s",
          mistakes: [
            {
              value: sci(Math.sqrt(10 * r * (T + m))),
              why: t(
                "Friction also has a vertical part, down the slope: divide by $1 - \\mu\\tan\\theta$.",
                "摩擦力沿斜面向下，也有竖直分量：要除以 $1 - \\mu\\tan\\theta$。",
              ),
            },
          ],
          solution: t(
            `At the greatest speed friction $\\mu N$ acts down the slope. Vertically, $N\\cos\\theta - \\mu N\\sin\\theta = mg$; horizontally, $N\\sin\\theta + \\mu N\\cos\\theta = \\frac{mv^2}{r}$. Dividing and then dividing top and bottom by $\\cos\\theta$,

$$v_{\\max}^2 = gr\\,\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta} = 10\\times${r}\\times\\frac{${tan} + ${mu}}{1 - ${mu}\\times${tan}} = ${show(vmax2)},$$

so $v_{\\max} ${approx(vmax)} ${qty(vmax, "m/s")}$.

**Check.** With $\\mu = 0$ this falls back to the design speed $\\sqrt{gr\\tan\\theta}$. ✓`,
            `速度最大时摩擦力 $\\mu N$ 沿斜面向下。竖直方向 $N\\cos\\theta - \\mu N\\sin\\theta = mg$；水平方向 $N\\sin\\theta + \\mu N\\cos\\theta = \\frac{mv^2}{r}$。两式相除，分子分母同除以 $\\cos\\theta$，

$$v_{\\max}^2 = gr\\,\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta} = 10\\times${r}\\times\\frac{${tan} + ${mu}}{1 - ${mu}\\times${tan}} = ${show(vmax2)},$$

所以 $v_{\\max} ${approx(vmax)} ${qty(vmax, "m/s")}$。

**检验。** 令 $\\mu = 0$，就回到设计速度 $\\sqrt{gr\\tan\\theta}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How many times the design speed is this?", "它是设计速度的多少倍？"),
          answer: ratio,
          unit: "",
          mistakes: [
            {
              value: sci(1 / ratio.toNumber()),
              why: t("The greatest speed is larger: divide it by the design speed.", "最大速度较大：用它除以设计速度。"),
            },
          ],
          solution: t(
            `The design speed is $v_0 = \\sqrt{gr\\tan\\theta} = ${show(sci(v0))}\\ \\mathrm{m/s}$, so

$$\\frac{v_{\\max}}{v_0} = \\frac{${show(vmax)}}{${show(sci(v0))}} ${approx(ratio)} ${show(ratio)}.$$

**Check.** It is more than 1: friction lets the car go faster than the design speed. ✓`,
            `设计速度 $v_0 = \\sqrt{gr\\tan\\theta} = ${show(sci(v0))}\\ \\mathrm{m/s}$，所以

$$\\frac{v_{\\max}}{v_0} = \\frac{${show(vmax)}}{${show(sci(v0))}} ${approx(ratio)} ${show(ratio)}.$$

**检验。** 比值大于 1：摩擦力使汽车能以高于设计速度的速度转弯。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoCarOnABankedBend asks a car on a banked bend: the design speed, the flat-road limit and the greatest speed with friction. */
export const gaokaoCarOnABankedBend = examTopic(
  "gaokao-car-on-a-banked-bend",
  t("Gaokao: A Car on a Banked Bend", "高考：汽车在倾斜弯道上转弯"),
  t(
    "Exam questions on a car rounding a banked bend: the design speed, the greatest speed on a flat road, and the greatest speed on the banked road with friction.",
    "汽车在倾斜弯道上转弯的高考题：设计速度、水平弯道的最大速度，以及有摩擦时倾斜弯道上的最大速度。",
  ),
  "mechanics",
  ["banked-curves"],
  [],
  t(
    "A horizontal centripetal force from a tilted normal force: the papers ask when friction is needed and how much it allows.",
    "倾斜的支持力提供水平的向心力：高考考查何时需要摩擦力以及摩擦力能允许多大的速度。",
  ),
  [bendKp, bendHarderKp],
);

// A block on a movable smooth arc

const arcCases = [
  [1, 4, "0.45"],
  [1, 2, "0.6"],
  [2, 6, "0.8"],
  [1, 3, "0.2"],
  ["0.5", 2, "1.25"],
  [2, 2, "0.45"],
  [1, 9, "0.5"],
  [3, 6, "0.3"],
  ["0.5", "1.5", "0.8"],
  [2, 8, "1.25"],
  [1, 1, "0.8"],
  [4, 12, "0.6"],
] as const;

const arcExplanation = t(
  `A block of mass $m$ slides on a smooth curved surface cut into a block of mass $M$, which itself rests on a smooth floor. No horizontal external force acts, so the **horizontal momentum** of the two is conserved; no friction acts anywhere, so **mechanical energy** is conserved too.

- Sliding down from rest at height $h$: $0 = mv_1 - Mv_2$ and $mgh = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}Mv_2^2$.
- Sliding up from speed $v_0$: at the highest point both move together, $mv_0 = (m + M)v$, and $\\tfrac{1}{2}mv_0^2 = \\tfrac{1}{2}(m + M)v^2 + mgh$.

> **Watch out.** Only the *horizontal* momentum is conserved: the floor pushes up on the arc while the block moves vertically.`,
  `质量为 $m$ 的物块在质量为 $M$ 的光滑圆弧槽上滑动，槽放在光滑水平面上。水平方向没有外力，两者**水平方向的动量**守恒；各处都没有摩擦，**机械能**也守恒。

- 从高 $h$ 处由静止滑下：$0 = mv_1 - Mv_2$，$mgh = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}Mv_2^2$。
- 以速度 $v_0$ 冲上圆弧：到最高点时两者速度相同，$mv_0 = (m + M)v$，$\\tfrac{1}{2}mv_0^2 = \\tfrac{1}{2}(m + M)v^2 + mgh$。

> **注意。** 只有*水平方向*动量守恒：物块有竖直方向的运动时，地面对槽的支持力会变化。`,
);

const arcKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Sliding down: the speeds of block and arc", "滑下：物块与圆弧槽的速度"),
  explanation: arcExplanation,
  generate(rng) {
    const [m, M, h] = rng.cycle(arcCases);
    const v1 = sci(Math.sqrt((2 * 10 * Number(h) * Number(M)) / (Number(m) + Number(M))));
    const v2 = sci((v1.toNumber() * Number(m)) / Number(M));
    return multistep(
      {
        prompt: t(
          `A block of mass $${qty(m, "kg")}$ is released from rest at the top of a smooth quarter-circle track of height $${qty(h, "m")}$, cut into a block of mass $${qty(M, "kg")}$. The track's block rests on a smooth floor, free to move. Take $g = ${qty(10, "m/s^2")}$.`,
          `质量为 $${qty(m, "kg")}$ 的物块从光滑四分之一圆弧槽的顶端由静止释放，圆弧高 $${qty(h, "m")}$，槽的质量为 $${qty(M, "kg")}$，放在光滑水平面上，可以自由滑动。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast is the block moving as it leaves the bottom of the track?", "物块滑到槽底离开时的速度是多大？"),
            answer: v1,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(20 * Number(h))),
                why: t("The track moves back and takes some of the energy.", "槽会向后运动，分走一部分能量。"),
              },
            ],
            solution: t(
              `Horizontal momentum: $mv_1 = Mv_2$, so $v_2 = \\frac{m}{M}v_1$. Energy: $mgh = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}Mv_2^2 = \\tfrac{1}{2}mv_1^2\\left(1 + \\frac{m}{M}\\right)$. Hence

$$v_1 = \\sqrt{\\frac{2ghM}{m + M}} = \\sqrt{\\frac{2\\times10\\times${h}\\times${M}}{${m} + ${M}}} ${approx(v1)} ${qty(v1, "m/s")}.$$

**Check.** It is less than $\\sqrt{2gh} = ${show(sci(Math.sqrt(20 * Number(h))))}\\ \\mathrm{m/s}$, the speed on a fixed track. ✓`,
              `水平方向动量守恒：$mv_1 = Mv_2$，$v_2 = \\frac{m}{M}v_1$。机械能守恒：$mgh = \\tfrac{1}{2}mv_1^2 + \\tfrac{1}{2}Mv_2^2 = \\tfrac{1}{2}mv_1^2\\left(1 + \\frac{m}{M}\\right)$。所以

$$v_1 = \\sqrt{\\frac{2ghM}{m + M}} = \\sqrt{\\frac{2\\times10\\times${h}\\times${M}}{${m} + ${M}}} ${approx(v1)} ${qty(v1, "m/s")}.$$

**检验。** 它小于槽固定时的速度 $\\sqrt{2gh} = ${show(sci(Math.sqrt(20 * Number(h))))}\\ \\mathrm{m/s}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How fast is the track moving then?", "此时圆弧槽的速度是多大？"),
            answer: v2,
            unit: "m/s",
            mistakes: [
              {
                value: v1,
                why: t(
                  "Equal momenta, not equal speeds: $v_2 = \\frac{m}{M}v_1$.",
                  "动量大小相等，不是速度相等：$v_2 = \\frac{m}{M}v_1$。",
                ),
              },
            ],
            solution: t(
              `The two have equal and opposite horizontal momenta:

$$v_2 = \\frac{m}{M}v_1 = \\frac{${m}}{${M}}\\times${show(v1)} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** $\\tfrac{1}{2}\\times${m}\\times${show(v1)}^2 + \\tfrac{1}{2}\\times${M}\\times${show(v2)}^2 ${approx(n(m).mul(n(10)).mul(n(h)))} ${show(n(m).mul(n(10)).mul(n(h)))}\\ \\mathrm{J} = mgh$. ✓`,
              `两者水平动量大小相等、方向相反：

$$v_2 = \\frac{m}{M}v_1 = \\frac{${m}}{${M}}\\times${show(v1)} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** $\\tfrac{1}{2}\\times${m}\\times${show(v1)}^2 + \\tfrac{1}{2}\\times${M}\\times${show(v2)}^2 ${approx(n(m).mul(n(10)).mul(n(h)))} ${show(n(m).mul(n(10)).mul(n(h)))}\\ \\mathrm{J} = mgh$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const arcHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Sliding up: the common speed and the greatest height", "冲上：共同速度与最大高度"),
  explanation: arcExplanation,
  generate(rng) {
    const [m, M] = rng.cycle(arcCases);
    const v0 = rng.pick([2, 3, 4]);
    const v = n(m)
      .mul(n(v0))
      .div(n(m).add(n(M)));
    const h = n(M)
      .mul(n(v0 * v0))
      .div(n(20).mul(n(m).add(n(M))));
    return multistep(
      {
        prompt: t(
          `A block of mass $${qty(m, "kg")}$ slides at $${qty(v0, "m/s")}$ along a smooth floor onto a smooth curved track cut into a block of mass $${qty(M, "kg")}$, which rests free on the floor. The track is high enough that the block does not go over the top. Take $g = ${qty(10, "m/s^2")}$.`,
          `质量为 $${qty(m, "kg")}$ 的物块以 $${qty(v0, "m/s")}$ 的速度沿光滑水平面滑上质量为 $${qty(M, "kg")}$ 的光滑圆弧槽，槽放在光滑水平面上，可以自由滑动。圆弧足够高，物块不会从顶端滑出。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast are both moving when the block is at its highest?", "物块到达最高点时，两者的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: n(0),
                why: t(
                  "The block stops only relative to the track: both still move forward together.",
                  "物块只是相对槽静止：两者仍一起向前运动。",
                ),
              },
            ],
            solution: t(
              `At the highest point the block has no velocity relative to the track, so both move together. Horizontal momentum is conserved:

$$v = \\frac{mv_0}{m + M} = \\frac{${m}\\times${v0}}{${m} + ${M}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** Like a perfectly inelastic collision at that instant: momentum kept, kinetic energy not. ✓`,
              `在最高点物块相对槽静止，两者速度相同。水平方向动量守恒：

$$v = \\frac{mv_0}{m + M} = \\frac{${m}\\times${v0}}{${m} + ${M}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 这一瞬间类似完全非弹性碰撞：动量守恒，动能不守恒。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How high above the floor does the block rise?", "物块能上升的最大高度是多少？"),
            answer: h,
            unit: "m",
            mistakes: [
              {
                value: n(v0 * v0).div(n(20)),
                why: t(
                  "The track keeps some kinetic energy: only the energy lost to the common motion becomes height.",
                  "槽仍有动能：只有减少的那部分动能转化为高度。",
                ),
              },
            ],
            solution: t(
              `The kinetic energy lost becomes the block's potential energy: $\\tfrac{1}{2}mv_0^2 - \\tfrac{1}{2}(m + M)v^2 = mgh$. With $v = \\frac{mv_0}{m + M}$ this gives

$$h = \\frac{Mv_0^2}{2g(m + M)} = \\frac{${M}\\times${v0}^2}{20\\times(${m} + ${M})} ${approx(h)} ${qty(h, "m")}.$$

**Check.** A track fixed in place, $M \\to \\infty$, would give $\\frac{v_0^2}{2g} = ${show(n(v0 * v0).div(n(20)))}\\ \\mathrm{m}$, more than this. ✓`,
              `减少的动能转化为物块的重力势能：$\\tfrac{1}{2}mv_0^2 - \\tfrac{1}{2}(m + M)v^2 = mgh$。代入 $v = \\frac{mv_0}{m + M}$ 得

$$h = \\frac{Mv_0^2}{2g(m + M)} = \\frac{${M}\\times${v0}^2}{20\\times(${m} + ${M})} ${approx(h)} ${qty(h, "m")}.$$

**检验。** 若槽固定（$M \\to \\infty$），高度为 $\\frac{v_0^2}{2g} = ${show(n(v0 * v0).div(n(20)))}\\ \\mathrm{m}$，比这更大。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoBlockOnAMovableArc asks a block on a smooth curved track that is free to move: momentum and energy together. */
export const gaokaoBlockOnAMovableArc = examTopic(
  "gaokao-block-on-a-movable-arc",
  t("Gaokao: A Block on a Movable Arc", "高考：物块与可动圆弧槽"),
  t(
    "Exam questions on a block on a smooth curved track that is free to move: the speeds as the block slides off, the common speed at the top and the greatest height.",
    "物块与光滑可动圆弧槽的高考题：物块滑下时两者的速度、冲上时的共同速度和最大高度。",
  ),
  "mechanics",
  ["conservation-of-momentum", "conservation-of-mechanical-energy"],
  [],
  t(
    "Horizontal momentum and mechanical energy, both conserved at once: the papers' favourite pair for a final question.",
    "水平动量守恒与机械能守恒同时成立：高考压轴题最常用的组合。",
  ),
  [arcKp, arcHarderKp],
);

// A load hung by two ropes

const ropeCases = [
  [10, 4, 5],
  [20, 6, 10],
  [5, 3, 5],
  [12, 8, 10],
  [8, "1.2", 2],
  [30, 12, 13],
  [15, "2.4", 3],
  [6, "1.6", 2],
  [40, 5, 13],
  [25, 7, 25],
  [16, "4.8", 5],
  [50, 24, 25],
] as const;

const ropeExplanation = t(
  `A smooth hook hangs from a rope of length $L$ whose ends are tied to two posts a distance $d$ apart. The hook slides to where the two parts of the rope pull **equally**, $T$ each, at the same angle $\\theta$ to the vertical. The straightened rope then has $\\sin\\theta = \\frac{d}{L}$, and in equilibrium

$$2T\\cos\\theta = mg, \\qquad T = \\frac{mg}{2\\cos\\theta}.$$

Raising or lowering one end changes nothing, as long as $d$ and $L$ stay the same.

> **Watch out.** With a smooth hook the tension is the same on both sides, so the angles are equal even if the posts are at different heights.`,
  `一根长为 $L$ 的轻绳两端系在相距 $d$ 的两根竖杆上，一个光滑挂钩挂在绳上。挂钩滑到两段绳拉力**相等**（都为 $T$）、与竖直方向夹角都为 $\\theta$ 的位置。把两段绳拉直拼在一起可知 $\\sin\\theta = \\frac{d}{L}$，平衡时

$$2T\\cos\\theta = mg, \\qquad T = \\frac{mg}{2\\cos\\theta}.$$

只要 $d$ 和 $L$ 不变，把一端升高或降低，结果都不变。

> **注意。** 挂钩光滑时两侧绳的拉力相等，所以即使两端高度不同，两侧的角度也相等。`,
);

const ropeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The angle of the rope and its tension", "绳的夹角与拉力"),
  explanation: ropeExplanation,
  generate(rng) {
    const [m, d, L] = rng.cycle(ropeCases);
    const sin = n(d).div(n(L));
    const cos = sci(Math.sqrt(1 - sin.toNumber() ** 2));
    const T = n(m).mul(n(10)).div(n(2).mul(cos));
    return multistep(
      {
        prompt: t(
          `A rope $${qty(L, "m")}$ long is tied between two posts $${qty(d, "m")}$ apart. A load of mass $${qty(m, "kg")}$ hangs from a smooth hook on the rope. Take $g = ${qty(10, "m/s^2")}$.`,
          `长 $${qty(L, "m")}$ 的轻绳两端系在相距 $${qty(d, "m")}$ 的两根竖杆上，质量为 $${qty(m, "kg")}$ 的重物通过光滑挂钩挂在绳上。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the cosine of the angle each part of the rope makes with the vertical?",
              "每段绳与竖直方向夹角的余弦值是多少？",
            ),
            answer: cos,
            unit: "",
            mistakes: [
              {
                value: sin,
                why: t(
                  "$\\frac{d}{L}$ is the sine: the horizontal spread over the rope's length.",
                  "$\\frac{d}{L}$ 是正弦：水平距离与绳长之比。",
                ),
              },
            ],
            solution: t(
              `Both parts make the same angle $\\theta$, so their horizontal spans add to $L\\sin\\theta = d$: $\\sin\\theta = \\frac{${d}}{${L}} = ${show(sin)}$. Then

$$\\cos\\theta = \\sqrt{1 - ${show(sin)}^2} ${approx(cos)} ${show(cos)}.$$

**Check.** $\\sin^2\\theta + \\cos^2\\theta = ${show(sin.pow(2))} + ${show(cos.pow(2))} ${approx(n(1))} 1$. ✓`,
              `两段绳与竖直方向的夹角都为 $\\theta$，它们的水平跨度之和为 $L\\sin\\theta = d$：$\\sin\\theta = \\frac{${d}}{${L}} = ${show(sin)}$。所以

$$\\cos\\theta = \\sqrt{1 - ${show(sin)}^2} ${approx(cos)} ${show(cos)}.$$

**检验。** $\\sin^2\\theta + \\cos^2\\theta = ${show(sin.pow(2))} + ${show(cos.pow(2))} ${approx(n(1))} 1$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the tension in the rope?", "绳的拉力是多大？"),
            answer: T,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10)).div(n(2)),
                why: t(
                  "The ropes are slanted: only their vertical parts, $T\\cos\\theta$, hold the load.",
                  "绳是斜的：只有竖直分量 $T\\cos\\theta$ 承担重力。",
                ),
              },
            ],
            solution: t(
              `Vertically, the two parts together hold the weight, $2T\\cos\\theta = mg$:

$$T = \\frac{mg}{2\\cos\\theta} = \\frac{${show(n(m).mul(n(10)))}}{2\\times${show(cos)}} ${approx(T)} ${qty(T, "N")}.$$

**Check.** It is more than half the weight, $${show(n(m).mul(n(5)))}\\ \\mathrm{N}$: slanted ropes must pull harder. ✓`,
              `竖直方向两段绳共同承担重力，$2T\\cos\\theta = mg$：

$$T = \\frac{mg}{2\\cos\\theta} = \\frac{${show(n(m).mul(n(10)))}}{2\\times${show(cos)}} ${approx(T)} ${qty(T, "N")}.$$

**检验。** 它大于重力的一半 $${show(n(m).mul(n(5)))}\\ \\mathrm{N}$：绳倾斜时拉力更大。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const ropeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Moving a post: when the tension changes", "移动竖杆：拉力何时改变"),
  explanation: ropeExplanation,
  generate(rng) {
    const [m, d, L] = rng.cycle(ropeCases);
    const d2 = n(d).mul(n("0.5"));
    const sin2 = d2.div(n(L));
    const cos2 = sci(Math.sqrt(1 - sin2.toNumber() ** 2));
    const T2 = n(m).mul(n(10)).div(n(2).mul(cos2));
    const cos = sci(Math.sqrt(1 - (Number(d) / Number(L)) ** 2));
    const T = n(m).mul(n(10)).div(n(2).mul(cos));
    return multistep(
      {
        prompt: t(
          `A rope $${qty(L, "m")}$ long is tied between two posts $${qty(d, "m")}$ apart. A load of mass $${qty(m, "kg")}$ hangs from a smooth hook on the rope. Take $g = ${qty(10, "m/s^2")}$.`,
          `长 $${qty(L, "m")}$ 的轻绳两端系在相距 $${qty(d, "m")}$ 的两根竖杆上，质量为 $${qty(m, "kg")}$ 的重物通过光滑挂钩挂在绳上。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "One end of the rope is moved up its post by $0.5\\ \\mathrm{m}$. What is the tension now?",
              "把绳的一端沿竖杆向上移动 $0.5\\ \\mathrm{m}$，此时绳的拉力是多大？",
            ),
            answer: T,
            unit: "N",
            mistakes: [
              {
                value: T.mul(n("1.1")),
                why: t("The angle depends only on $\\frac{d}{L}$, which has not changed.", "角度只由 $\\frac{d}{L}$ 决定，而它没有变。"),
              },
            ],
            solution: t(
              `The hook slides to a new place, but the two parts still make equal angles with $\\sin\\theta = \\frac{d}{L} = \\frac{${d}}{${L}}$, unchanged. So the tension is unchanged:

$$T = \\frac{mg}{2\\cos\\theta} ${approx(T)} ${qty(T, "N")}.$$

**Check.** Straighten the two parts into one line from the lower post: its horizontal span is still $${d}\\ \\mathrm{m}$ and its length $${L}\\ \\mathrm{m}$. ✓`,
              `挂钩滑到新的位置，但两段绳与竖直方向的夹角仍相等，$\\sin\\theta = \\frac{d}{L} = \\frac{${d}}{${L}}$ 不变。所以拉力不变：

$$T = \\frac{mg}{2\\cos\\theta} ${approx(T)} ${qty(T, "N")}.$$

**检验。** 把两段绳拉直成一条线，它的水平跨度仍是 $${d}\\ \\mathrm{m}$，长度仍是 $${L}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `Instead, the posts are moved closer, to $${qty(d2, "m")}$ apart. What is the tension now?`,
              `若改为把两杆间距离减小到 $${qty(d2, "m")}$，此时绳的拉力是多大？`,
            ),
            answer: T2,
            unit: "N",
            mistakes: [
              {
                value: T,
                why: t("Now $d$ has changed, so the angle changes: the ropes hang more steeply.", "现在 $d$ 变了，角度也变：绳更陡。"),
              },
            ],
            solution: t(
              `Now $\\sin\\theta' = \\frac{${show(d2)}}{${L}} = ${show(sin2)}$, so $\\cos\\theta' = ${show(cos2)}$, and

$$T' = \\frac{mg}{2\\cos\\theta'} = \\frac{${show(n(m).mul(n(10)))}}{2\\times${show(cos2)}} ${approx(T2)} ${qty(T2, "N")}.$$

**Check.** Closer posts make steeper ropes and a smaller tension, nearer half the weight. ✓`,
              `现在 $\\sin\\theta' = \\frac{${show(d2)}}{${L}} = ${show(sin2)}$，$\\cos\\theta' = ${show(cos2)}$，

$$T' = \\frac{mg}{2\\cos\\theta'} = \\frac{${show(n(m).mul(n(10)))}}{2\\times${show(cos2)}} ${approx(T2)} ${qty(T2, "N")}.$$

**检验。** 两杆靠近，绳更陡，拉力变小，更接近重力的一半。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLoadOnARope asks a load on a smooth hook on a rope between two posts: angles, tensions, and moving the posts. */
export const gaokaoLoadOnARope = examTopic(
  "gaokao-load-on-a-rope",
  t("Gaokao: A Load on a Rope between Two Posts", "高考：晾衣绳模型"),
  t(
    "Exam questions on a load on a smooth hook on a rope tied between two posts: the angle, the tension, and what moving one end or the posts does.",
    "晾衣绳模型的高考题：光滑挂钩挂在两杆间的绳上，求夹角与拉力，以及移动一端或两杆时拉力的变化。",
  ),
  "mechanics",
  ["equilibrium-of-forces"],
  [],
  t(
    "Equal tensions make equal angles, fixed by $\\frac{d}{L}$ alone: the papers test what changes and what does not.",
    "拉力相等使角度相等，角度只由 $\\frac{d}{L}$ 决定：高考考查哪些量变、哪些量不变。",
  ),
  [ropeKp, ropeHarderKp],
);

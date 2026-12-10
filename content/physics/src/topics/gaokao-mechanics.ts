import type { KnowledgePointDef, Problem, ProblemPart, Text, TopicDef } from "@ga/content";
import { multistep, t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, decimal, qty, quantityProblem, show, toQ } from "@ga/subject-physics";

// Gaokao Physics: exam topics of mechanics. Each asks a calculation in the style of the papers, in parts, on the
// mechanics the senior courses teach; g is taken as 10 m/s², as the papers do.

const n = (x: number | string): Q => toQ(String(x));
const g = n(10);
const half = Q.of(1, 2);

/** part keeps of a problem what a part of a multistep problem needs. */
export const part = (p: Problem): ProblemPart => ({
  prompt: p.prompt,
  answer: p.answer,
  solution: p.solution,
  canonical: p.canonical,
  ...(p.wrong && { wrong: p.wrong }),
  ...(p.mistakes && { mistakes: p.mistakes }),
});

/** examTopic makes a practice-only exam topic of the Gaokao from its two knowledge points; it encompasses its prerequisites and the topics they imply that it also practices. */
export const examTopic = (
  id: string,
  title: Text,
  summary: Text,
  strand: string,
  prerequisites: readonly string[],
  practiced: readonly string[],
  intro: Text,
  kps: readonly KnowledgePointDef[],
): TopicDef => ({
  id,
  title,
  summary,
  strand,
  practiceOnly: true,
  prerequisites,
  encompasses: [...prerequisites, ...practiced].map((topic) => ({ topic, weight: 0.5 })),
  intro,
  knowledgePoints: kps,
});

/** sci is x to ten significant figures, for the large and small numbers of astronomy. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

/** sqrtQ is √x as a decimal to eight places. */
const sqrtQ = (x: Q): Q => decimal(Math.sqrt(x.toNumber()));

// The block on a long board

const boardCases = [
  [1, 2, 6, "0.2"],
  [1, 3, 4, "0.4"],
  [2, 2, 6, "0.3"],
  [2, 3, 5, "0.5"],
  [1, 4, 5, "0.2"],
  [3, 1, 4, "0.4"],
  [2, 6, 8, "0.5"],
  [1, 1, 6, "0.3"],
  [3, 2, 5, "0.2"],
  [2, 4, 6, "0.4"],
  [4, 2, 3, "0.3"],
  [1, 2, 9, "0.5"],
] as const;

const boardScene = (m: number, M: number, v0: number, mu: string): Text =>
  t(
    `A long board of mass $${qty(M, "kg")}$ rests on a smooth floor. A small block of mass $${qty(m, "kg")}$ slides onto its left end at $v_0 = ${qty(v0, "m/s")}$; the coefficient of friction between block and board is $\\mu = ${mu}$, and the block never leaves the board. Take $g = ${qty(10, "m/s^2")}$.`,
    `质量为 $${qty(M, "kg")}$ 的长木板静止在光滑水平面上。质量为 $${qty(m, "kg")}$ 的小物块以 $v_0 = ${qty(v0, "m/s")}$ 的速度滑上木板左端，物块与木板间的动摩擦因数 $\\mu = ${mu}$，物块始终没有离开木板。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const commonVelocity = (m: number, M: number, v0: number) => {
  const v = n(m * v0).div(n(m + M));
  return quantityProblem({
    prompt: t("Find the common velocity of block and board.", "求物块与木板的共同速度。"),
    answer: v,
    unit: "m/s",
    mistakes: [
      { value: n(v0).div(n(2)), why: t("The two masses differ: use conservation of momentum.", "两者质量不同：用动量守恒求。") },
      {
        value: n(M * v0).div(n(m + M)),
        why: t("The momentum is the block's, $mv_0$, not the board's.", "初动量是物块的 $mv_0$，不是木板的。"),
      },
    ],
    solution: t(
      `The floor is smooth, so the horizontal momentum of block and board together is conserved; the friction between them is internal.

$$mv_0 = (m+M)v \\;\\Rightarrow\\; v = \\frac{${m} \\times ${v0}}{${m} + ${M}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $(${m}+${M}) \\times ${show(v)} ${approx(n(m * v0))} ${m * v0}$, the block's momentum at the start. ✓`,
      `水平面光滑，物块和木板组成的系统水平方向动量守恒；两者间的摩擦力是内力。

$$mv_0 = (m+M)v \\;\\Rightarrow\\; v = \\frac{${m} \\times ${v0}}{${m} + ${M}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $(${m}+${M}) \\times ${show(v)} ${approx(n(m * v0))} ${m * v0}$，正是开始时物块的动量。✓`,
    ),
  });
};

const boardExplanation = t(
  `A block sliding on a board is the commonest two-body model of the papers. Friction slows the block and speeds the board until they move together.

1. **Momentum**: on a smooth floor $mv_0 = (m+M)v$ gives the common velocity.
2. **Kinematics**: the block decelerates at $a_1 = \\mu g$, so it takes $t = \\frac{v_0 - v}{\\mu g}$ to reach $v$.
3. **Energy**: the heat made is friction times the **relative** sliding distance, $Q = \\mu m g\\,\\Delta x$, and equals the kinetic energy lost, $\\frac{1}{2}mv_0^2 - \\frac{1}{2}(m+M)v^2$. The board must be at least $\\Delta x$ long.

> **Watch out.** The heat uses the distance the block slides **relative to the board**, not the distance either moves over the floor.`,
  `物块在木板上滑动是高考最常见的两体模型。摩擦力使物块减速、木板加速，直到两者共速。

1. **动量**：水平面光滑时 $mv_0 = (m+M)v$，求出共同速度。
2. **运动学**：物块的加速度大小为 $a_1 = \\mu g$，所以达到共速所用时间 $t = \\frac{v_0 - v}{\\mu g}$。
3. **能量**：摩擦生热等于摩擦力乘以**相对**滑动的距离，$Q = \\mu m g\\,\\Delta x$，也等于损失的动能 $\\frac{1}{2}mv_0^2 - \\frac{1}{2}(m+M)v^2$。木板长度至少为 $\\Delta x$。

> **注意。** 求热量用的是物块**相对木板**滑过的距离，不是任一物体对地的位移。`,
);

const boardKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Common velocity and the time to reach it", "共同速度与达到共速的时间"),
  explanation: boardExplanation,
  generate(rng) {
    const [m, M, v0, mu] = rng.cycle(boardCases);
    const v = n(m * v0).div(n(m + M));
    const time = n(v0).sub(v).div(n(mu).mul(g));
    const wrongTime = n(v0).div(n(mu).mul(g));
    return multistep({ prompt: boardScene(m, M, v0, mu) }, [
      part(commonVelocity(m, M, v0)),
      part(
        quantityProblem({
          prompt: t(
            "How long after it lands on the board does the block reach the common velocity?",
            "物块滑上木板后经过多长时间与木板共速？",
          ),
          answer: time,
          unit: "s",
          mistakes: [
            {
              value: wrongTime,
              why: t("The block does not stop; it slows only to the common velocity.", "物块不会停下，只减速到共同速度。"),
            },
            {
              value: n(v0)
                .sub(v)
                .div(n(mu).mul(g).mul(n(m)).div(n(M))),
              why: t("That is the board's acceleration; the block's is $\\mu g$.", "那是木板的加速度；物块的加速度是 $\\mu g$。"),
            },
          ],
          solution: t(
            `Friction $\\mu m g$ is the only horizontal force on the block, so it decelerates at $a_1 = \\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$.

$$t = \\frac{v_0 - v}{a_1} = \\frac{${v0} - ${show(v)}}{${show(n(mu).mul(g))}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** The board accelerates at $\\frac{\\mu m g}{M} = ${show(n(mu).mul(g).mul(n(m)).div(n(M)))}\\ \\mathrm{m/s^2}$ and in that time reaches $${show(n(mu).mul(g).mul(n(m)).div(n(M)).mul(time))}\\ \\mathrm{m/s}$, the same velocity. ✓`,
            `物块水平方向只受摩擦力 $\\mu m g$，加速度大小 $a_1 = \\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$。

$$t = \\frac{v_0 - v}{a_1} = \\frac{${v0} - ${show(v)}}{${show(n(mu).mul(g))}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** 木板的加速度为 $\\frac{\\mu m g}{M} = ${show(n(mu).mul(g).mul(n(m)).div(n(M)))}\\ \\mathrm{m/s^2}$，这段时间末速度为 $${show(n(mu).mul(g).mul(n(m)).div(n(M)).mul(time))}\\ \\mathrm{m/s}$，正是共同速度。✓`,
          ),
        }),
      ),
    ]);
  },
};

const boardHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heat made and the least length of the board", "摩擦生热与木板的最小长度"),
  explanation: boardExplanation,
  generate(rng) {
    const [m, M, v0, mu] = rng.cycle(boardCases);
    const v = n(m * v0).div(n(m + M));
    const heat = half
      .mul(n(m))
      .mul(n(v0 * v0))
      .sub(half.mul(n(m + M)).mul(v.pow(2)));
    const dx = heat.div(n(mu).mul(n(m)).mul(g));
    return multistep({ prompt: boardScene(m, M, v0, mu) }, [
      part(commonVelocity(m, M, v0)),
      part(
        quantityProblem({
          prompt: t(
            "How much heat does friction make while the block slides on the board?",
            "物块在木板上滑动的过程中，摩擦产生的热量是多少？",
          ),
          answer: heat,
          unit: "J",
          mistakes: [
            {
              value: half.mul(n(m)).mul(n(v0 * v0)),
              why: t(
                "The block keeps the common velocity; only the energy lost turns into heat.",
                "物块最后仍有共同速度；只有损失的动能变成热量。",
              ),
            },
            {
              value: half
                .mul(n(m))
                .mul(n(v0 * v0))
                .sub(half.mul(n(m)).mul(v.pow(2))),
              why: t(
                "The board gains kinetic energy too; subtract both bodies' final energy.",
                "木板也获得了动能；要减去两个物体末动能之和。",
              ),
            },
          ],
          solution: t(
            `The heat is the kinetic energy lost by the pair:

$$Q = \\tfrac{1}{2}mv_0^2 - \\tfrac{1}{2}(m+M)v^2 = \\tfrac{1}{2}\\times${m}\\times${v0}^2 - \\tfrac{1}{2}\\times${m + M}\\times${show(v)}^2 ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** With $\\frac{M}{m+M}$ of the starting energy lost on a smooth floor, $\\frac{${M}}{${m + M}} \\times ${show(half.mul(n(m)).mul(n(v0 * v0)))} ${approx(heat)} ${show(heat)}$. ✓`,
            `热量等于系统损失的动能：

$$Q = \\tfrac{1}{2}mv_0^2 - \\tfrac{1}{2}(m+M)v^2 = \\tfrac{1}{2}\\times${m}\\times${v0}^2 - \\tfrac{1}{2}\\times${m + M}\\times${show(v)}^2 ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** 光滑水平面上损失的是初动能的 $\\frac{M}{m+M}$：$\\frac{${M}}{${m + M}} \\times ${show(half.mul(n(m)).mul(n(v0 * v0)))} ${approx(heat)} ${show(heat)}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the least length of the board for the block not to slide off?", "要使物块不滑离木板，木板至少多长？"),
          answer: dx,
          unit: "m",
          mistakes: [
            {
              value: heat.div(
                n(mu)
                  .mul(n(m + M))
                  .mul(g),
              ),
              why: t("Friction is $\\mu m g$, with the block's mass only.", "摩擦力是 $\\mu m g$，只用物块的质量。"),
            },
            {
              value: n(v0 * v0).div(n(2).mul(n(mu)).mul(g)),
              why: t(
                "That is how far the block would slide over a fixed surface; the board moves too.",
                "那是物块在固定平面上滑行的距离；木板也在运动。",
              ),
            },
          ],
          solution: t(
            `The heat is friction times the distance the block slides relative to the board, $Q = \\mu m g\\,\\Delta x$:

$$\\Delta x = \\frac{Q}{\\mu m g} = \\frac{${show(heat)}}{${mu}\\times${m}\\times 10} ${approx(dx)} ${qty(dx, "m")}.$$

**Check.** $${mu}\\times${m}\\times 10 \\times ${show(dx)} ${approx(heat)} ${show(heat)}\\ \\mathrm{J}$, the heat found. ✓`,
            `热量等于摩擦力乘以物块相对木板滑动的距离，$Q = \\mu m g\\,\\Delta x$：

$$\\Delta x = \\frac{Q}{\\mu m g} = \\frac{${show(heat)}}{${mu}\\times${m}\\times 10} ${approx(dx)} ${qty(dx, "m")}.$$

**检验。** $${mu}\\times${m}\\times 10 \\times ${show(dx)} ${approx(heat)} ${show(heat)}\\ \\mathrm{J}$，正是求得的热量。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoBlockOnABoard asks the block-and-board model of the Gaokao: common velocity, time, heat and length. */
export const gaokaoBlockOnABoard = examTopic(
  "gaokao-block-on-a-board",
  t("Gaokao: A Block on a Long Board", "高考：板块模型"),
  t(
    "Exam questions on a block sliding on a board: common velocity, time to reach it, heat made and the least length.",
    "板块模型的高考题：共同速度、达到共速的时间、摩擦生热和木板的最小长度。",
  ),
  "mechanics",
  ["friction", "elastic-and-inelastic-collisions"],
  ["conservation-of-momentum", "newtons-second-law"],
  t(
    "The papers' favourite two-body model joins momentum, Newton's second law and energy: a block slides onto a board on a smooth floor until the two move together. These questions ask it in parts, as the papers do.",
    "高考最常见的两体模型把动量、牛顿第二定律和能量联系起来：物块滑上光滑水平面上的木板，直到两者共速。这些题像高考一样分几问来问。",
  ),
  [boardKp, boardHarderKp],
);

// A ball thrown horizontally onto a slope

const slopes = [
  { deg: 37, tan: Q.of(3, 4), cos: n("0.8") },
  { deg: 45, tan: n(1), cos: decimal(Math.SQRT1_2) },
  { deg: 53, tan: Q.of(4, 3), cos: n("0.6") },
  { deg: 30, tan: decimal(Math.tan(Math.PI / 6)), cos: decimal(Math.cos(Math.PI / 6)) },
] as const;
const launchSpeeds = [2, 3, 4, 5, 6, 8, 10, 12, 15];

const slopeScene = (deg: number, v0: number): Text =>
  t(
    `A ball is thrown horizontally at $v_0 = ${qty(v0, "m/s")}$ from the top of a long slope inclined at $${deg}^\\circ$ and lands on the slope. Air resistance is neglected; take $g = ${qty(10, "m/s^2")}$${deg === 37 || deg === 53 ? ", $\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$" : ""}.`,
    `从倾角为 $${deg}^\\circ$ 的长斜面顶端以 $v_0 = ${qty(v0, "m/s")}$ 的速度水平抛出一个小球，小球落在斜面上。不计空气阻力，取 $g = ${qty(10, "m/s^2")}$${deg === 37 || deg === 53 ? "，$\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$" : ""}。`,
  );

const flightTime = (deg: number, tan: Q, v0: number) => {
  const time = n(2 * v0)
    .mul(tan)
    .div(g);
  return quantityProblem({
    prompt: t("How long is the ball in the air?", "小球在空中运动的时间是多少？"),
    answer: time,
    unit: "s",
    mistakes: [
      {
        value: n(v0).mul(tan).div(g),
        why: t(
          "That is when the velocity is parallel to the slope; the displacement is along it at twice that time.",
          "那是速度与斜面平行的时刻；位移沿斜面时还要再过同样长的时间。",
        ),
      },
      {
        value: n(2 * v0)
          .div(tan)
          .div(g),
        why: t(
          "$\\tan\\theta$ is the drop over the horizontal distance, $\\frac{y}{x}$, not $\\frac{x}{y}$.",
          "$\\tan\\theta$ 是竖直位移比水平位移 $\\frac{y}{x}$，不是 $\\frac{x}{y}$。",
        ),
      },
    ],
    solution: t(
      `On landing the displacement lies along the slope, so the drop over the horizontal distance is $\\tan ${deg}^\\circ$:

$$\\tan ${deg}^\\circ = \\frac{\\frac{1}{2}gt^2}{v_0 t} \\;\\Rightarrow\\; t = \\frac{2v_0\\tan ${deg}^\\circ}{g} = \\frac{2\\times${v0}\\times${show(tan)}}{10} ${approx(time)} ${qty(time, "s")}.$$

**Check.** $x = ${v0}\\times${show(time)} ${approx(n(v0).mul(time))} ${show(n(v0).mul(time))}\\ \\mathrm{m}$ and $y = 5\\times${show(time)}^2 ${approx(n(5).mul(time.pow(2)))} ${show(n(5).mul(time.pow(2)))}\\ \\mathrm{m}$, whose ratio is $${show(tan)}$. ✓`,
      `落到斜面上时位移沿斜面，竖直位移与水平位移之比为 $\\tan ${deg}^\\circ$：

$$\\tan ${deg}^\\circ = \\frac{\\frac{1}{2}gt^2}{v_0 t} \\;\\Rightarrow\\; t = \\frac{2v_0\\tan ${deg}^\\circ}{g} = \\frac{2\\times${v0}\\times${show(tan)}}{10} ${approx(time)} ${qty(time, "s")}.$$

**检验。** $x = ${v0}\\times${show(time)} ${approx(n(v0).mul(time))} ${show(n(v0).mul(time))}\\ \\mathrm{m}$，$y = 5\\times${show(time)}^2 ${approx(n(5).mul(time.pow(2)))} ${show(n(5).mul(time.pow(2)))}\\ \\mathrm{m}$，两者之比为 $${show(tan)}$。✓`,
    ),
  });
};

const slopeExplanation = t(
  `A ball thrown horizontally from a slope lands when its **displacement** points along the slope:

$$\\tan\\theta = \\frac{y}{x} = \\frac{\\frac{1}{2}gt^2}{v_0 t} = \\frac{gt}{2v_0} \\;\\Rightarrow\\; t = \\frac{2v_0\\tan\\theta}{g}.$$

The distance along the slope is $L = \\frac{x}{\\cos\\theta}$. Halfway through the flight, at $t = \\frac{v_0\\tan\\theta}{g}$, the **velocity** is parallel to the slope, and the ball is then farthest from it.

> **Watch out.** Landing on the slope fixes the direction of the displacement, not of the velocity: the velocity on landing is steeper than the slope.`,
  `从斜面上水平抛出的小球，落到斜面上时**位移**沿斜面方向：

$$\\tan\\theta = \\frac{y}{x} = \\frac{\\frac{1}{2}gt^2}{v_0 t} = \\frac{gt}{2v_0} \\;\\Rightarrow\\; t = \\frac{2v_0\\tan\\theta}{g}.$$

沿斜面的距离为 $L = \\frac{x}{\\cos\\theta}$。飞行到一半，即 $t = \\frac{v_0\\tan\\theta}{g}$ 时，**速度**与斜面平行，这时小球离斜面最远。

> **注意。** 落到斜面上确定的是位移的方向，不是速度的方向：落地速度比斜面更陡。`,
);

const slopeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Time of flight and distance along the slope", "飞行时间与沿斜面的距离"),
  explanation: slopeExplanation,
  generate(rng) {
    const { deg, tan, cos } = rng.cycle(slopes);
    const v0 = rng.pick(launchSpeeds);
    const time = n(2 * v0)
      .mul(tan)
      .div(g);
    const x = n(v0).mul(time);
    const L = x.div(cos);
    return multistep({ prompt: slopeScene(deg, v0) }, [
      part(flightTime(deg, tan, v0)),
      part(
        quantityProblem({
          prompt: t("How far down the slope does it land, measured along the slope?", "落点到抛出点沿斜面的距离是多少？"),
          answer: L,
          unit: "m",
          mistakes: [
            {
              value: x,
              why: t(
                "That is the horizontal distance; divide by $\\cos\\theta$ for the distance along the slope.",
                "那是水平位移；除以 $\\cos\\theta$ 才是沿斜面的距离。",
              ),
            },
            {
              value: x.mul(cos),
              why: t(
                "The slope is longer than its horizontal run: divide by $\\cos\\theta$.",
                "斜面长度大于水平距离：应除以 $\\cos\\theta$。",
              ),
            },
          ],
          solution: t(
            `The horizontal distance is $x = v_0 t = ${v0}\\times${show(time)} ${approx(x)} ${qty(x, "m")}$, and the slope runs $\\cos ${deg}^\\circ$ of its length horizontally:

$$L = \\frac{x}{\\cos ${deg}^\\circ} = \\frac{${show(x)}}{${show(cos)}} ${approx(L)} ${qty(L, "m")}.$$

**Check.** The drop $L\\sin ${deg}^\\circ$ should equal $\\frac{1}{2}gt^2 ${approx(n(5).mul(time.pow(2)))} ${show(n(5).mul(time.pow(2)))}\\ \\mathrm{m}$, and $${show(L)}\\times${show(cos.mul(tan))} ${approx(L.mul(cos).mul(tan))} ${show(L.mul(cos).mul(tan))}$. ✓`,
            `水平位移 $x = v_0 t = ${v0}\\times${show(time)} ${approx(x)} ${qty(x, "m")}$，斜面长度的 $\\cos ${deg}^\\circ$ 倍是它的水平长度：

$$L = \\frac{x}{\\cos ${deg}^\\circ} = \\frac{${show(x)}}{${show(cos)}} ${approx(L)} ${qty(L, "m")}.$$

**检验。** 下落高度 $L\\sin ${deg}^\\circ$ 应等于 $\\frac{1}{2}gt^2 ${approx(n(5).mul(time.pow(2)))} ${show(n(5).mul(time.pow(2)))}\\ \\mathrm{m}$，而 $${show(L)}\\times${show(cos.mul(tan))} ${approx(L.mul(cos).mul(tan))} ${show(L.mul(cos).mul(tan))}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const slopeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("When the ball is farthest from the slope, and its speed on landing", "离斜面最远的时刻与落到斜面时的速度"),
  explanation: slopeExplanation,
  generate(rng) {
    const { deg, tan } = rng.cycle(slopes);
    const v0 = rng.pick(launchSpeeds);
    const tFar = n(v0).mul(tan).div(g);
    const time = tFar.mul(n(2));
    const vy = g.mul(time);
    const speed = sqrtQ(n(v0 * v0).add(vy.pow(2)));
    return multistep({ prompt: slopeScene(deg, v0) }, [
      part(
        quantityProblem({
          prompt: t("How long after it is thrown is the ball farthest from the slope?", "抛出后经过多长时间小球离斜面最远？"),
          answer: tFar,
          unit: "s",
          mistakes: [
            {
              value: time,
              why: t(
                "That is when it lands; it is farthest when its velocity is parallel to the slope.",
                "那是落到斜面的时刻；速度与斜面平行时离斜面最远。",
              ),
            },
          ],
          solution: t(
            `The ball is farthest from the slope when it moves parallel to it, when $\\frac{v_y}{v_0} = \\tan ${deg}^\\circ$:

$$gt = v_0\\tan ${deg}^\\circ \\;\\Rightarrow\\; t = \\frac{${v0}\\times${show(tan)}}{10} ${approx(tFar)} ${qty(tFar, "s")}.$$

**Check.** It lands at $\\frac{2v_0\\tan\\theta}{g} ${approx(time)} ${show(time)}\\ \\mathrm{s}$, twice this time, as the symmetry of the motion across the slope requires. ✓`,
            `速度与斜面平行时小球离斜面最远，这时 $\\frac{v_y}{v_0} = \\tan ${deg}^\\circ$：

$$gt = v_0\\tan ${deg}^\\circ \\;\\Rightarrow\\; t = \\frac{${v0}\\times${show(tan)}}{10} ${approx(tFar)} ${qty(tFar, "s")}.$$

**检验。** 落到斜面的时刻为 $\\frac{2v_0\\tan\\theta}{g} ${approx(time)} ${show(time)}\\ \\mathrm{s}$，恰为这个时间的两倍，符合垂直斜面方向运动的对称性。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the ball's speed when it lands on the slope?", "小球落到斜面上时的速度大小是多少？"),
          answer: speed,
          unit: "m/s",
          mistakes: [
            { value: vy, why: t("That is only the vertical component; combine it with $v_0$.", "那只是竖直分速度；要与 $v_0$ 合成。") },
            {
              value: n(v0).add(vy),
              why: t("The components are perpendicular: add them by Pythagoras.", "两个分速度互相垂直：用勾股定理合成。"),
            },
          ],
          solution: t(
            `It lands at $t = \\frac{2v_0\\tan ${deg}^\\circ}{g} ${approx(time)} ${qty(time, "s")}$, when its vertical velocity is $v_y = gt ${approx(vy)} ${qty(vy, "m/s")}$, twice $v_0\\tan\\theta$.

$$v = \\sqrt{v_0^2 + v_y^2} = \\sqrt{${v0}^2 + ${show(vy)}^2} ${approx(speed)} ${qty(speed, "m/s")}.$$

**Check.** $v = v_0\\sqrt{1 + 4\\tan^2 ${deg}^\\circ}$, and $${v0}\\times\\sqrt{1 + 4\\times${show(tan.pow(2))}} ${approx(speed)} ${show(speed)}$. ✓`,
            `落到斜面的时刻 $t = \\frac{2v_0\\tan ${deg}^\\circ}{g} ${approx(time)} ${qty(time, "s")}$，这时竖直分速度 $v_y = gt ${approx(vy)} ${qty(vy, "m/s")}$，是 $v_0\\tan\\theta$ 的两倍。

$$v = \\sqrt{v_0^2 + v_y^2} = \\sqrt{${v0}^2 + ${show(vy)}^2} ${approx(speed)} ${qty(speed, "m/s")}.$$

**检验。** $v = v_0\\sqrt{1 + 4\\tan^2 ${deg}^\\circ}$，而 $${v0}\\times\\sqrt{1 + 4\\times${show(tan.pow(2))}} ${approx(speed)} ${show(speed)}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoProjectileOntoASlope asks a ball thrown horizontally onto a slope: flight time, distance, farthest point and landing speed. */
export const gaokaoProjectileOntoASlope = examTopic(
  "gaokao-projectile-onto-a-slope",
  t("Gaokao: Projectiles Landing on a Slope", "高考：平抛运动落在斜面上"),
  t(
    "Exam questions on a ball thrown horizontally onto a slope: time of flight, distance along the slope, the moment farthest from it and the landing speed.",
    "平抛落在斜面上的高考题：飞行时间、沿斜面的距离、离斜面最远的时刻和落到斜面时的速度。",
  ),
  "mechanics",
  ["horizontal-launch"],
  ["vector-components"],
  t(
    "A ball thrown from a slope lands back on it: the slope fixes the direction of its displacement. The papers ask this in many forms, all from the same two components of motion.",
    "从斜面上抛出的小球又落回斜面：斜面确定了位移的方向。高考以多种形式考查它，都离不开两个分运动。",
  ),
  [slopeKp, slopeHarderKp],
);

// A block round a vertical loop

const loopCases = [
  ["0.2", "0.4", "1.2"],
  ["0.1", "0.5", "1.5"],
  ["0.5", "0.4", "1.4"],
  ["0.2", "0.5", "2"],
  ["0.1", "0.8", "2.4"],
  ["0.4", "0.5", "1.6"],
  ["0.3", "0.4", "1.8"],
  ["0.2", "1", "3"],
  ["0.5", "0.6", "2"],
  ["0.1", "0.6", "2.5"],
  ["0.2", "0.8", "3"],
  ["0.3", "0.5", "2"],
] as const;

const loopExplanation = t(
  `A body going round a vertical circle on the inside of a track is held to it by the track's push $N$. At the **bottom** the push and gravity give the centripetal force $N - mg = \\frac{mv^2}{R}$; at the **top** both point down, $N + mg = \\frac{mv^2}{R}$.

The speeds come from energy: on a smooth track $v^2 = 2gh$ at the bottom after a drop $h$, and $v_{\\text{top}}^2 = v^2 - 4gR$ at the top. It passes the top only if $v_{\\text{top}}^2 \\ge gR$, so from rest it must start at least $2.5R$ above the bottom; friction on the way takes $\\mu m g L$ more.

> **Watch out.** The force on the track is equal and opposite to the track's force on the body (Newton's third law): find $N$, then state it as the force on the track.`,
  `物体在竖直圆轨道内侧做圆周运动，轨道对它的支持力为 $N$。在**最低点**，支持力和重力的合力提供向心力，$N - mg = \\frac{mv^2}{R}$；在**最高点**，两者都向下，$N + mg = \\frac{mv^2}{R}$。

速度由能量求：轨道光滑时，下降高度 $h$ 后在最低点 $v^2 = 2gh$，最高点 $v_{\\text{top}}^2 = v^2 - 4gR$。只有 $v_{\\text{top}}^2 \\ge gR$ 才能通过最高点，所以从静止释放时至少要比最低点高 $2.5R$；途中有摩擦还要多克服 $\\mu m g L$。

> **注意。** 物体对轨道的压力与轨道对物体的支持力大小相等、方向相反（牛顿第三定律）：先求 $N$，再说明它是对轨道的压力。`,
);

const loopKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Forces on the track at the bottom and top of a loop", "圆轨道最低点和最高点的压力"),
  explanation: loopExplanation,
  generate(rng) {
    const [ms, Rs, hs] = rng.cycle(loopCases);
    const m = n(ms);
    const R = n(Rs);
    const h = n(hs);
    const v2 = n(2).mul(g).mul(h);
    const nBottom = m.mul(g).add(m.mul(v2).div(R));
    const vTop2 = v2.sub(n(4).mul(g).mul(R));
    const nTop = m.mul(vTop2).div(R).sub(m.mul(g));
    return multistep(
      {
        prompt: t(
          `A small block of mass $${qty(m, "kg")}$ is released from rest on a smooth track at a height $h = ${qty(h, "m")}$ above its lowest point, and runs round the inside of a smooth vertical loop of radius $R = ${qty(R, "m")}$. Take $g = ${qty(10, "m/s^2")}$.`,
          `质量为 $${qty(m, "kg")}$ 的小物块从光滑轨道上离最低点高 $h = ${qty(h, "m")}$ 处由静止释放，进入半径 $R = ${qty(R, "m")}$ 的光滑竖直圆轨道内侧运动。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What force does the block exert on the track at the lowest point of the loop?",
              "物块在圆轨道最低点对轨道的压力是多大？",
            ),
            answer: nBottom,
            unit: "N",
            mistakes: [
              {
                value: m.mul(v2).div(R),
                why: t("That is the centripetal force alone; the track also holds up the weight.", "那只是向心力；轨道还要支撑重力。"),
              },
              {
                value: m.mul(g),
                why: t("The block is moving in a circle: the force exceeds its weight.", "物块在做圆周运动：压力大于重力。"),
              },
            ],
            solution: t(
              `By energy, $v^2 = 2gh = 2\\times10\\times${show(h)} = ${show(v2)}\\ \\mathrm{m^2/s^2}$ at the bottom. There $N - mg = \\frac{mv^2}{R}$:

$$N = mg + \\frac{mv^2}{R} = ${show(m.mul(g))} + \\frac{${show(m)}\\times${show(v2)}}{${show(R)}} ${approx(nBottom)} ${qty(nBottom, "N")}.$$

By Newton's third law the block presses on the track with $${qty(nBottom, "N")}$, downward.

**Check.** $N - mg ${approx(nBottom.sub(m.mul(g)))} ${show(nBottom.sub(m.mul(g)))}\\ \\mathrm{N}$, and $\\frac{${show(nBottom.sub(m.mul(g)))}\\times${show(R)}}{${show(m)}} ${approx(v2)} ${show(v2)}$, the $v^2$ found. ✓`,
              `由机械能守恒，最低点 $v^2 = 2gh = 2\\times10\\times${show(h)} = ${show(v2)}\\ \\mathrm{m^2/s^2}$。在最低点 $N - mg = \\frac{mv^2}{R}$：

$$N = mg + \\frac{mv^2}{R} = ${show(m.mul(g))} + \\frac{${show(m)}\\times${show(v2)}}{${show(R)}} ${approx(nBottom)} ${qty(nBottom, "N")}.$$

由牛顿第三定律，物块对轨道的压力为 $${qty(nBottom, "N")}$，方向竖直向下。

**检验。** $N - mg ${approx(nBottom.sub(m.mul(g)))} ${show(nBottom.sub(m.mul(g)))}\\ \\mathrm{N}$，而 $\\frac{${show(nBottom.sub(m.mul(g)))}\\times${show(R)}}{${show(m)}} ${approx(v2)} ${show(v2)}$，正是求得的 $v^2$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What force does it exert on the track at the top of the loop?", "物块在圆轨道最高点对轨道的压力是多大？"),
            answer: nTop,
            unit: "N",
            mistakes: [
              {
                value: m.mul(vTop2).div(R).add(m.mul(g)),
                why: t("At the top gravity points toward the centre too: subtract it.", "在最高点重力也指向圆心：要减去它。"),
              },
              {
                value: m.mul(v2).div(R).sub(m.mul(g)),
                why: t("The block is slower at the top: it has risen $2R$.", "物块到最高点时上升了 $2R$，速度变小了。"),
              },
            ],
            solution: t(
              `Rising $2R$ from the bottom, $v_{\\text{top}}^2 = v^2 - 4gR = ${show(v2)} - ${show(n(40).mul(R))} = ${show(vTop2)}\\ \\mathrm{m^2/s^2}$. At the top $N + mg = \\frac{mv_{\\text{top}}^2}{R}$:

$$N = \\frac{${show(m)}\\times${show(vTop2)}}{${show(R)}} - ${show(m.mul(g))} ${approx(nTop)} ${qty(nTop, "N")}.$$

The block presses on the track with $${qty(nTop, "N")}$, upward.

**Check.** The difference between the forces at bottom and top should be $6mg = ${show(m.mul(n(60)))}\\ \\mathrm{N}$ on a smooth loop, and $${show(nBottom)} - ${show(nTop)} ${approx(nBottom.sub(nTop))} ${show(nBottom.sub(nTop))}$. ✓`,
              `从最低点上升 $2R$，$v_{\\text{top}}^2 = v^2 - 4gR = ${show(v2)} - ${show(n(40).mul(R))} = ${show(vTop2)}\\ \\mathrm{m^2/s^2}$。在最高点 $N + mg = \\frac{mv_{\\text{top}}^2}{R}$：

$$N = \\frac{${show(m)}\\times${show(vTop2)}}{${show(R)}} - ${show(m.mul(g))} ${approx(nTop)} ${qty(nTop, "N")}.$$

物块对轨道的压力为 $${qty(nTop, "N")}$，方向竖直向上。

**检验。** 光滑圆轨道最低点与最高点压力之差应为 $6mg = ${show(m.mul(n(60)))}\\ \\mathrm{N}$，而 $${show(nBottom)} - ${show(nTop)} ${approx(nBottom.sub(nTop))} ${show(nBottom.sub(nTop))}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const roughCases = [
  ["0.4", "0.2", "1"],
  ["0.5", "0.25", "2"],
  ["0.4", "0.5", "1.2"],
  ["0.6", "0.2", "1.5"],
  ["0.8", "0.1", "2"],
  ["0.5", "0.4", "1"],
  ["0.2", "0.5", "0.8"],
  ["0.4", "0.3", "2"],
  ["1", "0.2", "2.5"],
  ["0.6", "0.25", "1.2"],
  ["0.3", "0.5", "1"],
  ["0.8", "0.2", "1"],
] as const;

const loopHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The least release height with a rough stretch before the loop", "有粗糙水平段时的最小释放高度"),
  explanation: loopExplanation,
  generate(rng) {
    const [Rs, mus, Ls] = rng.cycle(roughCases);
    const R = n(Rs);
    const mu = n(mus);
    const L = n(Ls);
    const m = n("0.2");
    const hMin = n("2.5").mul(R).add(mu.mul(L));
    const h = hMin.add(R);
    const vTop2 = n(2)
      .mul(g)
      .mul(h.sub(mu.mul(L)).sub(n(2).mul(R)));
    const nTop = m.mul(vTop2).div(R).sub(m.mul(g));
    return multistep(
      {
        prompt: t(
          `A small block of mass $${qty(m, "kg")}$ slides from rest down a smooth curved track, crosses a rough horizontal stretch of length $L = ${qty(L, "m")}$ with coefficient of friction $\\mu = ${show(mu)}$, and enters a smooth vertical loop of radius $R = ${qty(R, "m")}$ at its lowest point. Take $g = ${qty(10, "m/s^2")}$.`,
          `质量为 $${qty(m, "kg")}$ 的小物块从光滑曲面轨道上由静止滑下，经过长 $L = ${qty(L, "m")}$、动摩擦因数 $\\mu = ${show(mu)}$ 的粗糙水平段，从最低点进入半径 $R = ${qty(R, "m")}$ 的光滑竖直圆轨道。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "From what least height above the horizontal stretch must it start to go right round the loop?",
              "要使物块能通过圆轨道最高点，释放点离水平段的高度至少为多少？",
            ),
            answer: hMin,
            unit: "m",
            mistakes: [
              {
                value: n("2.5").mul(R),
                why: t("The rough stretch takes energy too: add $\\mu L$.", "粗糙段也要消耗能量：还要加上 $\\mu L$。"),
              },
              {
                value: n(2).mul(R).add(mu.mul(L)),
                why: t(
                  "At the top it still needs speed, $v^2 \\ge gR$; it cannot just reach $2R$.",
                  "在最高点仍需要速度 $v^2 \\ge gR$，不能只是到达 $2R$ 高处。",
                ),
              },
            ],
            solution: t(
              `At the top it needs at least $mg = \\frac{mv_{\\text{top}}^2}{R}$, so $v_{\\text{top}}^2 = gR$. By energy from the start to the top:

$$mgh - \\mu m g L = mg\\cdot 2R + \\tfrac{1}{2}m\\,gR \\;\\Rightarrow\\; h = 2.5R + \\mu L = 2.5\\times${show(R)} + ${show(mu)}\\times${show(L)} ${approx(hMin)} ${qty(hMin, "m")}.$$

**Check.** From that height it reaches the top with $v^2 = 2g(h - \\mu L - 2R) = 20\\times${show(hMin.sub(mu.mul(L)).sub(n(2).mul(R)))} ${approx(g.mul(R))} ${show(g.mul(R))} = gR$. ✓`,
              `在最高点至少满足 $mg = \\frac{mv_{\\text{top}}^2}{R}$，即 $v_{\\text{top}}^2 = gR$。从释放点到最高点由动能定理：

$$mgh - \\mu m g L = mg\\cdot 2R + \\tfrac{1}{2}m\\,gR \\;\\Rightarrow\\; h = 2.5R + \\mu L = 2.5\\times${show(R)} + ${show(mu)}\\times${show(L)} ${approx(hMin)} ${qty(hMin, "m")}.$$

**检验。** 从这个高度释放，到最高点时 $v^2 = 2g(h - \\mu L - 2R) = 20\\times${show(hMin.sub(mu.mul(L)).sub(n(2).mul(R)))} ${approx(g.mul(R))} ${show(g.mul(R))} = gR$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `If instead it starts from $${qty(h, "m")}$, what force does it exert on the track at the top of the loop?`,
              `若改从 $${qty(h, "m")}$ 高处释放，物块在最高点对轨道的压力是多大？`,
            ),
            answer: nTop,
            unit: "N",
            mistakes: [
              {
                value: m.mul(vTop2).div(R).add(m.mul(g)),
                why: t("At the top gravity points toward the centre too: subtract it.", "在最高点重力也指向圆心：要减去它。"),
              },
              {
                value: m
                  .mul(
                    n(2)
                      .mul(g)
                      .mul(h.sub(n(2).mul(R))),
                  )
                  .div(R)
                  .sub(m.mul(g)),
                why: t("Friction on the rough stretch takes $\\mu m g L$ of the energy.", "粗糙段摩擦消耗了 $\\mu m g L$ 的能量。"),
              },
            ],
            solution: t(
              `By energy, $v_{\\text{top}}^2 = 2g(h - \\mu L - 2R) = 20\\times(${show(h)} - ${show(mu.mul(L))} - ${show(n(2).mul(R))}) ${approx(vTop2)} ${show(vTop2)}\\ \\mathrm{m^2/s^2}$. At the top $N + mg = \\frac{mv_{\\text{top}}^2}{R}$:

$$N = \\frac{${show(m)}\\times${show(vTop2)}}{${show(R)}} - ${show(m.mul(g))} ${approx(nTop)} ${qty(nTop, "N")}.$$

By Newton's third law the block presses up on the track with $${qty(nTop, "N")}$.

**Check.** Starting $R$ higher than the least height adds $2gR$ to $v_{\\text{top}}^2$, which then is $3gR = ${show(n(3).mul(g).mul(R))}$, so $N = \\frac{m\\cdot 3gR}{R} - mg = 2mg = ${show(m.mul(n(20)))}\\ \\mathrm{N}$. ✓`,
              `由动能定理，$v_{\\text{top}}^2 = 2g(h - \\mu L - 2R) = 20\\times(${show(h)} - ${show(mu.mul(L))} - ${show(n(2).mul(R))}) ${approx(vTop2)} ${show(vTop2)}\\ \\mathrm{m^2/s^2}$。在最高点 $N + mg = \\frac{mv_{\\text{top}}^2}{R}$：

$$N = \\frac{${show(m)}\\times${show(vTop2)}}{${show(R)}} - ${show(m.mul(g))} ${approx(nTop)} ${qty(nTop, "N")}.$$

由牛顿第三定律，物块对轨道的压力为 $${qty(nTop, "N")}$，方向竖直向上。

**检验。** 比最小高度高 $R$，$v_{\\text{top}}^2$ 增加 $2gR$，变为 $3gR = ${show(n(3).mul(g).mul(R))}$，所以 $N = \\frac{m\\cdot 3gR}{R} - mg = 2mg = ${show(m.mul(n(20)))}\\ \\mathrm{N}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoVerticalLoop asks a block round a vertical loop: forces on the track and the least release height. */
export const gaokaoVerticalLoop = examTopic(
  "gaokao-vertical-loop",
  t("Gaokao: Round a Vertical Loop", "高考：竖直圆轨道"),
  t(
    "Exam questions on a block round a vertical loop: the forces on the track at its bottom and top, and the least release height with friction on the way.",
    "竖直圆轨道的高考题：最低点和最高点对轨道的压力，以及途中有摩擦时的最小释放高度。",
  ),
  "mechanics",
  ["vertical-circles", "conservation-of-mechanical-energy", "newtons-third-law"],
  ["work-energy-theorem"],
  t(
    "A loop joins circular motion and energy: energy gives the speed at each point, and the centripetal force at that speed gives the push of the track. The papers ask both, often with friction on the way in.",
    "竖直圆轨道把圆周运动和能量结合起来：能量给出各点的速度，再由向心力求轨道的作用力。高考两者都考，常常还在途中加一段摩擦。",
  ),
  [loopKp, loopHarderKp],
);

// Collisions with a spring

const springCases = [
  [1, 1, 4],
  [1, 2, 6],
  [2, 1, 3],
  [1, 3, 4],
  [2, 2, 5],
  [3, 1, 4],
  [2, 3, 5],
  [1, 4, 5],
  [3, 2, 5],
  [2, 6, 4],
  [4, 1, 5],
  [1, 2, 3],
] as const;

const springExplanation = t(
  `Two blocks on a smooth floor joined through a spring share their momentum. Two moments matter:

- **Most compressed**: the blocks move at the same velocity, $m_A v_0 = (m_A + m_B)v$, and the spring stores the kinetic energy lost, $E_p = \\tfrac{1}{2}m_A v_0^2 - \\tfrac{1}{2}(m_A+m_B)v^2$.
- **Back to its natural length**: the spring has given all its energy back, so kinetic energy is conserved as in an elastic collision, and $v_B = \\frac{2m_A}{m_A+m_B}v_0$, $v_A = \\frac{m_A - m_B}{m_A+m_B}v_0$.

A bullet that embeds in a block first loses energy in the collision; only the common motion afterwards compresses the spring.

> **Watch out.** At the greatest compression the blocks are not at rest: they move together, and only the energy lost goes into the spring.`,
  `光滑水平面上通过弹簧相互作用的两个物块动量守恒。有两个关键时刻：

- **弹簧压缩最短时**：两物块速度相同，$m_A v_0 = (m_A + m_B)v$，弹簧储存的弹性势能等于损失的动能，$E_p = \\tfrac{1}{2}m_A v_0^2 - \\tfrac{1}{2}(m_A+m_B)v^2$。
- **弹簧恢复原长时**：弹簧把能量全部还回，动能守恒，与弹性碰撞相同，$v_B = \\frac{2m_A}{m_A+m_B}v_0$，$v_A = \\frac{m_A - m_B}{m_A+m_B}v_0$。

子弹打入木块时，碰撞中先损失一部分能量；之后两者的共同运动才压缩弹簧。

> **注意。** 弹簧压缩最短时两物块并没有静止，而是共速运动，只有损失的动能转化为弹性势能。`,
);

const springKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A bullet embeds in a block and compresses a spring", "子弹打入木块后压缩弹簧"),
  explanation: springExplanation,
  generate(rng) {
    const [a, b, k] = rng.cycle(springCases);
    const m0 = n(a).mul(n("0.01"));
    const M = n(b).sub(m0);
    const v0 = n(k).mul(n(100));
    const total = m0.add(M);
    const v = m0.mul(v0).div(total);
    const ep = half.mul(total).mul(v.pow(2));
    return multistep(
      {
        prompt: t(
          `A block of mass $M = ${qty(M, "kg")}$ rests on a smooth floor, its left side against a light spring fixed to a wall. A bullet of mass $m = ${qty(m0, "kg")}$ flying at $v_0 = ${qty(v0, "m/s")}$ toward the wall strikes the block and stays in it, in a very short time.`,
          `质量为 $M = ${qty(M, "kg")}$ 的木块静止在光滑水平面上，左侧连着一端固定在墙上的轻弹簧。质量为 $m = ${qty(m0, "kg")}$ 的子弹以 $v_0 = ${qty(v0, "m/s")}$ 的速度向墙飞来，射入木块并留在其中，作用时间极短。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the velocity of block and bullet just after the bullet stops in it?",
              "子弹留在木块中后，两者的共同速度是多少？",
            ),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: m0.mul(v0).div(M),
                why: t("The bullet moves with the block: divide by $m + M$.", "子弹和木块一起运动：要除以 $m + M$。"),
              },
              {
                value: sqrtQ(m0.mul(v0.pow(2)).div(total)),
                why: t("Kinetic energy is lost when the bullet embeds; use momentum.", "子弹嵌入时动能有损失；要用动量守恒。"),
              },
            ],
            solution: t(
              `The collision is so short that the spring has not yet been compressed, and the bullet and block conserve momentum:

$$mv_0 = (m+M)v \\;\\Rightarrow\\; v = \\frac{${show(m0)}\\times${show(v0)}}{${show(total)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $${show(total)}\\times${show(v)} ${approx(m0.mul(v0))} ${show(m0.mul(v0))}\\ \\mathrm{kg\\cdot m/s}$, the bullet's momentum. ✓`,
              `作用时间极短，弹簧还未被压缩，子弹与木块组成的系统动量守恒：

$$mv_0 = (m+M)v \\;\\Rightarrow\\; v = \\frac{${show(m0)}\\times${show(v0)}}{${show(total)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $${show(total)}\\times${show(v)} ${approx(m0.mul(v0))} ${show(m0.mul(v0))}\\ \\mathrm{kg\\cdot m/s}$，正是子弹的动量。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the greatest elastic potential energy of the spring?", "弹簧的最大弹性势能是多少？"),
            answer: ep,
            unit: "J",
            mistakes: [
              {
                value: half.mul(m0).mul(v0.pow(2)),
                why: t("Most of the bullet's energy turns into heat as it embeds.", "子弹嵌入时大部分动能变成了内能。"),
              },
            ],
            solution: t(
              `After the collision the floor is smooth, so the kinetic energy of block and bullet all goes into the spring when they stop:

$$E_p = \\tfrac{1}{2}(m+M)v^2 = \\tfrac{1}{2}\\times${show(total)}\\times${show(v)}^2 ${approx(ep)} ${qty(ep, "J")}.$$

**Check.** It is the fraction $\\frac{m}{m+M}$ of the bullet's kinetic energy $${show(half.mul(m0).mul(v0.pow(2)))}\\ \\mathrm{J}$: $\\frac{${show(m0)}}{${show(total)}}\\times${show(half.mul(m0).mul(v0.pow(2)))} ${approx(ep)} ${show(ep)}$. ✓`,
              `碰后水平面光滑，木块和子弹停下时动能全部转化为弹簧的弹性势能：

$$E_p = \\tfrac{1}{2}(m+M)v^2 = \\tfrac{1}{2}\\times${show(total)}\\times${show(v)}^2 ${approx(ep)} ${qty(ep, "J")}.$$

**检验。** 它是子弹动能 $${show(half.mul(m0).mul(v0.pow(2)))}\\ \\mathrm{J}$ 的 $\\frac{m}{m+M}$：$\\frac{${show(m0)}}{${show(total)}}\\times${show(half.mul(m0).mul(v0.pow(2)))} ${approx(ep)} ${show(ep)}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const springHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Two blocks and a spring: greatest compression and separation", "两物块与弹簧：压缩最短与恢复原长"),
  explanation: springExplanation,
  generate(rng) {
    const [mA, mB, v0] = rng.cycle(springCases);
    const total = n(mA + mB);
    const v = n(mA * v0).div(total);
    const ep = half
      .mul(n(mA))
      .mul(n(v0 * v0))
      .sub(half.mul(total).mul(v.pow(2)));
    const vB = n(2 * mA * v0).div(total);
    return multistep(
      {
        prompt: t(
          `On a smooth floor, block B of mass $${qty(mB, "kg")}$ is at rest with a light spring fixed to its left side. Block A of mass $${qty(mA, "kg")}$ slides toward it at $v_0 = ${qty(v0, "m/s")}$ and compresses the spring.`,
          `光滑水平面上，质量为 $${qty(mB, "kg")}$ 的物块 B 静止，其左侧固定一根轻弹簧。质量为 $${qty(mA, "kg")}$ 的物块 A 以 $v_0 = ${qty(v0, "m/s")}$ 的速度向 B 运动并压缩弹簧。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the speed of A when the spring is most compressed?", "弹簧压缩最短时 A 的速度是多少？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: n(0),
                why: t("At the greatest compression the blocks move together; they do not stop.", "压缩最短时两物块共速，并没有停下。"),
              },
            ],
            solution: t(
              `At the greatest compression A and B move at the same velocity, and momentum is conserved:

$$m_A v_0 = (m_A + m_B)v \\;\\Rightarrow\\; v = \\frac{${mA}\\times${v0}}{${mA + mB}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $${mA + mB}\\times${show(v)} ${approx(n(mA * v0))} ${mA * v0}$, A's momentum at the start. ✓`,
              `弹簧压缩最短时 A、B 速度相同，系统动量守恒：

$$m_A v_0 = (m_A + m_B)v \\;\\Rightarrow\\; v = \\frac{${mA}\\times${v0}}{${mA + mB}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $${mA + mB}\\times${show(v)} ${approx(n(mA * v0))} ${mA * v0}$，正是 A 开始时的动量。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the greatest elastic potential energy of the spring?", "弹簧的最大弹性势能是多少？"),
            answer: ep,
            unit: "J",
            mistakes: [
              {
                value: half.mul(n(mA)).mul(n(v0 * v0)),
                why: t(
                  "The blocks still move at the greatest compression; only the energy lost is stored.",
                  "压缩最短时两物块仍在运动；只有损失的动能被储存。",
                ),
              },
            ],
            solution: t(
              `The spring stores the kinetic energy lost:

$$E_p = \\tfrac{1}{2}m_A v_0^2 - \\tfrac{1}{2}(m_A+m_B)v^2 = ${show(half.mul(n(mA)).mul(n(v0 * v0)))} - ${show(half.mul(total).mul(v.pow(2)))} ${approx(ep)} ${qty(ep, "J")}.$$

**Check.** $E_p = \\frac{m_B}{m_A+m_B}\\cdot\\tfrac{1}{2}m_A v_0^2 = \\frac{${mB}}{${mA + mB}}\\times${show(half.mul(n(mA)).mul(n(v0 * v0)))} ${approx(ep)} ${show(ep)}$. ✓`,
              `弹簧储存的弹性势能等于损失的动能：

$$E_p = \\tfrac{1}{2}m_A v_0^2 - \\tfrac{1}{2}(m_A+m_B)v^2 = ${show(half.mul(n(mA)).mul(n(v0 * v0)))} - ${show(half.mul(total).mul(v.pow(2)))} ${approx(ep)} ${qty(ep, "J")}.$$

**检验。** $E_p = \\frac{m_B}{m_A+m_B}\\cdot\\tfrac{1}{2}m_A v_0^2 = \\frac{${mB}}{${mA + mB}}\\times${show(half.mul(n(mA)).mul(n(v0 * v0)))} ${approx(ep)} ${show(ep)}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the speed of B when the spring has returned to its natural length?", "弹簧恢复原长时 B 的速度是多少？"),
            answer: vB,
            unit: "m/s",
            mistakes: [
              {
                value: v,
                why: t(
                  "That is the speed at the greatest compression; the spring then pushes B on.",
                  "那是压缩最短时的速度；之后弹簧继续推动 B。",
                ),
              },
              {
                value: n(mA * v0).div(n(mB)),
                why: t(
                  "A does not stop unless the masses are equal: use energy as well as momentum.",
                  "除非质量相等，A 不会停下：要同时用动量和能量。",
                ),
              },
            ],
            solution: t(
              `When the spring is back to its natural length it has given back all its energy, so momentum and kinetic energy are both conserved, as in an elastic collision:

$$v_B = \\frac{2m_A}{m_A+m_B}v_0 = \\frac{2\\times${mA}}{${mA + mB}}\\times${v0} ${approx(vB)} ${qty(vB, "m/s")}.$$

**Check.** Then $v_A = \\frac{m_A - m_B}{m_A + m_B}v_0 ${approx(n((mA - mB) * v0).div(total))} ${show(n((mA - mB) * v0).div(total))}\\ \\mathrm{m/s}$, and $${mA}\\times${show(n((mA - mB) * v0).div(total))} + ${mB}\\times${show(vB)} ${approx(n(mA * v0))} ${mA * v0}$, the momentum at the start. ✓`,
              `弹簧恢复原长时已把能量全部还回，系统动量和动能都守恒，与弹性碰撞相同：

$$v_B = \\frac{2m_A}{m_A+m_B}v_0 = \\frac{2\\times${mA}}{${mA + mB}}\\times${v0} ${approx(vB)} ${qty(vB, "m/s")}.$$

**检验。** 这时 $v_A = \\frac{m_A - m_B}{m_A + m_B}v_0 ${approx(n((mA - mB) * v0).div(total))} ${show(n((mA - mB) * v0).div(total))}\\ \\mathrm{m/s}$，而 $${mA}\\times${show(n((mA - mB) * v0).div(total))} + ${mB}\\times${show(vB)} ${approx(n(mA * v0))} ${mA * v0}$，正是开始时的动量。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoCollisionsWithASpring asks bullets, blocks and springs: common velocity, stored energy and separation speeds. */
export const gaokaoCollisionsWithASpring = examTopic(
  "gaokao-collisions-with-a-spring",
  t("Gaokao: Collisions with a Spring", "高考：含弹簧的碰撞"),
  t(
    "Exam questions on blocks and bullets that meet through a spring: common velocity, greatest elastic energy and speeds after separation.",
    "含弹簧的碰撞高考题：共同速度、最大弹性势能和分离后的速度。",
  ),
  "mechanics",
  ["elastic-and-inelastic-collisions", "elastic-potential-energy"],
  ["conservation-of-momentum"],
  t(
    "A spring between two bodies turns a collision into a process: momentum is conserved throughout, and the spring holds the kinetic energy lost until it gives it back. The papers ask what happens at its greatest compression and when it is free again.",
    "两物体间有弹簧时，碰撞变成一个过程：动量始终守恒，弹簧先储存损失的动能，再把它还回。高考考查压缩最短和恢复原长两个时刻。",
  ),
  [springKp, springHarderKp],
);

// The conveyor belt

const beltCases = [
  [2, "0.2", 10],
  [4, "0.4", 8],
  [2, "0.5", 6],
  [3, "0.3", 9],
  [4, "0.2", 12],
  [1, "0.5", 4],
  [2, "0.4", 5],
  [3, "0.5", 7],
  [6, "0.3", 16],
  [5, "0.5", 10],
  [2, "0.1", 8],
  [4, "0.5", 6],
] as const;

const beltScene = (v: number, mu: string, L: number, m: string): Text =>
  t(
    `A horizontal conveyor belt of length $L = ${qty(L, "m")}$ runs at a steady $v = ${qty(v, "m/s")}$. A small parcel of mass $${qty(m, "kg")}$ is set down at rest on its left end; the coefficient of friction between parcel and belt is $\\mu = ${mu}$. Take $g = ${qty(10, "m/s^2")}$.`,
    `水平传送带长 $L = ${qty(L, "m")}$，以 $v = ${qty(v, "m/s")}$ 的速度匀速运行。把质量为 $${qty(m, "kg")}$ 的小工件无初速度地放在传送带左端，工件与传送带间的动摩擦因数 $\\mu = ${mu}$。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const beltTime = (v: number, mu: string, L: number) => {
  const a = n(mu).mul(g);
  const t1 = n(v).div(a);
  const x1 = n(v * v).div(n(2).mul(a));
  const t2 = n(L).sub(x1).div(n(v));
  const total = t1.add(t2);
  return {
    t1,
    x1,
    problem: quantityProblem({
      prompt: t("How long does the parcel take to reach the right end?", "工件从左端运动到右端所用的时间是多少？"),
      answer: total,
      unit: "s",
      mistakes: [
        { value: n(L).div(n(v)), why: t("The parcel starts at rest and must first speed up.", "工件从静止开始，先要加速。") },
        {
          value: sqrtQ(n(2 * L).div(a)),
          why: t("The parcel stops speeding up once it moves with the belt.", "工件与传送带共速后就不再加速。"),
        },
      ],
      solution: t(
        `Friction speeds the parcel at $a = \\mu g = ${show(a)}\\ \\mathrm{m/s^2}$ until it reaches the belt's speed, after $t_1 = \\frac{v}{a} = ${show(t1)}\\ \\mathrm{s}$ and $x_1 = \\frac{v^2}{2a} = ${show(x1)}\\ \\mathrm{m}$, less than $L$. Then it rides with the belt, without friction, over the remaining $${show(n(L).sub(x1))}\\ \\mathrm{m}$:

$$t_2 = \\frac{L - x_1}{v} = \\frac{${show(n(L).sub(x1))}}{${v}} ${approx(t2)} ${show(t2)}\\ \\mathrm{s}, \\qquad t = t_1 + t_2 ${approx(total)} ${qty(total, "s")}.$$

**Check.** $x_1 + v t_2 = ${show(x1)} + ${v}\\times${show(t2)} ${approx(n(L))} ${L}\\ \\mathrm{m}$, the belt's length. ✓`,
        `摩擦力使工件以 $a = \\mu g = ${show(a)}\\ \\mathrm{m/s^2}$ 加速，到与传送带共速用时 $t_1 = \\frac{v}{a} = ${show(t1)}\\ \\mathrm{s}$，位移 $x_1 = \\frac{v^2}{2a} = ${show(x1)}\\ \\mathrm{m}$，小于 $L$。之后工件随传送带匀速运动，不受摩擦力，走完剩下的 $${show(n(L).sub(x1))}\\ \\mathrm{m}$：

$$t_2 = \\frac{L - x_1}{v} = \\frac{${show(n(L).sub(x1))}}{${v}} ${approx(t2)} ${show(t2)}\\ \\mathrm{s}, \\qquad t = t_1 + t_2 ${approx(total)} ${qty(total, "s")}.$$

**检验。** $x_1 + v t_2 = ${show(x1)} + ${v}\\times${show(t2)} ${approx(n(L))} ${L}\\ \\mathrm{m}$，正是传送带的长度。✓`,
      ),
    }),
  };
};

const beltExplanation = t(
  `A parcel set down on a moving belt slides on it until it moves with it:

1. Friction speeds it at $a = \\mu g$, for $t_1 = \\frac{v}{\\mu g}$, over $x_1 = \\frac{v^2}{2\\mu g}$. If $x_1 < L$ it then rides at $v$ without friction.
2. In $t_1$ the belt moves $vt_1 = 2x_1$, so the parcel slides $\\Delta x = vt_1 - x_1 = x_1$ relative to the belt, and the heat made is $Q = \\mu m g\\,\\Delta x = \\tfrac{1}{2}mv^2$.
3. The motor does extra work equal to friction times the belt's distance, $\\mu m g \\cdot vt_1 = mv^2$: half becomes the parcel's kinetic energy, half heat.

> **Watch out.** Once the parcel moves with the belt there is no friction on a horizontal belt: it neither speeds up nor slows down.`,
  `把工件放在运动的传送带上，它先相对传送带滑动，直到与传送带共速：

1. 摩擦力使它以 $a = \\mu g$ 加速，用时 $t_1 = \\frac{v}{\\mu g}$，位移 $x_1 = \\frac{v^2}{2\\mu g}$。若 $x_1 < L$，之后它以 $v$ 匀速运动，不受摩擦力。
2. 在 $t_1$ 内传送带运动 $vt_1 = 2x_1$，所以工件相对传送带滑动 $\\Delta x = vt_1 - x_1 = x_1$，摩擦生热 $Q = \\mu m g\\,\\Delta x = \\tfrac{1}{2}mv^2$。
3. 电动机多做的功等于摩擦力乘以传送带的位移，$\\mu m g \\cdot vt_1 = mv^2$：一半成为工件的动能，一半变成内能。

> **注意。** 水平传送带上，工件与传送带共速后不再受摩擦力，既不加速也不减速。`,
);

const beltKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Time to cross a horizontal belt", "工件通过水平传送带的时间"),
  explanation: beltExplanation,
  generate(rng) {
    const [v, mu, L] = rng.cycle(beltCases);
    const { t1, x1, problem } = beltTime(v, mu, L);
    return multistep({ prompt: beltScene(v, mu, L, "1") }, [
      part(
        quantityProblem({
          prompt: t("How far does the parcel travel before it moves with the belt?", "工件与传送带共速前运动了多远？"),
          answer: x1,
          unit: "m",
          mistakes: [
            {
              value: n(v).mul(t1),
              why: t(
                "That is how far the belt moves; the parcel's average speed is only $\\frac{v}{2}$.",
                "那是传送带的位移；工件的平均速度只有 $\\frac{v}{2}$。",
              ),
            },
            { value: n(L), why: t("It reaches the belt's speed before the end.", "工件在到达右端前就已与传送带共速。") },
          ],
          solution: t(
            `Friction is the only horizontal force, so the parcel speeds up at $a = \\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$ until it reaches $v$:

$$x_1 = \\frac{v^2}{2a} = \\frac{${v}^2}{2\\times${show(n(mu).mul(g))}} ${approx(x1)} ${qty(x1, "m")}.$$

**Check.** It takes $t_1 = \\frac{v}{a} = ${show(t1)}\\ \\mathrm{s}$ at an average speed of $\\frac{${v}}{2}$, and $\\frac{${v}}{2}\\times${show(t1)} ${approx(x1)} ${show(x1)}$, less than $L = ${L}\\ \\mathrm{m}$. ✓`,
            `工件水平方向只受摩擦力，以 $a = \\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$ 加速到 $v$：

$$x_1 = \\frac{v^2}{2a} = \\frac{${v}^2}{2\\times${show(n(mu).mul(g))}} ${approx(x1)} ${qty(x1, "m")}.$$

**检验。** 用时 $t_1 = \\frac{v}{a} = ${show(t1)}\\ \\mathrm{s}$，平均速度 $\\frac{${v}}{2}$，$\\frac{${v}}{2}\\times${show(t1)} ${approx(x1)} ${show(x1)}$，小于 $L = ${L}\\ \\mathrm{m}$。✓`,
          ),
        }),
      ),
      part(problem),
    ]);
  },
};

const beltHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heat made on the belt and the motor's extra work", "传送带上的摩擦生热与电动机多做的功"),
  explanation: beltExplanation,
  generate(rng) {
    const [v, mu, L] = rng.cycle(beltCases);
    const m = rng.pick(["0.5", "1", "2"] as const);
    const mass = n(m);
    const { x1, problem } = beltTime(v, mu, L);
    const heat = half.mul(mass).mul(n(v * v));
    const work = mass.mul(n(v * v));
    return multistep({ prompt: beltScene(v, mu, L, m) }, [
      part(problem),
      part(
        quantityProblem({
          prompt: t("How much heat does friction make between parcel and belt?", "工件与传送带间摩擦产生的热量是多少？"),
          answer: heat,
          unit: "J",
          mistakes: [
            {
              value: n(mu).mul(mass).mul(g).mul(n(L)),
              why: t(
                "Friction acts only while the parcel slides, over $\\Delta x$, not the whole belt.",
                "摩擦力只在工件相对滑动时作用，距离是 $\\Delta x$，不是整条传送带。",
              ),
            },
            {
              value: work,
              why: t(
                "That is the motor's extra work; half of it is the parcel's kinetic energy.",
                "那是电动机多做的功；其中一半成为工件的动能。",
              ),
            },
          ],
          solution: t(
            `While the parcel speeds up, over $t_1 = \\frac{v}{\\mu g}$, the belt moves $vt_1 = ${show(x1.mul(n(2)))}\\ \\mathrm{m}$ and the parcel $x_1 = ${show(x1)}\\ \\mathrm{m}$, so it slides $\\Delta x = ${show(x1)}\\ \\mathrm{m}$ relative to the belt:

$$Q = \\mu m g\\,\\Delta x = ${mu}\\times${m}\\times10\\times${show(x1)} ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** On a horizontal belt the heat equals the parcel's final kinetic energy, $\\tfrac{1}{2}\\times${m}\\times${v}^2 ${approx(heat)} ${show(heat)}\\ \\mathrm{J}$. ✓`,
            `工件加速的时间 $t_1 = \\frac{v}{\\mu g}$ 内，传送带运动 $vt_1 = ${show(x1.mul(n(2)))}\\ \\mathrm{m}$，工件运动 $x_1 = ${show(x1)}\\ \\mathrm{m}$，相对滑动 $\\Delta x = ${show(x1)}\\ \\mathrm{m}$：

$$Q = \\mu m g\\,\\Delta x = ${mu}\\times${m}\\times10\\times${show(x1)} ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** 水平传送带上，生热等于工件最终的动能，$\\tfrac{1}{2}\\times${m}\\times${v}^2 ${approx(heat)} ${show(heat)}\\ \\mathrm{J}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How much extra work must the motor do to carry the parcel?", "为运送这个工件，电动机多做的功是多少？"),
          answer: work,
          unit: "J",
          mistakes: [
            {
              value: heat,
              why: t("The motor supplies the parcel's kinetic energy as well as the heat.", "电动机既要提供热量，也要提供工件的动能。"),
            },
          ],
          solution: t(
            `The motor must make up the work of friction on the belt, friction times the belt's distance while the parcel slides:

$$W = \\mu m g\\cdot vt_1 = ${mu}\\times${m}\\times10\\times${show(x1.mul(n(2)))} ${approx(work)} ${qty(work, "J")}.$$

**Check.** It is the parcel's kinetic energy plus the heat, $${show(heat)} + ${show(heat)} = ${show(work)}\\ \\mathrm{J}$. ✓`,
            `电动机多做的功等于传送带克服摩擦力做的功，即摩擦力乘以工件滑动期间传送带的位移：

$$W = \\mu m g\\cdot vt_1 = ${mu}\\times${m}\\times10\\times${show(x1.mul(n(2)))} ${approx(work)} ${qty(work, "J")}.$$

**检验。** 它等于工件的动能加上热量，$${show(heat)} + ${show(heat)} = ${show(work)}\\ \\mathrm{J}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoConveyorBelts asks a parcel on a horizontal belt: time to cross, heat made and the motor's extra work. */
export const gaokaoConveyorBelts = examTopic(
  "gaokao-conveyor-belts",
  t("Gaokao: Conveyor Belts", "高考：传送带模型"),
  t(
    "Exam questions on a parcel set on a horizontal belt: the distance and time to cross, the heat made and the motor's extra work.",
    "水平传送带的高考题：工件运动的距离和时间、摩擦生热以及电动机多做的功。",
  ),
  "mechanics",
  ["friction", "kinetic-energy"],
  ["equations-of-uniform-acceleration", "work-done-by-a-force"],
  t(
    "A parcel set down on a moving belt slides on it until friction brings it to the belt's speed. The papers ask how long it takes, how much heat the sliding makes and what the motor pays for it.",
    "放到运动传送带上的工件先相对传送带滑动，直到摩擦力使它与传送带共速。高考考查运动时间、滑动产生的热量以及电动机为此多做的功。",
  ),
  [beltKp, beltHarderKp],
);

// A force applied, then removed

const pullCases = [
  [2, 10, "0.2", 2],
  [1, 6, "0.4", 3],
  [2, 14, "0.5", 2],
  [4, 20, "0.25", 3],
  [5, 30, "0.4", 2],
  [2, 8, "0.2", 4],
  [3, 15, "0.3", 2],
  [1, 5, "0.2", 3],
  [4, 24, "0.5", 4],
  [2, 12, "0.4", 3],
  [5, 25, "0.2", 2],
  [3, 21, "0.5", 3],
] as const;

const pullExplanation = t(
  `A body pushed or pulled for a while and then left to itself moves in **two stages**, each with its own acceleration:

1. While the force $F$ acts, $a_1 = \\frac{F - \\mu N}{m}$, with $N = mg$ for a horizontal force and $N = mg - F\\sin\\theta$ for a force pulling up at $\\theta$; the speed at the end is $v = a_1 t_1$.
2. After it is removed only friction acts, $a_2 = \\mu g$, and the body slides $x_2 = \\frac{v^2}{2\\mu g}$ more before it stops.

The speed at the end of the first stage is the start of the second, which joins them.

> **Watch out.** A force pulling upward at an angle lifts part of the weight, so friction is $\\mu(mg - F\\sin\\theta)$, less than $\\mu mg$.`,
  `受力一段时间后撤去外力的物体，运动分为**两个阶段**，各有各的加速度：

1. 力 $F$ 作用时，$a_1 = \\frac{F - \\mu N}{m}$；水平拉力时 $N = mg$，斜向上与水平成 $\\theta$ 的拉力时 $N = mg - F\\sin\\theta$。阶段末速度 $v = a_1 t_1$。
2. 撤去外力后只受摩擦力，$a_2 = \\mu g$，物体还要滑行 $x_2 = \\frac{v^2}{2\\mu g}$ 才停下。

第一阶段的末速度就是第二阶段的初速度，它把两段联系起来。

> **注意。** 斜向上的拉力提起了部分重力，所以摩擦力为 $\\mu(mg - F\\sin\\theta)$，小于 $\\mu mg$。`,
);

const pullKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A horizontal pull, then sliding to rest", "水平拉力作用一段时间后撤去"),
  explanation: pullExplanation,
  generate(rng) {
    const [m, F, mu, t1] = rng.cycle(pullCases);
    const a1 = n(F)
      .sub(n(mu).mul(n(m)).mul(g))
      .div(n(m));
    const v = a1.mul(n(t1));
    const x1 = half.mul(a1).mul(n(t1 * t1));
    const x2 = v.pow(2).div(n(2).mul(n(mu)).mul(g));
    const total = x1.add(x2);
    return multistep(
      {
        prompt: t(
          `A box of mass $${qty(m, "kg")}$ at rest on a horizontal floor is pulled by a horizontal force $F = ${qty(F, "N")}$ for $${qty(t1, "s")}$, then the force is removed. The coefficient of friction is $\\mu = ${mu}$; take $g = ${qty(10, "m/s^2")}$.`,
          `质量为 $${qty(m, "kg")}$ 的箱子静止在水平地面上，用水平拉力 $F = ${qty(F, "N")}$ 拉它 $${qty(t1, "s")}$ 后撤去拉力。动摩擦因数 $\\mu = ${mu}$，取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the box's speed when the force is removed?", "撤去拉力时箱子的速度是多少？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: n(F).div(n(m)).mul(n(t1)),
                why: t("Friction acts too: the net force is $F - \\mu mg$.", "还有摩擦力：合力是 $F - \\mu mg$。"),
              },
            ],
            solution: t(
              `While $F$ acts, $a_1 = \\frac{F - \\mu mg}{m} = \\frac{${F} - ${show(n(mu).mul(n(m)).mul(g))}}{${m}} = ${show(a1)}\\ \\mathrm{m/s^2}$.

$$v = a_1 t_1 = ${show(a1)}\\times${t1} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** The impulse of the net force, $(F - \\mu mg)t_1 = ${show(
                n(F)
                  .sub(n(mu).mul(n(m)).mul(g))
                  .mul(n(t1)),
              )}\\ \\mathrm{N\\cdot s}$, equals the momentum gained, $${m}\\times${show(v)} ${approx(n(m).mul(v))} ${show(n(m).mul(v))}$. ✓`,
              `拉力作用时，$a_1 = \\frac{F - \\mu mg}{m} = \\frac{${F} - ${show(n(mu).mul(n(m)).mul(g))}}{${m}} = ${show(a1)}\\ \\mathrm{m/s^2}$。

$$v = a_1 t_1 = ${show(a1)}\\times${t1} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 合力的冲量 $(F - \\mu mg)t_1 = ${show(
                n(F)
                  .sub(n(mu).mul(n(m)).mul(g))
                  .mul(n(t1)),
              )}\\ \\mathrm{N\\cdot s}$，等于增加的动量 $${m}\\times${show(v)} ${approx(n(m).mul(v))} ${show(n(m).mul(v))}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How far does the box travel in all?", "箱子运动的总位移是多少？"),
            answer: total,
            unit: "m",
            mistakes: [
              { value: x1, why: t("The box keeps sliding after the force is removed.", "撤去拉力后箱子还要继续滑行。") },
              {
                value: x1.add(v.pow(2).div(n(2).mul(g))),
                why: t("After the force is removed it decelerates at $\\mu g$, not $g$.", "撤去拉力后加速度大小是 $\\mu g$，不是 $g$。"),
              },
            ],
            solution: t(
              `While pulled it goes $x_1 = \\tfrac{1}{2}a_1 t_1^2 = ${show(x1)}\\ \\mathrm{m}$. Afterwards friction alone slows it at $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$, so it slides $x_2 = \\frac{v^2}{2\\mu g} = ${show(x2)}\\ \\mathrm{m}$.

$$x = x_1 + x_2 ${approx(total)} ${qty(total, "m")}.$$

**Check.** By the work–energy theorem over the whole motion, $Fx_1 = \\mu mg\\,x$: $${F}\\times${show(x1)} ${approx(n(F).mul(x1))} ${show(n(F).mul(x1))}$ and $${show(n(mu).mul(n(m)).mul(g))}\\times${show(total)} ${approx(n(mu).mul(n(m)).mul(g).mul(total))} ${show(n(mu).mul(n(m)).mul(g).mul(total))}$. ✓`,
              `拉力作用期间位移 $x_1 = \\tfrac{1}{2}a_1 t_1^2 = ${show(x1)}\\ \\mathrm{m}$。撤去拉力后只受摩擦力，加速度大小 $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$，滑行 $x_2 = \\frac{v^2}{2\\mu g} = ${show(x2)}\\ \\mathrm{m}$。

$$x = x_1 + x_2 ${approx(total)} ${qty(total, "m")}.$$

**检验。** 对全过程用动能定理，$Fx_1 = \\mu mg\\,x$：$${F}\\times${show(x1)} ${approx(n(F).mul(x1))} ${show(n(F).mul(x1))}$，$${show(n(mu).mul(n(m)).mul(g))}\\times${show(total)} ${approx(n(mu).mul(n(m)).mul(g).mul(total))} ${show(n(mu).mul(n(m)).mul(g).mul(total))}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const anglePullCases = [
  [2, 10, "0.5", 2],
  [1, 5, "0.5", 2],
  [4, 20, "0.5", 3],
  [2, 15, "0.5", 2],
  [5, 25, "0.5", 2],
  [3, 15, "0.5", 4],
  [2, 20, "0.25", 1],
  [4, 25, "0.25", 2],
  [1, 10, "0.25", 2],
  [3, 20, "0.25", 3],
  [5, 50, "0.25", 1],
  [2, 25, "0.5", 2],
] as const;

const pullHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A pull at an angle, then sliding to rest", "斜向上拉力作用一段时间后撤去"),
  explanation: pullExplanation,
  generate(rng) {
    const [m, F, mu, t1] = rng.cycle(anglePullCases);
    const N = n(m)
      .mul(g)
      .sub(n(F).mul(n("0.6")));
    const a1 = n(F).mul(n("0.8")).sub(n(mu).mul(N)).div(n(m));
    const v = a1.mul(n(t1));
    const x1 = half.mul(a1).mul(n(t1 * t1));
    const x2 = v.pow(2).div(n(2).mul(n(mu)).mul(g));
    const total = x1.add(x2);
    return multistep(
      {
        prompt: t(
          `A box of mass $${qty(m, "kg")}$ at rest on a horizontal floor is pulled by a force $F = ${qty(F, "N")}$ at $37^\\circ$ above the horizontal for $${qty(t1, "s")}$, then the force is removed. The coefficient of friction is $\\mu = ${mu}$; take $g = ${qty(10, "m/s^2")}$, $\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$.`,
          `质量为 $${qty(m, "kg")}$ 的箱子静止在水平地面上，用与水平方向成 $37^\\circ$ 斜向上的拉力 $F = ${qty(F, "N")}$ 拉它 $${qty(t1, "s")}$ 后撤去拉力。动摩擦因数 $\\mu = ${mu}$，取 $g = ${qty(10, "m/s^2")}$，$\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the box's acceleration while it is pulled?", "拉力作用时箱子的加速度是多大？"),
            answer: a1,
            unit: "m/s^2",
            mistakes: [
              {
                value: n(F)
                  .mul(n("0.8"))
                  .sub(n(mu).mul(n(m)).mul(g))
                  .div(n(m)),
                why: t(
                  "The pull lifts part of the weight: the normal force is $mg - F\\sin 37^\\circ$.",
                  "拉力提起了部分重力：支持力是 $mg - F\\sin 37^\\circ$。",
                ),
              },
              {
                value: n(F).sub(n(mu).mul(N)).div(n(m)),
                why: t(
                  "Only the horizontal component $F\\cos 37^\\circ$ drives the box along.",
                  "只有水平分力 $F\\cos 37^\\circ$ 使箱子前进。",
                ),
              },
            ],
            solution: t(
              `Vertically $N + F\\sin 37^\\circ = mg$, so $N = ${show(n(m).mul(g))} - ${show(n(F).mul(n("0.6")))} = ${show(N)}\\ \\mathrm{N}$ and friction is $\\mu N = ${show(n(mu).mul(N))}\\ \\mathrm{N}$. Horizontally:

$$a_1 = \\frac{F\\cos 37^\\circ - \\mu N}{m} = \\frac{${show(n(F).mul(n("0.8")))} - ${show(n(mu).mul(N))}}{${m}} ${approx(a1)} ${qty(a1, "m/s^2")}.$$

**Check.** $${m}\\times${show(a1)} + ${show(n(mu).mul(N))} ${approx(n(F).mul(n("0.8")))} ${show(n(F).mul(n("0.8")))}\\ \\mathrm{N} = F\\cos 37^\\circ$. ✓`,
              `竖直方向 $N + F\\sin 37^\\circ = mg$，所以 $N = ${show(n(m).mul(g))} - ${show(n(F).mul(n("0.6")))} = ${show(N)}\\ \\mathrm{N}$，摩擦力 $\\mu N = ${show(n(mu).mul(N))}\\ \\mathrm{N}$。水平方向：

$$a_1 = \\frac{F\\cos 37^\\circ - \\mu N}{m} = \\frac{${show(n(F).mul(n("0.8")))} - ${show(n(mu).mul(N))}}{${m}} ${approx(a1)} ${qty(a1, "m/s^2")}.$$

**检验。** $${m}\\times${show(a1)} + ${show(n(mu).mul(N))} ${approx(n(F).mul(n("0.8")))} ${show(n(F).mul(n("0.8")))}\\ \\mathrm{N} = F\\cos 37^\\circ$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is its speed when the force is removed?", "撤去拉力时箱子的速度是多少？"),
            answer: v,
            unit: "m/s",
            mistakes: [{ value: a1, why: t("Multiply the acceleration by the time it acts.", "要用加速度乘以作用时间。") }],
            solution: t(
              `Starting from rest with constant acceleration:

$$v = a_1 t_1 = ${show(a1)}\\times${t1} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{${show(v)}}{${t1}} ${approx(a1)} ${show(a1)}\\ \\mathrm{m/s^2}$, the acceleration found. ✓`,
              `从静止开始做匀加速运动：

$$v = a_1 t_1 = ${show(a1)}\\times${t1} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{${show(v)}}{${t1}} ${approx(a1)} ${show(a1)}\\ \\mathrm{m/s^2}$，正是求得的加速度。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How far does the box travel in all?", "箱子运动的总位移是多少？"),
            answer: total,
            unit: "m",
            mistakes: [
              { value: x1, why: t("The box keeps sliding after the force is removed.", "撤去拉力后箱子还要继续滑行。") },
              {
                value: x1.add(
                  v
                    .pow(2)
                    .div(n(2).mul(n(mu)).mul(g).mul(N))
                    .mul(n(m))
                    .mul(g),
                ),
                why: t(
                  "Without the pull the normal force is $mg$ again, so the deceleration is $\\mu g$.",
                  "撤去拉力后支持力又等于 $mg$，加速度大小为 $\\mu g$。",
                ),
              },
            ],
            solution: t(
              `While pulled it goes $x_1 = \\tfrac{1}{2}a_1 t_1^2 = ${show(x1)}\\ \\mathrm{m}$. Without the pull the normal force is $mg$ again and the box slows at $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$, sliding $x_2 = \\frac{v^2}{2\\mu g} = ${show(x2)}\\ \\mathrm{m}$.

$$x = x_1 + x_2 ${approx(total)} ${qty(total, "m")}.$$

**Check.** The second stage lasts $\\frac{v}{\\mu g} = ${show(v.div(n(mu).mul(g)))}\\ \\mathrm{s}$ at an average speed of $\\frac{v}{2}$, and $${show(v.div(n(2)))}\\times${show(v.div(n(mu).mul(g)))} ${approx(x2)} ${show(x2)}\\ \\mathrm{m}$. ✓`,
              `拉力作用期间位移 $x_1 = \\tfrac{1}{2}a_1 t_1^2 = ${show(x1)}\\ \\mathrm{m}$。撤去拉力后支持力又等于 $mg$，箱子以 $\\mu g = ${show(n(mu).mul(g))}\\ \\mathrm{m/s^2}$ 减速，滑行 $x_2 = \\frac{v^2}{2\\mu g} = ${show(x2)}\\ \\mathrm{m}$。

$$x = x_1 + x_2 ${approx(total)} ${qty(total, "m")}.$$

**检验。** 第二阶段用时 $\\frac{v}{\\mu g} = ${show(v.div(n(mu).mul(g)))}\\ \\mathrm{s}$，平均速度 $\\frac{v}{2}$，$${show(v.div(n(2)))}\\times${show(v.div(n(mu).mul(g)))} ${approx(x2)} ${show(x2)}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoForceThenRemoved asks a body pulled for a time, then left to slide: speeds, accelerations and distances. */
export const gaokaoForceThenRemoved = examTopic(
  "gaokao-force-then-removed",
  t("Gaokao: A Force Applied, Then Removed", "高考：撤去外力后的运动"),
  t(
    "Exam questions on a box pulled for a time and then left to slide: its acceleration, its speed when the pull stops and the whole distance.",
    "撤去外力问题的高考题：拉力作用时的加速度、撤去拉力时的速度和总位移。",
  ),
  "mechanics",
  ["friction"],
  ["newtons-second-law", "equations-of-uniform-acceleration", "vector-components"],
  t(
    "Many questions of the papers split a motion into stages, each with its own forces: the speed at the end of one stage starts the next. Here a box is pulled for a while, then slides to rest.",
    "高考很多题把运动分成几个阶段，各阶段受力不同：前一阶段的末速度是后一阶段的初速度。这里箱子先被拉一段时间，再滑行到停下。",
  ),
  [pullKp, pullHarderKp],
);

// Gravitation and orbits

const planets = [
  { R: "6.4e6", g: "10", en: "the Earth", zh: "地球" },
  { R: "3.4e6", g: "3.7", en: "Mars", zh: "火星" },
  { R: "1.7e6", g: "1.6", en: "the Moon", zh: "月球" },
  { R: "6.0e6", g: "8.9", en: "Venus", zh: "金星" },
  { R: "2.4e6", g: "3.7", en: "Mercury", zh: "水星" },
  { R: "3.2e6", g: "4", en: "a planet", zh: "某行星" },
] as const;
const heights = [1, 2, 3] as const;
const G = n("6.67e-11");

const orbitExplanation = t(
  `For a satellite of a planet of mass $M$ and radius $R$, gravity gives the centripetal force:

$$\\frac{GMm}{r^2} = \\frac{mv^2}{r} = m\\frac{4\\pi^2}{T^2}r.$$

At the surface $\\frac{GMm}{R^2} = mg$, so $GM = gR^2$, which lets $g$ and $R$ stand for the unknown $GM$. The **first cosmic velocity**, the speed of an orbit at the surface, is $v_1 = \\sqrt{gR}$. A measured orbit gives the mass $M = \\frac{4\\pi^2 r^3}{GT^2}$, and the density is $\\rho = \\frac{M}{\\frac{4}{3}\\pi R^3}$.

> **Watch out.** The radius of an orbit is measured from the **centre** of the planet: at a height $h$ it is $r = R + h$.`,
  `卫星绕质量为 $M$、半径为 $R$ 的行星运动时，万有引力提供向心力：

$$\\frac{GMm}{r^2} = \\frac{mv^2}{r} = m\\frac{4\\pi^2}{T^2}r.$$

在行星表面 $\\frac{GMm}{R^2} = mg$，所以 $GM = gR^2$（黄金代换），可以用 $g$ 和 $R$ 代替未知的 $GM$。**第一宇宙速度**是近表面轨道的环绕速度，$v_1 = \\sqrt{gR}$。测得卫星的轨道可以求出行星质量 $M = \\frac{4\\pi^2 r^3}{GT^2}$，密度 $\\rho = \\frac{M}{\\frac{4}{3}\\pi R^3}$。

> **注意。** 轨道半径从行星**球心**量起：离地面高 $h$ 时 $r = R + h$。`,
);

const orbitKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("First cosmic velocity and the period of an orbit", "第一宇宙速度与卫星的周期"),
  explanation: orbitExplanation,
  generate(rng) {
    const planet = rng.cycle(planets);
    const k = rng.pick(heights);
    const R = n(planet.R);
    const gp = n(planet.g);
    const v1 = sqrtQ(gp.mul(R));
    const r = R.mul(n(k + 1));
    const T = sci(
      2 *
        Math.PI *
        Math.sqrt(
          r
            .pow(3)
            .div(gp.mul(R.pow(2)))
            .toNumber(),
        ),
    );
    const wrongT = sci(
      2 *
        Math.PI *
        Math.sqrt(
          R.mul(n(k))
            .pow(3)
            .div(gp.mul(R.pow(2)))
            .toNumber(),
        ),
    );
    return multistep(
      {
        prompt: t(
          `The radius of ${planet.en} is $R = ${qty(R, "m")}$ and the acceleration of free fall at its surface is $g = ${qty(gp, "m/s^2")}$. Its rotation is neglected. A satellite moves round it in a circular orbit at a height $${k === 1 ? "R" : `${k}R`}$ above the surface.`,
          `${planet.zh}的半径 $R = ${qty(R, "m")}$，表面的重力加速度 $g = ${qty(gp, "m/s^2")}$，不考虑其自转。一颗卫星在离表面高 $${k === 1 ? "R" : `${k}R`}$ 的圆轨道上绕它运行。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is its first cosmic velocity?", "它的第一宇宙速度是多少？"),
            answer: v1,
            unit: "m/s",
            mistakes: [
              {
                value: sqrtQ(n(2).mul(gp).mul(R)),
                why: t(
                  "That is the escape speed; an orbit at the surface needs $\\sqrt{gR}$.",
                  "那是逃逸速度；近表面轨道的速度是 $\\sqrt{gR}$。",
                ),
              },
            ],
            solution: t(
              `For an orbit just above the surface, gravity $mg$ gives the centripetal force:

$$mg = \\frac{mv_1^2}{R} \\;\\Rightarrow\\; v_1 = \\sqrt{gR} = \\sqrt{${show(gp)}\\times${show(R)}} ${approx(v1)} ${qty(v1, "m/s")}.$$

**Check.** $\\frac{v_1^2}{R} = \\frac{(${show(v1)})^2}{${show(R)}} ${approx(gp)} ${show(gp)}\\ \\mathrm{m/s^2}$, the surface gravity. ✓`,
              `近表面卫星由重力 $mg$ 提供向心力：

$$mg = \\frac{mv_1^2}{R} \\;\\Rightarrow\\; v_1 = \\sqrt{gR} = \\sqrt{${show(gp)}\\times${show(R)}} ${approx(v1)} ${qty(v1, "m/s")}.$$

**检验。** $\\frac{v_1^2}{R} = \\frac{(${show(v1)})^2}{${show(R)}} ${approx(gp)} ${show(gp)}\\ \\mathrm{m/s^2}$，正是表面重力加速度。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the period of the satellite?", "卫星运行的周期是多少？"),
            answer: T,
            unit: "s",
            mistakes: [
              { value: wrongT, why: t("Measure the orbit's radius from the centre: $r = R + h$.", "轨道半径从球心量起：$r = R + h$。") },
            ],
            solution: t(
              `The orbit's radius is $r = R + ${k === 1 ? "R" : `${k}R`} = ${k + 1}R = ${qty(r, "m")}$. Gravity gives the centripetal force, and $GM = gR^2$:

$$\\frac{GMm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\;\\Rightarrow\\; T = 2\\pi\\sqrt{\\frac{r^3}{gR^2}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** By Kepler's third law the period is $(${k + 1})^{3/2} = ${show(sci((k + 1) ** 1.5))}$ times that of an orbit at the surface, $\\frac{2\\pi R}{v_1} ${approx(sci((2 * Math.PI * R.toNumber()) / v1.toNumber()))} ${show(sci((2 * Math.PI * R.toNumber()) / v1.toNumber()))}\\ \\mathrm{s}$, which gives $${show(T)}\\ \\mathrm{s}$. ✓`,
              `轨道半径 $r = R + ${k === 1 ? "R" : `${k}R`} = ${k + 1}R = ${qty(r, "m")}$。万有引力提供向心力，并用 $GM = gR^2$：

$$\\frac{GMm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\;\\Rightarrow\\; T = 2\\pi\\sqrt{\\frac{r^3}{gR^2}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** 由开普勒第三定律，周期是近表面卫星周期 $\\frac{2\\pi R}{v_1} ${approx(sci((2 * Math.PI * R.toNumber()) / v1.toNumber()))} ${show(sci((2 * Math.PI * R.toNumber()) / v1.toNumber()))}\\ \\mathrm{s}$ 的 $(${k + 1})^{3/2} = ${show(sci((k + 1) ** 1.5))}$ 倍，得 $${show(T)}\\ \\mathrm{s}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const moons = [
  { r: "4.2e8", T: "2.4e6", R: "6.4e6" },
  { r: "9.4e6", T: "2.8e4", R: "3.4e6" },
  { r: "4.2e7", T: "8.6e4", R: "6.4e6" },
  { r: "1.9e9", T: "1.4e6", R: "5.8e7" },
  { r: "6.7e8", T: "3.1e5", R: "7.1e7" },
  { r: "1.2e9", T: "1.4e6", R: "5.8e7" },
  { r: "8.0e6", T: "1.2e4", R: "3.2e6" },
  { r: "2.0e7", T: "3.0e4", R: "5.0e6" },
  { r: "1.5e7", T: "2.0e4", R: "4.0e6" },
  { r: "3.0e7", T: "5.4e4", R: "6.0e6" },
  { r: "1.0e8", T: "2.6e5", R: "2.5e7" },
  { r: "5.0e7", T: "1.2e5", R: "1.0e7" },
  { r: "2.5e8", T: "6.0e5", R: "6.0e7" },
] as const;

const orbitHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The mass and density of a planet from an orbit", "由卫星轨道求行星的质量和密度"),
  explanation: orbitExplanation,
  generate(rng) {
    const moon = rng.cycle(moons);
    const r = n(moon.r);
    const T = n(moon.T);
    const R = n(moon.R);
    const mass = sci((4 * Math.PI ** 2 * r.toNumber() ** 3) / (6.67e-11 * T.toNumber() ** 2));
    const rho = sci((3 * Math.PI * r.toNumber() ** 3) / (6.67e-11 * T.toNumber() ** 2 * R.toNumber() ** 3));
    const wrongMass = sci((4 * Math.PI ** 2 * R.toNumber() ** 3) / (6.67e-11 * T.toNumber() ** 2));
    return multistep(
      {
        prompt: t(
          `A moon moves round a planet in a circular orbit of radius $r = ${qty(r, "m")}$ with period $T = ${qty(T, "s")}$. The planet's radius is $R = ${qty(R, "m")}$, and $G = ${qty(G, "N·m^2/kg^2")}$.`,
          `一颗卫星绕某行星做匀速圆周运动，轨道半径 $r = ${qty(r, "m")}$，周期 $T = ${qty(T, "s")}$。行星半径 $R = ${qty(R, "m")}$，引力常量 $G = ${qty(G, "N·m^2/kg^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the mass of the planet?", "行星的质量是多少？"),
            answer: mass,
            unit: "kg",
            sigFigs: 2,
            mistakes: [
              {
                value: wrongMass,
                why: t("Use the orbit's radius $r$, not the planet's radius $R$.", "要用轨道半径 $r$，不是行星半径 $R$。"),
              },
            ],
            solution: t(
              `Gravity gives the moon's centripetal force:

$$\\frac{GMm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\;\\Rightarrow\\; M = \\frac{4\\pi^2 r^3}{GT^2} = \\frac{4\\pi^2\\times(${show(r)})^3}{${show(G)}\\times(${show(T)})^2} ${approx(mass)} ${qty(mass, "kg", 2)}.$$

**Check.** With that mass, $\\sqrt{\\frac{GM}{r}} ${approx(sci(Math.sqrt((6.67e-11 * mass.toNumber()) / r.toNumber())))} ${show(sci(Math.sqrt((6.67e-11 * mass.toNumber()) / r.toNumber())))}\\ \\mathrm{m/s}$ equals the moon's speed $\\frac{2\\pi r}{T} ${approx(sci((2 * Math.PI * r.toNumber()) / T.toNumber()))} ${show(sci((2 * Math.PI * r.toNumber()) / T.toNumber()))}\\ \\mathrm{m/s}$. ✓`,
              `万有引力提供卫星的向心力：

$$\\frac{GMm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\;\\Rightarrow\\; M = \\frac{4\\pi^2 r^3}{GT^2} = \\frac{4\\pi^2\\times(${show(r)})^3}{${show(G)}\\times(${show(T)})^2} ${approx(mass)} ${qty(mass, "kg", 2)}.$$

**检验。** 用这个质量，$\\sqrt{\\frac{GM}{r}} ${approx(sci(Math.sqrt((6.67e-11 * mass.toNumber()) / r.toNumber())))} ${show(sci(Math.sqrt((6.67e-11 * mass.toNumber()) / r.toNumber())))}\\ \\mathrm{m/s}$，等于卫星的线速度 $\\frac{2\\pi r}{T} ${approx(sci((2 * Math.PI * r.toNumber()) / T.toNumber()))} ${show(sci((2 * Math.PI * r.toNumber()) / T.toNumber()))}\\ \\mathrm{m/s}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the planet's mean density?", "行星的平均密度是多少？"),
            answer: rho,
            unit: "kg/m^3",
            sigFigs: 2,
            mistakes: [
              {
                value: sci(rho.toNumber() / 4),
                why: t(
                  "The volume of a sphere is $\\frac{4}{3}\\pi R^3$; don't drop the $\\frac{4}{3}$ the wrong way.",
                  "球的体积是 $\\frac{4}{3}\\pi R^3$，不要把 $\\frac{4}{3}$ 弄错。",
                ),
              },
            ],
            solution: t(
              `Divide the mass by the planet's volume $\\frac{4}{3}\\pi R^3$:

$$\\rho = \\frac{M}{\\frac{4}{3}\\pi R^3} = \\frac{3\\pi r^3}{GT^2R^3} ${approx(rho)} ${qty(rho, "kg/m^3", 2)}.$$

**Check.** $\\frac{4}{3}\\pi\\times(${show(R)})^3\\times${show(rho)}$ gives back a mass of about $${show(mass, 2)}\\ \\mathrm{kg}$. ✓`,
              `用质量除以行星体积 $\\frac{4}{3}\\pi R^3$：

$$\\rho = \\frac{M}{\\frac{4}{3}\\pi R^3} = \\frac{3\\pi r^3}{GT^2R^3} ${approx(rho)} ${qty(rho, "kg/m^3", 2)}.$$

**检验。** $\\frac{4}{3}\\pi\\times(${show(R)})^3\\times${show(rho)}$ 又得到约 $${show(mass, 2)}\\ \\mathrm{kg}$ 的质量。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoGravitationAndOrbits asks orbits from surface gravity or from a moon: cosmic velocity, period, mass and density. */
export const gaokaoGravitationAndOrbits = examTopic(
  "gaokao-gravitation-and-orbits",
  t("Gaokao: Gravitation and Orbits", "高考：万有引力与天体运动"),
  t(
    "Exam questions on orbits: the first cosmic velocity and periods from surface gravity, and a planet's mass and density from a moon's orbit.",
    "天体运动的高考题：由表面重力加速度求第一宇宙速度和周期，由卫星轨道求行星的质量和密度。",
  ),
  "mechanics",
  ["gravity-at-a-height", "cosmic-velocities"],
  ["universal-gravitation", "satellite-orbits"],
  t(
    "Every paper has a question on orbits, built on one equation: gravity gives the centripetal force. With $GM = gR^2$ for the surface, it gives speeds, periods, masses and densities.",
    "每份试卷都有天体运动题，它们都建立在一个方程上：万有引力提供向心力。再加上表面的 $GM = gR^2$，就能求速度、周期、质量和密度。",
  ),
  [orbitKp, orbitHarderKp],
);

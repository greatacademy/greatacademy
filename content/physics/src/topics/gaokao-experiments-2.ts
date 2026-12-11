import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a second set of exam topics of the required experiments, the data handled as the papers ask.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// Projectile motion from a photograph on a grid

const gridCases = [
  [5, 3, 5],
  [5, 2, 4],
  [10, 1, 3],
  [5, 1, 3],
  [10, 2, 4],
  ["2.5", 3, 5],
  ["1.6", 4, 6],
  ["2.5", 4, 6],
  [10, 3, 5],
  ["1.6", 5, 7],
  [5, 4, 6],
  ["2.5", 2, 4],
] as const;

const gridExplanation = t(
  `A stroboscopic photograph of a ball launched horizontally, taken against a grid of squares of side $L$, shows three images $A$, $B$, $C$ equally spaced **horizontally**, so the time $T$ between images is the same.

- **Vertically** the ball falls freely, and in equal times the drops differ by a constant: $\\Delta y = y_{BC} - y_{AB} = gT^2$, which gives $T$.
- **Horizontally** the speed is constant: $v_0 = \\frac{x}{T}$.
- The vertical speed at $B$ is the average over $AC$: $v_{By} = \\frac{y_{AC}}{2T}$.

> **Watch out.** $A$ is not necessarily the launch point: unless the drops are in the ratio $1 : 3$, the ball was already falling at $A$.`,
  `用频闪照相拍摄平抛小球，背景是边长为 $L$ 的方格。照片上三个位置 $A$、$B$、$C$ 的**水平**间距相等，所以相邻两位置的时间间隔 $T$ 相同。

- **竖直方向**小球做自由落体运动，相等时间内的下落高度之差恒定：$\\Delta y = y_{BC} - y_{AB} = gT^2$，由此求 $T$。
- **水平方向**速度不变：$v_0 = \\frac{x}{T}$。
- $B$ 点的竖直分速度等于 $AC$ 段竖直方向的平均速度：$v_{By} = \\frac{y_{AC}}{2T}$。

> **注意。** $A$ 不一定是抛出点：只有竖直间距之比为 $1 : 3$ 时，$A$ 才是抛出点。`,
);

const gridScene = (L: number | string, a: number, b: number, across: number): Text =>
  t(
    `In a stroboscopic photograph of a ball launched horizontally, the squares of the background grid have side $${qty(L, "cm")}$. Three successive images $A$, $B$, $C$ are ${across} squares apart horizontally; $B$ is ${a} squares below $A$, and $C$ is ${b} squares below $B$. Take $g = ${qty(10, "m/s^2")}$.`,
    `用频闪照相拍摄平抛运动的小球，背景方格的边长为 $${qty(L, "cm")}$。照片上相继的三个位置 $A$、$B$、$C$ 水平方向各相隔 ${across} 格；$B$ 比 $A$ 低 ${a} 格，$C$ 比 $B$ 低 ${b} 格。取 $g = ${qty(10, "m/s^2")}$。`,
  );

const gridKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The flash interval and the launch speed", "闪光间隔与平抛初速度"),
  explanation: gridExplanation,
  generate(rng) {
    const [L, a, b] = rng.cycle(gridCases);
    const across = rng.pick([2, 3, 4]);
    const l = n(L).div(n(100));
    const T = sci(Math.sqrt(((b - a) * l.toNumber()) / 10));
    const v0 = n(across).mul(l).div(T);
    return multistep({ prompt: gridScene(L, a, b, across) }, [
      part(
        quantityProblem({
          prompt: t("What is the time between flashes?", "闪光的时间间隔是多少？"),
          answer: T,
          unit: "s",
          mistakes:
            b === 3 * a
              ? [
                  {
                    value: sci(Math.SQRT2 * T.toNumber()),
                    why: t("$\\Delta y = gT^2$, not $\\tfrac{1}{2}gT^2$.", "$\\Delta y = gT^2$，不是 $\\tfrac{1}{2}gT^2$。"),
                  },
                ]
              : [
                  {
                    value: sci(Math.sqrt((2 * a * l.toNumber()) / 10)),
                    why: t("$A$ need not be the launch point: use $\\Delta y = gT^2$.", "$A$ 不一定是抛出点：要用 $\\Delta y = gT^2$。"),
                  },
                ],
          solution: t(
            `Vertically the motion is free fall, so successive drops in equal times differ by $gT^2$: $\\Delta y = (${b} - ${a})\\times${show(l)}\\ \\mathrm{m} = ${show(n(b - a).mul(l))}\\ \\mathrm{m}$, and

$$T = \\sqrt{\\frac{\\Delta y}{g}} = \\sqrt{\\frac{${show(n(b - a).mul(l))}}{10}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** $gT^2 = 10\\times${show(T)}^2 ${approx(n(b - a).mul(l))} ${show(n(b - a).mul(l))}\\ \\mathrm{m}$, the difference of the drops. ✓`,
            `竖直方向是自由落体运动，相等时间内相邻的下落高度之差为 $gT^2$：$\\Delta y = (${b} - ${a})\\times${show(l)}\\ \\mathrm{m} = ${show(n(b - a).mul(l))}\\ \\mathrm{m}$，所以

$$T = \\sqrt{\\frac{\\Delta y}{g}} = \\sqrt{\\frac{${show(n(b - a).mul(l))}}{10}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** $gT^2 = 10\\times${show(T)}^2 ${approx(n(b - a).mul(l))} ${show(n(b - a).mul(l))}\\ \\mathrm{m}$，正是下落高度之差。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the ball's launch speed?", "小球平抛的初速度是多大？"),
          answer: v0,
          unit: "m/s",
          mistakes: [{ value: n(across).mul(n(L)).div(T), why: t("Change centimetres to metres.", "厘米要换算成米。") }],
          solution: t(
            `Horizontally the ball covers $${across}$ squares, $x = ${show(n(across).mul(l))}\\ \\mathrm{m}$, in each interval at a steady speed:

$$v_0 = \\frac{x}{T} = \\frac{${show(n(across).mul(l))}}{${show(T)}} ${approx(v0)} ${qty(v0, "m/s")}.$$

**Check.** The horizontal spacing is the same between every pair of images, as a steady speed requires. ✓`,
            `水平方向小球在每个间隔内匀速通过 ${across} 格，$x = ${show(n(across).mul(l))}\\ \\mathrm{m}$：

$$v_0 = \\frac{x}{T} = \\frac{${show(n(across).mul(l))}}{${show(T)}} ${approx(v0)} ${qty(v0, "m/s")}.$$

**检验。** 每两个相邻位置的水平间距都相同，符合匀速运动。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gridLaunchExplanation teaches finding the launch point from the middle image, without repeating the first part's method. */
const gridLaunchExplanation = t(
  `Once $\\Delta y = gT^2$ has given the interval $T$, the middle image tells where the fall began. In uniformly accelerated motion the speed at the middle moment equals the average speed over the whole interval, so the vertical speed at $B$ is

$$v_{By} = \\frac{y_{AC}}{2T}.$$

The ball started its fall from rest vertically, so it had already dropped $h_B = \\frac{v_{By}^2}{2g}$ when it reached $B$. Taking away the drop $y_{AB}$ from $A$ to $B$ leaves how far above $A$ it was launched.

> **Watch out.** $\\frac{y_{AB}}{T}$ is the average speed between $A$ and $B$, the speed half an interval **before** $B$, not at $B$.`,
  `由 $\\Delta y = gT^2$ 求出时间间隔 $T$ 后，中间位置就能告诉我们小球从哪里开始下落。匀变速运动中，中间时刻的速度等于整段的平均速度，所以 $B$ 点的竖直分速度为

$$v_{By} = \\frac{y_{AC}}{2T}.$$

竖直方向小球从静止开始下落，到 $B$ 时已下落 $h_B = \\frac{v_{By}^2}{2g}$。减去 $A$ 到 $B$ 的下落高度 $y_{AB}$，就得到抛出点在 $A$ 上方多高。

> **注意。** $\\frac{y_{AB}}{T}$ 是 $A$、$B$ 之间的平均速度，即 $B$ **之前**半个间隔时刻的速度，不是 $B$ 点的速度。`,
);

const gridHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The vertical speed at the middle image and where the launch was", "中间位置的竖直分速度与抛出点的位置"),
  explanation: gridLaunchExplanation,
  generate(rng) {
    const [L, a, b] = rng.cycle(gridCases);
    const across = rng.pick([2, 3, 4]);
    const l = n(L).div(n(100));
    const T = sci(Math.sqrt(((b - a) * l.toNumber()) / 10));
    const vBy = n(a + b)
      .mul(l)
      .div(n(2).mul(T));
    const above = vBy.pow(2).div(n(20)).sub(n(a).mul(l)).mul(n(100));
    return multistep({ prompt: gridScene(L, a, b, across) }, [
      part(
        quantityProblem({
          prompt: t("What is the ball's vertical speed at $B$?", "小球在 $B$ 点的竖直分速度是多大？"),
          answer: vBy,
          unit: "m/s",
          mistakes: [
            {
              value: n(a).mul(l).div(T),
              why: t(
                "Use the average over the two intervals either side of $B$: $\\frac{y_{AC}}{2T}$.",
                "要用 $B$ 两侧两段的平均速度：$\\frac{y_{AC}}{2T}$。",
              ),
            },
          ],
          solution: t(
            `The interval is $T = \\sqrt{\\frac{\\Delta y}{g}} = ${show(T)}\\ \\mathrm{s}$. In uniformly accelerated motion, the speed at the middle moment equals the average over $AC$:

$$v_{By} = \\frac{y_{AC}}{2T} = \\frac{${a + b}\\times${show(l)}}{2\\times${show(T)}} ${approx(vBy)} ${qty(vBy, "m/s")}.$$

**Check.** $v_{By} = gt_B$ is positive and gives the ball $t_B = ${show(vBy.div(n(10)))}\\ \\mathrm{s}$ of fall before $B$, more than $T$ if $A$ is not the launch point. ✓`,
            `时间间隔 $T = \\sqrt{\\frac{\\Delta y}{g}} = ${show(T)}\\ \\mathrm{s}$。匀变速运动中，中间时刻的速度等于 $AC$ 段的平均速度：

$$v_{By} = \\frac{y_{AC}}{2T} = \\frac{${a + b}\\times${show(l)}}{2\\times${show(T)}} ${approx(vBy)} ${qty(vBy, "m/s")}.$$

**检验。** 由 $v_{By} = gt_B$，到 $B$ 时小球已下落 $t_B = ${show(vBy.div(n(10)))}\\ \\mathrm{s}$；若 $A$ 不是抛出点，它大于 $T$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "How far above $A$ was the ball launched? (Give 0 if $A$ is the launch point.)",
            "抛出点在 $A$ 点上方多高处？（若 $A$ 就是抛出点，填 0。）",
          ),
          answer: above,
          unit: "cm",
          mistakes: [
            {
              value: vBy.pow(2).div(n(20)).mul(n(100)),
              why: t("That is the drop to $B$; take away the drop from $A$ to $B$.", "那是到 $B$ 的下落高度；还要减去 $A$ 到 $B$ 的高度。"),
            },
          ],
          solution: t(
            `From the launch, the ball has fallen $h_B = \\frac{v_{By}^2}{2g} = \\frac{${show(vBy)}^2}{20} = ${show(vBy.pow(2).div(n(20)))}\\ \\mathrm{m}$ by $B$. $A$ is $${a}$ squares, $${show(n(a).mul(l))}\\ \\mathrm{m}$, above $B$, so the launch is

$$h_B - y_{AB} = ${show(vBy.pow(2).div(n(20)))} - ${show(n(a).mul(l))} ${approx(above.div(n(100)))} ${show(above.div(n(100)))}\\ \\mathrm{m} = ${qty(above, "cm")}$$

above $A$.

**Check.** It is $0$ exactly when the drops are in the ratio $1 : 3$: here they are $${a} : ${b}$. ✓`,
            `从抛出点到 $B$，小球下落 $h_B = \\frac{v_{By}^2}{2g} = \\frac{${show(vBy)}^2}{20} = ${show(vBy.pow(2).div(n(20)))}\\ \\mathrm{m}$。$A$ 比 $B$ 高 ${a} 格，即 $${show(n(a).mul(l))}\\ \\mathrm{m}$，所以抛出点在 $A$ 上方

$$h_B - y_{AB} = ${show(vBy.pow(2).div(n(20)))} - ${show(n(a).mul(l))} ${approx(above.div(n(100)))} ${show(above.div(n(100)))}\\ \\mathrm{m} = ${qty(above, "cm")}.$$

**检验。** 只有竖直间距之比为 $1 : 3$ 时结果才为 $0$：这里是 $${a} : ${b}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabProjectileMotion asks a stroboscopic photograph of a horizontal launch on a grid. */
export const gaokaoLabProjectileMotion = examTopic(
  "gaokao-lab-projectile-motion",
  t("Gaokao Experiment: Projectile Motion on a Grid", "高考实验：研究平抛运动"),
  t(
    "Exam questions on a stroboscopic photograph of a horizontal launch on a grid: the flash interval, the launch speed, the vertical speed at the middle image and where the launch was.",
    "平抛运动频闪照片的高考题：闪光间隔、初速度、中间位置的竖直分速度和抛出点的位置。",
  ),
  "mechanics",
  ["horizontal-launch", "ratios-in-uniform-acceleration"],
  [],
  t(
    "Equal horizontal steps mean equal times; the vertical steps then give the time by $\\Delta y = gT^2$: the papers' photographs test both.",
    "水平间距相等说明时间相等；再由竖直间距用 $\\Delta y = gT^2$ 求时间：高考的照片题考查这两点。",
  ),
  [gridKp, gridHarderKp],
);

// Conservation of momentum with two balls

const momentumCases = [
  [2, 1, "44.80", "17.92", "52.95"],
  [3, 1, "40.00", "23.00", "50.23"],
  [4, 1, "50.00", "31.00", "74.86"],
  [3, 2, "45.00", "12.60", "47.87"],
  [5, 2, "42.00", "21.00", "51.71"],
  [2, 1, "36.00", "13.20", "44.92"],
  [4, 3, "49.00", "10.15", "51.02"],
  [3, 1, "48.00", "28.80", "56.74"],
  [5, 3, "40.00", "13.00", "44.33"],
  [5, 1, "30.00", "20.25", "48.02"],
  [2, 1, "60.00", "26.00", "66.98"],
  [7, 3, "50.00", "21.50", "65.50"],
] as const;

const momentumExplanation = t(
  `Ball 1 rolls down a slope and leaves the end of a horizontal track, landing at $P$; then it strikes ball 2 resting at the track's end, and they land at $M$ and $N$. Every ball falls the **same height**, so the times of flight are equal, and each horizontal distance is in proportion to the launch speed. Momentum conservation, $m_1v_1 = m_1v_1' + m_2v_2'$, becomes

$$m_1\\cdot OP = m_1\\cdot OM + m_2\\cdot ON.$$

If the collision is also elastic, $m_1\\cdot OP^2 = m_1\\cdot OM^2 + m_2\\cdot ON^2$, which together give $OP + OM = ON$.

> **Watch out.** Ball 1 must be heavier than ball 2, $m_1 > m_2$, or it would bounce back up the track.`,
  `入射小球 1 从斜槽滚下，离开水平槽末端后落在 $P$ 点；再让它与静止在槽末端的小球 2 相碰，两球分别落在 $M$ 点和 $N$ 点。各球下落的**高度相同**，飞行时间相等，水平距离与抛出速度成正比。动量守恒 $m_1v_1 = m_1v_1' + m_2v_2'$ 就变成

$$m_1\\cdot OP = m_1\\cdot OM + m_2\\cdot ON.$$

若碰撞还是弹性碰撞，则 $m_1\\cdot OP^2 = m_1\\cdot OM^2 + m_2\\cdot ON^2$，两式联立得 $OP + OM = ON$。

> **注意。** 入射球的质量必须大于被碰球，$m_1 > m_2$，否则入射球会反弹回去。`,
);

const momentumKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Checking conservation from the landing points", "由落点验证动量守恒"),
  explanation: momentumExplanation,
  generate(rng) {
    const [m1, m2, OP, OM] = rng.cycle(momentumCases);
    const ON = n(m1)
      .mul(n(OP).sub(n(OM)))
      .div(n(m2));
    const before = n(m1).mul(n(OP));
    return multistep(
      {
        prompt: t(
          `In the experiment of momentum conservation with two balls launched from the end of a horizontal track, the masses are in the ratio $m_1 : m_2 = ${m1} : ${m2}$. Ball 1 alone lands $OP = ${qty(OP, "cm")}$ from $O$, the point below the track's end; after the collision ball 1 lands at $OM = ${qty(OM, "cm")}$.`,
          `用两球在水平槽末端碰撞验证动量守恒的实验中，两球质量之比 $m_1 : m_2 = ${m1} : ${m2}$。入射球 1 单独滚下时落点距槽口正下方 $O$ 点 $OP = ${qty(OP, "cm")}$；碰撞后球 1 落在 $OM = ${qty(OM, "cm")}$ 处。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "Why can the horizontal distances stand for the speeds? What is the ratio of ball 1's speed after the collision to its speed before?",
              "水平距离可以代表速度。碰撞后球 1 的速度与碰撞前的速度之比是多少？",
            ),
            answer: n(OM).div(n(OP)),
            unit: "",
            mistakes: [{ value: n(OP).div(n(OM)), why: t("After over before: $\\frac{OM}{OP}$.", "碰后比碰前：$\\frac{OM}{OP}$。") }],
            solution: t(
              `Every ball falls the same height from the track, so all take the same time $t$, and each distance is speed times $t$. The ratio of speeds is the ratio of distances:

$$\\frac{v_1'}{v_1} = \\frac{OM}{OP} = \\frac{${OM}}{${OP}} ${approx(n(OM).div(n(OP)))} ${show(n(OM).div(n(OP)))}.$$

**Check.** It is less than 1: ball 1 slows down in the collision, as it must. ✓`,
              `各球从槽口下落的高度相同，飞行时间 $t$ 相同，水平距离等于速度乘 $t$。速度之比等于距离之比：

$$\\frac{v_1'}{v_1} = \\frac{OM}{OP} = \\frac{${OM}}{${OP}} ${approx(n(OM).div(n(OP)))} ${show(n(OM).div(n(OP)))}.$$

**检验。** 比值小于 1：碰撞后球 1 变慢，符合实际。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("If momentum is conserved, how far from $O$ should ball 2 land?", "若动量守恒，球 2 的落点 $N$ 距 $O$ 点应为多远？"),
            answer: ON,
            unit: "cm",
            mistakes: [
              {
                value: n(OP).sub(n(OM)),
                why: t("The masses differ: $m_2\\cdot ON = m_1(OP - OM)$.", "两球质量不同：$m_2\\cdot ON = m_1(OP - OM)$。"),
              },
            ],
            solution: t(
              `Conservation in distances reads $m_1\\cdot OP = m_1\\cdot OM + m_2\\cdot ON$:

$$ON = \\frac{m_1(OP - OM)}{m_2} = \\frac{${m1}\\times(${OP} - ${OM})}{${m2}} ${approx(ON)} ${qty(ON, "cm")}.$$

**Check.** $m_1\\cdot OM + m_2\\cdot ON = ${show(n(m1).mul(n(OM)))} + ${show(n(m2).mul(ON))} = ${show(before)} = m_1\\cdot OP$, in units of mass ratio times centimetres. ✓`,
              `用距离表示的动量守恒式为 $m_1\\cdot OP = m_1\\cdot OM + m_2\\cdot ON$：

$$ON = \\frac{m_1(OP - OM)}{m_2} = \\frac{${m1}\\times(${OP} - ${OM})}{${m2}} ${approx(ON)} ${qty(ON, "cm")}.$$

**检验。** $m_1\\cdot OM + m_2\\cdot ON = ${show(n(m1).mul(n(OM)))} + ${show(n(m2).mul(ON))} = ${show(before)} = m_1\\cdot OP$（以质量比乘厘米为单位）。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const momentumHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The relative difference, and whether the collision was elastic", "相对误差与是否为弹性碰撞"),
  explanation: momentumExplanation,
  generate(rng) {
    const [m1, m2, OP, OM, ON] = rng.cycle(momentumCases);
    const before = n(m1).mul(n(OP));
    const after = n(m1)
      .mul(n(OM))
      .add(n(m2).mul(n(ON)));
    const diff = before.sub(after).abs().div(before).mul(n(100));
    const keBefore = n(m1).mul(n(OP).pow(2));
    const keAfter = n(m1)
      .mul(n(OM).pow(2))
      .add(n(m2).mul(n(ON).pow(2)));
    const keRatio = keAfter.div(keBefore);
    return multistep(
      {
        prompt: t(
          `In the experiment of momentum conservation with two balls launched from the end of a horizontal track, the masses are in the ratio $m_1 : m_2 = ${m1} : ${m2}$. The mean landing points measured from $O$ are $OP = ${qty(OP, "cm")}$ for ball 1 alone, and $OM = ${qty(OM, "cm")}$ and $ON = ${qty(ON, "cm")}$ for balls 1 and 2 after the collision.`,
          `用两球在水平槽末端碰撞验证动量守恒的实验中，两球质量之比 $m_1 : m_2 = ${m1} : ${m2}$。测得各平均落点到 $O$ 点的距离：球 1 单独滚下时 $OP = ${qty(OP, "cm")}$，碰撞后球 1、球 2 分别为 $OM = ${qty(OM, "cm")}$、$ON = ${qty(ON, "cm")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "By what percentage does the total momentum after the collision differ from that before?",
              "碰撞后的总动量与碰撞前相差百分之几？",
            ),
            answer: diff,
            unit: "%",
            mistakes: [
              {
                value: before
                  .sub(
                    n(m1)
                      .mul(n(OM))
                      .add(n(m1).mul(n(ON))),
                  )
                  .abs()
                  .div(before)
                  .mul(n(100)),
                why: t("Weigh ball 2's distance by its own mass, $m_2$.", "球 2 的距离要乘它自己的质量 $m_2$。"),
              },
            ],
            solution: t(
              `In units of the mass ratio times centimetres, before: $m_1\\cdot OP = ${show(before)}$; after: $m_1\\cdot OM + m_2\\cdot ON = ${show(n(m1).mul(n(OM)))} + ${show(n(m2).mul(n(ON)))} = ${show(after)}$. The relative difference is

$$\\frac{|${show(before)} - ${show(after)}|}{${show(before)}}\\times100\\% ${approx(diff)} ${qty(diff, "%")}.$$

**Check.** A difference of a few per cent or less lies within the experiment's error: momentum is conserved. ✓`,
              `以质量比乘厘米为单位，碰前 $m_1\\cdot OP = ${show(before)}$，碰后 $m_1\\cdot OM + m_2\\cdot ON = ${show(n(m1).mul(n(OM)))} + ${show(n(m2).mul(n(ON)))} = ${show(after)}$。相对差为

$$\\frac{|${show(before)} - ${show(after)}|}{${show(before)}}\\times100\\% ${approx(diff)} ${qty(diff, "%")}.$$

**检验。** 几个百分点以内的差别在实验误差范围内：动量守恒。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What fraction of the kinetic energy remains after the collision? (Use $m\\cdot OP^2$ for kinetic energy.)",
              "碰撞后的动能是碰撞前的几分之几？（用 $m\\cdot OP^2$ 表示动能。）",
            ),
            answer: keRatio,
            unit: "",
            mistakes: [
              {
                value: after.div(before),
                why: t("That is the momentum ratio; square the distances for kinetic energy.", "那是动量之比；求动能要把距离平方。"),
              },
            ],
            solution: t(
              `Kinetic energy goes as $mv^2$, so as $m\\cdot OP^2$: before, $${m1}\\times${OP}^2 = ${show(keBefore)}$; after, $${m1}\\times${OM}^2 + ${m2}\\times${ON}^2 = ${show(keAfter)}$:

$$\\frac{E_k'}{E_k} = \\frac{${show(keAfter)}}{${show(keBefore)}} ${approx(keRatio)} ${show(keRatio)}.$$

**Check.** A ratio near 1 means an elastic collision, and then $OP + OM = ${show(n(OP).add(n(OM)))}\\ \\mathrm{cm}$ should be near $ON = ${ON}\\ \\mathrm{cm}$. ✓`,
              `动能与 $mv^2$ 成正比，也就与 $m\\cdot OP^2$ 成正比：碰前 $${m1}\\times${OP}^2 = ${show(keBefore)}$，碰后 $${m1}\\times${OM}^2 + ${m2}\\times${ON}^2 = ${show(keAfter)}$：

$$\\frac{E_k'}{E_k} = \\frac{${show(keAfter)}}{${show(keBefore)}} ${approx(keRatio)} ${show(keRatio)}.$$

**检验。** 比值接近 1 说明是弹性碰撞，这时 $OP + OM = ${show(n(OP).add(n(OM)))}\\ \\mathrm{cm}$ 应接近 $ON = ${ON}\\ \\mathrm{cm}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabMomentumConservation asks the experiment of momentum conservation with balls launched from a track. */
export const gaokaoLabMomentumConservation = examTopic(
  "gaokao-lab-momentum-conservation",
  t("Gaokao Experiment: Conservation of Momentum", "高考实验：验证动量守恒定律"),
  t(
    "Exam questions on the experiment with two balls launched from a horizontal track: speeds from landing distances, the predicted landing point, the relative difference and the kinetic energy kept.",
    "两球在水平槽末端碰撞验证动量守恒的高考题：用落点距离代表速度、预测落点、相对误差和保留的动能。",
  ),
  "mechanics",
  ["elastic-and-inelastic-collisions", "horizontal-launch"],
  ["conservation-of-momentum"],
  t(
    "Equal falls turn speeds into distances, so a ruler checks momentum: the papers ask the equation in distances and what the data say.",
    "下落高度相同，速度就变成了距离，用刻度尺就能验证动量守恒：高考考查用距离表示的守恒式和数据结论。",
  ),
  [momentumKp, momentumHarderKp],
);

// Converting a galvanometer

const meterCases = [
  [100, 1, 3, "0.6"],
  [200, 1, 3, "0.6"],
  [100, 2, 15, "3"],
  [50, 2, 3, "0.6"],
  [500, "0.5", 3, "0.5"],
  [100, 3, 15, "0.6"],
  [200, 2, 10, "1"],
  [120, 1, 3, "0.6"],
  [30, 10, 15, "3"],
  [1000, "0.1", 3, "0.1"],
  [100, 5, 15, "3"],
  [400, "0.5", 5, "1"],
] as const;

const meterExplanation = t(
  `A galvanometer of resistance $R_g$ reads full scale at a small current $I_g$, when the voltage across it is $U_g = I_gR_g$.

- To make a **voltmeter** of range $U$, put a large resistor **in series**, to take the rest of the voltage at the current $I_g$: $R = \\frac{U}{I_g} - R_g$.
- To make an **ammeter** of range $I$, put a small resistor **in parallel**, a shunt, to carry the rest of the current at the voltage $U_g$: $R = \\frac{I_gR_g}{I - I_g}$.

> **Watch out.** At full scale the galvanometer itself still carries only $I_g$ and has only $I_gR_g$ across it: the added resistor takes the rest.`,
  `内阻为 $R_g$ 的表头在很小的电流 $I_g$ 下满偏，此时它两端的电压 $U_g = I_gR_g$。

- 改装成量程为 $U$ 的**电压表**，要**串联**一个大电阻，在电流为 $I_g$ 时分担其余电压：$R = \\frac{U}{I_g} - R_g$。
- 改装成量程为 $I$ 的**电流表**，要**并联**一个小电阻（分流电阻），在电压为 $U_g$ 时分担其余电流：$R = \\frac{I_gR_g}{I - I_g}$。

> **注意。** 满偏时表头本身仍只通过 $I_g$、两端只有 $I_gR_g$：其余部分由所加电阻承担。`,
);

const meterScene = (Rg: number, Ig: number | string): Text =>
  t(
    `A galvanometer has resistance $R_g = ${qty(Rg, "Ω")}$ and reads full scale at $I_g = ${qty(Ig, "mA")}$.`,
    `一个表头的内阻 $R_g = ${qty(Rg, "Ω")}$，满偏电流 $I_g = ${qty(Ig, "mA")}$。`,
  );

const meterKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The resistor for a voltmeter of a given range", "改装成电压表所需的电阻"),
  explanation: meterExplanation,
  generate(rng) {
    const [Rg, Ig, U] = rng.cycle(meterCases);
    const ig = n(Ig).div(n(1000));
    const Ug = ig.mul(n(Rg));
    const R = n(U).div(ig).sub(n(Rg));
    return multistep({ prompt: meterScene(Rg, Ig) }, [
      part(
        quantityProblem({
          prompt: t("What voltage is across the galvanometer at full scale?", "表头满偏时两端的电压是多少？"),
          answer: Ug,
          unit: "V",
          mistakes: [{ value: n(Ig).mul(n(Rg)), why: t("Change milliamperes to amperes.", "毫安要换算成安。") }],
          solution: t(
            `At full scale the current is $I_g = ${show(ig)}\\ \\mathrm{A}$, so by Ohm's law

$$U_g = I_gR_g = ${show(ig)}\\times${Rg} ${approx(Ug)} ${qty(Ug, "V")}.$$

**Check.** A galvanometer's full-scale voltage is small, well under a volt. ✓`,
            `满偏电流 $I_g = ${show(ig)}\\ \\mathrm{A}$，由欧姆定律

$$U_g = I_gR_g = ${show(ig)}\\times${Rg} ${approx(Ug)} ${qty(Ug, "V")}.$$

**检验。** 表头的满偏电压很小，远小于一伏。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `What resistor, in series, makes it a voltmeter of range $${qty(U, "V")}$?`,
            `要把它改装成量程为 $${qty(U, "V")}$ 的电压表，需要串联多大的电阻？`,
          ),
          answer: R,
          unit: "Ω",
          mistakes: [
            {
              value: n(U).div(ig),
              why: t("That is the whole meter's resistance; take away $R_g$.", "那是整个电压表的内阻；还要减去 $R_g$。"),
            },
          ],
          solution: t(
            `At full scale the current through both is $I_g$, and together they take $${U}\\ \\mathrm{V}$:

$$R = \\frac{U}{I_g} - R_g = \\frac{${U}}{${show(ig)}} - ${Rg} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** The resistor takes $I_gR = ${show(ig.mul(R))}\\ \\mathrm{V}$, and with $U_g = ${show(Ug)}\\ \\mathrm{V}$ that makes $${U}\\ \\mathrm{V}$. ✓`,
            `满偏时两者中的电流都是 $I_g$，共承担 $${U}\\ \\mathrm{V}$：

$$R = \\frac{U}{I_g} - R_g = \\frac{${U}}{${show(ig)}} - ${Rg} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** 电阻分得 $I_gR = ${show(ig.mul(R))}\\ \\mathrm{V}$，加上 $U_g = ${show(Ug)}\\ \\mathrm{V}$，正好 $${U}\\ \\mathrm{V}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const meterHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The shunt for an ammeter, and the ammeter's resistance", "改装成电流表的分流电阻与电流表的内阻"),
  explanation: meterExplanation,
  generate(rng) {
    const [Rg, Ig, , I] = rng.cycle(meterCases);
    const ig = n(Ig).div(n(1000));
    const Ug = ig.mul(n(Rg));
    const shunt = Ug.div(n(I).sub(ig));
    const RA = Ug.div(n(I));
    return multistep({ prompt: meterScene(Rg, Ig) }, [
      part(
        quantityProblem({
          prompt: t(
            `What resistor, in parallel, makes it an ammeter of range $${qty(I, "A")}$?`,
            `要把它改装成量程为 $${qty(I, "A")}$ 的电流表，需要并联多大的电阻？`,
          ),
          answer: shunt,
          unit: "Ω",
          mistakes: [
            { value: Ug.div(n(I)), why: t("The shunt carries $I - I_g$, not all of $I$.", "分流电阻通过的是 $I - I_g$，不是全部的 $I$。") },
            {
              value: n(Rg).mul(n(I).sub(ig)).div(ig),
              why: t(
                "The shunt carries the larger current, so it is the smaller resistance: $R = \\frac{I_gR_g}{I - I_g}$, not the ratio turned over.",
                "分流电阻通过的电流较大，所以它的电阻较小：$R = \\frac{I_gR_g}{I - I_g}$，不能把比值颠倒。",
              ),
            },
            {
              value: n(Rg),
              why: t(
                "A shunt equal to $R_g$ would only double the range; it must be much smaller to carry most of the current.",
                "与 $R_g$ 相等的分流电阻只能使量程加倍；它必须小得多，才能分走大部分电流。",
              ),
            },
          ],
          solution: t(
            `At full scale the galvanometer has $U_g = I_gR_g = ${show(Ug)}\\ \\mathrm{V}$ across it and carries $I_g$; the shunt, beside it, has the same voltage and carries the rest, $I - I_g = ${show(n(I).sub(ig))}\\ \\mathrm{A}$:

$$R = \\frac{I_gR_g}{I - I_g} = \\frac{${show(Ug)}}{${show(n(I).sub(ig))}} ${approx(shunt)} ${qty(shunt, "Ω")}.$$

**Check.** The shunt is much smaller than $R_g = ${Rg}\\ \\mathrm{Ω}$, so it takes most of the current. ✓`,
            `满偏时表头两端电压 $U_g = I_gR_g = ${show(Ug)}\\ \\mathrm{V}$，电流为 $I_g$；与它并联的分流电阻电压相同，通过其余电流 $I - I_g = ${show(n(I).sub(ig))}\\ \\mathrm{A}$：

$$R = \\frac{I_gR_g}{I - I_g} = \\frac{${show(Ug)}}{${show(n(I).sub(ig))}} ${approx(shunt)} ${qty(shunt, "Ω")}.$$

**检验。** 分流电阻远小于 $R_g = ${Rg}\\ \\mathrm{Ω}$，所以大部分电流从它通过。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the resistance of the finished ammeter?", "改装后电流表的内阻是多少？"),
          answer: RA,
          unit: "Ω",
          mistakes: [
            {
              value: n(Rg),
              why: t(
                "The shunt is in parallel with the galvanometer: the meter's resistance is less than either.",
                "分流电阻与表头并联：电表内阻比两者都小。",
              ),
            },
          ],
          solution: t(
            `At full scale the meter carries $${I}\\ \\mathrm{A}$ with $${show(Ug)}\\ \\mathrm{V}$ across it:

$$R_A = \\frac{U_g}{I} = \\frac{${show(Ug)}}{${I}} ${approx(RA)} ${qty(RA, "Ω")}.$$

**Check.** In parallel, $\\frac{R_gR}{R_g + R} = \\frac{${Rg}\\times${show(shunt)}}{${Rg} + ${show(shunt)}} ${approx(RA)} ${show(RA)}\\ \\mathrm{Ω}$. ✓`,
            `满偏时电表通过 $${I}\\ \\mathrm{A}$，两端电压为 $${show(Ug)}\\ \\mathrm{V}$：

$$R_A = \\frac{U_g}{I} = \\frac{${show(Ug)}}{${I}} ${approx(RA)} ${qty(RA, "Ω")}.$$

**检验。** 并联电阻 $\\frac{R_gR}{R_g + R} = \\frac{${Rg}\\times${show(shunt)}}{${Rg} + ${show(shunt)}} ${approx(RA)} ${show(RA)}\\ \\mathrm{Ω}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabConvertingAGalvanometer asks the conversion of a galvanometer into a voltmeter or an ammeter. */
export const gaokaoLabConvertingAGalvanometer = examTopic(
  "gaokao-lab-converting-a-galvanometer",
  t("Gaokao Experiment: Converting a Galvanometer", "高考实验：电表的改装"),
  t(
    "Exam questions on converting a galvanometer: its full-scale voltage, the series resistor for a voltmeter, the shunt for an ammeter and the finished meter's resistance.",
    "电表改装的高考题：表头的满偏电压、改装成电压表的串联电阻、改装成电流表的分流电阻和改装后电表的内阻。",
  ),
  "electricity-and-magnetism",
  ["ammeters-and-voltmeters"],
  [],
  t(
    "Series for volts, parallel for amperes: the papers give a galvanometer and ask the resistor for each meter.",
    "串联分压改电压表，并联分流改电流表：高考给出表头，考查每种电表所需的电阻。",
  ),
  [meterKp, meterHarderKp],
);

// The size of a molecule by an oil film

const oilCases = [
  [500, 50, 120, 1],
  [1000, 100, 110, 1],
  [500, 80, 125, 1],
  [400, 100, 125, 1],
  [1000, 50, 100, 1],
  [250, 80, 125, 2],
  [500, 100, 100, 1],
  [2000, 50, 125, 1],
  [1000, 80, 125, 1],
  [500, 40, 125, 2],
  [600, 75, 111, 1],
  [800, 50, 100, 1],
] as const;

const oilExplanation = t(
  `A drop of oleic acid dissolved in alcohol spreads on water into a film **one molecule thick**. Count the film's area $S$ on a grid (squares more than half covered count as one, smaller ones are dropped), find the volume $V$ of pure oleic acid in one drop, and the molecule's diameter is

$$d = \\frac{V}{S}.$$

The volume of pure acid in a drop is the drop's volume times the concentration: if $N$ drops make $1\\ \\mathrm{mL}$ and the solution is $1\\ \\mathrm{mL}$ of acid in $k\\ \\mathrm{mL}$, then $V = \\frac{1}{Nk}\\ \\mathrm{mL}$.

> **Watch out.** Use the volume of pure oleic acid, not of the drop of solution, and work in metres: $1\\ \\mathrm{mL} = 10^{-6}\\ \\mathrm{m^3}$.`,
  `把一滴油酸酒精溶液滴在水面上，油酸会散开形成**单分子油膜**。在坐标纸上数出油膜的面积 $S$（多于半格的算一格，不足半格的舍去），求出一滴溶液中纯油酸的体积 $V$，分子直径为

$$d = \\frac{V}{S}.$$

一滴溶液中纯油酸的体积等于一滴的体积乘浓度：若 $N$ 滴溶液为 $1\\ \\mathrm{mL}$，溶液是每 $k\\ \\mathrm{mL}$ 中含 $1\\ \\mathrm{mL}$ 油酸，则 $V = \\frac{1}{Nk}\\ \\mathrm{mL}$。

> **注意。** 要用纯油酸的体积，不是一滴溶液的体积，并且要统一用米：$1\\ \\mathrm{mL} = 10^{-6}\\ \\mathrm{m^3}$。`,
);

const oilScene = (k: number, N: number, squares: number, side: number): Text =>
  t(
    `In estimating the size of a molecule by an oil film, $1\\ \\mathrm{mL}$ of oleic acid is dissolved in alcohol to make $${k}\\ \\mathrm{mL}$ of solution, and $${N}$ drops of the solution make $1\\ \\mathrm{mL}$. One drop spreads on water, and its outline on a grid of $${side}\\ \\mathrm{cm}$ squares covers $${squares}$ squares.`,
    `用油膜法估测分子大小的实验中，将 $1\\ \\mathrm{mL}$ 油酸溶于酒精，制成 $${k}\\ \\mathrm{mL}$ 的油酸酒精溶液，$${N}$ 滴溶液的体积为 $1\\ \\mathrm{mL}$。把一滴溶液滴在水面上，油膜轮廓在边长为 $${side}\\ \\mathrm{cm}$ 的方格纸上共占 $${squares}$ 格。`,
  );

const oilKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Pure oleic acid in a drop, and the film's area", "一滴中纯油酸的体积与油膜面积"),
  explanation: oilExplanation,
  generate(rng) {
    const [k, N, squares, side] = rng.cycle(oilCases);
    const V = n(1).div(n(N * k));
    const S = n(squares * side * side);
    return multistep({ prompt: oilScene(k, N, squares, side) }, [
      part(
        quantityProblem({
          prompt: t("What volume of pure oleic acid is in one drop?", "一滴溶液中纯油酸的体积是多少？"),
          answer: V,
          unit: "mL",
          mistakes: [
            {
              value: n(1).div(n(N)),
              why: t(
                `That is the drop of solution; multiply by the concentration $\\frac{1}{${k}}$.`,
                `那是一滴溶液的体积；还要乘浓度 $\\frac{1}{${k}}$。`,
              ),
            },
          ],
          solution: t(
            `One drop of solution is $\\frac{1}{${N}}\\ \\mathrm{mL}$, of which the fraction $\\frac{1}{${k}}$ is oleic acid:

$$V = \\frac{1}{${N}}\\times\\frac{1}{${k}}\\ \\mathrm{mL} ${approx(V)} ${qty(V, "mL")}.$$

**Check.** $${N * k}$ such drops of pure acid would make the original $1\\ \\mathrm{mL}$. ✓`,
            `一滴溶液为 $\\frac{1}{${N}}\\ \\mathrm{mL}$，其中油酸占 $\\frac{1}{${k}}$：

$$V = \\frac{1}{${N}}\\times\\frac{1}{${k}}\\ \\mathrm{mL} ${approx(V)} ${qty(V, "mL")}.$$

**检验。** $${N * k}$ 份这样的纯油酸合起来正好是原来的 $1\\ \\mathrm{mL}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the area of the film?", "油膜的面积是多少？"),
          answer: S,
          unit: "cm^2",
          mistakes: [{ value: n(squares * side), why: t("Each square's area is the side squared.", "每格的面积是边长的平方。") }],
          solution: t(
            `Each square has area $${side}^2 = ${side * side}\\ \\mathrm{cm^2}$, and the film covers $${squares}$ of them:

$$S = ${squares}\\times${side * side}\\ \\mathrm{cm^2} ${approx(S)} ${qty(S, "cm^2")}.$$

**Check.** In square metres this is $${show(S.div(n(10000)))}\\ \\mathrm{m^2}$, the size of a small plate, as such films are. ✓`,
            `每格面积 $${side}^2 = ${side * side}\\ \\mathrm{cm^2}$，油膜占 $${squares}$ 格：

$$S = ${squares}\\times${side * side}\\ \\mathrm{cm^2} ${approx(S)} ${qty(S, "cm^2")}.$$

**检验。** 换算成平方米是 $${show(S.div(n(10000)))}\\ \\mathrm{m^2}$，大约一个小盘子的大小，符合实际。✓`,
          ),
        }),
      ),
    ]);
  },
};

const oilHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The diameter of a molecule", "分子的直径"),
  explanation: oilExplanation,
  generate(rng) {
    const [k, N, squares, side] = rng.cycle(oilCases);
    const Vm3 = n(1)
      .div(n(N * k))
      .div(n(1000000));
    const Sm2 = n(squares * side * side).div(n(10000));
    const d = Vm3.div(Sm2);
    const dnm = d.mul(n(1000000000));
    return multistep({ prompt: oilScene(k, N, squares, side) }, [
      part(
        quantityProblem({
          prompt: t("Estimate the diameter of an oleic acid molecule, in nanometres.", "估算油酸分子的直径（以纳米为单位）。"),
          answer: dnm,
          unit: "nm",
          mistakes: [
            {
              value: n(1).div(n(N)).div(n(1000000)).div(Sm2).mul(n(1000000000)),
              why: t("Use the volume of pure oleic acid, not of the drop of solution.", "要用纯油酸的体积，不是一滴溶液的体积。"),
            },
          ],
          solution: t(
            `The pure acid in one drop is $V = \\frac{1}{${N * k}}\\ \\mathrm{mL} = ${show(Vm3)}\\ \\mathrm{m^3}$, and the film covers $S = ${squares * side * side}\\ \\mathrm{cm^2} = ${show(Sm2)}\\ \\mathrm{m^2}$. A film one molecule thick has

$$d = \\frac{V}{S} = \\frac{${show(Vm3)}}{${show(Sm2)}}\\ \\mathrm{m} ${approx(dnm)} ${qty(dnm, "nm")}.$$

**Check.** Molecules are of the order of $10^{-10}$ to $10^{-9}\\ \\mathrm{m}$: this is within that range. ✓`,
            `一滴中纯油酸体积 $V = \\frac{1}{${N * k}}\\ \\mathrm{mL} = ${show(Vm3)}\\ \\mathrm{m^3}$，油膜面积 $S = ${squares * side * side}\\ \\mathrm{cm^2} = ${show(Sm2)}\\ \\mathrm{m^2}$。单分子油膜的厚度

$$d = \\frac{V}{S} = \\frac{${show(Vm3)}}{${show(Sm2)}}\\ \\mathrm{m} ${approx(dnm)} ${qty(dnm, "nm")}.$$

**检验。** 分子大小的数量级为 $10^{-10}$ 到 $10^{-9}\\ \\mathrm{m}$：结果在此范围内。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "If the squares less than half covered had all been counted, adding 10% to the area, by what percentage would the estimate of the diameter change? (Give the size of the change.)",
            "如果把不足半格的也都算上，使面积增加 10%，直径的估算值会改变百分之几？（填改变的大小。）",
          ),
          answer: sci((1 - 1 / 1.1) * 100),
          unit: "%",
          mistakes: [
            {
              value: n(10),
              why: t(
                "$d = \\frac{V}{S}$: the diameter goes as $\\frac{1}{S}$, so it falls to $\\frac{1}{1.1}$ of itself.",
                "$d = \\frac{V}{S}$：直径与 $\\frac{1}{S}$ 成正比，变为原来的 $\\frac{1}{1.1}$。",
              ),
            },
          ],
          solution: t(
            `The diameter is in inverse proportion to the area. With the area $1.1$ times as large, the diameter becomes $\\frac{1}{1.1}$ of $${show(dnm)}\\ \\mathrm{nm}$, a fall of

$$\\left(1 - \\frac{1}{1.1}\\right)\\times100\\% ${approx(sci((1 - 1 / 1.1) * 100))} ${qty(sci((1 - 1 / 1.1) * 100), "%")}.$$

**Check.** Counting too many squares makes the area too large and so the diameter too small: the estimate falls. ✓`,
            `直径与面积成反比。面积变为原来的 $1.1$ 倍，直径变为 $${show(dnm)}\\ \\mathrm{nm}$ 的 $\\frac{1}{1.1}$，减小了

$$\\left(1 - \\frac{1}{1.1}\\right)\\times100\\% ${approx(sci((1 - 1 / 1.1) * 100))} ${qty(sci((1 - 1 / 1.1) * 100), "%")}.$$

**检验。** 多数格子使面积偏大，直径就偏小：估算值减小。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabOilFilm asks the estimate of a molecule's size by an oil film. */
export const gaokaoLabOilFilm = examTopic(
  "gaokao-lab-oil-film",
  t("Gaokao Experiment: The Size of a Molecule by an Oil Film", "高考实验：用油膜法估测分子的大小"),
  t(
    "Exam questions on the oil film experiment: the pure oleic acid in a drop, the film's area, the molecule's diameter and the effect of miscounting squares.",
    "油膜法的高考题：一滴中纯油酸的体积、油膜面积、分子直径以及数格误差的影响。",
  ),
  "thermal",
  ["molecular-kinetic-theory"],
  [],
  t(
    "A volume divided by an area gives a thickness, here one molecule: the papers test the dilution, the counting and the units.",
    "体积除以面积得到厚度，这里就是一个分子：高考考查稀释、数格和单位换算。",
  ),
  [oilKp, oilHarderKp],
);

// The refractive index of glass by pins

const pinCases = [
  ["6.00", "4.00"],
  ["6.00", "4.00"],
  ["4.50", "3.00"],
  ["7.50", "5.00"],
  ["6.30", "4.20"],
  ["4.80", "3.20"],
  ["6.00", "4.00"],
  ["5.40", "3.60"],
  ["6.60", "4.40"],
  ["3.90", "2.60"],
  ["5.70", "3.80"],
  ["6.90", "4.60"],
] as const;

const radii = ["8.00", "10.00", "7.50", "9.00"] as const;

const pinExplanation = t(
  `Pins mark the incident ray and the emergent ray through a rectangular glass block; joining the points where they meet the block gives the ray inside, and so the angles $i$ in air and $r$ in glass at the first face. To find the sines without a protractor, draw a **circle** about the point of incidence $O$ of radius $R$, cutting the incident ray at $A$ and the ray in the glass at $C$, and drop perpendiculars $AB$ and $CD$ to the normal:

$$\\sin i = \\frac{AB}{R}, \\quad \\sin r = \\frac{CD}{R}, \\quad n = \\frac{\\sin i}{\\sin r} = \\frac{AB}{CD}.$$

> **Watch out.** $n$ is the sine in **air** over the sine in **glass**: the larger perpendicular goes on top, since light bends towards the normal in glass.`,
  `用大头针确定射入和射出长方体玻璃砖的光线，连接它们与玻璃砖表面的交点得到砖内的光线，就得到第一个面上的入射角 $i$ 和折射角 $r$。不用量角器求正弦时，以入射点 $O$ 为圆心、$R$ 为半径作**圆**，与入射光线交于 $A$、与砖内光线交于 $C$，分别作法线的垂线 $AB$、$CD$：

$$\\sin i = \\frac{AB}{R}, \\quad \\sin r = \\frac{CD}{R}, \\quad n = \\frac{\\sin i}{\\sin r} = \\frac{AB}{CD}.$$

> **注意。** $n$ 是**空气**中角的正弦比**玻璃**中角的正弦：光进入玻璃时偏向法线，较长的垂线在分子上。`,
);

const pinScene = (AB: string, CD: string, R: string): Text =>
  t(
    `In measuring the refractive index of a glass block with pins, a circle of radius $${qty(R, "cm")}$ is drawn about the point of incidence. It cuts the incident ray at $A$ and the ray inside the glass at $C$; the perpendiculars from them to the normal are $AB = ${qty(AB, "cm")}$ and $CD = ${qty(CD, "cm")}$.`,
    `用插针法测玻璃砖的折射率，以入射点为圆心、$${qty(R, "cm")}$ 为半径作圆，与入射光线交于 $A$ 点、与砖内光线交于 $C$ 点，从这两点向法线作垂线，测得 $AB = ${qty(AB, "cm")}$，$CD = ${qty(CD, "cm")}$。`,
  );

const pinKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The refractive index from the circle", "用画圆法求折射率"),
  explanation: pinExplanation,
  generate(rng) {
    const [AB, CD] = rng.cycle(pinCases);
    const R = rng.pick(radii);
    const sinI = n(AB).div(n(R));
    const idx = n(AB).div(n(CD));
    return multistep({ prompt: pinScene(AB, CD, R) }, [
      part(
        quantityProblem({
          prompt: t("What is the sine of the angle of incidence?", "入射角的正弦值是多少？"),
          answer: sinI,
          unit: "",
          mistakes: [
            {
              value: n(CD).div(n(R)),
              why: t("$A$ is on the incident ray, in the air: use $AB$.", "$A$ 在空气中的入射光线上：要用 $AB$。"),
            },
          ],
          solution: t(
            `$OA$ is a radius and $AB$ is the side opposite the angle of incidence in the right triangle $OAB$:

$$\\sin i = \\frac{AB}{R} = \\frac{${AB}}{${R}} ${approx(sinI)} ${show(sinI)}.$$

**Check.** It is less than 1, as $AB$, a perpendicular, is shorter than the radius. ✓`,
            `$OA$ 是半径，$AB$ 是直角三角形 $OAB$ 中入射角的对边：

$$\\sin i = \\frac{AB}{R} = \\frac{${AB}}{${R}} ${approx(sinI)} ${show(sinI)}.$$

**检验。** 它小于 1，因为垂线 $AB$ 比半径短。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the refractive index of the glass?", "玻璃的折射率是多少？"),
          answer: idx,
          unit: "",
          mistakes: [
            {
              value: n(CD).div(n(AB)),
              why: t("The sine in air goes on top: $n = \\frac{AB}{CD}$.", "空气中的正弦在分子上：$n = \\frac{AB}{CD}$。"),
            },
          ],
          solution: t(
            `Both sines have the same radius below, so it cancels:

$$n = \\frac{\\sin i}{\\sin r} = \\frac{AB/R}{CD/R} = \\frac{AB}{CD} = \\frac{${AB}}{${CD}} ${approx(idx)} ${show(idx)}.$$

**Check.** Glass has refractive indices of about $1.5$, and this is one. ✓`,
            `两个正弦的分母是同一个半径，可以约去：

$$n = \\frac{\\sin i}{\\sin r} = \\frac{AB/R}{CD/R} = \\frac{AB}{CD} = \\frac{${AB}}{${CD}} ${approx(idx)} ${show(idx)}.$$

**检验。** 玻璃的折射率约为 $1.5$，结果与之相符。✓`,
          ),
        }),
      ),
    ]);
  },
};

const pinHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The critical angle and the speed of light in the glass", "临界角与光在玻璃中的速度"),
  explanation: pinExplanation,
  generate(rng) {
    const [AB, CD] = rng.cycle(pinCases);
    const R = rng.pick(radii);
    const idx = n(AB).div(n(CD));
    const sinC = n(CD).div(n(AB));
    const v = n(3).div(idx);
    return multistep({ prompt: pinScene(AB, CD, R) }, [
      part(
        quantityProblem({
          prompt: t("What is the sine of the critical angle of this glass?", "这种玻璃的临界角的正弦值是多少？"),
          answer: sinC,
          unit: "",
          mistakes: [{ value: idx, why: t("$\\sin C = \\frac{1}{n}$, which is less than 1.", "$\\sin C = \\frac{1}{n}$，它小于 1。") }],
          solution: t(
            `First, $n = \\frac{AB}{CD} = ${show(idx)}$. Light from the glass is totally reflected at angles beyond $C$, where

$$\\sin C = \\frac{1}{n} = \\frac{CD}{AB} = \\frac{${CD}}{${AB}} ${approx(sinC)} ${show(sinC)}.$$

**Check.** $n\\sin C = 1 = \\sin 90^\\circ$: at the critical angle the refracted ray grazes the surface. ✓`,
            `先求 $n = \\frac{AB}{CD} = ${show(idx)}$。光从玻璃射向空气时，入射角大于 $C$ 就发生全反射，

$$\\sin C = \\frac{1}{n} = \\frac{CD}{AB} = \\frac{${CD}}{${AB}} ${approx(sinC)} ${show(sinC)}.$$

**检验。** $n\\sin C = 1 = \\sin 90^\\circ$：临界角时折射光线沿界面掠过。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "What is the speed of light in the glass, in units of $10^8\\ \\mathrm{m/s}$? (Take $c = 3.0\\times10^8\\ \\mathrm{m/s}$.)",
            "光在这种玻璃中的速度是多少？（以 $10^8\\ \\mathrm{m/s}$ 为单位，取 $c = 3.0\\times10^8\\ \\mathrm{m/s}$。）",
          ),
          answer: v,
          unit: "",
          mistakes: [
            { value: n(3).mul(idx), why: t("Light is slower in glass: $v = \\frac{c}{n}$.", "光在玻璃中更慢：$v = \\frac{c}{n}$。") },
          ],
          solution: t(
            `The refractive index is the ratio of the speeds, $n = \\frac{c}{v}$:

$$v = \\frac{c}{n} = \\frac{3.0}{${show(idx)}}\\times10^8\\ \\mathrm{m/s} ${approx(v)} ${show(v)}\\times10^8\\ \\mathrm{m/s}.$$

**Check.** It is less than $c$, as in any medium. ✓`,
            `折射率等于光速之比，$n = \\frac{c}{v}$：

$$v = \\frac{c}{n} = \\frac{3.0}{${show(idx)}}\\times10^8\\ \\mathrm{m/s} ${approx(v)} ${show(v)}\\times10^8\\ \\mathrm{m/s}.$$

**检验。** 它小于 $c$，在任何介质中都是如此。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabRefractiveIndexOfGlass asks the measurement of a glass block's refractive index with pins and a circle. */
export const gaokaoLabRefractiveIndexOfGlass = examTopic(
  "gaokao-lab-refractive-index-of-glass",
  t("Gaokao Experiment: The Refractive Index of Glass", "高考实验：测量玻璃的折射率"),
  t(
    "Exam questions on measuring a glass block's refractive index with pins: the sines from a circle, the index, the critical angle and the speed of light in the glass.",
    "插针法测玻璃折射率的高考题：用画圆法求正弦、折射率、临界角和光在玻璃中的速度。",
  ),
  "waves-and-optics",
  ["total-internal-reflection"],
  ["snells-law"],
  t(
    "A circle turns two angles into two lengths, and their ratio is the index: the papers test the construction and what follows from $n$.",
    "画一个圆就把两个角变成两段长度，它们的比就是折射率：高考考查作图方法和由 $n$ 推出的量。",
  ),
  [pinKp, pinHarderKp],
);

// The ohmmeter

const ohmCases = [
  ["1.5", 10, 2],
  ["1.5", 5, 3],
  ["3", 10, 4],
  ["1.5", 1, 2],
  ["3", 5, 3],
  ["1.5", 2, 4],
  ["9", 10, 3],
  ["1.5", "0.5", 5],
  ["3", 2, 2],
  ["6", 10, 5],
  ["1.5", 3, 3],
  ["4.5", 5, 4],
] as const;

const ohmExplanation = t(
  `An ohmmeter is a galvanometer in series with a cell and an adjustable resistor. Touching its probes together and setting it to full scale, $I_g = \\frac{E}{R_{\\text{in}}}$, fixes its internal resistance $R_{\\text{in}} = \\frac{E}{I_g}$. A resistor $R_x$ between the probes then gives

$$I = \\frac{E}{R_{\\text{in}} + R_x}.$$

At half scale $R_x = R_{\\text{in}}$: the **middle** of the scale reads the meter's own resistance. In general, at the fraction $\\frac{1}{k}$ of full scale, $R_x = (k - 1)R_{\\text{in}}$.

> **Watch out.** The ohm scale is not even: it runs backwards, from $0$ at full scale to infinity at zero current, and its marks crowd to the left.`,
  `欧姆表由表头、电池和可调电阻串联而成。两表笔短接、调零使指针满偏，$I_g = \\frac{E}{R_{\\text{内}}}$，由此确定欧姆表内阻 $R_{\\text{内}} = \\frac{E}{I_g}$。两表笔间接入电阻 $R_x$ 时

$$I = \\frac{E}{R_{\\text{内}} + R_x}.$$

指针半偏时 $R_x = R_{\\text{内}}$：表盘**中央**刻度就是欧姆表的内阻。一般地，指针在满偏的 $\\frac{1}{k}$ 处时，$R_x = (k - 1)R_{\\text{内}}$。

> **注意。** 欧姆表刻度不均匀：方向相反，满偏处为 $0$，电流为零处为无穷大，左边刻度密集。`,
);

const ohmScene = (E: string, Ig: number | string): Text =>
  t(
    `An ohmmeter uses a cell of emf $${qty(E, "V")}$ and a galvanometer of full-scale current $${qty(Ig, "mA")}$. With the probes touching, it has been set to read full scale.`,
    `欧姆表内电池的电动势为 $${qty(E, "V")}$，表头的满偏电流为 $${qty(Ig, "mA")}$。两表笔短接时已调到满偏。`,
  );

const ohmKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The meter's resistance and the resistor at a fraction of full scale", "欧姆表内阻与指针在某位置时的被测电阻"),
  explanation: ohmExplanation,
  generate(rng) {
    const [E, Ig, k] = rng.cycle(ohmCases);
    const Rin = n(E).div(n(Ig).div(n(1000)));
    const Rx = Rin.mul(n(k - 1));
    return multistep({ prompt: ohmScene(E, Ig) }, [
      part(
        quantityProblem({
          prompt: t("What is the ohmmeter's internal resistance?", "欧姆表的内阻是多少？"),
          answer: Rin,
          unit: "Ω",
          mistakes: [{ value: n(E).div(n(Ig)), why: t("Change milliamperes to amperes.", "毫安要换算成安。") }],
          solution: t(
            `With the probes touching, the whole emf drives the full-scale current through the meter's own resistance:

$$R_{\\text{in}} = \\frac{E}{I_g} = \\frac{${E}}{${show(n(Ig).div(n(1000)))}} ${approx(Rin)} ${qty(Rin, "Ω")}.$$

**Check.** This is the reading at the middle of the scale, where the current is half of $I_g$. ✓`,
            `两表笔短接时，整个电动势使表头满偏，电流通过欧姆表自身的电阻：

$$R_{\\text{内}} = \\frac{E}{I_g} = \\frac{${E}}{${show(n(Ig).div(n(1000)))}} ${approx(Rin)} ${qty(Rin, "Ω")}.$$

**检验。** 这正是表盘中央的刻度值，那里电流为 $I_g$ 的一半。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `A resistor between the probes brings the needle to $\\frac{1}{${k}}$ of full scale. What is its resistance?`,
            `两表笔间接入一个电阻时，指针指在满偏的 $\\frac{1}{${k}}$ 处。该电阻是多少？`,
          ),
          answer: Rx,
          unit: "Ω",
          mistakes: [
            {
              value: Rin.mul(n(k)),
              why: t("That is the whole circuit's resistance; take away the meter's own.", "那是整个电路的电阻；还要减去欧姆表内阻。"),
            },
          ],
          solution: t(
            `The current is $\\frac{I_g}{${k}}$, so the circuit's total resistance is ${k} times the meter's: $R_{\\text{in}} + R_x = ${k}R_{\\text{in}}$, and

$$R_x = (${k} - 1)R_{\\text{in}} = ${k - 1}\\times${show(Rin)} ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**Check.** $\\frac{E}{R_{\\text{in}} + R_x} = \\frac{${E}}{${show(Rin.add(Rx))}} = ${show(n(E).div(Rin.add(Rx)).mul(n(1000)))}\\ \\mathrm{mA}$, which is $\\frac{1}{${k}}$ of $${Ig}\\ \\mathrm{mA}$. ✓`,
            `电流为 $\\frac{I_g}{${k}}$，所以电路总电阻是欧姆表内阻的 ${k} 倍：$R_{\\text{内}} + R_x = ${k}R_{\\text{内}}$，

$$R_x = (${k} - 1)R_{\\text{内}} = ${k - 1}\\times${show(Rin)} ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**检验。** $\\frac{E}{R_{\\text{内}} + R_x} = \\frac{${E}}{${show(Rin.add(Rx))}} = ${show(n(E).div(Rin.add(Rx)).mul(n(1000)))}\\ \\mathrm{mA}$，正是 $${Ig}\\ \\mathrm{mA}$ 的 $\\frac{1}{${k}}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const ohmHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A weakened cell: the true value behind a reading", "电池老化后读数对应的真实值"),
  explanation: ohmExplanation,
  generate(rng) {
    const [E, Ig, k] = rng.cycle(ohmCases);
    const ig = n(Ig).div(n(1000));
    const Rin = n(E).div(ig);
    const reading = Rin.mul(n(k - 1));
    const E2 = n(E).mul(n("0.9"));
    const Rin2 = E2.div(ig);
    const current = n(E).div(Rin.add(reading));
    const trueR = E2.div(current).sub(Rin2);
    return multistep(
      {
        prompt: t(
          `${ohmScene(E, Ig).en} Later its cell's emf falls to $90\\%$ of its value; the meter can still be set to full scale with the probes touching, and is so set.`,
          `${ohmScene(E, Ig)["zh-CN"]}后来电池的电动势降为原来的 $90\\%$，两表笔短接仍能调到满偏，并已重新调零。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the meter's internal resistance after it is set again?", "重新调零后欧姆表的内阻是多少？"),
            answer: Rin2,
            unit: "Ω",
            mistakes: [
              {
                value: Rin,
                why: t(
                  "Setting to full scale with a smaller emf needs a smaller resistance: $R_{\\text{in}}' = \\frac{E'}{I_g}$.",
                  "电动势变小后调到满偏，内阻也变小：$R_{\\text{内}}' = \\frac{E'}{I_g}$。",
                ),
              },
            ],
            solution: t(
              `The new emf is $E' = 0.9\\times${E} = ${show(E2)}\\ \\mathrm{V}$, and setting to full scale makes

$$R_{\\text{in}}' = \\frac{E'}{I_g} = \\frac{${show(E2)}}{${show(ig)}} ${approx(Rin2)} ${qty(Rin2, "Ω")}.$$

**Check.** It is $90\\%$ of the old $${show(Rin)}\\ \\mathrm{Ω}$, in proportion to the emf. ✓`,
              `新的电动势 $E' = 0.9\\times${E} = ${show(E2)}\\ \\mathrm{V}$，调到满偏后

$$R_{\\text{内}}' = \\frac{E'}{I_g} = \\frac{${show(E2)}}{${show(ig)}} ${approx(Rin2)} ${qty(Rin2, "Ω")}.$$

**检验。** 它是原来 $${show(Rin)}\\ \\mathrm{Ω}$ 的 $90\\%$，与电动势成正比。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `The scale, marked for the old cell, now reads $${qty(reading, "Ω")}$ for a resistor. What is the resistor's true value?`,
              `表盘仍是按原电池标的刻度，现在测某电阻时读数为 $${qty(reading, "Ω")}$。该电阻的真实值是多少？`,
            ),
            answer: trueR,
            unit: "Ω",
            mistakes: [
              {
                value: reading,
                why: t(
                  "The marks assume the old emf: work out the current, then use the new emf.",
                  "刻度是按原电动势标的：先求出电流，再用新的电动势计算。",
                ),
              },
            ],
            solution: t(
              `The reading marks the current $I = \\frac{E}{R_{\\text{in}} + R_{\\text{read}}} = \\frac{${E}}{${show(Rin.add(reading))}} = ${show(current.mul(n(1000)))}\\ \\mathrm{mA}$. With the new cell, that current means

$$R_x = \\frac{E'}{I} - R_{\\text{in}}' = \\frac{${show(E2)}}{${show(current)}} - ${show(Rin2)} ${approx(trueR)} ${qty(trueR, "Ω")}.$$

**Check.** The true value is $90\\%$ of the reading: an aged cell makes the ohmmeter read too high. ✓`,
              `读数对应的电流 $I = \\frac{E}{R_{\\text{内}} + R_{\\text{读}}} = \\frac{${E}}{${show(Rin.add(reading))}} = ${show(current.mul(n(1000)))}\\ \\mathrm{mA}$。换成新电池后，这一电流对应

$$R_x = \\frac{E'}{I} - R_{\\text{内}}' = \\frac{${show(E2)}}{${show(current)}} - ${show(Rin2)} ${approx(trueR)} ${qty(trueR, "Ω")}.$$

**检验。** 真实值是读数的 $90\\%$：电池老化会使欧姆表的读数偏大。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabOhmmeter asks the ohmmeter: its internal resistance, readings, and the error from an aged cell. */
export const gaokaoLabOhmmeter = examTopic(
  "gaokao-lab-ohmmeter",
  t("Gaokao Experiment: The Ohmmeter", "高考实验：欧姆表的原理与使用"),
  t(
    "Exam questions on the ohmmeter: its internal resistance, the resistor at a fraction of full scale, and the true value behind a reading when the cell has aged.",
    "欧姆表的高考题：欧姆表内阻、指针在某位置时的被测电阻，以及电池老化后读数对应的真实值。",
  ),
  "electricity-and-magnetism",
  ["emf-and-internal-resistance"],
  [],
  t(
    "Ohm's law for the whole circuit, read backwards on a scale: the papers ask the middle of the scale and what an aged cell does to readings.",
    "闭合电路欧姆定律反过来刻在表盘上：高考考查中值电阻和电池老化对读数的影响。",
  ),
  [ohmKp, ohmHarderKp],
);

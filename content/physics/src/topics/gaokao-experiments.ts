import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: exam topics of the required experiments, asking about their data as the papers do.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

const pi2 = sci(4 * Math.PI * Math.PI);
const cm = (x: Q): Q => x.div(n(100));

// Ticker tape

const tapeCases = [
  ["1.20", "0.40"],
  ["1.50", "0.60"],
  ["2.00", "0.80"],
  ["1.80", "0.50"],
  ["2.40", "1.00"],
  ["1.00", "0.30"],
  ["3.00", "1.20"],
  ["2.20", "0.70"],
  ["1.60", "0.90"],
  ["2.60", "0.40"],
  ["1.40", "1.10"],
  ["3.20", "0.60"],
] as const;

const tapeExplanation = t(
  `A ticker timer on a $50\\ \\mathrm{Hz}$ supply makes a dot every $0.02\\ \\mathrm{s}$. Counting points are usually taken every fifth dot, so between them $T = 0.1\\ \\mathrm{s}$.

- **Speed at a counting point**: the average speed over the two intervals either side, $v_n = \\frac{x_n + x_{n+1}}{2T}$, since in uniform acceleration the speed at the middle time equals the average speed.
- **Acceleration**: successive intervals differ by $\\Delta x = aT^2$. To use every measurement, split the intervals into two halves and subtract: with four, $a = \\frac{(x_3 + x_4) - (x_1 + x_2)}{4T^2}$; with six, $a = \\frac{(x_4 + x_5 + x_6) - (x_1 + x_2 + x_3)}{9T^2}$.

> **Watch out.** "Four dots between counting points" means five intervals, so $T = 0.1\\ \\mathrm{s}$, not $0.08\\ \\mathrm{s}$; and the lengths are in centimetres, so change them into metres.`,
  `接 $50\\ \\mathrm{Hz}$ 交流电的打点计时器每隔 $0.02\\ \\mathrm{s}$ 打一个点。通常每 5 个间隔取一个计数点，相邻计数点间的时间 $T = 0.1\\ \\mathrm{s}$。

- **计数点的速度**：等于两侧相邻两段的平均速度，$v_n = \\frac{x_n + x_{n+1}}{2T}$，因为匀变速运动中间时刻的速度等于这段时间的平均速度。
- **加速度**：相邻两段之差 $\\Delta x = aT^2$。为了用上全部数据，用逐差法：四段时 $a = \\frac{(x_3 + x_4) - (x_1 + x_2)}{4T^2}$；六段时 $a = \\frac{(x_4 + x_5 + x_6) - (x_1 + x_2 + x_3)}{9T^2}$。

> **注意。** "相邻计数点间还有 4 个点"是 5 个间隔，$T = 0.1\\ \\mathrm{s}$，不是 $0.08\\ \\mathrm{s}$；纸带上的长度以厘米计，要换算成米。`,
);

const segments = (x1: string, d: string, count: number): Q[] => Array.from({ length: count }, (_, k) => n(x1).add(n(d).mul(n(k))));
const listCm = (xs: Q[]): string => xs.map((x, k) => `x_${k + 1} = ${show(x)}\\ \\mathrm{cm}`).join(",\\ ");

const tapeScene = (xs: Q[]): Text =>
  t(
    `A trolley pulls a tape through a ticker timer on a $50\\ \\mathrm{Hz}$ supply. Counting points are marked with four dots between each pair, and the successive intervals between them measure $${listCm(xs)}$.`,
    `小车拖着纸带通过接 $50\\ \\mathrm{Hz}$ 交流电的打点计时器。每相邻两个计数点之间还有 4 个点未画出，各段长度依次为 $${listCm(xs)}$。`,
  );

const tapeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Speed at a counting point and the acceleration from four intervals", "计数点的速度与四段逐差求加速度"),
  explanation: tapeExplanation,
  generate(rng) {
    const [x1, d] = rng.cycle(tapeCases);
    const xs = segments(x1, d, 4);
    const [a1, a2, a3, a4] = xs as [Q, Q, Q, Q];
    const v = cm(a2.add(a3)).div(n("0.2"));
    const a = cm(a3.add(a4).sub(a1).sub(a2)).div(n("0.04"));
    return multistep({ prompt: tapeScene(xs) }, [
      part(
        quantityProblem({
          prompt: t(
            "What is the trolley's speed at the counting point between $x_2$ and $x_3$?",
            "打下 $x_2$ 与 $x_3$ 之间那个计数点时小车的速度是多大？",
          ),
          answer: v,
          unit: "m/s",
          mistakes: [
            {
              value: cm(a2.add(a3)).div(n("0.16")),
              why: t(
                "Four dots between counting points make five intervals: $T = 0.1\\ \\mathrm{s}$.",
                "相邻计数点间有 5 个间隔：$T = 0.1\\ \\mathrm{s}$。",
              ),
            },
            {
              value: cm(a2).div(n("0.1")),
              why: t("Average over both intervals either side of the point.", "要用该点两侧两段的平均速度。"),
            },
          ],
          solution: t(
            `With four dots between counting points, $T = 5\\times0.02 = 0.1\\ \\mathrm{s}$. The speed at the point is the average over the two intervals around it:

$$v = \\frac{x_2 + x_3}{2T} = \\frac{(${show(a2)} + ${show(a3)})\\times10^{-2}}{0.2} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** It lies between the average speeds of $x_2$ and $x_3$, $${show(cm(a2).div(n("0.1")))}$ and $${show(cm(a3).div(n("0.1")))}\\ \\mathrm{m/s}$. ✓`,
            `相邻计数点间有 4 个点，$T = 5\\times0.02 = 0.1\\ \\mathrm{s}$。该点的速度等于两侧两段的平均速度：

$$v = \\frac{x_2 + x_3}{2T} = \\frac{(${show(a2)} + ${show(a3)})\\times10^{-2}}{0.2} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 它介于 $x_2$、$x_3$ 两段的平均速度 $${show(cm(a2).div(n("0.1")))}$ 和 $${show(cm(a3).div(n("0.1")))}\\ \\mathrm{m/s}$ 之间。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("Using all four intervals, what is the trolley's acceleration?", "用逐差法（四段数据）求小车的加速度。"),
          answer: a,
          unit: "m/s^2",
          mistakes: [
            { value: a.mul(n(100)), why: t("The lengths are in centimetres: change them into metres.", "长度以厘米计，要换算成米。") },
            { value: a.mul(n(4)), why: t("The two halves differ by $4aT^2$, not $aT^2$.", "前后两半之差是 $4aT^2$，不是 $aT^2$。") },
          ],
          solution: t(
            `Each later interval exceeds the one two places before it by $2aT^2$, so the later pair exceeds the earlier by $4aT^2$:

$$a = \\frac{(x_3 + x_4) - (x_1 + x_2)}{4T^2} = \\frac{(${show(a3.add(a4))} - ${show(a1.add(a2))})\\times10^{-2}}{4\\times0.1^2} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Successive intervals differ by $${show(n(d))}\\ \\mathrm{cm}$, and $\\frac{\\Delta x}{T^2} = \\frac{${show(cm(n(d)))}}{0.01} ${approx(a)} ${show(a)}\\ \\mathrm{m/s^2}$. ✓`,
            `后面每一段比它前两位的段长 $2aT^2$，所以后两段之和比前两段之和多 $4aT^2$：

$$a = \\frac{(x_3 + x_4) - (x_1 + x_2)}{4T^2} = \\frac{(${show(a3.add(a4))} - ${show(a1.add(a2))})\\times10^{-2}}{4\\times0.1^2} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 相邻两段相差 $${show(n(d))}\\ \\mathrm{cm}$，$\\frac{\\Delta x}{T^2} = \\frac{${show(cm(n(d)))}}{0.01} ${approx(a)} ${show(a)}\\ \\mathrm{m/s^2}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const tapeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Six intervals: the acceleration and the speed at the start", "六段纸带：加速度与起点的速度"),
  explanation: tapeExplanation,
  generate(rng) {
    const [x1, d] = rng.cycle(tapeCases);
    const xs = segments(x1, d, 6);
    const first = xs.slice(0, 3).reduce((s, x) => s.add(x), n(0));
    const last = xs.slice(3).reduce((s, x) => s.add(x), n(0));
    const a = cm(last.sub(first)).div(n("0.09"));
    const v1 = cm((xs[0] as Q).add(xs[1] as Q)).div(n("0.2"));
    const v0 = v1.sub(a.mul(n("0.1")));
    return multistep({ prompt: tapeScene(xs) }, [
      part(
        quantityProblem({
          prompt: t("Using all six intervals, what is the trolley's acceleration?", "用逐差法（六段数据）求小车的加速度。"),
          answer: a,
          unit: "m/s^2",
          mistakes: [
            {
              value: cm(last.sub(first)).div(n("0.03")),
              why: t("The halves are three intervals apart: they differ by $9aT^2$.", "前后两半相隔三段，相差 $9aT^2$。"),
            },
          ],
          solution: t(
            `Split the six into two halves of three. Each interval of the later half exceeds its partner three places before by $3aT^2$, so the halves differ by $9aT^2$:

$$a = \\frac{(x_4 + x_5 + x_6) - (x_1 + x_2 + x_3)}{9T^2} = \\frac{(${show(last)} - ${show(first)})\\times10^{-2}}{9\\times0.1^2} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Successive intervals differ by $${show(n(d))}\\ \\mathrm{cm} = aT^2$. ✓`,
            `把六段分成前后各三段。后三段中每一段比前三段中对应的段长 $3aT^2$，两半之差为 $9aT^2$：

$$a = \\frac{(x_4 + x_5 + x_6) - (x_1 + x_2 + x_3)}{9T^2} = \\frac{(${show(last)} - ${show(first)})\\times10^{-2}}{9\\times0.1^2} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 相邻两段相差 $${show(n(d))}\\ \\mathrm{cm} = aT^2$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "What was the trolley's speed at the first counting point, where $x_1$ begins?",
            "打下第一个计数点（$x_1$ 的起点）时小车的速度是多大？",
          ),
          answer: v0,
          unit: "m/s",
          mistakes: [
            {
              value: v1,
              why: t("That is the speed at the end of $x_1$; go back one interval $T$.", "那是 $x_1$ 末端的速度；还要往前推一个 $T$。"),
            },
          ],
          solution: t(
            `The speed at the end of $x_1$ is $v_1 = \\frac{x_1 + x_2}{2T} = ${show(v1)}\\ \\mathrm{m/s}$. One interval earlier it was smaller by $aT$:

$$v_0 = v_1 - aT = ${show(v1)} - ${show(a)}\\times0.1 ${approx(v0)} ${qty(v0, "m/s")}.$$

**Check.** Over $x_1$ the average speed is $\\frac{v_0 + v_1}{2} = ${show(v0.add(v1).div(n(2)))}\\ \\mathrm{m/s}$, and $\\frac{x_1}{T} = ${show(cm(xs[0] as Q).div(n("0.1")))}\\ \\mathrm{m/s}$. ✓`,
            `$x_1$ 末端的速度 $v_1 = \\frac{x_1 + x_2}{2T} = ${show(v1)}\\ \\mathrm{m/s}$。往前一个间隔，速度小 $aT$：

$$v_0 = v_1 - aT = ${show(v1)} - ${show(a)}\\times0.1 ${approx(v0)} ${qty(v0, "m/s")}.$$

**检验。** $x_1$ 段的平均速度 $\\frac{v_0 + v_1}{2} = ${show(v0.add(v1).div(n(2)))}\\ \\mathrm{m/s}$，与 $\\frac{x_1}{T} = ${show(cm(xs[0] as Q).div(n("0.1")))}\\ \\mathrm{m/s}$ 相同。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabTickerTape asks the data of a ticker tape: speed at a point and acceleration by successive differences. */
export const gaokaoLabTickerTape = examTopic(
  "gaokao-lab-ticker-tape",
  t("Gaokao Lab: Uniform Acceleration on a Ticker Tape", "高考实验：研究匀变速直线运动"),
  t(
    "Exam questions on a ticker tape: the speed at a counting point and the acceleration by successive differences from four or six intervals.",
    "纸带问题的高考题：求计数点的速度，用逐差法由四段或六段数据求加速度。",
  ),
  "mechanics",
  ["ratios-in-uniform-acceleration"],
  [],
  t(
    "The ticker tape is the first experiment of the papers and the start of several others: from its dots come speeds and the acceleration.",
    "纸带是高考的第一个实验，也是其他几个实验的基础：由纸带上的点求速度和加速度。",
  ),
  [tapeKp, tapeHarderKp],
);

// Newton's second law

const cartCases = [
  [400, 20],
  [500, 25],
  [300, 15],
  [480, 20],
  [600, 30],
  [250, 10],
  [800, 40],
  [450, 15],
  [360, 20],
  [500, 50],
  [400, 40],
  [700, 35],
] as const;

const newtonExplanation = t(
  `To test $a = \\frac{F}{M}$, a cart of mass $M$ is pulled by a hanging mass $m$ along a track tilted just enough to **balance friction**.

- The string's tension is not quite $mg$: the hanging mass accelerates too, so $a = \\frac{mg}{M + m}$ and $T = \\frac{Mmg}{M + m}$. Taking $T \\approx mg$ is good only when $m \\ll M$; its relative error is $\\frac{m}{M}$.
- Plotting $a$ against $F$ gives a straight line of slope $\\frac{1}{M}$. If friction was not balanced, the line meets the $F$ axis at the friction $f$; if the track was tilted too far, it meets the $a$ axis above zero.

> **Watch out.** Plot $a$ against $\\frac{1}{M}$, not against $M$: only that graph is a straight line.`,
  `探究 $a = \\frac{F}{M}$ 时，用悬挂的槽码 $m$ 拉质量为 $M$ 的小车，并把木板一端垫高到恰好**平衡摩擦力**。

- 细线拉力并不等于 $mg$：槽码也在加速，$a = \\frac{mg}{M + m}$，$T = \\frac{Mmg}{M + m}$。只有 $m \\ll M$ 时才能取 $T \\approx mg$，相对误差为 $\\frac{m}{M}$。
- $a$–$F$ 图像是斜率为 $\\frac{1}{M}$ 的直线。没有平衡摩擦力时，图线与 $F$ 轴交于摩擦力 $f$ 处；平衡过度时，图线与 $a$ 轴交于正值。

> **注意。** 要作 $a$–$\\frac{1}{M}$ 图像而不是 $a$–$M$ 图像：只有前者是直线。`,
);

const newtonKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The true acceleration and the error of taking the tension as $mg$", "实际加速度与把拉力当作 mg 的误差"),
  explanation: newtonExplanation,
  generate(rng) {
    const [M, m] = rng.cycle(cartCases);
    const g = n("9.8");
    const a = n(m)
      .mul(g)
      .div(n(M + m));
    const err = n(m * 100).div(n(M));
    return multistep(
      {
        prompt: t(
          `In the experiment on Newton's second law, friction has been balanced. A cart of mass $${qty(M, "g")}$ is pulled by a hanging mass of $${qty(m, "g")}$. Take $g = ${qty("9.8", "m/s^2")}$.`,
          `在探究牛顿第二定律的实验中，已平衡摩擦力。质量为 $${qty(M, "g")}$ 的小车由质量为 $${qty(m, "g")}$ 的槽码牵引。取 $g = ${qty("9.8", "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the cart's acceleration?", "小车的加速度是多大？"),
            answer: a,
            unit: "m/s^2",
            mistakes: [
              {
                value: n(m).mul(g).div(n(M)),
                why: t("The hanging mass accelerates too: divide by $M + m$.", "槽码也在加速：要除以 $M + m$。"),
              },
            ],
            solution: t(
              `Cart and hanging mass move together, driven by the weight $mg$:

$$a = \\frac{mg}{M + m} = \\frac{${m}\\times9.8}{${M} + ${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

(The grams cancel, so they need not be changed into kilograms.)

**Check.** The cart alone needs $Ma = ${show(n(M).div(n(1000)).mul(a))}\\ \\mathrm{N}$, a little less than $mg = ${show(n(m).div(n(1000)).mul(g))}\\ \\mathrm{N}$. ✓`,
              `小车和槽码一起运动，动力是槽码的重力 $mg$：

$$a = \\frac{mg}{M + m} = \\frac{${m}\\times9.8}{${M} + ${m}} ${approx(a)} ${qty(a, "m/s^2")}.$$

（克在分子分母中约去，不必换算成千克。）

**检验。** 小车需要的拉力 $Ma = ${show(n(M).div(n(1000)).mul(a))}\\ \\mathrm{N}$，略小于 $mg = ${show(n(m).div(n(1000)).mul(g))}\\ \\mathrm{N}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("By what percentage does $mg$ exceed the string's true tension?", "$mg$ 比细线的实际拉力大百分之几？"),
            answer: err,
            unit: "%",
            mistakes: [
              {
                value: n(m * 100).div(n(M + m)),
                why: t(
                  "Compare with the tension $\\frac{Mmg}{M + m}$: the ratio is $\\frac{m}{M}$.",
                  "与拉力 $\\frac{Mmg}{M + m}$ 相比，比值为 $\\frac{m}{M}$。",
                ),
              },
            ],
            solution: t(
              `The tension accelerates the cart alone: $T = Ma = \\frac{Mmg}{M + m}$. Then

$$\\frac{mg - T}{T} = \\frac{M + m}{M} - 1 = \\frac{m}{M} = \\frac{${m}}{${M}} ${approx(err)} ${qty(err, "%")}.$$

**Check.** That is why the hanging mass is kept much smaller than the cart's: the error grows with $\\frac{m}{M}$. ✓`,
              `拉力只使小车加速：$T = Ma = \\frac{Mmg}{M + m}$。所以

$$\\frac{mg - T}{T} = \\frac{M + m}{M} - 1 = \\frac{m}{M} = \\frac{${m}}{${M}} ${approx(err)} ${qty(err, "%")}.$$

**检验。** 这正是要求槽码质量远小于小车质量的原因：误差随 $\\frac{m}{M}$ 增大。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const lineCases = [
  ["0.50", "0.05", "0.20", "0.60"],
  ["0.40", "0.04", "0.25", "0.75"],
  ["0.50", "0.10", "0.40", "1.00"],
  ["0.25", "0.05", "0.40", "1.20"],
  ["0.60", "0.06", "0.15", "0.50"],
  ["0.40", "0.08", "0.30", "0.80"],
  ["0.80", "0.04", "0.10", "0.35"],
  ["0.50", "0.08", "0.30", "0.70"],
  ["0.30", "0.03", "0.50", "1.50"],
  ["0.40", "0.06", "0.20", "0.70"],
  ["0.60", "0.12", "0.25", "0.75"],
  ["0.50", "0.06", "0.24", "0.84"],
] as const;

const newtonHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Mass and friction from an $a$–$F$ line that misses the origin", "由不过原点的 a–F 图线求质量和摩擦力"),
  explanation: newtonExplanation,
  generate(rng) {
    const [mass, friction, a1, a2] = rng.cycle(lineCases);
    const F1 = show(n(friction).add(n(mass).mul(n(a1))), 6);
    const F2 = show(n(friction).add(n(mass).mul(n(a2))), 6);
    const M = n(F2)
      .sub(n(F1))
      .div(n(a2).sub(n(a1)));
    const f = n(F1).sub(M.mul(n(a1)));
    return multistep(
      {
        prompt: t(
          `A student forgot to balance friction. Two points on the straight $a$–$F$ graph are $F = ${qty(F1, "N")}$, $a = ${qty(a1, "m/s^2")}$ and $F = ${qty(F2, "N")}$, $a = ${qty(a2, "m/s^2")}$, $F$ being the pull on the cart.`,
          `某同学忘记平衡摩擦力。所得 $a$–$F$ 图像为直线，其上两点为 $F = ${qty(F1, "N")}$、$a = ${qty(a1, "m/s^2")}$ 和 $F = ${qty(F2, "N")}$、$a = ${qty(a2, "m/s^2")}$，$F$ 为小车所受拉力。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the cart's mass?", "小车的质量是多少？"),
            answer: M,
            unit: "kg",
            mistakes: [
              {
                value: n(F2).div(n(a2)),
                why: t("The line misses the origin: use its slope, not one point.", "图线不过原点：要用斜率，不能只用一个点。"),
              },
            ],
            solution: t(
              `With friction $f$, $F - f = Ma$, so $a = \\frac{F}{M} - \\frac{f}{M}$: the slope is $\\frac{1}{M}$.

$$M = \\frac{\\Delta F}{\\Delta a} = \\frac{${F2} - ${F1}}{${a2} - ${a1}} ${approx(M)} ${qty(M, "kg")}.$$

**Check.** Both points satisfy $F - Ma = f$: $${F1} - ${show(M)}\\times${a1} = ${show(f)}$ and $${F2} - ${show(M)}\\times${a2} = ${show(n(F2).sub(M.mul(n(a2))))}$. ✓`,
              `有摩擦力 $f$ 时 $F - f = Ma$，即 $a = \\frac{F}{M} - \\frac{f}{M}$：斜率为 $\\frac{1}{M}$。

$$M = \\frac{\\Delta F}{\\Delta a} = \\frac{${F2} - ${F1}}{${a2} - ${a1}} ${approx(M)} ${qty(M, "kg")}.$$

**检验。** 两点都满足 $F - Ma = f$：$${F1} - ${show(M)}\\times${a1} = ${show(f)}$，$${F2} - ${show(M)}\\times${a2} = ${show(n(F2).sub(M.mul(n(a2))))}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What is the friction on the cart, where the line meets the $F$ axis?",
              "小车所受的摩擦力（图线与 $F$ 轴的交点）是多少？",
            ),
            answer: f,
            unit: "N",
            mistakes: [{ value: n(F1), why: t("Extend the line down to $a = 0$, below the first point.", "要把图线延长到 $a = 0$ 处。") }],
            solution: t(
              `At $a = 0$ the pull just equals the friction, $F = f$. From the first point:

$$f = F_1 - Ma_1 = ${F1} - ${show(M)}\\times${a1} ${approx(f)} ${qty(f, "N")}.$$

**Check.** It is positive and less than either pull, so the line meets the $F$ axis to the right of the origin, as with friction unbalanced. ✓`,
              `$a = 0$ 时拉力恰好等于摩擦力，$F = f$。由第一个点：

$$f = F_1 - Ma_1 = ${F1} - ${show(M)}\\times${a1} ${approx(f)} ${qty(f, "N")}.$$

**检验。** 它为正且小于两个拉力，图线与 $F$ 轴交于原点右侧，符合未平衡摩擦力的情形。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabNewtonsSecondLaw asks the data of the cart experiment on Newton's second law. */
export const gaokaoLabNewtonsSecondLaw = examTopic(
  "gaokao-lab-newtons-second-law",
  t("Gaokao Lab: Acceleration, Force and Mass", "高考实验：探究加速度与力、质量的关系"),
  t(
    "Exam questions on the cart experiment: the true acceleration and the error of taking the tension as the hanging weight, and the mass and friction from an $a$–$F$ graph.",
    "探究加速度与力、质量关系的高考题：实际加速度与把拉力当作槽码重力的误差，以及由 $a$–$F$ 图像求质量和摩擦力。",
  ),
  "mechanics",
  ["newtons-second-law", "ratios-in-uniform-acceleration"],
  [],
  t(
    "The papers ask why friction is balanced, why the hanging mass is kept small, and what a graph that misses the origin says.",
    "高考常问：为什么要平衡摩擦力，为什么槽码质量要远小于小车质量，图线不过原点说明什么。",
  ),
  [newtonKp, newtonHarderKp],
);

// The spring constant

const springCases = [
  [50, "12.00", "1.00"],
  [50, "10.00", "0.98"],
  [100, "15.00", "2.00"],
  [50, "8.00", "0.70"],
  [100, "20.00", "4.90"],
  [50, "14.00", "1.40"],
  [100, "11.00", "2.45"],
  [50, "9.00", "0.49"],
  [100, "16.00", "1.96"],
  [50, "13.00", "2.45"],
  [100, "18.00", "3.92"],
  [50, "10.50", "1.96"],
] as const;

const springExplanation = t(
  `Hanging masses on a spring and measuring its length $L$, the extension $L - L_0$ grows in proportion to the load: $F = k(L - L_0)$.

- The **slope** of the $F$–$L$ graph is $k$, and it meets the $L$ axis at the natural length $L_0$.
- With equal steps of load, successive differences use every reading: from four lengths, each step stretches it by $\\frac{(L_3 + L_4) - (L_1 + L_2)}{4}$.

> **Watch out.** $k$ is the force per **extension**, not per length: use differences of length, or subtract the natural length.`,
  `在弹簧下挂钩码，测弹簧长度 $L$，伸长量 $L - L_0$ 与拉力成正比：$F = k(L - L_0)$。

- $F$–$L$ 图像的**斜率**为 $k$，与 $L$ 轴的交点是原长 $L_0$。
- 钩码等量增加时，用逐差法可用上全部数据：由四个长度，每增加一份拉力的伸长量为 $\\frac{(L_3 + L_4) - (L_1 + L_2)}{4}$。

> **注意。** $k$ 是拉力与**伸长量**之比，不是与长度之比：要用长度之差，或减去原长。`,
);

const springLengths = (L1: string, step: string): Q[] => Array.from({ length: 4 }, (_, k) => n(L1).add(n(step).mul(n(k))));

const springKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The spring constant and the natural length from two loads", "由两组数据求劲度系数和原长"),
  explanation: springExplanation,
  generate(rng) {
    const [m, L1, step] = rng.cycle(springCases);
    const g = n("9.8");
    const k = n(m)
      .div(n(1000))
      .mul(g)
      .div(cm(n(step)));
    const ext = n(m).div(n(1000)).mul(g).div(k).mul(n(100));
    const L0 = n(L1).sub(ext);
    return multistep(
      {
        prompt: t(
          `A spring hangs vertically. With a load of $${qty(m, "g")}$ it is $${qty(L1, "cm")}$ long; with $${qty(2 * m, "g")}$ it is $${qty(n(L1).add(n(step)), "cm")}$ long. Take $g = ${qty("9.8", "m/s^2")}$.`,
          `弹簧竖直悬挂。挂 $${qty(m, "g")}$ 的钩码时长 $${qty(L1, "cm")}$，挂 $${qty(2 * m, "g")}$ 时长 $${qty(n(L1).add(n(step)), "cm")}$。取 $g = ${qty("9.8", "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the spring constant?", "弹簧的劲度系数是多少？"),
            answer: k,
            unit: "N/m",
            mistakes: [
              {
                value: n(m)
                  .div(n(1000))
                  .mul(g)
                  .div(cm(n(L1))),
                why: t("Divide by the extension, not the whole length.", "要除以伸长量，不是弹簧的总长。"),
              },
              { value: k.div(n(100)), why: t("Change centimetres into metres.", "厘米要换算成米。") },
            ],
            solution: t(
              `The extra $${m}\\ \\mathrm{g}$ adds $\\Delta F = ${show(n(m).div(n(1000)).mul(g))}\\ \\mathrm{N}$ and stretches the spring by $\\Delta L = ${show(n(step))}\\ \\mathrm{cm}$:

$$k = \\frac{\\Delta F}{\\Delta L} = \\frac{${show(n(m).div(n(1000)).mul(g))}}{${show(cm(n(step)))}} ${approx(k)} ${qty(k, "N/m")}.$$

**Check.** $k\\Delta L = ${show(k)}\\times${show(cm(n(step)))} ${approx(n(m).div(n(1000)).mul(g))} ${show(n(m).div(n(1000)).mul(g))}\\ \\mathrm{N}$. ✓`,
              `增加的 $${m}\\ \\mathrm{g}$ 使拉力增加 $\\Delta F = ${show(n(m).div(n(1000)).mul(g))}\\ \\mathrm{N}$，弹簧伸长 $\\Delta L = ${show(n(step))}\\ \\mathrm{cm}$：

$$k = \\frac{\\Delta F}{\\Delta L} = \\frac{${show(n(m).div(n(1000)).mul(g))}}{${show(cm(n(step)))}} ${approx(k)} ${qty(k, "N/m")}.$$

**检验。** $k\\Delta L = ${show(k)}\\times${show(cm(n(step)))} ${approx(n(m).div(n(1000)).mul(g))} ${show(n(m).div(n(1000)).mul(g))}\\ \\mathrm{N}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the spring's natural length?", "弹簧的原长是多少？"),
            answer: L0,
            unit: "cm",
            mistakes: [
              {
                value: n(L1),
                why: t("With a load the spring is already stretched: take away its extension.", "挂钩码时弹簧已经伸长：要减去伸长量。"),
              },
            ],
            solution: t(
              `The first load alone stretches it by the same $${show(ext)}\\ \\mathrm{cm}$ as the second step did, so

$$L_0 = L_1 - \\Delta L = ${L1} - ${show(ext)} ${approx(L0)} ${qty(L0, "cm")}.$$

**Check.** With twice the load the extension doubles: $${show(L0)} + 2\\times${show(ext)} = ${show(L0.add(ext.mul(n(2))))}\\ \\mathrm{cm}$, the second length. ✓`,
              `第一次挂的钩码与增加的钩码相同，伸长量也是 $${show(ext)}\\ \\mathrm{cm}$，所以

$$L_0 = L_1 - \\Delta L = ${L1} - ${show(ext)} ${approx(L0)} ${qty(L0, "cm")}.$$

**检验。** 拉力加倍，伸长量也加倍：$${show(L0)} + 2\\times${show(ext)} = ${show(L0.add(ext.mul(n(2))))}\\ \\mathrm{cm}$，正是第二次的长度。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const springHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Four readings by successive differences, and a length predicted", "四组数据逐差求劲度系数并预测长度"),
  explanation: springExplanation,
  generate(rng) {
    const [m, L1, step] = rng.cycle(springCases);
    const g = n("9.8");
    const Ls = springLengths(L1, step);
    const [l1, l2, l3, l4] = Ls as [Q, Q, Q, Q];
    const perStep = l3.add(l4).sub(l1).sub(l2).div(n(4));
    const k = n(m).div(n(1000)).mul(g).div(cm(perStep));
    const load = rng.pick([5, 6, 7]);
    const Lload = l1.add(perStep.mul(n(load - 1)));
    const listL = Ls.map((x, i) => `L_${i + 1} = ${show(x)}\\ \\mathrm{cm}`).join(",\\ ");
    return multistep(
      {
        prompt: t(
          `Hooks of $${qty(m, "g")}$ each are added one at a time to a hanging spring. With one to four of them, its lengths are $${listL}$. Take $g = ${qty("9.8", "m/s^2")}$.`,
          `在竖直悬挂的弹簧下逐个增挂质量均为 $${qty(m, "g")}$ 的钩码。挂一个到四个时，弹簧长度依次为 $${listL}$。取 $g = ${qty("9.8", "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("By successive differences, what is the spring constant?", "用逐差法求弹簧的劲度系数。"),
            answer: k,
            unit: "N/m",
            mistakes: [
              {
                value: k.div(n(2)),
                why: t("$(L_3 + L_4) - (L_1 + L_2)$ covers four steps, not two.", "$(L_3 + L_4) - (L_1 + L_2)$ 包含四份伸长，不是两份。"),
              },
            ],
            solution: t(
              `Each of $L_3 - L_1$ and $L_4 - L_2$ is two steps, so one step stretches it by

$$\\Delta L = \\frac{(L_3 + L_4) - (L_1 + L_2)}{4} = \\frac{${show(l3.add(l4))} - ${show(l1.add(l2))}}{4} = ${show(perStep)}\\ \\mathrm{cm},$$

and $k = \\frac{mg}{\\Delta L} = \\frac{${show(n(m).div(n(1000)).mul(g))}}{${show(cm(perStep))}} ${approx(k)} ${qty(k, "N/m")}$.

**Check.** The readings rise by $${show(perStep)}\\ \\mathrm{cm}$ each time, the same step. ✓`,
              `$L_3 - L_1$ 和 $L_4 - L_2$ 都是两份伸长，所以每挂一个钩码伸长

$$\\Delta L = \\frac{(L_3 + L_4) - (L_1 + L_2)}{4} = \\frac{${show(l3.add(l4))} - ${show(l1.add(l2))}}{4} = ${show(perStep)}\\ \\mathrm{cm},$$

$k = \\frac{mg}{\\Delta L} = \\frac{${show(n(m).div(n(1000)).mul(g))}}{${show(cm(perStep))}} ${approx(k)} ${qty(k, "N/m")}$。

**检验。** 读数每次增加 $${show(perStep)}\\ \\mathrm{cm}$，伸长量相同。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(`Within the elastic limit, how long will it be with ${load} hooks?`, `在弹性限度内，挂 ${load} 个钩码时弹簧长多少？`),
            answer: Lload,
            unit: "cm",
            mistakes: [
              {
                value: perStep.mul(n(load)),
                why: t("That is only the extension: add the natural length.", "那只是伸长量：还要加上原长。"),
              },
            ],
            solution: t(
              `From one hook to ${load}, the spring stretches by ${load - 1} more steps:

$$L_{${load}} = L_1 + ${load - 1}\\Delta L = ${show(l1)} + ${load - 1}\\times${show(perStep)} ${approx(Lload)} ${qty(Lload, "cm")}.$$

**Check.** Continuing from $L_4$: $${show(l4)} + ${load - 4}\\times${show(perStep)} = ${show(l4.add(perStep.mul(n(load - 4))))}\\ \\mathrm{cm}$. ✓`,
              `从挂一个到挂 ${load} 个，弹簧又伸长 ${load - 1} 份：

$$L_{${load}} = L_1 + ${load - 1}\\Delta L = ${show(l1)} + ${load - 1}\\times${show(perStep)} ${approx(Lload)} ${qty(Lload, "cm")}.$$

**检验。** 从 $L_4$ 接着算：$${show(l4)} + ${load - 4}\\times${show(perStep)} = ${show(l4.add(perStep.mul(n(load - 4))))}\\ \\mathrm{cm}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabSpringConstant asks the data of the experiment on a spring's force and extension. */
export const gaokaoLabSpringConstant = examTopic(
  "gaokao-lab-spring-constant",
  t("Gaokao Lab: Force and Extension of a Spring", "高考实验：探究弹簧弹力与形变量的关系"),
  t(
    "Exam questions on a loaded spring: its constant and natural length from two loads, and from four readings by successive differences.",
    "探究弹簧弹力与形变量关系的高考题：由两组数据求劲度系数和原长，以及用逐差法处理四组数据。",
  ),
  "mechanics",
  ["hookes-law"],
  [],
  t(
    "The spring experiment asks for one slope and one intercept; the papers test whether a learner reads them as $k$ and the natural length.",
    "弹簧实验求一个斜率和一个截距；高考考查能否把它们读作劲度系数和原长。",
  ),
  [springKp, springHarderKp],
);

// Conservation of mechanical energy

const energyCases = [
  [10, "9.6", 200],
  [12, "9.5", 300],
  [15, "9.7", 200],
  [8, "9.6", 500],
  [11, "9.4", 250],
  [14, "9.5", 200],
  [9, "9.7", 400],
  [13, "9.6", 300],
  [16, "9.5", 250],
  [10, "9.4", 500],
  [12, "9.7", 400],
  [7, "9.6", 1000],
] as const;

const energyExplanation = t(
  `A weight falls from rest pulling a tape through a timer ($T = 0.02\\ \\mathrm{s}$ between dots). For a point $B$ a height $h_B$ below the start:

- the **loss of potential energy** is $mgh_B$;
- the **gain of kinetic energy** is $\\tfrac{1}{2}mv_B^2$, the speed taken from the dots either side, $v_B = \\frac{h_C - h_A}{2T}$.

The two should agree; in practice $\\Delta E_k$ is slightly less, because air resistance and friction at the timer do work against the fall.

> **Watch out.** Do not find $v_B$ from $v = gt$ or $v^2 = 2gh$: that assumes the very conservation being tested. Take it from the tape.`,
  `重物拖着纸带从静止开始下落，打点计时器相邻两点的时间 $T = 0.02\\ \\mathrm{s}$。对于起点下方 $h_B$ 处的点 $B$：

- **重力势能的减少量**为 $mgh_B$；
- **动能的增加量**为 $\\tfrac{1}{2}mv_B^2$，速度由两侧的点求出，$v_B = \\frac{h_C - h_A}{2T}$。

两者应近似相等；实际上 $\\Delta E_k$ 略小，因为空气阻力和限位孔的摩擦做了负功。

> **注意。** 不能用 $v = gt$ 或 $v^2 = 2gh$ 求 $v_B$：那等于先承认了要验证的结论。速度必须由纸带求出。`,
);

const energyData = (nB: number, gEff: string) => {
  const h = (k: number) =>
    n(gEff)
      .mul(n("0.0002"))
      .mul(n(k * k));
  const hA = h(nB - 1);
  const hB = h(nB);
  const hC = h(nB + 1);
  const v = hC.sub(hA).div(n("0.04"));
  return { hA, hB, hC, v };
};

const energyScene = (m: number, hA: Q, hB: Q, hC: Q): Text =>
  t(
    `In the experiment on conservation of mechanical energy, a weight of mass $${qty(m, "g")}$ falls from rest at $O$, pulling a tape through a timer on a $50\\ \\mathrm{Hz}$ supply. Three successive dots $A$, $B$, $C$ lie $${qty(hA.mul(n(100)), "cm")}$, $${qty(hB.mul(n(100)), "cm")}$ and $${qty(hC.mul(n(100)), "cm")}$ below $O$. Take $g = ${qty("9.8", "m/s^2")}$.`,
    `在验证机械能守恒定律的实验中，质量为 $${qty(m, "g")}$ 的重物从 $O$ 点由静止下落，拖着纸带通过接 $50\\ \\mathrm{Hz}$ 交流电的打点计时器。连续的三个点 $A$、$B$、$C$ 到 $O$ 的距离分别为 $${qty(hA.mul(n(100)), "cm")}$、$${qty(hB.mul(n(100)), "cm")}$ 和 $${qty(hC.mul(n(100)), "cm")}$。取 $g = ${qty("9.8", "m/s^2")}$。`,
  );

const energyKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Speed at a dot and the gain of kinetic energy", "某点的速度与动能的增加量"),
  explanation: energyExplanation,
  generate(rng) {
    const [nB, gEff, m] = rng.cycle(energyCases);
    const { hA, hB, hC, v } = energyData(nB, gEff);
    const Ek = n(m).div(n(1000)).mul(v.pow(2)).div(n(2));
    return multistep({ prompt: energyScene(m, hA, hB, hC) }, [
      part(
        quantityProblem({
          prompt: t("What is the weight's speed at $B$?", "打下 $B$ 点时重物的速度是多大？"),
          answer: v,
          unit: "m/s",
          mistakes: [
            {
              value: hC.sub(hA).div(n("0.02")),
              why: t("$A$ to $C$ is two intervals: divide by $2T$.", "$A$ 到 $C$ 是两个间隔：要除以 $2T$。"),
            },
          ],
          solution: t(
            `The speed at $B$ is the average over $AC$, which takes $2T = 0.04\\ \\mathrm{s}$:

$$v_B = \\frac{h_C - h_A}{2T} = \\frac{${show(hC)} - ${show(hA)}}{0.04} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** It lies between the average speeds over $AB$ and $BC$, $${show(hB.sub(hA).div(n("0.02")))}$ and $${show(hC.sub(hB).div(n("0.02")))}\\ \\mathrm{m/s}$. ✓`,
            `$B$ 点的速度等于 $AC$ 段的平均速度，$AC$ 段用时 $2T = 0.04\\ \\mathrm{s}$：

$$v_B = \\frac{h_C - h_A}{2T} = \\frac{${show(hC)} - ${show(hA)}}{0.04} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 它介于 $AB$、$BC$ 两段的平均速度 $${show(hB.sub(hA).div(n("0.02")))}$ 和 $${show(hC.sub(hB).div(n("0.02")))}\\ \\mathrm{m/s}$ 之间。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How much kinetic energy has the weight gained from $O$ to $B$?", "从 $O$ 到 $B$，重物的动能增加了多少？"),
          answer: Ek,
          unit: "J",
          mistakes: [{ value: n(m).mul(v.pow(2)).div(n(2)), why: t("Change the mass into kilograms.", "质量要换算成千克。") }],
          solution: t(
            `It started from rest, so its gain is all of its kinetic energy at $B$:

$$\\Delta E_k = \\tfrac{1}{2}mv_B^2 = \\tfrac{1}{2}\\times${show(n(m).div(n(1000)))}\\times${show(v)}^2 ${approx(Ek)} ${qty(Ek, "J")}.$$

**Check.** The loss of potential energy, $mgh_B = ${show(n(m).div(n(1000)).mul(n("9.8")).mul(hB))}\\ \\mathrm{J}$, is a little larger, as friction and air resistance make it. ✓`,
            `重物从静止开始下落，动能的增加量就是它在 $B$ 点的动能：

$$\\Delta E_k = \\tfrac{1}{2}mv_B^2 = \\tfrac{1}{2}\\times${show(n(m).div(n(1000)))}\\times${show(v)}^2 ${approx(Ek)} ${qty(Ek, "J")}.$$

**检验。** 重力势能的减少量 $mgh_B = ${show(n(m).div(n(1000)).mul(n("9.8")).mul(hB))}\\ \\mathrm{J}$ 略大，这是摩擦和空气阻力造成的。✓`,
          ),
        }),
      ),
    ]);
  },
};

const energyHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The loss of potential energy and the relative difference", "重力势能的减少量与相对误差"),
  explanation: energyExplanation,
  generate(rng) {
    const [nB, gEff, m] = rng.cycle(energyCases);
    const { hA, hB, hC, v } = energyData(nB, gEff);
    const kg = n(m).div(n(1000));
    const Ep = kg.mul(n("9.8")).mul(hB);
    const Ek = kg.mul(v.pow(2)).div(n(2));
    const rel = Ep.sub(Ek).div(Ep).mul(n(100));
    return multistep({ prompt: energyScene(m, hA, hB, hC) }, [
      part(
        quantityProblem({
          prompt: t("How much potential energy has the weight lost from $O$ to $B$?", "从 $O$ 到 $B$，重物的重力势能减少了多少？"),
          answer: Ep,
          unit: "J",
          mistakes: [
            { value: kg.mul(n("9.8")).mul(hC), why: t("Use the height of $B$, not of $C$.", "要用 $B$ 点的高度，不是 $C$ 点的。") },
          ],
          solution: t(
            `It has fallen $h_B = ${show(hB)}\\ \\mathrm{m}$:

$$\\Delta E_p = mgh_B = ${show(kg)}\\times9.8\\times${show(hB)} ${approx(Ep)} ${qty(Ep, "J")}.$$

**Check.** The units: $\\mathrm{kg\\cdot m/s^2\\cdot m} = \\mathrm{J}$, with the height in metres. ✓`,
            `重物下落了 $h_B = ${show(hB)}\\ \\mathrm{m}$：

$$\\Delta E_p = mgh_B = ${show(kg)}\\times9.8\\times${show(hB)} ${approx(Ep)} ${qty(Ep, "J")}.$$

**检验。** 单位 $\\mathrm{kg\\cdot m/s^2\\cdot m} = \\mathrm{J}$，高度用米。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "By what percentage of the potential energy lost does the gain of kinetic energy fall short?",
            "动能的增加量比重力势能的减少量少百分之几（相对于重力势能的减少量）？",
          ),
          answer: rel,
          unit: "%",
          mistakes: [
            {
              value: Ep.sub(Ek).div(Ek).mul(n(100)),
              why: t("Divide by the potential energy lost, as asked.", "按题意要除以重力势能的减少量。"),
            },
          ],
          solution: t(
            `The speed at $B$ is $v_B = \\frac{h_C - h_A}{2T} = ${show(v)}\\ \\mathrm{m/s}$, so $\\Delta E_k = \\tfrac{1}{2}mv_B^2 = ${show(Ek)}\\ \\mathrm{J}$. Then

$$\\frac{\\Delta E_p - \\Delta E_k}{\\Delta E_p} = \\frac{${show(Ep)} - ${show(Ek)}}{${show(Ep)}} ${approx(rel)} ${qty(rel, "%")}.$$

**Check.** A few percent short: within the error of the experiment, so mechanical energy is conserved, the shortfall being work against friction and air. ✓`,
            `$B$ 点速度 $v_B = \\frac{h_C - h_A}{2T} = ${show(v)}\\ \\mathrm{m/s}$，$\\Delta E_k = \\tfrac{1}{2}mv_B^2 = ${show(Ek)}\\ \\mathrm{J}$。所以

$$\\frac{\\Delta E_p - \\Delta E_k}{\\Delta E_p} = \\frac{${show(Ep)} - ${show(Ek)}}{${show(Ep)}} ${approx(rel)} ${qty(rel, "%")}.$$

**检验。** 只差百分之几，在实验误差范围内机械能守恒，差额是克服摩擦和空气阻力做的功。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabMechanicalEnergy asks the data of the falling-weight experiment on conservation of mechanical energy. */
export const gaokaoLabMechanicalEnergy = examTopic(
  "gaokao-lab-mechanical-energy",
  t("Gaokao Lab: Conservation of Mechanical Energy", "高考实验：验证机械能守恒定律"),
  t(
    "Exam questions on a falling weight and its tape: the speed at a dot, the gain of kinetic energy, the loss of potential energy and the difference between them.",
    "验证机械能守恒定律的高考题：某点的速度、动能的增加量、重力势能的减少量及两者的差异。",
  ),
  "mechanics",
  ["conservation-of-mechanical-energy", "ratios-in-uniform-acceleration"],
  [],
  t(
    "The falling weight compares two energies measured independently; the papers ask for both and why one is a little smaller.",
    "重物下落实验比较两个分别测得的能量；高考要求算出两者，并解释为什么一个略小。",
  ),
  [energyKp, energyHarderKp],
);

// Resistivity of a wire

const wireCases = [
  ["0.400", "50.00", "1.20", "0.30"],
  ["0.500", "60.00", "1.50", "0.50"],
  ["0.300", "40.00", "2.00", "0.40"],
  ["0.200", "80.00", "2.40", "0.20"],
  ["0.600", "100.00", "1.00", "0.50"],
  ["0.400", "75.00", "1.80", "0.36"],
  ["0.500", "50.00", "0.90", "0.45"],
  ["0.300", "90.00", "2.70", "0.30"],
  ["0.800", "100.00", "0.60", "0.40"],
  ["0.250", "60.00", "2.50", "0.25"],
  ["0.450", "80.00", "1.60", "0.40"],
  ["0.350", "70.00", "2.10", "0.35"],
] as const;

const wireExplanation = t(
  `To find a wire's resistivity, measure its length $L$ with a metre rule, its diameter $d$ with a micrometer, and its resistance $R = \\frac{U}{I}$ with a voltmeter and an ammeter; then

$$\\rho = \\frac{RS}{L} = \\frac{\\pi d^2 R}{4L}.$$

A wire's resistance is small, so the ammeter goes **outside** the voltmeter: the voltmeter then reads the wire's voltage exactly, but the ammeter also counts the small current through the voltmeter, $\\frac{U}{R_V}$, and the measured resistance comes out a little low. Correcting it, $R = \\frac{U}{I - U/R_V}$.

> **Watch out.** The area uses the **diameter**: $S = \\frac{\\pi d^2}{4}$, not $\\pi d^2$. And $d$ is in millimetres: change it into metres before squaring.`,
  `测金属丝电阻率时，用米尺测长度 $L$，用螺旋测微器测直径 $d$，用电压表和电流表测电阻 $R = \\frac{U}{I}$，然后

$$\\rho = \\frac{RS}{L} = \\frac{\\pi d^2 R}{4L}.$$

金属丝电阻较小，电流表应**外接**：电压表读数正是金属丝两端电压，但电流表读数还包含流过电压表的电流 $\\frac{U}{R_V}$，测得的电阻偏小。修正后 $R = \\frac{U}{I - U/R_V}$。

> **注意。** 面积用的是**直径**：$S = \\frac{\\pi d^2}{4}$，不是 $\\pi d^2$。$d$ 以毫米计，平方前先换算成米。`,
);

const wireScene = (d: string, L: string, U: string, I: string): Text =>
  t(
    `To measure the resistivity of a metal wire, a student finds its diameter $d = ${qty(d, "mm")}$ with a micrometer and the length between the clips $L = ${qty(L, "cm")}$; with the ammeter outside the voltmeter, the meters read $U = ${qty(U, "V")}$ and $I = ${qty(I, "A")}$.`,
    `测金属丝的电阻率时，用螺旋测微器测得直径 $d = ${qty(d, "mm")}$，接入电路的长度 $L = ${qty(L, "cm")}$；采用电流表外接法，电压表和电流表的读数分别为 $U = ${qty(U, "V")}$、$I = ${qty(I, "A")}$。`,
  );

const resistivity = (d: string, L: string, R: Q): Q =>
  sci((Math.PI * (n(d).toNumber() / 1000) ** 2 * R.toNumber()) / (4 * cm(n(L)).toNumber()));

const wireKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Resistance and resistivity from the readings", "由读数求电阻和电阻率"),
  explanation: wireExplanation,
  generate(rng) {
    const [d, L, U, I] = rng.cycle(wireCases);
    const R = n(U).div(n(I));
    const rho = resistivity(d, L, R);
    return multistep({ prompt: wireScene(d, L, U, I) }, [
      part(
        quantityProblem({
          prompt: t("What is the measured resistance of the wire?", "金属丝电阻的测量值是多少？"),
          answer: R,
          unit: "Ω",
          mistakes: [{ value: n(I).div(n(U)), why: t("$R = \\frac{U}{I}$, voltage over current.", "$R = \\frac{U}{I}$，电压除以电流。") }],
          solution: t(
            `By the definition of resistance:

$$R = \\frac{U}{I} = \\frac{${U}}{${I}} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** $IR = ${I}\\times${show(R)} ${approx(n(U))} ${U}\\ \\mathrm{V}$. ✓`,
            `由电阻的定义：

$$R = \\frac{U}{I} = \\frac{${U}}{${I}} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** $IR = ${I}\\times${show(R)} ${approx(n(U))} ${U}\\ \\mathrm{V}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the resistivity of the metal?", "这种金属的电阻率是多少？"),
          answer: rho,
          unit: "Ω·m",
          mistakes: [
            {
              value: rho.mul(n(4)),
              why: t("The cross-section is $\\frac{\\pi d^2}{4}$: $d$ is a diameter.", "横截面积是 $\\frac{\\pi d^2}{4}$：$d$ 是直径。"),
            },
            { value: rho.mul(n(1000000)), why: t("Change the diameter into metres before squaring it.", "直径要先换算成米再平方。") },
          ],
          solution: t(
            `The cross-section is $S = \\frac{\\pi d^2}{4}$, with $d = ${show(n(d).div(n(1000)))}\\ \\mathrm{m}$ and $L = ${show(cm(n(L)))}\\ \\mathrm{m}$:

$$\\rho = \\frac{\\pi d^2 R}{4L} = \\frac{\\pi\\times(${show(n(d).div(n(1000)))})^2\\times${show(R)}}{4\\times${show(cm(n(L)))}} ${approx(rho)} ${qty(rho, "Ω·m")}.$$

**Check.** It is of the order of $10^{-7}$ to $10^{-6}\\ \\Omega\\cdot\\mathrm{m}$, as for alloys such as constantan and nichrome. ✓`,
            `横截面积 $S = \\frac{\\pi d^2}{4}$，$d = ${show(n(d).div(n(1000)))}\\ \\mathrm{m}$，$L = ${show(cm(n(L)))}\\ \\mathrm{m}$：

$$\\rho = \\frac{\\pi d^2 R}{4L} = \\frac{\\pi\\times(${show(n(d).div(n(1000)))})^2\\times${show(R)}}{4\\times${show(cm(n(L)))}} ${approx(rho)} ${qty(rho, "Ω·m")}.$$

**检验。** 数量级在 $10^{-7}$ 到 $10^{-6}\\ \\Omega\\cdot\\mathrm{m}$ 之间，与康铜、镍铬等合金相符。✓`,
          ),
        }),
      ),
    ]);
  },
};

const wireHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Correcting for the voltmeter's current", "修正电压表分流的影响"),
  explanation: wireExplanation,
  generate(rng) {
    const [d, L, U, I] = rng.cycle(wireCases);
    const RV = n(rng.pick([1000, 2000, 3000]));
    const R = n(U).div(n(I).sub(n(U).div(RV)));
    const rho = resistivity(d, L, R);
    return multistep(
      {
        prompt: t(
          `${wireScene(d, L, U, I).en} The voltmeter's resistance is $R_V = ${qty(RV, "Ω")}$.`,
          `${wireScene(d, L, U, I)["zh-CN"]}电压表内阻 $R_V = ${qty(RV, "Ω")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "Allowing for the voltmeter's current, what is the wire's true resistance?",
              "考虑电压表的分流，金属丝电阻的真实值是多少？",
            ),
            answer: R,
            unit: "Ω",
            mistakes: [
              {
                value: n(U).div(n(I)),
                why: t("The ammeter also counts the voltmeter's current: subtract it.", "电流表读数包含电压表的电流：要减去它。"),
              },
              {
                value: n(U).div(n(I).add(n(U).div(RV))),
                why: t("The wire carries less than the ammeter reads, not more.", "流过金属丝的电流比电流表读数小，不是大。"),
              },
            ],
            solution: t(
              `The voltmeter takes $\\frac{U}{R_V} = \\frac{${U}}{${show(RV)}} = ${show(n(U).div(RV))}\\ \\mathrm{A}$ of the ammeter's current, so the wire carries $I - \\frac{U}{R_V} = ${show(n(I).sub(n(U).div(RV)))}\\ \\mathrm{A}$:

$$R = \\frac{U}{I - U/R_V} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** It is a little more than the uncorrected $\\frac{U}{I} = ${show(n(U).div(n(I)))}\\ \\Omega$: the outside connection reads low. ✓`,
              `电压表分走电流 $\\frac{U}{R_V} = \\frac{${U}}{${show(RV)}} = ${show(n(U).div(RV))}\\ \\mathrm{A}$，流过金属丝的电流为 $I - \\frac{U}{R_V} = ${show(n(I).sub(n(U).div(RV)))}\\ \\mathrm{A}$：

$$R = \\frac{U}{I - U/R_V} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** 它略大于未修正的 $\\frac{U}{I} = ${show(n(U).div(n(I)))}\\ \\Omega$：外接法测量值偏小。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("With that resistance, what is the resistivity?", "用这个电阻值，电阻率是多少？"),
            answer: rho,
            unit: "Ω·m",
            mistakes: [
              { value: rho.mul(n(4)), why: t("The cross-section is $\\frac{\\pi d^2}{4}$.", "横截面积是 $\\frac{\\pi d^2}{4}$。") },
            ],
            solution: t(
              `With $d = ${show(n(d).div(n(1000)))}\\ \\mathrm{m}$ and $L = ${show(cm(n(L)))}\\ \\mathrm{m}$:

$$\\rho = \\frac{\\pi d^2 R}{4L} = \\frac{\\pi\\times(${show(n(d).div(n(1000)))})^2\\times${show(R)}}{4\\times${show(cm(n(L)))}} ${approx(rho)} ${qty(rho, "Ω·m")}.$$

**Check.** The resistivity is proportional to $R$, so it too is a little larger than the uncorrected value. ✓`,
              `$d = ${show(n(d).div(n(1000)))}\\ \\mathrm{m}$，$L = ${show(cm(n(L)))}\\ \\mathrm{m}$：

$$\\rho = \\frac{\\pi d^2 R}{4L} = \\frac{\\pi\\times(${show(n(d).div(n(1000)))})^2\\times${show(R)}}{4\\times${show(cm(n(L)))}} ${approx(rho)} ${qty(rho, "Ω·m")}.$$

**检验。** 电阻率与 $R$ 成正比，所以它也比未修正的值略大。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabResistivity asks the data of the experiment measuring a wire's resistivity. */
export const gaokaoLabResistivity = examTopic(
  "gaokao-lab-resistivity",
  t("Gaokao Lab: Resistivity of a Metal Wire", "高考实验：测量金属丝的电阻率"),
  t(
    "Exam questions on measuring a wire's resistivity: its resistance and resistivity from the readings, and the correction for the voltmeter's current.",
    "测量金属丝电阻率的高考题：由读数求电阻和电阻率，以及修正电压表分流的影响。",
  ),
  "electricity-and-magnetism",
  ["resistivity", "ammeters-and-voltmeters"],
  [],
  t(
    "Three instruments and one formula: the papers check the micrometer, the meters' connection and the arithmetic of $\\rho = \\frac{\\pi d^2R}{4L}$.",
    "三种仪器一个公式：高考考查螺旋测微器、电表的接法和 $\\rho = \\frac{\\pi d^2R}{4L}$ 的计算。",
  ),
  [wireKp, wireHarderKp],
);

// Emf and internal resistance

const cellCases = [
  ["0.20", "1.40", "0.40", "1.30"],
  ["0.10", "1.45", "0.50", "1.25"],
  ["0.20", "2.80", "0.60", "2.40"],
  ["0.15", "1.40", "0.45", "1.10"],
  ["0.30", "2.70", "0.50", "2.50"],
  ["0.10", "2.90", "0.40", "2.60"],
  ["0.20", "1.35", "0.50", "1.20"],
  ["0.25", "4.25", "0.50", "4.00"],
  ["0.10", "1.48", "0.30", "1.40"],
  ["0.40", "2.60", "0.80", "2.20"],
  ["0.20", "5.60", "0.50", "5.00"],
  ["0.15", "1.42", "0.35", "1.34"],
] as const;

const cellExplanation = t(
  `With a voltmeter across a cell and an ammeter in its circuit, the terminal voltage falls as the current grows: $U = E - Ir$. The $U$–$I$ graph is a straight line:

- it meets the $U$ axis at the **emf** $E$;
- its slope, in size, is the **internal resistance** $r = \\left|\\frac{\\Delta U}{\\Delta I}\\right|$.

A cell's internal resistance is small, so a fixed resistor $R_0$ is often put in series with it to make the line steeper; the slope then gives $r + R_0$.

> **Watch out.** The $U$ axis often starts above zero to spread the points; the line then meets the $I$ axis **not** at the short-circuit current. Use the slope, not that intercept.`,
  `电压表测电源两端电压、电流表测电路电流，路端电压随电流增大而减小：$U = E - Ir$。$U$–$I$ 图像是一条直线：

- 与 $U$ 轴的交点是**电动势** $E$；
- 斜率的绝对值是**内阻** $r = \\left|\\frac{\\Delta U}{\\Delta I}\\right|$。

干电池内阻较小，常串联一个定值电阻 $R_0$ 使图线更陡；这时斜率给出的是 $r + R_0$。

> **注意。** 为了使点分散，$U$ 轴常不从零开始，这时图线与 $I$ 轴的交点**不是**短路电流。要用斜率，不能用这个截距。`,
);

const cellScene = (I1: string, U1: string | Q, I2: string, U2: string | Q, R0?: number): Text =>
  t(
    `To measure a cell's emf and internal resistance${R0 === undefined ? "" : `, a protective resistor $R_0 = ${qty(R0, "Ω")}$ is put in series with the cell and the voltmeter is connected across both`}. Two readings are $I_1 = ${qty(I1, "A")}$, $U_1 = ${qty(U1, "V")}$ and $I_2 = ${qty(I2, "A")}$, $U_2 = ${qty(U2, "V")}$.`,
    `测电源的电动势和内阻${R0 === undefined ? "" : `，电源与保护电阻 $R_0 = ${qty(R0, "Ω")}$ 串联，电压表接在两者两端`}。两组读数为 $I_1 = ${qty(I1, "A")}$、$U_1 = ${qty(U1, "V")}$ 和 $I_2 = ${qty(I2, "A")}$、$U_2 = ${qty(U2, "V")}$。`,
  );

const cellKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Emf and internal resistance from two readings", "由两组读数求电动势和内阻"),
  explanation: cellExplanation,
  generate(rng) {
    const [I1, U1, I2, U2] = rng.cycle(cellCases);
    const r = n(U1)
      .sub(n(U2))
      .div(n(I2).sub(n(I1)));
    const E = n(U1).add(n(I1).mul(r));
    return multistep({ prompt: cellScene(I1, U1, I2, U2) }, [
      part(
        quantityProblem({
          prompt: t("What is the internal resistance?", "电源的内阻是多少？"),
          answer: r,
          unit: "Ω",
          mistakes: [
            {
              value: n(U1).div(n(I1)),
              why: t(
                "That is the external resistance at the first reading; use the change of $U$ with $I$.",
                "那是第一组读数时的外电阻；要用 $U$ 随 $I$ 的变化。",
              ),
            },
          ],
          solution: t(
            `Each reading satisfies $U = E - Ir$. Subtracting cancels $E$:

$$r = \\frac{U_1 - U_2}{I_2 - I_1} = \\frac{${U1} - ${U2}}{${I2} - ${I1}} ${approx(r)} ${qty(r, "Ω")}.$$

**Check.** The voltage fell as the current rose, so $r$ is positive. ✓`,
            `每组读数都满足 $U = E - Ir$。两式相减消去 $E$：

$$r = \\frac{U_1 - U_2}{I_2 - I_1} = \\frac{${U1} - ${U2}}{${I2} - ${I1}} ${approx(r)} ${qty(r, "Ω")}.$$

**检验。** 电流增大时电压减小，$r$ 为正。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the emf?", "电源的电动势是多少？"),
          answer: E,
          unit: "V",
          mistakes: [
            {
              value: n(U1),
              why: t(
                "The terminal voltage is less than the emf while current flows: add $Ir$.",
                "有电流时路端电压小于电动势：要加上 $Ir$。",
              ),
            },
          ],
          solution: t(
            `From the first reading:

$$E = U_1 + I_1r = ${U1} + ${I1}\\times${show(r)} ${approx(E)} ${qty(E, "V")}.$$

**Check.** The second reading gives the same: $${U2} + ${I2}\\times${show(r)} = ${show(n(U2).add(n(I2).mul(r)))}\\ \\mathrm{V}$. ✓`,
            `由第一组读数：

$$E = U_1 + I_1r = ${U1} + ${I1}\\times${show(r)} ${approx(E)} ${qty(E, "V")}.$$

**检验。** 用第二组读数结果相同：$${U2} + ${I2}\\times${show(r)} = ${show(n(U2).add(n(I2).mul(r)))}\\ \\mathrm{V}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const cellHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("With a protective resistor in series", "串联保护电阻时求内阻"),
  explanation: cellExplanation,
  generate(rng) {
    const [I1, U1, I2, U2] = rng.cycle(cellCases);
    const slope = n(U1)
      .sub(n(U2))
      .div(n(I2).sub(n(I1)));
    const R0 = rng.pick([1, 2]);
    const Ufix1 = n(U1).sub(n(I1).mul(n(R0)));
    const Ufix2 = n(U2).sub(n(I2).mul(n(R0)));
    const E = Ufix1.add(n(I1).mul(slope.add(n(R0))));
    return multistep({ prompt: cellScene(I1, Ufix1, I2, Ufix2, R0) }, [
      part(
        quantityProblem({
          prompt: t("What is the emf?", "电源的电动势是多少？"),
          answer: E,
          unit: "V",
          mistakes: [{ value: Ufix1, why: t("Add the voltage lost inside, $I(r + R_0)$.", "要加上 $I(r + R_0)$。") }],
          solution: t(
            `The voltmeter reads across the cell and $R_0$ together, so $U = E - I(r + R_0)$. The slope gives $r + R_0 = \\frac{${show(Ufix1)} - ${show(Ufix2)}}{${I2} - ${I1}} = ${show(slope.add(n(R0)))}\\ \\Omega$, and

$$E = U_1 + I_1(r + R_0) = ${show(Ufix1)} + ${I1}\\times${show(slope.add(n(R0)))} ${approx(E)} ${qty(E, "V")}.$$

**Check.** The second reading gives the same: $${show(Ufix2)} + ${I2}\\times${show(slope.add(n(R0)))} = ${show(Ufix2.add(n(I2).mul(slope.add(n(R0)))))}\\ \\mathrm{V}$. ✓`,
            `电压表测的是电源与 $R_0$ 两端的总电压，$U = E - I(r + R_0)$。由斜率得 $r + R_0 = \\frac{${show(Ufix1)} - ${show(Ufix2)}}{${I2} - ${I1}} = ${show(slope.add(n(R0)))}\\ \\Omega$，

$$E = U_1 + I_1(r + R_0) = ${show(Ufix1)} + ${I1}\\times${show(slope.add(n(R0)))} ${approx(E)} ${qty(E, "V")}.$$

**检验。** 用第二组读数结果相同：$${show(Ufix2)} + ${I2}\\times${show(slope.add(n(R0)))} = ${show(Ufix2.add(n(I2).mul(slope.add(n(R0)))))}\\ \\mathrm{V}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the cell's internal resistance?", "电源的内阻是多少？"),
          answer: slope,
          unit: "Ω",
          mistakes: [{ value: slope.add(n(R0)), why: t("The slope includes $R_0$: take it away.", "斜率包含了 $R_0$：要减去它。") }],
          solution: t(
            `The slope is $r + R_0$, so

$$r = ${show(slope.add(n(R0)))} - ${R0} ${approx(slope)} ${qty(slope, "Ω")}.$$

**Check.** Without $R_0$ the voltage would change only by $Ir$, $${show(slope.mul(n(I2).sub(n(I1))))}\\ \\mathrm{V}$ between the readings, too little to read well: that is why $R_0$ is added. ✓`,
            `斜率等于 $r + R_0$，所以

$$r = ${show(slope.add(n(R0)))} - ${R0} ${approx(slope)} ${qty(slope, "Ω")}.$$

**检验。** 没有 $R_0$ 时两组读数间电压只变化 $${show(slope.mul(n(I2).sub(n(I1))))}\\ \\mathrm{V}$，太小不易读准：这正是串联 $R_0$ 的原因。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLabEmfAndInternalResistance asks the data of the experiment measuring a cell's emf and internal resistance. */
export const gaokaoLabEmfAndInternalResistance = examTopic(
  "gaokao-lab-emf-and-internal-resistance",
  t("Gaokao Lab: Emf and Internal Resistance", "高考实验：测量电源的电动势和内阻"),
  t(
    "Exam questions on measuring a cell's emf and internal resistance from two readings, with and without a protective resistor.",
    "测量电源电动势和内阻的高考题：由两组读数求电动势和内阻，以及串联保护电阻时的处理。",
  ),
  "electricity-and-magnetism",
  ["measuring-emf-and-internal-resistance"],
  [],
  t(
    "The $U$–$I$ line of a cell gives two answers, its intercept and its slope; the papers ask both, and what a protective resistor changes.",
    "电源的 $U$–$I$ 图线给出两个结果：截距和斜率；高考考查两者，以及保护电阻带来的变化。",
  ),
  [cellKp, cellHarderKp],
);

// Measuring g with a pendulum

const pendulumCases = [
  ["97.00", "2.00", 50, "99.0"],
  ["98.20", "1.80", 40, "79.4"],
  ["88.50", "3.00", 50, "95.0"],
  ["79.00", "2.00", 30, "54.2"],
  ["99.10", "1.80", 50, "100.0"],
  ["63.00", "2.00", 50, "80.4"],
  ["120.00", "2.00", 30, "66.4"],
  ["69.00", "2.00", 40, "67.2"],
  ["49.10", "1.80", 50, "70.6"],
  ["148.50", "3.00", 30, "73.4"],
  ["58.00", "2.00", 50, "77.0"],
  ["109.00", "2.00", 40, "84.0"],
] as const;

const pendulumExplanation = t(
  `For a simple pendulum swinging through a small angle, $T = 2\\pi\\sqrt{\\frac{L}{g}}$, so $g = \\frac{4\\pi^2L}{T^2}$.

- The length $L$ runs from the point of suspension to the **centre** of the bob: the string's length plus the bob's radius.
- Time many oscillations, say $n$ in a time $t$, starting as the bob passes the lowest point: $T = \\frac{t}{n}$.
- Plotting $T^2$ against $L$ gives a line of slope $\\frac{4\\pi^2}{g}$. If $L$ was measured to the top of the bob, the line is shifted but its slope, and so $g$, is unchanged.

> **Watch out.** Counting "1" at the first pass through the lowest point and stopping at "$n$" times $n - 1$ oscillations, not $n$.`,
  `单摆小角度摆动时 $T = 2\\pi\\sqrt{\\frac{L}{g}}$，所以 $g = \\frac{4\\pi^2L}{T^2}$。

- 摆长 $L$ 是从悬点到摆球**球心**的距离：摆线长加上摆球半径。
- 测多次全振动的时间，如 $n$ 次用时 $t$，从摆球经过最低点时开始计时：$T = \\frac{t}{n}$。
- 作 $T^2$–$L$ 图像，斜率为 $\\frac{4\\pi^2}{g}$。若摆长量到了摆球上端，图线平移，但斜率不变，求得的 $g$ 也不变。

> **注意。** 摆球第一次经过最低点时数"1"、数到"$n$"时停表，只经历了 $n - 1$ 次全振动，不是 $n$ 次。`,
);

const pendulumKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The period and $g$ from a timed set of swings", "由计时求周期和重力加速度"),
  explanation: pendulumExplanation,
  generate(rng) {
    const [l, D, count, time] = rng.cycle(pendulumCases);
    const L = cm(n(l).add(n(D).div(n(2))));
    const T = n(time).div(n(count));
    const g = pi2.mul(L).div(T.pow(2));
    return multistep(
      {
        prompt: t(
          `In measuring $g$ with a pendulum, the string is $${qty(l, "cm")}$ long and the bob's diameter is $${qty(D, "cm")}$. The bob takes $${qty(time, "s")}$ for ${count} oscillations.`,
          `用单摆测重力加速度时，摆线长 $${qty(l, "cm")}$，摆球直径 $${qty(D, "cm")}$，摆球完成 ${count} 次全振动用时 $${qty(time, "s")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the period of the pendulum?", "单摆的周期是多少？"),
            answer: T,
            unit: "s",
            mistakes: [
              {
                value: n(time).div(n(count - 1)),
                why: t(`The bob made ${count} oscillations: divide by ${count}.`, `摆球完成了 ${count} 次全振动：除以 ${count}。`),
              },
            ],
            solution: t(
              `The period is the time for one oscillation:

$$T = \\frac{t}{n} = \\frac{${time}}{${count}} ${approx(T)} ${qty(T, "s")}.$$

**Check.** With $g \\approx 9.8\\ \\mathrm{m/s^2}$, $2\\pi\\sqrt{\\frac{L}{g}} = 2\\pi\\sqrt{\\frac{${show(L)}}{9.8}} ${approx(sci(2 * Math.PI * Math.sqrt(L.toNumber() / 9.8)))} ${show(sci(2 * Math.PI * Math.sqrt(L.toNumber() / 9.8)))}\\ \\mathrm{s}$, close to it. ✓`,
              `周期是完成一次全振动的时间：

$$T = \\frac{t}{n} = \\frac{${time}}{${count}} ${approx(T)} ${qty(T, "s")}.$$

**检验。** 取 $g \\approx 9.8\\ \\mathrm{m/s^2}$，$2\\pi\\sqrt{\\frac{L}{g}} = 2\\pi\\sqrt{\\frac{${show(L)}}{9.8}} ${approx(sci(2 * Math.PI * Math.sqrt(L.toNumber() / 9.8)))} ${show(sci(2 * Math.PI * Math.sqrt(L.toNumber() / 9.8)))}\\ \\mathrm{s}$，与之相近。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What value of $g$ does it give?", "测得的重力加速度是多少？"),
            answer: g,
            unit: "m/s^2",
            mistakes: [
              {
                value: pi2.mul(cm(n(l))).div(T.pow(2)),
                why: t("The length runs to the centre of the bob: add its radius.", "摆长要量到球心：要加上摆球半径。"),
              },
            ],
            solution: t(
              `The length is the string plus the bob's radius, $L = ${l} + ${show(n(D).div(n(2)))} = ${show(L.mul(n(100)))}\\ \\mathrm{cm}$. Then

$$g = \\frac{4\\pi^2L}{T^2} = \\frac{4\\pi^2\\times${show(L)}}{${show(T)}^2} ${approx(g)} ${qty(g, "m/s^2")}.$$

**Check.** It is close to $9.8\\ \\mathrm{m/s^2}$. ✓`,
              `摆长等于摆线长加摆球半径，$L = ${l} + ${show(n(D).div(n(2)))} = ${show(L.mul(n(100)))}\\ \\mathrm{cm}$。所以

$$g = \\frac{4\\pi^2L}{T^2} = \\frac{4\\pi^2\\times${show(L)}}{${show(T)}^2} ${approx(g)} ${qty(g, "m/s^2")}.$$

**检验。** 结果接近 $9.8\\ \\mathrm{m/s^2}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const graphCases = [
  ["0.50", "1.00", "4.00", "0.010"],
  ["0.60", "1.10", "4.02", "0.015"],
  ["0.40", "0.90", "4.04", "0.020"],
  ["0.70", "1.20", "4.00", "0.012"],
  ["0.50", "1.00", "4.04", "0.015"],
  ["0.80", "1.30", "4.02", "0.010"],
  ["0.45", "0.95", "4.00", "0.020"],
  ["0.55", "1.05", "4.04", "0.010"],
  ["0.65", "1.15", "4.02", "0.012"],
  ["0.75", "1.25", "4.00", "0.015"],
  ["0.40", "1.00", "4.02", "0.020"],
  ["0.50", "1.10", "4.04", "0.012"],
] as const;

/** pendulumGraphExplanation teaches the shifted $T^2$–$L$ line, without repeating the method of the first part. */
const pendulumGraphExplanation = t(
  `When the length is measured only to the **top** of the bob, every recorded $L$ is short by the bob's radius $r$, and the true relation is

$$T^2 = \\frac{4\\pi^2}{g}(L + r).$$

The $T^2$–$L$ graph is still a straight line of slope $k = \\frac{4\\pi^2}{g}$, only shifted sideways: it meets the $L$ axis at $L = -r$ instead of passing through the origin. So take $g = \\frac{4\\pi^2}{k}$ from the slope of two points, and find the radius from where the line would cross the axis, or from one point: $r = \\frac{T_1^2}{k} - L_1$.

> **Watch out.** $g = \\frac{4\\pi^2L}{T^2}$ from a single point is wrong here, because that $L$ is short by $r$; only the slope is untouched.`,
  `如果只量到摆球**上端**，记录的每个 $L$ 都比真实摆长少一个摆球半径 $r$，真实关系为

$$T^2 = \\frac{4\\pi^2}{g}(L + r).$$

$T^2$–$L$ 图像仍是斜率为 $k = \\frac{4\\pi^2}{g}$ 的直线，只是左右平移了：它与 $L$ 轴交于 $L = -r$，不再过原点。所以用两点求斜率得 $g = \\frac{4\\pi^2}{k}$；半径由图线与横轴的交点求，或由一个点求：$r = \\frac{T_1^2}{k} - L_1$。

> **注意。** 这里用单个点算 $g = \\frac{4\\pi^2L}{T^2}$ 是错的，因为这个 $L$ 少了 $r$；只有斜率不受影响。`,
);

const pendulumHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("$g$ and the bob's radius from a $T^2$–$L$ graph", "由 T²–L 图像求 g 和摆球半径"),
  explanation: pendulumGraphExplanation,
  generate(rng) {
    const [L1, L2, slope, radius] = rng.cycle(graphCases);
    const T1 = show(n(slope).mul(n(L1).add(n(radius))), 6);
    const T2 = show(n(slope).mul(n(L2).add(n(radius))), 6);
    const k = n(T2)
      .sub(n(T1))
      .div(n(L2).sub(n(L1)));
    const g = pi2.div(k);
    const r = n(T1).div(k).sub(n(L1)).mul(n(100));
    return multistep(
      {
        prompt: t(
          `A student measured the length $L$ of a pendulum from the point of suspension to the **top** of the bob, and plotted $T^2$ against $L$. The line passes through $L = ${qty(L1, "m")}$, $T^2 = ${qty(T1, "s^2")}$ and $L = ${qty(L2, "m")}$, $T^2 = ${qty(T2, "s^2")}$.`,
          `某同学把从悬点到摆球**上端**的距离作为摆长 $L$，作出 $T^2$–$L$ 图像。图线经过 $L = ${qty(L1, "m")}$、$T^2 = ${qty(T1, "s^2")}$ 和 $L = ${qty(L2, "m")}$、$T^2 = ${qty(T2, "s^2")}$ 两点。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What value of $g$ does the graph give?", "由图像求得的重力加速度是多少？"),
            answer: g,
            unit: "m/s^2",
            mistakes: [
              {
                value: pi2.mul(n(L1)).div(n(T1)),
                why: t("One point is shifted by the bob's radius: use the slope.", "单个点受摆球半径影响：要用斜率。"),
              },
            ],
            solution: t(
              `With the true length $L + r$, $T^2 = \\frac{4\\pi^2}{g}(L + r)$: the line's slope is still $k = \\frac{4\\pi^2}{g}$.

$$k = \\frac{${T2} - ${T1}}{${L2} - ${L1}} = ${show(k)}\\ \\mathrm{s^2/m}, \\qquad g = \\frac{4\\pi^2}{k} ${approx(g)} ${qty(g, "m/s^2")}.$$

**Check.** It is close to $9.8\\ \\mathrm{m/s^2}$: the mistake in the length did not spoil $g$. ✓`,
              `真实摆长为 $L + r$，$T^2 = \\frac{4\\pi^2}{g}(L + r)$：图线斜率仍是 $k = \\frac{4\\pi^2}{g}$。

$$k = \\frac{${T2} - ${T1}}{${L2} - ${L1}} = ${show(k)}\\ \\mathrm{s^2/m}, \\qquad g = \\frac{4\\pi^2}{k} ${approx(g)} ${qty(g, "m/s^2")}.$$

**检验。** 结果接近 $9.8\\ \\mathrm{m/s^2}$：摆长的错误没有影响 $g$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the bob's radius?", "摆球的半径是多少？"),
            answer: r,
            unit: "cm",
            mistakes: [
              {
                value: r.mul(n(-1)),
                why: t("The line meets the $L$ axis at $-r$; the radius is its size.", "图线与 $L$ 轴交于 $-r$；半径取其大小。"),
              },
            ],
            solution: t(
              `At $T^2 = 0$, $L + r = 0$: the line meets the $L$ axis at $-r$. From the first point, $L_1 + r = \\frac{T_1^2}{k}$:

$$r = \\frac{T_1^2}{k} - L_1 = \\frac{${T1}}{${show(k)}} - ${L1} ${approx(r.div(n(100)))} ${show(r.div(n(100)))}\\ \\mathrm{m} = ${qty(r, "cm")}.$$

**Check.** A bob a few centimetres across, as in the laboratory. ✓`,
              `$T^2 = 0$ 时 $L + r = 0$：图线与 $L$ 轴交于 $-r$。由第一个点 $L_1 + r = \\frac{T_1^2}{k}$：

$$r = \\frac{T_1^2}{k} - L_1 = \\frac{${T1}}{${show(k)}} - ${L1} ${approx(r.div(n(100)))} ${show(r.div(n(100)))}\\ \\mathrm{m} = ${qty(r, "cm")}.$$

**检验。** 摆球直径几厘米，与实验室用的相符。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabPendulum asks the data of the experiment measuring g with a simple pendulum. */
export const gaokaoLabPendulum = examTopic(
  "gaokao-lab-pendulum",
  t("Gaokao Lab: Measuring $g$ with a Pendulum", "高考实验：用单摆测量重力加速度"),
  t(
    "Exam questions on measuring $g$ with a pendulum: the period and $g$ from a timed set of swings, and $g$ and the bob's radius from a $T^2$–$L$ graph.",
    "用单摆测重力加速度的高考题：由计时求周期和 $g$，以及由 $T^2$–$L$ 图像求 $g$ 和摆球半径。",
  ),
  "waves-and-optics",
  ["simple-pendulum"],
  [],
  t(
    "The pendulum gives $g$ from a length and a time; the papers test the length to the bob's centre, the counting of swings and the graph that corrects both.",
    "单摆由长度和时间求 $g$；高考考查摆长量到球心、全振动的计数，以及能消除误差的图像法。",
  ),
  [pendulumKp, pendulumHarderKp],
);

// The wavelength of light by the double slit

const slitCases = [
  ["0.20", "0.80", 6, "12.0"],
  ["0.25", "1.00", 5, "9.6"],
  ["0.30", "0.90", 6, "9.0"],
  ["0.20", "1.00", 7, "18.0"],
  ["0.40", "1.20", 5, "6.6"],
  ["0.25", "0.75", 6, "8.4"],
  ["0.30", "1.20", 4, "6.6"],
  ["0.50", "1.00", 6, "6.0"],
  ["0.20", "0.60", 5, "7.2"],
  ["0.35", "0.70", 6, "5.5"],
  ["0.40", "1.00", 7, "8.7"],
  ["0.25", "1.20", 5, "10.4"],
] as const;

const slitExplanation = t(
  `In Young's experiment the bright fringes are evenly spaced, $\\Delta x = \\frac{L}{d}\\lambda$, with $d$ the slits' separation and $L$ the distance to the screen. So

$$\\lambda = \\frac{d\\,\\Delta x}{L}.$$

One fringe spacing is too small to measure well, so the distance $a$ from the 1st to the $n$th bright fringe is measured: it spans $n - 1$ spacings, $\\Delta x = \\frac{a}{n - 1}$.

> **Watch out.** From the 1st to the $n$th fringe there are $n - 1$ spacings, not $n$; and keep the units straight: $d$ and $\\Delta x$ in millimetres, $L$ in metres, $\\lambda$ in nanometres.`,
  `杨氏双缝实验中亮条纹等间距，$\\Delta x = \\frac{L}{d}\\lambda$，$d$ 为双缝间距，$L$ 为双缝到屏的距离。所以

$$\\lambda = \\frac{d\\,\\Delta x}{L}.$$

一个条纹间距太小不易测准，所以测第 1 条到第 $n$ 条亮纹间的距离 $a$：其中有 $n - 1$ 个间距，$\\Delta x = \\frac{a}{n - 1}$。

> **注意。** 第 1 条到第 $n$ 条亮纹之间有 $n - 1$ 个间距，不是 $n$ 个；注意单位：$d$ 和 $\\Delta x$ 以毫米计，$L$ 以米计，$\\lambda$ 以纳米计。`,
);

const slitScene = (d: string, L: string, count: number, a: string): Text =>
  t(
    `In the double-slit experiment the slits are $d = ${qty(d, "mm")}$ apart and the screen is $L = ${qty(L, "m")}$ away. The distance from the 1st bright fringe to the ${count}th is $${qty(a, "mm")}$.`,
    `双缝干涉实验中，双缝间距 $d = ${qty(d, "mm")}$，双缝到屏的距离 $L = ${qty(L, "m")}$。测得第 1 条亮纹到第 ${count} 条亮纹中心间的距离为 $${qty(a, "mm")}$。`,
  );

const slitKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Fringe spacing and the wavelength", "条纹间距与波长"),
  explanation: slitExplanation,
  generate(rng) {
    const [d, L, count, a] = rng.cycle(slitCases);
    const dx = n(a).div(n(count - 1));
    const lambda = n(d).mul(dx).div(n(L)).mul(n(1000000)).div(n(1000));
    return multistep({ prompt: slitScene(d, L, count, a) }, [
      part(
        quantityProblem({
          prompt: t("What is the spacing of the bright fringes?", "相邻亮纹的间距是多少？"),
          answer: dx,
          unit: "mm",
          mistakes: [
            {
              value: n(a).div(n(count)),
              why: t(
                `The 1st to the ${count}th fringe spans ${count - 1} spacings.`,
                `第 1 条到第 ${count} 条之间有 ${count - 1} 个间距。`,
              ),
            },
          ],
          solution: t(
            `From the 1st bright fringe to the ${count}th there are ${count - 1} spacings:

$$\\Delta x = \\frac{a}{n - 1} = \\frac{${a}}{${count - 1}} ${approx(dx)} ${qty(dx, "mm")}.$$

**Check.** ${count - 1} spacings of $${show(dx)}\\ \\mathrm{mm}$ make $${show(dx.mul(n(count - 1)))}\\ \\mathrm{mm}$. ✓`,
            `第 1 条到第 ${count} 条亮纹之间有 ${count - 1} 个间距：

$$\\Delta x = \\frac{a}{n - 1} = \\frac{${a}}{${count - 1}} ${approx(dx)} ${qty(dx, "mm")}.$$

**检验。** ${count - 1} 个 $${show(dx)}\\ \\mathrm{mm}$ 的间距共 $${show(dx.mul(n(count - 1)))}\\ \\mathrm{mm}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the wavelength of the light?", "光的波长是多少？"),
          answer: lambda,
          unit: "nm",
          mistakes: [
            {
              value: n(L).mul(dx).div(n(d)).mul(n(1000)),
              why: t(
                "$\\lambda = \\frac{d\\,\\Delta x}{L}$: the separation of the slits goes on top.",
                "$\\lambda = \\frac{d\\,\\Delta x}{L}$：双缝间距在分子上。",
              ),
            },
          ],
          solution: t(
            `With $d = ${show(n(d))}\\times10^{-3}\\ \\mathrm{m}$ and $\\Delta x = ${show(dx)}\\times10^{-3}\\ \\mathrm{m}$:

$$\\lambda = \\frac{d\\,\\Delta x}{L} = \\frac{${show(n(d))}\\times10^{-3}\\times${show(dx)}\\times10^{-3}}{${L}} ${approx(lambda)} ${qty(lambda, "nm")}.$$

**Check.** It lies in the visible range, $400$ to $760\\ \\mathrm{nm}$. ✓`,
            `$d = ${show(n(d))}\\times10^{-3}\\ \\mathrm{m}$，$\\Delta x = ${show(dx)}\\times10^{-3}\\ \\mathrm{m}$：

$$\\lambda = \\frac{d\\,\\Delta x}{L} = \\frac{${show(n(d))}\\times10^{-3}\\times${show(dx)}\\times10^{-3}}{${L}} ${approx(lambda)} ${qty(lambda, "nm")}.$$

**检验。** 结果在可见光范围 $400$ 到 $760\\ \\mathrm{nm}$ 之内。✓`,
          ),
        }),
      ),
    ]);
  },
};

const slitHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Changing the light and the distance to the screen", "换用另一种光并改变屏的距离"),
  explanation: slitExplanation,
  generate(rng) {
    const [d, L, count, a] = rng.cycle(slitCases);
    const dx = n(a).div(n(count - 1));
    const lambda = n(d).mul(dx).div(n(L)).mul(n(1000));
    const lambda2 = n(rng.pick([450, 500, 550, 600, 650]));
    const L2 = n(L).add(n(rng.pick(["0.20", "0.40", "-0.20"])));
    const dx2 = dx.mul(lambda2).div(lambda).mul(L2).div(n(L));
    return multistep(
      {
        prompt: t(
          `${slitScene(d, L, count, a).en} The filter is then changed for one passing light of $${qty(lambda2, "nm")}$, and the screen is moved to $${qty(L2, "m")}$ from the slits.`,
          `${slitScene(d, L, count, a)["zh-CN"]}然后换用透过波长为 $${qty(lambda2, "nm")}$ 的光的滤光片，并把屏移到距双缝 $${qty(L2, "m")}$ 处。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What was the wavelength of the first light?", "原来光的波长是多少？"),
            answer: lambda,
            unit: "nm",
            mistakes: [
              {
                value: n(d)
                  .mul(n(a).div(n(count)))
                  .div(n(L))
                  .mul(n(1000)),
                why: t(
                  `The 1st to the ${count}th fringe spans ${count - 1} spacings.`,
                  `第 1 条到第 ${count} 条之间有 ${count - 1} 个间距。`,
                ),
              },
            ],
            solution: t(
              `The spacing is $\\Delta x = \\frac{${a}}{${count - 1}} = ${show(dx)}\\ \\mathrm{mm}$, so

$$\\lambda = \\frac{d\\,\\Delta x}{L} = \\frac{${show(n(d))}\\times10^{-3}\\times${show(dx)}\\times10^{-3}}{${L}} ${approx(lambda)} ${qty(lambda, "nm")}.$$

**Check.** It lies in the visible range. ✓`,
              `间距 $\\Delta x = \\frac{${a}}{${count - 1}} = ${show(dx)}\\ \\mathrm{mm}$，所以

$$\\lambda = \\frac{d\\,\\Delta x}{L} = \\frac{${show(n(d))}\\times10^{-3}\\times${show(dx)}\\times10^{-3}}{${L}} ${approx(lambda)} ${qty(lambda, "nm")}.$$

**检验。** 结果在可见光范围之内。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the fringe spacing now?", "现在的条纹间距是多少？"),
            answer: dx2,
            unit: "mm",
            mistakes: [
              {
                value: dx.mul(lambda2).div(lambda),
                why: t("The screen moved too: $\\Delta x$ grows with $L$.", "屏也移动了：$\\Delta x$ 随 $L$ 增大。"),
              },
              {
                value: dx.mul(lambda).div(lambda2).mul(L2).div(n(L)),
                why: t("The spacing grows with the wavelength, not against it.", "间距随波长增大而增大。"),
              },
            ],
            solution: t(
              `The spacing $\\Delta x = \\frac{L}{d}\\lambda$ is proportional to both $L$ and $\\lambda$, with $d$ unchanged:

$$\\Delta x' = \\Delta x\\cdot\\frac{\\lambda'}{\\lambda}\\cdot\\frac{L'}{L} = ${show(dx)}\\times\\frac{${show(lambda2)}}{${show(lambda)}}\\times\\frac{${show(L2)}}{${L}} ${approx(dx2)} ${qty(dx2, "mm")}.$$

**Check.** Directly, $\\frac{L'\\lambda'}{d} = \\frac{${show(L2)}\\times${show(lambda2)}\\times10^{-9}}{${show(n(d))}\\times10^{-3}}\\ \\mathrm{m} ${approx(dx2.div(n(1000)))} ${show(dx2.div(n(1000)))}\\ \\mathrm{m}$. ✓`,
              `间距 $\\Delta x = \\frac{L}{d}\\lambda$ 与 $L$、$\\lambda$ 都成正比，$d$ 不变：

$$\\Delta x' = \\Delta x\\cdot\\frac{\\lambda'}{\\lambda}\\cdot\\frac{L'}{L} = ${show(dx)}\\times\\frac{${show(lambda2)}}{${show(lambda)}}\\times\\frac{${show(L2)}}{${L}} ${approx(dx2)} ${qty(dx2, "mm")}.$$

**检验。** 直接计算 $\\frac{L'\\lambda'}{d} = \\frac{${show(L2)}\\times${show(lambda2)}\\times10^{-9}}{${show(n(d))}\\times10^{-3}}\\ \\mathrm{m} ${approx(dx2.div(n(1000)))} ${show(dx2.div(n(1000)))}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabDoubleSlit asks the data of the double-slit experiment measuring the wavelength of light. */
export const gaokaoLabDoubleSlit = examTopic(
  "gaokao-lab-double-slit",
  t("Gaokao Lab: Wavelength by the Double Slit", "高考实验：用双缝干涉测光的波长"),
  t(
    "Exam questions on the double-slit experiment: the fringe spacing and the wavelength, and the spacing after changing the light and the screen's distance.",
    "用双缝干涉测光的波长的高考题：条纹间距和波长，以及换光、移屏后的条纹间距。",
  ),
  "waves-and-optics",
  ["measuring-the-wavelength-of-light"],
  ["double-slit-interference"],
  t(
    "The double slit turns a wavelength too small to see into a spacing a learner can measure; the papers ask the counting of fringes and the units.",
    "双缝干涉把看不见的波长变成可以测量的条纹间距；高考考查条纹的计数和单位换算。",
  ),
  [slitKp, slitHarderKp],
);

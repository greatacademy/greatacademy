import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a fourth set of exam topics of experiments.

const n = (x: number | string): Q => toQ(String(x));

// The half-deflection method

const halfExplanation = t(
  `The **half-deflection method** measures a meter's own resistance.

- **Galvanometer.** With a large rheostat in series, set the galvanometer to full scale $I_g$. Then connect a resistance box in parallel with it and adjust the box until the needle reads **half** scale. The box now carries the other half of the current, so $r_g = R_{\\text{box}}$. Connecting the box lowers the total resistance a little, so the total current rises and the box really carries more than half: the measured $r_g$ is slightly **too small**. A rheostat much larger than $r_g$ keeps the error small.
- **Voltmeter.** On a divider that holds a nearly constant voltage, put a resistance box in series with the voltmeter. With the box at zero the voltmeter reads full scale; when it reads half, $R_V = R_{\\text{box}}$, slightly **too large**.

A resistance box reads the sum of each dial's number times the factor of its dial: $0$, $5$, $2$ and $0$ on the $\\times 1000$, $\\times 100$, $\\times 10$ and $\\times 1$ dials make $520\\ \\Omega$.

Once the meter's resistance is known, it can be converted: a series resistor $R = \\dfrac{U}{I_g} - r_g$ makes a voltmeter of range $U$, and a voltmeter's range grows $n$-fold with $(n - 1)R_V$ in series.

> **Watch out.** The series resistor for a voltmeter is $\\dfrac{U}{I_g} - r_g$, not $\\dfrac{U}{I_g}$: the meter's own resistance is part of the total.`,
  `**半偏法**用来测电表的内阻。

- **电流表（表头）。** 与大阻值滑动变阻器串联，调到满偏 $I_g$；再把电阻箱与表头并联，调节电阻箱使表头**半偏**。此时电阻箱分去另一半电流，$r_g = R_{\\text{箱}}$。并联电阻箱后总电阻略减小，总电流略增大，电阻箱实际分得的电流多于一半，所以测量值略**偏小**。滑动变阻器的阻值远大于 $r_g$ 时误差小。
- **电压表。** 在输出电压几乎不变的分压电路中，把电阻箱与电压表串联。电阻箱为零时电压表满偏，调到半偏时 $R_V = R_{\\text{箱}}$，测量值略**偏大**。

电阻箱的读数是各旋钮示数乘以所在挡的倍率之和：$\\times 1000$、$\\times 100$、$\\times 10$、$\\times 1$ 挡分别指 $0$、$5$、$2$、$0$，读数为 $520\\ \\Omega$。

测出内阻后就能改装电表：串联 $R = \\dfrac{U}{I_g} - r_g$ 得到量程为 $U$ 的电压表；电压表串联 $(n - 1)R_V$，量程扩大为 $n$ 倍。

> **注意。** 改装电压表时串联的电阻是 $\\dfrac{U}{I_g} - r_g$，不是 $\\dfrac{U}{I_g}$：表头自身的电阻也计在总电阻中。`,
);

/** factors are the factors of a resistance box's four dials, the largest first. */
const factors = [1000, 100, 10, 1] as const;

/** dials says where a resistance box's four dials point to give r ohms, as an exam paper shows the box. */
const dials = (r: number): Text => {
  const d = factors.map((f) => Math.floor(r / f) % 10);
  const en = factors.map((f, i) => `$${d[i]}$ on the $\\times ${f}$ dial`);
  const zh = factors.map((f, i) => `$\\times ${f}$ 挡指 $${d[i]}$`);
  return t(`${en.slice(0, 3).join(", ")} and ${en[3]}`, zh.join("、"));
};

/** dialSum is the sum of the dials' numbers, the resistance of a box read without the factors. */
const dialSum = (r: number) => factors.reduce((s, f) => s + (Math.floor(r / f) % 10), 0);

const halfCases = [
  [100, 500, 3],
  [200, 100, 1],
  [500, 200, 5],
  [100, 1000, 10],
  [300, 50, 3],
  [1000, 30, 3],
  [50, 2000, 1],
  [200, 500, 3],
  [250, 400, 5],
  [500, 100, 15],
  [100, 800, 1],
  [1000, 100, 10],
] as const;

const halfKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A galvanometer by half deflection", "半偏法测表头内阻"),
  explanation: halfExplanation,
  generate(rng) {
    const [Ig, Rbox, U] = rng.cycle(halfCases);
    const R = n(U)
      .div(n(Ig).div(n(1e6)))
      .sub(n(Rbox));
    return multistep(
      {
        prompt: t(
          `A galvanometer of full-scale current $${qty(Ig, "µA")}$ is set to full scale through a large rheostat. A resistance box is then connected in parallel with it, and the needle falls to half scale when the box is set to ${dials(Rbox).en}. The galvanometer is then to be made into a voltmeter of range $${qty(U, "V")}$.`,
          `满偏电流为 $${qty(Ig, "µA")}$ 的表头通过大阻值滑动变阻器调到满偏。再把电阻箱与表头并联，电阻箱的 ${dials(Rbox)["zh-CN"]} 时指针恰好半偏。之后要把这个表头改装成量程为 $${qty(U, "V")}$ 的电压表。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the measured resistance of the galvanometer?", "表头内阻的测量值是多少？"),
            answer: n(Rbox),
            unit: "Ω",
            mistakes: [
              {
                value: n(Rbox).mul(n(2)),
                why: t(
                  "At half scale the box and the galvanometer carry equal currents, so their resistances are equal.",
                  "半偏时电阻箱与表头的电流相等，二者电阻相等。",
                ),
              },
              {
                value: dialSum(Rbox),
                why: t("Multiply each dial's number by the factor of its dial, then add.", "每个旋钮的示数要乘以所在挡的倍率，再相加。"),
              },
            ],
            solution: t(
              `The box reads the sum of each dial's number times its factor: $${qty(Rbox, "Ω")}$. With the rheostat large, the total current stays nearly $I_g$. Half goes through the galvanometer and half through the box, which share the same voltage, so

$$r_g = R_{\\text{box}} = ${qty(Rbox, "Ω")}.$$

**Check.** The true value is slightly larger, since connecting the box raises the total current a little. ✓`,
              `电阻箱的读数是各旋钮示数乘以倍率之和：$${qty(Rbox, "Ω")}$。滑动变阻器阻值很大，总电流几乎仍为 $I_g$。表头与电阻箱各分一半电流，两端电压相同，所以

$$r_g = R_{\\text{箱}} = ${qty(Rbox, "Ω")}.$$

**检验。** 并联电阻箱后总电流略增大，所以真实值略大于测量值。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What resistor must be connected in series to make the voltmeter?", "改装成电压表需要串联多大的电阻？"),
            answer: R,
            unit: "Ω",
            mistakes: [
              {
                value: n(U).div(n(Ig).div(n(1e6))),
                why: t("That is the total resistance; subtract the galvanometer's own.", "那是总电阻；还要减去表头内阻。"),
              },
            ],
            solution: t(
              `At full scale the whole voltmeter takes $${U}\\ \\mathrm{V}$ with $I_g$ flowing, so its total resistance is $\\dfrac{U}{I_g}$:

$$R = \\frac{U}{I_g} - r_g = \\frac{${U}}{${Ig}\\times10^{-6}} - ${Rbox} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** $I_g(R + r_g) = ${U}\\ \\mathrm{V}$, the range. ✓`,
              `满偏时整个电压表两端电压为 $${U}\\ \\mathrm{V}$、电流为 $I_g$，总电阻为 $\\dfrac{U}{I_g}$：

$$R = \\frac{U}{I_g} - r_g = \\frac{${U}}{${Ig}\\times10^{-6}} - ${Rbox} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** $I_g(R + r_g) = ${U}\\ \\mathrm{V}$，正是量程。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const voltCases = [
  [3000, 3, 5],
  [2000, 1, 3],
  [5000, 3, 4],
  [1500, "1.5", 10],
  [3000, 3, 4],
  [6000, 6, 3],
  [2500, "2.5", 6],
  [4000, 2, 5],
  [1000, 1, 15],
  [3000, "1.5", 2],
  [8000, 4, 3],
  [5000, 5, 2],
] as const;

const halfHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A voltmeter by half deflection", "半偏法测电压表内阻"),
  explanation: halfExplanation,
  generate(rng) {
    const [Rbox, Uv, k] = rng.cycle(voltCases);
    const R = n(Rbox).mul(n(k - 1));
    return multistep(
      {
        prompt: t(
          `A voltmeter of range $${qty(Uv, "V")}$ is in series with a resistance box across a divider that holds a nearly constant voltage. With the box at zero the voltmeter reads full scale; it reads half scale when the box is set to ${dials(Rbox).en}. The voltmeter's range is then to be made $${k}$ times larger.`,
          `量程为 $${qty(Uv, "V")}$ 的电压表与电阻箱串联，接在输出电压几乎不变的分压电路上。电阻箱为零时电压表满偏；电阻箱调到 ${dials(Rbox)["zh-CN"]} 时电压表半偏。之后要把电压表的量程扩大为原来的 $${k}$ 倍。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the measured resistance of the voltmeter?", "电压表内阻的测量值是多少？"),
            answer: n(Rbox),
            unit: "Ω",
            mistakes: [
              {
                value: n(Rbox).div(n(2)),
                why: t(
                  "At half scale the box takes as much voltage as the voltmeter: they are equal.",
                  "半偏时电阻箱与电压表分得的电压相等，二者电阻相等。",
                ),
              },
              {
                value: dialSum(Rbox),
                why: t("Multiply each dial's number by the factor of its dial, then add.", "每个旋钮的示数要乘以所在挡的倍率，再相加。"),
              },
            ],
            solution: t(
              `The box reads the sum of each dial's number times its factor: $${qty(Rbox, "Ω")}$. The divider's voltage stays $${Uv}\\ \\mathrm{V}$. At half scale the voltmeter takes $${show(n(Uv).div(n(2)))}\\ \\mathrm{V}$ and the box the same, with the same current through both, so

$$R_V = R_{\\text{box}} = ${qty(Rbox, "Ω")}.$$

**Check.** In fact the divider's voltage rises a little when the box is added, so the box takes slightly more than half, and the measurement is slightly too large. ✓`,
              `电阻箱的读数是各旋钮示数乘以倍率之和：$${qty(Rbox, "Ω")}$。分压电路的输出电压保持 $${Uv}\\ \\mathrm{V}$。半偏时电压表分得 $${show(n(Uv).div(n(2)))}\\ \\mathrm{V}$，电阻箱也分得同样多，电流相同，所以

$$R_V = R_{\\text{箱}} = ${qty(Rbox, "Ω")}.$$

**检验。** 实际上串入电阻箱后分压电路的输出电压略升高，电阻箱分得的电压略多于一半，测量值略偏大。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `What resistor must be put in series to make the range $${show(n(Uv).mul(n(k)))}\\ \\mathrm{V}$?`,
              `把量程改为 $${show(n(Uv).mul(n(k)))}\\ \\mathrm{V}$，需要串联多大的电阻？`,
            ),
            answer: R,
            unit: "Ω",
            mistakes: [
              {
                value: n(Rbox).mul(n(k)),
                why: t("That is the new total; the voltmeter supplies $R_V$ of it.", "那是新的总电阻；其中 $R_V$ 由电压表自己提供。"),
              },
            ],
            solution: t(
              `At full scale the voltmeter still takes $${Uv}\\ \\mathrm{V}$; the series resistor must take the other $${show(n(Uv).mul(n(k - 1)))}\\ \\mathrm{V}$, $${k - 1}$ times as much, with the same current:

$$R = (n - 1)R_V = ${k - 1}\\times${Rbox} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** The total, $${show(n(Rbox).mul(n(k)))}\\ \\Omega$, is $${k}$ times $R_V$. ✓`,
              `满偏时电压表仍分得 $${Uv}\\ \\mathrm{V}$，串联电阻要分得其余的 $${show(n(Uv).mul(n(k - 1)))}\\ \\mathrm{V}$，是它的 $${k - 1}$ 倍，电流相同：

$$R = (n - 1)R_V = ${k - 1}\\times${Rbox} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** 总电阻 $${show(n(Rbox).mul(n(k)))}\\ \\Omega$ 是 $R_V$ 的 $${k}$ 倍。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabHalfDeflection asks the resistance of a galvanometer or voltmeter by half deflection, and converting the meter. */
export const gaokaoLabHalfDeflection = examTopic(
  "gaokao-lab-half-deflection",
  t("Gaokao Lab: The Half-Deflection Method", "高考实验：半偏法测电表内阻"),
  t(
    "Exam questions on the half-deflection method: the resistance of a galvanometer and of a voltmeter, the sign of the error, and converting the meter to a new range.",
    "半偏法的高考实验题：测表头和电压表的内阻、误差的方向，以及把电表改装成新的量程。",
  ),
  "electricity-and-magnetism",
  ["ammeters-and-voltmeters"],
  [],
  t("Half the reading, equal resistances: the papers measure a meter, then convert it.", "半偏时电阻相等：高考先测电表内阻，再改装电表。"),
  [halfKp, halfHarderKp],
);

// The bridge

const bridgeExplanation = t(
  `In a **bridge**, two branches in parallel each hold two resistors, and a galvanometer joins their midpoints. When the galvanometer reads **zero**, the midpoints are at the same potential, and the resistors are in proportion:

$$\\frac{R_1}{R_2} = \\frac{R_3}{R_x} \\quad\\Rightarrow\\quad R_x = \\frac{R_2R_3}{R_1}.$$

In a **slide-wire bridge**, one branch is a uniform wire $100\\ \\mathrm{cm}$ long and a sliding contact divides it into lengths $L_1$ and $L_2$ whose resistances are in the ratio of the lengths, so a known $R_0$ and the unknown $R_x$ in the other branch give $R_x = R_0\\dfrac{L_1}{L_2}$, where $L_1$ is the part next to $R_x$. At balance no current flows through the galvanometer, so its own resistance does not matter.

> **Watch out.** Pair each resistor with the length on its own side of the bridge: swapping them inverts the ratio.`,
  `**电桥**由两条并联支路组成，每条支路上有两个电阻，检流计连接两支路的中点。检流计示数为**零**时，两中点电势相等，电阻成比例：

$$\\frac{R_1}{R_2} = \\frac{R_3}{R_x} \\quad\\Rightarrow\\quad R_x = \\frac{R_2R_3}{R_1}.$$

**滑线电桥**中，一条支路是长 $100\\ \\mathrm{cm}$ 的均匀电阻丝，滑动触头把它分成 $L_1$ 和 $L_2$ 两段，电阻之比等于长度之比，另一支路是已知电阻 $R_0$ 和待测 $R_x$，于是 $R_x = R_0\\dfrac{L_1}{L_2}$，$L_1$ 是与 $R_x$ 同侧的一段。平衡时检流计中没有电流，所以它的内阻不影响结果。

> **注意。** 每个电阻要与电桥同侧的那段长度对应：对应错了，比值就颠倒了。`,
);

const wireCases = [
  [10, 60],
  [12, 40],
  [30, 25],
  [5, 80],
  [15, 40],
  [20, 60],
  [40, 20],
  [6, 75],
  [24, 25],
  [9, 40],
  [8, 80],
  [45, 40],
] as const;

const bridgeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The slide-wire bridge", "滑线电桥"),
  explanation: bridgeExplanation,
  generate(rng) {
    const [R0, L1] = rng.cycle(wireCases);
    const Rx = n(R0)
      .mul(n(L1))
      .div(n(100 - L1));
    return multistep(
      {
        prompt: t(
          `In a slide-wire bridge, a standard resistor $R_0 = ${R0}\\ \\Omega$ and an unknown $R_x$ form one branch, and a uniform wire $100\\ \\mathrm{cm}$ long the other. The galvanometer reads zero when the contact is $${L1}\\ \\mathrm{cm}$ from the end of the wire on $R_x$'s side.`,
          `滑线电桥中，标准电阻 $R_0 = ${R0}\\ \\Omega$ 与待测电阻 $R_x$ 组成一条支路，长 $100\\ \\mathrm{cm}$ 的均匀电阻丝组成另一条支路。触头距电阻丝 $R_x$ 一侧的端点 $${L1}\\ \\mathrm{cm}$ 时，检流计示数为零。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is $R_x$?", "$R_x$ 是多少？"),
            answer: Rx,
            unit: "Ω",
            mistakes: [
              {
                value: n(R0)
                  .mul(n(100 - L1))
                  .div(n(L1)),
                why: t("Pair $R_x$ with the length on its own side, $L_1$.", "$R_x$ 要与同侧的长度 $L_1$ 对应。"),
              },
            ],
            solution: t(
              `At balance the ratio of the resistances equals the ratio of the lengths on the same sides:

$$\\frac{R_x}{R_0} = \\frac{L_1}{L_2} = \\frac{${L1}}{${100 - L1}} \\quad\\Rightarrow\\quad R_x ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**Check.** ${L1 > 50 ? `$L_1$ is the longer part, so $R_x$ is larger than $R_0$` : `$L_1$ is the shorter part, so $R_x$ is smaller than $R_0$`}. ✓`,
              `平衡时，同侧电阻之比等于长度之比：

$$\\frac{R_x}{R_0} = \\frac{L_1}{L_2} = \\frac{${L1}}{${100 - L1}} \\quad\\Rightarrow\\quad R_x ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**检验。** ${L1 > 50 ? "$L_1$ 是较长的一段，所以 $R_x$ 大于 $R_0$" : "$L_1$ 是较短的一段，所以 $R_x$ 小于 $R_0$"}。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `$R_0$ and $R_x$ are swapped. How far from the same end of the wire is the new balance point?`,
              `把 $R_0$ 与 $R_x$ 对调。新的平衡点距电阻丝同一端点多远？`,
            ),
            answer: n(100 - L1),
            unit: "cm",
            mistakes: [
              {
                value: n(L1),
                why: t("Swapping the resistors inverts the ratio: the balance point moves.", "对调电阻后比值颠倒，平衡点移动了。"),
              },
            ],
            solution: t(
              `Now $R_0$ is on the side of that end, so $\\dfrac{L_1'}{L_2'} = \\dfrac{R_0}{R_x} = \\dfrac{${100 - L1}}{${L1}}$, and

$$L_1' ${approx(n(100 - L1))} ${qty(100 - L1, "cm")}.$$

**Check.** Taking the mean of two such readings is a standard way of cancelling an uneven wire. ✓`,
              `现在 $R_0$ 在该端点一侧，$\\dfrac{L_1'}{L_2'} = \\dfrac{R_0}{R_x} = \\dfrac{${100 - L1}}{${L1}}$，所以

$$L_1' ${approx(n(100 - L1))} ${qty(100 - L1, "cm")}.$$

**检验。** 对调后两次测量取平均，是消除电阻丝不均匀影响的常用方法。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const boxCases = [
  [100, 200, 50, 6],
  [100, 300, 20, 4],
  [50, 100, 40, 6],
  [200, 100, 60, 3],
  [10, 20, 15, 9],
  [100, 50, 80, 6],
  [40, 100, 20, 5],
  [300, 100, 90, 6],
  [20, 50, 30, 9],
  [500, 200, 250, 12],
  [60, 90, 40, 5],
  [80, 200, 16, 7],
] as const;

const bridgeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A bridge of resistance boxes", "电阻箱组成的电桥"),
  explanation: bridgeExplanation,
  generate(rng) {
    const [R1, R2, R3, E] = rng.cycle(boxCases);
    const Rx = n(R2).mul(n(R3)).div(n(R1));
    const I = n(E).div(n(R3).add(Rx));
    return multistep(
      {
        prompt: t(
          `A bridge has $R_1 = ${R1}\\ \\Omega$ and $R_2 = ${R2}\\ \\Omega$ in series in one branch, and a resistance box $R_3$ and the unknown $R_x$ in series in the other, with a galvanometer between the midpoints. The galvanometer reads zero when $R_3 = ${R3}\\ \\Omega$. The bridge is driven by a source of $${qty(E, "V")}$ with negligible internal resistance.`,
          `电桥的一条支路是串联的 $R_1 = ${R1}\\ \\Omega$ 和 $R_2 = ${R2}\\ \\Omega$，另一条支路是串联的电阻箱 $R_3$ 和待测电阻 $R_x$，检流计接在两支路中点之间。$R_3 = ${R3}\\ \\Omega$ 时检流计示数为零。电桥由 $${qty(E, "V")}$、内阻不计的电源供电。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is $R_x$?", "$R_x$ 是多少？"),
            answer: Rx,
            unit: "Ω",
            mistakes: [
              {
                value: n(R1).mul(n(R3)).div(n(R2)),
                why: t(
                  "$\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_x}$: $R_x = \\dfrac{R_2R_3}{R_1}$.",
                  "$\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_x}$：$R_x = \\dfrac{R_2R_3}{R_1}$。",
                ),
              },
            ],
            solution: t(
              `At balance the midpoints share a potential, so each branch is divided in the same ratio:

$$\\frac{R_1}{R_2} = \\frac{R_3}{R_x} \\quad\\Rightarrow\\quad R_x = \\frac{R_2R_3}{R_1} = \\frac{${R2}\\times${R3}}{${R1}} ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**Check.** $\\dfrac{${R1}}{${R2}} = \\dfrac{${R3}}{${show(Rx)}}$. ✓`,
              `平衡时两中点电势相等，两支路按同样的比例分压：

$$\\frac{R_1}{R_2} = \\frac{R_3}{R_x} \\quad\\Rightarrow\\quad R_x = \\frac{R_2R_3}{R_1} = \\frac{${R2}\\times${R3}}{${R1}} ${approx(Rx)} ${qty(Rx, "Ω")}.$$

**检验。** $\\dfrac{${R1}}{${R2}} = \\dfrac{${R3}}{${show(Rx)}}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What current flows through $R_x$ at balance?", "平衡时通过 $R_x$ 的电流是多大？"),
            answer: I,
            unit: "A",
            mistakes: [
              {
                value: n(E).div(Rx),
                why: t(
                  "$R_x$ shares its branch with $R_3$: no current crosses the galvanometer.",
                  "$R_x$ 与 $R_3$ 在同一支路上串联：检流计中没有电流。",
                ),
              },
            ],
            solution: t(
              `No current crosses the galvanometer, so $R_3$ and $R_x$ carry the same current, with the full $${E}\\ \\mathrm{V}$ across them:

$$I = \\frac{E}{R_3 + R_x} = \\frac{${E}}{${R3} + ${show(Rx)}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** The other branch carries $\\dfrac{${E}}{${R1 + R2}}\\ \\mathrm{A}$, independently. ✓`,
              `检流计中没有电流，$R_3$ 与 $R_x$ 电流相同，两端总电压为 $${E}\\ \\mathrm{V}$：

$$I = \\frac{E}{R_3 + R_x} = \\frac{${E}}{${R3} + ${show(Rx)}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 另一支路的电流是 $\\dfrac{${E}}{${R1 + R2}}\\ \\mathrm{A}$，与它互不影响。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabBridge asks an unknown resistance from a balanced slide-wire or box bridge. */
export const gaokaoLabBridge = examTopic(
  "gaokao-lab-bridge",
  t("Gaokao Lab: Measuring Resistance with a Bridge", "高考实验：电桥法测电阻"),
  t(
    "Exam questions on bridges: an unknown resistance from the balance point of a slide-wire bridge and of a bridge of resistance boxes, swapping the arms, and the currents at balance.",
    "电桥的高考实验题：由滑线电桥和电阻箱电桥的平衡点求待测电阻、对调桥臂，以及平衡时的电流。",
  ),
  "electricity-and-magnetism",
  ["resistance-and-ohms-law"],
  [],
  t(
    "Zero on the galvanometer, resistors in proportion: the papers balance the bridge and ask the unknown.",
    "检流计示数为零，电阻成比例：高考让电桥平衡，求待测电阻。",
  ),
  [bridgeKp, bridgeHarderKp],
);

// Photogates

const gateExplanation = t(
  `A **photogate** times how long a narrow card of width $d$ blocks its beam. The time $\\Delta t$ is so short that the average speed over it stands for the speed at the gate:

$$v = \\frac{d}{\\Delta t}.$$

With $d$ in millimetres and $\\Delta t$ in milliseconds, $\\dfrac{d}{\\Delta t}$ is already in metres per second. Two gates a distance $L$ apart give the acceleration from $v_2^2 - v_1^2 = 2aL$:

$$a = \\frac{v_2^2 - v_1^2}{2L}.$$

A narrower card gives a speed nearer the true instantaneous one.

> **Watch out.** The formula has $2L$ in the denominator, and squares of the speeds, not the square of their difference.`,
  `**光电门**记录宽为 $d$ 的遮光条挡光的时间 $\\Delta t$。挡光时间极短，这段时间内的平均速度可以代表通过光电门时的瞬时速度：

$$v = \\frac{d}{\\Delta t}.$$

$d$ 以毫米、$\\Delta t$ 以毫秒为单位时，$\\dfrac{d}{\\Delta t}$ 的单位恰好是米每秒。两个光电门相距 $L$，由 $v_2^2 - v_1^2 = 2aL$ 得加速度

$$a = \\frac{v_2^2 - v_1^2}{2L}.$$

遮光条越窄，测得的速度越接近真实的瞬时速度。

> **注意。** 分母是 $2L$；分子是速度的平方之差，而不是速度差的平方。`,
);

const gateCases = [
  [5, 5, "2.5", "0.5"],
  [6, 6, 3, "0.75"],
  [4, 4, 2, "0.3"],
  [10, 10, 4, "0.5"],
  [5, 10, 5, "0.3"],
  [8, 8, 4, "0.6"],
  [12, 8, 6, "0.5"],
  [5, 4, "2.5", "0.4"],
  [6, 4, 3, "0.35"],
  [10, 5, 4, "0.45"],
  [9, 6, 3, "0.9"],
  [10, 8, 5, "0.39"],
] as const;

const gateKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Acceleration on an air track", "气垫导轨上的加速度"),
  explanation: gateExplanation,
  generate(rng) {
    const [d, t1, t2, L] = rng.cycle(gateCases);
    const v1 = n(d).div(n(t1));
    const v2 = n(d).div(n(t2));
    const a = v2
      .mul(v2)
      .sub(v1.mul(v1))
      .div(n(L).mul(n(2)));
    return multistep(
      {
        prompt: t(
          `A glider carrying a card $${qty(d, "mm")}$ wide accelerates along an air track through two photogates $${qty(L, "m")}$ apart. The card blocks the first gate for $${qty(t1, "ms")}$ and the second for $${qty(t2, "ms")}$.`,
          `滑块上装有宽 $${qty(d, "mm")}$ 的遮光条，沿气垫导轨加速通过相距 $${qty(L, "m")}$ 的两个光电门。遮光条通过第一个光电门的挡光时间为 $${qty(t1, "ms")}$，通过第二个的为 $${qty(t2, "ms")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast is the glider moving at the second gate?", "滑块通过第二个光电门时的速度是多大？"),
            answer: v2,
            unit: "m/s",
            mistakes: [{ value: v1, why: t("That is the speed at the first gate.", "那是通过第一个光电门时的速度。") }],
            solution: t(
              `The card's average speed while it blocks the beam stands for the glider's speed there:

$$v_2 = \\frac{d}{\\Delta t_2} = \\frac{${d}\\ \\mathrm{mm}}{${t2}\\ \\mathrm{ms}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** It is faster than at the first gate, $${show(v1)}\\ \\mathrm{m/s}$, as the glider is speeding up. ✓`,
              `遮光条挡光时间内的平均速度可以代表滑块在该处的速度：

$$v_2 = \\frac{d}{\\Delta t_2} = \\frac{${d}\\ \\mathrm{mm}}{${t2}\\ \\mathrm{ms}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** 比通过第一个光电门时的 $${show(v1)}\\ \\mathrm{m/s}$ 快，滑块在加速。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the glider's acceleration?", "滑块的加速度是多大？"),
            answer: a,
            unit: "m/s^2",
            mistakes: [{ value: a.mul(n(2)), why: t("$v_2^2 - v_1^2 = 2aL$: divide by $2L$.", "$v_2^2 - v_1^2 = 2aL$：要除以 $2L$。") }],
            solution: t(
              `With $v_1 = \\dfrac{${d}}{${t1}} = ${show(v1)}\\ \\mathrm{m/s}$ and $v_2 = ${show(v2)}\\ \\mathrm{m/s}$,

$$a = \\frac{v_2^2 - v_1^2}{2L} = \\frac{${show(v2)}^2 - ${show(v1)}^2}{2\\times${L}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Positive: the glider speeds up between the gates. ✓`,
              `$v_1 = \\dfrac{${d}}{${t1}} = ${show(v1)}\\ \\mathrm{m/s}$，$v_2 = ${show(v2)}\\ \\mathrm{m/s}$，

$$a = \\frac{v_2^2 - v_1^2}{2L} = \\frac{${show(v2)}^2 - ${show(v1)}^2}{2\\times${L}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 结果为正：滑块在两光电门之间加速。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const fallCases = [
  [10, 5, "2.5"],
  [10, 4, 2],
  [8, 4, 2],
  [12, 6, 3],
  [10, 5, 2],
  [9, "4.5", "2.25"],
  [10, 10, 4],
  [6, 3, 2],
  [12, 4, 3],
  [10, 8, 4],
  [8, 2, "1.6"],
  [15, 5, 3],
] as const;

const gateHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Measuring $g$ with two photogates", "用两个光电门测重力加速度"),
  explanation: gateExplanation,
  generate(rng) {
    const [d, t1, t2] = rng.cycle(fallCases);
    const v1 = n(d).div(n(t1));
    const v2 = n(d).div(n(t2));
    const h = Math.round(((v2.toNumber() ** 2 - v1.toNumber() ** 2) / 19.4) * 100) / 100;
    const g = v2
      .mul(v2)
      .sub(v1.mul(v1))
      .div(n(h).mul(n(2)));
    return multistep(
      {
        prompt: t(
          `A steel ball $${qty(d, "mm")}$ across falls through two photogates, one $${qty(h, "m")}$ above the other. It blocks the upper gate for $${qty(t1, "ms")}$ and the lower for $${qty(t2, "ms")}$.`,
          `直径为 $${qty(d, "mm")}$ 的小钢球竖直下落，先后通过上下相距 $${qty(h, "m")}$ 的两个光电门，挡光时间分别为 $${qty(t1, "ms")}$ 和 $${qty(t2, "ms")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast is the ball moving at the lower gate?", "小球通过下面的光电门时的速度是多大？"),
            answer: v2,
            unit: "m/s",
            mistakes: [{ value: v1, why: t("That is the speed at the upper gate.", "那是通过上面光电门时的速度。") }],
            solution: t(
              `$$v_2 = \\frac{d}{\\Delta t_2} = \\frac{${d}\\ \\mathrm{mm}}{${t2}\\ \\mathrm{ms}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** Faster than at the upper gate, $${show(v1)}\\ \\mathrm{m/s}$, as it should be for a falling ball. ✓`,
              `$$v_2 = \\frac{d}{\\Delta t_2} = \\frac{${d}\\ \\mathrm{mm}}{${t2}\\ \\mathrm{ms}} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** 比通过上面光电门时的 $${show(v1)}\\ \\mathrm{m/s}$ 快，下落的小球理应如此。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What value of $g$ does this give?", "由此测得的重力加速度是多少？"),
            answer: g,
            unit: "m/s^2",
            mistakes: [{ value: g.mul(n(2)), why: t("$v_2^2 - v_1^2 = 2gh$: divide by $2h$.", "$v_2^2 - v_1^2 = 2gh$：要除以 $2h$。") }],
            solution: t(
              `Free fall is uniform acceleration with $a = g$:

$$g = \\frac{v_2^2 - v_1^2}{2h} = \\frac{${show(v2)}^2 - ${show(v1)}^2}{2\\times${h}} ${approx(g)} ${qty(g, "m/s^2")}.$$

**Check.** Close to $9.8\\ \\mathrm{m/s^2}$; air resistance and the ball's size make small errors. ✓`,
              `自由落体是加速度为 $g$ 的匀加速运动：

$$g = \\frac{v_2^2 - v_1^2}{2h} = \\frac{${show(v2)}^2 - ${show(v1)}^2}{2\\times${h}} ${approx(g)} ${qty(g, "m/s^2")}.$$

**检验。** 接近 $9.8\\ \\mathrm{m/s^2}$；空气阻力和小球的大小会带来小的误差。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabPhotogates asks speeds from photogate times, the acceleration of a glider, and g from a falling ball. */
export const gaokaoLabPhotogates = examTopic(
  "gaokao-lab-photogates",
  t("Gaokao Lab: Photogates", "高考实验：光电门测速度与加速度"),
  t(
    "Exam questions on photogates: speeds from blocking times, the acceleration of a glider between two gates, and the acceleration of free fall from a ball dropped through two gates.",
    "光电门的高考实验题：由挡光时间求速度、两光电门间滑块的加速度，以及小球通过两个光电门测重力加速度。",
  ),
  "mechanics",
  ["equations-of-uniform-acceleration"],
  [],
  t(
    "Width over time, then $v_2^2 - v_1^2 = 2aL$: the papers time a card and ask the acceleration.",
    "宽度除以时间，再用 $v_2^2 - v_1^2 = 2aL$：高考记录挡光时间，求加速度。",
  ),
  [gateKp, gateHarderKp],
);

// The coefficient of friction

const muExplanation = t(
  `Two ways of measuring the coefficient of sliding friction $\\mu$:

- **A block pulled by a hanging weight.** A block of mass $M$ on a level board is pulled through a pulley by a hanging mass $m$, and its acceleration $a$ is measured. For the two together, $mg - \\mu Mg = (M + m)a$, so
$$\\mu = \\frac{mg - (M + m)a}{Mg},$$
and the cord's tension is $T = m(g - a)$, less than $mg$.
- **The board pulled out.** The block is held by a spring scale fixed to the wall while the board is pulled out from under it. The block stays still, so the scale reads the sliding friction, $F = \\mu Mg$, **however** the board is pulled.

> **Watch out.** With the hanging weight, the cord's tension is not $mg$: the weight accelerates, so $T = m(g - a)$.`,
  `测动摩擦因数 $\\mu$ 的两种方法：

- **悬挂重物拉木块。** 水平木板上质量为 $M$ 的木块通过定滑轮被质量为 $m$ 的重物拉动，测出加速度 $a$。对整体，$mg - \\mu Mg = (M + m)a$，所以
$$\\mu = \\frac{mg - (M + m)a}{Mg},$$
绳的拉力 $T = m(g - a)$，小于 $mg$。
- **拉动木板。** 木块用固定在墙上的弹簧测力计拉住，把木板从木块下抽出。木块静止，测力计的示数等于滑动摩擦力 $F = \\mu Mg$，与木板怎样运动**无关**。

> **注意。** 用悬挂重物时，绳的拉力不等于 $mg$：重物在加速，$T = m(g - a)$。`,
);

const pullCases = [
  ["0.5", "0.2", 1],
  ["0.4", "0.1", "0.5"],
  ["0.6", "0.3", 2],
  ["0.8", "0.2", "0.8"],
  [1, "0.3", "1.5"],
  ["0.5", "0.25", 2],
  ["0.3", "0.1", 1],
  ["0.6", "0.2", 1],
  ["0.4", "0.2", 2],
  ["0.7", "0.3", "1.2"],
  ["0.9", "0.3", 1],
  ["1.2", "0.4", "1.4"],
] as const;

const muKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A block pulled by a hanging weight", "悬挂重物拉木块"),
  explanation: muExplanation,
  generate(rng) {
    const [M, m, a] = rng.cycle(pullCases);
    const mu = n(m)
      .mul(n(10))
      .sub(n(M).add(n(m)).mul(n(a)))
      .div(n(M).mul(n(10)));
    const T = n(m).mul(n(10).sub(n(a)));
    return multistep(
      {
        prompt: t(
          `A block of $${qty(M, "kg")}$ on a level board is pulled by a cord over a pulley to a hanging mass of $${qty(m, "kg")}$. Photogates show that the block accelerates at $${qty(a, "m/s^2")}$. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `水平木板上 $${qty(M, "kg")}$ 的木块通过跨过定滑轮的细绳与 $${qty(m, "kg")}$ 的重物相连。用光电门测得木块的加速度为 $${qty(a, "m/s^2")}$。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the coefficient of sliding friction?", "木块与木板间的动摩擦因数是多少？"),
            answer: mu,
            unit: "",
            mistakes: [
              {
                value: n(m).div(n(M)),
                why: t("The block accelerates: the pull is more than the friction.", "木块在加速：拉力大于摩擦力。"),
              },
            ],
            solution: t(
              `For block and weight together, $mg - \\mu Mg = (M + m)a$:

$$\\mu = \\frac{mg - (M + m)a}{Mg} = \\frac{${m}\\times10 - ${show(n(M).add(n(m)))}\\times${a}}{${M}\\times10} ${approx(mu)} ${show(mu)}.$$

**Check.** Less than $\\dfrac{m}{M} = ${show(n(m).div(n(M)))}$, the value that would make the block slide steadily. ✓`,
              `对木块和重物整体，$mg - \\mu Mg = (M + m)a$：

$$\\mu = \\frac{mg - (M + m)a}{Mg} = \\frac{${m}\\times10 - ${show(n(M).add(n(m)))}\\times${a}}{${M}\\times10} ${approx(mu)} ${show(mu)}.$$

**检验。** 小于使木块匀速滑动时的 $\\dfrac{m}{M} = ${show(n(m).div(n(M)))}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the tension in the cord?", "细绳的拉力是多大？"),
            answer: T,
            unit: "N",
            mistakes: [
              {
                value: n(m).mul(n(10)),
                why: t("The weight accelerates downward, so the cord pulls it with less than $mg$.", "重物向下加速，绳的拉力小于 $mg$。"),
              },
            ],
            solution: t(
              `For the hanging mass alone, $mg - T = ma$:

$$T = m(g - a) = ${m}\\times(10 - ${a}) ${approx(T)} ${qty(T, "N")}.$$

**Check.** For the block, $T - \\mu Mg = Ma$ gives the same $\\mu$. ✓`,
              `单独对重物，$mg - T = ma$：

$$T = m(g - a) = ${m}\\times(10 - ${a}) ${approx(T)} ${qty(T, "N")}.$$

**检验。** 对木块，$T - \\mu Mg = Ma$，得到同样的 $\\mu$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const boardCases = [
  ["0.5", "1.5", "0.2"],
  ["0.4", 1, "0.1"],
  ["0.6", "2.4", "0.3"],
  ["0.8", 2, "0.2"],
  [1, 3, "0.5"],
  ["0.5", 2, "0.3"],
  ["0.3", "0.9", "0.2"],
  ["0.6", "1.2", "0.4"],
  ["0.4", "1.6", "0.6"],
  ["0.7", "2.1", "0.3"],
  ["0.9", "2.7", "0.1"],
  ["1.2", "3.6", "0.8"],
] as const;

const muHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Pulling the board out", "抽出木板"),
  explanation: muExplanation,
  generate(rng) {
    const [M, F, extra] = rng.cycle(boardCases);
    const mu = n(F).div(n(M).mul(n(10)));
    const F2 = mu.mul(n(M).add(n(extra))).mul(n(10));
    return multistep(
      {
        prompt: t(
          `A block of $${qty(M, "kg")}$ rests on a long board and is held by a spring scale fixed to a wall. When the board is pulled out from under it, the scale reads $${qty(F, "N")}$. Take $g = 10\\ \\mathrm{m/s^2}$.`,
          `$${qty(M, "kg")}$ 的木块放在长木板上，用固定在墙上的弹簧测力计拉住。把木板从木块下抽出时，测力计的示数为 $${qty(F, "N")}$。取 $g = 10\\ \\mathrm{m/s^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the coefficient of sliding friction?", "木块与木板间的动摩擦因数是多少？"),
            answer: mu,
            unit: "",
            mistakes: [
              { value: n(F).div(n(M)), why: t("The normal force is the weight $Mg$, not the mass.", "压力是重力 $Mg$，不是质量。") },
            ],
            solution: t(
              `The block stays still, so the scale balances the sliding friction from the moving board, $F = \\mu Mg$:

$$\\mu = \\frac{F}{Mg} = \\frac{${F}}{${M}\\times10} ${approx(mu)} ${show(mu)}.$$

**Check.** The board need not move steadily: sliding friction does not depend on its speed. ✓`,
              `木块静止，测力计的拉力与木板对它的滑动摩擦力平衡，$F = \\mu Mg$：

$$\\mu = \\frac{F}{Mg} = \\frac{${F}}{${M}\\times10} ${approx(mu)} ${show(mu)}.$$

**检验。** 木板不必匀速抽出：滑动摩擦力与速度无关。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `A weight of $${qty(extra, "kg")}$ is put on the block. What does the scale read now?`,
              `在木块上放一个 $${qty(extra, "kg")}$ 的砝码，测力计的示数变为多少？`,
            ),
            answer: F2,
            unit: "N",
            mistakes: [
              { value: n(F), why: t("The block presses harder, so the friction grows.", "木块对木板的压力变大，摩擦力随之增大。") },
            ],
            solution: t(
              `The normal force is now $(M + m)g$, and $\\mu$ is unchanged:

$$F' = \\mu(M + m)g = ${show(mu)}\\times${show(n(M).add(n(extra)))}\\times10 ${approx(F2)} ${qty(F2, "N")}.$$

**Check.** The reading grows in proportion to the load. ✓`,
              `压力变为 $(M + m)g$，$\\mu$ 不变：

$$F' = \\mu(M + m)g = ${show(mu)}\\times${show(n(M).add(n(extra)))}\\times10 ${approx(F2)} ${qty(F2, "N")}.$$

**检验。** 示数与压力成正比地增大。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabCoefficientOfFriction asks the coefficient of sliding friction from a block pulled by a hanging weight or held while the board is pulled out. */
export const gaokaoLabCoefficientOfFriction = examTopic(
  "gaokao-lab-coefficient-of-friction",
  t("Gaokao Lab: The Coefficient of Friction", "高考实验：测动摩擦因数"),
  t(
    "Exam questions on measuring the coefficient of sliding friction: from the acceleration of a block pulled by a hanging weight, and from a spring scale holding a block while the board is pulled out.",
    "测动摩擦因数的高考实验题：由悬挂重物拉动木块的加速度求，以及拉住木块、抽出木板时由弹簧测力计的示数求。",
  ),
  "mechanics",
  ["slopes-with-friction"],
  [],
  t(
    "Newton's second law, or a still block on a moving board: the papers measure friction both ways.",
    "用牛顿第二定律，或让木块静止、木板运动：高考用两种方法测摩擦。",
  ),
  [muKp, muHarderKp],
);

// The current–voltage curve of a lamp

const lampU = ["0.4", "0.8", "1.2", "1.6", "2.0", "2.4", "2.8"] as const;
const lampI = ["0.10", "0.16", "0.20", "0.23", "0.26", "0.28", "0.30"] as const;
const lampData = (zh: boolean): string =>
  zh
    ? `测得小灯泡的数据：$U$/V 依次为 ${lampU.join("、")}，对应的 $I$/A 为 ${lampI.join("、")}。`
    : `The lamp's measurements: $U$/V = ${lampU.join(", ")}, with $I$/A = ${lampI.join(", ")} respectively.`;

const lampExplanation = t(
  `To draw a lamp's **current–voltage curve**, the voltage must start from zero, so the rheostat is used as a **divider**; the lamp's resistance is small, so the ammeter is placed **outside** the voltmeter.

The curve bends toward the voltage axis: as the filament heats up, its resistance grows. At any point the resistance is $R = \\dfrac{U}{I}$, the slope of the line from the origin, **not** the slope of the curve. The power there is $P = UI$.

When the lamp is in series with a resistor $R$ on a source of emf $E$, its working point satisfies both its own curve and $U = E - IR$: on the graph, it is where that straight line crosses the curve.

> **Watch out.** The resistance at a point is $\\dfrac{U}{I}$ of that point, not $\\dfrac{\\Delta U}{\\Delta I}$ between two points.`,
  `描绘小灯泡的**伏安特性曲线**时，电压要从零开始调节，所以滑动变阻器用**分压**接法；小灯泡电阻小，电流表**外接**。

曲线向电压轴弯曲：灯丝温度升高，电阻变大。某一点的电阻 $R = \\dfrac{U}{I}$，是该点与原点连线的斜率，**不是**曲线的切线斜率。该点的功率 $P = UI$。

小灯泡与电阻 $R$ 串联接在电动势为 $E$ 的电源上时，工作点既在它的伏安特性曲线上，又满足 $U = E - IR$：在图像上就是这条直线与曲线的交点。

> **注意。** 某点的电阻是该点的 $\\dfrac{U}{I}$，而不是两点之间的 $\\dfrac{\\Delta U}{\\Delta I}$。`,
);

const lampPairs = [
  [0, 2],
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 5],
  [3, 6],
  [4, 6],
  [0, 6],
  [1, 5],
  [2, 6],
] as const;

const lampKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Resistance and power from the data", "由数据求电阻与功率"),
  explanation: lampExplanation,
  generate(rng) {
    const [i, j] = rng.cycle(lampPairs);
    const Ua = n(lampU[i]);
    const Ia = n(lampI[i]);
    const Ub = n(lampU[j]);
    const Ib = n(lampI[j]);
    const R = Ub.div(Ib);
    const P = Ub.mul(Ib);
    return multistep(
      {
        prompt: t(
          `${lampData(false)} Compare the lamp at $${lampU[i]}\\ \\mathrm{V}$ and at $${lampU[j]}\\ \\mathrm{V}$.`,
          `${lampData(true)}比较小灯泡在 $${lampU[i]}\\ \\mathrm{V}$ 和 $${lampU[j]}\\ \\mathrm{V}$ 时的情况。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `What is the lamp's resistance at $${lampU[j]}\\ \\mathrm{V}$?`,
              `小灯泡在 $${lampU[j]}\\ \\mathrm{V}$ 时的电阻是多少？`,
            ),
            answer: R,
            unit: "Ω",
            mistakes: [
              {
                value: Ub.sub(Ua).div(Ib.sub(Ia)),
                why: t(
                  "The resistance at a point is $\\dfrac{U}{I}$ there, not the slope between two points.",
                  "某点的电阻是该点的 $\\dfrac{U}{I}$，不是两点间的斜率。",
                ),
              },
            ],
            solution: t(
              `At that point $I = ${lampI[j]}\\ \\mathrm{A}$, so

$$R = \\frac{U}{I} = \\frac{${lampU[j]}}{${lampI[j]}} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** At $${lampU[i]}\\ \\mathrm{V}$ it is $${show(Ua.div(Ia))}\\ \\Omega$, less: the hotter filament has the larger resistance. ✓`,
              `该点 $I = ${lampI[j]}\\ \\mathrm{A}$，所以

$$R = \\frac{U}{I} = \\frac{${lampU[j]}}{${lampI[j]}} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** 在 $${lampU[i]}\\ \\mathrm{V}$ 时是 $${show(Ua.div(Ia))}\\ \\Omega$，较小：灯丝温度越高电阻越大。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `What power does the lamp take at $${lampU[j]}\\ \\mathrm{V}$?`,
              `小灯泡在 $${lampU[j]}\\ \\mathrm{V}$ 时的功率是多少？`,
            ),
            answer: P,
            unit: "W",
            mistakes: [
              {
                value: Ub.mul(Ub).mul(Ia).div(Ua),
                why: t(
                  "The resistance is not constant: use the current measured at this voltage.",
                  "电阻不是定值：要用这个电压下测得的电流。",
                ),
              },
            ],
            solution: t(
              `$$P = UI = ${lampU[j]}\\times${lampI[j]} ${approx(P)} ${qty(P, "W")}.$$

**Check.** Using the resistance at $${lampU[i]}\\ \\mathrm{V}$ would give too much, $${show(Ub.mul(Ub).mul(Ia).div(Ua))}\\ \\mathrm{W}$. ✓`,
              `$$P = UI = ${lampU[j]}\\times${lampI[j]} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 若用 $${lampU[i]}\\ \\mathrm{V}$ 时的电阻计算，会得到偏大的 $${show(Ub.mul(Ub).mul(Ia).div(Ua))}\\ \\mathrm{W}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const workCases = [
  [2, 5],
  [3, 5],
  [4, 5],
  [1, 10],
  [2, 10],
  [3, 10],
  [4, 10],
  [5, 10],
  [3, 20],
  [4, 20],
  [5, 20],
  [6, 5],
] as const;

const lampHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The working point with a resistor", "串联电阻时的工作点"),
  explanation: lampExplanation,
  generate(rng) {
    const [k, R] = rng.cycle(workCases);
    const U = n(lampU[k]);
    const I = n(lampI[k]);
    const E = U.add(I.mul(n(R)));
    const P = U.mul(I);
    return multistep(
      {
        prompt: t(
          `${lampData(false)} The lamp is put in series with a $${R}\\ \\Omega$ resistor on a source of emf $${show(E)}\\ \\mathrm{V}$ with negligible internal resistance.`,
          `${lampData(true)}把小灯泡与 $${R}\\ \\Omega$ 的电阻串联，接在电动势为 $${show(E)}\\ \\mathrm{V}$、内阻不计的电源上。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What current flows?", "电路中的电流是多大？"),
            answer: I,
            unit: "A",
            mistakes: [{ value: E.div(n(R)), why: t("The lamp takes part of the voltage too.", "小灯泡也要分得一部分电压。") }],
            solution: t(
              `The lamp's voltage must be $U = ${show(E)} - ${R}I$. Draw this line on the lamp's graph; it crosses the curve where both hold. Checking the data, at $I = ${lampI[k]}\\ \\mathrm{A}$:

$$${show(E)} - ${R}\\times${lampI[k]} = ${lampU[k]}\\ \\mathrm{V},$$

which is the lamp's measured voltage at that current. So $I ${approx(I)} ${qty(I, "A")}$.

**Check.** At the neighbouring points the line and the curve disagree, so the crossing is here. ✓`,
              `小灯泡的电压应满足 $U = ${show(E)} - ${R}I$。在小灯泡的图像上画出这条直线，与曲线的交点就是工作点。对照数据，$I = ${lampI[k]}\\ \\mathrm{A}$ 时：

$$${show(E)} - ${R}\\times${lampI[k]} = ${lampU[k]}\\ \\mathrm{V},$$

正是该电流下测得的灯泡电压。所以 $I ${approx(I)} ${qty(I, "A")}$。

**检验。** 在相邻的数据点上，直线与曲线不一致，所以交点就在这里。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What power does the lamp take?", "小灯泡的实际功率是多少？"),
            answer: P,
            unit: "W",
            mistakes: [
              {
                value: E.mul(I),
                why: t("That is the source's power; the lamp takes $U_LI$.", "那是电源的总功率；小灯泡的功率是 $U_LI$。"),
              },
            ],
            solution: t(
              `$$P = U_LI = ${lampU[k]}\\times${lampI[k]} ${approx(P)} ${qty(P, "W")}.$$

**Check.** The resistor takes $I^2R = ${show(I.mul(I).mul(n(R)))}\\ \\mathrm{W}$, and the two add up to $EI = ${show(E.mul(I))}\\ \\mathrm{W}$. ✓`,
              `$$P = U_LI = ${lampU[k]}\\times${lampI[k]} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 电阻的功率 $I^2R = ${show(I.mul(I).mul(n(R)))}\\ \\mathrm{W}$，两者之和等于 $EI = ${show(E.mul(I))}\\ \\mathrm{W}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabLampCharacteristic asks the resistance and power of a lamp from its current–voltage data, and its working point in series with a resistor. */
export const gaokaoLabLampCharacteristic = examTopic(
  "gaokao-lab-lamp-characteristic",
  t("Gaokao Lab: The Current–Voltage Curve of a Lamp", "高考实验：描绘小灯泡的伏安特性曲线"),
  t(
    "Exam questions on a lamp's current–voltage curve: its resistance and power at a point, why the resistance grows, and its working point in series with a resistor.",
    "小灯泡伏安特性曲线的高考实验题：某点的电阻和功率、电阻为什么变大，以及与电阻串联时的工作点。",
  ),
  "electricity-and-magnetism",
  ["resistance-and-ohms-law"],
  [],
  t(
    "A curve, not a line: the papers ask $\\frac{U}{I}$ at a point and where the source's line crosses it.",
    "是曲线而不是直线：高考考查某点的 $\\frac{U}{I}$，以及电源的图线与它的交点。",
  ),
  [lampKp, lampHarderKp],
);

// A thermistor alarm

const alarmExplanation = t(
  `A **thermistor** whose resistance falls as it warms can trigger an alarm. It is put in series with a fixed resistor $R$ on a source $E$, and the alarm sounds when the voltage across $R$ reaches $U_0$. As the thermistor warms, $R_T$ falls, the current grows, and so does the voltage across $R$.

At the moment of triggering, the current is $I = \\dfrac{U_0}{R}$ and the thermistor takes the rest of the voltage:

$$R_T = \\frac{E - U_0}{I} = \\frac{R(E - U_0)}{U_0}.$$

To make the alarm sound at a **higher** temperature, where $R_T$ is smaller, $R$ must be made **smaller**.

> **Watch out.** The voltage across the thermistor is $E - U_0$, not $U_0$: the two share the source's voltage.`,
  `电阻随温度升高而减小的**热敏电阻**可以用来报警。把它与定值电阻 $R$ 串联接在电源 $E$ 上，$R$ 两端电压达到 $U_0$ 时报警。温度升高时 $R_T$ 减小，电流增大，$R$ 两端的电压也增大。

报警时电流 $I = \\dfrac{U_0}{R}$，热敏电阻分得其余的电压：

$$R_T = \\frac{E - U_0}{I} = \\frac{R(E - U_0)}{U_0}.$$

要在**更高**的温度（$R_T$ 更小）报警，$R$ 要调**小**。

> **注意。** 热敏电阻两端的电压是 $E - U_0$，不是 $U_0$：二者共同分得电源电压。`,
);

const alarmCases = [
  [12, 2, 4],
  [9, 3, 3],
  [6, 1, 2],
  [12, 5, 3],
  [10, 4, 5],
  [9, 2, 6],
  [15, 3, 5],
  [6, 2, 4],
  [12, 1, 8],
  [8, 4, 2],
  [10, 1, 2],
  [18, 6, 6],
] as const;

const alarmKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("When the alarm sounds", "报警时的热敏电阻"),
  explanation: alarmExplanation,
  generate(rng) {
    const [E, R, U0] = rng.cycle(alarmCases);
    const I = n(U0).div(n(R));
    const RT = n(R)
      .mul(n(E - U0))
      .div(n(U0));
    return multistep(
      {
        prompt: t(
          `A thermistor is in series with a fixed resistor of $${qty(R, "kΩ")}$ on a $${qty(E, "V")}$ source of negligible internal resistance. An alarm sounds when the voltage across the fixed resistor reaches $${qty(U0, "V")}$.`,
          `热敏电阻与 $${qty(R, "kΩ")}$ 的定值电阻串联，接在 $${qty(E, "V")}$、内阻不计的电源上。定值电阻两端电压达到 $${qty(U0, "V")}$ 时报警。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What current flows when the alarm sounds, in milliamperes?", "报警时电路中的电流是多少？（以 mA 为单位）"),
            answer: I,
            unit: "",
            mistakes: [
              {
                value: n(E).div(n(R)),
                why: t("The fixed resistor has $U_0$ across it, not the whole emf.", "定值电阻两端的电压是 $U_0$，而不是整个电动势。"),
              },
            ],
            solution: t(
              `The fixed resistor has $${U0}\\ \\mathrm{V}$ across it:

$$I = \\frac{U_0}{R} = \\frac{${U0}\\ \\mathrm{V}}{${R}\\ \\mathrm{k\\Omega}} ${approx(I)} ${show(I)}\\ \\mathrm{mA}.$$

**Check.** $\\mathrm{V}/\\mathrm{k\\Omega} = \\mathrm{mA}$. ✓`,
              `定值电阻两端电压为 $${U0}\\ \\mathrm{V}$：

$$I = \\frac{U_0}{R} = \\frac{${U0}\\ \\mathrm{V}}{${R}\\ \\mathrm{k\\Omega}} ${approx(I)} ${show(I)}\\ \\mathrm{mA}.$$

**检验。** $\\mathrm{V}/\\mathrm{k\\Omega} = \\mathrm{mA}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the thermistor's resistance at that moment?", "此时热敏电阻的阻值是多少？"),
            answer: RT,
            unit: "kΩ",
            mistakes: [{ value: n(U0).div(I), why: t("The thermistor has $E - U_0$ across it.", "热敏电阻两端的电压是 $E - U_0$。") }],
            solution: t(
              `The thermistor takes the rest of the voltage, $${E} - ${U0} = ${E - U0}\\ \\mathrm{V}$, with the same current:

$$R_T = \\frac{E - U_0}{I} = \\frac{${E - U0}}{${show(I)}} ${approx(RT)} ${qty(RT, "kΩ")}.$$

**Check.** The resistances are in the ratio of their voltages, $${show(RT)} : ${R} = ${E - U0} : ${U0}$. ✓`,
              `热敏电阻分得其余的电压 $${E} - ${U0} = ${E - U0}\\ \\mathrm{V}$，电流相同：

$$R_T = \\frac{E - U_0}{I} = \\frac{${E - U0}}{${show(I)}} ${approx(RT)} ${qty(RT, "kΩ")}.$$

**检验。** 电阻之比等于电压之比，$${show(RT)} : ${R} = ${E - U0} : ${U0}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const setCases = [
  [12, 4, 2],
  [9, 3, 4],
  [6, 2, 6],
  [12, 3, 9],
  [10, 5, 3],
  [9, 6, 1],
  [15, 5, 4],
  [6, 4, 1],
  [12, 8, "0.5"],
  [8, 2, 6],
  [10, 2, 8],
  [18, 6, 3],
] as const;

const alarmHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Setting the alarm", "设定报警温度"),
  explanation: alarmExplanation,
  generate(rng) {
    const [E, U0, RT] = rng.cycle(setCases);
    const R = n(U0)
      .mul(n(RT))
      .div(n(E - U0));
    const P = n(E - U0)
      .mul(n(U0))
      .div(R);
    return multistep(
      {
        prompt: t(
          `A thermistor and an adjustable resistor $R$ are in series on a $${qty(E, "V")}$ source of negligible internal resistance; an alarm sounds when the voltage across $R$ reaches $${qty(U0, "V")}$. The alarm is to sound at the temperature where the thermistor's resistance is $${qty(RT, "kΩ")}$.`,
          `热敏电阻与可调电阻 $R$ 串联，接在 $${qty(E, "V")}$、内阻不计的电源上；$R$ 两端电压达到 $${qty(U0, "V")}$ 时报警。要求在热敏电阻阻值为 $${qty(RT, "kΩ")}$ 的温度报警。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("To what value must $R$ be set?", "$R$ 应调到多大？"),
            answer: R,
            unit: "kΩ",
            mistakes: [
              {
                value: n(E - U0)
                  .mul(n(RT))
                  .div(n(U0)),
                why: t(
                  "$R$ takes $U_0$ and the thermistor $E - U_0$: $\\dfrac{R}{R_T} = \\dfrac{U_0}{E - U_0}$.",
                  "$R$ 分得 $U_0$，热敏电阻分得 $E - U_0$：$\\dfrac{R}{R_T} = \\dfrac{U_0}{E - U_0}$。",
                ),
              },
            ],
            solution: t(
              `In series the voltages are in the ratio of the resistances, $\\dfrac{R}{R_T} = \\dfrac{U_0}{E - U_0}$:

$$R = \\frac{U_0R_T}{E - U_0} = \\frac{${U0}\\times${RT}}{${E - U0}} ${approx(R)} ${qty(R, "kΩ")}.$$

**Check.** A larger $R$ would sound the alarm sooner, at a lower temperature. ✓`,
              `串联时电压之比等于电阻之比，$\\dfrac{R}{R_T} = \\dfrac{U_0}{E - U_0}$：

$$R = \\frac{U_0R_T}{E - U_0} = \\frac{${U0}\\times${RT}}{${E - U0}} ${approx(R)} ${qty(R, "kΩ")}.$$

**检验。** $R$ 更大时会更早（在更低的温度）报警。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What power does the thermistor take at that moment, in milliwatts?",
              "报警时热敏电阻消耗的功率是多少？（以 mW 为单位）",
            ),
            answer: P,
            unit: "",
            mistakes: [
              {
                value: n(U0).mul(n(U0)).div(R),
                why: t(
                  "That is the power in $R$; the thermistor has $E - U_0$ across it.",
                  "那是 $R$ 的功率；热敏电阻两端的电压是 $E - U_0$。",
                ),
              },
            ],
            solution: t(
              `The current is $I = \\dfrac{U_0}{R} = ${show(n(U0).div(R))}\\ \\mathrm{mA}$, and the thermistor has $${E - U0}\\ \\mathrm{V}$ across it:

$$P = (E - U_0)I = ${E - U0}\\times${show(n(U0).div(R))} ${approx(P)} ${show(P)}\\ \\mathrm{mW}.$$

**Check.** Also $\\dfrac{(E - U_0)^2}{R_T} = \\dfrac{${(E - U0) ** 2}}{${RT}}\\ \\mathrm{mW}$, the same. ✓`,
              `电流 $I = \\dfrac{U_0}{R} = ${show(n(U0).div(R))}\\ \\mathrm{mA}$，热敏电阻两端电压为 $${E - U0}\\ \\mathrm{V}$：

$$P = (E - U_0)I = ${E - U0}\\times${show(n(U0).div(R))} ${approx(P)} ${show(P)}\\ \\mathrm{mW}.$$

**检验。** 也可算 $\\dfrac{(E - U_0)^2}{R_T} = \\dfrac{${(E - U0) ** 2}}{${RT}}\\ \\mathrm{mW}$，结果相同。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLabThermistorAlarm asks the thermistor's resistance when an alarm sounds, and the fixed resistor that sets the alarm. */
export const gaokaoLabThermistorAlarm = examTopic(
  "gaokao-lab-thermistor-alarm",
  t("Gaokao Lab: A Thermistor Alarm", "高考实验：热敏电阻报警电路"),
  t(
    "Exam questions on sensor circuits: the thermistor's resistance and the current when an alarm sounds, and setting the fixed resistor for a chosen temperature.",
    "传感器电路的高考实验题：报警时热敏电阻的阻值和电路中的电流，以及为设定的温度选择定值电阻。",
  ),
  "electricity-and-magnetism",
  ["sensors"],
  [],
  t(
    "A divider whose one arm changes with temperature: the papers ask when the alarm sounds and how to set it.",
    "一臂随温度变化的分压电路：高考考查何时报警以及怎样设定。",
  ),
  [alarmKp, alarmHarderKp],
);

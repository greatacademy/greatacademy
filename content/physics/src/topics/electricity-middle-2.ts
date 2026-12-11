import type { KnowledgePointDef, TopicDef } from "@ga/content";
import { multistep, t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { choiceProblem, qty, quantityProblem, show } from "@ga/subject-physics";
import { part } from "./gaokao-mechanics.ts";
import { withCheck } from "./sound.ts";

// Middle School Physics II: more of grade 9 electricity, the ratios, heating, sensors, overload and actual power.

const n = (x: number | string) => Q.parse(String(x));

// Ratios in series and parallel

const seriesCases = [
  [10, 20, 6],
  [5, 15, 8],
  [20, 30, 10],
  [4, 8, 12],
  [6, 12, 9],
  [15, 5, 12],
  [10, 40, 10],
  [8, 4, 6],
  [12, 18, 15],
  [25, 15, 8],
  [30, 10, 20],
  [3, 9, 6],
] as const;

const dividingVoltage: KnowledgePointDef = {
  id: "dividing-voltage-in-series",
  title: t("Voltage shared in series", "串联分压"),
  explanation: t(
    `In a series circuit the **same current** flows through every resistor, so by $U = IR$ the voltages are in the ratio of the resistances:

$$\\frac{U_1}{U_2} = \\frac{R_1}{R_2}, \\qquad U_1 = U\\frac{R_1}{R_1 + R_2}.$$

The larger resistor takes the larger share of the voltage. Resistors of $10\\ \\Omega$ and $20\\ \\Omega$ on $6\\ \\mathrm{V}$ take $2\\ \\mathrm{V}$ and $4\\ \\mathrm{V}$.

> **Watch out.** In series, more resistance means **more** voltage: do not turn the ratio upside down.`,
    `串联电路中通过各电阻的**电流相等**，由 $U = IR$，各电阻两端的电压与电阻成正比：

$$\\frac{U_1}{U_2} = \\frac{R_1}{R_2}, \\qquad U_1 = U\\frac{R_1}{R_1 + R_2}.$$

电阻大的分得的电压多。$10\\ \\Omega$ 和 $20\\ \\Omega$ 的电阻串联在 $6\\ \\mathrm{V}$ 上，分别分得 $2\\ \\mathrm{V}$ 和 $4\\ \\mathrm{V}$。

> **注意。** 串联时电阻越大，分得的电压**越多**：比例不要颠倒。`,
  ),
  generate(rng) {
    const [R1, R2, U] = rng.cycle(seriesCases);
    const U1 = n(U)
      .mul(n(R1))
      .div(n(R1 + R2));
    return quantityProblem({
      prompt: t(
        `Resistors $R_1 = ${R1}\\ \\Omega$ and $R_2 = ${R2}\\ \\Omega$ are in series on a $${U}\\ \\mathrm{V}$ supply. What is the voltage across $R_1$?`,
        `电阻 $R_1 = ${R1}\\ \\Omega$ 和 $R_2 = ${R2}\\ \\Omega$ 串联在 $${U}\\ \\mathrm{V}$ 的电源上。$R_1$ 两端的电压是多少？`,
      ),
      answer: U1,
      unit: "V",
      sigFigs: 3,
      mistakes: [
        {
          value: n(U)
            .mul(n(R2))
            .div(n(R1 + R2)),
          why: t(
            "That is the voltage across $R_2$: in series each resistor's share goes with its own resistance.",
            "那是 $R_2$ 两端的电压：串联时各电阻分得的电压与自身电阻成正比。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The current is $I = \\dfrac{U}{R_1 + R_2} = \\dfrac{${U}}{${R1 + R2}}\\ \\mathrm{A}$, the same in both, so $U_1 = IR_1 = ${U}\\times\\dfrac{${R1}}{${R1 + R2}} = ${qty(U1, "V")}$.`,
          `电流 $I = \\dfrac{U}{R_1 + R_2} = \\dfrac{${U}}{${R1 + R2}}\\ \\mathrm{A}$，两电阻中相同，所以 $U_1 = IR_1 = ${U}\\times\\dfrac{${R1}}{${R1 + R2}} = ${qty(U1, "V")}$。`,
        ),
        t(
          `$U_2 = ${show(n(U).sub(U1))}\\ \\mathrm{V}$, and the two add up to $${U}\\ \\mathrm{V}$. ✓`,
          `$U_2 = ${show(n(U).sub(U1))}\\ \\mathrm{V}$，两者之和为 $${U}\\ \\mathrm{V}$。✓`,
        ),
      ),
    });
  },
};

const parallelCases = [
  [10, 20, "0.9"],
  [5, 15, "1.2"],
  [20, 30, 1],
  [4, 12, 2],
  [6, 12, "1.5"],
  [15, 5, "0.8"],
  [10, 40, 1],
  [8, 24, 2],
  [12, 6, "0.6"],
  [30, 20, "0.5"],
  [40, 10, 2],
  [9, 18, "1.2"],
] as const;

const dividingCurrent: KnowledgePointDef = {
  id: "dividing-current-in-parallel",
  title: t("Current shared in parallel", "并联分流"),
  explanation: t(
    `In a parallel circuit every branch has the **same voltage**, so by $I = \\frac{U}{R}$ the currents are in the **inverse** ratio of the resistances:

$$\\frac{I_1}{I_2} = \\frac{R_2}{R_1}, \\qquad I_1 = I\\frac{R_2}{R_1 + R_2}.$$

The smaller resistor takes the larger current. Branches of $10\\ \\Omega$ and $20\\ \\Omega$ sharing $0.9\\ \\mathrm{A}$ take $0.6\\ \\mathrm{A}$ and $0.3\\ \\mathrm{A}$.

> **Watch out.** In parallel, more resistance means **less** current: the ratio is turned over.`,
    `并联电路中各支路两端的**电压相等**，由 $I = \\frac{U}{R}$，各支路的电流与电阻成**反比**：

$$\\frac{I_1}{I_2} = \\frac{R_2}{R_1}, \\qquad I_1 = I\\frac{R_2}{R_1 + R_2}.$$

电阻小的支路电流大。$10\\ \\Omega$ 和 $20\\ \\Omega$ 的支路分 $0.9\\ \\mathrm{A}$ 的总电流，分别为 $0.6\\ \\mathrm{A}$ 和 $0.3\\ \\mathrm{A}$。

> **注意。** 并联时电阻越大，电流**越小**：比例是反过来的。`,
  ),
  generate(rng) {
    const [R1, R2, I] = rng.cycle(parallelCases);
    const I1 = n(I)
      .mul(n(R2))
      .div(n(R1 + R2));
    return quantityProblem({
      prompt: t(
        `Resistors $R_1 = ${R1}\\ \\Omega$ and $R_2 = ${R2}\\ \\Omega$ are in parallel, and the main line carries $${I}\\ \\mathrm{A}$. What is the current through $R_1$?`,
        `电阻 $R_1 = ${R1}\\ \\Omega$ 和 $R_2 = ${R2}\\ \\Omega$ 并联，干路电流为 $${I}\\ \\mathrm{A}$。通过 $R_1$ 的电流是多少？`,
      ),
      answer: I1,
      unit: "A",
      sigFigs: 3,
      mistakes: [
        {
          value: n(I)
            .mul(n(R1))
            .div(n(R1 + R2)),
          why: t(
            "In parallel the current goes inversely as the resistance: the smaller resistor takes more.",
            "并联时电流与电阻成反比：电阻小的电流大。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The branches share the voltage, so $I_1 : I_2 = R_2 : R_1 = ${R2} : ${R1}$, and $I_1 = ${I}\\times\\dfrac{${R2}}{${R1 + R2}} = ${qty(I1, "A")}$.`,
          `各支路电压相等，$I_1 : I_2 = R_2 : R_1 = ${R2} : ${R1}$，所以 $I_1 = ${I}\\times\\dfrac{${R2}}{${R1 + R2}} = ${qty(I1, "A")}$。`,
        ),
        t(
          `$U = I_1R_1 = ${show(I1.mul(n(R1)))}\\ \\mathrm{V}$, and $\\dfrac{U}{R_2} = ${show(I1.mul(n(R1)).div(n(R2)))}\\ \\mathrm{A}$ makes up the rest of the $${I}\\ \\mathrm{A}$. ✓`,
          `$U = I_1R_1 = ${show(I1.mul(n(R1)))}\\ \\mathrm{V}$，$\\dfrac{U}{R_2} = ${show(I1.mul(n(R1)).div(n(R2)))}\\ \\mathrm{A}$ 正好补足 $${I}\\ \\mathrm{A}$。✓`,
        ),
      ),
    });
  },
};

const ratioCases = [
  [2, 3, "series"],
  [1, 4, "parallel"],
  [3, 5, "series"],
  [2, 5, "parallel"],
  [4, 1, "series"],
  [3, 2, "parallel"],
  [1, 3, "series"],
  [5, 2, "parallel"],
  [3, 4, "series"],
  [4, 3, "parallel"],
  [5, 1, "series"],
  [1, 6, "parallel"],
] as const;

const ratiosFromResistances: KnowledgePointDef = {
  id: "ratios-from-the-resistances",
  title: t("Ratios of voltage, current and power", "电压、电流和电功率之比"),
  explanation: t(
    `Two resistors with $R_1 : R_2$ given:

| | Series (same $I$) | Parallel (same $U$) |
|---|---|---|
| Current $I_1 : I_2$ | $1 : 1$ | $R_2 : R_1$ |
| Voltage $U_1 : U_2$ | $R_1 : R_2$ | $1 : 1$ |
| Power $P_1 : P_2$ | $R_1 : R_2$ | $R_2 : R_1$ |

The powers follow from $P = I^2R$ in series and $P = \\frac{U^2}{R}$ in parallel.

> **Watch out.** First ask what the two share, current or voltage; the ratio follows from that, not from memory.`,
    `已知两电阻之比 $R_1 : R_2$：

| | 串联（$I$ 相同） | 并联（$U$ 相同） |
|---|---|---|
| 电流 $I_1 : I_2$ | $1 : 1$ | $R_2 : R_1$ |
| 电压 $U_1 : U_2$ | $R_1 : R_2$ | $1 : 1$ |
| 电功率 $P_1 : P_2$ | $R_1 : R_2$ | $R_2 : R_1$ |

功率之比由串联时的 $P = I^2R$ 和并联时的 $P = \\frac{U^2}{R}$ 得出。

> **注意。** 先看两者共有的是电流还是电压，比例由此推出，不要死记。`,
  ),
  generate(rng) {
    const [a, b, how] = rng.cycle(ratioCases);
    const series = how === "series";
    const answer = series ? n(a).div(n(b)) : n(b).div(n(a));
    const what = series ? t("voltages", "电压") : t("currents", "电流");
    const sym = series ? "U" : "I";
    return quantityProblem({
      prompt: t(
        `Two resistors with $R_1 : R_2 = ${a} : ${b}$ are connected in ${how}. What is the ratio of their ${what.en}, $\\dfrac{${sym}_1}{${sym}_2}$?`,
        `两电阻 $R_1 : R_2 = ${a} : ${b}$，${series ? "串联" : "并联"}在电路中。它们的${what["zh-CN"]}之比 $\\dfrac{${sym}_1}{${sym}_2}$ 是多少？`,
      ),
      answer,
      unit: "",
      sigFigs: 3,
      mistakes: [
        {
          value: series ? n(b).div(n(a)) : n(a).div(n(b)),
          why: series
            ? t("In series the voltages go as the resistances, not inversely.", "串联时电压与电阻成正比，不是反比。")
            : t("In parallel the currents go inversely as the resistances.", "并联时电流与电阻成反比。"),
        },
      ],
      solution: withCheck(
        series
          ? t(
              `In series the current is shared, so $U = IR$ gives $\\dfrac{U_1}{U_2} = \\dfrac{R_1}{R_2} = \\dfrac{${a}}{${b}} = ${show(answer)}$.`,
              `串联时电流相同，由 $U = IR$，$\\dfrac{U_1}{U_2} = \\dfrac{R_1}{R_2} = \\dfrac{${a}}{${b}} = ${show(answer)}$。`,
            )
          : t(
              `In parallel the voltage is shared, so $I = \\dfrac{U}{R}$ gives $\\dfrac{I_1}{I_2} = \\dfrac{R_2}{R_1} = \\dfrac{${b}}{${a}} = ${show(answer)}$.`,
              `并联时电压相同，由 $I = \\dfrac{U}{R}$，$\\dfrac{I_1}{I_2} = \\dfrac{R_2}{R_1} = \\dfrac{${b}}{${a}} = ${show(answer)}$。`,
            ),
        series
          ? t(`The larger resistor, $R_${a > b ? 1 : 2}$, takes the larger voltage. ✓`, `电阻较大的 $R_${a > b ? 1 : 2}$ 分得的电压较大。✓`)
          : t(
              `The smaller resistor, $R_${a < b ? 1 : 2}$, takes the larger current. ✓`,
              `电阻较小的 $R_${a < b ? 1 : 2}$ 通过的电流较大。✓`,
            ),
      ),
    });
  },
};

/** ratiosInSeriesAndParallelMiddle teaches how series circuits share voltage and parallel circuits share current. */
export const ratiosInSeriesAndParallelMiddle: TopicDef = {
  id: "ratios-in-series-and-parallel-middle",
  title: t("Sharing Voltage and Current", "串联分压与并联分流"),
  summary: t(
    "Find how series resistors share a voltage and parallel resistors share a current, and the ratios of voltage, current and power from the ratio of resistances.",
    "求串联电阻分得的电压和并联电阻分得的电流，由电阻之比求电压、电流和电功率之比。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [{ topic: "ohms-law-in-circuits-middle", weight: 0.3 }],
  intro: t(
    `Put two resistors in series and they share the voltage; put them in parallel and they share the current. How they share it depends only on their resistances.

Knowing the ratios saves a great deal of arithmetic: often the answer comes from the ratio alone, without finding the current first.

In this lesson we find the shares in series and in parallel, and the ratios of voltage, current and power.`,
    `两个电阻串联，分享电压；并联，分享电流。怎样分配只取决于它们的电阻。

掌握这些比例能省去很多计算：常常不必先求电流，由比例就能直接得出答案。

这节课求串联和并联时各电阻分得的量，以及电压、电流和电功率之比。`,
  ),
  knowledgePoints: [dividingVoltage, dividingCurrent, ratiosFromResistances],
};

// The efficiency of an electric kettle

const kettleCases = [
  [1000, 1, 20, 100, 6],
  [1500, "1.5", 20, 100, 6],
  [2000, 2, 25, 100, 6],
  [1200, 1, 30, 100, 5],
  [1800, "1.5", 20, 100, 5],
  [800, "0.5", 20, 100, 4],
  [2200, 2, 15, 100, 6],
  [1000, "0.8", 25, 100, 5],
  [1500, 2, 30, 100, 8],
  [2000, "1.5", 20, 100, 5],
  [1100, 1, 10, 100, 6],
  [1600, "1.2", 20, 100, 5],
] as const;

const C_WATER = 4200;

const kettleExplanation = t(
  `An electric kettle turns electrical energy into heat in its element, and the water takes most of it:

- the electrical energy used is $W = Pt$, with $t$ in seconds;
- the heat taken in by the water is $Q = cm\\Delta t$, with $c = 4.2\\times10^3\\ \\mathrm{J/(kg\\cdot{}^\\circ C)}$;
- the **efficiency** is $\\eta = \\dfrac{Q}{W}\\times100\\%$.

Some heat warms the kettle itself and the air, so $\\eta$ is always less than $100\\%$.

> **Watch out.** Turn minutes into seconds before $W = Pt$: a $1000\\ \\mathrm{W}$ kettle uses $3.6\\times10^5\\ \\mathrm{J}$ in $6$ minutes, not $6000\\ \\mathrm{J}$.`,
  `电水壶的电热丝把电能转化为内能，其中大部分被水吸收：

- 消耗的电能 $W = Pt$，$t$ 以秒为单位；
- 水吸收的热量 $Q = cm\\Delta t$，$c = 4.2\\times10^3\\ \\mathrm{J/(kg\\cdot{}^\\circ C)}$；
- **热效率** $\\eta = \\dfrac{Q}{W}\\times100\\%$。

一部分热量使壶体和空气升温，所以 $\\eta$ 总小于 $100\\%$。

> **注意。** 用 $W = Pt$ 之前先把分钟化成秒：$1000\\ \\mathrm{W}$ 的电水壶 $6$ 分钟消耗 $3.6\\times10^5\\ \\mathrm{J}$，不是 $6000\\ \\mathrm{J}$。`,
);

const kettleEfficiency: KnowledgePointDef = {
  id: "efficiency-of-a-kettle",
  title: t("The efficiency of heating water", "电热水壶的热效率"),
  explanation: kettleExplanation,
  generate(rng) {
    const [P, m, t1, t2, min] = rng.cycle(kettleCases);
    const Qw = n(C_WATER)
      .mul(n(m))
      .mul(n(t2 - t1));
    const W = n(P).mul(n(min * 60));
    const eta = Qw.div(W).mul(n(100));
    return multistep(
      {
        prompt: t(
          `An electric kettle rated $${P}\\ \\mathrm{W}$ heats $${m}\\ \\mathrm{kg}$ of water from $${t1}^\\circ\\mathrm{C}$ to $${t2}^\\circ\\mathrm{C}$ in $${min}$ minutes at its rated power. Take $c = 4.2\\times10^3\\ \\mathrm{J/(kg\\cdot{}^\\circ C)}$.`,
          `一个额定功率为 $${P}\\ \\mathrm{W}$ 的电热水壶正常工作 $${min}$ 分钟，把 $${m}\\ \\mathrm{kg}$ 水从 $${t1}^\\circ\\mathrm{C}$ 加热到 $${t2}^\\circ\\mathrm{C}$。取 $c = 4.2\\times10^3\\ \\mathrm{J/(kg\\cdot{}^\\circ C)}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How much heat does the water take in?", "水吸收的热量是多少？"),
            answer: Qw,
            unit: "J",
            sigFigs: 3,
            mistakes: [
              {
                value: n(C_WATER).mul(n(m)).mul(n(t2)),
                why: t("Use the rise in temperature, $\\Delta t = t_2 - t_1$.", "要用升高的温度 $\\Delta t = t_2 - t_1$。"),
              },
            ],
            solution: withCheck(
              t(
                `The water warms by $\\Delta t = ${t2} - ${t1} = ${t2 - t1}^\\circ\\mathrm{C}$, so $Q = cm\\Delta t = 4.2\\times10^3\\times${m}\\times${t2 - t1} = ${qty(Qw, "J")}$.`,
                `水升高的温度 $\\Delta t = ${t2} - ${t1} = ${t2 - t1}^\\circ\\mathrm{C}$，$Q = cm\\Delta t = 4.2\\times10^3\\times${m}\\times${t2 - t1} = ${qty(Qw, "J")}$。`,
              ),
              t("Some hundreds of thousands of joules: a kettle's worth of water. ✓", "几十万焦，与烧一壶水相符。✓"),
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much electrical energy does the kettle use?", "电热水壶消耗的电能是多少？"),
            answer: W,
            unit: "J",
            sigFigs: 3,
            mistakes: [{ value: n(P).mul(n(min)), why: t("Turn the minutes into seconds first.", "先把分钟化成秒。") }],
            solution: withCheck(
              t(
                `$t = ${min}\\times60 = ${min * 60}\\ \\mathrm{s}$, so $W = Pt = ${P}\\times${min * 60} = ${qty(W, "J")}$.`,
                `$t = ${min}\\times60 = ${min * 60}\\ \\mathrm{s}$，$W = Pt = ${P}\\times${min * 60} = ${qty(W, "J")}$。`,
              ),
              t(
                `It is more than the $${show(Qw)}\\ \\mathrm{J}$ the water took in, as it must be. ✓`,
                `它大于水吸收的 $${show(Qw)}\\ \\mathrm{J}$，理应如此。✓`,
              ),
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the kettle's efficiency?", "电热水壶的热效率是多少？"),
            answer: eta,
            unit: "%",
            sigFigs: 3,
            mistakes: [
              {
                value: W.div(Qw).mul(n(100)),
                why: t(
                  "Efficiency is what is used over what is spent, $\\dfrac{Q}{W}$, and is below $100\\%$.",
                  "热效率是有效利用的与消耗的之比 $\\dfrac{Q}{W}$，小于 $100\\%$。",
                ),
              },
            ],
            solution: withCheck(
              t(
                `$\\eta = \\dfrac{Q}{W}\\times100\\% = \\dfrac{${show(Qw)}}{${show(W)}}\\times100\\% \\approx ${qty(eta, "%")}$.`,
                `$\\eta = \\dfrac{Q}{W}\\times100\\% = \\dfrac{${show(Qw)}}{${show(W)}}\\times100\\% \\approx ${qty(eta, "%")}$。`,
              ),
              t("Below $100\\%$: the rest warmed the kettle and the air. ✓", "小于 $100\\%$：其余的热量使壶体和空气升温。✓"),
            ),
          }),
        ),
      ],
    );
  },
};

const timeCases = [
  [1000, 1, 20, 80],
  [1500, "1.5", 20, 84],
  [2000, 2, 25, 90],
  [1200, 1, 30, 70],
  [1800, 2, 20, 80],
  [800, "0.5", 20, 84],
  [2100, 2, 25, 75],
  [1000, "0.8", 25, 84],
  [1400, 1, 20, 80],
  [2000, "1.5", 20, 70],
  [1050, 1, 25, 75],
  [1680, "1.6", 25, 75],
] as const;

/** kettleTimeExplanation teaches working backwards from the heat the water needs to the time, without repeating the list of the first point. */
const kettleTimeExplanation = t(
  `To find how long a kettle takes, work backwards from the water. First the heat it needs, $Q = cm\\Delta t$. Only the fraction $\\eta$ of the electrical energy reaches the water, $Q = \\eta W$, so the kettle must use more than that:

$$W = \\frac{Q}{\\eta}.$$

At power $P$ it uses $W$ in the time

$$t = \\frac{W}{P} = \\frac{Q}{\\eta P}.$$

> **Watch out.** Divide by $\\eta$, not multiply: a less efficient kettle wastes more, so it takes **longer**, not less.`,
  `求电水壶加热所需的时间，要从水倒着推。先求水需要吸收的热量 $Q = cm\\Delta t$。电能只有 $\\eta$ 被水吸收，$Q = \\eta W$，所以电水壶消耗的电能要更多：

$$W = \\frac{Q}{\\eta}.$$

功率为 $P$ 时，消耗这些电能所需的时间为

$$t = \\frac{W}{P} = \\frac{Q}{\\eta P}.$$

> **注意。** 要除以 $\\eta$，不是乘以 $\\eta$：效率越低，浪费越多，所需时间越**长**。`,
);

const kettleTime: KnowledgePointDef = {
  id: "time-to-heat-water",
  title: t("The time to heat water", "加热所需的时间"),
  explanation: kettleTimeExplanation,
  generate(rng) {
    const [P, m, t1, eta] = rng.cycle(timeCases);
    const Qw = n(C_WATER)
      .mul(n(m))
      .mul(n(100 - t1));
    const time = Qw.mul(n(100)).div(n(eta)).div(n(P));
    return quantityProblem({
      prompt: t(
        `A $${P}\\ \\mathrm{W}$ kettle with an efficiency of $${eta}\\%$ heats $${m}\\ \\mathrm{kg}$ of water from $${t1}^\\circ\\mathrm{C}$ to boiling at $100^\\circ\\mathrm{C}$. How long does it take, in seconds? Take $c = 4.2\\times10^3\\ \\mathrm{J/(kg\\cdot{}^\\circ C)}$.`,
        `功率为 $${P}\\ \\mathrm{W}$、热效率为 $${eta}\\%$ 的电热水壶，把 $${m}\\ \\mathrm{kg}$ 水从 $${t1}^\\circ\\mathrm{C}$ 加热到 $100^\\circ\\mathrm{C}$ 沸腾。需要多少秒？取 $c = 4.2\\times10^3\\ \\mathrm{J/(kg\\cdot{}^\\circ C)}$。`,
      ),
      answer: time,
      unit: "s",
      sigFigs: 3,
      mistakes: [
        {
          value: Qw.div(n(P)),
          why: t(
            "Only $\\eta$ of the electrical energy reaches the water: $W = \\dfrac{Q}{\\eta}$.",
            "电能只有 $\\eta$ 被水吸收：$W = \\dfrac{Q}{\\eta}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The water needs $Q = cm\\Delta t = 4.2\\times10^3\\times${m}\\times${100 - t1} = ${show(Qw)}\\ \\mathrm{J}$. Since $Q = \\eta W$, the kettle must use $W = \\dfrac{Q}{\\eta} = \\dfrac{${show(Qw)}}{${show(n(eta).div(n(100)))}}\\ \\mathrm{J}$, which takes

$$t = \\frac{W}{P} = \\frac{Q}{\\eta P} \\approx ${qty(time, "s")}.$$`,
          `水需要吸收 $Q = cm\\Delta t = 4.2\\times10^3\\times${m}\\times${100 - t1} = ${show(Qw)}\\ \\mathrm{J}$。由 $Q = \\eta W$，电热水壶要消耗 $W = \\dfrac{Q}{\\eta} = \\dfrac{${show(Qw)}}{${show(n(eta).div(n(100)))}}\\ \\mathrm{J}$，所用时间

$$t = \\frac{W}{P} = \\frac{Q}{\\eta P} \\approx ${qty(time, "s")}.$$`,
        ),
        t(
          `$${P}\\times${show(time)}\\times${show(n(eta).div(n(100)))} \\approx ${show(Qw)}\\ \\mathrm{J}$. ✓`,
          `$${P}\\times${show(time)}\\times${show(n(eta).div(n(100)))} \\approx ${show(Qw)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

/** kettleEfficiencyMiddle teaches the electrical energy, heat and efficiency of an electric kettle. */
export const kettleEfficiencyMiddle: TopicDef = {
  id: "kettle-efficiency-middle",
  title: t("Heating Water with Electricity", "电热的利用效率"),
  summary: t(
    "Find the heat taken in by water, the electrical energy used and the efficiency of an electric kettle, and the time it needs to boil water.",
    "求水吸收的热量、电热水壶消耗的电能和热效率，以及把水烧开所需的时间。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["joules-law-middle"],
  encompasses: [],
  intro: t(
    `An electric kettle is a small experiment in energy: electricity goes in, hot water comes out, and the meter and the thermometer tell us how much of each.

The two never quite match. Some heat always warms the kettle and the room, and the ratio of the heat used to the energy spent is its efficiency.

In this lesson we put the formulas of heat and of electrical energy together, as the exam questions do.`,
    `电热水壶就是一个关于能量的小实验：输入电能，得到热水，电能表和温度计分别告诉我们各有多少。

两者从不完全相等。总有一部分热量使壶体和房间升温，有效利用的热量与消耗的电能之比就是热效率。

这节课把热量公式和电能公式结合起来，就像中考题那样。`,
  ),
  knowledgePoints: [kettleEfficiency, kettleTime],
};

// Sensor circuits

const sensors = [
  { en: "a thermistor", zh: "热敏电阻", what: t("the temperature", "温度") },
  { en: "a light-dependent resistor", zh: "光敏电阻", what: t("the light", "光照强度") },
  { en: "a gas sensor", zh: "气敏电阻", what: t("the gas concentration", "气体浓度") },
  { en: "a pressure sensor", zh: "压敏电阻", what: t("the pressure", "压力") },
] as const;

const readingCases = [
  [6, 10, 20],
  [12, 20, 40],
  [9, 15, 30],
  [6, 20, 10],
  [12, 30, 10],
  [8, 10, 30],
  [6, 5, 25],
  [9, 20, 25],
  [12, 10, 50],
  [3, 10, 5],
  [18, 40, 20],
  [4, 15, 5],
] as const;

const sensorExplanation = t(
  `A **sensor** is a resistor whose resistance changes with something we want to measure: a **thermistor** with temperature, a **light-dependent resistor** with light, a gas or pressure sensor with gas or pressure.

In series with a fixed resistor $R_0$ on a supply $U$, it changes the current and the shares of voltage, and a meter turns that change into a reading:

$$I = \\frac{U}{R_0 + R}, \\qquad U_0 = IR_0.$$

If the sensor's resistance falls, the current rises and $R_0$ takes more voltage; the sensor itself takes less.

> **Watch out.** Read which resistor the voltmeter is across: across $R_0$ the reading rises as the sensor's resistance falls, across the sensor it falls.`,
  `**传感器**是电阻随被测量变化的元件：**热敏电阻**随温度、**光敏电阻**随光照、气敏电阻和压敏电阻随气体浓度和压力而变。

它与定值电阻 $R_0$ 串联在电压为 $U$ 的电源上，会改变电流和电压的分配，电表把这种变化变成读数：

$$I = \\frac{U}{R_0 + R}, \\qquad U_0 = IR_0.$$

传感器的电阻减小，电流增大，$R_0$ 分得的电压增大，传感器自身分得的电压减小。

> **注意。** 看清电压表并联在哪个电阻两端：并联在 $R_0$ 两端，传感器电阻减小时读数增大；并联在传感器两端，读数减小。`,
);

const sensorReading: KnowledgePointDef = {
  id: "meter-reading-with-a-sensor",
  title: t("The meter reading", "电表的读数"),
  explanation: sensorExplanation,
  generate(rng) {
    const [[U, R0, R], i] = rng.cycle(readingCases.map((c, j) => [c, j] as const));
    const s = sensors[i % sensors.length] ?? sensors[0];
    const U0 = n(U)
      .mul(n(R0))
      .div(n(R0 + R));
    return quantityProblem({
      prompt: t(
        `${s.en[0]?.toUpperCase()}${s.en.slice(1)} is in series with a fixed resistor $R_0 = ${R0}\\ \\Omega$ on a $${U}\\ \\mathrm{V}$ supply, with a voltmeter across $R_0$. At the moment, the sensor's resistance is $${R}\\ \\Omega$. What does the voltmeter read?`,
        `${s.zh}与定值电阻 $R_0 = ${R0}\\ \\Omega$ 串联在 $${U}\\ \\mathrm{V}$ 的电源上，电压表并联在 $R_0$ 两端。此时${s.zh}的阻值为 $${R}\\ \\Omega$。电压表的示数是多少？`,
      ),
      answer: U0,
      unit: "V",
      sigFigs: 3,
      mistakes: [
        {
          value: n(U).sub(U0),
          why: t(
            "That is the voltage across the sensor; the voltmeter is across $R_0$.",
            "那是传感器两端的电压；电压表并联在 $R_0$ 两端。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$I = \\dfrac{U}{R_0 + R} = \\dfrac{${U}}{${R0} + ${R}} = ${show(n(U).div(n(R0 + R)))}\\ \\mathrm{A}$, so $U_0 = IR_0 = ${show(n(U).div(n(R0 + R)))}\\times${R0} = ${qty(U0, "V")}$.`,
          `$I = \\dfrac{U}{R_0 + R} = \\dfrac{${U}}{${R0} + ${R}} = ${show(n(U).div(n(R0 + R)))}\\ \\mathrm{A}$，$U_0 = IR_0 = ${show(n(U).div(n(R0 + R)))}\\times${R0} = ${qty(U0, "V")}$。`,
        ),
        t(
          `The sensor takes $${show(n(U).sub(U0))}\\ \\mathrm{V}$, and the two add up to $${U}\\ \\mathrm{V}$. ✓`,
          `传感器分得 $${show(n(U).sub(U0))}\\ \\mathrm{V}$，两者之和为 $${U}\\ \\mathrm{V}$。✓`,
        ),
      ),
    });
  },
};

const thermistorCases = [
  [6, 10, "0.2", 50, "0.5"],
  [12, 20, "0.3", 80, 1],
  [9, 15, "0.3", 40, "0.5"],
  [6, 20, "0.15", 50, "0.25"],
  [12, 10, "0.4", 50, "0.5"],
  [6, 5, "0.3", 30, "0.25"],
  [9, 10, "0.36", 40, "0.5"],
  [12, 30, "0.24", 60, "0.5"],
  [3, 5, "0.2", 20, "0.2"],
  [6, 10, "0.25", 40, "0.4"],
  [8, 20, "0.2", 50, "0.25"],
  [9, 20, "0.3", 25, "0.25"],
] as const;

const sensorResistance: KnowledgePointDef = {
  id: "sensor-resistance-from-a-meter",
  title: t("What the sensor measures", "由电表读数求被测量"),
  explanation: sensorExplanation,
  generate(rng) {
    const [U, R0, I, a, k] = rng.cycle(thermistorCases);
    const R = n(U).div(n(I)).sub(n(R0));
    const temp = n(a).sub(R).div(n(k));
    return multistep(
      {
        prompt: t(
          `A thermistor is in series with $R_0 = ${R0}\\ \\Omega$ and an ammeter on a $${U}\\ \\mathrm{V}$ supply. Its resistance at a temperature $t$ (in $^\\circ\\mathrm{C}$) is $R = (${a} - ${k}t)\\ \\Omega$. The ammeter reads $${I}\\ \\mathrm{A}$.`,
          `热敏电阻与 $R_0 = ${R0}\\ \\Omega$ 和电流表串联在 $${U}\\ \\mathrm{V}$ 的电源上。它在温度 $t$（单位 $^\\circ\\mathrm{C}$）时的阻值为 $R = (${a} - ${k}t)\\ \\Omega$。电流表示数为 $${I}\\ \\mathrm{A}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the thermistor's resistance?", "热敏电阻的阻值是多少？"),
            answer: R,
            unit: "Ω",
            sigFigs: 3,
            mistakes: [
              {
                value: n(U).div(n(I)),
                why: t("$\\dfrac{U}{I}$ is the total resistance: subtract $R_0$.", "$\\dfrac{U}{I}$ 是总电阻：要减去 $R_0$。"),
              },
            ],
            solution: withCheck(
              t(
                `The total resistance is $\\dfrac{U}{I} = \\dfrac{${U}}{${I}} = ${show(n(U).div(n(I)))}\\ \\Omega$, so $R = ${show(n(U).div(n(I)))} - ${R0} = ${qty(R, "Ω")}$.`,
                `总电阻 $\\dfrac{U}{I} = \\dfrac{${U}}{${I}} = ${show(n(U).div(n(I)))}\\ \\Omega$，所以 $R = ${show(n(U).div(n(I)))} - ${R0} = ${qty(R, "Ω")}$。`,
              ),
              t(
                `$\\dfrac{${U}}{${R0} + ${show(R)}} = ${I}\\ \\mathrm{A}$. ✓`,
                `$\\dfrac{${U}}{${R0} + ${show(R)}} = ${I}\\ \\mathrm{A}$。✓`,
              ),
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the temperature?", "此时的温度是多少？"),
            answer: temp,
            unit: "°C",
            sigFigs: 3,
            mistakes: [
              {
                value: n(a)
                  .sub(n(U).div(n(I)))
                  .div(n(k)),
                why: t("Use the thermistor's own resistance, not the total.", "要用热敏电阻自身的阻值，不是总电阻。"),
              },
            ],
            solution: withCheck(
              t(
                `From $${show(R)} = ${a} - ${k}t$, $t = \\dfrac{${a} - ${show(R)}}{${k}} = ${qty(temp, "°C")}$.`,
                `由 $${show(R)} = ${a} - ${k}t$，得 $t = \\dfrac{${a} - ${show(R)}}{${k}} = ${qty(temp, "°C")}$。`,
              ),
              t(
                `$${a} - ${k}\\times${show(temp)} = ${show(R)}\\ \\Omega$. ✓`,
                `$${a} - ${k}\\times${show(temp)} = ${show(R)}\\ \\Omega$。✓`,
              ),
            ),
          }),
        ),
      ],
    );
  },
};

/** sensorCircuitsMiddle teaches circuits with thermistors, light-dependent resistors and other sensors. */
export const sensorCircuitsMiddle: TopicDef = {
  id: "sensor-circuits-middle",
  title: t("Sensor Circuits", "传感器电路"),
  summary: t(
    "Find the meter readings of a circuit with a thermistor, light-dependent resistor or other sensor, and work back from a reading to the sensor's resistance and what it measures.",
    "求含热敏电阻、光敏电阻等传感器的电路中电表的读数，并由读数反推传感器的阻值和被测量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `An electronic thermometer, a street lamp that switches on at dusk, a breath tester for drivers: each has a resistor inside whose resistance changes with what it senses.

Put in series with a fixed resistor and a meter, the change of resistance becomes a change of reading. The physics is nothing more than Ohm's law in a series circuit.

In this lesson we find the readings such circuits give, and work back from a reading to what was measured.`,
    `电子体温计、天黑自动亮的路灯、酒精测试仪：它们内部都有一个电阻随被测量变化的元件。

把它与定值电阻和电表串联，电阻的变化就变成了读数的变化。其中的物理不过是串联电路中的欧姆定律。

这节课求这类电路中电表的读数，并由读数反推被测的量。`,
  ),
  knowledgePoints: [sensorReading, sensorResistance],
};

// Fuses and overload

const loadCases = [
  [10, 1200],
  [16, 2000],
  [20, 2500],
  [10, 800],
  [16, 1500],
  [25, 3000],
  [32, 4400],
  [20, 3300],
  [10, 1600],
  [16, 2200],
  [25, 4000],
  [40, 5500],
] as const;

const overloadExplanation = t(
  `Too large a current in household wiring overheats the wires and can start a fire. It has two causes:

- a **short circuit**, where the live and neutral wires touch with almost no resistance between them;
- **overload**, too much total power in use at once, since $I = \\dfrac{P}{U}$ on $220\\ \\mathrm{V}$.

A **fuse**, a wire of low melting point, melts and breaks the circuit; an **air switch** trips. A rating of $I_{\\max}$ allows at most $P_{\\max} = UI_{\\max}$.

> **Watch out.** Never replace a fuse with copper or iron wire: it will not melt, and the wiring burns instead.`,
  `家庭电路中电流过大会使导线过热，甚至引起火灾。原因有两个：

- **短路**：火线与零线直接接通，中间几乎没有电阻；
- **用电器总功率过大**：在 $220\\ \\mathrm{V}$ 下 $I = \\dfrac{P}{U}$。

**保险丝**是熔点低的导线，电流过大时熔断，切断电路；**空气开关**则会跳闸。额定电流 $I_{\\max}$ 允许的最大总功率为 $P_{\\max} = UI_{\\max}$。

> **注意。** 绝不能用铜丝或铁丝代替保险丝：它们不会熔断，烧坏的就是电线了。`,
);

const powerLimit: KnowledgePointDef = {
  id: "most-power-a-circuit-takes",
  title: t("The most power a circuit takes", "电路允许的最大功率"),
  explanation: overloadExplanation,
  generate(rng) {
    const [Imax, on] = rng.cycle(loadCases);
    const Pmax = n(220).mul(n(Imax));
    const more = Pmax.sub(n(on));
    return multistep(
      {
        prompt: t(
          `A household circuit on $220\\ \\mathrm{V}$ has an air switch rated $${Imax}\\ \\mathrm{A}$. Appliances of $${on}\\ \\mathrm{W}$ in all are already on.`,
          `电压为 $220\\ \\mathrm{V}$ 的家庭电路装有额定电流为 $${Imax}\\ \\mathrm{A}$ 的空气开关，正在使用的用电器总功率为 $${on}\\ \\mathrm{W}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the most power the circuit can take at once?", "这个电路同时使用的用电器总功率最大为多少？"),
            answer: Pmax,
            unit: "W",
            sigFigs: 3,
            mistakes: [
              { value: n(Imax).mul(n(Imax)).mul(n(220)), why: t("$P = UI$: the current enters once.", "$P = UI$：电流只乘一次。") },
            ],
            solution: withCheck(
              t(
                `$P_{\\max} = UI_{\\max} = 220\\times${Imax} = ${qty(Pmax, "W")}$.`,
                `$P_{\\max} = UI_{\\max} = 220\\times${Imax} = ${qty(Pmax, "W")}$。`,
              ),
              t(`$\\dfrac{${show(Pmax)}}{220} = ${Imax}\\ \\mathrm{A}$. ✓`, `$\\dfrac{${show(Pmax)}}{220} = ${Imax}\\ \\mathrm{A}$。✓`),
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much more power can still be switched on?", "还能再接入多大功率的用电器？"),
            answer: more,
            unit: "W",
            sigFigs: 3,
            mistakes: [
              { value: Pmax, why: t(`$${on}\\ \\mathrm{W}$ of it is already in use.`, `其中 $${on}\\ \\mathrm{W}$ 已经在使用。`) },
            ],
            solution: withCheck(
              t(
                `What is left is $${show(Pmax)} - ${on} = ${qty(more, "W")}$.`,
                `剩余的功率为 $${show(Pmax)} - ${on} = ${qty(more, "W")}$。`,
              ),
              t(
                `In all $\\dfrac{${show(Pmax)}}{220} = ${Imax}\\ \\mathrm{A}$: just the rating. ✓`,
                `总电流为 $\\dfrac{${show(Pmax)}}{220} = ${Imax}\\ \\mathrm{A}$，恰好等于额定电流。✓`,
              ),
            ),
          }),
        ),
      ],
    );
  },
};

const RATINGS = [5, 10, 16, 20, 25, 32, 40] as const;

const fuseCases = [700, 1500, 2600, 3900, 5000, 6600, 1000, 2000, 3000, 4200, 5300, 1800] as const;

const choosingFuse: KnowledgePointDef = {
  id: "choosing-a-fuse",
  title: t("Choosing a fuse", "选择保险丝"),
  explanation: overloadExplanation,
  generate(rng) {
    const P = rng.cycle(fuseCases);
    const I = n(P).div(n(220));
    const ok = RATINGS.find((r) => r >= I.toNumber()) ?? 40;
    const below = [...RATINGS].reverse().find((r) => r < I.toNumber()) ?? 3;
    const far = RATINGS.find((r) => r > ok * 1.9) ?? 63;
    return choiceProblem(rng, {
      prompt: t(
        `The appliances on a $220\\ \\mathrm{V}$ circuit add up to $${P}\\ \\mathrm{W}$ at most. Which is the best rating for its fuse?`,
        `$220\\ \\mathrm{V}$ 的电路中，用电器的总功率最大为 $${P}\\ \\mathrm{W}$。保险丝的额定电流选哪个最合适？`,
      ),
      correct: t(`${ok} A`, `${ok} A`),
      wrong: [
        {
          text: t(`${below} A`, `${below} A`),
          why: t(
            `The current reaches $${show(I)}\\ \\mathrm{A}$, so a ${below} A fuse melts in normal use.`,
            `电流可达 $${show(I)}\\ \\mathrm{A}$，${below} A 的保险丝在正常使用时就会熔断。`,
          ),
        },
        {
          text: t(`${far} A`, `${far} A`),
          why: t(
            "So large a fuse lets the current grow far too large before it melts.",
            "额定电流太大，电流过大时也不熔断，起不到保护作用。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The largest current is $I = \\dfrac{P}{U} = \\dfrac{${P}}{220} \\approx ${show(I)}\\ \\mathrm{A}$. The fuse must carry that without melting, but melt soon above it: the smallest rating above $${show(I)}\\ \\mathrm{A}$ is **${ok} A**.`,
          `最大电流 $I = \\dfrac{P}{U} = \\dfrac{${P}}{220} \\approx ${show(I)}\\ \\mathrm{A}$。保险丝要能通过这个电流而不熔断，又要在电流过大时尽快熔断：大于 $${show(I)}\\ \\mathrm{A}$ 的最小额定电流是 **${ok} A**。`,
        ),
        t(
          `$${ok}\\ \\mathrm{A}\\times220\\ \\mathrm{V} = ${ok * 220}\\ \\mathrm{W} \\ge ${P}\\ \\mathrm{W}$. ✓`,
          `$${ok}\\ \\mathrm{A}\\times220\\ \\mathrm{V} = ${ok * 220}\\ \\mathrm{W} \\ge ${P}\\ \\mathrm{W}$。✓`,
        ),
      ),
    });
  },
};

/** fusesAndOverloadMiddle teaches the causes of too large a current, fuses and air switches, and the power a circuit allows. */
export const fusesAndOverloadMiddle: TopicDef = {
  id: "fuses-and-overload-middle",
  title: t("Fuses and Overload", "保险丝与电路过载"),
  summary: t(
    "Explain short circuits and overload, find the most power a fuse or air switch allows and what more can be switched on, and choose a fuse for a circuit.",
    "说明短路和用电器总功率过大，求保险丝或空气开关允许的最大功率及还能接入的功率，为电路选择保险丝。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["household-electricity-middle"],
  encompasses: [],
  intro: t(
    `Switch on the kettle, the heater and the oven together, and the lights go out: the air switch has tripped. It did its job.

Every circuit in a home is built to carry a certain current. Past it, the wires grow hot inside the walls, and the fuse or air switch must cut the power first.

In this lesson we see why the current grows too large, and how much a circuit can safely take.`,
    `同时打开电水壶、电暖器和电烤箱，灯忽然灭了：空气开关跳闸了。它是在尽职尽责。

家里的每条电路都只能承载一定的电流。超过它，墙里的电线就会发热，保险丝或空气开关必须先切断电源。

这节课了解电流为什么会过大，以及一条电路能安全地承担多大功率。`,
  ),
  knowledgePoints: [powerLimit, choosingFuse],
};

// Actual power in series and parallel

const pairCases = [
  [100, 25],
  [100, 40],
  [60, 40],
  [100, 60],
  [40, 25],
  [60, 15],
  [200, 50],
  [150, 50],
  [80, 20],
  [120, 40],
  [90, 10],
  [40, 10],
] as const;

const actualExplanation = t(
  `A lamp marked "220 V 100 W" draws $100\\ \\mathrm{W}$ only on $220\\ \\mathrm{V}$. Its resistance, taken as fixed, is

$$R = \\frac{U_\\text{rated}^2}{P_\\text{rated}},$$

and on any other voltage its **actual power** is $P = \\dfrac{U^2}{R}$, so $P = P_\\text{rated}\\left(\\dfrac{U}{U_\\text{rated}}\\right)^2$.

Two lamps in **series** share one current, and the one with the **larger resistance**, the lower rated power, glows brighter, since $P = I^2R$.

> **Watch out.** Half the voltage gives a quarter of the power, not half: the power goes as the square of the voltage.`,
  `标有"220 V 100 W"的灯泡只有在 $220\\ \\mathrm{V}$ 下功率才是 $100\\ \\mathrm{W}$。把电阻看作不变，

$$R = \\frac{U_\\text{额}^2}{P_\\text{额}},$$

在其他电压下的**实际功率** $P = \\dfrac{U^2}{R}$，即 $P = P_\\text{额}\\left(\\dfrac{U}{U_\\text{额}}\\right)^2$。

两灯**串联**时电流相同，由 $P = I^2R$，**电阻大**（额定功率小）的灯更亮。

> **注意。** 电压减半，功率变为四分之一，不是一半：功率与电压的二次方成正比。`,
);

const lampsInSeries: KnowledgePointDef = {
  id: "two-lamps-in-series",
  title: t("Two lamps in series", "两灯串联"),
  explanation: actualExplanation,
  generate(rng) {
    const [P1, P2] = rng.cycle(pairCases);
    const R1 = n(220 * 220).div(n(P1));
    const R2 = n(220 * 220).div(n(P2));
    const I = n(220).div(R1.add(R2));
    const A1 = I.mul(I).mul(R1);
    const total = n(P1 * P2).div(n(P1 + P2));
    return multistep(
      {
        prompt: t(
          `Lamps marked "220 V ${P1} W" and "220 V ${P2} W" are connected in series on $220\\ \\mathrm{V}$. Take their resistances as fixed.`,
          `标有"220 V ${P1} W"和"220 V ${P2} W"的两盏灯串联在 $220\\ \\mathrm{V}$ 的电路中，不考虑灯丝电阻的变化。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(`What is the actual power of the ${P1} W lamp?`, `${P1} W 灯的实际功率是多少？`),
            answer: A1,
            unit: "W",
            sigFigs: 3,
            mistakes: [
              {
                value: n(P1).div(n(4)),
                why: t("The lamps do not share the voltage equally: their resistances differ.", "两灯电阻不同，并不平分电压。"),
              },
            ],
            solution: withCheck(
              t(
                `$R_1 = \\dfrac{220^2}{${P1}} = ${show(R1)}\\ \\Omega$ and $R_2 = \\dfrac{220^2}{${P2}} = ${show(R2)}\\ \\Omega$. The current is $I = \\dfrac{220}{R_1 + R_2} = ${show(I)}\\ \\mathrm{A}$, so $P_1 = I^2R_1 \\approx ${qty(A1, "W")}$.`,
                `$R_1 = \\dfrac{220^2}{${P1}} = ${show(R1)}\\ \\Omega$，$R_2 = \\dfrac{220^2}{${P2}} = ${show(R2)}\\ \\Omega$。电流 $I = \\dfrac{220}{R_1 + R_2} = ${show(I)}\\ \\mathrm{A}$，所以 $P_1 = I^2R_1 \\approx ${qty(A1, "W")}$。`,
              ),
              t(`It is dimmer than the ${P2} W lamp, whose resistance is larger. ✓`, `它比电阻较大的 ${P2} W 灯暗。✓`),
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the total power of the two?", "两灯的总功率是多少？"),
            answer: total,
            unit: "W",
            sigFigs: 3,
            mistakes: [
              {
                value: n(P1 + P2),
                why: t(
                  "Those are the rated powers on 220 V each; in series each gets less.",
                  "那是各自在 220 V 下的额定功率；串联后每盏灯得到的电压都较小。",
                ),
              },
            ],
            solution: withCheck(
              t(
                `$P = \\dfrac{U^2}{R_1 + R_2} = \\dfrac{220^2}{${show(R1.add(R2))}} \\approx ${qty(total, "W")}$.`,
                `$P = \\dfrac{U^2}{R_1 + R_2} = \\dfrac{220^2}{${show(R1.add(R2))}} \\approx ${qty(total, "W")}$。`,
              ),
              t(
                `It is less than either rated power: in series the resistance only grows. ✓`,
                `它比任一盏灯的额定功率都小：串联后总电阻更大。✓`,
              ),
            ),
          }),
        ),
      ],
    );
  },
};

const lowCases = [
  [220, 100, 110],
  [220, 40, 110],
  [220, 60, 200],
  [220, 100, 198],
  [220, 1000, 200],
  [6, 3, 3],
  [12, 6, 6],
  [6, 6, 4],
  [12, 24, 9],
  [220, 800, 176],
  [3, "1.5", 2],
  [220, 1210, 110],
] as const;

const lampOnLowVoltage: KnowledgePointDef = {
  id: "power-on-another-voltage",
  title: t("Power on another voltage", "非额定电压下的功率"),
  explanation: actualExplanation,
  generate(rng) {
    const [U0, P0, U] = rng.cycle(lowCases);
    const R = n(U0 * U0).div(n(P0));
    const P = n(U * U).div(R);
    return quantityProblem({
      prompt: t(
        `An appliance is marked "${U0} V ${P0} W". What is its actual power on $${U}\\ \\mathrm{V}$? Take its resistance as fixed.`,
        `某用电器标有"${U0} V ${P0} W"。接在 $${U}\\ \\mathrm{V}$ 的电压下，它的实际功率是多少？不考虑电阻的变化。`,
      ),
      answer: P,
      unit: "W",
      sigFigs: 3,
      mistakes: [
        { value: n(P0).mul(n(U)).div(n(U0)), why: t("The power goes as the square of the voltage.", "功率与电压的二次方成正比。") },
      ],
      solution: withCheck(
        t(
          `$R = \\dfrac{U_\\text{rated}^2}{P_\\text{rated}} = \\dfrac{${U0}^2}{${P0}} = ${show(R)}\\ \\Omega$, so $P = \\dfrac{U^2}{R} = \\dfrac{${U}^2}{${show(R)}} \\approx ${qty(P, "W")}$.`,
          `$R = \\dfrac{U_\\text{额}^2}{P_\\text{额}} = \\dfrac{${U0}^2}{${P0}} = ${show(R)}\\ \\Omega$，所以 $P = \\dfrac{U^2}{R} = \\dfrac{${U}^2}{${show(R)}} \\approx ${qty(P, "W")}$。`,
        ),
        t(
          `$${P0}\\times\\left(\\dfrac{${U}}{${U0}}\\right)^2 = ${show(P)}\\ \\mathrm{W}$, less than the rated power. ✓`,
          `$${P0}\\times\\left(\\dfrac{${U}}{${U0}}\\right)^2 = ${show(P)}\\ \\mathrm{W}$，小于额定功率。✓`,
        ),
      ),
    });
  },
};

/** actualPowerMiddle teaches the actual power of appliances off their rated voltage and of lamps in series. */
export const actualPowerMiddle: TopicDef = {
  id: "actual-power-middle",
  title: t("Actual Power in Circuits", "实际功率的计算"),
  summary: t(
    "Find the resistance of an appliance from its rating, its actual power on another voltage, and the powers of two lamps in series.",
    "由铭牌求用电器的电阻，求它在非额定电压下的实际功率，以及两灯串联时的功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-power-middle"],
  encompasses: [{ topic: "electrical-power-middle", weight: 0.2 }],
  intro: t(
    `The label on a lamp says what it does on the voltage it was made for. Put it on another, or in series with another lamp, and it does something else.

The key is the resistance, which the label tells us too: from the rated voltage and power we find it, and from it everything else.

In this lesson we find actual powers, as the exam's calculation questions ask.`,
    `灯泡铭牌上标的是它在设计电压下的表现。接在其他电压下，或与另一盏灯串联，它的表现就不同了。

关键是电阻，铭牌也告诉了我们：由额定电压和额定功率求出电阻，其余的都由它推出。

这节课按中考计算题的要求，求用电器的实际功率。`,
  ),
  knowledgePoints: [lampOnLowVoltage, lampsInSeries],
};

import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a third set of exam topics of electricity and magnetism.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// A capacitor whose plates are moved

const capCases = [
  [2, 10, 2, 2],
  [5, 20, 1, 2],
  [10, 6, 3, 3],
  [4, 12, 2, 3],
  [1, 100, 5, 2],
  [20, 9, 3, 3],
  [8, 15, 5, 2],
  [3, 30, 2, 2],
  [6, 24, 4, 4],
  [50, 2, 1, 2],
  [12, 18, 6, 3],
  [25, 8, 2, 4],
] as const;

const capExplanation = t(
  `A parallel-plate capacitor has $C = \\frac{\\varepsilon_r S}{4\\pi kd}$, so multiplying the spacing $d$ by $f$ divides $C$ by $f$. What happens next depends on what is held fixed:

- **Still connected to the battery**: the voltage $U$ stays the same. Then $Q = CU$ is divided by $f$, and the field $E = \\frac{U}{d}$ is divided by $f$.
- **Disconnected first**: the charge $Q$ stays the same, having nowhere to go. Then $U = \\frac{Q}{C}$ is multiplied by $f$, and $E = \\frac{U}{d} = \\frac{4\\pi kQ}{\\varepsilon_r S}$ does not change.

> **Watch out.** Decide first which of $U$ and $Q$ is fixed; every other quantity follows from that.`,
  `平行板电容器的电容 $C = \\frac{\\varepsilon_r S}{4\\pi kd}$，板间距离 $d$ 变为 $f$ 倍时，$C$ 变为原来的 $\\frac{1}{f}$。接下来要看什么量不变：

- **始终与电源相连**：电压 $U$ 不变。$Q = CU$ 变为原来的 $\\frac{1}{f}$，场强 $E = \\frac{U}{d}$ 也变为原来的 $\\frac{1}{f}$。
- **先断开电源**：电荷量 $Q$ 无处可去，保持不变。$U = \\frac{Q}{C}$ 变为原来的 $f$ 倍，$E = \\frac{U}{d} = \\frac{4\\pi kQ}{\\varepsilon_r S}$ 不变。

> **注意。** 先判断 $U$ 和 $Q$ 哪个不变，其余各量都由此推出。`,
);

const capScene = (C: number, U: number, d: number, f: number, connected: boolean): Text =>
  t(
    `A parallel-plate capacitor of capacitance $${qty(C, "µF")}$, with its plates $${qty(d, "mm")}$ apart, is charged by a battery of $${qty(U, "V")}$. ${connected ? "Still connected to the battery," : "It is then disconnected from the battery, and"} its plates are moved apart until they are ${f} times as far apart.`,
    `电容为 $${qty(C, "µF")}$、两板相距 $${qty(d, "mm")}$ 的平行板电容器用 $${qty(U, "V")}$ 的电源充电。${connected ? "保持与电源相连，" : "然后断开电源，"}把两板间距离增大到原来的 ${f} 倍。`,
  );

const capKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Plates moved while connected to the battery", "与电源相连时改变板间距离"),
  explanation: capExplanation,
  generate(rng) {
    const [C, U, d, f] = rng.cycle(capCases);
    const Q2 = n(C * U).div(n(f));
    const E2 = n(U).div(n(d).div(n(1000)).mul(n(f)));
    return multistep({ prompt: capScene(C, U, d, f, true) }, [
      part(
        quantityProblem({
          prompt: t("What is the charge on the capacitor afterwards?", "改变后电容器所带的电荷量是多少？"),
          answer: Q2,
          unit: "µC",
          mistakes: [
            {
              value: n(C * U),
              why: t(
                "The voltage is fixed, not the charge: $C$ falls, so $Q = CU$ falls.",
                "不变的是电压而不是电荷量：$C$ 减小，$Q = CU$ 也减小。",
              ),
            },
          ],
          solution: t(
            `The capacitance falls to $\\frac{${C}}{${f}}\\ \\mathrm{\\mu F}$, and the battery keeps $U = ${U}\\ \\mathrm{V}$ across it:

$$Q' = C'U = \\frac{${C}}{${f}}\\times${U} ${approx(Q2)} ${qty(Q2, "µC")}.$$

**Check.** The charge was $${C * U}\\ \\mathrm{\\mu C}$; the difference flowed back into the battery. ✓`,
            `电容减小为 $\\frac{${C}}{${f}}\\ \\mathrm{\\mu F}$，电源使两板间电压保持 $U = ${U}\\ \\mathrm{V}$：

$$Q' = C'U = \\frac{${C}}{${f}}\\times${U} ${approx(Q2)} ${qty(Q2, "µC")}.$$

**检验。** 原来带电 $${C * U}\\ \\mathrm{\\mu C}$；减少的电荷流回了电源。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the field between the plates afterwards?", "改变后两板间的电场强度是多少？"),
          answer: E2,
          unit: "V/m",
          mistakes: [
            {
              value: n(U).div(n(d).div(n(1000))),
              why: t("The voltage is the same but spread over a larger gap.", "电压不变，但分布在更大的间距上。"),
            },
          ],
          solution: t(
            `The voltage is still $${U}\\ \\mathrm{V}$, now across $${f}\\times${d} = ${f * d}\\ \\mathrm{mm}$:

$$E' = \\frac{U}{d'} = \\frac{${U}}{${show(n(f * d).div(n(1000)))}} ${approx(E2)} ${qty(E2, "V/m")}.$$

**Check.** It is $\\frac{1}{${f}}$ of the field before, $${show(n(U).div(n(d).div(n(1000))))}\\ \\mathrm{V/m}$. ✓`,
            `电压仍为 $${U}\\ \\mathrm{V}$，间距变为 $${f}\\times${d} = ${f * d}\\ \\mathrm{mm}$：

$$E' = \\frac{U}{d'} = \\frac{${U}}{${show(n(f * d).div(n(1000)))}} ${approx(E2)} ${qty(E2, "V/m")}.$$

**检验。** 它是原来场强 $${show(n(U).div(n(d).div(n(1000))))}\\ \\mathrm{V/m}$ 的 $\\frac{1}{${f}}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const capHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Plates moved after the battery is disconnected", "断开电源后改变板间距离"),
  explanation: capExplanation,
  generate(rng) {
    const [C, U, d, f] = rng.cycle(capCases);
    const U2 = n(U * f);
    const E = n(U).div(n(d).div(n(1000)));
    return multistep({ prompt: capScene(C, U, d, f, false) }, [
      part(
        quantityProblem({
          prompt: t("What is the voltage between the plates afterwards?", "改变后两板间的电压是多少？"),
          answer: U2,
          unit: "V",
          mistakes: [
            { value: n(U), why: t("Without the battery the charge is fixed, not the voltage.", "断开电源后不变的是电荷量而不是电压。") },
          ],
          solution: t(
            `Disconnected, the plates keep their charge $Q = CU = ${C * U}\\ \\mathrm{\\mu C}$, while the capacitance falls to $\\frac{${C}}{${f}}\\ \\mathrm{\\mu F}$:

$$U' = \\frac{Q}{C'} = \\frac{${C * U}}{${C}/${f}} ${approx(U2)} ${qty(U2, "V")}.$$

**Check.** Pulling the plates apart against their attraction does work, which raises the stored energy $\\tfrac{1}{2}QU$: $U$ must rise. ✓`,
            `断开电源后，两板电荷量 $Q = CU = ${C * U}\\ \\mathrm{\\mu C}$ 不变，电容减小为 $\\frac{${C}}{${f}}\\ \\mathrm{\\mu F}$：

$$U' = \\frac{Q}{C'} = \\frac{${C * U}}{${C}/${f}} ${approx(U2)} ${qty(U2, "V")}.$$

**检验。** 克服两板间的吸引力拉开极板要做功，储存的能量 $\\tfrac{1}{2}QU$ 增大：$U$ 必然增大。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the field between the plates afterwards?", "改变后两板间的电场强度是多少？"),
          answer: E,
          unit: "V/m",
          mistakes: [
            {
              value: E.div(n(f)),
              why: t("The voltage rises in the same proportion as the gap: $E$ is unchanged.", "电压与间距按相同比例增大：$E$ 不变。"),
            },
          ],
          solution: t(
            `Now $U' = ${U * f}\\ \\mathrm{V}$ across $d' = ${f * d}\\ \\mathrm{mm}$:

$$E' = \\frac{U'}{d'} = \\frac{${U * f}}{${show(n(f * d).div(n(1000)))}} ${approx(E)} ${qty(E, "V/m")}.$$

**Check.** $E = \\frac{4\\pi kQ}{\\varepsilon_r S}$ depends on the charge per area only, and neither changed. ✓`,
            `现在 $U' = ${U * f}\\ \\mathrm{V}$，$d' = ${f * d}\\ \\mathrm{mm}$：

$$E' = \\frac{U'}{d'} = \\frac{${U * f}}{${show(n(f * d).div(n(1000)))}} ${approx(E)} ${qty(E, "V/m")}.$$

**检验。** $E = \\frac{4\\pi kQ}{\\varepsilon_r S}$ 只与电荷面密度有关，而它没有变。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoCapacitorPlatesMoved asks a parallel-plate capacitor whose spacing changes, connected or disconnected. */
export const gaokaoCapacitorPlatesMoved = examTopic(
  "gaokao-capacitor-plates-moved",
  t("Gaokao: Moving a Capacitor's Plates", "高考：电容器的动态分析"),
  t(
    "Exam questions on a parallel-plate capacitor whose plates are moved apart, still connected to its battery or disconnected: the charge, the voltage and the field.",
    "平行板电容器动态分析的高考题：与电源相连或断开后改变板间距离，求电荷量、电压和场强。",
  ),
  "electricity-and-magnetism",
  ["capacitors"],
  [],
  t(
    "Fixed voltage or fixed charge: the papers ask which, and then every quantity of the capacitor follows.",
    "电压不变还是电荷量不变：高考先考查这一判断，其余各量随之而定。",
  ),
  [capKp, capHarderKp],
);

// A motor in a circuit

const motorCases = [
  [12, 2, 1, 1],
  [24, 2, 2, 2],
  [6, 1, 1, "0.5"],
  [36, 5, "0.4", 5],
  [220, 5, 4, 50],
  [12, 3, "0.5", "1.5"],
  [48, 4, 2, 8],
  [110, 10, 1, 50],
  [24, 4, 1, 4],
  [9, 1, 1, "0.4"],
  [60, 3, 4, 4],
  [100, 2, 5, 9],
] as const;

const motorExplanation = t(
  `A motor is not a pure resistor: while it turns, most of its input power becomes mechanical work, and only the part $I^2r$ heats its coil of resistance $r$.

$$P_{\\text{in}} = UI, \\qquad P_{\\text{heat}} = I^2r, \\qquad P_{\\text{out}} = UI - I^2r.$$

Ohm's law $I = \\frac{U}{r}$ does **not** hold while it turns, because the turning coil makes a back emf. If the motor is **stalled**, it is just a resistor: $I = \\frac{U}{r}$, much larger, and all the power becomes heat, which can burn it out.

> **Watch out.** $\\frac{U^2}{r}$ is not the heating power of a turning motor; use $I^2r$ with the measured current.`,
  `电动机不是纯电阻：转动时输入功率的大部分转化为机械功，只有 $I^2r$ 这部分使电阻为 $r$ 的线圈发热。

$$P_{\\text{入}} = UI, \\qquad P_{\\text{热}} = I^2r, \\qquad P_{\\text{出}} = UI - I^2r.$$

电动机转动时欧姆定律 $I = \\frac{U}{r}$ **不**成立，因为转动的线圈产生反电动势。若电动机被**卡住**不转，它就是纯电阻：$I = \\frac{U}{r}$，电流大得多，功率全部变成热，可能烧坏电动机。

> **注意。** 转动的电动机的发热功率不是 $\\frac{U^2}{r}$；要用测得的电流计算 $I^2r$。`,
);

const motorScene = (U: number, I: number, r: number | string, m: number | string): Text =>
  t(
    `A motor whose coil has resistance $${qty(r, "Ω")}$ runs on $${qty(U, "V")}$ and draws $${qty(I, "A")}$ while it lifts a load of mass $${qty(m, "kg")}$ steadily. Take $g = ${qty(10, "m/s^2")}$ and neglect friction.`,
    `线圈电阻为 $${qty(r, "Ω")}$ 的电动机接在 $${qty(U, "V")}$ 的电压上，匀速提升质量为 $${qty(m, "kg")}$ 的重物时电流为 $${qty(I, "A")}$。取 $g = ${qty(10, "m/s^2")}$，不计摩擦。`,
  );

const motorKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Heat and mechanical power of a motor", "电动机的发热功率与输出功率"),
  explanation: motorExplanation,
  generate(rng) {
    const [U, I, r, m] = rng.cycle(motorCases);
    const heat = n(I * I).mul(n(r));
    const out = n(U * I).sub(heat);
    return multistep({ prompt: motorScene(U, I, r, m) }, [
      part(
        quantityProblem({
          prompt: t("At what rate does the coil produce heat?", "线圈的发热功率是多少？"),
          answer: heat,
          unit: "W",
          mistakes: [
            {
              value: n(U * U).div(n(r)),
              why: t(
                "A turning motor is not a resistor: use $I^2r$, not $\\frac{U^2}{r}$.",
                "转动的电动机不是纯电阻：要用 $I^2r$，不能用 $\\frac{U^2}{r}$。",
              ),
            },
          ],
          solution: t(
            `Only the coil's resistance makes heat, at the measured current:

$$P_{\\text{heat}} = I^2r = ${I}^2\\times${r} ${approx(heat)} ${qty(heat, "W")}.$$

**Check.** It is less than the input $UI = ${U * I}\\ \\mathrm{W}$, as it must be. ✓`,
            `只有线圈电阻发热，用测得的电流计算：

$$P_{\\text{热}} = I^2r = ${I}^2\\times${r} ${approx(heat)} ${qty(heat, "W")}.$$

**检验。** 它小于输入功率 $UI = ${U * I}\\ \\mathrm{W}$，理应如此。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How fast does the load rise?", "重物上升的速度是多大？"),
          answer: out.div(n(m).mul(n(10))),
          unit: "m/s",
          mistakes: [
            {
              value: n(U * I).div(n(m).mul(n(10))),
              why: t("Part of the input power heats the coil: use $UI - I^2r$.", "输入功率中有一部分使线圈发热：要用 $UI - I^2r$。"),
            },
          ],
          solution: t(
            `The mechanical power is $P_{\\text{out}} = UI - I^2r = ${U * I} - ${show(heat)} = ${show(out)}\\ \\mathrm{W}$. Lifting steadily, the pull equals the weight, $P_{\\text{out}} = mgv$:

$$v = \\frac{P_{\\text{out}}}{mg} = \\frac{${show(out)}}{${show(n(m).mul(n(10)))}} ${approx(out.div(n(m).mul(n(10))))} ${qty(out.div(n(m).mul(n(10))), "m/s")}.$$

**Check.** $UI = I^2r + mgv$: $${U * I} = ${show(heat)} + ${show(out)}$. ✓`,
            `输出的机械功率 $P_{\\text{出}} = UI - I^2r = ${U * I} - ${show(heat)} = ${show(out)}\\ \\mathrm{W}$。匀速提升时拉力等于重力，$P_{\\text{出}} = mgv$：

$$v = \\frac{P_{\\text{出}}}{mg} = \\frac{${show(out)}}{${show(n(m).mul(n(10)))}} ${approx(out.div(n(m).mul(n(10))))} ${qty(out.div(n(m).mul(n(10))), "m/s")}.$$

**检验。** $UI = I^2r + mgv$：$${U * I} = ${show(heat)} + ${show(out)}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const motorHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The efficiency, and the motor stalled", "电动机的效率与卡住时的情况"),
  explanation: motorExplanation,
  generate(rng) {
    const [U, I, r, m] = rng.cycle(motorCases);
    const heat = n(I * I).mul(n(r));
    const eff = n(U * I)
      .sub(heat)
      .div(n(U * I))
      .mul(n(100));
    const stall = n(U * U).div(n(r));
    return multistep({ prompt: motorScene(U, I, r, m) }, [
      part(
        quantityProblem({
          prompt: t("What is the motor's efficiency?", "电动机的效率是多少？"),
          answer: eff,
          unit: "%",
          mistakes: [
            {
              value: heat.div(n(U * I)).mul(n(100)),
              why: t(
                "That is the share lost as heat; the efficiency is the useful share.",
                "那是发热损失所占的比例；效率是有用部分所占的比例。",
              ),
            },
          ],
          solution: t(
            `The input is $UI = ${U * I}\\ \\mathrm{W}$ and the heat $I^2r = ${show(heat)}\\ \\mathrm{W}$, so

$$\\eta = \\frac{UI - I^2r}{UI} = \\frac{${show(n(U * I).sub(heat))}}{${U * I}}\\times100\\% ${approx(eff)} ${qty(eff, "%")}.$$

**Check.** The share lost as heat, $\\frac{Ir}{U} = ${show(heat.div(n(U * I)).mul(n(100)))}\\%$, makes up the rest of $100\\%$. ✓`,
            `输入功率 $UI = ${U * I}\\ \\mathrm{W}$，发热功率 $I^2r = ${show(heat)}\\ \\mathrm{W}$，所以

$$\\eta = \\frac{UI - I^2r}{UI} = \\frac{${show(n(U * I).sub(heat))}}{${U * I}}\\times100\\% ${approx(eff)} ${qty(eff, "%")}.$$

**检验。** 发热损失所占比例 $\\frac{Ir}{U} = ${show(heat.div(n(U * I)).mul(n(100)))}\\%$，两者之和为 $100\\%$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "If the load jams and the motor stalls, at what rate does the coil produce heat?",
            "若重物被卡住使电动机停止转动，线圈的发热功率是多少？",
          ),
          answer: stall,
          unit: "W",
          mistakes: [
            {
              value: heat,
              why: t(
                "Stalled, the current is no longer $I$: it rises to $\\frac{U}{r}$.",
                "卡住后电流不再是 $I$：它增大到 $\\frac{U}{r}$。",
              ),
            },
          ],
          solution: t(
            `Stalled, there is no back emf and the motor is a pure resistor, so $I' = \\frac{U}{r} = ${show(n(U).div(n(r)))}\\ \\mathrm{A}$ and all the power becomes heat:

$$P = \\frac{U^2}{r} = \\frac{${U}^2}{${r}} ${approx(stall)} ${qty(stall, "W")}.$$

**Check.** That is $${show(stall.div(heat))}$ times the heat while turning: a stalled motor soon burns out. ✓`,
            `卡住后没有反电动势，电动机就是纯电阻，$I' = \\frac{U}{r} = ${show(n(U).div(n(r)))}\\ \\mathrm{A}$，功率全部变为热：

$$P = \\frac{U^2}{r} = \\frac{${U}^2}{${r}} ${approx(stall)} ${qty(stall, "W")}.$$

**检验。** 它是转动时发热功率的 $${show(stall.div(heat))}$ 倍：卡住的电动机很快会烧坏。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoMotorInACircuit asks a motor's input, heat and mechanical power, its efficiency, and the motor stalled. */
export const gaokaoMotorInACircuit = examTopic(
  "gaokao-motor-in-a-circuit",
  t("Gaokao: A Motor in a Circuit", "高考：含电动机的电路"),
  t(
    "Exam questions on a motor, which is not a pure resistor: the heat in its coil, the speed of the load it lifts, its efficiency, and the heat when it stalls.",
    "含电动机电路的高考题：电动机不是纯电阻，求线圈发热功率、提升重物的速度、效率以及卡住时的发热功率。",
  ),
  "electricity-and-magnetism",
  ["heating-effect-and-motors"],
  [],
  t(
    "Input minus heat is work: the papers test whether a motor is treated as a resistor when it should not be.",
    "输入减去发热就是机械功：高考考查是否把转动的电动机错当成纯电阻。",
  ),
  [motorKp, motorHarderKp],
);

// The rheostat and the greatest power

const rheoCases = [
  [6, 1, 2, 3],
  [12, 2, 4, 6],
  [9, 1, 2, 6],
  [3, "0.5", 1, 3],
  [10, 1, 4, 5],
  [8, 1, 3, 4],
  [6, 2, 1, 3],
  [12, 1, 5, 6],
  [15, 2, 3, 10],
  [4, 1, 1, 2],
  [24, 2, 6, 4],
  [18, 3, 3, 12],
] as const;

const rheoExplanation = t(
  `A cell of emf $E$ and internal resistance $r$ drives a fixed resistor $R_1$ in series with a rheostat $R_2$: $I = \\frac{E}{R_1 + R_2 + r}$.

- The power in $R_2$ is greatest when $R_2 = R_1 + r$: treat $R_1 + r$ as the internal resistance of an "equivalent cell", which delivers most power to a load equal to it, $P_{\\max} = \\frac{E^2}{4(R_1 + r)}$.
- The power in the fixed $R_1$ is greatest when the current is greatest, at $R_2 = 0$.

> **Watch out.** The two maxima come at different settings: matching applies to the variable resistor, not to the fixed one.`,
  `电动势为 $E$、内阻为 $r$ 的电源与定值电阻 $R_1$、滑动变阻器 $R_2$ 串联：$I = \\frac{E}{R_1 + R_2 + r}$。

- 当 $R_2 = R_1 + r$ 时 $R_2$ 上的功率最大：把 $R_1 + r$ 看成“等效电源”的内阻，外电阻等于内阻时输出功率最大，$P_{\\max} = \\frac{E^2}{4(R_1 + r)}$。
- 定值电阻 $R_1$ 上的功率在电流最大，即 $R_2 = 0$ 时最大。

> **注意。** 两个最大值出现在不同位置：等效内阻的方法只用于可变电阻，不用于定值电阻。`,
);

const rheoScene = (E: number, r: number | string, R1: number): Text =>
  t(
    `A cell of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$ is connected in series with a fixed resistor $R_1 = ${qty(R1, "Ω")}$ and a rheostat $R_2$.`,
    `电动势为 $${qty(E, "V")}$、内阻为 $${qty(r, "Ω")}$ 的电源与定值电阻 $R_1 = ${qty(R1, "Ω")}$ 和滑动变阻器 $R_2$ 串联。`,
  );

const rheoKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The current and the voltage across the rheostat", "电流与变阻器两端的电压"),
  explanation: rheoExplanation,
  generate(rng) {
    const [E, r, R1, R2] = rng.cycle(rheoCases);
    const total = n(r).add(n(R1 + R2));
    const I = n(E).div(total);
    const U2 = I.mul(n(R2));
    return multistep(
      {
        prompt: t(
          `${rheoScene(E, r, R1).en} The rheostat is set to $${qty(R2, "Ω")}$.`,
          `${rheoScene(E, r, R1)["zh-CN"]}变阻器调到 $${qty(R2, "Ω")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the current?", "电路中的电流是多少？"),
            answer: I,
            unit: "A",
            mistakes: [{ value: n(E).div(n(R1 + R2)), why: t("Include the internal resistance.", "要算上电源内阻。") }],
            solution: t(
              `By Ohm's law for the whole circuit,

$$I = \\frac{E}{R_1 + R_2 + r} = \\frac{${E}}{${R1} + ${R2} + ${r}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** The voltages $I(R_1 + R_2 + r)$ add up to $E = ${E}\\ \\mathrm{V}$. ✓`,
              `由闭合电路欧姆定律，

$$I = \\frac{E}{R_1 + R_2 + r} = \\frac{${E}}{${R1} + ${R2} + ${r}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 各部分电压 $I(R_1 + R_2 + r)$ 之和为 $E = ${E}\\ \\mathrm{V}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the voltage across the rheostat?", "变阻器两端的电压是多少？"),
            answer: U2,
            unit: "V",
            mistakes: [
              {
                value: I.mul(n(R1 + R2)),
                why: t("That is across both resistors; the rheostat has only $IR_2$.", "那是两个电阻上的总电压；变阻器上只有 $IR_2$。"),
              },
            ],
            solution: t(
              `The current is $${show(I)}\\ \\mathrm{A}$ through the rheostat too:

$$U_2 = IR_2 = ${show(I)}\\times${R2} ${approx(U2)} ${qty(U2, "V")}.$$

**Check.** $U_2 = E\\cdot\\frac{R_2}{R_1 + R_2 + r}$: its share of the whole resistance. ✓`,
              `通过变阻器的电流也是 $${show(I)}\\ \\mathrm{A}$：

$$U_2 = IR_2 = ${show(I)}\\times${R2} ${approx(U2)} ${qty(U2, "V")}.$$

**检验。** $U_2 = E\\cdot\\frac{R_2}{R_1 + R_2 + r}$：按电阻在总电阻中所占比例分得电压。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const rheoHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The greatest power in the rheostat and in the fixed resistor", "变阻器与定值电阻上的最大功率"),
  explanation: rheoExplanation,
  generate(rng) {
    const [E, r, R1] = rng.cycle(rheoCases);
    const Req = n(r).add(n(R1));
    const P2 = n(E * E).div(n(4).mul(Req));
    const P1 = n(E * E)
      .mul(n(R1))
      .div(Req.pow(2));
    return multistep({ prompt: rheoScene(E, r, R1) }, [
      part(
        quantityProblem({
          prompt: t("What is the greatest power the rheostat can take?", "变阻器上可能得到的最大功率是多少？"),
          answer: P2,
          unit: "W",
          mistakes: [
            {
              value: n(E * E).div(n(4).mul(n(r))),
              why: t("$R_1$ counts with $r$: the rheostat matches $R_1 + r$.", "$R_1$ 要与 $r$ 合在一起：变阻器应等于 $R_1 + r$。"),
            },
          ],
          solution: t(
            `Treat $R_1 + r = ${show(Req)}\\ \\Omega$ as the internal resistance of an equivalent cell of emf $${E}\\ \\mathrm{V}$. Its load takes most power when $R_2 = ${show(Req)}\\ \\Omega$:

$$P_{2\\max} = \\frac{E^2}{4(R_1 + r)} = \\frac{${E}^2}{4\\times${show(Req)}} ${approx(P2)} ${qty(P2, "W")}.$$

**Check.** Then $I = \\frac{${E}}{2\\times${show(Req)}}$ and $I^2R_2 = ${show(n(E).div(n(2).mul(Req)).pow(2).mul(Req))}\\ \\mathrm{W}$. ✓`,
            `把 $R_1 + r = ${show(Req)}\\ \\Omega$ 看成电动势为 $${E}\\ \\mathrm{V}$ 的等效电源的内阻。当 $R_2 = ${show(Req)}\\ \\Omega$ 时变阻器的功率最大：

$$P_{2\\max} = \\frac{E^2}{4(R_1 + r)} = \\frac{${E}^2}{4\\times${show(Req)}} ${approx(P2)} ${qty(P2, "W")}.$$

**检验。** 此时 $I = \\frac{${E}}{2\\times${show(Req)}}$，$I^2R_2 = ${show(n(E).div(n(2).mul(Req)).pow(2).mul(Req))}\\ \\mathrm{W}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the greatest power the fixed resistor $R_1$ can take?", "定值电阻 $R_1$ 上可能得到的最大功率是多少？"),
          answer: P1,
          unit: "W",
          mistakes: [
            {
              value: n(E * E).div(n(4).mul(n(R1))),
              why: t(
                "Matching does not apply to a fixed resistor: its power is greatest at the greatest current, $R_2 = 0$.",
                "定值电阻不能用匹配条件：电流最大（$R_2 = 0$）时它的功率最大。",
              ),
            },
          ],
          solution: t(
            `$R_1$ is fixed, so $P_1 = I^2R_1$ is greatest with the greatest current, at $R_2 = 0$: $I = \\frac{${E}}{${show(Req)}} = ${show(n(E).div(Req))}\\ \\mathrm{A}$, and

$$P_{1\\max} = I^2R_1 = ${show(n(E).div(Req))}^2\\times${R1} ${approx(P1)} ${qty(P1, "W")}.$$

**Check.** Any $R_2 > 0$ lowers the current and with it $P_1$. ✓`,
            `$R_1$ 是定值，$P_1 = I^2R_1$ 在电流最大时最大，即 $R_2 = 0$：$I = \\frac{${E}}{${show(Req)}} = ${show(n(E).div(Req))}\\ \\mathrm{A}$，

$$P_{1\\max} = I^2R_1 = ${show(n(E).div(Req))}^2\\times${R1} ${approx(P1)} ${qty(P1, "W")}.$$

**检验。** 只要 $R_2 > 0$，电流就减小，$P_1$ 也随之减小。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoRheostatAndGreatestPower asks a rheostat in series with a fixed resistor: currents, voltages and the greatest powers. */
export const gaokaoRheostatAndGreatestPower = examTopic(
  "gaokao-rheostat-and-greatest-power",
  t("Gaokao: The Rheostat and the Greatest Power", "高考：滑动变阻器与最大功率"),
  t(
    "Exam questions on a rheostat in series with a fixed resistor and a real cell: the current, the rheostat's voltage, and the greatest power in each resistor.",
    "滑动变阻器与定值电阻、电源串联的高考题：电流、变阻器两端的电压，以及两个电阻各自的最大功率。",
  ),
  "electricity-and-magnetism",
  ["dynamic-circuit-analysis"],
  ["emf-and-internal-resistance"],
  t(
    "An equivalent cell for the variable resistor, the greatest current for the fixed one: the papers set the two side by side.",
    "可变电阻用等效电源，定值电阻看最大电流：高考常把两者放在一起考。",
  ),
  [rheoKp, rheoHarderKp],
);

// The cyclotron

const cycCases = [
  ["1e8", 1, "0.5", 10],
  ["5e7", 2, "0.5", 20],
  ["1e8", "0.5", 1, 25],
  ["5e7", 1, 1, 50],
  ["1e8", 2, "0.25", 10],
  ["4e7", "1.5", "0.5", 9],
  ["1e8", "1.2", "0.5", 18],
  ["5e7", "1.6", "0.5", 16],
  ["1e8", 1, "0.4", 8],
  ["2e7", 2, 1, 40],
  ["1e8", "0.8", "0.5", 8],
  ["5e7", 1, "0.6", 9],
] as const;

const cycExplanation = t(
  `In a cyclotron a particle circles in the field $B$ of two D-shaped boxes, and gains $qU$ each time it crosses the gap between them, twice a turn. Its radius $r = \\frac{mv}{qB}$ grows with its speed, but its period $T = \\frac{2\\pi m}{qB}$ does not change, so an alternating voltage of fixed frequency keeps in step.

It leaves at the rim, $r = R$, so its greatest kinetic energy is

$$E_{k\\max} = \\frac{q^2B^2R^2}{2m},$$

which does **not** depend on the accelerating voltage: a larger $U$ only means fewer turns, $N = \\frac{E_{k\\max}}{2qU}$.

> **Watch out.** For a particle of charge $e$, $E_k$ in electronvolts is numerically $\\frac{E_k}{e}$ in volts: here $\\frac{q}{m}\\cdot\\frac{B^2R^2}{2}$.`,
  `回旋加速器中，粒子在两个 D 形盒的磁场 $B$ 中做圆周运动，每次穿过两盒间的缝隙获得能量 $qU$，每转一圈加速两次。半径 $r = \\frac{mv}{qB}$ 随速度增大，但周期 $T = \\frac{2\\pi m}{qB}$ 不变，所以固定频率的交变电压能与之同步。

粒子在 D 形盒边缘 $r = R$ 处射出，最大动能为

$$E_{k\\max} = \\frac{q^2B^2R^2}{2m},$$

它与加速电压**无关**：$U$ 越大，只是转的圈数越少，$N = \\frac{E_{k\\max}}{2qU}$。

> **注意。** 对电荷量为 $e$ 的粒子，以电子伏为单位的 $E_k$ 在数值上等于以伏为单位的 $\\frac{E_k}{e}$，这里是 $\\frac{q}{m}\\cdot\\frac{B^2R^2}{2}$。`,
);

const cycScene = (qm: string, B: number | string, R: number | string, U: number): Text =>
  t(
    `A cyclotron has D-shaped boxes of radius $${qty(R, "m")}$ in a field of $${qty(B, "T")}$, and $${qty(U, "kV")}$ across their gap. It accelerates particles of charge $e$ and charge-to-mass ratio $${qty(qm, "C/kg")}$.`,
    `回旋加速器的 D 形盒半径为 $${qty(R, "m")}$，磁感应强度为 $${qty(B, "T")}$，两盒间的加速电压为 $${qty(U, "kV")}$。被加速的粒子电荷量为 $e$，比荷为 $${qty(qm, "C/kg")}$。`,
  );

const cycKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The greatest energy and the number of turns", "最大动能与回旋圈数"),
  explanation: cycExplanation,
  generate(rng) {
    const [qm, B, R, U] = rng.cycle(cycCases);
    const EkMeV = n(qm).mul(n(B).pow(2)).mul(n(R).pow(2)).div(n(2)).div(n(1000000));
    const turns = EkMeV.mul(n(1000)).div(n(2 * U));
    return multistep({ prompt: cycScene(qm, B, R, U) }, [
      part(
        quantityProblem({
          prompt: t("What is the greatest kinetic energy of the particles?", "粒子获得的最大动能是多少？"),
          answer: EkMeV,
          unit: "MeV",
          mistakes: [
            {
              value: EkMeV.mul(n(2)),
              why: t("$E_k = \\tfrac{1}{2}mv^2$: keep the half.", "$E_k = \\tfrac{1}{2}mv^2$：不要漏掉二分之一。"),
            },
          ],
          solution: t(
            `At the rim $v = \\frac{qBR}{m}$, so $E_k = \\frac{q^2B^2R^2}{2m}$. Per unit charge, in volts,

$$\\frac{E_k}{e} = \\frac{q}{m}\\cdot\\frac{B^2R^2}{2} = ${qm}\\times\\frac{${B}^2\\times${R}^2}{2} = ${show(EkMeV.mul(n(1000000)))}\\ \\mathrm{V},$$

so $E_{k\\max} ${approx(EkMeV)} ${qty(EkMeV, "MeV")}$.

**Check.** The voltage $${U}\\ \\mathrm{kV}$ did not enter: it sets only how many turns it takes. ✓`,
            `在盒边缘 $v = \\frac{qBR}{m}$，所以 $E_k = \\frac{q^2B^2R^2}{2m}$。除以电荷量，以伏为单位，

$$\\frac{E_k}{e} = \\frac{q}{m}\\cdot\\frac{B^2R^2}{2} = ${qm}\\times\\frac{${B}^2\\times${R}^2}{2} = ${show(EkMeV.mul(n(1000000)))}\\ \\mathrm{V},$$

所以 $E_{k\\max} ${approx(EkMeV)} ${qty(EkMeV, "MeV")}$。

**检验。** 加速电压 $${U}\\ \\mathrm{kV}$ 没有出现：它只决定需要转多少圈。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How many turns does a particle make before it leaves?", "粒子射出前在回旋加速器中转了多少圈？"),
          answer: turns,
          unit: "",
          mistakes: [
            { value: turns.mul(n(2)), why: t("That is the number of crossings; there are two a turn.", "那是加速的次数；每圈加速两次。") },
          ],
          solution: t(
            `Each crossing gives $${U}\\ \\mathrm{keV}$, two crossings a turn, so each turn gives $${2 * U}\\ \\mathrm{keV}$:

$$N = \\frac{E_{k\\max}}{2eU} = \\frac{${show(EkMeV.mul(n(1000)))}\\ \\mathrm{keV}}{${2 * U}\\ \\mathrm{keV}} ${approx(turns)} ${show(turns)}.$$

**Check.** Doubling the voltage would halve the turns, with the same final energy. ✓`,
            `每次加速获得 $${U}\\ \\mathrm{keV}$，每圈加速两次，每圈获得 $${2 * U}\\ \\mathrm{keV}$：

$$N = \\frac{E_{k\\max}}{2eU} = \\frac{${show(EkMeV.mul(n(1000)))}\\ \\mathrm{keV}}{${2 * U}\\ \\mathrm{keV}} ${approx(turns)} ${show(turns)}.$$

**检验。** 电压加倍，圈数减半，最终能量不变。✓`,
          ),
        }),
      ),
    ]);
  },
};

const cycHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The frequency of the voltage and the time inside", "交变电压的频率与粒子在盒中的时间"),
  explanation: cycExplanation,
  generate(rng) {
    const [qm, B, R, U] = rng.cycle(cycCases);
    const f = sci((Number(qm) * Number(B)) / (2 * Math.PI) / 1e6);
    const EkV = n(qm).mul(n(B).pow(2)).mul(n(R).pow(2)).div(n(2));
    const turns = EkV.div(n(2 * U * 1000));
    const timeUs = sci((turns.toNumber() / (f.toNumber() * 1e6)) * 1e6);
    return multistep({ prompt: cycScene(qm, B, R, U) }, [
      part(
        quantityProblem({
          prompt: t("What frequency must the alternating voltage have?", "交变电压的频率应为多少？"),
          answer: f,
          unit: "MHz",
          mistakes: [
            {
              value: sci((Number(qm) * Number(B)) / 1e6),
              why: t("That is the angular frequency $\\frac{qB}{m}$; divide by $2\\pi$.", "那是角频率 $\\frac{qB}{m}$；还要除以 $2\\pi$。"),
            },
          ],
          solution: t(
            `The voltage must reverse each half turn, so its period equals the particle's, $T = \\frac{2\\pi m}{qB}$:

$$f = \\frac{qB}{2\\pi m} = \\frac{${qm}\\times${B}}{2\\pi}\\ \\mathrm{Hz} ${approx(f)} ${qty(f, "MHz")}.$$

**Check.** It does not depend on the speed, which is why one fixed frequency works for the whole acceleration. ✓`,
            `电压每半圈反向一次，所以它的周期等于粒子的周期 $T = \\frac{2\\pi m}{qB}$：

$$f = \\frac{qB}{2\\pi m} = \\frac{${qm}\\times${B}}{2\\pi}\\ \\mathrm{Hz} ${approx(f)} ${qty(f, "MHz")}.$$

**检验。** 它与速度无关，所以整个加速过程可以用同一频率。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "Neglecting the time in the gap, how long does a particle spend in the cyclotron?",
            "不计在缝隙中的时间，粒子在回旋加速器中运动的时间是多少？",
          ),
          answer: timeUs,
          unit: "µs",
          mistakes: [
            {
              value: sci(timeUs.toNumber() * 2),
              why: t("Count turns, not crossings: two crossings make one turn.", "要按圈数计算，不是加速次数：两次加速为一圈。"),
            },
          ],
          solution: t(
            `The particle makes $N = \\frac{E_{k\\max}}{2eU} = ${show(turns)}$ turns, each taking $T = \\frac{1}{f}$:

$$t = NT = \\frac{${show(turns)}}{${show(f)}\\times10^6}\\ \\mathrm{s} ${approx(timeUs)} ${qty(timeUs, "µs")}.$$

**Check.** A larger voltage means fewer turns and a shorter time, for the same final energy. ✓`,
            `粒子转 $N = \\frac{E_{k\\max}}{2eU} = ${show(turns)}$ 圈，每圈时间 $T = \\frac{1}{f}$：

$$t = NT = \\frac{${show(turns)}}{${show(f)}\\times10^6}\\ \\mathrm{s} ${approx(timeUs)} ${qty(timeUs, "µs")}.$$

**检验。** 电压越大，圈数越少，时间越短，最终能量相同。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoCyclotron asks a cyclotron: the greatest energy, the number of turns, the frequency and the time inside. */
export const gaokaoCyclotron = examTopic(
  "gaokao-cyclotron",
  t("Gaokao: The Cyclotron", "高考：回旋加速器"),
  t(
    "Exam questions on a cyclotron: the greatest kinetic energy, the number of turns, the frequency of the voltage and the time a particle spends inside.",
    "回旋加速器的高考题：最大动能、回旋圈数、交变电压的频率和粒子在加速器中的时间。",
  ),
  "electricity-and-magnetism",
  ["cyclotron"],
  [],
  t(
    "The period does not change, the radius does, and the rim fixes the energy: the papers ask all three.",
    "周期不变、半径变化、边缘决定最大能量：高考对三者都会考查。",
  ),
  [cycKp, cycHarderKp],
);

// A circular field region

const circCases = [
  ["1e6", "0.1", "1e5", "0.1"],
  ["2e6", "0.2", "4e5", "0.1"],
  ["5e5", "0.5", "1e5", "0.4"],
  ["1e7", "0.01", "1e5", "0.5"],
  ["1e6", "0.5", "2e5", "0.2"],
  ["4e6", "0.05", "1e5", "0.25"],
  ["2e5", "1", "1e5", "0.25"],
  ["1e6", "0.2", "1e5", "0.25"],
  ["5e6", "0.04", "1e5", "0.5"],
  ["1e6", "0.25", "1e5", "0.4"],
  ["2e6", "0.1", "1e5", "1"],
  ["1e7", "0.1", "5e6", "1"],
] as const;

const circExplanation = t(
  `A charged particle enters a circular region of field $B$, radius $R$, aiming at its centre. It moves on an arc of radius $r = \\frac{mv}{qB}$, and by symmetry it also **leaves along a radius**. Its deflection $\\theta$ satisfies

$$\\tan\\frac{\\theta}{2} = \\frac{R}{r},$$

and the time inside is the fraction $\\frac{\\theta}{360^\\circ}$ of the period $T = \\frac{2\\pi m}{qB}$.

> **Watch out.** The arc's radius $r$ and the region's radius $R$ are different circles: the faster the particle, the larger $r$ and the smaller the deflection.`,
  `带电粒子对准圆心射入半径为 $R$、磁感应强度为 $B$ 的圆形磁场区域，沿半径为 $r = \\frac{mv}{qB}$ 的圆弧运动，由对称性它也**沿半径方向射出**。偏转角 $\\theta$ 满足

$$\\tan\\frac{\\theta}{2} = \\frac{R}{r},$$

在磁场中的时间是周期 $T = \\frac{2\\pi m}{qB}$ 的 $\\frac{\\theta}{360^\\circ}$。

> **注意。** 轨迹半径 $r$ 与磁场区域半径 $R$ 是两个不同的圆：粒子越快，$r$ 越大，偏转角越小。`,
);

const circScene = (qm: string, B: string, v: string, R: string): Text =>
  t(
    `A uniform magnetic field of $${qty(B, "T")}$ fills a circular region of radius $${qty(R, "m")}$. A particle with charge-to-mass ratio $${qty(qm, "C/kg")}$ enters at $${qty(v, "m/s")}$, aimed at the centre, perpendicular to the field. Gravity is neglected.`,
    `半径为 $${qty(R, "m")}$ 的圆形区域内有磁感应强度为 $${qty(B, "T")}$ 的匀强磁场。比荷为 $${qty(qm, "C/kg")}$ 的粒子以 $${qty(v, "m/s")}$ 的速度对准圆心垂直于磁场射入。不计重力。`,
  );

const circKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The radius of the arc and the deflection", "轨迹半径与偏转角"),
  explanation: circExplanation,
  generate(rng) {
    const [qm, B, v, R] = rng.cycle(circCases);
    const r = n(v).div(n(qm).mul(n(B)));
    const theta = sci((2 * Math.atan(Number(R) / r.toNumber()) * 180) / Math.PI);
    return multistep({ prompt: circScene(qm, B, v, R) }, [
      part(
        quantityProblem({
          prompt: t("What is the radius of the particle's arc?", "粒子轨迹的半径是多少？"),
          answer: r,
          unit: "m",
          mistakes: [
            {
              value: n(qm).mul(n(B)).div(n(v)),
              why: t("$r = \\frac{mv}{qB} = \\frac{v}{(q/m)B}$.", "$r = \\frac{mv}{qB} = \\frac{v}{(q/m)B}$。"),
            },
          ],
          solution: t(
            `The magnetic force provides the centripetal force, $qvB = \\frac{mv^2}{r}$:

$$r = \\frac{v}{(q/m)B} = \\frac{${v}}{${qm}\\times${B}} ${approx(r)} ${qty(r, "m")}.$$

**Check.** Comparing with $R = ${R}\\ \\mathrm{m}$: ${r.toNumber() > Number(R) ? "a larger arc, a deflection under $90^\\circ$" : r.toNumber() < Number(R) ? "a smaller arc, a deflection over $90^\\circ$" : "equal radii, a deflection of exactly $90^\\circ$"}. ✓`,
            `洛伦兹力提供向心力，$qvB = \\frac{mv^2}{r}$：

$$r = \\frac{v}{(q/m)B} = \\frac{${v}}{${qm}\\times${B}} ${approx(r)} ${qty(r, "m")}.$$

**检验。** 与 $R = ${R}\\ \\mathrm{m}$ 比较：${r.toNumber() > Number(R) ? "轨迹半径较大，偏转角小于 $90^\\circ$" : r.toNumber() < Number(R) ? "轨迹半径较小，偏转角大于 $90^\\circ$" : "两半径相等，偏转角恰为 $90^\\circ$"}。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("Through what angle is the particle deflected?", "粒子的偏转角是多少？"),
          answer: theta,
          unit: "°",
          mistakes: [
            {
              value: sci((Math.atan(Number(R) / r.toNumber()) * 180) / Math.PI),
              why: t(
                "That is half the deflection: $\\tan\\frac{\\theta}{2} = \\frac{R}{r}$.",
                "那是偏转角的一半：$\\tan\\frac{\\theta}{2} = \\frac{R}{r}$。",
              ),
            },
          ],
          solution: t(
            `Entering and leaving along radii, the two radii of the region and the two of the arc make a kite, in which half the deflection has $\\tan\\frac{\\theta}{2} = \\frac{R}{r} = \\frac{${R}}{${show(r)}}$:

$$\\theta = 2\\arctan\\frac{${R}}{${show(r)}} ${approx(theta)} ${qty(theta, "°")}.$$

**Check.** The angle between the radii of the arc at entry and exit equals the deflection, as for any circular motion. ✓`,
            `粒子沿半径射入、沿半径射出，磁场区域的两条半径和轨迹的两条半径组成筝形，其中 $\\tan\\frac{\\theta}{2} = \\frac{R}{r} = \\frac{${R}}{${show(r)}}$：

$$\\theta = 2\\arctan\\frac{${R}}{${show(r)}} ${approx(theta)} ${qty(theta, "°")}.$$

**检验。** 轨迹圆在入射点和出射点的两条半径的夹角等于偏转角，任何圆周运动都是如此。✓`,
          ),
        }),
      ),
    ]);
  },
};

const circHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The speed for a given deflection, and the time inside", "给定偏转角时的速度与在磁场中的时间"),
  explanation: circExplanation,
  generate(rng) {
    const [qm, B, , R] = rng.cycle(circCases);
    const deg = rng.pick([60, 90, 120]);
    const half = (deg / 2) * (Math.PI / 180);
    const r = Number(R) / Math.tan(half);
    const v = sci(Number(qm) * Number(B) * r);
    const time = sci((deg / 360) * ((2 * Math.PI) / (Number(qm) * Number(B))) * 1e6);
    return multistep(
      {
        prompt: t(
          `A uniform magnetic field of $${qty(B, "T")}$ fills a circular region of radius $${qty(R, "m")}$. A particle with charge-to-mass ratio $${qty(qm, "C/kg")}$, aimed at the centre perpendicular to the field, leaves the region deflected through $${deg}^\\circ$. Gravity is neglected.`,
          `半径为 $${qty(R, "m")}$ 的圆形区域内有磁感应强度为 $${qty(B, "T")}$ 的匀强磁场。比荷为 $${qty(qm, "C/kg")}$ 的粒子对准圆心垂直于磁场射入，射出时速度方向偏转了 $${deg}^\\circ$。不计重力。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How fast was the particle moving?", "粒子的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Number(qm) * Number(B) * Number(R)),
                why: t(
                  "The arc's radius is not $R$ unless the deflection is $90^\\circ$: $r = \\frac{R}{\\tan(\\theta/2)}$.",
                  "除非偏转角为 $90^\\circ$，轨迹半径不等于 $R$：$r = \\frac{R}{\\tan(\\theta/2)}$。",
                ),
              },
            ],
            solution: t(
              `From $\\tan\\frac{\\theta}{2} = \\frac{R}{r}$, the arc's radius is $r = \\frac{${R}}{\\tan ${deg / 2}^\\circ} = ${show(sci(r))}\\ \\mathrm{m}$. Then from $r = \\frac{v}{(q/m)B}$,

$$v = \\frac{q}{m}Br = ${qm}\\times${B}\\times${show(sci(r))} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** A larger deflection needs a smaller arc, so a slower particle. ✓`,
              `由 $\\tan\\frac{\\theta}{2} = \\frac{R}{r}$，轨迹半径 $r = \\frac{${R}}{\\tan ${deg / 2}^\\circ} = ${show(sci(r))}\\ \\mathrm{m}$。再由 $r = \\frac{v}{(q/m)B}$，

$$v = \\frac{q}{m}Br = ${qm}\\times${B}\\times${show(sci(r))} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 偏转角越大，轨迹半径越小，粒子越慢。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long is the particle in the field?", "粒子在磁场中运动的时间是多少？"),
            answer: time,
            unit: "µs",
            mistakes: [
              {
                value: sci(((2 * Math.PI) / (Number(qm) * Number(B))) * 1e6),
                why: t("That is a whole period; the particle turns through only the deflection.", "那是一个完整周期；粒子只转过偏转角。"),
              },
            ],
            solution: t(
              `The period is $T = \\frac{2\\pi}{(q/m)B} = ${show(sci(((2 * Math.PI) / (Number(qm) * Number(B))) * 1e6))}\\ \\mathrm{\\mu s}$, and the particle turns through $${deg}^\\circ$:

$$t = \\frac{${deg}}{360}T ${approx(time)} ${qty(time, "µs")}.$$

**Check.** The time depends on the angle turned, not on the speed. ✓`,
              `周期 $T = \\frac{2\\pi}{(q/m)B} = ${show(sci(((2 * Math.PI) / (Number(qm) * Number(B))) * 1e6))}\\ \\mathrm{\\mu s}$，粒子转过 $${deg}^\\circ$：

$$t = \\frac{${deg}}{360}T ${approx(time)} ${qty(time, "µs")}.$$

**检验。** 时间由转过的角度决定，与速度无关。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoCircularFieldRegion asks a particle aimed at the centre of a circular field: the arc, the deflection, the speed and the time. */
export const gaokaoCircularFieldRegion = examTopic(
  "gaokao-circular-field-region",
  t("Gaokao: A Circular Field Region", "高考：圆形磁场区域"),
  t(
    "Exam questions on a particle aimed at the centre of a circular field region: the radius of its arc, its deflection, the speed for a given deflection and the time in the field.",
    "带电粒子对准圆心射入圆形磁场区域的高考题：轨迹半径、偏转角、给定偏转角时的速度和在磁场中的时间。",
  ),
  "electricity-and-magnetism",
  ["circular-motion-in-a-magnetic-field"],
  [],
  t(
    "In along a radius, out along a radius: the papers turn the circular field into a kite of four radii.",
    "沿半径射入，必沿半径射出：高考把圆形磁场化成由四条半径组成的筝形。",
  ),
  [circKp, circHarderKp],
);

// The Hall effect

const hallCases = [
  [10, "0.5", "0.1", 2, 1],
  [20, "0.4", "0.2", 4, 2],
  [5, 1, "0.1", 2, 1],
  [8, "0.5", "0.2", 5, 1],
  [10, 1, "0.5", 4, 2],
  [15, "0.2", "0.1", 3, "0.5"],
  [4, "0.5", "0.05", 2, 1],
  [12, "0.25", "0.1", 3, "0.75"],
  [6, "0.8", "0.2", 4, 3],
  [25, "0.4", "0.5", 5, 2],
  [10, "0.6", "0.3", 2, "1.5"],
  [20, "0.5", "0.25", 4, 5],
] as const;

const hallExplanation = t(
  `A strip of conductor of thickness $d$ (along the field) and width $b$ carries a current $I$ across a field $B$. The moving carriers are pushed sideways until the charge built up on the edges makes a field that balances the magnetic force: $q\\frac{U_H}{b} = qvB$, so $U_H = Bvb$. With $I = nqvbd$,

$$U_H = \\frac{IB}{nqd}.$$

Measuring $U_H$ gives the number density $n$ of carriers, and its sign shows whether they are positive or negative.

> **Watch out.** The $d$ in $U_H = \\frac{IB}{nqd}$ is the thickness **along the field**, not the width across which $U_H$ is measured.`,
  `厚度为 $d$（沿磁场方向）、宽度为 $b$ 的导体薄片中通有电流 $I$，放在磁场 $B$ 中。运动的载流子受洛伦兹力偏向一侧，两侧积累的电荷产生电场，直到电场力与洛伦兹力平衡：$q\\frac{U_H}{b} = qvB$，所以 $U_H = Bvb$。又 $I = nqvbd$，

$$U_H = \\frac{IB}{nqd}.$$

测出霍尔电压 $U_H$ 就能求出载流子的数密度 $n$，其正负还能判断载流子带正电还是负电。

> **注意。** $U_H = \\frac{IB}{nqd}$ 中的 $d$ 是**沿磁场方向**的厚度，不是测量 $U_H$ 的那个宽度。`,
);

const hallScene = (I: number, B: number | string, d: string, b: number, UH: number | string): Text =>
  t(
    `A semiconductor strip $${qty(d, "mm")}$ thick, along the field, and $${qty(b, "mm")}$ wide carries $${qty(I, "mA")}$ in a field of $${qty(B, "T")}$ perpendicular to its face. The Hall voltage across its width is $${qty(UH, "mV")}$. The carriers have charge $e = 1.6\\times10^{-19}\\ \\mathrm{C}$.`,
    `一块半导体薄片沿磁场方向的厚度为 $${qty(d, "mm")}$，宽度为 $${qty(b, "mm")}$，通有 $${qty(I, "mA")}$ 的电流，放在垂直于板面、磁感应强度为 $${qty(B, "T")}$ 的磁场中。沿宽度方向测得霍尔电压为 $${qty(UH, "mV")}$。载流子的电荷量 $e = 1.6\\times10^{-19}\\ \\mathrm{C}$。`,
  );

const hallKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The carriers' drift speed", "载流子的漂移速度"),
  explanation: hallExplanation,
  generate(rng) {
    const [I, B, d, b, UH] = rng.cycle(hallCases);
    const v = n(UH)
      .div(n(1000))
      .div(n(B).mul(n(b).div(n(1000))));
    return multistep({ prompt: hallScene(I, B, d, b, UH) }, [
      part(
        quantityProblem({
          prompt: t("What is the field across the strip due to the charges on its edges?", "两侧积累的电荷在薄片中产生的横向电场是多大？"),
          answer: n(UH).div(n(b)),
          unit: "V/m",
          mistakes: [
            {
              value: n(UH).div(n(d)),
              why: t("The Hall voltage is across the width $b$, not the thickness.", "霍尔电压是沿宽度 $b$ 方向的，不是沿厚度。"),
            },
          ],
          solution: t(
            `The Hall voltage is across the width, $b = ${b}\\ \\mathrm{mm}$:

$$E_H = \\frac{U_H}{b} = \\frac{${show(n(UH).div(n(1000)))}}{${show(n(b).div(n(1000)))}} ${approx(n(UH).div(n(b)))} ${qty(n(UH).div(n(b)), "V/m")}.$$

**Check.** Millivolts over millimetres give volts per metre, a weak field. ✓`,
            `霍尔电压沿宽度方向，$b = ${b}\\ \\mathrm{mm}$：

$$E_H = \\frac{U_H}{b} = \\frac{${show(n(UH).div(n(1000)))}}{${show(n(b).div(n(1000)))}} ${approx(n(UH).div(n(b)))} ${qty(n(UH).div(n(b)), "V/m")}.$$

**检验。** 毫伏除以毫米得伏每米，这是一个很弱的电场。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("How fast do the carriers drift?", "载流子定向移动的速度是多大？"),
          answer: v,
          unit: "m/s",
          mistakes: [
            {
              value: n(UH).div(n(1000)).div(n(B)),
              why: t("Divide by the width as well: $v = \\frac{U_H}{Bb}$.", "还要除以宽度：$v = \\frac{U_H}{Bb}$。"),
            },
          ],
          solution: t(
            `In the steady state the electric force balances the magnetic one, $qE_H = qvB$:

$$v = \\frac{U_H}{Bb} = \\frac{${show(n(UH).div(n(1000)))}}{${B}\\times${show(n(b).div(n(1000)))}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** The charge $q$ cancels: the balance does not depend on the carriers' charge. ✓`,
            `稳定时电场力与洛伦兹力平衡，$qE_H = qvB$：

$$v = \\frac{U_H}{Bb} = \\frac{${show(n(UH).div(n(1000)))}}{${B}\\times${show(n(b).div(n(1000)))}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 电荷量 $q$ 约去了：平衡条件与载流子的电荷量无关。✓`,
          ),
        }),
      ),
    ]);
  },
};

const hallHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The number density of carriers", "载流子的数密度"),
  explanation: hallExplanation,
  generate(rng) {
    const [I, B, d, b, UH] = rng.cycle(hallCases);
    const dens = n(I)
      .div(n(1000))
      .mul(n(B))
      .div(
        n("1.6e-19")
          .mul(n(d).div(n(1000)))
          .mul(n(UH).div(n(1000))),
      )
      .div(n("1e21"));
    const doubled = n(UH).mul(n(2));
    return multistep({ prompt: hallScene(I, B, d, b, UH) }, [
      part(
        quantityProblem({
          prompt: t(
            "What is the number density of carriers, in units of $10^{21}\\ \\mathrm{m^{-3}}$?",
            "载流子的数密度是多少？（以 $10^{21}\\ \\mathrm{m^{-3}}$ 为单位）",
          ),
          answer: dens,
          unit: "",
          mistakes: [
            {
              value: dens.mul(n(d)).div(n(b)),
              why: t("Use the thickness along the field, $d$, not the width.", "要用沿磁场方向的厚度 $d$，不是宽度。"),
            },
          ],
          solution: t(
            `From $U_H = \\frac{IB}{nqd}$,

$$n = \\frac{IB}{eU_Hd} = \\frac{${show(n(I).div(n(1000)))}\\times${B}}{1.6\\times10^{-19}\\times${show(n(UH).div(n(1000)))}\\times${show(n(d).div(n(1000)))}}\\ \\mathrm{m^{-3}} ${approx(dens)} ${show(dens)}\\times10^{21}\\ \\mathrm{m^{-3}}.$$

**Check.** A metal has about $10^{28}$ carriers per cubic metre; far fewer in a semiconductor make a far larger Hall voltage. ✓`,
            `由 $U_H = \\frac{IB}{nqd}$，

$$n = \\frac{IB}{eU_Hd} = \\frac{${show(n(I).div(n(1000)))}\\times${B}}{1.6\\times10^{-19}\\times${show(n(UH).div(n(1000)))}\\times${show(n(d).div(n(1000)))}}\\ \\mathrm{m^{-3}} ${approx(dens)} ${show(dens)}\\times10^{21}\\ \\mathrm{m^{-3}}.$$

**检验。** 金属中每立方米约有 $10^{28}$ 个载流子；半导体中少得多，所以霍尔电压大得多。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "If both the current and the field were doubled, what would the Hall voltage be?",
            "若电流和磁感应强度都加倍，霍尔电压变为多少？",
          ),
          answer: doubled.mul(n(2)),
          unit: "mV",
          mistakes: [
            {
              value: doubled,
              why: t(
                "$U_H$ is in proportion to both $I$ and $B$: it is multiplied by four.",
                "$U_H$ 与 $I$ 和 $B$ 都成正比：变为原来的四倍。",
              ),
            },
          ],
          solution: t(
            `$U_H = \\frac{IB}{nqd}$ is in proportion to the product $IB$, which becomes four times as large:

$$U_H' = 4\\times${UH} ${approx(doubled.mul(n(2)))} ${qty(doubled.mul(n(2)), "mV")}.$$

**Check.** Doubling $I$ doubles the drift speed, and $U_H = Bvb$ doubles again with $B$. ✓`,
            `$U_H = \\frac{IB}{nqd}$ 与乘积 $IB$ 成正比，$IB$ 变为四倍：

$$U_H' = 4\\times${UH} ${approx(doubled.mul(n(2)))} ${qty(doubled.mul(n(2)), "mV")}.$$

**检验。** 电流加倍使漂移速度加倍，$U_H = Bvb$ 又随 $B$ 加倍一次。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoHallEffect asks the Hall effect in a semiconductor strip: the drift speed and the number density of carriers. */
export const gaokaoHallEffect = examTopic(
  "gaokao-hall-effect",
  t("Gaokao: The Hall Effect", "高考：霍尔效应"),
  t(
    "Exam questions on the Hall effect in a semiconductor strip: the field across it, the carriers' drift speed, their number density and how the voltage scales.",
    "半导体薄片中霍尔效应的高考题：横向电场、载流子的漂移速度、数密度以及霍尔电压的变化。",
  ),
  "electricity-and-magnetism",
  ["hall-effect"],
  [],
  t(
    "Electric force balances magnetic force: the papers use that balance to measure what is inside a conductor.",
    "电场力与洛伦兹力平衡：高考用这一平衡测量导体内部的载流子。",
  ),
  [hallKp, hallHarderKp],
);

import type { KnowledgePointDef } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a fifth set of exam topics of electricity and magnetism.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// A rotating rod

const rodCases = [
  ["0.5", 20, "0.4", 3, 1],
  ["0.2", 50, "0.6", 8, 1],
  [1, 10, "0.2", "1.5", "0.5"],
  ["0.4", 25, "0.5", 4, 1],
  ["0.5", 40, "0.3", "3.5", "0.5"],
  ["0.8", 10, "0.5", 4, 1],
  ["0.1", 100, "0.4", 3, 1],
  ["0.5", 16, "0.5", 4, 1],
  ["0.2", 60, "0.5", 5, 1],
  [1, 20, "0.3", 8, 1],
  ["0.6", 20, "0.5", "6.5", "0.5"],
  ["0.4", 50, "0.2", "1.5", "0.5"],
] as const;

const rodExplanation = t(
  `A metal rod of length $L$ turning about one end at angular velocity $\\omega$, in a uniform field $B$ along the axis, cuts field lines. Its points move at speeds from $0$ at the axis to $\\omega L$ at the tip, so the average speed is $\\frac{1}{2}\\omega L$ and

$$E = BL\\bar v = \\tfrac{1}{2}B\\omega L^2.$$

The same holds for **Faraday's disc**, a metal disc of radius $L$ turning in the field: each radius is such a rod, and they are all in parallel.

Joined through brushes to a resistor $R$, the rod of resistance $r$ is a source: $I = \\dfrac{E}{R + r}$.

> **Watch out.** Use the average speed $\\frac{1}{2}\\omega L$, not the tip's $\\omega L$: the emf is $\\frac{1}{2}B\\omega L^2$.`,
  `长为 $L$ 的金属棒绕一端以角速度 $\\omega$ 在与转轴平行的匀强磁场 $B$ 中转动，切割磁感线。棒上各点的速度从转轴处的 $0$ 到端点的 $\\omega L$，平均速度为 $\\frac{1}{2}\\omega L$，所以

$$E = BL\\bar v = \\tfrac{1}{2}B\\omega L^2.$$

**法拉第圆盘**（半径为 $L$ 的金属圆盘在磁场中转动）也是如此：每条半径都是这样一根棒，它们彼此并联。

通过电刷与电阻 $R$ 相连，电阻为 $r$ 的棒相当于电源：$I = \\dfrac{E}{R + r}$。

> **注意。** 要用平均速度 $\\frac{1}{2}\\omega L$，不能用端点速度 $\\omega L$：电动势是 $\\frac{1}{2}B\\omega L^2$。`,
);

const rodKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The emf and the current", "电动势与电流"),
  explanation: rodExplanation,
  generate(rng) {
    const [B, w, L, R, r] = rng.cycle(rodCases);
    const E = n(B).mul(n(w)).mul(n(L)).mul(n(L)).div(n(2));
    const I = E.div(n(R).add(n(r)));
    return multistep(
      {
        prompt: t(
          `A copper rod $${qty(L, "m")}$ long turns about one end at $${w}\\ \\mathrm{rad/s}$ in a uniform field of $${qty(B, "T")}$ parallel to the axis. Brushes at the axis and at the tip join it to a resistor of $${qty(R, "Ω")}$; the rod's own resistance is $${qty(r, "Ω")}$.`,
          `长 $${qty(L, "m")}$ 的铜棒绕一端以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动，处在与转轴平行、磁感应强度为 $${qty(B, "T")}$ 的匀强磁场中。转轴和端点处的电刷把它与 $${qty(R, "Ω")}$ 的电阻相连，铜棒自身电阻为 $${qty(r, "Ω")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What emf does the rod produce?", "铜棒产生的感应电动势是多大？"),
            answer: E,
            unit: "V",
            mistakes: [
              {
                value: E.mul(n(2)),
                why: t(
                  "The rod's points move at different speeds: use the average, half the tip's.",
                  "棒上各点速度不同：要用平均速度，即端点速度的一半。",
                ),
              },
            ],
            solution: t(
              `The average speed of the rod is $\\frac{1}{2}\\omega L$, so

$$E = \\tfrac{1}{2}B\\omega L^2 = \\tfrac{1}{2}\\times${B}\\times${w}\\times${L}^2 ${approx(E)} ${qty(E, "V")}.$$

**Check.** The flux swept per second is $B\\times\\frac{1}{2}L^2\\omega$, the area of the sector swept in one second times $B$. ✓`,
              `铜棒的平均速度为 $\\frac{1}{2}\\omega L$，所以

$$E = \\tfrac{1}{2}B\\omega L^2 = \\tfrac{1}{2}\\times${B}\\times${w}\\times${L}^2 ${approx(E)} ${qty(E, "V")}.$$

**检验。** 每秒扫过的磁通量为 $B\\times\\frac{1}{2}L^2\\omega$，即每秒扫过的扇形面积乘以 $B$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What current flows in the resistor?", "通过电阻的电流是多大？"),
            answer: I,
            unit: "A",
            mistakes: [
              { value: E.div(n(R)), why: t("The rod is the source and has its own resistance $r$.", "铜棒是电源，它有内阻 $r$。") },
            ],
            solution: t(
              `The rod is a source of emf $${show(E)}\\ \\mathrm{V}$ and internal resistance $${r}\\ \\Omega$:

$$I = \\frac{E}{R + r} = \\frac{${show(E)}}{${R} + ${r}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** The voltage across the resistor, $${show(I.mul(n(R)))}\\ \\mathrm{V}$, is less than the emf. ✓`,
              `铜棒相当于电动势为 $${show(E)}\\ \\mathrm{V}$、内阻为 $${r}\\ \\Omega$ 的电源：

$$I = \\frac{E}{R + r} = \\frac{${show(E)}}{${R} + ${r}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 电阻两端的电压 $${show(I.mul(n(R)))}\\ \\mathrm{V}$ 小于电动势。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const discCases = [
  ["0.5", 40, "0.2", 2],
  ["0.4", 50, "0.3", 3],
  [1, 20, "0.2", 1],
  ["0.2", 100, "0.3", "4.5"],
  ["0.5", 60, "0.2", 3],
  ["0.8", 25, "0.4", 4],
  ["0.6", 50, "0.2", 2],
  [1, 30, "0.2", 3],
  ["0.5", 80, "0.1", 1],
  ["0.4", 100, "0.2", 2],
  ["0.2", 50, "0.4", 2],
  [1, 40, "0.3", 9],
] as const;

const rodHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Faraday's disc driving a resistor", "法拉第圆盘发电"),
  explanation: rodExplanation,
  generate(rng) {
    const [B, w, a, R] = rng.cycle(discCases);
    const E = n(B).mul(n(w)).mul(n(a)).mul(n(a)).div(n(2));
    const P = E.mul(E).div(n(R));
    return multistep(
      {
        prompt: t(
          `A copper disc of radius $${qty(a, "m")}$ turns at $${w}\\ \\mathrm{rad/s}$ in a uniform field of $${qty(B, "T")}$ along its axis. Brushes on the axle and the rim join it to a resistor of $${qty(R, "Ω")}$. Ignore the resistance of the disc and the wires.`,
          `半径为 $${qty(a, "m")}$ 的铜盘以 $${w}\\ \\mathrm{rad/s}$ 的角速度转动，磁感应强度为 $${qty(B, "T")}$ 的匀强磁场与盘面垂直。转轴和盘边缘的电刷把它与 $${qty(R, "Ω")}$ 的电阻相连。不计铜盘和导线的电阻。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the emf between axle and rim?", "转轴与盘边缘之间的电动势是多大？"),
            answer: E,
            unit: "V",
            mistakes: [
              {
                value: E.mul(n(2)),
                why: t(
                  "Each radius moves at an average speed of $\\frac{1}{2}\\omega a$.",
                  "每条半径的平均速度是 $\\frac{1}{2}\\omega a$。",
                ),
              },
            ],
            solution: t(
              `Each radius is a rod turning about one end, and the radii are in parallel, so the emf is that of one:

$$E = \\tfrac{1}{2}B\\omega a^2 = \\tfrac{1}{2}\\times${B}\\times${w}\\times${a}^2 ${approx(E)} ${qty(E, "V")}.$$

**Check.** Sources in parallel add no emf; the many radii only lower the resistance. ✓`,
              `每条半径都是绕一端转动的导体棒，它们彼此并联，电动势与一根相同：

$$E = \\tfrac{1}{2}B\\omega a^2 = \\tfrac{1}{2}\\times${B}\\times${w}\\times${a}^2 ${approx(E)} ${qty(E, "V")}.$$

**检验。** 电源并联不增加电动势；半径多只是使内阻减小。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("At what rate must work be done to keep the disc turning?", "维持铜盘匀速转动，外力做功的功率是多大？"),
            answer: P,
            unit: "W",
            mistakes: [
              {
                value: E.div(n(R)),
                why: t("That is the current; the power is $\\dfrac{E^2}{R}$.", "那是电流；功率是 $\\dfrac{E^2}{R}$。"),
              },
            ],
            solution: t(
              `Turning steadily, the work done against the magnetic braking force all becomes heat in the resistor:

$$P = \\frac{E^2}{R} = \\frac{${show(E)}^2}{${R}} ${approx(P)} ${qty(P, "W")}.$$

**Check.** Energy is conserved: the mechanical power in equals the electrical power out. ✓`,
              `匀速转动时，外力克服安培力做的功全部变为电阻上的焦耳热：

$$P = \\frac{E^2}{R} = \\frac{${show(E)}^2}{${R}} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 能量守恒：输入的机械功率等于输出的电功率。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoRotatingRodAndDisc asks the emf of a rod turning about one end and of Faraday's disc, with the current and power. */
export const gaokaoRotatingRodAndDisc = examTopic(
  "gaokao-rotating-rod-and-disc",
  t("Gaokao: A Rotating Rod and Faraday's Disc", "高考：转动切割与法拉第圆盘"),
  t(
    "Exam questions on a rod turning about one end in a field and on Faraday's disc: the emf $\\frac{1}{2}B\\omega L^2$, the current, and the power needed to keep it turning.",
    "导体棒绕一端转动切割磁感线和法拉第圆盘的高考题：电动势 $\\frac{1}{2}B\\omega L^2$、电流以及维持转动所需的功率。",
  ),
  "electricity-and-magnetism",
  ["motional-emf"],
  [],
  t("Half the tip's speed, every time: the papers turn the rod and ask the emf.", "取端点速度的一半：高考让导体棒转起来，考查电动势。"),
  [rodKp, rodHarderKp],
);

// A coil in a changing field

const coilCases = [
  [100, "0.02", "0.1", "0.5", "0.4", 8, 2],
  [200, "0.01", "0.2", "0.6", "0.5", 15, 5],
  [50, "0.04", 0, 1, "0.2", 9, 1],
  [100, "0.05", "0.2", "0.8", 2, 1, "0.5"],
  [500, "0.002", "0.1", "0.5", "0.2", 3, 1],
  [100, "0.01", "0.3", "0.9", "0.5", 10, 2],
  [200, "0.03", 0, "0.6", 3, 4, 2],
  [400, "0.005", "0.1", "0.6", "0.5", 18, 2],
  [100, "0.04", "0.5", 1, 1, 3, 1],
  [300, "0.01", "0.2", "0.8", "1.2", 12, 3],
  [150, "0.02", 0, "0.4", "0.6", 8, 2],
  [250, "0.008", "0.1", "0.7", "0.4", 25, 5],
] as const;

const coilExplanation = t(
  `When the field through a coil of $n$ turns and area $S$ changes uniformly from $B_1$ to $B_2$ in a time $\\Delta t$, **Faraday's law** gives the induced emf

$$E = n\\frac{\\Delta\\Phi}{\\Delta t} = nS\\frac{B_2 - B_1}{\\Delta t}.$$

The coil acts as a source with this emf and with its own resistance $r$ as internal resistance; joined to a resistor $R$, it drives $I = \\dfrac{E}{R + r}$, steady while $B$ changes at a steady rate.

> **Watch out.** Multiply by the number of turns: each turn is a source in series with the others.`,
  `穿过 $n$ 匝、面积为 $S$ 的线圈的磁场在 $\\Delta t$ 内从 $B_1$ 均匀变化到 $B_2$ 时，由**法拉第电磁感应定律**，感应电动势为

$$E = n\\frac{\\Delta\\Phi}{\\Delta t} = nS\\frac{B_2 - B_1}{\\Delta t}.$$

线圈相当于电源，电动势如上，线圈电阻 $r$ 是内阻；与电阻 $R$ 相连时，电流 $I = \\dfrac{E}{R + r}$，磁场均匀变化时电流恒定。

> **注意。** 要乘以匝数：每一匝都是一个电源，彼此串联。`,
);

const coilKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The emf and the current", "电动势与电流"),
  explanation: coilExplanation,
  generate(rng) {
    const [N, S, B1, B2, dt, R, r] = rng.cycle(coilCases);
    const E = n(N)
      .mul(n(S))
      .mul(n(B2).sub(n(B1)))
      .div(n(dt));
    const I = E.div(n(R).add(n(r)));
    return multistep(
      {
        prompt: t(
          `A coil of $${N}$ turns and area $${S}\\ \\mathrm{m^2}$ lies in a field perpendicular to it that grows uniformly from $${qty(B1, "T")}$ to $${qty(B2, "T")}$ in $${qty(dt, "s")}$. The coil's resistance is $${qty(r, "Ω")}$, and it is joined to a resistor of $${qty(R, "Ω")}$.`,
          `$${N}$ 匝、面积为 $${S}\\ \\mathrm{m^2}$ 的线圈处在与它垂直的磁场中，磁感应强度在 $${qty(dt, "s")}$ 内从 $${qty(B1, "T")}$ 均匀增大到 $${qty(B2, "T")}$。线圈电阻为 $${qty(r, "Ω")}$，与 $${qty(R, "Ω")}$ 的电阻相连。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the induced emf?", "线圈中的感应电动势是多大？"),
            answer: E,
            unit: "V",
            mistakes: [{ value: E.div(n(N)), why: t("Multiply by the number of turns.", "要乘以匝数。") }],
            solution: t(
              `The flux through each turn changes at $S\\dfrac{\\Delta B}{\\Delta t} = ${S}\\times\\dfrac{${B2} - ${B1}}{${dt}}\\ \\mathrm{Wb/s}$, and the $${N}$ turns are in series:

$$E = nS\\frac{\\Delta B}{\\Delta t} ${approx(E)} ${qty(E, "V")}.$$

**Check.** $1\\ \\mathrm{Wb/s} = 1\\ \\mathrm{V}$: the units agree. ✓`,
              `每匝线圈的磁通量变化率为 $S\\dfrac{\\Delta B}{\\Delta t} = ${S}\\times\\dfrac{${B2} - ${B1}}{${dt}}\\ \\mathrm{Wb/s}$，$${N}$ 匝串联：

$$E = nS\\frac{\\Delta B}{\\Delta t} ${approx(E)} ${qty(E, "V")}.$$

**检验。** $1\\ \\mathrm{Wb/s} = 1\\ \\mathrm{V}$：单位一致。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What current flows?", "电路中的电流是多大？"),
            answer: I,
            unit: "A",
            mistakes: [{ value: E.div(n(R)), why: t("The coil's own resistance is in the circuit too.", "线圈自身的电阻也在电路中。") }],
            solution: t(
              `The coil is a source with internal resistance $${r}\\ \\Omega$:

$$I = \\frac{E}{R + r} = \\frac{${show(E)}}{${R} + ${r}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** The current is steady while $B$ changes at a steady rate. ✓`,
              `线圈相当于内阻为 $${r}\\ \\Omega$ 的电源：

$$I = \\frac{E}{R + r} = \\frac{${show(E)}}{${R} + ${r}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 磁场均匀变化时电流恒定。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const coilHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Voltage and heat", "电压与焦耳热"),
  explanation: coilExplanation,
  generate(rng) {
    const [N, S, B1, B2, dt, R, r] = rng.cycle(coilCases);
    const E = n(N)
      .mul(n(S))
      .mul(n(B2).sub(n(B1)))
      .div(n(dt));
    const I = E.div(n(R).add(n(r)));
    const U = I.mul(n(R));
    const heat = I.mul(I).mul(n(R)).mul(n(dt));
    return multistep(
      {
        prompt: t(
          `The field through a coil of $${N}$ turns and area $${S}\\ \\mathrm{m^2}$ rises uniformly from $${qty(B1, "T")}$ to $${qty(B2, "T")}$ in $${qty(dt, "s")}$. The coil, of resistance $${qty(r, "Ω")}$, is joined to a resistor of $${qty(R, "Ω")}$.`,
          `穿过 $${N}$ 匝、面积为 $${S}\\ \\mathrm{m^2}$ 的线圈的磁场在 $${qty(dt, "s")}$ 内从 $${qty(B1, "T")}$ 均匀增大到 $${qty(B2, "T")}$。电阻为 $${qty(r, "Ω")}$ 的线圈与 $${qty(R, "Ω")}$ 的电阻相连。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the voltage across the resistor?", "电阻两端的电压是多大？"),
            answer: U,
            unit: "V",
            mistakes: [
              { value: E, why: t("That is the emf; part of it is dropped inside the coil.", "那是电动势；一部分电压降在线圈内阻上。") },
            ],
            solution: t(
              `$E = nS\\dfrac{\\Delta B}{\\Delta t} = ${show(E)}\\ \\mathrm{V}$ and $I = \\dfrac{E}{R + r} = ${show(I)}\\ \\mathrm{A}$, so

$$U = IR = ${show(I)}\\times${R} ${approx(U)} ${qty(U, "V")}.$$

**Check.** The coil drops $${show(I.mul(n(r)))}\\ \\mathrm{V}$, and the two add up to the emf. ✓`,
              `$E = nS\\dfrac{\\Delta B}{\\Delta t} = ${show(E)}\\ \\mathrm{V}$，$I = \\dfrac{E}{R + r} = ${show(I)}\\ \\mathrm{A}$，所以

$$U = IR = ${show(I)}\\times${R} ${approx(U)} ${qty(U, "V")}.$$

**检验。** 线圈内阻上的电压为 $${show(I.mul(n(r)))}\\ \\mathrm{V}$，两者之和等于电动势。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much heat is produced in the resistor while the field changes?", "磁场变化过程中电阻上产生的热量是多少？"),
            answer: heat,
            unit: "J",
            mistakes: [
              {
                value: E.mul(I).mul(n(dt)),
                why: t(
                  "That is the heat in the whole circuit; the resistor takes $I^2R\\Delta t$.",
                  "那是整个电路的热量；电阻上的是 $I^2R\\Delta t$。",
                ),
              },
            ],
            solution: t(
              `The current is steady, so

$$Q_R = I^2R\\Delta t = ${show(I)}^2\\times${R}\\times${dt} ${approx(heat)} ${qty(heat, "J")}.$$

**Check.** It is the share $\\dfrac{R}{R + r}$ of the total $EI\\Delta t$. ✓`,
              `电流恒定，所以

$$Q_R = I^2R\\Delta t = ${show(I)}^2\\times${R}\\times${dt} ${approx(heat)} ${qty(heat, "J")}.$$

**检验。** 它是总热量 $EI\\Delta t$ 的 $\\dfrac{R}{R + r}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoCoilInAChangingField asks the emf, current, voltage and heat of a coil whose field changes uniformly. */
export const gaokaoCoilInAChangingField = examTopic(
  "gaokao-coil-in-a-changing-field",
  t("Gaokao: A Coil in a Changing Field", "高考：变化磁场中的线圈"),
  t(
    "Exam questions on a coil whose field changes uniformly: the induced emf and current, the voltage across the load and the heat produced.",
    "磁场均匀变化时线圈的高考题：感应电动势和电流、外电阻两端的电压以及产生的焦耳热。",
  ),
  "electricity-and-magnetism",
  ["faradays-law"],
  [],
  t(
    "$n\\frac{\\Delta\\Phi}{\\Delta t}$, then a circuit: the papers join the coil to a resistor and ask the rest.",
    "先求 $n\\frac{\\Delta\\Phi}{\\Delta t}$，再按电路处理：高考把线圈接上电阻，考查其余各量。",
  ),
  [coilKp, coilHarderKp],
);

// A capacitor in a circuit

const capCases = [
  [12, 1, 3, 2, 10, 8],
  [9, 1, 4, 4, 20, 2],
  [6, "0.5", 2, "3.5", 100, 1],
  [12, 2, 6, 4, 50, 10],
  [10, 1, 5, 4, 30, 1],
  [9, "0.5", 3, "5.5", 10, 2],
  [6, 1, 1, 4, 20, 10],
  [15, 1, 6, 8, 40, 2],
  [12, 1, 2, 9, 5, 3],
  [8, 1, 3, 4, 200, 12],
  [18, 2, 4, 3, 10, 7],
  [10, "0.5", "1.5", 3, 60, 8],
] as const;

const capExplanation = t(
  `In a steady circuit **no current flows through a capacitor**: its branch is open. It only takes the voltage of what it is connected across, and holds the charge

$$Q = CU.$$

So: find the steady current with the capacitor's branch removed, find the voltage across the part the capacitor is joined across, then $Q = CU$. A resistor in series with the capacitor carries no current and drops no voltage.

When a resistor changes, the capacitor's voltage changes, and the difference of charge, $\\Delta Q = C\\Delta U$, flows through the wires to it or away from it.

> **Watch out.** The capacitor's voltage is that of the resistor it is **across**, not the emf, unless it is across the whole source with no current flowing.`,
  `在稳定的电路中，**电容器所在支路没有电流**，相当于断路。电容器两端的电压等于与它并联部分的电压，所带电荷量

$$Q = CU.$$

所以：先去掉电容器支路求稳定电流，再求与电容器并联部分的电压，然后 $Q = CU$。与电容器串联的电阻中没有电流，两端也没有电压。

某个电阻改变时，电容器的电压随之改变，电荷量的变化 $\\Delta Q = C\\Delta U$ 要通过导线流进或流出电容器。

> **注意。** 电容器的电压是与它**并联**的电阻两端的电压，而不是电动势（除非它直接接在无电流的电源两端）。`,
);

const capKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The capacitor's charge", "电容器所带电荷量"),
  explanation: capExplanation,
  generate(rng) {
    const [E, r, R1, R2, C] = rng.cycle(capCases);
    const I = n(E).div(n(r).add(n(R1)).add(n(R2)));
    const U = I.mul(n(R2));
    const Qc = U.mul(n(C));
    return multistep(
      {
        prompt: t(
          `A source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$ drives resistors $R_1 = ${R1}\\ \\Omega$ and $R_2 = ${R2}\\ \\Omega$ in series. A capacitor of $${qty(C, "µF")}$ is connected across $R_2$.`,
          `电动势为 $${qty(E, "V")}$、内阻为 $${qty(r, "Ω")}$ 的电源与电阻 $R_1 = ${R1}\\ \\Omega$、$R_2 = ${R2}\\ \\Omega$ 串联，电容为 $${qty(C, "µF")}$ 的电容器并联在 $R_2$ 两端。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("When the circuit is steady, what is the voltage across the capacitor?", "电路稳定时，电容器两端的电压是多大？"),
            answer: U,
            unit: "V",
            mistakes: [
              {
                value: n(E)
                  .mul(n(R2))
                  .div(n(R1).add(n(R2))),
                why: t("The internal resistance takes a share of the emf too.", "内阻也要分得一部分电压。"),
              },
            ],
            solution: t(
              `No current flows through the capacitor, so $I = \\dfrac{E}{r + R_1 + R_2} = \\dfrac{${E}}{${show(n(r).add(n(R1)).add(n(R2)))}} = ${show(I)}\\ \\mathrm{A}$, and the capacitor takes the voltage across $R_2$:

$$U_C = IR_2 = ${show(I)}\\times${R2} ${approx(U)} ${qty(U, "V")}.$$

**Check.** It is less than the emf $${E}\\ \\mathrm{V}$. ✓`,
              `电容器支路中没有电流，$I = \\dfrac{E}{r + R_1 + R_2} = \\dfrac{${E}}{${show(n(r).add(n(R1)).add(n(R2)))}} = ${show(I)}\\ \\mathrm{A}$，电容器两端的电压等于 $R_2$ 两端的电压：

$$U_C = IR_2 = ${show(I)}\\times${R2} ${approx(U)} ${qty(U, "V")}.$$

**检验。** 它小于电动势 $${E}\\ \\mathrm{V}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What charge does the capacitor hold?", "电容器所带的电荷量是多少？"),
            answer: Qc,
            unit: "µC",
            mistakes: [
              { value: n(E).mul(n(C)), why: t("Use the capacitor's own voltage, not the emf.", "要用电容器两端的电压，而不是电动势。") },
            ],
            solution: t(
              `$$Q = CU_C = ${C}\\ \\mathrm{\\mu F}\\times${show(U)}\\ \\mathrm{V} ${approx(Qc)} ${qty(Qc, "µC")}.$$

**Check.** $\\mathrm{\\mu F}\\times\\mathrm{V} = \\mathrm{\\mu C}$: the units agree. ✓`,
              `$$Q = CU_C = ${C}\\ \\mathrm{\\mu F}\\times${show(U)}\\ \\mathrm{V} ${approx(Qc)} ${qty(Qc, "µC")}.$$

**检验。** $\\mathrm{\\mu F}\\times\\mathrm{V} = \\mathrm{\\mu C}$：单位一致。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const capHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Charge that flows when a resistor changes", "电阻改变时流过的电荷量"),
  explanation: capExplanation,
  generate(rng) {
    const [E, r, R1, R2, C, R2b] = rng.cycle(capCases);
    const U = n(E)
      .mul(n(R2))
      .div(n(r).add(n(R1)).add(n(R2)));
    const U2 = n(E)
      .mul(n(R2b))
      .div(n(r).add(n(R1)).add(n(R2b)));
    const dQ = U2.sub(U).abs().mul(n(C));
    return multistep(
      {
        prompt: t(
          `A source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$ drives a fixed resistor $R_1 = ${R1}\\ \\Omega$ in series with a variable resistor $R_2$. A capacitor of $${qty(C, "µF")}$ is connected across $R_2$. $R_2$ is changed from $${R2}\\ \\Omega$ to $${R2b}\\ \\Omega$, and the circuit settles again.`,
          `电动势为 $${qty(E, "V")}$、内阻为 $${qty(r, "Ω")}$ 的电源与定值电阻 $R_1 = ${R1}\\ \\Omega$ 和可变电阻 $R_2$ 串联，电容为 $${qty(C, "µF")}$ 的电容器并联在 $R_2$ 两端。把 $R_2$ 从 $${R2}\\ \\Omega$ 调到 $${R2b}\\ \\Omega$，电路重新稳定。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the capacitor's voltage afterwards?", "调节后电容器两端的电压是多大？"),
            answer: U2,
            unit: "V",
            mistakes: [{ value: U, why: t("That is the voltage before the change.", "那是调节前的电压。") }],
            solution: t(
              `With $R_2 = ${R2b}\\ \\Omega$, the current is $\\dfrac{${E}}{${show(n(r).add(n(R1)).add(n(R2b)))}}\\ \\mathrm{A}$ and

$$U_C' = \\frac{ER_2}{r + R_1 + R_2} = \\frac{${E}\\times${R2b}}{${show(n(r).add(n(R1)).add(n(R2b)))}} ${approx(U2)} ${qty(U2, "V")}.$$

**Check.** Before, it was $${show(U)}\\ \\mathrm{V}$: ${Number(R2b) > Number(R2) ? "a larger $R_2$ takes a larger share" : "a smaller $R_2$ takes a smaller share"}. ✓`,
              `$R_2 = ${R2b}\\ \\Omega$ 时，电流为 $\\dfrac{${E}}{${show(n(r).add(n(R1)).add(n(R2b)))}}\\ \\mathrm{A}$，

$$U_C' = \\frac{ER_2}{r + R_1 + R_2} = \\frac{${E}\\times${R2b}}{${show(n(r).add(n(R1)).add(n(R2b)))}} ${approx(U2)} ${qty(U2, "V")}.$$

**检验。** 调节前为 $${show(U)}\\ \\mathrm{V}$：${Number(R2b) > Number(R2) ? "$R_2$ 变大，分得的电压变多" : "$R_2$ 变小，分得的电压变少"}。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much charge flows to or from the capacitor?", "这一过程中流过电容器支路的电荷量是多少？"),
            answer: dQ,
            unit: "µC",
            mistakes: [
              {
                value: U2.mul(n(C)),
                why: t("The capacitor already held charge: only the change flows.", "电容器原来就带电：流过的只是电荷量的变化。"),
              },
            ],
            solution: t(
              `Before, $U_C = ${show(U)}\\ \\mathrm{V}$; after, $${show(U2)}\\ \\mathrm{V}$. The charge that flows is the change:

$$\\Delta Q = C|\\Delta U| = ${C}\\times|${show(U2)} - ${show(U)}| ${approx(dQ)} ${qty(dQ, "µC")}.$$

**Check.** The capacitor ${Number(R2b) > Number(R2) ? "charges further" : "partly discharges"}, as its voltage ${Number(R2b) > Number(R2) ? "rises" : "falls"}. ✓`,
              `调节前 $U_C = ${show(U)}\\ \\mathrm{V}$，调节后为 $${show(U2)}\\ \\mathrm{V}$。流过的电荷量等于电荷量的变化：

$$\\Delta Q = C|\\Delta U| = ${C}\\times|${show(U2)} - ${show(U)}| ${approx(dQ)} ${qty(dQ, "µC")}.$$

**检验。** 电压${Number(R2b) > Number(R2) ? "升高，电容器继续充电" : "降低，电容器部分放电"}。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoCapacitorInACircuit asks the voltage and charge of a capacitor in a steady circuit, and the charge that flows when a resistor changes. */
export const gaokaoCapacitorInACircuit = examTopic(
  "gaokao-capacitor-in-a-circuit",
  t("Gaokao: A Capacitor in a Circuit", "高考：含电容器的电路"),
  t(
    "Exam questions on a capacitor in a steady circuit: its voltage and charge, and the charge that flows when a resistor is changed.",
    "含电容器电路的高考题：稳定时电容器的电压和电荷量，以及改变电阻时流过的电荷量。",
  ),
  "electricity-and-magnetism",
  ["capacitors"],
  [],
  t(
    "No current through the capacitor, only the voltage across it: the papers ask the charge and how it changes.",
    "电容器中没有电流，只看它两端的电压：高考考查电荷量及其变化。",
  ),
  [capKp, capHarderKp],
);

// LC oscillation and tuning

const lcCases = [
  [4, 100],
  [1, 400],
  [2, 200],
  [9, 100],
  [5, 80],
  ["2.5", 160],
  [1, 100],
  [4, 25],
  [8, 50],
  [3, 300],
  [6, 150],
  ["0.5", 200],
] as const;

const lcExplanation = t(
  `In an **LC circuit** the energy passes back and forth between the capacitor's electric field and the coil's magnetic field, with period and frequency

$$T = 2\\pi\\sqrt{LC}, \\qquad f = \\frac{1}{2\\pi\\sqrt{LC}}.$$

A radio picks a station by **tuning**: changing $C$ (or $L$) until the circuit's own frequency matches the station's. Since $f \\propto \\dfrac{1}{\\sqrt C}$, a higher frequency needs a smaller capacitance. The wave it receives has $\\lambda = \\dfrac{c}{f}$, with $c = 3\\times10^8\\ \\mathrm{m/s}$.

> **Watch out.** The frequency goes as $\\dfrac{1}{\\sqrt{C}}$: to double it, the capacitance must become a quarter.`,
  `**LC 振荡电路**中，能量在电容器的电场和线圈的磁场之间来回转换，周期和频率为

$$T = 2\\pi\\sqrt{LC}, \\qquad f = \\frac{1}{2\\pi\\sqrt{LC}}.$$

收音机通过**调谐**选台：改变 $C$（或 $L$），使电路的固有频率等于电台的频率。由于 $f \\propto \\dfrac{1}{\\sqrt C}$，频率越高需要的电容越小。接收的电磁波波长 $\\lambda = \\dfrac{c}{f}$，$c = 3\\times10^8\\ \\mathrm{m/s}$。

> **注意。** 频率与 $\\dfrac{1}{\\sqrt{C}}$ 成正比：要使频率加倍，电容要变为原来的四分之一。`,
);

const lcKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Frequency and wavelength", "频率与波长"),
  explanation: lcExplanation,
  generate(rng) {
    const [L, C] = rng.cycle(lcCases);
    const f = 1 / (2 * Math.PI * Math.sqrt(Number(L) * 1e-3 * Number(C) * 1e-12)) / 1e3;
    const fk = sci(f);
    const lam = sci(3e8 / (f * 1e3));
    return multistep(
      {
        prompt: t(
          `The tuning circuit of a radio has a coil of $${qty(L, "mH")}$ and a capacitor set to $${qty(C, "pF")}$.`,
          `收音机调谐电路中线圈的自感系数为 $${qty(L, "mH")}$，电容器的电容调为 $${qty(C, "pF")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the circuit's frequency?", "电路的固有频率是多少？"),
            answer: fk,
            unit: "kHz",
            mistakes: [
              {
                value: sci(f * 2 * Math.PI),
                why: t("$f = \\dfrac{1}{2\\pi\\sqrt{LC}}$: keep the $2\\pi$.", "$f = \\dfrac{1}{2\\pi\\sqrt{LC}}$：别丢掉 $2\\pi$。"),
              },
            ],
            solution: t(
              `With $L = ${L}\\times10^{-3}\\ \\mathrm{H}$ and $C = ${C}\\times10^{-12}\\ \\mathrm{F}$,

$$f = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${L}\\times10^{-3}\\times${C}\\times10^{-12}}}\\ \\mathrm{Hz} ${approx(fk)} ${qty(fk, "kHz")}.$$

**Check.** Hundreds of kilohertz to a few megahertz: the medium-wave band. ✓`,
              `$L = ${L}\\times10^{-3}\\ \\mathrm{H}$，$C = ${C}\\times10^{-12}\\ \\mathrm{F}$，

$$f = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${L}\\times10^{-3}\\times${C}\\times10^{-12}}}\\ \\mathrm{Hz} ${approx(fk)} ${qty(fk, "kHz")}.$$

**检验。** 几百千赫到几兆赫：属于中波波段。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What wavelength does it receive?", "它接收的电磁波波长是多少？"),
            answer: lam,
            unit: "m",
            mistakes: [{ value: sci(3e8 / f), why: t("Turn kilohertz into hertz first.", "先把千赫化成赫。") }],
            solution: t(
              `$$\\lambda = \\frac{c}{f} = \\frac{3\\times10^8}{${show(fk)}\\times10^3} ${approx(lam)} ${qty(lam, "m")}.$$

**Check.** Equivalently $\\lambda = 2\\pi c\\sqrt{LC}$: it grows with the capacitance. ✓`,
              `$$\\lambda = \\frac{c}{f} = \\frac{3\\times10^8}{${show(fk)}\\times10^3} ${approx(lam)} ${qty(lam, "m")}.$$

**检验。** 也可写成 $\\lambda = 2\\pi c\\sqrt{LC}$：电容越大，波长越长。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const tuneCases = [
  [400, 2, 1],
  [360, 3, 2],
  [100, 2, 3],
  [250, 5, 3],
  [450, 3, 5],
  [160, 4, 5],
  [90, 3, 1],
  [200, 1, 2],
  [500, 5, 2],
  [270, 3, 4],
  [320, 4, 3],
  [150, 5, 4],
] as const;

const lcHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Tuning to another station", "调谐到另一个电台"),
  explanation: lcExplanation,
  generate(rng) {
    const [C, a, b] = rng.cycle(tuneCases);
    // The new frequency is a/b times the old one.
    const C2 = n(C)
      .mul(n(b * b))
      .div(n(a * a));
    const lamRatio = n(b).div(n(a));
    return multistep(
      {
        prompt: t(
          `A radio is tuned to one station with its capacitor at $${qty(C, "pF")}$. A second station broadcasts at $\\frac{${a}}{${b}}$ times the first one's frequency. The coil is not changed.`,
          `收音机的电容器调到 $${qty(C, "pF")}$ 时收到一个电台。另一个电台的频率是它的 $\\frac{${a}}{${b}}$ 倍。线圈不变。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("To what capacitance must the capacitor be set?", "电容器应调到多大的电容？"),
            answer: C2,
            unit: "pF",
            mistakes: [
              {
                value: n(C).mul(n(b)).div(n(a)),
                why: t(
                  "$f \\propto \\dfrac{1}{\\sqrt C}$, so $C \\propto \\dfrac{1}{f^2}$: square the ratio.",
                  "$f \\propto \\dfrac{1}{\\sqrt C}$，所以 $C \\propto \\dfrac{1}{f^2}$：比值要平方。",
                ),
              },
            ],
            solution: t(
              `With $L$ fixed, $C \\propto \\dfrac{1}{f^2}$:

$$C' = C\\left(\\frac{f}{f'}\\right)^2 = ${C}\\times\\left(\\frac{${b}}{${a}}\\right)^2 ${approx(C2)} ${qty(C2, "pF")}.$$

**Check.** ${a > b ? "A higher frequency needs a smaller capacitance" : "A lower frequency needs a larger capacitance"}. ✓`,
              `$L$ 不变时 $C \\propto \\dfrac{1}{f^2}$：

$$C' = C\\left(\\frac{f}{f'}\\right)^2 = ${C}\\times\\left(\\frac{${b}}{${a}}\\right)^2 ${approx(C2)} ${qty(C2, "pF")}.$$

**检验。** ${a > b ? "频率越高，需要的电容越小" : "频率越低，需要的电容越大"}。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the ratio of the second station's wavelength to the first's?", "第二个电台与第一个电台的波长之比是多少？"),
            answer: lamRatio,
            unit: "",
            mistakes: [
              {
                value: n(a).div(n(b)),
                why: t(
                  "$\\lambda = \\dfrac{c}{f}$: the wavelength goes inversely as the frequency.",
                  "$\\lambda = \\dfrac{c}{f}$：波长与频率成反比。",
                ),
              },
            ],
            solution: t(
              `All the waves travel at $c$, so $\\lambda \\propto \\dfrac{1}{f}$:

$$\\frac{\\lambda'}{\\lambda} = \\frac{f}{f'} = \\frac{${b}}{${a}} ${approx(lamRatio)} ${show(lamRatio)}.$$

**Check.** Also $\\lambda \\propto \\sqrt C$, and $\\sqrt{\\dfrac{${show(C2)}}{${C}}} = ${show(lamRatio)}$. ✓`,
              `电磁波都以 $c$ 传播，$\\lambda \\propto \\dfrac{1}{f}$：

$$\\frac{\\lambda'}{\\lambda} = \\frac{f}{f'} = \\frac{${b}}{${a}} ${approx(lamRatio)} ${show(lamRatio)}.$$

**检验。** 又有 $\\lambda \\propto \\sqrt C$，$\\sqrt{\\dfrac{${show(C2)}}{${C}}} = ${show(lamRatio)}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoLcOscillation asks the frequency and wavelength of an LC tuning circuit, and retuning it to another station. */
export const gaokaoLcOscillation = examTopic(
  "gaokao-lc-oscillation",
  t("Gaokao: LC Oscillation and Tuning", "高考：LC 振荡与调谐"),
  t(
    "Exam questions on LC circuits: the frequency of a tuning circuit and the wavelength it receives, and the capacitance needed for another station.",
    "LC 振荡电路的高考题：调谐电路的频率和接收的波长，以及接收另一个电台所需的电容。",
  ),
  "electricity-and-magnetism",
  ["lc-oscillation-and-electromagnetic-waves"],
  [],
  t(
    "$T = 2\\pi\\sqrt{LC}$ and $\\lambda = \\frac{c}{f}$: the papers turn the dial and ask what changes.",
    "$T = 2\\pi\\sqrt{LC}$ 与 $\\lambda = \\frac{c}{f}$：高考转动旋钮，考查什么改变了。",
  ),
  [lcKp, lcHarderKp],
);

// A charged oil drop

const E_CHARGE = 1.6e-19;

const dropCases = [
  ["3.2", 1, 2],
  ["4.8", 2, 3],
  ["6.4", "1.5", 4],
  ["1.6", 1, 1],
  ["8.0", 2, 5],
  ["9.6", "0.8", 6],
  ["4.8", 1, 2],
  ["3.2", 2, 4],
  ["11.2", 1, 7],
  ["6.4", "2.5", 2],
  ["12.8", 2, 8],
  ["2.4", 1, 3],
] as const;

const dropExplanation = t(
  `In **Millikan's experiment** a tiny charged oil drop hangs still between two horizontal plates a distance $d$ apart with a voltage $U$ across them. The electric force balances gravity:

$$qE = q\\frac{U}{d} = mg \\quad\\Rightarrow\\quad q = \\frac{mgd}{U}.$$

Every charge he found was a whole number of times $e = 1.6\\times10^{-19}\\ \\mathrm{C}$: charge is **quantized**, and the drop carries $n = \\dfrac{q}{e}$ extra electrons.

If the voltage is raised, the electric force wins and the drop accelerates upward with $a = \\dfrac{qU'/d - mg}{m} = g\\left(\\dfrac{U'}{U} - 1\\right)$.

> **Watch out.** The field between the plates is $E = \\dfrac{U}{d}$: divide the voltage by the gap, in metres.`,
  `在**密立根油滴实验**中，带电小油滴静止在两块水平金属板之间，板间距离为 $d$，电压为 $U$。电场力与重力平衡：

$$qE = q\\frac{U}{d} = mg \\quad\\Rightarrow\\quad q = \\frac{mgd}{U}.$$

他测得的电荷量都是 $e = 1.6\\times10^{-19}\\ \\mathrm{C}$ 的整数倍：电荷是**量子化**的，油滴多带 $n = \\dfrac{q}{e}$ 个电子。

若升高电压，电场力大于重力，油滴向上加速，$a = \\dfrac{qU'/d - mg}{m} = g\\left(\\dfrac{U'}{U} - 1\\right)$。

> **注意。** 板间场强 $E = \\dfrac{U}{d}$：电压要除以以米为单位的板间距离。`,
);

const dropKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The charge on a still drop", "静止油滴的电荷量"),
  explanation: dropExplanation,
  generate(rng) {
    const [m, dcm, k] = rng.cycle(dropCases);
    // m in 10^-15 kg, d in cm, k electrons; U is chosen so that the drop hangs still.
    const q = k * E_CHARGE;
    const U = sci((Number(m) * 1e-15 * 10 * Number(dcm) * 1e-2) / q);
    const qQ = sci(q * 1e19);
    return multistep(
      {
        prompt: t(
          `An oil drop of mass $${m}\\times10^{-15}\\ \\mathrm{kg}$ hangs still between horizontal plates $${qty(dcm, "cm")}$ apart, with $${qty(U, "V")}$ across them. Take $g = 10\\ \\mathrm{m/s^2}$ and $e = 1.6\\times10^{-19}\\ \\mathrm{C}$.`,
          `质量为 $${m}\\times10^{-15}\\ \\mathrm{kg}$ 的油滴静止在相距 $${qty(dcm, "cm")}$ 的两块水平金属板之间，板间电压为 $${qty(U, "V")}$。取 $g = 10\\ \\mathrm{m/s^2}$，$e = 1.6\\times10^{-19}\\ \\mathrm{C}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What charge does the drop carry, in units of $10^{-19}\\ \\mathrm{C}$?",
              "油滴的电荷量是多少？（以 $10^{-19}\\ \\mathrm{C}$ 为单位）",
            ),
            answer: qQ,
            unit: "",
            mistakes: [
              {
                value: sci(q * 1e17),
                why: t(
                  "The gap must be in metres: $1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$.",
                  "板间距离要用米：$1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$。",
                ),
              },
            ],
            solution: t(
              `The drop is in balance, $q\\dfrac{U}{d} = mg$:

$$q = \\frac{mgd}{U} = \\frac{${m}\\times10^{-15}\\times10\\times${dcm}\\times10^{-2}}{${show(U)}}\\ \\mathrm{C} ${approx(qQ)} ${show(qQ)}\\times10^{-19}\\ \\mathrm{C}.$$

**Check.** It is a whole number of times $1.6\\times10^{-19}\\ \\mathrm{C}$, as every charge must be. ✓`,
              `油滴平衡，$q\\dfrac{U}{d} = mg$：

$$q = \\frac{mgd}{U} = \\frac{${m}\\times10^{-15}\\times10\\times${dcm}\\times10^{-2}}{${show(U)}}\\ \\mathrm{C} ${approx(qQ)} ${show(qQ)}\\times10^{-19}\\ \\mathrm{C}.$$

**检验。** 它是 $1.6\\times10^{-19}\\ \\mathrm{C}$ 的整数倍，任何电荷量都应如此。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How many extra electrons does it carry?", "油滴上多出了多少个电子？"),
            answer: n(k),
            unit: "",
            mistakes:
              k === 1
                ? [{ value: n(2), why: t("Divide the charge by $e$.", "用电荷量除以 $e$。") }]
                : [
                    {
                      value: n(k * 2),
                      why: t(
                        "Divide the charge by $e = 1.6\\times10^{-19}\\ \\mathrm{C}$, not by $0.8\\times10^{-19}\\ \\mathrm{C}$.",
                        "要除以 $e = 1.6\\times10^{-19}\\ \\mathrm{C}$。",
                      ),
                    },
                  ],
            solution: t(
              `$$n = \\frac{q}{e} = \\frac{${show(qQ)}\\times10^{-19}}{1.6\\times10^{-19}} = ${k}.$$

**Check.** A whole number: charge comes in lumps of $e$. ✓`,
              `$$n = \\frac{q}{e} = \\frac{${show(qQ)}\\times10^{-19}}{1.6\\times10^{-19}} = ${k}.$$

**检验。** 结果是整数：电荷量以 $e$ 为最小单位。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const raiseCases = [
  [200, 300, 4],
  [100, 150, 9],
  [400, 500, 10],
  [300, 450, 1],
  [150, 300, "0.5"],
  [250, 300, 2],
  [500, 600, 5],
  [120, 180, 4],
  [200, 260, 3],
  [300, 400, 6],
  [160, 200, "2.5"],
  [400, 600, 1],
] as const;

const dropHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Raising the voltage", "升高电压"),
  explanation: dropExplanation,
  generate(rng) {
    const [U, U2, s] = rng.cycle(raiseCases);
    const a = n(10).mul(n(U2).div(n(U)).sub(n(1)));
    const time = sci(Math.sqrt((2 * Number(s) * 1e-3) / a.toNumber()));
    const ms = sci(time.toNumber() * 1000);
    return multistep(
      {
        prompt: t(
          `A charged drop hangs still between horizontal plates when the voltage is $${qty(U, "V")}$. The voltage is suddenly raised to $${qty(U2, "V")}$. Take $g = 10\\ \\mathrm{m/s^2}$ and ignore air resistance.`,
          `板间电压为 $${qty(U, "V")}$ 时，带电油滴静止在两块水平金属板之间。电压突然升高到 $${qty(U2, "V")}$。取 $g = 10\\ \\mathrm{m/s^2}$，不计空气阻力。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the drop's acceleration?", "油滴的加速度是多大？"),
            answer: a,
            unit: "m/s^2",
            mistakes: [
              {
                value: n(10).mul(n(U2)).div(n(U)),
                why: t("Gravity still pulls down: the net force is $qE' - mg$.", "重力仍然向下：合力是 $qE' - mg$。"),
              },
            ],
            solution: t(
              `At first $q\\dfrac{U}{d} = mg$, so the electric force grows in proportion to the voltage, to $mg\\dfrac{U'}{U}$. Upward,

$$a = \\frac{mg\\frac{U'}{U} - mg}{m} = g\\left(\\frac{U'}{U} - 1\\right) = 10\\times\\left(\\frac{${U2}}{${U}} - 1\\right) ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** Neither the charge, nor the mass, nor the gap was needed. ✓`,
              `开始时 $q\\dfrac{U}{d} = mg$，电场力与电压成正比，增大到 $mg\\dfrac{U'}{U}$。向上的加速度

$$a = \\frac{mg\\frac{U'}{U} - mg}{m} = g\\left(\\frac{U'}{U} - 1\\right) = 10\\times\\left(\\frac{${U2}}{${U}} - 1\\right) ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** 不需要电荷量、质量和板间距离。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `How long does it take to rise $${s}\\ \\mathrm{mm}$ from rest, in milliseconds?`,
              `由静止上升 $${s}\\ \\mathrm{mm}$ 需要多少毫秒？`,
            ),
            answer: ms,
            unit: "",
            mistakes: [
              {
                value: sci(Math.sqrt((Number(s) * 1e-3) / a.toNumber()) * 1000),
                why: t(
                  "$s = \\tfrac{1}{2}at^2$, so $t = \\sqrt{\\dfrac{2s}{a}}$.",
                  "$s = \\tfrac{1}{2}at^2$，所以 $t = \\sqrt{\\dfrac{2s}{a}}$。",
                ),
              },
            ],
            solution: t(
              `From rest, $s = \\tfrac{1}{2}at^2$:

$$t = \\sqrt{\\frac{2s}{a}} = \\sqrt{\\frac{2\\times${s}\\times10^{-3}}{${show(a)}}}\\ \\mathrm{s} ${approx(ms)} ${show(ms)}\\ \\mathrm{ms}.$$

**Check.** A drop a fraction of a millimetre across moves its own size in milliseconds. ✓`,
              `由静止开始，$s = \\tfrac{1}{2}at^2$：

$$t = \\sqrt{\\frac{2s}{a}} = \\sqrt{\\frac{2\\times${s}\\times10^{-3}}{${show(a)}}}\\ \\mathrm{s} ${approx(ms)} ${show(ms)}\\ \\mathrm{ms}.$$

**检验。** 毫米级的距离，用时以毫秒计。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoOilDrop asks the charge on a drop held still between plates, the number of electrons, and its motion when the voltage is raised. */
export const gaokaoOilDrop = examTopic(
  "gaokao-oil-drop",
  t("Gaokao: The Oil-Drop Experiment", "高考：油滴实验"),
  t(
    "Exam questions on Millikan's oil drop: the charge on a drop held still between plates and the number of electrons it carries, and its acceleration when the voltage is raised.",
    "密立根油滴实验的高考题：静止油滴的电荷量和多带的电子数，以及升高电压后油滴的加速度。",
  ),
  "electricity-and-magnetism",
  ["uniform-field-and-potential-difference"],
  [],
  t(
    "$q\\frac{U}{d} = mg$ and whole numbers of $e$: the papers balance the drop, then upset the balance.",
    "$q\\frac{U}{d} = mg$，电荷量是 $e$ 的整数倍：高考先让油滴平衡，再打破平衡。",
  ),
  [dropKp, dropHarderKp],
);

// Potential along an axis

const axisCases = [
  [10, 4, 2, -2, 6],
  [20, 8, 5, 0, 10],
  [12, 0, 3, -6, 4],
  [30, 10, 5, 5, 8],
  [16, 4, 4, -4, 5],
  [24, 12, 6, 0, 3],
  [18, 6, 3, 0, 4],
  [40, 20, 10, 10, 5],
  [15, 5, 5, -5, 2],
  [25, 5, 10, 0, 6],
  [36, 12, 6, 0, 8],
  [8, 2, 2, -4, 3],
] as const;

const axisExplanation = t(
  `Along a field line, the potential falls in the direction of the field. In a uniform field, it changes **linearly** with distance, and the field strength is the potential difference per metre:

$$E = \\frac{|\\Delta\\varphi|}{\\Delta x}.$$

On a graph of $\\varphi$ against $x$, $E$ is the size of the **slope**, and the field points toward lower potential. Moving a charge $q$ from potential $\\varphi_1$ to $\\varphi_2$, the field does work $W = q(\\varphi_1 - \\varphi_2)$, and the potential energy falls by that much.

> **Watch out.** Keep the sign of the charge: a negative charge gains potential energy as it moves toward lower potential.`,
  `沿电场线方向电势降低。匀强电场中，电势沿距离**均匀**变化，场强等于每米的电势差：

$$E = \\frac{|\\Delta\\varphi|}{\\Delta x}.$$

在 $\\varphi$–$x$ 图像中，$E$ 等于**斜率**的大小，场强指向电势降低的方向。电荷 $q$ 从电势 $\\varphi_1$ 移到 $\\varphi_2$，电场力做功 $W = q(\\varphi_1 - \\varphi_2)$，电势能减少同样多。

> **注意。** 电荷的正负要代入：负电荷向低电势处移动时电势能增加。`,
);

const axisKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Field strength and work along an axis", "沿轴线的场强与做功"),
  explanation: axisExplanation,
  generate(rng) {
    const [p0, p1, x1, , qn] = rng.cycle(axisCases);
    const E = n(p0 - p1)
      .div(n(x1))
      .mul(n(100));
    const W = n(qn).mul(n(p0 - p1));
    return multistep(
      {
        prompt: t(
          `Along the $x$-axis the potential falls uniformly from $${p0}\\ \\mathrm{V}$ at $x = 0$ to $${p1}\\ \\mathrm{V}$ at $x = ${x1}\\ \\mathrm{cm}$.`,
          `沿 $x$ 轴，电势从 $x = 0$ 处的 $${p0}\\ \\mathrm{V}$ 均匀降到 $x = ${x1}\\ \\mathrm{cm}$ 处的 $${p1}\\ \\mathrm{V}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the field strength along the axis?", "沿轴线方向的电场强度是多大？"),
            answer: E,
            unit: "V/m",
            mistakes: [{ value: n(p0 - p1).div(n(x1)), why: t("Turn centimetres into metres.", "厘米要化成米。") }],
            solution: t(
              `The potential falls by $${p0 - p1}\\ \\mathrm{V}$ over $${x1}\\ \\mathrm{cm} = ${show(n(x1).div(n(100)))}\\ \\mathrm{m}$:

$$E = \\frac{\\Delta\\varphi}{\\Delta x} = \\frac{${p0 - p1}}{${show(n(x1).div(n(100)))}} ${approx(E)} ${qty(E, "V/m")},$$

pointing along $+x$, toward lower potential.

**Check.** $\\mathrm{V/m} = \\mathrm{N/C}$: the units of field strength. ✓`,
              `电势在 $${x1}\\ \\mathrm{cm} = ${show(n(x1).div(n(100)))}\\ \\mathrm{m}$ 内降低 $${p0 - p1}\\ \\mathrm{V}$：

$$E = \\frac{\\Delta\\varphi}{\\Delta x} = \\frac{${p0 - p1}}{${show(n(x1).div(n(100)))}} ${approx(E)} ${qty(E, "V/m")},$$

方向沿 $+x$，指向电势降低的方向。

**检验。** $\\mathrm{V/m} = \\mathrm{N/C}$，正是场强的单位。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `How much work does the field do on a charge of $+${qn}\\ \\mathrm{\\mu C}$ moved from $x = 0$ to $x = ${x1}\\ \\mathrm{cm}$, in microjoules?`,
              `把 $+${qn}\\ \\mathrm{\\mu C}$ 的电荷从 $x = 0$ 移到 $x = ${x1}\\ \\mathrm{cm}$，电场力做多少功？（以 µJ 为单位）`,
            ),
            answer: W,
            unit: "",
            mistakes: [
              {
                value: W.neg(),
                why: t("A positive charge moving to lower potential: the field does positive work.", "正电荷向低电势移动，电场力做正功。"),
              },
            ],
            solution: t(
              `$$W = q(\\varphi_1 - \\varphi_2) = ${qn}\\ \\mathrm{\\mu C}\\times(${p0} - ${p1})\\ \\mathrm{V} ${approx(W)} ${show(W)}\\ \\mathrm{\\mu J}.$$

**Check.** The charge's potential energy falls by the same $${show(W)}\\ \\mathrm{\\mu J}$. ✓`,
              `$$W = q(\\varphi_1 - \\varphi_2) = ${qn}\\ \\mathrm{\\mu C}\\times(${p0} - ${p1})\\ \\mathrm{V} ${approx(W)} ${show(W)}\\ \\mathrm{\\mu J}.$$

**检验。** 电荷的电势能减少了同样的 $${show(W)}\\ \\mathrm{\\mu J}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const axisHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Two stretches of field", "两段不同的电场"),
  explanation: axisExplanation,
  generate(rng) {
    const [p0, p1, x1, p2, qn] = rng.cycle(axisCases);
    // Second stretch: from x1 to 2·x1 + 2 cm the potential falls from p1 to p2.
    const x2 = 2 * x1 + 2;
    const E2 = n(p1 - p2)
      .div(n(x2 - x1))
      .mul(n(100));
    const dU = n(-qn).mul(n(p2 - p0));
    return multistep(
      {
        prompt: t(
          `Along the $x$-axis the potential falls uniformly from $${p0}\\ \\mathrm{V}$ at $x = 0$ to $${p1}\\ \\mathrm{V}$ at $x = ${x1}\\ \\mathrm{cm}$, then uniformly to $${p2}\\ \\mathrm{V}$ at $x = ${x2}\\ \\mathrm{cm}$.`,
          `沿 $x$ 轴，电势从 $x = 0$ 处的 $${p0}\\ \\mathrm{V}$ 均匀降到 $x = ${x1}\\ \\mathrm{cm}$ 处的 $${p1}\\ \\mathrm{V}$，再均匀降到 $x = ${x2}\\ \\mathrm{cm}$ 处的 $${p2}\\ \\mathrm{V}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the field strength in the second stretch?", "第二段的电场强度是多大？"),
            answer: E2,
            unit: "V/m",
            mistakes: [
              {
                value: n(p1 - p2)
                  .div(n(x2))
                  .mul(n(100)),
                why: t(
                  `The second stretch is $${x2 - x1}\\ \\mathrm{cm}$ long, from $x = ${x1}$ to $x = ${x2}\\ \\mathrm{cm}$.`,
                  `第二段长 $${x2 - x1}\\ \\mathrm{cm}$，从 $x = ${x1}$ 到 $x = ${x2}\\ \\mathrm{cm}$。`,
                ),
              },
            ],
            solution: t(
              `The slope of the second stretch: a fall of $${p1 - p2}\\ \\mathrm{V}$ over $${x2 - x1}\\ \\mathrm{cm}$,

$$E_2 = \\frac{${p1 - p2}}{${show(n(x2 - x1).div(n(100)))}} ${approx(E2)} ${qty(E2, "V/m")}.$$

**Check.** In the first stretch $E_1 = ${show(
                n(p0 - p1)
                  .div(n(x1))
                  .mul(n(100)),
              )}\\ \\mathrm{V/m}$: the steeper the graph, the stronger the field. ✓`,
              `第二段的斜率：在 $${x2 - x1}\\ \\mathrm{cm}$ 内电势降低 $${p1 - p2}\\ \\mathrm{V}$，

$$E_2 = \\frac{${p1 - p2}}{${show(n(x2 - x1).div(n(100)))}} ${approx(E2)} ${qty(E2, "V/m")}.$$

**检验。** 第一段 $E_1 = ${show(
                n(p0 - p1)
                  .div(n(x1))
                  .mul(n(100)),
              )}\\ \\mathrm{V/m}$：图线越陡，场强越大。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `By how much does the potential energy of a charge of $-${qn}\\ \\mathrm{\\mu C}$ change when it is moved from $x = 0$ to $x = ${x2}\\ \\mathrm{cm}$, in microjoules (positive for an increase)?`,
              `把 $-${qn}\\ \\mathrm{\\mu C}$ 的电荷从 $x = 0$ 移到 $x = ${x2}\\ \\mathrm{cm}$，它的电势能变化多少？（以 µJ 为单位，增加为正）`,
            ),
            answer: dU,
            unit: "",
            mistakes: [
              {
                value: dU.neg(),
                why: t("A negative charge gains potential energy going to lower potential.", "负电荷向低电势移动，电势能增加。"),
              },
            ],
            solution: t(
              `The potential energy is $E_p = q\\varphi$, so

$$\\Delta E_p = q(\\varphi_2 - \\varphi_1) = (-${qn})\\times(${p2} - ${p0}) ${approx(dU)} ${show(dU)}\\ \\mathrm{\\mu J}.$$

**Check.** Only the end points matter, not the two stretches between them. ✓`,
              `电势能 $E_p = q\\varphi$，所以

$$\\Delta E_p = q(\\varphi_2 - \\varphi_1) = (-${qn})\\times(${p2} - ${p0}) ${approx(dU)} ${show(dU)}\\ \\mathrm{\\mu J}.$$

**检验。** 只与起点和终点有关，与中间两段无关。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoPotentialAlongAnAxis asks the field strength from how the potential falls along an axis, and the work and potential energy of charges moved along it. */
export const gaokaoPotentialAlongAnAxis = examTopic(
  "gaokao-potential-along-an-axis",
  t("Gaokao: Potential along an Axis", "高考：沿轴线的电势分布"),
  t(
    "Exam questions on the potential along an axis: the field strength from its slope, the work done on a charge moved along it, and the change of potential energy across two stretches.",
    "沿轴线电势分布的高考题：由电势变化的快慢求场强、移动电荷时电场力做的功，以及跨越两段电场时电势能的变化。",
  ),
  "electricity-and-magnetism",
  ["electric-potential"],
  [],
  t(
    "The slope is the field, the drop is the work: the papers draw $\\varphi$ against $x$ and ask both.",
    "斜率是场强，电势差决定做功：高考画出 $\\varphi$–$x$ 图像，考查这两者。",
  ),
  [axisKp, axisHarderKp],
);

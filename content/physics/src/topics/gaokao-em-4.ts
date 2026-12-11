import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a fourth set of exam topics of electricity and magnetism.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

const deg = (rad: number): Q => sci((rad * 180) / Math.PI);

// The charge that flows through a coil

const coilCases = [
  [100, "0.5", "0.02", 10, "0.1"],
  [200, "0.2", "0.05", 20, "0.5"],
  [50, "0.4", "0.01", 5, "0.02"],
  [10, "1.2", "0.05", 2, "0.2"],
  [500, "0.1", "0.004", 8, "0.4"],
  [100, "0.8", "0.03", 12, "0.3"],
  [20, "0.5", "0.08", 4, "0.05"],
  [300, "0.2", "0.01", 15, "0.6"],
  [40, "1.5", "0.02", 6, "0.1"],
  [150, "0.4", "0.02", 30, "0.2"],
  [80, "0.25", "0.04", 10, "0.08"],
  [250, "0.6", "0.002", 5, "0.15"],
] as const;

const coilExplanation = t(
  `When the flux through a closed coil of $N$ turns and total resistance $R$ changes by $\\Delta\\Phi$ in a time $\\Delta t$, the average emf is $\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t}$ and the average current $\\bar I = \\frac{\\bar E}{R}$. The charge that flows is

$$q = \\bar I\\,\\Delta t = \\frac{N\\Delta\\Phi}{R},$$

which does **not** depend on how fast the change happens.

For a coil of area $S$ in a field $B$ perpendicular to it, $\\Phi = BS$. Turning the coil through $180^\\circ$ reverses the flux, so $\\Delta\\Phi = 2BS$.

> **Watch out.** Use average values for charge: the effective (rms) current gives heat, not charge.`,
  `闭合线圈匝数为 $N$、总电阻为 $R$，若在时间 $\\Delta t$ 内磁通量变化 $\\Delta\\Phi$，则平均电动势 $\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t}$，平均电流 $\\bar I = \\frac{\\bar E}{R}$。通过的电荷量

$$q = \\bar I\\,\\Delta t = \\frac{N\\Delta\\Phi}{R},$$

与变化的快慢**无关**。

面积为 $S$ 的线圈与磁感应强度为 $B$ 的磁场垂直时 $\\Phi = BS$。线圈转过 $180^\\circ$，磁通量反向，$\\Delta\\Phi = 2BS$。

> **注意。** 求电荷量要用平均值；有效值用来求热量，不能求电荷量。`,
);

const coilScene = (N: number, B: string, S: string, R: number): string =>
  `${N}$-turn coil of area $${qty(S, "m^2")}$ and total resistance $${qty(R, "Ω")}$ lies with its plane perpendicular to a uniform field of $${qty(B, "T")}$.`;

const coilKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The field switched off: emf and charge", "撤去磁场：电动势与电荷量"),
  explanation: coilExplanation,
  generate(rng) {
    const [N, B, S, R, dt] = rng.cycle(coilCases);
    const dPhi = n(B).mul(n(S));
    const E = n(N).mul(dPhi).div(n(dt));
    const q = n(N).mul(dPhi).div(n(R));
    return multistep(
      {
        prompt: t(
          `A ${coilScene(N, B, S, R)} The field falls steadily to zero in $${qty(dt, "s")}$.`,
          `一个 ${N} 匝、面积为 $${qty(S, "m^2")}$、总电阻为 $${qty(R, "Ω")}$ 的闭合线圈，线圈平面与 $${qty(B, "T")}$ 的匀强磁场垂直。磁场在 $${qty(dt, "s")}$ 内均匀减小到零。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the emf induced in the coil?", "线圈中的感应电动势是多大？"),
            answer: E,
            unit: "V",
            mistakes: [
              { value: dPhi.div(n(dt)), why: t("Every turn adds its own emf: multiply by $N$.", "每匝都产生电动势：要乘匝数 $N$。") },
            ],
            solution: t(
              `The flux falls from $BS = ${B}\\times${S} = ${show(dPhi)}\\ \\mathrm{Wb}$ to zero. By Faraday's law,

$$E = N\\frac{\\Delta\\Phi}{\\Delta t} = ${N}\\times\\frac{${show(dPhi)}}{${dt}} ${approx(E)} ${qty(E, "V")}.$$

**Check.** The field falls steadily, so the emf is constant over the $${dt}\\ \\mathrm{s}$. ✓`,
              `磁通量从 $BS = ${B}\\times${S} = ${show(dPhi)}\\ \\mathrm{Wb}$ 减小到零。由法拉第电磁感应定律，

$$E = N\\frac{\\Delta\\Phi}{\\Delta t} = ${N}\\times\\frac{${show(dPhi)}}{${dt}} ${approx(E)} ${qty(E, "V")}.$$

**检验。** 磁场均匀减小，这 $${dt}\\ \\mathrm{s}$ 内电动势不变。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much charge flows round the coil?", "通过线圈导线横截面的电荷量是多少？"),
            answer: q,
            unit: "C",
            mistakes: [
              {
                value: dPhi.div(n(R)),
                why: t(
                  "The charge is $\\frac{N\\Delta\\Phi}{R}$: include the $N$ turns.",
                  "电荷量为 $\\frac{N\\Delta\\Phi}{R}$：别漏了匝数 $N$。",
                ),
              },
            ],
            solution: t(
              `The current is $I = \\frac{E}{R}$, flowing for $\\Delta t$:

$$q = I\\Delta t = \\frac{N\\Delta\\Phi}{R} = \\frac{${N}\\times${show(dPhi)}}{${R}} ${approx(q)} ${qty(q, "C")}.$$

**Check.** The time cancels: switching the field off twice as fast gives twice the current for half the time, and the same charge. ✓`,
              `电流 $I = \\frac{E}{R}$，持续 $\\Delta t$：

$$q = I\\Delta t = \\frac{N\\Delta\\Phi}{R} = \\frac{${N}\\times${show(dPhi)}}{${R}} ${approx(q)} ${qty(q, "C")}.$$

**检验。** 时间约掉了：磁场减小得快一倍，电流大一倍、时间少一半，电荷量不变。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const coilHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The coil turned over", "线圈翻转"),
  explanation: coilExplanation,
  generate(rng) {
    const [N, B, S, R, dt] = rng.cycle(coilCases);
    const dPhi = n(2).mul(n(B)).mul(n(S));
    const q = n(N).mul(dPhi).div(n(R));
    const E = n(N).mul(dPhi).div(n(dt));
    return multistep(
      {
        prompt: t(
          `A ${coilScene(N, B, S, R)} It is turned over, through $180^\\circ$ about a diameter, in $${qty(dt, "s")}$.`,
          `一个 ${N} 匝、面积为 $${qty(S, "m^2")}$、总电阻为 $${qty(R, "Ω")}$ 的闭合线圈，线圈平面与 $${qty(B, "T")}$ 的匀强磁场垂直。在 $${qty(dt, "s")}$ 内把线圈绕一条直径翻转 $180^\\circ$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How much charge flows round the coil?", "通过线圈导线横截面的电荷量是多少？"),
            answer: q,
            unit: "C",
            mistakes: [
              {
                value: n(N).mul(n(B)).mul(n(S)).div(n(R)),
                why: t(
                  "After the turn the flux passes through the other way: $\\Delta\\Phi = 2BS$.",
                  "翻转后磁感线从另一面穿过：$\\Delta\\Phi = 2BS$。",
                ),
              },
            ],
            solution: t(
              `The flux goes from $+BS$ to $-BS$, a change of $\\Delta\\Phi = 2BS = 2\\times${B}\\times${S} = ${show(dPhi)}\\ \\mathrm{Wb}$. So

$$q = \\frac{N\\Delta\\Phi}{R} = \\frac{${N}\\times${show(dPhi)}}{${R}} ${approx(q)} ${qty(q, "C")}.$$

**Check.** Turning only $90^\\circ$ would give half of this. ✓`,
              `磁通量从 $+BS$ 变为 $-BS$，变化量 $\\Delta\\Phi = 2BS = 2\\times${B}\\times${S} = ${show(dPhi)}\\ \\mathrm{Wb}$。所以

$$q = \\frac{N\\Delta\\Phi}{R} = \\frac{${N}\\times${show(dPhi)}}{${R}} ${approx(q)} ${qty(q, "C")}.$$

**检验。** 只转 $90^\\circ$ 时电荷量是它的一半。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the average emf during the turn?", "翻转过程中的平均感应电动势是多大？"),
            answer: E,
            unit: "V",
            mistakes: [{ value: E.div(n(2)), why: t("Use the whole change, $2BS$, not $BS$.", "要用全部的变化量 $2BS$，而不是 $BS$。") }],
            solution: t(
              `The average emf is the change of flux linkage over the time:

$$\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t} = ${N}\\times\\frac{${show(dPhi)}}{${dt}} ${approx(E)} ${qty(E, "V")}.$$

**Check.** $\\frac{\\bar E}{R}\\Delta t = \\frac{${show(E)}}{${R}}\\times${dt} = ${show(q)}\\ \\mathrm{C}$, the charge found above. ✓`,
              `平均电动势等于磁链的变化量除以时间：

$$\\bar E = N\\frac{\\Delta\\Phi}{\\Delta t} = ${N}\\times\\frac{${show(dPhi)}}{${dt}} ${approx(E)} ${qty(E, "V")}.$$

**检验。** $\\frac{\\bar E}{R}\\Delta t = \\frac{${show(E)}}{${R}}\\times${dt} = ${show(q)}\\ \\mathrm{C}$，与上面的电荷量一致。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoChargeThroughACoil asks the charge and emf when the flux through a coil changes, by switching off or turning over. */
export const gaokaoChargeThroughACoil = examTopic(
  "gaokao-charge-through-a-coil",
  t("Gaokao: The Charge through a Coil", "高考：感应电荷量"),
  t(
    "Exam questions on the charge that flows when the flux through a coil changes: the field switched off, and the coil turned over.",
    "线圈磁通量变化时通过的电荷量的高考题：撤去磁场和线圈翻转。",
  ),
  "electricity-and-magnetism",
  ["faradays-law"],
  [],
  t(
    "$q = \\frac{N\\Delta\\Phi}{R}$, whatever the speed: the papers ask it with the flux switched off and reversed.",
    "$q = \\frac{N\\Delta\\Phi}{R}$，与快慢无关：高考考查磁通量消失和反向两种情形。",
  ),
  [coilKp, coilHarderKp],
);

// Three charges in balance

const balanceCases = [
  [1, 2, 30],
  [2, 3, 40],
  [1, 3, 20],
  [3, 2, 60],
  [1, 4, 30],
  ["0.5", 2, 12],
  [2, 2, 36],
  [4, 3, 24],
  [1, 2, 45],
  ["0.5", 3, 60],
  [2, 4, 50],
  [3, 3, 48],
] as const;

const balanceExplanation = t(
  `Two fixed charges $Q_A$ and $Q_B$ a distance $L$ apart. A third charge $q$ is in balance where the two Coulomb forces on it are equal and opposite:

- **Like charges**: between them, nearer the smaller, where $\\frac{Q_A}{x^2} = \\frac{Q_B}{(L - x)^2}$.
- **Unlike charges**: outside them, beyond the smaller.

If all **three** are free and in balance, each must also be balanced: the rule is "two like ones outside, the unlike one between; the big ones outside, the small one between, nearer the smaller."

> **Watch out.** The third charge's position does not depend on its own sign or size; its size matters only when all three must balance.`,
  `两个固定点电荷 $Q_A$、$Q_B$ 相距 $L$。第三个电荷 $q$ 在两个库仑力等大反向的位置平衡：

- **同种电荷**：在两者之间，靠近电荷量小的一个，满足 $\\frac{Q_A}{x^2} = \\frac{Q_B}{(L - x)^2}$。
- **异种电荷**：在两者连线的外侧，靠近电荷量小的一个。

若三个电荷都自由且都平衡，则每个电荷都要受力平衡，规律是“两同夹异、两大夹小、近小远大”。

> **注意。** 第三个电荷的位置与它本身的正负和大小无关；只有要求三个电荷都平衡时，才需要它的电荷量。`,
);

const balanceKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Like charges: the place and size of the third", "同种电荷：第三个电荷的位置与电荷量"),
  explanation: balanceExplanation,
  generate(rng) {
    const [Q1, k, L] = rng.cycle(balanceCases);
    const Q2 = n(Q1).mul(n(k * k));
    const x = n(L).div(n(1 + k));
    const q3 = n(Q1)
      .mul(n(k * k))
      .div(n((1 + k) * (1 + k)));
    return multistep(
      {
        prompt: t(
          `Two fixed charges, $Q_A = +${qty(Q1, "µC")}$ and $Q_B = +${qty(Q2, "µC")}$, are $${qty(L, "cm")}$ apart.`,
          `两个固定点电荷 $Q_A = +${qty(Q1, "µC")}$、$Q_B = +${qty(Q2, "µC")}$ 相距 $${qty(L, "cm")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How far from A must a third charge be placed to feel no net force?", "第三个点电荷放在离 A 多远处时所受合力为零？"),
            answer: x,
            unit: "cm",
            mistakes: [
              {
                value: n(L)
                  .mul(n(k))
                  .div(n(1 + k)),
                why: t("The balance point is nearer the smaller charge, A.", "平衡点靠近电荷量小的 A。"),
              },
            ],
            solution: t(
              `Between like charges, the forces from A and B oppose. They are equal where $\\frac{Q_A}{x^2} = \\frac{Q_B}{(L - x)^2}$, so $\\frac{L - x}{x} = \\sqrt{\\frac{Q_B}{Q_A}} = ${k}$ and

$$x = \\frac{L}{1 + ${k}} = \\frac{${L}}{${1 + k}} ${approx(x)} ${qty(x, "cm")}.$$

**Check.** $\\frac{${Q1}}{${show(x)}^2}$ and $\\frac{${show(Q2)}}{${show(n(L).sub(x))}^2}$ are equal. ✓`,
              `在两个同种电荷之间，A、B 对它的力方向相反。两力相等时 $\\frac{Q_A}{x^2} = \\frac{Q_B}{(L - x)^2}$，得 $\\frac{L - x}{x} = \\sqrt{\\frac{Q_B}{Q_A}} = ${k}$，

$$x = \\frac{L}{1 + ${k}} = \\frac{${L}}{${1 + k}} ${approx(x)} ${qty(x, "cm")}.$$

**检验。** $\\frac{${Q1}}{${show(x)}^2}$ 与 $\\frac{${show(Q2)}}{${show(n(L).sub(x))}^2}$ 相等。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "If A and B were also free, what size of charge (negative) there would keep all three in balance?",
              "若 A、B 也可以自由移动，放在该处的负电荷的电荷量为多大时三个电荷都能平衡？",
            ),
            answer: q3,
            unit: "µC",
            mistakes: [
              {
                value: q3.mul(n(1 + k)).div(n(k)),
                why: t(
                  "Balance A: B, at distance $L$, and the third charge, at distance $x$, pull it equally: $q = Q_B\\frac{x^2}{L^2}$.",
                  "对 A 列平衡方程：B 在距离 $L$ 处，第三个电荷在距离 $x$ 处，两力相等：$q = Q_B\\frac{x^2}{L^2}$。",
                ),
              },
            ],
            solution: t(
              `For A to be in balance, B's push away and the third charge's pull towards it must be equal: $\\frac{kQ_AQ_B}{L^2} = \\frac{kQ_Aq}{x^2}$. So

$$q = Q_B\\frac{x^2}{L^2} = ${show(Q2)}\\times\\left(\\frac{1}{${1 + k}}\\right)^2 ${approx(q3)} ${qty(q3, "µC")}.$$

**Check.** It is smaller than both: "the big ones outside, the small one between". ✓`,
              `要使 A 平衡，B 对它的斥力与第三个电荷对它的引力必须相等：$\\frac{kQ_AQ_B}{L^2} = \\frac{kQ_Aq}{x^2}$。所以

$$q = Q_B\\frac{x^2}{L^2} = ${show(Q2)}\\times\\left(\\frac{1}{${1 + k}}\\right)^2 ${approx(q3)} ${qty(q3, "µC")}.$$

**检验。** 它比两个都小：“两大夹小”。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const balanceHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Unlike charges: the third outside", "异种电荷：第三个电荷在外侧"),
  explanation: balanceExplanation,
  generate(rng) {
    const [Q1, k, L] = rng.cycle(balanceCases);
    const Q2 = n(Q1).mul(n(k * k));
    const x = n(L).div(n(k - 1));
    const q3 = Q2.mul(x.pow(2)).div(n(L).pow(2));
    return multistep(
      {
        prompt: t(
          `Two charges, $Q_A = +${qty(Q1, "µC")}$ and $Q_B = -${qty(Q2, "µC")}$, are $${qty(L, "cm")}$ apart.`,
          `两个点电荷 $Q_A = +${qty(Q1, "µC")}$、$Q_B = -${qty(Q2, "µC")}$ 相距 $${qty(L, "cm")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "A third charge is placed on the line, outside A, where it feels no net force. How far is it from A?",
              "在两者连线上 A 的外侧放第三个点电荷，它所受合力为零。它离 A 多远？",
            ),
            answer: x,
            unit: "cm",
            mistakes: [
              {
                value: n(L).div(n(k + 1)),
                why: t(
                  "Between unlike charges both forces point the same way: the balance point is outside.",
                  "在异种电荷之间两个力同向：平衡点在外侧。",
                ),
              },
            ],
            solution: t(
              `Outside A, the forces from A and B oppose, and A, being smaller, is closer. They are equal where $\\frac{Q_A}{x^2} = \\frac{Q_B}{(x + L)^2}$, so $\\frac{x + L}{x} = \\sqrt{\\frac{Q_B}{Q_A}} = ${k}$ and

$$x = \\frac{L}{${k} - 1} = \\frac{${L}}{${k - 1}} ${approx(x)} ${qty(x, "cm")}.$$

**Check.** $\\frac{${Q1}}{${show(x)}^2}$ and $\\frac{${show(Q2)}}{${show(x.add(n(L)))}^2}$ are equal. ✓`,
              `在 A 的外侧，A、B 对它的力方向相反，A 电荷量较小，离得较近。两力相等时 $\\frac{Q_A}{x^2} = \\frac{Q_B}{(x + L)^2}$，得 $\\frac{x + L}{x} = \\sqrt{\\frac{Q_B}{Q_A}} = ${k}$，

$$x = \\frac{L}{${k} - 1} = \\frac{${L}}{${k - 1}} ${approx(x)} ${qty(x, "cm")}.$$

**检验。** $\\frac{${Q1}}{${show(x)}^2}$ 与 $\\frac{${show(Q2)}}{${show(x.add(n(L)))}^2}$ 相等。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "If A and B were also free, what size of charge there would keep all three in balance?",
              "若 A、B 也可以自由移动，该处电荷的电荷量为多大时三个电荷都能平衡？",
            ),
            answer: q3,
            unit: "µC",
            mistakes: [
              {
                value: n(Q1).mul(x.pow(2)).div(n(L).pow(2)),
                why: t(
                  "A is pulled by B: balance that pull, $\\frac{kQ_AQ_B}{L^2}$, so $Q_B$ appears.",
                  "A 受 B 的引力：要平衡的是 $\\frac{kQ_AQ_B}{L^2}$，所以用的是 $Q_B$。",
                ),
              },
            ],
            solution: t(
              `A is pulled towards B with $\\frac{kQ_AQ_B}{L^2}$; the third charge, a negative one, must pull it the other way just as hard: $\\frac{kQ_Aq}{x^2} = \\frac{kQ_AQ_B}{L^2}$. So

$$q = Q_B\\frac{x^2}{L^2} = ${show(Q2)}\\times\\left(\\frac{${show(x)}}{${L}}\\right)^2 ${approx(q3)} ${qty(q3, "µC")}.$$

**Check.** It is like B and larger than A: "two like ones outside, the big ones outside". ✓`,
              `A 受 B 的引力 $\\frac{kQ_AQ_B}{L^2}$；第三个电荷（负电荷）必须以同样大的力把 A 拉向另一侧：$\\frac{kQ_Aq}{x^2} = \\frac{kQ_AQ_B}{L^2}$。所以

$$q = Q_B\\frac{x^2}{L^2} = ${show(Q2)}\\times\\left(\\frac{${show(x)}}{${L}}\\right)^2 ${approx(q3)} ${qty(q3, "µC")}.$$

**检验。** 它与 B 同号且比 A 大：“两同夹异、两大夹小”。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoThreeChargesInBalance asks where a third charge balances between or beside two others, and its size for all three to balance. */
export const gaokaoThreeChargesInBalance = examTopic(
  "gaokao-three-charges-in-balance",
  t("Gaokao: Three Charges in Balance", "高考：三个点电荷的平衡"),
  t(
    "Exam questions on three charges on a line: where a third charge feels no force beside like or unlike charges, and what size keeps all three in balance.",
    "三个共线点电荷平衡的高考题：同种或异种电荷旁第三个电荷的平衡位置，以及三者都平衡时它的电荷量。",
  ),
  "electricity-and-magnetism",
  ["coulombs-law"],
  [],
  t(
    "Two like ones outside, the unlike one between, the small one nearer the small: the papers test the rule with numbers.",
    "两同夹异、两大夹小、近小远大：高考用具体数据考查这一规律。",
  ),
  [balanceKp, balanceHarderKp],
);

// A current-carrying rod on an incline

const rodCases = [
  ["0.1", "0.5", 2, 37],
  ["0.2", "0.4", 5, 53],
  ["0.05", "0.2", 3, 37],
  ["0.3", 1, 4, 37],
  ["0.1", "0.25", 4, 53],
  ["0.2", "0.5", 6, 37],
  ["0.04", "0.2", 2, 53],
  ["0.5", 1, 10, 37],
  ["0.15", "0.3", 5, 53],
  ["0.08", "0.4", 2, 37],
  ["0.25", "0.5", 5, 53],
  ["0.12", "0.3", 4, 37],
] as const;

const trig = (th: number): { s: string; c: string; tn: string } =>
  th === 37 ? { s: "0.6", c: "0.8", tn: "0.75" } : { s: "0.8", c: "0.6", tn: "4/3" };

const tanQ = (th: number): Q => (th === 37 ? n("0.75") : n(4).div(n(3)));

const rodExplanation = t(
  `A metal rod of mass $m$ and length $L$ lies across smooth rails on an incline at $\\theta$, carrying a current $I$ in a uniform field $B$. The magnetic force $BIL$ is perpendicular to both the rod and the field.

- **Field vertical**: the force is horizontal. Balance needs $BIL = mg\\tan\\theta$, and the normal force is $\\frac{mg}{\\cos\\theta}$.
- **Field perpendicular to the incline**: the force is up the slope. Balance needs $BIL = mg\\sin\\theta$, the least field that will do.

Draw the forces seen along the rod, so that the rod is a dot and the incline a line.

> **Watch out.** Use $\\sin 37^\\circ = 0.6$ and $\\cos 37^\\circ = 0.8$; check which way the magnetic force points before resolving.`,
  `质量为 $m$、长为 $L$ 的金属棒放在倾角为 $\\theta$ 的光滑导轨上，通有电流 $I$，处在匀强磁场 $B$ 中。安培力 $BIL$ 与棒和磁场都垂直。

- **磁场竖直**：安培力水平。平衡时 $BIL = mg\\tan\\theta$，支持力为 $\\frac{mg}{\\cos\\theta}$。
- **磁场垂直斜面**：安培力沿斜面向上。平衡时 $BIL = mg\\sin\\theta$，这是所需的最小磁场。

沿棒的方向看过去画受力图，棒是一个点，斜面是一条线。

> **注意。** 取 $\\sin 37^\\circ = 0.6$、$\\cos 37^\\circ = 0.8$；分解力之前先判断安培力的方向。`,
);

const rodScene = (m: string, L: number | string, I: number, th: number): Text =>
  t(
    `A rod of mass $${qty(m, "kg")}$ and length $${qty(L, "m")}$ lies across smooth rails on an incline at $${th}^\\circ$, carrying a current of $${qty(I, "A")}$. Take $g = ${qty(10, "m/s^2")}$, $\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$.`,
    `质量为 $${qty(m, "kg")}$、长为 $${qty(L, "m")}$ 的导体棒放在倾角为 $${th}^\\circ$ 的光滑导轨上，通有 $${qty(I, "A")}$ 的电流。取 $g = ${qty(10, "m/s^2")}$，$\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$。`,
  );

const rodKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A vertical field", "竖直方向的磁场"),
  explanation: rodExplanation,
  generate(rng) {
    const [m, L, I, th] = rng.cycle(rodCases);
    const tr = trig(th);
    const mg = n(m).mul(n(10));
    const B = mg.mul(tanQ(th)).div(n(I).mul(n(L)));
    const N = mg.div(n(tr.c));
    return multistep(
      {
        prompt: t(
          `${rodScene(m, L, I, th).en} A vertical uniform field holds it at rest.`,
          `${rodScene(m, L, I, th)["zh-CN"]}一个竖直方向的匀强磁场使它静止。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the field strength?", "磁感应强度是多大？"),
            answer: B,
            unit: "T",
            mistakes: [
              {
                value: mg.mul(n(tr.s)).div(n(I).mul(n(L))),
                why: t(
                  "A vertical field gives a horizontal force: $BIL = mg\\tan\\theta$.",
                  "竖直磁场产生水平的安培力：$BIL = mg\\tan\\theta$。",
                ),
              },
            ],
            solution: t(
              `The rod is acted on by its weight, the normal force and a horizontal magnetic force. For balance, $BIL\\cos\\theta = mg\\sin\\theta$ along the slope, so $BIL = mg\\tan\\theta$:

$$B = \\frac{mg\\tan\\theta}{IL} = \\frac{${show(mg)}\\times${tr.tn}}{${I}\\times${L}} ${approx(B)} ${qty(B, "T")}.$$

**Check.** The three forces close into a triangle whose angle at the weight is $\\theta$. ✓`,
              `导体棒受重力、支持力和水平的安培力。沿斜面方向平衡：$BIL\\cos\\theta = mg\\sin\\theta$，即 $BIL = mg\\tan\\theta$：

$$B = \\frac{mg\\tan\\theta}{IL} = \\frac{${show(mg)}\\times${tr.tn}}{${I}\\times${L}} ${approx(B)} ${qty(B, "T")}.$$

**检验。** 三个力首尾相接成三角形，重力处的夹角为 $\\theta$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the normal force of the rails on the rod?", "导轨对导体棒的支持力是多大？"),
            answer: N,
            unit: "N",
            mistakes: [
              {
                value: mg.mul(n(tr.c)),
                why: t(
                  "The horizontal magnetic force also presses on the rails: $N = \\frac{mg}{\\cos\\theta}$.",
                  "水平的安培力也压向导轨：$N = \\frac{mg}{\\cos\\theta}$。",
                ),
              },
            ],
            solution: t(
              `Vertically, only the normal force's vertical part holds up the weight: $N\\cos\\theta = mg$. So

$$N = \\frac{mg}{\\cos\\theta} = \\frac{${show(mg)}}{${tr.c}} ${approx(N)} ${qty(N, "N")}.$$

**Check.** $N^2 = (mg)^2 + (BIL)^2$: $${show(N)}^2 = ${show(mg)}^2 + ${show(B.mul(n(I)).mul(n(L)))}^2$. ✓`,
              `竖直方向只有支持力的竖直分量与重力平衡：$N\\cos\\theta = mg$。所以

$$N = \\frac{mg}{\\cos\\theta} = \\frac{${show(mg)}}{${tr.c}} ${approx(N)} ${qty(N, "N")}.$$

**检验。** $N^2 = (mg)^2 + (BIL)^2$：$${show(N)}^2 = ${show(mg)}^2 + ${show(B.mul(n(I)).mul(n(L)))}^2$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const rodHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The least field, and the battery it needs", "最小磁场与所需电源"),
  explanation: rodExplanation,
  generate(rng) {
    const [m, L, I, th] = rng.cycle(rodCases);
    const tr = trig(th);
    const mg = n(m).mul(n(10));
    const Bmin = mg.mul(n(tr.s)).div(n(I).mul(n(L)));
    const R = rng.pick([2, 3, 5]);
    const r = n("0.5");
    const E = n(I).mul(n(R).add(r));
    return multistep({ prompt: rodScene(m, L, I, th) }, [
      part(
        quantityProblem({
          prompt: t("What is the least field that can hold the rod at rest?", "能使导体棒静止的最小磁感应强度是多大？"),
          answer: Bmin,
          unit: "T",
          mistakes: [
            {
              value: mg.mul(tanQ(th)).div(n(I).mul(n(L))),
              why: t(
                "That is the vertical field; the least field gives a force straight up the slope.",
                "那是竖直磁场；最小磁场使安培力沿斜面向上。",
              ),
            },
          ],
          solution: t(
            `The normal force can take any size, so only the part of the weight along the slope, $mg\\sin\\theta$, must be balanced. The magnetic force is least when it points straight up the slope, with the field perpendicular to the incline:

$$B_{\\min} = \\frac{mg\\sin\\theta}{IL} = \\frac{${show(mg)}\\times${tr.s}}{${I}\\times${L}} ${approx(Bmin)} ${qty(Bmin, "T")}.$$

**Check.** It is less than the vertical field's $\\frac{mg\\tan\\theta}{IL}$, since $\\sin\\theta < \\tan\\theta$. ✓`,
            `支持力的大小可以任意调整，只需平衡重力沿斜面的分量 $mg\\sin\\theta$。安培力沿斜面向上时最小，此时磁场垂直斜面：

$$B_{\\min} = \\frac{mg\\sin\\theta}{IL} = \\frac{${show(mg)}\\times${tr.s}}{${I}\\times${L}} ${approx(Bmin)} ${qty(Bmin, "T")}.$$

**检验。** 它小于竖直磁场时的 $\\frac{mg\\tan\\theta}{IL}$，因为 $\\sin\\theta < \\tan\\theta$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `The current comes from a battery of internal resistance $0.5\\ \\Omega$, and the rod and rails have $${R}\\ \\Omega$. What emf must the battery have?`,
            `电流由内阻为 $0.5\\ \\Omega$ 的电源提供，导体棒和导轨的电阻为 $${R}\\ \\Omega$。电源电动势应为多大？`,
          ),
          answer: E,
          unit: "V",
          mistakes: [{ value: n(I).mul(n(R)), why: t("Include the internal resistance: $E = I(R + r)$.", "要算上内阻：$E = I(R + r)$。") }],
          solution: t(
            `By the closed-circuit law the current is $I = \\frac{E}{R + r}$, so

$$E = I(R + r) = ${I}\\times(${R} + 0.5) ${approx(E)} ${qty(E, "V")}.$$

**Check.** The terminal voltage is $IR = ${show(n(I).mul(n(R)))}\\ \\mathrm{V}$, less than the emf by $Ir = ${show(n(I).mul(r))}\\ \\mathrm{V}$. ✓`,
            `由闭合电路欧姆定律 $I = \\frac{E}{R + r}$，所以

$$E = I(R + r) = ${I}\\times(${R} + 0.5) ${approx(E)} ${qty(E, "V")}.$$

**检验。** 路端电压 $IR = ${show(n(I).mul(n(R)))}\\ \\mathrm{V}$，比电动势小 $Ir = ${show(n(I).mul(r))}\\ \\mathrm{V}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoRodOnAnIncline asks a current-carrying rod held on an incline by a magnetic field: vertical field, least field, and the battery. */
export const gaokaoRodOnAnIncline = examTopic(
  "gaokao-rod-on-an-incline",
  t("Gaokao: A Current-Carrying Rod on an Incline", "高考：斜面上的通电导体棒"),
  t(
    "Exam questions on a current-carrying rod held at rest on an incline by a magnetic field: the vertical field and the normal force, the least field and the battery it needs.",
    "斜面上通电导体棒平衡的高考题：竖直磁场与支持力、最小磁场与所需电源。",
  ),
  "electricity-and-magnetism",
  ["force-on-a-current-carrying-wire"],
  [],
  t(
    "The magnetic force as one more force in a balance: the papers ask its direction and the least field.",
    "安培力作为平衡中的一个力：高考考查它的方向和最小磁场。",
  ),
  [rodKp, rodHarderKp],
);

// A particle crossing a strip of field

const stripCases = [
  [1, "0.1", 2, "0.1"],
  [2, "0.1", 4, "0.12"],
  [1, "0.2", 4, "0.1"],
  [5, "0.02", 2, "0.15"],
  [2, "0.05", 2, "0.16"],
  [1, "0.5", 10, "0.05"],
  [4, "0.1", 8, "0.1"],
  [2, "0.2", 8, "0.05"],
  [1, "0.1", 4, "0.24"],
  [5, "0.04", 4, "0.05"],
  [1, "0.25", 5, "0.16"],
  [2, "0.1", 5, "0.15"],
] as const;

const stripExplanation = t(
  `A uniform field $B$ fills a strip of width $d$. A particle of charge $q$ and mass $m$ enters at right angles to the edge with speed $v$ and moves on a circle of radius

$$r = \\frac{mv}{qB}.$$

- If $r > d$, it crosses the strip, turned through an angle $\\varphi$ with $\\sin\\varphi = \\frac{d}{r}$.
- If $r \\le d$, it turns back. The least speed that crosses has $r = d$, so $v_{\\min} = \\frac{qBd}{m}$, and the particle just grazes the far edge after a quarter circle.

> **Watch out.** Find the centre first: it lies on the entry edge, since the velocity there is perpendicular to the edge.`,
  `匀强磁场 $B$ 分布在宽为 $d$ 的条形区域内。电荷量为 $q$、质量为 $m$ 的粒子以速度 $v$ 垂直边界射入，做半径为

$$r = \\frac{mv}{qB}$$

的圆周运动。

- 若 $r > d$，粒子穿出磁场，偏转角 $\\varphi$ 满足 $\\sin\\varphi = \\frac{d}{r}$。
- 若 $r \\le d$，粒子从入射边界返回。恰好穿出时 $r = d$，最小速度 $v_{\\min} = \\frac{qBd}{m}$，粒子转过四分之一圆周后恰好与另一边界相切。

> **注意。** 先找圆心：入射点速度与边界垂直，所以圆心在入射边界上。`,
);

const stripScene = (a: number, B: string, d: string): Text =>
  t(
    `A uniform field of $${qty(B, "T")}$ fills a strip $${qty(d, "m")}$ wide. Particles with $\\frac{q}{m} = ${a}\\times10^{8}\\ \\mathrm{C/kg}$ enter at right angles to one edge.`,
    `宽为 $${qty(d, "m")}$ 的条形区域内有 $${qty(B, "T")}$ 的匀强磁场。比荷 $\\frac{q}{m} = ${a}\\times10^{8}\\ \\mathrm{C/kg}$ 的粒子垂直一侧边界射入。`,
  );

const stripKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The radius and the angle of deflection", "半径与偏转角"),
  explanation: stripExplanation,
  generate(rng) {
    const [a, B, b, d] = rng.cycle(stripCases);
    const r = n(b).div(n(100).mul(n(a)).mul(n(B)));
    const phi = deg(Math.asin(Number(d) / r.toNumber()));
    return multistep(
      {
        prompt: t(
          `${stripScene(a, B, d).en} One enters at $${b}\\times10^{6}\\ \\mathrm{m/s}$.`,
          `${stripScene(a, B, d)["zh-CN"]}某粒子以 $${b}\\times10^{6}\\ \\mathrm{m/s}$ 的速度射入。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the radius of its path?", "它运动轨迹的半径是多大？"),
            answer: r,
            unit: "m",
            mistakes: [
              {
                value: r.mul(n(2)),
                why: t("$r = \\frac{mv}{qB}$ is the radius, not the diameter.", "$r = \\frac{mv}{qB}$ 是半径，不是直径。"),
              },
            ],
            solution: t(
              `The magnetic force gives the centripetal force, $qvB = \\frac{mv^2}{r}$, so

$$r = \\frac{v}{\\frac{q}{m}B} = \\frac{${b}\\times10^{6}}{${a}\\times10^{8}\\times${B}} ${approx(r)} ${qty(r, "m")}.$$

**Check.** It is more than the width $${d}\\ \\mathrm{m}$, so the particle gets across. ✓`,
              `洛伦兹力提供向心力，$qvB = \\frac{mv^2}{r}$，所以

$$r = \\frac{v}{\\frac{q}{m}B} = \\frac{${b}\\times10^{6}}{${a}\\times10^{8}\\times${B}} ${approx(r)} ${qty(r, "m")}.$$

**检验。** 它大于区域宽度 $${d}\\ \\mathrm{m}$，所以粒子能穿出。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("Through what angle is it turned as it crosses?", "它穿过磁场时速度方向偏转了多大角度？"),
            answer: phi,
            unit: "°",
            mistakes: [
              {
                value: sci(90 - phi.toNumber()),
                why: t(
                  "The angle turned equals the angle at the centre: $\\sin\\varphi = \\frac{d}{r}$.",
                  "偏转角等于圆心角：$\\sin\\varphi = \\frac{d}{r}$。",
                ),
              },
            ],
            solution: t(
              `The centre lies on the entry edge. The arc reaches the far edge, a distance $d$ from it, where the radius has turned through $\\varphi$ with $r\\sin\\varphi = d$. The velocity turns through the same angle:

$$\\varphi = \\arcsin\\frac{${d}}{${show(r)}} ${approx(phi)} ${qty(phi, "°")}.$$

**Check.** A faster particle has a larger radius and is turned less. ✓`,
              `圆心在入射边界上。轨迹到达距入射边界 $d$ 的另一边界时，半径转过 $\\varphi$，满足 $r\\sin\\varphi = d$。速度方向转过同样的角度：

$$\\varphi = \\arcsin\\frac{${d}}{${show(r)}} ${approx(phi)} ${qty(phi, "°")}.$$

**检验。** 粒子越快，半径越大，偏转越小。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const stripHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The least speed that crosses, and its time in the field", "恰好穿出的最小速度与在磁场中的时间"),
  explanation: stripExplanation,
  generate(rng) {
    const [a, B, , d] = rng.cycle(stripCases);
    const qm = n(a).mul(n(100000000));
    const vmin = qm.mul(n(B)).mul(n(d));
    const tq = sci((Math.PI / (2 * qm.toNumber() * Number(B))) * 1e6);
    return multistep({ prompt: stripScene(a, B, d) }, [
      part(
        quantityProblem({
          prompt: t("What is the least speed with which a particle can get across?", "粒子能穿出磁场的最小速度是多大？"),
          answer: vmin,
          unit: "m/s",
          mistakes: [
            {
              value: vmin.div(n(2)),
              why: t("At the least speed the radius equals the whole width, $r = d$.", "最小速度对应半径等于整个宽度，$r = d$。"),
            },
          ],
          solution: t(
            `The path just grazes the far edge when $r = d$. From $r = \\frac{mv}{qB}$,

$$v_{\\min} = \\frac{q}{m}Bd = ${a}\\times10^{8}\\times${B}\\times${d} ${approx(vmin)} ${qty(vmin, "m/s")}.$$

**Check.** Any slower, and the circle turns back before the far edge. ✓`,
            `轨迹恰好与另一边界相切时 $r = d$。由 $r = \\frac{mv}{qB}$，

$$v_{\\min} = \\frac{q}{m}Bd = ${a}\\times10^{8}\\times${B}\\times${d} ${approx(vmin)} ${qty(vmin, "m/s")}.$$

**检验。** 速度再小，圆周在到达另一边界前就折回了。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "How long is a particle with that speed in the field before it reaches the far edge?",
            "以该速度射入的粒子在磁场中运动多长时间到达另一边界？",
          ),
          answer: tq,
          unit: "µs",
          mistakes: [
            { value: tq.mul(n(2)), why: t("It turns through a quarter circle, not a half.", "它转过四分之一圆周，不是半个圆周。") },
          ],
          solution: t(
            `The period is $T = \\frac{2\\pi m}{qB}$, whatever the speed. Grazing the far edge takes a quarter circle:

$$t = \\frac{T}{4} = \\frac{\\pi}{2\\frac{q}{m}B} = \\frac{\\pi}{2\\times${a}\\times10^{8}\\times${B}}\\ \\mathrm{s} ${approx(tq)} ${qty(tq, "µs")}.$$

**Check.** The arc length $\\frac{\\pi d}{2}$ divided by $v_{\\min}$ gives the same time. ✓`,
            `周期 $T = \\frac{2\\pi m}{qB}$，与速度无关。恰好与另一边界相切时转过四分之一圆周：

$$t = \\frac{T}{4} = \\frac{\\pi}{2\\frac{q}{m}B} = \\frac{\\pi}{2\\times${a}\\times10^{8}\\times${B}}\\ \\mathrm{s} ${approx(tq)} ${qty(tq, "µs")}.$$

**检验。** 用弧长 $\\frac{\\pi d}{2}$ 除以 $v_{\\min}$ 得到同样的时间。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoParticleCrossingAFieldStrip asks a charged particle entering a strip of magnetic field: radius, deflection, least speed and time. */
export const gaokaoParticleCrossingAFieldStrip = examTopic(
  "gaokao-particle-crossing-a-field-strip",
  t("Gaokao: A Particle Crossing a Strip of Field", "高考：粒子穿过条形磁场区域"),
  t(
    "Exam questions on a charged particle entering a strip of magnetic field at right angles: the radius, the angle turned, the least speed that crosses and its time in the field.",
    "带电粒子垂直射入条形磁场区域的高考题：轨迹半径、偏转角、恰好穿出的最小速度和在磁场中的时间。",
  ),
  "electricity-and-magnetism",
  ["circular-motion-in-a-magnetic-field"],
  [],
  t(
    "Find the centre, draw the radius, and read the geometry: the papers ask crossing and turning back.",
    "定圆心、画半径、找几何关系：高考考查穿出与返回的临界情形。",
  ),
  [stripKp, stripHarderKp],
);

// The effective value of a current

const squareCases = [
  [4, 1, 3, 1, 10],
  [6, 2, 3, 1, 5],
  [2, 1, 4, 1, 20],
  [5, 3, 1, 1, 8],
  [3, 2, 6, 1, 10],
  [8, 1, 4, 3, 2],
  [1, 1, 3, 3, 50],
  [4, 3, 2, 1, 6],
  [10, 1, 5, 4, 4],
  [6, 1, 2, 2, 12],
  [3, 1, 1, 2, 30],
  [5, 1, 2, 4, 10],
] as const;

const effExplanation = t(
  `The **effective value** of an alternating current is the steady current that would heat the same resistor at the same rate. Over one period $T$,

$$I^2RT = \\sum I_k^2Rt_k, \\qquad I = \\sqrt{\\frac{\\sum I_k^2t_k}{T}}.$$

For a sine wave of peak $I_m$, $I = \\frac{I_m}{\\sqrt 2}$. A half-wave current, on for one half of each cycle and off for the other, keeps half of the heat: $I^2RT = \\frac{I_m^2}{2}R\\frac{T}{2}$, so $I = \\frac{I_m}{2}$.

> **Watch out.** Average the squares, not the currents: the effective value is not the average of the sizes.`,
  `交变电流的**有效值**是让同一电阻在相同时间内产生相同热量的恒定电流。在一个周期 $T$ 内

$$I^2RT = \\sum I_k^2Rt_k, \\qquad I = \\sqrt{\\frac{\\sum I_k^2t_k}{T}}.$$

峰值为 $I_m$ 的正弦式电流 $I = \\frac{I_m}{\\sqrt 2}$。半波电流每个周期只有半个周期有电流，热量减半：$I^2RT = \\frac{I_m^2}{2}R\\frac{T}{2}$，所以 $I = \\frac{I_m}{2}$。

> **注意。** 要对平方求平均，而不是对电流求平均：有效值不是电流大小的平均值。`,
);

const effKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("A square-wave current", "方波电流"),
  explanation: effExplanation,
  generate(rng) {
    const [I1, t1, I2, t2, R] = rng.cycle(squareCases);
    const T = t1 + t2;
    const I = sci(Math.sqrt((I1 * I1 * t1 + I2 * I2 * t2) / T));
    const avg = n(I1 * t1 + I2 * t2).div(n(T));
    const P = n(I1 * I1 * t1 + I2 * I2 * t2)
      .div(n(T))
      .mul(n(R));
    return multistep(
      {
        prompt: t(
          `A current flows one way at $${qty(I1, "A")}$ for $${qty(t1, "ms")}$, then the other way at $${qty(I2, "A")}$ for $${qty(t2, "ms")}$, over and over. It passes through a $${qty(R, "Ω")}$ resistor.`,
          `某电流先以 $${qty(I1, "A")}$ 沿一个方向流动 $${qty(t1, "ms")}$，再以 $${qty(I2, "A")}$ 沿相反方向流动 $${qty(t2, "ms")}$，如此往复，通过 $${qty(R, "Ω")}$ 的电阻。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is its effective value?", "该电流的有效值是多大？"),
            answer: I,
            unit: "A",
            mistakes: [
              { value: avg, why: t("Average the squares over a period, then take the root.", "要对一个周期内的平方求平均，再开方。") },
            ],
            solution: t(
              `Over one period of $${T}\\ \\mathrm{ms}$ the heat is the same whichever way the current flows. Matching it with a steady current $I$:

$$I^2RT = I_1^2Rt_1 + I_2^2Rt_2, \\qquad I = \\sqrt{\\frac{${I1}^2\\times${t1} + ${I2}^2\\times${t2}}{${T}}} ${approx(I)} ${qty(I, "A")}.$$

**Check.** It lies between $${Math.min(I1, I2)}\\ \\mathrm{A}$ and $${Math.max(I1, I2)}\\ \\mathrm{A}$, nearer the larger. ✓`,
              `在一个周期 $${T}\\ \\mathrm{ms}$ 内，电流无论沿哪个方向，产生的热量都一样。设恒定电流 $I$ 产生相同热量：

$$I^2RT = I_1^2Rt_1 + I_2^2Rt_2, \\qquad I = \\sqrt{\\frac{${I1}^2\\times${t1} + ${I2}^2\\times${t2}}{${T}}} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 它介于 $${Math.min(I1, I2)}\\ \\mathrm{A}$ 与 $${Math.max(I1, I2)}\\ \\mathrm{A}$ 之间，偏向较大的一个。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the average power in the resistor?", "电阻消耗的平均功率是多大？"),
            answer: P,
            unit: "W",
            mistakes: [
              {
                value: avg.pow(2).mul(n(R)),
                why: t(
                  "Use the effective value: $P = I^2R$ with the root-mean-square current.",
                  "要用有效值：$P = I^2R$ 中的 $I$ 是有效值。",
                ),
              },
            ],
            solution: t(
              `The effective value is defined so that $P = I^2R$:

$$P = I^2R = ${show(I.pow(2))}\\times${R} ${approx(P)} ${qty(P, "W")}.$$

**Check.** The same from the two parts: $\\frac{${I1 * I1}\\times${R}\\times${t1} + ${I2 * I2}\\times${R}\\times${t2}}{${T}} = ${show(P)}\\ \\mathrm{W}$. ✓`,
              `有效值的定义就保证了 $P = I^2R$：

$$P = I^2R = ${show(I.pow(2))}\\times${R} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 分两段算也一样：$\\frac{${I1 * I1}\\times${R}\\times${t1} + ${I2 * I2}\\times${R}\\times${t2}}{${T}} = ${show(P)}\\ \\mathrm{W}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const effHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A half-wave current", "半波电流"),
  explanation: effExplanation,
  generate(rng) {
    const [I1, , , , R] = rng.cycle(squareCases);
    const Im = I1 * 2;
    const I = n(Im).div(n(2));
    const P = I.pow(2).mul(n(R));
    return multistep(
      {
        prompt: t(
          `A diode lets through only one half of each cycle of a sinusoidal current of peak $${qty(Im, "A")}$, which then passes through a $${qty(R, "Ω")}$ resistor.`,
          `二极管只让峰值为 $${qty(Im, "A")}$ 的正弦式电流每个周期的半个周期通过，该电流通过 $${qty(R, "Ω")}$ 的电阻。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the effective value of the current through the resistor?", "通过电阻的电流的有效值是多大？"),
            answer: I,
            unit: "A",
            mistakes: [
              {
                value: sci(Im / Math.SQRT2),
                why: t(
                  "Half of each cycle is missing, so half of the heat: $I = \\frac{I_m}{2}$.",
                  "每个周期少了一半，热量也少一半：$I = \\frac{I_m}{2}$。",
                ),
              },
            ],
            solution: t(
              `In the half that flows, the heat is that of a full sine wave for $\\frac{T}{2}$: $\\left(\\frac{I_m}{\\sqrt 2}\\right)^2R\\frac{T}{2}$. Matching it over the whole period,

$$I^2RT = \\frac{I_m^2}{2}R\\frac{T}{2}, \\qquad I = \\frac{I_m}{2} = \\frac{${Im}}{2} ${approx(I)} ${qty(I, "A")}.$$

**Check.** It is less than the full wave's $\\frac{I_m}{\\sqrt 2} = ${show(sci(Im / Math.SQRT2))}\\ \\mathrm{A}$. ✓`,
              `有电流的半个周期内，热量与完整正弦电流 $\\frac{T}{2}$ 内的相同：$\\left(\\frac{I_m}{\\sqrt 2}\\right)^2R\\frac{T}{2}$。在整个周期内等效：

$$I^2RT = \\frac{I_m^2}{2}R\\frac{T}{2}, \\qquad I = \\frac{I_m}{2} = \\frac{${Im}}{2} ${approx(I)} ${qty(I, "A")}.$$

**检验。** 它小于完整正弦电流的 $\\frac{I_m}{\\sqrt 2} = ${show(sci(Im / Math.SQRT2))}\\ \\mathrm{A}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the average power in the resistor?", "电阻消耗的平均功率是多大？"),
            answer: P,
            unit: "W",
            mistakes: [
              {
                value: n(Im * Im)
                  .mul(n(R))
                  .div(n(2)),
                why: t("That is the full wave's power; the half-wave gives half of it.", "那是完整正弦电流的功率；半波电流只有它的一半。"),
              },
            ],
            solution: t(
              `With the effective value,

$$P = I^2R = ${show(I)}^2\\times${R} ${approx(P)} ${qty(P, "W")}.$$

**Check.** It is half of the full wave's $\\frac{I_m^2R}{2} = ${show(
                n(Im * Im)
                  .mul(n(R))
                  .div(n(2)),
              )}\\ \\mathrm{W}$. ✓`,
              `用有效值计算：

$$P = I^2R = ${show(I)}^2\\times${R} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 它是完整正弦电流功率 $\\frac{I_m^2R}{2} = ${show(
                n(Im * Im)
                  .mul(n(R))
                  .div(n(2)),
              )}\\ \\mathrm{W}$ 的一半。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoEffectiveValueOfACurrent asks the effective value and power of square-wave and half-wave currents, from equal heating. */
export const gaokaoEffectiveValueOfACurrent = examTopic(
  "gaokao-effective-value-of-a-current",
  t("Gaokao: The Effective Value of a Current", "高考：交变电流的有效值"),
  t(
    "Exam questions on effective values from equal heating: a square-wave current, a half-wave current, and the average power in a resistor.",
    "由热效应求有效值的高考题：方波电流、半波电流以及电阻的平均功率。",
  ),
  "electricity-and-magnetism",
  ["describing-alternating-current"],
  [],
  t(
    "Equal heat in equal time defines the effective value: the papers ask it of currents that are not sine waves.",
    "相同时间内产生相同热量定义了有效值：高考考查非正弦电流的有效值。",
  ),
  [effKp, effHarderKp],
);

// The field of two point charges

const fieldCases = [
  [1, 3, 30],
  [2, 1, 30],
  [4, 2, 60],
  [1, 2, 20],
  [3, 1, 60],
  [2, 2, 30],
  [5, 3, 30],
  [1, 4, 60],
  [4, 1, 20],
  [3, 2, 30],
  [2, 5, 60],
  [6, 2, 20],
] as const;

const fieldExplanation = t(
  `The field of a point charge $Q$ at distance $r$ is $E = \\frac{kQ}{r^2}$, pointing away from a positive charge and towards a negative one, with $k = 9.0\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}$. The field of several charges is the **vector sum** of their fields.

- At the midpoint of two charges a distance $L$ apart, both are $\\frac{L}{2}$ away: like charges' fields oppose, unlike charges' fields add.
- At the third corner of an equilateral triangle, the two fields are at $60^\\circ$ for like charges and $120^\\circ$ for unlike ones.

> **Watch out.** Add the fields as vectors: draw each one's direction before adding sizes.`,
  `点电荷 $Q$ 在距离 $r$ 处的场强 $E = \\frac{kQ}{r^2}$，正电荷的场强背离它，负电荷的场强指向它，$k = 9.0\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}$。几个点电荷的电场是各自电场的**矢量和**。

- 在相距 $L$ 的两个点电荷连线的中点，两者距离都为 $\\frac{L}{2}$：同种电荷的场强方向相反，异种电荷的场强方向相同。
- 在等边三角形的第三个顶点，同种电荷的两个场强夹角为 $60^\\circ$，异种电荷为 $120^\\circ$。

> **注意。** 场强要按矢量相加：先画出各自的方向，再求合场强的大小。`,
);

const fieldKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The field at the midpoint", "连线中点的场强"),
  explanation: fieldExplanation,
  generate(rng) {
    const [Q1, Q2, L] = rng.cycle(fieldCases);
    const half = n(L).div(n(200));
    const unit = n(9000).div(half.pow(2));
    const E = unit.mul(n(Q1 + Q2));
    const F = E.mul(n(2)).div(n(1000000));
    return multistep(
      {
        prompt: t(
          `Charges $+${qty(Q1, "µC")}$ and $-${qty(Q2, "µC")}$ are $${qty(L, "cm")}$ apart. Take $k = 9.0\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}$.`,
          `点电荷 $+${qty(Q1, "µC")}$ 和 $-${qty(Q2, "µC")}$ 相距 $${qty(L, "cm")}$。取 $k = 9.0\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the field strength at the midpoint between them?", "两者连线中点的场强是多大？"),
            answer: E,
            unit: "N/C",
            mistakes: [
              {
                value: unit.mul(n(Math.abs(Q1 - Q2))),
                why: t(
                  "Unlike charges: both fields at the midpoint point towards the negative charge, and add.",
                  "异种电荷：中点处两个场强都指向负电荷，应相加。",
                ),
              },
            ],
            solution: t(
              `Each charge is $\\frac{L}{2} = ${show(half)}\\ \\mathrm{m}$ away. The positive one's field points away from it, towards the negative one; the negative one's field points towards it too. So they add:

$$E = \\frac{k(Q_1 + Q_2)}{(L/2)^2} = \\frac{9.0\\times10^9\\times${Q1 + Q2}\\times10^{-6}}{${show(half)}^2} ${approx(E)} ${qty(E, "N/C")}.$$

**Check.** It points from the positive charge towards the negative one, as the field lines run. ✓`,
              `两个电荷到中点的距离都为 $\\frac{L}{2} = ${show(half)}\\ \\mathrm{m}$。正电荷的场强背离它、指向负电荷；负电荷的场强也指向它自己。所以两者相加：

$$E = \\frac{k(Q_1 + Q_2)}{(L/2)^2} = \\frac{9.0\\times10^9\\times${Q1 + Q2}\\times10^{-6}}{${show(half)}^2} ${approx(E)} ${qty(E, "N/C")}.$$

**检验。** 方向由正电荷指向负电荷，与电场线的走向一致。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What force acts on a $+2\\ \\mathrm{\\mu C}$ charge placed there?",
              "在该处放一个 $+2\\ \\mathrm{\\mu C}$ 的点电荷，它受到的电场力是多大？",
            ),
            answer: F,
            unit: "N",
            mistakes: [{ value: E.mul(n(2)), why: t("Change microcoulombs to coulombs.", "微库要换算成库。") }],
            solution: t(
              `The force on a charge $q$ in a field $E$ is $F = qE$:

$$F = 2\\times10^{-6}\\times${show(E)} ${approx(F)} ${qty(F, "N")}.$$

**Check.** The same from Coulomb's law, adding the two forces, which both point towards the negative charge. ✓`,
              `电荷 $q$ 在场强为 $E$ 处受力 $F = qE$：

$$F = 2\\times10^{-6}\\times${show(E)} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 用库仑定律分别求两个力再相加，结果相同，两个力都指向负电荷。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const fieldHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The field at the corner of a triangle", "三角形顶点处的场强"),
  explanation: fieldExplanation,
  generate(rng) {
    const [Q, , L] = rng.cycle(fieldCases);
    const Lm = n(L).div(n(100));
    const one = n(9000).mul(n(Q)).div(Lm.pow(2));
    const like = sci(one.toNumber() * Math.sqrt(3));
    return multistep(
      {
        prompt: t(
          `Two charges sit at corners A and B of an equilateral triangle of side $${qty(L, "cm")}$. Take $k = 9.0\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}$.`,
          `两个点电荷分别位于边长为 $${qty(L, "cm")}$ 的等边三角形的顶点 A、B。取 $k = 9.0\\times10^9\\ \\mathrm{N\\cdot m^2/C^2}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `Both are $+${qty(Q, "µC")}$. What is the field strength at the third corner C?`,
              `两个电荷都是 $+${qty(Q, "µC")}$。第三个顶点 C 处的场强是多大？`,
            ),
            answer: like,
            unit: "N/C",
            mistakes: [
              {
                value: one.mul(n(2)),
                why: t(
                  "The two fields are at $60^\\circ$, not in line: add them as vectors.",
                  "两个场强夹角为 $60^\\circ$，不在一条直线上：要按矢量相加。",
                ),
              },
            ],
            solution: t(
              `Each charge gives $E_1 = \\frac{kQ}{L^2} = \\frac{9.0\\times10^9\\times${Q}\\times10^{-6}}{${show(Lm)}^2} = ${show(one)}\\ \\mathrm{N/C}$ at C, pointing away from it. The two directions are $60^\\circ$ apart, so their sum lies along the triangle's axis:

$$E = 2E_1\\cos 30^\\circ = \\sqrt 3E_1 ${approx(like)} ${qty(like, "N/C")}.$$

**Check.** It is more than one field and less than twice it. ✓`,
              `每个电荷在 C 处产生 $E_1 = \\frac{kQ}{L^2} = \\frac{9.0\\times10^9\\times${Q}\\times10^{-6}}{${show(Lm)}^2} = ${show(one)}\\ \\mathrm{N/C}$ 的场强，方向背离该电荷。两个方向夹角为 $60^\\circ$，合场强沿三角形的对称轴：

$$E = 2E_1\\cos 30^\\circ = \\sqrt 3E_1 ${approx(like)} ${qty(like, "N/C")}.$$

**检验。** 它大于一个场强，小于两倍。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `The charge at B is changed to $-${qty(Q, "µC")}$. What is the field strength at C now?`,
              `把 B 处的电荷换成 $-${qty(Q, "µC")}$，此时 C 处的场强是多大？`,
            ),
            answer: one,
            unit: "N/C",
            mistakes: [
              {
                value: like,
                why: t(
                  "Now the two fields are at $120^\\circ$: two equal vectors at $120^\\circ$ add to one of the same size.",
                  "现在两个场强夹角为 $120^\\circ$：两个等大的矢量夹角 $120^\\circ$ 时，合矢量与它们一样大。",
                ),
              },
            ],
            solution: t(
              `A's field at C still points away from A; B's now points towards B. The angle between them is $120^\\circ$, and two equal vectors at $120^\\circ$ add to one of the same size, parallel to AB:

$$E = E_1 = \\frac{kQ}{L^2} ${approx(one)} ${qty(one, "N/C")}.$$

**Check.** It points from the positive charge's side to the negative's, parallel to AB, as the field lines of a pair of unlike charges do there. ✓`,
              `A 在 C 处的场强仍背离 A；B 的场强现在指向 B。两者夹角为 $120^\\circ$，两个等大的矢量夹角 $120^\\circ$ 时合矢量与它们等大，方向平行于 AB：

$$E = E_1 = \\frac{kQ}{L^2} ${approx(one)} ${qty(one, "N/C")}.$$

**检验。** 方向平行于 AB，由正电荷一侧指向负电荷一侧，与异种电荷电场线在该处的走向一致。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoFieldOfTwoPointCharges asks the field of two point charges at a midpoint and at the corner of an equilateral triangle. */
export const gaokaoFieldOfTwoPointCharges = examTopic(
  "gaokao-field-of-two-point-charges",
  t("Gaokao: The Field of Two Point Charges", "高考：两个点电荷的电场叠加"),
  t(
    "Exam questions on adding the fields of two point charges: at the midpoint of unlike charges, and at the corner of an equilateral triangle with like and unlike charges.",
    "两个点电荷电场叠加的高考题：异种电荷连线中点的场强，以及等边三角形顶点处同种、异种电荷的合场强。",
  ),
  "electricity-and-magnetism",
  ["electric-field-strength"],
  [],
  t("Fields add as vectors: the papers ask where they reinforce and where they cancel.", "场强按矢量叠加：高考考查哪里加强、哪里抵消。"),
  [fieldKp, fieldHarderKp],
);

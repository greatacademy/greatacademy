import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: exam topics of thermal physics, optics and modern physics, calculations in parts in the style of the papers.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

const rad = (deg: number): number => (deg * Math.PI) / 180;
const deg = (r: number): number => (r * 180) / Math.PI;

// Gas in a cylinder

const cylinderCases = [
  [5, 50],
  [10, 50],
  [2, 20],
  [4, 20],
  [1, 20],
  [10, 100],
  [5, 25],
  [3, 30],
  [6, 30],
  [8, 40],
  [4, 40],
  [12, 60],
] as const;
const p0 = n("1e5");
const g = n(10);

const cylinderScene = (m: number, S: number, h: number, t1: number): Text =>
  t(
    `A vertical cylinder, open at the top, stands on the ground. A smooth piston of mass $${qty(m, "kg")}$ and cross-section $S = ${qty(S, "cm^2")}$ traps a column of gas $${qty(h, "cm")}$ high at $${qty(t1, "°C")}$. The atmospheric pressure is $p_0 = ${qty("1.0e5", "Pa")}$; take $g = ${qty(10, "m/s^2")}$. The cylinder does not leak.`,
    `竖直放置、开口向上的气缸静止在地面上，质量为 $${qty(m, "kg")}$、横截面积 $S = ${qty(S, "cm^2")}$ 的光滑活塞封闭着高 $${qty(h, "cm")}$、温度为 $${qty(t1, "°C")}$ 的气柱。大气压强 $p_0 = ${qty("1.0e5", "Pa")}$，取 $g = ${qty(10, "m/s^2")}$，气缸不漏气。`,
  );

const cylinderExplanation = t(
  `A gas question has two halves: find the **pressure** from the forces on a piston or a mercury column, then apply a **gas law** between two states.

- On a piston at rest, $pS = p_0S + mg$ when the gas is below it, and $pS + mg = p_0S$ when the cylinder is turned upside down.
- At constant temperature $p_1V_1 = p_2V_2$; at constant pressure $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$; in general $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$. With a uniform cylinder the volume is $S$ times the height, so heights can stand for volumes.

> **Watch out.** Temperatures in the gas laws are **kelvin**: $T = t + 273\\ \\mathrm{K}$, so $27\\ ^\\circ\\mathrm{C}$ is $300\\ \\mathrm{K}$.`,
  `气体计算题分两步：先由活塞或水银柱的受力求**压强**，再在两个状态间用**气体实验定律**。

- 活塞静止时，气体在活塞下方有 $pS = p_0S + mg$；气缸倒置时 $pS + mg = p_0S$。
- 等温时 $p_1V_1 = p_2V_2$；等压时 $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$；一般地 $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$。气缸粗细均匀时，体积等于 $S$ 乘以高度，可以用高度代替体积。

> **注意。** 气体定律中的温度用**热力学温度**：$T = t + 273\\ \\mathrm{K}$，$27\\ ^\\circ\\mathrm{C}$ 即 $300\\ \\mathrm{K}$。`,
);

const pressureUnder = (m: number, S: number) => {
  const p = p0.add(
    n(m)
      .mul(g)
      .div(n(S).div(n(10000))),
  );
  return {
    p,
    problem: quantityProblem({
      prompt: t("What is the pressure of the trapped gas?", "封闭气体的压强是多少？"),
      answer: p,
      unit: "Pa",
      mistakes: [
        { value: p0, why: t("The piston's weight presses on the gas too.", "活塞的重力也压在气体上。") },
        {
          value: p0.add(n(m).mul(g).div(n(S))),
          why: t(
            "Change the area into square metres: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.",
            "面积要换算成平方米：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。",
          ),
        },
      ],
      solution: t(
        `The piston is in equilibrium under the gas pushing up, and the air and its weight pushing down: $pS = p_0S + mg$.

$$p = p_0 + \\frac{mg}{S} = ${show(p0)} + \\frac{${m}\\times10}{${S}\\times10^{-4}} ${approx(p)} ${qty(p, "Pa")}.$$

**Check.** $(p - p_0)S = ${show(p.sub(p0))}\\times${show(n(S).div(n(10000)))} ${approx(n(m * 10))} ${m * 10}\\ \\mathrm{N}$, the piston's weight. ✓`,
        `活塞受气体向上的压力、大气向下的压力和重力而平衡：$pS = p_0S + mg$。

$$p = p_0 + \\frac{mg}{S} = ${show(p0)} + \\frac{${m}\\times10}{${S}\\times10^{-4}} ${approx(p)} ${qty(p, "Pa")}.$$

**检验。** $(p - p_0)S = ${show(p.sub(p0))}\\times${show(n(S).div(n(10000)))} ${approx(n(m * 10))} ${m * 10}\\ \\mathrm{N}$，正是活塞的重力。✓`,
      ),
    }),
  };
};

const cylinderKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Pressure under a piston, then heating at constant pressure", "活塞下气体的压强与等压加热"),
  explanation: cylinderExplanation,
  generate(rng) {
    const [m, S] = rng.cycle(cylinderCases);
    const h = rng.pick([20, 24, 30, 40]);
    const t2 = rng.pick([57, 87, 127, 177]);
    const h2 = n(h)
      .mul(n(t2 + 273))
      .div(n(300));
    return multistep({ prompt: cylinderScene(m, S, h, 27) }, [
      part(pressureUnder(m, S).problem),
      part(
        quantityProblem({
          prompt: t(
            `The gas is slowly heated to $${qty(t2, "°C")}$. How high is the gas column then?`,
            `缓慢加热气体到 $${qty(t2, "°C")}$，这时气柱高多少？`,
          ),
          answer: h2,
          unit: "cm",
          mistakes: [
            {
              value: n(h * t2).div(n(27)),
              why: t(
                "Use kelvin: $27\\ ^\\circ\\mathrm{C} = 300\\ \\mathrm{K}$.",
                "要用热力学温度：$27\\ ^\\circ\\mathrm{C} = 300\\ \\mathrm{K}$。",
              ),
            },
          ],
          solution: t(
            `The piston's weight and the air do not change, so the pressure stays the same: the heating is isobaric, $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$, and with a uniform cylinder heights stand for volumes. $T_1 = 300\\ \\mathrm{K}$ and $T_2 = ${t2 + 273}\\ \\mathrm{K}$:

$$h_2 = h_1\\frac{T_2}{T_1} = ${h}\\times\\frac{${t2 + 273}}{300} ${approx(h2)} ${qty(h2, "cm")}.$$

**Check.** $\\frac{${show(h2)}}{${t2 + 273}} ${approx(n(h).div(n(300)))} ${show(n(h).div(n(300)))} = \\frac{${h}}{300}$. ✓`,
            `活塞重力和大气压不变，所以气体压强不变，是等压过程，$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$；气缸粗细均匀，可用高度代替体积。$T_1 = 300\\ \\mathrm{K}$，$T_2 = ${t2 + 273}\\ \\mathrm{K}$：

$$h_2 = h_1\\frac{T_2}{T_1} = ${h}\\times\\frac{${t2 + 273}}{300} ${approx(h2)} ${qty(h2, "cm")}.$$

**检验。** $\\frac{${show(h2)}}{${t2 + 273}} ${approx(n(h).div(n(300)))} ${show(n(h).div(n(300)))} = \\frac{${h}}{300}$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const cylinderHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Turning the cylinder upside down", "把气缸倒置"),
  explanation: cylinderExplanation,
  generate(rng) {
    const [m, S] = rng.cycle(cylinderCases);
    const h = rng.pick([20, 24, 30, 40]);
    const { p } = pressureUnder(m, S);
    const extra = n(m)
      .mul(g)
      .div(n(S).div(n(10000)));
    const p2 = p0.sub(extra);
    const h2 = n(h).mul(p).div(p2);
    return multistep(
      {
        prompt: t(
          `${cylinderScene(m, S, h, 27).en} The cylinder is then slowly turned upside down, its temperature unchanged, and the piston stays inside it.`,
          `${cylinderScene(m, S, h, 27)["zh-CN"]}然后把气缸缓慢倒置，温度不变，活塞没有脱出气缸。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the pressure of the gas after the cylinder is turned over?", "气缸倒置后气体的压强是多少？"),
            answer: p2,
            unit: "Pa",
            mistakes: [
              {
                value: p,
                why: t(
                  "Upside down, the piston hangs below the gas: its weight now pulls away from the gas.",
                  "倒置后活塞在气体下方，它的重力使气体压强减小。",
                ),
              },
            ],
            solution: t(
              `Now the gas pushes the piston down and the air pushes it up: $pS + mg = p_0S$.

$$p_2 = p_0 - \\frac{mg}{S} = ${show(p0)} - ${show(extra)} ${approx(p2)} ${qty(p2, "Pa")}.$$

**Check.** $(p_0 - p_2)S = ${show(extra)}\\times${show(n(S).div(n(10000)))} ${approx(n(m * 10))} ${m * 10}\\ \\mathrm{N}$, the piston's weight. ✓`,
              `这时气体向下压活塞，大气向上托活塞：$pS + mg = p_0S$。

$$p_2 = p_0 - \\frac{mg}{S} = ${show(p0)} - ${show(extra)} ${approx(p2)} ${qty(p2, "Pa")}.$$

**检验。** $(p_0 - p_2)S = ${show(extra)}\\times${show(n(S).div(n(10000)))} ${approx(n(m * 10))} ${m * 10}\\ \\mathrm{N}$，正是活塞的重力。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long is the gas column then?", "这时气柱长多少？"),
            answer: h2,
            unit: "cm",
            mistakes: [
              {
                value: n(h).mul(p2).div(p),
                why: t("Lower pressure means a larger volume: $p_1h_1 = p_2h_2$.", "压强减小、体积增大：$p_1h_1 = p_2h_2$。"),
              },
            ],
            solution: t(
              `Before, $p_1 = p_0 + \\frac{mg}{S} = ${show(p)}\\ \\mathrm{Pa}$. The temperature is unchanged, so $p_1h_1S = p_2h_2S$:

$$h_2 = \\frac{p_1h_1}{p_2} = \\frac{${show(p)}\\times${h}}{${show(p2)}} ${approx(h2)} ${qty(h2, "cm")}.$$

**Check.** $${show(p2)}\\times${show(h2)} ${approx(p.mul(n(h)))} ${show(p.mul(n(h)))} = p_1h_1$. ✓`,
              `倒置前 $p_1 = p_0 + \\frac{mg}{S} = ${show(p)}\\ \\mathrm{Pa}$。温度不变，$p_1h_1S = p_2h_2S$：

$$h_2 = \\frac{p_1h_1}{p_2} = \\frac{${show(p)}\\times${h}}{${show(p2)}} ${approx(h2)} ${qty(h2, "cm")}.$$

**检验。** $${show(p2)}\\times${show(h2)} ${approx(p.mul(n(h)))} ${show(p.mul(n(h)))} = p_1h_1$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoGasInACylinder asks gas under a piston: its pressure, heating at constant pressure and turning the cylinder over. */
export const gaokaoGasInACylinder = examTopic(
  "gaokao-gas-in-a-cylinder",
  t("Gaokao: Gas in a Cylinder", "高考：气缸活塞模型"),
  t(
    "Exam questions on gas trapped by a piston: its pressure from the forces, the column after heating at constant pressure and after turning the cylinder over.",
    "气缸活塞模型的高考题：由受力求压强，等压加热后的气柱高度，以及气缸倒置后的压强和气柱长度。",
  ),
  "thermal",
  ["gas-columns-and-pistons"],
  ["charles-and-gay-lussacs-laws", "boyles-law"],
  t(
    "The gas question of the papers joins mechanics to the gas laws: forces on the piston give the pressure, and a gas law takes it from one state to the next.",
    "高考的气体题把力学和气体实验定律结合起来：由活塞受力求压强，再用气体定律从一个状态求到另一个状态。",
  ),
  [cylinderKp, cylinderHarderKp],
);

// Mercury in a tube

const tubeCases = [
  [15, 30],
  [10, 26],
  [5, 28],
  [25, 20],
  [15, 24],
  [10, 40],
  [20, 33],
  [5, 35],
  [25, 30],
  [15, 36],
  [20, 22],
  [10, 32],
] as const;
const P0 = 75;

const tubeScene = (h: number, L: number): Text =>
  t(
    `A uniform glass tube closed at one end stands upright with its open end up. A column of mercury $${qty(h, "cm")}$ long traps a column of air $${qty(L, "cm")}$ long. The atmospheric pressure is $${P0}\\ \\mathrm{cmHg}$ and the tube is long enough that no mercury spills.`,
    `一端封闭、粗细均匀的玻璃管开口向上竖直放置，管内长 $${qty(h, "cm")}$ 的水银柱封闭着长 $${qty(L, "cm")}$ 的空气柱。大气压强为 $${P0}\\ \\mathrm{cmHg}$，玻璃管足够长，水银不会溢出。`,
  );

const tubeExplanation = t(
  `Pressures in a mercury tube are measured in $\\mathrm{cmHg}$, the pressure of a column of mercury that many centimetres high. The gas under a column $h$ long has $p = p_0 + h$ with the open end up, $p_0$ with the tube horizontal, and $p_0 - h$ with the open end down.

Turned slowly, the temperature stays the same: $p_1L_1 = p_2L_2$, the lengths standing for volumes in a uniform tube. Heated at constant pressure, $\\frac{L_1}{T_1} = \\frac{L_2}{T_2}$.

> **Watch out.** Only the **vertical** height of the mercury adds to or takes from the pressure: lying flat, the column adds nothing.`,
  `水银柱问题中压强常用 $\\mathrm{cmHg}$ 表示，即多少厘米高水银柱产生的压强。长 $h$ 的水银柱下方的气体压强：开口向上时 $p = p_0 + h$，水平时 $p_0$，开口向下时 $p_0 - h$。

缓慢转动时温度不变：$p_1L_1 = p_2L_2$，粗细均匀时长度代表体积。等压加热时 $\\frac{L_1}{T_1} = \\frac{L_2}{T_2}$。

> **注意。** 只有水银柱的**竖直**高度才增加或减少压强：管子水平时，水银柱不产生附加压强。`,
);

const tubeKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Turning a tube from upright to flat and upside down", "把玻璃管转到水平和开口向下"),
  explanation: tubeExplanation,
  generate(rng) {
    const [h, L] = rng.cycle(tubeCases);
    const p1 = P0 + h;
    const Lh = n(L * p1).div(n(P0));
    const Ld = n(L * p1).div(n(P0 - h));
    return multistep({ prompt: tubeScene(h, L) }, [
      part(
        quantityProblem({
          prompt: t(
            "The tube is slowly turned until it lies flat. How long is the air column then?",
            "把玻璃管缓慢转到水平位置，这时空气柱长多少？",
          ),
          answer: Lh,
          unit: "cm",
          mistakes: [
            {
              value: n(L),
              why: t(
                "Lying flat, the mercury no longer presses on the air: its pressure falls and its volume grows.",
                "水平时水银柱不再压气体：压强减小，体积增大。",
              ),
            },
          ],
          solution: t(
            `Upright, $p_1 = p_0 + h = ${P0} + ${h} = ${p1}\\ \\mathrm{cmHg}$. Flat, $p_2 = p_0 = ${P0}\\ \\mathrm{cmHg}$. The temperature is unchanged:

$$p_1L_1 = p_2L_2 \\;\\Rightarrow\\; L_2 = \\frac{${p1}\\times${L}}{${P0}} ${approx(Lh)} ${qty(Lh, "cm")}.$$

**Check.** $${P0}\\times${show(Lh)} ${approx(n(p1 * L))} ${p1 * L} = p_1L_1$. ✓`,
            `开口向上时 $p_1 = p_0 + h = ${P0} + ${h} = ${p1}\\ \\mathrm{cmHg}$；水平时 $p_2 = p_0 = ${P0}\\ \\mathrm{cmHg}$。温度不变：

$$p_1L_1 = p_2L_2 \\;\\Rightarrow\\; L_2 = \\frac{${p1}\\times${L}}{${P0}} ${approx(Lh)} ${qty(Lh, "cm")}.$$

**检验。** $${P0}\\times${show(Lh)} ${approx(n(p1 * L))} ${p1 * L} = p_1L_1$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "It is then turned on until its open end points down. How long is the air column now?",
            "再继续转到开口向下，这时空气柱长多少？",
          ),
          answer: Ld,
          unit: "cm",
          mistakes: [
            {
              value: n(L * p1).div(n(P0 + h)),
              why: t("Open end down, the mercury hangs from the air: $p = p_0 - h$.", "开口向下时水银柱挂在气体下方：$p = p_0 - h$。"),
            },
          ],
          solution: t(
            `Open end down, the air holds the mercury up against the atmosphere: $p_3 = p_0 - h = ${P0 - h}\\ \\mathrm{cmHg}$. Still at the same temperature:

$$L_3 = \\frac{p_1L_1}{p_3} = \\frac{${p1}\\times${L}}{${P0 - h}} ${approx(Ld)} ${qty(Ld, "cm")}.$$

**Check.** $${P0 - h}\\times${show(Ld)} ${approx(n(p1 * L))} ${p1 * L} = p_1L_1$. ✓`,
            `开口向下时，气体和大气共同托住水银柱：$p_3 = p_0 - h = ${P0 - h}\\ \\mathrm{cmHg}$。温度仍不变：

$$L_3 = \\frac{p_1L_1}{p_3} = \\frac{${p1}\\times${L}}{${P0 - h}} ${approx(Ld)} ${qty(Ld, "cm")}.$$

**检验。** $${P0 - h}\\times${show(Ld)} ${approx(n(p1 * L))} ${p1 * L} = p_1L_1$。✓`,
          ),
        }),
      ),
    ]);
  },
};

const tubeHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heating the air, then adding mercury to restore it", "加热空气后再加水银使其复原"),
  explanation: tubeExplanation,
  generate(rng) {
    const [h, L] = rng.cycle(tubeCases);
    const t2 = rng.pick([57, 87, 127]);
    const p1 = P0 + h;
    const L2 = n(L * (t2 + 273)).div(n(300));
    const p3 = n(p1).mul(L2).div(n(L));
    const added = p3.sub(n(p1));
    return multistep(
      {
        prompt: t(`${tubeScene(h, L).en} The air is at $${qty(27, "°C")}$.`, `${tubeScene(h, L)["zh-CN"]}空气温度为 $${qty(27, "°C")}$。`),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `The air is heated to $${qty(t2, "°C")}$. How long is the air column then?`,
              `把空气加热到 $${qty(t2, "°C")}$，这时空气柱长多少？`,
            ),
            answer: L2,
            unit: "cm",
            mistakes: [
              {
                value: n(L * t2).div(n(27)),
                why: t(
                  "Use kelvin: $27\\ ^\\circ\\mathrm{C} = 300\\ \\mathrm{K}$.",
                  "要用热力学温度：$27\\ ^\\circ\\mathrm{C} = 300\\ \\mathrm{K}$。",
                ),
              },
            ],
            solution: t(
              `The mercury and the air above it do not change, so the pressure stays $${p1}\\ \\mathrm{cmHg}$: an isobaric change, with $T_1 = 300\\ \\mathrm{K}$ and $T_2 = ${t2 + 273}\\ \\mathrm{K}$.

$$L_2 = L_1\\frac{T_2}{T_1} = ${L}\\times\\frac{${t2 + 273}}{300} ${approx(L2)} ${qty(L2, "cm")}.$$

**Check.** $\\frac{${show(L2)}}{${L}} ${approx(n(t2 + 273).div(n(300)))} ${show(n(t2 + 273).div(n(300)))} = \\frac{T_2}{T_1}$. ✓`,
              `水银柱和大气不变，压强保持 $${p1}\\ \\mathrm{cmHg}$，是等压变化，$T_1 = 300\\ \\mathrm{K}$，$T_2 = ${t2 + 273}\\ \\mathrm{K}$。

$$L_2 = L_1\\frac{T_2}{T_1} = ${L}\\times\\frac{${t2 + 273}}{300} ${approx(L2)} ${qty(L2, "cm")}.$$

**检验。** $\\frac{${show(L2)}}{${L}} ${approx(n(t2 + 273).div(n(300)))} ${show(n(t2 + 273).div(n(300)))} = \\frac{T_2}{T_1}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `Keeping it at $${qty(t2, "°C")}$, how many centimetres of mercury must be poured in to bring the air column back to $${qty(L, "cm")}$?`,
              `保持 $${qty(t2, "°C")}$ 不变，需要再注入多长的水银柱才能使空气柱恢复到 $${qty(L, "cm")}$？`,
            ),
            answer: added,
            unit: "cm",
            mistakes: [
              {
                value: p3,
                why: t("That is the new pressure; subtract the pressure there was before.", "那是新的压强；要减去原来的压强。"),
              },
              {
                value: L2.sub(n(L)),
                why: t(
                  "The mercury added raises the pressure; find it from $p_2L_2 = p_3L_1$.",
                  "注入水银增大的是压强；要由 $p_2L_2 = p_3L_1$ 求。",
                ),
              },
            ],
            solution: t(
              `At constant temperature, $p_2L_2 = p_3L_1$ with $p_2 = ${p1}\\ \\mathrm{cmHg}$:

$$p_3 = \\frac{${p1}\\times${show(L2)}}{${L}} ${approx(p3)} ${show(p3)}\\ \\mathrm{cmHg}.$$

The extra pressure comes from the extra mercury, $\\Delta h = p_3 - p_2 ${approx(added)} ${qty(added, "cm")}$.

**Check.** Comparing the start and the end at the same length, $\\frac{p_3}{p_1} = \\frac{T_2}{T_1}$: $\\frac{${show(p3)}}{${p1}} ${approx(n(t2 + 273).div(n(300)))} ${show(n(t2 + 273).div(n(300)))}$. ✓`,
              `温度不变，$p_2L_2 = p_3L_1$，其中 $p_2 = ${p1}\\ \\mathrm{cmHg}$：

$$p_3 = \\frac{${p1}\\times${show(L2)}}{${L}} ${approx(p3)} ${show(p3)}\\ \\mathrm{cmHg}.$$

增加的压强来自注入的水银，$\\Delta h = p_3 - p_2 ${approx(added)} ${qty(added, "cm")}$。

**检验。** 比较初态和末态，长度相同，$\\frac{p_3}{p_1} = \\frac{T_2}{T_1}$：$\\frac{${show(p3)}}{${p1}} ${approx(n(t2 + 273).div(n(300)))} ${show(n(t2 + 273).div(n(300)))}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoMercuryInATube asks air trapped by mercury in a tube: turning it over, heating it and adding mercury. */
export const gaokaoMercuryInATube = examTopic(
  "gaokao-mercury-in-a-tube",
  t("Gaokao: Air Trapped by Mercury", "高考：玻璃管水银柱模型"),
  t(
    "Exam questions on air trapped by a mercury column: its length as the tube is turned, after heating, and the mercury that restores it.",
    "玻璃管水银柱的高考题：转动玻璃管时空气柱的长度、加热后的长度和使其复原需注入的水银。",
  ),
  "thermal",
  ["gas-columns-and-pistons"],
  ["charles-and-gay-lussacs-laws", "boyles-law"],
  t(
    "A mercury column is a piston whose weight is its height: turning the tube changes the pressure, and the air column answers by the gas laws.",
    "水银柱就像一个活塞，它产生的压强由竖直高度决定：转动玻璃管改变压强，空气柱随之按气体定律变化。",
  ),
  [tubeKp, tubeHarderKp],
);

// The first law with a gas

const firstLawCases = [
  [100, 2, 300],
  [50, 4, 450],
  [200, 1, 500],
  [100, 5, 800],
  [40, 5, 360],
  [80, 2, 250],
  [150, 2, 600],
  [60, 5, 500],
  [120, 3, 700],
  [100, 3, 420],
  [250, 2, 900],
  [50, 6, 480],
] as const;

const firstLawExplanation = t(
  `The **first law of thermodynamics** keeps account of a gas's energy: $\\Delta U = Q + W$, with $Q$ the heat it takes in and $W$ the work done **on** it.

- Expanding at constant pressure $p$ by $\\Delta V$, the gas does work $p\\Delta V$, so $W = -p\\Delta V$; with a piston of area $S$ rising $\\Delta h$, $\\Delta V = S\\Delta h$.
- An ideal gas's internal energy depends only on its temperature: heated by the same $\\Delta T$ at constant volume or at constant pressure, it gains the same $\\Delta U$, but at constant pressure it needs $p\\Delta V$ more heat.

> **Watch out.** Mind the signs: work done **by** the gas makes $W$ negative, and heat given **out** makes $Q$ negative.`,
  `**热力学第一定律**记录气体能量的收支：$\\Delta U = Q + W$，$Q$ 是气体吸收的热量，$W$ 是外界对气体做的功。

- 压强 $p$ 不变、体积增大 $\\Delta V$ 时，气体对外做功 $p\\Delta V$，即 $W = -p\\Delta V$；面积为 $S$ 的活塞上升 $\\Delta h$ 时，$\\Delta V = S\\Delta h$。
- 理想气体的内能只与温度有关：等容或等压升高相同温度时 $\\Delta U$ 相同，但等压时还要多吸收 $p\\Delta V$ 的热量。

> **注意。** 注意符号：气体对外做功时 $W$ 为负，放热时 $Q$ 为负。`,
);

const firstLawKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Work done by an expanding gas and its change of internal energy", "气体膨胀做功与内能变化"),
  explanation: firstLawExplanation,
  generate(rng) {
    const [S, dh, Q] = rng.cycle(firstLawCases);
    const p = n("1.2e5");
    const W = p.mul(n(S).div(n(10000))).mul(n(dh).div(n(100)));
    const dU = n(Q).sub(W);
    return multistep(
      {
        prompt: t(
          `Gas in a cylinder is held by a smooth piston of area $S = ${qty(S, "cm^2")}$ at a steady pressure of $${qty("1.2e5", "Pa")}$. It absorbs $${qty(Q, "J")}$ of heat, and the piston rises slowly by $${qty(dh, "cm")}$.`,
          `气缸内的气体被面积 $S = ${qty(S, "cm^2")}$ 的光滑活塞封闭，压强保持 $${qty("1.2e5", "Pa")}$ 不变。气体吸收 $${qty(Q, "J")}$ 的热量，活塞缓慢上升 $${qty(dh, "cm")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How much work does the gas do on the piston?", "气体对活塞做了多少功？"),
            answer: W,
            unit: "J",
            mistakes: [
              {
                value: p.mul(n(S)).mul(n(dh)),
                why: t(
                  "Change the area into $\\mathrm{m^2}$ and the distance into $\\mathrm{m}$.",
                  "面积要换算成 $\\mathrm{m^2}$，距离要换算成 $\\mathrm{m}$。",
                ),
              },
            ],
            solution: t(
              `At constant pressure the gas pushes the piston with $F = pS$ over the distance $\\Delta h$:

$$W = pS\\Delta h = ${show(p)}\\times${show(n(S).div(n(10000)))}\\times${show(n(dh).div(n(100)))} ${approx(W)} ${qty(W, "J")}.$$

**Check.** The volume grows by $S\\Delta h = ${show(
                n(S)
                  .div(n(10000))
                  .mul(n(dh).div(n(100))),
              )}\\ \\mathrm{m^3}$, and $p\\Delta V$ gives the same. ✓`,
              `压强不变，气体以 $F = pS$ 的力推动活塞移动 $\\Delta h$：

$$W = pS\\Delta h = ${show(p)}\\times${show(n(S).div(n(10000)))}\\times${show(n(dh).div(n(100)))} ${approx(W)} ${qty(W, "J")}.$$

**检验。** 体积增大 $S\\Delta h = ${show(
                n(S)
                  .div(n(10000))
                  .mul(n(dh).div(n(100))),
              )}\\ \\mathrm{m^3}$，用 $p\\Delta V$ 计算结果相同。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("By how much does its internal energy change?", "气体的内能变化了多少？"),
            answer: dU,
            unit: "J",
            mistakes: [
              {
                value: n(Q).add(W),
                why: t("The gas does the work, so it loses that energy: $W$ is negative.", "气体对外做功，能量减少：$W$ 为负。"),
              },
              { value: n(Q), why: t("Part of the heat leaves again as work.", "吸收的热量有一部分又以做功的形式离开。") },
            ],
            solution: t(
              `By the first law, with $Q = +${Q}\\ \\mathrm{J}$ taken in and $W = -${show(W)}\\ \\mathrm{J}$ done on the gas:

$$\\Delta U = Q + W = ${Q} - ${show(W)} ${approx(dU)} ${qty(dU, "J")}.$$

The internal energy grows, so the gas warms.

**Check.** The heat taken in, $${Q}\\ \\mathrm{J}$, equals the gain $${show(dU)}\\ \\mathrm{J}$ plus the work done, $${show(W)}\\ \\mathrm{J}$. ✓`,
              `由热力学第一定律，吸热 $Q = +${Q}\\ \\mathrm{J}$，外界对气体做功 $W = -${show(W)}\\ \\mathrm{J}$：

$$\\Delta U = Q + W = ${Q} - ${show(W)} ${approx(dU)} ${qty(dU, "J")}.$$

内能增加，气体温度升高。

**检验。** 吸收的热量 $${Q}\\ \\mathrm{J}$ 等于内能的增加 $${show(dU)}\\ \\mathrm{J}$ 加上对外做的功 $${show(W)}\\ \\mathrm{J}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const heatCases = [
  [2, 300, 360, 150],
  [3, 300, 400, 250],
  [1, 280, 350, 125],
  [4, 300, 450, 750],
  [2, 250, 300, 125],
  [5, 300, 330, 190],
  [3, 270, 360, 340],
  [2, 320, 400, 100],
  [6, 300, 350, 375],
  [1, 300, 450, 190],
  [4, 280, 420, 700],
  [2, 350, 420, 175],
] as const;

const firstLawHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Heat needed at constant volume and at constant pressure", "等容与等压升温所需的热量"),
  explanation: firstLawExplanation,
  generate(rng) {
    const [V1, T1, T2, dU] = rng.cycle(heatCases);
    const p = n("1.0e5");
    const V2 = n(V1).mul(n(T2)).div(n(T1));
    const dV = V2.sub(n(V1)).div(n(1000));
    const Qp = n(dU).add(p.mul(dV));
    return multistep(
      {
        prompt: t(
          `An ideal gas of volume $${qty(V1, "L")}$ at $${qty(T1, "K")}$ and $${qty("1.0e5", "Pa")}$ is warmed to $${qty(T2, "K")}$. Warmed at constant volume, it would need $${qty(dU, "J")}$ of heat. Instead it is warmed at constant pressure, under a free piston.`,
          `体积为 $${qty(V1, "L")}$、温度为 $${qty(T1, "K")}$、压强为 $${qty("1.0e5", "Pa")}$ 的理想气体被加热到 $${qty(T2, "K")}$。若等容加热，需要吸收 $${qty(dU, "J")}$ 的热量。现在让它在可自由移动的活塞下等压加热。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the volume of the gas at the end?", "加热后气体的体积是多少？"),
            answer: V2,
            unit: "L",
            mistakes: [
              {
                value: n(V1).mul(n(T1)).div(n(T2)),
                why: t(
                  "At constant pressure the volume grows with the temperature: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.",
                  "等压时体积随温度升高而增大：$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$。",
                ),
              },
            ],
            solution: t(
              `At constant pressure the volume is in proportion to the kelvin temperature:

$$V_2 = V_1\\frac{T_2}{T_1} = ${V1}\\times\\frac{${T2}}{${T1}} ${approx(V2)} ${qty(V2, "L")}.$$

**Check.** $\\frac{${show(V2)}}{${T2}} ${approx(n(V1).div(n(T1)))} ${show(n(V1).div(n(T1)))} = \\frac{V_1}{T_1}$. ✓`,
              `等压时体积与热力学温度成正比：

$$V_2 = V_1\\frac{T_2}{T_1} = ${V1}\\times\\frac{${T2}}{${T1}} ${approx(V2)} ${qty(V2, "L")}.$$

**检验。** $\\frac{${show(V2)}}{${T2}} ${approx(n(V1).div(n(T1)))} ${show(n(V1).div(n(T1)))} = \\frac{V_1}{T_1}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much heat must it take in at constant pressure?", "等压加热时气体需要吸收多少热量？"),
            answer: Qp,
            unit: "J",
            mistakes: [
              { value: n(dU), why: t("At constant pressure the gas also does work as it expands.", "等压时气体膨胀还要对外做功。") },
              {
                value: n(dU).sub(p.mul(dV)),
                why: t("The gas does work, so it needs more heat, not less.", "气体对外做功，需要更多热量，不是更少。"),
              },
            ],
            solution: t(
              `The internal energy of an ideal gas depends only on its temperature, so it gains the same $\\Delta U = ${dU}\\ \\mathrm{J}$ as at constant volume. Expanding by $\\Delta V = ${show(V2.sub(n(V1)))}\\ \\mathrm{L} = ${show(dV)}\\ \\mathrm{m^3}$, it does work $p\\Delta V = ${show(p.mul(dV))}\\ \\mathrm{J}$:

$$Q = \\Delta U + p\\Delta V = ${dU} + ${show(p.mul(dV))} ${approx(Qp)} ${qty(Qp, "J")}.$$

**Check.** By the first law, $\\Delta U = Q + W = ${show(Qp)} - ${show(p.mul(dV))} ${approx(n(dU))} ${dU}\\ \\mathrm{J}$. ✓`,
              `理想气体的内能只与温度有关，所以内能增加与等容时相同，$\\Delta U = ${dU}\\ \\mathrm{J}$。体积增大 $\\Delta V = ${show(V2.sub(n(V1)))}\\ \\mathrm{L} = ${show(dV)}\\ \\mathrm{m^3}$，对外做功 $p\\Delta V = ${show(p.mul(dV))}\\ \\mathrm{J}$：

$$Q = \\Delta U + p\\Delta V = ${dU} + ${show(p.mul(dV))} ${approx(Qp)} ${qty(Qp, "J")}.$$

**检验。** 由热力学第一定律，$\\Delta U = Q + W = ${show(Qp)} - ${show(p.mul(dV))} ${approx(n(dU))} ${dU}\\ \\mathrm{J}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoFirstLawWithAGas asks the first law for a gas under a piston: work done, change of internal energy and heat needed. */
export const gaokaoFirstLawWithAGas = examTopic(
  "gaokao-first-law-with-a-gas",
  t("Gaokao: The First Law with a Gas", "高考：热力学第一定律与气体"),
  t(
    "Exam questions on a gas that expands under a piston: the work it does, its change of internal energy and the heat it needs at constant pressure.",
    "热力学第一定律与气体的高考题：气体膨胀做的功、内能的变化和等压升温所需的热量。",
  ),
  "thermal",
  ["thermodynamic-processes"],
  ["first-law-of-thermodynamics", "charles-and-gay-lussacs-laws"],
  t(
    "Heat in, work out, and the rest stays as internal energy: the papers ask the account for a gas under a piston, often after a gas law has given its volumes.",
    "吸收的热量一部分对外做功，其余变成内能：高考常在用气体定律求出体积之后，再问气体的能量收支。",
  ),
  [firstLawKp, firstLawHarderKp],
);

// Refraction and total internal reflection

const refractionPairs = [
  [60, 30],
  [45, 30],
  [53, 37],
  [60, 45],
  [53, 30],
  [37, 30],
  [45, 37],
  [60, 37],
  [53, 45],
  [60, 53],
] as const;
const blocks = [
  { en: "a glass block", zh: "玻璃砖" },
  { en: "a block of clear plastic", zh: "透明塑料砖" },
] as const;
const C = n("3e8");

const refractionExplanation = t(
  `Light passing from air into a medium bends toward the normal: **Snell's law**, $n = \\frac{\\sin i}{\\sin r}$, with $i$ in air. The medium slows it to $v = \\frac{c}{n}$.

Going the other way, from the medium toward air, light is **totally reflected** when it meets the surface at more than the critical angle $C$, where $\\sin C = \\frac{1}{n}$. Questions of the papers trace a ray through a block or a prism, find where it is refracted or reflected, and how long it takes.

> **Watch out.** The angles are measured from the **normal**, not from the surface: a ray at $30^\\circ$ to the surface makes $60^\\circ$ with the normal.`,
  `光从空气射入介质时向法线偏折，满足**折射定律** $n = \\frac{\\sin i}{\\sin r}$，$i$ 是空气中的角。光在介质中的速度变为 $v = \\frac{c}{n}$。

反过来，光从介质射向空气，入射角大于临界角 $C$ 时发生**全反射**，$\\sin C = \\frac{1}{n}$。高考题常追踪光线穿过玻璃砖或棱镜的路径，判断何处折射、何处全反射，以及所用时间。

> **注意。** 角度从**法线**量起，不是从界面量起：与界面成 $30^\\circ$ 的光线与法线成 $60^\\circ$。`,
);

const refractionKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Refractive index from two angles, and the speed in the block", "由两个角求折射率与光在介质中的速度"),
  explanation: refractionExplanation,
  generate(rng) {
    const [i, r] = rng.cycle(refractionPairs);
    const block = rng.pick(blocks);
    const index = sci(Math.sin(rad(i)) / Math.sin(rad(r)));
    const v = sci(3e8 / index.toNumber());
    const sinText = (a: number) =>
      a === 53 ? "0.8" : a === 37 ? "0.6" : a === 30 ? "\\frac{1}{2}" : a === 45 ? "\\frac{\\sqrt{2}}{2}" : "\\frac{\\sqrt{3}}{2}";
    return multistep(
      {
        prompt: t(
          `A ray of light in air strikes the flat face of ${block.en} at $${i}^\\circ$ to the normal and is refracted at $${r}^\\circ$ to the normal. Take $c = ${qty("3e8", "m/s")}$${[i, r as number].some((a) => a === 53 || a === 37) ? ", $\\sin 37^\\circ = 0.6$, $\\sin 53^\\circ = 0.8$" : ""}.`,
          `一束光从空气射到${block.zh}的平面上，入射角为 $${i}^\\circ$，折射角为 $${r}^\\circ$。取 $c = ${qty("3e8", "m/s")}$${[i, r as number].some((a) => a === 53 || a === 37) ? "，$\\sin 37^\\circ = 0.6$，$\\sin 53^\\circ = 0.8$" : ""}。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the refractive index of the block?", "这种材料的折射率是多少？"),
            answer: index,
            unit: "",
            mistakes: [
              {
                value: sci(Math.sin(rad(r)) / Math.sin(rad(i))),
                why: t(
                  "The angle in air goes on top: $n = \\frac{\\sin i}{\\sin r}$, more than 1.",
                  "空气中的角在分子上：$n = \\frac{\\sin i}{\\sin r}$，大于 1。",
                ),
              },
            ],
            solution: t(
              `By Snell's law, with the angle in air on top:

$$n = \\frac{\\sin ${i}^\\circ}{\\sin ${r}^\\circ} = \\frac{${sinText(i)}}{${sinText(r)}} ${approx(index)} ${show(index)}.$$

**Check.** It is more than 1, as it must be: the ray bends toward the normal, $${r}^\\circ < ${i}^\\circ$. ✓`,
              `由折射定律，空气中的角在分子上：

$$n = \\frac{\\sin ${i}^\\circ}{\\sin ${r}^\\circ} = \\frac{${sinText(i)}}{${sinText(r)}} ${approx(index)} ${show(index)}.$$

**检验。** 它大于 1，符合光线向法线偏折 $${r}^\\circ < ${i}^\\circ$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the speed of light in the block?", "光在这种材料中的速度是多大？"),
            answer: v,
            unit: "m/s",
            mistakes: [
              { value: C.mul(index), why: t("Light is slower in the block: $v = \\frac{c}{n}$.", "光在材料中更慢：$v = \\frac{c}{n}$。") },
            ],
            solution: t(
              `The refractive index is the ratio of the speeds, $n = \\frac{c}{v}$:

$$v = \\frac{c}{n} = \\frac{3\\times10^{8}}{${show(index)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** $\\frac{c}{v} = \\frac{3\\times10^8}{${show(v)}} ${approx(index)} ${show(index)} = n$. ✓`,
              `折射率等于光速之比，$n = \\frac{c}{v}$：

$$v = \\frac{c}{n} = \\frac{3\\times10^{8}}{${show(index)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** $\\frac{c}{v} = \\frac{3\\times10^8}{${show(v)}} ${approx(index)} ${show(index)} = n$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const glasses = [
  { n: "\\sqrt{2}", value: Math.SQRT2, C: 45 },
  { n: "\\frac{2\\sqrt{3}}{3}", value: 2 / Math.sqrt(3), C: 60 },
  { n: "2", value: 2, C: 30 },
  { n: "\\frac{5}{3}", value: 5 / 3, C: 37 },
  { n: "1.25", value: 1.25, C: 53 },
  { n: "\\sqrt{3}", value: Math.sqrt(3), C: deg(Math.asin(1 / Math.sqrt(3))) },
] as const;

const refractionHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Critical angle, and the time to cross a block", "临界角与光穿过玻璃砖的时间"),
  explanation: refractionExplanation,
  generate(rng) {
    const glass = rng.cycle(glasses);
    const d = rng.pick([6, 9, 12]);
    const i = rng.pick([30, 45, 60]);
    const Cdeg = sci(glass.C);
    const sinR = Math.sin(rad(i)) / glass.value;
    const path = d / 100 / Math.sqrt(1 - sinR * sinR);
    const time = sci((path * glass.value) / 3e8);
    return multistep(
      {
        prompt: t(
          `A glass block $${qty(d, "cm")}$ thick has a refractive index $n = ${glass.n}$. Take $c = ${qty("3e8", "m/s")}$${glass.C === 37 || glass.C === 53 ? ", $\\sin 37^\\circ = 0.6$" : ""}. A ray from air strikes its top face at $${i}^\\circ$ to the normal.`,
          `玻璃砖厚 $${qty(d, "cm")}$，折射率 $n = ${glass.n}$。取 $c = ${qty("3e8", "m/s")}$${glass.C === 37 || glass.C === 53 ? "，$\\sin 37^\\circ = 0.6$" : ""}。一束光从空气以 $${i}^\\circ$ 的入射角射到它的上表面。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the critical angle of the glass?", "玻璃的临界角是多大？"),
            answer: Cdeg,
            unit: "°",
            mistakes: [
              {
                value: sci(90 - glass.C),
                why: t("$\\sin C = \\frac{1}{n}$ gives the angle with the normal.", "$\\sin C = \\frac{1}{n}$ 给出的是与法线的夹角。"),
              },
            ],
            solution: t(
              `At the critical angle the refracted ray would graze the surface, at $90^\\circ$:

$$\\sin C = \\frac{1}{n} = \\frac{1}{${glass.n}} ${approx(sci(1 / glass.value))} ${show(sci(1 / glass.value))} \\;\\Rightarrow\\; C ${approx(Cdeg)} ${qty(Cdeg, "°")}.$$

**Check.** $n\\sin C = ${show(sci(glass.value))}\\times${show(sci(1 / glass.value))} ${approx(n(1))} 1 = \\sin 90^\\circ$. ✓`,
              `入射角等于临界角时，折射光线沿界面掠过，折射角为 $90^\\circ$：

$$\\sin C = \\frac{1}{n} = \\frac{1}{${glass.n}} ${approx(sci(1 / glass.value))} ${show(sci(1 / glass.value))} \\;\\Rightarrow\\; C ${approx(Cdeg)} ${qty(Cdeg, "°")}.$$

**检验。** $n\\sin C = ${show(sci(glass.value))}\\times${show(sci(1 / glass.value))} ${approx(n(1))} 1 = \\sin 90^\\circ$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How long does the ray take to cross the block to its bottom face?", "光线从上表面传播到下表面需要多长时间？"),
            answer: time,
            unit: "s",
            mistakes: [
              {
                value: sci((d / 100 / 3e8) * glass.value),
                why: t(
                  "The ray crosses at the angle of refraction: its path is longer than the thickness.",
                  "光沿折射角方向传播：路程比厚度长。",
                ),
              },
              {
                value: sci(path / 3e8),
                why: t("In the glass the light is slower, $v = \\frac{c}{n}$.", "在玻璃中光速变小，$v = \\frac{c}{n}$。"),
              },
            ],
            solution: t(
              `Snell's law gives $\\sin r = \\frac{\\sin ${i}^\\circ}{n} ${approx(sci(sinR))} ${show(sci(sinR))}$, so the path through the block is $s = \\frac{d}{\\cos r} ${approx(sci(path))} ${show(sci(path))}\\ \\mathrm{m}$, at the speed $v = \\frac{c}{n} ${approx(sci(3e8 / glass.value))} ${show(sci(3e8 / glass.value))}\\ \\mathrm{m/s}$:

$$t = \\frac{s}{v} ${approx(time)} ${qty(time, "s")}.$$

**Check.** The ray meets the bottom face at $r$, less than $C$, so it does leave the block there. ✓`,
              `由折射定律 $\\sin r = \\frac{\\sin ${i}^\\circ}{n} ${approx(sci(sinR))} ${show(sci(sinR))}$，光在玻璃中的路程 $s = \\frac{d}{\\cos r} ${approx(sci(path))} ${show(sci(path))}\\ \\mathrm{m}$，速度 $v = \\frac{c}{n} ${approx(sci(3e8 / glass.value))} ${show(sci(3e8 / glass.value))}\\ \\mathrm{m/s}$：

$$t = \\frac{s}{v} ${approx(time)} ${qty(time, "s")}.$$

**检验。** 光射到下表面时入射角为 $r$，小于 $C$，所以能从下表面射出。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoRefractionAndTotalReflection asks rays through glass: index, speed, critical angle and crossing time. */
export const gaokaoRefractionAndTotalReflection = examTopic(
  "gaokao-refraction-and-total-reflection",
  t("Gaokao: Refraction and Total Internal Reflection", "高考：光的折射与全反射"),
  t(
    "Exam questions on rays through glass: the refractive index from two angles, the speed in the glass, the critical angle and the time to cross a block.",
    "光的折射与全反射高考题：由两个角求折射率、光在玻璃中的速度、临界角和光穿过玻璃砖的时间。",
  ),
  "waves-and-optics",
  ["rays-in-blocks-and-prisms", "refractive-index-and-speed"],
  ["total-internal-reflection", "snells-law"],
  t(
    "Snell's law, the speed in the medium and the critical angle answer every geometric optics question of the papers; the work is in drawing the ray.",
    "折射定律、介质中的光速和临界角可以解答高考所有的几何光学题；关键在于画出光路。",
  ),
  [refractionKp, refractionHarderKp],
);

// The photoelectric effect

const metals = [
  { en: "caesium", zh: "铯", W: "1.9" },
  { en: "potassium", zh: "钾", W: "2.25" },
  { en: "sodium", zh: "钠", W: "2.29" },
  { en: "calcium", zh: "钙", W: "3.20" },
  { en: "zinc", zh: "锌", W: "3.34" },
  { en: "tungsten", zh: "钨", W: "4.54" },
] as const;
const h = n("6.63e-34");
const e = n("1.6e-19");

const photoExplanation = t(
  `Einstein's photoelectric equation: a photon of energy $h\\nu$ frees an electron with at most

$$E_{k} = h\\nu - W_0,$$

$W_0$ being the metal's work function. No electron is freed below the **cut-off frequency** $\\nu_c = \\frac{W_0}{h}$. The **stopping voltage** $U_c$ just stops the fastest electrons, $eU_c = E_k$. Plotting $U_c$ against $\\nu$ gives a straight line of slope $\\frac{h}{e}$ that meets the $\\nu$ axis at $\\nu_c$.

> **Watch out.** Energies in electronvolts must become joules before they meet $h$: $1\\ \\mathrm{eV} = 1.6\\times10^{-19}\\ \\mathrm{J}$.`,
  `爱因斯坦光电效应方程：能量为 $h\\nu$ 的光子打出的光电子的最大初动能为

$$E_{k} = h\\nu - W_0,$$

$W_0$ 是金属的逸出功。频率低于**截止频率** $\\nu_c = \\frac{W_0}{h}$ 时不发生光电效应。**遏止电压** $U_c$ 恰好使最快的光电子停下，$eU_c = E_k$。$U_c$–$\\nu$ 图像是斜率为 $\\frac{h}{e}$ 的直线，与 $\\nu$ 轴交于 $\\nu_c$。

> **注意。** 以电子伏特为单位的能量与 $h$ 一起计算前要换算成焦耳：$1\\ \\mathrm{eV} = 1.6\\times10^{-19}\\ \\mathrm{J}$。`,
);

const photoKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Greatest kinetic energy and the cut-off frequency", "最大初动能与截止频率"),
  explanation: photoExplanation,
  generate(rng) {
    const metal = rng.cycle(metals);
    const nu = n(rng.pick(["1.0e15", "1.2e15", "1.5e15", "2.0e15"]));
    const E = h.mul(nu).div(e);
    const Ek = E.sub(n(metal.W));
    const nuC = n(metal.W).mul(e).div(h);
    return multistep(
      {
        prompt: t(
          `Light of frequency $${qty(nu, "Hz")}$ falls on ${metal.en}, whose work function is $${qty(metal.W, "eV")}$. Take $h = ${qty("6.63e-34", "J·s")}$ and $e = ${qty("1.6e-19", "C")}$.`,
          `频率为 $${qty(nu, "Hz")}$ 的光照射逸出功为 $${qty(metal.W, "eV")}$ 的金属${metal.zh}。取 $h = ${qty("6.63e-34", "J·s")}$，$e = ${qty("1.6e-19", "C")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the greatest kinetic energy of the electrons it frees, in electronvolts?",
              "光电子的最大初动能是多少电子伏特？",
            ),
            answer: Ek,
            unit: "eV",
            mistakes: [
              {
                value: E,
                why: t(
                  "That is the photon's energy; the work function is spent freeing the electron.",
                  "那是光子的能量；还要减去电子逸出所需的逸出功。",
                ),
              },
            ],
            solution: t(
              `The photon's energy is $h\\nu = ${show(h)}\\times${show(nu)} = ${show(h.mul(nu))}\\ \\mathrm{J}$, or $\\frac{${show(h.mul(nu))}}{${show(e)}} ${approx(E)} ${show(E)}\\ \\mathrm{eV}$. By Einstein's equation:

$$E_k = h\\nu - W_0 = ${show(E)} - ${metal.W} ${approx(Ek)} ${qty(Ek, "eV")}.$$

**Check.** It is positive, so the light is above the cut-off and electrons are freed. ✓`,
              `光子能量 $h\\nu = ${show(h)}\\times${show(nu)} = ${show(h.mul(nu))}\\ \\mathrm{J}$，即 $\\frac{${show(h.mul(nu))}}{${show(e)}} ${approx(E)} ${show(E)}\\ \\mathrm{eV}$。由光电效应方程：

$$E_k = h\\nu - W_0 = ${show(E)} - ${metal.W} ${approx(Ek)} ${qty(Ek, "eV")}.$$

**检验。** 它为正，说明光的频率高于截止频率，能发生光电效应。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the cut-off frequency of the metal?", "这种金属的截止频率是多少？"),
            answer: nuC,
            unit: "Hz",
            mistakes: [{ value: n(metal.W).div(h), why: t("Change the work function into joules first.", "先把逸出功换算成焦耳。") }],
            solution: t(
              `At the cut-off a photon's energy just equals the work function, $h\\nu_c = W_0 = ${metal.W}\\times${show(e)}\\ \\mathrm{J}$:

$$\\nu_c = \\frac{W_0}{h} = \\frac{${show(n(metal.W).mul(e))}}{${show(h)}} ${approx(nuC)} ${qty(nuC, "Hz")}.$$

**Check.** It is below $${show(nu)}\\ \\mathrm{Hz}$, as it must be for this light to free electrons. ✓`,
              `截止频率时光子能量恰好等于逸出功，$h\\nu_c = W_0 = ${metal.W}\\times${show(e)}\\ \\mathrm{J}$：

$$\\nu_c = \\frac{W_0}{h} = \\frac{${show(n(metal.W).mul(e))}}{${show(h)}} ${approx(nuC)} ${qty(nuC, "Hz")}.$$

**检验。** 它小于 $${show(nu)}\\ \\mathrm{Hz}$，这束光确实能打出光电子。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const stoppingCases = [
  ["6.0e14", "0.5", "8.0e14", "1.33"],
  ["7.0e14", "0.8", "9.0e14", "1.63"],
  ["8.0e14", "1.0", "1.0e15", "1.83"],
  ["6.0e14", "0.2", "9.0e14", "1.45"],
  ["7.5e14", "0.6", "1.0e15", "1.64"],
  ["5.5e14", "0.3", "7.5e14", "1.13"],
  ["9.0e14", "1.5", "1.2e15", "2.75"],
  ["6.5e14", "0.4", "8.5e14", "1.23"],
  ["1.0e15", "2.0", "1.2e15", "2.83"],
  ["7.0e14", "0.1", "1.0e15", "1.35"],
  ["8.0e14", "0.9", "1.1e15", "2.15"],
  ["6.0e14", "0.7", "1.0e15", "2.36"],
] as const;

const photoHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Planck's constant and the work function from two stopping voltages", "由两组遏止电压求普朗克常量和逸出功"),
  explanation: photoExplanation,
  generate(rng) {
    const [nu1, U1, nu2, U2] = rng.cycle(stoppingCases);
    const hFound = e.mul(n(U2).sub(n(U1))).div(n(nu2).sub(n(nu1)));
    const W = hFound.mul(n(nu1)).div(e).sub(n(U1));
    return multistep(
      {
        prompt: t(
          `In an experiment on the photoelectric effect, light of frequency $${qty(nu1, "Hz")}$ needs a stopping voltage of $${qty(U1, "V")}$, and light of frequency $${qty(nu2, "Hz")}$ one of $${qty(U2, "V")}$. Take $e = ${qty("1.6e-19", "C")}$.`,
          `在光电效应实验中，频率为 $${qty(nu1, "Hz")}$ 的光对应的遏止电压为 $${qty(U1, "V")}$，频率为 $${qty(nu2, "Hz")}$ 的光对应的遏止电压为 $${qty(U2, "V")}$。取 $e = ${qty("1.6e-19", "C")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What value of Planck's constant do the results give?", "由这些数据求得的普朗克常量是多少？"),
            answer: hFound,
            unit: "J·s",
            mistakes: [
              {
                value: n(U2)
                  .sub(n(U1))
                  .div(n(nu2).sub(n(nu1))),
                why: t(
                  "The slope of $U_c$ against $\\nu$ is $\\frac{h}{e}$: multiply by $e$.",
                  "$U_c$–$\\nu$ 图线的斜率是 $\\frac{h}{e}$：要乘以 $e$。",
                ),
              },
            ],
            solution: t(
              `For each, $eU_c = h\\nu - W_0$. Subtracting the two cancels $W_0$:

$$h = \\frac{e(U_2 - U_1)}{\\nu_2 - \\nu_1} = \\frac{${show(e)}\\times(${U2} - ${U1})}{${show(n(nu2))} - ${show(n(nu1))}} ${approx(hFound)} ${qty(hFound, "J·s")}.$$

**Check.** It is close to the accepted $6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$. ✓`,
              `每组都满足 $eU_c = h\\nu - W_0$。两式相减消去 $W_0$：

$$h = \\frac{e(U_2 - U_1)}{\\nu_2 - \\nu_1} = \\frac{${show(e)}\\times(${U2} - ${U1})}{${show(n(nu2))} - ${show(n(nu1))}} ${approx(hFound)} ${qty(hFound, "J·s")}.$$

**检验。** 它接近公认值 $6.63\\times10^{-34}\\ \\mathrm{J\\cdot s}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the work function of the metal, in electronvolts?", "这种金属的逸出功是多少电子伏特？"),
            answer: W,
            unit: "eV",
            mistakes: [
              {
                value: hFound.mul(n(nu1)).div(e),
                why: t("Subtract the electrons' kinetic energy, $eU_c$.", "还要减去光电子的最大初动能 $eU_c$。"),
              },
            ],
            solution: t(
              `From the first result, $W_0 = h\\nu_1 - eU_1$. In electronvolts, $\\frac{h\\nu_1}{e} ${approx(hFound.mul(n(nu1)).div(e))} ${show(hFound.mul(n(nu1)).div(e))}\\ \\mathrm{eV}$, so

$$W_0 = ${show(hFound.mul(n(nu1)).div(e))} - ${U1} ${approx(W)} ${qty(W, "eV")}.$$

**Check.** The second result gives the same: $\\frac{h\\nu_2}{e} - U_2 ${approx(hFound.mul(n(nu2)).div(e).sub(n(U2)))} ${show(hFound.mul(n(nu2)).div(e).sub(n(U2)))}\\ \\mathrm{eV}$. ✓`,
              `由第一组数据，$W_0 = h\\nu_1 - eU_1$。以电子伏特计，$\\frac{h\\nu_1}{e} ${approx(hFound.mul(n(nu1)).div(e))} ${show(hFound.mul(n(nu1)).div(e))}\\ \\mathrm{eV}$，所以

$$W_0 = ${show(hFound.mul(n(nu1)).div(e))} - ${U1} ${approx(W)} ${qty(W, "eV")}.$$

**检验。** 用第二组数据结果相同：$\\frac{h\\nu_2}{e} - U_2 ${approx(hFound.mul(n(nu2)).div(e).sub(n(U2)))} ${show(hFound.mul(n(nu2)).div(e).sub(n(U2)))}\\ \\mathrm{eV}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoPhotoelectricEffect asks the photoelectric equation: kinetic energy, cut-off frequency, h and the work function. */
export const gaokaoPhotoelectricEffect = examTopic(
  "gaokao-photoelectric-effect",
  t("Gaokao: The Photoelectric Effect", "高考：光电效应"),
  t(
    "Exam questions on the photoelectric equation: the greatest kinetic energy, the cut-off frequency, and Planck's constant and the work function from two stopping voltages.",
    "光电效应的高考题：最大初动能、截止频率，以及由两组遏止电压求普朗克常量和逸出功。",
  ),
  "modern",
  ["stopping-voltage-and-photoelectric-graphs"],
  ["photoelectric-effect"],
  t(
    "One equation, $E_k = h\\nu - W_0$, and one link, $eU_c = E_k$, answer the photoelectric questions of the papers, in joules or in electronvolts.",
    "一个方程 $E_k = h\\nu - W_0$ 和一个关系 $eU_c = E_k$，就能解答高考的光电效应题，单位用焦耳或电子伏特。",
  ),
  [photoKp, photoHarderKp],
);

// Energy levels and nuclear energy

const levelExplanation = t(
  `Hydrogen's energy levels are $E_n = \\frac{E_1}{n^2}$ with $E_1 = -13.6\\ \\mathrm{eV}$. An atom falling from level $m$ to level $n$ gives out a photon of energy $E_m - E_n$; a group of atoms in level $n$ can give out $\\frac{n(n-1)}{2}$ different photons.

In a nuclear reaction the products have less mass than the reactants; the **mass defect** $\\Delta m$ is released as energy, $\\Delta E = \\Delta m c^2$, and $1\\ \\mathrm{u}$ of mass is $931.5\\ \\mathrm{MeV}$ of energy.

> **Watch out.** A **single** atom in level $n$ gives out at most $n - 1$ photons as it falls step by step; it is a **group** of atoms that gives out all $\\frac{n(n-1)}{2}$ lines.`,
  `氢原子的能级为 $E_n = \\frac{E_1}{n^2}$，$E_1 = -13.6\\ \\mathrm{eV}$。原子从能级 $m$ 跃迁到能级 $n$ 时放出能量为 $E_m - E_n$ 的光子；一群处于第 $n$ 能级的氢原子最多能放出 $\\frac{n(n-1)}{2}$ 种不同频率的光子。

核反应中生成物的质量小于反应物的质量，**质量亏损** $\\Delta m$ 以能量的形式释放，$\\Delta E = \\Delta m c^2$，$1\\ \\mathrm{u}$ 的质量相当于 $931.5\\ \\mathrm{MeV}$ 的能量。

> **注意。** **一个**处于第 $n$ 能级的氢原子逐级跃迁，最多放出 $n - 1$ 种光子；**一群**原子才能放出全部 $\\frac{n(n-1)}{2}$ 种。`,
);

const levelKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Lines from a group of hydrogen atoms, and the photoelectrons they free", "一群氢原子的谱线与它们打出的光电子"),
  explanation: levelExplanation,
  generate(rng) {
    const level = rng.pick([3, 4, 5]);
    const metal = rng.cycle(metals);
    const lines = (level * (level - 1)) / 2;
    const top = n("13.6").sub(n("13.6").div(n(level * level)));
    const Ek = top.sub(n(metal.W));
    return multistep(
      {
        prompt: t(
          `A group of hydrogen atoms is in the level $n = ${level}$. Hydrogen's levels are $E_n = \\frac{-13.6}{n^2}\\ \\mathrm{eV}$. The light they give out falls on ${metal.en}, whose work function is $${qty(metal.W, "eV")}$.`,
          `一群氢原子处于 $n = ${level}$ 的能级，氢原子的能级 $E_n = \\frac{-13.6}{n^2}\\ \\mathrm{eV}$。它们发出的光照射逸出功为 $${qty(metal.W, "eV")}$ 的金属${metal.zh}。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How many different frequencies of light can the atoms give out?", "这群氢原子最多能发出多少种不同频率的光？"),
            answer: n(lines),
            unit: "",
            mistakes: [
              {
                value: n(level - 1),
                why: t(
                  "That is for a single atom; a group makes every pair of levels.",
                  "那是一个原子的情况；一群原子能在任意两个能级间跃迁。",
                ),
              },
              { value: n(level * (level - 1)), why: t("Each pair of levels counts once: divide by 2.", "每两个能级只算一次：要除以 2。") },
            ],
            solution: t(
              `Each pair of the levels $1, 2, \\dots, ${level}$ gives one frequency, so there are as many as there are pairs:

$$\\frac{n(n-1)}{2} = \\frac{${level}\\times${level - 1}}{2} = ${lines}.$$

**Check.** Counting from the top: ${Array.from({ length: level - 1 }, (_, i) => level - 1 - i).join(" + ")} $= ${lines}$. ✓`,
              `能级 $1, 2, \\dots, ${level}$ 中每两个能级之间的跃迁对应一种频率，所以种数等于能级的组合数：

$$\\frac{n(n-1)}{2} = \\frac{${level}\\times${level - 1}}{2} = ${lines}.$$

**检验。** 从最高能级往下数：${Array.from({ length: level - 1 }, (_, i) => level - 1 - i).join(" + ")} $= ${lines}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the greatest kinetic energy of the photoelectrons?", "光电子的最大初动能是多少？"),
            answer: Ek,
            unit: "eV",
            mistakes: [{ value: top, why: t("Subtract the work function: $E_k = h\\nu - W_0$.", "要减去逸出功：$E_k = h\\nu - W_0$。") }],
            solution: t(
              `The most energetic photon comes from the fall from $n = ${level}$ to $n = 1$: $h\\nu = E_${level} - E_1 = ${show(n("-13.6").div(n(level * level)))} - (-13.6) ${approx(top)} ${show(top)}\\ \\mathrm{eV}$. By Einstein's equation:

$$E_k = h\\nu - W_0 = ${show(top)} - ${metal.W} ${approx(Ek)} ${qty(Ek, "eV")}.$$

**Check.** It is positive, so the photon does free electrons from ${metal.en}. ✓`,
              `能量最大的光子来自从 $n = ${level}$ 到 $n = 1$ 的跃迁：$h\\nu = E_${level} - E_1 = ${show(n("-13.6").div(n(level * level)))} - (-13.6) ${approx(top)} ${show(top)}\\ \\mathrm{eV}$。由光电效应方程：

$$E_k = h\\nu - W_0 = ${show(top)} - ${metal.W} ${approx(Ek)} ${qty(Ek, "eV")}.$$

**检验。** 它为正，这种光子确实能从${metal.zh}中打出光电子。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const reactions = [
  {
    eq: "{}^{2}_{1}\\mathrm{H} + {}^{3}_{1}\\mathrm{H} \\to {}^{4}_{2}\\mathrm{He} + {}^{1}_{0}\\mathrm{n}",
    before: ["2.0141", "3.0160"],
    after: ["4.0026", "1.0087"],
  },
  {
    eq: "{}^{2}_{1}\\mathrm{H} + {}^{2}_{1}\\mathrm{H} \\to {}^{3}_{2}\\mathrm{He} + {}^{1}_{0}\\mathrm{n}",
    before: ["2.0141", "2.0141"],
    after: ["3.0160", "1.0087"],
  },
  {
    eq: "{}^{2}_{1}\\mathrm{H} + {}^{2}_{1}\\mathrm{H} \\to {}^{3}_{1}\\mathrm{H} + {}^{1}_{1}\\mathrm{H}",
    before: ["2.0141", "2.0141"],
    after: ["3.0160", "1.0078"],
  },
  {
    eq: "{}^{7}_{3}\\mathrm{Li} + {}^{1}_{1}\\mathrm{H} \\to 2\\,{}^{4}_{2}\\mathrm{He}",
    before: ["7.0160", "1.0078"],
    after: ["4.0026", "4.0026"],
  },
  {
    eq: "{}^{226}_{88}\\mathrm{Ra} \\to {}^{222}_{86}\\mathrm{Rn} + {}^{4}_{2}\\mathrm{He}",
    before: ["226.0254"],
    after: ["222.0176", "4.0026"],
  },
  {
    eq: "{}^{210}_{84}\\mathrm{Po} \\to {}^{206}_{82}\\mathrm{Pb} + {}^{4}_{2}\\mathrm{He}",
    before: ["209.9829"],
    after: ["205.9745", "4.0026"],
  },
  {
    eq: "{}^{238}_{92}\\mathrm{U} \\to {}^{234}_{90}\\mathrm{Th} + {}^{4}_{2}\\mathrm{He}",
    before: ["238.0508"],
    after: ["234.0436", "4.0026"],
  },
  {
    eq: "{}^{9}_{4}\\mathrm{Be} + {}^{4}_{2}\\mathrm{He} \\to {}^{12}_{6}\\mathrm{C} + {}^{1}_{0}\\mathrm{n}",
    before: ["9.0122", "4.0026"],
    after: ["12.0000", "1.0087"],
  },
  {
    eq: "{}^{3}_{2}\\mathrm{He} + {}^{2}_{1}\\mathrm{H} \\to {}^{4}_{2}\\mathrm{He} + {}^{1}_{1}\\mathrm{H}",
    before: ["3.0160", "2.0141"],
    after: ["4.0026", "1.0078"],
  },
  {
    eq: "{}^{6}_{3}\\mathrm{Li} + {}^{1}_{0}\\mathrm{n} \\to {}^{3}_{1}\\mathrm{H} + {}^{4}_{2}\\mathrm{He}",
    before: ["6.0151", "1.0087"],
    after: ["3.0160", "4.0026"],
  },
  {
    eq: "{}^{222}_{86}\\mathrm{Rn} \\to {}^{218}_{84}\\mathrm{Po} + {}^{4}_{2}\\mathrm{He}",
    before: ["222.0176"],
    after: ["218.0090", "4.0026"],
  },
] as const;

const levelHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Mass defect and the energy released by a nuclear reaction", "核反应的质量亏损与释放的核能"),
  explanation: levelExplanation,
  generate(rng) {
    const r = rng.cycle(reactions);
    const sum = (xs: readonly string[]) => xs.reduce((a, x) => a.add(n(x)), n(0));
    const dm = sum(r.before).sub(sum(r.after));
    const E = dm.mul(n("931.5"));
    const masses = (xs: readonly string[]) => xs.map((x) => `${x}\\ \\mathrm{u}`).join(", ");
    return multistep(
      {
        prompt: t(
          `For the reaction $${r.eq}$, the masses before are $${masses(r.before)}$ and after are $${masses(r.after)}$. Take $1\\ \\mathrm{u}$ as $931.5\\ \\mathrm{MeV}$.`,
          `核反应 $${r.eq}$ 中，反应前的质量为 $${masses(r.before)}$，反应后的质量为 $${masses(r.after)}$。$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the mass defect? Give it as a number of atomic mass units $\\mathrm{u}$.",
              "质量亏损是多少？请以原子质量单位 $\\mathrm{u}$ 为单位给出数值。",
            ),
            answer: dm,
            unit: "",
            mistakes: [
              {
                value: dm.mul(n(-1)),
                why: t("The defect is the mass before less the mass after.", "质量亏损是反应前质量减去反应后质量。"),
              },
            ],
            solution: t(
              `Add the masses on each side and subtract:

$$\\Delta m = ${r.before.join(" + ")} - (${r.after.join(" + ")}) ${approx(dm)} ${qty(dm, "u")}.$$

**Check.** It is positive and small, a few thousandths of the total, as for any reaction that releases energy. ✓`,
              `分别把两边的质量相加再相减：

$$\\Delta m = ${r.before.join(" + ")} - (${r.after.join(" + ")}) ${approx(dm)} ${qty(dm, "u")}.$$

**检验。** 它为正且很小，只占总质量的千分之几，符合放能反应的特点。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("How much energy does the reaction release, in MeV?", "这个反应释放的能量是多少 MeV？"),
            answer: E,
            unit: "MeV",
            mistakes: [
              {
                value: dm.mul(n(931.5)).div(n(1000)),
                why: t(
                  "$1\\ \\mathrm{u}$ is $931.5\\ \\mathrm{MeV}$ itself, not GeV.",
                  "$1\\ \\mathrm{u}$ 就相当于 $931.5\\ \\mathrm{MeV}$。",
                ),
              },
            ],
            solution: t(
              `By $\\Delta E = \\Delta mc^2$, each $\\mathrm{u}$ of mass lost is $931.5\\ \\mathrm{MeV}$:

$$\\Delta E = ${show(dm)}\\times931.5 ${approx(E)} ${qty(E, "MeV")}.$$

**Check.** $\\frac{${show(E)}}{931.5} ${approx(dm)} ${show(dm)}\\ \\mathrm{u}$, the defect found. ✓`,
              `由 $\\Delta E = \\Delta mc^2$，每亏损 $1\\ \\mathrm{u}$ 的质量释放 $931.5\\ \\mathrm{MeV}$：

$$\\Delta E = ${show(dm)}\\times931.5 ${approx(E)} ${qty(E, "MeV")}.$$

**检验。** $\\frac{${show(E)}}{931.5} ${approx(dm)} ${show(dm)}\\ \\mathrm{u}$，正是求得的质量亏损。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoEnergyLevelsAndNuclei asks hydrogen's spectral lines with the photoelectrons they free, and the energy of nuclear reactions. */
export const gaokaoEnergyLevelsAndNuclei = examTopic(
  "gaokao-energy-levels-and-nuclei",
  t("Gaokao: Energy Levels and Nuclear Energy", "高考：能级跃迁与核能"),
  t(
    "Exam questions on hydrogen's energy levels and on nuclear energy: the lines a group of atoms gives out, the photoelectrons they free, and the energy of a reaction from its mass defect.",
    "能级跃迁与核能的高考题：一群氢原子发出的谱线种数、它们打出的光电子，以及由质量亏损求核反应释放的能量。",
  ),
  "modern",
  ["bohr-model", "fission-and-fusion", "photoelectric-effect"],
  ["nuclear-binding-energy"],
  t(
    "The atom and the nucleus each give one calculation to the papers: transitions between hydrogen's levels, and the energy a reaction releases from the mass it loses.",
    "原子和原子核在高考中各有一类计算：氢原子能级间的跃迁，以及由质量亏损求核反应释放的能量。",
  ),
  [levelKp, levelHarderKp],
);

import type { KnowledgePointDef, Text } from "@ga/content";
import { multistep, t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { approx, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { examTopic, part } from "./gaokao-mechanics.ts";

// Gaokao Physics: a second set of exam topics of gases, optics, oscillations and waves, and atoms and nuclei.

const n = (x: number | string): Q => toQ(String(x));

/** sci is x to ten significant figures. */
const sci = (x: number): Q => toQ(x.toPrecision(10));

// Inflating and pumping out

const pumpCases = [
  [5, "0.25", 1, 2],
  [4, "0.2", 1, 2],
  [6, "0.3", 1, 3],
  [2, "0.1", 1, 2],
  [8, "0.4", 1, 3],
  [3, "0.15", 1, 2],
  [10, "0.5", 1, "2.5"],
  [5, "0.5", "1.2", 3],
  [4, "0.4", "1.5", 3],
  [6, "0.2", 1, 2],
  [12, "0.4", 1, 2],
  [2, "0.25", 1, 2],
] as const;

const pumpExplanation = t(
  `Inflating or pumping out changes the mass of gas in a container, so Boyle's law is applied to a **fixed** mass: choose the gas that ends up inside, and follow it from its earlier state.

- **Inflating**: the gas finally inside was the gas already there plus $N$ strokes of the pump's volume $V_0$ at the outside pressure $p_0$. At constant temperature, $p_0(V + NV_0) = pV$ when the vessel starts at $p_0$.
- **Pumping out**: each stroke lets the gas spread from $V$ into $V + V_0$, and then the part in the pump is removed, so the pressure falls by the factor $\\frac{V}{V + V_0}$ each stroke.

> **Watch out.** Apply $pV = \\text{const}$ only to one mass of gas: never to the vessel alone while gas is being added or removed.`,
  `打气或抽气时容器内气体的质量改变，玻意耳定律只能用于**一定质量**的气体：选定最后在容器内的气体，追溯它原来的状态。

- **打气**：最后容器内的气体，等于原有气体加上 $N$ 次打入的、压强为外界压强 $p_0$、每次体积为 $V_0$ 的气体。温度不变时，若容器原来压强为 $p_0$，则 $p_0(V + NV_0) = pV$。
- **抽气**：每抽一次，气体从 $V$ 膨胀到 $V + V_0$，然后抽气筒中的部分被排出，所以每次压强变为原来的 $\\frac{V}{V + V_0}$。

> **注意。** $pV = \\text{常量}$ 只适用于一定质量的气体：打气或抽气时不能只对容器列式。`,
);

const pumpKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Pressure after inflating, and the strokes needed", "打气后的压强与所需次数"),
  explanation: pumpExplanation,
  generate(rng) {
    const [V, V0, p0, target] = rng.cycle(pumpCases);
    const strokes = rng.pick([4, 5, 8, 10]);
    const p = n(p0)
      .mul(n(V).add(n(V0).mul(n(strokes))))
      .div(n(V));
    const need = n(target)
      .sub(n(p0))
      .mul(n(V))
      .div(n(p0).mul(n(V0)));
    return multistep(
      {
        prompt: t(
          `A ball of fixed volume $${qty(V, "L")}$ holds air at the outside pressure $p_0 = ${p0}\\times10^5\\ \\mathrm{Pa}$. Each stroke of a pump pushes in $${qty(V0, "L")}$ of outside air at $p_0$. The temperature stays constant.`,
          `容积为 $${qty(V, "L")}$ 的球内原有压强等于外界压强 $p_0 = ${p0}\\times10^5\\ \\mathrm{Pa}$ 的空气。打气筒每次把 $${qty(V0, "L")}$、压强为 $p_0$ 的外界空气打入球内。温度保持不变。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              `What is the pressure inside after ${strokes} strokes, in units of $10^5\\ \\mathrm{Pa}$?`,
              `打气 ${strokes} 次后球内的压强是多少？（以 $10^5\\ \\mathrm{Pa}$ 为单位）`,
            ),
            answer: p,
            unit: "",
            mistakes: [
              {
                value: n(p0)
                  .mul(n(V0).mul(n(strokes)))
                  .div(n(V)),
                why: t("The air already in the ball is part of the final gas.", "球内原有的空气也是最后气体的一部分。"),
              },
            ],
            solution: t(
              `Take all the air finally in the ball: before, it was $${V}\\ \\mathrm{L}$ in the ball and $${strokes}\\times${V0} = ${show(n(V0).mul(n(strokes)))}\\ \\mathrm{L}$ outside, all at $p_0$. By Boyle's law, $p_0(V + NV_0) = pV$:

$$p = \\frac{p_0(V + NV_0)}{V} = \\frac{${p0}\\times${show(n(V).add(n(V0).mul(n(strokes))))}}{${V}} ${approx(p)} ${show(p)}\\times10^5\\ \\mathrm{Pa}.$$

**Check.** Each stroke adds $\\frac{p_0V_0}{V} = ${show(n(p0).mul(n(V0)).div(n(V)))}\\times10^5\\ \\mathrm{Pa}$, and $${p0} + ${strokes}\\times${show(n(p0).mul(n(V0)).div(n(V)))} = ${show(p)}$. ✓`,
              `以最后球内的全部空气为研究对象：原来是球内的 $${V}\\ \\mathrm{L}$ 和球外的 $${strokes}\\times${V0} = ${show(n(V0).mul(n(strokes)))}\\ \\mathrm{L}$，压强都是 $p_0$。由玻意耳定律 $p_0(V + NV_0) = pV$：

$$p = \\frac{p_0(V + NV_0)}{V} = \\frac{${p0}\\times${show(n(V).add(n(V0).mul(n(strokes))))}}{${V}} ${approx(p)} ${show(p)}\\times10^5\\ \\mathrm{Pa}.$$

**检验。** 每打一次压强增加 $\\frac{p_0V_0}{V} = ${show(n(p0).mul(n(V0)).div(n(V)))}\\times10^5\\ \\mathrm{Pa}$，$${p0} + ${strokes}\\times${show(n(p0).mul(n(V0)).div(n(V)))} = ${show(p)}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              `How many strokes, from the start, bring the pressure to $${target}\\times10^5\\ \\mathrm{Pa}$?`,
              `从开始算起，打气多少次能使球内压强达到 $${target}\\times10^5\\ \\mathrm{Pa}$？`,
            ),
            answer: need,
            unit: "",
            mistakes: [
              {
                value: n(target)
                  .mul(n(V))
                  .div(n(p0).mul(n(V0))),
                why: t(
                  "The ball already holds air at $p_0$: only the rise needs strokes.",
                  "球内原来就有压强为 $p_0$ 的空气：只有增加的部分需要打入。",
                ),
              },
            ],
            solution: t(
              `By Boyle's law for all the final air, $p_0(V + NV_0) = pV$, so

$$N = \\frac{(p - p_0)V}{p_0V_0} = \\frac{(${target} - ${p0})\\times${V}}{${p0}\\times${V0}} ${approx(need)} ${show(need)}.$$

**Check.** $p_0(V + NV_0) = ${p0}\\times(${V} + ${show(need)}\\times${V0}) = ${show(n(p0).mul(n(V).add(need.mul(n(V0)))))} = ${target}\\times${V}$. ✓`,
              `对最后的全部空气用玻意耳定律，$p_0(V + NV_0) = pV$，所以

$$N = \\frac{(p - p_0)V}{p_0V_0} = \\frac{(${target} - ${p0})\\times${V}}{${p0}\\times${V0}} ${approx(need)} ${show(need)}.$$

**检验。** $p_0(V + NV_0) = ${p0}\\times(${V} + ${show(need)}\\times${V0}) = ${show(n(p0).mul(n(V).add(need.mul(n(V0)))))} = ${target}\\times${V}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const pumpHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Pumping out: the pressure after two strokes and the mass left", "抽气：两次后的压强与剩余质量"),
  explanation: pumpExplanation,
  generate(rng) {
    const [V, V0, , target] = rng.cycle(pumpCases);
    const p = n(target);
    const factor = n(V).div(n(V).add(n(V0)));
    const p1 = p.mul(factor);
    const p2 = p1.mul(factor);
    const left = factor.pow(2).mul(n(100));
    return multistep(
      {
        prompt: t(
          `A rigid vessel of volume $${qty(V, "L")}$ holds gas at $${target}\\times10^5\\ \\mathrm{Pa}$. A pump of volume $${qty(V0, "L")}$ draws gas out: in each stroke the gas spreads into the pump, and the pump's gas is then expelled. The temperature stays constant.`,
          `容积为 $${qty(V, "L")}$ 的刚性容器内气体压强为 $${target}\\times10^5\\ \\mathrm{Pa}$。用容积为 $${qty(V0, "L")}$ 的抽气筒抽气：每次气体先膨胀到抽气筒中，再把抽气筒中的气体排出。温度保持不变。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the pressure in the vessel after two strokes, in units of $10^5\\ \\mathrm{Pa}$?",
              "抽气两次后容器内的压强是多少？（以 $10^5\\ \\mathrm{Pa}$ 为单位）",
            ),
            answer: p2,
            unit: "",
            mistakes: [
              {
                value: p.mul(n(V).sub(n(V0).mul(n(2)))).div(n(V)),
                why: t(
                  "The pump removes a share of what is left each time, not a fixed amount.",
                  "每次抽走的是剩余气体的一定比例，不是固定的量。",
                ),
              },
            ],
            solution: t(
              `In each stroke the gas left in the vessel expands from $V$ to $V + V_0$, so by Boyle's law its pressure becomes $\\frac{V}{V + V_0} = ${show(factor)}$ of what it was. After one stroke $p_1 = ${show(p1)}$; after two,

$$p_2 = p\\left(\\frac{V}{V + V_0}\\right)^2 = ${target}\\times${show(factor)}^2 ${approx(p2)} ${show(p2)}\\times10^5\\ \\mathrm{Pa}.$$

**Check.** The pressure falls by a constant factor each stroke, so it never reaches zero. ✓`,
              `每抽一次，容器中剩下的气体从 $V$ 膨胀到 $V + V_0$，由玻意耳定律，压强变为原来的 $\\frac{V}{V + V_0} = ${show(factor)}$。抽一次后 $p_1 = ${show(p1)}$；抽两次后

$$p_2 = p\\left(\\frac{V}{V + V_0}\\right)^2 = ${target}\\times${show(factor)}^2 ${approx(p2)} ${show(p2)}\\times10^5\\ \\mathrm{Pa}.$$

**检验。** 每次压强按相同比例减小，永远不会减为零。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What percentage of the original mass of gas remains in the vessel after the two strokes?",
              "抽气两次后，容器内剩余气体的质量是原来的百分之几？",
            ),
            answer: left,
            unit: "%",
            mistakes: [{ value: factor.mul(n(100)), why: t("That is after one stroke; there were two.", "那是抽一次后的；共抽了两次。") }],
            solution: t(
              `At the same volume and temperature, the mass of gas is in proportion to its pressure:

$$\\frac{m_2}{m} = \\frac{p_2}{p} = ${show(factor)}^2 ${approx(left.div(n(100)))} ${show(left.div(n(100)))} = ${qty(left, "%")}.$$

**Check.** Each stroke keeps $${show(factor.mul(n(100)))}\\%$ of what was there, twice over. ✓`,
              `体积和温度相同时，气体质量与压强成正比：

$$\\frac{m_2}{m} = \\frac{p_2}{p} = ${show(factor)}^2 ${approx(left.div(n(100)))} ${show(left.div(n(100)))} = ${qty(left, "%")}.$$

**检验。** 每次保留原有的 $${show(factor.mul(n(100)))}\\%$，连续两次。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoInflatingAndPumpingOut asks a gas whose mass changes as it is inflated or pumped out. */
export const gaokaoInflatingAndPumpingOut = examTopic(
  "gaokao-inflating-and-pumping-out",
  t("Gaokao: Inflating and Pumping Out", "高考：打气与抽气问题"),
  t(
    "Exam questions on a vessel inflated by a pump or pumped out: the pressure after some strokes, the strokes needed, and the mass of gas left.",
    "打气与抽气的高考题：若干次后的压强、所需的次数和剩余气体的质量。",
  ),
  "thermal",
  ["boyles-law"],
  [],
  t(
    "When gas enters or leaves, choose one mass of gas and follow it: the papers' pump questions test exactly that choice.",
    "气体进出容器时，要选定一定质量的气体并追踪它：高考的打气抽气题考查的正是这一选择。",
  ),
  [pumpKp, pumpHarderKp],
);

// Light in a semicircular block

const blockCases = [
  ["1.5", 6],
  ["2", 10],
  ["1.25", 5],
  ["1.6", 8],
  ["1.5", 9],
  ["2", 6],
  ["1.25", 10],
  ["1.6", 4],
  ["1.5", 12],
  ["2", 8],
  ["1.25", 15],
  ["1.6", 12],
] as const;

const blockExplanation = t(
  `Light falls perpendicularly on the flat face of a semicircular glass block of radius $R$, at a distance $d$ from the centre $O$. It goes straight on and meets the curved face, where the normal is the radius, at an angle of incidence $i$ with

$$\\sin i = \\frac{d}{R}.$$

It leaves the curved face only if $i < C$, where $\\sin C = \\frac{1}{n}$: so only light entering within $d < \\frac{R}{n}$ of the centre gets out there. Inside the glass, light travels at $v = \\frac{c}{n}$.

> **Watch out.** At the flat face, light at normal incidence is not bent; the angle that matters is at the curved face, measured from the radius.`,
  `光垂直射到半径为 $R$ 的半圆形玻璃砖的平面上，入射点到圆心 $O$ 的距离为 $d$。光直线前进到达圆弧面，那里的法线就是半径，入射角 $i$ 满足

$$\\sin i = \\frac{d}{R}.$$

只有 $i < C$（$\\sin C = \\frac{1}{n}$）时光才能从圆弧面射出：所以只有在距圆心 $d < \\frac{R}{n}$ 范围内射入的光能从那里射出。光在玻璃中的速度为 $v = \\frac{c}{n}$。

> **注意。** 在平面上垂直入射的光不偏折；要看的是圆弧面上的入射角，从半径量起。`,
);

const blockScene = (idx: string, R: number): Text =>
  t(
    `A semicircular glass block of radius $R = ${qty(R, "cm")}$ has refractive index $n = ${idx}$. Parallel light falls perpendicularly on its whole flat face. Take $c = 3.0\\times10^8\\ \\mathrm{m/s}$.`,
    `半径 $R = ${qty(R, "cm")}$ 的半圆形玻璃砖折射率 $n = ${idx}$。一束平行光垂直照射在它的整个平面上。取 $c = 3.0\\times10^8\\ \\mathrm{m/s}$。`,
  );

const blockKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The critical angle and the width of light that gets out", "临界角与能射出的光束宽度"),
  explanation: blockExplanation,
  generate(rng) {
    const [idx, R] = rng.cycle(blockCases);
    const sinC = n(1).div(n(idx));
    const width = n(2 * R).div(n(idx));
    return multistep({ prompt: blockScene(idx, R) }, [
      part(
        quantityProblem({
          prompt: t("What is the sine of the critical angle of the glass?", "玻璃的临界角的正弦值是多少？"),
          answer: sinC,
          unit: "",
          mistakes: [{ value: n(idx), why: t("$\\sin C = \\frac{1}{n}$, less than 1.", "$\\sin C = \\frac{1}{n}$，小于 1。") }],
          solution: t(
            `Light from glass into air is totally reflected beyond the critical angle, where the refracted ray grazes the surface, $n\\sin C = \\sin 90^\\circ$:

$$\\sin C = \\frac{1}{n} = \\frac{1}{${idx}} ${approx(sinC)} ${show(sinC)}.$$

**Check.** The larger $n$, the smaller $C$, and the more easily light is trapped. ✓`,
            `光从玻璃射向空气，入射角大于临界角时发生全反射；临界角时折射光沿界面掠过，$n\\sin C = \\sin 90^\\circ$：

$$\\sin C = \\frac{1}{n} = \\frac{1}{${idx}} ${approx(sinC)} ${show(sinC)}.$$

**检验。** $n$ 越大，$C$ 越小，光越容易被“困住”。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            "How wide is the band of the flat face through which the light can leave the curved face?",
            "平面上有多宽范围内射入的光能从圆弧面射出？",
          ),
          answer: width,
          unit: "cm",
          mistakes: [
            {
              value: n(R).div(n(idx)),
              why: t(
                "Light can enter on either side of the centre: the band is $2\\cdot\\frac{R}{n}$.",
                "圆心两侧都有光射入：宽度为 $2\\cdot\\frac{R}{n}$。",
              ),
            },
          ],
          solution: t(
            `Light entering at $d$ from the centre meets the curved face at $\\sin i = \\frac{d}{R}$, and leaves if $\\sin i < \\sin C$, that is $d < \\frac{R}{n} = ${show(n(R).div(n(idx)))}\\ \\mathrm{cm}$. On both sides of the centre,

$$w = \\frac{2R}{n} = \\frac{2\\times${R}}{${idx}} ${approx(width)} ${qty(width, "cm")}.$$

**Check.** It is less than the whole face, $2R = ${2 * R}\\ \\mathrm{cm}$: light near the edges is totally reflected. ✓`,
            `在距圆心 $d$ 处射入的光到达圆弧面时 $\\sin i = \\frac{d}{R}$，当 $\\sin i < \\sin C$，即 $d < \\frac{R}{n} = ${show(n(R).div(n(idx)))}\\ \\mathrm{cm}$ 时能射出。圆心两侧都算上，

$$w = \\frac{2R}{n} = \\frac{2\\times${R}}{${idx}} ${approx(width)} ${qty(width, "cm")}.$$

**检验。** 它小于整个平面 $2R = ${2 * R}\\ \\mathrm{cm}$：靠近边缘的光发生了全反射。✓`,
          ),
        }),
      ),
    ]);
  },
};

const blockHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The time through the glass and the angle of a ray that leaves", "光在玻璃中的时间与出射光线的折射角"),
  explanation: blockExplanation,
  generate(rng) {
    const [idx, R] = rng.cycle(blockCases);
    const d = n(R).div(n(2)).div(n(idx));
    const sinOut = n(idx).mul(d).div(n(R));
    const time = n(idx)
      .mul(n(R).div(n(100)))
      .div(n(3))
      .mul(n(10));
    return multistep({ prompt: blockScene(idx, R) }, [
      part(
        quantityProblem({
          prompt: t(
            "How long does the ray through the centre take to cross the block, in nanoseconds?",
            "通过圆心的那条光线穿过玻璃砖需要多长时间？（以纳秒为单位）",
          ),
          answer: time,
          unit: "ns",
          mistakes: [
            {
              value: n(R).div(n(100)).div(n(3)).mul(n(10)),
              why: t("Light in glass is slower, $v = \\frac{c}{n}$.", "光在玻璃中更慢，$v = \\frac{c}{n}$。"),
            },
          ],
          solution: t(
            `The ray through the centre goes along a radius, $R = ${show(n(R).div(n(100)))}\\ \\mathrm{m}$, at $v = \\frac{c}{n}$:

$$t = \\frac{nR}{c} = \\frac{${idx}\\times${show(n(R).div(n(100)))}}{3.0\\times10^8}\\ \\mathrm{s} ${approx(time)} ${qty(time, "ns")}.$$

**Check.** In air the same path would take $${show(n(R).div(n(100)).div(n(3)).mul(n(10)))}\\ \\mathrm{ns}$, $n$ times less. ✓`,
            `通过圆心的光线沿半径传播，路程 $R = ${show(n(R).div(n(100)))}\\ \\mathrm{m}$，速度 $v = \\frac{c}{n}$：

$$t = \\frac{nR}{c} = \\frac{${idx}\\times${show(n(R).div(n(100)))}}{3.0\\times10^8}\\ \\mathrm{s} ${approx(time)} ${qty(time, "ns")}.$$

**检验。** 在空气中同样的路程只需 $${show(n(R).div(n(100)).div(n(3)).mul(n(10)))}\\ \\mathrm{ns}$，是它的 $\\frac{1}{n}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t(
            `A ray enters $${qty(d, "cm")}$ from the centre. What is the sine of its angle of refraction as it leaves the curved face?`,
            `一条光线在距圆心 $${qty(d, "cm")}$ 处射入。它从圆弧面射出时折射角的正弦值是多少？`,
          ),
          answer: sinOut,
          unit: "",
          mistakes: [
            {
              value: d.div(n(R)),
              why: t("That is the angle in the glass; in air it is larger: multiply by $n$.", "那是玻璃中的角；空气中的角更大：要乘 $n$。"),
            },
          ],
          solution: t(
            `At the curved face, $\\sin i = \\frac{d}{R} = \\frac{${show(d)}}{${R}} = ${show(d.div(n(R)))}$, less than $\\sin C$, so the ray leaves. Going from glass into air,

$$\\sin r = n\\sin i = ${idx}\\times${show(d.div(n(R)))} ${approx(sinOut)} ${show(sinOut)}.$$

**Check.** It is less than 1, as it must be for a ray inside the critical angle; and the ray bends away from the normal. ✓`,
            `在圆弧面上 $\\sin i = \\frac{d}{R} = \\frac{${show(d)}}{${R}} = ${show(d.div(n(R)))}$，小于 $\\sin C$，光能射出。从玻璃射入空气，

$$\\sin r = n\\sin i = ${idx}\\times${show(d.div(n(R)))} ${approx(sinOut)} ${show(sinOut)}.$$

**检验。** 它小于 1，因为入射角小于临界角；光线偏离法线。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoLightInASemicircularBlock asks light through a semicircular glass block: the critical angle, the band that gets out, and times and angles. */
export const gaokaoLightInASemicircularBlock = examTopic(
  "gaokao-light-in-a-semicircular-block",
  t("Gaokao: Light in a Semicircular Block", "高考：半圆形玻璃砖中的光"),
  t(
    "Exam questions on light through a semicircular glass block: the critical angle, the band of light that leaves the curved face, the time through the glass and the angle of a ray that leaves.",
    "半圆形玻璃砖的高考题：临界角、能从圆弧面射出的光束宽度、光在玻璃中的时间和出射光线的折射角。",
  ),
  "waves-and-optics",
  ["total-internal-reflection", "refractive-index-and-speed"],
  ["snells-law"],
  t(
    "On a curved face the normal is the radius: the papers use a half-cylinder to make the angle of incidence a matter of geometry.",
    "圆弧面上的法线就是半径：高考用半圆形玻璃砖把入射角变成几何问题。",
  ),
  [blockKp, blockHarderKp],
);

// A spring oscillator

const springCases = [
  [100, "0.25", 5],
  [400, 1, 10],
  [50, "0.5", 4],
  [200, "0.5", 5],
  [100, 1, 10],
  [800, 2, 5],
  [25, "0.25", 8],
  [300, "0.75", 6],
  [160, "0.4", 5],
  [500, "0.5", 2],
  [40, "0.1", 5],
  [250, 1, 4],
] as const;

const springExplanation = t(
  `A block of mass $m$ on a spring of stiffness $k$ oscillates in simple harmonic motion about its equilibrium position, the restoring force being $F = -kx$:

$$T = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad a_{\\max} = \\frac{kA}{m}, \\qquad v_{\\max} = A\\sqrt{\\frac{k}{m}}.$$

The acceleration is greatest at the ends and the speed greatest at the equilibrium position. For a **vertical** spring the equilibrium position is where the spring is stretched by $\\frac{mg}{k}$, and the motion is the same about that point; a block released where the spring is unstretched has amplitude $A = \\frac{mg}{k}$.

> **Watch out.** The period depends on $m$ and $k$ only, not on the amplitude, nor on whether the spring hangs or lies flat.`,
  `质量为 $m$ 的物块连在劲度系数为 $k$ 的弹簧上，在平衡位置附近做简谐运动，回复力 $F = -kx$：

$$T = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad a_{\\max} = \\frac{kA}{m}, \\qquad v_{\\max} = A\\sqrt{\\frac{k}{m}}.$$

在两端加速度最大，在平衡位置速度最大。**竖直**弹簧振子的平衡位置在弹簧伸长 $\\frac{mg}{k}$ 处，物块绕该点做同样的简谐运动；在弹簧原长处由静止释放的物块，振幅 $A = \\frac{mg}{k}$。

> **注意。** 周期只由 $m$ 和 $k$ 决定，与振幅无关，与弹簧竖直放还是水平放也无关。`,
);

const springKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The period and the greatest acceleration", "周期与最大加速度"),
  explanation: springExplanation,
  generate(rng) {
    const [k, m, A] = rng.cycle(springCases);
    const T = sci(2 * Math.PI * Math.sqrt(Number(m) / k));
    const amax = n(k)
      .mul(n(A).div(n(100)))
      .div(n(m));
    return multistep(
      {
        prompt: t(
          `A block of mass $${qty(m, "kg")}$ on a smooth horizontal surface is fixed to a spring of stiffness $${qty(k, "N/m")}$. It is pulled $${qty(A, "cm")}$ from its equilibrium position and released.`,
          `光滑水平面上质量为 $${qty(m, "kg")}$ 的物块与劲度系数为 $${qty(k, "N/m")}$ 的弹簧相连。把它从平衡位置拉开 $${qty(A, "cm")}$ 后由静止释放。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the period of the oscillation?", "振动的周期是多少？"),
            answer: T,
            unit: "s",
            mistakes: [
              {
                value: sci(2 * Math.PI * Math.sqrt(k / Number(m))),
                why: t("$T = 2\\pi\\sqrt{\\frac{m}{k}}$: mass over stiffness.", "$T = 2\\pi\\sqrt{\\frac{m}{k}}$：质量在分子上。"),
              },
            ],
            solution: t(
              `A spring oscillator has

$$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${m}}{${k}}} ${approx(T)} ${qty(T, "s")}.$$

The amplitude, $${A}\\ \\mathrm{cm}$, does not enter.

**Check.** A heavier block or a softer spring would make it slower, as $\\frac{m}{k}$ grows. ✓`,
              `弹簧振子的周期

$$T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{${m}}{${k}}} ${approx(T)} ${qty(T, "s")}.$$

振幅 $${A}\\ \\mathrm{cm}$ 不影响周期。

**检验。** 物块越重或弹簧越软，$\\frac{m}{k}$ 越大，振动越慢。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the block's greatest acceleration?", "物块的最大加速度是多大？"),
            answer: amax,
            unit: "m/s^2",
            mistakes: [{ value: n(k).mul(n(A)).div(n(m)), why: t("Change centimetres to metres.", "厘米要换算成米。") }],
            solution: t(
              `The acceleration is greatest at the ends, where the spring's force is $kA$, with $A = ${show(n(A).div(n(100)))}\\ \\mathrm{m}$:

$$a_{\\max} = \\frac{kA}{m} = \\frac{${k}\\times${show(n(A).div(n(100)))}}{${m}} ${approx(amax)} ${qty(amax, "m/s^2")}.$$

**Check.** $a_{\\max} = \\omega^2A$ with $\\omega^2 = \\frac{k}{m} = ${show(n(k).div(n(m)))}\\ \\mathrm{s^{-2}}$. ✓`,
              `在两端加速度最大，弹力为 $kA$，$A = ${show(n(A).div(n(100)))}\\ \\mathrm{m}$：

$$a_{\\max} = \\frac{kA}{m} = \\frac{${k}\\times${show(n(A).div(n(100)))}}{${m}} ${approx(amax)} ${qty(amax, "m/s^2")}.$$

**检验。** $a_{\\max} = \\omega^2A$，$\\omega^2 = \\frac{k}{m} = ${show(n(k).div(n(m)))}\\ \\mathrm{s^{-2}}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const springHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("A vertical spring released unstretched: amplitude and greatest speed", "竖直弹簧在原长处释放：振幅与最大速度"),
  explanation: springExplanation,
  generate(rng) {
    const [k, m] = rng.cycle(springCases);
    const A = n(m).mul(n(10)).div(n(k));
    const vmax = sci(A.toNumber() * Math.sqrt(k / Number(m)));
    return multistep(
      {
        prompt: t(
          `A block of mass $${qty(m, "kg")}$ hangs from a vertical spring of stiffness $${qty(k, "N/m")}$. It is held where the spring is unstretched and released from rest. Take $g = ${qty(10, "m/s^2")}$.`,
          `质量为 $${qty(m, "kg")}$ 的物块挂在劲度系数为 $${qty(k, "N/m")}$ 的竖直弹簧下端。把物块托到弹簧原长处，由静止释放。取 $g = ${qty(10, "m/s^2")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the amplitude of the oscillation, in centimetres?", "振动的振幅是多少厘米？"),
            answer: A.mul(n(100)),
            unit: "cm",
            mistakes: [
              {
                value: A.mul(n(200)),
                why: t(
                  "That is the whole range, from top to bottom; the amplitude is half of it.",
                  "那是从最高点到最低点的整个范围；振幅是它的一半。",
                ),
              },
            ],
            solution: t(
              `The equilibrium position is where the spring holds the weight, stretched by $\\frac{mg}{k}$. The block starts at rest $\\frac{mg}{k}$ above it, so that is the amplitude:

$$A = \\frac{mg}{k} = \\frac{${m}\\times10}{${k}} = ${show(A)}\\ \\mathrm{m} ${approx(A.mul(n(100)))} ${qty(A.mul(n(100)), "cm")}.$$

**Check.** At the bottom the spring is stretched $2A$ and pulls up with $2mg$: the block's acceleration there is $g$ upward, matching $g$ downward at the top. ✓`,
              `平衡位置在弹簧弹力等于重力处，伸长量为 $\\frac{mg}{k}$。物块在它上方 $\\frac{mg}{k}$ 处由静止开始运动，所以振幅

$$A = \\frac{mg}{k} = \\frac{${m}\\times10}{${k}} = ${show(A)}\\ \\mathrm{m} ${approx(A.mul(n(100)))} ${qty(A.mul(n(100)), "cm")}.$$

**检验。** 在最低点弹簧伸长 $2A$，弹力为 $2mg$：加速度为向上的 $g$，与最高点向下的 $g$ 对称。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the block's greatest speed?", "物块的最大速度是多大？"),
            answer: vmax,
            unit: "m/s",
            mistakes: [
              {
                value: sci(Math.sqrt(2 * 10 * A.toNumber())),
                why: t("The spring's force also acts: the block does not fall freely.", "弹簧弹力也在作用：物块不是自由下落。"),
              },
            ],
            solution: t(
              `The speed is greatest at the equilibrium position, $v_{\\max} = A\\omega$, with $\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{${show(n(k).div(n(m)))}}\\ \\mathrm{s^{-1}}$:

$$v_{\\max} = A\\sqrt{\\frac{k}{m}} = ${show(A)}\\times\\sqrt{${show(n(k).div(n(m)))}} ${approx(vmax)} ${qty(vmax, "m/s")}.$$

**Check.** By energy, $mgA = \\tfrac{1}{2}kA^2 + \\tfrac{1}{2}mv_{\\max}^2$ gives $v_{\\max}^2 = gA = ${show(A.mul(n(10)))}$, and $${show(vmax)}^2 ${approx(A.mul(n(10)))} ${show(A.mul(n(10)))}$. ✓`,
              `在平衡位置速度最大，$v_{\\max} = A\\omega$，$\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{${show(n(k).div(n(m)))}}\\ \\mathrm{s^{-1}}$：

$$v_{\\max} = A\\sqrt{\\frac{k}{m}} = ${show(A)}\\times\\sqrt{${show(n(k).div(n(m)))}} ${approx(vmax)} ${qty(vmax, "m/s")}.$$

**检验。** 由能量守恒 $mgA = \\tfrac{1}{2}kA^2 + \\tfrac{1}{2}mv_{\\max}^2$，得 $v_{\\max}^2 = gA = ${show(A.mul(n(10)))}$，而 $${show(vmax)}^2 ${approx(A.mul(n(10)))} ${show(A.mul(n(10)))}$。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoSpringOscillator asks a spring oscillator, horizontal and vertical. */
export const gaokaoSpringOscillator = examTopic(
  "gaokao-spring-oscillator",
  t("Gaokao: The Spring Oscillator", "高考：弹簧振子"),
  t(
    "Exam questions on a spring oscillator: the period, the greatest acceleration, and the amplitude and greatest speed of a vertical spring released unstretched.",
    "弹簧振子的高考题：周期、最大加速度，以及竖直弹簧在原长处释放时的振幅和最大速度。",
  ),
  "mechanics",
  ["mass-on-a-spring"],
  ["simple-harmonic-motion"],
  t(
    "Symmetry about the equilibrium position answers most spring questions: the papers test it with a hanging spring.",
    "关于平衡位置的对称性能解决大多数弹簧振子问题：高考常用竖直弹簧来考查。",
  ),
  [springKp, springHarderKp],
);

// Interference of two sources

const sourceCases = [
  ["4.0", "1.0", "5.0", "3.0"],
  ["6.0", "2.0", "7.0", "3.0"],
  ["5.0", "1.0", "4.5", "2.0"],
  ["3.0", "0.5", "4.0", "2.5"],
  ["8.0", "2.0", "9.0", "5.0"],
  ["4.5", "1.0", "6.0", "3.5"],
  ["10.0", "2.0", "11.0", "4.0"],
  ["7.0", "1.0", "8.0", "4.5"],
  ["5.0", "2.0", "5.0", "1.0"],
  ["3.5", "1.0", "5.0", "2.0"],
  ["6.0", "1.5", "7.5", "4.5"],
  ["9.0", "2.0", "10.0", "3.0"],
] as const;

const sourceExplanation = t(
  `Two sources vibrating **in step**, with the same wavelength $\\lambda$, send waves that meet at a point $P$ with a path difference $\\Delta r = |r_1 - r_2|$:

- **strengthened** where $\\Delta r = k\\lambda$, the amplitude being $A_1 + A_2$;
- **weakened** where $\\Delta r = (k + \\tfrac{1}{2})\\lambda$, the amplitude being $|A_1 - A_2|$.

On the segment between sources $d$ apart, the path difference runs from $-d$ to $d$, so the strengthened points are those with $|k\\lambda| < d$, half a wavelength apart.

> **Watch out.** A strengthened point is not always at the top: it oscillates with the larger amplitude, passing through zero like every other point.`,
  `两个**振动步调一致**、波长都为 $\\lambda$ 的波源发出的波在 $P$ 点相遇，路程差为 $\\Delta r = |r_1 - r_2|$：

- $\\Delta r = k\\lambda$ 处振动**加强**，振幅为 $A_1 + A_2$；
- $\\Delta r = (k + \\tfrac{1}{2})\\lambda$ 处振动**减弱**，振幅为 $|A_1 - A_2|$。

在相距 $d$ 的两波源之间的连线上，路程差从 $-d$ 变到 $d$，所以加强点是满足 $|k\\lambda| < d$ 的点，相邻两个相距半个波长。

> **注意。** 加强点并不总在波峰：它以较大的振幅振动，也会经过平衡位置。`,
);

const sourceKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("Path difference and the amplitude at a point", "路程差与某点的振幅"),
  explanation: sourceExplanation,
  generate(rng) {
    const [d, lam, r1, r2] = rng.cycle(sourceCases);
    const A1 = rng.pick([2, 3, 4]);
    const A2 = A1 + rng.pick([1, 2]);
    const k = n(r1).sub(n(r2)).abs().div(n(lam));
    const strong = k.toNumber() % 1 === 0;
    const amp = strong ? A1 + A2 : A2 - A1;
    return multistep(
      {
        prompt: t(
          `Two wave sources $S_1$ and $S_2$, $${qty(d, "m")}$ apart, vibrate in step and send waves of wavelength $${qty(lam, "m")}$ and amplitudes $${A1}\\ \\mathrm{cm}$ and $${A2}\\ \\mathrm{cm}$ through the same medium. Point $P$ is $${qty(r1, "m")}$ from $S_1$ and $${qty(r2, "m")}$ from $S_2$.`,
          `相距 $${qty(d, "m")}$ 的两个波源 $S_1$、$S_2$ 振动步调一致，在同一介质中发出波长为 $${qty(lam, "m")}$、振幅分别为 $${A1}\\ \\mathrm{cm}$ 和 $${A2}\\ \\mathrm{cm}$ 的波。$P$ 点到 $S_1$ 的距离为 $${qty(r1, "m")}$，到 $S_2$ 的距离为 $${qty(r2, "m")}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("How many wavelengths is the path difference at $P$?", "$P$ 点的路程差是波长的多少倍？"),
            answer: k,
            unit: "",
            mistakes: [{ value: n(r1).sub(n(r2)).abs(), why: t("Divide the path difference by the wavelength.", "路程差还要除以波长。") }],
            solution: t(
              `The path difference is $|r_1 - r_2| = |${r1} - ${r2}| = ${show(n(r1).sub(n(r2)).abs())}\\ \\mathrm{m}$, so

$$\\frac{\\Delta r}{\\lambda} = \\frac{${show(n(r1).sub(n(r2)).abs())}}{${lam}} ${approx(k)} ${show(k)}.$$

**Check.** ${strong ? "A whole number: $P$ is a point of strengthening." : "A whole number and a half: $P$ is a point of weakening."} ✓`,
              `路程差 $|r_1 - r_2| = |${r1} - ${r2}| = ${show(n(r1).sub(n(r2)).abs())}\\ \\mathrm{m}$，所以

$$\\frac{\\Delta r}{\\lambda} = \\frac{${show(n(r1).sub(n(r2)).abs())}}{${lam}} ${approx(k)} ${show(k)}.$$

**检验。** ${strong ? "是整数：$P$ 是振动加强点。" : "是整数加二分之一：$P$ 是振动减弱点。"}✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the amplitude of the oscillation at $P$?", "$P$ 点振动的振幅是多少？"),
            answer: n(amp),
            unit: "cm",
            mistakes: [
              {
                value: n(strong ? A2 - A1 : A1 + A2),
                why: t(
                  strong
                    ? "A whole number of wavelengths: the waves arrive in step and add."
                    : "Half a wavelength over: the waves arrive opposite and subtract.",
                  strong ? "路程差是波长的整数倍：两列波同步到达，振幅相加。" : "多出半个波长：两列波反相到达，振幅相减。",
                ),
              },
            ],
            solution: t(
              `${
                strong
                  ? `The path difference is a whole number of wavelengths, so the two waves arrive in step and their amplitudes add:

$$A = A_1 + A_2 = ${A1} + ${A2} = ${qty(amp, "cm")}.$$`
                  : `The path difference is a whole number and a half of wavelengths, so the two waves arrive in opposite phase and their amplitudes subtract:

$$A = |A_1 - A_2| = |${A1} - ${A2}| = ${qty(amp, "cm")}.$$`
              }

**Check.** Every point's amplitude lies between $|A_1 - A_2| = ${A2 - A1}\\ \\mathrm{cm}$ and $A_1 + A_2 = ${A1 + A2}\\ \\mathrm{cm}$. ✓`,
              `${
                strong
                  ? `路程差是波长的整数倍，两列波同步到达，振幅相加：

$$A = A_1 + A_2 = ${A1} + ${A2} = ${qty(amp, "cm")}.$$`
                  : `路程差是波长的整数倍加半个波长，两列波反相到达，振幅相减：

$$A = |A_1 - A_2| = |${A1} - ${A2}| = ${qty(amp, "cm")}.$$`
              }

**检验。** 各点振幅都介于 $|A_1 - A_2| = ${A2 - A1}\\ \\mathrm{cm}$ 和 $A_1 + A_2 = ${A1 + A2}\\ \\mathrm{cm}$ 之间。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const lineCases = [
  ["4.0", "1.0"],
  ["5.0", "2.0"],
  ["3.0", "0.8"],
  ["6.0", "1.6"],
  ["2.5", "1.0"],
  ["7.0", "2.0"],
  ["4.5", "1.2"],
  ["3.6", "1.0"],
  ["5.5", "1.5"],
  ["8.0", "3.0"],
  ["2.0", "0.6"],
  ["9.0", "2.5"],
] as const;

const sourceHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Points of strengthening between the sources", "两波源连线上的加强点"),
  explanation: sourceExplanation,
  generate(rng) {
    const [d, lam] = rng.cycle(lineCases);
    const kmax = Math.ceil(Number(d) / Number(lam)) - 1;
    const count = 2 * kmax + 1;
    const gap = n(lam).div(n(2));
    return multistep(
      {
        prompt: t(
          `Two wave sources $S_1$ and $S_2$, $${qty(d, "m")}$ apart, vibrate in step and send waves of wavelength $${qty(lam, "m")}$ through the same medium.`,
          `相距 $${qty(d, "m")}$ 的两个波源 $S_1$、$S_2$ 振动步调一致，在同一介质中发出波长为 $${qty(lam, "m")}$ 的波。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "How many points of strengthening lie on the segment between the sources (not counting the sources themselves)?",
              "两波源连线上（不含波源）有几个振动加强点？",
            ),
            answer: n(count),
            unit: "",
            mistakes: [
              {
                value: n(kmax + 1),
                why: t("Count both sides of the midpoint, and the midpoint itself.", "中点两侧都要数，中点本身也是加强点。"),
              },
            ],
            solution: t(
              `Between the sources the path difference runs from $-${d}$ to $${d}\\ \\mathrm{m}$. Strengthening needs $\\Delta r = k\\lambda$ with $|k\\lambda| < ${d}$, so $|k| < \\frac{${d}}{${lam}} = ${show(n(d).div(n(lam)))}$: $k = ${kmax === 0 ? "0" : `-${kmax}, \\dots, ${kmax}`}$, which is

$$2\\times${kmax} + 1 = ${count}\\ \\text{points}.$$

**Check.** They are half a wavelength apart, so they fill $${show(n(count - 1).mul(gap))}\\ \\mathrm{m}$, less than $${d}\\ \\mathrm{m}$. ✓`,
              `两波源之间，路程差从 $-${d}$ 变到 $${d}\\ \\mathrm{m}$。加强点满足 $\\Delta r = k\\lambda$ 且 $|k\\lambda| < ${d}$，所以 $|k| < \\frac{${d}}{${lam}} = ${show(n(d).div(n(lam)))}$：$k = ${kmax === 0 ? "0" : `-${kmax}, \\dots, ${kmax}`}$，共

$$2\\times${kmax} + 1 = ${count}\\ \\text{个}.$$

**检验。** 相邻加强点相距半个波长，它们占据 $${show(n(count - 1).mul(gap))}\\ \\mathrm{m}$，小于 $${d}\\ \\mathrm{m}$。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "How far is the point of weakening nearest the midpoint from the midpoint?",
              "离中点最近的振动减弱点到中点的距离是多少？",
            ),
            answer: n(lam).div(n(4)),
            unit: "m",
            mistakes: [
              {
                value: gap,
                why: t(
                  "Moving $x$ from the midpoint changes the path difference by $2x$: set $2x = \\frac{\\lambda}{2}$.",
                  "从中点移动 $x$，路程差改变 $2x$：令 $2x = \\frac{\\lambda}{2}$。",
                ),
              },
            ],
            solution: t(
              `At the midpoint $\\Delta r = 0$. A point $x$ from it is $x$ nearer one source and $x$ farther from the other, so $\\Delta r = 2x$. The first weakening needs $\\Delta r = \\frac{\\lambda}{2}$:

$$x = \\frac{\\lambda}{4} = \\frac{${lam}}{4} ${approx(n(lam).div(n(4)))} ${qty(n(lam).div(n(4)), "m")}.$$

**Check.** It lies halfway between the strengthening at the midpoint and the next one, $\\frac{\\lambda}{2} = ${show(gap)}\\ \\mathrm{m}$ away. ✓`,
              `中点处 $\\Delta r = 0$。离中点 $x$ 的点离一个波源近 $x$、离另一个远 $x$，所以 $\\Delta r = 2x$。第一个减弱点满足 $\\Delta r = \\frac{\\lambda}{2}$：

$$x = \\frac{\\lambda}{4} = \\frac{${lam}}{4} ${approx(n(lam).div(n(4)))} ${qty(n(lam).div(n(4)), "m")}.$$

**检验。** 它在中点的加强点与相邻加强点（相距 $\\frac{\\lambda}{2} = ${show(gap)}\\ \\mathrm{m}$）的正中间。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoTwoSourceInterference asks the interference of two sources in step: path differences, amplitudes and points of strengthening. */
export const gaokaoTwoSourceInterference = examTopic(
  "gaokao-two-source-interference",
  t("Gaokao: Interference of Two Sources", "高考：两列波的干涉"),
  t(
    "Exam questions on two sources in step: the path difference and amplitude at a point, the points of strengthening between them, and the nearest point of weakening.",
    "两个步调一致的波源的高考题：某点的路程差和振幅、两波源连线上的加强点，以及离中点最近的减弱点。",
  ),
  "waves-and-optics",
  ["superposition-and-interference"],
  [],
  t(
    "Whole wavelengths strengthen, half wavelengths weaken: the papers count the points and ask the amplitudes.",
    "路程差为整数个波长处加强、半个波长处减弱：高考考查点的个数和振幅。",
  ),
  [sourceKp, sourceHarderKp],
);

// Alpha decay in a magnetic field

const decayCases = [
  [92, 238, "4.27"],
  [88, 226, "4.87"],
  [84, 210, "5.41"],
  [86, 222, "5.59"],
  [90, 232, "4.08"],
  [94, 239, "5.24"],
  [95, 241, "5.64"],
  [84, 218, "6.12"],
  [83, 212, "6.21"],
  [90, 230, "4.77"],
  [92, 234, "4.86"],
  [88, 224, "5.79"],
] as const;

const decayExplanation = t(
  `A nucleus at rest in a uniform magnetic field emits an $\\alpha$ particle. **Momentum** is conserved: the two pieces fly apart with equal and opposite momenta $p$. Each circles in the field with radius $r = \\frac{p}{qB}$, so

$$\\frac{r_\\alpha}{r_{\\text{daughter}}} = \\frac{q_{\\text{daughter}}}{q_\\alpha} = \\frac{Z - 2}{2}.$$

Both are positive and move apart, so their circles touch **outside** each other; the larger circle is the $\\alpha$ particle's. With equal momenta, the kinetic energies $E_k = \\frac{p^2}{2m}$ go inversely as the masses, so the $\\alpha$ particle takes most of the energy released.

> **Watch out.** In $\\beta$ decay the electron is negative: the two circles then touch **inside** each other.`,
  `静止在匀强磁场中的原子核发生 $\\alpha$ 衰变。**动量**守恒：两部分以大小相等、方向相反的动量 $p$ 飞开。各自在磁场中做圆周运动，半径 $r = \\frac{p}{qB}$，所以

$$\\frac{r_\\alpha}{r_{\\text{新核}}} = \\frac{q_{\\text{新核}}}{q_\\alpha} = \\frac{Z - 2}{2}.$$

两者都带正电、反向运动，轨迹圆**外切**；大圆是 $\\alpha$ 粒子的轨迹。动量相等时，动能 $E_k = \\frac{p^2}{2m}$ 与质量成反比，所以 $\\alpha$ 粒子分得释放能量的大部分。

> **注意。** $\\beta$ 衰变中电子带负电：两个轨迹圆**内切**。`,
);

const decayKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("The ratio of the radii and of the kinetic energies", "半径之比与动能之比"),
  explanation: decayExplanation,
  generate(rng) {
    const [Z, A] = rng.cycle(decayCases);
    const radii = n(Z - 2).div(n(2));
    const energies = n(A - 4).div(n(4));
    return multistep(
      {
        prompt: t(
          `A nucleus with atomic number $${Z}$ and mass number $${A}$, at rest in a uniform magnetic field, undergoes $\\alpha$ decay; both products move perpendicular to the field.`,
          `静止在匀强磁场中、原子序数为 $${Z}$、质量数为 $${A}$ 的原子核发生 $\\alpha$ 衰变，两个产物都垂直于磁场方向运动。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t(
              "What is the ratio of the radius of the $\\alpha$ particle's circle to that of the new nucleus?",
              "$\\alpha$ 粒子与新核的轨迹半径之比是多少？",
            ),
            answer: radii,
            unit: "",
            mistakes: [
              {
                value: n(2).div(n(Z - 2)),
                why: t(
                  "$r = \\frac{p}{qB}$ with equal $p$: the smaller charge has the larger circle.",
                  "$r = \\frac{p}{qB}$，$p$ 相等：电荷量小的半径大。",
                ),
              },
            ],
            solution: t(
              `The nucleus was at rest, so the two products have equal and opposite momenta. The new nucleus has charge $${Z} - 2 = ${Z - 2}$ units and the $\\alpha$ particle $2$; with $r = \\frac{p}{qB}$,

$$\\frac{r_\\alpha}{r_{\\text{daughter}}} = \\frac{${Z - 2}}{2} ${approx(radii)} ${show(radii)}.$$

**Check.** The $\\alpha$ particle's circle is the larger, as its charge is far smaller. ✓`,
              `原子核原来静止，两个产物的动量大小相等、方向相反。新核电荷数为 $${Z} - 2 = ${Z - 2}$，$\\alpha$ 粒子为 $2$；由 $r = \\frac{p}{qB}$，

$$\\frac{r_\\alpha}{r_{\\text{新核}}} = \\frac{${Z - 2}}{2} ${approx(radii)} ${show(radii)}.$$

**检验。** $\\alpha$ 粒子的电荷量小得多，所以它的轨迹圆大。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t(
              "What is the ratio of the $\\alpha$ particle's kinetic energy to the new nucleus's?",
              "$\\alpha$ 粒子与新核的动能之比是多少？",
            ),
            answer: energies,
            unit: "",
            mistakes: [
              {
                value: n(4).div(n(A - 4)),
                why: t(
                  "$E_k = \\frac{p^2}{2m}$ with equal $p$: the lighter piece has more energy.",
                  "$E_k = \\frac{p^2}{2m}$，$p$ 相等：质量小的动能大。",
                ),
              },
            ],
            solution: t(
              `With equal momenta, $E_k = \\frac{p^2}{2m}$ goes inversely as the mass. Taking masses in proportion to mass numbers, $4$ for the $\\alpha$ particle and $${A} - 4 = ${A - 4}$ for the new nucleus,

$$\\frac{E_\\alpha}{E_{\\text{daughter}}} = \\frac{${A - 4}}{4} ${approx(energies)} ${show(energies)}.$$

**Check.** The $\\alpha$ particle carries the fraction $\\frac{${A - 4}}{${A}}$ of the energy, nearly all of it. ✓`,
              `动量相等时，$E_k = \\frac{p^2}{2m}$ 与质量成反比。质量按质量数计，$\\alpha$ 粒子为 $4$，新核为 $${A} - 4 = ${A - 4}$，

$$\\frac{E_\\alpha}{E_{\\text{新核}}} = \\frac{${A - 4}}{4} ${approx(energies)} ${show(energies)}.$$

**检验。** $\\alpha$ 粒子分得能量的 $\\frac{${A - 4}}{${A}}$，几乎是全部。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

const decayHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("The energy released and the mass defect", "释放的核能与质量亏损"),
  explanation: decayExplanation,
  generate(rng) {
    const [Z, A, Ea] = rng.cycle(decayCases);
    const Ed = n(Ea)
      .mul(n(4))
      .div(n(A - 4));
    const total = n(Ea).add(Ed);
    const defect = total.div(n("931.5"));
    return multistep(
      {
        prompt: t(
          `A nucleus with atomic number $${Z}$ and mass number $${A}$, at rest, undergoes $\\alpha$ decay, and the $\\alpha$ particle's kinetic energy is $${qty(Ea, "MeV")}$. All the energy released becomes the kinetic energy of the products. Take $1\\ \\mathrm{u}$ as $931.5\\ \\mathrm{MeV}$.`,
          `原子序数为 $${Z}$、质量数为 $${A}$ 的静止原子核发生 $\\alpha$ 衰变，$\\alpha$ 粒子的动能为 $${qty(Ea, "MeV")}$。释放的核能全部转化为产物的动能。$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$。`,
        ),
      },
      [
        part(
          quantityProblem({
            prompt: t("What is the total energy released in the decay?", "衰变中释放的总能量是多少？"),
            answer: total,
            unit: "MeV",
            mistakes: [{ value: n(Ea), why: t("The new nucleus recoils with some kinetic energy too.", "新核反冲也有动能。") }],
            solution: t(
              `The new nucleus recoils with equal and opposite momentum, so its kinetic energy is $\\frac{4}{${A - 4}}$ of the $\\alpha$ particle's: $E_{\\text{daughter}} = ${Ea}\\times\\frac{4}{${A - 4}} = ${show(Ed)}\\ \\mathrm{MeV}$. In all,

$$\\Delta E = E_\\alpha + E_{\\text{daughter}} = ${Ea} + ${show(Ed)} ${approx(total)} ${qty(total, "MeV")}.$$

**Check.** $E_\\alpha = \\frac{${A - 4}}{${A}}\\Delta E = ${show(total.mul(n(A - 4)).div(n(A)))}\\ \\mathrm{MeV}$, as given. ✓`,
              `新核以大小相等、方向相反的动量反冲，动能是 $\\alpha$ 粒子的 $\\frac{4}{${A - 4}}$：$E_{\\text{新核}} = ${Ea}\\times\\frac{4}{${A - 4}} = ${show(Ed)}\\ \\mathrm{MeV}$。总共

$$\\Delta E = E_\\alpha + E_{\\text{新核}} = ${Ea} + ${show(Ed)} ${approx(total)} ${qty(total, "MeV")}.$$

**检验。** $E_\\alpha = \\frac{${A - 4}}{${A}}\\Delta E = ${show(total.mul(n(A - 4)).div(n(A)))}\\ \\mathrm{MeV}$，与已知相符。✓`,
            ),
          }),
        ),
        part(
          quantityProblem({
            prompt: t("What is the mass defect, as a number of u?", "质量亏损是多少？（以 u 为单位，填数值。）"),
            answer: defect,
            unit: "",
            mistakes: [
              {
                value: n(Ea).div(n("931.5")),
                why: t("Use the whole energy released, including the recoil.", "要用释放的全部能量，包括反冲动能。"),
              },
            ],
            solution: t(
              `By $\\Delta E = \\Delta mc^2$, with $1\\ \\mathrm{u}$ equivalent to $931.5\\ \\mathrm{MeV}$:

$$\\Delta m = \\frac{${show(total)}}{931.5}\\ \\mathrm{u} ${approx(defect)} ${show(defect)}\\ \\mathrm{u}.$$

**Check.** A few MeV is a few thousandths of a unit: the products are lighter than the parent by very little. ✓`,
              `由 $\\Delta E = \\Delta mc^2$，$1\\ \\mathrm{u}$ 相当于 $931.5\\ \\mathrm{MeV}$：

$$\\Delta m = \\frac{${show(total)}}{931.5}\\ \\mathrm{u} ${approx(defect)} ${show(defect)}\\ \\mathrm{u}.$$

**检验。** 几兆电子伏只对应千分之几个原子质量单位：产物只比原核轻一点点。✓`,
            ),
          }),
        ),
      ],
    );
  },
};

/** gaokaoDecayInAMagneticField asks an alpha decay at rest in a field: radii, energies, energy released and mass defect. */
export const gaokaoDecayInAMagneticField = examTopic(
  "gaokao-decay-in-a-magnetic-field",
  t("Gaokao: Decay in a Magnetic Field", "高考：磁场中的衰变"),
  t(
    "Exam questions on a nucleus decaying at rest in a magnetic field: the ratio of the circles' radii and of the kinetic energies, the energy released and the mass defect.",
    "静止原子核在磁场中衰变的高考题：轨迹半径之比、动能之比、释放的核能和质量亏损。",
  ),
  "modern",
  ["nuclear-decay", "nuclear-binding-energy"],
  ["circular-motion-in-a-magnetic-field", "conservation-of-momentum"],
  t(
    "Momentum conservation in a decay, read off two circles in a field: the papers join nuclear physics to mechanics this way.",
    "衰变中的动量守恒，从磁场中的两个轨迹圆读出：高考这样把原子核物理和力学联系起来。",
  ),
  [decayKp, decayHarderKp],
);

// Hydrogen's lines and a metal

const levels = ["-13.6", "-3.4", "-1.51", "-0.85", "-0.54"] as const;

const metals = [
  { en: "caesium", zh: "铯", W: "1.9" },
  { en: "potassium", zh: "钾", W: "2.25" },
  { en: "sodium", zh: "钠", W: "2.29" },
  { en: "calcium", zh: "钙", W: "3.2" },
  { en: "zinc", zh: "锌", W: "3.34" },
  { en: "tungsten", zh: "钨", W: "4.54" },
] as const;

const lineExplanation = t(
  `Hydrogen's energy levels are $E_n = \\frac{E_1}{n^2}$ with $E_1 = -13.6\\ \\mathrm{eV}$: $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85$, $E_5 = -0.54\\ \\mathrm{eV}$. A jump down from $m$ to $n$ emits a photon of energy $h\\nu = E_m - E_n$.

A **group** of atoms in level $n$ makes every jump downward, so it emits $C_n^2 = \\frac{n(n - 1)}{2}$ different lines. The highest energy is the jump to the ground state, $E_n - E_1$. A photon ejects electrons from a metal of work function $W$ only if $h\\nu > W$, and then $E_{k\\max} = h\\nu - W$.

> **Watch out.** A single atom emits at most $n - 1$ lines on its way down; $C_n^2$ is for many atoms.`,
  `氢原子的能级 $E_n = \\frac{E_1}{n^2}$，$E_1 = -13.6\\ \\mathrm{eV}$：$E_2 = -3.4$，$E_3 = -1.51$，$E_4 = -0.85$，$E_5 = -0.54\\ \\mathrm{eV}$。从 $m$ 能级跃迁到 $n$ 能级放出光子的能量 $h\\nu = E_m - E_n$。

**一群**处于第 $n$ 能级的氢原子会发生所有向下的跃迁，共辐射 $C_n^2 = \\frac{n(n - 1)}{2}$ 种不同频率的光。能量最大的是跃迁到基态的光子，$E_n - E_1$。光子只有在 $h\\nu > W$ 时才能使逸出功为 $W$ 的金属发射光电子，此时 $E_{k\\max} = h\\nu - W$。

> **注意。** 一个氢原子向下跃迁最多只能辐射 $n - 1$ 种光；$C_n^2$ 是对一群原子说的。`,
);

const lineScene = (top: number, metal: (typeof metals)[number]): Text =>
  t(
    `A large number of hydrogen atoms are in the level $n = ${top}$. The light they emit as they return to the ground state falls on ${metal.en}, whose work function is $${qty(metal.W, "eV")}$. The levels are $E_1 = -13.6$, $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85$ and $E_5 = -0.54\\ \\mathrm{eV}$.`,
    `大量氢原子处于 $n = ${top}$ 的能级，它们向基态跃迁时发出的光照射逸出功为 $${qty(metal.W, "eV")}$ 的金属${metal.zh}。各能级为 $E_1 = -13.6$，$E_2 = -3.4$，$E_3 = -1.51$，$E_4 = -0.85$，$E_5 = -0.54\\ \\mathrm{eV}$。`,
  );

const levelCases = [
  [3, 0],
  [4, 1],
  [5, 2],
  [4, 3],
  [3, 4],
  [5, 5],
  [4, 0],
  [5, 1],
  [3, 2],
  [5, 3],
  [4, 4],
  [3, 5],
] as const;

const hydrogenKp: KnowledgePointDef = {
  id: "exam-question",
  title: t("How many lines, and the greatest photon energy", "谱线条数与最大光子能量"),
  explanation: lineExplanation,
  generate(rng) {
    const [top, mi] = rng.cycle(levelCases);
    const metal = metals[mi] ?? metals[0];
    const count = (top * (top - 1)) / 2;
    const Etop = n(levels[top - 1] ?? "0");
    const most = Etop.sub(n("-13.6"));
    return multistep({ prompt: lineScene(top, metal) }, [
      part(
        quantityProblem({
          prompt: t("How many different lines do the atoms emit?", "这群氢原子能发出多少种不同频率的光？"),
          answer: n(count),
          unit: "",
          mistakes: [
            {
              value: n(top - 1),
              why: t(
                "That is for one atom; a large number make every possible jump.",
                "那是一个原子的情况；大量原子会发生所有可能的跃迁。",
              ),
            },
          ],
          solution: t(
            `Each pair of the levels $1, \\dots, ${top}$ gives one jump downward, so the number of lines is

$$C_{${top}}^2 = \\frac{${top}\\times${top - 1}}{2} = ${count}.$$

**Check.** Listing them by their upper level: ${Array.from({ length: top - 1 }, (_, i) => i + 1).join(" + ")} $= ${count}$. ✓`,
            `能级 $1, \\dots, ${top}$ 中每两个能级之间对应一种向下的跃迁，所以谱线条数为

$$C_{${top}}^2 = \\frac{${top}\\times${top - 1}}{2} = ${count}.$$

**检验。** 按上能级逐个列出：${Array.from({ length: top - 1 }, (_, i) => i + 1).join(" + ")} $= ${count}$。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the greatest photon energy among them?", "其中光子的最大能量是多少？"),
          answer: most,
          unit: "eV",
          mistakes: [
            {
              value: Etop.sub(n("-3.4")),
              why: t("The greatest jump goes all the way to the ground state, $n = 1$.", "能量最大的跃迁是直接到基态 $n = 1$。"),
            },
          ],
          solution: t(
            `The greatest energy comes from the jump from $n = ${top}$ straight to the ground state:

$$h\\nu_{\\max} = E_${top} - E_1 = ${levels[top - 1]} - (-13.6) ${approx(most)} ${qty(most, "eV")}.$$

**Check.** It is less than the ionization energy, $13.6\\ \\mathrm{eV}$, as any line of hydrogen must be. ✓`,
            `能量最大的光子来自从 $n = ${top}$ 直接跃迁到基态：

$$h\\nu_{\\max} = E_${top} - E_1 = ${levels[top - 1]} - (-13.6) ${approx(most)} ${qty(most, "eV")}.$$

**检验。** 它小于电离能 $13.6\\ \\mathrm{eV}$，氢原子的任何谱线都是如此。✓`,
          ),
        }),
      ),
    ]);
  },
};

const hydrogenHarderKp: KnowledgePointDef = {
  id: "harder-exam-question",
  title: t("Which lines eject electrons, and the fastest electrons", "能使金属发生光电效应的谱线与最大初动能"),
  explanation: lineExplanation,
  generate(rng) {
    const [top, mi] = rng.cycle(levelCases);
    const metal = metals[mi] ?? metals[0];
    const energies: Q[] = [];
    for (let hi = 2; hi <= top; hi++) for (let lo = 1; lo < hi; lo++) energies.push(n(levels[hi - 1] ?? "0").sub(n(levels[lo - 1] ?? "0")));
    const W = n(metal.W);
    const able = energies.filter((e) => e.toNumber() > W.toNumber()).length;
    const most = n(levels[top - 1] ?? "0").sub(n("-13.6"));
    const Ek = most.sub(W);
    const list = energies.map((e) => show(e)).join(",\\ ");
    return multistep({ prompt: lineScene(top, metal) }, [
      part(
        quantityProblem({
          prompt: t(`How many of the lines can eject electrons from ${metal.en}?`, `其中有几种光能使金属${metal.zh}发生光电效应？`),
          answer: n(able),
          unit: "",
          mistakes: [
            {
              value: n(energies.length),
              why: t(
                "Only photons with more energy than the work function eject electrons.",
                "只有能量大于逸出功的光子才能使金属发射光电子。",
              ),
            },
          ],
          solution: t(
            `The photon energies, in $\\mathrm{eV}$, are $${list}$. Those greater than $W = ${metal.W}\\ \\mathrm{eV}$ eject electrons:

$$${able}\\ \\text{lines}.$$

**Check.** Every jump to the ground state has at least $10.2\\ \\mathrm{eV}$, more than any of these work functions, so at least ${top - 1} lines qualify. ✓`,
            `各光子的能量（$\\mathrm{eV}$）为 $${list}$。大于逸出功 $W = ${metal.W}\\ \\mathrm{eV}$ 的能发生光电效应：

$$${able}\\ \\text{种}.$$

**检验。** 跃迁到基态的光子能量至少 $10.2\\ \\mathrm{eV}$，大于这里任何金属的逸出功，所以至少有 ${top - 1} 种符合。✓`,
          ),
        }),
      ),
      part(
        quantityProblem({
          prompt: t("What is the greatest kinetic energy of the photoelectrons?", "光电子的最大初动能是多少？"),
          answer: Ek,
          unit: "eV",
          mistakes: [{ value: most, why: t("Take away the work function: $E_k = h\\nu - W$.", "要减去逸出功：$E_k = h\\nu - W$。") }],
          solution: t(
            `The fastest electrons come from the most energetic photons, $h\\nu = E_${top} - E_1 = ${show(most)}\\ \\mathrm{eV}$. By Einstein's equation,

$$E_{k\\max} = h\\nu - W = ${show(most)} - ${metal.W} ${approx(Ek)} ${qty(Ek, "eV")}.$$

**Check.** A stopping voltage of $${show(Ek)}\\ \\mathrm{V}$ would just stop them. ✓`,
            `最快的光电子来自能量最大的光子 $h\\nu = E_${top} - E_1 = ${show(most)}\\ \\mathrm{eV}$。由爱因斯坦光电效应方程，

$$E_{k\\max} = h\\nu - W = ${show(most)} - ${metal.W} ${approx(Ek)} ${qty(Ek, "eV")}.$$

**检验。** $${show(Ek)}\\ \\mathrm{V}$ 的遏止电压恰好能使它们停下。✓`,
          ),
        }),
      ),
    ]);
  },
};

/** gaokaoHydrogenLinesAndMetals asks the lines of excited hydrogen and the photoelectrons they eject from a metal. */
export const gaokaoHydrogenLinesAndMetals = examTopic(
  "gaokao-hydrogen-lines-and-metals",
  t("Gaokao: Hydrogen's Lines on a Metal", "高考：氢原子光谱与光电效应"),
  t(
    "Exam questions on excited hydrogen: how many lines it emits, the greatest photon energy, which lines eject electrons from a metal and the fastest photoelectrons.",
    "激发态氢原子的高考题：辐射谱线的条数、光子的最大能量、哪些光能使金属发生光电效应，以及光电子的最大初动能。",
  ),
  "modern",
  ["bohr-model", "photoelectric-effect"],
  [],
  t(
    "Energy levels give the photons, the work function decides which of them count: the papers join the two topics in one question.",
    "能级决定光子的能量，逸出功决定哪些光子有效：高考把这两部分放进同一道题。",
  ),
  [hydrogenKp, hydrogenHarderKp],
);

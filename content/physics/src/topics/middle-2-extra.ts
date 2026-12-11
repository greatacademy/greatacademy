import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { CircuitPart } from "@ga/subject-physics";
import { circuit, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

/** bankKP makes a knowledge point that asks the situations of a bank. */
const bankKP = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

/** sortKP makes a knowledge point that sorts cases into categories. */
const sortKP = <K extends string>(
  id: string,
  title: Text,
  explanation: Text,
  categories: Record<K, Category>,
  cases: readonly Case<K>[],
  check: Text,
  figure?: Figure,
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => (figure ? { ...classify(rng, categories, cases, check), figure } : classify(rng, categories, cases, check)),
});

// Heat exchange and mixing

const mixCases = [
  { m1: 1, t1: 80, m2: 1, t2: 20 },
  { m1: 2, t1: 90, m2: 1, t2: 30 },
  { m1: 1, t1: 70, m2: 3, t2: 10 },
  { m1: 3, t1: 60, m2: 2, t2: 10 },
  { m1: 0.5, t1: 100, m2: 1.5, t2: 20 },
  { m1: 2, t1: 75, m2: 3, t2: 25 },
  { m1: 1, t1: 85, m2: 4, t2: 15 },
  { m1: 4, t1: 50, m2: 1, t2: 0 },
  { m1: 1.5, t1: 90, m2: 0.5, t2: 10 },
  { m1: 2, t1: 64, m2: 2, t2: 18 },
  { m1: 0.6, t1: 95, m2: 0.4, t2: 20 },
  { m1: 3, t1: 40, m2: 1, t2: 12 },
] as const;

const mixingWater: KnowledgePointDef = {
  id: "final-temperature-of-mixed-water",
  title: t("The temperature of mixed water", "冷热水混合后的温度"),
  explanation: t(
    `When hot water and cold water are mixed, heat passes from the hot to the cold until both reach the same **final temperature** $t$. If no heat is lost to the surroundings, the heat the hot water **gives out** equals the heat the cold water **takes in**:
$$Q_{\\text{lost}} = Q_{\\text{gained}},\\qquad c\\,m_1(t_1 - t) = c\\,m_2(t - t_2).$$
For water mixed with water, $c$ cancels and
$$t = \\dfrac{m_1 t_1 + m_2 t_2}{m_1 + m_2}.$$
Mixing $1\\ \\mathrm{kg}$ at $80\\ \\mathrm{°C}$ with $3\\ \\mathrm{kg}$ at $20\\ \\mathrm{°C}$: $t = \\dfrac{80 + 60}{4} = 35\\ \\mathrm{°C}$, nearer the temperature of the larger mass.

> **Watch out.** The final temperature is the plain average of the two only when the masses are equal; otherwise it lies nearer the temperature of the larger mass.`,
    `冷水和热水混合时，热量从热水传给冷水，直到两者达到相同的**末温** $t$。若不计热量损失，热水**放出**的热量等于冷水**吸收**的热量：
$$Q_{\\text{放}} = Q_{\\text{吸}},\\qquad c\\,m_1(t_1 - t) = c\\,m_2(t - t_2)$$
水和水混合时 $c$ 可以约去，
$$t = \\dfrac{m_1 t_1 + m_2 t_2}{m_1 + m_2}$$
把 $1\\ \\mathrm{kg}$、$80\\ \\mathrm{°C}$ 的水与 $3\\ \\mathrm{kg}$、$20\\ \\mathrm{°C}$ 的水混合：$t = \\dfrac{80 + 60}{4} = 35\\ \\mathrm{°C}$，更接近质量大的那份水的温度。

> **注意。** 只有两份水质量相等时，末温才是两个温度的平均值；否则末温更接近质量大的那份水的温度。`,
  ),
  generate(rng) {
    const c = rng.cycle(mixCases);
    const sum = n(c.m1)
      .mul(n(c.t1))
      .add(n(c.m2).mul(n(c.t2)));
    const M = n(c.m1).add(n(c.m2));
    const T = sum.div(M);
    const lost = n(c.m1).mul(n(c.t1).sub(T));
    const gained = n(c.m2).mul(T.sub(n(c.t2)));
    return quantityProblem({
      prompt: t(
        `$${show(c.m1)}\\ \\mathrm{kg}$ of water at $${c.t1}\\ \\mathrm{°C}$ is mixed with $${show(c.m2)}\\ \\mathrm{kg}$ of water at $${c.t2}\\ \\mathrm{°C}$. No heat is lost to the surroundings. What is the final temperature?`,
        `把 $${show(c.m1)}\\ \\mathrm{kg}$、$${c.t1}\\ \\mathrm{°C}$ 的水与 $${show(c.m2)}\\ \\mathrm{kg}$、$${c.t2}\\ \\mathrm{°C}$ 的水混合，不计热量损失。混合后的温度是多少？`,
      ),
      answer: T,
      unit: "°C",
      mistakes: [
        {
          value: n(c.t1 + c.t2).div(n(2)),
          why: t("That is the plain average; weight each temperature by its mass.", "这是两个温度的简单平均值，要按质量加权。"),
        },
        {
          value: n(c.m2)
            .mul(n(c.t1))
            .add(n(c.m1).mul(n(c.t2)))
            .div(M),
          why: t("Each mass goes with its own temperature.", "每份水的质量要与它自己的温度相乘。"),
        },
      ],
      solution: withCheck(
        t(
          `Heat given out by the hot water equals heat taken in by the cold: $c \\times ${show(c.m1)} \\times (${c.t1} - t) = c \\times ${show(c.m2)} \\times (t - ${c.t2})$. So
$$t = \\dfrac{${show(c.m1)} \\times ${c.t1} + ${show(c.m2)} \\times ${c.t2}}{${show(c.m1)} + ${show(c.m2)}} = ${qty(T, "°C")}.$$`,
          `热水放出的热量等于冷水吸收的热量：$c \\times ${show(c.m1)} \\times (${c.t1} - t) = c \\times ${show(c.m2)} \\times (t - ${c.t2})$。所以
$$t = \\dfrac{${show(c.m1)} \\times ${c.t1} + ${show(c.m2)} \\times ${c.t2}}{${show(c.m1)} + ${show(c.m2)}} = ${qty(T, "°C")}$$`,
        ),
        t(
          `The hot water cools by $${show(n(c.t1).sub(T))}\\ \\mathrm{°C}$: $${show(c.m1)} \\times ${show(n(c.t1).sub(T))} = ${show(lost)}$; the cold warms by $${show(T.sub(n(c.t2)))}\\ \\mathrm{°C}$: $${show(c.m2)} \\times ${show(T.sub(n(c.t2)))} = ${show(gained)}$. Equal, and $t$ lies between ${c.t2} and ${c.t1}. ✓`,
          `热水降温 $${show(n(c.t1).sub(T))}\\ \\mathrm{°C}$：$${show(c.m1)} \\times ${show(n(c.t1).sub(T))} = ${show(lost)}$；冷水升温 $${show(T.sub(n(c.t2)))}\\ \\mathrm{°C}$：$${show(c.m2)} \\times ${show(T.sub(n(c.t2)))} = ${show(gained)}$。两者相等，且 $t$ 在 ${c.t2} 与 ${c.t1} 之间。✓`,
        ),
      ),
    });
  },
};

const blockCases = [
  { mb: 0.4, tb: 100, mw: 0.2, tw: 20, t: 30 },
  { mb: 0.3, tb: 100, mw: 0.1, tw: 10, t: 30 },
  { mb: 0.5, tb: 90, mw: 0.2, tw: 15, t: 30 },
  { mb: 0.5, tb: 100, mw: 0.2, tw: 10, t: 30 },
  { mb: 0.5, tb: 80, mw: 0.3, tw: 25, t: 35 },
  { mb: 0.1, tb: 90, mw: 0.2, tw: 15, t: 20 },
  { mb: 0.2, tb: 90, mw: 0.1, tw: 30, t: 45 },
  { mb: 0.2, tb: 80, mw: 0.2, tw: 20, t: 30 },
  { mb: 0.4, tb: 100, mw: 0.3, tw: 10, t: 30 },
  { mb: 0.2, tb: 90, mw: 0.4, tw: 10, t: 15 },
  { mb: 0.3, tb: 100, mw: 0.3, tw: 30, t: 40 },
  { mb: 0.5, tb: 100, mw: 0.5, tw: 10, t: 25 },
] as const;

const specificHeatByMixing: KnowledgePointDef = {
  id: "specific-heat-by-mixing",
  title: t("Specific heat capacity by mixing", "用混合法测比热容"),
  explanation: t(
    `To find the specific heat capacity of a metal, heat a block of it in boiling water to a known temperature $t_{\\text{metal}}$, drop it into cold water at $t_{\\text{water}}$, and read the final temperature $t$. With no heat lost, the heat the block gives out equals the heat the water takes in:
$$c_{\\text{metal}} m_{\\text{metal}} (t_{\\text{metal}} - t) = c_{\\text{water}} m_{\\text{water}} (t - t_{\\text{water}}),\\qquad c_{\\text{metal}} = \\dfrac{c_{\\text{water}} m_{\\text{water}} (t - t_{\\text{water}})}{m_{\\text{metal}} (t_{\\text{metal}} - t)},$$
with $c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$.

> **Watch out.** Each temperature change is a **difference**: the block falls from $t_{\\text{metal}}$ **to** $t$, the water rises from $t_{\\text{water}}$ **to** $t$. Do not use $t_{\\text{metal}}$ or $t$ alone.`,
    `测金属的比热容时，可以把金属块放在沸水中加热到已知温度 $t_{\\text{金}}$，再迅速放入温度为 $t_{\\text{水}}$ 的冷水中，读出混合后的温度 $t$。不计热量损失时，金属块放出的热量等于水吸收的热量：
$$c_{\\text{金}} m_{\\text{金}} (t_{\\text{金}} - t) = c_{\\text{水}} m_{\\text{水}} (t - t_{\\text{水}}),\\qquad c_{\\text{金}} = \\dfrac{c_{\\text{水}} m_{\\text{水}} (t - t_{\\text{水}})}{m_{\\text{金}} (t_{\\text{金}} - t)},$$
其中 $c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$。

> **注意。** 两个温度变化都是**差值**：金属块从 $t_{\\text{金}}$ 降**到** $t$，水从 $t_{\\text{水}}$ 升**到** $t$。不能只用 $t_{\\text{金}}$ 或 $t$ 本身。`,
  ),
  generate(rng) {
    const c = rng.cycle(blockCases);
    const Qw = n(4200)
      .mul(n(c.mw))
      .mul(n(c.t - c.tw));
    const cm = Qw.div(n(c.mb).mul(n(c.tb - c.t)));
    return quantityProblem({
      prompt: t(
        `A $${show(c.mb)}\\ \\mathrm{kg}$ metal block at $${c.tb}\\ \\mathrm{°C}$ is put into $${show(c.mw)}\\ \\mathrm{kg}$ of water at $${c.tw}\\ \\mathrm{°C}$. Both end at $${c.t}\\ \\mathrm{°C}$. Ignoring heat losses, what is the specific heat capacity of the metal? ($c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$)`,
        `把质量为 $${show(c.mb)}\\ \\mathrm{kg}$、温度为 $${c.tb}\\ \\mathrm{°C}$ 的金属块放入 $${show(c.mw)}\\ \\mathrm{kg}$、$${c.tw}\\ \\mathrm{°C}$ 的水中，最后两者温度都是 $${c.t}\\ \\mathrm{°C}$。不计热量损失，金属的比热容是多少？（$c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$）`,
      ),
      answer: cm,
      unit: "J/(kg·°C)",
      mistakes: [
        {
          value: Qw.div(n(c.mb).mul(n(c.tb))),
          why: t(
            `The block cools from ${c.tb} °C to ${c.t} °C: use the drop $${c.tb} - ${c.t}$, not ${c.tb}.`,
            `金属块从 ${c.tb} °C 降到 ${c.t} °C，温度变化是 $${c.tb} - ${c.t}$，不是 ${c.tb}。`,
          ),
        },
        {
          value: Qw.div(n(c.mb).mul(n(c.tb - c.tw))),
          why: t(
            "The block does not cool all the way to the water's starting temperature; it stops at the final temperature.",
            "金属块并没有降到水的初温，而是降到末温。",
          ),
        },
        {
          value: n(4200)
            .mul(n(c.mb))
            .mul(n(c.tb - c.t))
            .div(n(c.mw).mul(n(c.t - c.tw))),
          why: t("The ratio is upside down: the block's mass and drop go below.", "比例颠倒了：金属块的质量和降温应在分母上。"),
        },
      ],
      solution: withCheck(
        t(
          `Heat taken in by the water: $Q_{\\text{gained}} = 4.2 \\times 10^3 \\times ${show(c.mw)} \\times (${c.t} - ${c.tw}) = ${qty(Qw, "J")}$. The block gives out the same heat while cooling by $${c.tb} - ${c.t} = ${c.tb - c.t}\\ \\mathrm{°C}$:
$$c_{\\text{metal}} = \\dfrac{${show(Qw)}}{${show(c.mb)} \\times ${c.tb - c.t}} = ${qty(cm, "J/(kg·°C)")}.$$`,
          `水吸收的热量：$Q_{\\text{吸}} = 4.2 \\times 10^3 \\times ${show(c.mw)} \\times (${c.t} - ${c.tw}) = ${qty(Qw, "J")}$。金属块降温 $${c.tb} - ${c.t} = ${c.tb - c.t}\\ \\mathrm{°C}$，放出同样多的热量：
$$c_{\\text{金}} = \\dfrac{${show(Qw)}}{${show(c.mb)} \\times ${c.tb - c.t}} = ${qty(cm, "J/(kg·°C)")}$$`,
        ),
        t(
          `Heat given out by the block: $${show(cm)} \\times ${show(c.mb)} \\times ${c.tb - c.t} = ${show(Qw)}\\ \\mathrm{J}$, equal to the water's. The value is far below water's, as for every metal. ✓`,
          `金属块放出的热量：$${show(cm)} \\times ${show(c.mb)} \\times ${c.tb - c.t} = ${show(Qw)}\\ \\mathrm{J}$，与水吸收的相等。数值远小于水的比热容，与金属一致。✓`,
        ),
      ),
    });
  },
};

const ratioCases = [
  { q: [1, 1], c: [1, 2], m: [1, 1] },
  { q: [1, 1], c: [1, 1], m: [2, 1] },
  { q: [3, 1], c: [1, 1], m: [2, 1] },
  { q: [1, 1], c: [1, 2], m: [1, 3] },
  { q: [2, 1], c: [2, 1], m: [4, 1] },
  { q: [3, 2], c: [1, 1], m: [2, 1] },
  { q: [2, 1], c: [1, 3], m: [3, 2] },
  { q: [3, 4], c: [1, 2], m: [1, 2] },
  { q: [1, 1], c: [5, 6], m: [1, 1] },
  { q: [4, 1], c: [1, 1], m: [1, 2] },
  { q: [2, 5], c: [1, 1], m: [1, 1] },
  { q: [5, 4], c: [1, 2], m: [1, 1] },
] as const;

const temperatureRatios: KnowledgePointDef = {
  id: "ratio-of-temperature-changes",
  title: t("Ratios of temperature changes", "温度变化量之比"),
  explanation: t(
    `From $Q = cm\\Delta t$, the temperature change is $\\Delta t = \\dfrac{Q}{cm}$. For two bodies A and B, write each quantity as a ratio and divide:
$$\\dfrac{\\Delta t_A}{\\Delta t_B} = \\dfrac{Q_A}{Q_B} \\div \\left(\\dfrac{c_A}{c_B} \\times \\dfrac{m_A}{m_B}\\right).$$
If A and B take in heats $2 : 1$, with specific heats $1 : 2$ and masses $1 : 1$: $\\dfrac{\\Delta t_A}{\\Delta t_B} = 2 \\div \\left(\\dfrac12 \\times 1\\right) = 4$.

> **Watch out.** Heat sits **above** the line, specific heat and mass **below**: a larger specific heat or mass means a **smaller** temperature change.`,
    `由 $Q = cm\\Delta t$ 得 $\\Delta t = \\dfrac{Q}{cm}$。对 A、B 两个物体，把各量写成比，再相除：
$$\\dfrac{\\Delta t_A}{\\Delta t_B} = \\dfrac{Q_A}{Q_B} \\div \\left(\\dfrac{c_A}{c_B} \\times \\dfrac{m_A}{m_B}\\right)$$
若 A、B 吸收的热量之比为 $2 : 1$，比热容之比为 $1 : 2$，质量之比为 $1 : 1$：$\\dfrac{\\Delta t_A}{\\Delta t_B} = 2 \\div \\left(\\dfrac12 \\times 1\\right) = 4$。

> **注意。** 热量在分子上，比热容和质量在分母上：比热容或质量越大，温度变化越**小**。`,
  ),
  generate(rng) {
    const c = rng.cycle(ratioCases);
    const q = n(c.q[0]).div(n(c.q[1]));
    const cr = n(c.c[0]).div(n(c.c[1]));
    const mr = n(c.m[0]).div(n(c.m[1]));
    const ans = q.div(cr.mul(mr));
    return quantityProblem({
      prompt: t(
        `Bodies A and B take in heats in the ratio $${c.q[0]} : ${c.q[1]}$. Their specific heat capacities are in the ratio $${c.c[0]} : ${c.c[1]}$ and their masses in the ratio $${c.m[0]} : ${c.m[1]}$. Neither changes state. What is $\\dfrac{\\Delta t_A}{\\Delta t_B}$, the ratio of their temperature rises?`,
        `A、B 两个物体吸收的热量之比为 $${c.q[0]} : ${c.q[1]}$，比热容之比为 $${c.c[0]} : ${c.c[1]}$，质量之比为 $${c.m[0]} : ${c.m[1]}$，都没有发生物态变化。它们升高的温度之比 $\\dfrac{\\Delta t_A}{\\Delta t_B}$ 是多少？`,
      ),
      answer: ans,
      unit: "",
      mistakes: [
        {
          value: q.mul(cr).mul(mr),
          why: t(
            "Specific heat and mass go below the line: divide by them, do not multiply.",
            "比热容和质量在分母上，要除以它们，而不是乘。",
          ),
        },
        { value: n(1).div(ans), why: t("That is $\\Delta t_B : \\Delta t_A$, upside down.", "这是 $\\Delta t_B : \\Delta t_A$，颠倒了。") },
        { value: q.div(cr), why: t("The masses differ too; divide by their ratio.", "质量也不同，还要除以质量之比。") },
      ],
      solution: withCheck(
        t(
          `$\\Delta t = \\dfrac{Q}{cm}$, so
$$\\dfrac{\\Delta t_A}{\\Delta t_B} = \\dfrac{${c.q[0]}}{${c.q[1]}} \\div \\left(\\dfrac{${c.c[0]}}{${c.c[1]}} \\times \\dfrac{${c.m[0]}}{${c.m[1]}}\\right) = ${show(ans)}.$$`,
          `$\\Delta t = \\dfrac{Q}{cm}$，所以
$$\\dfrac{\\Delta t_A}{\\Delta t_B} = \\dfrac{${c.q[0]}}{${c.q[1]}} \\div \\left(\\dfrac{${c.c[0]}}{${c.c[1]}} \\times \\dfrac{${c.m[0]}}{${c.m[1]}}\\right) = ${show(ans)}$$`,
        ),
        t(
          `Put it back: $\\dfrac{Q_A}{Q_B} = \\dfrac{c_A}{c_B} \\times \\dfrac{m_A}{m_B} \\times \\dfrac{\\Delta t_A}{\\Delta t_B} = ${show(cr)} \\times ${show(mr)} \\times ${show(ans)} = ${show(q)}$, the given ratio of heats. ✓`,
          `代回检验：$\\dfrac{Q_A}{Q_B} = \\dfrac{c_A}{c_B} \\times \\dfrac{m_A}{m_B} \\times \\dfrac{\\Delta t_A}{\\Delta t_B} = ${show(cr)} \\times ${show(mr)} \\times ${show(ans)} = ${show(q)}$，与已知的热量之比相同。✓`,
        ),
      ),
    });
  },
};

export const heatExchangeMiddle: TopicDef = {
  id: "heat-exchange-middle",
  title: t("Heat Exchange and Mixing", "热平衡与混合"),
  summary: t(
    "Use heat given out equals heat taken in to find the temperature of a mixture and a metal's specific heat capacity, and work with ratios of temperature changes.",
    "用放出的热量等于吸收的热量求混合后的温度和金属的比热容，并计算温度变化量之比。",
  ),
  strand: "thermal",
  prerequisites: ["specific-heat-middle"],
  encompasses: [],
  intro: t(
    `Pour hot water into cold and the mixture settles somewhere in between. Where it settles is not a guess: the hot water gives out exactly the heat the cold water takes in, if none escapes.

That one balance, $Q_{\\text{lost}} = Q_{\\text{gained}}$, finds the temperature of a bath you mix, and turned around it measures the specific heat capacity of a metal: heat it, drop it into water, and see how far the water warms.

The same formula $Q = cm\\Delta t$ in the form of ratios tells which of two bodies warms more, and by how many times, without any numbers for the heat at all.`,
    `把热水倒进冷水里，混合后的温度介于两者之间。具体是多少并不靠猜：若热量没有散失，热水放出的热量恰好等于冷水吸收的热量。

这一个等式 $Q_{\\text{放}} = Q_{\\text{吸}}$ 就能算出兑好的洗澡水的温度；反过来，它还能测出金属的比热容：把金属加热后放进水里，看水升温多少。

同一个公式 $Q = cm\\Delta t$ 写成比的形式，不需要知道热量的具体数值，就能判断两个物体哪个升温多、是几倍。`,
  ),
  knowledgePoints: [mixingWater, specificHeatByMixing, temperatureRatios],
};

// Comparing how substances take in heat

const heatingSetupBank: readonly Situation[] = [
  {
    q: t(
      "To compare how water and cooking oil take in heat, what must be the same for the two liquids?",
      "比较水和食用油的吸热能力时，两种液体的什么必须相同？",
    ),
    a: t("Their masses", "质量"),
    wrong: [
      {
        text: t("Their volumes", "体积"),
        why: t(
          "Equal volumes of water and oil have different masses; $Q = cm\\Delta t$ needs equal masses.",
          "相同体积的水和油质量不同；比较时要求质量相同。",
        ),
      },
      {
        text: t("Their final temperatures", "末温"),
        why: t("The final temperatures are what we measure; they come out of the experiment.", "末温是要测量的结果，不能事先规定。"),
      },
    ],
    reason: t(
      "Only the substance should differ, so the two liquids have **equal masses**, weighed on a balance.",
      "只让物质种类不同，所以两种液体的**质量要相等**，用天平称量。",
    ),
  },
  {
    q: t("Why are the two liquids heated by two identical electric heaters?", "为什么用两个相同的电加热器分别加热两种液体？"),
    a: t("So that equal heating times give equal heat", "使加热时间相同时吸收的热量相同"),
    wrong: [
      {
        text: t("So that the liquids reach the same temperature", "使液体升高到相同的温度"),
        why: t(
          "Identical heaters give equal heat each minute; the temperatures may still differ.",
          "相同的加热器每分钟放出的热量相同，温度仍可能不同。",
        ),
      },
      {
        text: t("Because heaters heat faster than burners", "因为电加热器比酒精灯加热快"),
        why: t("Speed is not the point; equal heat in equal times is.", "关键不在快慢，而在相同时间内放热相同。"),
      },
    ],
    reason: t(
      "Identical heaters give out the **same heat per minute**, so the heating time measures how much heat each liquid took in.",
      "相同的加热器**每分钟放出的热量相同**，于是加热时间就能表示液体吸收热量的多少。",
    ),
  },
  {
    q: t("In this experiment, what shows how much heat a liquid has taken in?", "在这个实验中，用什么来反映液体吸收热量的多少？"),
    a: t("The heating time", "加热时间"),
    wrong: [
      {
        text: t("The rise in temperature", "升高的温度"),
        why: t(
          "Equal heat raises the two liquids by different amounts; the rise is the result, not the measure of heat.",
          "相同热量使两种液体升高的温度不同；温度变化是结果，不能表示吸热多少。",
        ),
      },
      {
        text: t("The mass of the liquid", "液体的质量"),
        why: t("The masses are kept equal; they do not change with the heat.", "质量保持相等，不随吸热多少变化。"),
      },
    ],
    reason: t(
      "With identical heaters, a longer heating time means more heat taken in: heat is read off as **time**, a conversion method (转换法).",
      "用相同加热器时，加热时间越长吸收的热量越多：用**加热时间**反映吸热多少，这是转换法。",
    ),
  },
  {
    q: t(
      "Equal masses of water and oil are heated for 5 min by identical heaters. Water rises 10 °C, oil 20 °C. Which takes in heat more readily without warming, that is, has the larger specific heat capacity?",
      "用相同的加热器给质量相等的水和油加热 5 min，水升高 10 °C，油升高 20 °C。哪种液体的比热容大？",
    ),
    a: t("Water", "水"),
    wrong: [
      {
        text: t("Oil", "油"),
        why: t("Oil warmed more for the same heat; its specific heat capacity is smaller.", "吸收相同热量时油升温多，说明它的比热容小。"),
      },
      {
        text: t("They are equal", "一样大"),
        why: t("Equal heat gave different rises, so the specific heats differ.", "吸收相同热量后升温不同，比热容不同。"),
      },
    ],
    reason: t(
      "Same heat, same mass: the liquid that warms **less** has the **larger** specific heat capacity, here water.",
      "热量相同、质量相同时，升温**少**的比热容**大**，这里是水。",
    ),
  },
  {
    q: t(
      "Equal masses of water and sand are heated from 20 °C to 40 °C by identical heaters. Water takes 8 min, sand 2 min. What does this show?",
      "用相同的加热器把质量相等的水和沙子从 20 °C 加热到 40 °C，水用了 8 min，沙子用了 2 min。这说明什么？",
    ),
    a: t("Water takes in more heat for the same rise", "升高相同温度时水吸收的热量多"),
    wrong: [
      {
        text: t("Sand takes in more heat for the same rise", "升高相同温度时沙子吸收的热量多"),
        why: t("Sand was heated for less time, so it took in less heat.", "沙子加热时间短，吸收的热量少。"),
      },
      {
        text: t("Both take in the same heat", "两者吸收的热量相同"),
        why: t("The heating times differ, so the heats differ.", "加热时间不同，吸收的热量也不同。"),
      },
    ],
    reason: t(
      "A longer time on an identical heater is more heat: for the same rise **water** takes in **four times** the heat of sand.",
      "相同加热器加热时间越长吸热越多：升高相同温度，**水**吸收的热量是沙子的**四倍**。",
    ),
  },
  {
    q: t("Why is each liquid stirred while it is heated?", "加热时为什么要不断搅拌液体？"),
    a: t("So that it warms evenly throughout", "使液体受热均匀"),
    wrong: [
      {
        text: t("So that it warms faster", "使液体升温更快"),
        why: t("Stirring adds no heat; it only spreads it evenly.", "搅拌并不增加热量，只是使热量分布均匀。"),
      },
      {
        text: t("So that less heat escapes", "使散失的热量减少"),
        why: t("Stirring does not keep heat in.", "搅拌不能减少热量散失。"),
      },
    ],
    reason: t(
      "Stirring mixes the liquid so the thermometer reads the temperature of **all** of it, not of a hot layer near the heater.",
      "搅拌使液体**受热均匀**，温度计读出的是整杯液体的温度，而不是加热器附近的温度。",
    ),
  },
  {
    q: t("Besides thermometers, which two measuring instruments does the experiment need?", "除温度计外，这个实验还需要哪两种测量工具？"),
    a: t("A balance and a stopwatch", "天平和秒表"),
    wrong: [
      {
        text: t("A ruler and a stopwatch", "刻度尺和秒表"),
        why: t("Lengths are not measured; the masses are, on a balance.", "实验不测长度，要用天平测质量。"),
      },
      {
        text: t("A measuring cylinder and a balance", "量筒和天平"),
        why: t("Volumes need not be equal, but the heating time must be measured.", "不需要体积相等，但要测加热时间。"),
      },
    ],
    reason: t(
      "The **balance** makes the masses equal; the **stopwatch** measures the heating times, which stand for the heat.",
      "用**天平**使质量相等，用**秒表**测加热时间，加热时间反映吸热多少。",
    ),
  },
  {
    q: t(
      "Heating equal masses for equal times and comparing the temperature rises: what is the rule for reading the result?",
      "质量相等、加热时间相同，比较升高的温度。应怎样根据结果判断？",
    ),
    a: t("The smaller rise means the larger specific heat capacity", "升温少的比热容大"),
    wrong: [
      {
        text: t("The larger rise means the larger specific heat capacity", "升温多的比热容大"),
        why: t("A large specific heat means the substance warms little for a given heat.", "比热容大表示吸收相同热量时升温少。"),
      },
      {
        text: t("The higher final temperature means the larger specific heat", "末温高的比热容大"),
        why: t("Compare the rises, and a bigger rise means a smaller specific heat.", "要比较温度变化，而且升温多的比热容小。"),
      },
    ],
    reason: t(
      "Same mass, same heat: $\\Delta t = \\dfrac{Q}{cm}$, so the liquid that rises **less** has the larger $c$.",
      "质量和热量相同时，$\\Delta t = \\dfrac{Q}{cm}$，升温**少**的 $c$ 大。",
    ),
  },
  {
    q: t(
      "The two liquids are heated by two alcohol burners instead of identical electric heaters. What is the weakness?",
      "如果改用两盏酒精灯分别加热，有什么不足？",
    ),
    a: t("The flames may not give equal heat each minute", "两盏灯在相同时间内放出的热量不一定相同"),
    wrong: [
      {
        text: t("Alcohol burners cannot heat water", "酒精灯不能加热水"),
        why: t("They can; the trouble is that two flames are hard to match.", "能加热；问题是两盏灯的火焰很难相同。"),
      },
      {
        text: t("The liquids would boil at once", "液体会立刻沸腾"),
        why: t("A burner heats no faster than a heater; boiling is not the issue.", "酒精灯并不更快，沸腾不是问题。"),
      },
    ],
    reason: t(
      "The method needs **equal heat in equal times**; two flames are hard to keep equal, so identical electric heaters are better.",
      "这个方法要求**相同时间内放出的热量相同**；两盏酒精灯的火焰难以相同，所以用相同的电加热器更好。",
    ),
  },
  {
    q: t(
      "From the result, which liquid makes the better coolant for a car engine, water or oil?",
      "根据实验结果，水和油相比，哪种更适合作汽车发动机的冷却液？",
    ),
    a: t("Water, because it takes in more heat for the same rise", "水，因为升高相同温度时它吸收的热量多"),
    wrong: [
      {
        text: t("Oil, because it warms faster", "油，因为它升温快"),
        why: t(
          "A coolant should take in much heat while warming little; oil warms fast because it takes in little.",
          "冷却液要吸收很多热量而自身升温少；油升温快恰恰说明它吸热能力弱。",
        ),
      },
      {
        text: t("Either, because they take in equal heat", "都可以，因为吸热一样多"),
        why: t("The experiment showed they do not.", "实验已经表明二者吸热能力不同。"),
      },
    ],
    reason: t(
      "Water's large specific heat capacity lets it carry away **much heat** for a small rise in temperature.",
      "水的比热容大，升高较少的温度就能带走**大量的热**。",
    ),
  },
  {
    q: t("Must the two liquids start at exactly the same temperature?", "两种液体的初温必须完全相同吗？"),
    a: t("No; what is compared is the change in temperature", "不必，比较的是温度的变化量"),
    wrong: [
      {
        text: t("Yes, or the experiment fails", "必须相同，否则实验无效"),
        why: t(
          "$Q = cm\\Delta t$ uses the change; equal starting temperatures only make reading easier.",
          "$Q = cm\\Delta t$ 用的是变化量；初温相同只是便于比较。",
        ),
      },
      {
        text: t("No, because temperature does not matter", "不必，因为温度与实验无关"),
        why: t("Temperature matters a great deal: its rise is measured.", "温度很重要，要测量它的变化。"),
      },
    ],
    reason: t(
      "The rule uses the **rise** $\\Delta t$. Starting both at room temperature is convenient but not required.",
      "规律中用的是**温度变化量** $\\Delta t$。让初温相同（如室温）便于比较，但不是必需的。",
    ),
  },
  {
    q: t(
      "Which method is used when everything but the kind of liquid is kept the same?",
      "实验中除液体种类外其他条件都保持相同，用的是什么方法？",
    ),
    a: t("Controlling variables", "控制变量法"),
    wrong: [
      {
        text: t("The equivalent replacement method", "等效替代法"),
        why: t(
          "Nothing replaces anything here; one factor is changed and the rest held fixed.",
          "这里没有用一个量替代另一个；只改变一个因素，其他保持不变。",
        ),
      },
      {
        text: t("The model method", "模型法"),
        why: t("No model is built; real liquids are heated.", "这里没有建立模型，而是真的加热液体。"),
      },
    ],
    reason: t(
      "Changing only the substance while keeping mass and heat the same is **controlling variables**; reading heat as time is the conversion method.",
      "只改变物质种类，保持质量和吸热相同，这是**控制变量法**；用加热时间表示吸热多少是转换法。",
    ),
  },
];

const heatingSetup = bankKP(
  "setting-up-the-heating-experiment",
  t("Setting up the heating experiment", "比较吸热能力的实验方法"),
  t(
    `To compare how two liquids take in heat, keep everything the same except the **kind** of liquid:
- **equal masses**, weighed on a balance (not equal volumes);
- **identical heaters**, so that equal heating times give equal heat;
- stir, so each liquid warms evenly.
Then either heat both for the **same time** and compare the rises, or heat both through the **same rise** and compare the times. The liquid that warms less in the same time, or needs longer for the same rise, has the larger specific heat capacity.

> **Watch out.** Heating time stands for the heat taken in only because the heaters are identical: that is the conversion method.`,
    `比较两种液体的吸热能力时，除**物质种类**外其他条件都要相同：
- **质量相等**，用天平称量（而不是体积相等）；
- 用**相同的加热器**，使加热时间相同时吸收的热量相同；
- 加热时搅拌，使液体受热均匀。
然后可以加热**相同时间**比较升高的温度，或者升高**相同温度**比较加热时间。相同时间内升温少的、或升高相同温度需要时间长的，比热容大。

> **注意。** 只有加热器相同，加热时间才能表示吸收热量的多少，这是转换法。`,
  ),
  heatingSetupBank,
  t(
    "The answer keeps only the kind of liquid different and reads heat as the time on identical heaters.",
    "答案只让液体种类不同，并用相同加热器的加热时间表示吸热多少。",
  ),
);

type TimeCase = { readonly liquid: Text; readonly mode: "rise" | "time"; readonly a: number; readonly b: number };
const oil = t("cooking oil", "食用油");
const kerosene = t("kerosene", "煤油");
const liquidX = t("liquid X", "液体 X");
const milk = t("a salt solution", "盐水");
const timeCases: readonly TimeCase[] = [
  { liquid: oil, mode: "rise", a: 10, b: 20 },
  { liquid: kerosene, mode: "time", a: 6, b: 3 },
  { liquid: liquidX, mode: "rise", a: 12, b: 21 },
  { liquid: milk, mode: "time", a: 10, b: 8 },
  { liquid: oil, mode: "time", a: 8, b: 4 },
  { liquid: kerosene, mode: "rise", a: 8, b: 16 },
  { liquid: liquidX, mode: "time", a: 9, b: 6 },
  { liquid: milk, mode: "rise", a: 12, b: 15 },
  { liquid: liquidX, mode: "rise", a: 6, b: 9 },
  { liquid: oil, mode: "time", a: 10, b: 6 },
  { liquid: liquidX, mode: "time", a: 12, b: 4 },
  { liquid: kerosene, mode: "rise", a: 5, b: 12 },
];

const heatingTimes: KnowledgePointDef = {
  id: "specific-heat-from-heating-times",
  title: t("Specific heat from the experiment's data", "由实验数据求比热容"),
  explanation: t(
    `With equal masses on identical heaters, heat is proportional to heating time, and water is the yardstick, $c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$.
- **Same time**, so same heat: $c\\,\\Delta t$ is the same for both, so $c_{\\text{liquid}} = c_{\\text{water}} \\dfrac{\\Delta t_{\\text{water}}}{\\Delta t_{\\text{liquid}}}$.
- **Same rise**: heat is proportional to time, so $c_{\\text{liquid}} = c_{\\text{water}} \\dfrac{t_{\\text{liquid}}}{t_{\\text{water}}}$.
If oil rises $20\\ \\mathrm{°C}$ while water rises $10\\ \\mathrm{°C}$ in the same time: $c_{\\text{oil}} = 4.2 \\times 10^3 \\times \\dfrac{10}{20} = 2.1 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$.

> **Watch out.** For the same heat, the liquid that rises **more** has the **smaller** specific heat: the rises go in upside down.`,
    `质量相等、加热器相同时，吸收的热量与加热时间成正比，用水作标准，$c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$。
- **加热时间相同**，吸热相同：$c\\,\\Delta t$ 相等，所以 $c_{\\text{液}} = c_{\\text{水}} \\dfrac{\\Delta t_{\\text{水}}}{\\Delta t_{\\text{液}}}$。
- **升高温度相同**：吸热与时间成正比，所以 $c_{\\text{液}} = c_{\\text{水}} \\dfrac{t_{\\text{液}}}{t_{\\text{水}}}$。
若相同时间内油升高 $20\\ \\mathrm{°C}$、水升高 $10\\ \\mathrm{°C}$：$c_{\\text{油}} = 4.2 \\times 10^3 \\times \\dfrac{10}{20} = 2.1 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$。

> **注意。** 吸热相同时，升温**多**的比热容**小**：温度变化要倒过来比。`,
  ),

  generate(rng) {
    const c = rng.cycle(timeCases);
    const rise = c.mode === "rise";
    const ratio = rise ? n(c.a).div(n(c.b)) : n(c.b).div(n(c.a));
    const ans = n(4200).mul(ratio);
    const back = n(4200).div(ratio);
    const L = c.liquid;
    return quantityProblem({
      prompt: rise
        ? t(
            `Equal masses of water and ${L.en} are heated by identical heaters for the same time. Water rises $${c.a}\\ \\mathrm{°C}$ and ${L.en} rises $${c.b}\\ \\mathrm{°C}$. What is the specific heat capacity of ${L.en}? ($c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$)`,
            `用相同的加热器给质量相等的水和${L["zh-CN"]}加热相同时间，水升高 $${c.a}\\ \\mathrm{°C}$，${L["zh-CN"]}升高 $${c.b}\\ \\mathrm{°C}$。${L["zh-CN"]}的比热容是多少？（$c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$）`,
          )
        : t(
            `Equal masses of water and ${L.en} are heated by identical heaters through the same rise in temperature. Water takes $${c.a}\\ \\mathrm{min}$ and ${L.en} takes $${c.b}\\ \\mathrm{min}$. What is the specific heat capacity of ${L.en}? ($c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$)`,
            `用相同的加热器给质量相等的水和${L["zh-CN"]}加热，使它们升高相同的温度，水用了 $${c.a}\\ \\mathrm{min}$，${L["zh-CN"]}用了 $${c.b}\\ \\mathrm{min}$。${L["zh-CN"]}的比热容是多少？（$c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$）`,
          ),
      answer: ans,
      unit: "J/(kg·°C)",
      mistakes: [
        {
          value: back,
          why: rise
            ? t(
                "For the same heat, the larger rise means the smaller specific heat: the ratio is upside down.",
                "吸热相同时升温多的比热容小，比例颠倒了。",
              )
            : t(
                "For the same rise, the longer time means more heat and the larger specific heat: the ratio is upside down.",
                "升高相同温度时加热时间长的吸热多、比热容大，比例颠倒了。",
              ),
        },
        {
          value: n(4200),
          why: t("The two liquids behaved differently, so their specific heats differ.", "两种液体的表现不同，比热容也不同。"),
        },
      ],
      solution: withCheck(
        rise
          ? t(
              `Same time on identical heaters means the same heat: $c_{\\text{water}} m \\times ${c.a} = c_{\\text{liquid}} m \\times ${c.b}$. So
$$c_{\\text{liquid}} = 4.2 \\times 10^3 \\times \\dfrac{${c.a}}{${c.b}} = ${qty(ans, "J/(kg·°C)")}.$$`,
              `加热器相同、时间相同，吸热相同：$c_{\\text{水}} m \\times ${c.a} = c_{\\text{液}} m \\times ${c.b}$。所以
$$c_{\\text{液}} = 4.2 \\times 10^3 \\times \\dfrac{${c.a}}{${c.b}} = ${qty(ans, "J/(kg·°C)")}$$`,
            )
          : t(
              `Same mass and same rise, so the heats are as the specific heats; on identical heaters the heats are as the times. So
$$c_{\\text{liquid}} = 4.2 \\times 10^3 \\times \\dfrac{${c.b}}{${c.a}} = ${qty(ans, "J/(kg·°C)")}.$$`,
              `质量和升高的温度都相同，吸收的热量之比等于比热容之比；加热器相同时，吸热之比又等于加热时间之比。所以
$$c_{\\text{液}} = 4.2 \\times 10^3 \\times \\dfrac{${c.b}}{${c.a}} = ${qty(ans, "J/(kg·°C)")}$$`,
            ),
        rise
          ? t(
              `$${show(ans)} \\times ${c.b} = ${show(ans.mul(n(c.b)))}$ and $4200 \\times ${c.a} = ${show(n(4200 * c.a))}$: equal heats per kilogram. The ${L.en} rose more, and its specific heat is smaller than water's. ✓`,
              `$${show(ans)} \\times ${c.b} = ${show(ans.mul(n(c.b)))}$，$4200 \\times ${c.a} = ${show(n(4200 * c.a))}$：每千克吸热相等。${L["zh-CN"]}升温多，比热容比水小。✓`,
            )
          : t(
              `$\\dfrac{${show(ans)}}{4200} = ${show(ratio)}$, the same as $\\dfrac{${c.b}}{${c.a}}$, the ratio of the times. The liquid that needed ${c.b > c.a ? "longer" : "less time"} has the ${c.b > c.a ? "larger" : "smaller"} specific heat. ✓`,
              `$\\dfrac{${show(ans)}}{4200} = ${show(ratio)}$，等于加热时间之比 $\\dfrac{${c.b}}{${c.a}}$。加热时间${c.b > c.a ? "长" : "短"}的比热容${c.b > c.a ? "大" : "小"}。✓`,
            ),
      ),
    });
  },
};

const heaterRateCases = [
  { P: 500, m: 0.5, t0: 20, t1: 60, min: 2 },
  { P: 400, m: 0.2, t0: 15, t1: 55, min: 1 },
  { P: 600, m: 0.3, t0: 20, t1: 70, min: 3 },
  { P: 300, m: 0.4, t0: 10, t1: 40, min: 2 },
  { P: 800, m: 1, t0: 20, t1: 50, min: 5 },
  { P: 500, m: 0.25, t0: 18, t1: 68, min: 1 },
  { P: 700, m: 0.5, t0: 25, t1: 60, min: 2 },
  { P: 200, m: 0.1, t0: 20, t1: 60, min: 1 },
  { P: 900, m: 0.6, t0: 15, t1: 60, min: 2 },
  { P: 1000, m: 2, t0: 20, t1: 32, min: 4 },
  { P: 450, m: 0.3, t0: 22, t1: 67, min: 1 },
  { P: 600, m: 0.8, t0: 10, t1: 40, min: 4 },
] as const;

const heaterRate: KnowledgePointDef = {
  id: "specific-heat-from-a-heater",
  title: t("Specific heat from a heater's output", "由加热器放出的热量求比热容"),
  explanation: t(
    `A heater that gives a liquid a fixed heat every second, say $500\\ \\mathrm{J}$, gives it $Q = 500 \\times t$ joules in $t$ seconds. If all of it is taken in,
$$c = \\dfrac{Q}{m\\,\\Delta t}.$$
A heater giving $500\\ \\mathrm{J}$ each second warms $0.5\\ \\mathrm{kg}$ of a liquid from $20\\ \\mathrm{°C}$ to $60\\ \\mathrm{°C}$ in $2\\ \\mathrm{min}$: $Q = 500 \\times 120 = 6 \\times 10^4\\ \\mathrm{J}$, so $c = \\dfrac{6 \\times 10^4}{0.5 \\times 40} = 3 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$.

> **Watch out.** The heat per **second** must be multiplied by the time in **seconds**: change minutes to seconds first.`,
    `加热器每秒给液体一定的热量，例如 $500\\ \\mathrm{J}$，则 $t$ 秒内给出 $Q = 500 \\times t$ 焦。若这些热量全部被液体吸收，
$$c = \\dfrac{Q}{m\\,\\Delta t}$$
每秒放热 $500\\ \\mathrm{J}$ 的加热器在 $2\\ \\mathrm{min}$ 内把 $0.5\\ \\mathrm{kg}$ 液体从 $20\\ \\mathrm{°C}$ 加热到 $60\\ \\mathrm{°C}$：$Q = 500 \\times 120 = 6 \\times 10^4\\ \\mathrm{J}$，$c = \\dfrac{6 \\times 10^4}{0.5 \\times 40} = 3 \\times 10^3\\ \\mathrm{J/(kg \\cdot °C)}$。

> **注意。** 每**秒**的放热要乘以以**秒**为单位的时间：先把分钟化成秒。`,
  ),
  generate(rng) {
    const c = rng.cycle(heaterRateCases);
    const secs = c.min * 60;
    const Qh = n(c.P * secs);
    const dT = c.t1 - c.t0;
    const ans = Qh.div(n(c.m).mul(n(dT)));
    return quantityProblem({
      prompt: t(
        `A heater gives a liquid $${c.P}\\ \\mathrm{J}$ of heat every second, all of it taken in. In $${c.min}\\ \\mathrm{min}$ it warms $${show(c.m)}\\ \\mathrm{kg}$ of the liquid from $${c.t0}\\ \\mathrm{°C}$ to $${c.t1}\\ \\mathrm{°C}$. What is the liquid's specific heat capacity?`,
        `某加热器每秒给液体 $${c.P}\\ \\mathrm{J}$ 的热量，全部被液体吸收。它在 $${c.min}\\ \\mathrm{min}$ 内把 $${show(c.m)}\\ \\mathrm{kg}$ 的液体从 $${c.t0}\\ \\mathrm{°C}$ 加热到 $${c.t1}\\ \\mathrm{°C}$。这种液体的比热容是多少？`,
      ),
      answer: ans,
      unit: "J/(kg·°C)",
      mistakes: [
        {
          value: n(c.P * c.min).div(n(c.m).mul(n(dT))),
          why: t("The heat is given per second: change the minutes to seconds.", "热量是每秒给出的，要把分钟化成秒。"),
        },
        {
          value: Qh.div(n(c.m).mul(n(c.t1))),
          why: t(`Use the rise, $${c.t1} - ${c.t0}$, not the final temperature.`, `要用升高的温度 $${c.t1} - ${c.t0}$，而不是末温。`),
        },
      ],
      solution: withCheck(
        t(
          `In $${c.min}\\ \\mathrm{min} = ${secs}\\ \\mathrm{s}$ the liquid takes in $Q = ${c.P} \\times ${secs} = ${qty(Qh, "J")}$. It rises $${c.t1} - ${c.t0} = ${dT}\\ \\mathrm{°C}$, so
$$c = \\dfrac{Q}{m\\,\\Delta t} = \\dfrac{${show(Qh)}}{${show(c.m)} \\times ${dT}} = ${qty(ans, "J/(kg·°C)")}.$$`,
          `$${c.min}\\ \\mathrm{min} = ${secs}\\ \\mathrm{s}$，液体吸收的热量 $Q = ${c.P} \\times ${secs} = ${qty(Qh, "J")}$。升高的温度为 $${c.t1} - ${c.t0} = ${dT}\\ \\mathrm{°C}$，所以
$$c = \\dfrac{Q}{m\\,\\Delta t} = \\dfrac{${show(Qh)}}{${show(c.m)} \\times ${dT}} = ${qty(ans, "J/(kg·°C)")}$$`,
        ),
        t(
          `$cm\\Delta t = ${show(ans)} \\times ${show(c.m)} \\times ${dT} = ${show(Qh)}\\ \\mathrm{J}$, the heat the heater gave. ✓`,
          `$cm\\Delta t = ${show(ans)} \\times ${show(c.m)} \\times ${dT} = ${show(Qh)}\\ \\mathrm{J}$，正是加热器给出的热量。✓`,
        ),
      ),
    });
  },
};

export const specificHeatExperimentMiddle: TopicDef = {
  id: "specific-heat-experiment-middle",
  title: t("Comparing How Substances Take In Heat", "比较不同物质吸热的情况"),
  summary: t(
    "Set up the experiment that compares two liquids, read the specific heat of one from water's, and find a specific heat from a heater's output.",
    "设计比较两种液体吸热能力的实验，以水为标准由数据求比热容，并由加热器放出的热量求比热容。",
  ),
  strand: "thermal",
  prerequisites: ["specific-heat-middle"],
  encompasses: [],
  intro: t(
    `Specific heat capacity was found by experiment before it was ever a formula. Take equal masses of water and oil, heat them side by side on identical heaters, and watch the thermometers: the oil races ahead.

Everything in the experiment is chosen so that only one thing differs, the kind of liquid. Equal masses, identical heaters, stirring; and because the heaters are identical, the clock measures the heat.

With water as the yardstick, the numbers from the bench become a specific heat capacity: if oil rises twice as far in the same time, its specific heat is half of water's.`,
    `比热容最早是从实验中得到的。取质量相等的水和油，用相同的加热器并排加热，看温度计：油的温度升得快得多。

实验中的每个安排都是为了只让一个因素不同，即液体的种类：质量相等、加热器相同、不断搅拌；而且因为加热器相同，加热时间就表示吸热的多少。

以水为标准，实验数据就能算出比热容：相同时间内油升高的温度是水的两倍，它的比热容就是水的一半。`,
  ),
  knowledgePoints: [heatingSetup, heatingTimes, heaterRate],
};

// The power of a heat engine

const strokeCases = [
  { p: 8, S: 50, L: 10 },
  { p: 9, S: 40, L: 8 },
  { p: 10, S: 60, L: 12 },
  { p: 6, S: 80, L: 10 },
  { p: 12, S: 30, L: 5 },
  { p: 5, S: 100, L: 6 },
  { p: 7.5, S: 40, L: 10 },
  { p: 9, S: 50, L: 6 },
  { p: 8, S: 120, L: 15 },
  { p: 10, S: 25, L: 8 },
  { p: 6, S: 75, L: 12 },
  { p: 15, S: 20, L: 5 },
] as const;

const workInAStroke: KnowledgePointDef = {
  id: "work-in-a-power-stroke",
  title: t("Work done in a power stroke", "做功冲程中燃气做的功"),
  explanation: t(
    `In the power stroke the hot gas pushes the piston with an average pressure $p$. On a piston of area $S$ the force is $F = pS$, and over a stroke of length $L$ the work is
$$W = FL = pSL.$$
At $8 \\times 10^5\\ \\mathrm{Pa}$ on $50\\ \\mathrm{cm^2}$ over $10\\ \\mathrm{cm}$: $F = 8 \\times 10^5 \\times 5 \\times 10^{-3} = 4000\\ \\mathrm{N}$, $W = 4000 \\times 0.1 = 400\\ \\mathrm{J}$.

> **Watch out.** Change square centimetres to square metres ($1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$) and centimetres to metres before multiplying.`,
    `做功冲程中，高温燃气以平均压强 $p$ 推动活塞。活塞面积为 $S$ 时，压力 $F = pS$；活塞移动的距离（冲程长）为 $L$ 时，做的功
$$W = FL = pSL$$
压强 $8 \\times 10^5\\ \\mathrm{Pa}$、活塞面积 $50\\ \\mathrm{cm^2}$、冲程长 $10\\ \\mathrm{cm}$：$F = 8 \\times 10^5 \\times 5 \\times 10^{-3} = 4000\\ \\mathrm{N}$，$W = 4000 \\times 0.1 = 400\\ \\mathrm{J}$。

> **注意。** 相乘前要把平方厘米化成平方米（$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$），把厘米化成米。`,
  ),
  generate(rng) {
    const c = rng.cycle(strokeCases);
    const p = n(c.p).mul(n(100000));
    const S = n(c.S).div(n(10000));
    const L = n(c.L).div(n(100));
    const F = p.mul(S);
    const W = F.mul(L);
    return quantityProblem({
      prompt: t(
        `In the power stroke of a petrol engine the gas pushes the piston with an average pressure of $${show(c.p)} \\times 10^5\\ \\mathrm{Pa}$. The piston's area is $${c.S}\\ \\mathrm{cm^2}$ and it moves $${c.L}\\ \\mathrm{cm}$. How much work does the gas do in one power stroke?`,
        `汽油机做功冲程中，燃气对活塞的平均压强为 $${show(c.p)} \\times 10^5\\ \\mathrm{Pa}$，活塞面积为 $${c.S}\\ \\mathrm{cm^2}$，活塞移动的距离为 $${c.L}\\ \\mathrm{cm}$。一个做功冲程中燃气做的功是多少？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        {
          value: W.mul(n(100)),
          why: t("The stroke is in centimetres: change it to metres.", "冲程长度的单位是厘米，要化成米。"),
        },
        {
          value: F,
          why: t("That is the force on the piston; multiply by the distance it moves.", "这是活塞受到的压力，还要乘以移动的距离。"),
        },
      ],
      solution: withCheck(
        t(
          `$S = ${c.S}\\ \\mathrm{cm^2} = ${show(S)}\\ \\mathrm{m^2}$, so $F = pS = ${show(c.p)} \\times 10^5 \\times ${show(S)} = ${qty(F, "N")}$. With $L = ${show(L)}\\ \\mathrm{m}$,
$$W = FL = ${show(F)} \\times ${show(L)} = ${qty(W, "J")}.$$`,
          `$S = ${c.S}\\ \\mathrm{cm^2} = ${show(S)}\\ \\mathrm{m^2}$，所以 $F = pS = ${show(c.p)} \\times 10^5 \\times ${show(S)} = ${qty(F, "N")}$。$L = ${show(L)}\\ \\mathrm{m}$，
$$W = FL = ${show(F)} \\times ${show(L)} = ${qty(W, "J")}$$`,
        ),
        t(
          `In one step, $W = pSL = ${show(c.p)} \\times 10^5 \\times ${show(S)} \\times ${show(L)} = ${show(W)}\\ \\mathrm{J}$; a few hundred joules a stroke is typical of a small engine. ✓`,
          `一步算：$W = pSL = ${show(c.p)} \\times 10^5 \\times ${show(S)} \\times ${show(L)} = ${show(W)}\\ \\mathrm{J}$；每冲程几百焦，符合小型汽油机的实际。✓`,
        ),
      ),
    });
  },
};

const flywheelCases = [
  { W: 300, rpm: 1800 },
  { W: 500, rpm: 2400 },
  { W: 400, rpm: 1200 },
  { W: 600, rpm: 3000 },
  { W: 250, rpm: 2400 },
  { W: 800, rpm: 1500 },
  { W: 450, rpm: 3600 },
  { W: 200, rpm: 1200 },
  { W: 350, rpm: 2400 },
  { W: 900, rpm: 1800 },
  { W: 150, rpm: 3000 },
  { W: 700, rpm: 1200 },
] as const;

const flywheelPower: KnowledgePointDef = {
  id: "power-from-the-flywheel-speed",
  title: t("Power from the flywheel's speed", "由飞轮转速求功率"),
  explanation: t(
    `In a single-cylinder four-stroke engine, one working cycle has **four strokes**, turns the flywheel **twice**, and has **one** power stroke. A flywheel at $N$ turns per minute makes $\\dfrac{N}{60}$ turns per second and so $\\dfrac{N}{120}$ power strokes per second. With work $W$ in each power stroke,
$$P = W \\times \\dfrac{N}{120}.$$
At $1800\\ \\mathrm{r/min}$: $30$ turns per second, $15$ power strokes, and with $300\\ \\mathrm{J}$ each, $P = 4500\\ \\mathrm{W}$.

> **Watch out.** There is one power stroke for every **two** turns, not every turn, and minutes must become seconds.`,
    `单缸四冲程内燃机一个工作循环有**四个冲程**，飞轮转**两圈**，对外做功**一次**。飞轮转速为 $N$ 转每分时，每秒转 $\\dfrac{N}{60}$ 圈，每秒做功 $\\dfrac{N}{120}$ 次。每个做功冲程做功 $W$ 时，
$$P = W \\times \\dfrac{N}{120}$$
转速 $1800\\ \\mathrm{r/min}$：每秒转 $30$ 圈，做功 $15$ 次，每次 $300\\ \\mathrm{J}$，$P = 4500\\ \\mathrm{W}$。

> **注意。** 飞轮转**两**圈才做功一次，而不是每圈一次；还要把分钟化成秒。`,
  ),
  generate(rng) {
    const c = rng.cycle(flywheelCases);
    const perSec = n(c.rpm).div(n(120));
    const P = n(c.W).mul(perSec);
    return quantityProblem({
      prompt: t(
        `A single-cylinder four-stroke petrol engine does $${c.W}\\ \\mathrm{J}$ of work in each power stroke. Its flywheel turns at $${c.rpm}\\ \\mathrm{r/min}$. What is its power?`,
        `某单缸四冲程汽油机每个做功冲程做功 $${c.W}\\ \\mathrm{J}$，飞轮转速为 $${c.rpm}\\ \\mathrm{r/min}$。它的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        {
          value: P.mul(n(2)),
          why: t("There is one power stroke for every two turns of the flywheel.", "飞轮转两圈才做功一次。"),
        },
        {
          value: P.mul(n(60)),
          why: t("Power is work per second: change turns per minute to per second.", "功率是每秒做的功，要把每分钟的转数化成每秒。"),
        },
      ],
      solution: withCheck(
        t(
          `$${c.rpm}\\ \\mathrm{r/min} = ${c.rpm / 60}$ turns per second. Two turns make one power stroke, so there are $${show(perSec)}$ power strokes each second:
$$P = ${c.W} \\times ${show(perSec)} = ${qty(P, "W")}.$$`,
          `$${c.rpm}\\ \\mathrm{r/min}$ 即每秒 $${c.rpm / 60}$ 圈。飞轮转两圈做功一次，每秒做功 $${show(perSec)}$ 次：
$$P = ${c.W} \\times ${show(perSec)} = ${qty(P, "W")}$$`,
        ),
        t(
          `In one minute the engine does $${c.rpm / 2}$ power strokes, $${c.rpm / 2} \\times ${c.W} = ${show(n((c.rpm / 2) * c.W))}\\ \\mathrm{J}$; divided by $60\\ \\mathrm{s}$ that is $${show(P)}\\ \\mathrm{W}$. ✓`,
          `一分钟内做功 $${c.rpm / 2}$ 次，共 $${c.rpm / 2} \\times ${c.W} = ${show(n((c.rpm / 2) * c.W))}\\ \\mathrm{J}$，除以 $60\\ \\mathrm{s}$ 得 $${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      ),
    });
  },
};

const tripCases = [
  { F: 920, s: 100, eta: 25 },
  { F: 1150, s: 80, eta: 25 },
  { F: 690, s: 120, eta: 30 },
  { F: 1380, s: 50, eta: 30 },
  { F: 2300, s: 36, eta: 40 },
  { F: 805, s: 160, eta: 35 },
  { F: 460, s: 150, eta: 20 },
  { F: 1840, s: 45, eta: 36 },
  { F: 1035, s: 200, eta: 45 },
  { F: 575, s: 96, eta: 24 },
  { F: 3450, s: 20, eta: 30 },
  { F: 1610, s: 72, eta: 28 },
] as const;

const fuelForATrip: KnowledgePointDef = {
  id: "fuel-used-on-a-trip",
  title: t("Fuel used on a trip", "行驶一段路程消耗的燃油"),
  explanation: t(
    `A car moving at a steady speed is pushed forward by a force equal to the resistance $F$. Over a distance $s$ the engine does useful work $W = Fs$. With efficiency $\\eta$, the fuel must give out $Q = \\dfrac{W}{\\eta}$, and with heat value $q$ its mass is
$$m = \\dfrac{Q}{q} = \\dfrac{Fs}{\\eta\\,q}.$$
For petrol, $q = 4.6 \\times 10^7\\ \\mathrm{J/kg}$. Going $100\\ \\mathrm{km}$ against $920\\ \\mathrm{N}$ at $25\\%$: $W = 9.2 \\times 10^7\\ \\mathrm{J}$, $Q = 3.68 \\times 10^8\\ \\mathrm{J}$, $m = 8\\ \\mathrm{kg}$.

> **Watch out.** Divide by the efficiency: the fuel's heat is **more** than the useful work, never less.`,
    `汽车匀速行驶时，牵引力等于阻力 $F$。行驶路程 $s$，发动机做的有用功 $W = Fs$。效率为 $\\eta$ 时，燃油完全燃烧放出的热量 $Q = \\dfrac{W}{\\eta}$；热值为 $q$ 时，消耗燃油的质量
$$m = \\dfrac{Q}{q} = \\dfrac{Fs}{\\eta\\,q}$$
汽油的热值 $q = 4.6 \\times 10^7\\ \\mathrm{J/kg}$。阻力 $920\\ \\mathrm{N}$、行驶 $100\\ \\mathrm{km}$、效率 $25\\%$：$W = 9.2 \\times 10^7\\ \\mathrm{J}$，$Q = 3.68 \\times 10^8\\ \\mathrm{J}$，$m = 8\\ \\mathrm{kg}$。

> **注意。** 要除以效率：燃油放出的热量总**大于**有用功。`,
  ),
  generate(rng) {
    const c = rng.cycle(tripCases);
    const s = n(c.s).mul(n(1000));
    const W = n(c.F).mul(s);
    const eta = n(c.eta).div(n(100));
    const Qf = W.div(eta);
    const q = n(46000000);
    const m = Qf.div(q);
    return quantityProblem({
      prompt: t(
        `A car moves steadily for $${c.s}\\ \\mathrm{km}$ against a resistance of $${c.F}\\ \\mathrm{N}$. Its engine's efficiency is $${c.eta}\\%$. How much petrol does it burn? ($q = 4.6 \\times 10^7\\ \\mathrm{J/kg}$)`,
        `一辆汽车在阻力为 $${c.F}\\ \\mathrm{N}$ 的路面上匀速行驶 $${c.s}\\ \\mathrm{km}$，发动机的效率为 $${c.eta}\\%$。需要消耗多少汽油？（$q = 4.6 \\times 10^7\\ \\mathrm{J/kg}$）`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        {
          value: W.mul(eta).div(q),
          why: t("Divide the useful work by the efficiency; do not multiply.", "有用功要除以效率，而不是乘。"),
        },
        {
          value: W.div(q),
          why: t("The engine wastes much of the heat: divide by the efficiency too.", "发动机浪费了大部分热量，还要除以效率。"),
        },
        { value: m.div(n(1000)), why: t("Change kilometres to metres first.", "要先把千米化成米。") },
      ],
      solution: withCheck(
        t(
          `Useful work: $W = Fs = ${c.F} \\times ${show(s)} = ${qty(W, "J")}$. The petrol must give out
$$Q = \\dfrac{W}{\\eta} = \\dfrac{${show(W)}}{${show(eta)}} = ${qty(Qf, "J")},$$
so $m = \\dfrac{Q}{q} = \\dfrac{${show(Qf)}}{4.6 \\times 10^7} = ${qty(m, "kg")}$.`,
          `有用功：$W = Fs = ${c.F} \\times ${show(s)} = ${qty(W, "J")}$。汽油放出的热量
$$Q = \\dfrac{W}{\\eta} = \\dfrac{${show(W)}}{${show(eta)}} = ${qty(Qf, "J")}$$
所以 $m = \\dfrac{Q}{q} = \\dfrac{${show(Qf)}}{4.6 \\times 10^7} = ${qty(m, "kg")}$。`,
        ),
        t(
          `Burning $${show(m)}\\ \\mathrm{kg}$ gives $${show(m)} \\times 4.6 \\times 10^7 = ${qty(Qf, "J")}$, and $${c.eta}\\%$ of it is $${qty(W, "J")}$, the work done. ✓`,
          `$${show(m)}\\ \\mathrm{kg}$ 汽油放热 $${show(m)} \\times 4.6 \\times 10^7 = ${qty(Qf, "J")}$，其中 $${c.eta}\\%$ 为 $${qty(W, "J")}$，正是做的功。✓`,
        ),
      ),
    });
  },
};

export const enginePowerMiddle: TopicDef = {
  id: "engine-power-middle",
  title: t("Work and Power of a Heat Engine", "热机的功和功率"),
  summary: t(
    "Find the work of a power stroke from the gas pressure, an engine's power from its flywheel's speed, and the fuel a car burns on a trip.",
    "由燃气压强求做功冲程的功，由飞轮转速求功率，并求汽车行驶一段路程消耗的燃油。",
  ),
  strand: "thermal",
  prerequisites: ["engine-efficiency-middle", "power-middle", "pressure-of-solids"],
  encompasses: [],
  intro: t(
    `Inside a petrol engine the burning gas presses on the piston with several times the pressure of the air. Pressure times area is a force, and force times the length of the stroke is the work of one power stroke.

An engine repeats that stroke many times a second. Its flywheel turns twice for each working cycle, so counting the turns gives the number of power strokes, and the work per stroke times strokes per second is the power.

On the road, the same chain runs backwards: the work against resistance, divided by the engine's efficiency, is the heat the petrol must give, and that fixes how much petrol a trip will burn.`,
    `汽油机内，燃烧的气体对活塞的压强是大气压的好几倍。压强乘面积是压力，压力乘活塞移动的距离，就是一个做功冲程做的功。

内燃机每秒要重复很多次做功冲程。每个工作循环飞轮转两圈，数一数转数就知道做功次数，每次的功乘以每秒的做功次数就是功率。

在路上则倒过来算：克服阻力做的功除以发动机的效率，是汽油必须放出的热量，由此可以算出一段路程要烧掉多少汽油。`,
  ),
  knowledgePoints: [workInAStroke, flywheelPower, fuelForATrip],
};

// Reading circuit diagrams

type Pt = readonly [number, number];
const part = (kind: CircuitPart["kind"], from: Pt, to: Pt, extra: Partial<CircuitPart> = {}): CircuitPart => ({
  kind,
  from: [from[0], from[1]],
  to: [to[0], to[1]],
  ...extra,
});
const wire = (from: Pt, to: Pt) => part("wire", from, to);

type LadderAt = "top" | "bottom" | "left" | "right";
/** ladderCircuit draws two lamps in parallel, one above the other, with an ammeter in a branch or in the main line. */
const ladderCircuit = (top: string, bottom: string, at: LadderAt, meter: string) =>
  circuit({
    parts: [
      ...(at === "top"
        ? [part("lamp", [1, 0], [2, 0], { label: top }), part("ammeter", [2, 0], [3, 0], { label: meter })]
        : [part("lamp", [1, 0], [3, 0], { label: top })]),
      ...(at === "bottom"
        ? [part("lamp", [1, 1], [2, 1], { label: bottom, below: true }), part("ammeter", [2, 1], [3, 1], { label: meter, below: true })]
        : [part("lamp", [1, 1], [3, 1], { label: bottom, below: true })]),
      wire([1, 0], [1, 1]),
      wire([3, 0], [3, 1]),
      wire([0, 1], [1, 1]),
      wire([3, 1], [4, 1]),
      at === "left" ? part("ammeter", [0, 3], [0, 1], { label: meter }) : wire([0, 3], [0, 1]),
      at === "right" ? part("ammeter", [4, 1], [4, 3], { label: meter, below: true }) : wire([4, 1], [4, 3]),
      part("switch", [0, 3], [2, 3], { label: "S", below: true, closed: true }),
      part("cell", [4, 3], [2, 3]),
    ],
    dots: [
      [1, 1],
      [3, 1],
    ],
  });

type UprightAt = "left" | "right" | "bottomLeft" | "bottomMid" | "topMid";
/** uprightCircuit draws two lamps in parallel standing side by side, with an ammeter on one of the wires. */
const uprightCircuit = (left: string, right: string, at: UprightAt, meter: string) => {
  const [xl, xr] = [1.6, 3.2];
  return circuit({
    parts: [
      part("cell", [0, 2], [0, 0]),
      part("switch", [0, 0], [xl, 0], { label: "S", closed: true }),
      at === "topMid" ? part("ammeter", [xl, 0], [xr, 0], { label: meter }) : wire([xl, 0], [xr, 0]),
      ...(at === "left"
        ? [part("lamp", [xl, 0], [xl, 1], { label: left, below: true }), part("ammeter", [xl, 1], [xl, 2], { label: meter, below: true })]
        : [part("lamp", [xl, 0], [xl, 2], { label: left, below: true })]),
      ...(at === "right"
        ? [part("lamp", [xr, 0], [xr, 1], { label: right, below: true }), part("ammeter", [xr, 1], [xr, 2], { label: meter, below: true })]
        : [part("lamp", [xr, 0], [xr, 2], { label: right, below: true })]),
      at === "bottomLeft" ? part("ammeter", [0, 2], [xl, 2], { label: meter, below: true }) : wire([0, 2], [xl, 2]),
      at === "bottomMid" ? part("ammeter", [xl, 2], [xr, 2], { label: meter, below: true }) : wire([xl, 2], [xr, 2]),
    ],
    dots: [
      [xl, 0],
      [xl, 2],
    ],
  });
};

type Branch = "one" | "two" | "total";
const branchCategories: Record<Branch, Category> = {
  one: {
    name: t("The current in L₁", "通过 L₁ 的电流"),
    not: t("Only the current of L₁'s own branch passes through it in series.", "只有 L₁ 所在支路的电流才会串联通过它。"),
  },
  two: {
    name: t("The current in L₂", "通过 L₂ 的电流"),
    not: t("Only the current of L₂'s own branch passes through it in series.", "只有 L₂ 所在支路的电流才会串联通过它。"),
  },
  total: {
    name: t("The total current", "干路中的总电流"),
    not: t("The total current flows only between the source and the junctions.", "总电流只在电源与分支点之间的干路中流动。"),
  },
};

interface DiagramCase<K extends string> {
  readonly k: K;
  readonly svg: string;
  readonly reason: Text;
  readonly meter?: string;
}

const ammeterDiagrams: readonly DiagramCase<Branch>[] = [
  {
    k: "one",
    svg: ladderCircuit("L₁", "L₂", "top", "A₁"),
    meter: "A₁",
    reason: t("A₁ sits in the upper branch, in series with L₁ alone.", "A₁ 在上面的支路中，只与 L₁ 串联。"),
  },
  {
    k: "two",
    svg: ladderCircuit("L₁", "L₂", "bottom", "A₂"),
    meter: "A₂",
    reason: t("A₂ sits in the lower branch, in series with L₂ alone.", "A₂ 在下面的支路中，只与 L₂ 串联。"),
  },
  {
    k: "total",
    svg: ladderCircuit("L₁", "L₂", "left", "A"),
    meter: "A",
    reason: t(
      "A is on the wire from the switch to the left junction, before the current divides: the main line.",
      "A 在开关到左边分支点之间的导线上，电流还没有分开，是干路。",
    ),
  },
  {
    k: "one",
    svg: uprightCircuit("L₁", "L₂", "left", "A₁"),
    meter: "A₁",
    reason: t(
      "A₁ is below L₁ on the same upright wire, so only L₁'s current passes through it.",
      "A₁ 在 L₁ 下方的同一条竖直导线上，只有 L₁ 的电流通过它。",
    ),
  },
  {
    k: "two",
    svg: uprightCircuit("L₁", "L₂", "bottomMid", "A"),
    meter: "A",
    reason: t(
      "A is on the bottom wire **between** the two lamps. Current reaching it has come only through L₂; L₁'s current joins to its left. So it carries L₂'s current.",
      "A 在下方两灯**之间**的导线上。经过它的电流只来自 L₂；L₁ 的电流在它左边才汇合。所以它测的是 L₂ 的电流。",
    ),
  },
  {
    k: "total",
    svg: uprightCircuit("L₁", "L₂", "bottomLeft", "A"),
    meter: "A",
    reason: t(
      "A is between the cell and the first junction, where the currents of both lamps have joined: the main line.",
      "A 在电池与第一个分支点之间，两灯的电流已经汇合，是干路。",
    ),
  },
  {
    k: "one",
    svg: ladderCircuit("L₂", "L₁", "bottom", "A₁"),
    meter: "A₁",
    reason: t("Here L₁ is the lower lamp, and A₁ is in its branch.", "这里 L₁ 是下面的灯，A₁ 在它的支路中。"),
  },
  {
    k: "two",
    svg: uprightCircuit("L₁", "L₂", "topMid", "A₂"),
    meter: "A₂",
    reason: t(
      "A₂ is on the top wire after the junction above L₁: what goes through it goes on only to L₂.",
      "A₂ 在 L₁ 上方分支点之后的上方导线上：通过它的电流只流向 L₂。",
    ),
  },
  {
    k: "total",
    svg: ladderCircuit("L₂", "L₁", "right", "A"),
    meter: "A",
    reason: t("A is on the wire from the right junction back to the cell: the main line.", "A 在右边分支点回到电池的导线上，是干路。"),
  },
  {
    k: "one",
    svg: uprightCircuit("L₂", "L₁", "topMid", "A"),
    meter: "A",
    reason: t(
      "Here L₁ is the right-hand lamp. A is on the top wire beyond the junction above L₂, so its current goes on only to L₁.",
      "这里 L₁ 是右边的灯。A 在 L₂ 上方分支点之后的导线上，通过它的电流只流向 L₁。",
    ),
  },
  {
    k: "two",
    svg: uprightCircuit("L₂", "L₁", "left", "A₁"),
    meter: "A₁",
    reason: t("Here L₂ is the left-hand lamp, and the meter is on its upright wire.", "这里 L₂ 是左边的灯，电表与它在同一条竖直导线上。"),
  },
  {
    k: "total",
    svg: ladderCircuit("L₁", "L₂", "right", "A₃"),
    meter: "A₃",
    reason: t(
      "A₃ is on the return wire to the cell, outside both branches: the main line.",
      "A₃ 在回到电池的导线上，在两条支路之外，是干路。",
    ),
  },
];

const whatAmmeterMeasures: KnowledgePointDef = {
  id: "what-an-ammeter-measures",
  title: t("What an ammeter measures", "电流表测的是哪个电流"),
  explanation: t(
    `An ammeter measures the current that flows **through** it, so it measures whatever it is in series with. To read a diagram:
1. find the **junctions** where the current divides and joins;
2. a meter on a wire between the two junctions, on one lamp's path, measures that **branch**;
3. a meter on a wire between the source and the junctions measures the **total** current.

> **Watch out.** Follow the wires, not the picture: a meter drawn far from a lamp may still be in its branch, and a meter between two lamps may carry only one lamp's current.`,
    `电流表测的是**通过**它的电流，即与它串联的部分的电流。看图时：
1. 先找出电流分开和汇合的**分支点**；
2. 电表在两个分支点之间、某一盏灯的路径上，测的是这条**支路**的电流；
3. 电表在电源与分支点之间的导线上，测的是**干路**的总电流。

> **注意。** 要顺着导线看，不能只看位置：离灯很远的电表可能就在它的支路上，夹在两灯之间的电表也可能只通过一盏灯的电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(ammeterDiagrams);
    const meter = c.meter ?? "A";
    const p = classify(
      rng,
      branchCategories,
      [
        {
          q: t(
            `Lamps L₁ and L₂ are in parallel and the switch is closed. Which current does ammeter ${meter} in the figure measure?`,
            `灯 L₁、L₂ 并联，开关闭合。图中电流表 ${meter} 测的是哪个电流？`,
          ),
          k: c.k,
          reason: c.reason,
        },
      ],
      t(
        "Trace from the meter along the wires: it carries only the current of whatever lies in series with it.",
        "从电表出发顺着导线走：通过它的只是与它串联的那部分的电流。",
      ),
    );
    return {
      ...p,
      figure: fig(
        c.svg,
        "A circuit of a cell, a closed switch S and two lamps L₁ and L₂ in parallel, with an ammeter on one of the wires.",
        "由电池、闭合的开关 S 和并联的灯 L₁、L₂ 组成的电路，某根导线上接有一只电流表。",
      ),
    };
  },
};

type VAt = "aboveA" | "aboveB" | "aboveBoth" | "midLeft" | "midRight" | "vertical" | "sides" | "belowCell";
/** seriesVoltmeter draws two lamps in series along the top with a cell and switch below, and a voltmeter somewhere. */
const seriesVoltmeter = (a: string, b: string, at: VAt, cellLeft: boolean, ammeter = false) => {
  const parts: CircuitPart[] = [
    part("lamp", [0, 1], [2, 1], { label: a }),
    part("lamp", [2, 1], [4, 1], { label: b }),
    wire([4, 1], [4, 3]),
    ammeter ? part("ammeter", [0, 3], [0, 1], { label: "A" }) : wire([0, 1], [0, 3]),
    ...(cellLeft
      ? [part("cell", [2, 3], [0, 3]), part("switch", [4, 3], [2, 3], { label: "S", below: true, closed: true })]
      : [part("switch", [2, 3], [0, 3], { label: "S", below: true, closed: true }), part("cell", [4, 3], [2, 3])]),
  ];
  const dots: Pt[] = [];
  const v = (from: Pt, to: Pt, below = false) => part("voltmeter", from, to, { label: "V", below });
  if (at === "aboveA") parts.push(wire([0, 1], [0, 0]), v([0, 0], [2, 0]), wire([2, 0], [2, 1]));
  if (at === "aboveB") parts.push(wire([2, 1], [2, 0]), v([2, 0], [4, 0]), wire([4, 0], [4, 1]));
  if (at === "aboveBoth") parts.push(wire([0, 1], [0, 0]), v([0, 0], [4, 0]), wire([4, 0], [4, 1]));
  if (at === "midLeft") parts.push(wire([2, 1], [2, 2]), v([2, 2], [0, 2], true));
  if (at === "midRight") parts.push(wire([2, 1], [2, 2]), v([2, 2], [4, 2], true));
  if (at === "vertical") parts.push(part("voltmeter", [2, 1], [2, 3], { label: "V", below: true }));
  if (at === "sides") parts.push(v([0, 2], [4, 2], true));
  if (at === "belowCell")
    parts.push(
      ...(cellLeft
        ? [wire([0, 3], [0, 4]), v([0, 4], [2, 4], true), wire([2, 4], [2, 3])]
        : [wire([2, 3], [2, 4]), v([2, 4], [4, 4], true), wire([4, 4], [4, 3])]),
    );
  if (at === "aboveA" || at === "aboveBoth") dots.push([0, 1]);
  if (at === "aboveA" || at === "aboveB" || at === "midLeft" || at === "midRight" || at === "vertical") dots.push([2, 1]);
  if (at === "aboveB" || at === "aboveBoth") dots.push([4, 1]);
  if (at === "midLeft" || at === "sides") dots.push([0, 2]);
  if (at === "midRight" || at === "sides") dots.push([4, 2]);
  if (at === "vertical") dots.push([2, 3]);
  if (at === "belowCell") dots.push(cellLeft ? [0, 3] : [4, 3], [2, 3]);
  return circuit({ parts, dots });
};

type Across = "one" | "two" | "source";
const acrossCategories: Record<Across, Category> = {
  one: {
    name: t("The voltage across L₁", "L₁ 两端的电压"),
    not: t("L₁ alone must lie between the voltmeter's two ends.", "电压表两端之间只有 L₁ 时，测的才是 L₁ 两端的电压。"),
  },
  two: {
    name: t("The voltage across L₂", "L₂ 两端的电压"),
    not: t("L₂ alone must lie between the voltmeter's two ends.", "电压表两端之间只有 L₂ 时，测的才是 L₂ 两端的电压。"),
  },
  source: {
    name: t("The source's voltage, across both lamps", "电源电压（两灯两端的总电压）"),
    not: t("Then the voltmeter's ends would be joined straight to the source's terminals.", "那样电压表的两端应直接连在电源两极上。"),
  },
};

const voltmeterDiagrams: readonly DiagramCase<Across>[] = [
  {
    k: "one",
    svg: seriesVoltmeter("L₁", "L₂", "aboveA", true),
    reason: t("Its two ends join the two ends of L₁ and nothing else.", "它的两端分别接在 L₁ 的两端，中间没有别的元件。"),
  },
  {
    k: "two",
    svg: seriesVoltmeter("L₁", "L₂", "aboveB", true),
    reason: t("Its two ends join the two ends of L₂ and nothing else.", "它的两端分别接在 L₂ 的两端，中间没有别的元件。"),
  },
  {
    k: "source",
    svg: seriesVoltmeter("L₁", "L₂", "aboveBoth", true),
    reason: t(
      "Its ends are at the outer ends of the two lamps, so it is across both, which with the switch closed is the source's voltage.",
      "它的两端接在两灯的外侧，跨在两盏灯两端；开关闭合时这就是电源电压。",
    ),
  },
  {
    k: "one",
    svg: seriesVoltmeter("L₁", "L₂", "midLeft", false),
    reason: t(
      "One end is at the point between the lamps; the other reaches the left upright wire, which is joined to L₁'s left end. Only L₁ lies between them.",
      "一端接在两灯之间，另一端接到左边的竖直导线上，而这根导线与 L₁ 的左端相连。两端之间只有 L₁。",
    ),
  },
  {
    k: "two",
    svg: seriesVoltmeter("L₁", "L₂", "midRight", true),
    reason: t(
      "One end is between the lamps; the other reaches the right upright wire, joined to L₂'s right end. Only L₂ lies between them.",
      "一端接在两灯之间，另一端接到右边的竖直导线上，与 L₂ 的右端相连。两端之间只有 L₂。",
    ),
  },
  {
    k: "source",
    svg: seriesVoltmeter("L₁", "L₂", "belowCell", true),
    reason: t("It is joined straight across the cell: the source's voltage.", "它直接并联在电池两端，测的是电源电压。"),
  },
  {
    k: "one",
    svg: seriesVoltmeter("L₁", "L₂", "vertical", false),
    reason: t(
      "It runs from between the lamps down to the point between the switch and the cell. Going left from there, the closed switch adds no voltage, so only L₁ lies between its ends.",
      "它从两灯之间接到开关与电池之间。从这一点往左只经过闭合的开关（两端电压为零），再到 L₁，所以两端之间只有 L₁。",
    ),
  },
  {
    k: "two",
    svg: seriesVoltmeter("L₁", "L₂", "vertical", true),
    reason: t(
      "It runs from between the lamps down to the point between the cell and the switch. Going right from there, the closed switch adds no voltage, so only L₂ lies between its ends.",
      "它从两灯之间接到电池与开关之间。从这一点往右只经过闭合的开关（两端电压为零），再到 L₂，所以两端之间只有 L₂。",
    ),
  },
  {
    k: "source",
    svg: seriesVoltmeter("L₁", "L₂", "sides", false),
    reason: t(
      "Its ends are on the two upright wires, which join the outer ends of the two lamps: it is across both lamps, the source's voltage.",
      "它的两端接在左右两根竖直导线上，即两灯的外侧，跨在两盏灯两端，等于电源电压。",
    ),
  },
  {
    k: "one",
    svg: seriesVoltmeter("L₂", "L₁", "aboveB", false),
    reason: t("Here L₁ is the right-hand lamp, and the voltmeter is joined across it alone.", "这里 L₁ 是右边的灯，电压表只并联在它两端。"),
  },
  {
    k: "two",
    svg: seriesVoltmeter("L₂", "L₁", "midLeft", true),
    reason: t(
      "Here L₂ is the left-hand lamp. The voltmeter runs from between the lamps to the left upright wire, so only L₂ lies between its ends.",
      "这里 L₂ 是左边的灯。电压表从两灯之间接到左边的竖直导线上，两端之间只有 L₂。",
    ),
  },
  {
    k: "source",
    svg: seriesVoltmeter("L₂", "L₁", "belowCell", false),
    reason: t("It is joined straight across the cell: the source's voltage.", "它直接并联在电池两端，测的是电源电压。"),
  },
];
const voltmeterCases = voltmeterDiagrams.map((d, i) => ({ ...d, U: [3, 4.5, 6, 9][i % 4] ?? 3 }));

const whatVoltmeterMeasures: KnowledgePointDef = {
  id: "what-a-voltmeter-measures",
  title: t("What a voltmeter measures", "电压表测的是哪部分电压"),
  explanation: t(
    `A voltmeter measures the voltage between the two points its leads touch. To read a diagram, start at one end of the voltmeter and walk along the wires to the other end, taking the path that does **not** pass through the source:
- if only one lamp lies on that path, it measures that lamp;
- if both lamps lie on it, it measures both, which in a series circuit with the switch closed is the source's voltage;
- a closed switch or a plain wire on the path adds nothing.

> **Watch out.** A voltmeter drawn in the middle of the diagram is not necessarily across the middle lamp: where its leads land is what counts.`,
    `电压表测的是它两个接线柱所接两点之间的电压。看图时，从电压表的一端出发，沿导线走到另一端，选**不经过电源**的那条路：
- 路上只有一盏灯，测的就是这盏灯两端的电压；
- 路上有两盏灯，测的是两灯的总电压，开关闭合的串联电路中就是电源电压；
- 路上的闭合开关和导线不增加电压。

> **注意。** 画在图中间的电压表不一定测中间那盏灯：要看它的两端接在哪里。`,
  ),
  generate(rng) {
    const c = rng.cycle(voltmeterCases);
    const U = show(c.U);
    const p = classify(
      rng,
      acrossCategories,
      [
        {
          q: t(
            `Lamps L₁ and L₂ are in series on a source of $${U}\\ \\mathrm{V}$, and switch S is closed. Which voltage does the voltmeter V in the figure measure?`,
            `灯 L₁、L₂ 串联在 $${U}\\ \\mathrm{V}$ 的电源上，开关 S 闭合。图中电压表 V 测的是哪部分电压？`,
          ),
          k: c.k,
          reason: c.reason,
        },
      ],
      t(
        "Walk from one end of the voltmeter to the other without passing through the source, and list what lies on the way.",
        "从电压表一端出发、不经过电源走到另一端，看路上有哪些用电器。",
      ),
    );
    return {
      ...p,
      figure: fig(
        c.svg,
        "Two lamps L₁ and L₂ in series along the top, a cell and a closed switch S along the bottom, and a voltmeter V joined between two points of the circuit.",
        "灯 L₁、L₂ 串联在上方，电池和闭合的开关 S 在下方，电压表 V 接在电路中某两点之间。",
      ),
    };
  },
};

/** threeSwitches draws the circuit with lamps La, Lb and switches Sa (top), Sb (between the lamps) and Sc (down to the return). */
const threeSwitches = (la: string, lb: string, sa: string, sb: string, sc: string) =>
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [0, 0]),
      part("switch", [0, 0], [4, 0], { label: sa }),
      wire([4, 0], [4, 1]),
      part("lamp", [0, 1], [2, 1], { label: la }),
      part("switch", [2, 1], [4, 1], { label: sb }),
      part("lamp", [4, 1], [4, 3], { label: lb, below: true }),
      part("switch", [2, 1], [2, 3], { label: sc, below: true }),
      wire([4, 3], [0, 3]),
    ],
    dots: [
      [0, 1],
      [2, 1],
      [4, 1],
      [2, 3],
    ],
  });

type Arrangement = "series" | "parallel" | "single" | "short";
const arrangementCategories: Record<Arrangement, Category> = {
  series: {
    name: t("L₁ and L₂ in series", "L₁、L₂ 串联"),
    not: t("In series the current has one path through both lamps in turn.", "串联时电流只有一条路径，依次通过两灯。"),
  },
  parallel: {
    name: t("L₁ and L₂ in parallel", "L₁、L₂ 并联"),
    not: t("In parallel each lamp has its own path from one terminal to the other.", "并联时每盏灯都有一条从电源一极到另一极的独立路径。"),
  },
  single: {
    name: t("Only one lamp lights", "只有一盏灯亮"),
    not: t(
      "That needs one lamp shorted out or cut off while the other still has a path.",
      "那需要一盏灯被短路或断开，而另一盏灯仍有通路。",
    ),
  },
  short: {
    name: t("The source is short-circuited", "电源短路"),
    not: t(
      "That needs a path of switches and wires alone from one terminal to the other.",
      "那需要从电源一极只经过开关和导线就到达另一极。",
    ),
  },
};

interface SwitchCase {
  readonly names: readonly [string, string, string, string, string];
  readonly closed: string;
  readonly k: Arrangement;
  readonly reason: Text;
}
const v1 = ["L₁", "L₂", "S₁", "S₂", "S₃"] as const;
const v2 = ["L₂", "L₁", "S₃", "S₁", "S₂"] as const;
const v3 = ["L₁", "L₂", "S₂", "S₃", "S₁"] as const;
const switchCases: readonly SwitchCase[] = [
  {
    names: v1,
    closed: "S₂",
    k: "series",
    reason: t("With only S₂ closed the current goes L₁, S₂, L₂ in one path.", "只闭合 S₂，电流依次经过 L₁、S₂、L₂，只有一条路径。"),
  },
  {
    names: v1,
    closed: "S₁ and S₃",
    k: "parallel",
    reason: t(
      "One path goes through L₁ and down S₃; the other goes over S₁ and down through L₂. Each lamp has its own path: parallel.",
      "一条路经过 L₁ 再从 S₃ 回去；另一条经过 S₁ 再通过 L₂ 回去。两灯各有一条路径，是并联。",
    ),
  },
  {
    names: v1,
    closed: "S₂ and S₃",
    k: "single",
    reason: t(
      "The current goes through L₁ and straight down S₃. L₂'s two ends are joined by S₂ and S₃, so L₂ is shorted out: only L₁ lights.",
      "电流经过 L₁ 后直接从 S₃ 回去。L₂ 两端被 S₂、S₃ 连通而短路，只有 L₁ 亮。",
    ),
  },
  {
    names: v1,
    closed: "S₁, S₂ and S₃",
    k: "short",
    reason: t(
      "S₁, S₂ and S₃ together make a path of switches alone from one terminal of the cell to the other: a short circuit.",
      "S₁、S₂、S₃ 连成一条只有开关和导线的路径，从电源一极直接到另一极，电源短路。",
    ),
  },
  {
    names: v2,
    closed: "S₁",
    k: "series",
    reason: t(
      "With only S₁, the switch between the lamps, closed, the current goes L₂, S₁, L₁ in one path.",
      "只闭合两灯之间的 S₁，电流依次经过 L₂、S₁、L₁，是串联。",
    ),
  },
  {
    names: v2,
    closed: "S₂ and S₃",
    k: "parallel",
    reason: t(
      "One path goes through L₂ and down S₂; the other goes over S₃ and down through L₁: parallel.",
      "一条路经过 L₂ 再从 S₂ 回去；另一条经过 S₃ 再通过 L₁ 回去，是并联。",
    ),
  },
  {
    names: v2,
    closed: "S₃",
    k: "single",
    reason: t(
      "The current goes over S₃ and down through L₁. L₂ leads only to the open switches S₁ and S₂: only L₁ lights.",
      "电流经过 S₃ 再通过 L₁ 回去。L₂ 后面的 S₁、S₂ 都断开，没有电流，只有 L₁ 亮。",
    ),
  },
  {
    names: v2,
    closed: "S₁, S₂ and S₃",
    k: "short",
    reason: t(
      "All three switches closed join the cell's terminals through switches alone: a short circuit.",
      "三个开关都闭合，电源两极只经开关和导线相连，电源短路。",
    ),
  },
  {
    names: v3,
    closed: "S₃",
    k: "series",
    reason: t(
      "S₃ is the switch between the lamps; with only it closed the lamps are in one path: series.",
      "S₃ 是两灯之间的开关，只闭合它，两灯在一条路径上，是串联。",
    ),
  },
  {
    names: v3,
    closed: "S₁ and S₂",
    k: "parallel",
    reason: t(
      "One path goes through L₁ and down S₁; the other goes over S₂ and down through L₂: parallel.",
      "一条路经过 L₁ 再从 S₁ 回去；另一条经过 S₂ 再通过 L₂ 回去，是并联。",
    ),
  },
  {
    names: v3,
    closed: "S₂ and S₃",
    k: "single",
    reason: t(
      "S₂ and S₃ join L₁'s two ends, so L₁ is shorted out; the current goes over S₂ and down through L₂: only L₂ lights.",
      "S₂、S₃ 把 L₁ 两端连通，L₁ 被短路；电流经过 S₂ 再通过 L₂，只有 L₂ 亮。",
    ),
  },
  {
    names: v3,
    closed: "S₁, S₂ and S₃",
    k: "short",
    reason: t(
      "All three switches closed join the cell's terminals through switches alone: a short circuit.",
      "三个开关都闭合，电源两极只经开关和导线相连，电源短路。",
    ),
  },
];

const zhAnd = (s: string) => s.replace(", ", "、").replace(" and ", "、");

const switchesForArrangement: KnowledgePointDef = {
  id: "switches-for-series-or-parallel",
  title: t("Closing switches to change a circuit", "开关的通断与电路的连接方式"),
  explanation: t(
    `In a circuit with several switches, which switches are closed decides how the lamps are joined. For each set of switches, redraw the circuit in your head with closed switches as wires and open switches removed, then trace from the source's positive terminal:
- one path through both lamps: **series**;
- two paths, one through each lamp: **parallel**;
- a lamp whose two ends are joined by a wire is **shorted out** and goes dark;
- a path of wires alone from terminal to terminal is a **short circuit of the source**, which must never be made.

> **Watch out.** Closing more switches does not always light more lamps: one more switch can short out a lamp, or the whole source.`,
    `有多个开关的电路中，闭合哪些开关决定了灯的连接方式。对每一种情况，把闭合的开关看成导线、断开的开关去掉，从电源正极出发追踪电流：
- 只有一条路径依次通过两灯：**串联**；
- 有两条路径，各通过一盏灯：**并联**；
- 两端被导线直接连通的灯被**短路**，不亮；
- 从电源一极只经过导线就到另一极，是**电源短路**，绝不允许。

> **注意。** 闭合的开关越多，亮的灯不一定越多：多闭合一个开关可能使一盏灯短路，甚至使电源短路。`,
  ),
  generate(rng) {
    const c = rng.cycle(switchCases);
    const [la, lb, sa, sb, sc] = c.names;
    const p = classify(
      rng,
      arrangementCategories,
      [
        {
          q: t(
            `In the circuit shown, only ${c.closed} ${c.closed.includes(" ") ? "are" : "is"} closed. What happens?`,
            `在图示电路中，只闭合 ${zhAnd(c.closed)}。会出现什么情况？`,
          ),
          k: c.k,
          reason: c.reason,
        },
      ],
      t(
        "Replace closed switches by wires, remove open ones, and trace every path from the positive terminal back to the negative.",
        "把闭合的开关看成导线、去掉断开的开关，追踪从正极回到负极的每一条路径。",
      ),
    );
    return {
      ...p,
      figure: fig(
        threeSwitches(la, lb, sa, sb, sc),
        `A cell with lamp ${la} along the middle wire and lamp ${lb} on the right; switch ${sb} between the lamps, switch ${sa} on a wire over the top from the cell to ${lb}, and switch ${sc} from between the lamps down to the return wire.`,
        `电池、中间导线上的灯 ${la} 和右边的灯 ${lb}；两灯之间有开关 ${sb}，上方从电池接到 ${lb} 的导线上有开关 ${sa}，从两灯之间接到下方回路导线上有开关 ${sc}。`,
      ),
    };
  },
};

export const readingCircuitDiagramsMiddle: TopicDef = {
  id: "reading-circuit-diagrams-middle",
  title: t("Reading Circuit Diagrams", "识别电路"),
  summary: t(
    "Tell which current an ammeter measures and which voltage a voltmeter measures from a diagram, and how closing switches changes the way lamps are joined.",
    "从电路图判断电流表测哪个电流、电压表测哪部分电压，以及开关的通断怎样改变灯的连接方式。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["voltage-middle"],
  encompasses: [],
  intro: t(
    `A circuit diagram is a map, and like any map it can be drawn many ways. The same circuit can look tidy or tangled; a meter drawn in the middle may be measuring a lamp at the edge.

The rule for reading it never changes: follow the wires. An ammeter carries what flows through it, so look for the junctions where the current divides. A voltmeter measures between the two points it touches, so walk from one of its ends to the other.

Switches add a twist. Closing a switch turns it into a wire, and the same lamps can find themselves in series, in parallel, shorted out, or, if you are careless, across a short-circuited source.`,
    `电路图就像地图，同一个电路可以画成很多样子：可能整齐，也可能交错；画在中间的电表，测的也许是边上的那盏灯。

读图的规则始终不变：顺着导线走。电流表测通过它的电流，所以要找电流分开和汇合的分支点；电压表测它两端所接两点之间的电压，所以从它的一端走到另一端看看路上有什么。

开关又增加了变化。闭合的开关就相当于导线，同样的两盏灯可能变成串联、并联、被短路，稍不小心还会使电源短路。`,
  ),
  knowledgePoints: [whatAmmeterMeasures, whatVoltmeterMeasures, switchesForArrangement],
};

// Finding faults with meters

type Lamp = "one" | "two";
type SeriesFault = "oneOpen" | "oneShort" | "twoOpen" | "twoShort";
const seriesFaultCategories: Record<SeriesFault, Category> = {
  oneOpen: {
    name: t("L₁ is open-circuited", "L₁ 断路"),
    not: t(
      "A break at L₁ stops all current, and a voltmeter across L₁ would then read the source's voltage.",
      "L₁ 断路时电路中没有电流，并联在 L₁ 两端的电压表示数接近电源电压。",
    ),
  },
  oneShort: {
    name: t("L₁ is short-circuited", "L₁ 短路"),
    not: t(
      "A short at L₁ leaves L₂ lit and a current flowing, with no voltage across L₁.",
      "L₁ 短路时 L₂ 仍亮、电路中有电流，L₁ 两端电压为零。",
    ),
  },
  twoOpen: {
    name: t("L₂ is open-circuited", "L₂ 断路"),
    not: t(
      "A break at L₂ stops all current, and a voltmeter across L₂ would then read the source's voltage.",
      "L₂ 断路时电路中没有电流，并联在 L₂ 两端的电压表示数接近电源电压。",
    ),
  },
  twoShort: {
    name: t("L₂ is short-circuited", "L₂ 短路"),
    not: t(
      "A short at L₂ leaves L₁ lit and a current flowing, with no voltage across L₂.",
      "L₂ 短路时 L₁ 仍亮、电路中有电流，L₂ 两端电压为零。",
    ),
  },
};

const lampName = (l: Lamp) => (l === "one" ? "L₁" : "L₂");
const seriesFaultCases: readonly { readonly k: SeriesFault; readonly across: Lamp; readonly U: number }[] = [
  { k: "oneOpen", across: "one", U: 3 },
  { k: "oneShort", across: "two", U: 4.5 },
  { k: "twoOpen", across: "one", U: 6 },
  { k: "twoShort", across: "two", U: 3 },
  { k: "oneOpen", across: "two", U: 4.5 },
  { k: "oneShort", across: "one", U: 6 },
  { k: "twoOpen", across: "two", U: 3 },
  { k: "twoShort", across: "one", U: 4.5 },
  { k: "oneOpen", across: "one", U: 6 },
  { k: "oneShort", across: "two", U: 3 },
  { k: "twoOpen", across: "one", U: 4.5 },
  { k: "twoShort", across: "two", U: 6 },
];

const seriesFaults: KnowledgePointDef = {
  id: "faults-of-two-lamps-in-series",
  title: t("Faults of two lamps in series", "两灯串联电路的故障"),
  explanation: t(
    `Two lamps are in series with an ammeter, and a voltmeter is across one of them. When something is wrong, the meters say where:
- **no current** (ammeter at zero, both lamps dark) means an **open circuit**. If the voltmeter reads about the source's voltage, the break is in the lamp it is across; if it reads zero, the break is elsewhere;
- **a current** with one lamp dark means that lamp is **shorted**. If the voltmeter reads zero, it is the lamp across which it sits; if it reads the source's voltage, it is the other lamp.

> **Watch out.** An open lamp under a voltmeter does not read zero: the voltmeter, joined through the other lamp to both terminals, reads about the source's voltage.`,
    `两灯与电流表串联，电压表并联在其中一盏灯两端。电路出故障时，可以由电表判断位置：
- **没有电流**（电流表示数为零，两灯都不亮）是**断路**。电压表示数接近电源电压，断的是它并联的那盏灯；电压表示数为零，断点在别处；
- **有电流**但有一盏灯不亮，是这盏灯**短路**。电压表示数为零，短路的是它并联的灯；电压表示数等于电源电压，短路的是另一盏灯。

> **注意。** 电压表并联的灯断路时，示数并不是零：电压表通过另一盏灯连到电源两极上，示数接近电源电压。`,
  ),
  generate(rng) {
    const c = rng.cycle(seriesFaultCases);
    const X = lampName(c.across);
    const faultLamp: Lamp = c.k === "oneOpen" || c.k === "oneShort" ? "one" : "two";
    const F = lampName(faultLamp);
    const other = lampName(faultLamp === "one" ? "two" : "one");
    const open = c.k.endsWith("Open");
    const vReads = open ? faultLamp === c.across : faultLamp !== c.across;
    const U = show(c.U);
    const meters = open
      ? t(
          `both lamps stay dark, the ammeter reads zero and the voltmeter reads ${vReads ? `about $${U}\\ \\mathrm{V}$` : "zero"}`,
          `两灯都不亮，电流表示数为零，电压表${vReads ? `示数约为 $${U}\\ \\mathrm{V}$` : "示数为零"}`,
        )
      : t(
          `${F} stays dark but ${other} lights, the ammeter has a reading and the voltmeter reads ${vReads ? `$${U}\\ \\mathrm{V}$` : "zero"}`,
          `${F} 不亮而 ${other} 亮，电流表有示数，电压表${vReads ? `示数为 $${U}\\ \\mathrm{V}$` : "示数为零"}`,
        );
    const reason = open
      ? vReads
        ? t(
            `No current means a break. The voltmeter across ${X} still reads the source's voltage, so it is joined to both terminals through everything else: the break is at ${X}.`,
            `没有电流说明断路。并联在 ${X} 两端的电压表仍有接近电源电压的示数，说明它通过其余部分连到了电源两极：断的是 ${X}。`,
          )
        : t(
            `No current means a break. The voltmeter across ${X} reads zero, so the break is not at ${X} but in the rest of the circuit: ${F} is open.`,
            `没有电流说明断路。并联在 ${X} 两端的电压表示数为零，断点不在 ${X} 而在其余部分：${F} 断路。`,
          )
      : vReads
        ? t(
            `A current flows, so nothing is broken, but ${F} is dark: it is shorted. The voltmeter across ${X}, the lit lamp, reads the whole source's voltage, as it must when ${F} takes none.`,
            `电路中有电流，没有断路，但 ${F} 不亮：它被短路了。并联在发光的 ${X} 两端的电压表示数等于电源电压，正因为 ${F} 两端没有电压。`,
          )
        : t(
            `A current flows and ${F} is dark, so ${F} is shorted. The voltmeter is across ${F} itself and reads zero, as across a plain wire.`,
            `电路中有电流，${F} 不亮，说明 ${F} 被短路。电压表并联在 ${F} 两端，示数为零，就像并联在一根导线两端。`,
          );
    const p = classify(
      rng,
      seriesFaultCategories,
      [
        {
          q: t(
            `In the circuit shown the source gives $${U}\\ \\mathrm{V}$, and the voltmeter is across ${X}. After S is closed, ${meters.en}. There is one fault, in a lamp. What is it?`,
            `在图示电路中，电源电压为 $${U}\\ \\mathrm{V}$，电压表并联在 ${X} 两端。闭合 S 后，${meters["zh-CN"]}。电路中只有一处故障，出在灯上。故障是什么？`,
          ),
          k: c.k,
          reason,
        },
      ],
      t(
        "First the ammeter: a current rules out a break. Then the voltmeter: across a break it reads the source's voltage, across a short it reads zero.",
        "先看电流表：有电流就不是断路。再看电压表：并联在断路处示数接近电源电压，并联在短路处示数为零。",
      ),
    );
    return {
      ...p,
      figure: fig(
        seriesVoltmeter("L₁", "L₂", c.across === "one" ? "aboveA" : "aboveB", true, true),
        `Lamps L₁ and L₂ in series with an ammeter A, a cell and switch S; a voltmeter V is joined across ${X}.`,
        `灯 L₁、L₂ 与电流表 A、电池、开关 S 串联；电压表 V 并联在 ${X} 两端。`,
      ),
    };
  },
};

/** breakCircuit draws a cell, switch S and lamps L₁ and L₂ in series, with the points a, b, c and d marked. */
const breakCircuit = () =>
  circuit({
    parts: [
      part("switch", [0, 0], [2, 0], { label: "S", closed: true }),
      part("lamp", [2, 0], [4, 0], { label: "L₁" }),
      part("lamp", [4, 0], [4, 2], { label: "L₂", below: true }),
      wire([4, 2], [2, 2]),
      part("cell", [2, 2], [0, 2]),
      wire([0, 2], [0, 0]),
    ],
    marks: [
      { at: [0, 0], label: "a" },
      { at: [2, 0], label: "b" },
      { at: [4, 0], label: "c" },
      { at: [4, 2], label: "d", below: true },
    ],
  });

type Broken = "switch" | "one" | "two";
const brokenCategories: Record<Broken, Category> = {
  switch: {
    name: t("Switch S has a bad contact (open)", "开关 S 接触不良（断路）"),
    not: t("The break would then lie between a and b.", "那样断点应在 a、b 之间。"),
  },
  one: {
    name: t("L₁ is open-circuited", "L₁ 断路"),
    not: t("The break would then lie between b and c.", "那样断点应在 b、c 之间。"),
  },
  two: {
    name: t("L₂ is open-circuited", "L₂ 断路"),
    not: t("The break would then lie between c and d.", "那样断点应在 c、d 之间。"),
  },
};

const breakCases: readonly { readonly k: Broken; readonly U: number; readonly en: string; readonly zh: string; readonly why: Text }[] = [
  {
    k: "switch",
    U: 3,
    en: "$U_{ab} = 3\\ \\mathrm{V}$, $U_{bc} = 0$, $U_{cd} = 0$",
    zh: "$U_{ab} = 3\\ \\mathrm{V}$，$U_{bc} = 0$，$U_{cd} = 0$",
    why: t(
      "Only $U_{ab}$ equals the source's voltage, so the break is between a and b: the switch.",
      "只有 $U_{ab}$ 等于电源电压，断点在 a、b 之间，即开关处。",
    ),
  },
  {
    k: "one",
    U: 4.5,
    en: "$U_{ab} = 0$, $U_{bc} = 4.5\\ \\mathrm{V}$, $U_{cd} = 0$",
    zh: "$U_{ab} = 0$，$U_{bc} = 4.5\\ \\mathrm{V}$，$U_{cd} = 0$",
    why: t(
      "Only $U_{bc}$ equals the source's voltage: the break is between b and c, at L₁.",
      "只有 $U_{bc}$ 等于电源电压，断点在 b、c 之间，即 L₁。",
    ),
  },
  {
    k: "two",
    U: 6,
    en: "$U_{ab} = 0$, $U_{bc} = 0$, $U_{cd} = 6\\ \\mathrm{V}$",
    zh: "$U_{ab} = 0$，$U_{bc} = 0$，$U_{cd} = 6\\ \\mathrm{V}$",
    why: t(
      "Only $U_{cd}$ equals the source's voltage: the break is between c and d, at L₂.",
      "只有 $U_{cd}$ 等于电源电压，断点在 c、d 之间，即 L₂。",
    ),
  },
  {
    k: "switch",
    U: 4.5,
    en: "$U_{ac} = 4.5\\ \\mathrm{V}$ and $U_{bd} = 0$",
    zh: "$U_{ac} = 4.5\\ \\mathrm{V}$，$U_{bd} = 0$",
    why: t(
      "The break lies between a and c, but not between b and d: it must be between a and b, the switch.",
      "断点在 a、c 之间，又不在 b、d 之间，只能在 a、b 之间，即开关处。",
    ),
  },
  {
    k: "one",
    U: 6,
    en: "$U_{ac} = 6\\ \\mathrm{V}$ and $U_{bd} = 6\\ \\mathrm{V}$",
    zh: "$U_{ac} = 6\\ \\mathrm{V}$，$U_{bd} = 6\\ \\mathrm{V}$",
    why: t(
      "The break lies both between a and c and between b and d; the only part they share is b to c, L₁.",
      "断点既在 a、c 之间，又在 b、d 之间，两段的公共部分是 b、c 之间，即 L₁。",
    ),
  },
  {
    k: "two",
    U: 3,
    en: "$U_{bd} = 3\\ \\mathrm{V}$ and $U_{ac} = 0$",
    zh: "$U_{bd} = 3\\ \\mathrm{V}$，$U_{ac} = 0$",
    why: t(
      "The break lies between b and d but not between a and c: it must be between c and d, L₂.",
      "断点在 b、d 之间，又不在 a、c 之间，只能在 c、d 之间，即 L₂。",
    ),
  },
  {
    k: "switch",
    U: 6,
    en: "a wire joined between a and b makes both lamps light",
    zh: "用一根导线连接 a、b 两点，两灯都亮了",
    why: t(
      "Bridging a–b mends the circuit, so the break was there: the switch.",
      "连接 a、b 后电路接通，说明断点就在 a、b 之间，即开关处。",
    ),
  },
  {
    k: "one",
    U: 3,
    en: "a wire joined between b and c makes L₂ light, while L₁ stays dark",
    zh: "用一根导线连接 b、c 两点，L₂ 亮了而 L₁ 仍不亮",
    why: t("Bridging b–c, across L₁, mends the circuit: the break was in L₁.", "连接 b、c（即跨接 L₁）后电路接通，说明 L₁ 断路。"),
  },
  {
    k: "two",
    U: 4.5,
    en: "a wire joined between c and d makes L₁ light, while L₂ stays dark",
    zh: "用一根导线连接 c、d 两点，L₁ 亮了而 L₂ 仍不亮",
    why: t("Bridging c–d, across L₂, mends the circuit: the break was in L₂.", "连接 c、d（即跨接 L₂）后电路接通，说明 L₂ 断路。"),
  },
  {
    k: "switch",
    U: 3,
    en: "$U_{ad} = 3\\ \\mathrm{V}$, $U_{bd} = 0$ and $U_{ab} = 3\\ \\mathrm{V}$",
    zh: "$U_{ad} = 3\\ \\mathrm{V}$，$U_{bd} = 0$，$U_{ab} = 3\\ \\mathrm{V}$",
    why: t(
      "$U_{ad}$ is just the source. $U_{bd} = 0$ clears both lamps, and $U_{ab}$ equal to the source's voltage puts the break at the switch.",
      "$U_{ad}$ 就是电源电压。$U_{bd} = 0$ 说明两灯都没断，$U_{ab}$ 等于电源电压，断点在开关处。",
    ),
  },
  {
    k: "one",
    U: 4.5,
    en: "$U_{ab} = 0$, $U_{bd} = 4.5\\ \\mathrm{V}$ and $U_{cd} = 0$",
    zh: "$U_{ab} = 0$，$U_{bd} = 4.5\\ \\mathrm{V}$，$U_{cd} = 0$",
    why: t(
      "The break is between b and d, but not between c and d: it is between b and c, L₁.",
      "断点在 b、d 之间，又不在 c、d 之间，只能在 b、c 之间，即 L₁。",
    ),
  },
  {
    k: "two",
    U: 6,
    en: "$U_{ad} = 6\\ \\mathrm{V}$, $U_{ac} = 0$ and $U_{cd} = 6\\ \\mathrm{V}$",
    zh: "$U_{ad} = 6\\ \\mathrm{V}$，$U_{ac} = 0$，$U_{cd} = 6\\ \\mathrm{V}$",
    why: t(
      "$U_{ac} = 0$ clears the switch and L₁; $U_{cd}$ equal to the source's voltage puts the break in L₂.",
      "$U_{ac} = 0$ 说明开关和 L₁ 都没断；$U_{cd}$ 等于电源电压，断点在 L₂。",
    ),
  },
];

const findingABreak: KnowledgePointDef = {
  id: "finding-a-break-with-a-voltmeter",
  title: t("Finding a break with a voltmeter or a wire", "用电压表或导线查找断路处"),
  explanation: t(
    `When a series circuit has one break and nothing lights, touch a voltmeter across one part at a time:
- across the part **with the break**, it reads about the **source's voltage**, because the rest of the circuit joins it to both terminals;
- across any part **without** the break, it reads **zero**.
A wire can test the same way: joining it across the broken part **mends** the circuit and the other lamps light.

> **Watch out.** The voltmeter reads the source's voltage across the **broken** part, not across a working one: a reading points to the break.`,
    `串联电路中有一处断路、用电器都不工作时，可以把电压表依次并联在各部分两端：
- 并联在**断路处**两端时，示数接近**电源电压**，因为其余部分把它连到了电源两极；
- 并联在**没有断路**的部分两端时，示数为**零**。
用导线也可以检查：把导线并联在断路处两端，电路被**接通**，其他灯就亮了。

> **注意。** 电压表并联在**断路处**时才有接近电源电压的示数，而不是在完好的部分：有示数的地方就是断点。`,
  ),
  generate(rng) {
    const c = rng.cycle(breakCases);
    const U = show(c.U);
    const p = classify(
      rng,
      brokenCategories,
      [
        {
          q: t(
            `In the circuit shown the source gives $${U}\\ \\mathrm{V}$. With S closed neither lamp lights, and there is one break. Testing gives: ${c.en}. Where is the break?`,
            `在图示电路中，电源电压为 $${U}\\ \\mathrm{V}$。闭合 S 后两灯都不亮，电路中只有一处断路。检查发现：${c.zh}。断路发生在哪里？`,
          ),
          k: c.k,
          reason: c.why,
        },
      ],
      t(
        "The break is in every stretch across which the voltmeter reads the source's voltage, and in none across which it reads zero.",
        "断点一定在电压表示数等于电源电压的那段之中，而不在示数为零的那段之中。",
      ),
    );
    return {
      ...p,
      figure: fig(
        breakCircuit(),
        "A series circuit: point a, switch S, point b, lamp L₁, point c, lamp L₂, point d, then a cell back to a.",
        "串联电路：a 点、开关 S、b 点、灯 L₁、c 点、灯 L₂、d 点，再经电池回到 a 点。",
      ),
    };
  },
};

/** parallelFaultCircuit draws L₁ with A₁ in one branch, L₂ in the other, and ammeter A in the main line. */
const parallelFaultCircuit = () =>
  circuit({
    parts: [
      part("lamp", [1, 0], [2, 0], { label: "L₁" }),
      part("ammeter", [2, 0], [3, 0], { label: "A₁" }),
      part("lamp", [1, 1], [3, 1], { label: "L₂", below: true }),
      wire([1, 0], [1, 1]),
      wire([3, 0], [3, 1]),
      wire([0, 1], [1, 1]),
      wire([3, 1], [4, 1]),
      part("ammeter", [0, 3], [0, 1], { label: "A" }),
      wire([4, 1], [4, 3]),
      part("switch", [0, 3], [2, 3], { label: "S", below: true, closed: true }),
      part("cell", [4, 3], [2, 3]),
    ],
    dots: [
      [1, 1],
      [3, 1],
    ],
  });

type ParallelFault = "oneOpen" | "twoOpen" | "short";
const parallelFaultCategories: Record<ParallelFault, Category> = {
  oneOpen: {
    name: t("L₁ is open-circuited", "L₁ 断路"),
    not: t("Then L₁'s branch, and A₁, would carry no current while L₂ stayed lit.", "那样 L₁ 支路（和 A₁）中没有电流，而 L₂ 仍亮。"),
  },
  twoOpen: {
    name: t("L₂ is open-circuited", "L₂ 断路"),
    not: t("Then only L₁'s branch would carry current, and A₁ and A would read the same.", "那样只有 L₁ 支路有电流，A₁ 和 A 的示数相同。"),
  },
  short: {
    name: t("A lamp is short-circuited", "某盏灯短路"),
    not: t(
      "A short in parallel shorts the source: both lamps go out and the current becomes very large.",
      "并联电路中一盏灯短路会使电源短路：两灯都熄灭，电流很大。",
    ),
  },
};

const parallelFaultCases: readonly { readonly k: ParallelFault; readonly en: string; readonly zh: string; readonly why: Text }[] = [
  {
    k: "oneOpen",
    en: "L₁ goes out and L₂ stays lit; A₁ reads zero and A reads 0.3 A",
    zh: "L₁ 熄灭，L₂ 仍亮；A₁ 示数为零，A 示数为 0.3 A",
    why: t("No current in L₁'s branch while L₂ works: L₁ is broken.", "L₁ 支路没有电流而 L₂ 正常工作，说明 L₁ 断路。"),
  },
  {
    k: "twoOpen",
    en: "L₂ goes out and L₁ stays lit; A₁ and A both read 0.25 A",
    zh: "L₂ 熄灭，L₁ 仍亮；A₁ 和 A 的示数都是 0.25 A",
    why: t(
      "The total equals L₁'s current, so L₂'s branch carries nothing: L₂ is broken.",
      "总电流等于 L₁ 的电流，L₂ 支路没有电流，说明 L₂ 断路。",
    ),
  },
  {
    k: "short",
    en: "both lamps go out at once, A's pointer swings past full scale and the cell grows hot",
    zh: "两灯同时熄灭，A 的指针偏转超过满刻度，电池发热",
    why: t(
      "A huge current with both lamps out means the source is shorted, which in parallel comes from one lamp being shorted.",
      "电流很大、两灯都熄灭，说明电源被短路；并联电路中这是由某盏灯短路造成的。",
    ),
  },
  {
    k: "oneOpen",
    en: "A's reading falls from 0.5 A to 0.2 A, A₁'s falls to zero, and one lamp stays lit",
    zh: "A 的示数从 0.5 A 减小到 0.2 A，A₁ 的示数减小到零，有一盏灯仍亮",
    why: t(
      "A₁, in L₁'s branch, reads zero: that branch is broken, and the 0.2 A left is L₂'s.",
      "L₁ 支路中的 A₁ 示数为零，这条支路断了；剩下的 0.2 A 是 L₂ 的电流。",
    ),
  },
  {
    k: "twoOpen",
    en: "A's reading falls from 0.6 A to 0.4 A, while A₁ still reads 0.4 A",
    zh: "A 的示数从 0.6 A 减小到 0.4 A，而 A₁ 的示数仍为 0.4 A",
    why: t(
      "L₁'s current is unchanged and the total has lost L₂'s 0.2 A: L₂ is broken.",
      "L₁ 的电流不变，总电流少了 L₂ 的 0.2 A，说明 L₂ 断路。",
    ),
  },
  {
    k: "short",
    en: "both lamps go dark together, and A shows a current far larger than before",
    zh: "两灯一起熄灭，A 的示数比原来大得多",
    why: t(
      "Both lamps dark with a far larger current: the source is shorted through one shorted lamp.",
      "两灯都熄灭而电流大得多，说明某盏灯短路使电源短路。",
    ),
  },
  {
    k: "oneOpen",
    en: "only L₂ lights; A reads 0.35 A and A₁ reads nothing",
    zh: "只有 L₂ 亮；A 示数为 0.35 A，A₁ 没有示数",
    why: t(
      "The meter in L₁'s branch reads nothing while L₂ lights: L₁'s branch is broken.",
      "L₁ 支路中的电表没有示数而 L₂ 亮，说明 L₁ 断路。",
    ),
  },
  {
    k: "twoOpen",
    en: "only L₁ lights, and A₁ and A read the same, 0.3 A",
    zh: "只有 L₁ 亮，A₁ 与 A 的示数相同，都是 0.3 A",
    why: t("All the current goes through L₁; none through L₂: L₂ is broken.", "全部电流都通过 L₁，L₂ 中没有电流，说明 L₂ 断路。"),
  },
  {
    k: "short",
    en: "the moment S is closed both lamps stay dark and the wires grow hot",
    zh: "闭合 S 的瞬间两灯都不亮，导线发热",
    why: t(
      "Hot wires and no light mean a very large current bypassing the lamps: a short, which in parallel shorts the source.",
      "导线发热而灯不亮，说明有很大的电流绕过了灯：某盏灯短路使电源短路。",
    ),
  },
  {
    k: "oneOpen",
    en: "one lamp goes out; A₁ now reads zero, and A's reading drops by 0.15 A",
    zh: "有一盏灯熄灭；A₁ 的示数变为零，A 的示数减小了 0.15 A",
    why: t("A₁, which only L₁'s current passes through, reads zero: L₁ is broken.", "只通过 L₁ 电流的 A₁ 示数为零，说明 L₁ 断路。"),
  },
  {
    k: "twoOpen",
    en: "one lamp goes out; A₁'s reading is unchanged at 0.2 A and A's falls to 0.2 A",
    zh: "有一盏灯熄灭；A₁ 的示数仍为 0.2 A，A 的示数减小到 0.2 A",
    why: t(
      "L₁ still carries its 0.2 A and that is now the whole current: L₂ is broken.",
      "L₁ 仍通过 0.2 A，而这已是全部电流，说明 L₂ 断路。",
    ),
  },
  {
    k: "short",
    en: "both lamps go out and the ammeter A is damaged by the large current",
    zh: "两灯都熄灭，电流表 A 被很大的电流烧坏",
    why: t(
      "A current large enough to damage A, with both lamps out: the source is shorted by a shorted lamp.",
      "电流大到烧坏 A，两灯都熄灭：某盏灯短路使电源短路。",
    ),
  },
];

const parallelFaults: KnowledgePointDef = {
  id: "faults-of-two-lamps-in-parallel",
  title: t("Faults of two lamps in parallel", "两灯并联电路的故障"),
  explanation: t(
    `In a parallel circuit each lamp has its own branch, so faults show differently from series:
- one lamp **open**: that lamp goes out, the other **keeps working**; the meter in the broken branch reads zero and the total falls by that branch's current;
- one lamp **shorted**: the short joins the source's terminals by a wire, so **both** lamps go out and the current is **very large**, enough to heat the source or burn a meter.
So in parallel, one lamp out with the other lit always means a **break**, never a short.

> **Watch out.** A short in one branch does not leave the other lamp lit, as it would in series: it shorts the whole source.`,
    `并联电路中每盏灯都有自己的支路，故障的表现与串联不同：
- 一盏灯**断路**：这盏灯熄灭，另一盏**照常工作**；断路支路中的电表示数为零，干路电流减小该支路的电流；
- 一盏灯**短路**：导线把电源两极直接连通，**两盏**灯都熄灭，电流**很大**，会使电源发热甚至烧坏电表。
所以并联电路中一盏灯灭、另一盏仍亮，一定是**断路**，不会是短路。

> **注意。** 并联电路中一条支路短路时，另一盏灯并不会像串联时那样仍然发光：整个电源都被短路了。`,
  ),
  generate(rng) {
    const c = rng.cycle(parallelFaultCases);
    const p = classify(
      rng,
      parallelFaultCategories,
      [
        {
          q: t(
            `In the circuit shown both lamps were lit. Suddenly ${c.en}. There is one fault, in a lamp. What is it?`,
            `在图示电路中，两灯原来都正常发光。突然${c.zh}。电路中只有一处故障，出在灯上。故障是什么？`,
          ),
          k: c.k,
          reason: c.why,
        },
      ],
      t(
        "In parallel, a lamp out with the other lit is a break in its branch; both out with a huge current is a short.",
        "并联电路中，一盏灯灭而另一盏亮，是该支路断路；两灯都灭且电流很大，是短路。",
      ),
    );
    return {
      ...p,
      figure: fig(
        parallelFaultCircuit(),
        "Lamps L₁ and L₂ in parallel; ammeter A₁ in L₁'s branch and ammeter A in the main line, with a cell and switch S.",
        "灯 L₁、L₂ 并联；电流表 A₁ 在 L₁ 支路上，电流表 A 在干路上，还有电池和开关 S。",
      ),
    };
  },
};

export const circuitFaultsMiddle: TopicDef = {
  id: "circuit-faults-middle",
  title: t("Finding Faults with Meters", "用电表判断电路故障"),
  summary: t(
    "Tell open from short circuits in two lamps in series from the meters, find a break with a voltmeter or a wire, and read faults in parallel circuits.",
    "由电表示数判断两灯串联电路中的断路和短路，用电压表或导线查找断路处，并判断并联电路的故障。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["reading-circuit-diagrams-middle"],
  encompasses: [],
  intro: t(
    `When a circuit stops working, the meters already in it can find the fault without taking anything apart.

The ammeter answers the first question: is any current flowing? None means a break somewhere; some means the circuit is whole and a dark lamp must be shorted. The voltmeter answers the second: across a break it reads the source's voltage, across a short it reads zero.

Parallel circuits behave differently. Each lamp has its own branch, so a break silences only one lamp, while a short in any branch shorts the whole source and puts every lamp out.`,
    `电路不工作时，用电路中已有的电表就能找到故障，不必把电路拆开。

电流表回答第一个问题：有没有电流？没有电流说明某处断路；有电流说明电路是通的，不亮的灯一定被短路了。电压表回答第二个问题：并联在断路处示数接近电源电压，并联在短路处示数为零。

并联电路的情况不同。每盏灯有自己的支路，一处断路只让一盏灯熄灭；而任何一条支路短路，都会使整个电源短路，所有的灯都熄灭。`,
  ),
  knowledgePoints: [seriesFaults, findingABreak, parallelFaults],
};

// Factors of resistance in the experiment

type Material = "Ni" | "Mn";
interface WireRow {
  readonly m: Material;
  readonly L: number;
  readonly S: number;
  readonly I: number;
}
const wireTables: readonly (readonly [WireRow, WireRow, WireRow, WireRow])[] = [
  [
    { m: "Ni", L: 1, S: 0.5, I: 0.2 },
    { m: "Ni", L: 0.5, S: 0.5, I: 0.4 },
    { m: "Ni", L: 1, S: 1, I: 0.4 },
    { m: "Mn", L: 1, S: 0.5, I: 0.5 },
  ],
  [
    { m: "Ni", L: 1, S: 0.5, I: 0.2 },
    { m: "Mn", L: 1, S: 0.5, I: 0.5 },
    { m: "Ni", L: 0.5, S: 0.5, I: 0.4 },
    { m: "Ni", L: 1, S: 1, I: 0.4 },
  ],
  [
    { m: "Mn", L: 1, S: 1, I: 0.4 },
    { m: "Mn", L: 1, S: 0.5, I: 0.2 },
    { m: "Ni", L: 1, S: 1, I: 0.16 },
    { m: "Mn", L: 0.5, S: 1, I: 0.8 },
  ],
  [
    { m: "Ni", L: 2, S: 0.5, I: 0.2 },
    { m: "Ni", L: 1, S: 0.5, I: 0.4 },
    { m: "Mn", L: 2, S: 0.5, I: 0.5 },
    { m: "Ni", L: 2, S: 1, I: 0.4 },
  ],
];
const materialName: Record<Material, Text> = { Ni: t("nichrome", "镍铬合金"), Mn: t("manganin", "锰铜合金") };
const wireTable = (i: number, withCurrent: boolean): Text => {
  const rows = wireTables[i] ?? wireTables[0]!;
  const letters = ["A", "B", "C", "D"];
  const line = (locale: "en" | "zh-CN") =>
    rows
      .map(
        (r, j) => `| ${letters[j]} | ${materialName[r.m][locale]} | ${show(r.L)} | ${show(r.S)} |${withCurrent ? ` ${show(r.I)} |` : ""}`,
      )
      .join("\n");
  return t(
    `| Wire | Material | Length (m) | Cross-section (mm²) |${withCurrent ? " Current (A) |" : ""}\n| --- | --- | --- | --- |${withCurrent ? " --- |" : ""}\n${line("en")}`,
    `| 导线 | 材料 | 长度（m） | 横截面积（mm²） |${withCurrent ? " 电流（A） |" : ""}\n| --- | --- | --- | --- |${withCurrent ? " --- |" : ""}\n${line("zh-CN")}`,
  );
};

type Pair = "AB" | "AC" | "AD";
const pairCategories: Record<Pair, Category> = {
  AB: { name: t("A and B", "A 和 B"), not: t("Check that A and B differ in that factor only.", "检查 A 与 B 是否只有这一个因素不同。") },
  AC: { name: t("A and C", "A 和 C"), not: t("Check that A and C differ in that factor only.", "检查 A 与 C 是否只有这一个因素不同。") },
  AD: { name: t("A and D", "A 和 D"), not: t("Check that A and D differ in that factor only.", "检查 A 与 D 是否只有这一个因素不同。") },
};
type Factor = "length" | "area" | "material";
const factorName: Record<Factor, Text> = {
  length: t("length", "长度"),
  area: t("cross-sectional area", "横截面积"),
  material: t("material", "材料"),
};
const pairCases: readonly { readonly table: number; readonly factor: Factor; readonly k: Pair }[] = [
  { table: 0, factor: "length", k: "AB" },
  { table: 1, factor: "length", k: "AC" },
  { table: 2, factor: "length", k: "AD" },
  { table: 2, factor: "area", k: "AB" },
  { table: 0, factor: "area", k: "AC" },
  { table: 1, factor: "area", k: "AD" },
  { table: 1, factor: "material", k: "AB" },
  { table: 2, factor: "material", k: "AC" },
  { table: 0, factor: "material", k: "AD" },
  { table: 3, factor: "length", k: "AB" },
  { table: 3, factor: "material", k: "AC" },
  { table: 3, factor: "area", k: "AD" },
];

const choosingWires: KnowledgePointDef = {
  id: "choosing-wires-to-compare",
  title: t("Choosing wires to compare", "选择合适的导线进行比较"),
  explanation: t(
    `To find how one factor affects resistance, compare two wires that differ in **that factor only** and are the same in the others:
- for **length**: same material, same cross-section, different lengths;
- for **cross-sectional area**: same material, same length, different cross-sections;
- for **material**: same length, same cross-section, different materials.

> **Watch out.** Two wires that differ in two factors at once cannot show the effect of either: you would not know which one made the difference.`,
    `探究某一个因素对电阻的影响时，要选**只有这个因素不同**、其他因素都相同的两根导线：
- 探究**长度**：材料相同、横截面积相同、长度不同；
- 探究**横截面积**：材料相同、长度相同、横截面积不同；
- 探究**材料**：长度相同、横截面积相同、材料不同。

> **注意。** 两根导线同时有两个因素不同，就无法说明是哪一个因素造成了差别。`,
  ),
  generate(rng) {
    const c = rng.cycle(pairCases);
    const f = factorName[c.factor];
    const table = wireTable(c.table, false);
    const rows = wireTables[c.table] ?? wireTables[0]!;
    const other = rows[c.k === "AB" ? 1 : c.k === "AC" ? 2 : 3]!;
    const a = rows[0]!;
    const same = t(
      `${c.factor === "material" ? "" : `both ${materialName[a.m].en}, `}${c.factor === "length" ? "" : `both ${show(a.L)} m long, `}${c.factor === "area" ? "" : `both ${show(a.S)} mm² in cross-section, `}`,
      `${c.factor === "material" ? "" : `都是${materialName[a.m]["zh-CN"]}，`}${c.factor === "length" ? "" : `长度都是 ${show(a.L)} m，`}${c.factor === "area" ? "" : `横截面积都是 ${show(a.S)} mm²，`}`,
    );
    const p = classify(
      rng,
      pairCategories,
      [
        {
          q: t(
            `The wires below are available.\n\n${table.en}\n\nTo find how resistance depends on **${f.en}**, which two wires should be compared?`,
            `现有下列导线。\n\n${table["zh-CN"]}\n\n要探究电阻与**${f["zh-CN"]}**的关系，应选哪两根导线进行比较？`,
          ),
          k: c.k,
          reason: t(
            `A and ${c.k[1]} are ${same.en}and differ only in ${f.en} (${c.factor === "length" ? `${show(a.L)} m and ${show(other.L)} m` : c.factor === "area" ? `${show(a.S)} mm² and ${show(other.S)} mm²` : `${materialName[a.m].en} and ${materialName[other.m].en}`}).`,
            `A 与 ${c.k[1]} ${same["zh-CN"]}只有${f["zh-CN"]}不同（${c.factor === "length" ? `${show(a.L)} m 和 ${show(other.L)} m` : c.factor === "area" ? `${show(a.S)} mm² 和 ${show(other.S)} mm²` : `${materialName[a.m]["zh-CN"]}和${materialName[other.m]["zh-CN"]}`}）。`,
          ),
        },
      ],
      t(
        "Compare the chosen pair column by column: exactly one column, the factor asked about, should differ.",
        "逐列比较所选的两根导线：应当只有所探究的那一列不同。",
      ),
    );
    return p;
  },
};

type WireOp = "stretch" | "fold" | "cut";
const wireOpCases: readonly { readonly R: number; readonly op: WireOp; readonly k: number }[] = [
  { R: 10, op: "stretch", k: 2 },
  { R: 36, op: "fold", k: 2 },
  { R: 20, op: "cut", k: 2 },
  { R: 8, op: "stretch", k: 3 },
  { R: 45, op: "fold", k: 3 },
  { R: 30, op: "cut", k: 3 },
  { R: 12, op: "stretch", k: 2 },
  { R: 16, op: "fold", k: 2 },
  { R: 24, op: "cut", k: 4 },
  { R: 6, op: "stretch", k: 3 },
  { R: 27, op: "fold", k: 3 },
  { R: 5, op: "stretch", k: 4 },
];

const stretchedWires: KnowledgePointDef = {
  id: "stretched-and-folded-wires",
  title: t("Stretched, folded and cut wires", "导线拉长、对折和截断后的电阻"),
  explanation: t(
    `For one material, resistance is proportional to length and inversely proportional to cross-sectional area. Its **volume** stays the same when a wire is reshaped:
- **stretched** to $k$ times its length, it becomes $k$ times thinner in cross-section, so $R' = k^2 R$;
- **folded** into $k$ equal strands side by side, each strand is $\\dfrac1k$ as long and together they are $k$ times as thick, so $R' = \\dfrac{R}{k^2}$;
- **cut** into $k$ equal pieces, one piece is $\\dfrac1k$ as long with the same thickness, so $R' = \\dfrac{R}{k}$.

> **Watch out.** Stretching changes **two** things at once, longer and thinner, so the resistance grows by $k^2$, not $k$.`,
    `同种材料的导线，电阻与长度成正比，与横截面积成反比。导线改变形状时**体积**不变：
- **拉长**到原来的 $k$ 倍，横截面积变为原来的 $\\dfrac1k$，所以 $R' = k^2 R$；
- **对折**（折成 $k$ 股并在一起），每股长为原来的 $\\dfrac1k$，合起来横截面积为原来的 $k$ 倍，所以 $R' = \\dfrac{R}{k^2}$；
- **截断**成 $k$ 等份，每份长为原来的 $\\dfrac1k$，粗细不变，所以 $R' = \\dfrac{R}{k}$。

> **注意。** 拉长时**两个**因素同时改变：变长又变细，电阻变为原来的 $k^2$ 倍，而不是 $k$ 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireOpCases);
    const R = n(c.R);
    const k = n(c.k);
    const ans = c.op === "stretch" ? R.mul(k).mul(k) : c.op === "fold" ? R.div(k.mul(k)) : R.div(k);
    const action =
      c.op === "stretch"
        ? t(`is drawn out evenly to ${c.k} times its length`, `被均匀拉长到原来的 ${c.k} 倍`)
        : c.op === "fold"
          ? t(
              `is folded into ${c.k} equal strands laid side by side and used as one wire`,
              `被折成相等的 ${c.k} 股并在一起当作一根导线使用`,
            )
          : t(`is cut into ${c.k} equal pieces, and one piece is used`, `被截成相等的 ${c.k} 段，取其中一段使用`);
    const steps =
      c.op === "stretch"
        ? t(
            `Length $\\times ${c.k}$, so the cross-section $\\div ${c.k}$ (same volume). Each makes $R$ ${c.k} times larger: $R' = ${c.k}^2 \\times ${c.R} = ${qty(ans, "Ω")}$.`,
            `长度变为 $${c.k}$ 倍，体积不变，横截面积变为 $\\dfrac1{${c.k}}$。两者都使电阻变为 $${c.k}$ 倍：$R' = ${c.k}^2 \\times ${c.R} = ${qty(ans, "Ω")}$。`,
          )
        : c.op === "fold"
          ? t(
              `Each strand is $\\dfrac1{${c.k}}$ as long, and the ${c.k} strands together are ${c.k} times as thick. Each makes $R$ ${c.k} times smaller: $R' = \\dfrac{${c.R}}{${c.k}^2} = ${qty(ans, "Ω")}$.`,
              `每股长为原来的 $\\dfrac1{${c.k}}$，${c.k} 股合起来横截面积为原来的 ${c.k} 倍。两者都使电阻变为 $\\dfrac1{${c.k}}$：$R' = \\dfrac{${c.R}}{${c.k}^2} = ${qty(ans, "Ω")}$。`,
            )
          : t(
              `One piece is $\\dfrac1{${c.k}}$ as long with the same thickness: $R' = \\dfrac{${c.R}}{${c.k}} = ${qty(ans, "Ω")}$.`,
              `一段长为原来的 $\\dfrac1{${c.k}}$，粗细不变：$R' = \\dfrac{${c.R}}{${c.k}} = ${qty(ans, "Ω")}$。`,
            );
    return quantityProblem({
      prompt: t(
        `A resistance wire of $${c.R}\\ \\Omega$ ${action.en}. Ignoring any change of temperature, what is its resistance now?`,
        `一根阻值为 $${c.R}\\ \\Omega$ 的电阻丝${action["zh-CN"]}。不考虑温度的影响，它现在的电阻是多少？`,
      ),
      answer: ans,
      unit: "Ω",
      mistakes: [
        ...(c.op === "stretch"
          ? [
              {
                value: R.mul(k),
                why: t("Stretching also makes the wire thinner, which multiplies $R$ again.", "拉长后导线还变细了，电阻还要再变大。"),
              },
            ]
          : c.op === "fold"
            ? [
                {
                  value: R.div(k),
                  why: t("Folding also makes the wire thicker, which divides $R$ again.", "对折后导线还变粗了，电阻还要再变小。"),
                },
              ]
            : [
                {
                  value: R.div(k.mul(k)),
                  why: t("Cutting shortens the piece, but leaves it just as thick.", "截断只使导线变短，粗细不变。"),
                },
              ]),
        {
          value: R,
          why: t("Reshaping changes the length or thickness, and so the resistance.", "改变形状后长度或粗细变了，电阻也就变了。"),
        },
      ],
      solution: withCheck(
        t(
          `$R \\propto \\dfrac{L}{S}$ for one material, and the volume $LS$ stays the same.\n\n${steps.en}`,
          `同种材料 $R \\propto \\dfrac{L}{S}$，且体积 $LS$ 不变。\n\n${steps["zh-CN"]}`,
        ),
        c.op === "stretch"
          ? t(
              `Longer and thinner both raise $R$, so the answer must be more than $${c.k} \\times ${c.R} = ${c.k * c.R}\\ \\Omega$; $${show(ans)}$ is. ✓`,
              `变长、变细都使电阻变大，结果应大于 $${c.k} \\times ${c.R} = ${c.k * c.R}\\ \\Omega$；$${show(ans)}$ 符合。✓`,
            )
          : c.op === "fold"
            ? t(
                `Shorter and thicker both lower $R$, so the answer must be less than $\\dfrac{${c.R}}{${c.k}} = ${show(R.div(k))}\\ \\Omega$; $${show(ans)}$ is. ✓`,
                `变短、变粗都使电阻变小，结果应小于 $\\dfrac{${c.R}}{${c.k}} = ${show(R.div(k))}\\ \\Omega$；$${show(ans)}$ 符合。✓`,
              )
            : t(
                `The ${c.k} pieces in series would add back to $${c.k} \\times ${show(ans)} = ${c.R}\\ \\Omega$, the whole wire. ✓`,
                `${c.k} 段串联起来，电阻为 $${c.k} \\times ${show(ans)} = ${c.R}\\ \\Omega$，正是整根导线的电阻。✓`,
              ),
      ),
    });
  },
};

type Conclusion = "length" | "area" | "material" | "none";
const conclusionCategories: Record<Conclusion, Category> = {
  length: {
    name: t("The longer the wire, the larger its resistance", "导线越长，电阻越大"),
    not: t("The two wires would have to differ in length only.", "那需要两根导线只有长度不同。"),
  },
  area: {
    name: t("The thicker the wire, the smaller its resistance", "导线越粗，电阻越小"),
    not: t("The two wires would have to differ in cross-section only.", "那需要两根导线只有横截面积不同。"),
  },
  material: {
    name: t("Resistance depends on the material", "电阻与材料有关"),
    not: t("The two wires would have to differ in material only.", "那需要两根导线只有材料不同。"),
  },
  none: {
    name: t("Nothing, because two factors differ", "不能得出结论，因为有两个因素不同"),
    not: t("Here only one factor differs, so a conclusion can be drawn.", "这里只有一个因素不同，可以得出结论。"),
  },
};
const conclusionCases: readonly { readonly table: number; readonly pair: readonly [number, number]; readonly k: Conclusion }[] = [
  { table: 0, pair: [0, 1], k: "length" },
  { table: 0, pair: [0, 2], k: "area" },
  { table: 0, pair: [0, 3], k: "material" },
  { table: 0, pair: [1, 2], k: "none" },
  { table: 1, pair: [0, 2], k: "length" },
  { table: 1, pair: [0, 3], k: "area" },
  { table: 1, pair: [0, 1], k: "material" },
  { table: 0, pair: [1, 3], k: "none" },
  { table: 3, pair: [0, 1], k: "length" },
  { table: 2, pair: [0, 1], k: "area" },
  { table: 3, pair: [0, 2], k: "material" },
  { table: 2, pair: [2, 3], k: "none" },
];

const wireConclusions: KnowledgePointDef = {
  id: "conclusions-from-the-wire-data",
  title: t("Conclusions from the experiment's data", "由实验数据得出结论"),
  explanation: t(
    `In the experiment each wire in turn is joined into a circuit with the same source, and the ammeter's reading shows its resistance: the **smaller the current**, the **larger the resistance**. To draw a conclusion from two wires:
1. check that they differ in **one** factor only;
2. compare their currents, and turn the result into resistance.
If they differ in two factors, the pair gives **no** conclusion, whatever the currents are.

> **Watch out.** A larger current means a **smaller** resistance: the ammeter reads the opposite way to the resistance.`,
    `实验中把各导线依次接入电源相同的电路，用电流表的示数反映电阻的大小：**电流越小**，**电阻越大**。由两根导线得出结论时：
1. 先检查它们是否只有**一个**因素不同；
2. 再比较电流，换算成电阻的大小。
两根导线有两个因素不同时，不管电流如何，都**不能**得出结论。

> **注意。** 电流大说明电阻**小**：电流表示数的大小与电阻的大小相反。`,
  ),
  generate(rng) {
    const c = rng.cycle(conclusionCases);
    const letters = ["A", "B", "C", "D"];
    const rows = wireTables[c.table] ?? wireTables[0]!;
    const [i, j] = c.pair;
    const x = letters[i]!;
    const y = letters[j]!;
    const rx = rows[i]!;
    const ry = rows[j]!;
    const table = wireTable(c.table, true);
    const reason: Text =
      c.k === "none"
        ? t(
            `${x} and ${y} differ in ${rx.m !== ry.m ? "material" : "length"} and in ${rx.S !== ry.S ? "cross-section" : "length"} at once, so the currents cannot be put down to either factor.`,
            `${x} 与 ${y} 同时有${rx.m !== ry.m ? "材料" : "长度"}和${rx.S !== ry.S ? "横截面积" : "长度"}两个因素不同，电流的差别不能归于其中任何一个。`,
          )
        : t(
            `${x} and ${y} differ only in ${factorName[c.k].en}. ${rx.I < ry.I ? x : y} carries the smaller current (${show(Math.min(rx.I, ry.I))} A against ${show(Math.max(rx.I, ry.I))} A), so it has the larger resistance${c.k === "length" ? `, and it is the longer one` : c.k === "area" ? `, and it is the thinner one` : ""}.`,
            `${x} 与 ${y} 只有${factorName[c.k]["zh-CN"]}不同。${rx.I < ry.I ? x : y} 的电流较小（${show(Math.min(rx.I, ry.I))} A，另一根 ${show(Math.max(rx.I, ry.I))} A），电阻较大${c.k === "length" ? "，它正是较长的那根" : c.k === "area" ? "，它正是较细的那根" : ""}。`,
          );
    return classify(
      rng,
      conclusionCategories,
      [
        {
          q: t(
            `Each wire below is joined in turn into the same circuit, and the current is recorded.\n\n${table.en}\n\nWhat can be concluded by comparing wires ${x} and ${y}?`,
            `把下表中的导线依次接入同一电路，记录电流。\n\n${table["zh-CN"]}\n\n比较导线 ${x} 和 ${y}，可以得出什么结论？`,
          ),
          k: c.k,
          reason,
        },
      ],
      t(
        "First see how many columns differ between the two wires; only with one can the currents name a cause.",
        "先看两根导线有几列不同；只有一列不同时，才能由电流得出原因。",
      ),
    );
  },
};

export const resistanceExperimentMiddle: TopicDef = {
  id: "resistance-experiment-middle",
  title: t("The Experiment on What Resistance Depends On", "探究影响导体电阻大小的因素"),
  summary: t(
    "Choose wires that differ in one factor only, find the resistance of stretched, folded and cut wires, and draw conclusions from an experiment's table.",
    "选择只有一个因素不同的导线，计算导线拉长、对折、截断后的电阻，并由实验数据表得出结论。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-middle"],
  encompasses: [],
  intro: t(
    `A box of resistance wires, a cell and an ammeter are all it takes to find what resistance depends on. Join each wire into the same circuit in turn: the smaller the current, the larger the wire's resistance.

The art lies in the choice of wires. Two wires that differ only in length show the effect of length; two that differ in length and thickness show nothing at all, because no one can say which difference mattered.

What the experiment finds, longer means more resistance and thicker means less, also answers a puzzle: stretch a wire to twice its length and its resistance becomes four times as large, because it has grown both longer and thinner.`,
    `一盒电阻丝、一节电池和一只电流表，就能探究电阻跟哪些因素有关。把各导线依次接入同一电路：电流越小，导线的电阻越大。

关键在于选择导线。只有长度不同的两根导线能说明长度的影响；长度和粗细都不同的两根导线什么也说明不了，因为无法知道是哪个差别起了作用。

实验得出的结论，越长电阻越大、越粗电阻越小，还能解释一个问题：把导线拉长到两倍，它的电阻变为原来的四倍，因为它既变长了，又变细了。`,
  ),
  knowledgePoints: [choosingWires, stretchedWires, wireConclusions],
};

// Circuits changed by a switch

/** shortingCircuit draws R₁ and R₂ in series with switch S₂ across R₂, ammeter A, and voltmeters across each if asked. */
const shortingCircuit = (meters: boolean) =>
  circuit({
    parts: [
      wire([0, 1], [1, 1]),
      part("resistor", [1, 1], [2, 1], { label: "R₁" }),
      part("resistor", [2, 1], [3, 1], { label: "R₂" }),
      wire([3, 1], [4, 1]),
      wire([2, 1], [2, 0]),
      part("switch", [2, 0], [3, 0], { label: "S₂" }),
      wire([3, 0], [3, 1]),
      ...(meters
        ? [
            wire([1, 1], [1, 2]),
            part("voltmeter", [1, 2], [2, 2], { label: "V₁", below: true }),
            wire([2, 2], [2, 1]),
            part("voltmeter", [2, 2], [3, 2], { label: "V₂", below: true }),
            wire([3, 2], [3, 1]),
          ]
        : []),
      part("ammeter", [0, 3], [0, 1], { label: "A" }),
      wire([4, 1], [4, 3]),
      part("switch", [0, 3], [2, 3], { label: "S", below: true, closed: true }),
      part("cell", [4, 3], [2, 3]),
    ],
    dots: meters
      ? [
          [1, 1],
          [2, 1],
          [3, 1],
          [2, 2],
        ]
      : [
          [2, 1],
          [3, 1],
        ],
  });

/** branchCircuit draws R₁ in one branch, R₂ with switch S₂ in the other, ammeter A in the main line, and A₁ and V if asked. */
const branchCircuit = (meters: boolean) =>
  circuit({
    parts: [
      part("resistor", [1, 0], [2, 0], { label: "R₁" }),
      meters ? part("ammeter", [2, 0], [3, 0], { label: "A₁" }) : wire([2, 0], [3, 0]),
      part("resistor", [1, 1], [2, 1], { label: "R₂", below: true }),
      part("switch", [2, 1], [3, 1], { label: "S₂", below: true }),
      wire([1, 0], [1, 1]),
      wire([3, 0], [3, 1]),
      wire([0, 1], [1, 1]),
      wire([3, 1], [4, 1]),
      part("ammeter", [0, 3], [0, 1], { label: "A" }),
      wire([4, 1], [4, 3]),
      part("switch", [0, 3], [2, 3], { label: "S", below: true, closed: true }),
      part("cell", [4, 3], [2, 3]),
      ...(meters ? [wire([2, 3], [2, 4]), part("voltmeter", [2, 4], [4, 4], { label: "V", below: true }), wire([4, 4], [4, 3])] : []),
    ],
    dots: meters
      ? [
          [1, 1],
          [3, 1],
          [2, 3],
          [4, 3],
        ]
      : [
          [1, 1],
          [3, 1],
        ],
  });

type Change = "up" | "down" | "same";
const changeCategories: Record<Change, Category> = {
  up: { name: t("It becomes larger", "变大"), not: t("Work out the meter's reading before and after.", "算一算开关动作前后电表的示数。") },
  down: {
    name: t("It becomes smaller", "变小"),
    not: t("Work out the meter's reading before and after.", "算一算开关动作前后电表的示数。"),
  },
  same: {
    name: t("It stays the same", "不变"),
    not: t("Check whether anything in series with or across the meter changes.", "看与电表串联或并联的部分有没有变化。"),
  },
};
const switchChangeCases: readonly {
  readonly layout: "series" | "parallel";
  readonly meter: string;
  readonly close: boolean;
  readonly k: Change;
  readonly reason: Text;
}[] = [
  {
    layout: "series",
    meter: "A",
    close: true,
    k: "up",
    reason: t(
      "Closing S₂ shorts out R₂: the resistance falls from $R_1 + R_2$ to $R_1$, so the current $I = \\dfrac{U}{R}$ rises.",
      "闭合 S₂，R₂ 被短路，电阻从 $R_1 + R_2$ 减小到 $R_1$，电流 $I = \\dfrac{U}{R}$ 变大。",
    ),
  },
  {
    layout: "series",
    meter: "V₂",
    close: true,
    k: "down",
    reason: t(
      "R₂ is shorted by S₂, so V₂ is across a plain wire and falls to zero.",
      "R₂ 被 S₂ 短路，V₂ 相当于并联在导线两端，示数变为零。",
    ),
  },
  {
    layout: "parallel",
    meter: "A₁",
    close: true,
    k: "same",
    reason: t(
      "R₁'s branch has the source's voltage across it before and after, so its current $\\dfrac{U}{R_1}$ does not change.",
      "R₁ 支路两端始终是电源电压，电流 $\\dfrac{U}{R_1}$ 不变。",
    ),
  },
  {
    layout: "series",
    meter: "V₁",
    close: true,
    k: "up",
    reason: t(
      "The current rises, so $U_1 = IR_1$ rises; with R₂ shorted, V₁ now reads the whole source voltage.",
      "电流变大，$U_1 = IR_1$ 变大；R₂ 被短路后，V₁ 的示数等于电源电压。",
    ),
  },
  {
    layout: "series",
    meter: "A",
    close: false,
    k: "down",
    reason: t(
      "Opening S₂ puts R₂ back in series: the resistance rises to $R_1 + R_2$ and the current falls.",
      "断开 S₂，R₂ 重新串联接入，电阻增大到 $R_1 + R_2$，电流变小。",
    ),
  },
  {
    layout: "parallel",
    meter: "V",
    close: true,
    k: "same",
    reason: t("V is across the source, whose voltage does not depend on the switches.", "V 测的是电源电压，它不随开关的通断而变化。"),
  },
  {
    layout: "parallel",
    meter: "A",
    close: true,
    k: "up",
    reason: t(
      "Closing S₂ adds R₂'s branch; the main line now carries both branch currents, $\\dfrac{U}{R_1} + \\dfrac{U}{R_2}$.",
      "闭合 S₂ 增加了 R₂ 支路，干路电流变为两支路电流之和 $\\dfrac{U}{R_1} + \\dfrac{U}{R_2}$。",
    ),
  },
  {
    layout: "series",
    meter: "V₁",
    close: false,
    k: "down",
    reason: t(
      "With R₂ back in series the current falls, and R₁ now shares the source's voltage with R₂: $U_1$ falls.",
      "R₂ 重新接入后电流变小，R₁ 与 R₂ 分担电源电压，$U_1$ 变小。",
    ),
  },
  {
    layout: "parallel",
    meter: "A₁",
    close: false,
    k: "same",
    reason: t("R₁'s branch still has the source's voltage across it; its current is unchanged.", "R₁ 支路两端仍是电源电压，电流不变。"),
  },
  {
    layout: "series",
    meter: "V₂",
    close: false,
    k: "up",
    reason: t("R₂ is no longer shorted: V₂ rises from zero to $IR_2$.", "R₂ 不再被短路，V₂ 的示数从零变为 $IR_2$。"),
  },
  {
    layout: "parallel",
    meter: "A",
    close: false,
    k: "down",
    reason: t("Opening S₂ removes R₂'s branch current from the main line.", "断开 S₂，干路中少了 R₂ 支路的电流。"),
  },
  {
    layout: "parallel",
    meter: "V",
    close: false,
    k: "same",
    reason: t("V reads the source's voltage, which the switch does not change.", "V 测电源电压，开关的通断不改变它。"),
  },
];

const metersWhenSwitching: KnowledgePointDef = {
  id: "meters-when-a-switch-closes",
  title: t("Meters when a switch is closed or opened", "开关通断时电表示数的变化"),
  explanation: t(
    `A switch can change a circuit as much as a rheostat. Two common cases:
- a switch **across** a resistor in a series circuit **shorts it out** when closed: the total resistance falls, the current rises, the shorted resistor's voltage drops to zero and the other's rises;
- a switch in a **branch** of a parallel circuit **adds** that branch when closed: the main current rises by the branch's current, while the other branch and the source's voltage do not change.

> **Watch out.** In parallel, closing a branch switch changes only the main current: each other branch still has the source's voltage across it and keeps its current.`,
    `开关和滑动变阻器一样能改变电路。常见两种情况：
- 串联电路中**并联在某电阻两端**的开关闭合时，把这个电阻**短路**：总电阻变小，电流变大，被短路电阻两端的电压变为零，另一个电阻两端的电压变大；
- 并联电路中**支路**上的开关闭合时，**接入**这条支路：干路电流增加这条支路的电流，而另一条支路的电流和电源电压都不变。

> **注意。** 并联电路中闭合支路开关只改变干路电流：其他支路两端仍是电源电压，电流不变。`,
  ),
  generate(rng) {
    const c = rng.cycle(switchChangeCases);
    const action = c.close
      ? t("Switch S₂, which was open, is now closed.", "原来断开的开关 S₂ 现在闭合。")
      : t("Switch S₂, which was closed, is now opened.", "原来闭合的开关 S₂ 现在断开。");
    const p = classify(
      rng,
      changeCategories,
      [
        {
          q: t(
            `In the circuit shown, S stays closed. ${action.en} How does the reading of ${c.meter} change?`,
            `在图示电路中，S 始终闭合。${action["zh-CN"]}${c.meter} 的示数怎样变化？`,
          ),
          k: c.k,
          reason: c.reason,
        },
      ],
      t(
        "Redraw the circuit before and after, with the closed switch as a wire, and compare the meter's two readings.",
        "把开关动作前后的电路各画一遍（闭合的开关看成导线），比较电表的两次示数。",
      ),
    );
    return {
      ...p,
      figure:
        c.layout === "series"
          ? fig(
              shortingCircuit(true),
              "R₁ and R₂ in series with ammeter A, a cell and switch S; switch S₂ is joined across R₂, voltmeter V₁ across R₁ and V₂ across R₂.",
              "R₁、R₂ 与电流表 A、电池、开关 S 串联；开关 S₂ 并联在 R₂ 两端，电压表 V₁ 并联在 R₁ 两端，V₂ 并联在 R₂ 两端。",
            )
          : fig(
              branchCircuit(true),
              "R₁ with ammeter A₁ in one branch and R₂ with switch S₂ in the other; ammeter A in the main line, and voltmeter V across the cell.",
              "R₁ 与电流表 A₁ 在一条支路，R₂ 与开关 S₂ 在另一条支路；电流表 A 在干路上，电压表 V 并联在电池两端。",
            ),
    };
  },
};

const shortingCases: readonly { readonly U: number; readonly R1: number; readonly R2: number; readonly ask: "open" | "closed" | "u1" }[] = [
  { U: 6, R1: 10, R2: 20, ask: "open" },
  { U: 6, R1: 10, R2: 20, ask: "closed" },
  { U: 12, R1: 20, R2: 40, ask: "u1" },
  { U: 9, R1: 15, R2: 30, ask: "closed" },
  { U: 4.5, R1: 5, R2: 10, ask: "open" },
  { U: 6, R1: 20, R2: 10, ask: "u1" },
  { U: 12, R1: 30, R2: 10, ask: "open" },
  { U: 3, R1: 10, R2: 5, ask: "closed" },
  { U: 8, R1: 10, R2: 30, ask: "u1" },
  { U: 12, R1: 40, R2: 20, ask: "closed" },
  { U: 9, R1: 10, R2: 20, ask: "open" },
  { U: 4.5, R1: 10, R2: 20, ask: "u1" },
];

const shortingAResistor: KnowledgePointDef = {
  id: "shorting-a-resistor-with-a-switch",
  title: t("Shorting a resistor with a switch", "开关短路一个电阻"),
  explanation: t(
    `$R_1$ and $R_2$ are in series on a source of voltage $U$, with switch $S_2$ across $R_2$.
- $S_2$ **open**: both resistors carry the current, $I = \\dfrac{U}{R_1 + R_2}$, and $U_1 = IR_1$.
- $S_2$ **closed**: $R_2$ is shorted out, so $I = \\dfrac{U}{R_1}$ and all of $U$ is across $R_1$.
With $U = 6\\ \\mathrm{V}$, $R_1 = 10\\ \\Omega$, $R_2 = 20\\ \\Omega$: $0.2\\ \\mathrm{A}$ with $S_2$ open, $0.6\\ \\mathrm{A}$ with it closed.

> **Watch out.** A shorted resistor is not in the circuit at all: leave it out of the total resistance.`,
    `$R_1$ 与 $R_2$ 串联接在电压为 $U$ 的电源上，开关 $S_2$ 并联在 $R_2$ 两端。
- $S_2$ **断开**：两个电阻都有电流通过，$I = \\dfrac{U}{R_1 + R_2}$，$U_1 = IR_1$。
- $S_2$ **闭合**：$R_2$ 被短路，$I = \\dfrac{U}{R_1}$，电源电压全部加在 $R_1$ 两端。
$U = 6\\ \\mathrm{V}$、$R_1 = 10\\ \\Omega$、$R_2 = 20\\ \\Omega$ 时：$S_2$ 断开电流 $0.2\\ \\mathrm{A}$，闭合电流 $0.6\\ \\mathrm{A}$。

> **注意。** 被短路的电阻相当于不在电路中，计算总电阻时不要算它。`,
  ),
  generate(rng) {
    const c = rng.cycle(shortingCases);
    const U = n(c.U);
    const R1 = n(c.R1);
    const R2 = n(c.R2);
    const Iopen = U.div(R1.add(R2));
    const Iclosed = U.div(R1);
    const U1 = Iopen.mul(R1);
    const given = t(
      `In the circuit shown, the source gives $${show(c.U)}\\ \\mathrm{V}$, $R_1 = ${c.R1}\\ \\Omega$ and $R_2 = ${c.R2}\\ \\Omega$; S is closed.`,
      `在图示电路中，电源电压为 $${show(c.U)}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$，S 闭合。`,
    );
    const fg = fig(
      shortingCircuit(false),
      "R₁ and R₂ in series with ammeter A, a cell and switch S; switch S₂ is joined across R₂.",
      "R₁、R₂ 与电流表 A、电池、开关 S 串联；开关 S₂ 并联在 R₂ 两端。",
    );
    if (c.ask === "u1")
      return {
        ...quantityProblem({
          prompt: t(`${given.en} With S₂ open, what is the voltage across $R_1$?`, `${given["zh-CN"]}S₂ 断开时，$R_1$ 两端的电压是多少？`),
          answer: U1,
          unit: "V",
          mistakes: [
            {
              value: U,
              why: t(
                "With S₂ open, R₂ shares the voltage; only with S₂ closed does R₁ get it all.",
                "S₂ 断开时 R₂ 也分得电压；只有 S₂ 闭合时 R₁ 才得到全部电压。",
              ),
            },
            { value: Iopen.mul(R2), why: t("That is the voltage across R₂.", "这是 R₂ 两端的电压。") },
          ],
          solution: withCheck(
            t(
              `With S₂ open the resistors are in series: $I = \\dfrac{${show(c.U)}}{${c.R1} + ${c.R2}} = ${qty(Iopen, "A")}$, so $U_1 = IR_1 = ${show(Iopen)} \\times ${c.R1} = ${qty(U1, "V")}$.`,
              `S₂ 断开时两电阻串联：$I = \\dfrac{${show(c.U)}}{${c.R1} + ${c.R2}} = ${qty(Iopen, "A")}$，所以 $U_1 = IR_1 = ${show(Iopen)} \\times ${c.R1} = ${qty(U1, "V")}$。`,
            ),
            t(
              `$U_2 = ${show(Iopen)} \\times ${c.R2} = ${show(Iopen.mul(R2))}\\ \\mathrm{V}$, and $${show(U1)} + ${show(Iopen.mul(R2))} = ${show(c.U)}\\ \\mathrm{V}$, the source's voltage. ✓`,
              `$U_2 = ${show(Iopen)} \\times ${c.R2} = ${show(Iopen.mul(R2))}\\ \\mathrm{V}$，$${show(U1)} + ${show(Iopen.mul(R2))} = ${show(c.U)}\\ \\mathrm{V}$，等于电源电压。✓`,
            ),
          ),
        }),
        figure: fg,
      };
    const open = c.ask === "open";
    const ans = open ? Iopen : Iclosed;
    return {
      ...quantityProblem({
        prompt: t(
          `${given.en} What does the ammeter read with S₂ ${open ? "open" : "closed"}?`,
          `${given["zh-CN"]}S₂ ${open ? "断开" : "闭合"}时，电流表的示数是多少？`,
        ),
        answer: ans,
        unit: "A",
        mistakes: [
          open
            ? {
                value: Iclosed,
                why: t("With S₂ open, R₂ is in series with R₁: add the resistances.", "S₂ 断开时 R₂ 与 R₁ 串联，电阻要相加。"),
              }
            : {
                value: Iopen,
                why: t(
                  "With S₂ closed, R₂ is shorted out and carries no current: leave it out.",
                  "S₂ 闭合时 R₂ 被短路，没有电流，不要计入。",
                ),
              },
          { value: U.div(R2), why: t("R₂ is never the only resistor in the circuit.", "电路中不会只有 R₂ 一个电阻。") },
        ],
        solution: withCheck(
          open
            ? t(
                `With S₂ open the current passes through both resistors: $R = ${c.R1} + ${c.R2} = ${c.R1 + c.R2}\\ \\Omega$, so $I = \\dfrac{${show(c.U)}}{${c.R1 + c.R2}} = ${qty(ans, "A")}$.`,
                `S₂ 断开时电流通过两个电阻：$R = ${c.R1} + ${c.R2} = ${c.R1 + c.R2}\\ \\Omega$，$I = \\dfrac{${show(c.U)}}{${c.R1 + c.R2}} = ${qty(ans, "A")}$。`,
              )
            : t(
                `With S₂ closed, R₂ is shorted out and only R₁ is left: $I = \\dfrac{${show(c.U)}}{${c.R1}} = ${qty(ans, "A")}$.`,
                `S₂ 闭合时 R₂ 被短路，只剩 R₁：$I = \\dfrac{${show(c.U)}}{${c.R1}} = ${qty(ans, "A")}$。`,
              ),
          open
            ? t(
                `$${show(ans)} \\times ${c.R1} + ${show(ans)} \\times ${c.R2} = ${show(c.U)}\\ \\mathrm{V}$; and it is less than the $${show(Iclosed)}\\ \\mathrm{A}$ that flows with S₂ closed. ✓`,
                `$${show(ans)} \\times ${c.R1} + ${show(ans)} \\times ${c.R2} = ${show(c.U)}\\ \\mathrm{V}$；且小于 S₂ 闭合时的 $${show(Iclosed)}\\ \\mathrm{A}$。✓`,
              )
            : t(
                `$${show(ans)} \\times ${c.R1} = ${show(c.U)}\\ \\mathrm{V}$, all of the source's voltage; and it is more than the $${show(Iopen)}\\ \\mathrm{A}$ with S₂ open. ✓`,
                `$${show(ans)} \\times ${c.R1} = ${show(c.U)}\\ \\mathrm{V}$，正是全部电源电压；且大于 S₂ 断开时的 $${show(Iopen)}\\ \\mathrm{A}$。✓`,
              ),
        ),
      }),
      figure: fg,
    };
  },
};

const branchCases: readonly (
  | { readonly ask: "R2"; readonly U: number; readonly I1: number; readonly I: number }
  | { readonly ask: "I"; readonly U: number; readonly R1: number; readonly R2: number }
)[] = [
  { ask: "R2", U: 6, I1: 0.3, I: 0.5 },
  { ask: "I", U: 6, R1: 20, R2: 30 },
  { ask: "R2", U: 12, I1: 0.4, I: 1 },
  { ask: "I", U: 9, R1: 30, R2: 45 },
  { ask: "R2", U: 3, I1: 0.15, I: 0.25 },
  { ask: "I", U: 12, R1: 40, R2: 60 },
  { ask: "R2", U: 4.5, I1: 0.3, I: 0.75 },
  { ask: "I", U: 6, R1: 15, R2: 10 },
  { ask: "R2", U: 9, I1: 0.3, I: 0.75 },
  { ask: "I", U: 3, R1: 10, R2: 15 },
  { ask: "R2", U: 12, I1: 0.5, I: 0.8 },
  { ask: "I", U: 4.5, R1: 9, R2: 15 },
];

const addingABranch: KnowledgePointDef = {
  id: "adding-a-parallel-branch",
  title: t("Adding a parallel branch", "闭合开关增加一条支路"),
  explanation: t(
    `With S closed and $S_2$ open, only $R_1$ works and the ammeter in the main line reads $I_1 = \\dfrac{U}{R_1}$. Closing $S_2$ adds $R_2$ in parallel. $R_1$'s current is unchanged, so the **increase** in the reading is exactly $R_2$'s current:
$$I_2 = I - I_1,\\qquad R_2 = \\dfrac{U}{I - I_1}.$$
If the reading goes from $0.3\\ \\mathrm{A}$ to $0.5\\ \\mathrm{A}$ on $6\\ \\mathrm{V}$: $I_2 = 0.2\\ \\mathrm{A}$, $R_2 = 30\\ \\Omega$.

> **Watch out.** $\\dfrac{U}{I}$ with the new total current is the resistance of the two **together**, not of $R_2$.`,
    `S 闭合、$S_2$ 断开时只有 $R_1$ 工作，干路电流表示数 $I_1 = \\dfrac{U}{R_1}$。闭合 $S_2$，$R_2$ 并联接入。$R_1$ 的电流不变，所以示数**增加的部分**正是 $R_2$ 的电流：
$$I_2 = I - I_1,\\qquad R_2 = \\dfrac{U}{I - I_1}$$
电源电压 $6\\ \\mathrm{V}$，示数从 $0.3\\ \\mathrm{A}$ 变为 $0.5\\ \\mathrm{A}$：$I_2 = 0.2\\ \\mathrm{A}$，$R_2 = 30\\ \\Omega$。

> **注意。** 用新的总电流算出的 $\\dfrac{U}{I}$ 是两个电阻并联的总电阻，不是 $R_2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(branchCases);
    const U = n(c.U);
    const fg = fig(
      branchCircuit(false),
      "R₁ in one branch and R₂ with switch S₂ in the other; ammeter A in the main line, with a cell and switch S.",
      "R₁ 在一条支路，R₂ 与开关 S₂ 在另一条支路；电流表 A 在干路上，还有电池和开关 S。",
    );
    if (c.ask === "R2") {
      const I2 = n(c.I).sub(n(c.I1));
      const R2 = U.div(I2);
      return {
        ...quantityProblem({
          prompt: t(
            `In the circuit shown the source gives $${show(c.U)}\\ \\mathrm{V}$. With S closed and S₂ open, the ammeter reads $${show(c.I1)}\\ \\mathrm{A}$; when S₂ is also closed, it reads $${show(c.I)}\\ \\mathrm{A}$. What is $R_2$?`,
            `在图示电路中，电源电压为 $${show(c.U)}\\ \\mathrm{V}$。闭合 S、断开 S₂ 时，电流表示数为 $${show(c.I1)}\\ \\mathrm{A}$；再闭合 S₂，示数为 $${show(c.I)}\\ \\mathrm{A}$。$R_2$ 是多少？`,
          ),
          answer: R2,
          unit: "Ω",
          mistakes: [
            { value: U.div(n(c.I)), why: t("That is the resistance of R₁ and R₂ together.", "这是 R₁、R₂ 并联的总电阻。") },
            { value: U.div(n(c.I1)), why: t("That is R₁, from the first reading.", "这是由第一次示数算出的 R₁。") },
          ],
          solution: withCheck(
            t(
              `Closing S₂ leaves R₁'s current at $${show(c.I1)}\\ \\mathrm{A}$, so R₂'s current is the increase: $I_2 = ${show(c.I)} - ${show(c.I1)} = ${qty(I2, "A")}$. With the source's voltage across it,
$$R_2 = \\dfrac{U}{I_2} = \\dfrac{${show(c.U)}}{${show(I2)}} = ${qty(R2, "Ω")}.$$`,
              `闭合 S₂ 后 R₁ 的电流仍为 $${show(c.I1)}\\ \\mathrm{A}$，增加的电流就是 R₂ 的电流：$I_2 = ${show(c.I)} - ${show(c.I1)} = ${qty(I2, "A")}$。R₂ 两端是电源电压，
$$R_2 = \\dfrac{U}{I_2} = \\dfrac{${show(c.U)}}{${show(I2)}} = ${qty(R2, "Ω")}$$`,
            ),
            t(
              `$\\dfrac{${show(c.U)}}{${show(U.div(n(c.I1)))}} + \\dfrac{${show(c.U)}}{${show(R2)}} = ${show(c.I1)} + ${show(I2)} = ${show(c.I)}\\ \\mathrm{A}$, the second reading. ✓`,
              `$\\dfrac{${show(c.U)}}{${show(U.div(n(c.I1)))}} + \\dfrac{${show(c.U)}}{${show(R2)}} = ${show(c.I1)} + ${show(I2)} = ${show(c.I)}\\ \\mathrm{A}$，正是第二次示数。✓`,
            ),
          ),
        }),
        figure: fg,
      };
    }
    const I1 = U.div(n(c.R1));
    const I2 = U.div(n(c.R2));
    const I = I1.add(I2);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit shown the source gives $${show(c.U)}\\ \\mathrm{V}$, $R_1 = ${c.R1}\\ \\Omega$ and $R_2 = ${c.R2}\\ \\Omega$. What does the ammeter read with both S and S₂ closed?`,
          `在图示电路中，电源电压为 $${show(c.U)}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$。S 和 S₂ 都闭合时，电流表的示数是多少？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: U.div(n(c.R1 + c.R2)), why: t("The resistors are in parallel, not in series.", "两个电阻是并联，不是串联。") },
          {
            value: I1,
            why: t("That is R₁'s current alone; the main line carries R₂'s as well.", "这只是 R₁ 的电流，干路中还有 R₂ 的电流。"),
          },
        ],
        solution: withCheck(
          t(
            `Each resistor has the source's voltage across it: $I_1 = \\dfrac{${show(c.U)}}{${c.R1}} = ${qty(I1, "A")}$, $I_2 = \\dfrac{${show(c.U)}}{${c.R2}} = ${qty(I2, "A")}$. The main line carries both: $I = ${show(I1)} + ${show(I2)} = ${qty(I, "A")}$.`,
            `每个电阻两端都是电源电压：$I_1 = \\dfrac{${show(c.U)}}{${c.R1}} = ${qty(I1, "A")}$，$I_2 = \\dfrac{${show(c.U)}}{${c.R2}} = ${qty(I2, "A")}$。干路电流 $I = ${show(I1)} + ${show(I2)} = ${qty(I, "A")}$。`,
          ),
          t(
            `The total resistance $\\dfrac{${show(c.U)}}{${show(I)}} = ${show(U.div(I))}\\ \\Omega$ is less than either resistor, as it must be in parallel. ✓`,
            `总电阻 $\\dfrac{${show(c.U)}}{${show(I)}} = ${show(U.div(I))}\\ \\Omega$，比任何一个电阻都小，符合并联的规律。✓`,
          ),
        ),
      }),
      figure: fg,
    };
  },
};

export const switchesInCircuitsMiddle: TopicDef = {
  id: "switches-in-circuits-middle",
  title: t("Circuits Changed by Switches", "开关通断引起的电路变化"),
  summary: t(
    "Tell how meters change when a switch shorts a resistor or adds a branch, and calculate the currents and voltages before and after.",
    "判断开关短路一个电阻或接入一条支路时电表示数的变化，并计算开关动作前后的电流和电压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `Many appliances change setting with a click: a switch closes, and the circuit becomes a different circuit. Two tricks cover most of them.

A switch laid across a resistor shorts it out when closed. The resistor drops out of the circuit, the total resistance falls, and the current rises.

A switch in a branch of a parallel circuit brings that branch in when closed. Nothing else in the circuit notices: each other branch keeps the source's voltage and its own current, and the main line simply carries one branch more.`,
    `很多用电器“咔哒”一声就换了挡：开关一闭合，电路就变成了另一个电路。大多数情况可以归为两种。

并联在某个电阻两端的开关闭合时，会把这个电阻短路。这个电阻相当于离开了电路，总电阻变小，电流变大。

并联电路某条支路上的开关闭合时，会把这条支路接入电路。电路的其余部分不受影响：其他支路两端仍是电源电压，电流不变，只是干路中多了一条支路的电流。`,
  ),
  knowledgePoints: [metersWhenSwitching, shortingAResistor, addingABranch],
};

// The safe range of a rheostat

/** rheostatCircuit draws R₁ and rheostat R₂ in series with ammeter A, a cell and switch S, and a voltmeter across one of them. */
const rheostatCircuit = (across: "R1" | "R2") =>
  circuit({
    parts: [
      part("resistor", [0, 1], [2, 1], { label: "R₁", below: true }),
      part("rheostat", [2, 1], [4, 1], { label: "R₂", below: true }),
      ...(across === "R1"
        ? [wire([0, 1], [0, 0]), part("voltmeter", [0, 0], [2, 0], { label: "V" }), wire([2, 0], [2, 1])]
        : [wire([2, 1], [2, 0]), part("voltmeter", [2, 0], [4, 0], { label: "V" }), wire([4, 0], [4, 1])]),
      part("ammeter", [0, 3], [0, 1], { label: "A" }),
      wire([4, 1], [4, 3]),
      part("switch", [0, 3], [2, 3], { label: "S", below: true, closed: true }),
      part("cell", [4, 3], [2, 3]),
    ],
    dots:
      across === "R1"
        ? [
            [0, 1],
            [2, 1],
          ]
        : [
            [2, 1],
            [4, 1],
          ],
  });

type Limit = "meter" | "resistor" | "rheostat";
const leastCases: readonly { readonly U: number; readonly R1: number; readonly I: number; readonly by: Limit }[] = [
  { U: 6, R1: 5, I: 0.6, by: "meter" },
  { U: 9, R1: 10, I: 0.6, by: "meter" },
  { U: 12, R1: 10, I: 0.5, by: "resistor" },
  { U: 4.5, R1: 5, I: 0.6, by: "meter" },
  { U: 6, R1: 8, I: 0.5, by: "resistor" },
  { U: 12, R1: 12, I: 0.6, by: "meter" },
  { U: 9, R1: 6, I: 1, by: "rheostat" },
  { U: 3, R1: 2, I: 0.6, by: "meter" },
  { U: 18, R1: 20, I: 0.6, by: "meter" },
  { U: 7.5, R1: 10, I: 0.5, by: "resistor" },
  { U: 6, R1: 4, I: 1, by: "rheostat" },
  { U: 24, R1: 30, I: 0.6, by: "meter" },
];

const limitText = (by: Limit, I: number): Text =>
  by === "meter"
    ? t(`The ammeter's range is $0$–$${show(I)}\\ \\mathrm{A}$.`, `电流表的量程为 $0$～$${show(I)}\\ \\mathrm{A}$。`)
    : by === "resistor"
      ? t(`$R_1$ may carry at most $${show(I)}\\ \\mathrm{A}$.`, `$R_1$ 允许通过的最大电流为 $${show(I)}\\ \\mathrm{A}$。`)
      : t(
          `The rheostat is marked "$${show(I)}\\ \\mathrm{A}$", the most it may carry, and the ammeter's range is large enough.`,
          `滑动变阻器上标有“$${show(I)}\\ \\mathrm{A}$”，即允许通过的最大电流，电流表量程足够大。`,
        );

const leastResistance: KnowledgePointDef = {
  id: "least-resistance-of-the-rheostat",
  title: t("The least resistance the rheostat may take", "滑动变阻器接入的最小阻值"),
  explanation: t(
    `Turning a rheostat down raises the current. The current must not exceed the **smallest** of the limits: the ammeter's range, and what the resistor and the rheostat may carry. At that largest current $I_{\\max}$,
$$R_{\\text{total}} = \\dfrac{U}{I_{\\max}},\\qquad R_{2\\min} = \\dfrac{U}{I_{\\max}} - R_1.$$
With $U = 6\\ \\mathrm{V}$, $R_1 = 5\\ \\Omega$ and an ammeter of range $0.6\\ \\mathrm{A}$: $R_{\\text{total}} = 10\\ \\Omega$, so the rheostat must keep at least $5\\ \\Omega$.

> **Watch out.** $\\dfrac{U}{I_{\\max}}$ is the **total** resistance; subtract $R_1$ to get the rheostat's share.`,
    `滑动变阻器接入的电阻越小，电流越大。电流不能超过各个限制中**最小**的那个：电流表的量程、定值电阻和变阻器允许通过的最大电流。电流最大为 $I_{\\max}$ 时，
$$R_{\\text{总}} = \\dfrac{U}{I_{\\max}},\\qquad R_{2\\min} = \\dfrac{U}{I_{\\max}} - R_1$$
$U = 6\\ \\mathrm{V}$、$R_1 = 5\\ \\Omega$、电流表量程 $0.6\\ \\mathrm{A}$：$R_{\\text{总}} = 10\\ \\Omega$，变阻器至少要接入 $5\\ \\Omega$。

> **注意。** $\\dfrac{U}{I_{\\max}}$ 是**总**电阻，减去 $R_1$ 才是变阻器接入的电阻。`,
  ),
  generate(rng) {
    const c = rng.cycle(leastCases);
    const U = n(c.U);
    const total = U.div(n(c.I));
    const ans = total.sub(n(c.R1));
    const lim = limitText(c.by, c.I);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit shown the source gives $${show(c.U)}\\ \\mathrm{V}$ and $R_1 = ${c.R1}\\ \\Omega$. ${lim.en} What is the least resistance the rheostat $R_2$ may be set to?`,
          `在图示电路中，电源电压为 $${show(c.U)}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$。${lim["zh-CN"]}滑动变阻器 $R_2$ 接入电路的阻值最小为多少？`,
        ),
        answer: ans,
        unit: "Ω",
        mistakes: [
          { value: total, why: t("That is the total resistance; take away $R_1$.", "这是总电阻，还要减去 $R_1$。") },
          { value: total.add(n(c.R1)), why: t("Subtract $R_1$ from the total; do not add it.", "要从总电阻中减去 $R_1$，而不是加上。") },
        ],
        solution: withCheck(
          t(
            `The current may be at most $${show(c.I)}\\ \\mathrm{A}$, so the total resistance must be at least $R_{\\text{total}} = \\dfrac{${show(c.U)}}{${show(c.I)}} = ${qty(total, "Ω")}$. The rheostat supplies the rest: $R_2 = ${show(total)} - ${c.R1} = ${qty(ans, "Ω")}$.`,
            `电流最大为 $${show(c.I)}\\ \\mathrm{A}$，总电阻至少为 $R_{\\text{总}} = \\dfrac{${show(c.U)}}{${show(c.I)}} = ${qty(total, "Ω")}$。其余由变阻器提供：$R_2 = ${show(total)} - ${c.R1} = ${qty(ans, "Ω")}$。`,
          ),
          t(
            `At $R_2 = ${show(ans)}\\ \\Omega$: $I = \\dfrac{${show(c.U)}}{${c.R1} + ${show(ans)}} = ${show(c.I)}\\ \\mathrm{A}$, just at the limit; any less and it would be exceeded. ✓`,
            `$R_2 = ${show(ans)}\\ \\Omega$ 时：$I = \\dfrac{${show(c.U)}}{${c.R1} + ${show(ans)}} = ${show(c.I)}\\ \\mathrm{A}$，恰好达到限度；再小就会超过。✓`,
          ),
        ),
      }),
      figure: fig(
        rheostatCircuit("R1"),
        "R₁ and rheostat R₂ in series with ammeter A, a cell and switch S; a voltmeter V is across R₁.",
        "R₁ 与滑动变阻器 R₂、电流表 A、电池、开关 S 串联；电压表 V 并联在 R₁ 两端。",
      ),
    };
  },
};

const mostCases: readonly { readonly U: number; readonly R1: number }[] = [
  { U: 4.5, R1: 5 },
  { U: 6, R1: 10 },
  { U: 4.5, R1: 10 },
  { U: 6, R1: 6 },
  { U: 5, R1: 8 },
  { U: 4, R1: 5 },
  { U: 7.5, R1: 9 },
  { U: 6, R1: 15 },
  { U: 4.5, R1: 4 },
  { U: 9, R1: 18 },
  { U: 5, R1: 6 },
  { U: 8, R1: 10 },
];

const mostResistance: KnowledgePointDef = {
  id: "most-resistance-with-a-voltmeter-across-it",
  title: t("The most resistance with a voltmeter across the rheostat", "电压表并联在变阻器两端时的最大阻值"),
  explanation: t(
    `With the voltmeter across the rheostat, turning the rheostat **up** raises its share of the voltage. If the voltmeter's range is $0$–$3\\ \\mathrm{V}$, the rheostat may take at most $3\\ \\mathrm{V}$, so $R_1$ takes the rest:
$$U_1 = U - 3\\ \\mathrm{V},\\qquad I = \\dfrac{U_1}{R_1},\\qquad R_{2\\max} = \\dfrac{3\\ \\mathrm{V}}{I}.$$
With $U = 4.5\\ \\mathrm{V}$ and $R_1 = 5\\ \\Omega$: $U_1 = 1.5\\ \\mathrm{V}$, $I = 0.3\\ \\mathrm{A}$, $R_{2\\max} = 10\\ \\Omega$.

> **Watch out.** Find the current from $R_1$, whose voltage is $U - 3\\ \\mathrm{V}$, not from the 3 V across the rheostat, whose resistance is the unknown.`,
    `电压表并联在变阻器两端时，变阻器接入的电阻越**大**，分得的电压越大。电压表量程为 $0$～$3\\ \\mathrm{V}$ 时，变阻器两端电压最多 $3\\ \\mathrm{V}$，其余电压加在 $R_1$ 上：
$$U_1 = U - 3\\ \\mathrm{V},\\qquad I = \\dfrac{U_1}{R_1},\\qquad R_{2\\max} = \\dfrac{3\\ \\mathrm{V}}{I}$$
$U = 4.5\\ \\mathrm{V}$、$R_1 = 5\\ \\Omega$：$U_1 = 1.5\\ \\mathrm{V}$，$I = 0.3\\ \\mathrm{A}$，$R_{2\\max} = 10\\ \\Omega$。

> **注意。** 要由 $R_1$ 求电流，它两端的电压是 $U - 3\\ \\mathrm{V}$；变阻器的电阻正是未知量，不能用它求电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(mostCases);
    const U1 = n(c.U).sub(n(3));
    const I = U1.div(n(c.R1));
    const ans = n(3).div(I);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit shown the source gives $${show(c.U)}\\ \\mathrm{V}$, $R_1 = ${c.R1}\\ \\Omega$, and the voltmeter across the rheostat $R_2$ has the range $0$–$3\\ \\mathrm{V}$. The ammeter's range is large enough. What is the most resistance $R_2$ may be set to?`,
          `在图示电路中，电源电压为 $${show(c.U)}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$，并联在滑动变阻器 $R_2$ 两端的电压表量程为 $0$～$3\\ \\mathrm{V}$，电流表量程足够大。$R_2$ 接入电路的阻值最大为多少？`,
        ),
        answer: ans,
        unit: "Ω",
        mistakes: [
          {
            value: n(c.R1),
            why: t("R₁'s voltage is $U - 3\\ \\mathrm{V}$, not 3 V.", "R₁ 两端的电压是 $U - 3\\ \\mathrm{V}$，不是 3 V。"),
          },
          {
            value: n(3).mul(n(c.R1)).div(n(c.U)),
            why: t(
              "The current is not $\\dfrac{U}{R_1}$: R₁ has only part of the voltage.",
              "电流不是 $\\dfrac{U}{R_1}$：R₁ 只分得一部分电压。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `At the limit the rheostat has $3\\ \\mathrm{V}$, so $R_1$ has $U_1 = ${show(c.U)} - 3 = ${qty(U1, "V")}$ and the current is $I = \\dfrac{${show(U1)}}{${c.R1}} = ${qty(I, "A")}$. Then
$$R_{2\\max} = \\dfrac{3}{${show(I)}} = ${qty(ans, "Ω")}.$$`,
            `达到限度时变阻器两端电压为 $3\\ \\mathrm{V}$，$R_1$ 两端电压 $U_1 = ${show(c.U)} - 3 = ${qty(U1, "V")}$，电流 $I = \\dfrac{${show(U1)}}{${c.R1}} = ${qty(I, "A")}$。所以
$$R_{2\\max} = \\dfrac{3}{${show(I)}} = ${qty(ans, "Ω")}$$`,
          ),
          t(
            `The voltages share as the resistances: $\\dfrac{3}{${show(U1)}} = \\dfrac{${show(ans)}}{${c.R1}}$, both $${show(n(3).div(U1))}$. ✓`,
            `串联分压与电阻成正比：$\\dfrac{3}{${show(U1)}} = \\dfrac{${show(ans)}}{${c.R1}}$，都等于 $${show(n(3).div(U1))}$。✓`,
          ),
        ),
      }),
      figure: fig(
        rheostatCircuit("R2"),
        "R₁ and rheostat R₂ in series with ammeter A, a cell and switch S; a voltmeter V is across the rheostat R₂.",
        "R₁ 与滑动变阻器 R₂、电流表 A、电池、开关 S 串联；电压表 V 并联在 R₂ 两端。",
      ),
    };
  },
};

const travelCases: readonly { readonly U: number; readonly R1: number; readonly Rmax: number; readonly ask: "I" | "V" | "dV" }[] = [
  { U: 6, R1: 10, Rmax: 20, ask: "I" },
  { U: 6, R1: 10, Rmax: 20, ask: "V" },
  { U: 12, R1: 20, Rmax: 40, ask: "dV" },
  { U: 9, R1: 10, Rmax: 20, ask: "I" },
  { U: 4.5, R1: 5, Rmax: 10, ask: "V" },
  { U: 6, R1: 20, Rmax: 40, ask: "dV" },
  { U: 12, R1: 30, Rmax: 10, ask: "I" },
  { U: 9, R1: 15, Rmax: 30, ask: "V" },
  { U: 3, R1: 10, Rmax: 5, ask: "dV" },
  { U: 8, R1: 10, Rmax: 30, ask: "I" },
  { U: 12, R1: 10, Rmax: 50, ask: "V" },
  { U: 4.5, R1: 10, Rmax: 20, ask: "dV" },
];

const sliderTravel: KnowledgePointDef = {
  id: "range-of-current-over-the-slider",
  title: t("The range as the slider moves end to end", "滑片从一端移到另一端时的变化范围"),
  explanation: t(
    `$R_1$ is in series with a rheostat that runs from $0$ to $R_{\\max}$. As the slider moves from one end to the other:
- at $0$: $I_{\\max} = \\dfrac{U}{R_1}$, and $R_1$ has the whole voltage $U$;
- at $R_{\\max}$: $I_{\\min} = \\dfrac{U}{R_1 + R_{\\max}}$, and $U_{1\\min} = I_{\\min}R_1$.
With $U = 6\\ \\mathrm{V}$, $R_1 = 10\\ \\Omega$, $R_{\\max} = 20\\ \\Omega$: the current runs from $0.2\\ \\mathrm{A}$ to $0.6\\ \\mathrm{A}$ and the voltmeter across $R_1$ from $2\\ \\mathrm{V}$ to $6\\ \\mathrm{V}$.

> **Watch out.** The smallest current comes with the rheostat at its **largest** resistance, when $R_1$ and $R_{\\max}$ are added.`,
    `$R_1$ 与最大阻值为 $R_{\\max}$ 的滑动变阻器串联。滑片从一端移到另一端时：
- 变阻器阻值为 $0$：$I_{\\max} = \\dfrac{U}{R_1}$，$R_1$ 两端电压为 $U$；
- 变阻器阻值为 $R_{\\max}$：$I_{\\min} = \\dfrac{U}{R_1 + R_{\\max}}$，$U_{1\\min} = I_{\\min}R_1$。
$U = 6\\ \\mathrm{V}$、$R_1 = 10\\ \\Omega$、$R_{\\max} = 20\\ \\Omega$：电流在 $0.2\\ \\mathrm{A}$～$0.6\\ \\mathrm{A}$ 之间变化，$R_1$ 两端电压表示数在 $2\\ \\mathrm{V}$～$6\\ \\mathrm{V}$ 之间变化。

> **注意。** 变阻器接入**最大**阻值时电流最小，这时总电阻是 $R_1$ 与 $R_{\\max}$ 之和。`,
  ),
  generate(rng) {
    const c = rng.cycle(travelCases);
    const U = n(c.U);
    const Imin = U.div(n(c.R1 + c.Rmax));
    const Vmin = Imin.mul(n(c.R1));
    const given = t(
      `In the circuit shown the source gives $${show(c.U)}\\ \\mathrm{V}$, $R_1 = ${c.R1}\\ \\Omega$ and the rheostat $R_2$ runs from $0$ to $${c.Rmax}\\ \\Omega$. The slider moves from one end to the other.`,
      `在图示电路中，电源电压为 $${show(c.U)}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$，滑动变阻器 $R_2$ 的阻值范围为 $0$～$${c.Rmax}\\ \\Omega$。滑片从一端移到另一端。`,
    );
    const ask =
      c.ask === "I"
        ? t("What is the smallest reading of the ammeter?", "电流表的最小示数是多少？")
        : c.ask === "V"
          ? t("What is the smallest reading of the voltmeter across $R_1$?", "$R_1$ 两端电压表的最小示数是多少？")
          : t("By how much does the voltmeter's reading change over the whole travel?", "整个过程中电压表示数变化了多少？");
    const ans = c.ask === "I" ? Imin : c.ask === "V" ? Vmin : U.sub(Vmin);
    const unit = c.ask === "I" ? "A" : "V";
    return {
      ...quantityProblem({
        prompt: t(`${given.en} ${ask.en}`, `${given["zh-CN"]}${ask["zh-CN"]}`),
        answer: ans,
        unit,
        mistakes:
          c.ask === "I"
            ? [
                {
                  value: U.div(n(c.Rmax)),
                  why: t("R₁ is still in series: add it to the rheostat's resistance.", "R₁ 仍然串联在电路中，要与变阻器的电阻相加。"),
                },
                {
                  value: U.div(n(c.R1)),
                  why: t("That is the largest current, with the rheostat at zero.", "这是变阻器阻值为零时的最大电流。"),
                },
              ]
            : c.ask === "V"
              ? [
                  {
                    value: Imin.mul(n(c.Rmax)),
                    why: t("That is the rheostat's voltage; the voltmeter is across R₁.", "这是变阻器两端的电压，电压表测的是 R₁。"),
                  },
                  { value: U, why: t("That is the largest reading, with the rheostat at zero.", "这是变阻器阻值为零时的最大示数。") },
                ]
              : [
                  {
                    value: Vmin,
                    why: t(
                      "That is the smallest reading; the change is the largest minus the smallest.",
                      "这是最小示数；变化量是最大示数减最小示数。",
                    ),
                  },
                  {
                    value: U,
                    why: t("The reading never falls to zero: R₁ always keeps some voltage.", "示数不会减小到零：R₁ 总要分得一部分电压。"),
                  },
                ],
        solution: withCheck(
          t(
            `With the rheostat at $${c.Rmax}\\ \\Omega$: $I_{\\min} = \\dfrac{${show(c.U)}}{${c.R1} + ${c.Rmax}} = ${qty(Imin, "A")}$ and $U_{1\\min} = ${show(Imin)} \\times ${c.R1} = ${qty(Vmin, "V")}$. With it at $0$: $U_1 = ${show(c.U)}\\ \\mathrm{V}$.${c.ask === "dV" ? ` The change is $${show(c.U)} - ${show(Vmin)} = ${qty(ans, "V")}$.` : ""}`,
            `变阻器阻值为 $${c.Rmax}\\ \\Omega$ 时：$I_{\\min} = \\dfrac{${show(c.U)}}{${c.R1} + ${c.Rmax}} = ${qty(Imin, "A")}$，$U_{1\\min} = ${show(Imin)} \\times ${c.R1} = ${qty(Vmin, "V")}$。阻值为 $0$ 时：$U_1 = ${show(c.U)}\\ \\mathrm{V}$。${c.ask === "dV" ? `变化量为 $${show(c.U)} - ${show(Vmin)} = ${qty(ans, "V")}$。` : ""}`,
          ),
          t(
            `At the far end the rheostat takes $${show(Imin)} \\times ${c.Rmax} = ${show(Imin.mul(n(c.Rmax)))}\\ \\mathrm{V}$, and $${show(Vmin)} + ${show(Imin.mul(n(c.Rmax)))} = ${show(c.U)}\\ \\mathrm{V}$. ✓`,
            `在另一端时变阻器分得 $${show(Imin)} \\times ${c.Rmax} = ${show(Imin.mul(n(c.Rmax)))}\\ \\mathrm{V}$，$${show(Vmin)} + ${show(Imin.mul(n(c.Rmax)))} = ${show(c.U)}\\ \\mathrm{V}$。✓`,
          ),
        ),
      }),
      figure: fig(
        rheostatCircuit("R1"),
        "R₁ and rheostat R₂ in series with ammeter A, a cell and switch S; a voltmeter V is across R₁.",
        "R₁ 与滑动变阻器 R₂、电流表 A、电池、开关 S 串联；电压表 V 并联在 R₁ 两端。",
      ),
    };
  },
};

export const rheostatRangeMiddle: TopicDef = {
  id: "rheostat-range-middle",
  title: t("The Safe Range of a Rheostat", "滑动变阻器的取值范围"),
  summary: t(
    "Find the least and most resistance a rheostat may take to keep every meter and part within its limits, and the range of the meters as the slider moves.",
    "求出保证各电表和元件安全时滑动变阻器接入的最小和最大阻值，以及滑片移动时电表示数的变化范围。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `A rheostat is a handle on the current, but it cannot be turned anywhere. Turn it too low and the current exceeds the ammeter's range or what a resistor can carry; turn it too high and a voltmeter across it runs off its scale.

Each limit fixes one end of the safe range. A largest current gives the total resistance the circuit must keep, and the rheostat supplies what $R_1$ does not. A largest voltage across the rheostat fixes the current through $R_1$, and from that the most the rheostat may take.

Even with no limits at all, the slider sweeps the meters between two ends: all of the voltage on $R_1$ at one end, a share of it at the other.`,
    `滑动变阻器可以调节电流，但不能随意调。阻值调得太小，电流会超过电流表的量程或电阻允许的最大电流；调得太大，并联在它两端的电压表又会超过量程。

每个限制决定安全范围的一端。最大电流决定电路至少要有多大的总电阻，其余部分由变阻器提供；变阻器两端的最大电压决定了通过 $R_1$ 的电流，由此求出变阻器最多能接入多大的电阻。

即使没有这些限制，滑片移动时电表示数也在两个端点之间变化：一端时电压全部加在 $R_1$ 上，另一端时 $R_1$ 只分得一部分。`,
  ),
  knowledgePoints: [leastResistance, mostResistance, sliderTravel],
};

// Heaters with two settings

/** heaterCircuit draws a two-setting heater on 220 V: R₁ and R₂ in series with S₁ across R₂, or in parallel with S₂ in R₂'s branch. */
const heaterCircuit = (layout: "series" | "parallel") =>
  layout === "series"
    ? circuit({
        parts: [
          wire([0, 1], [1, 1]),
          part("resistor", [1, 1], [2, 1], { label: "R₁", below: true }),
          part("resistor", [2, 1], [3, 1], { label: "R₂", below: true }),
          wire([3, 1], [4, 1]),
          wire([2, 1], [2, 0]),
          part("switch", [2, 0], [3, 0], { label: "S₁" }),
          wire([3, 0], [3, 1]),
          wire([0, 1], [0, 3]),
          wire([4, 1], [4, 3]),
          part("switch", [0, 3], [2, 3], { label: "S", below: true, closed: true }),
          wire([2, 3], [4, 3]),
        ],
        dots: [
          [2, 1],
          [3, 1],
        ],
        marks: [{ at: [2, 3], label: "220 V", below: true }],
      })
    : circuit({
        parts: [
          part("resistor", [1, 0], [3, 0], { label: "R₁" }),
          part("resistor", [1, 1], [2, 1], { label: "R₂", below: true }),
          part("switch", [2, 1], [3, 1], { label: "S₂", below: true }),
          wire([1, 0], [1, 1]),
          wire([3, 0], [3, 1]),
          wire([0, 1], [1, 1]),
          wire([3, 1], [4, 1]),
          wire([0, 1], [0, 3]),
          wire([4, 1], [4, 3]),
          part("switch", [0, 3], [2, 3], { label: "S₁", below: true, closed: true }),
          wire([2, 3], [4, 3]),
        ],
        dots: [
          [1, 1],
          [3, 1],
        ],
        marks: [{ at: [3, 3], label: "220 V", below: true }],
      });

const seriesHeaterFig = () =>
  fig(
    heaterCircuit("series"),
    "A heater on 220 V: R₁ and R₂ in series with switch S, and switch S₁ joined across R₂.",
    "接在 220 V 电路中的电热器：R₁、R₂ 与开关 S 串联，开关 S₁ 并联在 R₂ 两端。",
  );
const parallelHeaterFig = () =>
  fig(
    heaterCircuit("parallel"),
    "A heater on 220 V: R₁ in one branch and R₂ with switch S₂ in the other, switch S₁ in the main line.",
    "接在 220 V 电路中的电热器：R₁ 在一条支路，R₂ 与开关 S₂ 在另一条支路，开关 S₁ 在干路上。",
  );

const settingCases: readonly { readonly high: number; readonly low: number; readonly ask: "R1" | "R2" }[] = [
  { high: 1100, low: 440, ask: "R2" },
  { high: 880, low: 220, ask: "R1" },
  { high: 1210, low: 484, ask: "R2" },
  { high: 2200, low: 1100, ask: "R1" },
  { high: 968, low: 242, ask: "R2" },
  { high: 1100, low: 220, ask: "R1" },
  { high: 484, low: 242, ask: "R2" },
  { high: 880, low: 440, ask: "R1" },
  { high: 1936, low: 968, ask: "R2" },
  { high: 605, low: 121, ask: "R1" },
  { high: 1210, low: 242, ask: "R2" },
  { high: 2420, low: 1210, ask: "R1" },
];

const resistanceFromSettings: KnowledgePointDef = {
  id: "resistance-from-the-settings",
  title: t("Resistances from a heater's two powers", "由两挡功率求电热丝的电阻"),
  explanation: t(
    `In a series-type heater, $R_1$ and $R_2$ are in series and switch $S_1$ is across $R_2$. On 220 V:
- $S_1$ **closed** shorts out $R_2$: only $R_1$ heats, the resistance is smallest and the power **largest**: $P_{\\text{high}} = \\dfrac{U^2}{R_1}$;
- $S_1$ **open**: both heat in series, $P_{\\text{low}} = \\dfrac{U^2}{R_1 + R_2}$.
So $R_1 = \\dfrac{U^2}{P_{\\text{high}}}$, $R_1 + R_2 = \\dfrac{U^2}{P_{\\text{low}}}$, and $R_2$ is the difference. With $U^2 = 48400\\ \\mathrm{V^2}$: $1100\\ \\mathrm{W}$ and $440\\ \\mathrm{W}$ give $44\\ \\Omega$ and $110\\ \\Omega$, so $R_2 = 66\\ \\Omega$.

> **Watch out.** $\\dfrac{U^2}{P_{\\text{low}}}$ is the resistance of **both** wires together; take $R_1$ away to get $R_2$.`,
    `串联式电热器中，$R_1$ 与 $R_2$ 串联，开关 $S_1$ 并联在 $R_2$ 两端。接在 220 V 电路中：
- $S_1$ **闭合**时 $R_2$ 被短路，只有 $R_1$ 发热，电阻最小，功率**最大**：$P_{\\text{高}} = \\dfrac{U^2}{R_1}$；
- $S_1$ **断开**时两电阻串联发热：$P_{\\text{低}} = \\dfrac{U^2}{R_1 + R_2}$。
所以 $R_1 = \\dfrac{U^2}{P_{\\text{高}}}$，$R_1 + R_2 = \\dfrac{U^2}{P_{\\text{低}}}$，两者之差就是 $R_2$。$U^2 = 48400\\ \\mathrm{V^2}$，$1100\\ \\mathrm{W}$ 和 $440\\ \\mathrm{W}$ 对应 $44\\ \\Omega$ 和 $110\\ \\Omega$，所以 $R_2 = 66\\ \\Omega$。

> **注意。** $\\dfrac{U^2}{P_{\\text{低}}}$ 是**两根**电热丝串联的总电阻，减去 $R_1$ 才是 $R_2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(settingCases);
    const U2 = n(48400);
    const R1 = U2.div(n(c.high));
    const total = U2.div(n(c.low));
    const R2 = total.sub(R1);
    const ans = c.ask === "R1" ? R1 : R2;
    return {
      ...quantityProblem({
        prompt: t(
          `The heater shown works on $220\\ \\mathrm{V}$. Its high setting is $${c.high}\\ \\mathrm{W}$ and its low setting $${c.low}\\ \\mathrm{W}$. What is the resistance of $${c.ask === "R1" ? "R_1" : "R_2"}$?`,
          `图示电热器接在 $220\\ \\mathrm{V}$ 电路中，高温挡功率为 $${c.high}\\ \\mathrm{W}$，低温挡功率为 $${c.low}\\ \\mathrm{W}$。$${c.ask === "R1" ? "R_1" : "R_2"}$ 的阻值是多少？`,
        ),
        answer: ans,
        unit: "Ω",
        mistakes:
          c.ask === "R1"
            ? [
                { value: total, why: t("That is R₁ and R₂ together, from the low setting.", "这是由低温挡求出的 R₁、R₂ 串联总电阻。") },
                { value: R2, why: t("That is R₂; R₁ alone works on the high setting.", "这是 R₂；高温挡只有 R₁ 工作。") },
              ]
            : [
                { value: total, why: t("That is both wires together; take R₁ away.", "这是两根电热丝的总电阻，还要减去 R₁。") },
                { value: R1, why: t("That is R₁, from the high setting.", "这是由高温挡求出的 R₁。") },
              ],
        solution: withCheck(
          t(
            `With S₁ closed, R₂ is shorted and the power is largest: $R_1 = \\dfrac{U^2}{P_{\\text{high}}} = \\dfrac{48400}{${c.high}} = ${qty(R1, "Ω")}$.${
              c.ask === "R2"
                ? ` With S₁ open the two are in series: $R_1 + R_2 = \\dfrac{48400}{${c.low}} = ${show(total)}\\ \\Omega$, so $R_2 = ${show(total)} - ${show(R1)} = ${qty(R2, "Ω")}$.`
                : ""
            }`,
            `S₁ 闭合时 R₂ 被短路，功率最大：$R_1 = \\dfrac{U^2}{P_{\\text{高}}} = \\dfrac{48400}{${c.high}} = ${qty(R1, "Ω")}$。${
              c.ask === "R2"
                ? `S₁ 断开时两者串联：$R_1 + R_2 = \\dfrac{48400}{${c.low}} = ${show(total)}\\ \\Omega$，所以 $R_2 = ${show(total)} - ${show(R1)} = ${qty(R2, "Ω")}$。`
                : ""
            }`,
          ),
          t(
            `On the low setting: $\\dfrac{48400}{${show(R1)} + ${show(R2)}} = ${c.low}\\ \\mathrm{W}$, as given. ✓`,
            `低温挡：$\\dfrac{48400}{${show(R1)} + ${show(R2)}} = ${c.low}\\ \\mathrm{W}$，与已知相符。✓`,
          ),
        ),
      }),
      figure: seriesHeaterFig(),
    };
  },
};

const parallelHeaterCases: readonly (
  | { readonly ask: "high"; readonly R1: number; readonly R2: number }
  | { readonly ask: "R2"; readonly low: number; readonly high: number }
)[] = [
  { ask: "high", R1: 110, R2: 44 },
  { ask: "R2", low: 880, high: 1980 },
  { ask: "high", R1: 88, R2: 220 },
  { ask: "R2", low: 1210, high: 1650 },
  { ask: "high", R1: 44, R2: 55 },
  { ask: "R2", low: 484, high: 1089 },
  { ask: "high", R1: 121, R2: 40 },
  { ask: "R2", low: 550, high: 1650 },
  { ask: "high", R1: 200, R2: 100 },
  { ask: "R2", low: 220, high: 1100 },
  { ask: "high", R1: 80, R2: 242 },
  { ask: "R2", low: 1100, high: 2200 },
];

const parallelHeater: KnowledgePointDef = {
  id: "power-of-a-parallel-heater",
  title: t("The settings of a parallel heater", "并联式电热器的挡位"),
  explanation: t(
    `In a parallel-type heater, $R_1$ is always on when $S_1$ is closed, and $S_2$ adds $R_2$ in parallel:
- $S_2$ **open**: only $R_1$ heats, $P_{\\text{low}} = \\dfrac{U^2}{R_1}$;
- $S_2$ **closed**: both heat, each with the full $220\\ \\mathrm{V}$, so the powers **add**: $P_{\\text{high}} = \\dfrac{U^2}{R_1} + \\dfrac{U^2}{R_2}$.
$R_2$'s power is therefore $P_{\\text{high}} - P_{\\text{low}}$, and $R_2 = \\dfrac{U^2}{P_{\\text{high}} - P_{\\text{low}}}$.

> **Watch out.** In parallel, adding a wire **raises** the power; in series, adding a wire lowers it. Check which way the heater is built.`,
    `并联式电热器中，闭合 $S_1$ 后 $R_1$ 始终工作，$S_2$ 控制 $R_2$ 是否并联接入：
- $S_2$ **断开**：只有 $R_1$ 发热，$P_{\\text{低}} = \\dfrac{U^2}{R_1}$；
- $S_2$ **闭合**：两者都发热，各自两端都是 $220\\ \\mathrm{V}$，功率**相加**：$P_{\\text{高}} = \\dfrac{U^2}{R_1} + \\dfrac{U^2}{R_2}$。
所以 $R_2$ 的功率为 $P_{\\text{高}} - P_{\\text{低}}$，$R_2 = \\dfrac{U^2}{P_{\\text{高}} - P_{\\text{低}}}$。

> **注意。** 并联时多接入一根电热丝功率**变大**；串联时多接入一根功率变小。先看清电热器的连接方式。`,
  ),
  generate(rng) {
    const c = rng.cycle(parallelHeaterCases);
    const U2 = n(48400);
    if (c.ask === "high") {
      const P1 = U2.div(n(c.R1));
      const P2 = U2.div(n(c.R2));
      const ans = P1.add(P2);
      return {
        ...quantityProblem({
          prompt: t(
            `The heater shown works on $220\\ \\mathrm{V}$, with $R_1 = ${c.R1}\\ \\Omega$ and $R_2 = ${c.R2}\\ \\Omega$. What is its power with S₁ and S₂ both closed?`,
            `图示电热器接在 $220\\ \\mathrm{V}$ 电路中，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$。S₁、S₂ 都闭合时，它的功率是多少？`,
          ),
          answer: ans,
          unit: "W",
          mistakes: [
            { value: U2.div(n(c.R1 + c.R2)), why: t("The wires are in parallel, not in series.", "两根电热丝是并联，不是串联。") },
            { value: P1, why: t("That is R₁ alone, with S₂ open.", "这是 S₂ 断开时只有 R₁ 的功率。") },
          ],
          solution: withCheck(
            t(
              `Each wire has the full 220 V: $P_1 = \\dfrac{48400}{${c.R1}} = ${qty(P1, "W")}$, $P_2 = \\dfrac{48400}{${c.R2}} = ${qty(P2, "W")}$. Together $P = ${show(P1)} + ${show(P2)} = ${qty(ans, "W")}$.`,
              `每根电热丝两端都是 220 V：$P_1 = \\dfrac{48400}{${c.R1}} = ${qty(P1, "W")}$，$P_2 = \\dfrac{48400}{${c.R2}} = ${qty(P2, "W")}$。总功率 $P = ${show(P1)} + ${show(P2)} = ${qty(ans, "W")}$。`,
            ),
            t(
              `The current is $\\dfrac{220}{${c.R1}} + \\dfrac{220}{${c.R2}} = ${show(
                n(220)
                  .div(n(c.R1))
                  .add(n(220).div(n(c.R2))),
              )}\\ \\mathrm{A}$, and $220 \\times ${show(
                n(220)
                  .div(n(c.R1))
                  .add(n(220).div(n(c.R2))),
              )} = ${show(ans)}\\ \\mathrm{W}$. ✓`,
              `总电流 $\\dfrac{220}{${c.R1}} + \\dfrac{220}{${c.R2}} = ${show(
                n(220)
                  .div(n(c.R1))
                  .add(n(220).div(n(c.R2))),
              )}\\ \\mathrm{A}$，$220 \\times ${show(
                n(220)
                  .div(n(c.R1))
                  .add(n(220).div(n(c.R2))),
              )} = ${show(ans)}\\ \\mathrm{W}$。✓`,
            ),
          ),
        }),
        figure: parallelHeaterFig(),
      };
    }
    const P2 = n(c.high - c.low);
    const ans = U2.div(P2);
    return {
      ...quantityProblem({
        prompt: t(
          `The heater shown works on $220\\ \\mathrm{V}$. With only S₁ closed its power is $${c.low}\\ \\mathrm{W}$; with S₂ closed as well it is $${c.high}\\ \\mathrm{W}$. What is $R_2$?`,
          `图示电热器接在 $220\\ \\mathrm{V}$ 电路中。只闭合 S₁ 时功率为 $${c.low}\\ \\mathrm{W}$，再闭合 S₂ 时功率为 $${c.high}\\ \\mathrm{W}$。$R_2$ 的阻值是多少？`,
        ),
        answer: ans,
        unit: "Ω",
        mistakes: [
          { value: U2.div(n(c.high)), why: t("That is both wires together in parallel.", "这是两根电热丝并联的总电阻。") },
          { value: U2.div(n(c.low)), why: t("That is R₁, from the low setting.", "这是由低温挡求出的 R₁。") },
        ],
        solution: withCheck(
          t(
            `Closing S₂ leaves R₁'s power unchanged, so R₂ supplies the increase: $P_2 = ${c.high} - ${c.low} = ${qty(P2, "W")}$. Then $R_2 = \\dfrac{U^2}{P_2} = \\dfrac{48400}{${c.high - c.low}} = ${qty(ans, "Ω")}$.`,
            `闭合 S₂ 后 R₁ 的功率不变，增加的功率就是 R₂ 的：$P_2 = ${c.high} - ${c.low} = ${qty(P2, "W")}$。所以 $R_2 = \\dfrac{U^2}{P_2} = \\dfrac{48400}{${c.high - c.low}} = ${qty(ans, "Ω")}$。`,
          ),
          t(
            `$\\dfrac{48400}{${show(U2.div(n(c.low)))}} + \\dfrac{48400}{${show(ans)}} = ${c.low} + ${c.high - c.low} = ${c.high}\\ \\mathrm{W}$. ✓`,
            `$\\dfrac{48400}{${show(U2.div(n(c.low)))}} + \\dfrac{48400}{${show(ans)}} = ${c.low} + ${c.high - c.low} = ${c.high}\\ \\mathrm{W}$。✓`,
          ),
        ),
      }),
      figure: parallelHeaterFig(),
    };
  },
};

const twoSettingCases: readonly { readonly high: number; readonly th: number; readonly low: number; readonly tl: number }[] = [
  { high: 1000, th: 0.5, low: 400, tl: 2 },
  { high: 1200, th: 0.25, low: 300, tl: 2 },
  { high: 2000, th: 0.5, low: 500, tl: 1 },
  { high: 800, th: 1.5, low: 200, tl: 3 },
  { high: 1500, th: 0.2, low: 600, tl: 0.5 },
  { high: 880, th: 0.5, low: 220, tl: 2 },
  { high: 1100, th: 2, low: 440, tl: 1.5 },
  { high: 1210, th: 1, low: 484, tl: 0.5 },
  { high: 2200, th: 0.5, low: 1100, tl: 1 },
  { high: 1000, th: 0.75, low: 250, tl: 4 },
  { high: 600, th: 1, low: 150, tl: 2 },
  { high: 1800, th: 0.5, low: 450, tl: 2 },
];
const durationText = (h: number): Text => (h < 1 ? t(`${show(h * 60)} min`, `${show(h * 60)} min`) : t(`${show(h)} h`, `${show(h)} h`));

const energyOnTwoSettings: KnowledgePointDef = {
  id: "energy-used-on-two-settings",
  title: t("Energy used on two settings", "两个挡位工作消耗的电能"),
  explanation: t(
    `When an appliance runs on one setting and then another, add the energy of each stretch: $W = P_{\\text{high}}t_{\\text{high}} + P_{\\text{low}}t_{\\text{low}}$. In kilowatt-hours, write each power in **kW** and each time in **h**:
$$1000\\ \\mathrm{W}\\ \\text{for}\\ 30\\ \\mathrm{min} \\;\\to\\; 1\\ \\mathrm{kW} \\times 0.5\\ \\mathrm{h} = 0.5\\ \\mathrm{kW \\cdot h}.$$

> **Watch out.** Minutes must become hours ($30\\ \\mathrm{min} = 0.5\\ \\mathrm{h}$) and watts kilowatts before multiplying, or the answer is off by a factor of 60 or 1000.`,
    `用电器先在一个挡位、再在另一个挡位工作时，把每段的电能相加：$W = P_{\\text{高}}t_{\\text{高}} + P_{\\text{低}}t_{\\text{低}}$。以千瓦时为单位时，功率用 **kW**、时间用 **h**：
$$1000\\ \\mathrm{W}\\ \\text{工作}\\ 30\\ \\mathrm{min} \\;\\to\\; 1\\ \\mathrm{kW} \\times 0.5\\ \\mathrm{h} = 0.5\\ \\mathrm{kW \\cdot h}$$

> **注意。** 相乘之前要把分钟化成小时（$30\\ \\mathrm{min} = 0.5\\ \\mathrm{h}$）、瓦化成千瓦，否则结果会差 60 倍或 1000 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(twoSettingCases);
    const kh = n(c.high).div(n(1000));
    const kl = n(c.low).div(n(1000));
    const Wh = kh.mul(n(c.th));
    const Wl = kl.mul(n(c.tl));
    const ans = Wh.add(Wl);
    const dh = durationText(c.th);
    const dl = durationText(c.tl);
    return quantityProblem({
      prompt: t(
        `A cooker runs on its high setting, $${c.high}\\ \\mathrm{W}$, for ${dh.en}, then on its low setting, $${c.low}\\ \\mathrm{W}$, for ${dl.en}. How much electrical energy does it use in all, in kW·h?`,
        `一个电饭锅先用高温挡（$${c.high}\\ \\mathrm{W}$）工作 ${dh["zh-CN"]}，再用低温挡（$${c.low}\\ \\mathrm{W}$）工作 ${dl["zh-CN"]}。它一共消耗多少电能（单位 kW·h）？`,
      ),
      answer: ans,
      unit: "kW·h",
      mistakes: [
        {
          value: kh.add(kl).mul(n(c.th + c.tl)),
          why: t(
            "Each power runs only for its own time; do not multiply the total power by the total time.",
            "每个功率只工作自己那段时间，不能用总功率乘总时间。",
          ),
        },
        { value: Wh, why: t("Add the energy of the low setting too.", "还要加上低温挡消耗的电能。") },
      ],
      solution: withCheck(
        t(
          `High: $${show(kh)}\\ \\mathrm{kW} \\times ${show(c.th)}\\ \\mathrm{h} = ${qty(Wh, "kW·h")}$. Low: $${show(kl)}\\ \\mathrm{kW} \\times ${show(c.tl)}\\ \\mathrm{h} = ${qty(Wl, "kW·h")}$.\n\nIn all: $W = ${show(Wh)} + ${show(Wl)} = ${qty(ans, "kW·h")}$.`,
          `高温挡：$${show(kh)}\\ \\mathrm{kW} \\times ${show(c.th)}\\ \\mathrm{h} = ${qty(Wh, "kW·h")}$。低温挡：$${show(kl)}\\ \\mathrm{kW} \\times ${show(c.tl)}\\ \\mathrm{h} = ${qty(Wl, "kW·h")}$。\n\n合计：$W = ${show(Wh)} + ${show(Wl)} = ${qty(ans, "kW·h")}$。`,
        ),
        t(
          `In joules: $${c.high} \\times ${show(c.th * 3600)} + ${c.low} \\times ${show(c.tl * 3600)} = ${show(ans.mul(n(3.6e6)))}\\ \\mathrm{J}$, and $\\dfrac{${show(ans.mul(n(3.6e6)))}}{3.6 \\times 10^{6}} = ${show(ans)}$. ✓`,
          `用焦耳计算：$${c.high} \\times ${show(c.th * 3600)} + ${c.low} \\times ${show(c.tl * 3600)} = ${show(ans.mul(n(3.6e6)))}\\ \\mathrm{J}$，$\\dfrac{${show(ans.mul(n(3.6e6)))}}{3.6 \\times 10^{6}} = ${show(ans)}$。✓`,
        ),
      ),
    });
  },
};

export const heaterCalculationsMiddle: TopicDef = {
  id: "heater-calculations-middle",
  title: t("Heaters with Two Settings", "多挡位电热器的计算"),
  summary: t(
    "Find the resistances of a series heater from its two powers, the powers of a parallel heater, and the energy used on two settings.",
    "由串联式电热器的两挡功率求电阻，计算并联式电热器的功率，以及两个挡位工作消耗的电能。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["joules-law-middle"],
  encompasses: [],
  intro: t(
    `Rice cookers, kettles, hair dryers and electric blankets have a high and a low setting, yet only two heating wires and a switch or two inside.

On a fixed $220\\ \\mathrm{V}$, power is $\\dfrac{U^2}{R}$: the smaller the resistance in use, the hotter the setting. A series heater reaches its high setting by shorting one wire out; a parallel heater reaches it by bringing a second wire in alongside the first.

Working backwards from the powers on the nameplate gives the resistance of each wire, and the time spent on each setting gives the energy on the meter.`,
    `电饭锅、电热水壶、电吹风、电热毯都有高、低挡，里面却只有两根电热丝和一两个开关。

电压固定为 $220\\ \\mathrm{V}$ 时，功率是 $\\dfrac{U^2}{R}$：接入的电阻越小，挡位越高。串联式电热器靠短路一根电热丝达到高温挡；并联式电热器靠再并联一根电热丝达到高温挡。

由铭牌上的功率可以倒推每根电热丝的电阻，由各挡工作的时间可以算出电能表上走过的电能。`,
  ),
  knowledgePoints: [resistanceFromSettings, parallelHeater, energyOnTwoSettings],
};

// The experiment on Joule's law

const jouleSetupBank: readonly Situation[] = [
  {
    q: t(
      "In the experiment on what the heat from a current depends on, why are the 5 Ω and 10 Ω wires joined in series?",
      "探究电流产生的热量跟什么因素有关时，为什么把 5 Ω 和 10 Ω 的电阻丝串联？",
    ),
    a: t("So that the current through them and the time are the same", "使通过它们的电流和通电时间相同"),
    wrong: [
      {
        text: t("So that their voltages are the same", "使它们两端的电压相同"),
        why: t("In series their voltages differ; it is the current that is shared.", "串联时两者电压不同，相同的是电流。"),
      },
      {
        text: t("So that they make the same heat", "使它们产生的热量相同"),
        why: t("The heat is what is being compared; it is not made equal.", "热量正是要比较的量，不能让它相同。"),
      },
    ],
    reason: t(
      "Only resistance should differ, so the current and time are kept equal by putting the wires **in series**.",
      "只让电阻不同，所以用**串联**保证电流和通电时间相同。",
    ),
  },
  {
    q: t(
      "In the experiment with sealed boxes of air, what shows how much heat each wire makes?",
      "在用密闭容器中空气做的实验中，用什么反映电阻丝产生热量的多少？",
    ),
    a: t("The difference in the liquid levels of the U-tube joined to the box", "与容器相连的 U 形管中液面的高度差"),
    wrong: [
      {
        text: t("The reading of the ammeter", "电流表的示数"),
        why: t("The ammeter shows the current, a cause, not the heat.", "电流表显示的是电流，是原因而不是热量。"),
      },
      {
        text: t("How bright the wire glows", "电阻丝发光的亮度"),
        why: t("The wires stay far too cool to glow.", "电阻丝的温度远不到发光的程度。"),
      },
    ],
    reason: t(
      "The heat warms the air in the box, which expands and pushes the liquid: the **larger the height difference**, the more heat.",
      "热量使容器中空气受热膨胀，推动液柱：**高度差越大**，产生的热量越多。",
    ),
  },
  {
    q: t("Showing the heat by the height difference in a U-tube uses which method?", "用 U 形管液面高度差反映热量多少，用的是什么方法？"),
    a: t("The method of conversion (transformation)", "转换法"),
    wrong: [
      {
        text: t("The method of controlling variables", "控制变量法"),
        why: t(
          "That is keeping the other factors equal, a different part of the design.",
          "控制变量法是让其他因素相同，是实验设计的另一部分。",
        ),
      },
      {
        text: t("The method of equivalent substitution", "等效替代法"),
        why: t(
          "Nothing is replaced by an equivalent here; an unseen quantity is shown by a visible one.",
          "这里没有用等效的东西替代，而是用看得见的量反映看不见的量。",
        ),
      },
    ],
    reason: t(
      "Heat cannot be seen, so it is **converted** into a visible height difference.",
      "热量看不见，把它**转换**为看得见的液面高度差。",
    ),
  },
  {
    q: t(
      "To study how the heat depends on current, a 5 Ω wire outside the right-hand box is joined in parallel with the 5 Ω wire inside it. Why?",
      "探究热量与电流的关系时，在右侧容器外再并联一根 5 Ω 的电阻丝。这样做是为了什么？",
    ),
    a: t("To make the current in the right-hand box's wire different from the left's", "使右侧容器中电阻丝的电流与左侧不同"),
    wrong: [
      {
        text: t("To make the resistance in the right-hand box larger", "使右侧容器中的电阻变大"),
        why: t("The wire inside the box is still 5 Ω; only its current changes.", "容器内的电阻丝仍是 5 Ω，改变的只是电流。"),
      },
      {
        text: t("To heat the right-hand box more", "使右侧容器加热得更多"),
        why: t("The outer wire is outside the box; it heats only the room.", "外面的电阻丝在容器外，只加热周围的空气。"),
      },
    ],
    reason: t(
      "The outer wire takes part of the current, so the wire in the right-hand box carries **less current** than the left one with the **same resistance**.",
      "外面的电阻丝分去一部分电流，右侧容器中的电阻丝与左侧**电阻相同**、**电流较小**。",
    ),
  },
  {
    q: t(
      "In the experiment on current, why are the two wires inside the boxes both 5 Ω?",
      "在探究热量与电流的关系时，为什么两个容器中的电阻丝都是 5 Ω？",
    ),
    a: t("To keep the resistance the same while the current differs", "保持电阻相同，只让电流不同"),
    wrong: [
      {
        text: t("Because 5 Ω wires make the most heat", "因为 5 Ω 的电阻丝产生的热量最多"),
        why: t("The size of the resistance is not the point; equal resistance is.", "重要的不是阻值的大小，而是阻值相同。"),
      },
      {
        text: t("To keep the currents the same", "使电流相同"),
        why: t("The currents are meant to differ in this experiment.", "这个实验中电流正是要不同的。"),
      },
    ],
    reason: t(
      "By **controlling variables**, only the current differs, so any difference in heat comes from the current.",
      "用**控制变量法**只让电流不同，热量的差别就只能来自电流。",
    ),
  },
  {
    q: t(
      "During the experiment, one U-tube's levels never change while the other's rise. The wires and meters are fine. What is the likely cause?",
      "实验中一个 U 形管的液面始终不变，另一个正常升高，电路和电表都正常。最可能的原因是什么？",
    ),
    a: t("Its box leaks air", "该容器漏气"),
    wrong: [
      {
        text: t("Its wire has too little resistance", "该容器中电阻丝的阻值太小"),
        why: t("A small resistance still makes some heat and some rise.", "阻值小也会产生热量，液面仍会有变化。"),
      },
      {
        text: t("The current is too small", "电流太小"),
        why: t("The current is the same in series, yet the other tube does rise.", "串联时电流相同，另一个 U 形管却在升高。"),
      },
    ],
    reason: t(
      "Heated air that escapes cannot push the liquid: the box must be **sealed**.",
      "受热的空气漏出去，就推不动液柱：容器必须**密闭**。",
    ),
  },
  {
    q: t(
      "In the older form of the experiment, why are the flasks filled with kerosene rather than water?",
      "在用煤油做的实验中，为什么烧瓶中装煤油而不装水？",
    ),
    a: t(
      "Kerosene has a smaller specific heat, so its temperature rises more for the same heat",
      "煤油的比热容小，吸收相同热量时温度升高得多",
    ),
    wrong: [
      {
        text: t("Kerosene conducts electricity better", "煤油的导电性更好"),
        why: t(
          "Kerosene is an insulator, which is in fact another reason it is safe to use.",
          "煤油是绝缘体，这也是它可以用的另一个原因。",
        ),
      },
      {
        text: t("Kerosene has a larger specific heat", "煤油的比热容大"),
        why: t("A larger specific heat would make the change harder to see.", "比热容大，温度变化反而不明显。"),
      },
    ],
    reason: t(
      "With a **small specific heat**, the same heat gives a **larger** temperature rise, easier to read.",
      "**比热容小**，吸收同样的热量温度升高得**多**，便于观察。",
    ),
  },
  {
    q: t(
      "In the kerosene form of the experiment, what must be the same in the two flasks?",
      "在用煤油做的实验中，两个烧瓶中的煤油什么必须相同？",
    ),
    a: t("The mass of the kerosene and its starting temperature", "煤油的质量和初温"),
    wrong: [
      {
        text: t("The resistance of the wires", "电阻丝的阻值"),
        why: t("That is the variable studied when the resistances differ.", "研究电阻的影响时，阻值正是要不同的量。"),
      },
      {
        text: t("The final temperature", "末温"),
        why: t("The final temperature is what the experiment measures.", "末温是实验要测量的结果。"),
      },
    ],
    reason: t(
      "Only with **equal masses** of the same liquid does a larger temperature rise mean more heat.",
      "只有同种液体**质量相同**时，温度升高得多才说明吸热多。",
    ),
  },
  {
    q: t("How can one box show that the heat depends on the time the current flows?", "怎样用一个容器说明热量与通电时间有关？"),
    a: t("Keep the current the same and watch the height difference grow over time", "保持电流不变，观察高度差随通电时间增大"),
    wrong: [
      {
        text: t("Change the wire in the box", "更换容器中的电阻丝"),
        why: t("That changes the resistance, not the time.", "这改变的是电阻，不是时间。"),
      },
      {
        text: t("Move the slider of the rheostat", "移动滑动变阻器的滑片"),
        why: t("That changes the current, not the time.", "这改变的是电流，不是时间。"),
      },
    ],
    reason: t(
      "With **the same wire and current**, the longer the time, the larger the height difference.",
      "**同一电阻丝、电流不变**，通电时间越长，高度差越大。",
    ),
  },
  {
    q: t(
      "With 5 Ω and 10 Ω wires in series in two boxes, which U-tube shows the larger height difference?",
      "5 Ω 和 10 Ω 的电阻丝串联分别放在两个容器中，哪一侧 U 形管的高度差较大？",
    ),
    a: t("The one on the 10 Ω box", "10 Ω 电阻丝所在的一侧"),
    wrong: [
      {
        text: t("The one on the 5 Ω box", "5 Ω 电阻丝所在的一侧"),
        why: t("With the same current, the larger resistance makes more heat.", "电流相同时，电阻越大产生的热量越多。"),
      },
      { text: t("They are the same", "两侧相同"), why: t("The resistances differ, so the heats differ.", "电阻不同，热量也不同。") },
    ],
    reason: t(
      "In series the current and time are equal, and $Q = I^2Rt$: the **larger resistance** makes more heat.",
      "串联时电流和时间相同，$Q = I^2Rt$：**电阻大**的产生热量多。",
    ),
  },
  {
    q: t("Why is a rheostat included in the circuit of the experiment?", "实验电路中为什么要接入滑动变阻器？"),
    a: t("To change the current for repeated trials", "改变电流，进行多次实验"),
    wrong: [
      {
        text: t("To make the heat in the two boxes equal", "使两个容器中的热量相等"),
        why: t("The heats are compared, not made equal.", "热量是要比较的，不是要相等。"),
      },
      {
        text: t("To measure the resistance of the wires", "测量电阻丝的阻值"),
        why: t("A rheostat measures nothing; it adjusts the current.", "滑动变阻器不能测量，它是用来调节电流的。"),
      },
    ],
    reason: t(
      "Moving the slider gives **different currents**, so the trial can be repeated and a general rule found.",
      "移动滑片得到**不同的电流**，多次实验才能得出普遍规律。",
    ),
  },
  {
    q: t(
      "In the experiment on current, the outer parallel wire burns out partway through. How does the right-hand box's heating change?",
      "探究热量与电流的关系时，容器外并联的电阻丝中途断了。右侧容器的加热情况怎样变化？",
    ),
    a: t("Its current rises to equal the left's, so it heats as fast as the left", "它的电流增大到与左侧相同，加热快慢与左侧相同"),
    wrong: [
      { text: t("It stops heating", "停止加热"), why: t("The wire inside the box is still in the circuit.", "容器内的电阻丝仍在电路中。") },
      {
        text: t("It heats faster than the left", "加热比左侧更快"),
        why: t("Both 5 Ω wires are now simply in series with the same current.", "现在两根 5 Ω 的电阻丝只是串联，电流相同。"),
      },
    ],
    reason: t(
      "Without the parallel wire, the two 5 Ω wires are just **in series**: same current, same resistance, same heat.",
      "没有并联电阻丝，两根 5 Ω 的电阻丝就只是**串联**：电流相同、电阻相同，热量也相同。",
    ),
  },
];

const jouleSetup = bankKP(
  "setting-up-the-joule-experiment",
  t("Setting up the experiment on the heat of a current", "探究电流热效应的实验设计"),
  t(
    `The heat a current makes depends on the **current**, the **resistance** and the **time**. The experiment studies one at a time:
- **resistance**: two different wires **in series**, so they share the current and the time;
- **current**: two **equal** wires, with an extra wire **in parallel** outside one box so that its wire carries less current;
- **time**: one wire, watched for longer.
The heat cannot be seen, so it warms sealed air (or kerosene) and is read as a **U-tube's height difference** (or a temperature rise): the method of conversion.

> **Watch out.** The outer wire in the current experiment sits **outside** the box: it changes the current in the box's wire without heating its air.`,
    `电流产生的热量与**电流**、**电阻**和**通电时间**有关。实验每次只研究一个因素：
- **电阻**：两根不同的电阻丝**串联**，电流和时间相同；
- **电流**：两根**相同**的电阻丝，在一个容器外**并联**一根电阻丝，使容器内电阻丝的电流变小；
- **时间**：同一根电阻丝，观察更长时间。
热量看不见，让它加热密闭的空气（或煤油），读 **U 形管液面高度差**（或温度升高）：这是转换法。

> **注意。** 探究电流影响时，并联的那根电阻丝在容器**外面**：它改变了容器内电阻丝的电流，却不加热容器中的空气。`,
  ),
  jouleSetupBank,
  t(
    "The answer keeps every factor but one the same, and reads the heat through something visible.",
    "答案只让一个因素不同，并通过看得见的现象读出热量。",
  ),
);

/** jouleBoxes draws the experiment: two boxes of air, each with a U-tube, their wires joined to a cell, with an outer wire in parallel on the right if asked. */
const jouleBoxes = (outer: boolean) => {
  const box = (x: number, name: string, h: number) =>
    [
      `<rect x="${x}" y="90" width="110" height="60" rx="4"/>`,
      `<path d="M${x + 30} 150 V130 l4 -8 l6 16 l6 -16 l6 16 l6 -16 l6 16 l6 -16 l6 16 l2 -8 V150"/>`,
      label(x + 55, 112, name),
      // A tube from the box's air to the left arm of a U-tube of liquid.
      `<path d="M${x + 15} 90 V18 H${x + 40} V75 a15 15 0 0 0 30 0 V12"/>`,
      `<path d="M${x + 40} ${58 + h} V75 a15 15 0 0 0 30 0 V${58 - h}" stroke-width="5" stroke-opacity="0.4"/>`,
    ].join("");
  const body = [
    box(30, "A", 8),
    box(220, "B", outer ? 3 : 8),
    // A's left end to the cell; A's right end to B's left end; B's right end back round.
    `<path d="M60 150 V225 H170 M116 150 V170 H250 V150 M306 150 V170 H390 V225 H262"/>`,
    `<path d="M170 213 V237 M178 219 V231" stroke-width="2"/>`,
    `<path d="M178 225 H230 L258 213"/><circle cx="230" cy="225" r="2.5" fill="currentColor"/><circle cx="262" cy="225" r="2.5" fill="currentColor"/>`,
    label(246, 245, "S"),
    outer
      ? `<path d="M240 170 V192 H268 M298 192 H340 V170"/><rect x="268" y="186" width="30" height="12"/><circle cx="240" cy="170" r="2.5" fill="currentColor"/><circle cx="340" cy="170" r="2.5" fill="currentColor"/>`
      : "",
    outer ? label(283, 213, "5 Ω") : "",
  ];
  return svg(420, 255, body.join(""));
};

type Side = "left" | "right" | "equal";
const sideCategories: Record<Side, Category> = {
  left: {
    name: t("Box A, on the left", "左侧容器 A"),
    not: t("Work out $I^2Rt$ for each box and compare.", "分别算出两个容器的 $I^2Rt$ 再比较。"),
  },
  right: {
    name: t("Box B, on the right", "右侧容器 B"),
    not: t("Work out $I^2Rt$ for each box and compare.", "分别算出两个容器的 $I^2Rt$ 再比较。"),
  },
  equal: {
    name: t("They make the same heat", "两者产生的热量相同"),
    not: t("Work out $I^2Rt$ for each box: they are not equal.", "算一算两个容器的 $I^2Rt$：它们并不相等。"),
  },
};
type Wire = readonly [number, number, number];
const sideCases: readonly { readonly k: Side; readonly a: Wire; readonly b: Wire }[] = [
  { k: "left", a: [10, 0.5, 60], b: [5, 0.5, 60] },
  { k: "right", a: [5, 0.5, 60], b: [5, 1, 60] },
  { k: "equal", a: [5, 2, 60], b: [20, 1, 60] },
  { k: "left", a: [5, 1, 120], b: [10, 0.5, 120] },
  { k: "right", a: [10, 0.5, 60], b: [10, 0.5, 120] },
  { k: "equal", a: [10, 1, 30], b: [5, 1, 60] },
  { k: "left", a: [5, 2, 30], b: [10, 1, 30] },
  { k: "right", a: [20, 0.5, 60], b: [5, 2, 60] },
  { k: "equal", a: [10, 0.5, 120], b: [20, 0.5, 60] },
  { k: "left", a: [15, 1, 60], b: [5, 1, 60] },
  { k: "right", a: [5, 1, 60], b: [5, 1.5, 60] },
  { k: "equal", a: [8, 0.5, 100], b: [2, 1, 100] },
];
const heatOf = (w: Wire) => n(w[1]).mul(n(w[1])).mul(n(w[0])).mul(n(w[2]));
const wireText = (w: Wire): Text =>
  t(
    `a $${show(w[0])}\\ \\Omega$ wire carrying $${show(w[1])}\\ \\mathrm{A}$ for $${show(w[2])}\\ \\mathrm{s}$`,
    `$${show(w[0])}\\ \\Omega$ 的电阻丝通过 $${show(w[1])}\\ \\mathrm{A}$ 的电流 $${show(w[2])}\\ \\mathrm{s}$`,
  );

const whichBox: KnowledgePointDef = {
  id: "which-container-heats-more",
  title: t("Which box heats more", "哪个容器产生的热量多"),
  explanation: t(
    `By Joule's law the heat in each wire is $Q = I^2Rt$. To say which box heats more, work out $I^2Rt$ for each:
- the same current and time: the larger resistance wins;
- the same resistance and time: the larger current wins, and **twice the current** gives **four times** the heat;
- the same current and resistance: the longer time wins.
When two factors change at once, only the full product decides.

> **Watch out.** The current is **squared**: a box with half the resistance but twice the current makes **twice** the heat, not the same.`,
    `由焦耳定律，每根电阻丝产生的热量为 $Q = I^2Rt$。比较哪个容器产生的热量多，就分别算出 $I^2Rt$：
- 电流和时间相同：电阻大的多；
- 电阻和时间相同：电流大的多，电流是 **2 倍**，热量是 **4 倍**；
- 电流和电阻相同：时间长的多。
两个因素同时改变时，只能由整个乘积来判断。

> **注意。** 电流要**平方**：电阻是一半、电流是两倍的容器，产生的热量是**两倍**，而不是相同。`,
  ),
  generate(rng) {
    const c = rng.cycle(sideCases);
    const qa = heatOf(c.a);
    const qb = heatOf(c.b);
    const wa = wireText(c.a);
    const wb = wireText(c.b);
    const p = classify(
      rng,
      sideCategories,
      [
        {
          q: t(
            `In an experiment on the heat of a current, box A holds ${wa.en}, and box B holds ${wb.en}. Which box's wire makes more heat?`,
            `在探究电流热效应的实验中，容器 A 中${wa["zh-CN"]}，容器 B 中${wb["zh-CN"]}。哪个容器中的电阻丝产生的热量多？`,
          ),
          k: c.k,
          reason: t(
            `$Q_A = ${show(c.a[1])}^2 \\times ${show(c.a[0])} \\times ${show(c.a[2])} = ${show(qa)}\\ \\mathrm{J}$ and $Q_B = ${show(c.b[1])}^2 \\times ${show(c.b[0])} \\times ${show(c.b[2])} = ${show(qb)}\\ \\mathrm{J}$.`,
            `$Q_A = ${show(c.a[1])}^2 \\times ${show(c.a[0])} \\times ${show(c.a[2])} = ${show(qa)}\\ \\mathrm{J}$，$Q_B = ${show(c.b[1])}^2 \\times ${show(c.b[0])} \\times ${show(c.b[2])} = ${show(qb)}\\ \\mathrm{J}$。`,
          ),
        },
      ],
      t(
        "The product $I^2Rt$, worked out for each box, decides; the current counts twice.",
        "分别算出两个容器的 $I^2Rt$ 来判断，电流要平方。",
      ),
    );
    return {
      ...p,
      figure: fig(
        jouleBoxes(false),
        "Two sealed boxes of air, A and B, each with a resistance wire inside and a U-tube of liquid on top, joined to a cell and switch S.",
        "两个密闭容器 A、B，各装有一根电阻丝，上方各连着一个装有液体的 U 形管，接在电池和开关 S 组成的电路中。",
      ),
    };
  },
};

const jouleRatioCases: readonly { readonly RA: number; readonly RB: number; readonly Rp: number | null }[] = [
  { RA: 5, RB: 5, Rp: 5 },
  { RA: 10, RB: 5, Rp: null },
  { RA: 15, RB: 15, Rp: 5 },
  { RA: 5, RB: 10, Rp: null },
  { RA: 10, RB: 10, Rp: 10 },
  { RA: 9, RB: 4, Rp: 12 },
  { RA: 15, RB: 5, Rp: null },
  { RA: 10, RB: 5, Rp: 5 },
  { RA: 5, RB: 10, Rp: 10 },
  { RA: 20, RB: 5, Rp: null },
  { RA: 5, RB: 20, Rp: 20 },
  { RA: 9, RB: 8, Rp: 24 },
];

const heatRatio: KnowledgePointDef = {
  id: "ratio-of-heats-in-the-experiment",
  title: t("The ratio of the heats in the experiment", "实验中两容器热量之比"),
  explanation: t(
    `Box A's wire $R_A$ is in the main line and carries the whole current $I$. Box B's wire $R_B$ is in series with it, and may have a wire $R_p$ outside the box in parallel with it, which takes part of the current:
$$I_B = I\\,\\dfrac{R_p}{R_B + R_p}\\quad(\\text{or } I_B = I \\text{ with no } R_p).$$
In the same time, $\\dfrac{Q_A}{Q_B} = \\dfrac{I^2R_A}{I_B^2R_B}$. With $R_A = R_B = R_p = 5\\ \\Omega$: $I_B = \\dfrac{I}{2}$ and $\\dfrac{Q_A}{Q_B} = 4$.

> **Watch out.** Equal wires in equal parallel branches split the current in **half**, so the heat is a **quarter**, not a half.`,
    `容器 A 中的电阻丝 $R_A$ 在干路上，通过全部电流 $I$。容器 B 中的电阻丝 $R_B$ 与它串联，容器外可能还有一根电阻丝 $R_p$ 与 $R_B$ 并联，分去一部分电流：
$$I_B = I\\,\\dfrac{R_p}{R_B + R_p}\\quad(\\text{没有 } R_p \\text{ 时 } I_B = I)$$
相同时间内，$\\dfrac{Q_A}{Q_B} = \\dfrac{I^2R_A}{I_B^2R_B}$。$R_A = R_B = R_p = 5\\ \\Omega$ 时：$I_B = \\dfrac{I}{2}$，$\\dfrac{Q_A}{Q_B} = 4$。

> **注意。** 两条相同的支路把电流分成**一半**，热量变为**四分之一**，而不是一半。`,
  ),
  generate(rng) {
    const c = rng.cycle(jouleRatioCases);
    const RA = n(c.RA);
    const RB = n(c.RB);
    const frac = c.Rp === null ? n(1) : n(c.Rp).div(RB.add(n(c.Rp)));
    const ans = RA.div(frac.mul(frac).mul(RB));
    return {
      ...quantityProblem({
        prompt: t(
          `In an experiment on the heat of a current, box A holds a $${show(c.RA)}\\ \\Omega$ wire and box B a $${show(c.RB)}\\ \\Omega$ wire, joined in series${c.Rp === null ? "" : `; a $${show(c.Rp)}\\ \\Omega$ wire outside box B is joined in parallel with B's wire`}. After the same time, what is $\\dfrac{Q_A}{Q_B}$, the ratio of the heats in A and B?`,
          `在探究电流热效应的实验中，容器 A 中电阻丝为 $${show(c.RA)}\\ \\Omega$，容器 B 中为 $${show(c.RB)}\\ \\Omega$，两者串联${c.Rp === null ? "" : `；容器 B 外还有一根 $${show(c.Rp)}\\ \\Omega$ 的电阻丝与 B 中的电阻丝并联`}。通电相同时间后，A、B 中产生的热量之比 $\\dfrac{Q_A}{Q_B}$ 是多少？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          ...(c.Rp === null
            ? [
                {
                  value: RB.div(RA),
                  why: t(
                    "That is $Q_B : Q_A$; in series the larger resistance makes more heat.",
                    "这是 $Q_B : Q_A$；串联时电阻大的产生热量多。",
                  ),
                },
              ]
            : [{ value: RA.div(frac.mul(RB)), why: t("The current is squared in $Q = I^2Rt$.", "$Q = I^2Rt$ 中电流要平方。") }]),
          {
            value: n(1).div(frac),
            why: t("That is the ratio of the currents; the heat goes as $I^2R$.", "这是电流之比；热量与 $I^2R$ 成正比。"),
          },
        ],
        solution: withCheck(
          c.Rp === null
            ? t(
                `In series both wires carry the same current for the same time, so the heats are as the resistances: $\\dfrac{Q_A}{Q_B} = \\dfrac{R_A}{R_B} = \\dfrac{${show(c.RA)}}{${show(c.RB)}} = ${show(ans)}$.`,
                `串联时两电阻丝电流和通电时间都相同，热量之比等于电阻之比：$\\dfrac{Q_A}{Q_B} = \\dfrac{R_A}{R_B} = \\dfrac{${show(c.RA)}}{${show(c.RB)}} = ${show(ans)}$。`,
              )
            : t(
                `The outer wire takes part of the current: $I_B = I \\times \\dfrac{${show(c.Rp)}}{${show(c.RB)} + ${show(c.Rp)}} = ${show(frac)}I$.\n\nThen $\\dfrac{Q_A}{Q_B} = \\dfrac{I^2 \\times ${show(c.RA)}}{(${show(frac)}I)^2 \\times ${show(c.RB)}} = ${show(ans)}$.`,
                `容器外的电阻丝分去一部分电流：$I_B = I \\times \\dfrac{${show(c.Rp)}}{${show(c.RB)} + ${show(c.Rp)}} = ${show(frac)}I$。\n\n所以 $\\dfrac{Q_A}{Q_B} = \\dfrac{I^2 \\times ${show(c.RA)}}{(${show(frac)}I)^2 \\times ${show(c.RB)}} = ${show(ans)}$。`,
              ),
          t(
            `Take $I = 1\\ \\mathrm{A}$ for $1\\ \\mathrm{s}$: $Q_A = ${show(c.RA)}\\ \\mathrm{J}$ and $Q_B = ${show(frac.mul(frac).mul(RB))}\\ \\mathrm{J}$, whose ratio is $${show(ans)}$. ✓`,
            `取 $I = 1\\ \\mathrm{A}$、$t = 1\\ \\mathrm{s}$：$Q_A = ${show(c.RA)}\\ \\mathrm{J}$，$Q_B = ${show(frac.mul(frac).mul(RB))}\\ \\mathrm{J}$，比值为 $${show(ans)}$。✓`,
          ),
        ),
      }),
      figure: fig(
        jouleBoxes(c.Rp !== null),
        c.Rp === null
          ? "Two sealed boxes of air, A and B, with wires in series, each with a U-tube on top, joined to a cell and switch S."
          : "Two sealed boxes of air, A and B, with wires in series, each with a U-tube on top; an extra wire outside box B is joined in parallel with B's wire.",
        c.Rp === null
          ? "两个密闭容器 A、B，电阻丝串联，上方各连一个 U 形管，接在电池和开关 S 组成的电路中。"
          : "两个密闭容器 A、B，电阻丝串联，上方各连一个 U 形管；容器 B 外还有一根电阻丝与 B 中的电阻丝并联。",
      ),
    };
  },
};

export const joulesLawExperimentMiddle: TopicDef = {
  id: "joules-law-experiment-middle",
  title: t("The Experiment on the Heat of a Current", "探究电流的热效应"),
  summary: t(
    "Design the experiment on what the heat of a current depends on, tell which box heats more, and find the ratio of the heats.",
    "设计探究电流产生热量与哪些因素有关的实验，判断哪个容器产生的热量多，并求出热量之比。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["joules-law-middle"],
  encompasses: [],
  intro: t(
    `Joule's law, $Q = I^2Rt$, was found by experiment, and the classroom version shows how.

Two sealed boxes of air each hide a wire, and each box is joined to a U-tube of coloured liquid. As a wire heats its air, the air expands and pushes the liquid: the taller the difference in the tube, the more heat.

Put two different wires in series and they share a current: the larger resistance pushes its tube further. Put a third wire in parallel outside one box and that box's wire carries half the current: its tube moves only a quarter as far.`,
    `焦耳定律 $Q = I^2Rt$ 是由实验得出的，课堂上的实验可以说明它。

两个密闭容器中各有一根电阻丝，每个容器连着一个装有红色液体的 U 形管。电阻丝加热容器中的空气，空气膨胀推动液柱：液面高度差越大，产生的热量越多。

两根不同的电阻丝串联，电流相同，电阻大的那一侧液面差更大。在一个容器外再并联一根电阻丝，容器内电阻丝的电流只有一半，液面差只有四分之一。`,
  ),
  knowledgePoints: [jouleSetup, whichBox, heatRatio],
};

// Paying for electricity

const costCases: readonly { readonly P: number; readonly h: number; readonly d: number; readonly price: number }[] = [
  { P: 1000, h: 2, d: 30, price: 0.5 },
  { P: 100, h: 5, d: 30, price: 0.6 },
  { P: 1500, h: 1, d: 30, price: 0.5 },
  { P: 40, h: 10, d: 30, price: 0.5 },
  { P: 2000, h: 0.5, d: 30, price: 0.6 },
  { P: 800, h: 3, d: 30, price: 0.5 },
  { P: 60, h: 4, d: 30, price: 0.5 },
  { P: 1200, h: 0.5, d: 20, price: 0.5 },
  { P: 150, h: 8, d: 30, price: 0.6 },
  { P: 2200, h: 1, d: 30, price: 0.5 },
  { P: 25, h: 6, d: 30, price: 0.6 },
  { P: 900, h: 2, d: 30, price: 0.6 },
];

const costOfRunning: KnowledgePointDef = {
  id: "cost-of-running-appliances",
  title: t("The cost of running an appliance", "用电器的电费"),
  explanation: t(
    `Electricity is paid for by the kilowatt-hour. To find a bill:
1. the energy: $W = Pt$, with $P$ in **kW** and $t$ in **h**, over every day counted;
2. the cost: energy times the price of one kW·h.
A $1000\\ \\mathrm{W}$ heater used $2\\ \\mathrm{h}$ a day for $30$ days uses $1 \\times 2 \\times 30 = 60\\ \\mathrm{kW \\cdot h}$; at $0.5$ yuan per kW·h it costs $30$ yuan.

> **Watch out.** The power must be in **kilowatts**: $100\\ \\mathrm{W} = 0.1\\ \\mathrm{kW}$, not 100.`,
    `电费按千瓦时计算。求电费时：
1. 先求电能：$W = Pt$，$P$ 用 **kW**，$t$ 用 **h**，并算上所有天数；
2. 再求电费：电能乘每千瓦时的电价。
$1000\\ \\mathrm{W}$ 的电暖器每天用 $2\\ \\mathrm{h}$、用 $30$ 天，耗电 $1 \\times 2 \\times 30 = 60\\ \\mathrm{kW \\cdot h}$；电价 $0.5$ 元/(kW·h) 时，电费为 $30$ 元。

> **注意。** 功率要化成**千瓦**：$100\\ \\mathrm{W} = 0.1\\ \\mathrm{kW}$，不是 100。`,
  ),
  generate(rng) {
    const c = rng.cycle(costCases);
    const kW = n(c.P).div(n(1000));
    const W = kW.mul(n(c.h)).mul(n(c.d));
    const ans = W.mul(n(c.price));
    return quantityProblem({
      prompt: t(
        `An appliance of $${c.P}\\ \\mathrm{W}$ is used for $${show(c.h)}\\ \\mathrm{h}$ a day for $${c.d}$ days. Electricity costs $${show(c.price)}$ yuan per kW·h. How many yuan does it cost? (Give a number.)`,
        `一个功率为 $${c.P}\\ \\mathrm{W}$ 的用电器每天使用 $${show(c.h)}\\ \\mathrm{h}$，共用 $${c.d}$ 天。电价为 $${show(c.price)}$ 元/(kW·h)。电费是多少元？（填数字）`,
      ),
      answer: ans,
      unit: "",
      mistakes: [
        { value: ans.mul(n(1000)), why: t("Write the power in kilowatts before multiplying.", "功率要先化成千瓦。") },
        { value: ans.div(n(c.d)), why: t("That is the cost of one day; multiply by the days.", "这是一天的电费，还要乘天数。") },
      ],
      solution: withCheck(
        t(
          `Energy: $W = ${show(kW)}\\ \\mathrm{kW} \\times ${show(c.h)}\\ \\mathrm{h} \\times ${c.d} = ${qty(W, "kW·h")}$.\n\nCost: $${show(W)} \\times ${show(c.price)} = ${show(ans)}$ yuan.`,
          `电能：$W = ${show(kW)}\\ \\mathrm{kW} \\times ${show(c.h)}\\ \\mathrm{h} \\times ${c.d} = ${qty(W, "kW·h")}$。\n\n电费：$${show(W)} \\times ${show(c.price)} = ${show(ans)}$ 元。`,
        ),
        t(
          `One day costs $${show(kW.mul(n(c.h)))} \\times ${show(c.price)} = ${show(kW.mul(n(c.h)).mul(n(c.price)))}$ yuan, and $${c.d}$ days $${show(ans)}$ yuan. ✓`,
          `一天的电费为 $${show(kW.mul(n(c.h)))} \\times ${show(c.price)} = ${show(kW.mul(n(c.h)).mul(n(c.price)))}$ 元，$${c.d}$ 天为 $${show(ans)}$ 元。✓`,
        ),
      ),
    });
  },
};

const standbyCases: readonly { readonly P: number; readonly h: number; readonly d: number; readonly what: Text }[] = [
  { P: 5, h: 20, d: 30, what: t("a television", "一台电视机") },
  { P: 10, h: 20, d: 30, what: t("a set-top box", "一台机顶盒") },
  { P: 2, h: 20, d: 365, what: t("a phone charger left plugged in", "一个插着不拔的手机充电器") },
  { P: 8, h: 15, d: 30, what: t("a computer", "一台电脑") },
  { P: 4, h: 24, d: 30, what: t("a microwave oven's clock", "微波炉的时钟") },
  { P: 6, h: 20, d: 365, what: t("an air conditioner", "一台空调") },
  { P: 3, h: 22, d: 30, what: t("a printer", "一台打印机") },
  { P: 12, h: 18, d: 30, what: t("a sound system", "一套音响") },
  { P: 1, h: 24, d: 365, what: t("a charger", "一个充电器") },
  { P: 15, h: 20, d: 30, what: t("a games console", "一台游戏机") },
  { P: 2.5, h: 20, d: 30, what: t("a washing machine", "一台洗衣机") },
  { P: 20, h: 16, d: 30, what: t("an old television", "一台老式电视机") },
];

const standbyEnergy: KnowledgePointDef = {
  id: "standby-energy",
  title: t("Energy used on standby", "待机消耗的电能"),
  explanation: t(
    `An appliance left on standby still draws a small power, hour after hour. The energy is still $W = Pt$:
$$5\\ \\mathrm{W} \\times 20\\ \\mathrm{h/day} \\times 30\\ \\mathrm{days} = 0.005\\ \\mathrm{kW} \\times 600\\ \\mathrm{h} = 3\\ \\mathrm{kW \\cdot h}.$$
A few watts look like nothing, but over a year and many homes they add up: switching off at the socket saves it all.

> **Watch out.** $5\\ \\mathrm{W}$ is $0.005\\ \\mathrm{kW}$: move the decimal point three places.`,
    `用电器待机时仍然消耗一个很小的功率，日复一日。电能仍是 $W = Pt$：
$$5\\ \\mathrm{W} \\times 20\\ \\mathrm{h}/\\text{天} \\times 30\\ \\text{天} = 0.005\\ \\mathrm{kW} \\times 600\\ \\mathrm{h} = 3\\ \\mathrm{kW \\cdot h}$$
几瓦的功率看似微不足道，但一年下来、千家万户加起来就很可观：用完拔掉插头就能全部节省。

> **注意。** $5\\ \\mathrm{W}$ 是 $0.005\\ \\mathrm{kW}$：小数点要移三位。`,
  ),
  generate(rng) {
    const c = rng.cycle(standbyCases);
    const hours = n(c.h).mul(n(c.d));
    const ans = n(c.P).div(n(1000)).mul(hours);
    const span = c.d === 365 ? t("a year (365 days)", "一年（365 天）") : t(`${c.d} days`, `${c.d} 天`);
    return quantityProblem({
      prompt: t(
        `On standby, ${c.what.en} draws $${show(c.P)}\\ \\mathrm{W}$. It stands by for $${c.h}\\ \\mathrm{h}$ a day. How much energy does it use on standby in ${span.en}?`,
        `${c.what["zh-CN"]}待机功率为 $${show(c.P)}\\ \\mathrm{W}$，每天待机 $${c.h}\\ \\mathrm{h}$。${span["zh-CN"]}中它待机消耗多少电能？`,
      ),
      answer: ans,
      unit: "kW·h",
      mistakes: [
        { value: ans.mul(n(1000)), why: t("That is in watt-hours; divide by 1000 for kW·h.", "这是瓦时，除以 1000 才是千瓦时。") },
        { value: ans.div(n(c.d)), why: t("That is one day; multiply by the days.", "这是一天的电能，还要乘天数。") },
      ],
      solution: withCheck(
        t(
          `The time on standby: $${c.h} \\times ${c.d} = ${show(hours)}\\ \\mathrm{h}$. The power: $${show(c.P)}\\ \\mathrm{W} = ${show(n(c.P).div(n(1000)))}\\ \\mathrm{kW}$.\n\n$W = ${show(n(c.P).div(n(1000)))} \\times ${show(hours)} = ${qty(ans, "kW·h")}$.`,
          `待机时间：$${c.h} \\times ${c.d} = ${show(hours)}\\ \\mathrm{h}$。功率：$${show(c.P)}\\ \\mathrm{W} = ${show(n(c.P).div(n(1000)))}\\ \\mathrm{kW}$。\n\n$W = ${show(n(c.P).div(n(1000)))} \\times ${show(hours)} = ${qty(ans, "kW·h")}$。`,
        ),
        t(
          `In watt-hours: $${show(c.P)} \\times ${show(hours)} = ${show(ans.mul(n(1000)))}\\ \\mathrm{W \\cdot h}$, which is $${show(ans)}\\ \\mathrm{kW \\cdot h}$. ✓`,
          `用瓦时计算：$${show(c.P)} \\times ${show(hours)} = ${show(ans.mul(n(1000)))}\\ \\mathrm{W \\cdot h}$，即 $${show(ans)}\\ \\mathrm{kW \\cdot h}$。✓`,
        ),
      ),
    });
  },
};

const ledCases: readonly { readonly old: number; readonly led: number; readonly h: number }[] = [
  { old: 60, led: 8, h: 5 },
  { old: 40, led: 6, h: 4 },
  { old: 100, led: 15, h: 5 },
  { old: 25, led: 4, h: 6 },
  { old: 60, led: 10, h: 4 },
  { old: 75, led: 12, h: 5 },
  { old: 40, led: 5, h: 5 },
  { old: 100, led: 12, h: 4 },
  { old: 60, led: 9, h: 6 },
  { old: 25, led: 3, h: 8 },
  { old: 15, led: 3, h: 10 },
  { old: 60, led: 7, h: 5 },
];

const ledSaving: KnowledgePointDef = {
  id: "energy-saved-by-led",
  title: t("Energy saved by an LED lamp", "换用 LED 灯节约的电能"),
  explanation: t(
    `An LED lamp gives the same light as a filament lamp for a fraction of the power, because a filament lamp turns most of its energy into heat. Over the same time, the energy saved is the **difference** of the powers times the time:
$$\\Delta W = (P_{\\text{old}} - P_{LED})\\,t.$$
Replacing a $60\\ \\mathrm{W}$ lamp by an $8\\ \\mathrm{W}$ LED, used $5\\ \\mathrm{h}$ a day for $30$ days: $0.052\\ \\mathrm{kW} \\times 150\\ \\mathrm{h} = 7.8\\ \\mathrm{kW \\cdot h}$.

> **Watch out.** The saving is not the LED's energy: it is what the old lamp used **minus** what the LED uses.`,
    `LED 灯与白炽灯亮度相同时功率小得多，因为白炽灯把大部分电能转化成了内能。相同时间内节约的电能等于两者功率之**差**乘时间：
$$\\Delta W = (P_{\\text{旧}} - P_{LED})\\,t$$
用 $8\\ \\mathrm{W}$ 的 LED 灯换下 $60\\ \\mathrm{W}$ 的白炽灯，每天用 $5\\ \\mathrm{h}$、用 $30$ 天：$0.052\\ \\mathrm{kW} \\times 150\\ \\mathrm{h} = 7.8\\ \\mathrm{kW \\cdot h}$。

> **注意。** 节约的电能不是 LED 灯消耗的电能，而是白炽灯消耗的**减去** LED 灯消耗的。`,
  ),
  generate(rng) {
    const c = rng.cycle(ledCases);
    const hours = n(c.h * 30);
    const dP = n(c.old - c.led).div(n(1000));
    const ans = dP.mul(hours);
    return quantityProblem({
      prompt: t(
        `A $${c.old}\\ \\mathrm{W}$ filament lamp is replaced by an equally bright $${c.led}\\ \\mathrm{W}$ LED lamp. The lamp is on $${c.h}\\ \\mathrm{h}$ a day. How much energy is saved in 30 days?`,
        `用一盏亮度相当的 $${c.led}\\ \\mathrm{W}$ LED 灯换下 $${c.old}\\ \\mathrm{W}$ 的白炽灯，灯每天亮 $${c.h}\\ \\mathrm{h}$。30 天可节约多少电能？`,
      ),
      answer: ans,
      unit: "kW·h",
      mistakes: [
        {
          value: n(c.led).div(n(1000)).mul(hours),
          why: t("That is the LED's own energy, not the saving.", "这是 LED 灯自己消耗的电能，不是节约的电能。"),
        },
        {
          value: n(c.old).div(n(1000)).mul(hours),
          why: t("That is the old lamp's energy; take away what the LED still uses.", "这是白炽灯消耗的电能，还要减去 LED 灯消耗的。"),
        },
      ],
      solution: withCheck(
        t(
          `The time: $${c.h} \\times 30 = ${show(hours)}\\ \\mathrm{h}$. The power saved: $${c.old} - ${c.led} = ${c.old - c.led}\\ \\mathrm{W} = ${show(dP)}\\ \\mathrm{kW}$.\n\n$\\Delta W = ${show(dP)} \\times ${show(hours)} = ${qty(ans, "kW·h")}$.`,
          `时间：$${c.h} \\times 30 = ${show(hours)}\\ \\mathrm{h}$。节约的功率：$${c.old} - ${c.led} = ${c.old - c.led}\\ \\mathrm{W} = ${show(dP)}\\ \\mathrm{kW}$。\n\n$\\Delta W = ${show(dP)} \\times ${show(hours)} = ${qty(ans, "kW·h")}$。`,
        ),
        t(
          `Old lamp: $${show(n(c.old).div(n(1000)).mul(hours))}\\ \\mathrm{kW \\cdot h}$; LED: $${show(n(c.led).div(n(1000)).mul(hours))}\\ \\mathrm{kW \\cdot h}$; the difference is $${show(ans)}$. ✓`,
          `白炽灯：$${show(n(c.old).div(n(1000)).mul(hours))}\\ \\mathrm{kW \\cdot h}$；LED 灯：$${show(n(c.led).div(n(1000)).mul(hours))}\\ \\mathrm{kW \\cdot h}$；差为 $${show(ans)}$。✓`,
        ),
      ),
    });
  },
};

export const electricityCostsMiddle: TopicDef = {
  id: "electricity-costs-middle",
  title: t("Paying for and Saving Electricity", "电费与节约用电"),
  summary: t(
    "Work out the cost of running an appliance, the energy lost on standby, and the energy saved by an LED lamp.",
    "计算用电器的电费、待机消耗的电能，以及换用 LED 灯节约的电能。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-power-middle"],
  encompasses: [],
  intro: t(
    `The meter at home counts kilowatt-hours, and every kilowatt-hour has a price. Power times time, in kilowatts and hours, turns any appliance into a bill.

The same sum shows where electricity can be saved. A television on standby draws only a few watts, but it draws them twenty hours a day, every day. A filament lamp turns most of its power into heat; an LED gives the same light for an eighth of it.`,
    `家里的电能表计量的是千瓦时，每千瓦时都有电价。功率乘时间（用千瓦和小时），就能把任何用电器换算成电费。

同样的计算也能说明怎样节约用电。电视机待机只消耗几瓦，却一天二十个小时、天天如此。白炽灯把大部分电能变成了热；LED 灯发出同样的光，只要它的几分之一。`,
  ),
  knowledgePoints: [costOfRunning, standbyEnergy, ledSaving],
};

// Faults in home circuits

/** homeCircuit draws a live and a neutral line, a lamp with its switch on the live side, and a two-hole socket, with points a to f. */
const homeCircuit = () => {
  const body = [
    `<path d="M30 40 H440 M30 200 H440"/>`,
    label(18, 44, "L"),
    label(18, 204, "N"),
    // The lamp branch: live, switch, lamp, neutral.
    `<path d="M140 40 V62 M140 62 l14 -22 M140 88 V122 M140 158 V200"/>`,
    `<circle cx="140" cy="88" r="2.5" fill="currentColor"/><circle cx="140" cy="62" r="2.5" fill="currentColor"/>`,
    `<circle cx="140" cy="140" r="18"/><path d="M127 127 L153 153 M153 127 L127 153"/>`,
    label(166, 66, "S", "start"),
    // The socket: left hole to neutral, right hole to live.
    `<rect x="270" y="110" width="70" height="40" rx="6"/>`,
    `<circle cx="290" cy="130" r="4"/><circle cx="320" cy="130" r="4"/>`,
    `<path d="M290 134 V200 M320 126 V40"/>`,
    // The points.
    ...[
      [140, 40, "a", -6],
      [140, 105, "b", 0],
      [140, 180, "c", 0],
      [290, 165, "d", 0],
      [320, 85, "e", 0],
      [400, 40, "f", -6],
    ].map(([x, y, s, dy]) =>
      [
        `<circle cx="${x}" cy="${y}" r="2.5" fill="currentColor"/>`,
        label((x as number) + 9, (y as number) + 4 + (dy as number), s as string, "start"),
      ].join(""),
    ),
    `<circle cx="140" cy="40" r="2.5" fill="currentColor"/><circle cx="320" cy="40" r="2.5" fill="currentColor"/><circle cx="140" cy="200" r="2.5" fill="currentColor"/><circle cx="290" cy="200" r="2.5" fill="currentColor"/>`,
  ];
  return svg(460, 220, body.join(""));
};
const homeFig = () =>
  fig(
    homeCircuit(),
    "A home circuit: live line L and neutral line N. A lamp's switch S is joined to the live line at a; b is between the switch and the lamp, c between the lamp and the neutral line. A two-hole socket has its left hole d joined to the neutral and its right hole e to the live line; f is on the live line.",
    "家庭电路：火线 L 和零线 N。灯的开关 S 在 a 点接火线；b 在开关和灯之间，c 在灯和零线之间。两孔插座左孔 d 接零线，右孔 e 接火线；f 在火线上。",
  );

type Glow = "glows" | "dark";
const glowCategories: Record<Glow, Category> = {
  glows: {
    name: t("The test pen glows", "试电笔氖管发光"),
    not: t(
      "Trace the point back: is it joined to the live line without a load in between?",
      "顺着导线往回找：这一点是否不经用电器连到了火线上？",
    ),
  },
  dark: {
    name: t("The test pen does not glow", "试电笔氖管不发光"),
    not: t("Trace the point back: it is joined to the live line.", "顺着导线往回找：这一点连在火线上。"),
  },
};
const glowCases: readonly Case<Glow>[] = [
  { q: t("At point a, with S closed", "S 闭合时，测 a 点"), k: "glows", reason: t("a is on the live line itself.", "a 点就在火线上。") },
  {
    q: t("At point c, with S closed and the lamp lit", "S 闭合、灯亮时，测 c 点"),
    k: "dark",
    reason: t(
      "c is joined straight to the neutral line, which is at the earth's potential.",
      "c 点直接连在零线上，零线与大地之间没有电压。",
    ),
  },
  {
    q: t("At point e, the right hole of the socket", "测插座右孔 e"),
    k: "glows",
    reason: t("The right hole is joined to the live line.", "插座右孔接火线。"),
  },
  {
    q: t("At point d, the left hole of the socket", "测插座左孔 d"),
    k: "dark",
    reason: t("The left hole is joined to the neutral line.", "插座左孔接零线。"),
  },
  {
    q: t("At point b, with S closed", "S 闭合时，测 b 点"),
    k: "glows",
    reason: t("The closed switch joins b to the live line.", "闭合的开关把 b 点与火线连通。"),
  },
  {
    q: t("At point b, with S open", "S 断开时，测 b 点"),
    k: "dark",
    reason: t(
      "The open switch cuts b off from the live line; through the cold lamp it is joined only to the neutral.",
      "断开的开关把 b 点与火线断开；它只通过灯丝连在零线上。",
    ),
  },
  { q: t("At point f, on the live line", "测火线上的 f 点"), k: "glows", reason: t("f is on the live line.", "f 点在火线上。") },
  {
    q: t("On the neutral line, at the end of the lamp's branch", "测灯所在支路末端的零线"),
    k: "dark",
    reason: t("The neutral line is at the earth's potential.", "零线与大地之间没有电压。"),
  },
  {
    q: t("At point a, with S open", "S 断开时，测 a 点"),
    k: "glows",
    reason: t("a lies before the switch, on the live line, whatever the switch does.", "a 点在开关之前的火线上，与开关是否闭合无关。"),
  },
  {
    q: t("At point c, with S open", "S 断开时，测 c 点"),
    k: "dark",
    reason: t(
      "c is joined to the neutral line, and the open switch keeps the live line away.",
      "c 点连在零线上，开关断开，火线也连不过来。",
    ),
  },
  {
    q: t("At point e, with S open and the lamp off", "S 断开、灯灭时，测 e 点"),
    k: "glows",
    reason: t("The socket is joined to the live line directly, not through the lamp's switch.", "插座直接接在火线上，不经过灯的开关。"),
  },
  {
    q: t("At point d, with S closed and the lamp lit", "S 闭合、灯亮时，测 d 点"),
    k: "dark",
    reason: t("d, the left hole, is on the neutral line.", "d 点（插座左孔）在零线上。"),
  },
];

const whereThePenGlows = sortKP(
  "where-a-test-pen-glows",
  t("Where a test pen glows", "试电笔在哪里发光"),
  t(
    `A test pen glows when its tip touches a point joined to the **live** line with nothing in between, because a tiny current then flows through the pen and your hand to the earth. In a correctly wired home:
- the live line, the right hole of a socket, and the live side of a lamp's switch make it **glow**;
- the neutral line, the left hole, and the neutral side of a lamp **do not**;
- the wire between a switch and its lamp glows only when the switch is **closed**.

> **Watch out.** A switch belongs on the live line, so that a lamp switched off has no live wire left on it.`,
    `试电笔的笔尖接触到不经用电器就与**火线**相连的点时，就会发光，因为这时有微弱的电流经试电笔和人体流入大地。在连接正确的家庭电路中：
- 火线、插座右孔、灯开关靠火线的一侧使氖管**发光**；
- 零线、插座左孔、灯靠零线的一侧**不发光**；
- 开关与灯之间的导线只在开关**闭合**时才使氖管发光。

> **注意。** 开关要接在火线上，这样关灯后灯上就不再带电。`,
  ),
  glowCategories,
  glowCases,
  t(
    "Trace each point back to the live line: only a path with no lamp in between lights the pen.",
    "顺着导线把每个点追到火线：中间不经过灯的，氖管才发光。",
  ),
  homeFig(),
);

type HomeFault = "neutral" | "filament" | "live";
const homeFaultCategories: Record<HomeFault, Category> = {
  neutral: {
    name: t("The main neutral line is broken", "进户零线断了"),
    not: t(
      "A broken neutral leaves every point, even on the neutral side, joined to the live line through the loads, so the pen glows everywhere.",
      "零线断了，所有的点（包括零线一侧）都通过用电器连到火线，试电笔处处发光。",
    ),
  },
  filament: {
    name: t("The lamp's filament is broken", "灯丝断了"),
    not: t(
      "A broken filament affects only the lamp: the socket still works, and c, below the lamp, does not glow.",
      "灯丝断只影响这盏灯：插座照常可用，灯下方的 c 点不发光。",
    ),
  },
  live: {
    name: t("The main live line is broken", "进户火线断了"),
    not: t("A broken live line leaves nothing live: the pen glows nowhere.", "火线断了，哪里都不带电：试电笔处处不发光。"),
  },
};
const homeFaultCases: readonly Case<HomeFault>[] = [
  {
    q: t("With S closed the lamp is out. The pen glows at a, b and c.", "S 闭合，灯不亮。用试电笔测 a、b、c 三点，氖管都发光。"),
    k: "neutral",
    reason: t(
      "c should be dark; it glows because, with the neutral broken, it is joined to the live line through the lamp.",
      "c 点本不该发光；零线断后它通过灯丝连到了火线上，所以发光。",
    ),
  },
  {
    q: t("With S closed the lamp is out. The pen glows at a and b, but not at c.", "S 闭合，灯不亮。测 a、b 两点氖管发光，测 c 点不发光。"),
    k: "filament",
    reason: t(
      "The live line reaches b, above the lamp, but not c, below it: the break is in the lamp.",
      "火线一直连到灯上方的 b 点，却连不到灯下方的 c 点：断点在灯里。",
    ),
  },
  {
    q: t("With S closed the lamp is out. The pen does not glow at a, nor at e.", "S 闭合，灯不亮。测 a 点和 e 点，氖管都不发光。"),
    k: "live",
    reason: t(
      "a and e are on the live line and should glow; nothing does, so the live line itself is broken.",
      "a、e 都在火线上本应发光，却都不发光，说明火线断了。",
    ),
  },
  {
    q: t(
      "The lamp goes out and a kettle in the socket stops. The pen glows at both d and e.",
      "灯熄灭，插在插座上的电水壶也不工作了。用试电笔测插座两孔 d、e，氖管都发光。",
    ),
    k: "neutral",
    reason: t(
      "The left hole should be dark; it glows because the kettle joins it to the live line once the neutral is broken.",
      "左孔本不该发光；零线断后电水壶把它与火线连通，所以发光。",
    ),
  },
  {
    q: t(
      "The lamp will not light, but a kettle in the socket works. The pen glows at b and not at c.",
      "灯不亮，但插在插座上的电水壶能工作。测 b 点氖管发光，测 c 点不发光。",
    ),
    k: "filament",
    reason: t(
      "The rest of the home works, so both main lines are whole; the break is between b and c, in the lamp.",
      "家中其他部分正常，进户的两根线都是好的；断点在 b、c 之间，即灯丝。",
    ),
  },
  {
    q: t(
      "Everything in the home stops. The pen does not glow at f, nor at the right hole e.",
      "家中所有用电器都停止工作。测 f 点和插座右孔 e，氖管都不发光。",
    ),
    k: "live",
    reason: t("No point on the live line glows, so the live line is broken where it enters.", "火线上的点都不发光，说明进户火线断了。"),
  },
  {
    q: t(
      "Everything stops, yet the pen glows at c, below the lamp, with S closed.",
      "所有用电器都停止工作，可是 S 闭合时测灯下方的 c 点，氖管发光。",
    ),
    k: "neutral",
    reason: t(
      "c is on the neutral side; it glows only if the neutral is cut off and the lamp joins c to the live line.",
      "c 点在零线一侧，只有零线断了、灯丝把 c 与火线连通时才会发光。",
    ),
  },
  {
    q: t(
      "Only this lamp is out; the pen glows at b when S is closed, and not at c.",
      "只有这盏灯不亮；S 闭合时测 b 点氖管发光，测 c 点不发光。",
    ),
    k: "filament",
    reason: t(
      "Only one lamp fails and the live line stops at the lamp: its filament is broken.",
      "只有这盏灯坏了，火线只通到灯上方：灯丝断了。",
    ),
  },
  {
    q: t(
      "With S closed the lamp is out, and the pen glows nowhere: not at a, b, c, d, e or f.",
      "S 闭合，灯不亮。测 a、b、c、d、e、f 各点，氖管都不发光。",
    ),
    k: "live",
    reason: t("Nothing is live anywhere: the live line is broken.", "处处都不带电：火线断了。"),
  },
  {
    q: t(
      "All the lamps in the home go out together, and the pen glows on the neutral line of every room.",
      "家里的灯同时熄灭，用试电笔测各房间的零线，氖管都发光。",
    ),
    k: "neutral",
    reason: t(
      "A neutral that glows everywhere has been cut off from the supply: the main neutral is broken.",
      "各处的零线都使氖管发光，说明零线与电源断开了：进户零线断了。",
    ),
  },
  {
    q: t(
      "A new lamp is fitted and the old one, tested, shows the pen glowing on one terminal but not the other with S closed.",
      "换上新灯后一切正常；把旧灯装回，S 闭合时测灯的两个接线柱，一个发光、一个不发光。",
    ),
    k: "filament",
    reason: t(
      "A new lamp fixes it, and the old one passes the live line to only one terminal: its filament is broken.",
      "换新灯就好了，旧灯只有一端带电：灯丝断了。",
    ),
  },
  {
    q: t("The socket's right hole e no longer makes the pen glow, and the lamp will not light.", "插座右孔 e 不再使氖管发光，灯也不亮。"),
    k: "live",
    reason: t("The right hole is on the live line; if it is dark, the live line is broken.", "右孔接在火线上，它不发光说明火线断了。"),
  },
];

const faultsWithAPen = sortKP(
  "faults-found-with-a-test-pen",
  t("Faults found with a test pen", "用试电笔查找家庭电路故障"),
  t(
    `When a lamp will not light, a test pen tells three common faults apart:
- **the main neutral is broken**: every load still joins the neutral side to the live line, so the pen glows **everywhere**, even on the neutral and the left hole of a socket;
- **the lamp's filament is broken**: the pen glows on the live side of the lamp but **not** on its neutral side, and other appliances still work;
- **the main live line is broken**: nothing is live and the pen glows **nowhere**.

> **Watch out.** A pen glowing on the neutral is not a sign of health: it means the neutral has been cut off from the supply.`,
    `灯不亮时，用试电笔可以分辨三种常见故障：
- **进户零线断了**：各用电器把零线一侧都连到了火线上，试电笔**处处发光**，连零线和插座左孔也发光；
- **灯丝断了**：灯靠火线的一侧发光、靠零线的一侧**不发光**，其他用电器照常工作；
- **进户火线断了**：处处不带电，试电笔**处处不发光**。

> **注意。** 试电笔测零线也发光并不正常：说明零线已经和电源断开了。`,
  ),
  homeFaultCategories,
  homeFaultCases,
  t(
    "A pen glowing where it should be dark means a broken neutral; dark where it should glow means a broken live line.",
    "不该发光处发光，是零线断了；该发光处不发光，是火线断了。",
  ),
  homeFig(),
);

type Blow = "plug" | "appliance" | "overload";
const blowCategories: Record<Blow, Category> = {
  plug: {
    name: t("A short circuit in the plug", "插头处短路"),
    not: t(
      "A short in the plug would blow the fuse the moment it is pushed in, before anything is switched on.",
      "插头短路时，插头一插入插座保险丝就会熔断，用电器还没开。",
    ),
  },
  appliance: {
    name: t("A short circuit in the appliance", "用电器内部短路"),
    not: t(
      "A short inside the appliance blows the fuse when the appliance's own switch is turned on.",
      "用电器内部短路时，在闭合用电器自身开关时保险丝才熔断。",
    ),
  },
  overload: {
    name: t("Too much total power (overload)", "用电器总功率过大"),
    not: t(
      "An overload comes from adding power to a circuit already carrying a lot, not from one small appliance.",
      "过载是在已有许多用电器工作时再增加功率造成的，而不是一个小功率用电器。",
    ),
  },
};
const blowCases: readonly Case<Blow>[] = [
  {
    q: t(
      "A desk lamp's plug is pushed into a socket, with the lamp's switch still off, and at once the fuse blows.",
      "台灯的开关断开，把它的插头插入插座，保险丝立刻熔断了。",
    ),
    k: "plug",
    reason: t(
      "Nothing is switched on, so the short must be before the switch: in the plug.",
      "用电器还没打开，短路只能在开关之前，即插头处。",
    ),
  },
  {
    q: t(
      "A desk lamp of $20\\ \\mathrm{W}$ is plugged in safely, but when its switch is turned on the fuse blows.",
      "把 $20\\ \\mathrm{W}$ 的台灯插头插入插座后一切正常，闭合台灯开关时保险丝熔断了。",
    ),
    k: "appliance",
    reason: t(
      "Twenty watts cannot overload a home; the fuse blew when the lamp's own circuit was closed, so the lamp is shorted.",
      "20 W 不会使家庭电路过载；闭合台灯开关时才熔断，说明台灯内部短路。",
    ),
  },
  {
    q: t(
      "An air conditioner, an oven and a water heater are running when a $2000\\ \\mathrm{W}$ kettle is switched on, and the fuse blows.",
      "空调、电烤箱、电热水器正在工作，再打开一个 $2000\\ \\mathrm{W}$ 的电水壶，保险丝熔断了。",
    ),
    k: "overload",
    reason: t(
      "Many high-power appliances at once draw a total current larger than the fuse allows: an overload.",
      "多个大功率用电器同时工作，总电流超过了保险丝允许的值：总功率过大。",
    ),
  },
  {
    q: t(
      "The moment a phone charger is pushed into a socket, the fuse blows; the charger was never switched on.",
      "手机充电器刚插入插座，保险丝就熔断了，充电器还没有开始工作。",
    ),
    k: "plug",
    reason: t("The fuse blew on plugging in alone: the short is in the plug.", "仅仅插入插座就熔断，短路在插头处。"),
  },
  {
    q: t(
      "A fan is plugged in without trouble; when its switch is turned on, the lights dim and the fuse blows.",
      "电风扇插入插座后正常，闭合风扇开关时，灯光一暗，保险丝熔断了。",
    ),
    k: "appliance",
    reason: t(
      "Plugging in was safe; switching the fan on blew the fuse: the fault is inside the fan.",
      "插入时正常，打开风扇时熔断：故障在风扇内部。",
    ),
  },
  {
    q: t(
      "In winter, several electric heaters are added to the same circuit one by one; when the fourth comes on, the fuse blows.",
      "冬天，在同一电路中一台台加接电暖器，打开第四台时保险丝熔断了。",
    ),
    k: "overload",
    reason: t(
      "Each heater adds current until the total exceeds the fuse's rating: an overload.",
      "每加一台电流都增大，直到总电流超过保险丝的额定值：总功率过大。",
    ),
  },
  {
    q: t(
      "A table lamp's plug has worn insulation so that its two pins' wires touch. It is plugged in with its switch off.",
      "台灯插头内两根导线的绝缘皮磨破而相碰，在台灯开关断开时把插头插入插座。",
    ),
    k: "plug",
    reason: t(
      "The two wires touching in the plug join live to neutral directly: a short in the plug.",
      "插头内两根导线相碰，火线与零线直接相连：插头处短路。",
    ),
  },
  {
    q: t(
      "A $15\\ \\mathrm{W}$ night light, already plugged in, blows the fuse when it is switched on; the rest of the home was using little power.",
      "一个已插好的 $15\\ \\mathrm{W}$ 小夜灯，一闭合开关保险丝就熔断了，而家里其他用电器用电很少。",
    ),
    k: "appliance",
    reason: t(
      "A small load on a lightly used circuit cannot overload it; the short is inside the night light.",
      "很小的用电器在用电很少的电路中不会过载，短路在小夜灯内部。",
    ),
  },
  {
    q: t(
      "An induction cooker, a microwave and an electric oven are switched on together on one old circuit, and its fuse blows.",
      "在一条旧线路上同时打开电磁炉、微波炉和电烤箱，保险丝熔断了。",
    ),
    k: "overload",
    reason: t("Three high-power appliances together draw too large a total current.", "三个大功率用电器同时工作，总电流过大。"),
  },
  {
    q: t(
      "A hair dryer, switched off, blows the fuse as soon as its plug enters the socket.",
      "电吹风的开关断开，插头刚插入插座保险丝就熔断了。",
    ),
    k: "plug",
    reason: t("The dryer itself was not on; the short is in its plug.", "电吹风本身没有工作，短路在插头处。"),
  },
  {
    q: t(
      "A small radio is plugged in and works; then its case is dropped, and next time its switch is turned on the fuse blows.",
      "一台小收音机插好后原本正常；它摔了一下之后，再闭合开关时保险丝熔断了。",
    ),
    k: "appliance",
    reason: t(
      "The fuse blows only when the radio's own circuit is switched on: the fall shorted something inside it.",
      "闭合收音机自身的开关时才熔断：摔落使它内部短路了。",
    ),
  },
  {
    q: t(
      "At a party, a coffee maker, two heaters and an urn are all plugged into one power strip, and the fuse blows.",
      "聚会时，咖啡机、两台电暖器和一个电热水桶都插在同一个插线板上，保险丝熔断了。",
    ),
    k: "overload",
    reason: t(
      "Many high-power appliances on one strip: their total power is too large.",
      "许多大功率用电器接在同一个插线板上：总功率过大。",
    ),
  },
];

const whenTheFuseBlows = sortKP(
  "when-the-fuse-blows",
  t("Why the fuse blew", "保险丝熔断的原因"),
  t(
    `A fuse blows when the current is too large, for one of two reasons: a **short circuit** or **too much total power**. When it blows tells which:
- the moment a plug is pushed in, with the appliance switched off: a short **in the plug**;
- only when a low-power appliance's own switch is turned on: a short **inside the appliance**;
- when another high-power appliance is added to many already running: an **overload**.

> **Watch out.** A small appliance cannot overload a home circuit: if switching it on blows the fuse, the fault is a short.`,
    `保险丝熔断是因为电流过大，原因有两种：**短路**或**用电器总功率过大**。由熔断的时机可以判断：
- 用电器开关断开，插头一插入插座就熔断：**插头处短路**；
- 闭合小功率用电器自身的开关时才熔断：**用电器内部短路**；
- 已有许多用电器工作时再接入大功率用电器而熔断：**总功率过大**。

> **注意。** 小功率用电器不会使家庭电路过载：一打开它保险丝就熔断，故障一定是短路。`,
  ),
  blowCategories,
  blowCases,
  t(
    "Ask when it blew: on plugging in, on switching on a small load, or on adding power to a busy circuit.",
    "看熔断的时机：插入插头时、闭合小功率用电器开关时，还是在用电多时再加大功率用电器时。",
  ),
);

export const householdFaultsMiddle: TopicDef = {
  id: "household-faults-middle",
  title: t("Faults in Home Circuits", "家庭电路的故障"),
  summary: t(
    "Say where a test pen glows in a home circuit, find a broken live line, neutral line or filament with it, and tell why a fuse blew.",
    "判断试电笔在家庭电路各处是否发光，用它查找火线、零线或灯丝的断路，并判断保险丝熔断的原因。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["household-electricity-middle"],
  encompasses: [],
  intro: t(
    `When the lights go out at home, an electrician reaches first for a test pen. Its little lamp glows wherever a point is joined to the live line, and stays dark on the neutral.

Knowing where it should glow, one can read where it does. A pen dark on the live line means the live line is broken. A pen glowing on the neutral side of every lamp means the neutral has been cut off, so that the loads join everything to the live line.

A blown fuse says something too: a short circuit if it blew as a plug went in or a small appliance came on, an overload if one appliance too many was added.`,
    `家里停电时，电工首先拿起试电笔。凡是与火线相连的点，它的氖管就发光；在零线上，它不发光。

知道了哪里该发光，就能从哪里实际发光看出故障。火线上不发光，说明火线断了；每盏灯的零线一侧都发光，说明零线断了，用电器把各处都连到了火线上。

保险丝熔断也能说明问题：插头插入或小功率用电器打开时熔断，是短路；多加了一个用电器才熔断，是过载。`,
  ),
  knowledgePoints: [whereThePenGlows, faultsWithAPen, whenTheFuseBlows],
};

// The strength of an electromagnet

const clipBank: readonly Situation[] = [
  {
    q: t(
      "In the experiment on what an electromagnet's strength depends on, how is the strength shown?",
      "探究电磁铁磁性强弱与哪些因素有关时，用什么显示磁性的强弱？",
    ),
    a: t("By the number of paper clips (or pins) it picks up", "用它吸引大头针（或回形针）的数目"),
    wrong: [
      {
        text: t("By the reading of the ammeter", "用电流表的示数"),
        why: t("The ammeter shows the current, one of the causes, not the strength.", "电流表显示的是电流，是原因之一，不是磁性强弱。"),
      },
      {
        text: t("By the number of turns of the coil", "用线圈的匝数"),
        why: t("The turns are a cause being studied, not the result.", "匝数是要研究的因素，不是结果。"),
      },
    ],
    reason: t(
      "The stronger the electromagnet, the **more clips** it holds: the strength is read through the clips, the method of conversion.",
      "电磁铁磁性越强，吸引的**大头针越多**：用大头针数目反映磁性强弱，这是转换法。",
    ),
  },
  {
    q: t(
      "To compare coils of 50 and 100 turns, why are the two electromagnets joined in series?",
      "比较 50 匝和 100 匝的电磁铁时，为什么把两个电磁铁串联？",
    ),
    a: t("So that the same current flows through both", "使通过它们的电流相同"),
    wrong: [
      {
        text: t("So that their voltages are equal", "使它们两端电压相同"),
        why: t(
          "Equal voltages are what parallel gives, and voltage is not the factor studied.",
          "电压相同是并联的特点，而且电压不是研究的因素。",
        ),
      },
      {
        text: t("So that they pick up the same number of clips", "使它们吸引的大头针一样多"),
        why: t("The clips are what is compared; they are not made equal.", "大头针数目是要比较的，不能让它相同。"),
      },
    ],
    reason: t(
      "By controlling variables, only the **turns** differ; series keeps the **current** the same.",
      "控制变量，只让**匝数**不同；串联保证**电流**相同。",
    ),
  },
  {
    q: t("How is the current through one electromagnet changed during the experiment?", "实验中怎样改变通过同一个电磁铁的电流？"),
    a: t("By moving the slider of a rheostat in series with it", "移动与它串联的滑动变阻器的滑片"),
    wrong: [
      {
        text: t("By winding more turns on it", "多绕几匝线圈"),
        why: t("That changes the turns, not only the current.", "这改变的是匝数。"),
      },
      {
        text: t("By taking out its iron core", "抽出铁芯"),
        why: t("That changes the core, not the current.", "这改变的是铁芯，不是电流。"),
      },
    ],
    reason: t(
      "A **rheostat** changes the current while the coil and core stay the same.",
      "用**滑动变阻器**改变电流，线圈和铁芯保持不变。",
    ),
  },
  {
    q: t("Why is the core of an electromagnet made of soft iron rather than steel?", "电磁铁的铁芯为什么用软铁而不用钢？"),
    a: t("Soft iron loses its magnetism as soon as the current stops", "软铁在断电后磁性立即消失"),
    wrong: [
      {
        text: t("Soft iron conducts electricity better", "软铁导电性更好"),
        why: t("No current flows in the core; it only becomes magnetised.", "铁芯中不通电流，它只是被磁化。"),
      },
      {
        text: t("Soft iron keeps its magnetism for a long time", "软铁能长期保持磁性"),
        why: t("That is steel; an electromagnet must switch off.", "长期保持磁性的是钢；电磁铁需要能断电消磁。"),
      },
    ],
    reason: t(
      "An electromagnet must be **switched off**: soft iron is magnetised easily and loses its magnetism when the current stops.",
      "电磁铁要能**断电消磁**：软铁容易磁化，断电后磁性就消失。",
    ),
  },
  {
    q: t(
      "When the switch is opened, the paper clips fall off the electromagnet. What does this show?",
      "断开开关后，大头针从电磁铁上掉了下来。这说明什么？",
    ),
    a: t("An electromagnet's magnetism can be switched on and off by the current", "电磁铁磁性的有无可以由通断电控制"),
    wrong: [
      {
        text: t("The clips were not made of iron", "大头针不是铁做的"),
        why: t("They were held while the current flowed, so they are iron.", "通电时它们被吸住，说明是铁做的。"),
      },
      {
        text: t("The magnetism grows with the current", "磁性随电流增大而增强"),
        why: t("That is a different finding, about how strong, not whether.", "这是另一个结论，说的是强弱，不是有无。"),
      },
    ],
    reason: t(
      "With current it holds the clips; without, it lets them go: its magnetism is **controlled by the current**.",
      "通电时吸住大头针，断电时放开：磁性的有无**由通断电控制**。",
    ),
  },
  {
    q: t(
      "The current through an electromagnet is reversed. How does the number of clips it picks up change?",
      "把通过电磁铁的电流方向反过来，它吸引大头针的数目怎样变化？",
    ),
    a: t("It stays the same; only the poles swap", "不变，只是磁极对调"),
    wrong: [
      {
        text: t("It becomes zero", "变为零"),
        why: t("A reversed current magnetises the core just as strongly.", "电流反向，铁芯同样被磁化。"),
      },
      { text: t("It increases", "增加"), why: t("Direction does not change strength.", "方向不影响强弱。") },
    ],
    reason: t(
      "The **direction** of the current sets the **poles**, not the strength; iron clips are drawn to either pole.",
      "电流**方向**决定**磁极**，不决定强弱；铁质大头针两极都能吸引。",
    ),
  },
  {
    q: t(
      "In the series comparison, the coil of 100 turns picks up more clips than the coil of 50. What is the conclusion?",
      "串联比较时，100 匝的电磁铁比 50 匝的吸引大头针多。可以得出什么结论？",
    ),
    a: t("With the same current, more turns make a stronger electromagnet", "电流相同时，线圈匝数越多，电磁铁磁性越强"),
    wrong: [
      {
        text: t("More turns make a stronger electromagnet", "匝数越多，磁性越强"),
        why: t("The condition, the same current, must be stated.", "必须说明“电流相同”这一条件。"),
      },
      {
        text: t("A larger current makes a stronger electromagnet", "电流越大，磁性越强"),
        why: t("The current was the same in both; it is the turns that differed.", "两者电流相同，不同的是匝数。"),
      },
    ],
    reason: t(
      "A conclusion from controlled variables carries its condition: **the same current**, more turns, stronger.",
      "控制变量得出的结论要带上条件：**电流相同**时，匝数越多磁性越强。",
    ),
  },
  {
    q: t(
      "With the iron core taken out, the coil picks up far fewer clips at the same current. What does this show?",
      "抽去铁芯后，相同电流下线圈吸引的大头针少得多。这说明什么？",
    ),
    a: t("An iron core makes the electromagnet much stronger", "插入铁芯能使电磁铁磁性大大增强"),
    wrong: [
      {
        text: t("The core carries the current", "铁芯中有电流通过"),
        why: t("The core is magnetised; the current flows in the coil.", "铁芯被磁化，电流在线圈中。"),
      },
      {
        text: t("The coil without a core is not magnetic", "没有铁芯线圈就没有磁性"),
        why: t("It still picks up a few clips: it is weaker, not dead.", "它仍能吸几枚大头针：只是变弱了。"),
      },
    ],
    reason: t(
      "The core is **magnetised** by the coil and adds its own field: the electromagnet is much **stronger** with it.",
      "铁芯被线圈**磁化**，也产生磁场：有铁芯时磁性**强得多**。",
    ),
  },
  {
    q: t(
      "A pupil wants to show that the strength depends on the current. Which pair of trials should be compared?",
      "要说明磁性强弱与电流有关，应比较哪两次实验？",
    ),
    a: t("The same electromagnet, with the slider in two positions", "同一个电磁铁、滑片在两个不同位置"),
    wrong: [
      {
        text: t("Two electromagnets of different turns in series", "两个匝数不同的电磁铁串联"),
        why: t("That compares turns at the same current.", "这比较的是相同电流下的匝数。"),
      },
      {
        text: t("One electromagnet with and without its core", "同一电磁铁有铁芯和无铁芯"),
        why: t("That compares the core, not the current.", "这比较的是铁芯。"),
      },
    ],
    reason: t(
      "Only the **current** should change: the same coil and core, with the rheostat set to two values.",
      "只让**电流**改变：同一线圈和铁芯，变阻器调到两个位置。",
    ),
  },
  {
    q: t(
      "At the lower end of an electromagnet, the clips spread apart from each other. Why?",
      "电磁铁下端吸住的大头针下端彼此分开。为什么？",
    ),
    a: t("The clips are magnetised alike, and like poles repel", "大头针被磁化后下端是同名磁极，同名磁极互相排斥"),
    wrong: [
      {
        text: t("The clips carry electric charge", "大头针带了电"),
        why: t("They are magnetised, not charged.", "它们是被磁化，不是带电。"),
      },
      {
        text: t("The electromagnet pushes them away", "电磁铁把它们推开"),
        why: t("The electromagnet attracts them; they repel each other.", "电磁铁吸引它们，是它们彼此排斥。"),
      },
    ],
    reason: t(
      "Each clip is **magnetised** the same way, so their free ends are **like poles** and push apart.",
      "每枚大头针都被同样**磁化**，下端是**同名磁极**，互相排斥而分开。",
    ),
  },
  {
    q: t(
      "In the experiment, why should the clips be taken off and counted again for each trial rather than added to?",
      "实验中为什么每次都要把大头针取下重新吸、重新计数？",
    ),
    a: t("So that each count shows the strength in that trial alone", "使每次的数目只反映该次实验中的磁性强弱"),
    wrong: [
      {
        text: t("Because the clips wear out", "因为大头针会磨损"),
        why: t("They do not; the point is a fair count.", "大头针不会磨损，关键是公平计数。"),
      },
      {
        text: t("To make the electromagnet stronger", "为了让电磁铁变强"),
        why: t("Counting does not change the electromagnet.", "计数不会改变电磁铁。"),
      },
    ],
    reason: t(
      "Clips still held from an earlier trial would spoil the count: each trial starts **afresh**.",
      "上次留下的大头针会影响计数：每次实验都要**重新开始**。",
    ),
  },
  {
    q: t("Why is the experiment done with iron clips rather than copper ones?", "实验中为什么用铁质大头针而不用铜质的？"),
    a: t("Copper is not attracted by a magnet", "铜不能被磁体吸引"),
    wrong: [
      {
        text: t("Copper clips are heavier", "铜质大头针更重"),
        why: t("Weight is not the point: copper is not drawn at all.", "重量不是关键：铜根本不被吸引。"),
      },
      {
        text: t("Copper conducts electricity", "铜能导电"),
        why: t("Conduction plays no part; no current flows in the clips.", "导电与此无关，大头针中没有电流。"),
      },
    ],
    reason: t("Only **magnetic materials** such as iron are attracted; copper is not.", "只有铁等**磁性材料**才能被吸引，铜不能。"),
  },
];

const clipExperiment = bankKP(
  "the-paper-clip-experiment",
  t("The experiment on an electromagnet's strength", "探究影响电磁铁磁性强弱的因素"),
  t(
    `An electromagnet's strength depends on the **current**, the number of **turns** and whether it has an **iron core**. The experiment:
- shows the strength by the **number of clips** it picks up (the method of conversion);
- changes one factor at a time (controlling variables): the **current** with a rheostat; the **turns** with two coils **in series**, which share a current;
- finds: a larger current, more turns, and an iron core each make it **stronger**.
Reversing the current swaps the poles but not the strength.

> **Watch out.** A conclusion must keep its condition: "more turns, stronger" holds **for the same current**.`,
    `电磁铁磁性的强弱与**电流大小**、**线圈匝数**和有无**铁芯**有关。实验中：
- 用吸引**大头针的数目**显示磁性强弱（转换法）；
- 每次只改变一个因素（控制变量法）：用滑动变阻器改变**电流**；把两个匝数不同的电磁铁**串联**比较**匝数**，电流相同；
- 结论：电流越大、匝数越多、有铁芯，磁性都越**强**。
电流反向只使磁极对调，不改变强弱。

> **注意。** 结论要带上条件：“匝数越多磁性越强”是在**电流相同**时成立的。`,
  ),
  clipBank,
  t("The answer changes one factor only and reads the strength through the clips.", "答案只改变一个因素，并通过大头针数目读出磁性强弱。"),
);

type Clips = "more" | "fewer" | "same";
const clipCategories: Record<Clips, Category> = {
  more: {
    name: t("More clips", "更多"),
    not: t("Does the change make the current, the turns or the core stronger?", "这个变化有没有使电流变大、匝数变多或加了铁芯？"),
  },
  fewer: {
    name: t("Fewer clips", "更少"),
    not: t("Does the change weaken the current, the turns or the core?", "这个变化有没有使电流、匝数或铁芯变弱？"),
  },
  same: {
    name: t("The same number", "一样多"),
    not: t("The current, the turns or the core has changed here.", "这里电流、匝数或铁芯已经改变。"),
  },
};
const clipCases: readonly Case<Clips>[] = [
  {
    q: t("The rheostat's slider is moved so that its resistance becomes smaller.", "移动滑片，使滑动变阻器接入的电阻变小。"),
    k: "more",
    reason: t("Less resistance, more current, a stronger electromagnet.", "电阻变小，电流变大，磁性增强。"),
  },
  {
    q: t("The iron core is pulled out of the coil.", "把铁芯从线圈中抽出。"),
    k: "fewer",
    reason: t("Without its core the electromagnet is much weaker.", "没有铁芯，磁性大大减弱。"),
  },
  {
    q: t("The two leads to the cell are swapped, reversing the current.", "把接在电池上的两根导线对调，电流方向反过来。"),
    k: "same",
    reason: t("The current's size is unchanged; only the poles swap.", "电流大小不变，只是磁极对调。"),
  },
  {
    q: t("The wire is wound on with more turns, the current kept the same.", "保持电流不变，在线圈上多绕一些匝数。"),
    k: "more",
    reason: t("More turns at the same current, a stronger electromagnet.", "电流相同，匝数越多磁性越强。"),
  },
  {
    q: t("One of the two cells is taken out of the circuit.", "从电路中取下两节电池中的一节。"),
    k: "fewer",
    reason: t("A lower voltage drives a smaller current.", "电压降低，电流变小。"),
  },
  {
    q: t("The electromagnet is turned upside down, its current unchanged.", "电流不变，把电磁铁上下颠倒过来。"),
    k: "same",
    reason: t("Turning it over changes neither the current, the turns nor the core.", "颠倒过来，电流、匝数、铁芯都没有改变。"),
  },
  {
    q: t("A third cell is added in series to the two already there.", "在原来两节电池之外再串联一节电池。"),
    k: "more",
    reason: t("A higher voltage drives a larger current.", "电压升高，电流变大。"),
  },
  {
    q: t("The slider is moved so that the rheostat's resistance becomes larger.", "移动滑片，使滑动变阻器接入的电阻变大。"),
    k: "fewer",
    reason: t("More resistance, less current, a weaker electromagnet.", "电阻变大，电流变小，磁性减弱。"),
  },
  {
    q: t("Two electromagnets of equal turns in series change places with each other.", "两个串联的、匝数相同的电磁铁互换位置。"),
    k: "same",
    reason: t("They share the same current and have the same turns wherever they sit.", "无论位置如何，它们电流相同、匝数相同。"),
  },
  {
    q: t("The coil's iron core, removed earlier, is pushed back in.", "把先前抽出的铁芯重新插入线圈。"),
    k: "more",
    reason: t("The core adds its magnetism.", "铁芯被磁化，磁性增强。"),
  },
  {
    q: t(
      "The circuit is switched to a tap on the coil that uses only half its turns, at the same current.",
      "保持电流不变，改接线圈的中间抽头，只用一半匝数。",
    ),
    k: "fewer",
    reason: t("Fewer turns at the same current, a weaker electromagnet.", "电流相同，匝数变少，磁性减弱。"),
  },
  {
    q: t("The same clips are replaced by new iron clips of the same size.", "换用同样大小的新铁质大头针。"),
    k: "same",
    reason: t("The electromagnet itself has not changed.", "电磁铁本身没有改变。"),
  },
];

const moreOrFewerClips = sortKP(
  "more-or-fewer-paper-clips",
  t("More or fewer paper clips", "吸引的大头针变多还是变少"),
  t(
    `An electromagnet picks up **more** clips when it grows stronger, which happens if:
- the **current** grows: a smaller rheostat setting or more cells;
- the coil has more **turns** at the same current;
- an **iron core** is put in.
The opposite changes make it pick up **fewer**. Changes that alter none of the three, such as reversing the current or turning the magnet over, leave the number **the same**.

> **Watch out.** Moving the slider to make the rheostat's resistance **larger** makes the current, and the electromagnet, **weaker**.`,
    `电磁铁变强时吸引的大头针**更多**，以下情况会使它变强：
- **电流**变大：变阻器接入的电阻变小，或增加电池；
- 电流不变时增加线圈**匝数**；
- 插入**铁芯**。
相反的变化使它吸引的大头针**更少**。不改变这三者的变化，如电流反向、把电磁铁倒过来，数目**不变**。

> **注意。** 滑片移动使变阻器接入的电阻**变大**时，电流变小，磁性**减弱**。`,
  ),
  clipCategories,
  clipCases,
  t("Ask what the change does to the current, the turns and the core.", "看这个变化对电流、匝数和铁芯有什么影响。"),
);

type Stronger = "A" | "B" | "equal";
const strongerCategories: Record<Stronger, Category> = {
  A: { name: t("Electromagnet A", "电磁铁 A"), not: t("Compare current, turns and core one by one.", "逐项比较电流、匝数和铁芯。") },
  B: { name: t("Electromagnet B", "电磁铁 B"), not: t("Compare current, turns and core one by one.", "逐项比较电流、匝数和铁芯。") },
  equal: { name: t("They are equally strong", "一样强"), not: t("One of the three factors differs between them.", "两者有一个因素不同。") },
};
type Magnet = readonly [number, number, boolean];
const magnetText = (m: Magnet): Text =>
  t(
    `${m[1]} turns carrying $${show(m[0])}\\ \\mathrm{A}$, ${m[2] ? "with" : "without"} an iron core`,
    `${m[1]} 匝、电流 $${show(m[0])}\\ \\mathrm{A}$、${m[2] ? "有" : "无"}铁芯`,
  );
const strongerCases: readonly { readonly k: Stronger; readonly a: Magnet; readonly b: Magnet; readonly why: Text }[] = [
  { k: "B", a: [0.5, 50, true], b: [0.5, 100, true], why: t("Same current and core; B has more turns.", "电流、铁芯相同，B 匝数多。") },
  { k: "A", a: [1, 100, true], b: [0.5, 100, true], why: t("Same turns and core; A carries more current.", "匝数、铁芯相同，A 电流大。") },
  {
    k: "equal",
    a: [0.8, 80, true],
    b: [0.8, 80, true],
    why: t(
      "Same current, turns and core; B's coil is merely wound the other way, which swaps its poles.",
      "电流、匝数、铁芯都相同；B 只是绕向相反，磁极对调。",
    ),
  },
  {
    k: "A",
    a: [0.6, 60, true],
    b: [0.6, 60, false],
    why: t("Same current and turns; only A has an iron core.", "电流、匝数相同，只有 A 有铁芯。"),
  },
  {
    k: "B",
    a: [0.4, 100, true],
    b: [0.8, 100, true],
    why: t("Same turns and core; B carries twice the current.", "匝数、铁芯相同，B 电流是 A 的两倍。"),
  },
  {
    k: "equal",
    a: [0.5, 120, true],
    b: [0.5, 120, true],
    why: t("Every factor is the same; B's current merely runs the other way.", "各因素都相同，B 只是电流方向相反。"),
  },
  {
    k: "A",
    a: [0.5, 150, true],
    b: [0.5, 50, true],
    why: t("Same current and core; A has three times the turns.", "电流、铁芯相同，A 匝数是 B 的三倍。"),
  },
  {
    k: "B",
    a: [0.7, 70, false],
    b: [0.7, 70, true],
    why: t("Same current and turns; only B has an iron core.", "电流、匝数相同，只有 B 有铁芯。"),
  },
  {
    k: "equal",
    a: [0.3, 200, true],
    b: [0.3, 200, true],
    why: t("Same current, turns and core; they are only placed differently.", "电流、匝数、铁芯都相同，只是放的位置不同。"),
  },
  { k: "A", a: [0.9, 80, true], b: [0.9, 40, true], why: t("Same current and core; A has more turns.", "电流、铁芯相同，A 匝数多。") },
  { k: "B", a: [0.2, 90, true], b: [0.6, 90, true], why: t("Same turns and core; B carries more current.", "匝数、铁芯相同，B 电流大。") },
  {
    k: "equal",
    a: [1, 50, false],
    b: [1, 50, false],
    why: t("Neither has a core, and their currents and turns are equal.", "两者都无铁芯，电流、匝数也相同。"),
  },
];

const whichIsStronger: KnowledgePointDef = {
  id: "which-electromagnet-is-stronger",
  title: t("Which electromagnet is stronger", "哪个电磁铁磁性强"),
  explanation: t(
    `To compare two electromagnets, compare the three factors one by one:
- **current**: the larger, the stronger;
- **turns**: the more, the stronger;
- **iron core**: with one is far stronger than without.
If they differ in one factor and match in the others, that factor decides. If all three match, they are **equally strong**, however the coil is wound or the current directed.

> **Watch out.** The direction of winding or of the current sets which end is the N pole; it does not change the strength.`,
    `比较两个电磁铁的磁性，要逐项比较三个因素：
- **电流**：越大越强；
- **匝数**：越多越强；
- **铁芯**：有铁芯比无铁芯强得多。
只有一个因素不同、其他相同时，由这个因素决定。三个因素都相同时，磁性**一样强**，与绕向和电流方向无关。

> **注意。** 绕向和电流方向决定哪一端是 N 极，不改变磁性强弱。`,
  ),
  generate(rng) {
    const c = rng.cycle(strongerCases);
    const a = magnetText(c.a);
    const b = magnetText(c.b);
    return classify(
      rng,
      strongerCategories,
      [
        {
          q: t(
            `Electromagnet A has ${a.en}; electromagnet B has ${b.en}${c.k === "equal" ? ", its coil wound the opposite way" : ""}. Which is stronger?`,
            `电磁铁 A：${a["zh-CN"]}；电磁铁 B：${b["zh-CN"]}${c.k === "equal" ? "，线圈绕向与 A 相反" : ""}。哪个电磁铁磁性强？`,
          ),
          k: c.k,
          reason: c.why,
        },
      ],
      t(
        "List current, turns and core side by side; only a factor that differs can decide.",
        "把电流、匝数、铁芯并排列出，只有不同的因素才能决定强弱。",
      ),
    );
  },
};

export const electromagnetStrengthMiddle: TopicDef = {
  id: "electromagnet-strength-middle",
  title: t("The Strength of an Electromagnet", "电磁铁磁性的强弱"),
  summary: t(
    "Design the experiment on what an electromagnet's strength depends on, tell how changes alter the number of clips it holds, and compare two electromagnets.",
    "设计探究电磁铁磁性强弱影响因素的实验，判断各种变化对吸引大头针数目的影响，并比较两个电磁铁的磁性。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["current-and-magnetism-middle", "resistance-middle"],
  encompasses: [],
  intro: t(
    `A coil of wire round an iron nail, joined to a cell, picks up paper clips; open the switch and they fall. Count the clips and you have a measure of the electromagnet's strength.

The experiment changes one thing at a time. A rheostat changes the current; two coils of different turns joined in series share one current; pulling the nail out removes the core. Each time the clips answer: a larger current, more turns and an iron core all make the electromagnet stronger.

These three handles are why electromagnets are so useful: unlike a permanent magnet, their strength can be chosen, and switched off.`,
    `把导线绕在铁钉上接到电池上，就能吸起大头针；断开开关，大头针就掉下来。数一数大头针，就能衡量电磁铁磁性的强弱。

实验每次只改变一个因素：用滑动变阻器改变电流；把匝数不同的两个线圈串联，电流相同；抽出铁钉，就去掉了铁芯。每次大头针都给出答案：电流越大、匝数越多、有铁芯，磁性越强。

正是这三个“把手”让电磁铁如此有用：和永磁体不同，它的强弱可以选择，还能随时断电消磁。`,
  ),
  knowledgePoints: [clipExperiment, moreOrFewerClips, whichIsStronger],
};

// Circuits controlled by a relay

const green = "#2e9d4f";
const red = "#d33a2c";

/** relayFigure draws a relay at rest: a control circuit with cell and S₁ through the coil, and an armature held up by a spring against the upper contact, with one lamp on each contact. */
const relayFigure = (upper: "green" | "red") => {
  const lamp = (x: number, y: number, color: string) =>
    `<circle cx="${x}" cy="${y}" r="12" fill="${color}" fill-opacity="0.35"/><path d="M${x - 8.5} ${y - 8.5} L${x + 8.5} ${y + 8.5} M${x + 8.5} ${y - 8.5} L${x - 8.5} ${y + 8.5}"/>`;
  const coil = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M64 ${116 + i * 9} L96 ${120 + i * 9}" stroke-width="2"/>`).join("");
  const body = [
    // The core and its coil.
    `<rect x="70" y="110" width="20" height="62" fill="currentColor" fill-opacity="0.15"/>`,
    coil,
    // The control circuit: coil leads, cell and switch S₁.
    `<path d="M64 116 H40 V220 H62 M68 220 H85 M107 220 H120 V165 H96"/>`,
    `<path d="M62 210 V230" stroke-width="2"/><path d="M68 215 V225" stroke-width="2"/>`,
    `<path d="M85 220 L103 208"/><circle cx="85" cy="220" r="2.5" fill="currentColor"/><circle cx="107" cy="220" r="2.5" fill="currentColor"/>`,
    label(96, 242, "S₁"),
    // The armature, its pivot and the spring.
    `<path d="M60 95 L200 78" stroke-width="4"/>`,
    `<path d="M54 104 L60 95 L66 104 Z" fill="currentColor"/>`,
    `<path d="M140 86 L140 76 L132 72 L148 64 L132 56 L148 48 L140 44 L140 36 M128 36 H152"/>`,
    // The contacts.
    `<rect x="203" y="70" width="10" height="6" fill="currentColor"/><rect x="203" y="114" width="10" height="6" fill="currentColor"/>`,
    // The working circuit.
    `<path d="M60 95 V15 H420 V88 M420 104 V140 H380 V73 M213 73 H288 M312 73 H380 M213 117 H288 M312 117 H380"/>`,
    `<path d="M408 92 H432" stroke-width="2"/><path d="M413 100 H427" stroke-width="2"/>`,
    lamp(300, 73, upper === "green" ? green : red),
    lamp(300, 117, upper === "green" ? red : green),
  ];
  return svg(450, 255, body.join(""));
};

type Works = "green" | "red" | "neither";
const worksCategories: Record<Works, Category> = {
  green: {
    name: t("The green lamp lights", "绿灯亮"),
    not: t("Find where the armature sits and whether the working circuit has power.", "看衔铁接在哪个触点上，工作电路是否有电。"),
  },
  red: {
    name: t("The red lamp lights", "红灯亮"),
    not: t("Find where the armature sits and whether the working circuit has power.", "看衔铁接在哪个触点上，工作电路是否有电。"),
  },
  neither: {
    name: t("Neither lamp lights", "两灯都不亮"),
    not: t("The working circuit has power, so one lamp must light.", "工作电路有电，总有一盏灯亮。"),
  },
};
type RelayEvent = "closed" | "open" | "closedNoWork" | "openNoWork" | "coilBroken" | "controlFlat";
const relayEventText: Record<RelayEvent, Text> = {
  closed: t("S₁ is closed.", "闭合 S₁。"),
  open: t("S₁ is open.", "S₁ 断开。"),
  closedNoWork: t("S₁ is closed, but the working circuit's cell is flat.", "闭合 S₁，但工作电路的电池没电了。"),
  openNoWork: t("S₁ is open, and the working circuit's cell is flat.", "S₁ 断开，且工作电路的电池没电了。"),
  coilBroken: t("S₁ is closed, but a wire of the coil has broken.", "闭合 S₁，但线圈的导线断了。"),
  controlFlat: t("S₁ is closed, but the control circuit's cell is flat.", "闭合 S₁，但控制电路的电池没电了。"),
};
const relayCases: readonly { readonly upper: "green" | "red"; readonly e: RelayEvent }[] = [
  { upper: "green", e: "closed" },
  { upper: "green", e: "open" },
  { upper: "green", e: "closedNoWork" },
  { upper: "red", e: "closed" },
  { upper: "red", e: "open" },
  { upper: "red", e: "openNoWork" },
  { upper: "green", e: "coilBroken" },
  { upper: "red", e: "controlFlat" },
  { upper: "green", e: "openNoWork" },
  { upper: "red", e: "coilBroken" },
  { upper: "green", e: "controlFlat" },
  { upper: "red", e: "closedNoWork" },
];

const whichDeviceWorks: KnowledgePointDef = {
  id: "which-device-works",
  title: t("Which lamp a relay lights", "电磁继电器控制哪盏灯亮"),
  explanation: t(
    `A relay is a switch worked by an electromagnet. Its **control circuit** runs through the coil; its **working circuit** runs through the armature:
- with **no current** in the coil, the spring holds the armature against the **upper** contact, and the device on that contact works;
- with **current** in the coil, the electromagnet pulls the armature down to the **lower** contact, and the device on that contact works instead.
A working circuit with no power lights nothing, wherever the armature sits.

> **Watch out.** A broken coil or a flat control cell is the same as S₁ open: the coil has no current, so the armature stays up.`,
    `电磁继电器是用电磁铁控制的开关。它的**控制电路**经过线圈，**工作电路**经过衔铁：
- 线圈中**没有电流**时，弹簧把衔铁拉向**上触点**，接在上触点的用电器工作；
- 线圈中**有电流**时，电磁铁把衔铁吸下，与**下触点**接通，接在下触点的用电器工作。
工作电路没有电源时，无论衔铁在哪里，都没有用电器工作。

> **注意。** 线圈断路或控制电路电池没电，与 S₁ 断开一样：线圈中没有电流，衔铁不被吸下。`,
  ),
  generate(rng) {
    const c = rng.cycle(relayCases);
    const coilOn = c.e === "closed" || c.e === "closedNoWork";
    const power = c.e !== "closedNoWork" && c.e !== "openNoWork";
    const contact = coilOn ? "lower" : "upper";
    const lower = c.upper === "green" ? "red" : "green";
    const k: Works = power ? (contact === "upper" ? c.upper : lower) : "neither";
    const ev = relayEventText[c.e];
    const reason = t(
      `${coilOn ? "The coil carries a current, so the armature is pulled down to the lower contact" : "The coil carries no current, so the spring holds the armature on the upper contact"}${power ? `, where the ${k} lamp is joined.` : ", but the working circuit has no power, so no lamp lights."}`,
      `${coilOn ? "线圈中有电流，衔铁被吸下，与下触点接通" : "线圈中没有电流，弹簧使衔铁与上触点接通"}${power ? `，接在这个触点上的是${k === "green" ? "绿" : "红"}灯。` : "，但工作电路没有电源，两灯都不亮。"}`,
    );
    const p = classify(
      rng,
      worksCategories,
      [
        {
          q: t(`The relay is shown at rest. ${ev.en} Which lamp lights?`, `图中电磁继电器处于未通电时的状态。${ev["zh-CN"]}哪盏灯亮？`),
          k,
          reason,
        },
      ],
      t(
        "Decide first whether the coil carries current, then where the armature sits, then whether the working circuit has power.",
        "先判断线圈中有没有电流，再看衔铁接哪个触点，最后看工作电路有没有电。",
      ),
    );
    return {
      ...p,
      figure: fig(
        relayFigure(c.upper),
        `A relay at rest. Control circuit: a cell and switch S₁ joined through the coil on an iron core. Working circuit: a cell joined to the armature; a spring holds the armature on the upper contact, which leads to the ${c.upper} lamp, while the lower contact leads to the ${lower} lamp.`,
        `未通电时的电磁继电器。控制电路：电池、开关 S₁ 与绕在铁芯上的线圈相连。工作电路：电池接衔铁；弹簧把衔铁拉在上触点上，上触点接${c.upper === "green" ? "绿" : "红"}灯，下触点接${lower === "green" ? "绿" : "红"}灯。`,
      ),
    };
  },
};

const thermistorCases: readonly { readonly U: number; readonly I: number; readonly R0: number; readonly Rc: number }[] = [
  { U: 6, I: 20, R0: 150, Rc: 50 },
  { U: 6, I: 30, R0: 100, Rc: 20 },
  { U: 9, I: 30, R0: 150, Rc: 30 },
  { U: 12, I: 40, R0: 200, Rc: 50 },
  { U: 3, I: 15, R0: 80, Rc: 20 },
  { U: 6, I: 25, R0: 140, Rc: 40 },
  { U: 9, I: 45, R0: 120, Rc: 30 },
  { U: 12, I: 30, R0: 250, Rc: 50 },
  { U: 4.5, I: 15, R0: 200, Rc: 20 },
  { U: 6, I: 50, R0: 60, Rc: 20 },
  { U: 9, I: 20, R0: 300, Rc: 50 },
  { U: 3, I: 10, R0: 200, Rc: 40 },
];

const thermistorSwitching: KnowledgePointDef = {
  id: "switching-resistance-of-a-thermistor",
  title: t("The thermistor's resistance at the switching point", "衔铁被吸下时热敏电阻的阻值"),
  explanation: t(
    `In a temperature alarm, the control circuit is a cell $U$, a resistor $R_0$, the coil (resistance $R_{\\text{coil}}$) and a thermistor $R_t$, all in series. The armature is pulled down when the current reaches $I_0$. At that moment
$$R_{\\text{total}} = \\dfrac{U}{I_0},\\qquad R_t = \\dfrac{U}{I_0} - R_0 - R_{\\text{coil}}.$$
With $U = 6\\ \\mathrm{V}$, $I_0 = 20\\ \\mathrm{mA}$, $R_0 = 150\\ \\Omega$ and $R_{\\text{coil}} = 50\\ \\Omega$: $R_{\\text{total}} = 300\\ \\Omega$, so $R_t = 100\\ \\Omega$.

> **Watch out.** Write $I_0$ in amperes: $20\\ \\mathrm{mA} = 0.02\\ \\mathrm{A}$. And the coil's own resistance is part of the series total.`,
    `温度报警器的控制电路由电源 $U$、定值电阻 $R_0$、线圈（电阻 $R_{\\text{线圈}}$）和热敏电阻 $R_t$ 串联组成。电流达到 $I_0$ 时衔铁被吸下。这时
$$R_{\\text{总}} = \\dfrac{U}{I_0},\\qquad R_t = \\dfrac{U}{I_0} - R_0 - R_{\\text{线圈}}$$
$U = 6\\ \\mathrm{V}$、$I_0 = 20\\ \\mathrm{mA}$、$R_0 = 150\\ \\Omega$、$R_{\\text{线圈}} = 50\\ \\Omega$：$R_{\\text{总}} = 300\\ \\Omega$，所以 $R_t = 100\\ \\Omega$。

> **注意。** $I_0$ 要化成安培：$20\\ \\mathrm{mA} = 0.02\\ \\mathrm{A}$。线圈自身的电阻也要算进串联总电阻。`,
  ),
  generate(rng) {
    const c = rng.cycle(thermistorCases);
    const I = n(c.I).div(n(1000));
    const total = n(c.U).div(I);
    const ans = total.sub(n(c.R0 + c.Rc));
    return quantityProblem({
      prompt: t(
        `The control circuit of a temperature alarm has a $${show(c.U)}\\ \\mathrm{V}$ supply, $R_0 = ${c.R0}\\ \\Omega$, a relay coil of $${c.Rc}\\ \\Omega$ and a thermistor $R_t$ in series. The armature is pulled down when the current reaches $${c.I}\\ \\mathrm{mA}$. What is $R_t$ at that moment?`,
        `温度报警器的控制电路中，电源电压 $${show(c.U)}\\ \\mathrm{V}$，$R_0 = ${c.R0}\\ \\Omega$，继电器线圈电阻 $${c.Rc}\\ \\Omega$，与热敏电阻 $R_t$ 串联。电流达到 $${c.I}\\ \\mathrm{mA}$ 时衔铁被吸下。这时 $R_t$ 是多少？`,
      ),
      answer: ans,
      unit: "Ω",
      mistakes: [
        {
          value: total.sub(n(c.R0)),
          why: t("The coil's resistance is in series too; take it away as well.", "线圈电阻也串联在电路中，也要减去。"),
        },
        { value: total, why: t("That is the total resistance of the control circuit.", "这是控制电路的总电阻。") },
      ],
      solution: withCheck(
        t(
          `$I_0 = ${c.I}\\ \\mathrm{mA} = ${show(I)}\\ \\mathrm{A}$, so $R_{\\text{total}} = \\dfrac{${show(c.U)}}{${show(I)}} = ${qty(total, "Ω")}$.\n\nThen $R_t = ${show(total)} - ${c.R0} - ${c.Rc} = ${qty(ans, "Ω")}$.`,
          `$I_0 = ${c.I}\\ \\mathrm{mA} = ${show(I)}\\ \\mathrm{A}$，$R_{\\text{总}} = \\dfrac{${show(c.U)}}{${show(I)}} = ${qty(total, "Ω")}$。\n\n所以 $R_t = ${show(total)} - ${c.R0} - ${c.Rc} = ${qty(ans, "Ω")}$。`,
        ),
        t(
          `$\\dfrac{${show(c.U)}}{${c.R0} + ${c.Rc} + ${show(ans)}} = ${show(I)}\\ \\mathrm{A} = ${c.I}\\ \\mathrm{mA}$. ✓`,
          `$\\dfrac{${show(c.U)}}{${c.R0} + ${c.Rc} + ${show(ans)}} = ${show(I)}\\ \\mathrm{A} = ${c.I}\\ \\mathrm{mA}$。✓`,
        ),
      ),
    });
  },
};

type Shift = "higher" | "lower" | "unchanged";
const shiftCategories: Record<Shift, Category> = {
  higher: {
    name: t("At a higher temperature", "在更高的温度"),
    not: t(
      "Work out whether $R_t$ must now fall further or less far before the current reaches $I_0$.",
      "算一算电流达到 $I_0$ 时 $R_t$ 需要降得更低还是不必那么低。",
    ),
  },
  lower: {
    name: t("At a lower temperature", "在更低的温度"),
    not: t(
      "Work out whether $R_t$ must now fall further or less far before the current reaches $I_0$.",
      "算一算电流达到 $I_0$ 时 $R_t$ 需要降得更低还是不必那么低。",
    ),
  },
  unchanged: {
    name: t("At the same temperature", "温度不变"),
    not: t(
      "The change alters the control circuit's current or the current the armature needs.",
      "这个变化改变了控制电路的电流或吸下衔铁所需的电流。",
    ),
  },
};
const shiftCases: readonly Case<Shift>[] = [
  {
    q: t("$R_0$ is replaced by a larger resistor.", "把 $R_0$ 换成阻值更大的电阻。"),
    k: "higher",
    reason: t(
      "With more $R_0$, $R_t$ must fall lower to make the current reach $I_0$, which needs a higher temperature.",
      "$R_0$ 变大，$R_t$ 要降得更低电流才能达到 $I_0$，这需要更高的温度。",
    ),
  },
  {
    q: t("The control circuit's supply voltage is raised.", "提高控制电路的电源电压。"),
    k: "lower",
    reason: t(
      "A larger $U$ reaches $I_0$ with a larger total resistance, so $R_t$ need not fall as far: a lower temperature.",
      "$U$ 变大，总电阻较大时电流就能达到 $I_0$，$R_t$ 不必降那么低：温度更低。",
    ),
  },
  {
    q: t("The working circuit's bell is replaced by a louder one.", "把工作电路中的电铃换成更响的电铃。"),
    k: "unchanged",
    reason: t("The working circuit does not affect when the coil's current reaches $I_0$.", "工作电路不影响线圈电流何时达到 $I_0$。"),
  },
  {
    q: t("The spring holding the armature up is replaced by a stiffer one.", "把拉住衔铁的弹簧换成更硬的弹簧。"),
    k: "higher",
    reason: t(
      "A stiffer spring needs a larger $I_0$, so $R_t$ must fall lower: a higher temperature.",
      "弹簧更硬，需要更大的 $I_0$，$R_t$ 要降得更低：温度更高。",
    ),
  },
  {
    q: t("$R_0$ is replaced by a smaller resistor.", "把 $R_0$ 换成阻值更小的电阻。"),
    k: "lower",
    reason: t(
      "With less $R_0$, the current reaches $I_0$ while $R_t$ is still large: a lower temperature.",
      "$R_0$ 变小，$R_t$ 还较大时电流就达到 $I_0$：温度更低。",
    ),
  },
  {
    q: t("The control circuit's cell is turned round.", "把控制电路的电池正负极对调。"),
    k: "unchanged",
    reason: t("The electromagnet attracts the iron armature whichever way the current flows.", "无论电流方向如何，电磁铁都吸引铁质衔铁。"),
  },
  {
    q: t("The control circuit's supply voltage is lowered.", "降低控制电路的电源电压。"),
    k: "higher",
    reason: t(
      "A smaller $U$ needs a smaller total resistance to give $I_0$: $R_t$ must fall lower, at a higher temperature.",
      "$U$ 变小，总电阻要更小才能达到 $I_0$：$R_t$ 要降得更低，温度更高。",
    ),
  },
  {
    q: t("The relay's coil is rewound with more turns, its resistance unchanged.", "继电器线圈改绕更多匝数，电阻不变。"),
    k: "lower",
    reason: t(
      "More turns pull the armature down with a smaller current, reached while $R_t$ is still large: a lower temperature.",
      "匝数更多，较小的电流就能吸下衔铁，$R_t$ 还较大时就达到：温度更低。",
    ),
  },
  {
    q: t("The working circuit's supply is replaced by one of higher voltage.", "把工作电路的电源换成电压更高的电源。"),
    k: "unchanged",
    reason: t("Only the control circuit decides the switching point.", "只有控制电路决定动作时的温度。"),
  },
  {
    q: t("The relay's coil is rewound with fewer turns, its resistance unchanged.", "继电器线圈改绕更少匝数，电阻不变。"),
    k: "higher",
    reason: t(
      "Fewer turns need a larger current, so $R_t$ must fall lower: a higher temperature.",
      "匝数更少，需要更大的电流，$R_t$ 要降得更低：温度更高。",
    ),
  },
  {
    q: t("The spring is replaced by a weaker one.", "把弹簧换成更软的弹簧。"),
    k: "lower",
    reason: t(
      "A weaker spring lets a smaller current pull the armature: a lower temperature.",
      "弹簧更软，较小的电流就能吸下衔铁：温度更低。",
    ),
  },
  {
    q: t("The alarm bell and the lamp in the working circuit change places.", "工作电路中的电铃和指示灯互换位置。"),
    k: "unchanged",
    reason: t("This changes which device works, not when the relay switches.", "这改变的是哪个用电器工作，而不是继电器何时动作。"),
  },
];

const movingTheSwitchingPoint = sortKP(
  "moving-the-switching-point",
  t("Moving the temperature at which a relay switches", "改变报警温度"),
  t(
    `A thermistor whose resistance **falls** as it warms sits in series with $R_0$ and a relay coil. The relay switches when the current reaches $I_0$, that is when $R_t$ has fallen to $\\dfrac{U}{I_0} - R_0 - R_{\\text{coil}}$:
- anything that makes this value **smaller** (a larger $R_0$, a smaller $U$, a larger $I_0$ from a stiffer spring or fewer turns) means $R_t$ must fall further: it switches at a **higher** temperature;
- anything that makes it **larger** switches at a **lower** temperature;
- changes in the working circuit, or reversing the control current, change **nothing**.

> **Watch out.** A larger $R_0$ lowers the current: the thermistor must get **hotter** to make up for it.`,
    `阻值随温度升高而**减小**的热敏电阻与 $R_0$、继电器线圈串联。电流达到 $I_0$ 时继电器动作，这时 $R_t$ 已减小到 $\\dfrac{U}{I_0} - R_0 - R_{\\text{线圈}}$：
- 使这个值**变小**的变化（$R_0$ 变大、$U$ 变小，弹簧变硬或匝数变少使 $I_0$ 变大），要求 $R_t$ 降得更低：在**更高**的温度动作；
- 使它**变大**的变化，在**更低**的温度动作；
- 工作电路的变化、控制电流反向，都**不影响**动作温度。

> **注意。** $R_0$ 变大使电流变小，热敏电阻要**更热**才能补回来。`,
  ),
  shiftCategories,
  shiftCases,
  t(
    "Find what the change does to $\\dfrac{U}{I_0} - R_0 - R_{\\text{coil}}$: smaller means hotter.",
    "看这个变化使 $\\dfrac{U}{I_0} - R_0 - R_{\\text{线圈}}$ 怎样变化：变小就要更热。",
  ),
);

export const relayCircuitsMiddle: TopicDef = {
  id: "relay-circuits-middle",
  title: t("Circuits Controlled by a Relay", "电磁继电器的应用"),
  summary: t(
    "Tell which device a relay switches on, find a thermistor's resistance when the relay switches, and how to move the temperature at which it does.",
    "判断电磁继电器使哪个用电器工作，求继电器动作时热敏电阻的阻值，并判断怎样改变动作的温度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnet-strength-middle", "ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `A relay lets a small current switch a large one. A weak control circuit runs through the coil of an electromagnet; when its current is large enough, the electromagnet pulls an iron armature across from one contact to another, and the working circuit changes over.

So a feeble signal, from a thermistor, a light sensor or a water level, can switch on a powerful bell, pump or heater, and switch it off again when the signal fades.

Where the relay switches is set by the control circuit alone: its supply, its resistors and the current the armature needs. Change any of them and the alarm sounds at a different temperature.`,
    `电磁继电器能用小电流控制大电流。较弱的控制电路通过电磁铁的线圈；电流足够大时，电磁铁把铁质衔铁从一个触点吸到另一个触点，工作电路随之切换。

这样，热敏电阻、光敏电阻或水位传来的微弱信号，就能接通大功率的电铃、水泵或电热器，信号消失时又把它们断开。

继电器在什么时候动作，只由控制电路决定：电源、电阻以及吸下衔铁所需的电流。改变其中任何一个，报警的温度就随之改变。`,
  ),
  knowledgePoints: [whichDeviceWorks, thermistorSwitching, movingTheSwitchingPoint],
};

// Timing signals

const radarCases: readonly { readonly t: number; readonly unit: "μs" | "s"; readonly what: Text }[] = [
  { t: 20, unit: "μs", what: t("an aircraft", "一架飞机") },
  { t: 40, unit: "μs", what: t("a ship", "一艘船") },
  { t: 100, unit: "μs", what: t("a storm cloud", "一片雷雨云") },
  { t: 200, unit: "μs", what: t("an aircraft far off", "远处的一架飞机") },
  { t: 2.56, unit: "s", what: t("the Moon (a laser pulse sent from the Earth)", "月球（从地球发出的激光脉冲）") },
  { t: 60, unit: "μs", what: t("a mountain", "一座山") },
  { t: 2, unit: "μs", what: t("a car ahead on the road", "前方路上的一辆汽车") },
  { t: 400, unit: "μs", what: t("a weather balloon", "一个气象气球") },
  { t: 1000, unit: "μs", what: t("a far-off mountain range", "远处的山脉") },
  { t: 80, unit: "μs", what: t("an island", "一座岛屿") },
  { t: 120, unit: "μs", what: t("a helicopter", "一架直升机") },
  { t: 300, unit: "μs", what: t("a rocket", "一枚火箭") },
];

const radarEcho: KnowledgePointDef = {
  id: "distance-from-a-radar-echo",
  title: t("Distance from a radar echo", "由雷达回波求距离"),
  explanation: t(
    `Radar sends out a pulse of electromagnetic waves and times its echo. The waves travel at $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$ **out and back**, so the distance is half the path:
$$s = \\dfrac{ct}{2}.$$
An echo after $20\\ \\mu\\mathrm{s} = 2 \\times 10^{-5}\\ \\mathrm{s}$: $s = \\dfrac{3 \\times 10^{8} \\times 2 \\times 10^{-5}}{2} = 3000\\ \\mathrm{m} = 3\\ \\mathrm{km}$.

> **Watch out.** The time is for the trip **there and back**: forgetting to halve it doubles the distance.`,
    `雷达发出电磁波脉冲，并测出回波返回的时间。电磁波以 $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$ 的速度**往返**，距离是路程的一半：
$$s = \\dfrac{ct}{2}$$
回波在 $20\\ \\mu\\mathrm{s} = 2 \\times 10^{-5}\\ \\mathrm{s}$ 后返回：$s = \\dfrac{3 \\times 10^{8} \\times 2 \\times 10^{-5}}{2} = 3000\\ \\mathrm{m} = 3\\ \\mathrm{km}$。

> **注意。** 时间是**往返**的时间：忘了除以 2，距离就算成了两倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(radarCases);
    const sec = c.unit === "μs" ? n(c.t).div(n(1e6)) : n(c.t);
    const ans = n(3e8).mul(sec).div(n(2)).div(n(1000));
    const tText = c.unit === "μs" ? `${show(c.t)}\\ \\mu\\mathrm{s}` : `${show(c.t)}\\ \\mathrm{s}`;
    return quantityProblem({
      prompt: t(
        `A pulse aimed at ${c.what.en} returns after $${tText}$. How far away is it, in km? (Take $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `向${c.what["zh-CN"]}发出的脉冲经 $${tText}$ 后返回。它离发射处多少千米？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: ans,
      unit: "km",
      mistakes: [{ value: ans.mul(n(2)), why: t("The pulse goes there and back: halve the path.", "脉冲往返一次，路程要除以 2。") }],
      solution: withCheck(
        t(
          `The time is $${tText} = ${show(sec)}\\ \\mathrm{s}$, for the trip there and back:
$$s = \\dfrac{ct}{2} = \\dfrac{3 \\times 10^{8} \\times ${show(sec)}}{2} = ${show(ans.mul(n(1000)))}\\ \\mathrm{m} = ${qty(ans, "km")}.$$`,
          `时间 $${tText} = ${show(sec)}\\ \\mathrm{s}$ 是往返的时间：
$$s = \\dfrac{ct}{2} = \\dfrac{3 \\times 10^{8} \\times ${show(sec)}}{2} = ${show(ans.mul(n(1000)))}\\ \\mathrm{m} = ${qty(ans, "km")}$$`,
        ),
        t(
          `There and back is $2 \\times ${show(ans)} = ${show(ans.mul(n(2)))}\\ \\mathrm{km}$, which at $3 \\times 10^{5}\\ \\mathrm{km/s}$ takes $${show(sec)}\\ \\mathrm{s}$. ✓`,
          `往返路程 $2 \\times ${show(ans)} = ${show(ans.mul(n(2)))}\\ \\mathrm{km}$，以 $3 \\times 10^{5}\\ \\mathrm{km/s}$ 传播需要 $${show(sec)}\\ \\mathrm{s}$。✓`,
        ),
      ),
    });
  },
};

const delayCases: readonly { readonly km: number; readonly en: string; readonly zh: string }[] = [
  {
    km: 72000,
    en: "from a ground station up to a geostationary satellite $3.6 \\times 10^{4}\\ \\mathrm{km}$ high and down to another station",
    zh: "从地面站发到 $3.6 \\times 10^{4}\\ \\mathrm{km}$ 高的同步卫星，再转发到另一个地面站",
  },
  {
    km: 36000,
    en: "from a ground station up to a geostationary satellite $3.6 \\times 10^{4}\\ \\mathrm{km}$ high",
    zh: "从地面站发到 $3.6 \\times 10^{4}\\ \\mathrm{km}$ 高的同步卫星",
  },
  {
    km: 144000,
    en: "for a question and its reply in a call through a geostationary satellite $3.6 \\times 10^{4}\\ \\mathrm{km}$ high (up and down each way)",
    zh: "经 $3.6 \\times 10^{4}\\ \\mathrm{km}$ 高的同步卫星通话时，一问一答（每次都要上去再下来）",
  },
  {
    km: 384000,
    en: "from the Earth to the Moon, $3.84 \\times 10^{5}\\ \\mathrm{km}$ away",
    zh: "从地球到 $3.84 \\times 10^{5}\\ \\mathrm{km}$ 外的月球",
  },
  {
    km: 5.4e7,
    en: "from Mars to the Earth when they are $5.4 \\times 10^{7}\\ \\mathrm{km}$ apart",
    zh: "火星与地球相距 $5.4 \\times 10^{7}\\ \\mathrm{km}$ 时，从火星到地球",
  },
  {
    km: 75000,
    en: "from a station up to a geostationary satellite and down again, each leg $3.75 \\times 10^{4}\\ \\mathrm{km}$ long",
    zh: "从地面站到同步卫星再回到地面，每段路程 $3.75 \\times 10^{4}\\ \\mathrm{km}$",
  },
  {
    km: 2.25e8,
    en: "from Mars to the Earth when they are $2.25 \\times 10^{8}\\ \\mathrm{km}$ apart",
    zh: "火星与地球相距 $2.25 \\times 10^{8}\\ \\mathrm{km}$ 时，从火星到地球",
  },
  {
    km: 900,
    en: "from a station up to a space station $450\\ \\mathrm{km}$ overhead and back",
    zh: "从地面站到头顶 $450\\ \\mathrm{km}$ 高的空间站再返回",
  },
  {
    km: 768000,
    en: "for a laser pulse to the Moon, $3.84 \\times 10^{5}\\ \\mathrm{km}$ away, and back",
    zh: "激光脉冲到 $3.84 \\times 10^{5}\\ \\mathrm{km}$ 外的月球并返回",
  },
  {
    km: 42000,
    en: "from a navigation satellite $2.1 \\times 10^{4}\\ \\mathrm{km}$ overhead down to a receiver, and on to a station as far again",
    zh: "从头顶 $2.1 \\times 10^{4}\\ \\mathrm{km}$ 高的导航卫星到接收机，再传到同样远的另一处",
  },
  {
    km: 1.08e8,
    en: "from Mars to the Earth when they are $1.08 \\times 10^{8}\\ \\mathrm{km}$ apart",
    zh: "火星与地球相距 $1.08 \\times 10^{8}\\ \\mathrm{km}$ 时，从火星到地球",
  },
  {
    km: 21000,
    en: "from a navigation satellite $2.1 \\times 10^{4}\\ \\mathrm{km}$ overhead down to a receiver",
    zh: "从头顶 $2.1 \\times 10^{4}\\ \\mathrm{km}$ 高的导航卫星到接收机",
  },
];

const signalDelay: KnowledgePointDef = {
  id: "delay-of-a-signal",
  title: t("How long a signal takes", "信号传播需要的时间"),
  explanation: t(
    `Radio, microwaves and light all travel at $c = 3 \\times 10^{5}\\ \\mathrm{km/s}$. The time a signal takes is its **whole path** divided by $c$:
$$t = \\dfrac{s}{c}.$$
Through a geostationary satellite, $3.6 \\times 10^{4}\\ \\mathrm{km}$ up, a signal goes up and comes down: $s = 7.2 \\times 10^{4}\\ \\mathrm{km}$ and $t = 0.24\\ \\mathrm{s}$, a pause you can hear on a call.

> **Watch out.** Add up every leg of the path: up **and** down, and for a reply, both ways again.`,
    `无线电波、微波和光都以 $c = 3 \\times 10^{5}\\ \\mathrm{km/s}$ 的速度传播。信号所需的时间等于**全部路程**除以 $c$：
$$t = \\dfrac{s}{c}$$
经 $3.6 \\times 10^{4}\\ \\mathrm{km}$ 高的同步卫星转发，信号要上去再下来：$s = 7.2 \\times 10^{4}\\ \\mathrm{km}$，$t = 0.24\\ \\mathrm{s}$，通话时能听出停顿。

> **注意。** 每一段路程都要算上：上去**和**下来；有回答时，还要再往返一次。`,
  ),
  generate(rng) {
    const c = rng.cycle(delayCases);
    const ans = n(c.km).div(n(3e5));
    return quantityProblem({
      prompt: t(
        `How long does a signal take ${c.en}? (Take $c = 3 \\times 10^{5}\\ \\mathrm{km/s}$.)`,
        `信号${c.zh}需要多长时间？（$c = 3 \\times 10^{5}\\ \\mathrm{km/s}$）`,
      ),
      answer: ans,
      unit: "s",
      mistakes: [
        { value: ans.div(n(2)), why: t("Count every leg of the path.", "每一段路程都要算上。") },
        { value: n(c.km).div(n(3e8)), why: t("With the distance in km, use $c$ in km/s.", "路程用 km 时，$c$ 也要用 km/s。") },
      ],
      solution: withCheck(
        t(
          `The whole path is $s = ${qty(n(c.km), "km")}$.\n\n$t = \\dfrac{s}{c} = \\dfrac{${show(c.km)}}{3 \\times 10^{5}} = ${qty(ans, "s")}$.`,
          `全部路程 $s = ${qty(n(c.km), "km")}$。\n\n$t = \\dfrac{s}{c} = \\dfrac{${show(c.km)}}{3 \\times 10^{5}} = ${qty(ans, "s")}$。`,
        ),
        t(
          `In $${show(ans)}\\ \\mathrm{s}$ the signal covers $3 \\times 10^{5} \\times ${show(ans)} = ${show(c.km)}\\ \\mathrm{km}$. ✓`,
          `$${show(ans)}\\ \\mathrm{s}$ 内信号传播 $3 \\times 10^{5} \\times ${show(ans)} = ${show(c.km)}\\ \\mathrm{km}$。✓`,
        ),
      ),
    });
  },
};

const lightningCases: readonly ({ readonly ask: "d"; readonly dt: number } | { readonly ask: "t"; readonly d: number })[] = [
  { ask: "d", dt: 3 },
  { ask: "t", d: 1700 },
  { ask: "d", dt: 5 },
  { ask: "t", d: 680 },
  { ask: "d", dt: 1.5 },
  { ask: "t", d: 3400 },
  { ask: "d", dt: 8 },
  { ask: "t", d: 2040 },
  { ask: "d", dt: 2.5 },
  { ask: "t", d: 5100 },
  { ask: "d", dt: 12 },
  { ask: "t", d: 1020 },
];

const lightAndSound: KnowledgePointDef = {
  id: "lightning-and-thunder",
  title: t("Lightning and thunder", "闪电和雷声"),
  explanation: t(
    `Lightning and its thunder start together. The light arrives almost at once, since a few kilometres take light only about $10^{-5}\\ \\mathrm{s}$; the sound travels at about $340\\ \\mathrm{m/s}$. So the gap between seeing and hearing is the sound's travel time:
$$d = v_{\\text{sound}}\\,\\Delta t = 340\\ \\mathrm{m/s} \\times \\Delta t.$$
Thunder $3\\ \\mathrm{s}$ after the flash: the storm is $1020\\ \\mathrm{m}$ away.

> **Watch out.** Light is so fast that its travel time can be left out: the whole gap belongs to the sound.`,
    `闪电和雷声同时产生。光几乎立刻到达，传播几千米只需约 $10^{-5}\\ \\mathrm{s}$；声音的速度约为 $340\\ \\mathrm{m/s}$。所以看到闪电到听到雷声的时间差，就是声音传播的时间：
$$d = v_{\\text{声}}\\,\\Delta t = 340\\ \\mathrm{m/s} \\times \\Delta t$$
看到闪电 $3\\ \\mathrm{s}$ 后听到雷声：雷电发生在 $1020\\ \\mathrm{m}$ 外。

> **注意。** 光速很大，光传播的时间可以忽略不计：时间差全部是声音传播的时间。`,
  ),
  generate(rng) {
    const c = rng.cycle(lightningCases);
    if (c.ask === "d") {
      const ans = n(340).mul(n(c.dt));
      return quantityProblem({
        prompt: t(
          `Thunder is heard $${show(c.dt)}\\ \\mathrm{s}$ after a flash of lightning is seen. How far away is the lightning? (Sound travels at $340\\ \\mathrm{m/s}$.)`,
          `看到闪电后 $${show(c.dt)}\\ \\mathrm{s}$ 听到雷声。闪电发生在多远处？（声速取 $340\\ \\mathrm{m/s}$）`,
        ),
        answer: ans,
        unit: "m",
        mistakes: [
          {
            value: n(3e8).mul(n(c.dt)),
            why: t("The time is the sound's travel time, not the light's.", "这段时间是声音传播的时间，不是光的。"),
          },
          { value: ans.div(n(2)), why: t("The sound travels one way only; do not halve.", "声音只传播一次，不用除以 2。") },
        ],
        solution: withCheck(
          t(
            `The light arrives almost at once, so the sound takes the whole $${show(c.dt)}\\ \\mathrm{s}$:\n\n$d = 340 \\times ${show(c.dt)} = ${qty(ans, "m")}$.`,
            `光几乎立刻到达，声音用了全部 $${show(c.dt)}\\ \\mathrm{s}$：\n\n$d = 340 \\times ${show(c.dt)} = ${qty(ans, "m")}$。`,
          ),
          t(
            `Light covers $${show(ans)}\\ \\mathrm{m}$ in $\\dfrac{${show(ans)}}{3 \\times 10^{8}} \\approx ${show(ans.div(n(3e8)))}\\ \\mathrm{s}$, far too short to matter. ✓`,
            `光传播 $${show(ans)}\\ \\mathrm{m}$ 只需 $\\dfrac{${show(ans)}}{3 \\times 10^{8}} \\approx ${show(ans.div(n(3e8)))}\\ \\mathrm{s}$，可以忽略。✓`,
          ),
        ),
      });
    }
    const ans = n(c.d).div(n(340));
    return quantityProblem({
      prompt: t(
        `Lightning strikes $${show(c.d)}\\ \\mathrm{m}$ away. How long after seeing the flash is the thunder heard? (Sound travels at $340\\ \\mathrm{m/s}$.)`,
        `闪电发生在 $${show(c.d)}\\ \\mathrm{m}$ 外。看到闪电后多长时间听到雷声？（声速取 $340\\ \\mathrm{m/s}$）`,
      ),
      answer: ans,
      unit: "s",
      mistakes: [
        {
          value: n(c.d).div(n(3e8)),
          why: t("That is the light's travel time; the delay is the sound's.", "这是光传播的时间；时间差是声音造成的。"),
        },
        { value: ans.mul(n(2)), why: t("The sound travels one way only.", "声音只传播一次。") },
      ],
      solution: withCheck(
        t(
          `The flash is seen almost at once; the thunder takes $\\Delta t = \\dfrac{d}{v} = \\dfrac{${show(c.d)}}{340} = ${qty(ans, "s")}$.\n\nThat is the gap between them.`,
          `闪电几乎立刻被看到；雷声需要 $\\Delta t = \\dfrac{d}{v} = \\dfrac{${show(c.d)}}{340} = ${qty(ans, "s")}$。\n\n这就是两者的时间差。`,
        ),
        t(`$340 \\times ${show(ans)} = ${show(c.d)}\\ \\mathrm{m}$. ✓`, `$340 \\times ${show(ans)} = ${show(c.d)}\\ \\mathrm{m}$。✓`),
      ),
    });
  },
};

export const signalTimingMiddle: TopicDef = {
  id: "signal-timing-middle",
  title: t("Timing Electromagnetic Signals", "电磁波传播的时间与距离"),
  summary: t(
    "Find a distance from a radar echo, the delay of a signal through a satellite or across space, and the distance of lightning from its thunder.",
    "由雷达回波求距离，计算信号经卫星或在太空中传播的时间，并由雷声求闪电的距离。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnetic-waves-middle"],
  encompasses: [],
  intro: t(
    `Electromagnetic waves are the fastest things there are: $3 \\times 10^{5}$ kilometres every second. Fast as that is, it can be timed.

Radar times the echo of a pulse and halves the round trip to find an aircraft. A call through a satellite $36\\,000$ kilometres up carries a pause of a quarter of a second each way. A command to a rover on Mars takes minutes to arrive.

On the ground the speed of light is so great that it barely counts at all: when lightning flashes, the light is here at once, and the delay before the thunder belongs entirely to sound.`,
    `电磁波是最快的：每秒 $3 \\times 10^{5}$ 千米。尽管如此，它的传播时间仍然可以测出来。

雷达测出脉冲回波的时间，取往返时间的一半就能求出飞机的距离。经 $36\\,000$ 千米高的卫星通话，每个方向都有约四分之一秒的停顿。给火星车的指令要几分钟才能到达。

在地面上，光速大到可以忽略不计：闪电一亮，光立刻就到了，听到雷声前的那段时间全是声音传播的时间。`,
  ),
  knowledgePoints: [radarEcho, signalDelay, lightAndSound],
};

// Using solar energy

const solarHeaterCases: readonly { readonly E: number; readonly eta: number; readonly m: number }[] = [
  { E: 2.1e7, eta: 0.4, m: 50 },
  { E: 1.68e7, eta: 0.5, m: 100 },
  { E: 4.2e7, eta: 0.5, m: 200 },
  { E: 1.26e7, eta: 0.5, m: 50 },
  { E: 2.52e7, eta: 0.6, m: 100 },
  { E: 8.4e6, eta: 0.5, m: 40 },
  { E: 3.36e7, eta: 0.5, m: 80 },
  { E: 2.8e7, eta: 0.6, m: 100 },
  { E: 1.05e7, eta: 0.4, m: 25 },
  { E: 6.3e7, eta: 0.4, m: 200 },
  { E: 4.2e7, eta: 0.6, m: 120 },
  { E: 1.4e7, eta: 0.6, m: 50 },
];

const solarHeater: KnowledgePointDef = {
  id: "solar-water-heater",
  title: t("Heating water with the Sun", "太阳能热水器"),
  explanation: t(
    `A solar water heater takes in only part of the sunlight falling on it. With efficiency $\\eta$, the water gains $Q = \\eta E$, and then $Q = cm\\Delta t$ gives the rise in temperature:
$$\\Delta t = \\dfrac{\\eta E}{cm}.$$
$E = 2.1 \\times 10^{7}\\ \\mathrm{J}$ at $40\\%$ heating $50\\ \\mathrm{kg}$ of water: $\\Delta t = \\dfrac{8.4 \\times 10^{6}}{4.2 \\times 10^{3} \\times 50} = 40\\ ^{\\circ}\\mathrm{C}$.

> **Watch out.** Only $\\eta E$ goes into the water; using all of $E$ overstates the rise.`,
    `太阳能热水器只吸收照射到它上面的一部分太阳能。效率为 $\\eta$ 时，水吸收的热量 $Q = \\eta E$，再由 $Q = cm\\Delta t$ 求出升高的温度：
$$\\Delta t = \\dfrac{\\eta E}{cm}$$
$E = 2.1 \\times 10^{7}\\ \\mathrm{J}$，效率 $40\\%$，加热 $50\\ \\mathrm{kg}$ 水：$\\Delta t = \\dfrac{8.4 \\times 10^{6}}{4.2 \\times 10^{3} \\times 50} = 40\\ ^{\\circ}\\mathrm{C}$。

> **注意。** 只有 $\\eta E$ 被水吸收；用全部的 $E$ 计算，升高的温度就偏大了。`,
  ),
  generate(rng) {
    const c = rng.cycle(solarHeaterCases);
    const Q = n(c.E).mul(n(c.eta));
    const ans = Q.div(n(4200).mul(n(c.m)));
    return quantityProblem({
      prompt: t(
        `In a day, $${show(c.E)}\\ \\mathrm{J}$ of sunlight falls on a solar water heater, which passes $${show(c.eta * 100)}\\%$ of it to the $${c.m}\\ \\mathrm{kg}$ of water inside. By how much does the water's temperature rise? ($c_{\\text{water}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$)`,
        `一天内照射到太阳能热水器上的太阳能为 $${show(c.E)}\\ \\mathrm{J}$，其中 $${show(c.eta * 100)}\\%$ 被热水器中 $${c.m}\\ \\mathrm{kg}$ 的水吸收。水的温度升高多少？（$c_{\\text{水}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$）`,
      ),
      answer: ans,
      unit: "°C",
      mistakes: [
        {
          value: n(c.E).div(n(4200).mul(n(c.m))),
          why: t("Only part of the sunlight reaches the water: multiply by the efficiency.", "只有一部分太阳能被水吸收，要乘效率。"),
        },
      ],
      solution: withCheck(
        t(
          `The water gains $Q = \\eta E = ${show(c.eta)} \\times ${show(c.E)} = ${qty(Q, "J")}$.\n\n$\\Delta t = \\dfrac{Q}{cm} = \\dfrac{${show(Q)}}{4.2 \\times 10^{3} \\times ${c.m}} = ${qty(ans, "°C")}$.`,
          `水吸收的热量 $Q = \\eta E = ${show(c.eta)} \\times ${show(c.E)} = ${qty(Q, "J")}$。\n\n$\\Delta t = \\dfrac{Q}{cm} = \\dfrac{${show(Q)}}{4.2 \\times 10^{3} \\times ${c.m}} = ${qty(ans, "°C")}$。`,
        ),
        t(
          `$4.2 \\times 10^{3} \\times ${c.m} \\times ${show(ans)} = ${show(Q)}\\ \\mathrm{J}$, the heat the water gained. ✓`,
          `$4.2 \\times 10^{3} \\times ${c.m} \\times ${show(ans)} = ${show(Q)}\\ \\mathrm{J}$，正是水吸收的热量。✓`,
        ),
      ),
    });
  },
};

const panelCases: readonly { readonly I: number; readonly A: number; readonly eta: number }[] = [
  { I: 1000, A: 2, eta: 0.2 },
  { I: 800, A: 1.5, eta: 0.15 },
  { I: 1000, A: 0.5, eta: 0.18 },
  { I: 600, A: 2, eta: 0.2 },
  { I: 1000, A: 4, eta: 0.15 },
  { I: 900, A: 2, eta: 0.2 },
  { I: 500, A: 3, eta: 0.16 },
  { I: 1000, A: 1.2, eta: 0.25 },
  { I: 800, A: 2.5, eta: 0.2 },
  { I: 700, A: 2, eta: 0.15 },
  { I: 1000, A: 10, eta: 0.2 },
  { I: 750, A: 4, eta: 0.2 },
];

const panelOutput: KnowledgePointDef = {
  id: "output-of-a-solar-panel",
  title: t("The output of a solar panel", "太阳能电池板的输出功率"),
  explanation: t(
    `A solar panel turns sunlight straight into electricity. Sunlight brings a power per square metre; the panel catches it over its area and turns a fraction $\\eta$ into electrical power:
$$P_{\\text{elec}} = \\eta \\times P_{1\\,\\mathrm{m^2}} \\times S.$$
In sunlight of $1000\\ \\mathrm{W/m^2}$, a $2\\ \\mathrm{m^2}$ panel at $20\\%$ gives $0.2 \\times 1000 \\times 2 = 400\\ \\mathrm{W}$.

> **Watch out.** Multiply by the **area** first: the sunlight's figure is for **one** square metre.`,
    `太阳能电池板把太阳能直接转化为电能。太阳光每平方米提供一定的功率，电池板在它的面积上接收，并把其中 $\\eta$ 转化为电功率：
$$P_{\\text{电}} = \\eta \\times P_{1\\,\\mathrm{m^2}} \\times S$$
在 $1000\\ \\mathrm{W/m^2}$ 的阳光下，面积 $2\\ \\mathrm{m^2}$、效率 $20\\%$ 的电池板输出 $0.2 \\times 1000 \\times 2 = 400\\ \\mathrm{W}$。

> **注意。** 要乘**面积**：阳光的功率数据是指**每**平方米的。`,
  ),
  generate(rng) {
    const c = rng.cycle(panelCases);
    const inP = n(c.I).mul(n(c.A));
    const ans = inP.mul(n(c.eta));
    return quantityProblem({
      prompt: t(
        `Sunlight brings $${c.I}\\ \\mathrm{W}$ to each square metre of a solar panel of area $${show(c.A)}\\ \\mathrm{m^2}$. The panel turns $${show(c.eta * 100)}\\%$ of it into electricity. What electrical power does it give?`,
        `阳光照射到每平方米上的功率为 $${c.I}\\ \\mathrm{W}$，太阳能电池板面积为 $${show(c.A)}\\ \\mathrm{m^2}$，能把其中 $${show(c.eta * 100)}\\%$ 转化为电能。它输出的电功率是多少？`,
      ),
      answer: ans,
      unit: "W",
      mistakes: [
        {
          value: inP,
          why: t(
            "That is all the sunlight on the panel; only a fraction becomes electricity.",
            "这是照到电池板上的全部太阳能功率，只有一部分转化为电能。",
          ),
        },
        { value: n(c.I).mul(n(c.eta)), why: t("That is for one square metre; multiply by the area.", "这是每平方米的，还要乘面积。") },
      ],
      solution: withCheck(
        t(
          `The sunlight on the panel: $${c.I} \\times ${show(c.A)} = ${qty(inP, "W")}$.\n\nThe electrical power: $${show(c.eta)} \\times ${show(inP)} = ${qty(ans, "W")}$.`,
          `照到电池板上的功率：$${c.I} \\times ${show(c.A)} = ${qty(inP, "W")}$。\n\n输出电功率：$${show(c.eta)} \\times ${show(inP)} = ${qty(ans, "W")}$。`,
        ),
        t(
          `$\\dfrac{${show(ans)}}{${show(inP)}} = ${show(c.eta)}$, the efficiency given. ✓`,
          `$\\dfrac{${show(ans)}}{${show(inP)}} = ${show(c.eta)}$，与已知效率相符。✓`,
        ),
      ),
    });
  },
};

const coalCases: readonly { readonly m: number; readonly dt: number }[] = [
  { m: 100, dt: 50 },
  { m: 200, dt: 30 },
  { m: 150, dt: 40 },
  { m: 80, dt: 50 },
  { m: 120, dt: 50 },
  { m: 300, dt: 40 },
  { m: 60, dt: 50 },
  { m: 250, dt: 40 },
  { m: 50, dt: 40 },
  { m: 200, dt: 45 },
  { m: 100, dt: 25 },
  { m: 150, dt: 60 },
];

const coalSaved: KnowledgePointDef = {
  id: "fuel-saved-by-solar-heating",
  title: t("Fuel saved by solar heating", "太阳能热水器节约的燃料"),
  explanation: t(
    `Every joule the Sun puts into the water is a joule that need not come from burning fuel. The heat the water gains is $Q = cm\\Delta t$; burning fuel of heat value $q$ gives that much heat from a mass
$$m_{\\text{fuel}} = \\dfrac{Q}{q}.$$
$100\\ \\mathrm{kg}$ of water warmed by $50\\ ^{\\circ}\\mathrm{C}$ gains $2.1 \\times 10^{7}\\ \\mathrm{J}$; with coal of $q = 3.0 \\times 10^{7}\\ \\mathrm{J/kg}$ fully burned, that is $0.7\\ \\mathrm{kg}$ of coal.

> **Watch out.** There are two masses: the water's goes into $Q = cm\\Delta t$; the coal's is the answer.`,
    `太阳每给水提供一焦耳热量，就可以少烧一焦耳的燃料。水吸收的热量 $Q = cm\\Delta t$；热值为 $q$ 的燃料完全燃烧放出这么多热量需要的质量为
$$m_{\\text{燃料}} = \\dfrac{Q}{q}$$
$100\\ \\mathrm{kg}$ 水升高 $50\\ ^{\\circ}\\mathrm{C}$ 吸收 $2.1 \\times 10^{7}\\ \\mathrm{J}$；用热值 $q = 3.0 \\times 10^{7}\\ \\mathrm{J/kg}$ 的煤完全燃烧来提供，需要 $0.7\\ \\mathrm{kg}$ 煤。

> **注意。** 题中有两个质量：水的质量用于 $Q = cm\\Delta t$，煤的质量才是答案。`,
  ),
  generate(rng) {
    const c = rng.cycle(coalCases);
    const Q = n(4200).mul(n(c.m)).mul(n(c.dt));
    const ans = Q.div(n(3e7));
    return quantityProblem({
      prompt: t(
        `A solar water heater warms $${c.m}\\ \\mathrm{kg}$ of water by $${c.dt}\\ ^{\\circ}\\mathrm{C}$. How much coal ($q = 3.0 \\times 10^{7}\\ \\mathrm{J/kg}$), burned completely, would give the same heat? ($c_{\\text{water}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$)`,
        `太阳能热水器把 $${c.m}\\ \\mathrm{kg}$ 的水加热，温度升高了 $${c.dt}\\ ^{\\circ}\\mathrm{C}$。这些热量相当于完全燃烧多少千克煤（$q = 3.0 \\times 10^{7}\\ \\mathrm{J/kg}$）放出的热量？（$c_{\\text{水}} = 4.2 \\times 10^{3}\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$）`,
      ),
      answer: ans,
      unit: "kg",
      mistakes: [
        {
          value: Q.div(n(4200)),
          why: t("Divide the heat by the coal's heat value, not by the water's specific heat.", "要用热量除以煤的热值，而不是水的比热容。"),
        },
        {
          value: ans.mul(n(10)),
          why: t("Check the powers of ten in $q = 3.0 \\times 10^{7}$.", "检查 $q = 3.0 \\times 10^{7}$ 中的数量级。"),
        },
      ],
      solution: withCheck(
        t(
          `The water gains $Q = cm\\Delta t = 4.2 \\times 10^{3} \\times ${c.m} \\times ${c.dt} = ${qty(Q, "J")}$.\n\n$m_{\\text{coal}} = \\dfrac{Q}{q} = \\dfrac{${show(Q)}}{3.0 \\times 10^{7}} = ${qty(ans, "kg")}$.`,
          `水吸收的热量 $Q = cm\\Delta t = 4.2 \\times 10^{3} \\times ${c.m} \\times ${c.dt} = ${qty(Q, "J")}$。\n\n$m_{\\text{煤}} = \\dfrac{Q}{q} = \\dfrac{${show(Q)}}{3.0 \\times 10^{7}} = ${qty(ans, "kg")}$。`,
        ),
        t(
          `$${show(ans)}\\ \\mathrm{kg} \\times 3.0 \\times 10^{7}\\ \\mathrm{J/kg} = ${show(Q)}\\ \\mathrm{J}$, the heat the water gained. ✓`,
          `$${show(ans)}\\ \\mathrm{kg} \\times 3.0 \\times 10^{7}\\ \\mathrm{J/kg} = ${show(Q)}\\ \\mathrm{J}$，正是水吸收的热量。✓`,
        ),
      ),
    });
  },
};

export const solarEnergyMiddle: TopicDef = {
  id: "solar-energy-middle",
  title: t("Using Solar Energy", "太阳能的利用"),
  summary: t(
    "Work out how much a solar water heater warms its water, the output of a solar panel, and the fuel that solar heating saves.",
    "计算太阳能热水器使水升高的温度、太阳能电池板的输出功率，以及太阳能加热节约的燃料。",
  ),
  strand: "thermal",
  prerequisites: ["energy-sources-middle"],
  encompasses: [],
  intro: t(
    `Sunlight pours about a kilowatt onto every square metre of ground at noon on a clear day. Two devices on rooftops catch it in different ways.

A solar water heater turns light into heat: its dark tubes absorb part of the sunlight and pass it to the water, and $Q = cm\\Delta t$ says how warm the water becomes. A solar panel turns light straight into electricity, a fifth or so of what falls on it.

Every joule the Sun provides is one that need not come from coal or gas, which is why sunlight is counted among the renewable sources.`,
    `晴天正午，阳光照射到地面上每平方米的功率约为一千瓦。屋顶上有两种装置以不同的方式利用它。

太阳能热水器把光转化为内能：黑色的集热管吸收一部分阳光，再传给水，由 $Q = cm\\Delta t$ 可以算出水的温度升高多少。太阳能电池板把光直接转化为电能，大约是照射到它上面的五分之一。

太阳提供的每一焦耳能量，都可以少用一焦耳的煤或天然气，所以太阳能是可再生能源。`,
  ),
  knowledgePoints: [solarHeater, panelOutput, coalSaved],
};

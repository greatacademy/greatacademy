import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
const miss = (x: number, en: string, zh: string) => ({ value: num(x), why: t(en, zh) });
const R = 8.31;
const kB = 1.38e-23;

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly { readonly value: Q; readonly why: Text }[];
  readonly reason: Text;
  readonly check: Text;
  readonly figure?: Figure;
}

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const p = quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(w.mistakes && { mistakes: w.mistakes }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

// Thermal expansion

interface Material {
  readonly name: Text;
  readonly alpha: number;
}

const steel: Material = { name: t("steel", "钢"), alpha: 1.2e-5 };
const aluminium: Material = { name: t("aluminium", "铝"), alpha: 2.3e-5 };
const copper: Material = { name: t("copper", "铜"), alpha: 1.7e-5 };
const brass: Material = { name: t("brass", "黄铜"), alpha: 1.9e-5 };
const concrete: Material = { name: t("concrete", "混凝土"), alpha: 1.2e-5 };
const glass: Material = { name: t("ordinary glass", "普通玻璃"), alpha: 9e-6 };
const pyrex: Material = { name: t("borosilicate glass", "硼硅玻璃"), alpha: 3.3e-6 };

/** sci writes a coefficient such as 1.2 × 10⁻⁵ as LaTeX. */
const sci = (x: number): string => show(num(x), 3);

const linearCases: readonly { m: Material; what: Text; L: number; T1: number; T2: number }[] = [
  { m: steel, what: t("A steel rail", "钢轨"), L: 25, T1: -10, T2: 40 },
  { m: aluminium, what: t("An aluminium rod", "铝棒"), L: 2, T1: 20, T2: 120 },
  { m: concrete, what: t("A concrete bridge deck", "混凝土桥面"), L: 300, T1: -15, T2: 35 },
  { m: copper, what: t("A copper water pipe", "铜水管"), L: 12, T1: 15, T2: 80 },
  { m: brass, what: t("A brass rod", "黄铜棒"), L: 1.5, T1: 20, T2: 220 },
  { m: steel, what: t("The steel span of a bridge", "钢桥的一跨"), L: 120, T1: -20, T2: 45 },
  { m: aluminium, what: t("An aluminium window frame", "铝窗框"), L: 3, T1: 5, T2: 55 },
  { m: copper, what: t("A copper overhead wire", "架空铜线"), L: 50, T1: -5, T2: 35 },
  { m: concrete, what: t("A concrete pavement slab", "混凝土路面板"), L: 6, T1: 0, T2: 50 },
  { m: brass, what: t("A brass pendulum rod", "黄铜摆杆"), L: 0.99, T1: 15, T2: 30 },
  { m: steel, what: t("A steel measuring tape", "钢卷尺"), L: 30, T1: 20, T2: 38 },
];

const linearKP = quantityKP(
  "linear-thermal-expansion",
  t("Linear expansion", "线膨胀"),
  t(
    `Heated, the atoms of a solid vibrate further apart and it grows. For a moderate change of temperature, each length grows in proportion to itself and to the rise:

$$\\Delta L = \\alpha L_0\\,\\Delta T,$$

where $\\alpha$ is the **coefficient of linear expansion**, in $\\mathrm{K^{-1}}$: about $1.2 \\times 10^{-5}$ for steel and concrete, $2.3 \\times 10^{-5}$ for aluminium. A rise of one kelvin is a rise of one degree Celsius.

> **Watch out.** Use the change of temperature, not the final temperature, and remember that $\\alpha$ is tiny: a 25 m steel rail grows by millimetres, not metres.`,
    `受热时，固体中的原子振动幅度增大、彼此距离变大，固体就膨胀了。温度变化不大时，各个长度的增量与原长和温度的升高成正比：

$$\\Delta L = \\alpha L_0\\,\\Delta T，$$

其中 $\\alpha$ 是**线膨胀系数**，单位 $\\mathrm{K^{-1}}$：钢和混凝土约为 $1.2 \\times 10^{-5}$，铝为 $2.3 \\times 10^{-5}$。温度升高 1 K 就是升高 1 °C。

> **注意。** 要用温度的变化量，而不是末温度；$\\alpha$ 很小：25 m 长的钢轨只伸长几毫米，而不是几米。`,
  ),
  linearCases,
  ({ m, what, L, T1, T2 }) => {
    const dT = T2 - T1;
    const dL = m.alpha * L * dT;
    return {
      prompt: t(
        `${what.en}, $${L}\\ \\mathrm{m}$ long at $${T1}\\ {}^{\\circ}\\mathrm{C}$, warms to $${T2}\\ {}^{\\circ}\\mathrm{C}$. By how many millimetres does it lengthen? For ${m.name.en}, $\\alpha = ${sci(m.alpha)}\\ \\mathrm{K^{-1}}$.`,
        `${what["zh-CN"]}在 $${T1}\\ {}^{\\circ}\\mathrm{C}$ 时长 $${L}\\ \\mathrm{m}$，温度升到 $${T2}\\ {}^{\\circ}\\mathrm{C}$。它伸长多少毫米？${m.name["zh-CN"]}的 $\\alpha = ${sci(m.alpha)}\\ \\mathrm{K^{-1}}$。`,
      ),
      answer: dL * 1000,
      unit: "mm",
      mistakes: [
        miss(m.alpha * L * T2 * 1000, "Use the change of temperature, not the final temperature.", "要用温度的变化量，而不是末温度。"),
        miss(3 * dL * 1000, "3α is for volume; a length grows by α.", "3α 用于体积；长度用 α。"),
        miss(dL, "ΔL comes out in metres: 1 m = 1000 mm.", "ΔL 的单位是米：1 m = 1000 mm。"),
      ],
      reason: t(
        `$\\Delta T = ${T2} - ${T1 < 0 ? `(${T1})` : T1} = ${dT}\\ \\mathrm{K}$, so $\\Delta L = \\alpha L_0\\Delta T = ${sci(m.alpha)} \\times ${L} \\times ${dT} = ${qv(dL, "m")} = ${qv(dL * 1000, "mm")}$.`,
        `$\\Delta T = ${T2} - ${T1 < 0 ? `(${T1})` : T1} = ${dT}\\ \\mathrm{K}$，所以 $\\Delta L = \\alpha L_0\\Delta T = ${sci(m.alpha)} \\times ${L} \\times ${dT} = ${qv(dL, "m")} = ${qv(dL * 1000, "mm")}$。`,
      ),
      check: t(
        `The fractional change $\\Delta L/L_0 = ${sh(dL / L)}$ is far below 1, as it should be. ✓`,
        `相对变化 $\\Delta L/L_0 = ${sh(dL / L)}$ 远小于 1，合理。✓`,
      ),
    };
  },
);

const volumeCases: readonly { m: Material; what: Text; V: number; dT: number }[] = [
  { m: steel, what: t("A steel tank", "钢罐"), V: 2, dT: 40 },
  { m: aluminium, what: t("An aluminium block", "铝块"), V: 0.001, dT: 100 },
  { m: copper, what: t("A copper sphere", "铜球"), V: 5e-4, dT: 300 },
  { m: brass, what: t("A brass cylinder", "黄铜圆柱"), V: 0.002, dT: 150 },
  { m: concrete, what: t("A concrete block", "混凝土块"), V: 1.5, dT: 30 },
  { m: glass, what: t("A glass flask", "玻璃烧瓶"), V: 0.0005, dT: 80 },
  { m: steel, what: t("A steel ball bearing", "钢珠"), V: 2e-6, dT: 200 },
  { m: aluminium, what: t("An aluminium can", "铝罐"), V: 3.3e-4, dT: 60 },
  { m: copper, what: t("A copper boiler", "铜锅炉"), V: 0.05, dT: 90 },
  { m: pyrex, what: t("A borosilicate beaker", "硼硅玻璃烧杯"), V: 0.001, dT: 80 },
  { m: brass, what: t("A brass weight", "黄铜砝码"), V: 1.2e-4, dT: 50 },
];

const volumeKP = quantityKP(
  "volume-thermal-expansion",
  t("Volume expansion", "体膨胀"),
  t(
    `A solid grows in every direction. A cube of side $L$ becomes $L(1 + \\alpha\\Delta T)$ on each side, so its volume becomes $L^3(1 + \\alpha\\Delta T)^3 \\approx L^3(1 + 3\\alpha\\Delta T)$:

$$\\Delta V = \\beta V_0\\,\\Delta T, \\qquad \\beta = 3\\alpha.$$

A hollow body expands as if it were solid: the hole inside grows with it.

> **Watch out.** For a volume use $\\beta = 3\\alpha$, not $\\alpha$. Convert the volume: $1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$.`,
    `固体在各个方向上都膨胀。边长为 $L$ 的立方体每条边变为 $L(1 + \\alpha\\Delta T)$，体积变为 $L^3(1 + \\alpha\\Delta T)^3 \\approx L^3(1 + 3\\alpha\\Delta T)$：

$$\\Delta V = \\beta V_0\\,\\Delta T，\\qquad \\beta = 3\\alpha。$$

空心物体像实心的一样膨胀：内部的空腔也随之变大。

> **注意。** 体积要用 $\\beta = 3\\alpha$，而不是 $\\alpha$。注意换算体积：$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$。`,
  ),
  volumeCases,
  ({ m, what, V, dT }) => {
    const dV = 3 * m.alpha * V * dT;
    return {
      prompt: t(
        `${what.en} has a volume of $${qv(V, "m^3")}$. By how many cubic centimetres does its volume grow when it is heated by $${dT}\\ \\mathrm{K}$? For ${m.name.en}, $\\alpha = ${sci(m.alpha)}\\ \\mathrm{K^{-1}}$.`,
        `${what["zh-CN"]}的体积为 $${qv(V, "m^3")}$。温度升高 $${dT}\\ \\mathrm{K}$ 时，它的体积增大多少立方厘米？${m.name["zh-CN"]}的 $\\alpha = ${sci(m.alpha)}\\ \\mathrm{K^{-1}}$。`,
      ),
      answer: dV * 1e6,
      unit: "cm^3",
      mistakes: [
        miss(m.alpha * V * dT * 1e6, "For volume, β = 3α.", "体膨胀系数 β = 3α。"),
        miss(m.alpha ** 3 * V * dT * 1e6, "β = 3α, not α³.", "β = 3α，不是 α³。"),
      ],
      reason: t(
        `$\\beta = 3\\alpha = ${sci(3 * m.alpha)}\\ \\mathrm{K^{-1}}$, so $\\Delta V = \\beta V_0\\Delta T = ${sci(3 * m.alpha)} \\times ${sh(V)} \\times ${dT} = ${qv(dV, "m^3")} = ${qv(dV * 1e6, "cm^3")}$.`,
        `$\\beta = 3\\alpha = ${sci(3 * m.alpha)}\\ \\mathrm{K^{-1}}$，所以 $\\Delta V = \\beta V_0\\Delta T = ${sci(3 * m.alpha)} \\times ${sh(V)} \\times ${dT} = ${qv(dV, "m^3")} = ${qv(dV * 1e6, "cm^3")}$。`,
      ),
      check: t(
        `Each side grows by the fraction $\\alpha\\Delta T = ${sh(m.alpha * dT)}$, and $(1 + ${sh(m.alpha * dT)})^3 - 1 \\approx ${sh(3 * m.alpha * dT)}$. ✓`,
        `每条边增大的比例为 $\\alpha\\Delta T = ${sh(m.alpha * dT)}$，$(1 + ${sh(m.alpha * dT)})^3 - 1 \\approx ${sh(3 * m.alpha * dT)}$。✓`,
      ),
    };
  },
);

interface Liquid {
  readonly name: Text;
  readonly beta: number;
}

const water: Liquid = { name: t("water", "水"), beta: 2.1e-4 };
const ethanol: Liquid = { name: t("ethanol", "酒精"), beta: 1.1e-3 };
const petrol: Liquid = { name: t("petrol", "汽油"), beta: 9.5e-4 };
const mercury: Liquid = { name: t("mercury", "水银"), beta: 1.8e-4 };
const glycerine: Liquid = { name: t("glycerine", "甘油"), beta: 5e-4 };

const overflowCases: readonly { l: Liquid; c: Material; can: Text; V: number; dT: number }[] = [
  { l: petrol, c: steel, can: t("a steel fuel can", "钢制油桶"), V: 20, dT: 25 },
  { l: water, c: glass, can: t("a glass flask", "玻璃烧瓶"), V: 1, dT: 60 },
  { l: ethanol, c: pyrex, can: t("a borosilicate flask", "硼硅玻璃烧瓶"), V: 0.5, dT: 30 },
  { l: mercury, c: glass, can: t("a glass bulb", "玻璃泡"), V: 0.2, dT: 80 },
  { l: glycerine, c: aluminium, can: t("an aluminium cup", "铝杯"), V: 0.25, dT: 50 },
  { l: petrol, c: aluminium, can: t("an aluminium tank", "铝油箱"), V: 60, dT: 20 },
  { l: water, c: copper, can: t("a copper kettle", "铜壶"), V: 1.5, dT: 75 },
  { l: ethanol, c: glass, can: t("a glass bottle", "玻璃瓶"), V: 0.75, dT: 15 },
  { l: mercury, c: steel, can: t("a steel flask", "钢瓶"), V: 2, dT: 100 },
  { l: glycerine, c: pyrex, can: t("a borosilicate beaker", "硼硅玻璃烧杯"), V: 0.4, dT: 40 },
  { l: water, c: steel, can: t("a steel boiler", "钢锅炉"), V: 50, dT: 70 },
];

const overflowKP = quantityKP(
  "overflow-from-a-heated-container",
  t("Overflow from a heated container", "受热容器中液体的溢出"),
  t(
    `Liquids have no shape of their own, so only their volume expansion counts, with coefficients much larger than solids': about $2.1 \\times 10^{-4}\\ \\mathrm{K^{-1}}$ for water near room temperature, $1.1 \\times 10^{-3}\\ \\mathrm{K^{-1}}$ for ethanol.

When a container brimful of liquid is heated, both expand. The container's inside grows as if it were solid, by $3\\alpha V_0\\Delta T$; the liquid by $\\beta V_0\\Delta T$. What spills is the difference:

$$\\Delta V_{\\text{spill}} = (\\beta - 3\\alpha)V_0\\,\\Delta T.$$

> **Watch out.** The container expands too; it holds more when warm, so less spills than the liquid's own expansion.`,
    `液体没有固定的形状，只考虑体膨胀，且体膨胀系数比固体大得多：室温附近水约为 $2.1 \\times 10^{-4}\\ \\mathrm{K^{-1}}$，酒精为 $1.1 \\times 10^{-3}\\ \\mathrm{K^{-1}}$。

把装满液体的容器加热，两者都膨胀。容器内腔像实心体一样增大 $3\\alpha V_0\\Delta T$；液体增大 $\\beta V_0\\Delta T$。溢出的是两者之差：

$$\\Delta V_{\\text{溢}} = (\\beta - 3\\alpha)V_0\\,\\Delta T。$$

> **注意。** 容器也会膨胀，受热后容积变大，所以溢出的比液体自身的膨胀量少。`,
  ),
  overflowCases,
  ({ l, c, can, V, dT }) => {
    const spill = (l.beta - 3 * c.alpha) * V * dT;
    return {
      prompt: t(
        `${can.en.charAt(0).toUpperCase()}${can.en.slice(1)} is filled to the brim with $${V}\\ \\mathrm{L}$ of ${l.name.en}, and both are warmed by $${dT}\\ \\mathrm{K}$. How many millilitres spill? For ${l.name.en} $\\beta = ${sci(l.beta)}\\ \\mathrm{K^{-1}}$; for ${c.name.en} $\\alpha = ${sci(c.alpha)}\\ \\mathrm{K^{-1}}$.`,
        `${can["zh-CN"]}装满 $${V}\\ \\mathrm{L}$ ${l.name["zh-CN"]}，两者一起升温 $${dT}\\ \\mathrm{K}$。溢出多少毫升？${l.name["zh-CN"]}的 $\\beta = ${sci(l.beta)}\\ \\mathrm{K^{-1}}$；${c.name["zh-CN"]}的 $\\alpha = ${sci(c.alpha)}\\ \\mathrm{K^{-1}}$。`,
      ),
      answer: spill * 1000,
      unit: "mL",
      mistakes: [
        miss(l.beta * V * dT * 1000, "The container expands too.", "容器也会膨胀。"),
        miss((l.beta - c.alpha) * V * dT * 1000, "The container's volume grows by 3α, not α.", "容器容积按 3α 增大，不是 α。"),
      ],
      reason: t(
        `$3\\alpha = ${sci(3 * c.alpha)}\\ \\mathrm{K^{-1}}$, so $\\Delta V = (\\beta - 3\\alpha)V_0\\Delta T = (${sci(l.beta)} - ${sci(3 * c.alpha)}) \\times ${V} \\times ${dT} = ${qv(spill, "L")} = ${qv(spill * 1000, "mL")}$.`,
        `$3\\alpha = ${sci(3 * c.alpha)}\\ \\mathrm{K^{-1}}$，所以 $\\Delta V = (\\beta - 3\\alpha)V_0\\Delta T = (${sci(l.beta)} - ${sci(3 * c.alpha)}) \\times ${V} \\times ${dT} = ${qv(spill, "L")} = ${qv(spill * 1000, "mL")}$。`,
      ),
      check: t(
        `The liquid alone grows by $${qv(l.beta * V * dT * 1000, "mL")}$; the container takes up the other $${qv(3 * c.alpha * V * dT * 1000, "mL")}$. ✓`,
        `液体本身增大 $${qv(l.beta * V * dT * 1000, "mL")}$；容器容积增大了另外的 $${qv(3 * c.alpha * V * dT * 1000, "mL")}$。✓`,
      ),
    };
  },
);

/** thermalExpansion is the topic of the linear and volume expansion of solids and liquids on heating. */
export const thermalExpansion: TopicDef = {
  id: "thermal-expansion",
  title: t("Thermal Expansion", "热膨胀"),
  summary: t(
    "Find how much a solid lengthens, ΔL = αL₀ΔT, how much its volume grows with β = 3α, and how much liquid spills from a heated container.",
    "求固体的伸长量 ΔL = αL₀ΔT，用 β = 3α 求体积的增大，并求受热容器中溢出的液体。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-internal-energy", "solids-and-liquids"],
  encompasses: [],
  intro: t(
    `Bridges have gaps in their decks, railway lines are laid with expansion joints, and power lines sag lower on hot days. All of them allow for the same thing: solids grow when heated.

The growth is tiny, a few parts in a hundred thousand for each degree, but it is in proportion to the length and to the rise in temperature, and a long body heated a lot grows by a lot. Liquids expand more still.

In this lesson we calculate the thermal expansion of solids and liquids.`,
    `桥面上留有缝隙，铁轨之间留有伸缩缝，输电线在炎热的日子垂得更低。它们都考虑了同一件事：固体受热会膨胀。

每升高一度，膨胀只有十万分之几，但它与长度和温升成正比，很长的物体温度升高很多时，伸长就很可观。液体膨胀得更多。

这节课计算固体和液体的热膨胀。`,
  ),
  knowledgePoints: [linearKP, volumeKP, overflowKP],
};

// Heat conduction

interface Conductor {
  readonly name: Text;
  readonly k: number;
}

const glassK: Conductor = { name: t("glass", "玻璃"), k: 0.8 };
const brickK: Conductor = { name: t("brick", "砖"), k: 0.6 };
const copperK: Conductor = { name: t("copper", "铜"), k: 400 };
const aluminiumK: Conductor = { name: t("aluminium", "铝"), k: 205 };
const woodK: Conductor = { name: t("wood", "木材"), k: 0.15 };
const steelK: Conductor = { name: t("steel", "钢"), k: 50 };
const foamK: Conductor = { name: t("polystyrene foam", "泡沫塑料"), k: 0.035 };
const concreteK: Conductor = { name: t("concrete", "混凝土"), k: 1.4 };

const conductionCases: readonly { c: Conductor; what: Text; A: number; L: number; dT: number }[] = [
  { c: glassK, what: t("a window pane", "窗玻璃"), A: 1.5, L: 4, dT: 20 },
  { c: brickK, what: t("a brick wall", "砖墙"), A: 12, L: 220, dT: 18 },
  { c: copperK, what: t("the copper base of a pan", "锅的铜底"), A: 0.03, L: 3, dT: 2 },
  { c: aluminiumK, what: t("an aluminium plate", "铝板"), A: 0.2, L: 5, dT: 4 },
  { c: woodK, what: t("a wooden door", "木门"), A: 1.8, L: 40, dT: 15 },
  { c: steelK, what: t("a steel plate", "钢板"), A: 0.5, L: 10, dT: 6 },
  { c: foamK, what: t("the foam wall of a cool box", "泡沫保温箱的箱壁"), A: 0.8, L: 30, dT: 25 },
  { c: concreteK, what: t("a concrete floor slab", "混凝土楼板"), A: 20, L: 150, dT: 8 },
  { c: glassK, what: t("a shop window", "商店橱窗"), A: 6, L: 10, dT: 25 },
  { c: copperK, what: t("a copper bar", "铜棒"), A: 0.0004, L: 500, dT: 80 },
  { c: woodK, what: t("a wooden floor", "木地板"), A: 15, L: 25, dT: 5 },
];

const conductionKP = quantityKP(
  "rate-of-heat-conduction",
  t("The rate of heat conduction", "热传导的速率"),
  t(
    `Heat flows through a slab from its hot face to its cold face at a rate

$$P = \\frac{Q}{t} = \\frac{kA\\,\\Delta T}{L},$$

larger for a bigger area $A$ and a bigger temperature difference $\\Delta T$, smaller for a thicker slab $L$. The **thermal conductivity** $k$, in $\\mathrm{W/(m \\cdot K)}$, is about 400 for copper, 0.8 for glass and 0.035 for foam.

> **Watch out.** Put the thickness in metres: 4 mm is 0.004 m. A thin slab conducts more, so a thickness in millimetres left as it is makes the answer a thousand times too small.`,
    `热量从平板的热面流向冷面，速率为

$$P = \\frac{Q}{t} = \\frac{kA\\,\\Delta T}{L}，$$

面积 $A$ 越大、温差 $\\Delta T$ 越大，传热越快；板越厚（$L$ 越大），传热越慢。**导热系数** $k$ 的单位是 $\\mathrm{W/(m \\cdot K)}$，铜约为 400，玻璃为 0.8，泡沫为 0.035。

> **注意。** 厚度要用米：4 mm 是 0.004 m。板越薄传热越多，若把毫米数直接代入，答案会小一千倍。`,
  ),
  conductionCases,
  ({ c, what, A, L, dT }) => {
    const P = (c.k * A * dT) / (L / 1000);
    return {
      prompt: t(
        `Heat flows through ${what.en} of ${c.name.en}, with $k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$, of area $${A}\\ \\mathrm{m^2}$ and thickness $${L}\\ \\mathrm{mm}$. One face is $${dT}\\ \\mathrm{K}$ warmer than the other. At what rate is heat conducted through it?`,
        `热量通过${what["zh-CN"]}（${c.name["zh-CN"]}），$k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$，面积为 $${A}\\ \\mathrm{m^2}$，厚 $${L}\\ \\mathrm{mm}$。一面比另一面高 $${dT}\\ \\mathrm{K}$。热传导的速率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss((c.k * A * dT) / L, "Put the thickness in metres.", "厚度要换算成米。"),
        miss(c.k * A * dT * (L / 1000), "Divide by the thickness: a thicker slab conducts less.", "要除以厚度：板越厚传热越少。"),
      ],
      reason: t(
        `$L = ${sh(L / 1000)}\\ \\mathrm{m}$, so $P = \\dfrac{kA\\Delta T}{L} = \\dfrac{${c.k} \\times ${A} \\times ${dT}}{${sh(L / 1000)}} = ${qv(P, "W")}$.`,
        `$L = ${sh(L / 1000)}\\ \\mathrm{m}$，所以 $P = \\dfrac{kA\\Delta T}{L} = \\dfrac{${c.k} \\times ${A} \\times ${dT}}{${sh(L / 1000)}} = ${qv(P, "W")}$。`,
      ),
      check: t(
        `The units: $\\mathrm{W/(m \\cdot K)} \\times \\mathrm{m^2} \\times \\mathrm{K} / \\mathrm{m} = \\mathrm{W}$. ✓`,
        `单位：$\\mathrm{W/(m \\cdot K)} \\times \\mathrm{m^2} \\times \\mathrm{K} / \\mathrm{m} = \\mathrm{W}$。✓`,
      ),
    };
  },
);

const layerCases: readonly { a: Conductor; La: number; b: Conductor; Lb: number; A: number; Th: number; Tc: number }[] = [
  { a: brickK, La: 110, b: foamK, Lb: 50, A: 10, Th: 20, Tc: 0 },
  { a: glassK, La: 4, b: woodK, Lb: 12, A: 1.5, Th: 22, Tc: -3 },
  { a: concreteK, La: 200, b: foamK, Lb: 80, A: 30, Th: 21, Tc: -5 },
  { a: woodK, La: 20, b: foamK, Lb: 40, A: 5, Th: 18, Tc: 2 },
  { a: steelK, La: 5, b: foamK, Lb: 25, A: 2, Th: 30, Tc: -18 },
  { a: brickK, La: 220, b: woodK, Lb: 15, A: 8, Th: 20, Tc: 5 },
  { a: copperK, La: 3, b: steelK, Lb: 3, A: 0.04, Th: 120, Tc: 100 },
  { a: concreteK, La: 100, b: brickK, Lb: 110, A: 15, Th: 22, Tc: 2 },
  { a: aluminiumK, La: 2, b: foamK, Lb: 20, A: 0.6, Th: 25, Tc: 4 },
  { a: woodK, La: 30, b: brickK, Lb: 110, A: 12, Th: 19, Tc: -2 },
  { a: glassK, La: 6, b: woodK, Lb: 10, A: 1, Th: 24, Tc: 10 },
];

const layerExplanation = t(
  `Heat passing through two layers in a row, such as brick and foam, goes through each in turn, so in the steady state the **same power $P$ crosses both**. Each layer needs a temperature drop $\\Delta T_i = P\\dfrac{L_i}{k_iA}$, and the drops add up to the whole difference:

$$P = \\frac{A\\,(T_h - T_c)}{\\dfrac{L_1}{k_1} + \\dfrac{L_2}{k_2}}.$$

Each $L/k$ is a layer's **thermal resistance** per unit area, and resistances in a row add, as for resistors in series. The temperature where the layers meet is $T_h - P\\dfrac{L_1}{k_1A}$.

> **Watch out.** Add the resistances $L/k$, not the conductivities: one good insulating layer limits the flow, whatever the other is.`,
  `热量依次通过两层材料（如砖和泡沫）时，在稳定状态下**通过两层的功率 $P$ 相同**。每层需要的温度降为 $\\Delta T_i = P\\dfrac{L_i}{k_iA}$，各层的温度降之和等于总温差：

$$P = \\frac{A\\,(T_h - T_c)}{\\dfrac{L_1}{k_1} + \\dfrac{L_2}{k_2}}。$$

每个 $L/k$ 是该层单位面积的**热阻**；依次排列的热阻相加，就像串联的电阻。两层交界处的温度为 $T_h - P\\dfrac{L_1}{k_1A}$。

> **注意。** 要把热阻 $L/k$ 相加，而不是把导热系数相加：只要有一层是良好的绝热层，热流就受它限制，与另一层无关。`,
);

const layerKP = quantityKP(
  "conduction-through-layers",
  t("Conduction through layers", "多层材料的热传导"),
  layerExplanation,
  layerCases,
  ({ a, La, b, Lb, A, Th, Tc }) => {
    const ra = La / 1000 / a.k;
    const rb = Lb / 1000 / b.k;
    const P = (A * (Th - Tc)) / (ra + rb);
    return {
      prompt: t(
        `A wall of area $${A}\\ \\mathrm{m^2}$ is made of a layer of ${a.name.en} $${La}\\ \\mathrm{mm}$ thick ($k = ${a.k}\\ \\mathrm{W/(m \\cdot K)}$) and a layer of ${b.name.en} $${Lb}\\ \\mathrm{mm}$ thick ($k = ${b.k}\\ \\mathrm{W/(m \\cdot K)}$). Its faces are at $${Th}\\ {}^{\\circ}\\mathrm{C}$ and $${Tc}\\ {}^{\\circ}\\mathrm{C}$. At what rate does heat flow through it?`,
        `面积为 $${A}\\ \\mathrm{m^2}$ 的墙由一层 $${La}\\ \\mathrm{mm}$ 厚的${a.name["zh-CN"]}（$k = ${a.k}\\ \\mathrm{W/(m \\cdot K)}$）和一层 $${Lb}\\ \\mathrm{mm}$ 厚的${b.name["zh-CN"]}（$k = ${b.k}\\ \\mathrm{W/(m \\cdot K)}$）组成，两面温度分别为 $${Th}\\ {}^{\\circ}\\mathrm{C}$ 和 $${Tc}\\ {}^{\\circ}\\mathrm{C}$。热量通过它的速率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(
          ((a.k + b.k) * A * (Th - Tc)) / ((La + Lb) / 1000),
          "Add the thermal resistances L/k, not the conductivities.",
          "要把热阻 L/k 相加，而不是把导热系数相加。",
        ),
        miss((A * (Th - Tc)) / ra, `The ${b.name.en} layer resists the flow too.`, `${b.name["zh-CN"]}层也阻碍热流。`),
      ],
      reason: t(
        `$\\dfrac{L_1}{k_1} = \\dfrac{${sh(La / 1000)}}{${a.k}} = ${sh(ra)}$ and $\\dfrac{L_2}{k_2} = \\dfrac{${sh(Lb / 1000)}}{${b.k}} = ${sh(rb)}\\ \\mathrm{m^2 \\cdot K/W}$, so $P = \\dfrac{${A} \\times ${Th - Tc}}{${sh(ra)} + ${sh(rb)}} = ${qv(P, "W")}$.`,
        `$\\dfrac{L_1}{k_1} = \\dfrac{${sh(La / 1000)}}{${a.k}} = ${sh(ra)}$，$\\dfrac{L_2}{k_2} = \\dfrac{${sh(Lb / 1000)}}{${b.k}} = ${sh(rb)}\\ \\mathrm{m^2 \\cdot K/W}$，所以 $P = \\dfrac{${A} \\times ${Th - Tc}}{${sh(ra)} + ${sh(rb)}} = ${qv(P, "W")}$。`,
      ),
      check: t(
        `The temperature drops $${sh((P * ra) / A)}\\ \\mathrm{K}$ across the first layer and $${sh((P * rb) / A)}\\ \\mathrm{K}$ across the second, which add up to $${Th - Tc}\\ \\mathrm{K}$. ✓`,
        `第一层温度降 $${sh((P * ra) / A)}\\ \\mathrm{K}$，第二层 $${sh((P * rb) / A)}\\ \\mathrm{K}$，合计 $${Th - Tc}\\ \\mathrm{K}$。✓`,
      ),
    };
  },
);

const interfaceKP = quantityKP(
  "temperature-at-an-interface",
  t("The temperature where layers meet", "两层交界处的温度"),
  layerExplanation,
  layerCases,
  ({ a, La, b, Lb, A, Th, Tc }) => {
    const ra = La / 1000 / a.k;
    const rb = Lb / 1000 / b.k;
    const P = (A * (Th - Tc)) / (ra + rb);
    const Ti = Th - (P * ra) / A;
    return {
      prompt: t(
        `A wall is made of a layer of ${a.name.en} $${La}\\ \\mathrm{mm}$ thick ($k = ${a.k}\\ \\mathrm{W/(m \\cdot K)}$) on the warm side and a layer of ${b.name.en} $${Lb}\\ \\mathrm{mm}$ thick ($k = ${b.k}\\ \\mathrm{W/(m \\cdot K)}$) on the cold side. Its faces are at $${Th}\\ {}^{\\circ}\\mathrm{C}$ and $${Tc}\\ {}^{\\circ}\\mathrm{C}$. What is the temperature where the two layers meet?`,
        `一面墙由暖侧 $${La}\\ \\mathrm{mm}$ 厚的${a.name["zh-CN"]}（$k = ${a.k}\\ \\mathrm{W/(m \\cdot K)}$）和冷侧 $${Lb}\\ \\mathrm{mm}$ 厚的${b.name["zh-CN"]}（$k = ${b.k}\\ \\mathrm{W/(m \\cdot K)}$）组成，两面温度分别为 $${Th}\\ {}^{\\circ}\\mathrm{C}$ 和 $${Tc}\\ {}^{\\circ}\\mathrm{C}$。两层交界处的温度是多少？`,
      ),
      answer: Ti,
      unit: "°C",
      mistakes: [
        miss(
          (Th + Tc) / 2,
          "The drops split in proportion to the thermal resistances, not equally.",
          "温度降按热阻的比例分配，而不是平分。",
        ),
        miss(Tc + (Th - Tc) * (ra / (ra + rb)), "The first layer's drop is taken from the warm side.", "第一层的温度降要从暖侧算起。"),
      ],
      reason: t(
        `The resistances are $${sh(ra)}$ and $${sh(rb)}\\ \\mathrm{m^2 \\cdot K/W}$, so the first layer takes $\\dfrac{${sh(ra)}}{${sh(ra)} + ${sh(rb)}}$ of the $${Th - Tc}\\ \\mathrm{K}$ difference, $${sh(Th - Ti)}\\ \\mathrm{K}$: $T = ${Th} - ${sh(Th - Ti)} = ${qv(Ti, "°C")}$.`,
        `热阻分别为 $${sh(ra)}$ 和 $${sh(rb)}\\ \\mathrm{m^2 \\cdot K/W}$，第一层分得 $${Th - Tc}\\ \\mathrm{K}$ 温差中的 $\\dfrac{${sh(ra)}}{${sh(ra)} + ${sh(rb)}}$，即 $${sh(Th - Ti)}\\ \\mathrm{K}$：$T = ${Th} - ${sh(Th - Ti)} = ${qv(Ti, "°C")}$。`,
      ),
      check: t(
        `It lies between $${Tc}$ and $${Th}\\ {}^{\\circ}\\mathrm{C}$, nearer the face of the better conducting layer. ✓`,
        `它在 $${Tc}$ 与 $${Th}\\ {}^{\\circ}\\mathrm{C}$ 之间，更接近导热较好那一层的外表面温度。✓`,
      ),
    };
  },
);

/** heatConduction is the topic of the conduction of heat through slabs, P = kAΔT/L, and through layers in a row. */
export const heatConduction: TopicDef = {
  id: "heat-conduction",
  title: t("Heat Conduction", "热传导"),
  summary: t(
    "Find the rate of conduction P = kAΔT/L through a slab, the heat flow through layers in a row by adding thermal resistances L/k, and the temperature where two layers meet.",
    "求通过平板的热传导速率 P = kAΔT/L，把热阻 L/k 相加求多层材料的热流，并求两层交界处的温度。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-internal-energy", "power"],
  encompasses: [],
  intro: t(
    `On a cold day a house loses heat through its walls, windows and roof, and the heating must put it back as fast as it leaks out. How fast it leaks depends on the materials and how thick they are.

Heat conducts through a solid as faster-vibrating atoms jostle their neighbours. The rate is proportional to the temperature difference across the slab and to its area, and inversely to its thickness. Layers in a row resist the flow one after another, just like resistors in series.

In this lesson we calculate the conduction of heat.`,
    `冷天里房屋的热量通过墙、窗和屋顶散失，暖气必须以同样快的速度把热量补回来。散失的快慢取决于材料和厚度。

在固体中，振动较剧烈的原子推挤相邻的原子，热量就传导过去。传导速率与板两侧的温差和面积成正比，与厚度成反比。依次排列的各层一层接一层地阻碍热流，就像串联的电阻。

这节课计算热传导。`,
  ),
  knowledgePoints: [conductionKP, layerKP, interfaceKP],
};

// Kinetic theory and equipartition

interface Gas {
  readonly name: Text;
  readonly formula: string;
  readonly M: number;
  readonly f: number;
}

const hydrogen: Gas = { name: t("hydrogen", "氢气"), formula: "H_2", M: 2, f: 5 };
const helium: Gas = { name: t("helium", "氦气"), formula: "He", M: 4, f: 3 };
const nitrogen: Gas = { name: t("nitrogen", "氮气"), formula: "N_2", M: 28, f: 5 };
const oxygen: Gas = { name: t("oxygen", "氧气"), formula: "O_2", M: 32, f: 5 };
const argon: Gas = { name: t("argon", "氩气"), formula: "Ar", M: 40, f: 3 };
const neon: Gas = { name: t("neon", "氖气"), formula: "Ne", M: 20, f: 3 };

const rmsCases: readonly { g: Gas; T: number; celsius: boolean }[] = [
  { g: nitrogen, T: 27, celsius: true },
  { g: oxygen, T: 300, celsius: false },
  { g: hydrogen, T: 0, celsius: true },
  { g: helium, T: 4, celsius: false },
  { g: argon, T: 100, celsius: true },
  { g: neon, T: 500, celsius: false },
  { g: nitrogen, T: -73, celsius: true },
  { g: oxygen, T: 1000, celsius: false },
  { g: hydrogen, T: 5800, celsius: false },
  { g: helium, T: 20, celsius: true },
  { g: argon, T: 77, celsius: false },
  { g: neon, T: 227, celsius: true },
];

const temp = (T: number, celsius: boolean): string => (celsius ? `${T}\\ {}^{\\circ}\\mathrm{C}` : `${T}\\ \\mathrm{K}`);

const rmsKP = quantityKP(
  "rms-speed-of-gas-molecules",
  t("The rms speed of gas molecules", "气体分子的方均根速率"),
  t(
    `Kinetic theory relates the pressure of a gas to the motion of its molecules: $pV = \\tfrac13 Nm\\overline{v^2}$. With $pV = nRT$, the **root-mean-square speed** is

$$v_{\\text{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3kT}{m}},$$

where $M$ is the molar mass **in kg/mol** and $T$ the absolute temperature. Lighter molecules move faster at the same temperature.

> **Watch out.** Put the molar mass in kg/mol (nitrogen is 0.028, not 28) and the temperature in kelvins.`,
    `分子动理论把气体的压强与分子的运动联系起来：$pV = \\tfrac13 Nm\\overline{v^2}$。结合 $pV = nRT$，**方均根速率**为

$$v_{\\text{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3kT}{m}}，$$

其中 $M$ 是摩尔质量，**单位 kg/mol**，$T$ 是热力学温度。同一温度下，分子越轻运动越快。

> **注意。** 摩尔质量要用 kg/mol（氮气是 0.028，不是 28），温度要用开尔文。`,
  ),
  rmsCases,
  ({ g, T, celsius }) => {
    const TK = celsius ? T + 273 : T;
    const v = Math.sqrt((3 * R * TK) / (g.M / 1000));
    return {
      prompt: t(
        `Find the rms speed of ${g.name.en} molecules ($\\mathrm{${g.formula}}$, molar mass $${g.M}\\ \\mathrm{g/mol}$) at $${temp(T, celsius)}$. Take $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$.`,
        `求 $${temp(T, celsius)}$ 时${g.name["zh-CN"]}（$\\mathrm{${g.formula}}$，摩尔质量 $${g.M}\\ \\mathrm{g/mol}$）分子的方均根速率。取 $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$。`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(Math.sqrt((3 * R * TK) / g.M), "Put M in kg/mol.", "M 要用 kg/mol。"),
        ...(celsius && T > 0
          ? [miss(Math.sqrt((3 * R * T) / (g.M / 1000)), "Use the absolute temperature in kelvins.", "要用开尔文表示的热力学温度。")]
          : []),
        miss(Math.sqrt((R * TK) / (g.M / 1000)), "v_rms = √(3RT/M): keep the 3.", "v_rms = √(3RT/M)：不要漏掉 3。"),
      ],
      reason: t(
        `${celsius ? `$T = ${T} + 273 = ${TK}\\ \\mathrm{K}$ and ` : ""}$M = ${sh(g.M / 1000)}\\ \\mathrm{kg/mol}$, so $v_{\\text{rms}} = \\sqrt{\\dfrac{3 \\times 8.31 \\times ${TK}}{${sh(g.M / 1000)}}} = ${qv(v, "m/s")}$.`,
        `${celsius ? `$T = ${T} + 273 = ${TK}\\ \\mathrm{K}$，` : ""}$M = ${sh(g.M / 1000)}\\ \\mathrm{kg/mol}$，所以 $v_{\\text{rms}} = \\sqrt{\\dfrac{3 \\times 8.31 \\times ${TK}}{${sh(g.M / 1000)}}} = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `Air molecules at room temperature move at about $500\\ \\mathrm{m/s}$; this speed scales as $\\sqrt{T/M}$ from there. ✓`,
        `室温下空气分子的速率约为 $500\\ \\mathrm{m/s}$；这个速率按 $\\sqrt{T/M}$ 由此缩放。✓`,
      ),
    };
  },
);

const keCases: readonly { T: number; celsius: boolean; ask: "E" | "T" }[] = [
  { T: 27, celsius: true, ask: "E" },
  { T: 300, celsius: false, ask: "T" },
  { T: 0, celsius: true, ask: "E" },
  { T: 1000, celsius: false, ask: "E" },
  { T: 500, celsius: false, ask: "T" },
  { T: 100, celsius: true, ask: "E" },
  { T: 77, celsius: false, ask: "T" },
  { T: -73, celsius: true, ask: "E" },
  { T: 6000, celsius: false, ask: "T" },
  { T: 37, celsius: true, ask: "E" },
  { T: 2000, celsius: false, ask: "T" },
  { T: 1e7, celsius: false, ask: "E" },
];

const keKP = quantityKP(
  "average-kinetic-energy-of-a-molecule",
  t("The average kinetic energy of a molecule", "分子的平均动能"),
  t(
    `Combining $pV = \\tfrac13 Nm\\overline{v^2}$ with $pV = NkT$ gives the average **translational** kinetic energy of a molecule:

$$\\overline{E_k} = \\tfrac12 m\\overline{v^2} = \\tfrac32 kT,$$

where $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$ is Boltzmann's constant. It depends only on the absolute temperature, not on which gas it is: this is what temperature measures.

> **Watch out.** Use $T$ in kelvins. At room temperature the energy is about $6 \\times 10^{-21}\\ \\mathrm{J}$, a tiny number; check the power of ten.`,
    `把 $pV = \\tfrac13 Nm\\overline{v^2}$ 与 $pV = NkT$ 联立，得到分子的平均**平动**动能：

$$\\overline{E_k} = \\tfrac12 m\\overline{v^2} = \\tfrac32 kT，$$

其中 $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$ 是玻耳兹曼常量。它只取决于热力学温度，与气体种类无关：这正是温度所量度的。

> **注意。** $T$ 要用开尔文。室温下这个能量约为 $6 \\times 10^{-21}\\ \\mathrm{J}$，是很小的数，注意检查 10 的幂次。`,
  ),
  keCases,
  ({ T, celsius, ask }) => {
    const TK = celsius ? T + 273 : T;
    const E = 1.5 * kB * TK;
    if (ask === "E")
      return {
        prompt: t(
          `Find the average translational kinetic energy of a gas molecule at $${celsius ? temp(T, true) : `${show(num(T), 3)}\\ \\mathrm{K}`}$. Take $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$.`,
          `求 $${celsius ? temp(T, true) : `${show(num(T), 3)}\\ \\mathrm{K}`}$ 时气体分子的平均平动动能。取 $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$。`,
        ),
        answer: E,
        unit: "J",
        mistakes: [
          miss(kB * TK, "The average is (3/2)kT.", "平均值是 (3/2)kT。"),
          ...(celsius && T > 0 ? [miss(1.5 * kB * T, "Use the temperature in kelvins.", "温度要用开尔文。")] : []),
        ],
        reason: t(
          `${celsius ? `$T = ${TK}\\ \\mathrm{K}$, so ` : ""}$\\overline{E_k} = \\tfrac32 kT = 1.5 \\times 1.38 \\times 10^{-23} \\times ${show(num(TK), 3)} = ${qv(E, "J")}$.`,
          `${celsius ? `$T = ${TK}\\ \\mathrm{K}$，所以 ` : ""}$\\overline{E_k} = \\tfrac32 kT = 1.5 \\times 1.38 \\times 10^{-23} \\times ${show(num(TK), 3)} = ${qv(E, "J")}$。`,
        ),
        check: t(
          `At $300\\ \\mathrm{K}$ it is $6.2 \\times 10^{-21}\\ \\mathrm{J}$, and it is proportional to $T$. ✓`,
          `$300\\ \\mathrm{K}$ 时为 $6.2 \\times 10^{-21}\\ \\mathrm{J}$，且与 $T$ 成正比。✓`,
        ),
      };
    return {
      prompt: t(
        `The average translational kinetic energy of the molecules of a gas is $${qv(E, "J")}$. What is its temperature, in kelvins? Take $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$.`,
        `某气体分子的平均平动动能为 $${qv(E, "J")}$。它的温度是多少开尔文？取 $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$。`,
      ),
      answer: TK,
      unit: "K",
      mistakes: [
        miss(E / kB, "E = (3/2)kT, so T = 2E/3k.", "E = (3/2)kT，所以 T = 2E/3k。"),
        miss((1.5 * E) / kB, "Divide by 3/2, not multiply.", "应除以 3/2，而不是乘。"),
      ],
      reason: t(
        `$T = \\dfrac{2\\overline{E_k}}{3k} = \\dfrac{2 \\times ${show(num(E), 3)}}{3 \\times 1.38 \\times 10^{-23}} = ${qv(TK, "K")}$.`,
        `$T = \\dfrac{2\\overline{E_k}}{3k} = \\dfrac{2 \\times ${show(num(E), 3)}}{3 \\times 1.38 \\times 10^{-23}} = ${qv(TK, "K")}$。`,
      ),
      check: t(`$\\tfrac32 k \\times ${TK} = ${qv(E, "J")}$. ✓`, `$\\tfrac32 k \\times ${TK} = ${qv(E, "J")}$。✓`),
    };
  },
);

const capacityCases: readonly { g: Gas; n: number; dT: number; how: "V" | "p" | "gamma" }[] = [
  { g: helium, n: 2, dT: 50, how: "V" },
  { g: nitrogen, n: 1.5, dT: 40, how: "p" },
  { g: argon, n: 0.5, dT: 100, how: "p" },
  { g: oxygen, n: 3, dT: 20, how: "V" },
  { g: nitrogen, n: 1, dT: 1, how: "gamma" },
  { g: neon, n: 4, dT: 25, how: "V" },
  { g: hydrogen, n: 2.5, dT: 60, how: "p" },
  { g: helium, n: 1, dT: 1, how: "gamma" },
  { g: oxygen, n: 0.8, dT: 75, how: "p" },
  { g: argon, n: 5, dT: 12, how: "V" },
  { g: hydrogen, n: 0.4, dT: 150, how: "V" },
  { g: neon, n: 1.2, dT: 35, how: "p" },
];

const capacityKP = quantityKP(
  "molar-heat-capacities-of-gases",
  t("Molar heat capacities of gases", "气体的摩尔热容"),
  t(
    `By the **equipartition theorem**, each way a molecule can store energy, each **degree of freedom**, holds $\\tfrac12 kT$ on average. A monatomic gas such as helium has 3 (moving along $x$, $y$, $z$); a diatomic gas such as nitrogen at room temperature has 5 (3 of moving and 2 of turning). So the internal energy of $n$ moles is $U = \\tfrac{f}{2}nRT$, and:

- at constant volume, $C_V = \\tfrac{f}{2}R$: $\\tfrac32 R$ monatomic, $\\tfrac52 R$ diatomic;
- at constant pressure the gas also does work, $C_p = C_V + R$;
- their ratio $\\gamma = C_p/C_V$ is $\\tfrac53$ monatomic, $\\tfrac75$ diatomic.

The heat needed is $Q = nC\\,\\Delta T$.

> **Watch out.** Heating at constant pressure takes more heat than at constant volume: the expanding gas does work as well.`,
    `由**能量均分定理**，分子储存能量的每一种方式，即每个**自由度**，平均具有 $\\tfrac12 kT$ 的能量。单原子气体（如氦）有 3 个自由度（沿 $x$、$y$、$z$ 平动）；常温下的双原子气体（如氮）有 5 个（3 个平动、2 个转动）。所以 $n$ 摩尔气体的内能为 $U = \\tfrac{f}{2}nRT$，并且：

- 等容时 $C_V = \\tfrac{f}{2}R$：单原子为 $\\tfrac32 R$，双原子为 $\\tfrac52 R$；
- 等压时气体还要对外做功，$C_p = C_V + R$；
- 两者之比 $\\gamma = C_p/C_V$：单原子为 $\\tfrac53$，双原子为 $\\tfrac75$。

所需热量为 $Q = nC\\,\\Delta T$。

> **注意。** 等压加热比等容加热需要更多热量：膨胀的气体还要对外做功。`,
  ),
  capacityCases,
  ({ g, n, dT, how }) => {
    const mono = g.f === 3;
    const Cv = (g.f / 2) * R;
    const Cp = Cv + R;
    const kind = mono ? t("monatomic", "单原子") : t("diatomic", "双原子");
    const fTex = mono ? "\\tfrac32" : "\\tfrac52";
    if (how === "gamma") {
      const gamma = Cp / Cv;
      return {
        prompt: t(
          `${g.name.en.charAt(0).toUpperCase()}${g.name.en.slice(1)} ($\\mathrm{${g.formula}}$) is an ideal ${kind.en} gas. Using equipartition, find the ratio $\\gamma = C_p/C_V$ of its molar heat capacities.`,
          `${g.name["zh-CN"]}（$\\mathrm{${g.formula}}$）是理想${kind["zh-CN"]}气体。用能量均分定理求它的摩尔热容之比 $\\gamma = C_p/C_V$。`,
        ),
        answer: gamma,
        unit: "",
        mistakes: [
          miss(mono ? 1.4 : 5 / 3, `A ${kind.en} gas has ${g.f} degrees of freedom.`, `${kind["zh-CN"]}气体有 ${g.f} 个自由度。`),
          miss(Cv / Cp, "γ = C_p/C_V is greater than 1.", "γ = C_p/C_V 大于 1。"),
        ],
        reason: t(
          `${g.f} degrees of freedom: $C_V = ${fTex}R$, $C_p = C_V + R = ${mono ? "\\tfrac52" : "\\tfrac72"}R$, so $\\gamma = ${mono ? "\\tfrac53" : "\\tfrac75"} = ${sh(gamma)}$.`,
          `${g.f} 个自由度：$C_V = ${fTex}R$，$C_p = C_V + R = ${mono ? "\\tfrac52" : "\\tfrac72"}R$，所以 $\\gamma = ${mono ? "\\tfrac53" : "\\tfrac75"} = ${sh(gamma)}$。`,
        ),
        check: t("γ = 1 + 2/f, which lies between 1 and 5/3. ✓", "γ = 1 + 2/f，在 1 与 5/3 之间。✓"),
      };
    }
    const C = how === "V" ? Cv : Cp;
    const Q = n * C * dT;
    const other = how === "V" ? Cp : Cv;
    return {
      prompt: t(
        `How much heat is needed to warm $${n}\\ \\mathrm{mol}$ of ${g.name.en}, an ideal ${kind.en} gas, by $${dT}\\ \\mathrm{K}$ at constant ${how === "V" ? "volume" : "pressure"}? Take $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$.`,
        `在等${how === "V" ? "容" : "压"}条件下把 $${n}\\ \\mathrm{mol}$ ${g.name["zh-CN"]}（理想${kind["zh-CN"]}气体）升温 $${dT}\\ \\mathrm{K}$ 需要多少热量？取 $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$。`,
      ),
      answer: Q,
      unit: "J",
      mistakes: [
        miss(
          n * other * dT,
          how === "V"
            ? "At constant volume use C_V; C_p is for constant pressure."
            : "At constant pressure the gas also does work: use C_p = C_V + R.",
          how === "V" ? "等容用 C_V；C_p 用于等压。" : "等压时气体还要做功：用 C_p = C_V + R。",
        ),
        miss(
          n * (mono ? 2.5 : 1.5) * R * dT + (how === "p" ? n * R * dT : 0),
          `A ${kind.en} gas has ${g.f} degrees of freedom.`,
          `${kind["zh-CN"]}气体有 ${g.f} 个自由度。`,
        ),
      ],
      reason: t(
        `${how === "V" ? `$C_V = ${fTex}R = ${sh(Cv, 4)}$` : `$C_p = ${fTex}R + R = ${sh(Cp, 4)}$`} $\\mathrm{J/(mol \\cdot K)}$, so $Q = nC\\Delta T = ${n} \\times ${sh(C, 4)} \\times ${dT} = ${qv(Q, "J")}$.`,
        `${how === "V" ? `$C_V = ${fTex}R = ${sh(Cv, 4)}$` : `$C_p = ${fTex}R + R = ${sh(Cp, 4)}$`} $\\mathrm{J/(mol \\cdot K)}$，所以 $Q = nC\\Delta T = ${n} \\times ${sh(C, 4)} \\times ${dT} = ${qv(Q, "J")}$。`,
      ),
      check: t(
        how === "V"
          ? "No work is done at constant volume, so all the heat raises the internal energy. ✓"
          : `Of this heat, $nR\\Delta T = ${sh(n * R * dT)}\\ \\mathrm{J}$ goes into the work of expanding. ✓`,
        how === "V" ? "等容时不做功，热量全部用于增加内能。✓" : `其中 $nR\\Delta T = ${sh(n * R * dT)}\\ \\mathrm{J}$ 用于膨胀做功。✓`,
      ),
    };
  },
);

/** kineticTheoryAndEquipartition is the topic of molecular speeds and energies from kinetic theory and the heat capacities that equipartition gives. */
export const kineticTheoryAndEquipartition: TopicDef = {
  id: "kinetic-theory-and-equipartition",
  title: t("Kinetic Theory and Equipartition", "分子动理论与能量均分"),
  summary: t(
    "Find the rms speed √(3RT/M) and average kinetic energy (3/2)kT of gas molecules, and use equipartition for the molar heat capacities C_V, C_p and their ratio γ.",
    "求气体分子的方均根速率 √(3RT/M) 和平均动能 (3/2)kT，并用能量均分定理求摩尔热容 C_V、C_p 及其比值 γ。",
  ),
  strand: "thermal",
  prerequisites: ["first-law-of-thermodynamics"],
  encompasses: [],
  intro: t(
    `A gas is a crowd of molecules flying about and bouncing off the walls. From that picture alone, with Newton's laws, kinetic theory finds the pressure, and comparing it with $pV = nRT$ tells what temperature is: a measure of the molecules' average kinetic energy.

The same idea says how heat is shared inside a molecule. Energy is split equally among all the ways a molecule can move, so the number of those ways decides how much heat a gas needs to warm up.

In this lesson we calculate molecular speeds and energies and the heat capacities of gases.`,
    `气体是一大群四处飞行、撞击器壁的分子。只凭这个图像和牛顿定律，分子动理论就能求出压强；与 $pV = nRT$ 比较，就知道温度是什么：分子平均动能的量度。

同样的思想还说明分子内部的能量如何分配。能量在分子运动的各种方式之间均分，所以这些方式的数目决定了气体升温需要多少热量。

这节课计算分子的速率和能量以及气体的热容。`,
  ),
  knowledgePoints: [rmsKP, keKP, capacityKP],
};

// Adiabatic processes

const gammaOf = (mono: boolean) => (mono ? 5 / 3 : 1.4);
const gTex = (mono: boolean) => (mono ? "\\tfrac53" : "1.4");
const gasKind = (mono: boolean): Text =>
  mono ? t("a monatomic ideal gas", "单原子理想气体") : t("a diatomic ideal gas", "双原子理想气体");

const adiabaticExplanation = t(
  `In an **adiabatic** process no heat enters or leaves, $Q = 0$: the gas is insulated, or the change is too quick for heat to flow. By the first law the work done on the gas all goes into its internal energy, $\\Delta U = W$. A compressed gas heats up; an expanding gas cools.

For an ideal gas this gives

$$pV^{\\gamma} = \\text{constant}, \\qquad TV^{\\gamma - 1} = \\text{constant},$$

with $\\gamma = \\tfrac53$ for a monatomic gas and $\\tfrac75 = 1.4$ for a diatomic gas such as air. On a $p$–$V$ graph an adiabat is steeper than an isotherm through the same point.

> **Watch out.** Boyle's law $pV = $ constant holds only at constant temperature. In an adiabatic change the temperature changes too, so the power $\\gamma$ goes on $V$.`,
  `**绝热**过程中没有热量进出，$Q = 0$：气体被隔热，或者变化太快、来不及传热。由热力学第一定律，外界对气体做的功全部变为内能，$\\Delta U = W$。气体被压缩时升温，膨胀时降温。

对理想气体可得

$$pV^{\\gamma} = \\text{常量}，\\qquad TV^{\\gamma - 1} = \\text{常量}，$$

单原子气体 $\\gamma = \\tfrac53$，空气等双原子气体 $\\gamma = \\tfrac75 = 1.4$。在 $p$-$V$ 图上，过同一点的绝热线比等温线更陡。

> **注意。** 玻意耳定律 $pV = $ 常量只在温度不变时成立。绝热变化中温度也变，所以 $V$ 上要加 $\\gamma$ 次幂。`,
);

const pressureCases: readonly { mono: boolean; p1: number; V1: number; V2: number }[] = [
  { mono: false, p1: 100, V1: 4, V2: 1 },
  { mono: true, p1: 200, V1: 2, V2: 6 },
  { mono: false, p1: 100, V1: 10, V2: 2 },
  { mono: true, p1: 150, V1: 8, V2: 2 },
  { mono: false, p1: 500, V1: 1, V2: 3 },
  { mono: true, p1: 120, V1: 3, V2: 1 },
  { mono: false, p1: 300, V1: 2, V2: 5 },
  { mono: true, p1: 400, V1: 1.5, V2: 6 },
  { mono: false, p1: 101, V1: 0.5, V2: 0.05 },
  { mono: true, p1: 80, V1: 5, V2: 4 },
  { mono: false, p1: 250, V1: 6, V2: 9 },
];

const pressureKP = quantityKP(
  "pressure-after-an-adiabatic-change",
  t("The pressure after an adiabatic change", "绝热变化后的压强"),
  adiabaticExplanation,
  pressureCases,
  ({ mono, p1, V1, V2 }) => {
    const gm = gammaOf(mono);
    const p2 = p1 * (V1 / V2) ** gm;
    return {
      prompt: t(
        `${gasKind(mono).en.charAt(0).toUpperCase()}${gasKind(mono).en.slice(1)} at $${p1}\\ \\mathrm{kPa}$ is ${V2 < V1 ? "compressed" : "allowed to expand"} adiabatically from $${V1}\\ \\mathrm{L}$ to $${V2}\\ \\mathrm{L}$. What is its pressure then?`,
        `压强为 $${p1}\\ \\mathrm{kPa}$ 的${gasKind(mono)["zh-CN"]}从 $${V1}\\ \\mathrm{L}$ 绝热${V2 < V1 ? "压缩" : "膨胀"}到 $${V2}\\ \\mathrm{L}$。此时压强是多少？`,
      ),
      answer: p2,
      unit: "kPa",
      mistakes: [
        miss(
          (p1 * V1) / V2,
          "That is Boyle's law, for constant temperature; adiabatically pV^γ is constant.",
          "这是等温时的玻意耳定律；绝热时 pV^γ 不变。",
        ),
        miss(
          p1 * (V1 / V2) ** gammaOf(!mono),
          `For ${gasKind(mono).en}, γ = ${mono ? "5/3" : "1.4"}.`,
          `${gasKind(mono)["zh-CN"]}的 γ = ${mono ? "5/3" : "1.4"}。`,
        ),
        miss(
          p1 * (V2 / V1) ** gm,
          `The pressure ${V2 < V1 ? "rises when the gas is compressed" : "falls when the gas expands"}.`,
          `气体${V2 < V1 ? "被压缩时压强增大" : "膨胀时压强减小"}。`,
        ),
      ],
      reason: t(
        `$p_2 = p_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma} = ${p1} \\times \\left(\\dfrac{${V1}}{${V2}}\\right)^{${gTex(mono)}} = ${qv(p2, "kPa")}$.`,
        `$p_2 = p_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma} = ${p1} \\times \\left(\\dfrac{${V1}}{${V2}}\\right)^{${gTex(mono)}} = ${qv(p2, "kPa")}$。`,
      ),
      check: t(
        `An isothermal change would give $${qv((p1 * V1) / V2, "kPa")}$; the adiabat changes the pressure more, as the temperature ${V2 < V1 ? "rises" : "falls"} too. ✓`,
        `等温变化会得到 $${qv((p1 * V1) / V2, "kPa")}$；绝热时压强变化更大，因为温度也${V2 < V1 ? "升高" : "降低"}了。✓`,
      ),
    };
  },
);

const tempCases: readonly { mono: boolean; T1: number; ratio: number; what: Text }[] = [
  { mono: false, T1: 300, ratio: 20, what: t("Air in a diesel engine cylinder is compressed", "柴油机汽缸中的空气") },
  { mono: false, T1: 290, ratio: 10, what: t("Air in a bicycle pump is compressed", "打气筒中的空气") },
  { mono: true, T1: 300, ratio: 8, what: t("Helium is compressed", "氦气") },
  { mono: false, T1: 1500, ratio: 1 / 8, what: t("Hot gas in an engine cylinder expands", "发动机汽缸中的高温气体") },
  { mono: true, T1: 400, ratio: 1 / 3, what: t("Argon expands", "氩气") },
  { mono: false, T1: 280, ratio: 5, what: t("Air is compressed", "空气") },
  { mono: false, T1: 300, ratio: 1 / 2, what: t("Rising air expands", "上升的空气") },
  { mono: true, T1: 250, ratio: 4, what: t("Neon is compressed", "氖气") },
  { mono: false, T1: 320, ratio: 16, what: t("Air in a diesel engine cylinder is compressed", "柴油机汽缸中的空气") },
  { mono: true, T1: 600, ratio: 1 / 5, what: t("Helium expands", "氦气") },
  { mono: false, T1: 900, ratio: 1 / 4, what: t("Exhaust gas in a turbine expands", "涡轮中的废气") },
];

const tempKP = quantityKP(
  "temperature-after-an-adiabatic-change",
  t("The temperature after an adiabatic change", "绝热变化后的温度"),
  adiabaticExplanation,
  tempCases,
  ({ mono, T1, ratio, what }) => {
    const gm = gammaOf(mono);
    const T2 = T1 * ratio ** (gm - 1);
    const compressed = ratio > 1;
    const r = compressed ? `${ratio}` : `${Math.round(1 / ratio)}`;
    return {
      prompt: t(
        `${what.en} adiabatically from $${T1}\\ \\mathrm{K}$, its volume ${compressed ? `becoming $1/${r}$ of what it was` : `growing to ${r} times what it was`}. Treating it as ${gasKind(mono).en}, find its temperature then, in kelvins.`,
        `${what["zh-CN"]}从 $${T1}\\ \\mathrm{K}$ 开始绝热${compressed ? `压缩到原体积的 $1/${r}$` : `膨胀到原体积的 ${r} 倍`}。把它看作${gasKind(mono)["zh-CN"]}，求此时的温度（单位 K）。`,
      ),
      answer: T2,
      unit: "K",
      mistakes: [
        miss(T1 * ratio ** gm, "The power is γ − 1 for temperature.", "温度对应的幂是 γ − 1。"),
        miss(T1, "Adiabatic changes are not isothermal: the temperature changes.", "绝热变化不是等温变化：温度会改变。"),
      ],
      reason: t(
        `$T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma - 1} = ${T1} \\times ${compressed ? r : `\\left(\\tfrac{1}{${r}}\\right)`}^{${mono ? "2/3" : "0.4"}} = ${qv(T2, "K")}$.`,
        `$T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma - 1} = ${T1} \\times ${compressed ? r : `\\left(\\tfrac{1}{${r}}\\right)`}^{${mono ? "2/3" : "0.4"}} = ${qv(T2, "K")}$。`,
      ),
      check: t(
        compressed ? "Work done on the gas with no heat lost warms it. ✓" : "The gas does work with no heat coming in, so it cools. ✓",
        compressed ? "外界对气体做功且没有散热，气体升温。✓" : "气体对外做功而没有吸热，所以降温。✓",
      ),
    };
  },
);

const adiabatCases: readonly { mono: boolean; V1: number; p1: number; V2: number }[] = [
  { mono: true, V1: 1, p1: 8, V2: 4 },
  { mono: false, V1: 2, p1: 8, V2: 6 },
  { mono: false, V1: 8, p1: 1, V2: 2 },
  { mono: true, V1: 2, p1: 9, V2: 5 },
  { mono: true, V1: 6, p1: 1, V2: 2 },
  { mono: false, V1: 1, p1: 10, V2: 5 },
  { mono: false, V1: 10, p1: 1, V2: 4 },
  { mono: false, V1: 3, p1: 6, V2: 9 },
  { mono: true, V1: 9, p1: 0.5, V2: 3 },
  { mono: false, V1: 6, p1: 2, V2: 3 },
  { mono: true, V1: 1.5, p1: 8, V2: 6 },
];

const adiabatFigure = (mono: boolean, V1: number, p1: number, V2: number): string => {
  const gm = gammaOf(mono);
  const lo = Math.min(V1, V2);
  const hi = Math.max(V1, V2);
  const curve: [number, number][] = [];
  const iso: [number, number][] = [];
  for (let i = 0; i <= 80; i++) {
    const V = lo + ((hi - lo) * i) / 80;
    curve.push([V, p1 * (V1 / V) ** gm]);
    iso.push([V, (p1 * V1) / V]);
  }
  const p2 = p1 * (V1 / V2) ** gm;
  return graph({ xMax: 11, xStep: 1, yMin: 0, yMax: 11, yStep: 1, xName: "V/L", yName: "p/(10⁵ Pa)" }, [
    { kind: "area", points: [[lo, 0], ...curve, [hi, 0]] },
    { kind: "line", points: iso, dashed: true },
    { kind: "line", points: curve, accent: true },
    { kind: "point", at: [V1, p1], label: "A", dir: "ne" },
    { kind: "point", at: [V2, p2], label: "B", dir: "ne" },
  ]);
};

const adiabatWorkKP = quantityKP(
  "work-in-an-adiabatic-process",
  t("The work in an adiabatic process", "绝热过程中的功"),
  t(
    `The work a gas does is the area under its $p$–$V$ curve, $W = \\int p\\,dV$. Along an adiabat $p = p_1V_1^{\\gamma}/V^{\\gamma}$, and the integral gives

$$W_{\\text{by gas}} = \\int_{V_1}^{V_2} p\\,dV = \\frac{p_1V_1 - p_2V_2}{\\gamma - 1}.$$

It equals the fall in internal energy, $-\\Delta U = nC_V(T_1 - T_2)$, as no heat flows. It is positive for an expansion; for a compression it is negative, and the work done **on** the gas is $\\dfrac{p_2V_2 - p_1V_1}{\\gamma - 1}$.

With $p$ in $10^5\\ \\mathrm{Pa}$ and $V$ in L, each unit of $pV$ is $10^5 \\times 10^{-3} = 100\\ \\mathrm{J}$.

> **Watch out.** The area under an adiabat is not that under an isotherm, $nRT\\ln(V_2/V_1)$: the adiabat (solid) falls more steeply than the isotherm (dashed).`,
    `气体做的功是 $p$-$V$ 曲线下的面积，$W = \\int p\\,dV$。沿绝热线 $p = p_1V_1^{\\gamma}/V^{\\gamma}$，积分得

$$W_{\\text{气体}} = \\int_{V_1}^{V_2} p\\,dV = \\frac{p_1V_1 - p_2V_2}{\\gamma - 1}。$$

由于没有热量交换，它等于内能的减少量 $-\\Delta U = nC_V(T_1 - T_2)$。膨胀时为正；压缩时为负，外界**对**气体做的功为 $\\dfrac{p_2V_2 - p_1V_1}{\\gamma - 1}$。

$p$ 的单位为 $10^5\\ \\mathrm{Pa}$、$V$ 的单位为 L 时，每单位 $pV$ 等于 $10^5 \\times 10^{-3} = 100\\ \\mathrm{J}$。

> **注意。** 绝热线下的面积不同于等温线下的面积 $nRT\\ln(V_2/V_1)$：绝热线（实线）比等温线（虚线）下降得更陡。`,
  ),
  adiabatCases,
  ({ mono, V1, p1, V2 }) => {
    const gm = gammaOf(mono);
    const p2 = p1 * (V1 / V2) ** gm;
    const expand = V2 > V1;
    const W = (Math.abs(p1 * V1 - p2 * V2) * 100) / (gm - 1);
    const iso = p1 * V1 * Math.log(Math.max(V1, V2) / Math.min(V1, V2)) * 100;
    return {
      prompt: t(
        `${gasKind(mono).en.charAt(0).toUpperCase()}${gasKind(mono).en.slice(1)} ${expand ? "expands" : "is compressed"} adiabatically from A to B along the solid curve; the dashed curve is the isotherm through A. At A, $p = ${p1} \\times 10^5\\ \\mathrm{Pa}$ and $V = ${V1}\\ \\mathrm{L}$; at B, $V = ${V2}\\ \\mathrm{L}$. How much work ${expand ? "does the gas do" : "is done on the gas"}?`,
        `${gasKind(mono)["zh-CN"]}沿实线从 A 绝热${expand ? "膨胀" : "压缩"}到 B；虚线是过 A 的等温线。A 点 $p = ${p1} \\times 10^5\\ \\mathrm{Pa}$，$V = ${V1}\\ \\mathrm{L}$；B 点 $V = ${V2}\\ \\mathrm{L}$。${expand ? "气体对外做了多少功" : "外界对气体做了多少功"}？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(iso, "That is the area under the isotherm, not the adiabat.", "这是等温线下的面积，不是绝热线下的。"),
        miss(W * (gm - 1), "Divide by γ − 1.", "要除以 γ − 1。"),
        miss(W / 100, "Each unit of pV here is 10⁵ Pa × 10⁻³ m³ = 100 J.", "这里每单位 pV 是 10⁵ Pa × 10⁻³ m³ = 100 J。"),
      ],
      reason: t(
        `$p_B = ${p1} \\times \\left(\\dfrac{${V1}}{${V2}}\\right)^{${gTex(mono)}} = ${sh(p2)} \\times 10^5\\ \\mathrm{Pa}$, so $W = \\dfrac{|p_AV_A - p_BV_B|}{\\gamma - 1} = \\dfrac{|${sh(p1 * V1)} - ${sh(p2 * V2)}| \\times 100\\ \\mathrm{J}}{${mono ? "2/3" : "0.4"}} = ${qv(W, "J")}$.`,
        `$p_B = ${p1} \\times \\left(\\dfrac{${V1}}{${V2}}\\right)^{${gTex(mono)}} = ${sh(p2)} \\times 10^5\\ \\mathrm{Pa}$，所以 $W = \\dfrac{|p_AV_A - p_BV_B|}{\\gamma - 1} = \\dfrac{|${sh(p1 * V1)} - ${sh(p2 * V2)}| \\times 100\\ \\mathrm{J}}{${mono ? "2/3" : "0.4"}} = ${qv(W, "J")}$。`,
      ),
      check: t(
        expand
          ? `The isotherm lies above the adiabat, so its area, $${qv(iso, "J")}$, is larger. ✓`
          : `Compressing along the steeper adiabat takes more work than along the isotherm, $${qv(iso, "J")}$. ✓`,
        expand
          ? `等温线在绝热线上方，所以它下面的面积 $${qv(iso, "J")}$ 更大。✓`
          : `沿更陡的绝热线压缩比沿等温线（$${qv(iso, "J")}$）需要更多功。✓`,
      ),
      figure: fig(
        adiabatFigure(mono, V1, p1, V2),
        `A p–V graph: an adiabat from A (${V1} L, ${p1} × 10⁵ Pa) to B at ${V2} L, shaded beneath, with the dashed isotherm through A.`,
        `p-V 图：从 A（${V1} L，${p1} × 10⁵ Pa）到 B（${V2} L）的绝热线，下方涂色，虚线为过 A 的等温线。`,
      ),
    };
  },
);

/** adiabaticProcesses is the topic of changes of an ideal gas with no heat flow: pV^γ = constant, the temperature change and the work. */
export const adiabaticProcesses: TopicDef = {
  id: "adiabatic-processes",
  title: t("Adiabatic Processes", "绝热过程"),
  summary: t(
    "Use pV^γ = constant and TV^(γ−1) = constant for the pressure and temperature after an adiabatic change, and find the work (p₁V₁ − p₂V₂)/(γ − 1) on a p–V graph.",
    "用 pV^γ = 常量和 TV^(γ−1) = 常量求绝热变化后的压强和温度，并在 p-V 图上求功 (p₁V₁ − p₂V₂)/(γ − 1)。",
  ),
  strand: "thermal",
  prerequisites: ["kinetic-theory-and-equipartition", "thermodynamic-processes"],
  encompasses: [],
  intro: t(
    `Pump up a bicycle tyre quickly and the pump gets hot. A diesel engine needs no spark plug: squeezing the air fast enough heats it past the fuel's ignition point. Rising air expands and cools, which is how clouds form.

In all of these the change happens with no heat flowing in or out. The work done on the gas goes entirely into its internal energy, so its temperature changes, and its pressure changes faster than Boyle's law says.

In this lesson we work out adiabatic changes of an ideal gas.`,
    `快速给自行车打气，打气筒会发热。柴油机不需要火花塞：足够快地压缩空气，就能把它加热到燃料的燃点以上。上升的空气膨胀降温，云就是这样形成的。

这些变化中都没有热量进出。外界对气体做的功全部变为内能，所以温度改变，压强的变化也比玻意耳定律给出的更快。

这节课分析理想气体的绝热变化。`,
  ),
  knowledgePoints: [pressureKP, tempKP, adiabatWorkKP],
};

// Entropy changes

const heatingCases: readonly { what: Text; m: number; c: number; cName: Text; T1: number; T2: number }[] = [
  { what: t("water", "水"), m: 1, c: 4200, cName: t("water", "水"), T1: 20, T2: 80 },
  { what: t("water", "水"), m: 0.5, c: 4200, cName: t("water", "水"), T1: 10, T2: 100 },
  { what: t("aluminium", "铝"), m: 2, c: 900, cName: t("aluminium", "铝"), T1: 25, T2: 225 },
  { what: t("copper", "铜"), m: 1.5, c: 390, cName: t("copper", "铜"), T1: 20, T2: 320 },
  { what: t("water", "水"), m: 3, c: 4200, cName: t("water", "水"), T1: 15, T2: 45 },
  { what: t("iron", "铁"), m: 4, c: 460, cName: t("iron", "铁"), T1: 30, T2: 530 },
  { what: t("water", "水"), m: 0.2, c: 4200, cName: t("water", "水"), T1: 90, T2: 30 },
  { what: t("oil", "油"), m: 1, c: 2000, cName: t("oil", "油"), T1: 20, T2: 180 },
  { what: t("aluminium", "铝"), m: 0.5, c: 900, cName: t("aluminium", "铝"), T1: 300, T2: 20 },
  { what: t("water", "水"), m: 2, c: 4200, cName: t("water", "水"), T1: 0, T2: 50 },
  { what: t("copper", "铜"), m: 0.8, c: 390, cName: t("copper", "铜"), T1: 500, T2: 100 },
];

const heatingKP = quantityKP(
  "entropy-change-on-heating",
  t("The entropy change of a heated body", "物体受热时的熵变"),
  t(
    `The **entropy** change of a body is found by adding up the heat it takes in, each bit divided by the absolute temperature at which it enters, along a reversible path:

$$\\Delta S = \\int \\frac{dQ}{T}.$$

Warming a body of mass $m$ and specific heat $c$, $dQ = mc\\,dT$, so

$$\\Delta S = \\int_{T_1}^{T_2} \\frac{mc\\,dT}{T} = mc\\ln\\frac{T_2}{T_1}.$$

It is positive when the body warms and negative when it cools. The unit is J/K.

> **Watch out.** The temperatures inside the logarithm must be in kelvins: $\\ln(80/20)$ in degrees Celsius is wrong.`,
    `物体的**熵**变，是沿可逆过程把它吸收的每一份热量除以吸热时的热力学温度再相加：

$$\\Delta S = \\int \\frac{dQ}{T}。$$

把质量为 $m$、比热容为 $c$ 的物体加热，$dQ = mc\\,dT$，所以

$$\\Delta S = \\int_{T_1}^{T_2} \\frac{mc\\,dT}{T} = mc\\ln\\frac{T_2}{T_1}。$$

物体升温时为正，降温时为负。单位是 J/K。

> **注意。** 对数中的温度必须用开尔文：用摄氏度算 $\\ln(80/20)$ 是错的。`,
  ),
  heatingCases,
  ({ what, m, c, cName, T1, T2 }) => {
    const a = T1 + 273;
    const b = T2 + 273;
    const dS = m * c * Math.log(b / a);
    const warm = T2 > T1;
    return {
      prompt: t(
        `$${m}\\ \\mathrm{kg}$ of ${what.en} ${warm ? "is heated" : "cools"} from $${T1}\\ {}^{\\circ}\\mathrm{C}$ to $${T2}\\ {}^{\\circ}\\mathrm{C}$. Find its change of entropy, with its sign. The specific heat capacity of ${cName.en} is $${c}\\ \\mathrm{J/(kg \\cdot K)}$.`,
        `$${m}\\ \\mathrm{kg}$ ${what["zh-CN"]}从 $${T1}\\ {}^{\\circ}\\mathrm{C}$ ${warm ? "加热" : "冷却"}到 $${T2}\\ {}^{\\circ}\\mathrm{C}$。求它的熵变（带正负号）。${cName["zh-CN"]}的比热容为 $${c}\\ \\mathrm{J/(kg \\cdot K)}$。`,
      ),
      answer: dS,
      unit: "J/K",
      mistakes: [
        miss(
          (m * c * (b - a)) / a,
          "T changes as the heat goes in: integrate dQ/T, not Q/T₁.",
          "吸热时 T 在变：要积分 dQ/T，而不是 Q/T₁。",
        ),
        miss(
          (m * c * (b - a)) / b,
          "T changes as the heat goes in: integrate dQ/T, not Q/T₂.",
          "吸热时 T 在变：要积分 dQ/T，而不是 Q/T₂。",
        ),
        ...(T1 > 0 && T2 > 0 ? [miss(m * c * Math.log(T2 / T1), "Use kelvins in the logarithm.", "对数中要用开尔文。")] : []),
      ],
      reason: t(
        `$T_1 = ${a}\\ \\mathrm{K}$, $T_2 = ${b}\\ \\mathrm{K}$, so $\\Delta S = mc\\ln\\dfrac{T_2}{T_1} = ${m} \\times ${c} \\times \\ln\\dfrac{${b}}{${a}} = ${qv(dS, "J/K")}$.`,
        `$T_1 = ${a}\\ \\mathrm{K}$，$T_2 = ${b}\\ \\mathrm{K}$，所以 $\\Delta S = mc\\ln\\dfrac{T_2}{T_1} = ${m} \\times ${c} \\times \\ln\\dfrac{${b}}{${a}} = ${qv(dS, "J/K")}$。`,
      ),
      check: t(
        `It lies between $Q/T_1$ and $Q/T_2$, with $Q = ${sh(m * c * (b - a))}\\ \\mathrm{J}$, and is ${warm ? "positive as the body warms" : "negative as the body cools"}. ✓`,
        `它在 $Q/T_1$ 与 $Q/T_2$ 之间（$Q = ${sh(m * c * (b - a))}\\ \\mathrm{J}$），且物体${warm ? "升温，熵变为正" : "降温，熵变为负"}。✓`,
      ),
    };
  },
);

const isoCases: readonly { n: number; V1: number; V2: number; free: boolean }[] = [
  { n: 1, V1: 10, V2: 20, free: false },
  { n: 2, V1: 5, V2: 15, free: true },
  { n: 0.5, V1: 2, V2: 8, free: false },
  { n: 3, V1: 12, V2: 30, free: true },
  { n: 1.5, V1: 4, V2: 10, free: false },
  { n: 0.2, V1: 1, V2: 5, free: true },
  { n: 4, V1: 20, V2: 25, free: false },
  { n: 1, V1: 3, V2: 9, free: true },
  { n: 2.5, V1: 6, V2: 18, free: false },
  { n: 0.8, V1: 10, V2: 40, free: true },
  { n: 5, V1: 50, V2: 60, free: false },
];

const isoKP = quantityKP(
  "entropy-change-of-an-expanding-gas",
  t("The entropy change of an expanding gas", "气体膨胀时的熵变"),
  t(
    `In an **isothermal** expansion of an ideal gas, $\\Delta U = 0$, so the heat taken in equals the work done, $Q = nRT\\ln\\dfrac{V_2}{V_1}$, all at the one temperature $T$:

$$\\Delta S = \\frac{Q}{T} = nR\\ln\\frac{V_2}{V_1}.$$

Entropy depends only on the state, not on how the gas got there. In a **free expansion** into a vacuum, no heat flows and no work is done, but the gas ends in the same state as after the isothermal expansion, so its entropy rises by the same $nR\\ln(V_2/V_1)$.

> **Watch out.** A free expansion has $Q = 0$ but is not reversible, so $\\int dQ/T$ along it does not give $\\Delta S$. Use a reversible path between the same states.`,
    `理想气体**等温**膨胀时 $\\Delta U = 0$，吸收的热量等于对外做的功 $Q = nRT\\ln\\dfrac{V_2}{V_1}$，且都在同一温度 $T$ 下吸收：

$$\\Delta S = \\frac{Q}{T} = nR\\ln\\frac{V_2}{V_1}。$$

熵只取决于状态，与气体如何到达该状态无关。气体向真空**自由膨胀**时，没有吸热也不做功，但末态与等温膨胀后相同，所以熵同样增加 $nR\\ln(V_2/V_1)$。

> **注意。** 自由膨胀中 $Q = 0$，但它不可逆，沿它积分 $dQ/T$ 得不到 $\\Delta S$。要用连接相同初末态的可逆过程来计算。`,
  ),
  isoCases,
  ({ n, V1, V2, free }) => {
    const dS = n * R * Math.log(V2 / V1);
    return {
      prompt: free
        ? t(
            `$${n}\\ \\mathrm{mol}$ of an ideal gas in an insulated box, confined to $${V1}\\ \\mathrm{L}$, is let out by breaking a partition so that it expands freely into a vacuum to fill $${V2}\\ \\mathrm{L}$. Find its change of entropy. Take $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$.`,
            `绝热箱中 $${n}\\ \\mathrm{mol}$ 理想气体原来限制在 $${V1}\\ \\mathrm{L}$ 内，打破隔板后自由膨胀到真空中，充满 $${V2}\\ \\mathrm{L}$。求它的熵变。取 $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$。`,
          )
        : t(
            `$${n}\\ \\mathrm{mol}$ of an ideal gas expands slowly at constant temperature from $${V1}\\ \\mathrm{L}$ to $${V2}\\ \\mathrm{L}$. Find its change of entropy. Take $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$.`,
            `$${n}\\ \\mathrm{mol}$ 理想气体在恒温下从 $${V1}\\ \\mathrm{L}$ 缓慢膨胀到 $${V2}\\ \\mathrm{L}$。求它的熵变。取 $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$。`,
          ),
      answer: dS,
      unit: "J/K",
      mistakes: [
        ...(free
          ? [miss(0, "Q = 0, but the process is irreversible: entropy is a function of state.", "Q = 0，但过程不可逆：熵是状态函数。")]
          : []),
        miss(n * R * Math.log10(V2 / V1), "Use the natural logarithm.", "要用自然对数。"),
        miss((n * R * V2) / V1, "ΔS = nR ln(V₂/V₁), with the logarithm.", "ΔS = nR ln(V₂/V₁)，要取对数。"),
      ],
      reason: free
        ? t(
            `The gas ends at the same temperature, as $\\Delta U = 0$. Between the same states a reversible isothermal expansion gives $\\Delta S = nR\\ln\\dfrac{V_2}{V_1} = ${n} \\times 8.31 \\times \\ln\\dfrac{${V2}}{${V1}} = ${qv(dS, "J/K")}$.`,
            `$\\Delta U = 0$，气体末温与初温相同。在相同的初末态之间取可逆等温膨胀：$\\Delta S = nR\\ln\\dfrac{V_2}{V_1} = ${n} \\times 8.31 \\times \\ln\\dfrac{${V2}}{${V1}} = ${qv(dS, "J/K")}$。`,
          )
        : t(
            `$\\Delta S = nR\\ln\\dfrac{V_2}{V_1} = ${n} \\times 8.31 \\times \\ln\\dfrac{${V2}}{${V1}} = ${qv(dS, "J/K")}$.`,
            `$\\Delta S = nR\\ln\\dfrac{V_2}{V_1} = ${n} \\times 8.31 \\times \\ln\\dfrac{${V2}}{${V1}} = ${qv(dS, "J/K")}$。`,
          ),
      check: free
        ? t(
            "The insulated gas's entropy rose with no heat: a free expansion is irreversible, as the second law requires. ✓",
            "隔热的气体没有吸热而熵增加：自由膨胀是不可逆的，符合热力学第二定律。✓",
          )
        : t("The gas took in heat, so its entropy rose. ✓", "气体吸了热，所以熵增加。✓"),
    };
  },
);

const flowCases: readonly { kind: "flow" | "melt"; Q: number; Th: number; Tc: number; m: number }[] = [
  { kind: "flow", Q: 1000, Th: 400, Tc: 300, m: 0 },
  { kind: "melt", Q: 0, Th: 0, Tc: 0, m: 0.5 },
  { kind: "flow", Q: 5000, Th: 600, Tc: 300, m: 0 },
  { kind: "melt", Q: 0, Th: 0, Tc: 0, m: 2 },
  { kind: "flow", Q: 2400, Th: 373, Tc: 273, m: 0 },
  { kind: "flow", Q: 800, Th: 1200, Tc: 300, m: 0 },
  { kind: "melt", Q: 0, Th: 0, Tc: 0, m: 0.1 },
  { kind: "flow", Q: 12000, Th: 350, Tc: 290, m: 0 },
  { kind: "melt", Q: 0, Th: 0, Tc: 0, m: 1.2 },
  { kind: "flow", Q: 3000, Th: 500, Tc: 250, m: 0 },
  { kind: "flow", Q: 600, Th: 320, Tc: 280, m: 0 },
];

const LF = 3.34e5;

const flowKP = quantityKP(
  "entropy-change-when-heat-flows",
  t("Entropy when heat flows or ice melts", "热传递和冰熔化时的熵变"),
  t(
    `Heat taken in at a fixed temperature, such as by ice melting at $273\\ \\mathrm{K}$, gives $\\Delta S = Q/T$: for melting, $\\Delta S = \\dfrac{mL_f}{T}$.

When heat $Q$ flows from a hot reservoir at $T_h$ to a cold one at $T_c$, the hot one loses entropy $Q/T_h$ and the cold one gains $Q/T_c$. As $T_c < T_h$, the total rises:

$$\\Delta S_{\\text{total}} = \\frac{Q}{T_c} - \\frac{Q}{T_h} > 0.$$

This is the **second law** in terms of entropy: in any real process the total entropy of everything involved increases. That is why heat flows from hot to cold, and never the other way by itself.

> **Watch out.** The cold reservoir gains more entropy than the hot one loses, because it receives the heat at a lower temperature. Use kelvins.`,
    `在固定温度下吸热，如冰在 $273\\ \\mathrm{K}$ 熔化，$\\Delta S = Q/T$：熔化时 $\\Delta S = \\dfrac{mL_f}{T}$。

热量 $Q$ 从温度为 $T_h$ 的高温热源流向温度为 $T_c$ 的低温热源时，高温热源的熵减少 $Q/T_h$，低温热源的熵增加 $Q/T_c$。因为 $T_c < T_h$，总熵增加：

$$\\Delta S_{\\text{总}} = \\frac{Q}{T_c} - \\frac{Q}{T_h} > 0。$$

这就是用熵表述的**热力学第二定律**：任何实际过程中，所有参与物体的总熵增加。所以热量自发地从高温物体流向低温物体，而不会反过来。

> **注意。** 低温热源增加的熵比高温热源减少的多，因为它在较低温度下吸热。要用开尔文。`,
  ),
  flowCases,
  ({ kind, Q, Th, Tc, m }) => {
    if (kind === "melt") {
      const dS = (m * LF) / 273;
      return {
        prompt: t(
          `$${m}\\ \\mathrm{kg}$ of ice at $0\\ {}^{\\circ}\\mathrm{C}$ melts into water at $0\\ {}^{\\circ}\\mathrm{C}$. Find the change of entropy of the ice. The specific latent heat of fusion of ice is $3.34 \\times 10^5\\ \\mathrm{J/kg}$.`,
          `$${m}\\ \\mathrm{kg}$ 0 °C 的冰熔化成 0 °C 的水。求冰的熵变。冰的熔化热为 $3.34 \\times 10^5\\ \\mathrm{J/kg}$。`,
        ),
        answer: dS,
        unit: "J/K",
        mistakes: [
          miss(m * LF, "Divide the heat by the absolute temperature, 273 K.", "要把热量除以热力学温度 273 K。"),
          miss(-dS, "The ice takes in heat, so its entropy rises.", "冰吸热，熵增加。"),
        ],
        reason: t(
          `$Q = mL_f = ${m} \\times 3.34 \\times 10^5 = ${qv(m * LF, "J")}$ at $T = 273\\ \\mathrm{K}$, so $\\Delta S = \\dfrac{Q}{T} = ${qv(dS, "J/K")}$.`,
          `$Q = mL_f = ${m} \\times 3.34 \\times 10^5 = ${qv(m * LF, "J")}$，在 $T = 273\\ \\mathrm{K}$ 下吸收，所以 $\\Delta S = \\dfrac{Q}{T} = ${qv(dS, "J/K")}$。`,
        ),
        check: t("Water is more disordered than ice, and its entropy is higher. ✓", "水比冰更无序，熵更大。✓"),
      };
    }
    const dS = Q / Tc - Q / Th;
    return {
      prompt: t(
        `$${Q}\\ \\mathrm{J}$ of heat flows by conduction from a large body at $${Th}\\ \\mathrm{K}$ to a large body at $${Tc}\\ \\mathrm{K}$, without changing their temperatures. Find the total change of entropy of the two.`,
        `$${Q}\\ \\mathrm{J}$ 的热量通过热传导从温度为 $${Th}\\ \\mathrm{K}$ 的大物体流向温度为 $${Tc}\\ \\mathrm{K}$ 的大物体，两者温度都不变。求两者总的熵变。`,
      ),
      answer: dS,
      unit: "J/K",
      mistakes: [
        miss(
          0,
          "Entropy is not conserved: the cold body gains more than the hot one loses.",
          "熵不守恒：低温物体增加的比高温物体减少的多。",
        ),
        miss(Q / Tc + Q / Th, "The hot body loses entropy Q/T_h.", "高温物体的熵减少 Q/T_h。"),
        miss(Q / (Th - Tc), "Divide Q by each temperature, not by their difference.", "Q 要分别除以两个温度，而不是除以温差。"),
      ],
      reason: t(
        `The cold body gains $\\dfrac{${Q}}{${Tc}} = ${sh(Q / Tc)}\\ \\mathrm{J/K}$ and the hot one loses $\\dfrac{${Q}}{${Th}} = ${sh(Q / Th)}\\ \\mathrm{J/K}$, so $\\Delta S = ${qv(dS, "J/K")}$.`,
        `低温物体增加 $\\dfrac{${Q}}{${Tc}} = ${sh(Q / Tc)}\\ \\mathrm{J/K}$，高温物体减少 $\\dfrac{${Q}}{${Th}} = ${sh(Q / Th)}\\ \\mathrm{J/K}$，所以 $\\Delta S = ${qv(dS, "J/K")}$。`,
      ),
      check: t(
        "The total is positive, as the second law requires for heat flowing from hot to cold. ✓",
        "总熵变为正，符合热量从高温流向低温时热力学第二定律的要求。✓",
      ),
    };
  },
);

/** entropyChanges is the topic of entropy as ∫dQ/T: heating a body, expanding a gas, melting and heat flowing from hot to cold. */
export const entropyChanges: TopicDef = {
  id: "entropy-changes",
  title: t("Entropy Changes", "熵变"),
  summary: t(
    "Find entropy changes ΔS = ∫dQ/T for a heated body, mc ln(T₂/T₁), for an expanding gas, nR ln(V₂/V₁), and for melting and heat flowing from hot to cold, and see that the total never falls.",
    "求熵变 ΔS = ∫dQ/T：物体受热时 mc ln(T₂/T₁)，气体膨胀时 nR ln(V₂/V₁)，以及熔化和热量从高温流向低温时的熵变，并看到总熵从不减少。",
  ),
  strand: "thermal",
  prerequisites: ["second-law-and-heat-engines"],
  encompasses: [],
  intro: t(
    `Energy is conserved in every process, yet many processes run only one way: heat flows from hot to cold, a gas spreads into an empty box but never gathers back into a corner. Something other than energy decides the direction.

That something is **entropy**. Its change is the heat taken in divided by the temperature, added up along a reversible path, and the second law says the total entropy never decreases. It is a property of the state, so it can be found for any change, reversible or not.

In this lesson we calculate entropy changes.`,
    `每个过程中能量都守恒，但许多过程只能朝一个方向进行：热量从高温流向低温，气体会扩散到空箱子里，却从不自己聚回角落。决定方向的是能量以外的东西。

那就是**熵**。沿可逆过程把吸收的热量除以温度再相加，就是熵的变化；热力学第二定律说总熵从不减少。熵是状态的性质，所以任何变化，无论可逆与否，都能求出熵变。

这节课计算熵变。`,
  ),
  knowledgePoints: [heatingKP, isoKP, flowKP],
};

// Carnot cycles and refrigerators

const carnotEfficiencyCases: readonly { Th: number; Tc: number; Qh: number; celsius: boolean; ask: "W" | "Qc" }[] = [
  { Th: 500, Tc: 300, Qh: 2000, celsius: false, ask: "W" },
  { Th: 227, Tc: 27, Qh: 1500, celsius: true, ask: "Qc" },
  { Th: 800, Tc: 300, Qh: 4000, celsius: false, ask: "W" },
  { Th: 100, Tc: 0, Qh: 1000, celsius: true, ask: "W" },
  { Th: 600, Tc: 350, Qh: 6000, celsius: false, ask: "Qc" },
  { Th: 327, Tc: 27, Qh: 900, celsius: true, ask: "W" },
  { Th: 1000, Tc: 400, Qh: 5000, celsius: false, ask: "Qc" },
  { Th: 527, Tc: 127, Qh: 2400, celsius: true, ask: "Qc" },
  { Th: 450, Tc: 290, Qh: 3000, celsius: false, ask: "W" },
  { Th: 1200, Tc: 300, Qh: 800, celsius: false, ask: "W" },
  { Th: 77, Tc: 7, Qh: 7000, celsius: true, ask: "Qc" },
];

const carnotEfficiencyKP = quantityKP(
  "work-of-a-carnot-engine",
  t("The work of a Carnot engine", "卡诺热机的功"),
  t(
    `A **Carnot engine** takes in heat $Q_h$ from a hot reservoir at $T_h$ and gives out $Q_c$ to a cold one at $T_c$, all reversibly. Its total entropy change over a cycle is zero, so $\\dfrac{Q_h}{T_h} = \\dfrac{Q_c}{T_c}$, and its efficiency is

$$\\eta = \\frac{W}{Q_h} = 1 - \\frac{Q_c}{Q_h} = 1 - \\frac{T_c}{T_h}.$$

The work per cycle is $W = Q_h - Q_c$. No engine between the same two temperatures can do better.

> **Watch out.** Use kelvins: $1 - 27/227$ in degrees Celsius is wrong; it is $1 - 300/500$.`,
    `**卡诺热机**可逆地从温度为 $T_h$ 的高温热源吸热 $Q_h$，向温度为 $T_c$ 的低温热源放热 $Q_c$。一个循环中总熵变为零，所以 $\\dfrac{Q_h}{T_h} = \\dfrac{Q_c}{T_c}$，效率为

$$\\eta = \\frac{W}{Q_h} = 1 - \\frac{Q_c}{Q_h} = 1 - \\frac{T_c}{T_h}。$$

每个循环做的功为 $W = Q_h - Q_c$。工作在同样两个温度之间的热机，效率不可能比它更高。

> **注意。** 要用开尔文：用摄氏度算 $1 - 27/227$ 是错的，应为 $1 - 300/500$。`,
  ),
  carnotEfficiencyCases,
  ({ Th, Tc, Qh, celsius, ask }) => {
    const a = celsius ? Th + 273 : Th;
    const b = celsius ? Tc + 273 : Tc;
    const eta = 1 - b / a;
    const W = Qh * eta;
    const Qc = Qh - W;
    return {
      prompt: t(
        `A Carnot engine works between reservoirs at $${temp(Th, celsius)}$ and $${temp(Tc, celsius)}$, taking in $${Qh}\\ \\mathrm{J}$ of heat from the hot one in each cycle. ${ask === "W" ? "How much work does it do in each cycle?" : "How much heat does it give out to the cold reservoir in each cycle?"}`,
        `卡诺热机工作在 $${temp(Th, celsius)}$ 和 $${temp(Tc, celsius)}$ 的两个热源之间，每个循环从高温热源吸热 $${Qh}\\ \\mathrm{J}$。${ask === "W" ? "它每个循环做多少功？" : "它每个循环向低温热源放出多少热量？"}`,
      ),
      answer: ask === "W" ? W : Qc,
      unit: "J",
      mistakes: [
        miss(
          ask === "W" ? Qc : W,
          ask === "W" ? "That is the heat given out; the work is Q_h − Q_c." : "That is the work; the heat given out is Q_h − W.",
          ask === "W" ? "这是放出的热量；功是 Q_h − Q_c。" : "这是功；放出的热量是 Q_h − W。",
        ),
        ...(celsius && Tc !== 0
          ? [miss(ask === "W" ? Qh * (1 - Tc / Th) : Qh * (Tc / Th), "Use kelvins in T_c/T_h.", "T_c/T_h 中要用开尔文。")]
          : []),
      ],
      reason: t(
        `${celsius ? `$T_h = ${a}\\ \\mathrm{K}$, $T_c = ${b}\\ \\mathrm{K}$. ` : ""}$\\eta = 1 - \\dfrac{${b}}{${a}} = ${sh(eta)}$, so $W = \\eta Q_h = ${qv(W, "J")}$${ask === "Qc" ? ` and $Q_c = Q_h - W = ${qv(Qc, "J")}$` : ""}.`,
        `${celsius ? `$T_h = ${a}\\ \\mathrm{K}$，$T_c = ${b}\\ \\mathrm{K}$。` : ""}$\\eta = 1 - \\dfrac{${b}}{${a}} = ${sh(eta)}$，所以 $W = \\eta Q_h = ${qv(W, "J")}$${ask === "Qc" ? `，$Q_c = Q_h - W = ${qv(Qc, "J")}$` : ""}。`,
      ),
      check: t(
        `$\\dfrac{Q_h}{T_h} = ${sh(Qh / a)}$ and $\\dfrac{Q_c}{T_c} = ${sh(Qc / b)}\\ \\mathrm{J/K}$: equal, as a reversible cycle needs. ✓`,
        `$\\dfrac{Q_h}{T_h} = ${sh(Qh / a)}$，$\\dfrac{Q_c}{T_c} = ${sh(Qc / b)}\\ \\mathrm{J/K}$：两者相等，符合可逆循环的要求。✓`,
      ),
    };
  },
);

const copCases: readonly { kind: "fridge" | "pump"; Tin: number; Tout: number; W: number }[] = [
  { kind: "fridge", Tin: 4, Tout: 25, W: 100 },
  { kind: "pump", Tin: 20, Tout: 0, W: 1000 },
  { kind: "fridge", Tin: -18, Tout: 22, W: 200 },
  { kind: "pump", Tin: 22, Tout: -5, W: 1500 },
  { kind: "fridge", Tin: 5, Tout: 30, W: 150 },
  { kind: "pump", Tin: 35, Tout: 5, W: 800 },
  { kind: "fridge", Tin: -25, Tout: 20, W: 300 },
  { kind: "pump", Tin: 18, Tout: 8, W: 500 },
  { kind: "fridge", Tin: 0, Tout: 35, W: 250 },
  { kind: "pump", Tin: 21, Tout: -10, W: 2000 },
  { kind: "fridge", Tin: 10, Tout: 40, W: 400 },
];

const copKP = quantityKP(
  "refrigerators-and-heat-pumps",
  t("Refrigerators and heat pumps", "制冷机与热泵"),
  t(
    `Run a Carnot engine backwards and work $W$ pumps heat $Q_c$ out of a cold place and delivers $Q_h = Q_c + W$ to a warm one. The **coefficient of performance** (COP) says how much heat moves per joule of work:

- a **refrigerator** wants $Q_c$: $\\ \\text{COP} = \\dfrac{Q_c}{W} = \\dfrac{T_c}{T_h - T_c}$ at best;
- a **heat pump** warming a house wants $Q_h$: $\\ \\text{COP} = \\dfrac{Q_h}{W} = \\dfrac{T_h}{T_h - T_c}$ at best.

Both can be well above 1: the work only moves heat, it does not have to supply it.

> **Watch out.** Use kelvins, and the right one on top: $T_c$ for a refrigerator, $T_h$ for a heat pump. The smaller the temperature difference, the larger the COP.`,
    `让卡诺热机反向运行，外界做功 $W$，把热量 $Q_c$ 从低温处抽出，向高温处放出 $Q_h = Q_c + W$。**制冷系数**（性能系数，COP）表示每焦耳功能搬运多少热量：

- **制冷机**需要的是 $Q_c$：$\\ \\text{COP} = \\dfrac{Q_c}{W}$，最大为 $\\dfrac{T_c}{T_h - T_c}$；
- 给房屋供暖的**热泵**需要的是 $Q_h$：$\\ \\text{COP} = \\dfrac{Q_h}{W}$，最大为 $\\dfrac{T_h}{T_h - T_c}$。

两者都可以远大于 1：功只是搬运热量，而不必提供热量。

> **注意。** 要用开尔文，分子要选对：制冷机用 $T_c$，热泵用 $T_h$。温差越小，COP 越大。`,
  ),
  copCases,
  ({ kind, Tin, Tout, W }) => {
    const fridge = kind === "fridge";
    const Tc = (fridge ? Tin : Tout) + 273;
    const Th = (fridge ? Tout : Tin) + 273;
    const cop = fridge ? Tc / (Th - Tc) : Th / (Th - Tc);
    const Q = cop * W;
    return {
      prompt: fridge
        ? t(
            `An ideal (Carnot) refrigerator keeps its inside at $${Tin}\\ {}^{\\circ}\\mathrm{C}$ in a kitchen at $${Tout}\\ {}^{\\circ}\\mathrm{C}$. How much heat can it remove from the inside for each $${W}\\ \\mathrm{J}$ of work?`,
            `理想（卡诺）冰箱在 $${Tout}\\ {}^{\\circ}\\mathrm{C}$ 的厨房里使箱内保持 $${Tin}\\ {}^{\\circ}\\mathrm{C}$。每消耗 $${W}\\ \\mathrm{J}$ 的功，它最多能从箱内抽出多少热量？`,
          )
        : t(
            `An ideal (Carnot) heat pump keeps a house at $${Tin}\\ {}^{\\circ}\\mathrm{C}$, drawing heat from the air outside at $${Tout}\\ {}^{\\circ}\\mathrm{C}$. How much heat can it deliver into the house for each $${W}\\ \\mathrm{J}$ of work?`,
            `理想（卡诺）热泵从 $${Tout}\\ {}^{\\circ}\\mathrm{C}$ 的室外空气中吸热，使房屋保持 $${Tin}\\ {}^{\\circ}\\mathrm{C}$。每消耗 $${W}\\ \\mathrm{J}$ 的功，它最多能向室内送入多少热量？`,
          ),
      answer: Q,
      unit: "J",
      mistakes: [
        miss(
          fridge ? (Th / (Th - Tc)) * W : (Tc / (Th - Tc)) * W,
          fridge ? "For a refrigerator the COP is T_c/(T_h − T_c)." : "For a heat pump the COP is T_h/(T_h − T_c).",
          fridge ? "制冷机的 COP 是 T_c/(T_h − T_c)。" : "热泵的 COP 是 T_h/(T_h − T_c)。",
        ),
        miss(
          (1 - Tc / Th) * W,
          "That is the engine efficiency; run backwards, the heat moved per joule is the COP.",
          "这是热机效率；反向运行时每焦耳搬运的热量是 COP。",
        ),
        ...((fridge ? Tin : Tout) !== 0
          ? [miss((fridge ? Tin / (Tout - Tin) : Tin / (Tin - Tout)) * W, "Use kelvins in the ratio.", "比值中要用开尔文。")]
          : []),
      ],
      reason: t(
        `$T_c = ${Tc}\\ \\mathrm{K}$, $T_h = ${Th}\\ \\mathrm{K}$, so $\\text{COP} = \\dfrac{${fridge ? Tc : Th}}{${Th} - ${Tc}} = ${sh(cop)}$ and ${fridge ? "Q_c" : "Q_h"} $= \\text{COP} \\times W = ${qv(Q, "J")}$.`
          .replace("and Q_c $=", "and $Q_c =")
          .replace("and Q_h $=", "and $Q_h ="),
        `$T_c = ${Tc}\\ \\mathrm{K}$，$T_h = ${Th}\\ \\mathrm{K}$，所以 $\\text{COP} = \\dfrac{${fridge ? Tc : Th}}{${Th} - ${Tc}} = ${sh(cop)}$，$${fridge ? "Q_c" : "Q_h"} = \\text{COP} \\times W = ${qv(Q, "J")}$。`,
      ),
      check: fridge
        ? t(`It dumps $Q_h = Q_c + W = ${qv(Q + W, "J")}$ into the kitchen. ✓`, `它向厨房放出 $Q_h = Q_c + W = ${qv(Q + W, "J")}$。✓`)
        : t(
            `It takes $Q_c = Q_h - W = ${qv(Q - W, "J")}$ from the cold air outside. ✓`,
            `它从室外冷空气中吸收 $Q_c = Q_h - W = ${qv(Q - W, "J")}$。✓`,
          ),
    };
  },
);

const carnotCycleFigure = (): Figure => {
  const g = 5 / 3;
  const iso = (c: number, a: number, b: number): [number, number][] => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const V = a + ((b - a) * i) / 60;
      pts.push([V, c / V]);
    }
    return pts;
  };
  const adiabat = (V0: number, p0: number, a: number, b: number): [number, number][] => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 60; i++) {
      const V = a + ((b - a) * i) / 60;
      pts.push([V, p0 * (V0 / V) ** g]);
    }
    return pts;
  };
  const VA = 1;
  const VB = 3;
  const VC = VB * (1 / 0.6) ** 1.5;
  const VD = VA * (1 / 0.6) ** 1.5;
  const svg = graph({ xMax: 8, xStep: 1, yMin: 0, yMax: 11, yStep: 1, xName: "V/L", yName: "p/(10⁵ Pa)" }, [
    { kind: "line", points: iso(10, VA, VB), accent: true },
    { kind: "line", points: adiabat(VB, 10 / VB, VB, VC), accent: true },
    { kind: "line", points: iso(6, VD, VC), accent: true },
    { kind: "line", points: adiabat(VA, 10, VA, VD), accent: true },
    { kind: "point", at: [VA, 10], label: "A", dir: "ne" },
    { kind: "point", at: [VB, 10 / VB], label: "B", dir: "ne" },
    { kind: "point", at: [VC, 6 / VC], label: "C", dir: "n" },
    { kind: "point", at: [VD, 6 / VD], label: "D", dir: "sw" },
  ]);
  return fig(
    svg,
    "A Carnot cycle on a p–V graph: an isotherm at T_h from A to B, an adiabat down from B to C, an isotherm at T_c from C back to D, and an adiabat up from D to A.",
    "p-V 图上的卡诺循环：A 到 B 为温度 T_h 的等温线，B 到 C 为向下的绝热线，C 到 D 为温度 T_c 的等温线，D 到 A 为向上的绝热线。",
  );
};

const carnotFigure = carnotCycleFigure();

type Step = "ab" | "bc" | "cd" | "da";

const stepCategories: Record<Step, Category> = {
  ab: {
    name: t("A → B", "A → B"),
    not: t(
      "A → B is the isothermal expansion at T_h: the gas takes in Q_h and does as much work.",
      "A → B 是温度 T_h 下的等温膨胀：气体吸热 Q_h，并对外做等量的功。",
    ),
  },
  bc: {
    name: t("B → C", "B → C"),
    not: t(
      "B → C is the adiabatic expansion: no heat flows, and the gas cools from T_h to T_c.",
      "B → C 是绝热膨胀：没有热量交换，气体从 T_h 降温到 T_c。",
    ),
  },
  cd: {
    name: t("C → D", "C → D"),
    not: t(
      "C → D is the isothermal compression at T_c: work is done on the gas and it gives out Q_c.",
      "C → D 是温度 T_c 下的等温压缩：外界对气体做功，气体放热 Q_c。",
    ),
  },
  da: {
    name: t("D → A", "D → A"),
    not: t(
      "D → A is the adiabatic compression: no heat flows, and the gas warms from T_c to T_h.",
      "D → A 是绝热压缩：没有热量交换，气体从 T_c 升温到 T_h。",
    ),
  },
};

const stepCases: readonly Case<Step>[] = [
  {
    q: t("In which step does the gas take in heat from the hot reservoir?", "气体在哪一步从高温热源吸热？"),
    k: "ab",
    reason: t("Heat enters while the gas expands at $T_h$: **A → B**.", "气体在 $T_h$ 下膨胀时吸热：**A → B**。"),
  },
  {
    q: t("In which step does the gas give out heat to the cold reservoir?", "气体在哪一步向低温热源放热？"),
    k: "cd",
    reason: t("Heat leaves while the gas is compressed at $T_c$: **C → D**.", "气体在 $T_c$ 下被压缩时放热：**C → D**。"),
  },
  {
    q: t("In which step does the gas cool from T_h to T_c with no heat flowing?", "气体在哪一步不传热而从 T_h 降温到 T_c？"),
    k: "bc",
    reason: t(
      "The adiabatic expansion from the hot isotherm down to the cold one: **B → C**.",
      "从高温等温线到低温等温线的绝热膨胀：**B → C**。",
    ),
  },
  {
    q: t("In which step is the gas warmed from T_c to T_h with no heat flowing?", "气体在哪一步不传热而从 T_c 升温到 T_h？"),
    k: "da",
    reason: t(
      "The adiabatic compression from the cold isotherm up to the hot one: **D → A**.",
      "从低温等温线到高温等温线的绝热压缩：**D → A**。",
    ),
  },
  {
    q: t("In which step is the gas compressed at constant temperature?", "气体在哪一步被等温压缩？"),
    k: "cd",
    reason: t("The volume falls along the $T_c$ isotherm: **C → D**.", "体积沿 $T_c$ 等温线减小：**C → D**。"),
  },
  {
    q: t("In which step does the gas expand at constant temperature?", "气体在哪一步等温膨胀？"),
    k: "ab",
    reason: t("The volume grows along the $T_h$ isotherm: **A → B**.", "体积沿 $T_h$ 等温线增大：**A → B**。"),
  },
  {
    q: t("In which step does the internal energy of the gas fall?", "气体的内能在哪一步减少？"),
    k: "bc",
    reason: t("The internal energy of an ideal gas falls only when it cools: **B → C**.", "理想气体的内能只在降温时减少：**B → C**。"),
  },
  {
    q: t("In which step does the internal energy of the gas rise?", "气体的内能在哪一步增加？"),
    k: "da",
    reason: t("The internal energy of an ideal gas rises only when it warms: **D → A**.", "理想气体的内能只在升温时增加：**D → A**。"),
  },
  {
    q: t("In which step does the entropy of the gas increase?", "气体的熵在哪一步增加？"),
    k: "ab",
    reason: t(
      "Entropy rises by $Q_h/T_h$ when heat enters: **A → B**. The adiabats have no change of entropy.",
      "吸热时熵增加 $Q_h/T_h$：**A → B**。绝热过程熵不变。",
    ),
  },
  {
    q: t("In which step does the entropy of the gas decrease?", "气体的熵在哪一步减少？"),
    k: "cd",
    reason: t("Entropy falls by $Q_c/T_c$ when heat leaves: **C → D**.", "放热时熵减少 $Q_c/T_c$：**C → D**。"),
  },
  {
    q: t(
      "Along which step does the gas do work equal to the fall in its own internal energy?",
      "气体在哪一步对外做的功等于它内能的减少量？",
    ),
    k: "bc",
    reason: t(
      "With $Q = 0$, $W_{\\text{by}} = -\\Delta U$ as it expands: **B → C**.",
      "$Q = 0$ 且膨胀时，$W_{\\text{对外}} = -\\Delta U$：**B → C**。",
    ),
  },
  {
    q: t("Along which step does the work done on the gas all leave it as heat?", "在哪一步外界对气体做的功全部以热量形式放出？"),
    k: "cd",
    reason: t(
      "At constant temperature $\\Delta U = 0$, so the work done on the gas equals the heat it gives out: **C → D**.",
      "等温时 $\\Delta U = 0$，外界做的功等于放出的热量：**C → D**。",
    ),
  },
];

const carnotCycleKP: KnowledgePointDef = {
  id: "carnot-cycle-on-a-p-v-graph",
  title: t("The Carnot cycle on a p–V graph", "p-V 图上的卡诺循环"),
  explanation: t(
    `A **Carnot cycle** has four reversible steps, which on a $p$–$V$ graph run clockwise:

1. **A → B**: isothermal expansion at $T_h$; the gas takes in $Q_h$.
2. **B → C**: adiabatic expansion; the gas cools to $T_c$.
3. **C → D**: isothermal compression at $T_c$; the gas gives out $Q_c$.
4. **D → A**: adiabatic compression; the gas warms back to $T_h$.

The area enclosed is the net work per cycle, $W = Q_h - Q_c$. Heat flows only on the two isotherms, so the entropy of the gas changes only there.

> **Watch out.** On the adiabats the temperature changes with no heat flowing; on the isotherms heat flows with no change of temperature.`,
    `**卡诺循环**由四个可逆过程组成，在 $p$-$V$ 图上沿顺时针方向进行：

1. **A → B**：温度 $T_h$ 下的等温膨胀，气体吸热 $Q_h$；
2. **B → C**：绝热膨胀，气体降温到 $T_c$；
3. **C → D**：温度 $T_c$ 下的等温压缩，气体放热 $Q_c$；
4. **D → A**：绝热压缩，气体升温回到 $T_h$。

围成的面积是每个循环的净功 $W = Q_h - Q_c$。只有在两条等温线上才有热量交换，所以气体的熵只在那里变化。

> **注意。** 绝热线上温度变化而没有热量交换；等温线上有热量交换而温度不变。`,
  ),
  generate: (rng): Problem => ({
    ...classify(
      rng,
      stepCategories,
      stepCases,
      t("Heat flows only along the isotherms A → B and C → D. ✓", "只有在等温线 A → B 和 C → D 上才有热量交换。✓"),
    ),
    figure: carnotFigure,
  }),
};

/** carnotCyclesAndRefrigerators is the topic of the Carnot cycle, the work and efficiency of a Carnot engine, and refrigerators and heat pumps run in reverse. */
export const carnotCyclesAndRefrigerators: TopicDef = {
  id: "carnot-cycles-and-refrigerators",
  title: t("Carnot Cycles and Refrigerators", "卡诺循环与制冷机"),
  summary: t(
    "Follow the four steps of a Carnot cycle on a p–V graph, find the work of a Carnot engine from η = 1 − T_c/T_h, and the heat moved by ideal refrigerators and heat pumps from their coefficients of performance.",
    "在 p-V 图上分析卡诺循环的四个过程，由 η = 1 − T_c/T_h 求卡诺热机的功，并由制冷系数求理想制冷机和热泵搬运的热量。",
  ),
  strand: "thermal",
  prerequisites: ["entropy-changes", "adiabatic-processes"],
  encompasses: [{ topic: "second-law-and-heat-engines", weight: 0.2 }],
  intro: t(
    `No heat engine turns all its heat into work; some must always be passed on to something colder. Sadi Carnot asked how much at least, and answered with an ideal engine made only of reversible steps: two isotherms and two adiabats.

Its efficiency, $1 - T_c/T_h$, depends only on the two temperatures and is the most any engine can reach. Run backwards, the same cycle is an ideal refrigerator or heat pump, which uses work to move heat from cold to hot.

In this lesson we analyse the Carnot cycle, engines, refrigerators and heat pumps.`,
    `任何热机都不能把吸收的热量全部变为功；总有一部分要传给更冷的物体。卡诺问这一部分至少是多少，他的回答是一台只由可逆过程组成的理想热机：两条等温线和两条绝热线。

它的效率 $1 - T_c/T_h$ 只取决于两个温度，是任何热机所能达到的最大值。反向运行时，同样的循环就是理想的制冷机或热泵，用功把热量从低温处搬到高温处。

这节课分析卡诺循环、热机、制冷机和热泵。`,
  ),
  knowledgePoints: [carnotEfficiencyKP, copKP, carnotCycleKP],
};

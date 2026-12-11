import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import {
  approx,
  choiceProblem,
  decimal,
  floating,
  hydraulicPress,
  pipe,
  qty,
  quantityProblem,
  show,
  weighedInLiquid,
} from "@ga/subject-physics";

const g = Q.parse("9.8");
/** p0 is atmospheric pressure at sea level, as the problems of this unit give it. */
const p0 = Q.of(101_000);
const thousand = Q.of(1000);
const perCm2 = Q.of(1, 10_000);
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** pairs lists every pair of an item of xs and an item of ys, for generators that cycle through both at once. */
const pairs = <A, B>(xs: readonly A[], ys: readonly B[]): (readonly [A, B])[] => xs.flatMap((x) => ys.map((y) => [x, y] as const));

/** Material is a solid with its density in kilograms per cubic metre. */
interface Material {
  readonly en: string;
  readonly zh: string;
  readonly rho: number;
}

const solids: readonly Material[] = [
  { en: "aluminium", zh: "铝", rho: 2700 },
  { en: "iron", zh: "铁", rho: 7900 },
  { en: "copper", zh: "铜", rho: 8900 },
  { en: "lead", zh: "铅", rho: 11300 },
  { en: "gold", zh: "金", rho: 19300 },
  { en: "silver", zh: "银", rho: 10500 },
  { en: "glass", zh: "玻璃", rho: 2500 },
  { en: "brass", zh: "黄铜", rho: 8500 },
  { en: "oak", zh: "橡木", rho: 700 },
  { en: "cork", zh: "软木", rho: 240 },
  { en: "ice", zh: "冰", rho: 900 },
  { en: "concrete", zh: "混凝土", rho: 2400 },
];

const liquids: readonly Material[] = [
  { en: "water", zh: "水", rho: 1000 },
  { en: "sea water", zh: "海水", rho: 1030 },
  { en: "cooking oil", zh: "食用油", rho: 920 },
  { en: "petrol", zh: "汽油", rho: 700 },
  { en: "mercury", zh: "水银", rho: 13600 },
  { en: "alcohol", zh: "酒精", rho: 800 },
  { en: "milk", zh: "牛奶", rho: 1030 },
  { en: "honey", zh: "蜂蜜", rho: 1400 },
];

const densityFromMassVolume: KnowledgePointDef = {
  id: "density-from-mass-and-volume",
  title: t("Density from mass and volume", "由质量和体积求密度"),
  explanation: t(
    `The **density** of a material is its mass per unit volume:

$$\\rho = \\frac{m}{V},$$

in kilograms per cubic metre, $\\mathrm{kg/m^{3}}$, or grams per cubic centimetre, $\\mathrm{g/cm^{3}}$. Since $1\\ \\mathrm{g} = 10^{-3}\\ \\mathrm{kg}$ and $1\\ \\mathrm{cm^{3}} = 10^{-6}\\ \\mathrm{m^{3}}$,

$$1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}.$$

A block of aluminium of $135\\ \\mathrm{g}$ and $50\\ \\mathrm{cm^{3}}$ has $\\rho = \\frac{135}{50} = 2.7\\ \\mathrm{g/cm^{3}} = 2700\\ \\mathrm{kg/m^{3}}$. Density belongs to the material: a bigger block of aluminium has more mass and more volume, but the same density.

> **Watch out.** Divide the mass by the volume, not the other way round, and convert with care: $1\\ \\mathrm{g/cm^{3}}$ is $1000\\ \\mathrm{kg/m^{3}}$, not $1\\ \\mathrm{kg/m^{3}}$.`,
    `物质的**密度**是单位体积的质量：

$$\\rho = \\frac{m}{V},$$

单位是千克每立方米 $\\mathrm{kg/m^{3}}$，或克每立方厘米 $\\mathrm{g/cm^{3}}$。因为 $1\\ \\mathrm{g} = 10^{-3}\\ \\mathrm{kg}$，$1\\ \\mathrm{cm^{3}} = 10^{-6}\\ \\mathrm{m^{3}}$，所以

$$1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}.$$

质量 $135\\ \\mathrm{g}$、体积 $50\\ \\mathrm{cm^{3}}$ 的铝块，$\\rho = \\frac{135}{50} = 2.7\\ \\mathrm{g/cm^{3}} = 2700\\ \\mathrm{kg/m^{3}}$。密度是物质的特性：更大的铝块质量更大、体积也更大，密度却相同。

> **注意。** 用质量除以体积，不要反过来；换算单位要小心：$1\\ \\mathrm{g/cm^{3}}$ 等于 $1000\\ \\mathrm{kg/m^{3}}$，而不是 $1\\ \\mathrm{kg/m^{3}}$。`,
  ),
  generate(rng) {
    const s = rng.cycle(solids);
    const V = Q.of(rng.pick([20, 40, 50, 80, 100, 125, 200, 250]));
    const rho = Q.of(s.rho);
    const m = rho.div(thousand).mul(V);
    return quantityProblem({
      prompt: t(
        `A block of ${s.en} has a mass of $${qty(m, "g")}$ and a volume of $${qty(V, "cm^3")}$. What is the density of ${s.en}, in kilograms per cubic metre?`,
        `一块${s.zh}的质量为 $${qty(m, "g")}$，体积为 $${qty(V, "cm^3")}$。${s.zh}的密度是多少千克每立方米？`,
      ),
      answer: rho,
      unit: "kg/m^3",
      strict: true,
      mistakes: [
        {
          value: rho.div(thousand),
          why: t(
            "This is the density in $\\mathrm{g/cm^{3}}$. Since $1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$, multiply by $1000$.",
            "这是以 $\\mathrm{g/cm^{3}}$ 为单位的密度。$1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$，还要乘以 $1000$。",
          ),
        },
        {
          value: V.div(m).mul(thousand),
          why: t("Density is mass divided by volume, not volume divided by mass.", "密度是质量除以体积，而不是体积除以质量。"),
        },
      ],
      solution: t(
        `Divide the mass by the volume, in grams and cubic centimetres:

$$\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} = ${qty(rho.div(thousand), "g/cm^3")} = ${qty(rho, "kg/m^3")},$$

since $1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$.

**Check.** $${show(V)}\\ \\mathrm{cm^{3}} = ${show(V.mul(Q.of(1, 1_000_000)))}\\ \\mathrm{m^{3}}$, and $${show(rho)} \\times ${show(V.mul(Q.of(1, 1_000_000)))} = ${show(m.div(thousand))}\\ \\mathrm{kg} = ${show(m)}\\ \\mathrm{g}$. ✓`,
        `用质量除以体积，以克和立方厘米为单位：

$$\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} = ${qty(rho.div(thousand), "g/cm^3")} = ${qty(rho, "kg/m^3")},$$

因为 $1\\ \\mathrm{g/cm^{3}} = 1000\\ \\mathrm{kg/m^{3}}$。

**检验。** $${show(V)}\\ \\mathrm{cm^{3}} = ${show(V.mul(Q.of(1, 1_000_000)))}\\ \\mathrm{m^{3}}$，$${show(rho)} \\times ${show(V.mul(Q.of(1, 1_000_000)))} = ${show(m.div(thousand))}\\ \\mathrm{kg} = ${show(m)}\\ \\mathrm{g}$。✓`,
      ),
    });
  },
};

const massFromDensity: KnowledgePointDef = {
  id: "mass-from-density-and-volume",
  title: t("Mass from density and volume", "由密度和体积求质量"),
  explanation: t(
    `Rearranging $\\rho = \\frac{m}{V}$ gives the mass of a known volume of a material:

$$m = \\rho V.$$

Volumes of liquids are often given in litres: $1\\ \\mathrm{L} = 1000\\ \\mathrm{cm^{3}} = 10^{-3}\\ \\mathrm{m^{3}}$. So $5\\ \\mathrm{L}$ of cooking oil, of density $920\\ \\mathrm{kg/m^{3}}$, has a mass of $920 \\times 5 \\times 10^{-3} = 4.6\\ \\mathrm{kg}$.

> **Watch out.** Put the volume in cubic metres before multiplying by a density in $\\mathrm{kg/m^{3}}$: a litre is a thousandth of a cubic metre.`,
    `把 $\\rho = \\frac{m}{V}$ 变形，就得到已知体积的物质的质量：

$$m = \\rho V.$$

液体的体积常以升为单位：$1\\ \\mathrm{L} = 1000\\ \\mathrm{cm^{3}} = 10^{-3}\\ \\mathrm{m^{3}}$。所以 $5\\ \\mathrm{L}$ 密度为 $920\\ \\mathrm{kg/m^{3}}$ 的食用油，质量为 $920 \\times 5 \\times 10^{-3} = 4.6\\ \\mathrm{kg}$。

> **注意。** 密度以 $\\mathrm{kg/m^{3}}$ 为单位时，要先把体积化成立方米再相乘：$1$ 升是千分之一立方米。`,
  ),
  generate(rng) {
    const l = rng.cycle(liquids);
    const litres = Q.parse(rng.pick(["0.5", "2", "5", "10", "20", "50"]));
    const rho = Q.of(l.rho);
    const V = litres.div(thousand);
    const m = rho.mul(V);
    return quantityProblem({
      prompt: t(
        `A container holds $${qty(litres, "L")}$ of ${l.en}, whose density is $${qty(rho, "kg/m^3")}$. What is the mass of the ${l.en}?`,
        `容器里装有 $${qty(litres, "L")}$ ${l.zh}，${l.zh}的密度为 $${qty(rho, "kg/m^3")}$。这些${l.zh}的质量是多少？`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        {
          value: rho.mul(litres),
          why: t(
            "Convert the litres to cubic metres first: $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^{3}}$.",
            "先把升化成立方米：$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^{3}}$。",
          ),
        },
        { value: V.div(rho), why: t("Multiply the density by the volume: $m = \\rho V$.", "要用密度乘以体积：$m = \\rho V$。") },
      ],
      solution: t(
        `In cubic metres the volume is $V = ${show(litres)} \\times 10^{-3} = ${qty(V, "m^3")}$. Then

$$m = \\rho V = ${show(rho)} \\times ${show(V)} ${approx(m)} ${qty(m, "kg")}.$$

**Check.** $\\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} ${approx(m.div(V))} ${show(m.div(V))}\\ \\mathrm{kg/m^{3}}$, the density of ${l.en}. ✓`,
        `体积化成立方米为 $V = ${show(litres)} \\times 10^{-3} = ${qty(V, "m^3")}$。于是

$$m = \\rho V = ${show(rho)} \\times ${show(V)} ${approx(m)} ${qty(m, "kg")}.$$

**检验。** $\\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} ${approx(m.div(V))} ${show(m.div(V))}\\ \\mathrm{kg/m^{3}}$，正是${l.zh}的密度。✓`,
      ),
    });
  },
};

const volumeFromDensity: KnowledgePointDef = {
  id: "volume-from-mass-and-density",
  title: t("Volume from mass and density", "由质量和密度求体积"),
  explanation: t(
    `Rearranging once more gives the volume a mass of a material takes up:

$$V = \\frac{m}{\\rho}.$$

With $m$ in kilograms and $\\rho$ in $\\mathrm{kg/m^{3}}$ the volume comes out in cubic metres; for small objects it is easier to read in cubic centimetres, $1\\ \\mathrm{m^{3}} = 10^{6}\\ \\mathrm{cm^{3}}$. A $1\\ \\mathrm{kg}$ bar of gold, of density $19\\,300\\ \\mathrm{kg/m^{3}}$, has $V = \\frac{1}{19\\,300} \\approx 5.18 \\times 10^{-5}\\ \\mathrm{m^{3}} \\approx 51.8\\ \\mathrm{cm^{3}}$: smaller than a matchbox. A denser material packs the same mass into less space.

> **Watch out.** A cubic metre is a million cubic centimetres, not a hundred: each of its three sides is $100\\ \\mathrm{cm}$.`,
    `再变形一次，就得到一定质量的物质所占的体积：

$$V = \\frac{m}{\\rho}.$$

$m$ 以千克、$\\rho$ 以 $\\mathrm{kg/m^{3}}$ 为单位时，体积的单位是立方米；小物体的体积用立方厘米表示更直观，$1\\ \\mathrm{m^{3}} = 10^{6}\\ \\mathrm{cm^{3}}$。$1\\ \\mathrm{kg}$ 的金条，密度为 $19\\,300\\ \\mathrm{kg/m^{3}}$，$V = \\frac{1}{19\\,300} \\approx 5.18 \\times 10^{-5}\\ \\mathrm{m^{3}} \\approx 51.8\\ \\mathrm{cm^{3}}$，比一个火柴盒还小。密度越大的物质，同样的质量占的空间越小。

> **注意。** $1$ 立方米是一百万立方厘米，而不是一百立方厘米：它的三条棱各长 $100\\ \\mathrm{cm}$。`,
  ),
  generate(rng) {
    const s = rng.cycle(solids);
    const m = Q.parse(rng.pick(["0.5", "1", "2", "3", "5"]));
    const rho = Q.of(s.rho);
    const V = m.div(rho);
    const cm3 = V.mul(Q.of(1_000_000));
    return quantityProblem({
      prompt: t(
        `A piece of ${s.en} has a mass of $${qty(m, "kg")}$. The density of ${s.en} is $${qty(rho, "kg/m^3")}$. What is its volume, in cubic centimetres?`,
        `一块${s.zh}的质量为 $${qty(m, "kg")}$，${s.zh}的密度为 $${qty(rho, "kg/m^3")}$。它的体积是多少立方厘米？`,
      ),
      answer: cm3,
      unit: "cm^3",
      strict: true,
      mistakes: [
        {
          value: V,
          why: t(
            "This is the volume in cubic metres. Multiply by $10^{6}$ for cubic centimetres.",
            "这是以立方米为单位的体积。乘以 $10^{6}$ 才是立方厘米。",
          ),
        },
        {
          value: cm3.div(Q.of(10_000)),
          why: t(
            "$1\\ \\mathrm{m^{3}} = 10^{6}\\ \\mathrm{cm^{3}}$, since each side of $1\\ \\mathrm{m}$ is $100\\ \\mathrm{cm}$.",
            "$1\\ \\mathrm{m^{3}} = 10^{6}\\ \\mathrm{cm^{3}}$，因为 $1\\ \\mathrm{m}$ 的每条边都是 $100\\ \\mathrm{cm}$。",
          ),
        },
        {
          value: rho.div(m),
          why: t("Divide the mass by the density: $V = \\frac{m}{\\rho}$.", "用质量除以密度：$V = \\frac{m}{\\rho}$。"),
        },
      ],
      solution: t(
        `Divide the mass by the density:

$$V = \\frac{m}{\\rho} = \\frac{${show(m)}}{${show(rho)}} \\approx ${qty(V, "m^3")} = ${show(V)} \\times 10^{6}\\ \\mathrm{cm^{3}} ${approx(cm3)} ${qty(cm3, "cm^3")}.$$

**Check.** In grams and cubic centimetres, $\\rho = ${show(rho.div(thousand))}\\ \\mathrm{g/cm^{3}}$, and $${show(rho.div(thousand))} \\times ${show(cm3)} \\approx ${show(m.mul(thousand))}\\ \\mathrm{g}$, the mass. ✓`,
        `用质量除以密度：

$$V = \\frac{m}{\\rho} = \\frac{${show(m)}}{${show(rho)}} \\approx ${qty(V, "m^3")} = ${show(V)} \\times 10^{6}\\ \\mathrm{cm^{3}} ${approx(cm3)} ${qty(cm3, "cm^3")}.$$

**检验。** 以克和立方厘米为单位，$\\rho = ${show(rho.div(thousand))}\\ \\mathrm{g/cm^{3}}$，$${show(rho.div(thousand))} \\times ${show(cm3)} \\approx ${show(m.mul(thousand))}\\ \\mathrm{g}$，正是质量。✓`,
      ),
    });
  },
};

/** density teaches density as mass per unit volume, with its two units and both rearrangements. */
export const density: TopicDef = {
  id: "density",
  title: t("Density", "密度"),
  summary: t(
    "Find the density of a material from a mass and a volume, and the mass or volume of a body from its density.",
    "由质量和体积求物质的密度，并由密度求物体的质量或体积。",
  ),
  strand: "mechanics",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [],
  intro: t(
    `A kilogram of feathers and a kilogram of lead have the same mass, but the feathers fill a sack and the lead fits in a hand. What differs is how tightly the mass is packed: the **density** of the material, its mass per unit volume, $\\rho = \\frac{m}{V}$.

Density is a property of the material, not of the particular object: every piece of pure gold has a density of $19\\,300\\ \\mathrm{kg/m^{3}}$, whatever its size. That is how Archimedes could tell whether a crown was pure gold, and it decides, as later lessons show, what floats and what sinks.

In this lesson we find densities, and use them to find masses and volumes, converting between $\\mathrm{kg/m^{3}}$ and $\\mathrm{g/cm^{3}}$.`,
    `$1$ 千克羽毛和 $1$ 千克铅质量相同，可羽毛能装满一个口袋，铅却能握在手里。区别在于质量"挤"得有多紧：这就是物质的**密度**，即单位体积的质量，$\\rho = \\frac{m}{V}$。

密度是物质的属性，与具体物体无关：每一块纯金的密度都是 $19\\,300\\ \\mathrm{kg/m^{3}}$，不论大小。阿基米德正是凭此判断王冠是不是纯金的；后面的课还会看到，密度决定了物体是浮还是沉。

这节课求密度，并用密度求质量和体积，在 $\\mathrm{kg/m^{3}}$ 和 $\\mathrm{g/cm^{3}}$ 之间换算。`,
  ),
  knowledgePoints: [densityFromMassVolume, massFromDensity, volumeFromDensity],
};

/** Contact is a force pressing on an area, with the unit the area is given in and its size in square metres. */
const areaUnits = { "m^2": Q.of(1), "cm^2": perCm2, "mm^2": Q.of(1, 1_000_000) } as const;

const contacts = [
  {
    en: (F: string, A: string) => `A box resting on the floor presses down on it with a force of $${F}$ over an area of $${A}$.`,
    zh: (F: string, A: string) => `放在地面上的箱子以 $${F}$ 的力压在地面上，接触面积为 $${A}$。`,
    F: [200, 300, 450, 600],
    A: ["0.05", "0.08", "0.1", "0.12"],
    unit: "m^2",
  },
  {
    en: (F: string, A: string) => `A drawing pin is pushed into a board with a force of $${F}$; its point has an area of $${A}$.`,
    zh: (F: string, A: string) => `用 $${F}$ 的力把图钉按进木板，钉尖的面积为 $${A}$。`,
    F: [10, 15, 20, 25],
    A: ["0.05", "0.1", "0.2"],
    unit: "mm^2",
  },
  {
    en: (F: string, A: string) => `A skier's two skis press on the snow with a force of $${F}$ over a total area of $${A}$.`,
    zh: (F: string, A: string) => `滑雪者的两块滑雪板以 $${F}$ 的力压在雪面上，总接触面积为 $${A}$。`,
    F: [600, 700, 800],
    A: ["0.3", "0.35", "0.4"],
    unit: "m^2",
  },
  {
    en: (F: string, A: string) => `A tractor's tyres press on a field with a force of $${F}$ over a total area of $${A}$.`,
    zh: (F: string, A: string) => `拖拉机的轮胎以 $${F}$ 的力压在田地上，总接触面积为 $${A}$。`,
    F: [30000, 40000, 50000],
    A: ["1.2", "1.5", "2"],
    unit: "m^2",
  },
  {
    en: (F: string, A: string) => `A high heel presses on a wooden floor with a force of $${F}$ over an area of $${A}$.`,
    zh: (F: string, A: string) => `高跟鞋的鞋跟以 $${F}$ 的力压在木地板上，接触面积为 $${A}$。`,
    F: [200, 300, 400],
    A: ["1", "1.5", "2"],
    unit: "cm^2",
  },
] as const;

const pressureFromForce: KnowledgePointDef = {
  id: "pressure-from-force-and-area",
  title: t("Pressure from force and area", "由压力和受力面积求压强"),
  explanation: t(
    `**Pressure** is the force pressing at right angles on a surface, per unit area:

$$p = \\frac{F}{A},$$

in pascals, $1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^{2}}$. The same force on a smaller area gives a larger pressure: that is why a drawing pin goes into wood with a push of the thumb, while skis keep a skier on top of soft snow. A box pressing with $300\\ \\mathrm{N}$ on $0.1\\ \\mathrm{m^{2}}$ of floor exerts $3000\\ \\mathrm{Pa}$.

Areas in $\\mathrm{cm^{2}}$ or $\\mathrm{mm^{2}}$ must be put in square metres: $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$ and $1\\ \\mathrm{mm^{2}} = 10^{-6}\\ \\mathrm{m^{2}}$.

> **Watch out.** Divide the force by the area, and square the conversion factor: a square centimetre is $10^{-4}$ of a square metre, not $10^{-2}$.`,
    `垂直作用在表面上的力与受力面积之比叫**压强**：

$$p = \\frac{F}{A},$$

单位是帕斯卡，$1\\ \\mathrm{Pa} = 1\\ \\mathrm{N/m^{2}}$。同样的力作用在更小的面积上，压强更大：所以用拇指一按图钉就能进入木头，而滑雪板能让滑雪者不陷进松软的雪里。箱子以 $300\\ \\mathrm{N}$ 的力压在 $0.1\\ \\mathrm{m^{2}}$ 的地面上，压强为 $3000\\ \\mathrm{Pa}$。

以 $\\mathrm{cm^{2}}$ 或 $\\mathrm{mm^{2}}$ 给出的面积要化成平方米：$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$，$1\\ \\mathrm{mm^{2}} = 10^{-6}\\ \\mathrm{m^{2}}$。

> **注意。** 用压力除以面积；面积单位的换算系数要平方：$1$ 平方厘米是 $10^{-4}$ 平方米，而不是 $10^{-2}$。`,
  ),
  generate(rng) {
    const [c, a] = rng.cycle(contacts.flatMap((k) => k.A.map((x) => [k, x] as const)));
    const F = Q.of(rng.pick<number>(c.F));
    const given = Q.parse(a);
    const A = given.mul(areaUnits[c.unit]);
    const p = F.div(A);
    const converted = c.unit === "m^2" ? "T" : `$${qty(given, c.unit)} = ${qty(A, "m^2")}$, so t`;
    const convertedZh = c.unit === "m^2" ? "" : `$${qty(given, c.unit)} = ${qty(A, "m^2")}$，所以`;
    return quantityProblem({
      prompt: t(
        `${c.en(qty(F, "N"), qty(given, c.unit))} What pressure does it exert?`,
        `${c.zh(qty(F, "N"), qty(given, c.unit))}压强是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        ...(c.unit === "m^2"
          ? []
          : [
              {
                value: F.div(given),
                why: t("Put the area in square metres before dividing.", "先把面积化成平方米再相除。"),
              },
            ]),
        { value: F.mul(A), why: t("Divide the force by the area: $p = \\frac{F}{A}$.", "用压力除以面积：$p = \\frac{F}{A}$。") },
      ],
      solution: t(
        `${converted}he pressure is the force divided by the area:

$$p = \\frac{F}{A} = \\frac{${show(F)}}{${show(A)}} ${approx(p)} ${qty(p, "Pa")}.$$

**Check.** $pA = ${show(p)} \\times ${show(A)} ${approx(p.mul(A))} ${show(p.mul(A))}\\ \\mathrm{N}$, the force. ✓`,
        `${convertedZh}压强等于压力除以面积：

$$p = \\frac{F}{A} = \\frac{${show(F)}}{${show(A)}} ${approx(p)} ${qty(p, "Pa")}.$$

**检验。** $pA = ${show(p)} \\times ${show(A)} ${approx(p.mul(A))} ${show(p.mul(A))}\\ \\mathrm{N}$，正是压力。✓`,
      ),
    });
  },
};

const standers = [
  {
    en: "A person of mass $M$ stands on both feet, each with $A$ touching the floor.",
    zh: "质量为 $M$ 的人双脚站立，每只脚与地面的接触面积为 $A$。",
    m: [50, 60, 70, 80],
    A: ["150", "200", "250"],
    unit: "cm^2",
    n: 2,
  },
  {
    en: "A person of mass $M$ stands on one foot, with $A$ touching the floor.",
    zh: "质量为 $M$ 的人单脚站立，脚与地面的接触面积为 $A$。",
    m: [45, 55, 65, 75],
    A: ["150", "200", "250"],
    unit: "cm^2",
    n: 1,
  },
  {
    en: "An elephant of mass $M$ stands on four feet, each with $A$ touching the ground.",
    zh: "质量为 $M$ 的大象四脚站立，每只脚与地面的接触面积为 $A$。",
    m: [4000, 5000, 6000],
    A: ["0.08", "0.1", "0.12"],
    unit: "m^2",
    n: 4,
  },
  {
    en: "A car of mass $M$ rests on four tyres, each with $A$ touching the road.",
    zh: "质量为 $M$ 的汽车停在路上，四个轮胎每个与路面的接触面积为 $A$。",
    m: [1000, 1200, 1500],
    A: ["150", "200", "250"],
    unit: "cm^2",
    n: 4,
  },
] as const;

const pressureOfAWeight: KnowledgePointDef = {
  id: "pressure-under-a-weight",
  title: t("The pressure under a resting body", "静止物体对支撑面的压强"),
  explanation: t(
    `A body resting on level ground presses down with a force equal to its weight, $F = mg$. Spread over the area of contact $A$, the pressure is

$$p = \\frac{mg}{A}.$$

When a body stands on several feet or wheels, the area is the total of them all. A $60\\ \\mathrm{kg}$ person on two feet of $200\\ \\mathrm{cm^{2}}$ each exerts $\\frac{60 \\times 9.8}{0.04} = 14\\,700\\ \\mathrm{Pa}$; standing on one foot doubles it.

> **Watch out.** The force is the weight $mg$ in newtons, not the mass in kilograms, and the area is that of every foot or wheel together.`,
    `静止在水平地面上的物体，对地面的压力等于它的重力，$F = mg$。分布在接触面积 $A$ 上，压强为

$$p = \\frac{mg}{A}.$$

物体用几只脚或几个轮子着地时，面积是它们的总和。$60\\ \\mathrm{kg}$ 的人双脚站立，每只脚 $200\\ \\mathrm{cm^{2}}$，压强为 $\\frac{60 \\times 9.8}{0.04} = 14\\,700\\ \\mathrm{Pa}$；单脚站立时压强加倍。

> **注意。** 压力是以牛为单位的重力 $mg$，而不是以千克为单位的质量；面积是所有脚或轮子面积的总和。`,
  ),
  generate(rng) {
    const [b, a] = rng.cycle(standers.flatMap((k) => k.A.map((x) => [k, x] as const)));
    const m = Q.of(rng.pick<number>(b.m));
    const each = Q.parse(a);
    const n = Q.of(b.n);
    const A = each.mul(areaUnits[b.unit]).mul(n);
    const W = m.mul(g);
    const p = W.div(A);
    const fill = (s: string) => s.replace("$M$", `$${qty(m, "kg")}$`).replace("$A$", `$${qty(each, b.unit)}$`);
    return quantityProblem({
      prompt: t(
        `${fill(b.en)} Taking $g = ${qty(g, "m/s^2")}$, what is the pressure on the ground?`,
        `${fill(b.zh)}取 $g = ${qty(g, "m/s^2")}$，地面受到的压强是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        { value: m.div(A), why: t("The force is the weight, $mg$, in newtons.", "压力是重力 $mg$，单位是牛。") },
        ...(b.n > 1
          ? [
              {
                value: p.mul(n),
                why: t("The weight is spread over every foot or wheel together.", "重力分布在所有脚或轮子上，面积要加起来。"),
              },
            ]
          : []),
        ...(b.unit === "cm^2"
          ? [
              {
                value: W.div(each.mul(n)),
                why: t(
                  "Put the area in square metres: $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$.",
                  "面积要化成平方米：$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。",
                ),
              },
            ]
          : []),
      ],
      solution: t(
        `The force on the ground is the weight, $mg = ${show(m)} \\times ${show(g)} ${approx(W)} ${qty(W, "N")}$. The total area is ${b.n > 1 ? `$${b.n} \\times ${qty(each, b.unit)}$, ` : ""}$A = ${qty(A, "m^2")}$. So

$$p = \\frac{mg}{A} = \\frac{${show(W)}}{${show(A)}} ${approx(p)} ${qty(p, "Pa")}.$$

**Check.** $pA = ${show(p)} \\times ${show(A)} ${approx(p.mul(A))} ${show(p.mul(A))}\\ \\mathrm{N}$, the weight. ✓`,
        `对地面的压力等于重力，$mg = ${show(m)} \\times ${show(g)} ${approx(W)} ${qty(W, "N")}$。总面积为${b.n > 1 ? ` $${b.n} \\times ${qty(each, b.unit)}$，` : ""} $A = ${qty(A, "m^2")}$。所以

$$p = \\frac{mg}{A} = \\frac{${show(W)}}{${show(A)}} ${approx(p)} ${qty(p, "Pa")}.$$

**检验。** $pA = ${show(p)} \\times ${show(A)} ${approx(p.mul(A))} ${show(p.mul(A))}\\ \\mathrm{N}$，正是重力。✓`,
      ),
    });
  },
};

const pushes = [
  {
    en: "Air at atmospheric pressure, $P$, presses on one side of a window of area $A$.",
    zh: "大气以 $P$ 的压强作用在面积为 $A$ 的窗户的一面上。",
    p: ["101000"],
    A: ["0.5", "0.8", "1.2", "1.5", "2"],
    pUnit: "Pa",
    aUnit: "m^2",
  },
  {
    en: "The gas in a cylinder, at a pressure of $P$, pushes on a piston of area $A$.",
    zh: "气缸中的气体以 $P$ 的压强推动面积为 $A$ 的活塞。",
    p: ["200", "300", "400", "500"],
    A: ["10", "20", "25", "50"],
    pUnit: "kPa",
    aUnit: "cm^2",
  },
  {
    en: "Water at the bottom of a pool, at a pressure of $P$ above atmospheric, pushes on a drain cover of area $A$.",
    zh: "泳池底部的水以比大气压高 $P$ 的压强作用在面积为 $A$ 的排水口盖板上。",
    p: ["20", "25", "30"],
    A: ["100", "200", "400"],
    pUnit: "kPa",
    aUnit: "cm^2",
  },
] as const;

const forceFromPressure: KnowledgePointDef = {
  id: "force-from-pressure",
  title: t("Force from pressure", "由压强求压力"),
  explanation: t(
    `Rearranging $p = \\frac{F}{A}$ gives the force a pressure exerts on an area:

$$F = pA.$$

Small pressures over large areas give large forces. Atmospheric pressure, about $1.01 \\times 10^{5}\\ \\mathrm{Pa}$, pushes on a window of $1.5\\ \\mathrm{m^{2}}$ with $1.5 \\times 10^{5}\\ \\mathrm{N}$, the weight of fifteen tonnes. The window does not break because the air inside pushes back just as hard.

Put pressures in pascals, $1\\ \\mathrm{kPa} = 1000\\ \\mathrm{Pa}$, and areas in square metres before multiplying.

> **Watch out.** Multiply the pressure by the area: dividing gives a quantity with no meaning here.`,
    `把 $p = \\frac{F}{A}$ 变形，就得到压强作用在一定面积上产生的压力：

$$F = pA.$$

压强虽小，面积大时压力也很大。大气压约为 $1.01 \\times 10^{5}\\ \\mathrm{Pa}$，作用在 $1.5\\ \\mathrm{m^{2}}$ 的窗户上的力为 $1.5 \\times 10^{5}\\ \\mathrm{N}$，相当于十五吨物体的重力。窗户没有被压碎，是因为室内的空气以同样大的力向外推。

相乘之前，压强要化成帕（$1\\ \\mathrm{kPa} = 1000\\ \\mathrm{Pa}$），面积要化成平方米。

> **注意。** 用压强乘以面积；相除得到的量在这里没有意义。`,
  ),
  generate(rng) {
    const [c, a] = rng.cycle(pushes.flatMap((k) => k.A.map((x) => [k, x] as const)));
    const given = Q.parse(rng.pick<string>(c.p));
    const p = c.pUnit === "kPa" ? given.mul(thousand) : given;
    const area = Q.parse(a);
    const A = area.mul(areaUnits[c.aUnit]);
    const F = p.mul(A);
    const fill = (s: string) =>
      s
        .replace("$P$", `$${c.pUnit === "Pa" ? "1.01 \\times 10^{5}\\ \\mathrm{Pa}" : qty(given, "kPa")}$`)
        .replace("$A$", `$${qty(area, c.aUnit)}$`);
    const mistakes = [
      { value: p.div(A), why: t("Multiply the pressure by the area: $F = pA$.", "用压强乘以面积：$F = pA$。") },
      ...(c.pUnit === "kPa"
        ? [
            {
              value: given.mul(A),
              why: t(
                "Put the pressure in pascals: $1\\ \\mathrm{kPa} = 1000\\ \\mathrm{Pa}$.",
                "压强要化成帕：$1\\ \\mathrm{kPa} = 1000\\ \\mathrm{Pa}$。",
              ),
            },
          ]
        : []),
      ...(c.aUnit === "cm^2"
        ? [
            {
              value: p.mul(area),
              why: t(
                "Put the area in square metres: $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$.",
                "面积要化成平方米：$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。",
              ),
            },
          ]
        : []),
    ];
    return quantityProblem({
      prompt: t(`${fill(c.en)} What force does it exert?`, `${fill(c.zh)}产生的压力是多少？`),
      answer: F,
      unit: "N",
      mistakes,
      solution: t(
        `In SI units the pressure is $p = ${show(p, 3)}\\ \\mathrm{Pa}$ and the area $A = ${qty(A, "m^2")}$. The force is

$$F = pA = ${show(p, 3)} \\times ${show(A)} ${approx(F)} ${qty(F, "N")}.$$

**Check.** $\\frac{F}{A} = \\frac{${show(F)}}{${show(A)}} ${approx(F.div(A))} ${show(F.div(A), 3)}\\ \\mathrm{Pa}$, the pressure. ✓`,
        `化成国际单位，压强 $p = ${show(p, 3)}\\ \\mathrm{Pa}$，面积 $A = ${qty(A, "m^2")}$。压力为

$$F = pA = ${show(p, 3)} \\times ${show(A)} ${approx(F)} ${qty(F, "N")}.$$

**检验。** $\\frac{F}{A} = \\frac{${show(F)}}{${show(A)}} ${approx(F.div(A))} ${show(F.div(A), 3)}\\ \\mathrm{Pa}$，正是压强。✓`,
      ),
    });
  },
};

/** pressure teaches pressure as force per unit area, on solids and from gases. */
export const pressure: TopicDef = {
  id: "pressure",
  title: t("Pressure", "压强"),
  summary: t(
    "Find the pressure of a force on an area, the pressure under a resting body, and the force a pressure exerts.",
    "求压力在受力面积上产生的压强、静止物体对支撑面的压强，以及压强产生的压力。",
  ),
  strand: "mechanics",
  prerequisites: ["weight-and-mass"],
  encompasses: [],
  intro: t(
    `Walk on deep snow in boots and you sink; walk on it in snowshoes and you stay on top. Your weight is the same; what changes is the area it is spread over. The quantity that decides whether the snow gives way is **pressure**, the force per unit area, $p = \\frac{F}{A}$.

Pressure explains why knives are sharpened and pins are pointed, why tractors have wide tyres and buildings wide foundations. Gases and liquids exert pressure too, on every surface they touch, and the air around us presses on everything with about $10^{5}$ newtons on each square metre.

In this lesson we find pressures from forces and areas, and forces from pressures, in pascals.`,
    `穿着靴子走在深雪里会陷下去，穿上雪鞋就能走在雪面上。人的重力没有变，变的是力分布的面积。决定雪面会不会被压垮的量是**压强**，即单位面积上的压力，$p = \\frac{F}{A}$。

压强解释了为什么刀要磨得锋利、钉子要做得尖，为什么拖拉机的轮胎很宽、建筑物的地基很大。气体和液体也对它们接触的每个表面产生压强；我们周围的空气，在每平方米上的压力约为 $10^{5}$ 牛。

这节课由压力和面积求压强，由压强求压力，以帕为单位。`,
  ),
  knowledgePoints: [pressureFromForce, pressureOfAWeight, forceFromPressure],
};

const depths = [
  { where: t("a swimming pool", "游泳池"), l: liquids[0] as Material, h: ["1.5", "2", "2.5", "3", "4"] },
  { where: t("a lake", "湖"), l: liquids[0] as Material, h: ["5", "8", "10", "12", "20"] },
  { where: t("the sea", "海"), l: liquids[1] as Material, h: ["10", "20", "50", "100", "200"] },
  { where: t("a tank of oil", "油罐"), l: liquids[2] as Material, h: ["2", "3", "5", "8"] },
  { where: t("a bowl of mercury", "水银槽"), l: liquids[4] as Material, h: ["0.1", "0.2", "0.25", "0.76"] },
] as const;

const pressureAtDepth: KnowledgePointDef = {
  id: "pressure-at-a-depth",
  title: t("Pressure at a depth in a liquid", "液体内部某深度处的压强"),
  explanation: t(
    `A liquid at rest presses on everything in it, in every direction, and the pressure grows with depth. At a depth $h$ the liquid above presses with

$$p = \\rho g h,$$

where $\\rho$ is the density of the liquid: think of a column of liquid of area $A$ and height $h$, whose weight $\\rho A h g$ rests on the area $A$. At $10\\ \\mathrm{m}$ under water the water alone presses with $1000 \\times 9.8 \\times 10 = 98\\,000\\ \\mathrm{Pa}$, almost as much again as the atmosphere. The pressure depends only on the depth and the liquid, not on the shape or width of the container.

> **Watch out.** $\\rho g h$ is the pressure of the liquid alone, sometimes called the **gauge** pressure. Measure $h$ downwards from the surface, in metres.`,
    `静止的液体对其中的物体向各个方向都有压强，而且压强随深度增加。在深度 $h$ 处，上方液体产生的压强为

$$p = \\rho g h,$$

其中 $\\rho$ 是液体的密度：设想一个底面积为 $A$、高为 $h$ 的液柱，它的重力 $\\rho A h g$ 压在面积 $A$ 上。在水下 $10\\ \\mathrm{m}$ 处，水本身产生的压强为 $1000 \\times 9.8 \\times 10 = 98\\,000\\ \\mathrm{Pa}$，几乎与大气压一样大。压强只与深度和液体的密度有关，与容器的形状和粗细无关。

> **注意。** $\\rho g h$ 只是液体本身产生的压强，也叫**表压**。$h$ 是从液面向下量的深度，单位用米。`,
  ),
  generate(rng) {
    const [d, depth] = rng.cycle(depths.flatMap((k) => k.h.map((x) => [k, x] as const)));
    const h = Q.parse(depth);
    const rho = Q.of(d.l.rho);
    const p = rho.mul(g).mul(h);
    return quantityProblem({
      prompt: t(
        `What pressure does the liquid itself exert at a depth of $${qty(h, "m")}$ in ${d.where.en}, filled with ${d.l.en} of density $${qty(rho, "kg/m^3")}$? Leave out the pressure of the air above, and take $g = ${qty(g, "m/s^2")}$.`,
        `${d.where["zh-CN"]}中装有密度为 $${qty(rho, "kg/m^3")}$ 的${d.l.zh}，在深 $${qty(h, "m")}$ 处，${d.l.zh}本身产生的压强是多少？不计液面上方空气的压强，取 $g = ${qty(g, "m/s^2")}$。`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        {
          value: rho.mul(h),
          why: t(
            "Multiply by $g$ too: $p = \\rho g h$ comes from the weight of the liquid above.",
            "还要乘以 $g$：$p = \\rho g h$ 来自上方液体的重力。",
          ),
        },
        {
          value: p.add(p0),
          why: t("This adds the pressure of the atmosphere, which the question leaves out.", "这加上了大气压，而题目要求不计大气压。"),
        },
      ],
      solution: t(
        `The pressure of the liquid at depth $h$ is that of the column of ${d.l.en} above:

$$p = \\rho g h = ${show(rho)} \\times ${show(g)} \\times ${show(h)} ${approx(p)} ${qty(p, "Pa")}.$$

**Check.** A column $${show(h)}\\ \\mathrm{m}$ high on $1\\ \\mathrm{m^{2}}$ holds $${show(rho.mul(h))}\\ \\mathrm{kg}$ of ${d.l.en}, whose weight is $${show(p)}\\ \\mathrm{N}$ on that square metre. ✓`,
        `深度 $h$ 处液体的压强，就是上方那一段${d.l.zh}柱产生的压强：

$$p = \\rho g h = ${show(rho)} \\times ${show(g)} \\times ${show(h)} ${approx(p)} ${qty(p, "Pa")}.$$

**检验。** 底面积 $1\\ \\mathrm{m^{2}}$、高 $${show(h)}\\ \\mathrm{m}$ 的液柱含${d.l.zh} $${show(rho.mul(h))}\\ \\mathrm{kg}$，它的重力 $${show(p)}\\ \\mathrm{N}$ 压在这 $1$ 平方米上。✓`,
      ),
    });
  },
};

const totalPressure: KnowledgePointDef = {
  id: "total-pressure-at-a-depth",
  title: t("Total pressure under a liquid open to the air", "液面与大气相通时的总压强"),
  explanation: t(
    `The surface of a lake or the sea is pressed on by the atmosphere, at about $p_0 = 1.01 \\times 10^{5}\\ \\mathrm{Pa}$, and the liquid passes that pressure on to every depth. So the total, or **absolute**, pressure at depth $h$ is

$$p = p_0 + \\rho g h.$$

A diver $10\\ \\mathrm{m}$ under fresh water feels $101\\,000 + 98\\,000 = 199\\,000\\ \\mathrm{Pa}$, about twice the pressure at the surface.

> **Watch out.** Read the question: the pressure "due to the water" is $\\rho g h$; the "total" or "absolute" pressure adds the atmosphere's $p_0$.`,
    `湖面或海面受到大气的压强，约为 $p_0 = 1.01 \\times 10^{5}\\ \\mathrm{Pa}$，液体把这个压强传到每一个深度。所以深度 $h$ 处的总压强（**绝对压强**）为

$$p = p_0 + \\rho g h.$$

潜水员在淡水下 $10\\ \\mathrm{m}$ 处，受到的压强为 $101\\,000 + 98\\,000 = 199\\,000\\ \\mathrm{Pa}$，约为水面处的两倍。

> **注意。** 看清题目："水产生的"压强是 $\\rho g h$；"总"压强或"绝对"压强还要加上大气压 $p_0$。`,
  ),
  generate(rng) {
    const [d, depth] = rng.cycle(depths.slice(0, 3).flatMap((k) => k.h.map((x) => [k, x] as const)));
    const h = Q.parse(depth);
    const rho = Q.of(d.l.rho);
    const gauge = rho.mul(g).mul(h);
    const p = p0.add(gauge);
    return quantityProblem({
      prompt: t(
        `A diver is $${qty(h, "m")}$ below the surface of ${d.where.en}, filled with ${d.l.en} of density $${qty(rho, "kg/m^3")}$. Atmospheric pressure is $1.01 \\times 10^{5}\\ \\mathrm{Pa}$. Taking $g = ${qty(g, "m/s^2")}$, what is the total pressure on the diver?`,
        `潜水员位于${d.where["zh-CN"]}的${d.l.zh}面下 $${qty(h, "m")}$ 处，${d.l.zh}的密度为 $${qty(rho, "kg/m^3")}$。大气压为 $1.01 \\times 10^{5}\\ \\mathrm{Pa}$，取 $g = ${qty(g, "m/s^2")}$，潜水员受到的总压强是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        {
          value: gauge,
          why: t(
            "This is the pressure of the liquid alone. Add the atmosphere's pressure, which presses on the surface.",
            "这只是液体产生的压强。还要加上作用在液面上的大气压。",
          ),
        },
        {
          value: p0.add(rho.mul(h)),
          why: t("The liquid's pressure is $\\rho g h$: multiply by $g$.", "液体的压强是 $\\rho g h$：要乘以 $g$。"),
        },
      ],
      solution: t(
        `The liquid alone gives $\\rho g h = ${show(rho)} \\times ${show(g)} \\times ${show(h)} ${approx(gauge)} ${qty(gauge, "Pa")}$. The atmosphere presses on the surface and its pressure is passed down, so

$$p = p_0 + \\rho g h = ${show(p0, 3)} + ${show(gauge)} ${approx(p)} ${qty(p, "Pa")}.$$

**Check.** The total is more than the atmosphere's $1.01 \\times 10^{5}\\ \\mathrm{Pa}$ by exactly the liquid's $${show(gauge)}\\ \\mathrm{Pa}$. ✓`,
        `液体本身产生 $\\rho g h = ${show(rho)} \\times ${show(g)} \\times ${show(h)} ${approx(gauge)} ${qty(gauge, "Pa")}$。大气压作用在液面上并向下传递，所以

$$p = p_0 + \\rho g h = ${show(p0, 3)} + ${show(gauge)} ${approx(p)} ${qty(p, "Pa")}.$$

**检验。** 总压强比大气压 $1.01 \\times 10^{5}\\ \\mathrm{Pa}$ 恰好大液体产生的 $${show(gauge)}\\ \\mathrm{Pa}$。✓`,
      ),
    });
  },
};

const depthFromPressure: KnowledgePointDef = {
  id: "depth-from-pressure",
  title: t("Depth from a pressure", "由压强求深度"),
  explanation: t(
    `A pressure gauge tells a diver how deep they are. Rearranging $p = p_0 + \\rho g h$:

$$h = \\frac{p - p_0}{\\rho g}.$$

A total pressure of $300\\ \\mathrm{kPa}$ in fresh water means $h = \\frac{300\\,000 - 101\\,000}{1000 \\times 9.8} \\approx 20.3\\ \\mathrm{m}$.

> **Watch out.** Take away the atmosphere's pressure first: only the part above $p_0$ comes from the water. And put kilopascals into pascals.`,
    `压强计能告诉潜水员所处的深度。把 $p = p_0 + \\rho g h$ 变形：

$$h = \\frac{p - p_0}{\\rho g}.$$

在淡水中总压强为 $300\\ \\mathrm{kPa}$，就是 $h = \\frac{300\\,000 - 101\\,000}{1000 \\times 9.8} \\approx 20.3\\ \\mathrm{m}$。

> **注意。** 先减去大气压：只有超过 $p_0$ 的那部分才是水产生的。千帕要化成帕。`,
  ),
  generate(rng) {
    const [l, kpa] = rng.cycle(pairs([liquids[0] as Material, liquids[1] as Material], [150, 200, 250, 300, 350, 400, 500]));
    const P = Q.of(kpa).mul(thousand);
    const rho = Q.of(l.rho);
    const h = P.sub(p0).div(rho.mul(g));
    return quantityProblem({
      prompt: t(
        `A diver's gauge shows a total pressure of $${qty(Q.of(kpa), "kPa")}$ in ${l.en}, of density $${qty(rho, "kg/m^3")}$. Atmospheric pressure is $101\\ \\mathrm{kPa}$. Taking $g = ${qty(g, "m/s^2")}$, how deep is the diver?`,
        `潜水员在密度为 $${qty(rho, "kg/m^3")}$ 的${l.zh}中，压强计显示总压强为 $${qty(Q.of(kpa), "kPa")}$。大气压为 $101\\ \\mathrm{kPa}$，取 $g = ${qty(g, "m/s^2")}$，潜水员在多深处？`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        {
          value: P.div(rho.mul(g)),
          why: t(
            "Take away the atmosphere's pressure first: only $p - p_0$ comes from the water.",
            "先减去大气压：只有 $p - p_0$ 是水产生的。",
          ),
        },
        { value: P.sub(p0).div(rho), why: t("Divide by $\\rho g$, not $\\rho$ alone.", "要除以 $\\rho g$，而不只是 $\\rho$。") },
      ],
      solution: t(
        `The water itself gives $p - p_0 = ${show(P)} - ${show(p0)} = ${qty(P.sub(p0), "Pa")}$. Since that is $\\rho g h$,

$$h = \\frac{p - p_0}{\\rho g} = \\frac{${show(P.sub(p0))}}{${show(rho)} \\times ${show(g)}} ${approx(h)} ${qty(h, "m")}.$$

**Check.** $p_0 + \\rho g h = ${show(p0)} + ${show(rho)} \\times ${show(g)} \\times ${show(h)} \\approx ${show(P)}\\ \\mathrm{Pa}$, the reading. ✓`,
        `水本身产生的压强为 $p - p_0 = ${show(P)} - ${show(p0)} = ${qty(P.sub(p0), "Pa")}$。它等于 $\\rho g h$，所以

$$h = \\frac{p - p_0}{\\rho g} = \\frac{${show(P.sub(p0))}}{${show(rho)} \\times ${show(g)}} ${approx(h)} ${qty(h, "m")}.$$

**检验。** $p_0 + \\rho g h = ${show(p0)} + ${show(rho)} \\times ${show(g)} \\times ${show(h)} \\approx ${show(P)}\\ \\mathrm{Pa}$，正是读数。✓`,
      ),
    });
  },
};

/** pressureInALiquid teaches the pressure of a liquid at a depth, with and without the atmosphere above it. */
export const pressureInALiquid: TopicDef = {
  id: "pressure-in-a-liquid",
  title: t("Pressure in a Liquid", "液体的压强"),
  summary: t(
    "Find the pressure of a liquid at a depth, the total pressure with the atmosphere above, and a depth from a pressure.",
    "求液体在某深度处的压强、计入大气压的总压强，以及由压强求深度。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure", "density"],
  encompasses: [{ topic: "pressure", weight: 0.2 }],
  intro: t(
    `Dive to the bottom of a deep pool and your ears hurt: the water presses harder the deeper you go. Each layer of a liquid holds up the weight of all the liquid above it, so the pressure grows steadily with depth, $p = \\rho g h$. That is why dams are thicker at the bottom, and why submarines need hulls of thick steel.

The air above presses too. The atmosphere's pressure, about $1.01 \\times 10^{5}\\ \\mathrm{Pa}$, is passed down through the liquid, so the total pressure at a depth is $p_0 + \\rho g h$; in water it doubles about every ten metres.

In this lesson we find pressures at depths in liquids, with and without the atmosphere, and depths from pressures.`,
    `潜到深水池的池底，耳朵会疼：越深，水的压强越大。液体的每一层都要承受上方所有液体的重力，所以压强随深度均匀增大，$p = \\rho g h$。这就是拦河坝下宽上窄、潜水艇要用厚钢板做外壳的原因。

上方的空气也有压强。大气压约为 $1.01 \\times 10^{5}\\ \\mathrm{Pa}$，它通过液体向下传递，所以某深度处的总压强为 $p_0 + \\rho g h$；在水中，大约每深十米就增加一个大气压。

这节课求液体中某深度处的压强（计或不计大气压），并由压强求深度。`,
  ),
  knowledgePoints: [pressureAtDepth, totalPressure, depthFromPressure],
};

const pressLabels = (f1: string, f2: string, a1: string, a2: string) => ({ f1, f2, a1, a2 });

const forceOnLargePiston: KnowledgePointDef = {
  id: "force-on-the-large-piston",
  title: t("The force on the large piston", "大活塞上的力"),
  explanation: t(
    `**Pascal's principle**: a pressure applied to a liquid in a closed vessel is passed on undiminished to every part of the liquid. In a hydraulic press, a force $F_1$ on a small piston of area $A_1$ makes a pressure $\\frac{F_1}{A_1}$, and the same pressure pushes on a large piston of area $A_2$:

$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}, \\qquad F_2 = F_1 \\frac{A_2}{A_1}.$$

$100\\ \\mathrm{N}$ on a piston of $5\\ \\mathrm{cm^{2}}$ gives $100 \\times \\frac{500}{5} = 10\\,000\\ \\mathrm{N}$ on one of $500\\ \\mathrm{cm^{2}}$. Since only the ratio of the areas matters, they need not be put in square metres.

{{figure 0}}

> **Watch out.** The **pressure** is the same on both pistons, not the force: the larger piston gets the larger force, in the ratio of the areas.`,
    `**帕斯卡原理**：加在密闭液体上的压强，能够大小不变地被液体向各个方向传递。在液压机中，作用在面积为 $A_1$ 的小活塞上的力 $F_1$ 产生压强 $\\frac{F_1}{A_1}$，同样的压强作用在面积为 $A_2$ 的大活塞上：

$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}, \\qquad F_2 = F_1 \\frac{A_2}{A_1}.$$

$100\\ \\mathrm{N}$ 的力作用在 $5\\ \\mathrm{cm^{2}}$ 的活塞上，在 $500\\ \\mathrm{cm^{2}}$ 的活塞上产生 $100 \\times \\frac{500}{5} = 10\\,000\\ \\mathrm{N}$ 的力。因为只用到面积之比，面积不必化成平方米。

{{figure 0}}

> **注意。** 两个活塞上相同的是**压强**，而不是力：大活塞受到的力大，与面积成正比。`,
  ),
  figures: [
    fig(
      hydraulicPress(pressLabels("F₁", "F₂", "A₁", "A₂")),
      "A hydraulic press: a force F₁ pushes down a small piston of area A₁, and the liquid pushes up a large piston of area A₂ with F₂.",
      "液压机：力 F₁ 向下推面积为 A₁ 的小活塞，液体以力 F₂ 向上推面积为 A₂ 的大活塞。",
    ),
  ],
  generate(rng) {
    const [A1, A2] = rng.cycle(pairs([2, 4, 5, 10], [100, 200, 400, 500, 1000]).map(([a, b]) => [Q.of(a), Q.of(b)] as const));
    const F1 = Q.of(rng.pick([50, 80, 100, 150, 200]));
    const F2 = F1.mul(A2).div(A1);
    return {
      ...quantityProblem({
        prompt: t(
          `In a hydraulic press, a force of $${qty(F1, "N")}$ pushes down on a small piston of area $${qty(A1, "cm^2")}$. The large piston has an area of $${qty(A2, "cm^2")}$. What force does the liquid exert on the large piston?`,
          `液压机中，$${qty(F1, "N")}$ 的力向下推面积为 $${qty(A1, "cm^2")}$ 的小活塞，大活塞的面积为 $${qty(A2, "cm^2")}$。液体对大活塞的压力是多少？`,
        ),
        answer: F2,
        unit: "N",
        mistakes: [
          {
            value: F1.mul(A1).div(A2),
            why: t(
              "The larger piston gets the larger force: multiply by $\\frac{A_2}{A_1}$.",
              "大活塞受到的力更大：要乘以 $\\frac{A_2}{A_1}$。",
            ),
          },
          {
            value: F1,
            why: t(
              "The pressure is passed on unchanged, not the force: the force grows with the area.",
              "大小不变地传递的是压强，而不是力：力随面积增大。",
            ),
          },
        ],
        solution: t(
          `By Pascal's principle the pressure is the same at both pistons, $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$, so

$$F_2 = F_1 \\frac{A_2}{A_1} = ${show(F1)} \\times \\frac{${show(A2)}}{${show(A1)}} ${approx(F2)} ${qty(F2, "N")}.$$

**Check.** The pressure at the small piston is $\\frac{${show(F1)}}{${show(A1)}} ${approx(F1.div(A1))} ${show(F1.div(A1))}\\ \\mathrm{N/cm^{2}}$, and at the large one $\\frac{${show(F2)}}{${show(A2)}} ${approx(F2.div(A2))} ${show(F2.div(A2))}\\ \\mathrm{N/cm^{2}}$: the same. ✓`,
          `由帕斯卡原理，两个活塞处的压强相同，$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$，所以

$$F_2 = F_1 \\frac{A_2}{A_1} = ${show(F1)} \\times \\frac{${show(A2)}}{${show(A1)}} ${approx(F2)} ${qty(F2, "N")}.$$

**检验。** 小活塞处的压强为 $\\frac{${show(F1)}}{${show(A1)}} ${approx(F1.div(A1))} ${show(F1.div(A1))}\\ \\mathrm{N/cm^{2}}$，大活塞处为 $\\frac{${show(F2)}}{${show(A2)}} ${approx(F2.div(A2))} ${show(F2.div(A2))}\\ \\mathrm{N/cm^{2}}$：两者相同。✓`,
        ),
      }),
      figure: fig(
        hydraulicPress(pressLabels(`${show(F1)} N`, "F₂ = ?", `${show(A1)} cm²`, `${show(A2)} cm²`)),
        `A hydraulic press: ${show(F1)} N pushes a piston of ${show(A1)} cm²; the large piston has ${show(A2)} cm².`,
        `液压机：${show(F1)} N 的力推 ${show(A1)} cm² 的小活塞，大活塞面积为 ${show(A2)} cm²。`,
      ),
    };
  },
};

const effortToLift: KnowledgePointDef = {
  id: "effort-to-lift-a-load",
  title: t("The effort to lift a load", "举起重物所需的力"),
  explanation: t(
    `A hydraulic jack lifts a car standing on its large piston. To hold up a load of weight $mg$ on a piston of area $A_2$, the small piston of area $A_1$ needs only

$$F_1 = mg \\frac{A_1}{A_2}.$$

A $1000\\ \\mathrm{kg}$ car on a piston of $0.25\\ \\mathrm{m^{2}}$ is held up by $9800 \\times \\frac{0.0020}{0.25} = 78.4\\ \\mathrm{N}$ on a piston of $20\\ \\mathrm{cm^{2}}$. Here the areas are in different units, so put both in square metres before taking their ratio.

> **Watch out.** The load is the weight $mg$, not the mass; and the small force goes with the small area: multiply by $\\frac{A_1}{A_2}$, which is less than one.`,
    `液压千斤顶能举起停在大活塞上的汽车。要在面积为 $A_2$ 的活塞上托住重 $mg$ 的物体，面积为 $A_1$ 的小活塞上只需要

$$F_1 = mg \\frac{A_1}{A_2}.$$

$1000\\ \\mathrm{kg}$ 的汽车停在 $0.25\\ \\mathrm{m^{2}}$ 的活塞上，在 $20\\ \\mathrm{cm^{2}}$ 的小活塞上只需 $9800 \\times \\frac{0.0020}{0.25} = 78.4\\ \\mathrm{N}$ 的力。这里两个面积单位不同，求比值前要都化成平方米。

> **注意。** 负载是重力 $mg$，而不是质量；小的力对应小的面积：要乘以小于一的 $\\frac{A_1}{A_2}$。`,
  ),
  generate(rng) {
    const [m, A2] = rng.cycle(pairs([800, 1000, 1200, 1500], ["0.2", "0.25", "0.4", "0.5"]));
    const mass = Q.of(m);
    const big = Q.parse(A2);
    const small = Q.of(rng.pick([10, 20, 25, 40]));
    const A1 = small.mul(perCm2);
    const W = mass.mul(g);
    const F1 = W.mul(A1).div(big);
    return quantityProblem({
      prompt: t(
        `A car of mass $${qty(mass, "kg")}$ stands on the large piston of a hydraulic lift, of area $${qty(big, "m^2")}$. The small piston has an area of $${qty(small, "cm^2")}$. Taking $g = ${qty(g, "m/s^2")}$, what force on the small piston holds the car up?`,
        `质量为 $${qty(mass, "kg")}$ 的汽车停在液压升降机面积为 $${qty(big, "m^2")}$ 的大活塞上，小活塞的面积为 $${qty(small, "cm^2")}$。取 $g = ${qty(g, "m/s^2")}$，在小活塞上要加多大的力才能托住汽车？`,
      ),
      answer: F1,
      unit: "N",
      mistakes: [
        { value: mass.mul(A1).div(big), why: t("The load is the car's weight, $mg$, in newtons.", "负载是汽车的重力 $mg$，单位是牛。") },
        {
          value: W.mul(big).div(A1),
          why: t(
            "The small piston needs the small force: multiply by $\\frac{A_1}{A_2}$, not $\\frac{A_2}{A_1}$.",
            "小活塞只需小的力：乘以 $\\frac{A_1}{A_2}$，而不是 $\\frac{A_2}{A_1}$。",
          ),
        },
        {
          value: W.mul(small).div(big),
          why: t(
            `Put both areas in the same unit: $${qty(small, "cm^2")}$ is $${qty(A1, "m^2")}$.`,
            `两个面积要用同一单位：$${qty(small, "cm^2")}$ 是 $${qty(A1, "m^2")}$。`,
          ),
        },
      ],
      solution: t(
        `The car's weight is $mg = ${show(mass)} \\times ${show(g)} = ${qty(W, "N")}$, and the small piston's area is $${qty(small, "cm^2")} = ${qty(A1, "m^2")}$. The pressure is the same on both pistons, so

$$F_1 = mg \\frac{A_1}{A_2} = ${show(W)} \\times \\frac{${show(A1)}}{${show(big)}} ${approx(F1)} ${qty(F1, "N")}.$$

**Check.** $\\frac{F_1}{A_1} = \\frac{${show(F1)}}{${show(A1)}} ${approx(F1.div(A1))} ${show(F1.div(A1))}\\ \\mathrm{Pa}$ and $\\frac{mg}{A_2} = \\frac{${show(W)}}{${show(big)}} ${approx(W.div(big))} ${show(W.div(big))}\\ \\mathrm{Pa}$: the same pressure. ✓`,
        `汽车的重力为 $mg = ${show(mass)} \\times ${show(g)} = ${qty(W, "N")}$，小活塞的面积为 $${qty(small, "cm^2")} = ${qty(A1, "m^2")}$。两个活塞上的压强相同，所以

$$F_1 = mg \\frac{A_1}{A_2} = ${show(W)} \\times \\frac{${show(A1)}}{${show(big)}} ${approx(F1)} ${qty(F1, "N")}.$$

**检验。** $\\frac{F_1}{A_1} = \\frac{${show(F1)}}{${show(A1)}} ${approx(F1.div(A1))} ${show(F1.div(A1))}\\ \\mathrm{Pa}$，$\\frac{mg}{A_2} = \\frac{${show(W)}}{${show(big)}} ${approx(W.div(big))} ${show(W.div(big))}\\ \\mathrm{Pa}$：压强相同。✓`,
      ),
    });
  },
};

const pistonDistances: KnowledgePointDef = {
  id: "distance-moved-by-the-pistons",
  title: t("How far the pistons move", "活塞移动的距离"),
  explanation: t(
    `A liquid hardly changes its volume, so the volume the small piston pushes out, $A_1 d_1$, is the volume that raises the large piston, $A_2 d_2$:

$$A_1 d_1 = A_2 d_2, \\qquad d_2 = d_1 \\frac{A_1}{A_2}.$$

The large force moves a small distance. Pushing a piston of $5\\ \\mathrm{cm^{2}}$ down $20\\ \\mathrm{cm}$ raises one of $200\\ \\mathrm{cm^{2}}$ by $20 \\times \\frac{5}{200} = 0.5\\ \\mathrm{cm}$. The work done on each piston is the same, $F_1 d_1 = F_2 d_2$: a hydraulic press multiplies force, not energy.

> **Watch out.** The large piston moves the **shorter** distance: multiply by $\\frac{A_1}{A_2}$.`,
    `液体的体积几乎不变，所以小活塞压出的液体体积 $A_1 d_1$ 等于推高大活塞的体积 $A_2 d_2$：

$$A_1 d_1 = A_2 d_2, \\qquad d_2 = d_1 \\frac{A_1}{A_2}.$$

大的力只移动小的距离。把 $5\\ \\mathrm{cm^{2}}$ 的活塞压下 $20\\ \\mathrm{cm}$，$200\\ \\mathrm{cm^{2}}$ 的活塞只升高 $20 \\times \\frac{5}{200} = 0.5\\ \\mathrm{cm}$。两个活塞上做的功相同，$F_1 d_1 = F_2 d_2$：液压机放大的是力，而不是能量。

> **注意。** 大活塞移动的距离**更短**：要乘以 $\\frac{A_1}{A_2}$。`,
  ),
  generate(rng) {
    const [A1, A2] = rng.cycle(pairs([2, 4, 5], [100, 200, 250, 400]).map(([a, b]) => [Q.of(a), Q.of(b)] as const));
    const d1 = Q.of(rng.pick([10, 12, 15, 20, 30]));
    const d2 = d1.mul(A1).div(A2);
    return quantityProblem({
      prompt: t(
        `The small piston of a hydraulic press, of area $${qty(A1, "cm^2")}$, is pushed down $${qty(d1, "cm")}$. How far does the large piston, of area $${qty(A2, "cm^2")}$, rise?`,
        `液压机面积为 $${qty(A1, "cm^2")}$ 的小活塞被压下 $${qty(d1, "cm")}$。面积为 $${qty(A2, "cm^2")}$ 的大活塞升高多少？`,
      ),
      answer: d2,
      unit: "cm",
      mistakes: [
        {
          value: d1.mul(A2).div(A1),
          why: t(
            "The large piston moves the shorter distance: multiply by $\\frac{A_1}{A_2}$.",
            "大活塞移动的距离更短：要乘以 $\\frac{A_1}{A_2}$。",
          ),
        },
        {
          value: d1,
          why: t(
            "The volume of liquid is the same, not the distance: a wider piston rises less.",
            "相同的是液体的体积，而不是距离：活塞越粗，升得越少。",
          ),
        },
      ],
      solution: t(
        `The liquid's volume does not change, so the volume pushed out by the small piston fills the space under the large one: $A_1 d_1 = A_2 d_2$. Then

$$d_2 = d_1 \\frac{A_1}{A_2} = ${show(d1)} \\times \\frac{${show(A1)}}{${show(A2)}} ${approx(d2)} ${qty(d2, "cm")}.$$

**Check.** Volumes: $${show(A1)} \\times ${show(d1)} = ${show(A1.mul(d1))}\\ \\mathrm{cm^{3}}$ and $${show(A2)} \\times ${show(d2)} ${approx(A2.mul(d2))} ${show(A2.mul(d2))}\\ \\mathrm{cm^{3}}$: equal. ✓`,
        `液体的体积不变，小活塞压出的液体正好填满大活塞下方升出的空间：$A_1 d_1 = A_2 d_2$。于是

$$d_2 = d_1 \\frac{A_1}{A_2} = ${show(d1)} \\times \\frac{${show(A1)}}{${show(A2)}} ${approx(d2)} ${qty(d2, "cm")}.$$

**检验。** 体积：$${show(A1)} \\times ${show(d1)} = ${show(A1.mul(d1))}\\ \\mathrm{cm^{3}}$，$${show(A2)} \\times ${show(d2)} ${approx(A2.mul(d2))} ${show(A2.mul(d2))}\\ \\mathrm{cm^{3}}$：两者相等。✓`,
      ),
    });
  },
};

/** hydraulicSystems teaches Pascal's principle in the hydraulic press: forces and distances of its pistons. */
export const hydraulicSystems: TopicDef = {
  id: "hydraulic-systems",
  title: t("Pascal's Principle and Hydraulic Systems", "帕斯卡原理和液压系统"),
  summary: t(
    "Use Pascal's principle to find the forces on the pistons of a hydraulic press and how far they move.",
    "用帕斯卡原理求液压机活塞上的力和活塞移动的距离。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure-in-a-liquid"],
  encompasses: [{ topic: "pressure", weight: 0.2 }],
  intro: t(
    `A garage worker lifts a car with one hand on the handle of a hydraulic jack; a driver stops a tonne of car with a foot on the brake pedal. Both use **Pascal's principle**: a pressure applied to a liquid in a closed vessel reaches every part of it unchanged.

Push on a small piston and you make a pressure; the liquid passes that pressure to a large piston, where, spread over a larger area, it makes a larger force. The price is distance: the large piston moves only a little, so the work done is the same on both.

In this lesson we find the forces on the pistons of a hydraulic press and the distances they move.`,
    `修车工用一只手压液压千斤顶的手柄就能顶起汽车，司机用脚踩刹车踏板就能让一吨重的汽车停下。两者用的都是**帕斯卡原理**：加在密闭液体上的压强，能够大小不变地传到液体的各个部分。

推动小活塞产生压强，液体把这个压强传给大活塞，作用在更大的面积上，就产生更大的力。代价是距离：大活塞只移动一点点，所以两个活塞上做的功相同。

这节课求液压机活塞上的力和活塞移动的距离。`,
  ),
  knowledgePoints: [forceOnLargePiston, effortToLift, pistonDistances],
};

/** Sunk is a dense object, with its mass in kilograms and volume in cubic centimetres. */
const sunk = [
  { en: "stone", zh: "石块", m: "2", V: 800 },
  { en: "block of aluminium", zh: "铝块", m: "2.7", V: 1000 },
  { en: "brass weight", zh: "黄铜砝码", m: "0.85", V: 100 },
  { en: "iron anchor", zh: "铁锚", m: "39.5", V: 5000 },
  { en: "glass paperweight", zh: "玻璃镇纸", m: "0.5", V: 200 },
  { en: "lead fishing weight", zh: "铅制钓坠", m: "0.113", V: 10 },
] as const;

const fluidsIn = [liquids[0], liquids[1], liquids[5]] as readonly Material[];

const upthrust: KnowledgePointDef = {
  id: "upthrust-on-a-submerged-body",
  title: t("Upthrust on a submerged body", "浸没物体受到的浮力"),
  explanation: t(
    `A body in a fluid is pressed on from all sides, but harder underneath, where it is deeper. The difference is an upward force, the **upthrust** or buoyant force. **Archimedes' principle** gives its size: the upthrust equals the weight of the fluid the body displaces,

$$F_{\\text{up}} = \\rho_{\\text{fluid}} V g,$$

where $V$ is the volume of the body under the surface. A stone of $800\\ \\mathrm{cm^{3}}$ wholly under water is pushed up with $1000 \\times 8 \\times 10^{-4} \\times 9.8 = 7.84\\ \\mathrm{N}$, whatever the stone is made of.

> **Watch out.** Use the density of the **fluid**, not of the body, and the volume in cubic metres. The upthrust does not depend on the body's own mass.`,
    `液体中的物体四面八方都受到压力，但下表面更深，受到的压力更大。两者之差是一个向上的力，叫**浮力**。**阿基米德原理**给出了它的大小：浮力等于物体排开的液体所受的重力，

$$F_{\\text{浮}} = \\rho_{\\text{液}} V g,$$

其中 $V$ 是物体浸在液面下的体积。$800\\ \\mathrm{cm^{3}}$ 的石块浸没在水中，受到的浮力为 $1000 \\times 8 \\times 10^{-4} \\times 9.8 = 7.84\\ \\mathrm{N}$，与石块是什么材料无关。

> **注意。** 用的是**液体**的密度，而不是物体的密度；体积要用立方米。浮力与物体本身的质量无关。`,
  ),
  generate(rng) {
    const [o, l] = rng.cycle(pairs(sunk, fluidsIn));
    const m = Q.parse(o.m);
    const Vcm = Q.of(o.V);
    const V = Vcm.mul(Q.of(1, 1_000_000));
    const rho = Q.of(l.rho);
    const F = rho.mul(V).mul(g);
    return quantityProblem({
      prompt: t(
        `A ${o.en} of mass $${qty(m, "kg")}$ and volume $${qty(Vcm, "cm^3")}$ lies wholly under the surface of ${l.en}, of density $${qty(rho, "kg/m^3")}$. Taking $g = ${qty(g, "m/s^2")}$, what is the upthrust on it?`,
        `质量为 $${qty(m, "kg")}$、体积为 $${qty(Vcm, "cm^3")}$ 的${o.zh}浸没在密度为 $${qty(rho, "kg/m^3")}$ 的${l.zh}中。取 $g = ${qty(g, "m/s^2")}$，它受到的浮力是多少？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: m.mul(g),
          why: t(
            "This is the body's own weight. The upthrust is the weight of the fluid it displaces.",
            "这是物体本身的重力。浮力等于它排开的液体的重力。",
          ),
        },
        {
          value: rho.mul(V),
          why: t("This is the mass of the fluid displaced. Multiply by $g$ for its weight.", "这是排开的液体的质量。乘以 $g$ 才是重力。"),
        },
        {
          value: rho.mul(Vcm).mul(g),
          why: t(
            "Put the volume in cubic metres: $1\\ \\mathrm{cm^{3}} = 10^{-6}\\ \\mathrm{m^{3}}$.",
            "体积要化成立方米：$1\\ \\mathrm{cm^{3}} = 10^{-6}\\ \\mathrm{m^{3}}$。",
          ),
        },
      ],
      solution: t(
        `The ${o.en} displaces its own volume of ${l.en}, $V = ${show(Vcm)}\\ \\mathrm{cm^{3}} = ${qty(V, "m^3")}$. By Archimedes' principle the upthrust is the weight of that ${l.en}:

$$F_{\\text{up}} = \\rho V g = ${show(rho)} \\times ${show(V)} \\times ${show(g)} ${approx(F)} ${qty(F, "N")}.$$

**Check.** The displaced ${l.en} has a mass of $${show(rho.mul(V))}\\ \\mathrm{kg}$, and $${show(rho.mul(V))} \\times ${show(g)} ${approx(F)} ${show(F)}\\ \\mathrm{N}$; the ${o.en}'s own mass played no part. ✓`,
        `${o.zh}排开与自身体积相同的${l.zh}，$V = ${show(Vcm)}\\ \\mathrm{cm^{3}} = ${qty(V, "m^3")}$。由阿基米德原理，浮力等于这些${l.zh}的重力：

$$F_{\\text{浮}} = \\rho V g = ${show(rho)} \\times ${show(V)} \\times ${show(g)} ${approx(F)} ${qty(F, "N")}.$$

**检验。** 排开的${l.zh}质量为 $${show(rho.mul(V))}\\ \\mathrm{kg}$，$${show(rho.mul(V))} \\times ${show(g)} ${approx(F)} ${show(F)}\\ \\mathrm{N}$；${o.zh}本身的质量没有用到。✓`,
      ),
    });
  },
};

const balanceReading: KnowledgePointDef = {
  id: "spring-balance-reading-in-a-liquid",
  title: t("Weighing a body in a liquid", "在液体中称物体"),
  explanation: t(
    `Hang a body from a spring balance and lower it into a liquid: the reading falls. Three forces now act on the body, at rest: its weight $mg$ down, the upthrust $F_{\\text{up}}$ up and the pull of the balance $T$ up. They balance, so the reading is

$$T = mg - F_{\\text{up}} = mg - \\rho_{\\text{liquid}} V g.$$

A $2\\ \\mathrm{kg}$ stone of $800\\ \\mathrm{cm^{3}}$ reads $19.6\\ \\mathrm{N}$ in air and $19.6 - 7.84 = 11.76\\ \\mathrm{N}$ wholly under water.

{{figure 0}}

> **Watch out.** The upthrust and the balance hold the body up **together**, so the reading is the weight **minus** the upthrust.`,
    `把物体挂在弹簧测力计下，浸入液体中，读数会变小。静止的物体此时受三个力：向下的重力 $mg$，向上的浮力 $F_{\\text{浮}}$ 和测力计向上的拉力 $T$。三力平衡，所以读数为

$$T = mg - F_{\\text{浮}} = mg - \\rho_{\\text{液}} V g.$$

$2\\ \\mathrm{kg}$、$800\\ \\mathrm{cm^{3}}$ 的石块在空气中读数为 $19.6\\ \\mathrm{N}$，浸没在水中时读数为 $19.6 - 7.84 = 11.76\\ \\mathrm{N}$。

{{figure 0}}

> **注意。** 浮力和测力计的拉力**共同**托住物体，所以读数是重力**减去**浮力。`,
  ),
  figures: [
    fig(
      weighedInLiquid("T", "m"),
      "A block hanging from a spring balance, wholly under the surface of a liquid in a tank; the balance reads T.",
      "挂在弹簧测力计下的物块浸没在容器的液体中，测力计读数为 T。",
    ),
  ],
  generate(rng) {
    const [o, l] = rng.cycle(pairs(sunk, fluidsIn));
    const m = Q.parse(o.m);
    const Vcm = Q.of(o.V);
    const V = Vcm.mul(Q.of(1, 1_000_000));
    const rho = Q.of(l.rho);
    const W = m.mul(g);
    const up = rho.mul(V).mul(g);
    const T = W.sub(up);
    return {
      ...quantityProblem({
        prompt: t(
          `A ${o.en} of mass $${qty(m, "kg")}$ and volume $${qty(Vcm, "cm^3")}$ hangs from a spring balance, wholly under the surface of ${l.en} of density $${qty(rho, "kg/m^3")}$. Taking $g = ${qty(g, "m/s^2")}$, what does the balance read?`,
          `质量为 $${qty(m, "kg")}$、体积为 $${qty(Vcm, "cm^3")}$ 的${o.zh}挂在弹簧测力计下，浸没在密度为 $${qty(rho, "kg/m^3")}$ 的${l.zh}中。取 $g = ${qty(g, "m/s^2")}$，测力计的读数是多少？`,
        ),
        answer: T,
        unit: "N",
        mistakes: [
          {
            value: W,
            why: t(
              "This is the reading in air. Under the surface the upthrust helps hold the body up.",
              "这是在空气中的读数。浸入液体后，浮力也在托住物体。",
            ),
          },
          {
            value: up,
            why: t(
              "This is the upthrust. The balance holds up what the upthrust does not: $mg - F_{\\text{up}}$.",
              "这是浮力。测力计承担浮力之外的部分：$mg - F_{\\text{浮}}$。",
            ),
          },
          {
            value: W.add(up),
            why: t("The upthrust acts upwards, so it lowers the reading: subtract it.", "浮力向上，使读数变小：要减去它。"),
          },
        ],
        solution: t(
          `The weight is $mg = ${show(m)} \\times ${show(g)} ${approx(W)} ${qty(W, "N")}$ and the upthrust $\\rho V g = ${show(rho)} \\times ${show(V)} \\times ${show(g)} ${approx(up)} ${qty(up, "N")}$. The balance and the upthrust together hold up the weight, so

$$T = mg - F_{\\text{up}} = ${show(W)} - ${show(up)} ${approx(T)} ${qty(T, "N")}.$$

**Check.** Up: $${show(T)} + ${show(up)} ${approx(W)} ${show(W)}\\ \\mathrm{N}$; down: the weight, $${show(W)}\\ \\mathrm{N}$. The forces balance. ✓`,
          `重力为 $mg = ${show(m)} \\times ${show(g)} ${approx(W)} ${qty(W, "N")}$，浮力为 $\\rho V g = ${show(rho)} \\times ${show(V)} \\times ${show(g)} ${approx(up)} ${qty(up, "N")}$。测力计的拉力和浮力共同托住重力，所以

$$T = mg - F_{\\text{浮}} = ${show(W)} - ${show(up)} ${approx(T)} ${qty(T, "N")}.$$

**检验。** 向上：$${show(T)} + ${show(up)} ${approx(W)} ${show(W)}\\ \\mathrm{N}$；向下：重力 $${show(W)}\\ \\mathrm{N}$。受力平衡。✓`,
        ),
      }),
      figure: fig(
        weighedInLiquid("T = ?", `${show(m)} kg`),
        `A ${show(m)} kg ${o.en} hanging from a spring balance, wholly under the surface of ${l.en}.`,
        `挂在弹簧测力计下、浸没在${l.zh}中的 ${show(m)} kg ${o.zh}。`,
      ),
    };
  },
};

const densityByWeighing: KnowledgePointDef = {
  id: "density-from-weighing-in-water",
  title: t("Density by weighing in water", "用称重法测密度"),
  explanation: t(
    `Archimedes is said to have found whether a crown was pure gold by weighing it in water. If a body weighs $W$ in air and $W'$ wholly under water, the upthrust is $W - W'$, which is the weight of water of the body's own volume: $W - W' = \\rho_{\\text{w}} V g$. Its weight is $W = \\rho V g$. Dividing,

$$\\frac{\\rho}{\\rho_{\\text{w}}} = \\frac{W}{W - W'}, \\qquad \\rho = \\frac{W}{W - W'}\\, \\rho_{\\text{w}}.$$

A sample weighing $10.0\\ \\mathrm{N}$ in air and $8.8\\ \\mathrm{N}$ in water has $\\rho = \\frac{10}{1.2} \\times 1000 \\approx 8330\\ \\mathrm{kg/m^{3}}$, too light for gold.

> **Watch out.** Divide the weight in air by the **loss** of weight, $W - W'$, not by the weight in water.`,
    `相传阿基米德把王冠放在水中称，判断它是不是纯金的。物体在空气中重 $W$，浸没在水中时称得 $W'$，浮力就是 $W - W'$，等于与物体同体积的水所受的重力：$W - W' = \\rho_{\\text{水}} V g$。物体的重力为 $W = \\rho V g$。两式相除，

$$\\frac{\\rho}{\\rho_{\\text{水}}} = \\frac{W}{W - W'}, \\qquad \\rho = \\frac{W}{W - W'}\\, \\rho_{\\text{水}}.$$

样品在空气中重 $10.0\\ \\mathrm{N}$，在水中称得 $8.8\\ \\mathrm{N}$，$\\rho = \\frac{10}{1.2} \\times 1000 \\approx 8330\\ \\mathrm{kg/m^{3}}$，比金轻得多。

> **注意。** 用空气中的重力除以**减少的重力** $W - W'$，而不是除以在水中称得的读数。`,
  ),
  generate(rng) {
    const [s, Vc] = rng.cycle(
      pairs(
        solids.filter((x) => x.rho > 1000),
        [100, 200, 250, 400, 500],
      ),
    );
    const V = Q.of(Vc).mul(Q.of(1, 1_000_000));
    const rho = Q.of(s.rho);
    const W = rho.mul(V).mul(g);
    const Wp = W.sub(thousand.mul(V).mul(g));
    return quantityProblem({
      prompt: t(
        `A metal sample weighs $${qty(W, "N")}$ in air and $${qty(Wp, "N")}$ when it hangs wholly under water, of density $1000\\ \\mathrm{kg/m^{3}}$. What is the density of the sample?`,
        `一块金属样品在空气中重 $${qty(W, "N")}$，浸没在水中称时读数为 $${qty(Wp, "N")}$，水的密度为 $1000\\ \\mathrm{kg/m^{3}}$。样品的密度是多少？`,
      ),
      answer: rho,
      unit: "kg/m^3",
      mistakes: [
        {
          value: W.div(Wp).mul(thousand),
          why: t("Divide by the loss of weight, $W - W'$, which is the upthrust.", "要除以减少的重力 $W - W'$，即浮力。"),
        },
        {
          value: Wp.div(W.sub(Wp)).mul(thousand),
          why: t(
            "Use the weight in air, $W$, on top: $\\rho = \\frac{W}{W - W'}\\rho_{\\text{w}}$.",
            "分子用空气中的重力 $W$：$\\rho = \\frac{W}{W - W'}\\rho_{\\text{水}}$。",
          ),
        },
      ],
      solution: t(
        `The upthrust is the loss of weight, $W - W' = ${show(W)} - ${show(Wp)} ${approx(W.sub(Wp))} ${qty(W.sub(Wp), "N")}$, the weight of water of the sample's volume. The weight in air and the upthrust are in the ratio of the densities:

$$\\rho = \\frac{W}{W - W'}\\, \\rho_{\\text{w}} = \\frac{${show(W)}}{${show(W.sub(Wp))}} \\times 1000 ${approx(rho)} ${qty(rho, "kg/m^3")}.$$

**Check.** The volume is $\\frac{W - W'}{\\rho_{\\text{w}} g} = \\frac{${show(W.sub(Wp))}}{1000 \\times 9.8} = ${show(V)}\\ \\mathrm{m^{3}}$, and $\\rho V g = ${show(rho)} \\times ${show(V)} \\times 9.8 ${approx(W)} ${show(W)}\\ \\mathrm{N}$, the weight in air. ✓`,
        `浮力等于减少的重力，$W - W' = ${show(W)} - ${show(Wp)} ${approx(W.sub(Wp))} ${qty(W.sub(Wp), "N")}$，即与样品同体积的水所受的重力。空气中的重力与浮力之比等于密度之比：

$$\\rho = \\frac{W}{W - W'}\\, \\rho_{\\text{水}} = \\frac{${show(W)}}{${show(W.sub(Wp))}} \\times 1000 ${approx(rho)} ${qty(rho, "kg/m^3")}.$$

**检验。** 体积为 $\\frac{W - W'}{\\rho_{\\text{水}} g} = \\frac{${show(W.sub(Wp))}}{1000 \\times 9.8} = ${show(V)}\\ \\mathrm{m^{3}}$，$\\rho V g = ${show(rho)} \\times ${show(V)} \\times 9.8 ${approx(W)} ${show(W)}\\ \\mathrm{N}$，正是在空气中的重力。✓`,
      ),
    });
  },
};

/** buoyancy teaches Archimedes' principle: the upthrust, weighing in a liquid, and density found by weighing. */
export const buoyancy: TopicDef = {
  id: "buoyancy",
  title: t("Upthrust and Archimedes' Principle", "浮力和阿基米德原理"),
  summary: t(
    "Find the upthrust on a body in a fluid by Archimedes' principle, the reading of a balance in a liquid, and a density found by weighing in water.",
    "用阿基米德原理求液体中物体受到的浮力、在液体中称物体时测力计的读数，以及用称重法测密度。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure-in-a-liquid", "equilibrium-of-forces"],
  encompasses: [{ topic: "pressure-in-a-liquid", weight: 0.2 }],
  intro: t(
    `Lift a friend in a swimming pool and they seem to weigh almost nothing; lift a heavy stone under water and it comes up more easily than in air. Fluids push up on what is in them. The push comes from pressure: the bottom of a body is deeper than its top, so the fluid presses harder from below.

**Archimedes' principle** gives the size of this upthrust simply: it equals the weight of the fluid the body pushes aside, $F_{\\text{up}} = \\rho_{\\text{fluid}} V g$. It does not matter what the body is made of, only how much fluid it displaces.

In this lesson we find upthrusts, the readings of a spring balance in a liquid, and the density of a body from weighing it in water.`,
    `在泳池里抱起同伴，觉得他轻得几乎没有重量；在水下搬起一块重石，也比在空气中省力。液体会把其中的物体向上托。这个托力来自压强：物体的下表面比上表面深，液体从下面压得更厉害。

**阿基米德原理**简洁地给出了浮力的大小：它等于物体排开的液体所受的重力，$F_{\\text{浮}} = \\rho_{\\text{液}} V g$。与物体是什么材料无关，只与排开了多少液体有关。

这节课求浮力、物体在液体中时弹簧测力计的读数，并用在水中称重的方法测物体的密度。`,
  ),
  knowledgePoints: [upthrust, balanceReading, densityByWeighing],
};

/** Dropped is a body let go under the surface of a liquid, with its mass in grams, volume in cubic centimetres and the liquid. */
const dropped: readonly { en: string; zh: string; m: number; V: number; oil: boolean }[] = [
  { en: "wooden block", zh: "木块", m: 300, V: 500, oil: false },
  { en: "candle", zh: "蜡烛", m: 90, V: 100, oil: false },
  { en: "candle", zh: "蜡烛", m: 90, V: 100, oil: true },
  { en: "sealed plastic bottle", zh: "密封的塑料瓶", m: 400, V: 400, oil: false },
  { en: "apple", zh: "苹果", m: 170, V: 200, oil: false },
  { en: "egg", zh: "鸡蛋", m: 66, V: 60, oil: false },
  { en: "rubber ball", zh: "橡胶球", m: 120, V: 100, oil: false },
  { en: "piece of ice", zh: "冰块", m: 90, V: 100, oil: true },
  { en: "plastic toy", zh: "塑料玩具", m: 80, V: 100, oil: true },
  { en: "cork", zh: "软木塞", m: 24, V: 100, oil: false },
  { en: "glass marble", zh: "玻璃弹珠", m: 25, V: 10, oil: false },
  { en: "sealed hollow steel ball", zh: "密封的空心钢球", m: 200, V: 250, oil: false },
  { en: "wax figure", zh: "蜡像", m: 160, V: 200, oil: true },
  { en: "sealed jar", zh: "密封的罐子", m: 500, V: 500, oil: false },
];

const sinkOrFloat: KnowledgePointDef = {
  id: "float-or-sink",
  title: t("Float or sink", "上浮还是下沉"),
  explanation: t(
    `A body wholly under a liquid has its weight $\\rho_{\\text{body}} V g$ pulling down and the upthrust $\\rho_{\\text{liquid}} V g$ pushing up, on the same volume $V$. So only the densities decide:

- $\\rho_{\\text{body}} < \\rho_{\\text{liquid}}$: the upthrust wins, the body **rises** and floats with part of it above the surface;
- $\\rho_{\\text{body}} > \\rho_{\\text{liquid}}$: the weight wins and it **sinks**;
- $\\rho_{\\text{body}} = \\rho_{\\text{liquid}}$: the forces balance and it **stays** wherever it is put, as a fish or a submarine does.

A candle, of $0.9\\ \\mathrm{g/cm^{3}}$, floats in water, of $1.0\\ \\mathrm{g/cm^{3}}$, but sinks in oil, of $0.8\\ \\mathrm{g/cm^{3}}$.

> **Watch out.** Heavy is not the same as dense: a big ship of steel floats because, hollow, its average density is less than water's. Compare densities, not masses.`,
    `浸没在液体中的物体，受到向下的重力 $\\rho_{\\text{物}} V g$ 和向上的浮力 $\\rho_{\\text{液}} V g$，两者对应同一个体积 $V$。所以只由密度决定：

- $\\rho_{\\text{物}} < \\rho_{\\text{液}}$：浮力大，物体**上浮**，最后漂浮，有一部分露出液面；
- $\\rho_{\\text{物}} > \\rho_{\\text{液}}$：重力大，物体**下沉**；
- $\\rho_{\\text{物}} = \\rho_{\\text{液}}$：二力平衡，物体**悬浮**，停在任何位置，就像鱼和潜水艇那样。

蜡烛的密度为 $0.9\\ \\mathrm{g/cm^{3}}$，在水（$1.0\\ \\mathrm{g/cm^{3}}$）中漂浮，在油（$0.8\\ \\mathrm{g/cm^{3}}$）中却会下沉。

> **注意。** 重不等于密度大：钢铁做的大船能浮在水面上，是因为它是空心的，平均密度比水小。比较的是密度，而不是质量。`,
  ),
  generate(rng) {
    const d = rng.cycle(dropped);
    const m = Q.of(d.m);
    const V = Q.of(d.V);
    const rho = m.div(V);
    const liquidRho = d.oil ? Q.parse("0.8") : Q.of(1);
    const liquid = d.oil
      ? t("oil, of density $0.8\\ \\mathrm{g/cm^{3}}$,", "密度为 $0.8\\ \\mathrm{g/cm^{3}}$ 的油")
      : t("water, of density $1.0\\ \\mathrm{g/cm^{3}}$,", "密度为 $1.0\\ \\mathrm{g/cm^{3}}$ 的水");
    const rises = t("It rises and floats", "上浮，最后漂浮");
    const sinks = t("It sinks", "下沉");
    const stays = t("It stays where it is, neither rising nor sinking", "悬浮，停在原处，既不上浮也不下沉");
    const cmp = rho.cmp(liquidRho);
    const correct = cmp < 0 ? rises : cmp > 0 ? sinks : stays;
    const whyNot: Record<string, Text> = {
      rises: t("It rises only if its density is less than the liquid's.", "只有物体的密度小于液体的密度，它才会上浮。"),
      sinks: t("It sinks only if its density is greater than the liquid's.", "只有物体的密度大于液体的密度，它才会下沉。"),
      stays: t("It stays put only if its density equals the liquid's exactly.", "只有物体的密度恰好等于液体的密度，它才会悬浮。"),
    };
    const options = [
      { key: "rises", text: rises },
      { key: "sinks", text: sinks },
      { key: "stays", text: stays },
    ];
    const verdict = cmp < 0 ? t("less than", "小于") : cmp > 0 ? t("greater than", "大于") : t("equal to", "等于");
    return choiceProblem(rng, {
      prompt: t(
        `A ${d.en} has a mass of $${qty(m, "g")}$ and a volume of $${qty(V, "cm^3")}$. It is held wholly under the surface of ${liquid.en} and let go. What does it do?`,
        `${d.zh}的质量为 $${qty(m, "g")}$，体积为 $${qty(V, "cm^3")}$。把它完全按入${liquid["zh-CN"]}中再松手，它会怎样？`,
      ),
      correct,
      wrong: options.filter((o) => o.text !== correct).map((o) => ({ text: o.text, why: whyNot[o.key] as Text })),
      solution: t(
        `The density of the ${d.en} is $\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} = ${qty(rho, "g/cm^3")}$, ${verdict.en} the liquid's $${show(liquidRho)}\\ \\mathrm{g/cm^{3}}$. Under the surface its weight and the upthrust act on the same volume, so the denser one wins: **${correct.en.toLowerCase()}**.

**Check.** Wholly under, the weight is $${show(m)}\\ \\mathrm{g} \\times g$ and the upthrust that of $${show(liquidRho.mul(V))}\\ \\mathrm{g}$ of liquid times $g$, ${cmp < 0 ? "the larger" : cmp > 0 ? "the smaller" : "the same"}. ✓`,
        `${d.zh}的密度为 $\\rho = \\frac{m}{V} = \\frac{${show(m)}}{${show(V)}} = ${qty(rho, "g/cm^3")}$，${verdict["zh-CN"]}液体的密度 $${show(liquidRho)}\\ \\mathrm{g/cm^{3}}$。浸没时重力和浮力对应同一个体积，所以由密度决定：**${correct["zh-CN"]}**。

**检验。** 浸没时，重力是 $${show(m)}\\ \\mathrm{g}$ 物体的重力，浮力是 $${show(liquidRho.mul(V))}\\ \\mathrm{g}$ 液体的重力，浮力${cmp < 0 ? "更大" : cmp > 0 ? "更小" : "与重力相等"}。✓`,
      ),
    });
  },
};

const floaters = [
  { en: "A block of ice", zh: "冰块", rho: 900, l: liquids[0] as Material },
  { en: "An iceberg", zh: "冰山", rho: 900, l: liquids[1] as Material },
  { en: "A block of oak", zh: "橡木块", rho: 700, l: liquids[0] as Material },
  { en: "A block of pine", zh: "松木块", rho: 500, l: liquids[0] as Material },
  { en: "A cork", zh: "软木塞", rho: 240, l: liquids[0] as Material },
  { en: "A block of wax", zh: "蜡块", rho: 900, l: liquids[0] as Material },
  { en: "A block of pine", zh: "松木块", rho: 500, l: liquids[5] as Material },
  { en: "A block of oak", zh: "橡木块", rho: 700, l: liquids[1] as Material },
  { en: "A plastic float", zh: "塑料浮子", rho: 600, l: liquids[0] as Material },
  { en: "A block of oak", zh: "橡木块", rho: 700, l: liquids[2] as Material },
  { en: "A cork", zh: "软木塞", rho: 240, l: liquids[5] as Material },
] as const;

const fractionSubmerged: KnowledgePointDef = {
  id: "fraction-submerged",
  title: t("How much of a floating body is under the surface", "漂浮物体浸入液体的部分"),
  explanation: t(
    `A floating body is at rest, so the upthrust equals its weight. If a volume $V_{\\text{sub}}$ of a body of volume $V$ is under the surface,

$$\\rho_{\\text{liquid}} V_{\\text{sub}} g = \\rho_{\\text{body}} V g, \\qquad \\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{body}}}{\\rho_{\\text{liquid}}}.$$

Ice, of $900\\ \\mathrm{kg/m^{3}}$, floats in sea water, of $1030\\ \\mathrm{kg/m^{3}}$, with $\\frac{900}{1030} \\approx 87\\%$ of it under the surface: only the tip of an iceberg shows.

{{figure 0}}

> **Watch out.** The body's density goes on top: a light body floats high, with a small fraction under. The fraction **above** the surface is what is left, $1 - \\frac{\\rho_{\\text{body}}}{\\rho_{\\text{liquid}}}$.`,
    `漂浮的物体处于静止，浮力等于它的重力。设体积为 $V$ 的物体有体积 $V_{\\text{排}}$ 在液面下，

$$\\rho_{\\text{液}} V_{\\text{排}} g = \\rho_{\\text{物}} V g, \\qquad \\frac{V_{\\text{排}}}{V} = \\frac{\\rho_{\\text{物}}}{\\rho_{\\text{液}}}.$$

冰的密度为 $900\\ \\mathrm{kg/m^{3}}$，浮在密度为 $1030\\ \\mathrm{kg/m^{3}}$ 的海水中，有 $\\frac{900}{1030} \\approx 87\\%$ 在水面下：冰山只露出一角。

{{figure 0}}

> **注意。** 分子是物体的密度：物体越轻，浮得越高，浸入的部分越少。露出液面的部分是剩下的 $1 - \\frac{\\rho_{\\text{物}}}{\\rho_{\\text{液}}}$。`,
  ),
  figures: [
    fig(
      floating(0.7, ""),
      "A block floating in a tank of liquid with most of it under the surface.",
      "漂浮在容器液体中的物块，大部分在液面下。",
    ),
  ],
  generate(rng) {
    const f = rng.cycle(floaters);
    const rho = Q.of(f.rho);
    const rl = Q.of(f.l.rho);
    const frac = rho.div(rl);
    const pct = frac.mul(Q.of(100));
    return {
      ...quantityProblem({
        prompt: t(
          `${f.en}, of density $${qty(rho, "kg/m^3")}$, floats in ${f.l.en}, of density $${qty(rl, "kg/m^3")}$. What percentage of its volume is under the surface?`,
          `密度为 $${qty(rho, "kg/m^3")}$ 的${f.zh}漂浮在密度为 $${qty(rl, "kg/m^3")}$ 的${f.l.zh}中。它的体积有百分之几在液面下？`,
        ),
        answer: pct,
        unit: "%",
        mistakes: [
          {
            value: Q.of(100).sub(pct),
            why: t(
              "This is the part above the surface. The part under is $\\frac{\\rho_{\\text{body}}}{\\rho_{\\text{liquid}}}$.",
              "这是露出液面的部分。浸入的部分是 $\\frac{\\rho_{\\text{物}}}{\\rho_{\\text{液}}}$。",
            ),
          },
          {
            value: rl.div(rho).mul(Q.of(100)),
            why: t(
              "The body's density goes on top: the fraction under cannot exceed $100\\%$.",
              "分子是物体的密度：浸入的比例不可能超过 $100\\%$。",
            ),
          },
        ],
        solution: t(
          `Floating, the upthrust equals the weight: $\\rho_{\\text{liquid}} V_{\\text{sub}} g = \\rho_{\\text{body}} V g$. So the fraction under the surface is

$$\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{body}}}{\\rho_{\\text{liquid}}} = \\frac{${show(rho)}}{${show(rl)}} ${approx(frac)} ${show(frac)} ${approx(pct)} ${qty(pct, "%")}.$$

**Check.** Each cubic metre of the body has a mass of $${show(rho)}\\ \\mathrm{kg}$ and displaces $${show(frac)}\\ \\mathrm{m^{3}}$ of ${f.l.en}, of mass $${show(rl)} \\times ${show(frac)} ${approx(rl.mul(frac))} ${show(rl.mul(frac))}\\ \\mathrm{kg}$: the same, so weight and upthrust balance. ✓`,
          `漂浮时浮力等于重力：$\\rho_{\\text{液}} V_{\\text{排}} g = \\rho_{\\text{物}} V g$。所以浸入液面下的比例为

$$\\frac{V_{\\text{排}}}{V} = \\frac{\\rho_{\\text{物}}}{\\rho_{\\text{液}}} = \\frac{${show(rho)}}{${show(rl)}} ${approx(frac)} ${show(frac)} ${approx(pct)} ${qty(pct, "%")}.$$

**检验。** 物体每立方米排开 $${show(frac)}$ 立方米${f.l.zh}，其质量为 $${show(rl)} \\times ${show(frac)} ${approx(rl.mul(frac))} ${show(rl.mul(frac))}\\ \\mathrm{kg}$，正是这一立方米物体的质量 $${show(rho)}\\ \\mathrm{kg}$：重力与浮力平衡。✓`,
        ),
      }),
      figure: fig(floating(frac.toNumber(), ""), `${f.en} floating in ${f.l.en}.`, `漂浮在${f.l.zh}中的${f.zh}。`),
    };
  },
};

const raftLoad: KnowledgePointDef = {
  id: "load-a-raft-can-carry",
  title: t("The load a raft can carry", "木筏的最大载重"),
  explanation: t(
    `A raft carries the most when it is just wholly under the surface: then the upthrust is the largest it can be, $\\rho_{\\text{w}} V g$, and it holds up the raft and its load together:

$$(m_{\\text{raft}} + m_{\\text{load}}) g = \\rho_{\\text{w}} V g, \\qquad m_{\\text{load}} = \\rho_{\\text{w}} V - \\rho_{\\text{raft}} V.$$

A raft of $1.0\\ \\mathrm{m^{3}}$ of wood of $600\\ \\mathrm{kg/m^{3}}$ can carry $1000 - 600 = 400\\ \\mathrm{kg}$ before it goes under.

> **Watch out.** The upthrust must hold up the raft itself as well as the load: take the raft's own mass away.`,
    `木筏恰好全部浸没时载重最大：这时浮力达到最大值 $\\rho_{\\text{水}} V g$，它要托住木筏和货物：

$$(m_{\\text{筏}} + m_{\\text{货}}) g = \\rho_{\\text{水}} V g, \\qquad m_{\\text{货}} = \\rho_{\\text{水}} V - \\rho_{\\text{筏}} V.$$

体积 $1.0\\ \\mathrm{m^{3}}$、密度 $600\\ \\mathrm{kg/m^{3}}$ 的木筏，最多能载 $1000 - 600 = 400\\ \\mathrm{kg}$ 而不沉没。

> **注意。** 浮力除了托住货物，还要托住木筏本身：要减去木筏自身的质量。`,
  ),
  generate(rng) {
    const [Vs, r] = rng.cycle(pairs(["0.5", "0.8", "1", "1.2", "1.5", "2"], [500, 600, 700]));
    const V = Q.parse(Vs);
    const rho = Q.of(r);
    const load = thousand.sub(rho).mul(V);
    return quantityProblem({
      prompt: t(
        `A raft is made of $${qty(V, "m^3")}$ of wood of density $${qty(rho, "kg/m^3")}$. Floating on fresh water, of density $1000\\ \\mathrm{kg/m^{3}}$, what is the largest mass it can carry without going under?`,
        `一只木筏由 $${qty(V, "m^3")}$ 密度为 $${qty(rho, "kg/m^3")}$ 的木头制成，漂浮在密度为 $1000\\ \\mathrm{kg/m^{3}}$ 的淡水中。它最多能载多大质量的货物而不沉没？`,
      ),
      answer: load,
      unit: "kg",
      mistakes: [
        {
          value: thousand.mul(V),
          why: t("The upthrust must also hold up the raft itself: take away its mass.", "浮力还要托住木筏本身：要减去木筏的质量。"),
        },
        {
          value: rho.mul(V),
          why: t(
            "This is the raft's own mass. The load is what the water can hold up beyond it.",
            "这是木筏自身的质量。载重是水在此之外还能托起的质量。",
          ),
        },
      ],
      solution: t(
        `Just wholly under, the raft displaces $${qty(V, "m^3")}$ of water, of mass $1000 \\times ${show(V)} = ${show(thousand.mul(V))}\\ \\mathrm{kg}$; that is the most the upthrust can hold up. The raft itself has a mass of $${show(rho)} \\times ${show(V)} = ${show(rho.mul(V))}\\ \\mathrm{kg}$, so

$$m_{\\text{load}} = ${show(thousand.mul(V))} - ${show(rho.mul(V))} = ${qty(load, "kg")}.$$

**Check.** Raft and load together, $${show(rho.mul(V))} + ${show(load)} = ${show(thousand.mul(V))}\\ \\mathrm{kg}$, are exactly the mass of water displaced. ✓`,
        `恰好全部浸没时，木筏排开 $${qty(V, "m^3")}$ 的水，质量为 $1000 \\times ${show(V)} = ${show(thousand.mul(V))}\\ \\mathrm{kg}$，这是浮力最多能托起的质量。木筏自身的质量为 $${show(rho)} \\times ${show(V)} = ${show(rho.mul(V))}\\ \\mathrm{kg}$，所以

$$m_{\\text{货}} = ${show(thousand.mul(V))} - ${show(rho.mul(V))} = ${qty(load, "kg")}.$$

**检验。** 木筏和货物共 $${show(rho.mul(V))} + ${show(load)} = ${show(thousand.mul(V))}\\ \\mathrm{kg}$，恰好等于排开的水的质量。✓`,
      ),
    });
  },
};

/** floatingAndSinking teaches when a body floats or sinks, how much of a floating body is under, and the load of a raft. */
export const floatingAndSinking: TopicDef = {
  id: "floating-and-sinking",
  title: t("Floating and Sinking", "物体的浮沉"),
  summary: t(
    "Decide whether a body floats, sinks or stays put by comparing densities, find how much of a floating body is under the surface, and the load a raft can carry.",
    "比较密度判断物体上浮、下沉还是悬浮，求漂浮物体浸入液面下的比例，以及木筏的最大载重。",
  ),
  strand: "mechanics",
  prerequisites: ["buoyancy"],
  encompasses: [{ topic: "buoyancy", weight: 0.3 }],
  intro: t(
    `A steel nail sinks, but a steel ship floats; an egg sinks in fresh water but floats in very salty water; a submarine can float, sink or hover. Each case is decided by comparing two forces on the same body: its weight down and the upthrust up.

Wholly under the surface, both depend on the same volume, so the comparison comes down to densities. A body less dense than the liquid rises until just enough of it is under the surface for the upthrust to equal its weight; then it floats, and the fraction under is the ratio of the densities.

In this lesson we decide whether bodies float or sink, find how much of a floating body is under the surface, and how much a raft can carry.`,
    `铁钉会下沉，钢铁做的轮船却能漂浮；鸡蛋在清水中下沉，在很咸的盐水里却会浮起；潜水艇能上浮、下沉，也能悬停。每种情况都由比较同一物体受到的两个力决定：向下的重力和向上的浮力。

浸没时，两者对应同一个体积，所以比较就归结为比较密度。密度比液体小的物体会上浮，直到浸入液面下的部分刚好使浮力等于重力；这时它漂浮，浸入部分的比例等于两种密度之比。

这节课判断物体的浮沉，求漂浮物体浸入液面下的比例，以及木筏的最大载重。`,
  ),
  knowledgePoints: [sinkOrFloat, fractionSubmerged, raftLoad],
};

const flowRate: KnowledgePointDef = {
  id: "volume-flow-rate",
  title: t("Volume flow rate", "体积流量"),
  explanation: t(
    `The **volume flow rate** of a fluid through a pipe is the volume passing each second. In a time $t$ the fluid moving at speed $v$ through a cross-section of area $A$ fills a length $vt$ of pipe, a volume $Avt$, so

$$Q = Av,$$

in $\\mathrm{m^{3}/s}$. For a round pipe of diameter $d$, $A = \\pi \\left(\\frac{d}{2}\\right)^{2}$. Water at $2\\ \\mathrm{m/s}$ in a pipe of diameter $4\\ \\mathrm{cm}$ flows at $\\pi \\times 0.02^{2} \\times 2 \\approx 2.51 \\times 10^{-3}\\ \\mathrm{m^{3}/s}$, about $2.5$ litres a second.

> **Watch out.** Halve the diameter for the radius, put it in metres, and square it: the area is $\\pi r^{2}$, not $\\pi d^{2}$ or $2\\pi r$.`,
    `流体在管中的**体积流量**是每秒流过的体积。时间 $t$ 内，以速度 $v$ 流过横截面积为 $A$ 的流体充满长 $vt$ 的一段管子，体积为 $Avt$，所以

$$Q = Av,$$

单位是 $\\mathrm{m^{3}/s}$。直径为 $d$ 的圆管，$A = \\pi \\left(\\frac{d}{2}\\right)^{2}$。水在直径 $4\\ \\mathrm{cm}$ 的管中以 $2\\ \\mathrm{m/s}$ 流动，流量为 $\\pi \\times 0.02^{2} \\times 2 \\approx 2.51 \\times 10^{-3}\\ \\mathrm{m^{3}/s}$，约每秒 $2.5$ 升。

> **注意。** 直径要除以二得半径，化成米，再平方：面积是 $\\pi r^{2}$，不是 $\\pi d^{2}$，也不是 $2\\pi r$。`,
  ),
  generate(rng) {
    const [dc, vs] = rng.cycle(pairs([2, 3, 4, 5, 10], ["0.5", "1", "1.5", "2", "3"]));
    const d = Q.of(dc);
    const v = Q.parse(vs);
    const r = d.div(Q.of(200));
    const A = decimal(Math.PI * r.toNumber() ** 2);
    const Qf = decimal(Math.PI * r.toNumber() ** 2 * v.toNumber());
    return quantityProblem({
      prompt: t(
        `Water flows at $${qty(v, "m/s")}$ through a pipe of diameter $${qty(d, "cm")}$. What is the volume flow rate, in cubic metres per second?`,
        `水以 $${qty(v, "m/s")}$ 的速度流过直径为 $${qty(d, "cm")}$ 的管子。体积流量是多少立方米每秒？`,
      ),
      answer: Qf,
      unit: "m^3/s",
      mistakes: [
        {
          value: decimal(Math.PI * (d.toNumber() / 100) ** 2 * v.toNumber()),
          why: t(
            "Use the radius, half the diameter: $A = \\pi \\left(\\frac{d}{2}\\right)^{2}$.",
            "要用半径，即直径的一半：$A = \\pi \\left(\\frac{d}{2}\\right)^{2}$。",
          ),
        },
        {
          value: decimal(Math.PI * (d.toNumber() / 2) ** 2 * v.toNumber()),
          why: t(
            `Put the radius in metres before squaring: $${show(d.div(Q.of(2)))}\\ \\mathrm{cm} = ${show(r)}\\ \\mathrm{m}$.`,
            `平方前先把半径化成米：$${show(d.div(Q.of(2)))}\\ \\mathrm{cm} = ${show(r)}\\ \\mathrm{m}$。`,
          ),
        },
        {
          value: decimal(2 * Math.PI * r.toNumber() * v.toNumber()),
          why: t(
            "The area of the cross-section is $\\pi r^{2}$; $2\\pi r$ is its circumference.",
            "横截面积是 $\\pi r^{2}$；$2\\pi r$ 是周长。",
          ),
        },
      ],
      solution: t(
        `The radius is $r = \\frac{${show(d)}}{2}\\ \\mathrm{cm} = ${qty(r, "m")}$, so the cross-section has $A = \\pi r^{2} = \\pi \\times ${show(r)}^{2} \\approx ${qty(A, "m^2")}$. Each second a length $v$ of pipe flows past:

$$Q = Av \\approx ${show(A)} \\times ${show(v)} \\approx ${qty(Qf, "m^3/s")}.$$

**Check.** That is $${show(Qf.mul(thousand))}$ litres a second; at $${show(v)}\\ \\mathrm{m/s}$ a length of $${show(v)}\\ \\mathrm{m}$ of this pipe holds $${show(Qf.mul(thousand))}\\ \\mathrm{L}$. ✓`,
        `半径 $r = \\frac{${show(d)}}{2}\\ \\mathrm{cm} = ${qty(r, "m")}$，横截面积 $A = \\pi r^{2} = \\pi \\times ${show(r)}^{2} \\approx ${qty(A, "m^2")}$。每秒流过长度为 $v$ 的一段管中的水：

$$Q = Av \\approx ${show(A)} \\times ${show(v)} \\approx ${qty(Qf, "m^3/s")}.$$

**检验。** 即每秒 $${show(Qf.mul(thousand))}$ 升；速度 $${show(v)}\\ \\mathrm{m/s}$ 时，这根管子 $${show(v)}\\ \\mathrm{m}$ 长的一段装有 $${show(Qf.mul(thousand))}\\ \\mathrm{L}$ 水。✓`,
      ),
    });
  },
};

const narrowing = [
  [4, 2],
  [6, 3],
  [5, 2],
  [10, 4],
  [3, 1],
  [8, 2],
  [2, 1],
  [6, 4],
] as const;

const narrowerSpeed: KnowledgePointDef = {
  id: "speed-in-a-narrower-pipe",
  title: t("Speed where a pipe narrows", "管子变细处的流速"),
  explanation: t(
    `A liquid cannot pile up or be squeezed, so the same volume passes every cross-section of a pipe each second. This is the **continuity equation**:

$$A_1 v_1 = A_2 v_2.$$

Where the pipe narrows, the liquid speeds up. For round pipes the areas go as the squares of the diameters, so

$$v_2 = v_1 \\frac{A_1}{A_2} = v_1 \\left(\\frac{d_1}{d_2}\\right)^{2}.$$

Halving the diameter quarters the area and makes the flow four times as fast: that is why a thumb over the end of a hose makes the water spray far.

{{figure 0}}

> **Watch out.** Square the ratio of the diameters: half the diameter is a quarter of the area, and four times the speed, not twice.`,
    `液体不会堆积，也不会被压缩，所以每秒流过管子各个横截面的体积相同。这就是**连续性方程**：

$$A_1 v_1 = A_2 v_2.$$

管子变细的地方，液体流得更快。圆管的面积与直径的平方成正比，所以

$$v_2 = v_1 \\frac{A_1}{A_2} = v_1 \\left(\\frac{d_1}{d_2}\\right)^{2}.$$

直径减半，面积变为四分之一，流速变为四倍：所以用拇指堵住水管口的一部分，水就喷得很远。

{{figure 0}}

> **注意。** 直径之比要平方：直径减半，面积变为四分之一，流速变为四倍，而不是两倍。`,
  ),
  figures: [
    fig(
      pipe({ v1: "v₁", v2: "v₂", a1: "A₁", a2: "A₂" }),
      "A liquid flowing through a pipe that narrows from area A₁ to A₂, with speed v₁ in the wide part and v₂ in the narrow part.",
      "液体流过由面积 A₁ 变细到 A₂ 的管子，粗处流速 v₁，细处流速 v₂。",
    ),
  ],
  generate(rng) {
    const [[d1n, d2n], vs] = rng.cycle(pairs(narrowing, ["0.5", "1", "1.5", "2"]));
    const d1 = Q.of(d1n);
    const d2 = Q.of(d2n);
    const v1 = Q.parse(vs);
    const v2 = v1.mul(d1.div(d2).pow(2));
    return {
      ...quantityProblem({
        prompt: t(
          `Water flows at $${qty(v1, "m/s")}$ through a pipe of diameter $${qty(d1, "cm")}$, which narrows to a diameter of $${qty(d2, "cm")}$. How fast does the water flow in the narrow part?`,
          `水以 $${qty(v1, "m/s")}$ 的速度流过直径 $${qty(d1, "cm")}$ 的管子，管子变细处的直径为 $${qty(d2, "cm")}$。细处水的流速是多少？`,
        ),
        answer: v2,
        unit: "m/s",
        mistakes: [
          {
            value: v1.mul(d1).div(d2),
            why: t("The areas go as the squares of the diameters: square the ratio.", "面积与直径的平方成正比：比值要平方。"),
          },
          {
            value: v1.mul(d2.div(d1).pow(2)),
            why: t(
              "The liquid speeds up where the pipe narrows: multiply by $\\frac{A_1}{A_2}$, which is more than one.",
              "管子变细处液体流得更快：要乘以大于一的 $\\frac{A_1}{A_2}$。",
            ),
          },
        ],
        solution: t(
          `The same volume passes each cross-section every second, $A_1 v_1 = A_2 v_2$. The areas are in the ratio of the squares of the diameters, $\\frac{A_1}{A_2} = \\left(\\frac{${show(d1)}}{${show(d2)}}\\right)^{2} ${approx(d1.div(d2).pow(2))} ${show(d1.div(d2).pow(2))}$, so

$$v_2 = v_1 \\frac{A_1}{A_2} = ${show(v1)} \\times ${show(d1.div(d2).pow(2))} ${approx(v2)} ${qty(v2, "m/s")}.$$

**Check.** $d^{2} v$ is the same in both parts: $${show(d1)}^{2} \\times ${show(v1)} = ${show(d1.pow(2).mul(v1))}$ and $${show(d2)}^{2} \\times ${show(v2)} ${approx(d2.pow(2).mul(v2))} ${show(d2.pow(2).mul(v2))}$. ✓`,
          `每秒流过各横截面的体积相同，$A_1 v_1 = A_2 v_2$。面积之比等于直径平方之比，$\\frac{A_1}{A_2} = \\left(\\frac{${show(d1)}}{${show(d2)}}\\right)^{2} ${approx(d1.div(d2).pow(2))} ${show(d1.div(d2).pow(2))}$，所以

$$v_2 = v_1 \\frac{A_1}{A_2} = ${show(v1)} \\times ${show(d1.div(d2).pow(2))} ${approx(v2)} ${qty(v2, "m/s")}.$$

**检验。** 两处的 $d^{2} v$ 相同：$${show(d1)}^{2} \\times ${show(v1)} = ${show(d1.pow(2).mul(v1))}$，$${show(d2)}^{2} \\times ${show(v2)} ${approx(d2.pow(2).mul(v2))} ${show(d2.pow(2).mul(v2))}$。✓`,
        ),
      }),
      figure: fig(
        pipe({ v1: `${show(v1)} m/s`, v2: "v₂ = ?", a1: `d = ${show(d1)} cm`, a2: `d = ${show(d2)} cm` }),
        `Water flowing at ${show(v1)} m/s through a pipe of diameter ${show(d1)} cm that narrows to ${show(d2)} cm.`,
        `水以 ${show(v1)} m/s 流过直径 ${show(d1)} cm 的管子，管子变细到直径 ${show(d2)} cm。`,
      ),
    };
  },
};

const timeToFill: KnowledgePointDef = {
  id: "time-to-fill-a-tank",
  title: t("Time to fill a tank", "注满容器所需的时间"),
  explanation: t(
    `At a flow rate $Q = Av$, a volume $V$ takes

$$t = \\frac{V}{Q} = \\frac{V}{Av}$$

to flow. A hose of cross-section $3\\ \\mathrm{cm^{2}}$ with water at $2\\ \\mathrm{m/s}$ delivers $3 \\times 10^{-4} \\times 2 = 6 \\times 10^{-4}\\ \\mathrm{m^{3}/s}$, so it fills a $60\\ \\mathrm{L}$ tank, $0.06\\ \\mathrm{m^{3}}$, in $100\\ \\mathrm{s}$.

> **Watch out.** Put everything in SI units first: $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^{3}}$ and $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$. The time is the volume divided by the flow rate, not the other way round.`,
    `流量为 $Q = Av$ 时，流过体积 $V$ 需要的时间为

$$t = \\frac{V}{Q} = \\frac{V}{Av}.$$

横截面积 $3\\ \\mathrm{cm^{2}}$ 的水管，水速 $2\\ \\mathrm{m/s}$，流量为 $3 \\times 10^{-4} \\times 2 = 6 \\times 10^{-4}\\ \\mathrm{m^{3}/s}$，注满 $60\\ \\mathrm{L}$（$0.06\\ \\mathrm{m^{3}}$）的水箱需要 $100\\ \\mathrm{s}$。

> **注意。** 先全部化成国际单位：$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^{3}}$，$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。时间是体积除以流量，而不是反过来。`,
  ),
  generate(rng) {
    const [L, a] = rng.cycle(pairs([10, 20, 50, 100, 200], [2, 3, 4, 5]));
    const litres = Q.of(L);
    const area = Q.of(a);
    const v = Q.parse(rng.pick(["1", "1.5", "2", "2.5"]));
    const V = litres.div(thousand);
    const A = area.mul(perCm2);
    const rate = A.mul(v);
    const time = V.div(rate);
    return quantityProblem({
      prompt: t(
        `Water comes out of a hose of cross-sectional area $${qty(area, "cm^2")}$ at $${qty(v, "m/s")}$. How long does it take to fill a $${qty(litres, "L")}$ tank?`,
        `水从横截面积为 $${qty(area, "cm^2")}$ 的水管中以 $${qty(v, "m/s")}$ 的速度流出。注满 $${qty(litres, "L")}$ 的水箱需要多长时间？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        {
          value: litres.div(rate),
          why: t(
            "Put the volume in cubic metres: $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^{3}}$.",
            "体积要化成立方米：$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^{3}}$。",
          ),
        },
        {
          value: V.div(area.mul(v)),
          why: t(
            "Put the area in square metres: $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$.",
            "面积要化成平方米：$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。",
          ),
        },
        { value: rate.div(V), why: t("Divide the volume by the flow rate: $t = \\frac{V}{Q}$.", "用体积除以流量：$t = \\frac{V}{Q}$。") },
      ],
      solution: t(
        `In SI units, $A = ${qty(A, "m^2")}$ and $V = ${qty(V, "m^3")}$. The flow rate is $Q = Av = ${show(A)} \\times ${show(v)} = ${qty(rate, "m^3/s")}$, so

$$t = \\frac{V}{Q} = \\frac{${show(V)}}{${show(rate)}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** In $${show(time)}\\ \\mathrm{s}$ the hose delivers $${show(rate)} \\times ${show(time)} ${approx(rate.mul(time))} ${show(rate.mul(time))}\\ \\mathrm{m^{3}}$, the $${show(litres)}\\ \\mathrm{L}$ of the tank. ✓`,
        `化成国际单位，$A = ${qty(A, "m^2")}$，$V = ${qty(V, "m^3")}$。流量为 $Q = Av = ${show(A)} \\times ${show(v)} = ${qty(rate, "m^3/s")}$，所以

$$t = \\frac{V}{Q} = \\frac{${show(V)}}{${show(rate)}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** $${show(time)}\\ \\mathrm{s}$ 内水管流出 $${show(rate)} \\times ${show(time)} ${approx(rate.mul(time))} ${show(rate.mul(time))}\\ \\mathrm{m^{3}}$，正是水箱的 $${show(litres)}\\ \\mathrm{L}$。✓`,
      ),
    });
  },
};

/** continuityEquation teaches the volume flow rate and the continuity equation for a liquid in a pipe. */
export const continuityEquation: TopicDef = {
  id: "continuity-equation",
  title: t("Flow Rate and the Continuity Equation", "流量和连续性方程"),
  summary: t(
    "Find the volume flow rate in a pipe, the speed where it narrows by the continuity equation, and the time to fill a tank.",
    "求管中的体积流量、用连续性方程求管子变细处的流速，以及注满容器所需的时间。",
  ),
  strand: "mechanics",
  prerequisites: ["density", "average-speed"],
  encompasses: [],
  intro: t(
    `Put your thumb over the end of a garden hose and the water shoots out faster; a slow, wide river runs fast through a narrow gorge. In both, the same amount of water must get through every cross-section each second, so where the way narrows the water speeds up.

The volume passing each second is the **volume flow rate**, $Q = Av$. For a liquid, which can be neither squeezed nor piled up, it is the same all along a pipe: $A_1 v_1 = A_2 v_2$, the **continuity equation**.

In this lesson we find flow rates, speeds where pipes narrow, and the time a flow takes to fill a tank.`,
    `用拇指堵住水管口的一部分，水就喷得更快；宽阔缓慢的河流到了狭窄的峡谷，就变得湍急。两种情况下，每秒流过每个横截面的水量必须相同，所以通道变窄的地方水流就变快。

每秒流过的体积叫**体积流量**，$Q = Av$。液体既不能压缩也不会堆积，所以沿管子各处的流量都相同：$A_1 v_1 = A_2 v_2$，这就是**连续性方程**。

这节课求流量、管子变细处的流速，以及注满容器所需的时间。`,
  ),
  knowledgePoints: [flowRate, narrowerSpeed, timeToFill],
};

const narrowPressure: KnowledgePointDef = {
  id: "pressure-in-a-narrowing",
  title: t("Pressure where a pipe narrows", "管子变细处的压强"),
  explanation: t(
    `**Bernoulli's equation** is the conservation of energy for a flowing fluid. Along a streamline of a steady flow,

$$p + \\tfrac{1}{2}\\rho v^{2} + \\rho g h = \\text{constant}.$$

In a level pipe $h$ does not change, so where the fluid speeds up its pressure falls:

$$p_2 = p_1 - \\tfrac{1}{2}\\rho \\left(v_2^{2} - v_1^{2}\\right).$$

Water speeding up from $1\\ \\mathrm{m/s}$ to $4\\ \\mathrm{m/s}$ loses $\\frac{1}{2} \\times 1000 \\times (16 - 1) = 7500\\ \\mathrm{Pa}$ of pressure. The faster the flow, the lower the pressure, which surprises most people.

> **Watch out.** Square each speed before subtracting, not their difference, and keep the factor $\\frac{1}{2}$. Where the speed rises the pressure falls.`,
    `**伯努利方程**是流动流体的能量守恒。在稳定流动的同一流线上，

$$p + \\tfrac{1}{2}\\rho v^{2} + \\rho g h = \\text{常量}.$$

在水平管中 $h$ 不变，所以流体流速变大的地方，压强变小：

$$p_2 = p_1 - \\tfrac{1}{2}\\rho \\left(v_2^{2} - v_1^{2}\\right).$$

水的流速从 $1\\ \\mathrm{m/s}$ 增大到 $4\\ \\mathrm{m/s}$，压强减小 $\\frac{1}{2} \\times 1000 \\times (16 - 1) = 7500\\ \\mathrm{Pa}$。流速越大，压强越小，这让大多数人感到意外。

> **注意。** 先把每个速度平方再相减，而不是把速度之差平方；不要漏掉因数 $\\frac{1}{2}$。流速增大处压强减小。`,
  ),
  generate(rng) {
    const [p1k, [v1n, v2n]] = rng.cycle(
      pairs([150, 180, 200, 250, 300], [
        [1, 3],
        [1, 4],
        ["1.5", 5],
        [2, 6],
        [2, 5],
      ] as const),
    );
    const p1 = Q.of(p1k).mul(thousand);
    const v1 = Q.parse(String(v1n));
    const v2 = Q.parse(String(v2n));
    const drop = Q.of(500).mul(v2.pow(2).sub(v1.pow(2)));
    const p2 = p1.sub(drop);
    const kpa = (x: Q) => x.div(thousand);
    return quantityProblem({
      prompt: t(
        `Water flows through a level pipe at $${qty(v1, "m/s")}$ and a pressure of $${qty(Q.of(p1k), "kPa")}$. Where the pipe narrows, it flows at $${qty(v2, "m/s")}$. What is the pressure there, in kilopascals? The density of water is $1000\\ \\mathrm{kg/m^{3}}$.`,
        `水在水平管中以 $${qty(v1, "m/s")}$ 的速度流动，压强为 $${qty(Q.of(p1k), "kPa")}$。管子变细处流速为 $${qty(v2, "m/s")}$。那里的压强是多少千帕？水的密度为 $1000\\ \\mathrm{kg/m^{3}}$。`,
      ),
      answer: kpa(p2),
      unit: "kPa",
      mistakes: [
        { value: kpa(p1.add(drop)), why: t("Where the water speeds up, its pressure falls: subtract.", "水流变快的地方压强变小：要减。") },
        {
          value: kpa(p1.sub(drop.mul(Q.of(2)))),
          why: t(
            "The kinetic term is $\\frac{1}{2}\\rho v^{2}$: keep the $\\frac{1}{2}$.",
            "动能项是 $\\frac{1}{2}\\rho v^{2}$：不要漏掉 $\\frac{1}{2}$。",
          ),
        },
        {
          value: kpa(p1.sub(Q.of(500).mul(v2.sub(v1).pow(2)))),
          why: t(
            "Square each speed, then subtract: $v_2^{2} - v_1^{2}$, not $(v_2 - v_1)^{2}$.",
            "先平方再相减：$v_2^{2} - v_1^{2}$，而不是 $(v_2 - v_1)^{2}$。",
          ),
        },
      ],
      solution: t(
        `The pipe is level, so Bernoulli's equation gives $p_1 + \\frac{1}{2}\\rho v_1^{2} = p_2 + \\frac{1}{2}\\rho v_2^{2}$. The pressure falls by

$$\\tfrac{1}{2}\\rho \\left(v_2^{2} - v_1^{2}\\right) = \\tfrac{1}{2} \\times 1000 \\times \\left(${show(v2)}^{2} - ${show(v1)}^{2}\\right) = ${qty(drop, "Pa")},$$

so $p_2 = ${show(p1)} - ${show(drop)} = ${qty(p2, "Pa")} = ${qty(kpa(p2), "kPa")}$.

**Check.** $p + \\frac{1}{2}\\rho v^{2}$: $${show(p1)} + ${show(Q.of(500).mul(v1.pow(2)))} = ${show(p1.add(Q.of(500).mul(v1.pow(2))))}$ and $${show(p2)} + ${show(Q.of(500).mul(v2.pow(2)))} = ${show(p2.add(Q.of(500).mul(v2.pow(2))))}$: the same. ✓`,
        `管子水平，由伯努利方程 $p_1 + \\frac{1}{2}\\rho v_1^{2} = p_2 + \\frac{1}{2}\\rho v_2^{2}$。压强减小了

$$\\tfrac{1}{2}\\rho \\left(v_2^{2} - v_1^{2}\\right) = \\tfrac{1}{2} \\times 1000 \\times \\left(${show(v2)}^{2} - ${show(v1)}^{2}\\right) = ${qty(drop, "Pa")},$$

所以 $p_2 = ${show(p1)} - ${show(drop)} = ${qty(p2, "Pa")} = ${qty(kpa(p2), "kPa")}$。

**检验。** $p + \\frac{1}{2}\\rho v^{2}$：$${show(p1)} + ${show(Q.of(500).mul(v1.pow(2)))} = ${show(p1.add(Q.of(500).mul(v1.pow(2))))}$，$${show(p2)} + ${show(Q.of(500).mul(v2.pow(2)))} = ${show(p2.add(Q.of(500).mul(v2.pow(2))))}$：两者相同。✓`,
      ),
    });
  },
};

const efflux: KnowledgePointDef = {
  id: "speed-of-efflux",
  title: t("Speed of a jet from a tank: Torricelli's law", "小孔流出的速度：托里拆利定律"),
  explanation: t(
    `Water spurts from a small hole a depth $h$ below the surface of an open tank. At the surface and at the hole the pressure is atmospheric, and the surface sinks so slowly that its speed is nearly zero. Bernoulli's equation then gives $\\rho g h = \\frac{1}{2}\\rho v^{2}$, so

$$v = \\sqrt{2gh},$$

**Torricelli's law**: the jet is as fast as a body that falls freely through the height $h$. A hole $1.25\\ \\mathrm{m}$ below the surface gives $v = \\sqrt{2 \\times 9.8 \\times 1.25} \\approx 4.95\\ \\mathrm{m/s}$.

> **Watch out.** Measure $h$ from the **surface** of the water down to the hole, not from the bottom of the tank, and take the square root.`,
    `敞口水箱中，水从液面下深 $h$ 处的小孔喷出。液面和小孔处的压强都是大气压，液面下降得很慢，速度几乎为零。由伯努利方程得 $\\rho g h = \\frac{1}{2}\\rho v^{2}$，所以

$$v = \\sqrt{2gh},$$

这就是**托里拆利定律**：水流的速度与物体从高 $h$ 处自由下落的速度相同。小孔在液面下 $1.25\\ \\mathrm{m}$，$v = \\sqrt{2 \\times 9.8 \\times 1.25} \\approx 4.95\\ \\mathrm{m/s}$。

> **注意。** $h$ 是从水**面**向下量到小孔的深度，而不是从箱底量起；还要开平方。`,
  ),
  generate(rng) {
    const [hs, below] = rng.cycle(pairs(["0.2", "0.45", "0.8", "1.25", "1.8", "2.45"], ["0.1", "0.2", "0.3"]));
    const h = Q.parse(hs);
    const fromBottom = Q.parse(below);
    const depth = h.add(fromBottom);
    const v = decimal(Math.sqrt(2 * 9.8 * h.toNumber()));
    return quantityProblem({
      prompt: t(
        `An open tank holds water $${qty(depth, "m")}$ deep. Water spurts from a small hole in its side, $${qty(fromBottom, "m")}$ above the bottom. Taking $g = ${qty(g, "m/s^2")}$, how fast does the water leave the hole?`,
        `敞口水箱中水深 $${qty(depth, "m")}$，水从箱壁上离箱底 $${qty(fromBottom, "m")}$ 的小孔喷出。取 $g = ${qty(g, "m/s^2")}$，水从小孔喷出的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: decimal(Math.sqrt(2 * 9.8 * depth.toNumber())),
          why: t(
            "Measure $h$ from the surface down to the hole, not the whole depth of the water.",
            "$h$ 是从水面向下到小孔的深度，而不是整个水深。",
          ),
        },
        { value: Q.of(2).mul(g).mul(h), why: t("This is $v^{2}$: take its square root.", "这是 $v^{2}$：还要开平方。") },
        {
          value: decimal(Math.sqrt(9.8 * h.toNumber())),
          why: t(
            "$\\rho g h = \\frac{1}{2}\\rho v^{2}$ gives $v = \\sqrt{2gh}$, with the factor $2$.",
            "$\\rho g h = \\frac{1}{2}\\rho v^{2}$ 得 $v = \\sqrt{2gh}$，有因数 $2$。",
          ),
        },
      ],
      solution: t(
        `The hole is $h = ${show(depth)} - ${show(fromBottom)} = ${qty(h, "m")}$ below the surface. Both the surface and the jet are at atmospheric pressure, and the surface is nearly still, so Bernoulli's equation gives $\\rho g h = \\frac{1}{2}\\rho v^{2}$:

$$v = \\sqrt{2gh} = \\sqrt{2 \\times ${show(g)} \\times ${show(h)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** A stone dropped through $${show(h)}\\ \\mathrm{m}$ reaches $\\sqrt{2gh}$, the same speed: the water loses as much potential energy per kilogram as it gains kinetic energy. ✓`,
        `小孔在水面下 $h = ${show(depth)} - ${show(fromBottom)} = ${qty(h, "m")}$ 处。水面和喷出的水流处都是大气压，水面几乎静止，由伯努利方程得 $\\rho g h = \\frac{1}{2}\\rho v^{2}$：

$$v = \\sqrt{2gh} = \\sqrt{2 \\times ${show(g)} \\times ${show(h)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 石块从 $${show(h)}\\ \\mathrm{m}$ 高处自由下落，速度也是 $\\sqrt{2gh}$：每千克水减少的势能等于它增加的动能。✓`,
      ),
    });
  },
};

const wingLift: KnowledgePointDef = {
  id: "lift-on-a-wing",
  title: t("Lift on a wing", "机翼的升力"),
  explanation: t(
    `Air flows faster over the curved top of a wing than under its flat bottom. By Bernoulli's equation the pressure above is then lower than below, by

$$\\Delta p = \\tfrac{1}{2}\\rho_{\\text{air}} \\left(v_{\\text{top}}^{2} - v_{\\text{bottom}}^{2}\\right),$$

and this difference, acting over the area $A$ of the wing, pushes it up with the **lift**

$$F = \\Delta p \\, A.$$

Air, of density $1.2\\ \\mathrm{kg/m^{3}}$, at $80\\ \\mathrm{m/s}$ above and $70\\ \\mathrm{m/s}$ below a wing of $20\\ \\mathrm{m^{2}}$ gives $\\Delta p = 0.6 \\times (6400 - 4900) = 900\\ \\mathrm{Pa}$ and a lift of $18\\,000\\ \\mathrm{N}$.

> **Watch out.** The pressure difference is a pressure in pascals; multiply by the area of the wing for the force in newtons.`,
    `空气流过机翼弯曲的上表面比流过平直的下表面更快。由伯努利方程，上方的压强因此比下方小，差为

$$\\Delta p = \\tfrac{1}{2}\\rho_{\\text{空气}} \\left(v_{\\text{上}}^{2} - v_{\\text{下}}^{2}\\right),$$

这个压强差作用在面积为 $A$ 的机翼上，产生向上的**升力**

$$F = \\Delta p \\, A.$$

空气密度为 $1.2\\ \\mathrm{kg/m^{3}}$，在 $20\\ \\mathrm{m^{2}}$ 的机翼上方以 $80\\ \\mathrm{m/s}$、下方以 $70\\ \\mathrm{m/s}$ 流过，$\\Delta p = 0.6 \\times (6400 - 4900) = 900\\ \\mathrm{Pa}$，升力为 $18\\,000\\ \\mathrm{N}$。

> **注意。** 压强差的单位是帕；乘以机翼面积才得到以牛为单位的力。`,
  ),
  generate(rng) {
    const [[top, bottom], a] = rng.cycle(
      pairs(
        [
          [60, 50],
          [70, 60],
          [80, 70],
          [90, 80],
          [100, 90],
        ] as const,
        [10, 15, 20, 25, 30],
      ),
    );
    const vt = Q.of(top);
    const vb = Q.of(bottom);
    const A = Q.of(a);
    const half = Q.parse("0.6");
    const dp = half.mul(vt.pow(2).sub(vb.pow(2)));
    const F = dp.mul(A);
    return quantityProblem({
      prompt: t(
        `Air of density $1.2\\ \\mathrm{kg/m^{3}}$ flows over the top of a wing at $${qty(vt, "m/s")}$ and under it at $${qty(vb, "m/s")}$. The wing has an area of $${qty(A, "m^2")}$. What is the lift on the wing?`,
        `密度为 $1.2\\ \\mathrm{kg/m^{3}}$ 的空气以 $${qty(vt, "m/s")}$ 的速度流过机翼上表面，以 $${qty(vb, "m/s")}$ 流过下表面。机翼面积为 $${qty(A, "m^2")}$。机翼受到的升力是多少？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: dp,
          unit: "Pa",
          why: t("This is the pressure difference. Multiply by the wing's area for the force.", "这是压强差。乘以机翼面积才是力。"),
        },
        {
          value: half.mul(vt.sub(vb).pow(2)).mul(A),
          why: t(
            "Square each speed, then subtract: $v_{\\text{top}}^{2} - v_{\\text{bottom}}^{2}$.",
            "先平方再相减：$v_{\\text{上}}^{2} - v_{\\text{下}}^{2}$。",
          ),
        },
        {
          value: F.mul(Q.of(2)),
          why: t(
            "Keep the factor $\\frac{1}{2}$ of $\\frac{1}{2}\\rho v^{2}$.",
            "不要漏掉 $\\frac{1}{2}\\rho v^{2}$ 中的 $\\frac{1}{2}$。",
          ),
        },
      ],
      solution: t(
        `By Bernoulli's equation the pressure under the wing exceeds that above by

$$\\Delta p = \\tfrac{1}{2}\\rho \\left(v_{\\text{top}}^{2} - v_{\\text{bottom}}^{2}\\right) = \\tfrac{1}{2} \\times 1.2 \\times \\left(${show(vt)}^{2} - ${show(vb)}^{2}\\right) = ${qty(dp, "Pa")}.$$

Acting over the wing, it gives a lift of $F = \\Delta p\\, A = ${show(dp)} \\times ${show(A)} = ${qty(F, "N")}$.

**Check.** As a difference of squares, $v_{\\text{top}}^{2} - v_{\\text{bottom}}^{2} = (${show(vt)} + ${show(vb)})(${show(vt)} - ${show(vb)}) = ${show(vt.add(vb).mul(vt.sub(vb)))}$, and $0.6 \\times ${show(vt.add(vb).mul(vt.sub(vb)))} \\times ${show(A)} = ${show(F)}\\ \\mathrm{N}$. ✓`,
        `由伯努利方程，机翼下方的压强比上方大

$$\\Delta p = \\tfrac{1}{2}\\rho \\left(v_{\\text{上}}^{2} - v_{\\text{下}}^{2}\\right) = \\tfrac{1}{2} \\times 1.2 \\times \\left(${show(vt)}^{2} - ${show(vb)}^{2}\\right) = ${qty(dp, "Pa")}.$$

它作用在整个机翼上，产生的升力为 $F = \\Delta p\\, A = ${show(dp)} \\times ${show(A)} = ${qty(F, "N")}$。

**检验。** 用平方差公式，$v_{\\text{上}}^{2} - v_{\\text{下}}^{2} = (${show(vt)} + ${show(vb)})(${show(vt)} - ${show(vb)}) = ${show(vt.add(vb).mul(vt.sub(vb)))}$，$0.6 \\times ${show(vt.add(vb).mul(vt.sub(vb)))} \\times ${show(A)} = ${show(F)}\\ \\mathrm{N}$。✓`,
      ),
    });
  },
};

/** bernoullisEquation teaches Bernoulli's equation: pressure in a narrowing, Torricelli's law and the lift of a wing. */
export const bernoullisEquation: TopicDef = {
  id: "bernoullis-equation",
  title: t("Bernoulli's Equation", "伯努利方程"),
  summary: t(
    "Use Bernoulli's equation to find the pressure where a pipe narrows, the speed of a jet from a tank, and the lift on a wing.",
    "用伯努利方程求管子变细处的压强、水箱小孔流出的速度，以及机翼的升力。",
  ),
  strand: "mechanics",
  prerequisites: ["continuity-equation", "pressure-in-a-liquid", "conservation-of-mechanical-energy"],
  encompasses: [{ topic: "continuity-equation", weight: 0.2 }],
  intro: t(
    `Blow between two sheets of paper hanging side by side and they swing together, not apart. A shower curtain creeps inwards when the shower runs; an aircraft of many tonnes is held up by air rushing past its wings. All come from one surprising fact: **where a fluid flows faster, its pressure is lower**.

Daniel Bernoulli found it by applying the conservation of energy to a moving fluid. Per unit volume, pressure, kinetic energy and potential energy add to the same total all along a steady flow:

$$p + \\tfrac{1}{2}\\rho v^{2} + \\rho g h = \\text{constant}.$$

In this lesson we use Bernoulli's equation to find pressures in narrowing pipes, the speed of a jet from a tank, and the lift on a wing.`,
    `向并排垂下的两张纸中间吹气，它们会靠拢而不是分开；打开淋浴时，浴帘会向里飘；几十吨重的飞机被掠过机翼的气流托在空中。这些都来自一个令人意外的事实：**流体流速越大的地方，压强越小**。

丹尼尔·伯努利把能量守恒用于流动的流体，发现了这一规律。在稳定流动中，单位体积流体的压强、动能和势能之和处处相同：

$$p + \\tfrac{1}{2}\\rho v^{2} + \\rho g h = \\text{常量}.$$

这节课用伯努利方程求变细的管子中的压强、从水箱中射出的水流的速度和机翼受到的升力。`,
  ),
  knowledgePoints: [narrowPressure, efflux, wingLift],
};

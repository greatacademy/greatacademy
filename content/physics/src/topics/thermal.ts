import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { choiceProblem, graph, mercuryTube, pistonCylinder, qty as plainQty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string): Q => toQ(String(x));
/** num reads a floating-point result, such as a cube root, as an exact Q to eight significant figures. */
const num = (x: number): Q => toQ(x.toPrecision(8));
/** qty writes a quantity in LaTeX as plainQty does, but pressures from 10⁴ to 10⁶ Pa in units of 10⁵ Pa, as textbooks write them. */
const qty = (v: Q, unit: string, digits?: number): string =>
  unit === "Pa" && v.cmp(n("1e4")) >= 0 && v.cmp(n("1e6")) < 0
    ? `${show(v.div(n("1e5")), digits)} \\times 10^5\\ \\mathrm{Pa}`
    : plainQty(v, unit, digits);

/** bank makes a knowledge point that asks the situations of a bank. */
const bank = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

/** bankWithFigure makes a knowledge point that asks the situations of a bank beside one figure. */
const bankWithFigure = (
  id: string,
  title: Text,
  explanation: Text,
  items: readonly Situation[],
  check: Text,
  figure: Figure,
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng): Problem => ({ ...fromBank(rng, items, check), figure }),
});

const NA = n("6.02e23");

// Molecular kinetic theory: Avogadro's number and the size of molecules

const substances = {
  water: { name: t("water", "水"), M: 18 },
  oxygen: { name: t("oxygen", "氧气"), M: 32 },
  nitrogen: { name: t("nitrogen", "氮气"), M: 28 },
  co2: { name: t("carbon dioxide", "二氧化碳"), M: 44 },
  helium: { name: t("helium", "氦气"), M: 4 },
  hydrogen: { name: t("hydrogen", "氢气"), M: 2 },
  iron: { name: t("iron", "铁"), M: 56 },
  copper: { name: t("copper", "铜"), M: 64 },
  aluminium: { name: t("aluminium", "铝"), M: 27 },
} as const;
type Substance = keyof typeof substances;

const avogadroCases: readonly { s: Substance; ask: "N" | "m0" | "n"; amount: string }[] = [
  { s: "water", ask: "N", amount: "36" },
  { s: "oxygen", ask: "m0", amount: "" },
  { s: "helium", ask: "n", amount: "3.01e24" },
  { s: "copper", ask: "N", amount: "128" },
  { s: "water", ask: "m0", amount: "" },
  { s: "nitrogen", ask: "N", amount: "14" },
  { s: "hydrogen", ask: "n", amount: "1.204e24" },
  { s: "co2", ask: "m0", amount: "" },
  { s: "iron", ask: "N", amount: "112" },
  { s: "aluminium", ask: "m0", amount: "" },
  { s: "oxygen", ask: "n", amount: "9.03e23" },
  { s: "helium", ask: "N", amount: "2" },
];

const avogadroKP: KnowledgePointDef = {
  id: "avogadro-number-calculations",
  title: t("Counting molecules with Avogadro's number", "用阿伏加德罗常数计算分子数"),
  explanation: t(
    `One **mole** of any substance contains $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$ particles, **Avogadro's number**. The **molar mass** $M$ is the mass of one mole: $18\\ \\mathrm{g/mol}$ for water.

- amount: $n = \\dfrac{m}{M}$; number of molecules: $N = nN_\\mathrm{A} = \\dfrac{m}{M}N_\\mathrm{A}$;
- mass of one molecule: $m_0 = \\dfrac{M}{N_\\mathrm{A}}$, in kilograms when $M$ is in $\\mathrm{kg/mol}$.

Avogadro's number is the bridge between the large world we measure (mass, volume) and the tiny world of molecules.

> **Watch out.** For $m_0$ in kilograms change $M$ to $\\mathrm{kg/mol}$ first: water is $0.018\\ \\mathrm{kg/mol}$.`,
    `1 **摩尔**任何物质所含的粒子数都是 $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$，叫**阿伏加德罗常数**。1 mol 物质的质量叫**摩尔质量** $M$，水是 $18\\ \\mathrm{g/mol}$。

- 物质的量：$n = \\dfrac{m}{M}$；分子数：$N = nN_\\mathrm{A} = \\dfrac{m}{M}N_\\mathrm{A}$；
- 一个分子的质量：$m_0 = \\dfrac{M}{N_\\mathrm{A}}$，$M$ 用 $\\mathrm{kg/mol}$ 时结果是千克。

阿伏加德罗常数是联系宏观量（质量、体积）和微观量的桥梁。

> **注意。** 求 $m_0$（单位 kg）时先把 $M$ 化成 $\\mathrm{kg/mol}$：水是 $0.018\\ \\mathrm{kg/mol}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(avogadroCases);
    const s = substances[c.s];
    const M = n(s.M);
    const nameEn = s.name.en;
    const nameZh = s.name["zh-CN"];
    if (c.ask === "N") {
      const m = n(c.amount);
      const N = m.div(M).mul(NA);
      return quantityProblem({
        prompt: t(
          `The molar mass of ${nameEn} is $${s.M}\\ \\mathrm{g/mol}$. How many molecules are there in $${c.amount}\\ \\mathrm{g}$ of ${nameEn}? Take $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.`,
          `${nameZh}的摩尔质量是 $${s.M}\\ \\mathrm{g/mol}$。$${c.amount}\\ \\mathrm{g}$ ${nameZh}中有多少个分子？取 $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。`,
        ),
        answer: N,
        unit: "",
        sigFigs: 3,
        mistakes: [
          { value: M.div(m).mul(NA), why: t("n = m/M: mass over molar mass.", "n = m/M，是质量除以摩尔质量。") },
          { value: m.div(M), why: t("That is the number of moles; multiply by N_A.", "那是物质的量，还要乘 N_A。") },
        ],
        solution: withCheck(
          t(
            `$n = \\dfrac{m}{M} = \\dfrac{${c.amount}}{${s.M}} = ${show(m.div(M))}\\ \\mathrm{mol}$, so $N = nN_\\mathrm{A} = ${show(m.div(M))} \\times 6.02 \\times 10^{23} = ${show(N, 3)}$.`,
            `$n = \\dfrac{m}{M} = \\dfrac{${c.amount}}{${s.M}} = ${show(m.div(M))}\\ \\mathrm{mol}$，所以 $N = nN_\\mathrm{A} = ${show(m.div(M))} \\times 6.02 \\times 10^{23} = ${show(N, 3)}$。`,
          ),
          t(
            `$N / N_\\mathrm{A}$ gives back $${show(m.div(M))}\\ \\mathrm{mol}$. ✓`,
            `$N / N_\\mathrm{A}$ 又得到 $${show(m.div(M))}\\ \\mathrm{mol}$。✓`,
          ),
        ),
      });
    }
    if (c.ask === "m0") {
      const Mkg = M.div(n(1000));
      const m0 = Mkg.div(NA);
      return quantityProblem({
        prompt: t(
          `The molar mass of ${nameEn} is $${s.M}\\ \\mathrm{g/mol}$. What is the mass of one molecule (or atom) of ${nameEn}? Take $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.`,
          `${nameZh}的摩尔质量是 $${s.M}\\ \\mathrm{g/mol}$。一个${nameZh}分子（或原子）的质量是多少？取 $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。`,
        ),
        answer: m0,
        unit: "kg",
        sigFigs: 3,
        mistakes: [
          { value: M.div(NA), why: t("Change g/mol to kg/mol first.", "先把 g/mol 化成 kg/mol。") },
          { value: NA.div(Mkg), why: t("m₀ = M/N_A: molar mass over Avogadro's number.", "m₀ = M/N_A，是摩尔质量除以阿伏加德罗常数。") },
        ],
        solution: withCheck(
          t(
            `$M = ${show(Mkg)}\\ \\mathrm{kg/mol}$, so $m_0 = \\dfrac{M}{N_\\mathrm{A}} = \\dfrac{${show(Mkg)}}{6.02 \\times 10^{23}} = ${qty(m0, "kg", 3)}$.`,
            `$M = ${show(Mkg)}\\ \\mathrm{kg/mol}$，所以 $m_0 = \\dfrac{M}{N_\\mathrm{A}} = \\dfrac{${show(Mkg)}}{6.02 \\times 10^{23}} = ${qty(m0, "kg", 3)}$。`,
          ),
          t(
            `$m_0 N_\\mathrm{A} \\approx ${show(Mkg)}\\ \\mathrm{kg}$, the mass of a mole. ✓`,
            `$m_0 N_\\mathrm{A} \\approx ${show(Mkg)}\\ \\mathrm{kg}$，正是 1 mol 的质量。✓`,
          ),
        ),
      });
    }
    const N = n(c.amount);
    const moles = N.div(NA);
    return quantityProblem({
      prompt: t(
        `A container holds $${show(N)}$ molecules of ${nameEn}. How many moles is that? Take $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.`,
        `容器中有 $${show(N)}$ 个${nameZh}分子。它的物质的量是多少？取 $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。`,
      ),
      answer: moles,
      unit: "mol",
      mistakes: [
        { value: moles.mul(M), why: t("That is the mass in grams; the amount is N/N_A.", "那是以克为单位的质量，物质的量是 N/N_A。") },
        { value: NA.div(N), why: t("n = N/N_A: divide the count by Avogadro's number.", "n = N/N_A，用分子数除以阿伏加德罗常数。") },
      ],
      solution: withCheck(
        t(
          `$n = \\dfrac{N}{N_\\mathrm{A}} = \\dfrac{${show(N)}}{6.02 \\times 10^{23}} = ${qty(moles, "mol")}$.`,
          `$n = \\dfrac{N}{N_\\mathrm{A}} = \\dfrac{${show(N)}}{6.02 \\times 10^{23}} = ${qty(moles, "mol")}$。`,
        ),
        t(`$${show(moles)} \\times 6.02 \\times 10^{23} = ${show(N)}$. ✓`, `$${show(moles)} \\times 6.02 \\times 10^{23} = ${show(N)}$。✓`),
      ),
    });
  },
};

const oilCases: readonly { ratio: number; drops: number; area: number }[] = [
  { ratio: 1000, drops: 100, area: 400 },
  { ratio: 500, drops: 50, area: 500 },
  { ratio: 2000, drops: 50, area: 200 },
  { ratio: 1000, drops: 80, area: 250 },
  { ratio: 600, drops: 100, area: 400 },
  { ratio: 1000, drops: 50, area: 500 },
  { ratio: 2500, drops: 40, area: 250 },
  { ratio: 500, drops: 100, area: 600 },
  { ratio: 2000, drops: 100, area: 125 },
  { ratio: 800, drops: 75, area: 300 },
  { ratio: 1000, drops: 40, area: 625 },
  { ratio: 400, drops: 100, area: 500 },
];

const oilFilmKP: KnowledgePointDef = {
  id: "oil-film-estimation",
  title: t("Estimating molecule size with an oil film", "用油膜法估测分子的大小"),
  explanation: t(
    `A drop of **oleic acid** spreads on water into a film **one molecule thick**. If the volume of oil $V$ and the area of the film $S$ are known, the diameter of a molecule is about

$$d = \\frac{V}{S}.$$

Pure oleic acid would spread too far, so it is first diluted in alcohol, say $1\\ \\mathrm{mL}$ of oil in $1000\\ \\mathrm{mL}$ of solution. Count how many drops make $1\\ \\mathrm{mL}$ of solution; the oil in one drop is

$$V = \\frac{1\\ \\mathrm{mL}}{\\text{drops per mL}} \\times \\frac{1}{1000}.$$

The area is found by counting the squares of a grid under the film (more than half a square counts as one). The result is of the order of $10^{-10}\\ \\mathrm{m}$.

> **Watch out.** Use the volume of **pure oil** in a drop, not the volume of the drop, and change $\\mathrm{mL}$ to $\\mathrm{m^3}$ ($10^{-6}$) and $\\mathrm{cm^2}$ to $\\mathrm{m^2}$ ($10^{-4}$).`,
    `**油酸**滴在水面上会散开成**单分子油膜**。知道油酸的体积 $V$ 和油膜面积 $S$，分子直径约为

$$d = \\frac{V}{S}。$$

纯油酸散开面积太大，所以先用酒精稀释，比如 1 mL 油酸配成 1000 mL 溶液。数出 1 mL 溶液有多少滴，一滴中纯油酸的体积是

$$V = \\frac{1\\ \\mathrm{mL}}{\\text{每毫升的滴数}} \\times \\frac{1}{1000}。$$

油膜面积通过数坐标纸上的方格得到（超过半格算一格，不足半格舍去）。结果的数量级是 $10^{-10}\\ \\mathrm{m}$。

> **注意。** 要用一滴中**纯油酸**的体积，而不是一滴溶液的体积；$\\mathrm{mL}$ 化成 $\\mathrm{m^3}$ 乘 $10^{-6}$，$\\mathrm{cm^2}$ 化成 $\\mathrm{m^2}$ 乘 $10^{-4}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(oilCases);
    const dropMl = n(1).div(n(c.drops));
    const oilMl = dropMl.div(n(c.ratio));
    const V = oilMl.mul(n("1e-6"));
    const S = n(c.area).mul(n("1e-4"));
    const d = V.div(S);
    return quantityProblem({
      prompt: t(
        `$1\\ \\mathrm{mL}$ of oleic acid is mixed with alcohol to make $${c.ratio}\\ \\mathrm{mL}$ of solution, and $1\\ \\mathrm{mL}$ of the solution makes ${c.drops} drops. One drop spreads on water into a film of area $${c.area}\\ \\mathrm{cm^2}$. Estimate the diameter of an oleic acid molecule.`,
        `1 mL 油酸加酒精配成 ${c.ratio} mL 溶液，1 mL 溶液有 ${c.drops} 滴。一滴溶液在水面上形成面积为 $${c.area}\\ \\mathrm{cm^2}$ 的油膜。估算油酸分子的直径。`,
      ),
      answer: d,
      unit: "m",
      sigFigs: 2,
      mistakes: [
        {
          value: dropMl.mul(n("1e-6")).div(S),
          why: t("Use only the pure oil in a drop: divide by the dilution too.", "只算一滴中的纯油酸，还要除以稀释倍数。"),
        },
        { value: V.div(n(c.area).mul(n("1e-2"))), why: t("1 cm² = 10⁻⁴ m², not 10⁻² m².", "1 cm² = 10⁻⁴ m²，不是 10⁻² m²。") },
      ],
      solution: withCheck(
        t(
          `Oil in one drop: $V = \\dfrac{1}{${c.drops}} \\times \\dfrac{1}{${c.ratio}}\\ \\mathrm{mL} = ${show(oilMl)}\\ \\mathrm{mL} = ${qty(V, "m^3")}$. Area $S = ${c.area}\\ \\mathrm{cm^2} = ${qty(S, "m^2")}$. So $d = \\dfrac{V}{S} = ${qty(d, "m", 2)}$.`,
          `一滴中纯油酸：$V = \\dfrac{1}{${c.drops}} \\times \\dfrac{1}{${c.ratio}}\\ \\mathrm{mL} = ${show(oilMl)}\\ \\mathrm{mL} = ${qty(V, "m^3")}$。面积 $S = ${c.area}\\ \\mathrm{cm^2} = ${qty(S, "m^2")}$。所以 $d = \\dfrac{V}{S} = ${qty(d, "m", 2)}$。`,
        ),
        t("The order of magnitude is 10⁻¹⁰ m, as molecules should be. ✓", "数量级是 10⁻¹⁰ m，与分子大小相符。✓"),
      ),
    });
  },
};

const sizeCases: readonly { s: Substance; ask: "V0" | "d" | "gas"; rho?: number; vm?: string }[] = [
  { s: "water", ask: "V0", rho: 1000 },
  { s: "copper", ask: "d", rho: 8900 },
  { s: "oxygen", ask: "gas", vm: "22.4" },
  { s: "iron", ask: "V0", rho: 7900 },
  { s: "water", ask: "d", rho: 1000 },
  { s: "nitrogen", ask: "gas", vm: "24.5" },
  { s: "aluminium", ask: "V0", rho: 2700 },
  { s: "iron", ask: "d", rho: 7900 },
  { s: "helium", ask: "gas", vm: "44.8" },
  { s: "copper", ask: "V0", rho: 8900 },
  { s: "aluminium", ask: "d", rho: 2700 },
  { s: "co2", ask: "gas", vm: "11.2" },
];

const sizeKP: KnowledgePointDef = {
  id: "molecule-size-from-molar-volume",
  title: t("The volume of a molecule and the spacing of gas molecules", "分子的体积和气体分子间距"),
  explanation: t(
    `In a **solid or liquid** the molecules are packed close together, so each takes up a share of the molar volume:

$$V_0 = \\frac{V_\\mathrm{mol}}{N_\\mathrm{A}} = \\frac{M}{\\rho N_\\mathrm{A}}.$$

Treating each molecule as a small **cube**, its size is $d = \\sqrt[3]{V_0}$.

In a **gas** the molecules are far apart, and $V_\\mathrm{mol}/N_\\mathrm{A}$ is the **space each molecule occupies**, not its own volume. The **average spacing** is $d = \\sqrt[3]{V_\\mathrm{mol}/N_\\mathrm{A}}$; at $0\\ ^\\circ\\mathrm{C}$ and standard pressure $V_\\mathrm{mol} = 22.4\\ \\mathrm{L/mol}$, and the spacing is about $3 \\times 10^{-9}\\ \\mathrm{m}$, ten times a molecule's size.

> **Watch out.** For a gas, $V_\\mathrm{mol}/N_\\mathrm{A}$ gives the spacing, never the size of a molecule.`,
    `**固体和液体**的分子紧密排列，每个分子平均占有的体积就是

$$V_0 = \\frac{V_\\mathrm{mol}}{N_\\mathrm{A}} = \\frac{M}{\\rho N_\\mathrm{A}}。$$

把分子看成小**立方体**，分子大小 $d = \\sqrt[3]{V_0}$。

**气体**分子间距很大，$V_\\mathrm{mol}/N_\\mathrm{A}$ 是每个分子**平均占有的空间**，不是分子本身的体积。**分子间的平均距离** $d = \\sqrt[3]{V_\\mathrm{mol}/N_\\mathrm{A}}$；在 $0\\ ^\\circ\\mathrm{C}$、标准大气压下 $V_\\mathrm{mol} = 22.4\\ \\mathrm{L/mol}$，间距约 $3 \\times 10^{-9}\\ \\mathrm{m}$，是分子大小的十倍左右。

> **注意。** 对气体，$V_\\mathrm{mol}/N_\\mathrm{A}$ 只能求分子间距，不能求分子大小。`,
  ),
  generate(rng) {
    const c = rng.cycle(sizeCases);
    const s = substances[c.s];
    const nameEn = s.name.en;
    const nameZh = s.name["zh-CN"];
    const Mkg = n(s.M).div(n(1000));
    const tail = t(
      "Take $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.",
      "取 $N_\\mathrm{A} = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。",
    );
    if (c.ask === "gas") {
      const Vm = n(c.vm ?? "22.4").mul(n("1e-3"));
      const share = Vm.div(NA);
      const d = num(Math.cbrt(share.toNumber()));
      return quantityProblem({
        prompt: t(
          `One mole of ${nameEn} occupies $${c.vm}\\ \\mathrm{L}$. Estimate the average distance between its molecules. ${tail.en}`,
          `1 mol ${nameZh}的体积是 $${c.vm}\\ \\mathrm{L}$。估算其分子间的平均距离。${tail["zh-CN"]}`,
        ),
        answer: d,
        unit: "m",
        sigFigs: 2,
        mistakes: [
          {
            value: share,
            unit: "m",
            why: t("That is the space per molecule, in m³; take its cube root.", "那是每个分子占的空间（m³），要开立方。"),
          },
          { value: num(Math.cbrt(share.toNumber() * 1000)), why: t("1 L = 10⁻³ m³.", "1 L = 10⁻³ m³。") },
        ],
        solution: withCheck(
          t(
            `Space per molecule $V_0 = \\dfrac{${show(Vm)}}{6.02 \\times 10^{23}} = ${qty(share, "m^3", 3)}$; spacing $d = \\sqrt[3]{V_0} = ${qty(d, "m", 2)}$.`,
            `每个分子占有的空间 $V_0 = \\dfrac{${show(Vm)}}{6.02 \\times 10^{23}} = ${qty(share, "m^3", 3)}$；间距 $d = \\sqrt[3]{V_0} = ${qty(d, "m", 2)}$。`,
          ),
          t("About 10⁻⁹ m, ten times the size of a molecule, as gases should be. ✓", "约 10⁻⁹ m，约为分子大小的十倍，与气体相符。✓"),
        ),
      });
    }
    const rho = n(c.rho ?? 1000);
    const V0 = Mkg.div(rho.mul(NA));
    const intro = t(
      `The molar mass of ${nameEn} is $${s.M}\\ \\mathrm{g/mol}$ and its density is $${qty(rho, "kg/m^3")}$.`,
      `${nameZh}的摩尔质量是 $${s.M}\\ \\mathrm{g/mol}$，密度是 $${qty(rho, "kg/m^3")}$。`,
    );
    if (c.ask === "V0")
      return quantityProblem({
        prompt: t(
          `${intro.en} Estimate the volume of one ${c.s === "water" ? "molecule" : "atom"}. ${tail.en}`,
          `${intro["zh-CN"]}估算一个${c.s === "water" ? "水分子" : `${nameZh}原子`}的体积。${tail["zh-CN"]}`,
        ),
        answer: V0,
        unit: "m^3",
        sigFigs: 2,
        mistakes: [
          { value: n(s.M).div(rho.mul(NA)), why: t("Change g/mol to kg/mol first.", "先把 g/mol 化成 kg/mol。") },
          { value: Mkg.div(rho), why: t("That is the molar volume; divide by N_A.", "那是摩尔体积，还要除以 N_A。") },
        ],
        solution: withCheck(
          t(
            `$V_0 = \\dfrac{M}{\\rho N_\\mathrm{A}} = \\dfrac{${show(Mkg)}}{${show(rho)} \\times 6.02 \\times 10^{23}} = ${qty(V0, "m^3", 2)}$.`,
            `$V_0 = \\dfrac{M}{\\rho N_\\mathrm{A}} = \\dfrac{${show(Mkg)}}{${show(rho)} \\times 6.02 \\times 10^{23}} = ${qty(V0, "m^3", 2)}$。`,
          ),
          t("Its cube root is a few times 10⁻¹⁰ m, the size of a molecule. ✓", "开立方约为几 × 10⁻¹⁰ m，正是分子的大小。✓"),
        ),
      });
    const d = num(Math.cbrt(V0.toNumber()));
    return quantityProblem({
      prompt: t(
        `${intro.en} Treating each ${c.s === "water" ? "molecule" : "atom"} as a small cube, estimate its size. ${tail.en}`,
        `${intro["zh-CN"]}把每个${c.s === "water" ? "水分子" : `${nameZh}原子`}看成小立方体，估算它的大小。${tail["zh-CN"]}`,
      ),
      answer: d,
      unit: "m",
      sigFigs: 2,
      mistakes: [{ value: V0, unit: "m", why: t("That is the volume; take its cube root.", "那是体积，要开立方。") }],
      solution: withCheck(
        t(
          `$V_0 = \\dfrac{M}{\\rho N_\\mathrm{A}} = ${qty(V0, "m^3", 3)}$, so $d = \\sqrt[3]{V_0} = ${qty(d, "m", 2)}$.`,
          `$V_0 = \\dfrac{M}{\\rho N_\\mathrm{A}} = ${qty(V0, "m^3", 3)}$，所以 $d = \\sqrt[3]{V_0} = ${qty(d, "m", 2)}$。`,
        ),
        t("About 10⁻¹⁰ m, the size of a molecule. ✓", "约 10⁻¹⁰ m，正是分子的大小。✓"),
      ),
    });
  },
};

/** molecularKineticTheory teaches moles and Avogadro's number, the oil film estimate and the size and spacing of molecules. */
export const molecularKineticTheory: TopicDef = {
  id: "molecular-kinetic-theory",
  title: t("Molecules and Avogadro's Number", "物体是由大量分子组成的"),
  summary: t(
    "Use Avogadro's number to count molecules and find the mass of one, estimate the size of a molecule with an oil film, and find the volume of a molecule and the spacing of gas molecules.",
    "用阿伏加德罗常数计算分子数和分子质量，用油膜法估测分子大小，求分子的体积和气体分子间距。",
  ),
  strand: "thermal",
  prerequisites: ["molecular-motion-middle"],
  encompasses: [],
  intro: t(
    `A glass of water holds about $10^{25}$ molecules, each about $10^{-10}\\ \\mathrm{m}$ across. Numbers like these are far beyond counting, yet we can find them.

The key is **Avogadro's number**, the number of particles in a mole. With it, a mass we can weigh turns into a number of molecules, and a volume we can measure into the size of one.

In this lesson we count molecules, estimate their size with a drop of oil on water, and see how much space gas molecules have around them.`,
    `一杯水中大约有 $10^{25}$ 个分子，每个分子的直径约 $10^{-10}\\ \\mathrm{m}$。这样的数字无法直接数出来，却可以算出来。

关键是**阿伏加德罗常数**：1 mol 物质所含的粒子数。用它可以由称得的质量算出分子个数，由量得的体积算出分子的大小。

这节课计算分子数，用水面上的油膜估测分子大小，并看看气体分子之间有多大的空隙。`,
  ),
  knowledgePoints: [avogadroKP, oilFilmKP, sizeKP],
};

// Brownian motion and the forces between molecules

const brownianBank: readonly Situation[] = [
  {
    q: t("What is Brownian motion?", "布朗运动是指什么？"),
    a: t("The random motion of tiny particles suspended in a liquid or gas", "悬浮在液体或气体中的微粒的无规则运动"),
    wrong: [
      {
        text: t("The random motion of liquid molecules themselves", "液体分子本身的无规则运动"),
        why: t("Molecules are far too small to see; we see the particles.", "分子太小看不见，看到的是微粒。"),
      },
      {
        text: t("The motion of particles carried by a current in the liquid", "微粒随液体流动的运动"),
        why: t("It goes on in perfectly still liquid.", "在静止的液体中也会发生。"),
      },
    ],
    reason: t(
      "**The random motion of tiny particles suspended in a liquid or gas**; it shows the random motion of the molecules hitting them.",
      "**悬浮在液体或气体中的微粒的无规则运动**，它反映了撞击微粒的分子的无规则运动。",
    ),
  },
  {
    q: t("What causes Brownian motion?", "布朗运动的原因是？"),
    a: t("Unbalanced impacts of the surrounding molecules on the particle", "周围分子对微粒撞击的不平衡"),
    wrong: [
      {
        text: t("Convection currents in the liquid", "液体中的对流"),
        why: t("Neighbouring particles move quite independently.", "相邻微粒的运动彼此无关。"),
      },
      {
        text: t("The particles are alive", "微粒是活的"),
        why: t("Dust and pollen fragments move the same way.", "炭粒、花粉碎屑同样运动。"),
      },
    ],
    reason: t(
      "At any instant more molecules strike one side than the other: **unbalanced impacts of the surrounding molecules on the particle**.",
      "某一时刻从各方向撞击微粒的分子数不同：**周围分子对微粒撞击的不平衡**。",
    ),
  },
  {
    q: t("How does Brownian motion change if the particles are made smaller?", "微粒越小，布朗运动怎样变化？"),
    a: t("It becomes more noticeable", "越明显"),
    wrong: [
      {
        text: t("It becomes less noticeable", "越不明显"),
        why: t("Fewer impacts balance less well on a small particle.", "微粒越小，撞击越不平衡。"),
      },
      { text: t("It does not change", "不变"), why: t("Size matters: large particles barely move.", "大小有影响：大颗粒几乎不动。") },
    ],
    reason: t(
      "A small particle has fewer impacts to average out and less inertia: **it becomes more noticeable**.",
      "小微粒受到的撞击越不平衡，惯性也越小：**越明显**。",
    ),
  },
  {
    q: t("How does Brownian motion change when the liquid is warmed?", "液体温度升高时，布朗运动怎样变化？"),
    a: t("It becomes more vigorous", "越剧烈"),
    wrong: [
      { text: t("It becomes gentler", "越缓和"), why: t("Faster molecules hit harder.", "分子运动越快，撞击越强。") },
      { text: t("It stops", "停止"), why: t("It never stops.", "布朗运动永不停息。") },
    ],
    reason: t("Molecules move faster when hotter: **it becomes more vigorous**.", "温度越高分子运动越剧烈：**越剧烈**。"),
  },
  {
    q: t(
      "A drawing joins a pollen particle's positions every 30 s with straight lines. The lines show...",
      "把每隔 30 s 记录的花粉微粒位置用直线连起来，这些折线表示……",
    ),
    a: t(
      "Neither the particle's path nor the molecules' motion, only where it was at those moments",
      "既不是微粒的轨迹也不是分子的运动，只是各时刻的位置",
    ),
    wrong: [
      {
        text: t("The actual path of the particle", "微粒的实际运动轨迹"),
        why: t("Between the marks it moves randomly too.", "两个时刻之间它也在无规则运动。"),
      },
      { text: t("The paths of the water molecules", "水分子的运动轨迹"), why: t("Molecules cannot be seen.", "分子看不见。") },
    ],
    reason: t(
      "**Neither the particle's path nor the molecules' motion, only where it was at those moments.**",
      "**既不是微粒的轨迹也不是分子的运动，只是各时刻的位置。**",
    ),
  },
  {
    q: t("Which of these is Brownian motion?", "下列属于布朗运动的是？"),
    a: t("Tiny smoke particles jiggling in still air under a microscope", "显微镜下看到静止空气中的烟尘微粒在无规则地运动"),
    wrong: [
      {
        text: t("Dust dancing in a sunbeam", "阳光中尘埃的飞舞"),
        why: t("Those motes are big and blown by air currents.", "那些尘埃较大，是被气流带动的。"),
      },
      { text: t("Ink spreading through water", "墨水在水中扩散"), why: t("That is diffusion of molecules.", "那是分子的扩散。") },
    ],
    reason: t("**Tiny smoke particles jiggling in still air under a microscope.**", "**显微镜下看到静止空气中的烟尘微粒在无规则地运动。**"),
  },
  {
    q: t("Does Brownian motion ever stop?", "布朗运动会停止吗？"),
    a: t("No, it goes on forever", "不会，永不停息"),
    wrong: [
      { text: t("Yes, once the liquid settles", "会，液体静止后就停止"), why: t("It goes on in still liquid.", "液体静止时也在进行。") },
      { text: t("Yes, at room temperature", "会，在常温下停止"), why: t("Molecules always move.", "分子总在运动。") },
    ],
    reason: t("Molecules never stop moving: **no, it goes on forever**.", "分子永不停息地运动：**不会，永不停息**。"),
  },
  {
    q: t("What does Brownian motion show?", "布朗运动说明了什么？"),
    a: t("That liquid or gas molecules move randomly and without stopping", "液体或气体分子在永不停息地做无规则运动"),
    wrong: [
      {
        text: t("That the particles are made of moving molecules", "微粒内部的分子在运动"),
        why: t("It shows the motion of the molecules around the particle.", "它反映的是微粒周围分子的运动。"),
      },
      { text: t("That molecules attract each other", "分子间存在引力"), why: t("It says nothing about forces.", "它与分子力无关。") },
    ],
    reason: t("**That liquid or gas molecules move randomly and without stopping.**", "**液体或气体分子在永不停息地做无规则运动。**"),
  },
  {
    q: t(
      "Which shows that molecules move without stopping, apart from Brownian motion?",
      "除布朗运动外，下列哪个现象也说明分子在不停地运动？",
    ),
    a: t("Diffusion", "扩散现象"),
    wrong: [
      { text: t("Water hard to compress", "水很难被压缩"), why: t("That shows repulsion.", "那说明分子间有斥力。") },
      { text: t("Two lead blocks sticking together", "两块铅压紧后粘在一起"), why: t("That shows attraction.", "那说明分子间有引力。") },
    ],
    reason: t("Molecules wander into one another: **diffusion**.", "分子彼此进入对方：**扩散现象**。"),
  },
  {
    q: t("Which particle would show the most noticeable Brownian motion?", "下列哪种情况布朗运动最明显？"),
    a: t("A very small particle in hot water", "热水中很小的微粒"),
    wrong: [
      {
        text: t("A large particle in cold water", "冷水中较大的微粒"),
        why: t("Both size and coldness make it weaker.", "颗粒大、温度低都使它减弱。"),
      },
      { text: t("A large particle in hot water", "热水中较大的微粒"), why: t("Large particles barely move.", "大颗粒几乎不动。") },
    ],
    reason: t(
      "Smaller and hotter, more vigorous: **a very small particle in hot water**.",
      "颗粒越小、温度越高越明显：**热水中很小的微粒**。",
    ),
  },
];

// The net force and the potential energy of two molecules against their separation, in units with r₀ = 1.
const forceCurve = (r: number) => 5 * (r ** -9 - r ** -5);
const energyCurve = (r: number) => 5 * (r ** -8 / 8 - r ** -4 / 4);
const curve = (f: (r: number) => number, from: number, to: number, top: number) => {
  const points: [number, number][] = [];
  for (let r = from; r <= to + 1e-9; r += 0.02) {
    const y = f(r);
    if (y <= top) points.push([Math.round(r * 1000) / 1000, Math.round(y * 1000) / 1000]);
  }
  return points;
};
const forceFigure = fig(
  graph({ xMax: 3, xStep: 0.25, yMin: -1.5, yMax: 3, yStep: 0.5, xName: "r", yName: "F", xLabelEvery: 100, yLabelEvery: 100 }, [
    { kind: "line", points: curve(forceCurve, 0.9, 3, 3), accent: true },
    { kind: "point", at: [1, 0], label: "r₀", dir: "sw" },
  ]),
  "The net force F between two molecules against their separation r: large and repulsive (above the axis) close in, zero at r₀, attractive (below the axis) beyond r₀, with a deepest point a little past r₀, then fading towards zero.",
  "两分子间的分子力 F 随距离 r 变化的图像：距离很小时为很大的斥力（在横轴上方），r₀ 处为零，大于 r₀ 时为引力（在横轴下方），引力在稍大于 r₀ 处最大，然后逐渐趋于零。",
);
const energyFigure = fig(
  graph({ xMax: 3, xStep: 0.25, yMin: -1, yMax: 3, yStep: 0.5, xName: "r", yName: "Eₚ", xLabelEvery: 100, yLabelEvery: 100 }, [
    { kind: "line", points: curve(energyCurve, 0.7, 3, 3), accent: true },
    { kind: "point", at: [1, energyCurve(1)], label: "r₀", dir: "s" },
  ]),
  "The potential energy Eₚ of two molecules against their separation r: very large close in, falling to a lowest, negative value at r₀, then rising towards zero far away.",
  "两分子的分子势能 Eₚ 随距离 r 变化的图像：距离很小时很大，减小到 r₀ 处的最小值（为负），然后增大并趋于零。",
);

const forceBank: readonly Situation[] = [
  {
    q: t("In the graph, what is the net force between the molecules at separation r₀?", "如图，两分子相距 r₀ 时分子力为多少？"),
    a: t("Zero: attraction and repulsion balance", "零，引力与斥力平衡"),
    wrong: [
      {
        text: t("Both attraction and repulsion are zero", "引力和斥力都为零"),
        why: t("Both act; they are equal.", "两种力都存在，只是大小相等。"),
      },
      { text: t("It is the largest attraction", "引力最大"), why: t("The largest attraction is further out.", "最大引力在更远处。") },
    ],
    reason: t(
      "**Zero: attraction and repulsion balance**; r₀ is the equilibrium separation, about 10⁻¹⁰ m.",
      "**零，引力与斥力平衡**；r₀ 叫平衡距离，约 10⁻¹⁰ m。",
    ),
  },
  {
    q: t("When two molecules are closer than r₀, the net force between them is...", "两分子间距离小于 r₀ 时，分子力表现为……"),
    a: t("Repulsive", "斥力"),
    wrong: [
      { text: t("Attractive", "引力"), why: t("Inside r₀ repulsion wins.", "小于 r₀ 时斥力占优。") },
      { text: t("Zero", "零"), why: t("Only at r₀ is it zero.", "只有在 r₀ 处为零。") },
    ],
    reason: t(
      "Repulsion grows faster as they approach: **repulsive**; that is why solids and liquids resist compression.",
      "靠近时斥力增大得更快：**斥力**；这正是固体、液体难压缩的原因。",
    ),
  },
  {
    q: t("When two molecules are a little further apart than r₀, the net force is...", "两分子间距离稍大于 r₀ 时，分子力表现为……"),
    a: t("Attractive", "引力"),
    wrong: [
      { text: t("Repulsive", "斥力"), why: t("Beyond r₀ attraction wins.", "大于 r₀ 时引力占优。") },
      { text: t("Zero", "零"), why: t("Only at r₀ is it zero.", "只有在 r₀ 处为零。") },
    ],
    reason: t(
      "Beyond r₀ the curve is below the axis: **attractive**; that is why a stretched solid pulls back.",
      "大于 r₀ 时图线在横轴下方：**引力**；所以拉伸固体时它会被拉回。",
    ),
  },
  {
    q: t(
      "As the separation grows from r₀ to far away, how does the size of the net force change?",
      "分子间距离从 r₀ 增大到很远，分子力大小怎样变化？",
    ),
    a: t("It first increases, then decreases", "先增大后减小"),
    wrong: [
      { text: t("It keeps increasing", "一直增大"), why: t("It fades to nothing far away.", "距离很远时趋于零。") },
      { text: t("It keeps decreasing", "一直减小"), why: t("It is zero at r₀, so it first grows.", "在 r₀ 处为零，所以先增大。") },
    ],
    reason: t(
      "From zero at r₀ to a largest attraction, then fading: **it first increases, then decreases**.",
      "从 r₀ 处的零增大到最大引力，再逐渐减小：**先增大后减小**。",
    ),
  },
  {
    q: t("As the separation shrinks, how do the attraction and the repulsion each change?", "分子间距离减小时，引力和斥力各怎样变化？"),
    a: t("Both increase, the repulsion faster", "都增大，斥力增大得更快"),
    wrong: [
      {
        text: t("Attraction decreases, repulsion increases", "引力减小，斥力增大"),
        why: t("Both grow as molecules approach.", "靠近时两种力都增大。"),
      },
      { text: t("Both increase equally", "都增大且增大得一样快"), why: t("Then they would always balance.", "那样它们就总是平衡了。") },
    ],
    reason: t(
      "**Both increase, the repulsion faster**, which is why repulsion wins inside r₀.",
      "**都增大，斥力增大得更快**，所以小于 r₀ 时斥力占优。",
    ),
  },
  {
    q: t("Beyond about 10 r₀ the force between molecules is...", "分子间距离大于约 10r₀ 时，分子力……"),
    a: t("Negligible", "可以忽略"),
    wrong: [
      { text: t("Strongly attractive", "是很强的引力"), why: t("It fades to almost nothing.", "它几乎为零。") },
      { text: t("Strongly repulsive", "是很强的斥力"), why: t("Repulsion matters only close in.", "斥力只在很近时才明显。") },
    ],
    reason: t(
      "**Negligible**: that is why gas molecules, far apart, hardly act on each other.",
      "**可以忽略**：所以间距很大的气体分子之间几乎没有相互作用。",
    ),
  },
  {
    q: t("Why is it hard to compress a liquid?", "液体为什么很难被压缩？"),
    a: t("Its molecules are near r₀, and pushing them closer meets repulsion", "分子间距接近 r₀，再靠近就表现为斥力"),
    wrong: [
      { text: t("Its molecules do not move", "分子不运动"), why: t("Molecules always move.", "分子总在运动。") },
      {
        text: t("There is no space between its molecules", "分子间没有空隙"),
        why: t("There are gaps, but repulsion resists closing them.", "有空隙，但斥力阻止它们靠得更近。"),
      },
    ],
    reason: t("**Its molecules are near r₀, and pushing them closer meets repulsion.**", "**分子间距接近 r₀，再靠近就表现为斥力。**"),
  },
  {
    q: t(
      "Two clean lead blocks pressed together stick and can hold a weight. This shows...",
      "两块表面干净的铅块压紧后能吊起重物，这说明……",
    ),
    a: t("Attraction between molecules", "分子间存在引力"),
    wrong: [
      { text: t("Air pressure alone", "仅仅是大气压的作用"), why: t("It works in a vacuum too.", "在真空中也能粘住。") },
      { text: t("Repulsion between molecules", "分子间存在斥力"), why: t("Repulsion would push them apart.", "斥力会把它们推开。") },
    ],
    reason: t(
      "Pressed within reach of each other's attraction: **attraction between molecules**.",
      "压紧后分子进入引力范围：**分子间存在引力**。",
    ),
  },
  {
    q: t("Why can't two pieces of a broken glass be pressed back together?", "为什么破碎的玻璃不能拼接在一起？"),
    a: t("Too few molecules come close enough for their attraction to act", "能靠近到引力范围内的分子太少"),
    wrong: [
      {
        text: t("Glass molecules repel each other", "玻璃分子间只有斥力"),
        why: t("There is attraction too, but the gap is too wide.", "也有引力，只是距离太远。"),
      },
      { text: t("Glass molecules do not move", "玻璃分子不运动"), why: t("Molecules always move.", "分子总在运动。") },
    ],
    reason: t(
      "The broken faces cannot be brought within about 10 r₀ except at a few points: **too few molecules come close enough for their attraction to act**.",
      "断面只有极少数地方能靠近到约 10r₀ 以内：**能靠近到引力范围内的分子太少**。",
    ),
  },
  {
    q: t("A wire is stretched a little. Between its molecules, attraction is...", "金属丝被稍微拉长时，分子间的引力和斥力……"),
    a: t("Greater than the repulsion", "引力大于斥力"),
    wrong: [
      { text: t("Less than the repulsion", "引力小于斥力"), why: t("That is the state when it is squeezed.", "那是被压缩时的情况。") },
      { text: t("Absent", "引力消失"), why: t("Both forces act at every separation.", "两种力总是同时存在。") },
    ],
    reason: t(
      "Separation beyond r₀: **greater than the repulsion**, so the wire pulls back.",
      "距离大于 r₀：**引力大于斥力**，所以金属丝有收缩的趋势。",
    ),
  },
];

const energyBank: readonly Situation[] = [
  {
    q: t("In the graph, where is the potential energy of the two molecules lowest?", "如图，两分子相距多远时分子势能最小？"),
    a: t("At r₀", "r₀ 处"),
    wrong: [
      { text: t("Infinitely far apart", "无穷远处"), why: t("There Eₚ is zero, higher than at r₀.", "那里 Eₚ 为零，比 r₀ 处大。") },
      { text: t("As close as possible", "距离最小时"), why: t("There it is very large.", "那里分子势能很大。") },
    ],
    reason: t("Where the force is zero the energy is lowest: **at r₀**.", "分子力为零处分子势能最小：**r₀ 处**。"),
  },
  {
    q: t(
      "Two molecules move apart from r₀ to a large distance. How does their potential energy change?",
      "两分子从 r₀ 处分开到很远，分子势能怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("They move against the attraction.", "它们克服引力做功。") },
      { text: t("It stays the same", "不变"), why: t("Work is done against the force.", "要克服分子力做功。") },
    ],
    reason: t("Moving apart against attraction, the force does negative work: **it increases**.", "分开时引力做负功：**增大**。"),
  },
  {
    q: t(
      "Two molecules are pushed from r₀ closer together. How does their potential energy change?",
      "两分子从 r₀ 处进一步靠近，分子势能怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("They move against the repulsion.", "它们克服斥力做功。") },
      { text: t("It stays the same", "不变"), why: t("The repulsion does negative work.", "斥力做负功。") },
    ],
    reason: t("Pushing against repulsion: **it increases**.", "靠近时斥力做负功：**增大**。"),
  },
  {
    q: t(
      "A molecule approaches another from far away until they are r₀ apart. The molecular force does...",
      "一个分子从远处靠近另一个分子直到相距 r₀，这个过程中分子力做……",
    ),
    a: t("Positive work, and the potential energy falls", "正功，分子势能减小"),
    wrong: [
      {
        text: t("Negative work, and the potential energy rises", "负功，分子势能增大"),
        why: t("Outside r₀ the force is attractive, along the motion.", "r₀ 外是引力，与运动方向相同。"),
      },
      { text: t("No work", "不做功"), why: t("The attraction acts along the motion.", "引力沿运动方向。") },
    ],
    reason: t(
      "The attraction pulls them together: **positive work, and the potential energy falls**.",
      "引力把它们拉近：**正功，分子势能减小**。",
    ),
  },
  {
    q: t("Taking Eₚ as zero far apart, what is the sign of the potential energy at r₀?", "取无穷远处分子势能为零，r₀ 处的分子势能是？"),
    a: t("Negative", "负值"),
    wrong: [
      { text: t("Zero", "零"), why: t("Zero is far away, not at r₀.", "零在无穷远处。") },
      { text: t("Positive", "正值"), why: t("It is below the zero far away.", "它比无穷远处还低。") },
    ],
    reason: t("The lowest point lies below zero: **negative**.", "最低点在零以下：**负值**。"),
  },
  {
    q: t("What does the potential energy of molecules depend on, at the large scale?", "从宏观上看，分子势能与什么有关？"),
    a: t("The volume of the body", "物体的体积"),
    wrong: [
      { text: t("The temperature only", "只与温度有关"), why: t("Temperature governs kinetic energy.", "温度决定的是分子动能。") },
      { text: t("The speed of the whole body", "物体整体运动的速度"), why: t("That is mechanical energy.", "那是机械能。") },
    ],
    reason: t(
      "Spacing sets Eₚ, and volume sets the spacing: **the volume of the body**.",
      "分子间距决定分子势能，体积决定分子间距：**物体的体积**。",
    ),
  },
  {
    q: t("When does the molecular potential energy of a body increase, as its volume grows?", "物体体积增大时，分子势能一定增大吗？"),
    a: t("Not necessarily: it depends on whether the molecules start inside or outside r₀", "不一定，要看分子间距原来小于还是大于 r₀"),
    wrong: [
      { text: t("Always", "一定增大"), why: t("Inside r₀ moving apart lowers Eₚ.", "小于 r₀ 时分开，分子势能减小。") },
      { text: t("Never", "一定减小"), why: t("Outside r₀ moving apart raises Eₚ.", "大于 r₀ 时分开，分子势能增大。") },
    ],
    reason: t(
      "The Eₚ–r curve falls then rises: **not necessarily: it depends on whether the molecules start inside or outside r₀**.",
      "Eₚ-r 图线先降后升：**不一定，要看分子间距原来小于还是大于 r₀**。",
    ),
  },
  {
    q: t("Water at 100 °C turns to steam at 100 °C. Its molecular potential energy...", "100 °C 的水变成 100 °C 的水蒸气，分子势能……"),
    a: t("Increases", "增大"),
    wrong: [
      { text: t("Decreases", "减小"), why: t("The molecules are pulled apart against attraction.", "分子克服引力被拉开。") },
      {
        text: t("Stays the same", "不变"),
        why: t("Temperature is fixed, but the spacing grows greatly.", "温度不变，但分子间距大大增加。"),
      },
    ],
    reason: t(
      "Same temperature, same kinetic energy; the heat absorbed goes into spreading the molecules: **increases**.",
      "温度不变，分子动能不变；吸收的热量用于增大分子间距：**增大**。",
    ),
  },
  {
    q: t("At r₀, which is true of the forces?", "相距 r₀ 时，下列说法正确的是？"),
    a: t("Attraction and repulsion are equal and both present", "引力和斥力同时存在且大小相等"),
    wrong: [
      { text: t("There is no force at all", "两种力都不存在"), why: t("Both act and cancel.", "两种力都存在，互相抵消。") },
      { text: t("Only attraction acts", "只有引力"), why: t("Both always act together.", "两种力总是同时存在。") },
    ],
    reason: t("**Attraction and repulsion are equal and both present.**", "**引力和斥力同时存在且大小相等。**"),
  },
  {
    q: t(
      "Two molecules start far apart and one moves towards the other, which is fixed. Where is its kinetic energy greatest?",
      "一个分子从远处向另一个固定分子运动，它的动能在哪里最大？",
    ),
    a: t("At r₀", "r₀ 处"),
    wrong: [
      { text: t("Far away", "远处"), why: t("Attraction speeds it up as it comes in.", "靠近过程中引力使它加速。") },
      { text: t("At the closest approach", "距离最小时"), why: t("Inside r₀ repulsion slows it.", "小于 r₀ 后斥力使它减速。") },
    ],
    reason: t(
      "Total energy is fixed, so kinetic energy is greatest where Eₚ is lowest: **at r₀**.",
      "总能量不变，分子势能最小处动能最大：**r₀ 处**。",
    ),
  },
];

/** brownianMotionAndForces teaches Brownian motion and the force and potential energy between molecules with their graphs. */
export const brownianMotionAndForces: TopicDef = {
  id: "brownian-motion-and-molecular-forces",
  title: t("Brownian Motion and Molecular Forces", "分子热运动和分子间的作用力"),
  summary: t(
    "Explain Brownian motion and what affects it, read the F–r graph of the force between molecules, and read the Eₚ–r graph of their potential energy.",
    "理解布朗运动及其影响因素，读懂分子力的 F-r 图像和分子势能的 Eₚ-r 图像。",
  ),
  strand: "thermal",
  prerequisites: ["molecular-kinetic-theory"],
  encompasses: [{ topic: "molecular-kinetic-theory", weight: 0.2 }],
  intro: t(
    `In 1827 the botanist Robert Brown watched tiny grains from pollen in water under a microscope. They jiggled endlessly, never settling, though nothing seemed to push them.

The push comes from water molecules, too small to see, striking the grains unevenly from every side. Molecules are always moving, and they also pull and push on each other: hard to squeeze together, hard to pull apart.

In this lesson we explain Brownian motion and read the graphs of the force and the potential energy between two molecules.`,
    `1827 年，植物学家布朗在显微镜下观察水中的花粉微粒，发现它们不停地做无规则运动，好像没有什么推动它们。

推动它们的是看不见的水分子，它们从各个方向不均匀地撞击微粒。分子在永不停息地运动，分子之间还有相互作用力：很难压缩，也很难拉开。

这节课解释布朗运动，并读懂两分子间的分子力和分子势能的图像。`,
  ),
  knowledgePoints: [
    bank(
      "brownian-motion",
      t("Brownian motion", "布朗运动"),
      t(
        `**Brownian motion** is the endless, random jiggling of tiny particles, such as fragments of pollen or smoke, suspended in a liquid or gas.

It is caused by the **unbalanced impacts** of the surrounding molecules. So it is more noticeable when:

- the particle is **smaller** (fewer impacts, less well balanced);
- the temperature is **higher** (faster molecules).

Brownian motion is not the motion of molecules themselves, but it **shows** that they move randomly and never stop. Together with diffusion it is the evidence for **thermal motion**.

> **Watch out.** A broken line joining a particle's positions at equal times is not its path; between the marks it wanders too.`,
        `悬浮在液体或气体中的微粒（如花粉碎屑、烟尘）永不停息的无规则运动叫**布朗运动**。

它是由周围分子对微粒**撞击的不平衡**引起的，所以：

- 微粒**越小**，撞击越不平衡，越明显；
- 温度**越高**，分子运动越快，越明显。

布朗运动不是分子本身的运动，但它**反映了**液体或气体分子在永不停息地做无规则运动。它和扩散现象都说明分子在做**热运动**。

> **注意。** 按相等时间间隔记录的位置连成的折线不是微粒的运动轨迹，两点之间它也在无规则运动。`,
      ),
      brownianBank,
      t("Brownian motion is of particles, caused by molecules hitting them unevenly.", "布朗运动是微粒的运动，由分子撞击的不平衡引起。"),
    ),
    bankWithFigure(
      "force-between-molecules",
      t("The force between molecules", "分子间的作用力"),
      t(
        `Molecules attract and repel each other at the same time; both forces grow as they come closer, the **repulsion faster**. The graph of the net force $F$ against separation $r$ shows:

- repulsion is drawn above the axis, attraction below it;
- at $r = r_0$ (about $10^{-10}\\ \\mathrm{m}$) they balance: net force **zero**;
- $r < r_0$: **repulsion** wins, which is why solids and liquids are hard to compress;
- $r > r_0$: **attraction** wins, which is why they resist being pulled apart; it first grows, then fades;
- $r > 10r_0$: the force is **negligible**, as between gas molecules.

> **Watch out.** At $r_0$ the net force is zero, but attraction and repulsion are both still there.`,
        `分子间同时存在引力和斥力，两者都随距离减小而增大，**斥力增大得更快**。分子力 $F$ 随距离 $r$ 变化的图像表明：

- 斥力画在横轴上方，引力画在横轴下方；
- $r = r_0$（约 $10^{-10}\\ \\mathrm{m}$）时两者平衡，分子力为**零**；
- $r < r_0$ 时**斥力**占优，所以固体、液体难以压缩；
- $r > r_0$ 时**引力**占优，所以固体、液体难以拉开；引力先增大后减小；
- $r > 10r_0$ 时分子力**可以忽略**，气体分子间就是这样。

> **注意。** $r_0$ 处分子力为零，但引力和斥力仍然同时存在。`,
      ),
      forceBank,
      t("Repulsion inside r₀, attraction outside it, nothing beyond 10 r₀.", "小于 r₀ 为斥力，大于 r₀ 为引力，大于 10r₀ 可忽略。"),
      forceFigure,
    ),
    bankWithFigure(
      "potential-energy-between-molecules",
      t("The potential energy of molecules", "分子势能"),
      t(
        `Because molecules exert forces on each other, they have **potential energy** that depends on their separation. Taking it as zero far apart:

- coming in from far away to $r_0$, attraction does positive work and $E_\\mathrm{p}$ **falls**;
- pushed closer than $r_0$, repulsion does negative work and $E_\\mathrm{p}$ **rises** steeply;
- so $E_\\mathrm{p}$ is **lowest, and negative, at $r_0$**.

At the large scale, molecular potential energy depends on the **volume** of a body.

> **Watch out.** A larger volume does not always mean larger $E_\\mathrm{p}$: it depends on which side of $r_0$ the molecules are.`,
        `分子间有相互作用力，所以分子具有由相对位置决定的**分子势能**。取无穷远处为零：

- 从远处靠近到 $r_0$，引力做正功，$E_\\mathrm{p}$ **减小**；
- 比 $r_0$ 更近时，斥力做负功，$E_\\mathrm{p}$ 急剧**增大**；
- 所以 **$r_0$ 处 $E_\\mathrm{p}$ 最小，且为负值**。

从宏观上看，分子势能与物体的**体积**有关。

> **注意。** 体积增大，分子势能不一定增大，要看分子间距在 $r_0$ 的哪一侧。`,
      ),
      energyBank,
      t("Eₚ is lowest at r₀; the force does positive work as Eₚ falls.", "r₀ 处分子势能最小；分子力做正功时分子势能减小。"),
      energyFigure,
    ),
  ],
};

// Temperature and internal energy at the molecular level

const kelvinCases: readonly { ask: "T" | "t" | "dT"; a: number; b?: number }[] = [
  { ask: "T", a: 27 },
  { ask: "t", a: 300 },
  { ask: "dT", a: 20, b: 50 },
  { ask: "T", a: -73 },
  { ask: "t", a: 77 },
  { ask: "dT", a: -10, b: 30 },
  { ask: "T", a: 100 },
  { ask: "t", a: 373 },
  { ask: "dT", a: 15, b: 85 },
  { ask: "T", a: 37 },
  { ask: "t", a: 250 },
  { ask: "T", a: -23 },
];

const kelvinKP: KnowledgePointDef = {
  id: "kelvin-and-celsius",
  title: t("Kelvin and Celsius temperatures", "热力学温度和摄氏温度"),
  explanation: t(
    `The **thermodynamic** (absolute) temperature $T$, in **kelvin** (K), starts from **absolute zero**, $-273.15\\ ^\\circ\\mathrm{C}$, the lowest temperature possible, which can be approached but never reached. Its degree is the same size as the Celsius degree:

$$T = t + 273.15\\ \\mathrm{K}.$$

So $27\\ ^\\circ\\mathrm{C}$ is $300.15\\ \\mathrm{K}$ (about $300\\ \\mathrm{K}$), and a **change** of $1\\ ^\\circ\\mathrm{C}$ is a change of $1\\ \\mathrm{K}$: $\\Delta T = \\Delta t$.

> **Watch out.** A temperature **difference** is the same number in K and in °C; do not add 273 to it.`,
    `**热力学温度** $T$ 的单位是**开尔文**（K），它以**绝对零度** $-273.15\\ ^\\circ\\mathrm{C}$ 为起点；绝对零度只能无限接近，不能达到。每 1 K 与 1 °C 大小相同：

$$T = t + 273.15\\ \\mathrm{K}。$$

所以 $27\\ ^\\circ\\mathrm{C}$ 是 $300.15\\ \\mathrm{K}$（约 $300\\ \\mathrm{K}$）；温度**变化** 1 °C 就是变化 1 K：$\\Delta T = \\Delta t$。

> **注意。** 温度**差**用 K 和 °C 表示数值相同，不要再加 273。`,
  ),
  generate(rng) {
    const c = rng.cycle(kelvinCases);
    const off = n("273.15");
    if (c.ask === "T") {
      const T = n(c.a).add(off);
      return quantityProblem({
        prompt: t(
          `What is $${c.a}\\ ^\\circ\\mathrm{C}$ as a thermodynamic temperature, in kelvin?`,
          `$${c.a}\\ ^\\circ\\mathrm{C}$ 对应的热力学温度是多少开尔文？`,
        ),
        answer: T,
        unit: "K",
        strict: true,
        mistakes: [{ value: n(c.a).sub(off), why: t("Add 273.15 to the Celsius temperature.", "摄氏温度要加上 273.15。") }],
        solution: withCheck(
          t(`$T = t + 273.15 = ${c.a} + 273.15 = ${qty(T, "K")}$.`, `$T = t + 273.15 = ${c.a} + 273.15 = ${qty(T, "K")}$。`),
          t(`$${show(T)} - 273.15 = ${c.a}$. ✓`, `$${show(T)} - 273.15 = ${c.a}$。✓`),
        ),
      });
    }
    if (c.ask === "t") {
      const tc = n(c.a).sub(off);
      return quantityProblem({
        prompt: t(`What is $${c.a}\\ \\mathrm{K}$ in degrees Celsius?`, `$${c.a}\\ \\mathrm{K}$ 是多少摄氏度？`),
        answer: tc,
        unit: "°C",
        strict: true,
        mistakes: [{ value: n(c.a).add(off), why: t("Subtract 273.15 from the kelvin temperature.", "热力学温度要减去 273.15。") }],
        solution: withCheck(
          t(`$t = T - 273.15 = ${c.a} - 273.15 = ${qty(tc, "°C")}$.`, `$t = T - 273.15 = ${c.a} - 273.15 = ${qty(tc, "°C")}$。`),
          t(`$${show(tc)} + 273.15 = ${c.a}$. ✓`, `$${show(tc)} + 273.15 = ${c.a}$。✓`),
        ),
      });
    }
    const b = c.b ?? 0;
    const d = n(b - c.a);
    return quantityProblem({
      prompt: t(
        `Water warms from $${c.a}\\ ^\\circ\\mathrm{C}$ to $${b}\\ ^\\circ\\mathrm{C}$. By how many kelvin does its thermodynamic temperature rise?`,
        `水从 $${c.a}\\ ^\\circ\\mathrm{C}$ 升高到 $${b}\\ ^\\circ\\mathrm{C}$，它的热力学温度升高了多少开尔文？`,
      ),
      answer: d,
      unit: "K",
      mistakes: [
        { value: d.add(off), why: t("A change is the same in K and °C; do not add 273.15.", "温度差用 K 和 °C 数值相同，不要加 273.15。") },
      ],
      solution: withCheck(
        t(`$\\Delta T = \\Delta t = ${b} - (${c.a}) = ${qty(d, "K")}$.`, `$\\Delta T = \\Delta t = ${b} - (${c.a}) = ${qty(d, "K")}$。`),
        t(
          `In kelvin: $${show(n(b).add(off))} - ${show(n(c.a).add(off))} = ${show(d)}$. ✓`,
          `用开尔文：$${show(n(b).add(off))} - ${show(n(c.a).add(off))} = ${show(d)}$。✓`,
        ),
      ),
    });
  },
};

const temperatureBank: readonly Situation[] = [
  {
    q: t("At the molecular level, temperature is a measure of...", "从微观上看，温度是什么的标志？"),
    a: t("The average kinetic energy of the molecules", "分子平均动能"),
    wrong: [
      {
        text: t("The kinetic energy of every molecule", "每个分子的动能"),
        why: t("Molecules have many different speeds.", "分子的速率各不相同。"),
      },
      {
        text: t("The internal energy of the body", "物体的内能"),
        why: t("Internal energy also depends on amount and volume.", "内能还与物质的量和体积有关。"),
      },
    ],
    reason: t("**The average kinetic energy of the molecules.**", "温度是**分子平均动能**的标志。"),
  },
  {
    q: t(
      "Hydrogen and oxygen are at the same temperature. How do the average kinetic energies of their molecules compare?",
      "温度相同的氢气和氧气，分子的平均动能哪个大？",
    ),
    a: t("They are equal", "相等"),
    wrong: [
      { text: t("Hydrogen's is larger", "氢气的大"), why: t("Its molecules are faster, but lighter.", "氢分子速率大，但质量小。") },
      { text: t("Oxygen's is larger", "氧气的大"), why: t("Its molecules are heavier, but slower.", "氧分子质量大，但速率小。") },
    ],
    reason: t("Same temperature, same average kinetic energy: **they are equal**.", "温度相同，分子平均动能相同：**相等**。"),
  },
  {
    q: t(
      "Hydrogen and oxygen are at the same temperature. Whose molecules have the larger average speed?",
      "温度相同的氢气和氧气，哪种分子的平均速率大？",
    ),
    a: t("Hydrogen's", "氢分子"),
    wrong: [
      {
        text: t("Oxygen's", "氧分子"),
        why: t("Heavier molecules move more slowly at equal kinetic energy.", "动能相同时质量大的速率小。"),
      },
      { text: t("They are equal", "相等"), why: t("Equal kinetic energy, not equal speed.", "相等的是平均动能，不是速率。") },
    ],
    reason: t("Equal ½mv², smaller m: **hydrogen's**.", "½mv² 相同，m 小的 v 大：**氢分子**。"),
  },
  {
    q: t("When a gas is heated, does every molecule speed up?", "气体温度升高时，每个分子的速率都增大吗？"),
    a: t("No, only the average rises; some may slow down", "不是，只是平均速率增大，个别分子可能变慢"),
    wrong: [
      {
        text: t("Yes, every one", "是，每个都增大"),
        why: t("Collisions keep changing each molecule's speed.", "碰撞不断改变每个分子的速率。"),
      },
      { text: t("No, none changes", "不，都不变"), why: t("The average certainly rises.", "平均速率一定增大。") },
    ],
    reason: t(
      "Temperature is a statistical idea: **no, only the average rises; some may slow down**.",
      "温度是统计概念：**不是，只是平均速率增大，个别分子可能变慢**。",
    ),
  },
  {
    q: t("Two bodies are in thermal equilibrium. What do they have in common?", "两个物体达到热平衡时，它们具有相同的？"),
    a: t("Temperature", "温度"),
    wrong: [
      {
        text: t("Internal energy", "内能"),
        why: t("A large and a small body can share a temperature but not internal energy.", "大物体和小物体温度相同，内能可以不同。"),
      },
      { text: t("Heat", "热量"), why: t("Heat is energy transferred, not something a body has.", "热量是传递的能量，不是物体具有的。") },
    ],
    reason: t("Heat stops flowing when temperatures are equal: **temperature**.", "温度相同时不再传热：**温度**。"),
  },
  {
    q: t(
      "A cup of hot water is carried fast across a room. Does the average kinetic energy of its molecules increase?",
      "把一杯热水快速端过房间，水分子的平均动能会增大吗？",
    ),
    a: t("No; the motion of the whole cup is not thermal motion", "不会，杯子整体的运动不是分子热运动"),
    wrong: [
      {
        text: t("Yes, because the water moves faster", "会，因为水运动得更快了"),
        why: t("That is mechanical kinetic energy of the whole.", "那是整体的机械动能。"),
      },
      {
        text: t("Yes, a little", "会，稍微增大"),
        why: t("Only temperature sets the average thermal kinetic energy.", "分子平均动能只由温度决定。"),
      },
    ],
    reason: t("**No; the motion of the whole cup is not thermal motion.**", "**不会，杯子整体的运动不是分子热运动。**"),
  },
  {
    q: t("Which statement about absolute zero is right?", "关于绝对零度，下列说法正确的是？"),
    a: t("It is −273.15 °C and can never be reached", "它是 −273.15 °C，不可能达到"),
    wrong: [
      { text: t("It is 0 °C", "它是 0 °C"), why: t("0 °C is 273.15 K.", "0 °C 是 273.15 K。") },
      { text: t("Modern laboratories have reached it", "现代实验室已经达到"), why: t("It can only be approached.", "只能无限接近。") },
    ],
    reason: t("**It is −273.15 °C and can never be reached.**", "**它是 −273.15 °C，不可能达到。**"),
  },
  {
    q: t("What does a thermometer actually measure when it reads the temperature of water?", "温度计测水温时，依据的是什么？"),
    a: t("Its own temperature, after reaching thermal equilibrium with the water", "温度计与水达到热平衡后自身的温度"),
    wrong: [
      { text: t("The heat in the water", "水中的热量"), why: t("Heat is not a property a body holds.", "热量不是物体具有的量。") },
      { text: t("The internal energy of the water", "水的内能"), why: t("It reads temperature only.", "它只测温度。") },
    ],
    reason: t("**Its own temperature, after reaching thermal equilibrium with the water.**", "**温度计与水达到热平衡后自身的温度。**"),
  },
  {
    q: t("Two gases have the same temperature. Which must also be the same?", "两种气体温度相同，下列一定相同的是？"),
    a: t("The average kinetic energy of their molecules", "分子平均动能"),
    wrong: [
      { text: t("Their internal energy", "内能"), why: t("That depends on the amount too.", "内能还与物质的量有关。") },
      {
        text: t("The average speed of their molecules", "分子平均速率"),
        why: t("Different masses, different speeds.", "分子质量不同，速率不同。"),
      },
    ],
    reason: t("**The average kinetic energy of their molecules.**", "**分子平均动能。**"),
  },
  {
    q: t("A temperature rises by 1 °C. By how much does it rise in kelvin?", "温度升高 1 °C，用热力学温度表示升高了多少？"),
    a: t("1 K", "1 K"),
    wrong: [
      { text: t("274.15 K", "274.15 K"), why: t("Changes are the same in both scales.", "温度变化在两种温标下数值相同。") },
      { text: t("273.15 K", "273.15 K"), why: t("That is the offset of the scales, not a change.", "那是两种温标的差值。") },
    ],
    reason: t("The degrees are the same size: **1 K**.", "1 K 与 1 °C 大小相等：**1 K**。"),
  },
];

const internalEnergyBank: readonly Situation[] = [
  {
    q: t("What is the internal energy of a body?", "物体的内能是指？"),
    a: t("The total kinetic and potential energy of all its molecules", "所有分子的动能和分子势能的总和"),
    wrong: [
      { text: t("The kinetic energy of the body as a whole", "物体整体的动能"), why: t("That is mechanical energy.", "那是机械能。") },
      {
        text: t("The average kinetic energy of its molecules", "分子的平均动能"),
        why: t("That is what temperature measures.", "那是温度的标志。"),
      },
    ],
    reason: t("**The total kinetic and potential energy of all its molecules.**", "**所有分子的动能和分子势能的总和。**"),
  },
  {
    q: t("At the large scale, what does the internal energy of a body depend on?", "从宏观上看，物体的内能与什么有关？"),
    a: t("Its temperature, volume and amount of substance", "温度、体积和物质的量"),
    wrong: [
      { text: t("Its temperature only", "只与温度有关"), why: t("Volume and amount matter too.", "还与体积和物质的量有关。") },
      { text: t("Its speed and height", "速度和高度"), why: t("Those set mechanical energy.", "那些决定机械能。") },
    ],
    reason: t(
      "Temperature sets kinetic energy per molecule, volume sets potential energy, amount sets the number: **its temperature, volume and amount of substance**.",
      "温度决定分子平均动能，体积决定分子势能，物质的量决定分子数：**温度、体积和物质的量**。",
    ),
  },
  {
    q: t("For an ideal gas, what does the internal energy depend on?", "一定质量的理想气体，内能由什么决定？"),
    a: t("Only its temperature", "只由温度决定"),
    wrong: [
      {
        text: t("Its pressure and volume", "压强和体积"),
        why: t("Ideal gas molecules have no potential energy.", "理想气体分子没有分子势能。"),
      },
      {
        text: t("Only its volume", "只由体积决定"),
        why: t("Without molecular forces, volume does not matter.", "没有分子力，体积不影响内能。"),
      },
    ],
    reason: t(
      "An ideal gas has no forces between molecules, so no potential energy: **only its temperature**.",
      "理想气体分子间无作用力，没有分子势能：**只由温度决定**。",
    ),
  },
  {
    q: t("1 kg of ice at 0 °C melts into 1 kg of water at 0 °C. Its internal energy...", "1 kg 0 °C 的冰熔化成 1 kg 0 °C 的水，内能……"),
    a: t("Increases", "增大"),
    wrong: [
      { text: t("Stays the same", "不变"), why: t("Temperature is the same, but heat was absorbed.", "温度不变，但吸收了热量。") },
      { text: t("Decreases", "减小"), why: t("Melting absorbs heat.", "熔化要吸热。") },
    ],
    reason: t("Same kinetic energy, more potential energy: **increases**.", "分子动能不变，分子势能增大：**增大**。"),
  },
  {
    q: t("Can a body at −20 °C have internal energy?", "−20 °C 的物体有内能吗？"),
    a: t("Yes, every body always has internal energy", "有，任何物体都有内能"),
    wrong: [
      { text: t("No, it is below zero", "没有，它低于零度"), why: t("Molecules still move.", "分子仍在运动。") },
      { text: t("Only if it is a gas", "只有气体才有"), why: t("All matter is made of moving molecules.", "所有物质都由运动的分子组成。") },
    ],
    reason: t(
      "Molecules never stop moving: **yes, every body always has internal energy**.",
      "分子永不停息地运动：**有，任何物体都有内能**。",
    ),
  },
  {
    q: t(
      "A thrown stone flies faster. What happens to its internal energy, if its temperature is unchanged?",
      "被抛出的石块速度增大，温度不变，它的内能……",
    ),
    a: t("It stays the same", "不变"),
    wrong: [
      { text: t("It increases", "增大"), why: t("Speed of the whole body is mechanical energy.", "整体的速度属于机械能。") },
      { text: t("It decreases", "减小"), why: t("Nothing inside it changed.", "内部没有变化。") },
    ],
    reason: t("Internal and mechanical energy are separate: **it stays the same**.", "内能与机械能无关：**不变**。"),
  },
  {
    q: t(
      "Which has more internal energy: 1 kg of water at 50 °C or 2 kg of water at 50 °C?",
      "1 kg 50 °C 的水和 2 kg 50 °C 的水，哪个内能大？",
    ),
    a: t("The 2 kg of water", "2 kg 的水"),
    wrong: [
      { text: t("The 1 kg of water", "1 kg 的水"), why: t("Fewer molecules, less in total.", "分子数少，总能量少。") },
      { text: t("They are equal", "相等"), why: t("Equal temperature, but twice the molecules.", "温度相同，但分子数是 2 倍。") },
    ],
    reason: t("Twice the molecules at the same temperature: **the 2 kg of water**.", "温度相同而分子数加倍：**2 kg 的水**。"),
  },
  {
    q: t("Two bodies at the same temperature touch. Does heat flow between them?", "两个温度相同的物体接触，它们之间会传热吗？"),
    a: t("No, even if their internal energies differ", "不会，即使内能不同"),
    wrong: [
      {
        text: t("Yes, from the one with more internal energy", "会，从内能大的传给内能小的"),
        why: t("Heat flows only from hotter to colder.", "热量只从高温物体传向低温物体。"),
      },
      { text: t("Yes, from the larger body", "会，从大物体传给小物体"), why: t("Size does not drive heat flow.", "大小不决定传热方向。") },
    ],
    reason: t(
      "Heat flows only where temperatures differ: **no, even if their internal energies differ**.",
      "只有温度不同才传热：**不会，即使内能不同**。",
    ),
  },
  {
    q: t(
      "A sealed gas is compressed while its temperature is kept constant. If it is an ideal gas, its internal energy...",
      "一定质量的理想气体在温度不变时被压缩，内能……",
    ),
    a: t("Stays the same", "不变"),
    wrong: [
      { text: t("Increases", "增大"), why: t("For an ideal gas only temperature matters.", "理想气体的内能只与温度有关。") },
      { text: t("Decreases", "减小"), why: t("Temperature is unchanged.", "温度不变。") },
    ],
    reason: t("Same temperature: **stays the same**.", "温度不变：**不变**。"),
  },
  {
    q: t("Which change raises the molecular kinetic energy of a body?", "下列哪种变化使物体的分子平均动能增大？"),
    a: t("Raising its temperature", "温度升高"),
    wrong: [
      { text: t("Lifting it higher", "把它举高"), why: t("That raises gravitational potential energy.", "那增加的是重力势能。") },
      { text: t("Melting it at its melting point", "在熔点熔化"), why: t("Temperature stays the same while melting.", "熔化时温度不变。") },
    ],
    reason: t("**Raising its temperature.**", "**温度升高。**"),
  },
];

/** temperatureAndInternalEnergy teaches the kelvin scale, temperature as average molecular kinetic energy, and internal energy. */
export const temperatureAndInternalEnergy: TopicDef = {
  id: "temperature-and-internal-energy",
  title: t("Temperature and Internal Energy", "温度和内能"),
  summary: t(
    "Convert between kelvin and Celsius, explain temperature as the average kinetic energy of molecules, and say what the internal energy of a body depends on.",
    "进行热力学温度与摄氏温度的换算，理解温度是分子平均动能的标志，知道内能与哪些因素有关。",
  ),
  strand: "thermal",
  prerequisites: ["brownian-motion-and-molecular-forces", "internal-energy-middle", "kinetic-energy"],
  encompasses: [],
  intro: t(
    `What is the difference between a hot cup of tea and a cold one? Not the tea, but how fast its molecules move.

Temperature turns out to be a measure of the **average kinetic energy** of molecules, and its natural zero is **absolute zero**, where that motion would be as small as it can be. Add up all the kinetic and potential energy of the molecules and you have a body's **internal energy**.

In this lesson we use the kelvin scale and see what temperature and internal energy mean at the level of molecules.`,
    `一杯热茶和一杯凉茶有什么不同？茶还是那杯茶，不同的是分子运动的快慢。

温度原来是分子**平均动能**的标志，它天然的零点是**绝对零度**。把所有分子的动能和分子势能加起来，就是物体的**内能**。

这节课使用热力学温标，并从分子的角度理解温度和内能。`,
  ),
  knowledgePoints: [
    kelvinKP,
    bank(
      "temperature-and-molecular-motion",
      t("Temperature and the motion of molecules", "温度与分子热运动"),
      t(
        `- **Temperature** is the mark of the **average kinetic energy** of the molecules: the higher the temperature, the larger the average kinetic energy.
- It is a **statistical** idea: it says nothing about any single molecule.
- At the same temperature all substances have the same average molecular kinetic energy, but lighter molecules move **faster** on average.
- Bodies in contact reach **thermal equilibrium** at a common temperature; a thermometer reads its own temperature after reaching equilibrium.

> **Watch out.** The motion of a body as a whole is not thermal motion: carrying hot water fast does not warm it.`,
        `- **温度**是分子**平均动能**的标志：温度越高，分子平均动能越大。
- 温度是**统计**概念，对单个分子没有意义。
- 温度相同时，不同物质的分子平均动能相同，但质量小的分子平均速率**大**。
- 相互接触的物体最终达到**热平衡**，温度相同；温度计读出的是它与被测物体达到热平衡后自身的温度。

> **注意。** 物体整体的运动不是分子热运动：快速端走热水不会让水变热。`,
      ),
      temperatureBank,
      t("Equal temperature, equal average molecular kinetic energy.", "温度相同，分子平均动能相同。"),
    ),
    bank(
      "internal-energy-of-matter",
      t("What internal energy depends on", "内能的决定因素"),
      t(
        `The **internal energy** of a body is the sum of the **kinetic energy** and the **potential energy** of all its molecules. It depends on:

- **temperature** (average kinetic energy),
- **volume** (molecular potential energy),
- **amount of substance** (number of molecules).

An **ideal gas** has no forces between molecules, so its internal energy depends on **temperature alone**. Every body always has internal energy; it has nothing to do with the mechanical energy of the body as a whole.

> **Watch out.** Melting at a fixed temperature raises internal energy: the potential energy grows.`,
        `物体中所有分子的**动能**和**分子势能**的总和叫物体的**内能**。它与以下因素有关：

- **温度**（分子平均动能），
- **体积**（分子势能），
- **物质的量**（分子数）。

**理想气体**分子间没有作用力，内能**只与温度有关**。任何物体在任何时候都有内能，它与物体整体的机械能无关。

> **注意。** 晶体在熔点熔化时温度不变，内能却增大：分子势能增大了。`,
      ),
      internalEnergyBank,
      t(
        "Internal energy = all molecular KE + PE; an ideal gas's depends on T only.",
        "内能 = 所有分子动能 + 分子势能；理想气体只与温度有关。",
      ),
    ),
  ],
};

// Gas pressure from molecules

const pressureBank: readonly Situation[] = [
  {
    q: t("At the molecular level, what causes the pressure of a gas on its container?", "从微观上看，气体对容器壁的压强是怎样产生的？"),
    a: t("Countless molecules continually striking the walls", "大量气体分子频繁地碰撞器壁"),
    wrong: [
      {
        text: t("The weight of the gas", "气体的重力"),
        why: t("A gas presses equally on the top and the sides.", "气体对容器顶部和侧壁也有压强。"),
      },
      {
        text: t("Repulsion between gas molecules", "气体分子间的斥力"),
        why: t("Gas molecules are far apart; their forces are negligible.", "气体分子间距大，分子力可忽略。"),
      },
    ],
    reason: t(
      "**Countless molecules continually striking the walls**, giving a steady average force.",
      "**大量气体分子频繁地碰撞器壁**，产生持续、均匀的压力。",
    ),
  },
  {
    q: t("At the molecular level, gas pressure depends on...", "从微观上看，气体压强取决于……"),
    a: t("The average kinetic energy of the molecules and how densely they are packed", "分子的平均动能和分子的数密度"),
    wrong: [
      {
        text: t("The size of the molecules only", "只取决于分子的大小"),
        why: t("Size hardly matters in a gas.", "在气体中分子大小几乎无关。"),
      },
      { text: t("The weight of the molecules only", "只取决于分子的重力"), why: t("Weight plays almost no part.", "重力几乎不起作用。") },
    ],
    reason: t(
      "Harder hits and more hits: **the average kinetic energy of the molecules and how densely they are packed**.",
      "撞得更猛、撞得更多：**分子的平均动能和分子的数密度**。",
    ),
  },
  {
    q: t(
      "In a sealed container in a spacecraft in orbit, is there still gas pressure?",
      "在轨道上运行的宇宙飞船中，密封容器里的气体还有压强吗？",
    ),
    a: t("Yes, the molecules still strike the walls", "有，分子仍在撞击器壁"),
    wrong: [
      {
        text: t("No, everything is weightless", "没有，一切都完全失重"),
        why: t("Gas pressure does not come from weight.", "气体压强不是由重力产生的。"),
      },
      {
        text: t("Only at the bottom of the container", "只有容器底部有"),
        why: t("There is no up or down, and molecules hit every wall.", "分子撞击所有器壁。"),
      },
    ],
    reason: t("**Yes, the molecules still strike the walls.**", "**有，分子仍在撞击器壁。**"),
  },
  {
    q: t(
      "A gas is squeezed into a smaller volume at constant temperature, and its pressure rises. Why, at the molecular level?",
      "温度不变时把气体压缩，压强增大。微观原因是？",
    ),
    a: t("More molecules strike each unit area of wall each second", "单位时间内撞击单位面积器壁的分子数增多"),
    wrong: [
      {
        text: t("Each molecule hits harder", "每个分子撞击得更猛"),
        why: t("Same temperature, same average kinetic energy.", "温度不变，分子平均动能不变。"),
      },
      {
        text: t("The molecules repel each other more", "分子间斥力增大"),
        why: t("Gas molecules are still far apart.", "气体分子间距仍然很大。"),
      },
    ],
    reason: t(
      "The number density rises: **more molecules strike each unit area of wall each second**.",
      "分子数密度增大：**单位时间内撞击单位面积器壁的分子数增多**。",
    ),
  },
  {
    q: t(
      "A sealed gas is heated at constant volume, and its pressure rises. Why, at the molecular level?",
      "体积不变时给气体加热，压强增大。微观原因是？",
    ),
    a: t("The molecules move faster, so they hit harder and more often", "分子平均动能增大，撞击更猛、更频繁"),
    wrong: [
      { text: t("There are more molecules", "分子数增多了"), why: t("The container is sealed.", "容器是密封的。") },
      { text: t("The molecules become larger", "分子变大了"), why: t("Molecules do not swell.", "分子本身不会变大。") },
    ],
    reason: t("**The molecules move faster, so they hit harder and more often.**", "**分子平均动能增大，撞击更猛、更频繁。**"),
  },
  {
    q: t(
      "A model of gas pressure pours steady streams of small beads onto a scale pan. What stands for the temperature?",
      "用小钢珠连续落到秤盘上模拟气体压强，钢珠下落的高度相当于？",
    ),
    a: t("The height from which the beads fall, which sets their speed", "钢珠下落的高度，它决定钢珠的速率"),
    wrong: [
      { text: t("The number of beads poured", "钢珠的数量"), why: t("That stands for the number density.", "那相当于分子数密度。") },
      { text: t("The size of the pan", "秤盘的大小"), why: t("That is the area of wall.", "那相当于器壁面积。") },
    ],
    reason: t(
      "Faster beads, like hotter molecules: **the height from which the beads fall, which sets their speed**.",
      "速率越大，相当于温度越高：**钢珠下落的高度，它决定钢珠的速率**。",
    ),
  },
  {
    q: t(
      "Which is the main difference between a gas and the atmosphere's pressure on the ground?",
      "关于大气压强和密闭气体的压强，下列说法正确的是？",
    ),
    a: t(
      "A sealed gas's pressure comes from molecular impacts; the atmosphere's on the ground also reflects the weight of the air above",
      "密闭气体压强来自分子撞击；地面大气压强也反映了上方空气的重力",
    ),
    wrong: [
      {
        text: t("Both come only from weight", "两者都只由重力产生"),
        why: t("A small sealed gas's weight is negligible.", "小容器中气体的重力可忽略。"),
      },
      { text: t("A sealed gas has no pressure", "密闭气体没有压强"), why: t("Its molecules strike the walls.", "分子撞击器壁产生压强。") },
    ],
    reason: t(
      "**A sealed gas's pressure comes from molecular impacts; the atmosphere's on the ground also reflects the weight of the air above.**",
      "**密闭气体压强来自分子撞击；地面大气压强也反映了上方空气的重力。**",
    ),
  },
  {
    q: t("In a sealed container, is the gas pressure the same on every wall?", "密闭容器中的气体对各个器壁的压强相同吗？"),
    a: t("Yes, the same everywhere", "相同，处处相等"),
    wrong: [
      {
        text: t("No, larger at the bottom", "不同，底部较大"),
        why: t("For a small container, weight is negligible.", "对小容器，气体重力可忽略。"),
      },
      {
        text: t("No, larger on the larger walls", "不同，面积大的器壁压强大"),
        why: t("The force is larger, not the pressure.", "压力大，但压强相同。"),
      },
    ],
    reason: t(
      "Molecules move equally in every direction: **yes, the same everywhere**.",
      "分子向各个方向运动的机会均等：**相同，处处相等**。",
    ),
  },
  {
    q: t(
      "Why can gas molecules be treated as moving freely in straight lines between collisions?",
      "为什么可以认为气体分子在两次碰撞之间做匀速直线运动？",
    ),
    a: t("They are far apart, so forces between them are negligible", "分子间距很大，分子力可以忽略"),
    wrong: [
      { text: t("They have no mass", "分子没有质量"), why: t("They have mass.", "分子有质量。") },
      { text: t("They never collide", "分子不会碰撞"), why: t("They collide very often.", "分子碰撞非常频繁。") },
    ],
    reason: t("**They are far apart, so forces between them are negligible.**", "**分子间距很大，分子力可以忽略。**"),
  },
  {
    q: t("Why does a gas fill any container it is put in?", "为什么气体能充满它所能达到的整个空间？"),
    a: t("Its molecules move freely and are hardly bound to each other", "分子做无规则运动，彼此几乎没有约束"),
    wrong: [
      {
        text: t("Its molecules repel each other strongly", "分子间有很强的斥力"),
        why: t("Forces between gas molecules are negligible.", "气体分子间作用力可忽略。"),
      },
      {
        text: t("Its molecules are attracted to the walls", "分子被器壁吸引"),
        why: t("They spread by their own motion.", "它们靠自身的运动散开。"),
      },
    ],
    reason: t("**Its molecules move freely and are hardly bound to each other.**", "**分子做无规则运动，彼此几乎没有约束。**"),
  },
];

const maxwell = (a: number) => (v: number) => (4 / (Math.sqrt(Math.PI) * a ** 3)) * v * v * Math.exp(-(v * v) / (a * a));
const speedCurve = (a: number): [number, number][] =>
  Array.from({ length: 51 }, (_, i) => {
    const v = (i * 10) / 50;
    return [v, Math.round(maxwell(a)(v) * 10000) / 10000] as [number, number];
  });
const speedFigure = fig(
  graph({ xMax: 10, xStep: 1, yMin: 0, yMax: 0.4, yStep: 0.05, xName: "v", yName: "η", xLabelEvery: 100, yLabelEvery: 100 }, [
    { kind: "line", points: speedCurve(2.5) },
    { kind: "label", at: [2.5, maxwell(2.5)(2.5)], text: "T₁", dir: "n" },
    { kind: "line", points: speedCurve(4), accent: true },
    { kind: "label", at: [4, maxwell(4)(4)], text: "T₂", dir: "n" },
  ]),
  "The share η of oxygen molecules in each speed interval against speed v at two temperatures T₁ and T₂: both curves rise to a peak and fall, many in the middle and few at either end; the T₂ curve peaks further right and lower, and is broader.",
  "两个温度 T₁、T₂ 下氧气分子各速率区间的分子数占总分子数的百分比 η 随速率 v 的分布：两条曲线都先升后降，中间多、两头少；T₂ 的曲线峰值靠右、较低，较平坦。",
);

const speedBank: readonly Situation[] = [
  {
    q: t(
      "The graph shows how oxygen molecules are spread over speeds at two temperatures. Which temperature is higher?",
      "图像是两个温度下氧气分子的速率分布。哪个温度较高？",
    ),
    a: t("T₂", "T₂"),
    wrong: [
      { text: t("T₁", "T₁"), why: t("Its peak is at a lower speed.", "它的峰值对应的速率较小。") },
      { text: t("They are equal", "相等"), why: t("The curves differ, so the temperatures differ.", "曲线不同，温度不同。") },
    ],
    reason: t(
      "The peak of T₂ is at a higher speed, so more molecules are fast: **T₂**.",
      "T₂ 的峰值对应的速率较大，速率大的分子较多：**T₂**。",
    ),
  },
  {
    q: t("What shape do both curves in the graph have?", "图中两条曲线有什么共同特点？"),
    a: t("Many molecules in the middle, few at either end", "中间多、两头少"),
    wrong: [
      { text: t("All molecules have the same speed", "所有分子速率相同"), why: t("The speeds are spread out.", "速率是分散分布的。") },
      { text: t("Most molecules are very fast", "大多数分子速率很大"), why: t("Very fast ones are few.", "速率很大的分子很少。") },
    ],
    reason: t("**Many molecules in the middle, few at either end.**", "**中间多、两头少。**"),
  },
  {
    q: t("In the graph, how do the areas under the two curves compare?", "图中两条曲线与横轴所围的面积相比……"),
    a: t("They are equal, since each adds up to all the molecules", "相等，都等于全部分子（100%）"),
    wrong: [
      { text: t("The T₂ area is larger", "T₂ 的面积大"), why: t("Both total 100%.", "总和都是 100%。") },
      { text: t("The T₁ area is larger", "T₁ 的面积大"), why: t("Both total 100%.", "总和都是 100%。") },
    ],
    reason: t(
      "Each curve shares out all the molecules: **they are equal, since each adds up to all the molecules**.",
      "每条曲线都把全部分子分配到各速率区间：**相等，都等于全部分子（100%）**。",
    ),
  },
  {
    q: t(
      "As the gas in the graph goes from T₁ to T₂, what happens to the share of fast molecules?",
      "气体从 T₁ 变到 T₂，速率大的分子所占比例怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("The curve shifts toward higher speeds.", "曲线向速率大的方向移动。") },
      { text: t("It stays the same", "不变"), why: t("The distribution changes with temperature.", "分布随温度变化。") },
    ],
    reason: t("The peak moves right: **it increases**.", "峰值右移：**增大**。"),
  },
  {
    q: t("Why is the peak of the T₂ curve lower than that of T₁?", "为什么 T₂ 曲线的峰值比 T₁ 的低？"),
    a: t("The molecules are spread over a wider range of speeds", "分子分布在更宽的速率范围内"),
    wrong: [
      { text: t("There are fewer molecules at T₂", "T₂ 时分子数较少"), why: t("The amount of gas is the same.", "气体的量相同。") },
      { text: t("Molecules are slower at T₂", "T₂ 时分子较慢"), why: t("T₂ is the hotter one.", "T₂ 温度较高。") },
    ],
    reason: t(
      "Same total spread wider: **the molecules are spread over a wider range of speeds**.",
      "总数不变而分布更宽：**分子分布在更宽的速率范围内**。",
    ),
  },
  {
    q: t(
      "At a fixed temperature, can we know the speed of one particular molecule from the graph?",
      "在一定温度下，能从图像知道某个特定分子的速率吗？",
    ),
    a: t("No; the graph gives only shares of many molecules", "不能，图像只反映大量分子的统计规律"),
    wrong: [
      {
        text: t("Yes, it is the speed at the peak", "能，就是峰值对应的速率"),
        why: t("Each molecule's speed changes at every collision.", "每次碰撞都改变单个分子的速率。"),
      },
      { text: t("Yes, it is the average speed", "能，就是平均速率"), why: t("Individual molecules differ.", "单个分子各不相同。") },
    ],
    reason: t(
      "The distribution is a statistical law: **no; the graph gives only shares of many molecules**.",
      "速率分布是统计规律：**不能，图像只反映大量分子的统计规律**。",
    ),
  },
  {
    q: t("Is there a molecule at T₁ moving faster than some molecule at T₂?", "T₁ 时的某个分子，速率可能比 T₂ 时的某个分子大吗？"),
    a: t("Yes, it is possible", "可能"),
    wrong: [
      {
        text: t("No, every T₂ molecule is faster", "不可能，T₂ 时每个分子都更快"),
        why: t("The curves overlap over a wide range.", "两条曲线有很大的重叠部分。"),
      },
      { text: t("No, they all have equal speeds", "不可能，它们速率都相同"), why: t("Speeds are spread out.", "速率是分散的。") },
    ],
    reason: t("The distributions overlap: **yes, it is possible**.", "两个分布有重叠：**可能**。"),
  },
  {
    q: t("What does a higher temperature do to the average speed of the molecules?", "温度升高，分子的平均速率怎样变化？"),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("The curve moves to higher speeds.", "曲线向速率大的方向移动。") },
      { text: t("It stays the same", "不变"), why: t("Temperature measures molecular motion.", "温度反映分子运动的剧烈程度。") },
    ],
    reason: t("**It increases.**", "**增大。**"),
  },
  {
    q: t("What does the vertical axis of the graph show?", "图像纵轴表示的是？"),
    a: t("The share of molecules in each speed interval", "各速率区间的分子数占总分子数的百分比"),
    wrong: [
      { text: t("The speed of each molecule", "每个分子的速率"), why: t("Speed is on the horizontal axis.", "速率在横轴上。") },
      { text: t("The kinetic energy of the gas", "气体的动能"), why: t("It shows a share of molecules.", "它表示分子数的比例。") },
    ],
    reason: t("**The share of molecules in each speed interval.**", "**各速率区间的分子数占总分子数的百分比。**"),
  },
  {
    q: t("Does the 'many in the middle, few at the ends' shape change with temperature?", "“中间多、两头少”的分布规律随温度改变吗？"),
    a: t("No, only its position and spread change", "不变，只是峰的位置和宽窄改变"),
    wrong: [
      {
        text: t("Yes, at high temperature all molecules are fast", "改变，高温时所有分子都快"),
        why: t("There are always slow ones.", "总有速率小的分子。"),
      },
      {
        text: t("Yes, at low temperature all molecules stop", "改变，低温时分子都停止"),
        why: t("Molecules never stop.", "分子永不停止运动。"),
      },
    ],
    reason: t("**No, only its position and spread change.**", "**不变，只是峰的位置和宽窄改变。**"),
  },
];

type Change = "up" | "down" | "same";
const changeCategories: Record<Change, Category> = {
  up: {
    name: t("It increases", "增大"),
    not: t("Look again at the average kinetic energy and the number density.", "再看分子平均动能和分子数密度的变化。"),
  },
  down: {
    name: t("It decreases", "减小"),
    not: t("Look again at the average kinetic energy and the number density.", "再看分子平均动能和分子数密度的变化。"),
  },
  same: { name: t("It stays the same", "不变"), not: t("One of the two molecular causes changes.", "两个微观因素中有一个改变了。") },
};
const changeCases: readonly Case<Change>[] = [
  {
    q: t("A sealed gas is heated at constant volume. What happens to its pressure?", "密闭气体体积不变时被加热，压强怎样变化？"),
    k: "up",
    reason: t("Faster molecules, same density: **it increases**.", "分子平均动能增大、数密度不变：**增大**。"),
  },
  {
    q: t("A gas is compressed at constant temperature. What happens to its pressure?", "气体在温度不变时被压缩，压强怎样变化？"),
    k: "up",
    reason: t("Same speed, denser: **it increases**.", "平均动能不变、数密度增大：**增大**。"),
  },
  {
    q: t("A gas expands at constant temperature. What happens to its pressure?", "气体在温度不变时膨胀，压强怎样变化？"),
    k: "down",
    reason: t("Same speed, less dense: **it decreases**.", "平均动能不变、数密度减小：**减小**。"),
  },
  {
    q: t(
      "A sealed tyre cools overnight at constant volume. What happens to the pressure inside?",
      "密闭轮胎夜间降温（体积不变），胎内压强怎样变化？",
    ),
    k: "down",
    reason: t("Slower molecules, same density: **it decreases**.", "平均动能减小、数密度不变：**减小**。"),
  },
  {
    q: t(
      "Gas in a rigid tank is moved, unchanged in temperature, from the ground floor to the tenth. What happens to its pressure?",
      "刚性容器中的气体温度不变，从一楼搬到十楼，压强怎样变化？",
    ),
    k: "same",
    reason: t("Nothing molecular changed: **it stays the same**.", "微观因素都没变：**不变**。"),
  },
  {
    q: t(
      "More gas is pumped into a rigid tank at constant temperature. What happens to its pressure?",
      "温度不变时向刚性容器内再充入气体，压强怎样变化？",
    ),
    k: "up",
    reason: t("More molecules in the same space: **it increases**.", "相同空间内分子更多：**增大**。"),
  },
  {
    q: t(
      "Some gas leaks out of a rigid tank at constant temperature. What happens to its pressure?",
      "温度不变时刚性容器漏出一些气体，压强怎样变化？",
    ),
    k: "down",
    reason: t("Fewer molecules in the same space: **it decreases**.", "相同空间内分子更少：**减小**。"),
  },
  {
    q: t(
      "A gas is heated and allowed to expand so that its density falls in proportion to the rise in its kelvin temperature. What happens to its pressure?",
      "气体被加热，同时膨胀使分子数密度与热力学温度成反比地减小，压强怎样变化？",
    ),
    k: "same",
    reason: t(
      "The two effects cancel, as in a constant-pressure change: **it stays the same**.",
      "两个因素的影响相互抵消，就像等压变化：**不变**。",
    ),
  },
  {
    q: t("A sealed bottle of air is put in a fridge. What happens to the pressure inside?", "把一瓶密封的空气放进冰箱，瓶内压强怎样变化？"),
    k: "down",
    reason: t("Slower molecules, same density: **it decreases**.", "平均动能减小、数密度不变：**减小**。"),
  },
  {
    q: t(
      "A gas in a cylinder is heated while a free piston keeps its pressure equal to the air outside. What happens to its pressure?",
      "气缸内的气体被加热，活塞可自由移动使内外压强始终相等，气体压强怎样变化？",
    ),
    k: "same",
    reason: t("The piston rises to keep it balanced: **it stays the same**.", "活塞上升使压强保持平衡：**不变**。"),
  },
  {
    q: t(
      "A syringe with its tip sealed is pulled out slowly at constant temperature. What happens to the pressure of the air inside?",
      "堵住针筒口，温度不变时缓慢拉出活塞，筒内气体压强怎样变化？",
    ),
    k: "down",
    reason: t("Same speed, less dense: **it decreases**.", "平均动能不变、数密度减小：**减小**。"),
  },
  {
    q: t(
      "A rigid can of gas is carried by a fast train, its temperature unchanged. What happens to its pressure?",
      "刚性罐中的气体随高速列车运动，温度不变，压强怎样变化？",
    ),
    k: "same",
    reason: t("The motion of the whole is not thermal motion: **it stays the same**.", "整体的运动不是分子热运动：**不变**。"),
  },
];

/** gasPressureFromMolecules teaches gas pressure from molecular impacts and the distribution of molecular speeds. */
export const gasPressureFromMolecules: TopicDef = {
  id: "gas-pressure-from-molecules",
  title: t("Gas Pressure and Molecular Speeds", "气体压强的微观解释和分子速率分布"),
  summary: t(
    "Explain gas pressure by molecules striking the walls, read the distribution of molecular speeds at two temperatures, and predict how pressure changes from the motion and density of molecules.",
    "用分子撞击器壁解释气体压强，读懂不同温度下的分子速率分布图像，由分子平均动能和数密度判断压强的变化。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-and-internal-energy", "pressure"],
  encompasses: [],
  intro: t(
    `Blow up a balloon and it stays round. What pushes the rubber outwards, evenly, all over?

Billions upon billions of air molecules, striking the inside of the rubber every second. No single blow is felt; together they make a steady **pressure**. Their speeds are spread out in a pattern that depends on the temperature.

In this lesson we explain gas pressure from the motion of molecules and read how their speeds are shared out.`,
    `吹起的气球为什么能保持圆鼓鼓的形状？是什么从各个方向均匀地向外推橡皮？

是每秒钟撞击橡皮内壁的无数空气分子。单个分子的撞击微不足道，大量分子的撞击合起来就形成了持续的**压强**。这些分子的速率按一定规律分布，分布情况与温度有关。

这节课从分子运动的角度解释气体压强，并读懂分子速率的分布规律。`,
  ),
  knowledgePoints: [
    bank(
      "why-gases-exert-pressure",
      t("Why gases exert pressure", "气体压强的微观解释"),
      t(
        `Gas molecules are far apart and move freely, striking the walls of their container countless times a second. Each impact gives a tiny push; together they make a steady **pressure**, the same on every wall.

At the molecular level, pressure depends on two things:

- the **average kinetic energy** of the molecules, set by **temperature** (harder, more frequent hits);
- the **number density** of molecules, set by **volume** for a fixed amount (more hits).

> **Watch out.** Gas pressure in a container does not come from the gas's weight; it is there even in a weightless spacecraft.`,
        `气体分子间距很大，做无规则运动，每秒钟无数次地撞击器壁。每次撞击作用很小，大量分子的撞击形成持续、均匀的**压强**，对各个器壁都相同。

从微观上看，气体压强取决于两个因素：

- 分子的**平均动能**，由**温度**决定（撞得更猛、更频繁）；
- 分子的**数密度**，对一定质量的气体由**体积**决定（撞得更多）。

> **注意。** 容器中气体的压强不是由气体重力产生的，在完全失重的飞船中也存在。`,
      ),
      pressureBank,
      t(
        "Pressure comes from impacts: faster molecules and denser packing raise it.",
        "压强来自分子撞击：平均动能越大、数密度越大，压强越大。",
      ),
    ),
    bankWithFigure(
      "molecular-speed-distribution",
      t("The distribution of molecular speeds", "分子运动速率的分布"),
      t(
        `The molecules of a gas have all sorts of speeds, changing at every collision, yet the **share** of molecules in each range of speeds follows a fixed pattern: **many in the middle, few at either end**.

At a **higher temperature**:

- the peak moves to **higher speeds**, so more molecules are fast;
- the curve is **lower and broader**;
- the area under it is the same, $100\\%$ of the molecules.

> **Watch out.** This is a law for very many molecules; it says nothing about the speed of any one.`,
        `气体分子的速率各不相同，每次碰撞都在变化，但各速率区间的分子数占总分子数的**百分比**却遵循一定的规律：**中间多、两头少**。

**温度升高**时：

- 峰值向**速率大**的方向移动，速率大的分子增多；
- 曲线变得**较低、较平坦**；
- 曲线下的面积不变，都是全部分子（100%）。

> **注意。** 这是大量分子的统计规律，对单个分子没有意义。`,
      ),
      speedBank,
      t("Many in the middle, few at the ends; hotter moves the peak to higher speeds.", "中间多、两头少；温度越高峰值越靠右。"),
      speedFigure,
    ),
    {
      id: "what-gas-pressure-depends-on",
      title: t("Predicting changes in gas pressure", "判断气体压强的变化"),
      explanation: t(
        `To say how the pressure of a gas changes, ask two questions:

1. Does the **temperature** change? Higher temperature, faster molecules, higher pressure.
2. Does the **number density** change? More molecules in each unit of volume (smaller volume, or more gas pumped in), higher pressure.

If both stay the same, so does the pressure. If they pull opposite ways, as when a gas is heated while a free piston lets it expand, they may cancel.

> **Watch out.** Moving the whole container, or lifting it, changes neither factor.`,
        `判断气体压强的变化，问两个问题：

1. **温度**变了吗？温度升高，分子平均动能增大，压强增大。
2. **分子数密度**变了吗？单位体积内分子数增多（体积减小或充入气体），压强增大。

两个因素都不变，压强不变。两个因素变化方向相反时（如加热气体而活塞可自由移动），影响可能相互抵消。

> **注意。** 移动或举高整个容器，两个因素都不变。`,
      ),
      generate: (rng) =>
        classify(
          rng,
          changeCategories,
          changeCases,
          t("Pressure rises with temperature and with number density.", "压强随温度和分子数密度的增大而增大。"),
        ),
    },
  ],
};

// Boyle's law

const P5 = n("1e5");
const boyleCases: readonly { what: Text; p1: string; v1: string; v2?: string; p2?: string; vu: string }[] = [
  { what: t("The air in a syringe with its tip sealed", "针筒口堵住后筒内的空气"), p1: "1.0", v1: "20", v2: "8", vu: "mL" },
  { what: t("The gas in a cylinder", "气缸内的气体"), p1: "1.0", v1: "6", p2: "3.0", vu: "L" },
  { what: t("An air bubble rising from the bottom of a lake", "从湖底上升的气泡"), p1: "3.0", v1: "2", p2: "1.0", vu: "cm^3" },
  { what: t("The air in a bicycle pump with its outlet blocked", "出气口堵住的打气筒内的空气"), p1: "1.0", v1: "300", v2: "120", vu: "mL" },
  { what: t("The gas in a storage bottle", "储气瓶内的气体"), p1: "1.2", v1: "10", p2: "1.0", vu: "L" },
  { what: t("The air in a sealed chamber that is enlarged", "体积被扩大的密闭容器内的空气"), p1: "1.0", v1: "2.0", v2: "5.0", vu: "L" },
  { what: t("A sample of nitrogen", "一定质量的氮气"), p1: "2.0", v1: "4.0", p2: "0.8", vu: "L" },
  { what: t("The gas in a cylinder pushed by a piston", "被活塞压缩的气缸内的气体"), p1: "1.5", v1: "12", v2: "9", vu: "L" },
  { what: t("A diver's bubble breathed out at depth", "潜水员在深处呼出的气泡"), p1: "4.0", v1: "0.5", p2: "1.0", vu: "L" },
  { what: t("The air in a sealed plastic bottle that is squeezed", "被捏扁的密封塑料瓶内的空气"), p1: "1.0", v1: "50", v2: "40", vu: "mL" },
  { what: t("A sample of oxygen", "一定质量的氧气"), p1: "1.0", v1: "9", p2: "1.5", vu: "L" },
  { what: t("The gas in a pressure tank", "压力罐中的气体"), p1: "0.8", v1: "15", v2: "6", vu: "L" },
];

const boyleKP: KnowledgePointDef = {
  id: "boyles-law-calculations",
  title: t("Calculating with Boyle's law", "玻意耳定律的计算"),
  explanation: t(
    `For a **fixed mass** of gas at **constant temperature** (an **isothermal** change), pressure and volume are inversely proportional — **Boyle's law**:

$$p_1V_1 = p_2V_2.$$

Halve the volume and the pressure doubles. Any units may be used, as long as each quantity has the same unit on both sides.

> **Watch out.** The law needs the mass and the temperature to stay fixed; check that the gas neither leaks nor is heated.`,
    `**一定质量**的气体在**温度不变**时（**等温变化**），压强与体积成反比，这就是**玻意耳定律**：

$$p_1V_1 = p_2V_2。$$

体积减半，压强加倍。只要同一个量两边单位相同，用什么单位都可以。

> **注意。** 定律要求质量和温度都不变：先确认气体没有泄漏、也没有被加热。`,
  ),
  generate(rng) {
    const c = rng.cycle(boyleCases);
    const p1 = n(c.p1).mul(P5);
    const v1 = n(c.v1);
    const pre = t(
      `${c.what.en} has pressure $${qty(p1, "Pa")}$ and volume $${qty(v1, c.vu)}$. Its temperature stays the same.`,
      `${c.what["zh-CN"]}压强为 $${qty(p1, "Pa")}$，体积为 $${qty(v1, c.vu)}$，温度保持不变。`,
    );
    if (c.v2) {
      const v2 = n(c.v2);
      const p2 = p1.mul(v1).div(v2);
      return quantityProblem({
        prompt: t(
          `${pre.en} What is its pressure when its volume is $${qty(v2, c.vu)}$?`,
          `${pre["zh-CN"]}体积变为 $${qty(v2, c.vu)}$ 时压强是多少？`,
        ),
        answer: p2,
        unit: "Pa",
        mistakes: [
          {
            value: p1.mul(v2).div(v1),
            why: t("Pressure and volume are inversely proportional: p₂ = p₁V₁/V₂.", "压强与体积成反比：p₂ = p₁V₁/V₂。"),
          },
        ],
        solution: withCheck(
          t(
            `$p_2 = \\dfrac{p_1V_1}{V_2} = \\dfrac{${show(p1)} \\times ${show(v1)}}{${show(v2)}} = ${qty(p2, "Pa")}$.`,
            `$p_2 = \\dfrac{p_1V_1}{V_2} = \\dfrac{${show(p1)} \\times ${show(v1)}}{${show(v2)}} = ${qty(p2, "Pa")}$。`,
          ),
          t(
            `${v2.cmp(v1) < 0 ? "The gas was compressed, so its pressure rose" : "The gas expanded, so its pressure fell"}. ✓`,
            `${v2.cmp(v1) < 0 ? "气体被压缩，压强增大" : "气体膨胀，压强减小"}。✓`,
          ),
        ),
      });
    }
    const p2 = n(c.p2 ?? "1").mul(P5);
    const v2 = p1.mul(v1).div(p2);
    return quantityProblem({
      prompt: t(
        `${pre.en} What is its volume when its pressure is $${qty(p2, "Pa")}$?`,
        `${pre["zh-CN"]}压强变为 $${qty(p2, "Pa")}$ 时体积是多少？`,
      ),
      answer: v2,
      unit: c.vu,
      mistakes: [
        {
          value: v1.mul(p2).div(p1),
          why: t("Volume and pressure are inversely proportional: V₂ = p₁V₁/p₂.", "体积与压强成反比：V₂ = p₁V₁/p₂。"),
        },
      ],
      solution: withCheck(
        t(
          `$V_2 = \\dfrac{p_1V_1}{p_2} = \\dfrac{${show(p1)} \\times ${show(v1)}}{${show(p2)}} = ${qty(v2, c.vu)}$.`,
          `$V_2 = \\dfrac{p_1V_1}{p_2} = \\dfrac{${show(p1)} \\times ${show(v1)}}{${show(p2)}} = ${qty(v2, c.vu)}$。`,
        ),
        t(`$p_2V_2 = ${show(p2.mul(v2))} = p_1V_1$. ✓`, `$p_2V_2 = ${show(p2.mul(v2))} = p_1V_1$。✓`),
      ),
    });
  },
};

const isothermCases: readonly [number, number, number][] = [
  [3, 2, 4],
  [4, 1.5, 3],
  [2, 3, 1.5],
  [6, 1, 4],
  [1.5, 4, 2],
  [5, 1.2, 3],
  [2.4, 2.5, 5],
  [3, 2, 1.2],
  [2, 4.5, 3],
  [1.2, 5, 2],
  [3.6, 2.5, 2],
  [4, 2, 5],
];

const isothermKP: KnowledgePointDef = {
  id: "isotherms-on-a-p-v-graph",
  title: t("Isotherms on a p–V graph", "p-V 图像上的等温线"),
  explanation: t(
    `Plotting pressure against volume for an isothermal change gives a curve called an **isotherm**: a **hyperbola**, on which $pV$ is the same at every point.

To find the pressure at another volume on the same isotherm, read one point $(V_A, p_A)$ and use $p = \\dfrac{p_AV_A}{V}$.

An isotherm further from the origin has a larger $pV$ and so a **higher temperature**.

> **Watch out.** The isotherm is not a straight line: doubling the volume halves the pressure, it does not take a fixed amount off it.`,
    `等温变化中压强随体积变化的图像叫**等温线**，是一条**双曲线**，线上每一点的 $pV$ 都相同。

求同一等温线上另一体积时的压强，先读出一个点 $(V_A, p_A)$，再用 $p = \\dfrac{p_AV_A}{V}$。

离原点越远的等温线 $pV$ 越大，**温度越高**。

> **注意。** 等温线不是直线：体积加倍压强减半，而不是减小一个固定的值。`,
  ),
  generate(rng) {
    const [pA, vA, vB] = rng.cycle(isothermCases);
    const k = pA * vA;
    const points: [number, number][] = [];
    for (let v = k / 6; v <= 6.0001; v += 0.05) points.push([Math.round(v * 1000) / 1000, Math.round((k / v) * 1000) / 1000]);
    const pB = n(pA).mul(n(vA)).div(n(vB));
    const svg = graph(
      { xMax: 6, xStep: 0.5, yMin: 0, yMax: 6, yStep: 0.5, xName: "V/L", yName: "p/(10⁵ Pa)", xLabelEvery: 2, yLabelEvery: 2 },
      [
        { kind: "line", points, accent: true },
        { kind: "guide", at: [vA, pA] },
        { kind: "point", at: [vA, pA], label: "A", dir: "ne" },
      ],
    );
    return {
      ...quantityProblem({
        prompt: t(
          `The graph is an isotherm of a fixed mass of gas. The gas changes along it from state A to a volume of $${show(n(vB))}\\ \\mathrm{L}$. What is its pressure then?`,
          `图像是一定质量气体的等温线。气体沿这条线从状态 A 变到体积为 $${show(n(vB))}\\ \\mathrm{L}$ 的状态，此时压强是多少？`,
        ),
        answer: pB.mul(P5),
        unit: "Pa",
        mistakes: [
          {
            value: n(pA).mul(n(vB)).div(n(vA)).mul(P5),
            why: t("On an isotherm p is inversely proportional to V.", "等温线上 p 与 V 成反比。"),
          },
          { value: pB, why: t("The axis is in units of 10⁵ Pa.", "纵轴单位是 10⁵ Pa。") },
        ],
        solution: withCheck(
          t(
            `At A, $V_A = ${show(n(vA))}\\ \\mathrm{L}$ and $p_A = ${show(n(pA))} \\times 10^5\\ \\mathrm{Pa}$. So $p = \\dfrac{p_AV_A}{V} = \\dfrac{${show(n(pA))} \\times ${show(n(vA))}}{${show(n(vB))}} \\times 10^5 = ${qty(pB.mul(P5), "Pa")}$.`,
            `A 点 $V_A = ${show(n(vA))}\\ \\mathrm{L}$，$p_A = ${show(n(pA))} \\times 10^5\\ \\mathrm{Pa}$。所以 $p = \\dfrac{p_AV_A}{V} = \\dfrac{${show(n(pA))} \\times ${show(n(vA))}}{${show(n(vB))}} \\times 10^5 = ${qty(pB.mul(P5), "Pa")}$。`,
          ),
          t(
            `$pV = ${show(n(k))} \\times 10^5\\ \\mathrm{Pa \\cdot L}$ at both points. ✓`,
            `两点的 $pV$ 都是 $${show(n(k))} \\times 10^5\\ \\mathrm{Pa \\cdot L}$。✓`,
          ),
        ),
      }),
      figure: fig(
        svg,
        `An isotherm, pressure in units of 10⁵ Pa against volume in litres, a hyperbola through point A at V = ${vA} L, p = ${pA} × 10⁵ Pa, marked with dashed guides.`,
        `等温线：压强（单位 10⁵ Pa）随体积（单位 L）变化的双曲线，经过 A 点 V = ${vA} L、p = ${pA} × 10⁵ Pa，用虚线标出。`,
      ),
    };
  },
};

const inverseFigure = fig(
  graph({ xMax: 5, xStep: 0.5, yMin: 0, yMax: 5, yStep: 0.5, xName: "1/V", yName: "p", xLabelEvery: 100, yLabelEvery: 100 }, [
    {
      kind: "line",
      points: [
        [0, 0],
        [5, 2.5],
      ],
    },
    { kind: "label", at: [5, 2.5], text: "T₁", dir: "e" },
    {
      kind: "line",
      points: [
        [0, 0],
        [4, 5],
      ],
      accent: true,
    },
    { kind: "label", at: [4, 5], text: "T₂", dir: "e" },
  ]),
  "Pressure p against 1/V for the same mass of gas at two temperatures: two straight lines through the origin, the T₂ line steeper than the T₁ line.",
  "同一质量气体在两个温度下的 p-1/V 图像：两条过原点的直线，T₂ 的直线比 T₁ 的陡。",
);

const inverseBank: readonly Situation[] = [
  {
    q: t(
      "The graph shows p against 1/V for the same gas at two temperatures. Which temperature is higher?",
      "图像是同一气体在两个温度下的 p-1/V 图像。哪个温度较高？",
    ),
    a: t("T₂", "T₂"),
    wrong: [
      { text: t("T₁", "T₁"), why: t("Its slope pV is smaller.", "它的斜率 pV 较小。") },
      {
        text: t("They are equal", "相等"),
        why: t("Different slopes, different pV, different temperatures.", "斜率不同，pV 不同，温度不同。"),
      },
    ],
    reason: t("The slope is pV, larger at a higher temperature: **T₂**.", "斜率等于 pV，温度越高 pV 越大：**T₂**。"),
  },
  {
    q: t("Why are the lines in the graph straight and through the origin?", "为什么图中的图线是过原点的直线？"),
    a: t("Because p is proportional to 1/V at constant temperature", "因为温度不变时 p 与 1/V 成正比"),
    wrong: [
      {
        text: t("Because p is proportional to V", "因为 p 与 V 成正比"),
        why: t("Pressure falls as volume grows.", "体积增大时压强减小。"),
      },
      {
        text: t("Because the temperature rises along the line", "因为沿图线温度升高"),
        why: t("Each line is at one temperature.", "每条图线温度不变。"),
      },
    ],
    reason: t(
      "$p = C \\cdot \\dfrac{1}{V}$: **because p is proportional to 1/V at constant temperature**.",
      "$p = C \\cdot \\dfrac{1}{V}$：**因为温度不变时 p 与 1/V 成正比**。",
    ),
  },
  {
    q: t("What does the slope of a line in the graph equal?", "图中图线的斜率等于什么？"),
    a: t("The product pV", "pV 的乘积"),
    wrong: [
      { text: t("The volume", "体积"), why: t("Slope is Δp ÷ Δ(1/V) = pV.", "斜率是 Δp ÷ Δ(1/V) = pV。") },
      { text: t("The temperature itself", "温度本身"), why: t("It grows with temperature but is pV.", "它随温度增大，但它等于 pV。") },
    ],
    reason: t("**The product pV**, constant on an isotherm.", "**pV 的乘积**，在等温变化中不变。"),
  },
  {
    q: t("Why do experiments plot p against 1/V rather than against V?", "实验中为什么画 p-1/V 图像而不是 p-V 图像？"),
    a: t("A straight line shows inverse proportion clearly", "直线能更直观地判断是否成反比"),
    wrong: [
      {
        text: t("Because p-V graphs are impossible to draw", "因为 p-V 图像画不出来"),
        why: t("They can be drawn, as curves.", "可以画，只是曲线。"),
      },
      {
        text: t("Because 1/V is easier to measure", "因为 1/V 更容易测量"),
        why: t("V is measured; 1/V is calculated.", "测的是 V，1/V 是算出来的。"),
      },
    ],
    reason: t(
      "A curve is hard to recognise as a hyperbola: **a straight line shows inverse proportion clearly**.",
      "曲线难以判断是否为双曲线：**直线能更直观地判断是否成反比**。",
    ),
  },
  {
    q: t("On a p–V graph, an isotherm is...", "在 p-V 图像上，等温线是……"),
    a: t("A hyperbola", "双曲线"),
    wrong: [
      { text: t("A straight line through the origin", "过原点的直线"), why: t("That is the p–1/V graph.", "那是 p-1/V 图像。") },
      { text: t("A horizontal line", "水平直线"), why: t("That is a constant-pressure change.", "那是等压变化。") },
    ],
    reason: t("$pV$ = constant: **a hyperbola**.", "$pV$ = 常量：**双曲线**。"),
  },
  {
    q: t("Two isotherms on a p–V graph: which is at the higher temperature?", "p-V 图像上的两条等温线，哪条温度较高？"),
    a: t("The one further from the origin", "离原点较远的那条"),
    wrong: [
      { text: t("The one nearer the origin", "离原点较近的那条"), why: t("It has the smaller pV.", "它的 pV 较小。") },
      { text: t("The steeper one", "较陡的那条"), why: t("Further out means larger pV.", "离原点远才是 pV 大。") },
    ],
    reason: t("Larger pV, higher temperature: **the one further from the origin**.", "pV 越大温度越高：**离原点较远的那条**。"),
  },
  {
    q: t("In the Boyle's law experiment, why is the plunger pushed in slowly?", "探究等温变化规律的实验中，为什么要缓慢推动柱塞？"),
    a: t("So the gas keeps the same temperature as the room", "使气体温度保持与环境相同"),
    wrong: [
      {
        text: t("So the gas does not leak", "防止漏气"),
        why: t("Leaks are prevented with grease, not slowness.", "防漏气靠涂润滑油，不靠慢。"),
      },
      { text: t("So the pressure stays constant", "使压强不变"), why: t("Pressure is meant to change.", "压强本来就要变。") },
    ],
    reason: t(
      "Fast compression warms the gas: **so the gas keeps the same temperature as the room**.",
      "快速压缩会使气体升温：**使气体温度保持与环境相同**。",
    ),
  },
  {
    q: t("In the Boyle's law experiment, why should the hand not hold the barrel of the syringe?", "实验中为什么不能用手握住注射器筒？"),
    a: t("Its warmth would change the gas's temperature", "手的温度会使气体温度变化"),
    wrong: [
      { text: t("It would change the gas's mass", "会改变气体质量"), why: t("No gas enters or leaves.", "没有气体进出。") },
      { text: t("It would block the scale", "会挡住刻度"), why: t("The reason is temperature.", "原因是温度。") },
    ],
    reason: t("**Its warmth would change the gas's temperature.**", "**手的温度会使气体温度变化。**"),
  },
  {
    q: t("In the experiment, some gas leaks out. The measured pV values will...", "实验中有气体漏出，测得的 pV 值会……"),
    a: t("Get smaller", "逐渐减小"),
    wrong: [
      { text: t("Get larger", "逐渐增大"), why: t("Less gas, smaller pV at the same temperature.", "气体变少，同温下 pV 变小。") },
      { text: t("Stay the same", "不变"), why: t("pV is proportional to the amount of gas.", "pV 与气体的量成正比。") },
    ],
    reason: t("pV = nRT with n falling: **get smaller**.", "pV = nRT，n 减小：**逐渐减小**。"),
  },
  {
    q: t(
      "If the T₂ line in the graph were drawn for the same temperature as T₁ but with more gas, how would that fit?",
      "如果图中 T₂ 的直线是与 T₁ 同温度、但气体更多时得到的，这能解释吗？",
    ),
    a: t("Yes: more gas also gives a larger pV and a steeper line", "能，气体更多 pV 也更大，直线更陡"),
    wrong: [
      {
        text: t("No: the slope depends only on temperature", "不能，斜率只与温度有关"),
        why: t("pV = nRT depends on the amount too.", "pV = nRT 也与气体的量有关。"),
      },
      { text: t("No: more gas gives a less steep line", "不能，气体更多直线更平"), why: t("More gas, larger pV.", "气体更多，pV 更大。") },
    ],
    reason: t(
      "Slope pV = nRT grows with n as with T: **yes: more gas also gives a larger pV and a steeper line**.",
      "斜率 pV = nRT 随 n 和 T 都增大：**能，气体更多 pV 也更大，直线更陡**。",
    ),
  },
];

/** boylesLaw teaches Boyle's law, isotherms on a p–V graph and the p–1/V graph. */
export const boylesLaw: TopicDef = {
  id: "boyles-law",
  title: t("Boyle's Law", "气体的等温变化"),
  summary: t(
    "Use p₁V₁ = p₂V₂ for a fixed mass of gas at constant temperature, read isotherms on a p–V graph, and interpret the p–1/V graph and the experiment.",
    "用 p₁V₁ = p₂V₂ 计算一定质量气体的等温变化，读 p-V 图像上的等温线，理解 p-1/V 图像和实验。",
  ),
  strand: "thermal",
  prerequisites: ["gas-pressure-from-molecules"],
  encompasses: [],
  intro: t(
    `Put your finger over the end of a bicycle pump and push: the harder you push, the smaller the air becomes, and the harder it pushes back.

In 1662 Robert Boyle measured this: for a fixed amount of gas kept at the same temperature, **pressure times volume stays the same**. It was one of the first laws of physics to be written as a formula.

In this lesson we calculate with Boyle's law, read its curve on a p–V graph, and see how the experiment straightens it into a line.`,
    `用手指堵住打气筒的出气口往下压：压得越多，空气体积越小，对手的反推也越大。

1662 年，玻意耳通过实验发现：一定质量的气体在温度不变时，**压强与体积的乘积不变**。这是最早用公式表达的物理定律之一。

这节课用玻意耳定律进行计算，读懂 p-V 图像上的等温线，并看看实验怎样把曲线化成直线。`,
  ),
  knowledgePoints: [
    boyleKP,
    isothermKP,
    bankWithFigure(
      "p-against-1-over-v",
      t("The p–1/V graph and the experiment", "p-1/V 图像与实验"),
      t(
        `Plotting $p$ against $\\dfrac{1}{V}$ turns an isotherm into a **straight line through the origin**, which shows inverse proportion at a glance. Its **slope is $pV$**, so a steeper line means a higher temperature (or more gas).

In the experiment a syringe or glass tube traps air sealed with grease; a pressure gauge reads $p$ and the scale reads $V$.

- Push **slowly**, so the gas stays at room temperature.
- Do **not** hold the barrel with your hand.
- Make sure **no gas leaks**: a leak makes $pV$ fall.

> **Watch out.** On a p–V graph the isotherm is a curve; only against 1/V is it a straight line.`,
        `以 $p$ 为纵轴、$\\dfrac{1}{V}$ 为横轴作图，等温线就成为**过原点的直线**，一眼就能看出是否成反比。直线的**斜率等于 $pV$**，越陡温度越高（或气体越多）。

实验中用注射器或玻璃管封闭一段空气，涂润滑油防止漏气；用压力表读 $p$，从刻度读 $V$。

- **缓慢**推拉柱塞，使气体温度保持与环境相同；
- **不要**用手握住注射器筒；
- 保证**不漏气**：漏气会使 $pV$ 减小。

> **注意。** 在 p-V 图像上等温线是曲线，只有在 p-1/V 图像上才是直线。`,
      ),
      inverseBank,
      t("p–1/V is a line through the origin with slope pV.", "p-1/V 图像是过原点的直线，斜率为 pV。"),
      inverseFigure,
    ),
  ],
};

// Charles's and Gay-Lussac's laws

const toK = (c: number) => n(c).add(n(273));
const isochoricCases: readonly { what: Text; p1: string; t1: number; t2?: number; p2?: string }[] = [
  { what: t("The air in a car tyre", "汽车轮胎内的空气"), p1: "2.4", t1: 27, t2: 57 },
  { what: t("The air in a sealed glass bottle", "密封玻璃瓶内的空气"), p1: "1.0", t1: 7, t2: 77 },
  { what: t("The gas in a light bulb", "灯泡内的气体"), p1: "0.8", t1: 27, t2: 177 },
  { what: t("The air in a pressure cooker with its valve shut", "关闭限压阀的高压锅内的空气"), p1: "1.0", t1: 27, p2: "1.5" },
  { what: t("The gas in a steel cylinder", "钢瓶内的气体"), p1: "6.0", t1: 27, t2: -23 },
  { what: t("The air in a sealed thermos flask", "密封保温瓶内的空气"), p1: "1.0", t1: 87, t2: 27 },
  { what: t("The gas in a rigid tank", "刚性容器内的气体"), p1: "2.0", t1: 27, p2: "2.4" },
  { what: t("The air in a basketball", "篮球内的空气"), p1: "1.5", t1: 17, t2: -3 },
  { what: t("The gas in an aerosol can", "喷雾罐内的气体"), p1: "3.0", t1: 27, p2: "4.5" },
  { what: t("The air in a sealed jar", "密封罐头瓶内的空气"), p1: "1.2", t1: 127, t2: 27 },
  { what: t("The gas in a sealed flask", "密闭烧瓶内的气体"), p1: "1.0", t1: 0, p2: "2.0" },
  { what: t("The air in a bicycle tyre", "自行车轮胎内的空气"), p1: "3.0", t1: 27, t2: 47 },
];

const isochoricKP: KnowledgePointDef = {
  id: "constant-volume-gas",
  title: t("Constant volume: Gay-Lussac's law", "等容变化：查理定律"),
  explanation: t(
    `For a **fixed mass** of gas at **constant volume** (an **isochoric** change), pressure is proportional to the **thermodynamic** temperature:

$$\\frac{p_1}{T_1} = \\frac{p_2}{T_2}.$$

(China's textbooks call this Charles's law, 查理定律; in English it is often named after Gay-Lussac or Amontons.) Here take $T = t + 273\\ \\mathrm{K}$.

> **Watch out.** Use kelvin, never Celsius: from $27\\ ^\\circ\\mathrm{C}$ to $54\\ ^\\circ\\mathrm{C}$ the pressure does not double.`,
    `**一定质量**的气体在**体积不变**时（**等容变化**），压强与**热力学温度**成正比：

$$\\frac{p_1}{T_1} = \\frac{p_2}{T_2}。$$

这就是**查理定律**（英文教材常称盖-吕萨克定律或阿蒙东定律）。这里取 $T = t + 273\\ \\mathrm{K}$。

> **注意。** 必须用热力学温度，不能用摄氏温度：从 $27\\ ^\\circ\\mathrm{C}$ 升到 $54\\ ^\\circ\\mathrm{C}$，压强并不加倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(isochoricCases);
    const p1 = n(c.p1).mul(P5);
    const T1 = toK(c.t1);
    const pre = t(
      `${c.what.en} has pressure $${qty(p1, "Pa")}$ at $${c.t1}\\ ^\\circ\\mathrm{C}$; its volume does not change. Take $T = t + 273\\ \\mathrm{K}$.`,
      `${c.what["zh-CN"]}在 $${c.t1}\\ ^\\circ\\mathrm{C}$ 时压强为 $${qty(p1, "Pa")}$，体积不变。取 $T = t + 273\\ \\mathrm{K}$。`,
    );
    if (c.t2 !== undefined) {
      const T2 = toK(c.t2);
      const p2 = p1.mul(T2).div(T1);
      return quantityProblem({
        prompt: t(
          `${pre.en} What is its pressure at $${c.t2}\\ ^\\circ\\mathrm{C}$?`,
          `${pre["zh-CN"]}$${c.t2}\\ ^\\circ\\mathrm{C}$ 时压强是多少？`,
        ),
        answer: p2,
        unit: "Pa",
        sigFigs: 3,
        mistakes:
          c.t1 !== 0
            ? [{ value: p1.mul(n(c.t2)).div(n(c.t1)), why: t("Use kelvin temperatures, not Celsius.", "要用热力学温度，不能用摄氏温度。") }]
            : [],
        solution: withCheck(
          t(
            `$T_1 = ${show(T1)}\\ \\mathrm{K}$, $T_2 = ${show(T2)}\\ \\mathrm{K}$, so $p_2 = p_1\\dfrac{T_2}{T_1} = ${show(p1)} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(p2, "Pa", 3)}$.`,
            `$T_1 = ${show(T1)}\\ \\mathrm{K}$，$T_2 = ${show(T2)}\\ \\mathrm{K}$，所以 $p_2 = p_1\\dfrac{T_2}{T_1} = ${show(p1)} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(p2, "Pa", 3)}$。`,
          ),
          t(
            `${c.t2 > c.t1 ? "Warmer, so higher pressure" : "Cooler, so lower pressure"}, as it should be. ✓`,
            `${c.t2 > c.t1 ? "温度升高，压强增大" : "温度降低，压强减小"}，符合规律。✓`,
          ),
        ),
      });
    }
    const p2 = n(c.p2 ?? "1").mul(P5);
    const T2 = T1.mul(p2).div(p1);
    const t2 = T2.sub(n(273));
    return quantityProblem({
      prompt: t(
        `${pre.en} At what Celsius temperature does its pressure reach $${qty(p2, "Pa")}$?`,
        `${pre["zh-CN"]}温度升高到多少摄氏度时压强达到 $${qty(p2, "Pa")}$？`,
      ),
      answer: t2,
      unit: "°C",
      strict: true,
      mistakes: [
        { value: T2, why: t("That is in kelvin; subtract 273 for Celsius.", "那是热力学温度，减去 273 才是摄氏温度。") },
        ...(c.t1 !== 0
          ? [{ value: n(c.t1).mul(p2).div(p1), why: t("Use kelvin temperatures in the ratio.", "比例式中要用热力学温度。") }]
          : []),
      ],
      solution: withCheck(
        t(
          `$T_2 = T_1\\dfrac{p_2}{p_1} = ${show(T1)} \\times \\dfrac{${show(p2)}}{${show(p1)}} = ${qty(T2, "K")}$, so $t_2 = ${show(T2)} - 273 = ${qty(t2, "°C")}$.`,
          `$T_2 = T_1\\dfrac{p_2}{p_1} = ${show(T1)} \\times \\dfrac{${show(p2)}}{${show(p1)}} = ${qty(T2, "K")}$，所以 $t_2 = ${show(T2)} - 273 = ${qty(t2, "°C")}$。`,
        ),
        t(
          `$p/T = ${show(p1.div(T1), 4)}\\ \\mathrm{Pa/K}$ at both states. ✓`,
          `两个状态的 $p/T$ 都是 $${show(p1.div(T1), 4)}\\ \\mathrm{Pa/K}$。✓`,
        ),
      ),
    });
  },
};

const isobaricCases: readonly { what: Text; v1: string; vu: string; t1: number; t2?: number; v2?: string }[] = [
  { what: t("The gas under a free piston in a cylinder", "活塞可自由移动的气缸内的气体"), v1: "3.0", vu: "L", t1: 27, t2: 127 },
  { what: t("The air in a balloon whose pressure stays the same", "压强不变的气球内的空气"), v1: "6.0", vu: "L", t1: 27, t2: -3 },
  { what: t("The air sealed in a thin plastic bag", "封闭在薄塑料袋中的空气"), v1: "24", vu: "L", t1: 17, t2: 77 },
  { what: t("A fixed mass of air at constant pressure", "压强不变的一定质量空气"), v1: "500", vu: "mL", t1: 27, v2: "600" },
  { what: t("The gas under a free piston in a cylinder", "活塞可自由移动的气缸内的气体"), v1: "40", vu: "cm^3", t1: 7, t2: 77 },
  { what: t("A fixed mass of helium at constant pressure", "压强不变的一定质量氦气"), v1: "56", vu: "L", t1: 7, t2: 27 },
  { what: t("A fixed mass of nitrogen at constant pressure", "压强不变的一定质量氮气"), v1: "2.0", vu: "L", t1: 27, v2: "3.0" },
  {
    what: t("The air trapped by a drop of mercury in a horizontal tube", "水平细管中被一段水银柱封闭的空气"),
    v1: "20",
    vu: "cm^3",
    t1: 27,
    t2: 87,
  },
  { what: t("A fixed mass of air at constant pressure", "压强不变的一定质量空气"), v1: "1.5", vu: "L", t1: 127, v2: "1.2" },
  { what: t("The gas under a free piston in a cylinder", "活塞可自由移动的气缸内的气体"), v1: "8.0", vu: "L", t1: 47, t2: -33 },
  { what: t("A fixed mass of oxygen at constant pressure", "压强不变的一定质量氧气"), v1: "300", vu: "mL", t1: 27, v2: "400" },
  { what: t("A soap bubble whose pressure stays the same", "压强不变的肥皂泡"), v1: "10", vu: "cm^3", t1: 27, t2: 57 },
];

const isobaricKP: KnowledgePointDef = {
  id: "constant-pressure-gas",
  title: t("Constant pressure: Charles's law", "等压变化：盖-吕萨克定律"),
  explanation: t(
    `For a **fixed mass** of gas at **constant pressure** (an **isobaric** change), volume is proportional to the **thermodynamic** temperature:

$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}.$$

(China's textbooks call this Gay-Lussac's law, 盖-吕萨克定律; in English it is usually Charles's law.) A gas under a free piston, or air in an open room, changes at constant pressure. Take $T = t + 273\\ \\mathrm{K}$.

> **Watch out.** As with constant volume, use kelvin: the volume is proportional to $T$, not to $t$.`,
    `**一定质量**的气体在**压强不变**时（**等压变化**），体积与**热力学温度**成正比：

$$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}。$$

这就是**盖-吕萨克定律**（英文教材通常称查理定律）。活塞可自由移动的气缸中的气体、开着窗的房间里的空气，都是等压变化。取 $T = t + 273\\ \\mathrm{K}$。

> **注意。** 与等容变化一样要用热力学温度：体积与 $T$ 成正比，不是与 $t$ 成正比。`,
  ),
  generate(rng) {
    const c = rng.cycle(isobaricCases);
    const v1 = n(c.v1);
    const T1 = toK(c.t1);
    const pre = t(
      `${c.what.en} has volume $${qty(v1, c.vu)}$ at $${c.t1}\\ ^\\circ\\mathrm{C}$; its pressure stays the same. Take $T = t + 273\\ \\mathrm{K}$.`,
      `${c.what["zh-CN"]}在 $${c.t1}\\ ^\\circ\\mathrm{C}$ 时体积为 $${qty(v1, c.vu)}$，压强不变。取 $T = t + 273\\ \\mathrm{K}$。`,
    );
    if (c.t2 !== undefined) {
      const T2 = toK(c.t2);
      const v2 = v1.mul(T2).div(T1);
      return quantityProblem({
        prompt: t(
          `${pre.en} What is its volume at $${c.t2}\\ ^\\circ\\mathrm{C}$?`,
          `${pre["zh-CN"]}$${c.t2}\\ ^\\circ\\mathrm{C}$ 时体积是多少？`,
        ),
        answer: v2,
        unit: c.vu,
        sigFigs: 3,
        mistakes: [
          { value: v1.mul(n(c.t2)).div(n(c.t1)), why: t("Use kelvin temperatures, not Celsius.", "要用热力学温度，不能用摄氏温度。") },
        ],
        solution: withCheck(
          t(
            `$T_1 = ${show(T1)}\\ \\mathrm{K}$, $T_2 = ${show(T2)}\\ \\mathrm{K}$, so $V_2 = V_1\\dfrac{T_2}{T_1} = ${show(v1)} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(v2, c.vu, 3)}$.`,
            `$T_1 = ${show(T1)}\\ \\mathrm{K}$，$T_2 = ${show(T2)}\\ \\mathrm{K}$，所以 $V_2 = V_1\\dfrac{T_2}{T_1} = ${show(v1)} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(v2, c.vu, 3)}$。`,
          ),
          t(
            `${c.t2 > c.t1 ? "Warmer, so larger" : "Cooler, so smaller"}, as it should be. ✓`,
            `${c.t2 > c.t1 ? "温度升高，体积增大" : "温度降低，体积减小"}，符合规律。✓`,
          ),
        ),
      });
    }
    const v2 = n(c.v2 ?? "1");
    const T2 = T1.mul(v2).div(v1);
    const t2 = T2.sub(n(273));
    return quantityProblem({
      prompt: t(
        `${pre.en} At what Celsius temperature is its volume $${qty(v2, c.vu)}$?`,
        `${pre["zh-CN"]}温度为多少摄氏度时体积为 $${qty(v2, c.vu)}$？`,
      ),
      answer: t2,
      unit: "°C",
      strict: true,
      mistakes: [
        { value: T2, why: t("That is in kelvin; subtract 273 for Celsius.", "那是热力学温度，减去 273 才是摄氏温度。") },
        { value: n(c.t1).mul(v2).div(v1), why: t("Use kelvin temperatures in the ratio.", "比例式中要用热力学温度。") },
      ],
      solution: withCheck(
        t(
          `$T_2 = T_1\\dfrac{V_2}{V_1} = ${show(T1)} \\times \\dfrac{${show(v2)}}{${show(v1)}} = ${qty(T2, "K")}$, so $t_2 = ${show(T2)} - 273 = ${qty(t2, "°C")}$.`,
          `$T_2 = T_1\\dfrac{V_2}{V_1} = ${show(T1)} \\times \\dfrac{${show(v2)}}{${show(v1)}} = ${qty(T2, "K")}$，所以 $t_2 = ${show(T2)} - 273 = ${qty(t2, "°C")}$。`,
        ),
        t(
          `$V/T$ is the same at both states: $${show(v1)}/${show(T1)} = ${show(v2)}/${show(T2)}$. ✓`,
          `两个状态的 $V/T$ 相同：$${show(v1)}/${show(T1)} = ${show(v2)}/${show(T2)}$。✓`,
        ),
      ),
    });
  },
};

const lineCases: readonly { kind: "V" | "p"; tA: number; yA: number; tB: number }[] = [
  { kind: "V", tA: 300, yA: 2, tB: 450 },
  { kind: "p", tA: 300, yA: 1.5, tB: 500 },
  { kind: "V", tA: 400, yA: 4, tB: 250 },
  { kind: "p", tA: 200, yA: 2, tB: 500 },
  { kind: "V", tA: 250, yA: 2.5, tB: 550 },
  { kind: "p", tA: 400, yA: 3, tB: 300 },
  { kind: "V", tA: 300, yA: 3, tB: 500 },
  { kind: "p", tA: 250, yA: 1, tB: 600 },
  { kind: "V", tA: 500, yA: 4, tB: 350 },
  { kind: "p", tA: 300, yA: 2.5, tB: 420 },
  { kind: "V", tA: 200, yA: 1, tB: 450 },
  { kind: "p", tA: 500, yA: 4, tB: 200 },
];

const lineGraphKP: KnowledgePointDef = {
  id: "v-t-and-p-t-graphs",
  title: t("V–T and p–T graphs", "V-T 图像和 p-T 图像"),
  explanation: t(
    `Against **thermodynamic temperature**, both laws give **straight lines through the origin**:

- at constant pressure, $V = CT$: the **V–T** line is an **isobar**; a steeper isobar means a **lower** pressure;
- at constant volume, $p = CT$: the **p–T** line is an **isochore**; a steeper isochore means a **smaller** volume.

To find a value on such a line, read one point and use proportion: $V_B = V_A\\dfrac{T_B}{T_A}$.

Against Celsius temperature the same lines would cross the axis at $-273\\ ^\\circ\\mathrm{C}$, not at the origin.

> **Watch out.** Proportion works with kelvin only.`,
    `以**热力学温度**为横轴，两个定律的图像都是**过原点的直线**：

- 压强不变时 $V = CT$：**V-T** 图线叫**等压线**，斜率越大压强**越小**；
- 体积不变时 $p = CT$：**p-T** 图线叫**等容线**，斜率越大体积**越小**。

求直线上另一点的值，先读出一个点再按比例：$V_B = V_A\\dfrac{T_B}{T_A}$。

若横轴用摄氏温度，这些直线的延长线交横轴于 $-273\\ ^\\circ\\mathrm{C}$，而不过原点。

> **注意。** 按比例计算只能用热力学温度。`,
  ),
  generate(rng) {
    const c = rng.cycle(lineCases);
    const isV = c.kind === "V";
    const slope = c.yA / c.tA;
    const end: [number, number] = slope * 600 <= 5 ? [600, slope * 600] : [5 / slope, 5];
    const svg = graph(
      {
        xMax: 600,
        xStep: 50,
        yMin: 0,
        yMax: 5,
        yStep: 0.5,
        xName: "T/K",
        yName: isV ? "V/L" : "p/(10⁵ Pa)",
        xLabelEvery: 2,
        yLabelEvery: 2,
      },
      [
        {
          kind: "line",
          points: [
            [0, 0],
            [Math.round(end[0] * 100) / 100, Math.round(end[1] * 1000) / 1000],
          ],
          accent: true,
        },
        { kind: "guide", at: [c.tA, c.yA] },
        { kind: "point", at: [c.tA, c.yA], label: "A", dir: "nw" },
      ],
    );
    const yB = n(c.yA).mul(n(c.tB)).div(n(c.tA));
    const answer = isV ? yB : yB.mul(P5);
    const unit = isV ? "L" : "Pa";
    return {
      ...quantityProblem({
        prompt: isV
          ? t(
              `The graph shows volume against thermodynamic temperature for a fixed mass of gas at constant pressure. What is its volume at $${c.tB}\\ \\mathrm{K}$?`,
              `图像是一定质量的气体在压强不变时体积随热力学温度变化的关系。$${c.tB}\\ \\mathrm{K}$ 时它的体积是多少？`,
            )
          : t(
              `The graph shows pressure against thermodynamic temperature for a fixed mass of gas at constant volume. What is its pressure at $${c.tB}\\ \\mathrm{K}$?`,
              `图像是一定质量的气体在体积不变时压强随热力学温度变化的关系。$${c.tB}\\ \\mathrm{K}$ 时它的压强是多少？`,
            ),
        answer,
        unit,
        sigFigs: 3,
        mistakes: [
          {
            value: isV ? n(c.yA).mul(n(c.tA)).div(n(c.tB)) : n(c.yA).mul(n(c.tA)).div(n(c.tB)).mul(P5),
            why: t("The line goes through the origin: proportional, not inverse.", "图线过原点，是正比，不是反比。"),
          },
          ...(isV ? [] : [{ value: yB, why: t("The axis is in units of 10⁵ Pa.", "纵轴单位是 10⁵ Pa。") }]),
        ],
        solution: withCheck(
          t(
            `Point A: $T_A = ${c.tA}\\ \\mathrm{K}$, ${isV ? `$V_A = ${show(n(c.yA))}\\ \\mathrm{L}$` : `$p_A = ${show(n(c.yA))} \\times 10^5\\ \\mathrm{Pa}$`}. The line passes through the origin, so ${isV ? "V" : "p"} is proportional to $T$: ${isV ? `$V = V_A\\dfrac{T}{T_A}` : `$p = p_A\\dfrac{T}{T_A}`} = ${show(n(c.yA))} \\times \\dfrac{${c.tB}}{${c.tA}}${isV ? "" : " \\times 10^5"} = ${qty(answer, unit, 3)}$.`,
            `A 点 $T_A = ${c.tA}\\ \\mathrm{K}$，${isV ? `$V_A = ${show(n(c.yA))}\\ \\mathrm{L}$` : `$p_A = ${show(n(c.yA))} \\times 10^5\\ \\mathrm{Pa}$`}。图线过原点，${isV ? "V" : "p"} 与 $T$ 成正比：${isV ? `$V = V_A\\dfrac{T}{T_A}` : `$p = p_A\\dfrac{T}{T_A}`} = ${show(n(c.yA))} \\times \\dfrac{${c.tB}}{${c.tA}}${isV ? "" : " \\times 10^5"} = ${qty(answer, unit, 3)}$。`,
          ),
          t(
            `${c.tB > c.tA ? "A higher temperature gives a larger value" : "A lower temperature gives a smaller value"}, along the line. ✓`,
            `${c.tB > c.tA ? "温度更高，数值更大" : "温度更低，数值更小"}，与图线一致。✓`,
          ),
        ),
      }),
      figure: fig(
        svg,
        `${isV ? "Volume in litres" : "Pressure in units of 10⁵ Pa"} against thermodynamic temperature in kelvin: a straight line through the origin, with point A at T = ${c.tA} K, ${isV ? "V" : "p"} = ${c.yA} marked by dashed guides.`,
        `${isV ? "体积（单位 L）" : "压强（单位 10⁵ Pa）"}随热力学温度（单位 K）变化的过原点直线，A 点 T = ${c.tA} K、${isV ? "V" : "p"} = ${c.yA}，用虚线标出。`,
      ),
    };
  },
};

/** charlesAndGayLussacsLaws teaches the constant-volume and constant-pressure gas laws and their graphs. */
export const charlesAndGayLussacsLaws: TopicDef = {
  id: "charles-and-gay-lussacs-laws",
  title: t("Constant Volume and Constant Pressure", "气体的等压变化和等容变化"),
  summary: t(
    "Use p/T = constant at constant volume and V/T = constant at constant pressure, in kelvin, and read values from V–T and p–T graphs.",
    "用热力学温度计算等容变化 p/T = 常量和等压变化 V/T = 常量，并从 V-T、p-T 图像中读数计算。",
  ),
  strand: "thermal",
  prerequisites: ["boyles-law"],
  encompasses: [{ topic: "boyles-law", weight: 0.2 }],
  intro: t(
    `A football pumped hard on a warm afternoon goes soft on a cold night; a dented table-tennis ball pops back out in hot water. Temperature changes the pressure or the volume of a gas.

In the late 1700s and early 1800s, Charles and Gay-Lussac found that, measured from absolute zero, the change is simple: **proportion**.

In this lesson we use the constant-volume and constant-pressure laws and read their straight-line graphs.`,
    `白天打足气的足球到了寒冷的夜晚会变软；瘪了的乒乓球放进热水里会鼓起来。温度会改变气体的压强或体积。

18 世纪末到 19 世纪初，查理和盖-吕萨克发现：用热力学温度来衡量，这种变化非常简单——**成正比**。

这节课运用等容变化和等压变化的规律，并读懂它们的直线图像。`,
  ),
  knowledgePoints: [isochoricKP, isobaricKP, lineGraphKP],
};

// The ideal gas law

const combinedCases: readonly { what: Text; p1: string; v1: string; t1: number; p2?: string; v2?: string; t2?: number }[] = [
  { what: t("The helium in a weather balloon", "探空气球内的氦气"), p1: "1.0", v1: "4.0", t1: 27, p2: "0.5", t2: -33 },
  { what: t("The air in an engine cylinder", "发动机气缸内的空气"), p1: "1.0", v1: "0.8", t1: 47, v2: "0.1", t2: 527 },
  { what: t("A fixed mass of gas", "一定质量的气体"), p1: "2.0", v1: "3.0", t1: 27, p2: "1.5", v2: "5.0" },
  { what: t("The air in a cylinder", "气缸内的空气"), p1: "1.0", v1: "10", t1: 27, p2: "2.0", t2: 87 },
  { what: t("The gas in a container with a movable wall", "容积可变的容器内的气体"), p1: "1.2", v1: "5", t1: -3, v2: "6", t2: 87 },
  { what: t("A fixed mass of nitrogen", "一定质量的氮气"), p1: "1.0", v1: "2", t1: 27, p2: "3", v2: "1" },
  { what: t("A bubble rising through warm water", "在温水中上升的气泡"), p1: "0.9", v1: "20", t1: 7, p2: "1.2", t2: 77 },
  { what: t("The gas in a cylinder", "气缸内的气体"), p1: "3.0", v1: "1.5", t1: 127, v2: "3.0", t2: -73 },
  { what: t("A fixed mass of air", "一定质量的空气"), p1: "1.0", v1: "3", t1: 27, p2: "0.6", v2: "4" },
  { what: t("The gas in a balloon", "气球内的气体"), p1: "1.5", v1: "8", t1: 27, p2: "1.0", t2: -23 },
  { what: t("The gas in a sealed syringe", "密封注射器内的气体"), p1: "2.0", v1: "2.5", t1: 17, v2: "2", t2: 77 },
  { what: t("A fixed mass of oxygen", "一定质量的氧气"), p1: "1.0", v1: "1.2", t1: 27, p2: "4.0", v2: "0.4" },
];

const combinedKP: KnowledgePointDef = {
  id: "combined-gas-law",
  title: t("The combined gas law", "理想气体状态方程的应用"),
  explanation: t(
    `When pressure, volume and temperature all change for a **fixed mass** of gas, the three laws combine into the **equation of state of an ideal gas**:

$$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}.$$

Each of the three laws is the special case with one quantity fixed. Use kelvin for $T$ (here $T = t + 273\\ \\mathrm{K}$); $p$ and $V$ may be in any units that match on both sides.

> **Watch out.** Write the three quantities of each state in a table first, then solve for the one that is missing.`,
    `一定质量的气体压强、体积、温度都变化时，三个实验定律合成**理想气体状态方程**：

$$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}。$$

三个实验定律都是它在某个量不变时的特例。$T$ 用热力学温度（这里取 $T = t + 273\\ \\mathrm{K}$）；$p$、$V$ 两边单位一致即可。

> **注意。** 先把两个状态的 p、V、T 列成表，再求未知量。`,
  ),
  generate(rng) {
    const c = rng.cycle(combinedCases);
    const p1 = n(c.p1).mul(P5);
    const v1 = n(c.v1);
    const T1 = toK(c.t1);
    const state1 = t(
      `${c.what.en} has pressure $${qty(p1, "Pa")}$, volume $${qty(v1, "L")}$ and temperature $${c.t1}\\ ^\\circ\\mathrm{C}$.`,
      `${c.what["zh-CN"]}压强为 $${qty(p1, "Pa")}$，体积为 $${qty(v1, "L")}$，温度为 $${c.t1}\\ ^\\circ\\mathrm{C}$。`,
    );
    const k = t("Take $T = t + 273\\ \\mathrm{K}$.", "取 $T = t + 273\\ \\mathrm{K}$。");
    const C = p1.mul(v1).div(T1);
    if (c.t2 === undefined) {
      const p2 = n(c.p2 ?? "1").mul(P5);
      const v2 = n(c.v2 ?? "1");
      const T2 = p2.mul(v2).div(C);
      const t2 = T2.sub(n(273));
      return quantityProblem({
        prompt: t(
          `${state1.en} Its pressure becomes $${qty(p2, "Pa")}$ and its volume $${qty(v2, "L")}$. What is its temperature in degrees Celsius? ${k.en}`,
          `${state1["zh-CN"]}压强变为 $${qty(p2, "Pa")}$、体积变为 $${qty(v2, "L")}$ 时，温度是多少摄氏度？${k["zh-CN"]}`,
        ),
        answer: t2,
        unit: "°C",
        strict: true,
        mistakes: [{ value: T2, why: t("That is in kelvin; subtract 273.", "那是热力学温度，要减去 273。") }],
        solution: withCheck(
          t(
            `$T_2 = T_1\\dfrac{p_2V_2}{p_1V_1} = ${show(T1)} \\times \\dfrac{${show(n(c.p2 ?? "1"))} \\times ${show(v2)}}{${show(n(c.p1))} \\times ${show(v1)}} = ${qty(T2, "K")}$, so $t_2 = ${qty(t2, "°C")}$.`,
            `$T_2 = T_1\\dfrac{p_2V_2}{p_1V_1} = ${show(T1)} \\times \\dfrac{${show(n(c.p2 ?? "1"))} \\times ${show(v2)}}{${show(n(c.p1))} \\times ${show(v1)}} = ${qty(T2, "K")}$，所以 $t_2 = ${qty(t2, "°C")}$。`,
          ),
          t(`$\\dfrac{p_2V_2}{T_2}$ equals $\\dfrac{p_1V_1}{T_1}$. ✓`, `$\\dfrac{p_2V_2}{T_2}$ 等于 $\\dfrac{p_1V_1}{T_1}$。✓`),
        ),
      });
    }
    const T2 = toK(c.t2);
    if (c.v2 === undefined) {
      const p2 = n(c.p2 ?? "1").mul(P5);
      const v2 = C.mul(T2).div(p2);
      return quantityProblem({
        prompt: t(
          `${state1.en} Its pressure becomes $${qty(p2, "Pa")}$ and its temperature $${c.t2}\\ ^\\circ\\mathrm{C}$. What is its volume? ${k.en}`,
          `${state1["zh-CN"]}压强变为 $${qty(p2, "Pa")}$、温度变为 $${c.t2}\\ ^\\circ\\mathrm{C}$ 时，体积是多少？${k["zh-CN"]}`,
        ),
        answer: v2,
        unit: "L",
        sigFigs: 3,
        mistakes: [{ value: v1.mul(p1).div(p2), why: t("The temperature changes too; include T₂/T₁.", "温度也变了，还要乘 T₂/T₁。") }],
        solution: withCheck(
          t(
            `$V_2 = V_1\\dfrac{p_1}{p_2}\\dfrac{T_2}{T_1} = ${show(v1)} \\times \\dfrac{${show(n(c.p1))}}{${show(n(c.p2 ?? "1"))}} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(v2, "L", 3)}$.`,
            `$V_2 = V_1\\dfrac{p_1}{p_2}\\dfrac{T_2}{T_1} = ${show(v1)} \\times \\dfrac{${show(n(c.p1))}}{${show(n(c.p2 ?? "1"))}} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(v2, "L", 3)}$。`,
          ),
          t(`$\\dfrac{p_2V_2}{T_2}$ equals $\\dfrac{p_1V_1}{T_1}$. ✓`, `$\\dfrac{p_2V_2}{T_2}$ 等于 $\\dfrac{p_1V_1}{T_1}$。✓`),
        ),
      });
    }
    const v2 = n(c.v2);
    const p2 = C.mul(T2).div(v2);
    return quantityProblem({
      prompt: t(
        `${state1.en} Its volume becomes $${qty(v2, "L")}$ and its temperature $${c.t2}\\ ^\\circ\\mathrm{C}$. What is its pressure? ${k.en}`,
        `${state1["zh-CN"]}体积变为 $${qty(v2, "L")}$、温度变为 $${c.t2}\\ ^\\circ\\mathrm{C}$ 时，压强是多少？${k["zh-CN"]}`,
      ),
      answer: p2,
      unit: "Pa",
      sigFigs: 3,
      mistakes: [{ value: p1.mul(v1).div(v2), why: t("The temperature changes too; include T₂/T₁.", "温度也变了，还要乘 T₂/T₁。") }],
      solution: withCheck(
        t(
          `$p_2 = p_1\\dfrac{V_1}{V_2}\\dfrac{T_2}{T_1} = ${show(p1)} \\times \\dfrac{${show(v1)}}{${show(v2)}} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(p2, "Pa", 3)}$.`,
          `$p_2 = p_1\\dfrac{V_1}{V_2}\\dfrac{T_2}{T_1} = ${show(p1)} \\times \\dfrac{${show(v1)}}{${show(v2)}} \\times \\dfrac{${show(T2)}}{${show(T1)}} = ${qty(p2, "Pa", 3)}$。`,
        ),
        t(`$\\dfrac{p_2V_2}{T_2}$ equals $\\dfrac{p_1V_1}{T_1}$. ✓`, `$\\dfrac{p_2V_2}{T_2}$ 等于 $\\dfrac{p_1V_1}{T_1}$。✓`),
      ),
    });
  },
};

const R = n("8.31");
const idealCases: readonly { ask: "n" | "p" | "V" | "T"; nm?: string; p?: string; V?: string; T?: string }[] = [
  { ask: "n", p: "1.0e5", V: "0.0249", T: "300" },
  { ask: "p", nm: "2", V: "0.05", T: "300" },
  { ask: "V", nm: "0.5", p: "2.0e5", T: "400" },
  { ask: "T", nm: "1", p: "1.0e5", V: "0.03" },
  { ask: "n", p: "2.0e5", V: "0.01", T: "320" },
  { ask: "p", nm: "0.2", V: "0.004", T: "350" },
  { ask: "V", nm: "3", p: "1.0e5", T: "273" },
  { ask: "T", nm: "0.4", p: "1.5e5", V: "0.008" },
  { ask: "n", p: "5.0e6", V: "0.04", T: "290" },
  { ask: "p", nm: "1.5", V: "0.025", T: "280" },
  { ask: "V", nm: "0.1", p: "5.0e4", T: "250" },
  { ask: "T", nm: "2", p: "3.0e5", V: "0.02" },
];

const idealKP: KnowledgePointDef = {
  id: "ideal-gas-equation",
  title: t("pV = nRT", "pV = nRT"),
  explanation: t(
    `For $n$ moles of an **ideal gas**,

$$pV = nRT, \\qquad R = 8.31\\ \\mathrm{J/(mol \\cdot K)}.$$

Use **SI units**: $p$ in pascals, $V$ in cubic metres, $T$ in kelvin. Then $pV$ is in joules.

An **ideal gas** obeys the gas laws exactly: its molecules have no size and exert no forces except in collisions. Real gases behave nearly so at ordinary pressures and temperatures not too low.

> **Watch out.** $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$; using litres with $R = 8.31$ gives an answer a thousand times wrong.`,
    `$n$ 摩尔**理想气体**满足

$$pV = nRT，\\qquad R = 8.31\\ \\mathrm{J/(mol \\cdot K)}。$$

要用**国际单位**：$p$ 用 Pa，$V$ 用 m³，$T$ 用 K，这样 $pV$ 的单位是 J。

**理想气体**严格遵守气体实验定律：分子本身没有大小，除碰撞外没有相互作用。在压强不太大、温度不太低时，实际气体可以看成理想气体。

> **注意。** $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$；用升代入 $R = 8.31$ 会错一千倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(idealCases);
    const R831 = "R = 8.31\\ \\mathrm{J/(mol \\cdot K)}";
    const take = t(`Take $${R831}$.`, `取 $${R831}$。`);
    if (c.ask === "n") {
      const p = n(c.p ?? "1"),
        V = n(c.V ?? "1"),
        T = n(c.T ?? "1");
      const ans = p.mul(V).div(R.mul(T));
      return quantityProblem({
        prompt: t(
          `A gas at $${qty(p, "Pa")}$ and $${qty(T, "K")}$ fills $${qty(V, "m^3")}$. How many moles of gas are there? ${take.en}`,
          `压强为 $${qty(p, "Pa")}$、温度为 $${qty(T, "K")}$ 的气体体积为 $${qty(V, "m^3")}$。气体的物质的量是多少？${take["zh-CN"]}`,
        ),
        answer: ans,
        unit: "mol",
        sigFigs: 3,
        mistakes: [{ value: p.mul(V).mul(T).div(R), why: t("n = pV/(RT): divide by T.", "n = pV/(RT)，要除以 T。") }],
        solution: withCheck(
          t(
            `$n = \\dfrac{pV}{RT} = \\dfrac{${show(p)} \\times ${show(V)}}{8.31 \\times ${show(T)}} = ${qty(ans, "mol", 3)}$.`,
            `$n = \\dfrac{pV}{RT} = \\dfrac{${show(p)} \\times ${show(V)}}{8.31 \\times ${show(T)}} = ${qty(ans, "mol", 3)}$。`,
          ),
          t(`$nRT \\approx ${show(p.mul(V))}\\ \\mathrm{J} = pV$. ✓`, `$nRT \\approx ${show(p.mul(V))}\\ \\mathrm{J} = pV$。✓`),
        ),
      });
    }
    if (c.ask === "p") {
      const nm = n(c.nm ?? "1"),
        V = n(c.V ?? "1"),
        T = n(c.T ?? "1");
      const ans = nm.mul(R).mul(T).div(V);
      return quantityProblem({
        prompt: t(
          `$${show(nm)}\\ \\mathrm{mol}$ of gas at $${qty(T, "K")}$ fills a container of $${qty(V, "m^3")}$. What is its pressure? ${take.en}`,
          `$${show(nm)}\\ \\mathrm{mol}$ 气体在 $${qty(T, "K")}$ 时充满容积为 $${qty(V, "m^3")}$ 的容器。它的压强是多少？${take["zh-CN"]}`,
        ),
        answer: ans,
        unit: "Pa",
        sigFigs: 3,
        mistakes: [{ value: nm.mul(R).mul(T).mul(V), why: t("p = nRT/V: divide by V.", "p = nRT/V，要除以 V。") }],
        solution: withCheck(
          t(
            `$p = \\dfrac{nRT}{V} = \\dfrac{${show(nm)} \\times 8.31 \\times ${show(T)}}{${show(V)}} = ${qty(ans, "Pa", 3)}$.`,
            `$p = \\dfrac{nRT}{V} = \\dfrac{${show(nm)} \\times 8.31 \\times ${show(T)}}{${show(V)}} = ${qty(ans, "Pa", 3)}$。`,
          ),
          t(
            `$pV \\approx ${show(nm.mul(R).mul(T))}\\ \\mathrm{J} = nRT$. ✓`,
            `$pV \\approx ${show(nm.mul(R).mul(T))}\\ \\mathrm{J} = nRT$。✓`,
          ),
        ),
      });
    }
    if (c.ask === "V") {
      const nm = n(c.nm ?? "1"),
        p = n(c.p ?? "1"),
        T = n(c.T ?? "1");
      const ans = nm.mul(R).mul(T).div(p);
      return quantityProblem({
        prompt: t(
          `What volume do $${show(nm)}\\ \\mathrm{mol}$ of gas occupy at $${qty(p, "Pa")}$ and $${qty(T, "K")}$? ${take.en}`,
          `$${show(nm)}\\ \\mathrm{mol}$ 气体在 $${qty(p, "Pa")}$、$${qty(T, "K")}$ 时体积是多少？${take["zh-CN"]}`,
        ),
        answer: ans,
        unit: "m^3",
        sigFigs: 3,
        mistakes: [
          {
            value: ans.mul(n(1000)),
            unit: "m^3",
            why: t("That is the number of litres; the SI answer is in m³.", "那是升的数值，国际单位是 m³。"),
          },
        ],
        solution: withCheck(
          t(
            `$V = \\dfrac{nRT}{p} = \\dfrac{${show(nm)} \\times 8.31 \\times ${show(T)}}{${show(p)}} = ${qty(ans, "m^3", 3)}$.`,
            `$V = \\dfrac{nRT}{p} = \\dfrac{${show(nm)} \\times 8.31 \\times ${show(T)}}{${show(p)}} = ${qty(ans, "m^3", 3)}$。`,
          ),
          t(
            `That is $${show(ans.mul(n(1000)), 3)}\\ \\mathrm{L}$, a sensible size. ✓`,
            `即 $${show(ans.mul(n(1000)), 3)}\\ \\mathrm{L}$，大小合理。✓`,
          ),
        ),
      });
    }
    const nm = n(c.nm ?? "1"),
      p = n(c.p ?? "1"),
      V = n(c.V ?? "1");
    const ans = p.mul(V).div(nm.mul(R));
    return quantityProblem({
      prompt: t(
        `$${show(nm)}\\ \\mathrm{mol}$ of gas fills $${qty(V, "m^3")}$ at a pressure of $${qty(p, "Pa")}$. What is its temperature, in kelvin? ${take.en}`,
        `$${show(nm)}\\ \\mathrm{mol}$ 气体体积为 $${qty(V, "m^3")}$、压强为 $${qty(p, "Pa")}$。它的热力学温度是多少？${take["zh-CN"]}`,
      ),
      answer: ans,
      unit: "K",
      sigFigs: 3,
      strict: true,
      mistakes: [
        {
          value: ans.sub(n(273)),
          unit: "K",
          why: t("The equation gives kelvin directly; do not subtract 273.", "方程直接给出热力学温度，不要减 273。"),
        },
      ],
      solution: withCheck(
        t(
          `$T = \\dfrac{pV}{nR} = \\dfrac{${show(p)} \\times ${show(V)}}{${show(nm)} \\times 8.31} = ${qty(ans, "K", 3)}$.`,
          `$T = \\dfrac{pV}{nR} = \\dfrac{${show(p)} \\times ${show(V)}}{${show(nm)} \\times 8.31} = ${qty(ans, "K", 3)}$。`,
        ),
        t(`$nRT \\approx ${show(p.mul(V))}\\ \\mathrm{J} = pV$. ✓`, `$nRT \\approx ${show(p.mul(V))}\\ \\mathrm{J} = pV$。✓`),
      ),
    });
  },
};

const kB = n("1.38e-23");
const countCases: readonly { what: Text; p: string; V: string; T: string }[] = [
  { what: t("A classroom", "一间教室"), p: "1.0e5", V: "200", T: "300" },
  { what: t("One cubic centimetre of air", "1 cm³ 的空气"), p: "1.0e5", V: "1e-6", T: "273" },
  { what: t("A vacuum chamber", "一个真空室"), p: "1.0e-3", V: "0.5", T: "300" },
  { what: t("A car tyre", "一个汽车轮胎"), p: "2.5e5", V: "0.03", T: "290" },
  { what: t("One breath of air", "一次呼吸的空气"), p: "1.0e5", V: "5e-4", T: "310" },
  { what: t("An old television tube", "一个老式显像管"), p: "1.0e-6", V: "0.02", T: "300" },
  { what: t("A soft drink bottle of air", "一个饮料瓶中的空气"), p: "1.0e5", V: "5e-4", T: "280" },
  { what: t("A diving cylinder", "一个潜水气瓶"), p: "2.0e7", V: "0.012", T: "300" },
  { what: t("A balloon", "一个气球"), p: "1.1e5", V: "0.004", T: "300" },
  { what: t("The gas in a light bulb", "灯泡中的气体"), p: "8.0e4", V: "1e-4", T: "350" },
  { what: t("A laboratory flask", "一个实验室烧瓶"), p: "1.0e5", V: "2.5e-4", T: "250" },
  { what: t("A room", "一个房间"), p: "1.0e5", V: "50", T: "290" },
];

const countKP: KnowledgePointDef = {
  id: "number-of-molecules-in-a-gas",
  title: t("Counting gas molecules: pV = NkT", "气体分子数：pV = NkT"),
  explanation: t(
    `Writing $n = N/N_\\mathrm{A}$ in $pV = nRT$ gives the equation in terms of the **number of molecules** $N$:

$$pV = NkT, \\qquad k = \\frac{R}{N_\\mathrm{A}} = 1.38 \\times 10^{-23}\\ \\mathrm{J/K},$$

where $k$ is **Boltzmann's constant**. So $N = \\dfrac{pV}{kT}$.

> **Watch out.** Use SI units throughout: $V$ in $\\mathrm{m^3}$, $T$ in K.`,
    `把 $n = N/N_\\mathrm{A}$ 代入 $pV = nRT$，得到用**分子数** $N$ 表示的形式：

$$pV = NkT，\\qquad k = \\frac{R}{N_\\mathrm{A}} = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}，$$

$k$ 叫**玻尔兹曼常量**。所以 $N = \\dfrac{pV}{kT}$。

> **注意。** 全部用国际单位：$V$ 用 m³，$T$ 用 K。`,
  ),
  generate(rng) {
    const c = rng.cycle(countCases);
    const p = n(c.p),
      V = n(c.V),
      T = n(c.T);
    const N = p.mul(V).div(kB.mul(T));
    return quantityProblem({
      prompt: t(
        `${c.what.en} has a volume of $${qty(V, "m^3")}$, holding gas at $${qty(p, "Pa")}$ and $${qty(T, "K")}$. About how many molecules are in it? Take $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$.`,
        `${c.what["zh-CN"]}的容积为 $${qty(V, "m^3")}$，其中气体压强为 $${qty(p, "Pa")}$、温度为 $${qty(T, "K")}$。其中大约有多少个分子？取 $k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}$。`,
      ),
      answer: N,
      unit: "",
      sigFigs: 2,
      mistakes: [
        { value: p.mul(V).div(R.mul(T)), why: t("That is the number of moles; use k, not R.", "那是物质的量，要用 k 而不是 R。") },
        { value: p.mul(V).mul(T).div(kB), why: t("N = pV/(kT): divide by T.", "N = pV/(kT)，要除以 T。") },
      ],
      solution: withCheck(
        t(
          `$N = \\dfrac{pV}{kT} = \\dfrac{${show(p)} \\times ${show(V)}}{1.38 \\times 10^{-23} \\times ${show(T)}} = ${show(N, 2)}$.`,
          `$N = \\dfrac{pV}{kT} = \\dfrac{${show(p)} \\times ${show(V)}}{1.38 \\times 10^{-23} \\times ${show(T)}} = ${show(N, 2)}$。`,
        ),
        t(
          `In moles, $N/N_\\mathrm{A} = ${show(N.div(NA), 2)}\\ \\mathrm{mol} = pV/(RT)$. ✓`,
          `换成物质的量 $N/N_\\mathrm{A} = ${show(N.div(NA), 2)}\\ \\mathrm{mol} = pV/(RT)$。✓`,
        ),
      ),
    });
  },
};

/** idealGasLaw teaches the equation of state of an ideal gas in its three forms. */
export const idealGasLaw: TopicDef = {
  id: "ideal-gas-law",
  title: t("The Ideal Gas Law", "理想气体状态方程"),
  summary: t(
    "Use p₁V₁/T₁ = p₂V₂/T₂ when pressure, volume and temperature all change, pV = nRT for an amount of gas, and pV = NkT for a number of molecules.",
    "压强、体积、温度都变化时用 p₁V₁/T₁ = p₂V₂/T₂，用 pV = nRT 计算物质的量，用 pV = NkT 计算分子数。",
  ),
  strand: "thermal",
  prerequisites: ["charles-and-gay-lussacs-laws"],
  encompasses: [{ topic: "charles-and-gay-lussacs-laws", weight: 0.2 }],
  intro: t(
    `A weather balloon rises into thin, cold air: its pressure falls, its temperature falls, and its volume grows several times. No single gas law covers a change like that.

Put the three laws together and they become one equation, the **equation of state of an ideal gas**. Written with moles or with molecules, it connects what we measure to how many particles there are.

In this lesson we use the ideal gas law in its three forms.`,
    `探空气球升入稀薄寒冷的高空：压强降低，温度降低，体积却增大好几倍。单独一个气体实验定律无法描述这样的变化。

把三个实验定律合在一起，就得到**理想气体状态方程**。用物质的量或分子数来写，它把我们测得的量与粒子的数目联系起来。

这节课运用理想气体状态方程的三种形式。`,
  ),
  knowledgePoints: [combinedKP, idealKP, countKP],
};

// Gas columns: mercury in tubes and pistons in cylinders

type TubeOpen = "up" | "down" | "side";
const p0Hg = 76;
const openText: Record<TubeOpen, Text> = {
  up: t("with its open end up", "开口向上"),
  down: t("with its open end down", "开口向下"),
  side: t("lying flat", "水平放置"),
};

const trappedCases: readonly (
  | { kind: "tube"; open: TubeOpen; h: number; L: number }
  | { kind: "piston"; open: "up" | "down"; load: boolean; massless?: boolean }
)[] = [
  { kind: "tube", open: "up", h: 10, L: 20 },
  { kind: "piston", open: "up", load: false },
  { kind: "tube", open: "down", h: 15, L: 25 },
  { kind: "piston", open: "down", load: false },
  { kind: "tube", open: "side", h: 20, L: 18 },
  { kind: "piston", open: "up", load: true },
  { kind: "tube", open: "up", h: 24, L: 15 },
  { kind: "tube", open: "up", h: 16, L: 24 },
  { kind: "tube", open: "down", h: 6, L: 30 },
  { kind: "piston", open: "up", load: true, massless: true },
  { kind: "tube", open: "side", h: 8, L: 22 },
  { kind: "tube", open: "down", h: 26, L: 20 },
];

const trappedKP: KnowledgePointDef = {
  id: "pressure-of-trapped-gas",
  title: t("The pressure of a trapped gas", "封闭气体的压强"),
  explanation: t(
    `To find the pressure of a gas shut in by a **column of liquid** or a **piston**, balance the forces on whatever holds it in.

**Mercury column** (pressures in $\\mathrm{cmHg}$, the pressure of a column of mercury that many centimetres high; take $p_0 = 76\\ \\mathrm{cmHg}$):

- open end **up**: the mercury presses down on the gas, $p = p_0 + h$;
- open end **down**: the gas holds the mercury up against the air, $p = p_0 - h$;
- tube **flat**: the mercury only separates them, $p = p_0$.

**Piston** of mass $m$ and area $S$:

- cylinder **upright**, piston on top: $pS = p_0S + mg$, so $p = p_0 + \\dfrac{mg}{S}$;
- cylinder **hanging**, piston underneath: $pS + mg = p_0S$, so $p = p_0 - \\dfrac{mg}{S}$.

A load on the piston adds its weight to $mg$.

> **Watch out.** Only the vertical height of a mercury column counts.`,
    `求被**液柱**或**活塞**封闭的气体压强，要对液柱或活塞进行受力分析。

**水银柱**（压强用 $\\mathrm{cmHg}$ 表示，即多少厘米高水银柱产生的压强；取 $p_0 = 76\\ \\mathrm{cmHg}$）：

- 开口**向上**：水银柱压在气体上，$p = p_0 + h$；
- 开口**向下**：气体和大气共同托住水银柱，$p = p_0 - h$；
- **水平**放置：水银柱只起隔开作用，$p = p_0$。

质量为 $m$、面积为 $S$ 的**活塞**：

- 气缸**开口向上**，活塞在上：$pS = p_0S + mg$，所以 $p = p_0 + \\dfrac{mg}{S}$；
- 气缸**开口向下**悬挂，活塞在下：$pS + mg = p_0S$，所以 $p = p_0 - \\dfrac{mg}{S}$。

活塞上的重物要把它的重力加进 $mg$。

> **注意。** 水银柱只算竖直高度。`,
  ),
  generate(rng) {
    const c = rng.cycle(trappedCases);
    if (c.kind === "tube") {
      const plus = t(`${p0Hg + c.h} cmHg`, `${p0Hg + c.h} cmHg`);
      const minus = t(`${p0Hg - c.h} cmHg`, `${p0Hg - c.h} cmHg`);
      const same = t(`${p0Hg} cmHg`, `${p0Hg} cmHg`);
      const correct = c.open === "up" ? plus : c.open === "down" ? minus : same;
      const all = [
        { text: plus, why: t("Only with the open end up does the mercury press down on the gas.", "只有开口向上时水银柱才压在气体上。") },
        { text: minus, why: t("Only with the open end down does the gas help hold the mercury up.", "只有开口向下时气体才托着水银柱。") },
        {
          text: same,
          why: t("The mercury's weight pushes on the gas unless the tube lies flat.", "除非水平放置，水银柱的重力会影响气体压强。"),
        },
      ];
      return {
        ...choiceProblem(rng, {
          prompt: t(
            `A thin tube closed at one end holds air shut in by a ${c.h} cm column of mercury, ${openText[c.open].en}, as shown. The air pressure is $76\\ \\mathrm{cmHg}$. What is the pressure of the trapped air?`,
            `如图，一端封闭的细管${openText[c.open]["zh-CN"]}，管内用 ${c.h} cm 长的水银柱封闭了一段空气。大气压强为 $76\\ \\mathrm{cmHg}$。封闭空气的压强是多少？`,
          ),
          correct,
          wrong: all.filter((o) => o.text !== correct),
          order: [plus, same, minus],
          solution: withCheck(
            c.open === "up"
              ? t(
                  `The mercury rests on the air: $p = p_0 + h = 76 + ${c.h} = ${p0Hg + c.h}\\ \\mathrm{cmHg}$.`,
                  `水银柱压在空气上：$p = p_0 + h = 76 + ${c.h} = ${p0Hg + c.h}\\ \\mathrm{cmHg}$。`,
                )
              : c.open === "down"
                ? t(
                    `The air and the trapped gas hold the mercury up: $p + h = p_0$, $p = 76 - ${c.h} = ${p0Hg - c.h}\\ \\mathrm{cmHg}$.`,
                    `封闭气体和水银柱共同与大气平衡：$p + h = p_0$，$p = 76 - ${c.h} = ${p0Hg - c.h}\\ \\mathrm{cmHg}$。`,
                  )
                : t(
                    "Lying flat, the mercury's weight acts sideways on neither: $p = p_0 = 76\\ \\mathrm{cmHg}$.",
                    "水平放置时水银柱的重力不影响两侧：$p = p_0 = 76\\ \\mathrm{cmHg}$。",
                  ),
            t("Balance the forces on the mercury column. ✓", "对水银柱受力平衡检验。✓"),
          ),
        }),
        figure: fig(
          mercuryTube({ open: c.open, air: c.L, mercury: c.h, airLabel: `${c.L} cm`, mercuryLabel: `${c.h} cm` }),
          `A thin tube closed at one end, ${openText[c.open].en}, with a ${c.L} cm column of air at the closed end and a ${c.h} cm column of mercury next to it.`,
          `一端封闭的细管${openText[c.open]["zh-CN"]}，封闭端有 ${c.L} cm 长的空气柱，旁边是 ${c.h} cm 长的水银柱。`,
        ),
      };
    }
    const w = c.massless ? "Mg" : c.load ? "(m + M)g" : "mg";
    const plus = t(`$p_0 + \\dfrac{${w}}{S}$`, `$p_0 + \\dfrac{${w}}{S}$`);
    const minus = t(`$p_0 - \\dfrac{${w}}{S}$`, `$p_0 - \\dfrac{${w}}{S}$`);
    const alone = t(`$\\dfrac{${w}}{S}$`, `$\\dfrac{${w}}{S}$`);
    const correct = c.open === "up" ? plus : minus;
    const desc =
      c.open === "up"
        ? c.massless
          ? t(
              "An upright cylinder is closed by a light piston of area S, with a block of mass M resting on it",
              "开口向上的气缸用质量不计、面积为 S 的活塞封闭，活塞上放着质量为 M 的物块",
            )
          : c.load
            ? t(
                "An upright cylinder is closed by a piston of mass m and area S, with a block of mass M resting on it",
                "开口向上的气缸用质量为 m、面积为 S 的活塞封闭，活塞上放着质量为 M 的物块",
              )
            : t("An upright cylinder is closed by a piston of mass m and area S", "开口向上的气缸用质量为 m、面积为 S 的活塞封闭")
        : c.load
          ? t(
              "A cylinder hangs from the ceiling with its open end down, closed by a piston of mass m and area S, and a weight of mass M hangs from the piston",
              "开口向下的气缸悬挂在天花板上，用质量为 m、面积为 S 的活塞封闭，活塞下挂着质量为 M 的重物",
            )
          : t(
              "A cylinder hangs from the ceiling with its open end down, closed by a piston of mass m and area S",
              "开口向下的气缸悬挂在天花板上，用质量为 m、面积为 S 的活塞封闭",
            );
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `${desc.en}, as shown. The piston slides without friction and is at rest; the air pressure is $p_0$. What is the pressure of the gas inside?`,
          `如图，${desc["zh-CN"]}。活塞无摩擦且处于静止，大气压强为 $p_0$。缸内气体的压强是多少？`,
        ),
        correct,
        wrong: [
          {
            text: c.open === "up" ? minus : plus,
            why:
              c.open === "up"
                ? t("The weight on the piston pushes down on the gas, adding to p₀.", "活塞上的重力压在气体上，要加上。")
                : t(
                    "The weight pulls the piston away from the gas, so the gas pressure is below p₀.",
                    "重力把活塞向下拉离气体，气体压强小于 p₀。",
                  ),
          },
          { text: alone, why: t("The air outside also pushes on the piston.", "外部大气也对活塞有压力。") },
        ],
        order: [plus, minus, alone],
        solution: withCheck(
          c.open === "up"
            ? t(
                `On the piston: $pS = p_0S + ${w}$, so $p = p_0 + \\dfrac{${w}}{S}$.`,
                `对活塞：$pS = p_0S + ${w}$，所以 $p = p_0 + \\dfrac{${w}}{S}$。`,
              )
            : t(
                `On the piston: $pS + ${w} = p_0S$, so $p = p_0 - \\dfrac{${w}}{S}$.`,
                `对活塞：$pS + ${w} = p_0S$，所以 $p = p_0 - \\dfrac{${w}}{S}$。`,
              ),
          t("The forces on the piston balance. ✓", "活塞受力平衡。✓"),
        ),
      }),
      figure: fig(
        pistonCylinder({
          open: c.open,
          gas: "p",
          piston: c.massless ? "" : "m",
          area: "S",
          air: "p₀",
          ...(c.load && c.open === "up" && { load: "M" }),
          height: c.open === "up" ? 0.55 : 0.45,
        }),
        c.open === "up"
          ? `An upright cylinder of gas p closed by a piston of area S${c.massless ? "" : " and mass m"}${c.load ? ", a block M on the piston" : ""}; the air outside is at p₀.`
          : "A cylinder hanging open end down from the ceiling, gas p above a piston of mass m and area S; the air outside is at p₀.",
        c.open === "up"
          ? `开口向上的气缸，气体压强为 p，活塞面积为 S${c.massless ? "" : "、质量为 m"}${c.load ? "，活塞上放着物块 M" : ""}；外部大气压为 p₀。`
          : "开口向下悬挂在天花板上的气缸，活塞质量为 m、面积为 S，上方封闭气体压强为 p；外部大气压为 p₀。",
      ),
    };
  },
};

const turnCases: readonly { from: TubeOpen; to: TubeOpen; h: number; L: number }[] = [
  { from: "up", to: "down", h: 19, L: 12 },
  { from: "side", to: "up", h: 19, L: 20 },
  { from: "down", to: "up", h: 16, L: 23 },
  { from: "up", to: "side", h: 24, L: 19 },
  { from: "side", to: "down", h: 16, L: 15 },
  { from: "down", to: "side", h: 19, L: 16 },
  { from: "up", to: "down", h: 4, L: 18 },
  { from: "side", to: "up", h: 24, L: 25 },
  { from: "down", to: "up", h: 24, L: 25 },
  { from: "up", to: "side", h: 16, L: 19 },
  { from: "side", to: "down", h: 19, L: 12 },
  { from: "down", to: "side", h: 4, L: 19 },
];
const pHg = (open: TubeOpen, h: number) => (open === "up" ? p0Hg + h : open === "down" ? p0Hg - h : p0Hg);
const pHgText = (open: TubeOpen, h: number) => (open === "up" ? `76 + ${h}` : open === "down" ? `76 - ${h}` : "76");

const turnKP: KnowledgePointDef = {
  id: "turning-a-tube-of-mercury",
  title: t("Turning a tube with a mercury column", "转动玻璃管时的气柱长度"),
  explanation: t(
    `When a tube with trapped air is turned slowly, the temperature stays the same, so the air obeys **Boyle's law**. With a tube of uniform cross-section, volume is proportional to the length $L$ of the air column:

$$p_1L_1 = p_2L_2.$$

1. Find the pressure in each position from the mercury column: $p_0 + h$, $p_0 - h$ or $p_0$.
2. Then $L_2 = \\dfrac{p_1L_1}{p_2}$.

> **Watch out.** The mercury column keeps its length $h$; only its position changes and with it the pressure.`,
    `缓慢转动封有空气的玻璃管时温度不变，空气遵守**玻意耳定律**。管子粗细均匀，体积与空气柱长度 $L$ 成正比：

$$p_1L_1 = p_2L_2。$$

1. 由水银柱求出每个位置时的压强：$p_0 + h$、$p_0 - h$ 或 $p_0$。
2. 再求 $L_2 = \\dfrac{p_1L_1}{p_2}$。

> **注意。** 水银柱长度 $h$ 不变，变的是它的位置和由此产生的压强。`,
  ),
  generate(rng) {
    const c = rng.cycle(turnCases);
    const p1 = pHg(c.from, c.h);
    const p2 = pHg(c.to, c.h);
    const L2 = n(p1).mul(n(c.L)).div(n(p2));
    return {
      ...quantityProblem({
        prompt: t(
          `A uniform tube closed at one end, ${openText[c.from].en}, holds a ${c.L} cm column of air shut in by a ${c.h} cm column of mercury, as shown. It is slowly turned until it is ${c.to === "side" ? "lying flat" : `upright ${openText[c.to].en}`}; no mercury spills and the temperature does not change. How long is the air column then? The air pressure is $76\\ \\mathrm{cmHg}$.`,
          `如图，一端封闭、粗细均匀的玻璃管${openText[c.from]["zh-CN"]}，管内 ${c.h} cm 长的水银柱封闭着 ${c.L} cm 长的空气柱。将玻璃管缓慢转到${openText[c.to]["zh-CN"]}，水银没有流出，温度不变。此时空气柱多长？大气压强为 $76\\ \\mathrm{cmHg}$。`,
        ),
        answer: L2,
        unit: "cm",
        sigFigs: 3,
        mistakes: [
          {
            value: n(p2).mul(n(c.L)).div(n(p1)),
            why: t("Length is inversely proportional to pressure: L₂ = p₁L₁/p₂.", "长度与压强成反比：L₂ = p₁L₁/p₂。"),
          },
          { value: n(c.L), why: t("The pressure changes as the tube turns, so the length does too.", "转动后压强变了，长度也变。") },
        ],
        solution: withCheck(
          t(
            `Before: $p_1 = ${pHgText(c.from, c.h)} = ${p1}\\ \\mathrm{cmHg}$. After: $p_2 = ${pHgText(c.to, c.h)} = ${p2}\\ \\mathrm{cmHg}$. Boyle: $L_2 = \\dfrac{p_1L_1}{p_2} = \\dfrac{${p1} \\times ${c.L}}{${p2}} = ${qty(L2, "cm", 3)}$.`,
            `转动前 $p_1 = ${pHgText(c.from, c.h)} = ${p1}\\ \\mathrm{cmHg}$，转动后 $p_2 = ${pHgText(c.to, c.h)} = ${p2}\\ \\mathrm{cmHg}$。由玻意耳定律 $L_2 = \\dfrac{p_1L_1}{p_2} = \\dfrac{${p1} \\times ${c.L}}{${p2}} = ${qty(L2, "cm", 3)}$。`,
          ),
          t(
            `${p2 < p1 ? "Lower pressure, longer column" : "Higher pressure, shorter column"}, as it should be. ✓`,
            `${p2 < p1 ? "压强减小，空气柱变长" : "压强增大，空气柱变短"}，符合规律。✓`,
          ),
        ),
      }),
      figure: fig(
        mercuryTube({ open: c.from, air: c.L, mercury: c.h, airLabel: `${c.L} cm`, mercuryLabel: `${c.h} cm` }),
        `A thin tube closed at one end, ${openText[c.from].en}, with a ${c.L} cm column of air at the closed end and a ${c.h} cm column of mercury next to it.`,
        `一端封闭的细管${openText[c.from]["zh-CN"]}，封闭端有 ${c.L} cm 长的空气柱，旁边是 ${c.h} cm 长的水银柱。`,
      ),
    };
  },
};

const pistonCases: readonly { ask: "p" | "h"; open: "up" | "down"; m: number; S: number; M?: number; h?: number; flip?: boolean }[] = [
  { ask: "p", open: "up", m: 10, S: 50 },
  { ask: "h", open: "up", m: 10, S: 50, M: 20, h: 30 },
  { ask: "p", open: "down", m: 10, S: 50 },
  { ask: "h", open: "up", m: 10, S: 50, h: 20, flip: true },
  { ask: "p", open: "up", m: 5, S: 20, M: 15 },
  { ask: "h", open: "up", m: 4, S: 20, M: 16, h: 24 },
  { ask: "p", open: "down", m: 4, S: 40 },
  { ask: "h", open: "up", m: 5, S: 25, h: 18, flip: true },
  { ask: "p", open: "up", m: 2, S: 10, M: 3 },
  { ask: "h", open: "up", m: 20, S: 100, M: 30, h: 35 },
  { ask: "p", open: "down", m: 6, S: 30 },
  { ask: "h", open: "up", m: 8, S: 40, h: 15, flip: true },
];

const pistonKP: KnowledgePointDef = {
  id: "gas-in-a-piston-cylinder",
  title: t("Gas in a cylinder with a piston", "活塞封闭的气体"),
  explanation: t(
    `For a piston of mass $m$ and area $S$ at rest, with the air outside at $p_0$:

- upright cylinder: $p = p_0 + \\dfrac{mg}{S}$; a block of mass $M$ on the piston adds $\\dfrac{Mg}{S}$;
- hanging cylinder, open end down: $p = p_0 - \\dfrac{mg}{S}$.

When a load is added or the cylinder is turned over slowly at constant temperature, the gas obeys **Boyle's law**; with a uniform cylinder, volume is proportional to the height $h$ of the gas column: $p_1h_1 = p_2h_2$.

> **Watch out.** Change the area to square metres: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.`,
    `质量为 $m$、面积为 $S$ 的活塞静止，外部大气压为 $p_0$：

- 开口向上：$p = p_0 + \\dfrac{mg}{S}$；活塞上再放质量为 $M$ 的物块，再加 $\\dfrac{Mg}{S}$；
- 开口向下悬挂：$p = p_0 - \\dfrac{mg}{S}$。

温度不变时加放重物或缓慢翻转气缸，气体遵守**玻意耳定律**；气缸粗细均匀时，体积与气柱高度 $h$ 成正比：$p_1h_1 = p_2h_2$。

> **注意。** 面积要化成平方米：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(pistonCases);
    const p0 = P5;
    const S = n(c.S).mul(n("1e-4"));
    const g = n(10);
    const given = t(
      `Take $p_0 = 1.0 \\times 10^5\\ \\mathrm{Pa}$ and $g = 10\\ \\mathrm{m/s^2}$; the piston slides without friction and the temperature does not change.`,
      `取 $p_0 = 1.0 \\times 10^5\\ \\mathrm{Pa}$，$g = 10\\ \\mathrm{m/s^2}$；活塞无摩擦，温度不变。`,
    );
    const figure = (open: "up" | "down", load: boolean, column?: string) =>
      fig(
        pistonCylinder({
          open,
          gas: "",
          piston: `${c.m} kg`,
          area: `${c.S} cm²`,
          air: "p₀",
          ...(load && { load: `${c.M} kg` }),
          ...(column && { column }),
        }),
        `${open === "up" ? "An upright cylinder" : "A cylinder hanging open end down"} closed by a piston of ${c.m} kg and ${c.S} cm²${load ? `, with a ${c.M} kg block on it` : ""}${column ? `; the gas column is ${column} high` : ""}.`,
        `${open === "up" ? "开口向上的气缸" : "开口向下悬挂的气缸"}，活塞质量 ${c.m} kg、面积 ${c.S} cm²${load ? `，活塞上放着 ${c.M} kg 的物块` : ""}${column ? `；气柱高 ${column}` : ""}。`,
      );
    if (c.ask === "p") {
      const weight = n(c.m + (c.M ?? 0)).mul(g);
      const dp = weight.div(S);
      const p = c.open === "up" ? p0.add(dp) : p0.sub(dp);
      return {
        ...quantityProblem({
          prompt: t(
            `${c.open === "up" ? `An upright cylinder is closed by a piston of mass ${c.m} kg and area ${c.S} cm²${c.M ? `, with a ${c.M} kg block resting on it` : ""}` : `A cylinder hangs open end down, closed by a piston of mass ${c.m} kg and area ${c.S} cm²`}, as shown. ${given.en} What is the pressure of the gas inside?`,
            `如图，${c.open === "up" ? `开口向上的气缸用质量为 ${c.m} kg、面积为 ${c.S} cm² 的活塞封闭${c.M ? `，活塞上放着 ${c.M} kg 的物块` : ""}` : `开口向下悬挂的气缸用质量为 ${c.m} kg、面积为 ${c.S} cm² 的活塞封闭`}。${given["zh-CN"]}缸内气体压强是多少？`,
          ),
          answer: p,
          unit: "Pa",
          mistakes: [
            {
              value: c.open === "up" ? p0.sub(dp) : p0.add(dp),
              why:
                c.open === "up"
                  ? t("The piston's weight presses on the gas: add.", "活塞的重力压在气体上，要加。")
                  : t("The piston hangs below the gas: subtract.", "活塞挂在气体下方，要减。"),
            },
            { value: dp, why: t("Include the air pressure outside.", "还要算上外部大气压。") },
            {
              value: c.open === "up" ? p0.add(weight.div(n(c.S))) : p0.sub(weight.div(n(c.S))),
              why: t("Change cm² to m² (× 10⁻⁴).", "cm² 要化成 m²（× 10⁻⁴）。"),
            },
          ],
          solution: withCheck(
            t(
              `$\\dfrac{${c.M ? "(m + M)g" : "mg"}}{S} = \\dfrac{${show(weight)}}{${show(S)}} = ${qty(dp, "Pa")}$, so $p = p_0 ${c.open === "up" ? "+" : "-"} \\dfrac{${c.M ? "(m + M)g" : "mg"}}{S} = ${qty(p, "Pa")}$.`,
              `$\\dfrac{${c.M ? "(m + M)g" : "mg"}}{S} = \\dfrac{${show(weight)}}{${show(S)}} = ${qty(dp, "Pa")}$，所以 $p = p_0 ${c.open === "up" ? "+" : "-"} \\dfrac{${c.M ? "(m + M)g" : "mg"}}{S} = ${qty(p, "Pa")}$。`,
            ),
            t(
              `On the piston: $pS = ${show(p.mul(S))}\\ \\mathrm{N}$ balances $p_0S ${c.open === "up" ? "+" : "-"} ${c.M ? "(m + M)g" : "mg"}$. ✓`,
              `对活塞：$pS = ${show(p.mul(S))}\\ \\mathrm{N}$ 与 $p_0S ${c.open === "up" ? "+" : "-"} ${c.M ? "(m + M)g" : "mg"}$ 平衡。✓`,
            ),
          ),
        }),
        figure: figure(c.open, c.M !== undefined),
      };
    }
    const h1 = n(c.h ?? 20);
    const p1 = p0.add(n(c.m).mul(g).div(S));
    const p2 = c.flip
      ? p0.sub(n(c.m).mul(g).div(S))
      : p0.add(
          n(c.m + (c.M ?? 0))
            .mul(g)
            .div(S),
        );
    const h2 = p1.mul(h1).div(p2);
    return {
      ...quantityProblem({
        prompt: c.flip
          ? t(
              `An upright cylinder is closed by a piston of mass ${c.m} kg and area ${c.S} cm²; the gas column is ${c.h} cm high, as shown. The cylinder is slowly turned upside down and hung up, open end down, the piston not falling out. ${given.en} How high is the gas column then?`,
              `如图，开口向上的气缸用质量为 ${c.m} kg、面积为 ${c.S} cm² 的活塞封闭，气柱高 ${c.h} cm。把气缸缓慢倒转并悬挂起来（开口向下），活塞没有脱出。${given["zh-CN"]}此时气柱多高？`,
            )
          : t(
              `An upright cylinder is closed by a piston of mass ${c.m} kg and area ${c.S} cm²; the gas column is ${c.h} cm high, as shown. A block of ${c.M} kg is placed gently on the piston. ${given.en} How high is the gas column when the piston settles?`,
              `如图，开口向上的气缸用质量为 ${c.m} kg、面积为 ${c.S} cm² 的活塞封闭，气柱高 ${c.h} cm。在活塞上轻放一个 ${c.M} kg 的物块。${given["zh-CN"]}活塞重新静止时气柱多高？`,
            ),
        answer: h2,
        unit: "cm",
        sigFigs: 3,
        mistakes: [
          {
            value: p2.mul(h1).div(p1),
            why: t("Height is inversely proportional to pressure: h₂ = p₁h₁/p₂.", "高度与压强成反比：h₂ = p₁h₁/p₂。"),
          },
          { value: p0.mul(h1).div(p2), why: t("At first the piston's weight already adds to p₀.", "开始时活塞的重力已经使压强大于 p₀。") },
        ],
        solution: withCheck(
          t(
            `Before: $p_1 = p_0 + \\dfrac{mg}{S} = ${qty(p1, "Pa")}$. After: $p_2 = ${c.flip ? "p_0 - \\dfrac{mg}{S}" : "p_0 + \\dfrac{(m + M)g}{S}"} = ${qty(p2, "Pa")}$. Boyle: $h_2 = \\dfrac{p_1h_1}{p_2} = \\dfrac{${show(p1)} \\times ${c.h}}{${show(p2)}} = ${qty(h2, "cm", 3)}$.`,
            `开始 $p_1 = p_0 + \\dfrac{mg}{S} = ${qty(p1, "Pa")}$，之后 $p_2 = ${c.flip ? "p_0 - \\dfrac{mg}{S}" : "p_0 + \\dfrac{(m + M)g}{S}"} = ${qty(p2, "Pa")}$。由玻意耳定律 $h_2 = \\dfrac{p_1h_1}{p_2} = \\dfrac{${show(p1)} \\times ${c.h}}{${show(p2)}} = ${qty(h2, "cm", 3)}$。`,
          ),
          t(
            `${c.flip ? "Lower pressure, taller column" : "Higher pressure, shorter column"}, as it should be. ✓`,
            `${c.flip ? "压强减小，气柱变高" : "压强增大，气柱变短"}，符合规律。✓`,
          ),
        ),
      }),
      figure: figure("up", false, `${c.h} cm`),
    };
  },
};

/** gasColumnsAndPistons teaches the pressure of gas trapped by mercury columns and pistons, and Boyle's law with them. */
export const gasColumnsAndPistons: TopicDef = {
  id: "gas-columns-and-pistons",
  title: t("Gas Trapped by Mercury and Pistons", "液柱和活塞封闭的气体"),
  summary: t(
    "Find the pressure of a gas shut in by a mercury column or a piston from the balance of forces, and use Boyle's law when the tube is turned or the piston loaded.",
    "由受力平衡求水银柱或活塞封闭气体的压强，并在转动玻璃管或给活塞加放重物时应用玻意耳定律。",
  ),
  strand: "thermal",
  prerequisites: ["ideal-gas-law", "pressure-in-a-liquid"],
  encompasses: [{ topic: "boyles-law", weight: 0.2 }],
  intro: t(
    `Many gas problems begin with a question that is really about forces: what is holding the gas in? A column of mercury in a thin tube, or a piston in a cylinder, sits in balance between the gas on one side and the air on the other.

Find that balance and you have the pressure. Then, when the tube is turned or a weight is added, the gas laws tell you where things settle.

In this lesson we find the pressure of trapped gases and follow them as their containers change.`,
    `很多气体问题首先是一个力学问题：是什么把气体封住的？细管中的水银柱、气缸中的活塞，都在一侧的气体和另一侧的大气之间保持平衡。

找到这个平衡，就得到了压强。转动玻璃管或加放重物后，再由气体实验定律求出新的状态。

这节课求封闭气体的压强，并分析容器变化后气体的状态。`,
  ),
  knowledgePoints: [trappedKP, turnKP, pistonKP],
};

// Solids, liquids and surface tension

const crystalBank: readonly Situation[] = [
  {
    q: t("Which of these is a crystal?", "下列哪种物质是晶体？"),
    a: t("Table salt", "食盐"),
    wrong: [
      {
        text: t("Glass", "玻璃"),
        why: t("Glass softens over a range of temperatures: amorphous.", "玻璃在一段温度范围内逐渐软化，是非晶体。"),
      },
      { text: t("Paraffin wax", "石蜡"), why: t("It has no fixed melting point: amorphous.", "它没有确定的熔点，是非晶体。") },
    ],
    reason: t(
      "Salt melts at a fixed temperature and forms regular cubes: **table salt**.",
      "食盐有确定的熔点，有规则的立方体外形：**食盐**。",
    ),
  },
  {
    q: t("What property do all crystals have but amorphous solids do not?", "所有晶体都有而非晶体没有的性质是什么？"),
    a: t("A fixed melting point", "确定的熔点"),
    wrong: [
      {
        text: t("A regular shape", "规则的外形"),
        why: t("Polycrystals such as metals have no regular shape.", "多晶体（如金属）没有规则的外形。"),
      },
      {
        text: t("Different properties in different directions", "各向异性"),
        why: t("Only single crystals are anisotropic; polycrystals are not.", "只有单晶体各向异性，多晶体各向同性。"),
      },
    ],
    reason: t(
      "Single crystals and polycrystals both melt at one temperature: **a fixed melting point**.",
      "单晶体和多晶体都有确定的熔点：**确定的熔点**。",
    ),
  },
  {
    q: t(
      "A thin sheet of mica, coated with wax and touched underneath with a hot needle, melts the wax in an ellipse. This shows that mica...",
      "在涂有石蜡的云母片背面用烧热的针接触，石蜡熔化成椭圆形。这说明云母……",
    ),
    a: t("Conducts heat differently in different directions", "导热性能各向异性"),
    wrong: [
      {
        text: t("Is amorphous", "是非晶体"),
        why: t("Amorphous solids conduct equally every way, giving a circle.", "非晶体各向同性，熔化区是圆形。"),
      },
      {
        text: t("Has no fixed melting point", "没有确定的熔点"),
        why: t("The ellipse is about direction, not melting point.", "椭圆说明的是方向性，与熔点无关。"),
      },
    ],
    reason: t(
      "An ellipse, not a circle: mica is a single crystal that **conducts heat differently in different directions**.",
      "是椭圆而不是圆：云母是单晶体，**导热性能各向异性**。",
    ),
  },
  {
    q: t(
      "A piece of iron has no regular shape and conducts heat equally in every direction, yet melts at a fixed temperature. It is...",
      "一块铁没有规则外形，导热各向同性，却有确定的熔点。它是……",
    ),
    a: t("A polycrystal", "多晶体"),
    wrong: [
      { text: t("An amorphous solid", "非晶体"), why: t("Amorphous solids have no fixed melting point.", "非晶体没有确定的熔点。") },
      {
        text: t("A single crystal", "单晶体"),
        why: t("A single crystal has a regular shape and is anisotropic.", "单晶体有规则外形且各向异性。"),
      },
    ],
    reason: t("Many tiny crystals in random directions: **a polycrystal**.", "由许多取向杂乱的小晶粒组成：**多晶体**。"),
  },
  {
    q: t("Why do crystals have regular shapes?", "晶体为什么有规则的外形？"),
    a: t("Their particles are arranged in a regular repeating pattern", "其微粒按一定规则排列，具有空间周期性"),
    wrong: [
      { text: t("They are cut that way", "它们是被切割成那样的"), why: t("Crystals grow in shape naturally.", "晶体天然生长成规则形状。") },
      {
        text: t("Their particles do not move", "它们的微粒不运动"),
        why: t("The particles vibrate about fixed positions.", "微粒在平衡位置附近振动。"),
      },
    ],
    reason: t("**Their particles are arranged in a regular repeating pattern.**", "**其微粒按一定规则排列，具有空间周期性。**"),
  },
  {
    q: t("Diamond and graphite are both made of carbon. Why are they so different?", "金刚石和石墨都由碳原子构成，为什么性质差别很大？"),
    a: t("Their atoms are arranged differently", "碳原子的排列方式不同"),
    wrong: [
      { text: t("Their atoms are of different sizes", "碳原子大小不同"), why: t("All carbon atoms are alike.", "碳原子都相同。") },
      { text: t("One is a crystal, the other amorphous", "一个是晶体，一个是非晶体"), why: t("Both are crystals.", "两者都是晶体。") },
    ],
    reason: t(
      "The same atoms in different patterns: **their atoms are arranged differently**.",
      "同种原子不同排列：**碳原子的排列方式不同**。",
    ),
  },
  {
    q: t("While a crystal melts, its temperature stays the same. Where does the heat go?", "晶体熔化时温度不变，吸收的热量用到哪里去了？"),
    a: t("Into the potential energy of its particles, breaking up the regular pattern", "增加分子势能，破坏规则排列"),
    wrong: [
      {
        text: t("Into the kinetic energy of its particles", "增加分子动能"),
        why: t("Steady temperature, steady average kinetic energy.", "温度不变，分子平均动能不变。"),
      },
      { text: t("It is lost to the air", "散失到空气中"), why: t("The crystal absorbs it.", "热量被晶体吸收了。") },
    ],
    reason: t("**Into the potential energy of its particles, breaking up the regular pattern.**", "**增加分子势能，破坏规则排列。**"),
  },
  {
    q: t("Can the same substance be a crystal and also amorphous?", "同一种物质能否既形成晶体又形成非晶体？"),
    a: t("Yes, as quartz crystal and fused quartz glass show", "能，如水晶和石英玻璃"),
    wrong: [
      {
        text: t("No, a substance is always one or the other", "不能，一种物质只能是其中一种"),
        why: t("Rapidly cooled quartz forms glass.", "石英熔化后急冷就成为玻璃。"),
      },
      { text: t("Only metals can", "只有金属可以"), why: t("Quartz is not a metal.", "石英不是金属。") },
    ],
    reason: t("**Yes, as quartz crystal and fused quartz glass show.**", "**能，如水晶和石英玻璃。**"),
  },
  {
    q: t("Which of these is amorphous?", "下列哪种物质是非晶体？"),
    a: t("Asphalt", "沥青"),
    wrong: [
      { text: t("Ice", "冰"), why: t("Ice melts at 0 °C: a crystal.", "冰在 0 °C 熔化，是晶体。") },
      { text: t("Copper", "铜"), why: t("Copper is a polycrystal.", "铜是多晶体。") },
    ],
    reason: t("Asphalt softens gradually: **asphalt**.", "沥青逐渐软化：**沥青**。"),
  },
  {
    q: t("A single crystal of salt is broken. What shape are the pieces?", "把一块单晶食盐敲碎，碎块是什么形状？"),
    a: t("Still small cubes", "仍是小立方体"),
    wrong: [
      { text: t("Irregular lumps", "不规则的小块"), why: t("Salt cleaves along its crystal planes.", "食盐沿晶面裂开。") },
      { text: t("Spheres", "小球"), why: t("The regular pattern runs through the crystal.", "规则排列贯穿整个晶体。") },
    ],
    reason: t("The pattern is the same throughout: **still small cubes**.", "排列规则贯穿整体：**仍是小立方体**。"),
  },
];

const surfaceBank: readonly Situation[] = [
  {
    q: t("Why can a steel needle float on water?", "钢针为什么能浮在水面上？"),
    a: t("Surface tension supports it", "表面张力托住了它"),
    wrong: [
      {
        text: t("Steel is less dense than water", "钢的密度比水小"),
        why: t("Steel is about eight times denser.", "钢的密度约是水的八倍。"),
      },
      {
        text: t("Buoyancy alone holds it up", "只靠浮力"),
        why: t("The surface dips and its tension pushes up.", "水面被压弯，表面张力向上托。"),
      },
    ],
    reason: t("**Surface tension supports it.**", "**表面张力托住了它。**"),
  },
  {
    q: t("Why are small raindrops and dewdrops nearly round?", "小雨滴、露珠为什么近似球形？"),
    a: t("Surface tension pulls the surface as small as it can be", "表面张力使液面收缩到最小"),
    wrong: [
      {
        text: t("Gravity pulls them round", "重力把它们拉圆"),
        why: t("Gravity flattens drops; surface tension rounds them.", "重力使液滴变扁，表面张力使它变圆。"),
      },
      { text: t("Air pressure squeezes them", "大气压把它们挤圆"), why: t("Air pressure acts equally everywhere.", "大气压各处相等。") },
    ],
    reason: t(
      "A sphere has the least surface for its volume: **surface tension pulls the surface as small as it can be**.",
      "同体积时球面积最小：**表面张力使液面收缩到最小**。",
    ),
  },
  {
    q: t("In the surface layer of a liquid, molecules are...", "液体表面层中，分子之间……"),
    a: t("Further apart than r₀, so they attract", "距离大于 r₀，表现为引力"),
    wrong: [
      {
        text: t("Closer than r₀, so they repel", "距离小于 r₀，表现为斥力"),
        why: t("The surface layer is sparser than the inside.", "表面层比内部稀疏。"),
      },
      {
        text: t("Exactly r₀ apart, with no force", "距离等于 r₀，没有作用力"),
        why: t("The sparser layer is in tension.", "较稀疏的表面层处于张紧状态。"),
      },
    ],
    reason: t("The surface layer is sparse: **further apart than r₀, so they attract**.", "表面层较稀疏：**距离大于 r₀，表现为引力**。"),
  },
  {
    q: t("Which way does surface tension act?", "表面张力的方向如何？"),
    a: t("Along the surface, at right angles to any line drawn on it", "沿液面切线，垂直于液面上的分界线"),
    wrong: [
      { text: t("Straight down into the liquid", "垂直液面指向液体内部"), why: t("It lies in the surface.", "它沿着液面。") },
      { text: t("Straight up out of the liquid", "垂直液面向外"), why: t("It lies in the surface.", "它沿着液面。") },
    ],
    reason: t("**Along the surface, at right angles to any line drawn on it.**", "**沿液面切线，垂直于液面上的分界线。**"),
  },
  {
    q: t("Why does a pond skater stand on water?", "水黾为什么能站在水面上？"),
    a: t("Its legs dent the surface, and surface tension holds them up", "它的脚压弯水面，表面张力把它托住"),
    wrong: [
      { text: t("It is lighter than air", "它比空气轻"), why: t("It has weight that must be held up.", "它有重力需要支持。") },
      { text: t("It swims very fast", "它游得很快"), why: t("It stands still on the surface too.", "它静止时也能站在水面。") },
    ],
    reason: t("**Its legs dent the surface, and surface tension holds them up.**", "**它的脚压弯水面，表面张力把它托住。**"),
  },
  {
    q: t(
      "A cotton loop lies on a soap film in a wire frame. The film inside the loop is broken. What shape does the loop take?",
      "铁丝框上的肥皂膜中放一个棉线圈，刺破线圈内的膜，线圈变成什么形状？",
    ),
    a: t("A circle", "圆形"),
    wrong: [
      { text: t("It stays crumpled", "仍然皱缩"), why: t("The film outside pulls it outward equally.", "外面的膜向外均匀地拉线圈。") },
      {
        text: t("A square, like the frame", "与框一样的方形"),
        why: t("The film shrinks to least area, leaving the largest hole.", "膜收缩到面积最小，留下的孔最大。"),
      },
    ],
    reason: t(
      "The film outside shrinks to least area, pulling the loop to the biggest hole: **a circle**.",
      "外侧液膜收缩使面积最小，线圈围成最大面积：**圆形**。",
    ),
  },
  {
    q: t("Adding soap to water makes its surface tension...", "在水中加肥皂，水的表面张力……"),
    a: t("Smaller", "变小"),
    wrong: [
      { text: t("Larger", "变大"), why: t("Soap is a surfactant: it weakens the surface.", "肥皂是表面活性剂，会减弱表面张力。") },
      { text: t("Unchanged", "不变"), why: t("A floating needle sinks when soap is added.", "加肥皂后浮着的针会沉下去。") },
    ],
    reason: t("A floating needle sinks: **smaller**.", "浮着的针沉下去了：**变小**。"),
  },
  {
    q: t("Water can be filled a little above the rim of a glass without spilling. Why?", "水可以略高出杯口而不溢出，为什么？"),
    a: t("Surface tension holds the curved surface", "表面张力维持着凸起的液面"),
    wrong: [
      {
        text: t("The glass attracts the water up", "杯子把水吸上来"),
        why: t("The raised surface is held by its own tension.", "凸起的液面靠自身的表面张力维持。"),
      },
      { text: t("Air pressure pushes it up", "大气压把它顶上来"), why: t("Air presses down, not up.", "大气向下压，而不是向上。") },
    ],
    reason: t("**Surface tension holds the curved surface.**", "**表面张力维持着凸起的液面。**"),
  },
  {
    q: t("Why does a wet paintbrush pull its hairs together when lifted out of water?", "湿毛笔从水中提出时，笔毛为什么会聚拢？"),
    a: t("Surface tension of the water film pulls them together", "水膜的表面张力把笔毛拉拢"),
    wrong: [
      {
        text: t("The hairs attract each other when wet", "笔毛湿了会相互吸引"),
        why: t("The water film between them does the pulling.", "是笔毛间的水膜在拉。"),
      },
      {
        text: t("Gravity pulls them together", "重力把它们拉在一起"),
        why: t("Gravity pulls them down, not together.", "重力向下，不会把它们拉拢。"),
      },
    ],
    reason: t("**Surface tension of the water film pulls them together.**", "**水膜的表面张力把笔毛拉拢。**"),
  },
  {
    q: t(
      "In a spacecraft in orbit, a blob of water floats free. What shape is it?",
      "在轨道上运行的航天器中，一团水自由漂浮，它是什么形状？",
    ),
    a: t("A sphere", "球形"),
    wrong: [
      { text: t("A flat sheet", "扁平的片"), why: t("Nothing flattens it in weightlessness.", "失重时没有力使它变扁。") },
      { text: t("Any shape at all", "任意形状"), why: t("Surface tension pulls it to the least surface.", "表面张力使它表面积最小。") },
    ],
    reason: t("With no weight to flatten it, surface tension wins: **a sphere**.", "没有重力使它变扁，表面张力起主导：**球形**。"),
  },
];

const wettingBank: readonly Situation[] = [
  {
    q: t("Water in a clean glass tube has a surface that curves...", "洁净玻璃管中水面的形状是……"),
    a: t("Up at the edges (concave)", "边缘上翘（凹液面）"),
    wrong: [
      {
        text: t("Down at the edges (convex)", "边缘下弯（凸液面）"),
        why: t("That is mercury in glass, which does not wet it.", "那是水银在玻璃中，不浸润。"),
      },
      { text: t("Perfectly flat", "完全平的"), why: t("Water wets glass and climbs the wall.", "水浸润玻璃，会沿管壁上爬。") },
    ],
    reason: t("Water wets glass: **up at the edges (concave)**.", "水浸润玻璃：**边缘上翘（凹液面）**。"),
  },
  {
    q: t("Mercury in a glass tube...", "水银在玻璃管中……"),
    a: t("Does not wet the glass, and its level in a thin tube is lower than outside", "不浸润玻璃，细管中液面比管外低"),
    wrong: [
      {
        text: t("Wets the glass and rises in a thin tube", "浸润玻璃，在细管中上升"),
        why: t("Mercury does not wet glass.", "水银不浸润玻璃。"),
      },
      {
        text: t("Has the same level inside a thin tube as outside", "细管内外液面相平"),
        why: t("Capillarity lowers it.", "毛细现象使它降低。"),
      },
    ],
    reason: t("**Does not wet the glass, and its level in a thin tube is lower than outside.**", "**不浸润玻璃，细管中液面比管外低。**"),
  },
  {
    q: t("Water rises higher in a thinner glass tube. This is called...", "水在更细的玻璃管中上升得更高，这叫……"),
    a: t("Capillarity", "毛细现象"),
    wrong: [
      { text: t("Diffusion", "扩散"), why: t("Diffusion is molecules spreading through each other.", "扩散是分子彼此进入对方。") },
      { text: t("Brownian motion", "布朗运动"), why: t("That is the jiggling of small particles.", "那是小颗粒的无规则运动。") },
    ],
    reason: t("**Capillarity**: the thinner the tube, the bigger the rise or fall.", "**毛细现象**：管越细，液面升降越明显。"),
  },
  {
    q: t("Why do farmers loosen the soil to keep water in the ground?", "为什么锄松土壤可以保存地下水分？"),
    a: t("Loosening breaks the fine channels that would draw water up by capillarity", "破坏了土壤中的毛细管，减少水分上升蒸发"),
    wrong: [
      { text: t("Loose soil is colder", "松土温度更低"), why: t("The reason is the capillaries.", "原因在于毛细管。") },
      {
        text: t("Loose soil lets more air in to make water", "松土让更多空气进入生成水"),
        why: t("Air does not make water.", "空气不会生成水。"),
      },
    ],
    reason: t(
      "**Loosening breaks the fine channels that would draw water up by capillarity.**",
      "**破坏了土壤中的毛细管，减少水分上升蒸发。**",
    ),
  },
  {
    q: t("Whether a liquid wets a solid depends on...", "液体是否浸润固体取决于……"),
    a: t("Both the liquid and the solid", "液体和固体两者的性质"),
    wrong: [
      { text: t("The liquid only", "只取决于液体"), why: t("Water wets glass but not wax.", "水浸润玻璃，但不浸润石蜡。") },
      { text: t("The solid only", "只取决于固体"), why: t("Water wets glass, mercury does not.", "水浸润玻璃，水银不浸润。") },
    ],
    reason: t("Water wets glass but not wax: **both the liquid and the solid**.", "水浸润玻璃而不浸润石蜡：**液体和固体两者的性质**。"),
  },
  {
    q: t("A drop of water on a waxed leaf stays a bead. This shows that water...", "水滴在涂蜡的叶面上成珠状，这说明水……"),
    a: t("Does not wet wax", "不浸润石蜡"),
    wrong: [
      { text: t("Wets wax", "浸润石蜡"), why: t("A wetting liquid spreads out.", "浸润的液体会铺开。") },
      { text: t("Has no surface tension", "没有表面张力"), why: t("Surface tension makes the bead.", "正是表面张力使它成珠。") },
    ],
    reason: t("It beads up instead of spreading: **does not wet wax**.", "成珠而不铺开：**不浸润石蜡**。"),
  },
  {
    q: t("How does water rise from a plant's roots to its leaves, among other means?", "水分从植物根部运到叶子，原因之一是……"),
    a: t("Capillarity in its thin vessels", "细导管中的毛细现象"),
    wrong: [
      {
        text: t("Atmospheric pressure alone pushes it to any height", "只靠大气压就能压到任意高度"),
        why: t("Air pressure supports only about 10 m of water.", "大气压只能支持约 10 m 水柱。"),
      },
      { text: t("Diffusion through the air", "通过空气扩散"), why: t("It moves up inside the plant.", "水在植物体内上升。") },
    ],
    reason: t("**Capillarity in its thin vessels.**", "**细导管中的毛细现象。**"),
  },
  {
    q: t("A liquid crystal is...", "液晶是……"),
    a: t(
      "A substance that flows like a liquid but has crystal-like order in some properties",
      "像液体一样能流动，又在某些性质上像晶体一样各向异性的物质",
    ),
    wrong: [
      {
        text: t("A crystal dissolved in a liquid", "溶解在液体中的晶体"),
        why: t("It is a single substance in a special state.", "它是处于特殊状态的物质本身。"),
      },
      { text: t("A frozen liquid", "冻住的液体"), why: t("It still flows.", "它仍能流动。") },
    ],
    reason: t(
      "**A substance that flows like a liquid but has crystal-like order in some properties.**",
      "**像液体一样能流动，又在某些性质上像晶体一样各向异性的物质。**",
    ),
  },
  {
    q: t("Why are liquid crystals used in displays?", "为什么液晶可用于显示屏？"),
    a: t("A voltage changes their molecular order and so how they affect light", "电压能改变分子排列，从而改变它们对光的作用"),
    wrong: [
      {
        text: t("They give out light by themselves", "它们自己会发光"),
        why: t("They control light from a backlight.", "它们控制背光的通过。"),
      },
      { text: t("They are very hard", "它们很坚硬"), why: t("They flow.", "它们会流动。") },
    ],
    reason: t(
      "**A voltage changes their molecular order and so how they affect light.**",
      "**电压能改变分子排列，从而改变它们对光的作用。**",
    ),
  },
  {
    q: t("Why does a towel soak up water?", "毛巾为什么能吸水？"),
    a: t("Water wets the fibres and rises in the fine gaps by capillarity", "水浸润纤维，并通过细缝的毛细现象上升"),
    wrong: [
      { text: t("The towel dissolves the water", "毛巾溶解了水"), why: t("Nothing dissolves.", "没有溶解发生。") },
      { text: t("The towel is colder than the water", "毛巾比水凉"), why: t("Temperature is not the cause.", "温度不是原因。") },
    ],
    reason: t("**Water wets the fibres and rises in the fine gaps by capillarity.**", "**水浸润纤维，并通过细缝的毛细现象上升。**"),
  },
];

/** solidsAndLiquids teaches crystals and amorphous solids, surface tension, wetting, capillarity and liquid crystals. */
export const solidsAndLiquids: TopicDef = {
  id: "solids-and-liquids",
  title: t("Solids, Liquids and Surface Tension", "固体、液体和表面张力"),
  summary: t(
    "Tell single crystals, polycrystals and amorphous solids apart, explain surface tension from molecular forces, and explain wetting, capillarity and liquid crystals.",
    "区分单晶体、多晶体和非晶体，用分子力解释表面张力，并解释浸润、毛细现象和液晶。",
  ),
  strand: "thermal",
  prerequisites: ["brownian-motion-and-molecular-forces", "melting-and-solidifying"],
  encompasses: [],
  intro: t(
    `A grain of salt under a magnifier is a tiny cube; a lump of glass has no such shape. A needle laid gently on water floats, though steel is eight times denser than water.

Both come down to how molecules are arranged and how they pull on each other. Inside a crystal they line up in a pattern; at the surface of a liquid they are pulled inward and the surface behaves like a stretched skin.

In this lesson we look at crystals and amorphous solids, surface tension, wetting and capillarity, and the liquid crystals in our screens.`,
    `放大镜下的盐粒是一个个小立方体，而一块玻璃没有这样的外形；钢针轻放在水面上会浮着，尽管钢的密度是水的八倍。

这些都源于分子的排列方式和分子间的相互作用：晶体中微粒按规则排列；液体表面的分子受到向内的拉力，表面就像一张绷紧的膜。

这节课学习晶体和非晶体、表面张力、浸润和毛细现象，以及显示屏中的液晶。`,
  ),
  knowledgePoints: [
    bank(
      "crystals-and-amorphous-solids",
      t("Crystals and amorphous solids", "晶体和非晶体"),
      t(
        `Solids are of two kinds:

| | Shape | Melting point | Direction |
| :-- | :-- | :-- | :-- |
| **Single crystal** (salt grain, quartz, mica) | regular | fixed | **anisotropic**: some properties differ by direction |
| **Polycrystal** (metals) | irregular | fixed | isotropic |
| **Amorphous** (glass, wax, asphalt) | irregular | none: softens gradually | isotropic |

In a crystal the particles sit in a **regular repeating pattern**; a polycrystal is many tiny crystals in random directions. The same atoms in different patterns give very different crystals, like diamond and graphite.

> **Watch out.** A fixed melting point marks every crystal; a regular shape marks only single crystals.`,
        `固体分为两类：

| | 外形 | 熔点 | 物理性质 |
| :-- | :-- | :-- | :-- |
| **单晶体**（盐粒、水晶、云母） | 规则 | 确定 | **各向异性** |
| **多晶体**（金属） | 不规则 | 确定 | 各向同性 |
| **非晶体**（玻璃、石蜡、沥青） | 不规则 | 没有，逐渐软化 | 各向同性 |

晶体中的微粒按**一定规则排列**，具有空间周期性；多晶体由许多取向杂乱的小晶粒组成。同种原子排列不同，会形成性质差别很大的晶体，如金刚石和石墨。

> **注意。** 有确定熔点是所有晶体的特征；有规则外形只是单晶体的特征。`,
      ),
      crystalBank,
      t("Crystals melt at one temperature; only single crystals are anisotropic.", "晶体有确定熔点；只有单晶体各向异性。"),
    ),
    bank(
      "surface-tension",
      t("Surface tension", "表面张力"),
      t(
        `In the **surface layer** of a liquid the molecules are a little further apart than inside, more than $r_0$, so they **attract** each other. The surface behaves like a stretched skin: **surface tension** acts **along the surface** and pulls it as small as it can be.

That is why drops are round, why a needle or a pond skater can rest on water, and why a wet brush pulls its hairs together. Soap **weakens** surface tension.

> **Watch out.** Surface tension acts along the surface, not into the liquid; and it is not buoyancy.`,
        `液体**表面层**中分子间距比内部稍大，大于 $r_0$，分子间表现为**引力**。液面就像一张绷紧的膜：**表面张力**沿**液面**方向，使液面收缩到最小。

所以液滴近似球形，钢针、水黾能停在水面，湿毛笔的毛会聚拢。肥皂会**减小**表面张力。

> **注意。** 表面张力沿液面方向，而不是指向液体内部；它也不是浮力。`,
      ),
      surfaceBank,
      t("Surface tension acts along the surface and pulls it to least area.", "表面张力沿液面，使液面收缩到最小。"),
    ),
    bank(
      "wetting-capillarity-and-liquid-crystals",
      t("Wetting, capillarity and liquid crystals", "浸润、毛细现象和液晶"),
      t(
        `A liquid that spreads on a solid **wets** it (water on clean glass); one that beads up **does not wet** it (mercury on glass, water on wax). Whether it wets depends on **both** substances.

In a thin tube a wetting liquid **rises** with a concave surface; a non-wetting liquid **falls** with a convex one. This is **capillarity**, stronger in thinner tubes: towels, wicks, soil and plants rely on it.

A **liquid crystal** flows like a liquid yet, like a crystal, has some properties that depend on direction. A voltage changes its molecular order, which is how LCD screens control light.

> **Watch out.** Wetting is a relation between a liquid and a solid, not a property of the liquid alone.`,
        `液体能在固体表面铺开叫**浸润**（水在洁净玻璃上）；成珠而不铺开叫**不浸润**（水银在玻璃上、水在石蜡上）。是否浸润取决于**两种物质**。

细管中浸润液体的液面**上升**、呈凹形；不浸润液体的液面**下降**、呈凸形，这就是**毛细现象**，管越细越明显。毛巾、灯芯、土壤和植物都利用了它。

**液晶**像液体一样能流动，又像晶体一样某些性质各向异性。电压能改变它的分子排列，液晶显示屏就是这样控制光的。

> **注意。** 浸润是液体与固体之间的关系，不是液体单独的性质。`,
      ),
      wettingBank,
      t("Wetting liquids rise in thin tubes; non-wetting ones fall.", "浸润液体在细管中上升，不浸润液体下降。"),
    ),
  ],
};

// The first law of thermodynamics

const firstLawCases: readonly { what: Text; ask: "U" | "Q" | "W"; Q: number; W: number }[] = [
  { what: t("The gas in a cylinder", "气缸内的气体"), ask: "U", Q: 500, W: -300 },
  { what: t("The air in a bicycle pump", "打气筒内的空气"), ask: "U", Q: -40, W: 120 },
  { what: t("A gas", "一定质量的气体"), ask: "Q", Q: 800, W: -200 },
  { what: t("The gas in an engine cylinder", "发动机气缸内的气体"), ask: "W", Q: 1200, W: -900 },
  { what: t("A gas in an insulated cylinder", "绝热气缸内的气体"), ask: "U", Q: 0, W: -250 },
  { what: t("A gas", "一定质量的气体"), ask: "Q", Q: -300, W: 500 },
  { what: t("The air in a balloon", "气球内的空气"), ask: "U", Q: 600, W: -150 },
  { what: t("The gas in a rigid container", "刚性容器内的气体"), ask: "U", Q: 350, W: 0 },
  { what: t("A gas", "一定质量的气体"), ask: "W", Q: -500, W: 200 },
  { what: t("The gas in a cylinder", "气缸内的气体"), ask: "Q", Q: 400, W: -400 },
  { what: t("A compressed gas", "被压缩的气体"), ask: "U", Q: -700, W: 450 },
  { what: t("A gas", "一定质量的气体"), ask: "W", Q: 900, W: 300 },
];

const qText = (Q: number) =>
  Q > 0
    ? t(`absorbs ${Q} J of heat`, `吸收 ${Q} J 的热量`)
    : Q < 0
      ? t(`gives out ${-Q} J of heat`, `放出 ${-Q} J 的热量`)
      : t("exchanges no heat", "与外界没有热交换");
const wText = (W: number) =>
  W > 0
    ? t(`has ${W} J of work done on it`, `外界对它做功 ${W} J`)
    : W < 0
      ? t(`does ${-W} J of work on its surroundings`, `对外界做功 ${-W} J`)
      : t("does no work", "不做功");
const uText = (U: number) =>
  U > 0
    ? t(`its internal energy increases by ${U} J`, `内能增加 ${U} J`)
    : U < 0
      ? t(`its internal energy decreases by ${-U} J`, `内能减少 ${-U} J`)
      : t("its internal energy does not change", "内能不变");

const firstLawKP: KnowledgePointDef = {
  id: "first-law-calculations",
  title: t("ΔU = W + Q", "ΔU = W + Q"),
  explanation: t(
    `The internal energy of a system changes by the **work** done on it and the **heat** it absorbs — the **first law of thermodynamics**:

$$\\Delta U = W + Q.$$

Signs:

- $W > 0$: work is done **on** the gas (compression); $W < 0$: the gas does work on its surroundings (expansion);
- $Q > 0$: the gas absorbs heat; $Q < 0$: it gives out heat;
- $\\Delta U > 0$: internal energy increases.

AP Physics writes the same law as $\\Delta U = Q + W$, with $W$ also the work done **on** the gas. (Some older books use $W$ for the work done **by** the gas and write $\\Delta U = Q - W$.)

> **Watch out.** Decide each sign from the words before substituting: "does work" is negative, "work is done on it" is positive.`,
    `系统内能的改变等于外界对它做的**功**与它吸收的**热量**之和，这就是**热力学第一定律**：

$$\\Delta U = W + Q。$$

符号规定：

- $W > 0$：外界对气体做功（压缩）；$W < 0$：气体对外做功（膨胀）；
- $Q > 0$：气体吸热；$Q < 0$：气体放热；
- $\\Delta U > 0$：内能增加。

AP 物理写作 $\\Delta U = Q + W$，$W$ 同样是外界对气体做的功。（有些旧教材用 $W$ 表示气体对外做的功，写作 $\\Delta U = Q - W$。）

> **注意。** 代入前先由文字判断符号：“对外做功”为负，“外界对它做功”为正。`,
  ),
  generate(rng) {
    const c = rng.cycle(firstLawCases);
    const U = c.Q + c.W;
    const neg = t("A negative answer means the opposite direction.", "答案为负表示方向相反。");
    if (c.ask === "U") {
      return quantityProblem({
        prompt: t(
          `${c.what.en} ${qText(c.Q).en} and ${wText(c.W).en}. By how much does its internal energy change? (Give a decrease as a negative number.)`,
          `${c.what["zh-CN"]}${qText(c.Q)["zh-CN"]}，同时${wText(c.W)["zh-CN"]}。它的内能变化了多少？（减少用负数表示。）`,
        ),
        answer: n(U),
        unit: "J",
        mistakes: [
          { value: n(c.Q - c.W), why: t("Work done by the gas is negative W: ΔU = W + Q.", "气体对外做功时 W 为负：ΔU = W + Q。") },
          { value: n(-U), why: t("Check the sign: is energy going in or out on balance?", "检查符号：总体是进入还是离开？") },
        ],
        solution: withCheck(
          t(
            `$W = ${c.W}\\ \\mathrm{J}$, $Q = ${c.Q}\\ \\mathrm{J}$, so $\\Delta U = W + Q = ${U}\\ \\mathrm{J}$: ${uText(U).en}.`,
            `$W = ${c.W}\\ \\mathrm{J}$，$Q = ${c.Q}\\ \\mathrm{J}$，所以 $\\Delta U = W + Q = ${U}\\ \\mathrm{J}$：${uText(U)["zh-CN"]}。`,
          ),
          t("Energy in minus energy out equals the change. ✓", "进入的能量减去离开的能量等于内能的变化。✓"),
        ),
      });
    }
    if (c.ask === "Q") {
      return quantityProblem({
        prompt: t(
          `${c.what.en} ${wText(c.W).en}, and ${uText(U).en}. How much heat does it absorb? ${neg.en}`,
          `${c.what["zh-CN"]}${wText(c.W)["zh-CN"]}，${uText(U)["zh-CN"]}。它吸收了多少热量？${neg["zh-CN"]}`,
        ),
        answer: n(c.Q),
        unit: "J",
        mistakes: [
          { value: n(U + c.W), why: t("Q = ΔU − W.", "Q = ΔU − W。") },
          { value: n(-c.Q), why: t("Check the sign of W from the words.", "由文字判断 W 的符号。") },
        ],
        solution: withCheck(
          t(
            `$\\Delta U = ${U}\\ \\mathrm{J}$, $W = ${c.W}\\ \\mathrm{J}$, so $Q = \\Delta U - W = ${c.Q}\\ \\mathrm{J}$: it ${qText(c.Q).en}.`,
            `$\\Delta U = ${U}\\ \\mathrm{J}$，$W = ${c.W}\\ \\mathrm{J}$，所以 $Q = \\Delta U - W = ${c.Q}\\ \\mathrm{J}$：${qText(c.Q)["zh-CN"]}。`,
          ),
          t(
            `$W + Q = ${c.W} + (${c.Q}) = ${U}\\ \\mathrm{J} = \\Delta U$. ✓`,
            `$W + Q = ${c.W} + (${c.Q}) = ${U}\\ \\mathrm{J} = \\Delta U$。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `${c.what.en} ${qText(c.Q).en}, and ${uText(U).en}. How much work is done on it? ${neg.en}`,
        `${c.what["zh-CN"]}${qText(c.Q)["zh-CN"]}，${uText(U)["zh-CN"]}。外界对它做了多少功？${neg["zh-CN"]}`,
      ),
      answer: n(c.W),
      unit: "J",
      mistakes: [
        { value: n(U + c.Q), why: t("W = ΔU − Q.", "W = ΔU − Q。") },
        { value: n(-c.W), why: t("The question asks for the work done on the gas.", "问的是外界对气体做的功。") },
      ],
      solution: withCheck(
        t(
          `$\\Delta U = ${U}\\ \\mathrm{J}$, $Q = ${c.Q}\\ \\mathrm{J}$, so $W = \\Delta U - Q = ${c.W}\\ \\mathrm{J}$: the gas ${wText(c.W).en}.`,
          `$\\Delta U = ${U}\\ \\mathrm{J}$，$Q = ${c.Q}\\ \\mathrm{J}$，所以 $W = \\Delta U - Q = ${c.W}\\ \\mathrm{J}$：${wText(c.W)["zh-CN"]}。`,
        ),
        t(
          `$W + Q = ${c.W} + (${c.Q}) = ${U}\\ \\mathrm{J} = \\Delta U$. ✓`,
          `$W + Q = ${c.W} + (${c.Q}) = ${U}\\ \\mathrm{J} = \\Delta U$。✓`,
        ),
      ),
    });
  },
};

const uCategories: Record<Change, Category> = {
  up: {
    name: t("It increases", "增加"),
    not: t("Add up the work done on it and the heat it absorbs.", "把外界做的功和吸收的热量加起来看。"),
  },
  down: {
    name: t("It decreases", "减少"),
    not: t("Add up the work done on it and the heat it absorbs.", "把外界做的功和吸收的热量加起来看。"),
  },
  same: { name: t("It stays the same", "不变"), not: t("Energy goes in or out on balance.", "总体上有能量进出。") },
};
const uCases: readonly Case<Change>[] = [
  {
    q: t(
      "Air in a pump is compressed quickly, with no time to lose heat. What happens to its internal energy?",
      "打气筒内的空气被迅速压缩，来不及散热，它的内能怎样变化？",
    ),
    k: "up",
    reason: t(
      "The air is compressed, so work is done on it, $W > 0$, and no heat leaves, $Q = 0$. Then $\\Delta U = W + Q > 0$: **it increases**, and the pump gets warm.",
      "空气被压缩，外界对它做功，$W > 0$；来不及散热，$Q = 0$。所以 $\\Delta U = W + Q > 0$：**增加**，打气筒会发热。",
    ),
  },
  {
    q: t(
      "A gas expands in an insulated cylinder, pushing a piston. What happens to its internal energy?",
      "绝热气缸中的气体膨胀推动活塞，它的内能怎样变化？",
    ),
    k: "down",
    reason: t(
      "The gas does work pushing the piston, $W < 0$, and the insulation lets no heat in, $Q = 0$. Then $\\Delta U = W + Q < 0$: **it decreases**, and the gas cools.",
      "气体推动活塞对外做功，$W < 0$；绝热，$Q = 0$。所以 $\\Delta U = W + Q < 0$：**减少**，气体降温。",
    ),
  },
  {
    q: t("A gas in a rigid container is heated. What happens to its internal energy?", "刚性容器中的气体被加热，它的内能怎样变化？"),
    k: "up",
    reason: t(
      "A rigid container cannot change its volume, so no work is done, $W = 0$, while the gas absorbs heat, $Q > 0$. Then $\\Delta U = Q > 0$: **it increases**.",
      "刚性容器体积不变，没有做功，$W = 0$；气体吸热，$Q > 0$。所以 $\\Delta U = Q > 0$：**增加**。",
    ),
  },
  {
    q: t(
      "An ideal gas expands slowly at constant temperature. What happens to its internal energy?",
      "理想气体在温度不变时缓慢膨胀，它的内能怎样变化？",
    ),
    k: "same",
    reason: t(
      "An ideal gas's internal energy depends only on temperature: **it stays the same**.",
      "理想气体的内能只与温度有关：**不变**。",
    ),
  },
  {
    q: t("A gas in a rigid container cools down. What happens to its internal energy?", "刚性容器中的气体冷却，它的内能怎样变化？"),
    k: "down",
    reason: t(
      "A rigid container means no work, $W = 0$, and cooling means the gas gives out heat, $Q < 0$. Then $\\Delta U = Q < 0$: **it decreases**.",
      "刚性容器没有做功，$W = 0$；冷却说明气体放热，$Q < 0$。所以 $\\Delta U = Q < 0$：**减少**。",
    ),
  },
  {
    q: t(
      "A gas absorbs 300 J of heat and does 300 J of work. What happens to its internal energy?",
      "气体吸收 300 J 热量，同时对外做功 300 J，内能怎样变化？",
    ),
    k: "same",
    reason: t(
      "Doing work on the surroundings means $W = -300\\ \\mathrm{J}$, and absorbing heat $Q = +300\\ \\mathrm{J}$, so $\\Delta U = W + Q = -300 + 300 = 0$: **it stays the same**.",
      "气体对外做功，$W = -300\\ \\mathrm{J}$；吸热，$Q = +300\\ \\mathrm{J}$。所以 $\\Delta U = W + Q = -300 + 300 = 0$：**不变**。",
    ),
  },
  {
    q: t(
      "Compressed air escapes quickly from a tyre valve. What happens to the internal energy of the escaping gas?",
      "压缩空气从轮胎气门迅速喷出，喷出气体的内能怎样变化？",
    ),
    k: "down",
    reason: t("It does work pushing the air aside, too fast to take in heat: **it decreases**.", "它推开空气做功，来不及吸热：**减少**。"),
  },
  {
    q: t(
      "A gas absorbs 500 J of heat and does 200 J of work. What happens to its internal energy?",
      "气体吸收 500 J 热量，对外做功 200 J，内能怎样变化？",
    ),
    k: "up",
    reason: t(
      "Doing work on the surroundings means $W = -200\\ \\mathrm{J}$, and absorbing heat $Q = +500\\ \\mathrm{J}$, so $\\Delta U = W + Q = -200 + 500 = 300\\ \\mathrm{J}$: **it increases**.",
      "气体对外做功，$W = -200\\ \\mathrm{J}$；吸热，$Q = +500\\ \\mathrm{J}$。所以 $\\Delta U = W + Q = -200 + 500 = 300\\ \\mathrm{J}$：**增加**。",
    ),
  },
  {
    q: t(
      "An ideal gas is compressed slowly at constant temperature. What happens to its internal energy?",
      "理想气体在温度不变时被缓慢压缩，它的内能怎样变化？",
    ),
    k: "same",
    reason: t("Same temperature, same internal energy: **it stays the same**.", "温度不变，内能不变：**不变**。"),
  },
  {
    q: t(
      "A gas has 400 J of work done on it and gives out 600 J of heat. What happens to its internal energy?",
      "外界对气体做功 400 J，气体放热 600 J，内能怎样变化？",
    ),
    k: "down",
    reason: t(
      "Work done on the gas means $W = +400\\ \\mathrm{J}$, and giving out heat $Q = -600\\ \\mathrm{J}$, so $\\Delta U = W + Q = 400 - 600 = -200\\ \\mathrm{J}$: **it decreases**.",
      "外界对气体做功，$W = +400\\ \\mathrm{J}$；气体放热，$Q = -600\\ \\mathrm{J}$。所以 $\\Delta U = W + Q = 400 - 600 = -200\\ \\mathrm{J}$：**减少**。",
    ),
  },
  {
    q: t(
      "A gas is heated at constant pressure and expands. What happens to its internal energy?",
      "气体在压强不变时被加热而膨胀，它的内能怎样变化？",
    ),
    k: "up",
    reason: t("pV = nRT: larger V at the same p means a higher T: **it increases**.", "pV = nRT：p 不变 V 增大，T 升高：**增加**。"),
  },
  {
    q: t(
      "A sealed bottle of gas is carried up a mountain at constant temperature. What happens to the gas's internal energy?",
      "温度不变，把一瓶密封气体带上山，气体的内能怎样变化？",
    ),
    k: "same",
    reason: t("No work on it and no heat: **it stays the same**.", "没有做功也没有热交换：**不变**。"),
  },
];

const conservationBank: readonly Situation[] = [
  {
    q: t(
      "A machine is claimed to do work forever with no energy supplied. Why can it not work?",
      "有人声称一台机器不需要输入能量就能永远做功，为什么不可能？",
    ),
    a: t("It breaks the conservation of energy", "它违背能量守恒定律"),
    wrong: [
      {
        text: t("Its parts are not yet good enough", "零件还不够精密"),
        why: t("No precision can create energy.", "再精密也不能创造能量。"),
      },
      {
        text: t("It breaks only the second law", "它只违背热力学第二定律"),
        why: t("Making energy from nothing breaks the first law.", "无中生有违背的是第一定律。"),
      },
    ],
    reason: t(
      "A perpetual motion machine of the first kind: **it breaks the conservation of energy**.",
      "这是第一类永动机：**它违背能量守恒定律**。",
    ),
  },
  {
    q: t("What does the first law of thermodynamics express?", "热力学第一定律表达的是什么？"),
    a: t("The conservation of energy for thermal processes", "热现象中的能量守恒"),
    wrong: [
      { text: t("That heat flows from hot to cold", "热量从高温流向低温"), why: t("That is the second law.", "那是热力学第二定律。") },
      { text: t("That gases obey pV = nRT", "气体遵守 pV = nRT"), why: t("That is the equation of state.", "那是状态方程。") },
    ],
    reason: t(
      "$\\Delta U = W + Q$: **the conservation of energy for thermal processes**.",
      "$\\Delta U = W + Q$：**热现象中的能量守恒**。",
    ),
  },
  {
    q: t("Work and heat can both change internal energy. How do they differ?", "做功和热传递都能改变内能，它们有什么不同？"),
    a: t(
      "Work converts other energy to internal energy; heat transfers internal energy",
      "做功是其他形式能与内能的转化，热传递是内能的转移",
    ),
    wrong: [
      {
        text: t("Only work can raise the temperature", "只有做功能使温度升高"),
        why: t("Heating also raises it.", "加热同样能使温度升高。"),
      },
      {
        text: t("There is no difference at all", "完全没有区别"),
        why: t("They change internal energy in different ways.", "它们改变内能的方式不同。"),
      },
    ],
    reason: t(
      "**Work converts other energy to internal energy; heat transfers internal energy.**",
      "**做功是其他形式能与内能的转化，热传递是内能的转移。**",
    ),
  },
  {
    q: t("Rubbing your hands together warms them. This is a change of internal energy by...", "双手互搓变暖，这是通过什么改变内能的？"),
    a: t("Doing work", "做功"),
    wrong: [
      { text: t("Heat transfer", "热传递"), why: t("Nothing hotter is touching them.", "没有更热的物体接触它们。") },
      { text: t("Radiation from the sun", "太阳辐射"), why: t("It works in the dark too.", "在黑暗中也一样。") },
    ],
    reason: t("Friction does work on them: **doing work**.", "摩擦力做功：**做功**。"),
  },
  {
    q: t("For an ideal gas, internal energy depends only on...", "理想气体的内能只与什么有关？"),
    a: t("Its temperature (for a given amount of gas)", "温度（对一定量气体）"),
    wrong: [
      { text: t("Its volume", "体积"), why: t("Ideal gas molecules have no potential energy between them.", "理想气体分子间没有势能。") },
      { text: t("Its pressure", "压强"), why: t("Pressure can change at constant temperature.", "温度不变时压强也可以变。") },
    ],
    reason: t(
      "No forces between molecules, so no potential energy: **its temperature (for a given amount of gas)**.",
      "分子间无作用力，没有分子势能：**温度（对一定量气体）**。",
    ),
  },
  {
    q: t("When a gas does work on its surroundings, W in ΔU = W + Q is...", "气体对外做功时，ΔU = W + Q 中的 W……"),
    a: t("Negative", "为负"),
    wrong: [
      { text: t("Positive", "为正"), why: t("W is the work done on the gas.", "W 是外界对气体做的功。") },
      { text: t("Zero", "为零"), why: t("Work is done.", "有做功。") },
    ],
    reason: t("W counts work done on the gas: **negative**.", "W 表示外界对气体做的功：**为负**。"),
  },
  {
    q: t(
      "Energy can neither be created nor destroyed. Then why do we speak of an energy crisis?",
      "能量既不会产生也不会消失，为什么还会有能源危机？",
    ),
    a: t("Useful energy becomes spread-out heat that is hard to use again", "可利用的能量变成难以再利用的分散内能"),
    wrong: [
      { text: t("Energy is used up and disappears", "能量被用完消失了"), why: t("Energy is conserved.", "能量守恒。") },
      { text: t("Energy conservation is only approximately true", "能量守恒只是近似成立"), why: t("It holds exactly.", "它严格成立。") },
    ],
    reason: t(
      "Energy quality falls: **useful energy becomes spread-out heat that is hard to use again**.",
      "能量品质降低：**可利用的能量变成难以再利用的分散内能**。",
    ),
  },
  {
    q: t(
      "A gas is compressed in a cylinder but its internal energy stays the same. Then it must have...",
      "气缸内气体被压缩，但内能不变，那么它一定……",
    ),
    a: t("Given out as much heat as the work done on it", "放出了与外界对它做的功相等的热量"),
    wrong: [
      { text: t("Absorbed heat", "吸收了热量"), why: t("W > 0 and ΔU = 0 means Q < 0.", "W > 0、ΔU = 0，所以 Q < 0。") },
      { text: t("Exchanged no heat", "没有热交换"), why: t("Then its internal energy would rise.", "那样内能会增加。") },
    ],
    reason: t(
      "$0 = W + Q$ with $W > 0$: **given out as much heat as the work done on it**.",
      "$0 = W + Q$，$W > 0$：**放出了与外界对它做的功相等的热量**。",
    ),
  },
  {
    q: t("Who first measured the mechanical equivalent of heat, linking work and heat?", "谁最先测定了热功当量，把功和热联系起来？"),
    a: t("Joule", "焦耳"),
    wrong: [
      { text: t("Newton", "牛顿"), why: t("Newton worked on mechanics and light.", "牛顿研究的是力学和光学。") },
      { text: t("Boyle", "玻意耳"), why: t("Boyle studied gas pressure.", "玻意耳研究的是气体压强。") },
    ],
    reason: t("A falling weight turned paddles in water and warmed it: **Joule**.", "下落的重物带动叶片搅水使水升温：**焦耳**。"),
  },
  {
    q: t("A gas absorbs heat but its temperature falls. Is that possible?", "气体吸收了热量但温度降低了，可能吗？"),
    a: t("Yes, if it does more work on its surroundings than the heat it absorbs", "可能，只要它对外做的功大于吸收的热量"),
    wrong: [
      {
        text: t("No, absorbing heat always warms a gas", "不可能，吸热温度一定升高"),
        why: t("Work can take out more than the heat put in.", "对外做功可以带走更多能量。"),
      },
      { text: t("Only if the gas leaks", "只有漏气时才可能"), why: t("A fixed mass of gas can do it.", "一定质量的气体也可以。") },
    ],
    reason: t(
      "$\\Delta U = W + Q < 0$ when $-W > Q$: **yes, if it does more work on its surroundings than the heat it absorbs**.",
      "当 $-W > Q$ 时 $\\Delta U = W + Q < 0$：**可能，只要它对外做的功大于吸收的热量**。",
    ),
  },
];

/** firstLawOfThermodynamics teaches ΔU = W + Q with its signs and the conservation of energy. */
export const firstLawOfThermodynamics: TopicDef = {
  id: "first-law-of-thermodynamics",
  title: t("The First Law of Thermodynamics", "热力学第一定律"),
  summary: t(
    "Use ΔU = W + Q with the signs of work and heat, predict changes of internal energy, and explain why perpetual motion of the first kind is impossible.",
    "按功和热量的符号规定运用 ΔU = W + Q，判断内能的变化，并说明第一类永动机为什么不可能制成。",
  ),
  strand: "thermal",
  prerequisites: ["ideal-gas-law"],
  encompasses: [{ topic: "temperature-and-internal-energy", weight: 0.2 }],
  intro: t(
    `Pump up a bicycle tyre and the pump grows warm; let air rush out of a valve and it feels cold. In each case work changes the internal energy of the gas, just as heating would.

In the 1840s Joule showed that a given amount of work always produces the same amount of heating. Work and heat are two ways of moving energy, and together they account for every change in internal energy.

In this lesson we use the first law of thermodynamics, ΔU = W + Q, and its sign conventions.`,
    `给自行车打气，打气筒会变热；让空气从气门迅速喷出，会感到发凉。在这些过程中，做功和加热一样改变了气体的内能。

19 世纪 40 年代，焦耳证明一定量的功总是产生相同的热。做功和热传递是传递能量的两种方式，二者共同决定内能的变化。

这节课学习热力学第一定律 ΔU = W + Q 及其符号规定。`,
  ),
  knowledgePoints: [
    firstLawKP,
    {
      id: "predicting-internal-energy-changes",
      title: t("Predicting changes of internal energy", "判断内能的变化"),
      explanation: t(
        `To say whether internal energy rises or falls, add up what flows **in**:

- compressed ($W > 0$) or expanding ($W < 0$)? Insulated or too fast for heat to flow means $Q = 0$ (**adiabatic**);
- heated ($Q > 0$) or cooled ($Q < 0$)? A rigid container means $W = 0$.

For an **ideal gas**, internal energy depends **only on temperature**: if the temperature is unchanged, so is the internal energy, and $Q = -W$.

> **Watch out.** Absorbing heat does not by itself mean warming: the gas may do even more work at the same time.`,
        `判断内能增加还是减少，看**进入**的能量总和：

- 被压缩（$W > 0$）还是膨胀（$W < 0$）？绝热或过程太快来不及传热，$Q = 0$（**绝热过程**）；
- 吸热（$Q > 0$）还是放热（$Q < 0$）？刚性容器 $W = 0$。

**理想气体**的内能**只与温度有关**：温度不变，内能就不变，此时 $Q = -W$。

> **注意。** 吸热不一定升温：气体可能同时对外做了更多的功。`,
      ),
      generate: (rng) =>
        classify(rng, uCategories, uCases, t("ΔU = W + Q; for an ideal gas, U follows T.", "ΔU = W + Q；理想气体的内能随温度变化。")),
    },
    bank(
      "energy-conservation-and-perpetual-motion",
      t("Energy conservation and perpetual motion", "能量守恒与永动机"),
      t(
        `**Energy is conserved**: it is neither created nor destroyed, only changed from one form to another or moved from one body to another. The first law is this principle applied to heat and work.

- **Work** changes internal energy by **converting** other energy (rubbing hands, compressing a gas).
- **Heat** changes it by **transferring** internal energy from a hotter body.

A machine that does work with no energy supplied, a **perpetual motion machine of the first kind**, is impossible. Joule's paddle experiment showed that work and heat are equivalent.

> **Watch out.** Energy is conserved, yet useful energy runs down: that is why we still save energy.`,
        `**能量守恒**：能量既不会凭空产生，也不会凭空消失，只能从一种形式转化为另一种形式，或从一个物体转移到另一个物体。热力学第一定律就是它在热现象中的体现。

- **做功**改变内能是能量的**转化**（搓手、压缩气体）；
- **热传递**改变内能是内能的**转移**（从高温物体到低温物体）。

不消耗能量却能对外做功的**第一类永动机**不可能制成。焦耳的叶片搅水实验证明了功与热的等效。

> **注意。** 能量守恒，但可利用的能量会减少，所以仍要节约能源。`,
      ),
      conservationBank,
      t("Energy is conserved: ΔU = W + Q.", "能量守恒：ΔU = W + Q。"),
    ),
  ],
};

// Processes on a p–V diagram

const pvView = {
  xMax: 6,
  xStep: 0.5,
  yMin: 0,
  yMax: 5,
  yStep: 0.5,
  xName: "V/L",
  yName: "p/(10⁵ Pa)",
  xLabelEvery: 2,
  yLabelEvery: 2,
} as const;
const areaCases: readonly [number, number, number, number][] = [
  [1, 3, 4, 3],
  [1, 2, 5, 2],
  [2, 4, 4, 2],
  [1, 1, 3, 3],
  [5, 2, 2, 2],
  [4, 1, 1, 4],
  [1, 4, 5, 4],
  [2, 1, 5, 3],
  [5, 3, 1, 3],
  [1, 2, 4, 4],
  [4, 4, 2, 2],
  [2, 3, 5, 1],
];

const areaKP: KnowledgePointDef = {
  id: "work-from-a-p-v-graph",
  title: t("Work as the area under a p–V graph", "p-V 图像下的面积表示功"),
  explanation: t(
    `When a gas at pressure $p$ expands by $\\Delta V$, it pushes its boundary and does work $p\\,\\Delta V$. On a **p–V graph**, that is the **area under the line** of the process, down to the V axis.

- **Expansion** ($V$ grows): the gas does work on its surroundings equal to the area.
- **Compression** ($V$ shrinks): the surroundings do that work on the gas.

For a straight line the area is a rectangle or a trapezoid: $\\dfrac{p_A + p_B}{2}\\,|V_B - V_A|$. With $p$ in $10^5\\ \\mathrm{Pa}$ and $V$ in L, each unit of area is $10^5 \\times 10^{-3} = 100\\ \\mathrm{J}$.

> **Watch out.** A vertical line (constant volume) has no area under it: no work is done.`,
    `气体在压强 $p$ 下膨胀 $\\Delta V$，推动边界做功 $p\\,\\Delta V$。在 **p-V 图像**上，这就是过程图线**下方与 V 轴所围的面积**。

- **膨胀**（$V$ 增大）：气体对外做功，大小等于面积；
- **压缩**（$V$ 减小）：外界对气体做功，大小等于面积。

图线是直线时，面积是矩形或梯形：$\\dfrac{p_A + p_B}{2}\\,|V_B - V_A|$。$p$ 的单位为 $10^5\\ \\mathrm{Pa}$、$V$ 的单位为 L 时，每单位面积表示 $10^5 \\times 10^{-3} = 100\\ \\mathrm{J}$。

> **注意。** 竖直线（等容）下方没有面积，不做功。`,
  ),
  generate(rng) {
    const [vA, pA, vB, pB] = rng.cycle(areaCases);
    const expand = vB > vA;
    const W = ((pA + pB) / 2) * Math.abs(vB - vA) * 100;
    const svg = graph(pvView, [
      {
        kind: "area",
        points: [
          [vA, 0],
          [vA, pA],
          [vB, pB],
          [vB, 0],
        ],
      },
      {
        kind: "line",
        points: [
          [vA, pA],
          [vB, pB],
        ],
        accent: true,
      },
      { kind: "point", at: [vA, pA], label: "A", dir: "n" },
      { kind: "point", at: [vB, pB], label: "B", dir: "n" },
    ]);
    return {
      ...quantityProblem({
        prompt: expand
          ? t(
              "A gas changes from state A to state B along the straight line shown. How much work does the gas do on its surroundings?",
              "气体沿图中直线从状态 A 变化到状态 B。气体对外做了多少功？",
            )
          : t(
              "A gas changes from state A to state B along the straight line shown. How much work do the surroundings do on the gas?",
              "气体沿图中直线从状态 A 变化到状态 B。外界对气体做了多少功？",
            ),
        answer: n(W),
        unit: "J",
        mistakes: [
          { value: n(W / 100), why: t("Each unit of area is 10⁵ Pa × 10⁻³ m³ = 100 J.", "每单位面积是 10⁵ Pa × 10⁻³ m³ = 100 J。") },
          { value: n(W * 1000), why: t("1 L = 10⁻³ m³.", "1 L = 10⁻³ m³。") },
          ...(pA !== pB
            ? [
                {
                  value: n(Math.max(pA, pB) * Math.abs(vB - vA) * 100),
                  why: t(
                    "The pressure changes: use the trapezoid, not the higher pressure.",
                    "压强在变，要用梯形面积，不能只用较大的压强。",
                  ),
                },
              ]
            : []),
        ],
        solution: withCheck(
          t(
            `Area under AB $= \\dfrac{${pA} + ${pB}}{2} \\times |${vB} - ${vA}| = ${show(n(W / 100))}$ units, each $10^5\\ \\mathrm{Pa} \\times 10^{-3}\\ \\mathrm{m^3} = 100\\ \\mathrm{J}$, so $W = ${show(n(W))}\\ \\mathrm{J}$. The gas is ${expand ? "expanding, so it does this work" : "compressed, so this work is done on it"}.`,
            `AB 下方面积 $= \\dfrac{${pA} + ${pB}}{2} \\times |${vB} - ${vA}| = ${show(n(W / 100))}$ 个单位，每单位 $10^5\\ \\mathrm{Pa} \\times 10^{-3}\\ \\mathrm{m^3} = 100\\ \\mathrm{J}$，所以 $W = ${show(n(W))}\\ \\mathrm{J}$。气体${expand ? "膨胀，对外做这么多功" : "被压缩，外界对它做这么多功"}。`,
          ),
          t("Count the grid squares under the line to confirm the area. ✓", "数一数图线下方的格子，面积一致。✓"),
        ),
      }),
      figure: fig(
        svg,
        `A p–V graph, pressure in units of 10⁵ Pa against volume in litres, a straight line from A (${vA} L, ${pA}) to B (${vB} L, ${pB}) with the area under it shaded.`,
        `p-V 图像，压强单位为 10⁵ Pa，体积单位为 L：从 A（${vA} L，${pA}）到 B（${vB} L，${pB}）的直线，下方面积用阴影表示。`,
      ),
    };
  },
};

type Process = "isothermal" | "isobaric" | "isochoric" | "adiabatic";
const processCategories: Record<Process, Category> = {
  isothermal: {
    name: t("Isothermal", "等温过程"),
    not: t("Check what stays constant, or whether heat can flow.", "看哪个量不变，或能否传热。"),
  },
  isobaric: {
    name: t("Isobaric", "等压过程"),
    not: t("Check what stays constant, or whether heat can flow.", "看哪个量不变，或能否传热。"),
  },
  isochoric: {
    name: t("Isochoric", "等容过程"),
    not: t("Check what stays constant, or whether heat can flow.", "看哪个量不变，或能否传热。"),
  },
  adiabatic: {
    name: t("Adiabatic", "绝热过程"),
    not: t("Check what stays constant, or whether heat can flow.", "看哪个量不变，或能否传热。"),
  },
};
const processCases: readonly Case<Process>[] = [
  {
    q: t("A gas in a rigid steel tank is heated. Which process is it?", "刚性钢瓶中的气体被加热，这是什么过程？"),
    k: "isochoric",
    reason: t("The volume cannot change: **isochoric**.", "体积不能变：**等容过程**。"),
  },
  {
    q: t(
      "Air in a diesel engine is compressed so fast that no heat escapes. Which process is it?",
      "柴油机中的空气被迅速压缩，来不及散热，这是什么过程？",
    ),
    k: "adiabatic",
    reason: t("Q = 0: **adiabatic**.", "Q = 0：**绝热过程**。"),
  },
  {
    q: t(
      "A gas under a free, frictionless piston is slowly heated. Which process is it?",
      "活塞可无摩擦自由移动，气缸中的气体被缓慢加热，这是什么过程？",
    ),
    k: "isobaric",
    reason: t("The piston keeps the pressure fixed: **isobaric**.", "活塞使压强不变：**等压过程**。"),
  },
  {
    q: t(
      "A gas in a cylinder in a large water bath is compressed very slowly. Which process is it?",
      "放在大水槽中的气缸里的气体被非常缓慢地压缩，这是什么过程？",
    ),
    k: "isothermal",
    reason: t("The bath keeps the temperature fixed: **isothermal**.", "水槽使温度不变：**等温过程**。"),
  },
  {
    q: t("On a p–V graph a process is a vertical line. Which process is it?", "p-V 图像上某过程是一条竖直线，这是什么过程？"),
    k: "isochoric",
    reason: t("V is constant: **isochoric**.", "V 不变：**等容过程**。"),
  },
  {
    q: t("On a p–V graph a process is a horizontal line. Which process is it?", "p-V 图像上某过程是一条水平线，这是什么过程？"),
    k: "isobaric",
    reason: t("p is constant: **isobaric**.", "p 不变：**等压过程**。"),
  },
  {
    q: t(
      "On a p–V graph a process follows a hyperbola, pV staying the same. Which process is it?",
      "p-V 图像上某过程沿 pV 不变的双曲线，这是什么过程？",
    ),
    k: "isothermal",
    reason: t("pV constant means T constant: **isothermal**.", "pV 不变即 T 不变：**等温过程**。"),
  },
  {
    q: t("A gas expands in a well-insulated cylinder. Which process is it?", "气体在隔热良好的气缸中膨胀，这是什么过程？"),
    k: "adiabatic",
    reason: t("No heat in or out: **adiabatic**.", "没有热量进出：**绝热过程**。"),
  },
  {
    q: t(
      "A gas does work but its internal energy is unchanged, the heat it absorbs equal to the work. Which process is it?",
      "气体对外做功，内能却不变，吸收的热量等于做的功，这是什么过程？",
    ),
    k: "isothermal",
    reason: t("ΔU = 0 means T is unchanged: **isothermal**.", "ΔU = 0 即温度不变：**等温过程**。"),
  },
  {
    q: t("A gas does no work while it absorbs heat. Which process is it?", "气体吸热但不做功，这是什么过程？"),
    k: "isochoric",
    reason: t("W = 0 means V is unchanged: **isochoric**.", "W = 0 即体积不变：**等容过程**。"),
  },
  {
    q: t(
      "The gas in a cylinder is heated while a loaded piston rises freely. Which process is it?",
      "活塞上放着重物，可自由上升，气缸中的气体被加热，这是什么过程？",
    ),
    k: "isobaric",
    reason: t("The load sets a fixed pressure: **isobaric**.", "重物使压强保持一定：**等压过程**。"),
  },
  {
    q: t(
      "A gas's internal energy changes by exactly the work done on it. Which process is it?",
      "气体内能的变化恰好等于外界对它做的功，这是什么过程？",
    ),
    k: "adiabatic",
    reason: t("ΔU = W means Q = 0: **adiabatic**.", "ΔU = W 即 Q = 0：**绝热过程**。"),
  },
];

const processKP: KnowledgePointDef = {
  id: "naming-gas-processes",
  title: t("Isothermal, isobaric, isochoric and adiabatic", "等温、等压、等容和绝热过程"),
  explanation: t(
    `Four special processes, each with the first law simplified:

| Process | What is fixed | On a p–V graph | First law |
| :-- | :-- | :-- | :-- |
| **Isothermal** | $T$ | hyperbola | $\\Delta U = 0$, $Q = -W$ |
| **Isobaric** | $p$ | horizontal line | $W = -p\\Delta V$ |
| **Isochoric** | $V$ | vertical line | $W = 0$, $\\Delta U = Q$ |
| **Adiabatic** | no heat flows | steeper than an isotherm | $Q = 0$, $\\Delta U = W$ |

A process is adiabatic when the gas is insulated or the change is too fast for heat to flow.

> **Watch out.** Adiabatic does not mean constant temperature: adiabatic compression heats a gas.`,
    `四种特殊过程及热力学第一定律的简化形式：

| 过程 | 不变的量 | p-V 图像 | 第一定律 |
| :-- | :-- | :-- | :-- |
| **等温** | $T$ | 双曲线 | $\\Delta U = 0$，$Q = -W$ |
| **等压** | $p$ | 水平线 | $W = -p\\Delta V$ |
| **等容** | $V$ | 竖直线 | $W = 0$，$\\Delta U = Q$ |
| **绝热** | 没有热交换 | 比等温线更陡 | $Q = 0$，$\\Delta U = W$ |

气体被隔热，或过程太快来不及传热，都可看作绝热过程。

> **注意。** 绝热不等于温度不变：绝热压缩会使气体升温。`,
  ),
  generate: (rng) =>
    classify(rng, processCategories, processCases, t("Ask what is fixed: T, p, V, or the heat.", "看哪个不变：T、p、V，还是没有热交换。")),
};

const pvLawCases: readonly { kind: "p" | "v"; v1: number; v2: number; p1: number; p2: number; Q: number }[] = [
  { kind: "p", v1: 1, v2: 4, p1: 2, p2: 2, Q: 1500 },
  { kind: "v", v1: 2, v2: 2, p1: 1, p2: 4, Q: 900 },
  { kind: "p", v1: 2, v2: 5, p1: 3, p2: 3, Q: 2500 },
  { kind: "p", v1: 5, v2: 2, p1: 1, p2: 1, Q: -750 },
  { kind: "v", v1: 3, v2: 3, p1: 4, p2: 1, Q: -1350 },
  { kind: "p", v1: 1, v2: 3, p1: 4, p2: 4, Q: 2000 },
  { kind: "v", v1: 4, v2: 4, p1: 2, p2: 3, Q: 600 },
  { kind: "p", v1: 4, v2: 1, p1: 2, p2: 2, Q: -1500 },
  { kind: "p", v1: 2, v2: 4, p1: 1, p2: 1, Q: 500 },
  { kind: "v", v1: 1, v2: 1, p1: 3, p2: 1, Q: -300 },
  { kind: "p", v1: 1, v2: 5, p1: 3, p2: 3, Q: 3000 },
  { kind: "v", v1: 5, v2: 5, p1: 1, p2: 2, Q: 750 },
];

const pvLawKP: KnowledgePointDef = {
  id: "first-law-on-a-p-v-graph",
  title: t("The first law on a p–V graph", "p-V 图像中的热力学第一定律"),
  explanation: t(
    `Read the work from the graph, then apply $\\Delta U = W + Q$:

- **isobaric** (horizontal line): the gas does work $p\\,\\Delta V$, so $W = -p\\,\\Delta V$ when it expands and $+p\\,|\\Delta V|$ when it is compressed;
- **isochoric** (vertical line): $W = 0$, so $\\Delta U = Q$.

With $p$ in $10^5\\ \\mathrm{Pa}$ and $V$ in L, $p\\,\\Delta V$ comes in hundreds of joules.

> **Watch out.** In an expansion the work done on the gas is negative: heat absorbed minus work done by the gas.`,
    `先由图像求功，再用 $\\Delta U = W + Q$：

- **等压**（水平线）：气体对外做功 $p\\,\\Delta V$，膨胀时 $W = -p\\,\\Delta V$，压缩时 $W = +p\\,|\\Delta V|$；
- **等容**（竖直线）：$W = 0$，所以 $\\Delta U = Q$。

$p$ 的单位为 $10^5\\ \\mathrm{Pa}$、$V$ 的单位为 L 时，$p\\,\\Delta V$ 以百焦耳计。

> **注意。** 膨胀时外界对气体做的功为负：内能变化等于吸收的热量减去气体对外做的功。`,
  ),
  generate(rng) {
    const c = rng.cycle(pvLawCases);
    const W = -c.p1 * (c.v2 - c.v1) * 100;
    const U = W + c.Q;
    const svg = graph(pvView, [
      {
        kind: "line",
        points: [
          [c.v1, c.p1],
          [c.v2, c.p2],
        ],
        accent: true,
      },
      { kind: "point", at: [c.v1, c.p1], label: "A", dir: c.kind === "p" ? "n" : c.p1 > c.p2 ? "ne" : "se" },
      { kind: "point", at: [c.v2, c.p2], label: "B", dir: c.kind === "p" ? "n" : c.p2 > c.p1 ? "ne" : "se" },
    ]);
    const heat =
      c.Q > 0 ? t(`absorbs ${c.Q} J of heat`, `吸收 ${c.Q} J 的热量`) : t(`gives out ${-c.Q} J of heat`, `放出 ${-c.Q} J 的热量`);
    return {
      ...quantityProblem({
        prompt: t(
          `A gas changes from state A to state B along the line shown and ${heat.en}. By how much does its internal energy change? (Give a decrease as a negative number.)`,
          `气体沿图中直线从状态 A 变化到状态 B，${heat["zh-CN"]}。它的内能变化了多少？（减少用负数表示。）`,
        ),
        answer: n(U),
        unit: "J",
        mistakes: [
          ...(W !== 0
            ? [
                {
                  value: n(c.Q - W),
                  why: t("Expanding gas does work: W on the gas is negative.", "气体膨胀对外做功，外界对气体做的功为负。"),
                },
              ]
            : []),
          ...(W !== 0 ? [{ value: n(c.Q + W / 100), why: t("Each unit of p·V is 100 J.", "p·V 每单位为 100 J。") }] : []),
          { value: n(-U), why: t("Check the signs of W and Q.", "检查 W 和 Q 的符号。") },
        ],
        solution: withCheck(
          c.kind === "v"
            ? t(
                `The line is vertical, so $V$ is constant and $W = 0$. $\\Delta U = Q = ${c.Q}\\ \\mathrm{J}$.`,
                `图线竖直，体积不变，$W = 0$。$\\Delta U = Q = ${c.Q}\\ \\mathrm{J}$。`,
              )
            : t(
                `The line is horizontal at $p = ${c.p1} \\times 10^5\\ \\mathrm{Pa}$; $\\Delta V = ${c.v2 - c.v1}\\ \\mathrm{L}$. Work on the gas $W = -p\\,\\Delta V = -${c.p1} \\times 10^5 \\times (${c.v2 - c.v1}) \\times 10^{-3} = ${W}\\ \\mathrm{J}$. $\\Delta U = W + Q = ${W} + (${c.Q}) = ${U}\\ \\mathrm{J}$.`,
                `图线水平，$p = ${c.p1} \\times 10^5\\ \\mathrm{Pa}$；$\\Delta V = ${c.v2 - c.v1}\\ \\mathrm{L}$。外界对气体做功 $W = -p\\,\\Delta V = -${c.p1} \\times 10^5 \\times (${c.v2 - c.v1}) \\times 10^{-3} = ${W}\\ \\mathrm{J}$。$\\Delta U = W + Q = ${W} + (${c.Q}) = ${U}\\ \\mathrm{J}$。`,
              ),
          t(
            `pV goes from ${c.p1 * c.v1} to ${c.p2 * c.v2}, so T ${c.p2 * c.v2 > c.p1 * c.v1 ? "rises" : "falls"}, and ΔU is ${U > 0 ? "positive" : "negative"}. ✓`,
            `pV 从 ${c.p1 * c.v1} 变为 ${c.p2 * c.v2}，温度${c.p2 * c.v2 > c.p1 * c.v1 ? "升高" : "降低"}，ΔU ${U > 0 ? "为正" : "为负"}。✓`,
          ),
        ),
      }),
      figure: fig(
        svg,
        `A p–V graph, pressure in units of 10⁵ Pa against volume in litres: a ${c.kind === "p" ? "horizontal" : "vertical"} line from A (${c.v1} L, ${c.p1}) to B (${c.v2} L, ${c.p2}).`,
        `p-V 图像，压强单位为 10⁵ Pa，体积单位为 L：从 A（${c.v1} L，${c.p1}）到 B（${c.v2} L，${c.p2}）的${c.kind === "p" ? "水平" : "竖直"}线段。`,
      ),
    };
  },
};

/** thermodynamicProcesses teaches work on a p–V graph and the four special processes of a gas. */
export const thermodynamicProcesses: TopicDef = {
  id: "thermodynamic-processes",
  title: t("Gas Processes on a p–V Graph", "p-V 图像与气体的变化过程"),
  summary: t(
    "Find work as the area under a p–V graph, recognise isothermal, isobaric, isochoric and adiabatic processes, and apply the first law to each.",
    "用 p-V 图像下的面积求功，识别等温、等压、等容和绝热过程，并对每种过程运用热力学第一定律。",
  ),
  strand: "thermal",
  prerequisites: ["first-law-of-thermodynamics"],
  encompasses: [{ topic: "first-law-of-thermodynamics", weight: 0.2 }],
  intro: t(
    `Every state of a gas is a point on a p–V graph, and every change is a path between points. The path tells you more than where the gas ends up: the area beneath it is the work the gas did on the way.

Four paths matter most: at constant temperature, at constant pressure, at constant volume, and with no heat flowing at all. Engines and refrigerators are built from them.

In this lesson we read work from a p–V graph, name the four processes, and apply the first law to them.`,
    `气体的每个状态都是 p-V 图像上的一个点，每次变化都是点之间的一条路径。路径不仅告诉我们气体最终在哪里，它下方的面积还表示过程中气体做的功。

最重要的路径有四种：温度不变、压强不变、体积不变，以及完全没有热交换。热机和冰箱都由它们组成。

这节课从 p-V 图像中读出功，识别四种过程，并对它们运用热力学第一定律。`,
  ),
  knowledgePoints: [areaKP, processKP, pvLawKP],
};

// The second law, heat engines and entropy

const engineCases: readonly { kind: "w" | "c" | "carnot"; a: number; b: number }[] = [
  { kind: "w", a: 300, b: 1200 },
  { kind: "c", a: 2000, b: 1400 },
  { kind: "carnot", a: 527, b: 27 },
  { kind: "w", a: 450, b: 1500 },
  { kind: "c", a: 5000, b: 3000 },
  { kind: "carnot", a: 327, b: 27 },
  { kind: "w", a: 2.4, b: 6 },
  { kind: "c", a: 800, b: 600 },
  { kind: "carnot", a: 227, b: 27 },
  { kind: "w", a: 700, b: 2000 },
  { kind: "c", a: 1000, b: 650 },
  { kind: "carnot", a: 1127, b: 127 },
];

const engineKP: KnowledgePointDef = {
  id: "heat-engine-efficiency",
  title: t("The efficiency of a heat engine", "热机的效率"),
  explanation: t(
    `A **heat engine** takes heat $Q_\\mathrm{h}$ from a hot source, does work $W$, and must give out the rest, $Q_\\mathrm{c}$, to a cold sink: $Q_\\mathrm{h} = W + Q_\\mathrm{c}$. Its **efficiency** is

$$\\eta = \\frac{W}{Q_\\mathrm{h}} = 1 - \\frac{Q_\\mathrm{c}}{Q_\\mathrm{h}}.$$

No engine working between temperatures $T_\\mathrm{h}$ and $T_\\mathrm{c}$ can beat the ideal **Carnot** engine:

$$\\eta_\\mathrm{max} = 1 - \\frac{T_\\mathrm{c}}{T_\\mathrm{h}}, \\quad T \\text{ in kelvin}.$$

> **Watch out.** $Q_\\mathrm{c}$ can never be zero: no engine turns all its heat into work.`,
    `**热机**从高温热源吸收热量 $Q_\\mathrm{h}$，对外做功 $W$，其余热量 $Q_\\mathrm{c}$ 必须放给低温热源：$Q_\\mathrm{h} = W + Q_\\mathrm{c}$。热机**效率**为

$$\\eta = \\frac{W}{Q_\\mathrm{h}} = 1 - \\frac{Q_\\mathrm{c}}{Q_\\mathrm{h}}。$$

工作在温度 $T_\\mathrm{h}$ 和 $T_\\mathrm{c}$ 之间的热机，效率不可能超过理想的**卡诺**热机：

$$\\eta_\\mathrm{max} = 1 - \\frac{T_\\mathrm{c}}{T_\\mathrm{h}}，\\quad T \\text{ 用热力学温度}。$$

> **注意。** $Q_\\mathrm{c}$ 不可能为零：没有热机能把吸收的热量全部变成功。`,
  ),
  generate(rng) {
    const c = rng.cycle(engineCases);
    if (c.kind === "w") {
      const unit = c.a < 10 ? "kJ" : "J";
      const eta = n(c.a).div(n(c.b)).mul(n(100));
      return quantityProblem({
        prompt: t(
          `In each cycle a heat engine takes in $${c.b}\\ \\mathrm{${unit}}$ of heat and does $${c.a}\\ \\mathrm{${unit}}$ of work. What is its efficiency?`,
          `热机每个循环吸收 $${c.b}\\ \\mathrm{${unit}}$ 的热量，对外做功 $${c.a}\\ \\mathrm{${unit}}$。它的效率是多少？`,
        ),
        answer: eta,
        unit: "%",
        mistakes: [{ value: n(100).sub(eta), why: t("η = W/Q_h, the part turned into work.", "η = W/Q_h，是变成功的那部分。") }],
        solution: withCheck(
          t(
            `$\\eta = \\dfrac{W}{Q_\\mathrm{h}} = \\dfrac{${c.a}}{${c.b}} = ${show(eta)}\\%$.`,
            `$\\eta = \\dfrac{W}{Q_\\mathrm{h}} = \\dfrac{${c.a}}{${c.b}} = ${show(eta)}\\%$。`,
          ),
          t(
            `The rest, $${show(n(c.b).sub(n(c.a)))}\\ \\mathrm{${unit}}$, goes to the cold sink. ✓`,
            `其余 $${show(n(c.b).sub(n(c.a)))}\\ \\mathrm{${unit}}$ 放给低温热源。✓`,
          ),
        ),
      });
    }
    if (c.kind === "c") {
      const eta = n(1)
        .sub(n(c.b).div(n(c.a)))
        .mul(n(100));
      return quantityProblem({
        prompt: t(
          `In each cycle a heat engine takes in $${c.a}\\ \\mathrm{J}$ of heat from a hot source and gives out $${c.b}\\ \\mathrm{J}$ to a cold sink. What is its efficiency?`,
          `热机每个循环从高温热源吸收 $${c.a}\\ \\mathrm{J}$ 的热量，向低温热源放出 $${c.b}\\ \\mathrm{J}$。它的效率是多少？`,
        ),
        answer: eta,
        unit: "%",
        mistakes: [
          {
            value: n(c.b).div(n(c.a)).mul(n(100)),
            why: t("That is the share given out; η = 1 − Q_c/Q_h.", "那是放出的比例；η = 1 − Q_c/Q_h。"),
          },
        ],
        solution: withCheck(
          t(
            `$W = Q_\\mathrm{h} - Q_\\mathrm{c} = ${c.a - c.b}\\ \\mathrm{J}$, so $\\eta = \\dfrac{W}{Q_\\mathrm{h}} = \\dfrac{${c.a - c.b}}{${c.a}} = ${show(eta)}\\%$.`,
            `$W = Q_\\mathrm{h} - Q_\\mathrm{c} = ${c.a - c.b}\\ \\mathrm{J}$，所以 $\\eta = \\dfrac{W}{Q_\\mathrm{h}} = \\dfrac{${c.a - c.b}}{${c.a}} = ${show(eta)}\\%$。`,
          ),
          t(`$1 - \\dfrac{${c.b}}{${c.a}}$ gives the same. ✓`, `$1 - \\dfrac{${c.b}}{${c.a}}$ 结果相同。✓`),
        ),
      });
    }
    const Th = n(c.a + 273);
    const Tc = n(c.b + 273);
    const eta = n(1).sub(Tc.div(Th)).mul(n(100));
    return quantityProblem({
      prompt: t(
        `A heat engine works between a hot source at $${c.a}\\ ^\\circ\\mathrm{C}$ and a cold sink at $${c.b}\\ ^\\circ\\mathrm{C}$. What is the greatest efficiency it could possibly have? Take $T = t + 273\\ \\mathrm{K}$.`,
        `热机工作在 $${c.a}\\ ^\\circ\\mathrm{C}$ 的高温热源和 $${c.b}\\ ^\\circ\\mathrm{C}$ 的低温热源之间。它的效率最高可能是多少？取 $T = t + 273\\ \\mathrm{K}$。`,
      ),
      answer: eta,
      unit: "%",
      sigFigs: 3,
      mistakes: [
        {
          value: n(1)
            .sub(n(c.b).div(n(c.a)))
            .mul(n(100)),
          why: t("Use kelvin temperatures.", "要用热力学温度。"),
        },
        { value: Tc.div(Th).mul(n(100)), why: t("η_max = 1 − T_c/T_h.", "η_max = 1 − T_c/T_h。") },
      ],
      solution: withCheck(
        t(
          `$T_\\mathrm{h} = ${show(Th)}\\ \\mathrm{K}$, $T_\\mathrm{c} = ${show(Tc)}\\ \\mathrm{K}$, so $\\eta_\\mathrm{max} = 1 - \\dfrac{${show(Tc)}}{${show(Th)}} = ${show(eta, 3)}\\%$.`,
          `$T_\\mathrm{h} = ${show(Th)}\\ \\mathrm{K}$，$T_\\mathrm{c} = ${show(Tc)}\\ \\mathrm{K}$，所以 $\\eta_\\mathrm{max} = 1 - \\dfrac{${show(Tc)}}{${show(Th)}} = ${show(eta, 3)}\\%$。`,
        ),
        t("Less than 100%, as every engine must be. ✓", "小于 100%，任何热机都是如此。✓"),
      ),
    });
  },
};

const secondLawBank: readonly Situation[] = [
  {
    q: t("Which statement is Clausius's form of the second law?", "下列哪个是热力学第二定律的克劳修斯表述？"),
    a: t("Heat cannot by itself flow from a colder body to a hotter one", "热量不能自发地从低温物体传到高温物体"),
    wrong: [
      { text: t("Energy cannot be created or destroyed", "能量既不能产生也不能消灭"), why: t("That is the first law.", "那是第一定律。") },
      {
        text: t("Heat can never flow from cold to hot", "热量永远不能从低温物体传到高温物体"),
        why: t("A refrigerator does it, using work.", "冰箱消耗功就能做到。"),
      },
    ],
    reason: t("**Heat cannot by itself flow from a colder body to a hotter one.**", "**热量不能自发地从低温物体传到高温物体。**"),
  },
  {
    q: t("Which statement is Kelvin's form of the second law?", "下列哪个是热力学第二定律的开尔文表述？"),
    a: t(
      "No engine can take heat from one source and turn it all into work with no other effect",
      "不可能从单一热源吸收热量，使之完全变成功，而不产生其他影响",
    ),
    wrong: [
      {
        text: t("Work can never be turned into heat", "功不能转化为热"),
        why: t("Friction turns work wholly into heat.", "摩擦能把功完全转化为热。"),
      },
      {
        text: t("Heat flows from hot to cold", "热量从高温传到低温"),
        why: t("That fact is closer to Clausius's form.", "这更接近克劳修斯表述。"),
      },
    ],
    reason: t(
      "**No engine can take heat from one source and turn it all into work with no other effect.**",
      "**不可能从单一热源吸收热量，使之完全变成功，而不产生其他影响。**",
    ),
  },
  {
    q: t(
      "A refrigerator moves heat from its cold inside to the warm kitchen. Does this break the second law?",
      "冰箱把热量从低温的冷藏室送到温暖的厨房，违背热力学第二定律吗？",
    ),
    a: t("No, because it uses work from electricity", "不违背，因为它消耗了电能做功"),
    wrong: [
      {
        text: t("Yes, heat never flows from cold to hot", "违背，热量不能从低温传到高温"),
        why: t("It cannot do so by itself; with work it can.", "是不能自发，消耗功就可以。"),
      },
      { text: t("No, because the kitchen is colder", "不违背，因为厨房更冷"), why: t("The kitchen is warmer.", "厨房更热。") },
    ],
    reason: t("Not by itself: **no, because it uses work from electricity**.", "不是自发的：**不违背，因为它消耗了电能做功**。"),
  },
  {
    q: t(
      "A machine is claimed to run a ship by taking heat from the sea and turning it all into work. Why can it not work?",
      "有人设想从海水中吸热并全部转化为功来驱动轮船，为什么不可能？",
    ),
    a: t("It breaks the second law of thermodynamics", "它违背热力学第二定律"),
    wrong: [
      {
        text: t("It breaks the conservation of energy", "它违背能量守恒定律"),
        why: t("The energy is there in the sea.", "海水中确实有能量。"),
      },
      {
        text: t("The sea is too cold to hold any energy", "海水太冷，没有能量"),
        why: t("Seawater has plenty of internal energy.", "海水有大量内能。"),
      },
    ],
    reason: t(
      "A perpetual motion machine of the second kind: **it breaks the second law of thermodynamics**.",
      "这是第二类永动机：**它违背热力学第二定律**。",
    ),
  },
  {
    q: t("What does the second law say about natural processes involving heat?", "热力学第二定律说明与热现象有关的自然过程怎样？"),
    a: t("They are irreversible: they run one way by themselves", "具有方向性，是不可逆的"),
    wrong: [
      {
        text: t("They can run either way equally", "可以同样地向两个方向进行"),
        why: t("A broken egg does not reassemble.", "打碎的鸡蛋不会复原。"),
      },
      { text: t("They always lose energy", "总会丢失能量"), why: t("Energy is conserved.", "能量守恒。") },
    ],
    reason: t("**They are irreversible: they run one way by themselves.**", "**具有方向性，是不可逆的。**"),
  },
  {
    q: t("Why can no heat engine be 100% efficient?", "为什么热机的效率不可能达到 100%？"),
    a: t("It must give out some heat to a cold sink", "它必须向低温热源放出一部分热量"),
    wrong: [
      {
        text: t("Only because of friction", "只是因为有摩擦"),
        why: t("Even with no friction, some heat must go to the sink.", "即使没有摩擦，也必须向低温热源放热。"),
      },
      { text: t("Because energy is not conserved", "因为能量不守恒"), why: t("Energy is conserved.", "能量守恒。") },
    ],
    reason: t("**It must give out some heat to a cold sink.**", "**它必须向低温热源放出一部分热量。**"),
  },
  {
    q: t("Which of these is reversible?", "下列哪个过程是可逆的？"),
    a: t("None of them, strictly: real processes with heat are irreversible", "严格说都不是：有热现象的实际过程都不可逆"),
    wrong: [
      {
        text: t("A hot cup cooling in a room", "热杯子在房间中冷却"),
        why: t("It never warms up again by itself.", "它不会自发地重新变热。"),
      },
      { text: t("Ink spreading in water", "墨水在水中扩散"), why: t("It never gathers back by itself.", "它不会自发地重新聚拢。") },
    ],
    reason: t("**None of them, strictly: real processes with heat are irreversible.**", "**严格说都不是：有热现象的实际过程都不可逆。**"),
  },
  {
    q: t("How does a heat pump warm a house?", "热泵是怎样给房屋供暖的？"),
    a: t("It uses work to move heat from the cold outside into the warm house", "消耗功把热量从低温的室外送到温暖的室内"),
    wrong: [
      { text: t("It makes heat from nothing", "凭空产生热"), why: t("Energy is conserved.", "能量守恒。") },
      {
        text: t("Heat flows in by itself", "热量自发地流进来"),
        why: t("Heat does not flow from cold to hot by itself.", "热量不会自发地从低温流向高温。"),
      },
    ],
    reason: t("**It uses work to move heat from the cold outside into the warm house.**", "**消耗功把热量从低温的室外送到温暖的室内。**"),
  },
  {
    q: t("How can the efficiency of a heat engine be raised?", "怎样提高热机的效率？"),
    a: t("Make the hot source hotter or the cold sink colder, and reduce losses", "提高高温热源温度或降低低温热源温度，并减少损耗"),
    wrong: [
      {
        text: t("Make it run faster", "让它转得更快"),
        why: t("Speed does not change the temperature limit.", "转速不改变温度决定的上限。"),
      },
      { text: t("Use more fuel", "用更多燃料"), why: t("More fuel gives more work, not a better ratio.", "燃料多做功多，但比例不变。") },
    ],
    reason: t(
      "η_max = 1 − T_c/T_h: **make the hot source hotter or the cold sink colder, and reduce losses**.",
      "η_max = 1 − T_c/T_h：**提高高温热源温度或降低低温热源温度，并减少损耗**。",
    ),
  },
  {
    q: t("Do the first and second laws contradict each other?", "热力学第一定律和第二定律相互矛盾吗？"),
    a: t(
      "No: the first limits how much energy, the second which way it goes",
      "不矛盾：第一定律说明能量的数量关系，第二定律说明过程的方向",
    ),
    wrong: [
      {
        text: t("Yes, the second law breaks energy conservation", "矛盾，第二定律违背能量守恒"),
        why: t("It obeys it and adds a direction.", "它遵守能量守恒，并补充了方向。"),
      },
      {
        text: t("They say the same thing", "它们说的是同一件事"),
        why: t("One is about amount, the other about direction.", "一个讲数量，一个讲方向。"),
      },
    ],
    reason: t(
      "**No: the first limits how much energy, the second which way it goes.**",
      "**不矛盾：第一定律说明能量的数量关系，第二定律说明过程的方向。**",
    ),
  },
];

const entropyBank: readonly Situation[] = [
  {
    q: t("What does entropy measure, roughly?", "熵大致衡量的是什么？"),
    a: t("The disorder of a system: how many ways its particles can be arranged", "系统的无序程度：微观状态数的多少"),
    wrong: [
      {
        text: t("Its temperature", "它的温度"),
        why: t("A system at one temperature can have more or less entropy.", "同一温度的系统熵可多可少。"),
      },
      { text: t("Its total energy", "它的总能量"), why: t("Energy is conserved; entropy is not.", "能量守恒，熵却不守恒。") },
    ],
    reason: t("**The disorder of a system: how many ways its particles can be arranged.**", "**系统的无序程度：微观状态数的多少。**"),
  },
  {
    q: t("In an isolated system, what happens to entropy in natural processes?", "在孤立系统中，自然过程中熵怎样变化？"),
    a: t("It never decreases", "不会减小"),
    wrong: [
      { text: t("It always stays the same", "总保持不变"), why: t("Irreversible processes increase it.", "不可逆过程使熵增加。") },
      { text: t("It can freely rise or fall", "可以任意增大或减小"), why: t("Left to itself, it cannot fall.", "孤立系统的熵不会减小。") },
    ],
    reason: t("The law of increasing entropy: **it never decreases**.", "熵增加原理：**不会减小**。"),
  },
  {
    q: t("A drop of ink spreads through a glass of water. What happens to the entropy?", "一滴墨水在一杯水中扩散开，熵怎样变化？"),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("Spreading out is more disorder.", "散开是更无序。") },
      { text: t("It stays the same", "不变"), why: t("Diffusion is irreversible.", "扩散是不可逆过程。") },
    ],
    reason: t("More disorder: **it increases**.", "更无序：**增大**。"),
  },
  {
    q: t(
      "Water freezes in a freezer and becomes more ordered. Does this break the law of increasing entropy?",
      "水在冰箱冷冻室中结冰，变得更有序，这违背熵增加原理吗？",
    ),
    a: t("No: the water is not isolated, and the kitchen's entropy rises more", "不违背：水不是孤立系统，厨房环境的熵增加得更多"),
    wrong: [
      {
        text: t("Yes, entropy can never decrease anywhere", "违背，熵在任何地方都不能减小"),
        why: t("The law is for isolated systems.", "该原理针对孤立系统。"),
      },
      {
        text: t("No, because ice has more entropy than water", "不违背，因为冰的熵比水大"),
        why: t("Ice is more ordered, with less entropy.", "冰更有序，熵更小。"),
      },
    ],
    reason: t(
      "**No: the water is not isolated, and the kitchen's entropy rises more.**",
      "**不违背：水不是孤立系统，厨房环境的熵增加得更多。**",
    ),
  },
  {
    q: t(
      "Two gases in the halves of a box are let mix. Why do they never unmix by themselves?",
      "盒子两半的两种气体混合后，为什么不会自发地重新分开？",
    ),
    a: t("Mixed states are vastly more likely than separated ones", "混合状态的微观状态数远多于分开的状态"),
    wrong: [
      { text: t("The molecules stick together", "分子粘在一起"), why: t("They keep moving freely.", "它们仍在自由运动。") },
      { text: t("Energy would be lost", "能量会丢失"), why: t("Energy has nothing to do with it.", "这与能量无关。") },
    ],
    reason: t("**Mixed states are vastly more likely than separated ones.**", "**混合状态的微观状态数远多于分开的状态。**"),
  },
  {
    q: t("Heat flows from a hot body to a cold one. What happens to the total entropy?", "热量从高温物体传到低温物体，总熵怎样变化？"),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("Natural processes do not lower total entropy.", "自然过程不会使总熵减小。") },
      { text: t("It stays the same", "不变"), why: t("This flow is irreversible.", "这是不可逆过程。") },
    ],
    reason: t("An irreversible natural process: **it increases**.", "自然发生的不可逆过程：**增大**。"),
  },
  {
    q: t("Which has more entropy: a gram of ice or a gram of steam?", "1 g 冰和 1 g 水蒸气，哪个熵更大？"),
    a: t("The steam", "水蒸气"),
    wrong: [
      { text: t("The ice", "冰"), why: t("Ice is the most ordered.", "冰最有序。") },
      { text: t("They are equal", "相等"), why: t("Same mass, very different disorder.", "质量相同，无序程度差别很大。") },
    ],
    reason: t("Gas molecules are the most disordered: **the steam**.", "气体分子最无序：**水蒸气**。"),
  },
  {
    q: t("The law of increasing entropy is another way of stating...", "熵增加原理是哪条定律的另一种表述？"),
    a: t("The second law of thermodynamics", "热力学第二定律"),
    wrong: [
      {
        text: t("The first law of thermodynamics", "热力学第一定律"),
        why: t("The first law is about energy amounts.", "第一定律讲能量的数量。"),
      },
      { text: t("Boyle's law", "玻意耳定律"), why: t("Boyle's law relates p and V.", "玻意耳定律讲 p 与 V 的关系。") },
    ],
    reason: t(
      "Both give natural processes a direction: **the second law of thermodynamics**.",
      "二者都说明自然过程的方向：**热力学第二定律**。",
    ),
  },
  {
    q: t(
      "As energy is used, it spreads out into the surroundings as heat. What happens to its usefulness?",
      "能量被使用后以热的形式分散到环境中，它的可利用性怎样？",
    ),
    a: t("It falls: energy degrades even though it is conserved", "降低了：能量虽守恒，但品质下降（能量耗散）"),
    wrong: [
      {
        text: t("It stays the same, since energy is conserved", "不变，因为能量守恒"),
        why: t("Spread-out heat is hard to use.", "分散的内能很难再利用。"),
      },
      { text: t("It rises", "提高了"), why: t("Spreading lowers quality.", "分散会降低品质。") },
    ],
    reason: t("**It falls: energy degrades even though it is conserved.**", "**降低了：能量虽守恒，但品质下降（能量耗散）。**"),
  },
  {
    q: t("Shuffled cards are almost never in order. This is like entropy because...", "洗过的牌几乎从不按顺序排列，这与熵相似，因为……"),
    a: t("Disordered arrangements far outnumber ordered ones", "无序排列的数目远多于有序排列"),
    wrong: [
      { text: t("Ordered cards have more energy", "有序的牌能量更多"), why: t("Energy is not the point.", "与能量无关。") },
      { text: t("Shuffling destroys cards", "洗牌会毁掉牌"), why: t("The cards are all still there.", "牌都还在。") },
    ],
    reason: t("**Disordered arrangements far outnumber ordered ones.**", "**无序排列的数目远多于有序排列。**"),
  },
];

/** secondLawAndHeatEngines teaches heat-engine efficiency, the statements of the second law and entropy. */
export const secondLawAndHeatEngines: TopicDef = {
  id: "second-law-and-heat-engines",
  title: t("The Second Law, Heat Engines and Entropy", "热力学第二定律、热机与熵"),
  summary: t(
    "Calculate the efficiency of a heat engine and its Carnot limit, state the second law in Clausius's and Kelvin's forms, and describe entropy and irreversibility.",
    "计算热机效率和卡诺效率上限，掌握热力学第二定律的克劳修斯表述和开尔文表述，理解熵和不可逆性。",
  ),
  strand: "thermal",
  prerequisites: ["first-law-of-thermodynamics", "engine-efficiency-middle"],
  encompasses: [{ topic: "first-law-of-thermodynamics", weight: 0.2 }],
  intro: t(
    `A hot cup of tea cools in a room; it never warms itself by taking heat from the cooler air, though energy would be conserved either way. Something besides energy decides which way things go.

The **second law of thermodynamics** names it: heat does not flow from cold to hot by itself, and no engine can turn all of its heat into work. Every engine must throw some heat away, and its temperatures set a limit on how well it can do.

In this lesson we calculate the efficiency of heat engines, meet the second law in its classic forms, and see how entropy describes the direction of natural processes.`,
    `一杯热茶在房间里会变凉，却从不会从较冷的空气中吸热而自己变热，尽管两种情况下能量都守恒。除了能量，还有别的东西决定了过程的方向。

**热力学第二定律**说明了这一点：热量不能自发地从低温物体传到高温物体，也没有热机能把吸收的热量全部变成功。每台热机都必须放出一部分热量，热源的温度决定了它效率的上限。

这节课计算热机效率，学习热力学第二定律的两种经典表述，并了解熵如何描述自然过程的方向。`,
  ),
  knowledgePoints: [
    engineKP,
    bank(
      "second-law-statements",
      t("Statements of the second law", "热力学第二定律的表述"),
      t(
        `The second law has two classic, equivalent forms:

- **Clausius**: heat cannot **by itself** flow from a colder body to a hotter one. A refrigerator or heat pump can move it, but only by using work.
- **Kelvin**: no engine can take heat from a **single** source and turn it **all** into work with no other effect.

So natural processes involving heat are **irreversible**: they run one way by themselves. A machine that would turn the heat of the sea wholly into work, a **perpetual motion machine of the second kind**, conserves energy yet is impossible.

> **Watch out.** "By itself" matters: with work supplied, heat can flow from cold to hot.`,
        `热力学第二定律有两种经典的等价表述：

- **克劳修斯表述**：热量不能**自发地**从低温物体传到高温物体。冰箱、热泵能做到，但要消耗功。
- **开尔文表述**：不可能从**单一**热源吸收热量，使之**完全**变成功，而不产生其他影响。

所以与热现象有关的自然过程都是**不可逆**的，具有方向性。设想从海水中吸热并全部变成功的**第二类永动机**，虽不违背能量守恒，却不可能制成。

> **注意。** “自发地”很关键：消耗功时，热量可以从低温传到高温。`,
      ),
      secondLawBank,
      t(
        "Heat flows from cold to hot only with work; no engine turns all its heat into work.",
        "热量从低温到高温必须消耗功；没有热机能把热全部变成功。",
      ),
    ),
    bank(
      "entropy-and-irreversibility",
      t("Entropy and irreversibility", "熵与不可逆性"),
      t(
        `**Entropy** measures the **disorder** of a system: the more ways its particles can be arranged at the microscopic level, the greater its entropy. Gas is more disordered than liquid, and liquid than solid.

Disordered arrangements far outnumber ordered ones, so left alone a system drifts toward disorder. This is the **law of increasing entropy**, another form of the second law: in an **isolated** system, entropy **never decreases**.

As energy is used it spreads out as heat and becomes harder to use again, which is called **energy dissipation**.

> **Watch out.** Entropy can fall in part of a system, as when water freezes in a freezer, if it rises by more elsewhere.`,
        `**熵**衡量系统的**无序程度**：微观上粒子可能的排列方式越多，熵越大。气体比液体无序，液体比固体无序。

无序排列的数目远多于有序排列，所以系统自发地趋向无序。这就是**熵增加原理**，是热力学第二定律的另一种表述：**孤立**系统的熵**不会减小**。

能量被使用后以热的形式分散开，越来越难以再利用，这叫**能量耗散**。

> **注意。** 系统的一部分熵可以减小（如水在冰箱中结冰），只要其他部分的熵增加得更多。`,
      ),
      entropyBank,
      t("In an isolated system entropy never decreases.", "孤立系统的熵不会减小。"),
    ),
  ],
};

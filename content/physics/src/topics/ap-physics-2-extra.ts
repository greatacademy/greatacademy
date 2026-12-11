import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Point } from "@ga/subject-math";
import { Q } from "@ga/subject-math";
import type { CircuitPart, GraphMark, GraphView } from "@ga/subject-physics";
import { circuit, energyLevels, graph, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const arrowHead = (x: number, y: number, dx: number, dy: number) => {
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  const back: Point = [x - ux * 8, y - uy * 8];
  return `<polygon points="${r2(x)},${r2(y)} ${r2(back[0] - uy * 3.5)},${r2(back[1] + ux * 3.5)} ${r2(back[0] + uy * 3.5)},${r2(back[1] - ux * 3.5)}" fill="currentColor" stroke="none"/>`;
};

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

/** Capacitor is a capacitor drawn on the straight wire from `from` to `to`, on the grid of `circuit`. */
interface Capacitor {
  readonly kind: "capacitor";
  readonly from: Point;
  readonly to: Point;
  readonly label?: string;
  readonly below?: boolean;
}

/** drawCircuit draws a circuit whose elements may include capacitors, which `circuit` does not draw itself. */
const drawCircuit = (
  parts: readonly (CircuitPart | Capacitor)[],
  dots: readonly Point[] = [],
  marks: readonly { readonly at: Point; readonly label: string; readonly below?: boolean }[] = [],
): string => {
  const plain: CircuitPart[] = [];
  const extra: string[] = [];
  const gap = 5 / 60;
  for (const p of parts) {
    if (p.kind !== "capacitor") {
      plain.push(p);
      continue;
    }
    const mid: Point = [(p.from[0] + p.to[0]) / 2, (p.from[1] + p.to[1]) / 2];
    const across = p.from[1] === p.to[1];
    const d: Point = across ? [Math.sign(p.to[0] - p.from[0]), 0] : [0, Math.sign(p.to[1] - p.from[1])];
    plain.push(
      { kind: "wire", from: p.from, to: [mid[0] - d[0] * gap, mid[1] - d[1] * gap] },
      { kind: "wire", from: [mid[0] + d[0] * gap, mid[1] + d[1] * gap], to: p.to },
    );
    const [cx, cy] = [36 + 60 * mid[0], 36 + 60 * mid[1]];
    if (across) {
      extra.push(
        `<path d="M${r2(cx - 5)} ${r2(cy - 13)} V${r2(cy + 13)} M${r2(cx + 5)} ${r2(cy - 13)} V${r2(cy + 13)}" stroke-width="2"/>`,
      );
      if (p.label) extra.push(label(cx, p.below ? cy + 31 : cy - 19, p.label));
    } else {
      extra.push(
        `<path d="M${r2(cx - 13)} ${r2(cy - 5)} H${r2(cx + 13)} M${r2(cx - 13)} ${r2(cy + 5)} H${r2(cx + 13)}" stroke-width="2"/>`,
      );
      if (p.label) extra.push(p.below ? label(cx + 19, cy + 4.5, p.label, "start") : label(cx - 19, cy + 4.5, p.label, "end"));
    }
  }
  return circuit({ parts: plain, dots, marks }).replace("</svg>", `${extra.join("")}</svg>`);
};

const lineMark = (points: readonly Point[], accent = true): GraphMark => ({ kind: "line", points, accent });
const pointMark = (at: Point, text?: string, dir: "ne" | "se" = "ne"): GraphMark =>
  text ? { kind: "point", at, label: text, dir } : { kind: "point", at };
const plot = (view: GraphView, marks: readonly GraphMark[]) => graph(view, marks);

// Gas cycles on p–V graphs

/** CycleCase is a rectangular cycle: volumes in L, pressures in kPa, its sense, and the heat taken in each cycle in J. */
interface CycleCase {
  readonly V1: number;
  readonly V2: number;
  readonly p1: number;
  readonly p2: number;
  readonly cw: boolean;
  readonly Qin: number;
}

const cycleCases: readonly CycleCase[] = [
  { V1: 1, V2: 3, p1: 100, p2: 300, cw: true, Qin: 2000 },
  { V1: 2, V2: 5, p1: 100, p2: 200, cw: false, Qin: 1200 },
  { V1: 1, V2: 4, p1: 200, p2: 400, cw: true, Qin: 4000 },
  { V1: 2, V2: 6, p1: 100, p2: 250, cw: true, Qin: 2000 },
  { V1: 1, V2: 2, p1: 150, p2: 450, cw: false, Qin: 2500 },
  { V1: 3, V2: 7, p1: 100, p2: 300, cw: true, Qin: 3200 },
  { V1: 2, V2: 4, p1: 50, p2: 350, cw: false, Qin: 4800 },
  { V1: 1, V2: 5, p1: 100, p2: 150, cw: true, Qin: 2000 },
  { V1: 4, V2: 6, p1: 200, p2: 500, cw: false, Qin: 3750 },
  { V1: 1, V2: 3, p1: 250, p2: 400, cw: true, Qin: 1000 },
  { V1: 2, V2: 3, p1: 100, p2: 500, cw: false, Qin: 2000 },
  { V1: 1, V2: 6, p1: 120, p2: 200, cw: true, Qin: 2500 },
];

/** cycleFigure draws the rectangle of a cycle with its corners A (top left), B (top right), C (bottom right) and D. */
const cycleFigure = (c: CycleCase) =>
  fig(
    plot({ xMax: 8, xStep: 1, yMin: 0, yMax: 600, yStep: 100, xName: "V/L", yName: "p/kPa", yLabelEvery: 1 }, [
      lineMark([
        [c.V1, c.p2],
        [c.V2, c.p2],
        [c.V2, c.p1],
        [c.V1, c.p1],
        [c.V1, c.p2],
      ]),
      { kind: "point", at: [c.V1, c.p2], label: "A", dir: "nw" },
      { kind: "point", at: [c.V2, c.p2], label: "B", dir: "ne" },
      { kind: "point", at: [c.V2, c.p1], label: "C", dir: "se" },
      { kind: "point", at: [c.V1, c.p1], label: "D", dir: "sw" },
      { kind: "guide", at: [c.V1, c.p1] },
      { kind: "guide", at: [c.V2, c.p2] },
    ]),
    `A p–V graph of a gas taken round a rectangle: A at ${c.V1} L and ${c.p2} kPa, B at ${c.V2} L and ${c.p2} kPa, C at ${c.V2} L and ${c.p1} kPa, D at ${c.V1} L and ${c.p1} kPa.`,
    `气体沿矩形循环的 p–V 图：A 为 ${c.V1} L、${c.p2} kPa，B 为 ${c.V2} L、${c.p2} kPa，C 为 ${c.V2} L、${c.p1} kPa，D 为 ${c.V1} L、${c.p1} kPa。`,
  );

const route = (cw: boolean) => (cw ? "A → B → C → D → A" : "A → D → C → B → A");

const netWorkOfACycle: KnowledgePointDef = {
  id: "net-work-of-a-cycle",
  title: t("The net work of a cycle", "循环过程的净功"),
  explanation: t(
    `In a **cycle** a gas returns to its starting state, so its internal energy comes back to where it started: over one cycle $\\Delta U = 0$.

On a $p$–$V$ graph the work the gas does on a stage is the area under that stage, counted positive while the gas expands and negative while it is compressed. Round a closed loop the two areas partly cancel, and the **net work done by the gas is the area enclosed by the loop**:
- if the loop runs **clockwise**, the gas expands at the higher pressure and does net positive work;
- if it runs **anticlockwise**, the surroundings do net work on the gas.

Since $1\\ \\mathrm{kPa} \\times 1\\ \\mathrm{L} = 10^3\\ \\mathrm{Pa} \\times 10^{-3}\\ \\mathrm{m^3} = 1\\ \\mathrm{J}$, a rectangle of $200\\ \\mathrm{kPa}$ by $3\\ \\mathrm{L}$ encloses $600\\ \\mathrm{J}$.

> **Watch out.** The sense of the loop decides the sign: the same rectangle gives $+600\\ \\mathrm{J}$ clockwise and $-600\\ \\mathrm{J}$ anticlockwise.`,
    `**循环过程**中气体回到初始状态，内能也回到原值：一个循环中 $\\Delta U = 0$。

在 $p$–$V$ 图上，气体在某一段过程中做的功等于这段图线下的面积：膨胀时为正，被压缩时为负。沿闭合图线一圈，两部分面积部分抵消，**气体对外做的净功等于图线所围的面积**：
- 循环沿**顺时针**方向时，气体在较高压强下膨胀，对外做正的净功；
- 沿**逆时针**方向时，外界对气体做净功。

因为 $1\\ \\mathrm{kPa} \\times 1\\ \\mathrm{L} = 10^3\\ \\mathrm{Pa} \\times 10^{-3}\\ \\mathrm{m^3} = 1\\ \\mathrm{J}$，$200\\ \\mathrm{kPa}$ 乘 $3\\ \\mathrm{L}$ 的矩形所围面积为 $600\\ \\mathrm{J}$。

> **注意。** 循环的方向决定正负：同一个矩形，顺时针为 $+600\\ \\mathrm{J}$，逆时针为 $-600\\ \\mathrm{J}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(cycleCases);
    const area = n(c.p2 - c.p1).mul(n(c.V2 - c.V1));
    const W = c.cw ? area : area.neg();
    const sense = c.cw ? t("clockwise", "顺时针") : t("anticlockwise", "逆时针");
    return {
      ...quantityProblem({
        prompt: t(
          `A gas is taken round the cycle ${route(c.cw)} shown in the figure, between $${c.V1}$ and $${c.V2}\\ \\mathrm{L}$ and between $${c.p1}$ and $${c.p2}\\ \\mathrm{kPa}$. What net work does the gas do on its surroundings in one cycle? (Give a negative value if the surroundings do net work on the gas.)`,
          `气体按图示循环 ${route(c.cw)} 变化一周，体积在 $${c.V1}$ 与 $${c.V2}\\ \\mathrm{L}$ 之间，压强在 $${c.p1}$ 与 $${c.p2}\\ \\mathrm{kPa}$ 之间。一个循环中气体对外界做的净功是多少？（若外界对气体做净功，答案取负值。）`,
        ),
        answer: W,
        unit: "J",
        mistakes: [
          {
            value: W.neg(),
            why: t("The sign is reversed: check which way the loop runs.", "正负号反了：看清循环沿哪个方向。"),
          },
          {
            value: n(c.p2)
              .mul(n(c.V2 - c.V1))
              .mul(n(c.cw ? 1 : -1)),
            why: t(
              "That is the area under one stage only; the stage back at the other pressure takes part of it away.",
              "这只是一段过程下的面积；在另一压强下返回的那段过程会抵消其中一部分。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The loop is a rectangle $${c.p2 - c.p1}\\ \\mathrm{kPa}$ high and $${c.V2 - c.V1}\\ \\mathrm{L}$ wide, so it encloses $${c.p2 - c.p1} \\times ${c.V2 - c.V1} = ${show(area)}\\ \\mathrm{J}$.\n\nIt runs ${sense.en}, so the net work done by the gas is $${qty(W, "J")}$.`,
            `图线是高 $${c.p2 - c.p1}\\ \\mathrm{kPa}$、宽 $${c.V2 - c.V1}\\ \\mathrm{L}$ 的矩形，所围面积为 $${c.p2 - c.p1} \\times ${c.V2 - c.V1} = ${show(area)}\\ \\mathrm{J}$。\n\n循环沿${sense["zh-CN"]}方向，所以气体对外做的净功为 $${qty(W, "J")}$。`,
          ),
          t(
            `Stage by stage: at $${c.p2}\\ \\mathrm{kPa}$ the gas does $\\pm${c.p2 * (c.V2 - c.V1)}\\ \\mathrm{J}$ and at $${c.p1}\\ \\mathrm{kPa}$ $\\mp${c.p1 * (c.V2 - c.V1)}\\ \\mathrm{J}$; the constant-volume stages do none. The sum is $${show(W)}\\ \\mathrm{J}$. ✓`,
            `逐段计算：在 $${c.p2}\\ \\mathrm{kPa}$ 下做功 $\\pm${c.p2 * (c.V2 - c.V1)}\\ \\mathrm{J}$，在 $${c.p1}\\ \\mathrm{kPa}$ 下做功 $\\mp${c.p1 * (c.V2 - c.V1)}\\ \\mathrm{J}$，等容过程不做功，合计 $${show(W)}\\ \\mathrm{J}$。✓`,
          ),
        ),
      }),
      figure: cycleFigure(c),
    };
  },
};

type HeatSign = "in" | "out" | "none";
const heatSignCategories: Record<HeatSign, Category> = {
  in: {
    name: t("Heat flows into the gas ($Q > 0$)", "气体吸热（$Q > 0$）"),
    not: t(
      "Find the signs of $\\Delta U$ (from the change of $pV$) and of the work done on the gas, then $Q = \\Delta U - W$.",
      "先由 $pV$ 的变化判断 $\\Delta U$ 的正负，再看外界对气体做功的正负，最后 $Q = \\Delta U - W$。",
    ),
  },
  out: {
    name: t("Heat flows out of the gas ($Q < 0$)", "气体放热（$Q < 0$）"),
    not: t(
      "Find the signs of $\\Delta U$ (from the change of $pV$) and of the work done on the gas, then $Q = \\Delta U - W$.",
      "先由 $pV$ 的变化判断 $\\Delta U$ 的正负，再看外界对气体做功的正负，最后 $Q = \\Delta U - W$。",
    ),
  },
  none: {
    name: t("No heat flows ($Q = 0$)", "既不吸热也不放热（$Q = 0$）"),
    not: t(
      "$Q = 0$ only when no heat can pass: an insulated or a very quick process.",
      "只有热量无法传递时 $Q = 0$：绝热的或进行得极快的过程。",
    ),
  },
};

const heatSignCases: readonly Case<HeatSign>[] = [
  {
    q: t(
      "An ideal gas is heated at constant volume and its pressure rises from 100 kPa to 200 kPa. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在体积不变时被加热，压强由 100 kPa 升到 200 kPa。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "in",
    reason: t(
      "$pV$ doubles, so $T$ and $U$ rise: $\\Delta U > 0$. The volume does not change, so $W = 0$. Hence $Q = \\Delta U > 0$.",
      "$pV$ 加倍，所以 $T$ 和 $U$ 增大：$\\Delta U > 0$。体积不变，$W = 0$。所以 $Q = \\Delta U > 0$。",
    ),
  },
  {
    q: t(
      "An ideal gas is cooled at constant volume and its pressure falls from 300 kPa to 100 kPa. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在体积不变时被冷却，压强由 300 kPa 降到 100 kPa。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "out",
    reason: t(
      "$pV$ falls, so $\\Delta U < 0$; with no change of volume $W = 0$, so $Q = \\Delta U < 0$.",
      "$pV$ 减小，所以 $\\Delta U < 0$；体积不变，$W = 0$，所以 $Q = \\Delta U < 0$。",
    ),
  },
  {
    q: t(
      "An ideal gas expands in a perfectly insulated cylinder, and its temperature falls. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在完全绝热的汽缸中膨胀，温度降低。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "none",
    reason: t(
      "The insulation lets no heat through: $Q = 0$. The gas does work and pays for it from its internal energy, which is why it cools.",
      "绝热层不让热量通过：$Q = 0$。气体对外做功所需的能量来自它的内能，所以温度降低。",
    ),
  },
  {
    q: t(
      "An ideal gas expands at a constant pressure of 200 kPa from 2 L to 5 L. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在 200 kPa 的恒定压强下由 2 L 膨胀到 5 L。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "in",
    reason: t(
      "$pV$ rises, so $\\Delta U > 0$; the gas expands, so the work done on it is negative. $Q = \\Delta U - W$ is a positive number minus a negative one: $Q > 0$.",
      "$pV$ 增大，$\\Delta U > 0$；气体膨胀，外界对它做的功为负。$Q = \\Delta U - W$ 是正数减负数：$Q > 0$。",
    ),
  },
  {
    q: t(
      "An ideal gas is compressed at a constant pressure of 150 kPa from 6 L to 2 L. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在 150 kPa 的恒定压强下由 6 L 被压缩到 2 L。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "out",
    reason: t(
      "$pV$ falls, so $\\Delta U < 0$, while the work done on the gas is positive. $Q = \\Delta U - W$ is negative minus positive: $Q < 0$.",
      "$pV$ 减小，$\\Delta U < 0$，而外界对气体做正功。$Q = \\Delta U - W$ 是负数减正数：$Q < 0$。",
    ),
  },
  {
    q: t(
      "A gas in a well-insulated bicycle pump is compressed so quickly that its temperature rises. Which is true of the heat $Q$ for this stage?",
      "绝热良好的打气筒里的气体被迅速压缩，温度升高。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "none",
    reason: t(
      "No heat has time or a path to pass: $Q = 0$. The work done on the gas all goes into its internal energy, so it warms.",
      "热量来不及也无法传递：$Q = 0$。外界对气体做的功全部变为内能，所以温度升高。",
    ),
  },
  {
    q: t(
      "An ideal gas expands at constant temperature from 3 L to 6 L. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在温度不变时由 3 L 膨胀到 6 L。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "in",
    reason: t(
      "At constant temperature $\\Delta U = 0$, and the gas does work as it expands, so $W < 0$ and $Q = -W > 0$.",
      "温度不变，$\\Delta U = 0$；气体膨胀对外做功，$W < 0$，所以 $Q = -W > 0$。",
    ),
  },
  {
    q: t(
      "An ideal gas is compressed at constant temperature from 5 L to 2 L. Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在温度不变时由 5 L 被压缩到 2 L。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "out",
    reason: t(
      "At constant temperature $\\Delta U = 0$, and work is done on the gas, so $W > 0$ and $Q = -W < 0$.",
      "温度不变，$\\Delta U = 0$；外界对气体做正功，$W > 0$，所以 $Q = -W < 0$。",
    ),
  },
  {
    q: t(
      "An ideal gas in an insulated cylinder expands from 2 L to 4 L while its pressure drops from 300 kPa to 120 kPa. Which is true of the heat $Q$ for this stage?",
      "绝热汽缸中的理想气体由 2 L 膨胀到 4 L，压强由 300 kPa 降到 120 kPa。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "none",
    reason: t(
      "The cylinder is insulated, so $Q = 0$ whatever the pressure does; $pV$ falls from 600 to 480 because the gas spends internal energy on its work.",
      "汽缸绝热，所以无论压强怎样变化 $Q = 0$；$pV$ 由 600 减小到 480，是因为气体用内能对外做功。",
    ),
  },
  {
    q: t(
      "An ideal gas goes along a straight line on the $p$–$V$ graph from (2 L, 100 kPa) to (4 L, 300 kPa). Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在 $p$–$V$ 图上沿直线由（2 L，100 kPa）变到（4 L，300 kPa）。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "in",
    reason: t(
      "$pV$ grows from 200 to 1200, so $T$ and $U$ rise; the gas also expands and does work. Both need energy: $Q > 0$.",
      "$pV$ 由 200 增大到 1200，$T$ 和 $U$ 增大；气体同时膨胀对外做功。两者都需要能量：$Q > 0$。",
    ),
  },
  {
    q: t(
      "An ideal gas goes along a straight line on the $p$–$V$ graph from (6 L, 300 kPa) to (2 L, 100 kPa). Which is true of the heat $Q$ for this stage?",
      "一定质量的理想气体在 $p$–$V$ 图上沿直线由（6 L，300 kPa）变到（2 L，100 kPa）。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "out",
    reason: t(
      "$pV$ falls from 1800 to 200, so $\\Delta U < 0$, and work is done on the gas, $W > 0$: $Q = \\Delta U - W < 0$.",
      "$pV$ 由 1800 减小到 200，$\\Delta U < 0$；外界对气体做正功，$W > 0$：$Q = \\Delta U - W < 0$。",
    ),
  },
  {
    q: t(
      "A gas in a diesel engine's cylinder is compressed in a fraction of a second, too fast for heat to escape, and gets hot enough to ignite the fuel. Which is true of the heat $Q$ for this stage?",
      "柴油机汽缸中的气体在极短时间内被压缩，热量来不及散出，温度高到能点燃燃油。这一过程的热量 $Q$ 是怎样的？",
    ),
    k: "none",
    reason: t(
      "Too quick for heat to pass: $Q = 0$, an adiabatic compression. All the work done on the gas raises its internal energy.",
      "过程太快，热量来不及传递：$Q = 0$，是绝热压缩。外界做的功全部使内能增加。",
    ),
  },
];

const heatSigns = sortKP(
  "signs-of-q-on-each-stage",
  t("The sign of the heat on each stage", "各段过程中热量的正负"),
  t(
    `The first law, with $W$ the work done **on** the gas, is
$$\\Delta U = Q + W .$$
To find whether a stage takes in or gives out heat, find the other two signs first:
- **$\\Delta U$** of an ideal gas follows its temperature, and $T \\propto pV$: if $pV$ grows, $\\Delta U > 0$; at constant temperature $\\Delta U = 0$.
- **$W$** is negative when the gas expands, positive when it is compressed, zero at constant volume.

Then $Q = \\Delta U - W$. Expanding at constant pressure: $\\Delta U > 0$ and $W < 0$, so $Q > 0$. Compressing at constant temperature: $\\Delta U = 0$ and $W > 0$, so $Q < 0$. An insulated or very fast stage has $Q = 0$, whatever happens to the temperature.

> **Watch out.** A rise in temperature does not by itself mean heat flowed in: in a quick compression the temperature rises with $Q = 0$, all from the work.`,
    `热力学第一定律，$W$ 为外界对气体做的功：
$$\\Delta U = Q + W $$
要判断某段过程吸热还是放热，先判断另外两个量的正负：
- 理想气体的 **$\\Delta U$** 随温度变化，而 $T \\propto pV$：$pV$ 增大则 $\\Delta U > 0$；温度不变则 $\\Delta U = 0$。
- **$W$**：气体膨胀时为负，被压缩时为正，体积不变时为零。

再由 $Q = \\Delta U - W$ 得出结论。等压膨胀：$\\Delta U > 0$、$W < 0$，所以 $Q > 0$。等温压缩：$\\Delta U = 0$、$W > 0$，所以 $Q < 0$。绝热或进行得极快的过程 $Q = 0$，不管温度怎样变。

> **注意。** 温度升高不一定是吸了热：迅速压缩时温度升高而 $Q = 0$，能量全部来自做功。`,
  ),
  heatSignCategories,
  heatSignCases,
  t("Put the three signs back into $\\Delta U = Q + W$: they must add up. ✓", "把三个量的正负代回 $\\Delta U = Q + W$，两边应当相符。✓"),
);

const cycleEfficiency: KnowledgePointDef = {
  id: "efficiency-of-a-gas-cycle",
  title: t("The efficiency of a gas cycle", "气体循环的效率"),
  explanation: t(
    `A heat engine takes its working gas round a cycle again and again. Each cycle the gas takes in heat $Q_{\\text{in}}$, does net work $W$ (the area of the loop, for a clockwise loop) and gives out the rest as heat $Q_{\\text{out}}$. Since $\\Delta U = 0$ over a cycle,
$$W = Q_{\\text{in}} - Q_{\\text{out}},\\qquad e = \\frac{W}{Q_{\\text{in}}}.$$
A loop enclosing $600\\ \\mathrm{J}$ with $2400\\ \\mathrm{J}$ taken in has $e = 600 / 2400 = 25\\%$, and gives out $1800\\ \\mathrm{J}$.

> **Watch out.** Divide by the heat **taken in**, not by the heat given out, and use the **net** work, the area of the loop, not the work of one stage.`,
    `热机让工作气体一次又一次地完成循环。每个循环中气体吸收热量 $Q_{\\text{吸}}$，对外做净功 $W$（顺时针循环图线所围的面积），其余作为热量 $Q_{\\text{放}}$ 放出。一个循环中 $\\Delta U = 0$，所以
$$W = Q_{\\text{吸}} - Q_{\\text{放}},\\qquad \\eta = \\frac{W}{Q_{\\text{吸}}}$$
图线所围面积为 $600\\ \\mathrm{J}$、吸热 $2400\\ \\mathrm{J}$ 的循环，$\\eta = 600 / 2400 = 25\\%$，放出 $1800\\ \\mathrm{J}$。

> **注意。** 要除以**吸收**的热量，不是放出的热量；要用**净功**，即图线所围面积，而不是某一段过程的功。`,
  ),
  generate(rng) {
    const c0 = rng.cycle(cycleCases);
    const c = { ...c0, cw: true };
    const W = n(c.p2 - c.p1).mul(n(c.V2 - c.V1));
    const e = W.div(n(c.Qin)).mul(n(100));
    const out = n(c.Qin).sub(W);
    return {
      ...quantityProblem({
        prompt: t(
          `The working gas of an engine goes round the cycle A → B → C → D → A in the figure and takes in $${c.Qin}\\ \\mathrm{J}$ of heat each cycle. What is the efficiency of the engine?`,
          `热机的工作气体按图中 A → B → C → D → A 循环，每个循环吸收热量 $${c.Qin}\\ \\mathrm{J}$。热机的效率是多少？`,
        ),
        answer: e,
        unit: "%",
        mistakes: [
          {
            value: W.div(out).mul(n(100)),
            why: t(
              "That divides by the heat given out; efficiency divides by the heat taken in.",
              "这是除以放出的热量；效率应除以吸收的热量。",
            ),
          },
          {
            value: n(c.p2 * (c.V2 - c.V1))
              .div(n(c.Qin))
              .mul(n(100)),
            why: t(
              "That uses the work of the top stage alone; the net work is the area of the loop.",
              "这只用了上方那段过程的功；净功是图线所围的面积。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The net work is the area of the loop: $W = ${c.p2 - c.p1}\\ \\mathrm{kPa} \\times ${c.V2 - c.V1}\\ \\mathrm{L} = ${show(W)}\\ \\mathrm{J}$.\n\n$e = \\dfrac{W}{Q_{\\text{in}}} = \\dfrac{${show(W)}}{${c.Qin}} = ${show(e)}\\%$.`,
            `净功等于图线所围面积：$W = ${c.p2 - c.p1}\\ \\mathrm{kPa} \\times ${c.V2 - c.V1}\\ \\mathrm{L} = ${show(W)}\\ \\mathrm{J}$。\n\n$\\eta = \\dfrac{W}{Q_{\\text{吸}}} = \\dfrac{${show(W)}}{${c.Qin}} = ${show(e)}\\%$。`,
          ),
          t(
            `The gas gives out $${c.Qin} - ${show(W)} = ${show(out)}\\ \\mathrm{J}$, and $1 - \\dfrac{${show(out)}}{${c.Qin}} = ${show(e.div(n(100)))}$ as well. ✓`,
            `气体放出 $${c.Qin} - ${show(W)} = ${show(out)}\\ \\mathrm{J}$，$1 - \\dfrac{${show(out)}}{${c.Qin}} = ${show(e.div(n(100)))}$，结果相同。✓`,
          ),
        ),
      }),
      figure: cycleFigure(c),
    };
  },
};

/** gasCyclesOnPVGraphs is the topic of cycles of an ideal gas on p–V graphs. */
export const gasCyclesOnPVGraphs: TopicDef = {
  id: "gas-cycles-on-p-v-graphs",
  title: t("Gas Cycles on p–V Graphs", "p–V 图上的气体循环"),
  summary: t(
    "Find the net work of a cycle from its loop, the sign of the heat on each stage, and the efficiency of the cycle.",
    "由图线求循环的净功，判断各段过程热量的正负，并计算循环的效率。",
  ),
  strand: "thermal",
  prerequisites: ["thermodynamic-processes", "second-law-and-heat-engines"],
  encompasses: [],
  intro: t(
    `Every engine that runs on heat, from a steam turbine to a car engine, takes a gas round a **cycle**: it heats, expands, cools and is compressed, and ends each round where it began.

Drawn on a $p$–$V$ graph a cycle is a closed loop. Its area is the net work of one round, the first law tells which stages take in heat, and the two together give the efficiency.`,
    `所有利用热来工作的机器，从汽轮机到汽车发动机，都让气体完成**循环**：加热、膨胀、冷却、被压缩，每一轮结束时回到起点。

画在 $p$–$V$ 图上，循环就是一条闭合图线。它所围的面积是一轮的净功，热力学第一定律告诉我们哪些过程吸热，两者结合就得到效率。`,
  ),
  knowledgePoints: [netWorkOfACycle, heatSigns, cycleEfficiency],
};

// The potential of point charges

const kNote = t(
  "(Take $k = 9.0 \\times 10^9\\ \\mathrm{N \\cdot m^2/C^2}$.)",
  "（取 $k = 9.0 \\times 10^9\\ \\mathrm{N \\cdot m^2/C^2}$。）",
);
const signed = (q: number) => (q > 0 ? `+${q}` : `${q}`.replace("-", "-"));

const potentialCases: readonly { readonly q1: number; readonly r1: number; readonly q2: number; readonly r2: number }[] = [
  { q1: 2, r1: 0.3, q2: -1, r2: 0.2 },
  { q1: 3, r1: 0.5, q2: 3, r2: 0.5 },
  { q1: 4, r1: 0.2, q2: -4, r2: 0.4 },
  { q1: -2, r1: 0.1, q2: 1, r2: 0.3 },
  { q1: 1, r1: 0.1, q2: 1, r2: 0.2 },
  { q1: 5, r1: 0.5, q2: -2, r2: 0.1 },
  { q1: -3, r1: 0.3, q2: -3, r2: 0.6 },
  { q1: 6, r1: 0.4, q2: -2, r2: 0.2 },
  { q1: 2, r1: 0.4, q2: 2, r2: 0.1 },
  { q1: -1, r1: 0.05, q2: 4, r2: 0.4 },
  { q1: 8, r1: 0.8, q2: -1, r2: 0.25 },
  { q1: 3, r1: 0.6, q2: -1, r2: 0.5 },
];

const potentialOfCharges: KnowledgePointDef = {
  id: "potential-from-point-charges",
  title: t("The potential of point charges", "点电荷的电势"),
  explanation: t(
    `A point charge $q$ gives the points around it the potential
$$V = \\frac{kq}{r},$$
taking $V = 0$ far away. It is positive near a positive charge and negative near a negative one, and falls off as $1/r$, not $1/r^2$.

Potential is a **scalar**, so the potential of several charges is the plain sum, **signs included**:
$$V = \\frac{kq_1}{r_1} + \\frac{kq_2}{r_2}.$$
$+2\\ \\mathrm{\\mu C}$ at $0.3\\ \\mathrm{m}$ and $-1\\ \\mathrm{\\mu C}$ at $0.2\\ \\mathrm{m}$: $9 \\times 10^9 \\times (6.67 - 5.00) \\times 10^{-6} = 1.5 \\times 10^4\\ \\mathrm{V}$.

> **Watch out.** Unlike fields, potentials have no directions to add: just keep the sign of each charge.`,
    `点电荷 $q$ 在周围各点产生的电势为
$$V = \\frac{kq}{r},$$
取无穷远处 $V = 0$。正电荷附近电势为正，负电荷附近为负，随 $1/r$ 减小，而不是 $1/r^2$。

电势是**标量**，几个电荷产生的电势直接相加，**连同正负号**：
$$V = \\frac{kq_1}{r_1} + \\frac{kq_2}{r_2}$$
$0.3\\ \\mathrm{m}$ 处的 $+2\\ \\mathrm{\\mu C}$ 与 $0.2\\ \\mathrm{m}$ 处的 $-1\\ \\mathrm{\\mu C}$：$9 \\times 10^9 \\times (6.67 - 5.00) \\times 10^{-6} = 1.5 \\times 10^4\\ \\mathrm{V}$。

> **注意。** 电势不像场强那样有方向要合成，只要保留每个电荷的正负号。`,
  ),
  generate(rng) {
    const c = rng.cycle(potentialCases);
    const term1 = n(9).mul(n(c.q1)).div(n(c.r1));
    const term2 = n(9).mul(n(c.q2)).div(n(c.r2));
    const V = term1.add(term2);
    return quantityProblem({
      prompt: t(
        `Point P is $${c.r1}\\ \\mathrm{m}$ from a charge of $${signed(c.q1)}\\ \\mathrm{\\mu C}$ and $${c.r2}\\ \\mathrm{m}$ from a charge of $${signed(c.q2)}\\ \\mathrm{\\mu C}$. What is the electric potential at P? ${kNote.en}`,
        `P 点到 $${signed(c.q1)}\\ \\mathrm{\\mu C}$ 的电荷距离为 $${c.r1}\\ \\mathrm{m}$，到 $${signed(c.q2)}\\ \\mathrm{\\mu C}$ 的电荷距离为 $${c.r2}\\ \\mathrm{m}$。P 点的电势是多少？${kNote["zh-CN"]}`,
      ),
      answer: V,
      unit: "kV",
      mistakes: [
        {
          value: term1.abs().add(term2.abs()),
          why: t("That adds the sizes; a negative charge gives a negative potential.", "这是把大小相加；负电荷产生的电势为负。"),
        },
        {
          value: term1.div(n(c.r1)).add(term2.div(n(c.r2))),
          why: t("That divides by $r^2$, as for a field; potential goes as $1/r$.", "这是像场强那样除以 $r^2$；电势与 $1/r$ 成正比。"),
        },
      ],
      solution: withCheck(
        t(
          `$V_1 = \\dfrac{9 \\times 10^9 \\times (${signed(c.q1)} \\times 10^{-6})}{${c.r1}} = ${qty(term1, "kV")}$ and $V_2 = \\dfrac{9 \\times 10^9 \\times (${signed(c.q2)} \\times 10^{-6})}{${c.r2}} = ${qty(term2, "kV")}$.\n\n$V = V_1 + V_2 = ${qty(V, "kV")}$.`,
          `$V_1 = \\dfrac{9 \\times 10^9 \\times (${signed(c.q1)} \\times 10^{-6})}{${c.r1}} = ${qty(term1, "kV")}$，$V_2 = \\dfrac{9 \\times 10^9 \\times (${signed(c.q2)} \\times 10^{-6})}{${c.r2}} = ${qty(term2, "kV")}$。\n\n$V = V_1 + V_2 = ${qty(V, "kV")}$。`,
        ),
        t(
          `The charge with the larger $|q|/r$, here the one giving $${show(term1.abs().cmp(term2.abs()) >= 0 ? term1 : term2)}\\ \\mathrm{kV}$, sets the sign of the total. ✓`,
          `$|q|/r$ 较大的那个电荷，即产生 $${show(term1.abs().cmp(term2.abs()) >= 0 ? term1 : term2)}\\ \\mathrm{kV}$ 的那个，决定了总电势的正负。✓`,
        ),
      ),
    });
  },
};

const pairCases: readonly { readonly q1: number; readonly q2: number; readonly r: number }[] = [
  { q1: 2, q2: 3, r: 0.3 },
  { q1: 4, q2: -5, r: 0.6 },
  { q1: -2, q2: -6, r: 0.4 },
  { q1: 1, q2: 8, r: 0.2 },
  { q1: 5, q2: -2, r: 0.5 },
  { q1: 3, q2: 3, r: 0.9 },
  { q1: -4, q2: 6, r: 0.3 },
  { q1: 2, q2: 2, r: 0.12 },
  { q1: 6, q2: -1, r: 0.15 },
  { q1: 10, q2: 1, r: 0.5 },
  { q1: -3, q2: -3, r: 0.45 },
  { q1: 4, q2: 5, r: 0.8 },
];

const pairEnergy: KnowledgePointDef = {
  id: "potential-energy-of-a-pair-of-charges",
  title: t("The potential energy of two charges", "两个点电荷的电势能"),
  explanation: t(
    `Two point charges a distance $r$ apart have the electric potential energy
$$U = \\frac{kq_1q_2}{r},$$
zero when they are far apart. It is the work needed to bring them together from far away.
- **Like charges**: $U > 0$. Work had to be done to push them together, and they give it back by flying apart.
- **Unlike charges**: $U < 0$. They pull together by themselves, and work is needed to separate them.

$+2\\ \\mathrm{\\mu C}$ and $+3\\ \\mathrm{\\mu C}$ at $0.3\\ \\mathrm{m}$: $U = \\dfrac{9 \\times 10^9 \\times 6 \\times 10^{-12}}{0.3} = 0.18\\ \\mathrm{J}$.

> **Watch out.** Keep the signs of the charges in $q_1q_2$: the sign of $U$ is the physics. And it is $r$, not $r^2$.`,
    `相距 $r$ 的两个点电荷具有电势能
$$U = \\frac{kq_1q_2}{r},$$
相距无穷远时为零。它等于把两个电荷从无穷远移到一起所需做的功。
- **同种电荷**：$U > 0$。把它们推到一起需要做功，它们彼此飞开时又把能量放出来。
- **异种电荷**：$U < 0$。它们自己会相互靠近，要把它们分开需要做功。

$0.3\\ \\mathrm{m}$ 远的 $+2\\ \\mathrm{\\mu C}$ 与 $+3\\ \\mathrm{\\mu C}$：$U = \\dfrac{9 \\times 10^9 \\times 6 \\times 10^{-12}}{0.3} = 0.18\\ \\mathrm{J}$。

> **注意。** $q_1q_2$ 要带正负号：$U$ 的正负正是物理意义所在。而且分母是 $r$，不是 $r^2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(pairCases);
    const U = n("0.009").mul(n(c.q1)).mul(n(c.q2)).div(n(c.r));
    const like = c.q1 * c.q2 > 0;
    return quantityProblem({
      prompt: t(
        `Charges of $${signed(c.q1)}\\ \\mathrm{\\mu C}$ and $${signed(c.q2)}\\ \\mathrm{\\mu C}$ are $${c.r}\\ \\mathrm{m}$ apart. What is their electric potential energy, taking it as zero when they are far apart? ${kNote.en}`,
        `$${signed(c.q1)}\\ \\mathrm{\\mu C}$ 与 $${signed(c.q2)}\\ \\mathrm{\\mu C}$ 的两个点电荷相距 $${c.r}\\ \\mathrm{m}$。取相距无穷远时电势能为零，它们的电势能是多少？${kNote["zh-CN"]}`,
      ),
      answer: U,
      unit: "J",
      mistakes: [
        {
          value: U.div(n(c.r)),
          why: t("That divides by $r^2$; potential energy goes as $1/r$.", "这是除以了 $r^2$；电势能与 $1/r$ 成正比。"),
        },
        ...(like
          ? [{ value: U.mul(n(2)), why: t("There is no factor 2: $U = kq_1q_2/r$.", "没有因数 2：$U = kq_1q_2/r$。") }]
          : [{ value: U.neg(), why: t("Unlike charges have negative potential energy.", "异种电荷的电势能为负。") }]),
      ],
      solution: withCheck(
        t(
          `$U = \\dfrac{kq_1q_2}{r} = \\dfrac{9 \\times 10^9 \\times (${signed(c.q1)} \\times 10^{-6}) \\times (${signed(c.q2)} \\times 10^{-6})}{${c.r}} = ${qty(U, "J")}$.\n\nThe charges are ${like ? "alike, so $U > 0$: work was needed to bring them together" : "unlike, so $U < 0$: work is needed to pull them apart"}.`,
          `$U = \\dfrac{kq_1q_2}{r} = \\dfrac{9 \\times 10^9 \\times (${signed(c.q1)} \\times 10^{-6}) \\times (${signed(c.q2)} \\times 10^{-6})}{${c.r}} = ${qty(U, "J")}$。\n\n两电荷${like ? "同号，$U > 0$：把它们移到一起需要做功" : "异号，$U < 0$：要把它们分开需要做功"}。`,
        ),
        t(
          `$U$ equals the charge $q_2$ times the potential of $q_1$ at its place: $(${signed(c.q2)} \\times 10^{-6}) \\times ${show(n(9000).mul(n(c.q1)).div(n(c.r)))} = ${show(U)}\\ \\mathrm{J}$. ✓`,
          `$U$ 也等于 $q_2$ 乘 $q_1$ 在该处产生的电势：$(${signed(c.q2)} \\times 10^{-6}) \\times ${show(n(9000).mul(n(c.q1)).div(n(c.r)))} = ${show(U)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    });
  },
};

const releaseCases: readonly {
  readonly Q: number;
  readonly q: number;
  readonly m: number;
  readonly r1: number;
  readonly r2: number | null;
}[] = [
  { Q: 4, q: 2, m: 20, r1: 0.1, r2: 0.2 },
  { Q: 3, q: 3, m: 40, r1: 0.3, r2: 0.9 },
  { Q: 5, q: 1, m: 24, r1: 0.15, r2: null },
  { Q: 2, q: 2, m: 15, r1: 0.2, r2: 0.6 },
  { Q: 6, q: 1, m: 5, r1: 0.1, r2: 0.3 },
  { Q: 8, q: 1, m: 80, r1: 0.2, r2: null },
  { Q: 4, q: 4, m: 10, r1: 0.4, r2: 0.8 },
  { Q: 1, q: 9, m: 15, r1: 0.1, r2: 0.4 },
  { Q: 2, q: 5, m: 45, r1: 0.25, r2: null },
  { Q: 3, q: 2, m: 24, r1: 0.12, r2: 0.36 },
  { Q: 10, q: 1, m: 12, r1: 0.3, r2: 0.6 },
  { Q: 6, q: 3, m: 6, r1: 0.27, r2: 0.54 },
];

const releasedCharge: KnowledgePointDef = {
  id: "speed-of-a-released-charge",
  title: t("The speed of a charge pushed away", "被推开的电荷获得的速度"),
  explanation: t(
    `A small charged ball held near a fixed charge of the same sign is pushed away when released. Only the electric force does work, so the energy of the pair is conserved: the potential energy it loses becomes kinetic energy,
$$\\tfrac12 mv^2 = kQq\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right).$$
Far away ($r_2 \\to \\infty$) the bracket is just $1/r_1$.

$Q = +4\\ \\mathrm{\\mu C}$, $q = +2\\ \\mathrm{\\mu C}$, $m = 20\\ \\mathrm{g}$, from $0.1\\ \\mathrm{m}$ to $0.2\\ \\mathrm{m}$: $kQq(10 - 5) = 0.072 \\times 5 = 0.36\\ \\mathrm{J}$, so $v = \\sqrt{2 \\times 0.36 / 0.020} = 6\\ \\mathrm{m/s}$.

> **Watch out.** The energy released is the **difference** of the two potential energies, and the mass must be in kilograms.`,
    `把带电小球放在一个同号的固定电荷附近，释放后它会被推开。只有电场力做功，系统能量守恒：减少的电势能变为动能，
$$\\tfrac12 mv^2 = kQq\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$$
到无穷远处（$r_2 \\to \\infty$）时括号里只剩 $1/r_1$。

$Q = +4\\ \\mathrm{\\mu C}$，$q = +2\\ \\mathrm{\\mu C}$，$m = 20\\ \\mathrm{g}$，由 $0.1\\ \\mathrm{m}$ 到 $0.2\\ \\mathrm{m}$：$kQq(10 - 5) = 0.072 \\times 5 = 0.36\\ \\mathrm{J}$，所以 $v = \\sqrt{2 \\times 0.36 / 0.020} = 6\\ \\mathrm{m/s}$。

> **注意。** 放出的能量是两个电势能之**差**，质量要用千克。`,
  ),
  generate(rng) {
    const c = rng.cycle(releaseCases);
    const kQq = n("0.009").mul(n(c.Q)).mul(n(c.q));
    const bracket =
      c.r2 === null
        ? n(1).div(n(c.r1))
        : n(1)
            .div(n(c.r1))
            .sub(n(1).div(n(c.r2)));
    const dU = kQq.mul(bracket);
    const mkg = n(c.m).div(n(1000));
    const v = Math.sqrt(dU.mul(n(2)).div(mkg).toNumber());
    const where =
      c.r2 === null
        ? t("when it is very far away", "运动到很远处时")
        : t(`when it is $${c.r2}\\ \\mathrm{m}$ from the fixed charge`, `运动到离固定电荷 $${c.r2}\\ \\mathrm{m}$ 处时`);
    return quantityProblem({
      prompt: t(
        `A small ball of mass $${c.m}\\ \\mathrm{g}$ with charge $+${c.q}\\ \\mathrm{\\mu C}$ is held $${c.r1}\\ \\mathrm{m}$ from a fixed charge of $+${c.Q}\\ \\mathrm{\\mu C}$ and released. Only the electric force acts on it. What is its speed ${where.en}? ${kNote.en}`,
        `质量 $${c.m}\\ \\mathrm{g}$、电荷量 $+${c.q}\\ \\mathrm{\\mu C}$ 的小球放在离固定电荷 $+${c.Q}\\ \\mathrm{\\mu C}$ 为 $${c.r1}\\ \\mathrm{m}$ 处，由静止释放，只受电场力。它${where["zh-CN"]}的速度是多少？${kNote["zh-CN"]}`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        { value: v / Math.SQRT2, why: t("That drops the ½ in ½mv²; it should give a larger speed.", "这是漏掉了 ½mv² 中的 ½。") },
        ...(c.r2 === null
          ? []
          : [
              {
                value: Math.sqrt(kQq.div(n(c.r1)).mul(n(2)).div(mkg).toNumber()),
                why: t(
                  "That uses all of the starting energy; the ball still has $kQq/r_2$ left at the second point.",
                  "这是用了全部初始电势能；小球到第二个位置时仍有 $kQq/r_2$ 的电势能。",
                ),
              },
            ]),
        { value: v / Math.sqrt(1000), why: t("The mass must be in kilograms, not grams.", "质量要用千克，不是克。") },
      ],
      solution: withCheck(
        t(
          `$kQq = 9 \\times 10^9 \\times ${c.Q} \\times 10^{-6} \\times ${c.q} \\times 10^{-6} = ${show(kQq)}\\ \\mathrm{J \\cdot m}$. The potential energy given up is $${show(kQq)} \\times ${c.r2 === null ? `\\dfrac{1}{${c.r1}}` : `\\left(\\dfrac{1}{${c.r1}} - \\dfrac{1}{${c.r2}}\\right)`} = ${qty(dU, "J")}$.\n\n$\\tfrac12 mv^2 = ${show(dU)}$, so $v = \\sqrt{\\dfrac{2 \\times ${show(dU)}}{${show(mkg)}}} = ${qty(v, "m/s")}$.`,
          `$kQq = 9 \\times 10^9 \\times ${c.Q} \\times 10^{-6} \\times ${c.q} \\times 10^{-6} = ${show(kQq)}\\ \\mathrm{J \\cdot m}$。减少的电势能为 $${show(kQq)} \\times ${c.r2 === null ? `\\dfrac{1}{${c.r1}}` : `\\left(\\dfrac{1}{${c.r1}} - \\dfrac{1}{${c.r2}}\\right)`} = ${qty(dU, "J")}$。\n\n$\\tfrac12 mv^2 = ${show(dU)}$，所以 $v = \\sqrt{\\dfrac{2 \\times ${show(dU)}}{${show(mkg)}}} = ${qty(v, "m/s")}$。`,
        ),
        t(
          `$\\tfrac12 \\times ${show(mkg)} \\times ${show(v)}^2 = ${show(mkg.toNumber() * v * v * 0.5)}\\ \\mathrm{J}$, the energy given up. ✓`,
          `$\\tfrac12 \\times ${show(mkg)} \\times ${show(v)}^2 = ${show(mkg.toNumber() * v * v * 0.5)}\\ \\mathrm{J}$，等于减少的电势能。✓`,
        ),
      ),
    });
  },
};

/** potentialOfPointCharges is the topic of the potential and potential energy of point charges. */
export const potentialOfPointCharges: TopicDef = {
  id: "potential-of-point-charges",
  title: t("Potential and Energy of Point Charges", "点电荷的电势与电势能"),
  summary: t(
    "Add the potentials of point charges, find the potential energy of two charges, and the speed a charge gains as it is pushed away.",
    "把点电荷的电势相加，求两个点电荷的电势能，以及电荷被推开时获得的速度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-potential"],
  encompasses: [],
  intro: t(
    `A uniform field between plates has a potential that changes steadily with distance. Around a single point charge the potential is $kq/r$, steep close in and flat far away.

Because potential is a scalar, the potentials of several charges simply add, signs and all, which makes it far easier to work with than the field. And the potential energy of two charges, $kq_1q_2/r$, tells how fast they fly apart when let go.`,
    `平行板间的匀强电场中，电势随距离均匀变化。单个点电荷周围的电势为 $kq/r$，靠近时变化陡，远处变化平缓。

电势是标量，几个电荷的电势连同正负号直接相加，比电场强度好算得多。而两个电荷的电势能 $kq_1q_2/r$ 告诉我们，放开后它们会以多快的速度飞开。`,
  ),
  knowledgePoints: [potentialOfCharges, pairEnergy, releasedCharge],
};

// Field and potential graphs

/** VGraph is a graph of potential against position: its corners, x in cm and V in volts. */
type VGraph = readonly Point[];

const vGraphs: readonly VGraph[] = [
  [
    [0, 0],
    [2, 40],
    [5, 40],
    [9, 0],
  ],
  [
    [0, 60],
    [3, 30],
    [5, 30],
    [8, -30],
  ],
  [
    [0, -20],
    [4, 60],
    [6, 10],
    [10, 10],
  ],
  [
    [0, 50],
    [5, 50],
    [7, 10],
    [10, 40],
  ],
];

const vAt = (g: VGraph, x: number): number => {
  for (let i = 1; i < g.length; i++) {
    const [a, b] = [g[i - 1]!, g[i]!];
    if (x >= a[0] && x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
  }
  return 0;
};

const vFigure = (g: VGraph) =>
  fig(
    plot({ xMax: 10, xStep: 1, yMin: -40, yMax: 80, yStep: 10, xName: "x/cm", yName: "V/V", yLabelEvery: 2 }, [
      lineMark(g),
      ...g.map((p) => ({ kind: "guide", at: p }) as GraphMark),
    ]),
    `A graph of electric potential V against position x along a line, made of straight pieces with corners at ${g.map((p) => `(${p[0]} cm, ${p[1]} V)`).join(", ")}.`,
    `沿一条直线的电势 V 随位置 x 变化的图像，由几段直线组成，拐点为 ${g.map((p) => `（${p[0]} cm，${p[1]} V）`).join("、")}。`,
  );

const slopeCases: readonly { readonly g: number; readonly seg: number }[] = [
  { g: 0, seg: 0 },
  { g: 1, seg: 2 },
  { g: 2, seg: 1 },
  { g: 3, seg: 1 },
  { g: 0, seg: 2 },
  { g: 1, seg: 0 },
  { g: 2, seg: 0 },
  { g: 3, seg: 2 },
  { g: 0, seg: 1 },
  { g: 1, seg: 1 },
  { g: 2, seg: 2 },
  { g: 3, seg: 0 },
];

const fieldFromSlope: KnowledgePointDef = {
  id: "field-from-a-potential-graph",
  title: t("The field from a graph of potential", "由电势图像求电场强度"),
  explanation: t(
    `Along a line, the electric field is the steepness of the potential, pointing **downhill**:
$$E = -\\frac{\\Delta V}{\\Delta x}.$$
On a graph of $V$ against $x$, the size of the field on each straight piece is the size of its slope, and it points towards lower potential. Where the graph is flat the field is zero, however large $V$ is.

A rise of $40\\ \\mathrm{V}$ over $2\\ \\mathrm{cm}$: $E = 40 / 0.02 = 2000\\ \\mathrm{V/m}$, pointing back towards smaller $x$.

> **Watch out.** Turn centimetres into metres before dividing, and read the field from the **slope**, not from the value of $V$.`,
    `沿一条直线，电场强度等于电势变化的陡峭程度，方向指向**电势降低**的一侧：
$$E = -\\frac{\\Delta V}{\\Delta x}$$
在 $V$–$x$ 图像上，每段直线上场强的大小等于其斜率的大小，方向指向电势较低处。图线水平的地方场强为零，无论 $V$ 多大。

$2\\ \\mathrm{cm}$ 内电势升高 $40\\ \\mathrm{V}$：$E = 40 / 0.02 = 2000\\ \\mathrm{V/m}$，方向指向 $x$ 减小的方向。

> **注意。** 先把厘米化成米再相除；场强看**斜率**，不看 $V$ 的数值。`,
  ),
  generate(rng) {
    const c = rng.cycle(slopeCases);
    const g = vGraphs[c.g] ?? vGraphs[0]!;
    const [a, b] = [g[c.seg]!, g[c.seg + 1]!];
    const dV = n(b[1] - a[1]);
    const dx = n(b[0] - a[0]).div(n(100));
    const E = dV.abs().div(dx);
    const dir =
      b[1] > a[1]
        ? t("towards smaller $x$", "沿 $x$ 减小的方向")
        : b[1] < a[1]
          ? t("towards larger $x$", "沿 $x$ 增大的方向")
          : t("nowhere, since the field is zero", "不存在（场强为零）");
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows how the electric potential $V$ changes along the $x$-axis. What is the size of the electric field between $x = ${a[0]}\\ \\mathrm{cm}$ and $x = ${b[0]}\\ \\mathrm{cm}$?`,
          `图中是沿 $x$ 轴电势 $V$ 的变化情况。$x = ${a[0]}\\ \\mathrm{cm}$ 到 $x = ${b[0]}\\ \\mathrm{cm}$ 之间电场强度的大小是多少？`,
        ),
        answer: E,
        unit: "V/m",
        mistakes: [
          ...(E.isZero()
            ? [
                {
                  value: n(Math.abs(a[1])).div(dx),
                  why: t(
                    "That divides the value of $V$ by the width; the field is the slope, and a flat graph has none.",
                    "这是用 $V$ 的值除以宽度；场强是斜率，水平的图线斜率为零。",
                  ),
                },
              ]
            : [
                { value: E.div(n(100)), why: t("Turn the centimetres into metres before dividing.", "相除前要把厘米化成米。") },
                {
                  value: n(Math.abs(b[1])).div(n(b[0]).div(n(100))),
                  why: t(
                    "That is $V/x$ at one end; use the change of $V$ over the change of $x$.",
                    "这是一端的 $V/x$；应当用 $V$ 的变化量除以 $x$ 的变化量。",
                  ),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `On this piece $V$ goes from $${a[1]}\\ \\mathrm{V}$ to $${b[1]}\\ \\mathrm{V}$ over $${b[0] - a[0]}\\ \\mathrm{cm} = ${show(dx)}\\ \\mathrm{m}$.\n\n$E = \\dfrac{|\\Delta V|}{\\Delta x} = \\dfrac{${show(dV.abs())}}{${show(dx)}} = ${qty(E, "V/m")}$, pointing ${dir.en}.`,
            `这一段 $V$ 由 $${a[1]}\\ \\mathrm{V}$ 变为 $${b[1]}\\ \\mathrm{V}$，$x$ 变化了 $${b[0] - a[0]}\\ \\mathrm{cm} = ${show(dx)}\\ \\mathrm{m}$。\n\n$E = \\dfrac{|\\Delta V|}{\\Delta x} = \\dfrac{${show(dV.abs())}}{${show(dx)}} = ${qty(E, "V/m")}$，方向${dir["zh-CN"]}。`,
          ),
          t(
            `A charge of $1\\ \\mathrm{C}$ moved across this piece has its energy changed by $${show(dV.abs())}\\ \\mathrm{J}$, and $E \\times \\Delta x = ${show(E)} \\times ${show(dx)} = ${show(dV.abs())}$ too. ✓`,
            `$1\\ \\mathrm{C}$ 的电荷越过这一段，能量变化 $${show(dV.abs())}\\ \\mathrm{J}$，而 $E \\times \\Delta x = ${show(E)} \\times ${show(dx)} = ${show(dV.abs())}$，相符。✓`,
          ),
        ),
      }),
      figure: vFigure(g),
    };
  },
};

/** EGraph is a graph of field against position, x in cm and E in V/m, with the stretch whose potential difference is asked. */
interface EGraph {
  readonly points: readonly Point[];
  readonly a: number;
  readonly b: number;
}

const eGraphs: readonly EGraph[] = [
  {
    points: [
      [0, 2000],
      [3, 2000],
      [3, 4000],
      [5, 4000],
    ],
    a: 0,
    b: 5,
  },
  {
    points: [
      [0, 0],
      [5, 4000],
    ],
    a: 0,
    b: 5,
  },
  {
    points: [
      [0, 1000],
      [4, 1000],
      [4, 3000],
      [6, 3000],
    ],
    a: 0,
    b: 6,
  },
  {
    points: [
      [0, 5000],
      [2, 5000],
      [2, 1000],
      [6, 1000],
    ],
    a: 0,
    b: 6,
  },
  {
    points: [
      [0, 3000],
      [2, 3000],
      [2, 0],
      [5, 0],
    ],
    a: 0,
    b: 5,
  },
  {
    points: [
      [0, 0],
      [4, 6000],
    ],
    a: 0,
    b: 4,
  },
  {
    points: [
      [0, 2500],
      [4, 2500],
      [4, 500],
      [8, 500],
    ],
    a: 0,
    b: 8,
  },
  {
    points: [
      [0, 4000],
      [1, 4000],
      [1, 2000],
      [5, 2000],
    ],
    a: 1,
    b: 5,
  },
  {
    points: [
      [0, 1000],
      [5, 3000],
    ],
    a: 0,
    b: 5,
  },
  {
    points: [
      [0, 1500],
      [6, 1500],
      [6, 3000],
      [8, 3000],
    ],
    a: 0,
    b: 8,
  },
  {
    points: [
      [0, 5000],
      [6, 0],
    ],
    a: 0,
    b: 6,
  },
  {
    points: [
      [0, 6000],
      [1, 6000],
      [1, 1500],
      [5, 1500],
    ],
    a: 0,
    b: 5,
  },
];

/** areaUnder is the area under a graph of straight pieces between two of its corners' x values. */
const areaUnder = (pts: readonly Point[], a: number, b: number): Q => {
  let s = Q.zero;
  for (let i = 1; i < pts.length; i++) {
    const [p, q] = [pts[i - 1]!, pts[i]!];
    if (p[0] < a || q[0] > b || q[0] === p[0]) continue;
    s = s.add(
      n(q[0] - p[0])
        .mul(n(p[1] + q[1]))
        .div(n(2)),
    );
  }
  return s;
};

const potentialFromArea: KnowledgePointDef = {
  id: "potential-difference-from-a-field-graph",
  title: t("The potential difference from a graph of field", "由场强图像求电势差"),
  explanation: t(
    `Where the field points along $+x$, the potential falls as $x$ grows. Over a short step $\\Delta x$ it falls by $E\\,\\Delta x$, so over a stretch the fall of potential is the **area under the graph of $E$ against $x$**:
$$V_A - V_B = \\text{area under } E\\text{–}x \\text{ from } A \\text{ to } B .$$
For a constant field this is $E\\,d$; for a field rising steadily from zero it is a triangle, $\\tfrac12 E_{\\max} d$.

$2000\\ \\mathrm{V/m}$ for $3\\ \\mathrm{cm}$, then $4000\\ \\mathrm{V/m}$ for $2\\ \\mathrm{cm}$: $2000 \\times 0.03 + 4000 \\times 0.02 = 60 + 80 = 140\\ \\mathrm{V}$.

> **Watch out.** Measure the widths in metres, and add the pieces: the last value of $E$ times the whole distance is not the area.`,
    `电场沿 $+x$ 方向时，电势随 $x$ 增大而降低。在一小段 $\\Delta x$ 上降低 $E\\,\\Delta x$，所以在一段距离上电势降低的量等于 **$E$–$x$ 图线下的面积**：
$$V_A - V_B = E\\text{–}x \\text{ 图线下从 } A \\text{ 到 } B \\text{ 的面积}$$
匀强电场中就是 $E\\,d$；场强从零均匀增大时是三角形面积 $\\tfrac12 E_{\\max} d$。

$3\\ \\mathrm{cm}$ 内为 $2000\\ \\mathrm{V/m}$，接着 $2\\ \\mathrm{cm}$ 内为 $4000\\ \\mathrm{V/m}$：$2000 \\times 0.03 + 4000 \\times 0.02 = 60 + 80 = 140\\ \\mathrm{V}$。

> **注意。** 宽度要用米，并把各段面积相加：用最后的 $E$ 乘总距离并不等于面积。`,
  ),
  generate(rng) {
    const c = rng.cycle(eGraphs);
    const area = areaUnder(c.points, c.a, c.b).div(n(100));
    const last = c.points[c.points.length - 1]!;
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the electric field $E$ along the $x$-axis, which points along $+x$ everywhere. By how much is the potential at $x = ${c.a}\\ \\mathrm{cm}$ higher than at $x = ${c.b}\\ \\mathrm{cm}$?`,
          `图中是沿 $x$ 轴的电场强度 $E$，各处方向都沿 $+x$。$x = ${c.a}\\ \\mathrm{cm}$ 处的电势比 $x = ${c.b}\\ \\mathrm{cm}$ 处高多少？`,
        ),
        answer: area,
        unit: "V",
        mistakes: [
          { value: area.mul(n(100)), why: t("The widths must be in metres, not centimetres.", "宽度要用米，不是厘米。") },
          {
            value: n(vAt(c.points as VGraph, c.b) || last[1])
              .mul(n(c.b - c.a))
              .div(n(100)),
            why: t(
              "That multiplies one value of $E$ by the whole distance; add the area of each piece.",
              "这是用一个场强值乘总距离；应当把每一段的面积相加。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The fall of potential is the area under the graph from $${c.a}\\ \\mathrm{cm}$ to $${c.b}\\ \\mathrm{cm}$. Adding the pieces, with widths in metres: $${qty(area, "V")}$.\n\nThe field points along $+x$, so the potential at $x = ${c.a}\\ \\mathrm{cm}$ is the higher, by $${qty(area, "V")}$.`,
            `电势降低的量等于从 $${c.a}\\ \\mathrm{cm}$ 到 $${c.b}\\ \\mathrm{cm}$ 图线下的面积。把各段面积相加（宽度用米）：$${qty(area, "V")}$。\n\n电场沿 $+x$ 方向，所以 $x = ${c.a}\\ \\mathrm{cm}$ 处电势较高，高 $${qty(area, "V")}$。`,
          ),
          t(
            `The average field over the stretch is $${show(area)} \\div ${show(n(c.b - c.a).div(n(100)))} = ${show(area.div(n(c.b - c.a).div(n(100))))}\\ \\mathrm{V/m}$, between the smallest and largest values on the graph. ✓`,
            `这一段上的平均场强为 $${show(area)} \\div ${show(n(c.b - c.a).div(n(100)))} = ${show(area.div(n(c.b - c.a).div(n(100))))}\\ \\mathrm{V/m}$，介于图中最小值和最大值之间。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: 9, xStep: 1, yMin: 0, yMax: 7000, yStep: 1000, xName: "x/cm", yName: "E/(V·m⁻¹)", yLabelEvery: 1 }, [
          { kind: "area", points: [[c.a, 0], ...c.points.filter((p) => p[0] >= c.a && p[0] <= c.b), [c.b, 0]] },
          lineMark(c.points),
        ]),
        `A graph of electric field E against position x, made of pieces through ${c.points.map((p) => `(${p[0]} cm, ${p[1]} V/m)`).join(", ")}, with the area from ${c.a} cm to ${c.b} cm shaded.`,
        `电场强度 E 随位置 x 变化的图像，经过 ${c.points.map((p) => `（${p[0]} cm，${p[1]} V/m）`).join("、")}，${c.a} cm 到 ${c.b} cm 之间的面积涂上了阴影。`,
      ),
    };
  },
};

type Particle = "proton" | "electron" | "alpha";
const particleText: Record<Particle, Text> = {
  proton: t("A proton", "一个质子"),
  electron: t("An electron", "一个电子"),
  alpha: t("An alpha particle (charge $+2e$)", "一个 α 粒子（电荷量 $+2e$）"),
};
const particleCharge: Record<Particle, number> = { proton: 1, electron: -1, alpha: 2 };

const motionCases: readonly { readonly g: number; readonly p: Particle; readonly a: number; readonly b: number; readonly K0: number }[] = [
  { g: 0, p: "proton", a: 3, b: 9, K0: 10 },
  { g: 1, p: "electron", a: 8, b: 4, K0: 20 },
  { g: 2, p: "alpha", a: 4, b: 0, K0: 10 },
  { g: 3, p: "proton", a: 7, b: 10, K0: 50 },
  { g: 0, p: "electron", a: 0, b: 2, K0: 5 },
  { g: 1, p: "alpha", a: 4, b: 8, K0: 30 },
  { g: 2, p: "proton", a: 0, b: 4, K0: 100 },
  { g: 3, p: "electron", a: 3, b: 7, K0: 60 },
  { g: 0, p: "alpha", a: 2, b: 9, K0: 20 },
  { g: 1, p: "proton", a: 0, b: 3, K0: 15 },
  { g: 2, p: "electron", a: 6, b: 4, K0: 25 },
  { g: 3, p: "alpha", a: 10, b: 5, K0: 40 },
];

const energyAlongGraph: KnowledgePointDef = {
  id: "kinetic-energy-along-a-potential-graph",
  title: t("Kinetic energy along a graph of potential", "沿电势图像运动的动能"),
  explanation: t(
    `When only the electric force acts, a charge $q$ trades potential energy $qV$ for kinetic energy: going from $A$ to $B$,
$$\\Delta K = -q\\,(V_B - V_A).$$
In **electronvolts** this is easy: a charge of $e$ through $1\\ \\mathrm{V}$ changes its energy by $1\\ \\mathrm{eV}$.
- a **positive** charge speeds up going **down** to lower potential;
- an **electron** speeds up going **up** to higher potential;
- an alpha particle, charge $+2e$, gains $2\\ \\mathrm{eV}$ for each volt it falls.

> **Watch out.** Keep the sign of the charge: the same climb of $30\\ \\mathrm{V}$ gives an electron $30\\ \\mathrm{eV}$ and takes $30\\ \\mathrm{eV}$ from a proton.`,
    `只有电场力做功时，电荷 $q$ 的电势能 $qV$ 与动能相互转化：由 $A$ 到 $B$，
$$\\Delta K = -q\\,(V_B - V_A)$$
用**电子伏特**计算最方便：电荷量为 $e$ 的粒子经过 $1\\ \\mathrm{V}$ 的电势差，能量改变 $1\\ \\mathrm{eV}$。
- **正**电荷向电势**低**处运动时加速；
- **电子**向电势**高**处运动时加速；
- α 粒子电荷量为 $+2e$，电势每降低 $1\\ \\mathrm{V}$，动能增加 $2\\ \\mathrm{eV}$。

> **注意。** 要带上电荷的正负号：同样升高 $30\\ \\mathrm{V}$，电子获得 $30\\ \\mathrm{eV}$，质子却失去 $30\\ \\mathrm{eV}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(motionCases);
    const g = vGraphs[c.g] ?? vGraphs[0]!;
    const [Va, Vb] = [vAt(g, c.a), vAt(g, c.b)];
    const q = particleCharge[c.p];
    const dK = n(-q).mul(n(Vb - Va));
    const K = n(c.K0).add(dK);
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the electric potential along the $x$-axis. ${particleText[c.p].en} moving along the axis passes $x = ${c.a}\\ \\mathrm{cm}$ with kinetic energy $${c.K0}\\ \\mathrm{eV}$. Only the electric force acts on it. What is its kinetic energy at $x = ${c.b}\\ \\mathrm{cm}$?`,
          `图中是沿 $x$ 轴的电势分布。${particleText[c.p]["zh-CN"]}沿 $x$ 轴运动，经过 $x = ${c.a}\\ \\mathrm{cm}$ 时动能为 $${c.K0}\\ \\mathrm{eV}$，只受电场力。它到达 $x = ${c.b}\\ \\mathrm{cm}$ 时的动能是多少？`,
        ),
        answer: K,
        unit: "eV",
        mistakes: [
          {
            value: n(c.K0).sub(dK),
            why: t("The sign of the change is reversed: check the sign of the charge.", "动能变化的正负反了：注意电荷的正负。"),
          },
          ...(c.p === "alpha"
            ? [
                {
                  value: n(c.K0).add(dK.div(n(2))),
                  why: t("An alpha particle carries $2e$: it changes by 2 eV per volt.", "α 粒子带 $2e$ 电荷：每伏特改变 2 eV。"),
                },
              ]
            : []),
        ],
        solution: withCheck(
          t(
            `From the graph, $V = ${Va}\\ \\mathrm{V}$ at $x = ${c.a}\\ \\mathrm{cm}$ and $V = ${Vb}\\ \\mathrm{V}$ at $x = ${c.b}\\ \\mathrm{cm}$, a change of $${Vb - Va}\\ \\mathrm{V}$.\n\nWith charge $${q === 1 ? "+e" : q === -1 ? "-e" : "+2e"}$, $\\Delta K = -(${q})(${Vb - Va})\\ \\mathrm{eV} = ${show(dK)}\\ \\mathrm{eV}$, so $K = ${c.K0} ${dK.sign() < 0 ? "-" : "+"} ${show(dK.abs())} = ${qty(K, "eV")}$.`,
            `由图，$x = ${c.a}\\ \\mathrm{cm}$ 处 $V = ${Va}\\ \\mathrm{V}$，$x = ${c.b}\\ \\mathrm{cm}$ 处 $V = ${Vb}\\ \\mathrm{V}$，电势变化 $${Vb - Va}\\ \\mathrm{V}$。\n\n电荷量为 $${q === 1 ? "+e" : q === -1 ? "-e" : "+2e"}$，$\\Delta K = -(${q})(${Vb - Va})\\ \\mathrm{eV} = ${show(dK)}\\ \\mathrm{eV}$，所以 $K = ${c.K0} ${dK.sign() < 0 ? "-" : "+"} ${show(dK.abs())} = ${qty(K, "eV")}$。`,
          ),
          t(
            `Energy is conserved: $K + qV$ is $${c.K0} + (${q})(${Va}) = ${c.K0 + q * Va}\\ \\mathrm{eV}$ at the start and $${show(K)} + (${q})(${Vb}) = ${show(K.add(n(q * Vb)))}\\ \\mathrm{eV}$ at the end. ✓`,
            `能量守恒：$K + qV$ 开始时为 $${c.K0} + (${q})(${Va}) = ${c.K0 + q * Va}\\ \\mathrm{eV}$，最后为 $${show(K)} + (${q})(${Vb}) = ${show(K.add(n(q * Vb)))}\\ \\mathrm{eV}$。✓`,
          ),
        ),
      }),
      figure: vFigure(g),
    };
  },
};

/** fieldAndPotentialGraphs is the topic of graphs of field and potential against position. */
export const fieldAndPotentialGraphs: TopicDef = {
  id: "field-and-potential-graphs",
  title: t("Graphs of Field and Potential", "电场强度与电势的图像"),
  summary: t(
    "Read the field from the slope of a potential graph, the potential difference from the area under a field graph, and the kinetic energy of a charge moving along a potential graph.",
    "由电势图像的斜率读出场强，由场强图像下的面积求电势差，并求沿电势图像运动的电荷的动能。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["equipotential-surfaces"],
  encompasses: [],
  intro: t(
    `Field and potential describe the same thing in two ways, and their graphs against position are tied together like the graphs of motion: the field is the **slope** of the potential graph, turned downhill, and the potential difference is the **area** under the field graph.

With a potential graph in hand, the energy of any charge moving along the line follows at once: it trades $qV$ for kinetic energy.`,
    `电场强度与电势从两个角度描述同一个电场，它们随位置变化的图像像运动图像那样相互联系：场强是电势图像的**斜率**（指向电势降低的方向），电势差是场强图像下的**面积**。

有了电势图像，沿这条直线运动的任何电荷的能量都能立即求出：它把 $qV$ 与动能相互转化。`,
  ),
  knowledgePoints: [fieldFromSlope, potentialFromArea, energyAlongGraph],
};

// Combinations of capacitors

type CapNet = "series" | "parallel" | "seriesWithPair" | "parallelWithPair";

/** CapCase is a network of capacitors in µF on a battery of U volts, and which capacitor's charge is asked. */
interface CapCase {
  readonly net: CapNet;
  readonly C: readonly number[];
  readonly U: number;
  readonly ask: number;
}

const capCases: readonly CapCase[] = [
  { net: "series", C: [3, 6], U: 12, ask: 0 },
  { net: "parallel", C: [2, 5], U: 10, ask: 1 },
  { net: "seriesWithPair", C: [6, 2, 4], U: 12, ask: 2 },
  { net: "parallelWithPair", C: [2, 3, 6], U: 9, ask: 2 },
  { net: "series", C: [4, 12], U: 8, ask: 1 },
  { net: "parallel", C: [4, 6], U: 5, ask: 0 },
  { net: "seriesWithPair", C: [4, 3, 1], U: 10, ask: 1 },
  { net: "parallelWithPair", C: [5, 4, 4], U: 12, ask: 0 },
  { net: "series", C: [10, 15], U: 20, ask: 0 },
  { net: "parallel", C: [1.5, 2.5], U: 12, ask: 0 },
  { net: "seriesWithPair", C: [12, 2, 4], U: 9, ask: 1 },
  { net: "parallelWithPair", C: [1, 6, 3], U: 6, ask: 2 },
];

const cSeries = (a: Q, b: Q) => a.mul(b).div(a.add(b));
const cNames = ["C₁", "C₂", "C₃"];

/** capSolve gives the equivalent capacitance of a network and the charge on each capacitor, in µF and µC. */
const capSolve = (c: CapCase): { readonly Ceq: Q; readonly Qs: readonly Q[] } => {
  const C = c.C.map((x) => n(x));
  const U = n(c.U);
  const [a, b, d] = [C[0]!, C[1]!, C[2] ?? Q.zero];
  switch (c.net) {
    case "series": {
      const Ceq = cSeries(a, b);
      return { Ceq, Qs: [Ceq.mul(U), Ceq.mul(U)] };
    }
    case "parallel":
      return { Ceq: a.add(b), Qs: [a.mul(U), b.mul(U)] };
    case "seriesWithPair": {
      const Ceq = cSeries(a, b.add(d));
      const Qt = Ceq.mul(U);
      const Vp = Qt.div(b.add(d));
      return { Ceq, Qs: [Qt, b.mul(Vp), d.mul(Vp)] };
    }
    default: {
      const pair = cSeries(b, d);
      const Qp = pair.mul(U);
      return { Ceq: a.add(pair), Qs: [a.mul(U), Qp, Qp] };
    }
  }
};

const netText: Record<CapNet, (C: readonly number[]) => Text> = {
  series: (C) =>
    t(
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ and $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$ in series`,
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ 与 $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$ 串联`,
    ),
  parallel: (C) =>
    t(
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ and $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$ in parallel`,
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ 与 $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$ 并联`,
    ),
  seriesWithPair: (C) =>
    t(
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ in series with $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$ and $C_3 = ${C[2]}\\ \\mathrm{\\mu F}$, which are in parallel`,
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ 与并联的 $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$、$C_3 = ${C[2]}\\ \\mathrm{\\mu F}$ 串联`,
    ),
  parallelWithPair: (C) =>
    t(
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ in parallel with $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$ and $C_3 = ${C[2]}\\ \\mathrm{\\mu F}$, which are in series`,
      `$C_1 = ${C[0]}\\ \\mathrm{\\mu F}$ 与串联的 $C_2 = ${C[1]}\\ \\mathrm{\\mu F}$、$C_3 = ${C[2]}\\ \\mathrm{\\mu F}$ 并联`,
    ),
};

/** capFigure draws a network of capacitors on a battery along the bottom. */
const capFigure = (c: CapCase) => {
  const battery: (CircuitPart | Capacitor)[] = [
    { kind: "wire", from: [0, 2], to: [1.5, 2] },
    { kind: "cell", from: [1.5, 2], to: [2.5, 2], label: `${c.U} V`, below: true },
    { kind: "wire", from: [2.5, 2], to: [4, 2] },
  ];
  const cap = (i: number, from: Point, to: Point, below = false): Capacitor => ({ kind: "capacitor", from, to, label: cNames[i], below });
  let parts: (CircuitPart | Capacitor)[];
  let dots: Point[] = [];
  switch (c.net) {
    case "series":
      parts = [
        { kind: "wire", from: [0, 2], to: [0, 0] },
        cap(0, [0, 0], [2, 0]),
        cap(1, [2, 0], [4, 0]),
        { kind: "wire", from: [4, 0], to: [4, 2] },
      ];
      break;
    case "parallel":
      parts = [
        { kind: "wire", from: [0, 2], to: [0, 1] },
        { kind: "wire", from: [0, 1], to: [1, 1] },
        { kind: "wire", from: [1, 1], to: [1, 0] },
        cap(0, [1, 0], [3, 0]),
        { kind: "wire", from: [3, 0], to: [3, 1] },
        cap(1, [1, 1], [3, 1], true),
        { kind: "wire", from: [3, 1], to: [4, 1] },
        { kind: "wire", from: [4, 1], to: [4, 2] },
      ];
      dots = [
        [1, 1],
        [3, 1],
      ];
      break;
    case "seriesWithPair":
      parts = [
        cap(0, [0, 2], [0, 1]),
        { kind: "wire", from: [0, 1], to: [1, 1] },
        { kind: "wire", from: [1, 1], to: [1, 0] },
        cap(1, [1, 0], [3, 0]),
        { kind: "wire", from: [3, 0], to: [3, 1] },
        cap(2, [1, 1], [3, 1], true),
        { kind: "wire", from: [3, 1], to: [4, 1] },
        { kind: "wire", from: [4, 1], to: [4, 2] },
      ];
      dots = [
        [1, 1],
        [3, 1],
      ];
      break;
    default:
      parts = [
        { kind: "wire", from: [0, 2], to: [0, 1] },
        { kind: "wire", from: [0, 1], to: [1, 1] },
        { kind: "wire", from: [1, 1], to: [1, 0] },
        cap(1, [1, 0], [2, 0]),
        cap(2, [2, 0], [3, 0]),
        { kind: "wire", from: [3, 0], to: [3, 1] },
        cap(0, [1, 1], [3, 1], true),
        { kind: "wire", from: [3, 1], to: [4, 1] },
        { kind: "wire", from: [4, 1], to: [4, 2] },
      ];
      dots = [
        [1, 1],
        [3, 1],
      ];
  }
  const words = netText[c.net](c.C);
  return fig(
    drawCircuit([...parts, ...battery], dots),
    `A circuit: ${words.en.replace(/\$|\\ |\\mathrm\{\\mu F\}/g, (m) => (m === "$" ? "" : m === "\\ " ? " " : "µF"))}, joined to a ${c.U} V battery.`,
    `电路：${words["zh-CN"].replace(/\$|\\ |\\mathrm\{\\mu F\}/g, (m) => (m === "$" ? "" : m === "\\ " ? " " : "µF"))}，接在 ${c.U} V 的电池上。`,
  );
};

const equivalentCapacitance: KnowledgePointDef = {
  id: "equivalent-capacitance",
  title: t("Equivalent capacitance", "等效电容"),
  explanation: t(
    `Capacitors combine the opposite way to resistors.
- **In parallel** they share the same voltage and their charges add, so the capacitances add: $C = C_1 + C_2$. It is like making the plates bigger.
- **In series** they carry the same charge and their voltages add, so the reciprocals add: $\\dfrac1C = \\dfrac1{C_1} + \\dfrac1{C_2}$, or $C = \\dfrac{C_1C_2}{C_1 + C_2}$ for two. It is like moving the plates apart.

For a mixed network, replace the innermost group first. $6\\ \\mathrm{\\mu F}$ in series with $2\\ \\mathrm{\\mu F} \\parallel 4\\ \\mathrm{\\mu F}$: the pair is $6\\ \\mathrm{\\mu F}$, and $6$ in series with $6$ is $3\\ \\mathrm{\\mu F}$.

> **Watch out.** Capacitors in series give **less** than the smallest of them, and in parallel more than the largest: the rules for resistors are swapped.`,
    `电容器的组合规律与电阻相反。
- **并联**时电压相同，电荷量相加，所以电容相加：$C = C_1 + C_2$。相当于把极板变大。
- **串联**时电荷量相同，电压相加，所以电容的倒数相加：$\\dfrac1C = \\dfrac1{C_1} + \\dfrac1{C_2}$，两个电容时 $C = \\dfrac{C_1C_2}{C_1 + C_2}$。相当于把极板拉远。

对混联电路，先替换最里层的那一组。$6\\ \\mathrm{\\mu F}$ 与 $2\\ \\mathrm{\\mu F} \\parallel 4\\ \\mathrm{\\mu F}$ 串联：并联部分为 $6\\ \\mathrm{\\mu F}$，$6$ 与 $6$ 串联为 $3\\ \\mathrm{\\mu F}$。

> **注意。** 电容器串联后的总电容**小于**其中最小的一个，并联后大于最大的一个：与电阻的规律正好相反。`,
  ),
  generate(rng) {
    const c = rng.cycle(capCases);
    const { Ceq } = capSolve(c);
    const C = c.C.map((x) => n(x));
    const sum = C.reduce((s, x) => s.add(x), Q.zero);
    const steps: Record<CapNet, () => Text> = {
      series: () =>
        t(
          `In series: $C = \\dfrac{${c.C[0]} \\times ${c.C[1]}}{${c.C[0]} + ${c.C[1]}} = ${qty(Ceq, "µF")}$.`,
          `串联：$C = \\dfrac{${c.C[0]} \\times ${c.C[1]}}{${c.C[0]} + ${c.C[1]}} = ${qty(Ceq, "µF")}$。`,
        ),
      parallel: () =>
        t(`In parallel: $C = ${c.C[0]} + ${c.C[1]} = ${qty(Ceq, "µF")}$.`, `并联：$C = ${c.C[0]} + ${c.C[1]} = ${qty(Ceq, "µF")}$。`),
      seriesWithPair: () =>
        t(
          `The parallel pair: $${c.C[1]} + ${c.C[2]} = ${show(n(c.C[1]!).add(n(c.C[2]!)))}\\ \\mathrm{\\mu F}$. In series with $C_1$: $C = \\dfrac{${c.C[0]} \\times ${show(n(c.C[1]!).add(n(c.C[2]!)))}}{${c.C[0]} + ${show(n(c.C[1]!).add(n(c.C[2]!)))}} = ${qty(Ceq, "µF")}$.`,
          `并联部分：$${c.C[1]} + ${c.C[2]} = ${show(n(c.C[1]!).add(n(c.C[2]!)))}\\ \\mathrm{\\mu F}$。再与 $C_1$ 串联：$C = \\dfrac{${c.C[0]} \\times ${show(n(c.C[1]!).add(n(c.C[2]!)))}}{${c.C[0]} + ${show(n(c.C[1]!).add(n(c.C[2]!)))}} = ${qty(Ceq, "µF")}$。`,
        ),
      parallelWithPair: () =>
        t(
          `The series pair: $\\dfrac{${c.C[1]} \\times ${c.C[2]}}{${c.C[1]} + ${c.C[2]}} = ${show(cSeries(n(c.C[1]!), n(c.C[2]!)))}\\ \\mathrm{\\mu F}$. In parallel with $C_1$: $C = ${c.C[0]} + ${show(cSeries(n(c.C[1]!), n(c.C[2]!)))} = ${qty(Ceq, "µF")}$.`,
          `串联部分：$\\dfrac{${c.C[1]} \\times ${c.C[2]}}{${c.C[1]} + ${c.C[2]}} = ${show(cSeries(n(c.C[1]!), n(c.C[2]!)))}\\ \\mathrm{\\mu F}$。再与 $C_1$ 并联：$C = ${c.C[0]} + ${show(cSeries(n(c.C[1]!), n(c.C[2]!)))} = ${qty(Ceq, "µF")}$。`,
        ),
    };
    const smallest = Math.min(...c.C);
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows ${netText[c.net](c.C).en}. What single capacitor could replace the whole network?`,
          `图中是${netText[c.net](c.C)["zh-CN"]}的电路。整个电容器组可以用多大的一个电容器代替？`,
        ),
        answer: Ceq,
        unit: "µF",
        mistakes: [
          ...(c.net === "parallel"
            ? []
            : [
                {
                  value: sum,
                  why: t("Adding every capacitance is right only for capacitors all in parallel.", "把所有电容直接相加只适用于全部并联。"),
                },
              ]),
          ...(c.net === "series" || c.net === "parallel"
            ? [
                {
                  value: c.net === "series" ? sum : cSeries(C[0]!, C[1]!),
                  why: t(
                    "That uses the rule for the other kind of connection; capacitors combine the opposite way to resistors.",
                    "这是用了另一种连接方式的规律；电容器的组合规律与电阻相反。",
                  ),
                },
              ]
            : [
                {
                  value: c.net === "seriesWithPair" ? C[0]!.add(cSeries(C[1]!, C[2]!)) : cSeries(C[0]!, C[1]!.add(C[2]!)),
                  why: t(
                    "Series and parallel are swapped: capacitors combine the opposite way to resistors.",
                    "串联和并联的规律用反了：电容器的组合规律与电阻相反。",
                  ),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `${steps[c.net]().en}\n\nSo the network acts as one capacitor of $${qty(Ceq, "µF")}$.`,
            `${steps[c.net]()["zh-CN"]}\n\n所以整个电容器组相当于一个 $${qty(Ceq, "µF")}$ 的电容器。`,
          ),
          c.net === "series"
            ? t(
                `In series the result, $${show(Ceq)}\\ \\mathrm{\\mu F}$, is less than the smaller one, $${smallest}\\ \\mathrm{\\mu F}$. ✓`,
                `串联结果 $${show(Ceq)}\\ \\mathrm{\\mu F}$ 小于较小的 $${smallest}\\ \\mathrm{\\mu F}$。✓`,
              )
            : t(
                `The result, $${show(Ceq)}\\ \\mathrm{\\mu F}$, is less than the sum of all of them, $${show(sum)}\\ \\mathrm{\\mu F}$, or equal to it when all are in parallel. ✓`,
                `结果 $${show(Ceq)}\\ \\mathrm{\\mu F}$ 不大于全部电容之和 $${show(sum)}\\ \\mathrm{\\mu F}$，全部并联时才相等。✓`,
              ),
        ),
      }),
      figure: capFigure(c),
    };
  },
};

const chargeInNetwork: KnowledgePointDef = {
  id: "charge-on-a-capacitor-in-a-network",
  title: t("The charge on one capacitor of a network", "电容器组中某个电容器的电荷量"),
  explanation: t(
    `To find the charge on one capacitor of a network on a battery:
1. Find the equivalent capacitance and the total charge $Q = C_{\\text{eq}}U$ drawn from the battery.
2. Capacitors **in series** all carry that same charge; their voltages share $U$ as $U_i = Q/C_i$, the **smaller** capacitor taking the **larger** voltage.
3. Capacitors **in parallel** share one voltage; each holds $Q_i = C_iU_i$.

$6\\ \\mathrm{\\mu F}$ in series with $2 \\parallel 4\\ \\mathrm{\\mu F}$ on $12\\ \\mathrm{V}$: $C_{\\text{eq}} = 3\\ \\mathrm{\\mu F}$, $Q = 36\\ \\mathrm{\\mu C}$. The pair has $36/6 = 6\\ \\mathrm{V}$, so the $4\\ \\mathrm{\\mu F}$ holds $24\\ \\mathrm{\\mu C}$.

> **Watch out.** A capacitor in a network rarely has the whole battery voltage across it: find its own voltage first.`,
    `求电池上电容器组中某个电容器的电荷量：
1. 求等效电容和从电池流出的总电荷量 $Q = C_{\\text{等效}}U$。
2. **串联**的电容器电荷量都等于这个 $Q$；它们按 $U_i = Q/C_i$ 分担电压，电容**小**的分得的电压**大**。
3. **并联**的电容器电压相同，各自的电荷量为 $Q_i = C_iU_i$。

$6\\ \\mathrm{\\mu F}$ 与 $2 \\parallel 4\\ \\mathrm{\\mu F}$ 串联接在 $12\\ \\mathrm{V}$ 上：$C_{\\text{等效}} = 3\\ \\mathrm{\\mu F}$，$Q = 36\\ \\mathrm{\\mu C}$。并联部分的电压为 $36/6 = 6\\ \\mathrm{V}$，所以 $4\\ \\mathrm{\\mu F}$ 的电容器带电 $24\\ \\mathrm{\\mu C}$。

> **注意。** 电容器组中的某个电容器两端很少是整个电池的电压：先求出它自己的电压。`,
  ),
  generate(rng) {
    const c = rng.cycle(capCases);
    const { Ceq, Qs } = capSolve(c);
    const Qx = Qs[c.ask]!;
    const Cx = n(c.C[c.ask]!);
    const Ux = Qx.div(Cx);
    const Qt = Ceq.mul(n(c.U));
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows ${netText[c.net](c.C).en}, joined to a $${c.U}\\ \\mathrm{V}$ battery until they are fully charged. What charge does $C_${c.ask + 1}$ hold?`,
          `图中${netText[c.net](c.C)["zh-CN"]}，接在 $${c.U}\\ \\mathrm{V}$ 的电池上充电完毕。$C_${c.ask + 1}$ 带的电荷量是多少？`,
        ),
        answer: Qx,
        unit: "µC",
        mistakes: [
          ...(Ux.eq(n(c.U))
            ? []
            : [
                {
                  value: Cx.mul(n(c.U)),
                  why: t(
                    "That puts the whole battery voltage across it; find its own voltage first.",
                    "这是把电池的全部电压加在它上面；要先求它自己的电压。",
                  ),
                },
              ]),
          ...(Qt.eq(Qx)
            ? []
            : [
                {
                  value: Qt,
                  why: t(
                    "That is the total charge drawn from the battery, not the charge on this capacitor.",
                    "这是从电池流出的总电荷量，不是这个电容器的电荷量。",
                  ),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `The equivalent capacitance is $${qty(Ceq, "µF")}$, so the battery supplies $Q = ${show(Ceq)} \\times ${c.U} = ${qty(Qt, "µC")}$.\n\n$C_${c.ask + 1}$ has $${qty(Ux, "V")}$ across it, so it holds $${c.C[c.ask]} \\times ${show(Ux)} = ${qty(Qx, "µC")}$.`,
            `等效电容为 $${qty(Ceq, "µF")}$，电池提供的电荷量 $Q = ${show(Ceq)} \\times ${c.U} = ${qty(Qt, "µC")}$。\n\n$C_${c.ask + 1}$ 两端电压为 $${qty(Ux, "V")}$，所以它带电 $${c.C[c.ask]} \\times ${show(Ux)} = ${qty(Qx, "µC")}$。`,
          ),
          t(
            `Its voltage, $${show(Ux)}\\ \\mathrm{V}$, is no more than the battery's $${c.U}\\ \\mathrm{V}$, and the charges of the capacitors in series with the rest add up to the $${show(Qt)}\\ \\mathrm{\\mu C}$ supplied. ✓`,
            `它的电压 $${show(Ux)}\\ \\mathrm{V}$ 不超过电池的 $${c.U}\\ \\mathrm{V}$，与其余部分串联的各段电荷量都等于电池提供的 $${show(Qt)}\\ \\mathrm{\\mu C}$。✓`,
          ),
        ),
      }),
      figure: capFigure(c),
    };
  },
};

const energyInNetwork: KnowledgePointDef = {
  id: "energy-stored-in-a-network",
  title: t("The energy stored in a network", "电容器组储存的能量"),
  explanation: t(
    `A charged capacitor stores the energy
$$U_E = \\tfrac12 CU^2 = \\tfrac12 QU .$$
A whole network on a battery stores the energy of its equivalent capacitor, $\\tfrac12 C_{\\text{eq}}U^2$, which is also the sum of the energies of its capacitors.

$3\\ \\mathrm{\\mu F}$ in effect on $12\\ \\mathrm{V}$: $\\tfrac12 \\times 3 \\times 144 = 216\\ \\mathrm{\\mu J}$, with $C$ in microfarads giving microjoules.

> **Watch out.** Keep the ½: the battery does work $QU$, but only half of it is stored; the rest is turned to heat in the wires while charging.`,
    `充电后的电容器储存的能量为
$$E = \\tfrac12 CU^2 = \\tfrac12 QU $$
接在电池上的整个电容器组储存的能量等于其等效电容器的能量 $\\tfrac12 C_{\\text{等效}}U^2$，也等于各电容器能量之和。

等效为 $3\\ \\mathrm{\\mu F}$、接在 $12\\ \\mathrm{V}$ 上：$\\tfrac12 \\times 3 \\times 144 = 216\\ \\mathrm{\\mu J}$，$C$ 用微法时能量的单位为微焦。

> **注意。** 不要漏掉 ½：电池做功 $QU$，只有一半储存起来，另一半在充电时变成了导线中的热。`,
  ),
  generate(rng) {
    const c = rng.cycle(capCases);
    const { Ceq, Qs } = capSolve(c);
    const U = n(c.U);
    const E = Ceq.mul(U).mul(U).div(n(2));
    const parts = Qs.map((q, i) => q.mul(q).div(n(c.C[i]!)).div(n(2)));
    const total = parts.reduce((s, x) => s.add(x), Q.zero);
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows ${netText[c.net](c.C).en}, fully charged by a $${c.U}\\ \\mathrm{V}$ battery. How much energy does the whole network store?`,
          `图中${netText[c.net](c.C)["zh-CN"]}，由 $${c.U}\\ \\mathrm{V}$ 的电池充电完毕。整个电容器组储存的能量是多少？`,
        ),
        answer: E,
        unit: "µJ",
        mistakes: [
          { value: E.mul(n(2)), why: t("That leaves out the ½ in ½CU².", "这是漏掉了 ½CU² 中的 ½。") },
          ...(c.net === "parallel"
            ? []
            : [
                {
                  value: c.C.reduce((s, x) => s.add(n(x)), Q.zero)
                    .mul(U)
                    .mul(U)
                    .div(n(2)),
                  why: t(
                    "That adds the capacitances as if all were in parallel; use the equivalent capacitance.",
                    "这是把电容都当作并联相加；要用等效电容。",
                  ),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `The equivalent capacitance is $${qty(Ceq, "µF")}$.\n\n$E = \\tfrac12 C_{\\text{eq}}U^2 = \\tfrac12 \\times ${show(Ceq)} \\times ${c.U}^2 = ${qty(E, "µJ")}$.`,
            `等效电容为 $${qty(Ceq, "µF")}$。\n\n$E = \\tfrac12 C_{\\text{等效}}U^2 = \\tfrac12 \\times ${show(Ceq)} \\times ${c.U}^2 = ${qty(E, "µJ")}$。`,
          ),
          t(
            `Capacitor by capacitor, $\\tfrac{Q^2}{2C}$ gives ${parts.map((p) => `$${show(p)}$`).join(" + ")} $= ${show(total)}\\ \\mathrm{\\mu J}$. ✓`,
            `逐个计算 $\\tfrac{Q^2}{2C}$：${parts.map((p) => `$${show(p)}$`).join(" + ")} $= ${show(total)}\\ \\mathrm{\\mu J}$。✓`,
          ),
        ),
      }),
      figure: capFigure(c),
    };
  },
};

/** combinationsOfCapacitors is the topic of capacitors in series and in parallel. */
export const combinationsOfCapacitors: TopicDef = {
  id: "combinations-of-capacitors",
  title: t("Capacitors in Series and Parallel", "电容器的串联与并联"),
  summary: t(
    "Find the equivalent capacitance of a network, the charge on each capacitor, and the energy the network stores.",
    "求电容器组的等效电容、各电容器的电荷量，以及电容器组储存的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitors", "combinations-of-resistors"],
  encompasses: [],
  intro: t(
    `Circuit boards are full of capacitors joined in groups, to get a value no single part has, or to share a high voltage among several parts.

The rules mirror those for resistors, turned round: parallel capacitors add, series capacitors add as reciprocals. Charge and voltage then follow from $Q = CU$, part by part.`,
    `电路板上有很多成组连接的电容器，用来得到单个元件没有的电容值，或让几个元件分担一个高电压。

组合规律与电阻相仿但正好相反：并联电容相加，串联电容倒数相加。每个电容器的电荷量和电压再由 $Q = CU$ 逐个求出。`,
  ),
  knowledgePoints: [equivalentCapacitance, chargeInNetwork, energyInNetwork],
};

// Capacitors in DC circuits

/** RCCase is a circuit of a battery E, resistors in Ω and a capacitor in µF: "A" puts C across R2, "B" puts C in series with R3 across R2. */
interface RCCase {
  readonly net: "A" | "B";
  readonly E: number;
  readonly R1: number;
  readonly R2: number;
  readonly R3: number;
  readonly C: number;
}

const rcCases: readonly RCCase[] = [
  { net: "A", E: 12, R1: 4, R2: 8, R3: 0, C: 5 },
  { net: "B", E: 12, R1: 2, R2: 6, R3: 3, C: 10 },
  { net: "A", E: 9, R1: 3, R2: 6, R3: 0, C: 2 },
  { net: "B", E: 24, R1: 3, R2: 6, R3: 6, C: 4 },
  { net: "A", E: 6, R1: 4, R2: 2, R3: 0, C: 6 },
  { net: "B", E: 15, R1: 1, R2: 4, R3: 4, C: 3 },
  { net: "A", E: 20, R1: 5, R2: 15, R3: 0, C: 2 },
  { net: "B", E: 12, R1: 4, R2: 2, R3: 2, C: 8 },
  { net: "A", E: 24, R1: 6, R2: 2, R3: 0, C: 10 },
  { net: "B", E: 9, R1: 1, R2: 2, R3: 6, C: 6 },
  { net: "A", E: 15, R1: 10, R2: 5, R3: 0, C: 4 },
  { net: "B", E: 16, R1: 2, R2: 6, R3: 12, C: 2.5 },
];

const rcText = (c: RCCase): Text =>
  c.net === "A"
    ? t(
        `A battery of emf $${c.E}\\ \\mathrm{V}$ and negligible internal resistance, a switch S, $R_1 = ${c.R1}\\ \\Omega$, $R_2 = ${c.R2}\\ \\Omega$ and an uncharged capacitor $C = ${c.C}\\ \\mathrm{\\mu F}$ across $R_2$ are joined as in the figure.`,
        `电动势 $${c.E}\\ \\mathrm{V}$、内阻不计的电池，开关 S，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$，以及并联在 $R_2$ 两端、原来不带电的电容器 $C = ${c.C}\\ \\mathrm{\\mu F}$ 按图连接。`,
      )
    : t(
        `A battery of emf $${c.E}\\ \\mathrm{V}$ and negligible internal resistance, a switch S, $R_1 = ${c.R1}\\ \\Omega$, $R_2 = ${c.R2}\\ \\Omega$, and $R_3 = ${c.R3}\\ \\Omega$ in series with an uncharged capacitor $C = ${c.C}\\ \\mathrm{\\mu F}$, are joined as in the figure.`,
        `电动势 $${c.E}\\ \\mathrm{V}$、内阻不计的电池，开关 S，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$，以及 $R_3 = ${c.R3}\\ \\Omega$ 与原来不带电的电容器 $C = ${c.C}\\ \\mathrm{\\mu F}$ 串联的支路，按图连接。`,
      );

const rcFigure = (c: RCCase) => {
  const common: (CircuitPart | Capacitor)[] = [
    { kind: "cell", from: [0, 2], to: [0, 0], label: "E" },
    { kind: "resistor", from: [0, 0], to: [2, 0], label: "R₁" },
    { kind: "wire", from: [2, 0], to: [4, 0] },
    { kind: "resistor", from: [4, 0], to: [4, 2], label: "R₂", below: true },
    { kind: "wire", from: [4, 2], to: [2, 2] },
    { kind: "switch", from: [2, 2], to: [1, 2], label: "S", below: true },
    { kind: "wire", from: [1, 2], to: [0, 2] },
  ];
  const branch: (CircuitPart | Capacitor)[] =
    c.net === "A"
      ? [{ kind: "capacitor", from: [2, 0], to: [2, 2], label: "C", below: true }]
      : [
          { kind: "resistor", from: [2, 0], to: [2, 1], label: "R₃", below: true },
          { kind: "capacitor", from: [2, 1], to: [2, 2], label: "C", below: true },
        ];
  return fig(
    drawCircuit(
      [...common, ...branch],
      [
        [2, 0],
        [2, 2],
      ],
    ),
    c.net === "A"
      ? "A battery E, a switch S and R₁ in series with R₂, and a capacitor C joined across R₂."
      : "A battery E, a switch S and R₁ in series with R₂, and a branch of R₃ in series with a capacitor C joined across R₂.",
    c.net === "A"
      ? "电池 E、开关 S、R₁ 与 R₂ 串联，电容器 C 并联在 R₂ 两端。"
      : "电池 E、开关 S、R₁ 与 R₂ 串联，R₃ 与电容器 C 串联的支路并联在 R₂ 两端。",
  );
};

const rcSolve = (c: RCCase) => {
  const [E, R1, R2, R3] = [n(c.E), n(c.R1), n(c.R2), n(c.R3)];
  const I0 = c.net === "A" ? E.div(R1) : E.div(R1.add(R2.mul(R3).div(R2.add(R3))));
  const I = E.div(R1.add(R2));
  const Uc = I.mul(R2);
  return { I0, I, Uc, Q: Uc.mul(n(c.C)) };
};

const initialCurrent: KnowledgePointDef = {
  id: "current-just-after-the-switch-closes",
  title: t("The current just after the switch closes", "开关刚闭合时的电流"),
  explanation: t(
    `An uncharged capacitor has no voltage across it, $U = Q/C = 0$. So **the instant a switch closes**, it behaves like a plain wire: charge flows onto it freely, and anything joined straight across it is shorted out.

As it charges its voltage grows and the current into it falls. **Long after**, it is full: no current flows through its branch, and it behaves like a gap.

So for $R_1$ in series with $R_2$, and an uncharged capacitor across $R_2$: just after closing, $R_2$ is shorted and $I = E/R_1$; long after, $I = E/(R_1 + R_2)$.

> **Watch out.** "Just after closing" and "long after" are two different circuits: a wire in place of the capacitor first, a gap in its place at the end.`,
    `不带电的电容器两端没有电压，$U = Q/C = 0$。所以**开关闭合的瞬间**，它就像一根导线：电荷可以自由流上去，直接并联在它两端的元件被短路。

随着充电，它两端电压增大，流入的电流减小。**很长时间以后**它充满了：所在支路没有电流，它就像断路。

所以 $R_1$ 与 $R_2$ 串联、不带电的电容器并联在 $R_2$ 两端时：开关刚闭合，$R_2$ 被短路，$I = E/R_1$；很长时间后，$I = E/(R_1 + R_2)$。

> **注意。**"刚闭合"和"很长时间后"是两个不同的电路：先把电容器看成导线，最后看成断路。`,
  ),
  generate(rng) {
    const c = rng.cycle(rcCases);
    const { I0, I } = rcSolve(c);
    const R23 = n(c.R2)
      .mul(n(c.R3))
      .div(n(c.R2 + c.R3));
    return {
      ...quantityProblem({
        prompt: t(
          `${rcText(c).en} What current flows through the battery just after S is closed?`,
          `${rcText(c)["zh-CN"]}闭合 S 后的瞬间，通过电池的电流是多少？`,
        ),
        answer: I0,
        unit: "A",
        mistakes: [
          {
            value: I,
            why: t(
              "That is the current long after, with the capacitor full; just after closing it acts as a wire.",
              "这是很长时间后、电容器充满时的电流；刚闭合时电容器相当于导线。",
            ),
          },
          {
            value: Q.zero,
            why: t(
              "Current does flow at once: the uncharged capacitor takes charge freely.",
              "电流会立即流动：不带电的电容器可以自由地充入电荷。",
            ),
          },
        ],
        solution: withCheck(
          c.net === "A"
            ? t(
                `Just after closing, the uncharged capacitor acts as a wire and shorts out $R_2$, leaving only $R_1$.\n\n$I_0 = \\dfrac{E}{R_1} = \\dfrac{${c.E}}{${c.R1}} = ${qty(I0, "A")}$.`,
                `刚闭合时，不带电的电容器相当于导线，把 $R_2$ 短路，电路中只剩 $R_1$。\n\n$I_0 = \\dfrac{E}{R_1} = \\dfrac{${c.E}}{${c.R1}} = ${qty(I0, "A")}$。`,
              )
            : t(
                `Just after closing, the capacitor acts as a wire, so $R_3$ is in parallel with $R_2$: $\\dfrac{${c.R2} \\times ${c.R3}}{${c.R2} + ${c.R3}} = ${show(R23)}\\ \\Omega$.\n\n$I_0 = \\dfrac{E}{R_1 + ${show(R23)}} = \\dfrac{${c.E}}{${show(n(c.R1).add(R23))}} = ${qty(I0, "A")}$.`,
                `刚闭合时电容器相当于导线，$R_3$ 与 $R_2$ 并联：$\\dfrac{${c.R2} \\times ${c.R3}}{${c.R2} + ${c.R3}} = ${show(R23)}\\ \\Omega$。\n\n$I_0 = \\dfrac{E}{R_1 + ${show(R23)}} = \\dfrac{${c.E}}{${show(n(c.R1).add(R23))}} = ${qty(I0, "A")}$。`,
              ),
          t(
            `It is larger than the final current $\\dfrac{${c.E}}{${c.R1} + ${c.R2}} = ${show(I)}\\ \\mathrm{A}$, as it must be: the current falls as the capacitor fills. ✓`,
            `它大于最终电流 $\\dfrac{${c.E}}{${c.R1} + ${c.R2}} = ${show(I)}\\ \\mathrm{A}$，理应如此：电容器充电时电流逐渐减小。✓`,
          ),
        ),
      }),
      figure: rcFigure(c),
    };
  },
};

const finalVoltage: KnowledgePointDef = {
  id: "capacitor-voltage-in-the-steady-state",
  title: t("The capacitor's voltage in the steady state", "稳定后电容器两端的电压"),
  explanation: t(
    `Long after the switch closes the capacitor is full and **no current flows in its branch**. Take it out of the circuit, find the currents in what is left, and then read the capacitor's voltage as the voltage between the two points it joins.

A resistor in series with a full capacitor carries no current, so it has no voltage across it: the capacitor gets the whole voltage of the points its branch joins.

For $R_1$ and $R_2$ in series on $E$, with the capacitor across $R_2$: $I = E/(R_1 + R_2)$ and $U_C = IR_2$.

> **Watch out.** The capacitor does not take the whole emf unless nothing else in its loop has a voltage: here $R_1$ takes its share.`,
    `开关闭合很长时间后电容器充满，**它所在的支路中没有电流**。把它从电路中拿掉，求出其余部分的电流，再看它所连接的两点之间的电压，就是电容器两端的电压。

与充满的电容器串联的电阻中没有电流，两端没有电压：电容器两端的电压就等于它所在支路两端的电压。

$R_1$、$R_2$ 串联接在 $E$ 上，电容器并联在 $R_2$ 两端：$I = E/(R_1 + R_2)$，$U_C = IR_2$。

> **注意。** 除非回路中其他元件都没有电压，电容器两端电压并不等于电动势：这里 $R_1$ 分走了一部分。`,
  ),
  generate(rng) {
    const c = rng.cycle(rcCases);
    const { I, Uc } = rcSolve(c);
    return {
      ...quantityProblem({
        prompt: t(
          `${rcText(c).en} S is closed and left for a long time. What is the voltage across the capacitor then?`,
          `${rcText(c)["zh-CN"]}闭合 S 并经过足够长的时间。此时电容器两端的电压是多少？`,
        ),
        answer: Uc,
        unit: "V",
        mistakes: [
          { value: n(c.E), why: t("That is the whole emf; $R_1$ still has a voltage across it.", "这是整个电动势；$R_1$ 两端仍有电压。") },
          {
            value: I.mul(n(c.R1)),
            why: t(
              "That is the voltage across $R_1$; the capacitor is joined across $R_2$.",
              "这是 $R_1$ 两端的电压；电容器接在 $R_2$ 两端。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `In the steady state no current flows in the capacitor's branch${c.net === "B" ? ", so $R_3$ has no voltage across it" : ""}, and the current through $R_1$ and $R_2$ is $I = \\dfrac{${c.E}}{${c.R1} + ${c.R2}} = ${qty(I, "A")}$.\n\nThe capacitor has the voltage of $R_2$: $U_C = ${show(I)} \\times ${c.R2} = ${qty(Uc, "V")}$.`,
            `稳定后电容器所在支路没有电流${c.net === "B" ? "，所以 $R_3$ 两端没有电压" : ""}，通过 $R_1$、$R_2$ 的电流 $I = \\dfrac{${c.E}}{${c.R1} + ${c.R2}} = ${qty(I, "A")}$。\n\n电容器两端电压等于 $R_2$ 两端电压：$U_C = ${show(I)} \\times ${c.R2} = ${qty(Uc, "V")}$。`,
          ),
          t(
            `Round the loop: $${show(I.mul(n(c.R1)))} + ${show(Uc)} = ${c.E}\\ \\mathrm{V}$, the emf. ✓`,
            `沿回路：$${show(I.mul(n(c.R1)))} + ${show(Uc)} = ${c.E}\\ \\mathrm{V}$，等于电动势。✓`,
          ),
        ),
      }),
      figure: rcFigure(c),
    };
  },
};

const finalCharge: KnowledgePointDef = {
  id: "charge-stored-in-the-steady-state",
  title: t("The charge stored in the steady state", "稳定后电容器的电荷量"),
  explanation: t(
    `Once the voltage across a full capacitor is known, its charge is $Q = CU_C$, and its energy $\\tfrac12 CU_C^2$.

$U_C = 8\\ \\mathrm{V}$ on $5\\ \\mathrm{\\mu F}$: $Q = 40\\ \\mathrm{\\mu C}$.

If the switch is later opened, this charge flows back out through the resistors joined to the capacitor, and the current dies away in the same exponential way as it built up.

> **Watch out.** Use the capacitor's own voltage in the steady state, not the emf of the battery.`,
    `求出充满后电容器两端的电压，它的电荷量就是 $Q = CU_C$，能量为 $\\tfrac12 CU_C^2$。

$5\\ \\mathrm{\\mu F}$ 的电容器两端 $U_C = 8\\ \\mathrm{V}$：$Q = 40\\ \\mathrm{\\mu C}$。

如果之后断开开关，这些电荷会通过与电容器相连的电阻放出，电流像充电时一样按指数规律逐渐减小。

> **注意。** 要用稳定时电容器自己两端的电压，而不是电池的电动势。`,
  ),
  generate(rng) {
    const c = rng.cycle(rcCases);
    const { I, Uc, Q: q } = rcSolve(c);
    return {
      ...quantityProblem({
        prompt: t(
          `${rcText(c).en} S is closed and left for a long time. What charge is then stored on the capacitor?`,
          `${rcText(c)["zh-CN"]}闭合 S 并经过足够长的时间。此时电容器的电荷量是多少？`,
        ),
        answer: q,
        unit: "µC",
        mistakes: [
          {
            value: n(c.E).mul(n(c.C)),
            why: t(
              "That charges it to the whole emf; its voltage is only that of $R_2$.",
              "这是按整个电动势充电；它两端只有 $R_2$ 的电压。",
            ),
          },
          { value: q.div(n(2)), why: t("$Q = CU$ has no ½; the ½ belongs to the energy.", "$Q = CU$ 中没有 ½；½ 属于能量公式。") },
        ],
        solution: withCheck(
          t(
            `In the steady state the capacitor's branch carries no current, so $I = \\dfrac{${c.E}}{${c.R1} + ${c.R2}} = ${qty(I, "A")}$ and $U_C = IR_2 = ${qty(Uc, "V")}$.\n\n$Q = CU_C = ${c.C} \\times ${show(Uc)} = ${qty(q, "µC")}$.`,
            `稳定后电容器所在支路无电流，$I = \\dfrac{${c.E}}{${c.R1} + ${c.R2}} = ${qty(I, "A")}$，$U_C = IR_2 = ${qty(Uc, "V")}$。\n\n$Q = CU_C = ${c.C} \\times ${show(Uc)} = ${qty(q, "µC")}$。`,
          ),
          t(
            `$Q/C = ${show(q)} / ${c.C} = ${show(Uc)}\\ \\mathrm{V}$, less than the emf of $${c.E}\\ \\mathrm{V}$. ✓`,
            `$Q/C = ${show(q)} / ${c.C} = ${show(Uc)}\\ \\mathrm{V}$，小于电动势 $${c.E}\\ \\mathrm{V}$。✓`,
          ),
        ),
      }),
      figure: rcFigure(c),
    };
  },
};

/** capacitorsInDCCircuits is the topic of capacitors with resistors in circuits of steady current. */
export const capacitorsInDCCircuits: TopicDef = {
  id: "capacitors-in-dc-circuits",
  title: t("Capacitors in DC Circuits", "直流电路中的电容器"),
  summary: t(
    "Treat an uncharged capacitor as a wire just after a switch closes and a full one as a gap long after, to find currents, its voltage and its charge.",
    "开关刚闭合时把不带电的电容器看成导线，很长时间后把充满的电容器看成断路，求电流、电容器的电压和电荷量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rc-circuits", "combinations-of-resistors"],
  encompasses: [],
  intro: t(
    `Put a capacitor among the resistors of a circuit and the circuit changes with time. At the moment a switch closes the empty capacitor takes charge freely, as if it were a wire; as it fills, the current into it dies away, until long after it carries none at all.

So two pictures answer most questions: the circuit with the capacitor replaced by a wire, just after closing, and with it removed, in the steady state.`,
    `在电阻电路中接入电容器，电路就会随时间变化。开关闭合的瞬间，空的电容器可以自由充电，像一根导线；随着充电，流入它的电流逐渐减小，很长时间后完全没有电流。

所以大多数问题用两个图景就能解决：刚闭合时把电容器换成导线，稳定后把它拿掉。`,
  ),
  knowledgePoints: [initialCurrent, finalVoltage, finalCharge],
};

// Kirchhoff's rules

/** JunctionCase lists the currents in A flowing into and out of a junction, and which way the last wire carries its current. */
interface JunctionCase {
  readonly ins: readonly number[];
  readonly outs: readonly number[];
}

const junctionCases: readonly JunctionCase[] = [
  { ins: [3, 2], outs: [1.5] },
  { ins: [0.4], outs: [1.2, 0.5] },
  { ins: [5], outs: [2, 1.5] },
  { ins: [0.8, 0.6], outs: [0.3] },
  { ins: [2.5], outs: [0.5, 4] },
  { ins: [1.2, 0.3], outs: [0.9] },
  { ins: [6, 1], outs: [2.5] },
  { ins: [0.25], outs: [0.75, 0.5] },
  { ins: [4], outs: [1.5, 1.5] },
  { ins: [0.9, 1.1], outs: [0.6] },
  { ins: [1.5], outs: [0.2, 2.3] },
  { ins: [3.5, 0.5], outs: [2.4] },
];

const amps = (xs: readonly number[]) => xs.map((x) => `$${x}\\ \\mathrm{A}$`);
const andJoin = (xs: readonly string[], word: string) =>
  xs.length === 1 ? xs[0]! : `${xs.slice(0, -1).join(", ")} ${word} ${xs[xs.length - 1]}`;

const junctionRule: KnowledgePointDef = {
  id: "junction-rule",
  title: t("The junction rule", "节点电流定律"),
  explanation: t(
    `Charge is conserved and does not pile up in a wire, so at every junction of a circuit
$$\\sum I_{\\text{in}} = \\sum I_{\\text{out}} .$$
This is **Kirchhoff's junction rule**. If $3\\ \\mathrm{A}$ and $2\\ \\mathrm{A}$ flow in and $1.5\\ \\mathrm{A}$ flows out along one wire, the last wire must carry $3.5\\ \\mathrm{A}$ **out**.

If you do not know which way a current flows, guess a direction and use the rule: a negative answer means it flows the other way.

> **Watch out.** Do not add all the currents together: currents flowing in and currents flowing out sit on opposite sides of the rule.`,
    `电荷守恒，也不会在导线中堆积，所以在电路的每个节点处
$$\\sum I_{\\text{入}} = \\sum I_{\\text{出}} $$
这就是**基尔霍夫节点电流定律**。如果流入 $3\\ \\mathrm{A}$ 和 $2\\ \\mathrm{A}$，一根导线流出 $1.5\\ \\mathrm{A}$，那么最后一根导线必定**流出** $3.5\\ \\mathrm{A}$。

不知道某个电流的方向时，可以先假设一个方向再用这个定律：得到负值就说明电流实际沿相反方向。

> **注意。** 不要把所有电流加在一起：流入的和流出的电流分别在等式两边。`,
  ),
  generate(rng) {
    const c = rng.cycle(junctionCases);
    const sin = c.ins.reduce((s, x) => s.add(n(x)), Q.zero);
    const sout = c.outs.reduce((s, x) => s.add(n(x)), Q.zero);
    const rest = sin.sub(sout);
    const outward = rest.sign() > 0;
    const I = rest.abs();
    const total = sin.add(sout);
    const dir = outward ? t("out of", "流出") : t("into", "流入");
    return quantityProblem({
      prompt: t(
        `Four wires meet at a junction. Currents of ${andJoin(amps(c.ins), "and")} flow into it along ${c.ins.length === 1 ? "one wire" : "two wires"}, and ${andJoin(amps(c.outs), "and")} flow${c.outs.length === 1 ? "s" : ""} out along ${c.outs.length === 1 ? "another" : "two others"}. The fourth wire carries a current ${dir.en} the junction. How large is it?`,
        `四根导线连在一个节点上。${c.ins.length === 1 ? "一根" : "两根"}导线分别流入 ${amps(c.ins).join("、")}，${c.outs.length === 1 ? "另一根" : "另两根"}导线分别流出 ${amps(c.outs).join("、")}。第四根导线中的电流${dir["zh-CN"]}节点。它有多大？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        {
          value: total,
          why: t(
            "That adds every current; the currents in must equal the currents out.",
            "这是把所有电流相加；流入的电流应等于流出的电流。",
          ),
        },
        ...(outward
          ? [
              {
                value: sin,
                why: t(
                  "That is only the current flowing in; some of it already leaves along the other wires.",
                  "这只是流入的电流；其中一部分已经从其他导线流出。",
                ),
              },
            ]
          : [
              {
                value: sout,
                why: t(
                  "That is only the current flowing out; part of it is already supplied by the other wire.",
                  "这只是流出的电流；其中一部分已经由另一根导线提供。",
                ),
              },
            ]),
      ],
      solution: withCheck(
        t(
          `In: $${c.ins.join(" + ")} = ${show(sin)}\\ \\mathrm{A}$. Out along the known wires: $${c.outs.join(" + ")} = ${show(sout)}\\ \\mathrm{A}$.\n\nThe fourth wire must make up the difference, ${outward ? "carrying the extra current out" : "bringing in the missing current"}: $${qty(I, "A")}$.`,
          `流入：$${c.ins.join(" + ")} = ${show(sin)}\\ \\mathrm{A}$。已知导线流出：$${c.outs.join(" + ")} = ${show(sout)}\\ \\mathrm{A}$。\n\n第四根导线补足差额，${outward ? "把多余的电流带出" : "把不足的电流带入"}：$${qty(I, "A")}$。`,
        ),
        outward
          ? t(
              `Out in total: $${show(sout)} + ${show(I)} = ${show(sin)}\\ \\mathrm{A}$, equal to the current in. ✓`,
              `流出合计：$${show(sout)} + ${show(I)} = ${show(sin)}\\ \\mathrm{A}$，等于流入的电流。✓`,
            )
          : t(
              `In in total: $${show(sin)} + ${show(I)} = ${show(sout)}\\ \\mathrm{A}$, equal to the current out. ✓`,
              `流入合计：$${show(sin)} + ${show(I)} = ${show(sout)}\\ \\mathrm{A}$，等于流出的电流。✓`,
            ),
      ),
    });
  },
};

/** LoopCase is one loop of two cells and two resistors; `aid` says whether both cells push the same way round. */
interface LoopCase {
  readonly E1: number;
  readonly E2: number;
  readonly R1: number;
  readonly R2: number;
  readonly aid: boolean;
}

const loopCases: readonly LoopCase[] = [
  { E1: 12, E2: 6, R1: 4, R2: 2, aid: true },
  { E1: 12, E2: 6, R1: 4, R2: 2, aid: false },
  { E1: 9, E2: 3, R1: 2, R2: 4, aid: false },
  { E1: 9, E2: 3, R1: 2, R2: 4, aid: true },
  { E1: 6, E2: 4.5, R1: 3, R2: 4, aid: true },
  { E1: 24, E2: 12, R1: 3, R2: 3, aid: false },
  { E1: 1.5, E2: 1.5, R1: 1, R2: 2, aid: true },
  { E1: 10, E2: 4, R1: 1, R2: 2, aid: false },
  { E1: 8, E2: 4, R1: 2, R2: 2, aid: true },
  { E1: 20, E2: 5, R1: 4, R2: 1, aid: false },
  { E1: 3, E2: 9, R1: 1, R2: 2, aid: false },
  { E1: 12, E2: 4, R1: 3, R2: 5, aid: true },
];

const loopFigure = (c: LoopCase) =>
  fig(
    circuit({
      parts: [
        { kind: "cell", from: [0, 2], to: [0, 0], label: "E₁" },
        { kind: "resistor", from: [0, 0], to: [3, 0], label: "R₁" },
        c.aid
          ? { kind: "cell", from: [3, 0], to: [3, 2], label: "E₂", below: true }
          : { kind: "cell", from: [3, 2], to: [3, 0], label: "E₂", below: true },
        { kind: "resistor", from: [3, 2], to: [0, 2], label: "R₂", below: true },
      ],
    }),
    c.aid
      ? "A single loop: cell E₁ on the left with its positive terminal at the top, R₁ along the top, cell E₂ on the right with its positive terminal at the bottom, and R₂ along the bottom. Both cells push current clockwise."
      : "A single loop: cell E₁ on the left with its positive terminal at the top, R₁ along the top, cell E₂ on the right with its positive terminal at the top, and R₂ along the bottom. The cells push current in opposite directions round the loop.",
    c.aid
      ? "单回路：左边电池 E₁ 正极在上，上边 R₁，右边电池 E₂ 正极在下，下边 R₂。两个电池都推动电流沿顺时针方向流动。"
      : "单回路：左边电池 E₁ 正极在上，上边 R₁，右边电池 E₂ 正极在上，下边 R₂。两个电池推动电流的方向相反。",
  );

const singleLoop: KnowledgePointDef = {
  id: "loop-rule-in-a-single-loop",
  title: t("The loop rule in a single loop", "单回路中的回路电压定律"),
  explanation: t(
    `Potential is like height: go all the way round a loop and you return to where you started, so the changes of potential round any closed loop add to zero:
$$\\sum \\Delta V = 0 .$$
This is **Kirchhoff's loop rule**. Going round in the direction of the current, a cell crossed from $-$ to $+$ raises the potential by $E$, one crossed from $+$ to $-$ lowers it by $E$, and each resistor lowers it by $IR$.

So in a single loop, cells pushing the **same way** add and cells pushing **against** each other subtract:
$$I = \\frac{E_1 \\pm E_2}{R_1 + R_2}.$$
$12\\ \\mathrm{V}$ against $6\\ \\mathrm{V}$ through $6\\ \\Omega$: $I = 6 / 6 = 1\\ \\mathrm{A}$, in the direction the larger cell pushes.

> **Watch out.** Look at which way each cell faces before adding its emf: the long plate is the positive terminal.`,
    `电势像高度：沿回路绕一圈回到出发点，所以沿任何闭合回路电势变化之和为零：
$$\\sum \\Delta V = 0 $$
这就是**基尔霍夫回路电压定律**。沿电流方向绕行，从电池的 $-$ 极到 $+$ 极，电势升高 $E$；从 $+$ 极到 $-$ 极，电势降低 $E$；经过每个电阻，电势降低 $IR$。

所以在单回路中，推动方向**相同**的电池电动势相加，方向**相反**的相减：
$$I = \\frac{E_1 \\pm E_2}{R_1 + R_2}$$
$12\\ \\mathrm{V}$ 与 $6\\ \\mathrm{V}$ 反向串联、总电阻 $6\\ \\Omega$：$I = 6 / 6 = 1\\ \\mathrm{A}$，沿较大电池推动的方向。

> **注意。** 先看清每个电池的朝向再加减电动势：长的极板是正极。`,
  ),
  generate(rng) {
    const c = rng.cycle(loopCases);
    const R = n(c.R1 + c.R2);
    const net = c.aid ? n(c.E1).add(n(c.E2)) : n(c.E1).sub(n(c.E2)).abs();
    const other = c.aid ? n(c.E1).sub(n(c.E2)).abs() : n(c.E1).add(n(c.E2));
    const I = net.div(R);
    const bigger = c.E1 >= c.E2 ? "E_1" : "E_2";
    return {
      ...quantityProblem({
        prompt: t(
          `In the loop in the figure, $E_1 = ${c.E1}\\ \\mathrm{V}$, $E_2 = ${c.E2}\\ \\mathrm{V}$, $R_1 = ${c.R1}\\ \\Omega$ and $R_2 = ${c.R2}\\ \\Omega$; the cells have negligible internal resistance. What current flows in the loop?`,
          `图示回路中，$E_1 = ${c.E1}\\ \\mathrm{V}$，$E_2 = ${c.E2}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$，电池内阻不计。回路中的电流是多少？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          {
            value: other.div(R),
            why: c.aid
              ? t("The two cells push the same way round the loop, so their emfs add.", "两个电池推动电流的方向相同，电动势应相加。")
              : t("The two cells push against each other, so their emfs subtract.", "两个电池推动电流的方向相反，电动势应相减。"),
          },
          {
            value: n(c.E1).div(R),
            why: t("That leaves out $E_2$; every cell in the loop counts.", "这是漏掉了 $E_2$；回路中的每个电池都要算上。"),
          },
        ],
        solution: withCheck(
          c.aid
            ? t(
                `Both cells push the current clockwise, so their emfs add: $${c.E1} + ${c.E2} = ${show(net)}\\ \\mathrm{V}$.\n\nThe loop rule: $${show(net)} - I(${c.R1} + ${c.R2}) = 0$, so $I = ${qty(I, "A")}$.`,
                `两个电池都推动电流沿顺时针方向，电动势相加：$${c.E1} + ${c.E2} = ${show(net)}\\ \\mathrm{V}$。\n\n回路电压定律：$${show(net)} - I(${c.R1} + ${c.R2}) = 0$，所以 $I = ${qty(I, "A")}$。`,
              )
            : t(
                `The cells push in opposite directions, so the net emf is $|${c.E1} - ${c.E2}| = ${show(net)}\\ \\mathrm{V}$, and the current flows the way $${bigger}$ pushes.\n\nThe loop rule: $${show(net)} - I(${c.R1} + ${c.R2}) = 0$, so $I = ${qty(I, "A")}$.`,
                `两个电池推动方向相反，净电动势为 $|${c.E1} - ${c.E2}| = ${show(net)}\\ \\mathrm{V}$，电流沿 $${bigger}$ 推动的方向流动。\n\n回路电压定律：$${show(net)} - I(${c.R1} + ${c.R2}) = 0$，所以 $I = ${qty(I, "A")}$。`,
              ),
          t(
            `The resistors take $${show(I.mul(n(c.R1)))} + ${show(I.mul(n(c.R2)))} = ${show(net)}\\ \\mathrm{V}$, the net emf. ✓`,
            `两个电阻上的电压之和 $${show(I.mul(n(c.R1)))} + ${show(I.mul(n(c.R2)))} = ${show(net)}\\ \\mathrm{V}$，等于净电动势。✓`,
          ),
        ),
      }),
      figure: loopFigure(c),
    };
  },
};

/** TwoLoopCase is a circuit of three branches between two junctions: E1 with R1, R3 alone, and E2 with R2; `up` says E2 faces the same way as E1. */
interface TwoLoopCase {
  readonly E1: number;
  readonly E2: number;
  readonly R1: number;
  readonly R2: number;
  readonly R3: number;
  readonly up: boolean;
  readonly ask: "R3" | "R1";
}

const twoLoopCases: readonly TwoLoopCase[] = [
  { E1: 18, E2: 3, R1: 6, R2: 3, R3: 6, up: true, ask: "R3" },
  { E1: 12, E2: 9, R1: 6, R2: 6, R3: 4, up: true, ask: "R1" },
  { E1: 24, E2: 12, R1: 3, R2: 6, R3: 6, up: true, ask: "R3" },
  { E1: 18, E2: 6, R1: 2, R2: 4, R3: 2, up: false, ask: "R1" },
  { E1: 18, E2: 3, R1: 3, R2: 3, R3: 2, up: true, ask: "R3" },
  { E1: 9, E2: 12, R1: 1, R2: 4, R3: 4, up: true, ask: "R1" },
  { E1: 15, E2: 6, R1: 4, R2: 6, R3: 2, up: false, ask: "R3" },
  { E1: 15, E2: 12, R1: 4, R2: 2, R3: 3, up: true, ask: "R1" },
  { E1: 15, E2: 3, R1: 1, R2: 2, R3: 3, up: true, ask: "R3" },
  { E1: 18, E2: 6, R1: 3, R2: 6, R3: 3, up: false, ask: "R1" },
  { E1: 24, E2: 9, R1: 4, R2: 1, R3: 4, up: true, ask: "R3" },
  { E1: 24, E2: 12, R1: 4, R2: 6, R3: 4, up: false, ask: "R1" },
];

const twoLoopFigure = (c: TwoLoopCase) =>
  fig(
    circuit({
      parts: [
        { kind: "cell", from: [0, 2], to: [0, 1], label: "E₁" },
        { kind: "resistor", from: [0, 1], to: [0, 0], label: "R₁" },
        { kind: "wire", from: [0, 0], to: [4, 0] },
        { kind: "resistor", from: [2, 0], to: [2, 2], label: "R₃", below: true },
        c.up
          ? { kind: "cell", from: [4, 2], to: [4, 1], label: "E₂", below: true }
          : { kind: "cell", from: [4, 1], to: [4, 2], label: "E₂", below: true },
        { kind: "resistor", from: [4, 1], to: [4, 0], label: "R₂", below: true },
        { kind: "wire", from: [4, 2], to: [0, 2] },
      ],
      dots: [
        [2, 0],
        [2, 2],
      ],
    }),
    `Three branches join a top junction to a bottom junction: on the left cell E₁ (positive terminal up) and R₁, in the middle R₃, on the right cell E₂ (positive terminal ${c.up ? "up" : "down"}) and R₂.`,
    `三条支路连接上、下两个节点：左边是电池 E₁（正极朝上）和 R₁，中间是 R₃，右边是电池 E₂（正极朝${c.up ? "上" : "下"}）和 R₂。`,
  );

const twoLoopSolve = (c: TwoLoopCase) => {
  const [E1, R1, R2, R3] = [n(c.E1), n(c.R1), n(c.R2), n(c.R3)];
  const E2 = c.up ? n(c.E2) : n(-c.E2);
  const one = n(1);
  const V = E1.div(R1)
    .add(E2.div(R2))
    .div(one.div(R1).add(one.div(R2)).add(one.div(R3)));
  return { V, I1: E1.sub(V).div(R1), I2: E2.sub(V).div(R2), I3: V.div(R3), E2 };
};

const twoLoop: KnowledgePointDef = {
  id: "two-loop-circuit",
  title: t("A circuit of two loops", "两个回路的电路"),
  explanation: t(
    `When cells sit in different branches, the circuit cannot be reduced to series and parallel. Use both of Kirchhoff's rules:
1. Mark a current in each branch, $I_1$, $I_2$, $I_3$, with a guessed direction.
2. **Junction rule** at one junction, for example $I_1 + I_2 = I_3$.
3. **Loop rule** round two different loops.
4. Solve. A negative current simply flows against its arrow.

With three branches between two junctions, a quick way is to call the potential of the top junction $V$ (the bottom one $0$). The loop rule along each branch gives its current: $I_1 = (E_1 - V)/R_1$ up the first, $I_2 = (E_2 - V)/R_2$ up the second, $I_3 = V/R_3$ down the middle. Then the junction rule $I_1 + I_2 = I_3$ fixes $V$.

> **Watch out.** A cell can be **charged** by the others: if the current through it comes out negative, it is flowing in at its positive terminal.`,
    `当电池分布在不同支路中时，电路不能化简为串联和并联。要同时用基尔霍夫的两个定律：
1. 在每条支路上标出电流 $I_1$、$I_2$、$I_3$，假设一个方向。
2. 在一个节点用**节点电流定律**，例如 $I_1 + I_2 = I_3$。
3. 沿两个不同的回路用**回路电压定律**。
4. 解方程。得到负的电流，只说明它与所标方向相反。

三条支路连接两个节点时，有一个简便方法：设上节点电势为 $V$（下节点为 $0$）。沿每条支路用回路电压定律求出其电流：第一条支路向上 $I_1 = (E_1 - V)/R_1$，第二条向上 $I_2 = (E_2 - V)/R_2$，中间向下 $I_3 = V/R_3$。再由节点电流定律 $I_1 + I_2 = I_3$ 求出 $V$。

> **注意。** 电池可能被其他电池**充电**：如果通过它的电流算出来是负的，说明电流从它的正极流入。`,
  ),
  generate(rng) {
    const c = rng.cycle(twoLoopCases);
    const { V, I1, I2, I3, E2 } = twoLoopSolve(c);
    const ans = c.ask === "R3" ? I3.abs() : I1.abs();
    const E2s = show(E2);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit in the figure, $E_1 = ${c.E1}\\ \\mathrm{V}$, $E_2 = ${c.E2}\\ \\mathrm{V}$, $R_1 = ${c.R1}\\ \\Omega$, $R_2 = ${c.R2}\\ \\Omega$ and $R_3 = ${c.R3}\\ \\Omega$; the cells have negligible internal resistance. What is the size of the current through ${c.ask === "R3" ? "$R_3$" : "$R_1$ (and $E_1$)"}?`,
          `图示电路中，$E_1 = ${c.E1}\\ \\mathrm{V}$，$E_2 = ${c.E2}\\ \\mathrm{V}$，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$，$R_3 = ${c.R3}\\ \\Omega$，电池内阻不计。通过${c.ask === "R3" ? " $R_3$ " : " $R_1$（及 $E_1$）"}的电流有多大？`,
        ),
        answer: ans,
        unit: "A",
        mistakes: [
          ...(c.ask === "R3"
            ? [
                {
                  value: n(c.E1).div(n(c.R1 + c.R3)),
                  why: t(
                    "That ignores the right-hand branch; $E_2$ and $R_2$ change the current too.",
                    "这是忽略了右边的支路；$E_2$ 和 $R_2$ 也会影响电流。",
                  ),
                },
              ]
            : [
                {
                  value: n(c.E1).div(n(c.R1)),
                  why: t(
                    "That puts the whole of $E_1$ across $R_1$; the top junction is not at the bottom's potential.",
                    "这是把 $E_1$ 全部加在 $R_1$ 上；上节点的电势并不等于下节点的电势。",
                  ),
                },
              ]),
          ...(c.ask === "R3"
            ? [
                {
                  value: I1.abs(),
                  why: t(
                    "That is the current through $E_1$; the middle branch carries the sum of the two cells' currents.",
                    "这是通过 $E_1$ 的电流；中间支路中是两个电池支路电流之和。",
                  ),
                },
              ]
            : [{ value: I3.abs(), why: t("That is the current through $R_3$, the middle branch.", "这是通过中间支路 $R_3$ 的电流。") }]),
        ],
        solution: withCheck(
          t(
            `Let the top junction be at potential $V$, the bottom at $0$, and take currents up the outer branches and down the middle:\n$I_1 = \\dfrac{${c.E1} - V}{${c.R1}}$, $I_2 = \\dfrac{${E2s} - V}{${c.R2}}$, $I_3 = \\dfrac{V}{${c.R3}}$.\n\nThe junction rule $I_1 + I_2 = I_3$ gives $V = ${qty(V, "V")}$. So $I_1 = ${qty(I1, "A")}$, $I_2 = ${qty(I2, "A")}$, $I_3 = ${qty(I3, "A")}$.\n\nThe current through ${c.ask === "R3" ? "$R_3$" : "$R_1$"} is $${qty(ans, "A")}$.`,
            `设上节点电势为 $V$，下节点为 $0$，外侧两条支路的电流取向上，中间取向下：\n$I_1 = \\dfrac{${c.E1} - V}{${c.R1}}$，$I_2 = \\dfrac{${E2s} - V}{${c.R2}}$，$I_3 = \\dfrac{V}{${c.R3}}$。\n\n由节点电流定律 $I_1 + I_2 = I_3$ 得 $V = ${qty(V, "V")}$。所以 $I_1 = ${qty(I1, "A")}$，$I_2 = ${qty(I2, "A")}$，$I_3 = ${qty(I3, "A")}$。\n\n通过${c.ask === "R3" ? " $R_3$ " : " $R_1$ "}的电流为 $${qty(ans, "A")}$。`,
          ),
          t(
            `Junction: $${show(I1)} + (${show(I2)}) = ${show(I3)}$. Left loop: $${c.E1} - ${show(I1)} \\times ${c.R1} - ${show(I3)} \\times ${c.R3} = ${show(
              n(c.E1)
                .sub(I1.mul(n(c.R1)))
                .sub(I3.mul(n(c.R3))),
            )}$. ✓`,
            `节点：$${show(I1)} + (${show(I2)}) = ${show(I3)}$。左回路：$${c.E1} - ${show(I1)} \\times ${c.R1} - ${show(I3)} \\times ${c.R3} = ${show(
              n(c.E1)
                .sub(I1.mul(n(c.R1)))
                .sub(I3.mul(n(c.R3))),
            )}$。✓`,
          ),
        ),
      }),
      figure: twoLoopFigure(c),
    };
  },
};

/** kirchhoffsRules is the topic of the junction and loop rules. */
export const kirchhoffsRules: TopicDef = {
  id: "kirchhoffs-rules",
  title: t("Kirchhoff's Rules", "基尔霍夫定律"),
  summary: t(
    "Use the junction rule, the loop rule round a single loop with two cells, and both rules together in a circuit of two loops.",
    "运用节点电流定律、含两个电池的单回路中的回路电压定律，以及在两个回路的电路中同时运用两个定律。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["combinations-of-resistors", "emf-and-internal-resistance"],
  encompasses: [],
  intro: t(
    `Series and parallel rules handle most circuits, but not one with cells in different branches. For those, two rules are enough, both old friends in disguise.

The **junction rule** says charge is conserved: what flows into a junction flows out. The **loop rule** says energy is conserved: round any closed loop the rises and falls of potential cancel. With them every circuit of cells and resistors can be solved.`,
    `串、并联规律能解决大多数电路，却解决不了电池分布在不同支路中的电路。对这类电路，两个定律就够了，它们其实是老朋友换了个样子。

**节点电流定律**说的是电荷守恒：流入节点的电流等于流出的。**回路电压定律**说的是能量守恒：沿任何闭合回路，电势的升高与降低相互抵消。有了它们，任何由电池和电阻组成的电路都能求解。`,
  ),
  knowledgePoints: [junctionRule, singleLoop, twoLoop],
};

// Brightness of bulbs

type BulbNet = "N1" | "N2" | "N3" | "N4";
type Bulb = "A" | "B" | "C" | "D";

/** bulbCurrents gives each identical bulb's current in units of E/R, on an ideal battery. */
const bulbCurrents: Record<BulbNet, Partial<Record<Bulb, Q>>> = {
  N1: { A: n("2/3"), B: n("1/3"), C: n("1/3") },
  N2: { A: n(1), B: n("1/2"), C: n("1/2") },
  N3: { A: n("3/5"), B: n("2/5"), C: n("1/5"), D: n("1/5") },
  N4: { A: n(1), B: n(1), C: n(1) },
};

/** bulbTotal is the current from the battery in units of E/R. */
const bulbTotal: Record<BulbNet, Q> = { N1: n("2/3"), N2: n("3/2"), N3: n("3/5"), N4: n(3) };

const bulbNetText: Record<BulbNet, Text> = {
  N1: t("bulb A in series with bulbs B and C, which are in parallel with each other", "灯泡 A 与相互并联的灯泡 B、C 串联"),
  N2: t("bulb A in parallel with bulbs B and C, which are in series with each other", "灯泡 A 与相互串联的灯泡 B、C 并联"),
  N3: t(
    "bulb A in series with a parallel pair of branches: bulb B alone, and bulbs C and D in series",
    "灯泡 A 与两条并联支路串联：一条只有灯泡 B，另一条是串联的灯泡 C、D",
  ),
  N4: t("bulbs A, B and C all in parallel", "灯泡 A、B、C 全部并联"),
};

const bulbFigure = (net: BulbNet) => {
  const cell: CircuitPart = { kind: "cell", from: [0, 2], to: [0, 0], label: "E" };
  const bottom: CircuitPart = { kind: "wire", from: [3.5, 2], to: [0, 2] };
  let parts: CircuitPart[];
  let dots: Point[] = [];
  switch (net) {
    case "N1":
      parts = [
        { kind: "lamp", from: [0, 0], to: [1.5, 0], label: "A" },
        { kind: "lamp", from: [1.5, 0], to: [1.5, 2], label: "B", below: true },
        { kind: "wire", from: [1.5, 0], to: [3.5, 0] },
        { kind: "lamp", from: [3.5, 0], to: [3.5, 2], label: "C", below: true },
      ];
      dots = [
        [1.5, 0],
        [1.5, 2],
      ];
      break;
    case "N2":
      parts = [
        { kind: "wire", from: [0, 0], to: [1.5, 0] },
        { kind: "lamp", from: [1.5, 0], to: [1.5, 2], label: "A", below: true },
        { kind: "lamp", from: [1.5, 0], to: [3.5, 0], label: "B" },
        { kind: "lamp", from: [3.5, 0], to: [3.5, 2], label: "C", below: true },
      ];
      dots = [
        [1.5, 0],
        [1.5, 2],
      ];
      break;
    case "N3":
      parts = [
        { kind: "lamp", from: [0, 0], to: [1.5, 0], label: "A" },
        { kind: "lamp", from: [1.5, 0], to: [1.5, 2], label: "B", below: true },
        { kind: "lamp", from: [1.5, 0], to: [3.5, 0], label: "C" },
        { kind: "lamp", from: [3.5, 0], to: [3.5, 2], label: "D", below: true },
      ];
      dots = [
        [1.5, 0],
        [1.5, 2],
      ];
      break;
    default:
      parts = [
        { kind: "wire", from: [0, 0], to: [3.5, 0] },
        { kind: "lamp", from: [1.5, 0], to: [1.5, 2], label: "A", below: true },
        { kind: "lamp", from: [2.5, 0], to: [2.5, 2], label: "B", below: true },
        { kind: "lamp", from: [3.5, 0], to: [3.5, 2], label: "C", below: true },
      ];
      dots = [
        [1.5, 0],
        [2.5, 0],
        [1.5, 2],
        [2.5, 2],
      ];
  }
  const words = bulbNetText[net];
  return fig(circuit({ parts: [cell, ...parts, bottom], dots }), `A battery E with ${words.en}.`, `电池 E 连接${words["zh-CN"]}。`);
};

type Compare = "brighter" | "dimmer" | "same";
const compareCategories: Record<Compare, Category> = {
  brighter: {
    name: t("brighter", "更亮"),
    not: t("Compare the currents: identical bulbs are brighter the more current they carry.", "比较电流：相同的灯泡，电流越大越亮。"),
  },
  dimmer: {
    name: t("dimmer", "更暗"),
    not: t("Compare the currents: identical bulbs are brighter the more current they carry.", "比较电流：相同的灯泡，电流越大越亮。"),
  },
  same: {
    name: t("equally bright", "一样亮"),
    not: t("Equal brightness needs equal currents; check how the current divides.", "一样亮需要电流相等；看清电流怎样分配。"),
  },
};

/** CompareCase asks how bright bulb `y` is compared with bulb `x` in a network. */
interface CompareCase {
  readonly net: BulbNet;
  readonly y: Bulb;
  readonly x: Bulb;
}

const compareCases: readonly CompareCase[] = [
  { net: "N1", y: "B", x: "A" },
  { net: "N2", y: "A", x: "B" },
  { net: "N3", y: "D", x: "C" },
  { net: "N3", y: "C", x: "B" },
  { net: "N1", y: "A", x: "C" },
  { net: "N2", y: "C", x: "B" },
  { net: "N2", y: "B", x: "A" },
  { net: "N3", y: "B", x: "D" },
  { net: "N4", y: "A", x: "C" },
  { net: "N3", y: "A", x: "B" },
  { net: "N1", y: "B", x: "C" },
  { net: "N3", y: "D", x: "A" },
];

const compareKind = (c: CompareCase): Compare => {
  const [iy, ix] = [bulbCurrents[c.net][c.y]!, bulbCurrents[c.net][c.x]!];
  const s = iy.cmp(ix);
  return s > 0 ? "brighter" : s < 0 ? "dimmer" : "same";
};

const comparingBulbs: KnowledgePointDef = {
  id: "comparing-the-brightness-of-bulbs",
  title: t("Comparing the brightness of bulbs", "比较灯泡的亮度"),
  explanation: t(
    `Identical bulbs have the same resistance $R$, and a bulb's brightness follows its power $P = I^2R$. So **the bulb with more current is brighter**, and bulbs with equal currents are equally bright.

To compare them, follow the current from the battery:
- all of it passes through a bulb in series with the battery;
- at a junction it divides, **more** going through the branch of **less** resistance; two equal branches share it equally;
- bulbs in series with each other carry the same current.

In bulb A followed by B and C in parallel, A carries the whole current and B and C half of it each: A is brightest, and B and C are equally bright.

> **Watch out.** Being "first" from the battery does not make a bulb brighter: bulbs in series are equally bright wherever they sit.`,
    `相同的灯泡电阻 $R$ 相同，灯泡的亮度取决于功率 $P = I^2R$。所以**电流大的灯泡更亮**，电流相等的灯泡一样亮。

比较时顺着电流从电池出发：
- 与电池串联的灯泡通过全部电流；
- 电流在节点处分开，电阻**小**的支路分得**多**；两条相同的支路平分；
- 相互串联的灯泡电流相同。

灯泡 A 后接并联的 B、C：A 通过全部电流，B、C 各通过一半。A 最亮，B、C 一样亮。

> **注意。** 离电池"近"的灯泡并不因此更亮：串联的灯泡无论在什么位置都一样亮。`,
  ),
  generate(rng) {
    const c = rng.cycle(compareCases);
    const k = compareKind(c);
    const [iy, ix] = [bulbCurrents[c.net][c.y]!, bulbCurrents[c.net][c.x]!];
    const reason = t(
      `With ${bulbNetText[c.net].en}, the currents in units of $E/R$ are ${Object.entries(bulbCurrents[c.net])
        .map(([b, i]) => `${b}: $${show(i!)}$`)
        .join(
          ", ",
        )}. Bulb ${c.y} carries $${show(iy)}$ and bulb ${c.x} carries $${show(ix)}$, so ${c.y} is ${compareCategories[k].name.en}.`,
      `${bulbNetText[c.net]["zh-CN"]}时，以 $E/R$ 为单位，各灯电流为 ${Object.entries(bulbCurrents[c.net])
        .map(([b, i]) => `${b}：$${show(i!)}$`)
        .join(
          "，",
        )}。灯泡 ${c.y} 的电流为 $${show(iy)}$，灯泡 ${c.x} 的电流为 $${show(ix)}$，所以 ${c.y} ${compareCategories[k].name["zh-CN"]}。`,
    );
    return {
      ...classify(
        rng,
        compareCategories,
        [
          {
            q: t(
              `The identical bulbs in the figure are joined to a battery of negligible internal resistance. Compared with bulb ${c.x}, how bright is bulb ${c.y}?`,
              `图中相同的灯泡接在内阻不计的电池上。与灯泡 ${c.x} 相比，灯泡 ${c.y} 的亮度怎样？`,
            ),
            k,
            reason,
          },
        ],
        t("The currents at each junction add up: what flows in flows out. ✓", "每个节点处电流都相符：流入的等于流出的。✓"),
      ),
      figure: bulbFigure(c.net),
    };
  },
};

type Change = "brighter" | "dimmer" | "unchanged" | "out";
const changeCategories: Record<Change, Category> = {
  brighter: {
    name: t("It gets brighter", "变亮"),
    not: t("Find the bulb's current before and after; more current means brighter.", "求出该灯前后的电流；电流变大才变亮。"),
  },
  dimmer: {
    name: t("It gets dimmer", "变暗"),
    not: t("Find the bulb's current before and after; less current means dimmer.", "求出该灯前后的电流；电流变小才变暗。"),
  },
  unchanged: {
    name: t("Its brightness does not change", "亮度不变"),
    not: t("Unchanged needs the same voltage across it before and after.", "亮度不变需要它两端的电压前后相同。"),
  },
  out: {
    name: t("It goes out", "熄灭"),
    not: t(
      "A bulb goes out only if the gap left by the removed bulb breaks its path.",
      "只有被拿掉的灯泡留下的断口切断了它的通路，它才熄灭。",
    ),
  },
};

/** RemoveCase removes bulb `gone` from a network and asks about bulb `ask`, with the bulb's current before and after in units of E/R. */
interface RemoveCase {
  readonly net: BulbNet;
  readonly gone: Bulb;
  readonly ask: Bulb;
  readonly after: string;
  readonly k: Change;
}

const removeCases: readonly RemoveCase[] = [
  { net: "N1", gone: "C", ask: "A", after: "1/2", k: "dimmer" },
  { net: "N2", gone: "B", ask: "A", after: "1", k: "unchanged" },
  { net: "N1", gone: "A", ask: "B", after: "0", k: "out" },
  { net: "N3", gone: "C", ask: "B", after: "1/2", k: "brighter" },
  { net: "N1", gone: "B", ask: "A", after: "1/2", k: "dimmer" },
  { net: "N2", gone: "A", ask: "C", after: "1/2", k: "unchanged" },
  { net: "N3", gone: "C", ask: "D", after: "0", k: "out" },
  { net: "N1", gone: "C", ask: "B", after: "1/2", k: "brighter" },
  { net: "N3", gone: "B", ask: "A", after: "1/3", k: "dimmer" },
  { net: "N4", gone: "A", ask: "B", after: "1", k: "unchanged" },
  { net: "N2", gone: "B", ask: "C", after: "0", k: "out" },
  { net: "N3", gone: "B", ask: "C", after: "1/3", k: "brighter" },
];

const removingBulb: KnowledgePointDef = {
  id: "removing-a-bulb",
  title: t("What happens when a bulb is removed", "拿掉一个灯泡会怎样"),
  explanation: t(
    `Unscrewing a bulb opens a gap in its branch. Then:
- every bulb **in series with it** goes out: its path is broken;
- a **parallel** branch of the circuit offers one path fewer, so the resistance of that part **rises**;
- the total resistance rises, the current from the battery falls, and bulbs carrying that total current get **dimmer**;
- the bulbs left in parallel with the removed one take a **larger** share of the voltage and get **brighter**;
- a bulb joined straight across an ideal battery keeps the battery's voltage and stays **unchanged**.

Example: A in series with B ∥ C. Remove C: A and B are now in series, each carrying $\\tfrac12 E/R$; A falls from $\\tfrac23$ and dims, B rises from $\\tfrac13$ and brightens.

> **Watch out.** Removing a bulb never makes the battery give more current: the resistance can only go up.`,
    `拧下一个灯泡，它所在的支路就断开了。于是：
- 与它**串联**的灯泡都熄灭：通路被切断；
- 电路中**并联**的那部分少了一条通路，这部分的电阻**增大**；
- 总电阻增大，电池输出的电流减小，通过总电流的灯泡**变暗**；
- 原来与被拿掉的灯泡并联的灯泡分得的电压**增大**，**变亮**；
- 直接接在理想电池两端的灯泡，电压始终等于电池电压，亮度**不变**。

例如 A 与 B ∥ C 串联。拿掉 C：A、B 变为串联，各通过 $\\tfrac12 E/R$；A 由 $\\tfrac23$ 减小而变暗，B 由 $\\tfrac13$ 增大而变亮。

> **注意。** 拿掉灯泡不会让电池输出更大的电流：电阻只会增大。`,
  ),
  generate(rng) {
    const c = rng.cycle(removeCases);
    const before = bulbCurrents[c.net][c.ask]!;
    const after = n(c.after);
    const reason = t(
      `Before, with ${bulbNetText[c.net].en}, bulb ${c.ask} carries $${show(before)}\\,E/R$. With ${c.gone} removed it carries $${show(after)}\\,E/R$, so ${c.k === "out" ? `it goes out: ${c.gone} was in its only path` : c.k === "unchanged" ? "its brightness does not change: it still has the battery's whole voltage" : c.k === "brighter" ? "it gets brighter" : "it gets dimmer"}.`,
      `原来${bulbNetText[c.net]["zh-CN"]}，灯泡 ${c.ask} 的电流为 $${show(before)}\\,E/R$。拿掉 ${c.gone} 后电流为 $${show(after)}\\,E/R$，所以它${c.k === "out" ? `熄灭：${c.gone} 在它唯一的通路上` : c.k === "unchanged" ? "亮度不变：它两端仍是电池的全部电压" : c.k === "brighter" ? "变亮" : "变暗"}。`,
    );
    return {
      ...classify(
        rng,
        changeCategories,
        [
          {
            q: t(
              `The identical bulbs in the figure are joined to a battery of negligible internal resistance. Bulb ${c.gone} is unscrewed. What happens to bulb ${c.ask}?`,
              `图中相同的灯泡接在内阻不计的电池上。把灯泡 ${c.gone} 拧下来，灯泡 ${c.ask} 会怎样？`,
            ),
            k: c.k,
            reason,
          },
        ],
        t(
          "After the change the currents still balance at every junction, and the battery's current has not grown. ✓",
          "变化后每个节点的电流仍然相符，电池输出的电流也没有增大。✓",
        ),
      ),
      figure: bulbFigure(c.net),
    };
  },
};

/** PowerCase is a network of identical bulbs of resistance R on a battery E, asking one bulb's power. */
interface PowerCase {
  readonly net: BulbNet;
  readonly E: number;
  readonly R: number;
  readonly ask: Bulb;
}

const powerCases: readonly PowerCase[] = [
  { net: "N1", E: 6, R: 4, ask: "A" },
  { net: "N2", E: 12, R: 6, ask: "B" },
  { net: "N3", E: 10, R: 4, ask: "A" },
  { net: "N4", E: 6, R: 12, ask: "C" },
  { net: "N1", E: 9, R: 6, ask: "B" },
  { net: "N2", E: 6, R: 3, ask: "A" },
  { net: "N3", E: 20, R: 8, ask: "B" },
  { net: "N1", E: 12, R: 8, ask: "C" },
  { net: "N3", E: 15, R: 6, ask: "D" },
  { net: "N2", E: 9, R: 9, ask: "C" },
  { net: "N4", E: 3, R: 6, ask: "B" },
  { net: "N3", E: 5, R: 5, ask: "C" },
];

const bulbPower: KnowledgePointDef = {
  id: "power-of-each-bulb",
  title: t("The power of each bulb", "每个灯泡的功率"),
  explanation: t(
    `To find the power of one bulb in a network of identical bulbs of resistance $R$:
1. Find the total resistance and the current from the battery, $I = E/R_{\\text{total}}$.
2. Follow the current to the bulb, dividing it at junctions.
3. $P = I^2R$, or $P = U^2/R$ with the bulb's own voltage.

Bulb A then B ∥ C, with $E = 6\\ \\mathrm{V}$ and $R = 4\\ \\Omega$: $R_{\\text{total}} = 4 + 2 = 6\\ \\Omega$, $I = 1\\ \\mathrm{A}$ through A, so $P_A = 1^2 \\times 4 = 4\\ \\mathrm{W}$; B and C take $0.5\\ \\mathrm{A}$ each, $1\\ \\mathrm{W}$ each.

> **Watch out.** Use the bulb's own current or voltage: $E^2/R$ is its power only when it sits alone across the battery.`,
    `在由电阻为 $R$ 的相同灯泡组成的电路中求某个灯泡的功率：
1. 求总电阻和电池输出的电流 $I = E/R_{\\text{总}}$。
2. 顺着电流找到这个灯泡，在节点处把电流分开。
3. $P = I^2R$，或用灯泡自己两端的电压 $P = U^2/R$。

灯泡 A 后接 B ∥ C，$E = 6\\ \\mathrm{V}$，$R = 4\\ \\Omega$：$R_{\\text{总}} = 4 + 2 = 6\\ \\Omega$，A 中 $I = 1\\ \\mathrm{A}$，$P_A = 1^2 \\times 4 = 4\\ \\mathrm{W}$；B、C 各 $0.5\\ \\mathrm{A}$，各 $1\\ \\mathrm{W}$。

> **注意。** 要用这个灯泡自己的电流或电压：只有它单独接在电池两端时，功率才是 $E^2/R$。`,
  ),
  generate(rng) {
    const c = rng.cycle(powerCases);
    const unitI = n(c.E).div(n(c.R));
    const share = bulbCurrents[c.net][c.ask]!;
    const I = share.mul(unitI);
    const P = I.mul(I).mul(n(c.R));
    const Rtot = n(c.R).div(bulbTotal[c.net]);
    const Itot = n(c.E).div(Rtot);
    const full = n(c.E * c.E).div(n(c.R));
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows ${bulbNetText[c.net].en}, on a battery of emf $${c.E}\\ \\mathrm{V}$ and negligible internal resistance. Each bulb has a resistance of $${c.R}\\ \\Omega$. What is the power of bulb ${c.ask}?`,
          `图中${bulbNetText[c.net]["zh-CN"]}，接在电动势 $${c.E}\\ \\mathrm{V}$、内阻不计的电池上。每个灯泡的电阻为 $${c.R}\\ \\Omega$。灯泡 ${c.ask} 的功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          ...(full.eq(P)
            ? []
            : [
                {
                  value: full,
                  why: t(
                    "That puts the whole emf across the bulb; find its own voltage or current.",
                    "这是把整个电动势加在这个灯泡上；要求出它自己的电压或电流。",
                  ),
                },
              ]),
          ...(Itot.eq(I)
            ? []
            : [
                {
                  value: Itot.mul(Itot).mul(n(c.R)),
                  why: t(
                    "That uses the battery's whole current; the current divides before it reaches this bulb.",
                    "这是用了电池输出的全部电流；电流在到达这个灯泡前已经分开。",
                  ),
                },
              ]),
          {
            value: I.mul(n(c.R)),
            why: t("That is the bulb's voltage $IR$, not its power $I^2R$.", "这是灯泡两端的电压 $IR$，不是功率 $I^2R$。"),
          },
        ],
        solution: withCheck(
          t(
            `The total resistance is $${qty(Rtot, "Ω")}$, so the battery gives $I = ${c.E} / ${show(Rtot)} = ${qty(Itot, "A")}$.\n\nFollowing the current, bulb ${c.ask} carries $${qty(I, "A")}$, so $P = I^2R = ${show(I)}^2 \\times ${c.R} = ${qty(P, "W")}$.`,
            `总电阻为 $${qty(Rtot, "Ω")}$，电池输出电流 $I = ${c.E} / ${show(Rtot)} = ${qty(Itot, "A")}$。\n\n顺着电流，灯泡 ${c.ask} 中的电流为 $${qty(I, "A")}$，所以 $P = I^2R = ${show(I)}^2 \\times ${c.R} = ${qty(P, "W")}$。`,
          ),
          t(
            `Its voltage is $${show(I)} \\times ${c.R} = ${show(I.mul(n(c.R)))}\\ \\mathrm{V}$, and $U^2/R = ${show(I.mul(n(c.R)))}^2 / ${c.R} = ${show(P)}\\ \\mathrm{W}$ as well. ✓`,
            `它两端电压为 $${show(I)} \\times ${c.R} = ${show(I.mul(n(c.R)))}\\ \\mathrm{V}$，$U^2/R = ${show(I.mul(n(c.R)))}^2 / ${c.R} = ${show(P)}\\ \\mathrm{W}$，结果相同。✓`,
          ),
        ),
      }),
      figure: bulbFigure(c.net),
    };
  },
};

/** brightnessOfBulbs is the topic of reasoning about identical bulbs in networks. */
export const brightnessOfBulbs: TopicDef = {
  id: "brightness-of-bulbs",
  title: t("Brightness of Bulbs in a Network", "电路中灯泡的亮度"),
  summary: t(
    "Compare the brightness of identical bulbs, predict what happens when one is removed, and find the power of each.",
    "比较相同灯泡的亮度，预测拿掉一个灯泡后的变化，并求每个灯泡的功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["combinations-of-resistors", "electrical-power"],
  encompasses: [],
  intro: t(
    `A network of identical bulbs is the simplest way to see how current divides: the brightness of each bulb shows its share. Physicists use such networks to test whether they really understand a circuit, before any numbers.

The rules are few: brightness follows current, current divides at junctions, and removing a bulb can only raise the resistance.`,
    `由相同灯泡组成的电路是观察电流如何分配的最简单方法：每个灯泡的亮度显示了它分得的电流。在动手计算之前，物理学家常用这样的电路检验自己是否真正理解了电路。

规律只有几条：亮度取决于电流，电流在节点处分开，拿掉灯泡只会使电阻增大。`,
  ),
  knowledgePoints: [comparingBulbs, removingBulb, bulbPower],
};

// The field of long straight wires

const muNote = t(
  "(Take $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$.)",
  "（取 $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$。）",
);

/** wireB is the field of a long straight wire in µT, for a current in A and a distance in cm. */
const wireB = (I: number, rcm: number): Q => n(20).mul(n(I)).div(n(rcm));

const wireCases: readonly { readonly I: number; readonly r: number }[] = [
  { I: 10, r: 2 },
  { I: 6, r: 3 },
  { I: 15, r: 5 },
  { I: 2, r: 0.5 },
  { I: 30, r: 10 },
  { I: 8, r: 4 },
  { I: 25, r: 2 },
  { I: 4, r: 1 },
  { I: 50, r: 20 },
  { I: 12, r: 6 },
  { I: 100, r: 50 },
  { I: 3, r: 0.2 },
];

const longWireField: KnowledgePointDef = {
  id: "field-of-a-long-wire",
  title: t("The field of a long straight wire", "长直导线的磁场"),
  explanation: t(
    `A long straight wire carrying a current $I$ is circled by field lines. At a distance $r$ the field is
$$B = \\frac{\\mu_0 I}{2\\pi r},\\qquad \\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A},$$
so $B = 2 \\times 10^{-7}\\,I/r$: it doubles if the current doubles, and halves if the distance doubles. Its direction follows the **right-hand rule**: thumb along the current, the fingers curl the way the field goes round.

$10\\ \\mathrm{A}$ at $2\\ \\mathrm{cm}$: $B = 2 \\times 10^{-7} \\times 10 / 0.02 = 1.0 \\times 10^{-4}\\ \\mathrm{T} = 100\\ \\mathrm{\\mu T}$, about twice Earth's field.

> **Watch out.** The distance must be in metres, and the field falls as $1/r$, not $1/r^2$.`,
    `通有电流 $I$ 的长直导线周围环绕着磁感线。距导线 $r$ 处的磁感应强度为
$$B = \\frac{\\mu_0 I}{2\\pi r},\\qquad \\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A},$$
即 $B = 2 \\times 10^{-7}\\,I/r$：电流加倍，$B$ 加倍；距离加倍，$B$ 减半。方向由**右手螺旋定则**确定：拇指指向电流方向，四指弯曲的方向就是磁感线环绕的方向。

$10\\ \\mathrm{A}$、距离 $2\\ \\mathrm{cm}$：$B = 2 \\times 10^{-7} \\times 10 / 0.02 = 1.0 \\times 10^{-4}\\ \\mathrm{T} = 100\\ \\mathrm{\\mu T}$，约为地磁场的两倍。

> **注意。** 距离要用米；磁场随 $1/r$ 减小，而不是 $1/r^2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireCases);
    const B = wireB(c.I, c.r);
    return quantityProblem({
      prompt: t(
        `A long straight wire carries a current of $${c.I}\\ \\mathrm{A}$. What is the magnetic field $${c.r}\\ \\mathrm{cm}$ from it? ${muNote.en}`,
        `长直导线中的电流为 $${c.I}\\ \\mathrm{A}$。距导线 $${c.r}\\ \\mathrm{cm}$ 处的磁感应强度是多少？${muNote["zh-CN"]}`,
      ),
      answer: B,
      unit: "µT",
      mistakes: [
        { value: B.div(n(100)), why: t("The distance was left in centimetres; turn it into metres.", "距离没有化成米。") },
        {
          value: B.mul(n(2)).mul(n("3.14159")),
          why: t("That leaves out the $2\\pi$ in $\\mu_0 I / 2\\pi r$.", "这是漏掉了 $\\mu_0 I / 2\\pi r$ 中的 $2\\pi$。"),
        },
      ],
      solution: withCheck(
        t(
          `$B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times ${c.I}}{${show(n(c.r).div(n(100)))}} = ${show(B.div(n(1000000)))}\\ \\mathrm{T} = ${qty(B, "µT")}$.`,
          `$B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times ${c.I}}{${show(n(c.r).div(n(100)))}} = ${show(B.div(n(1000000)))}\\ \\mathrm{T} = ${qty(B, "µT")}$。`,
        ),
        t(
          `$B \\times r = ${show(B)}\\ \\mathrm{\\mu T} \\times ${show(n(c.r).div(n(100)))}\\ \\mathrm{m} = ${show(B.mul(n(c.r)).div(n(100)))}\\ \\mathrm{\\mu T \\cdot m}$, which is $0.2 \\times ${c.I}$, as $B r = 0.2\\,I$ in these units. ✓`,
          `$B \\times r = ${show(B)}\\ \\mathrm{\\mu T} \\times ${show(n(c.r).div(n(100)))}\\ \\mathrm{m} = ${show(B.mul(n(c.r)).div(n(100)))}\\ \\mathrm{\\mu T \\cdot m}$，等于 $0.2 \\times ${c.I}$，与这些单位下 $B r = 0.2\\,I$ 相符。✓`,
        ),
      ),
    });
  },
};

/** TwoWireCase is a point between two parallel wires, at r1 and r2 cm from them, with their currents and whether they flow the same way. */
interface TwoWireCase {
  readonly I1: number;
  readonly I2: number;
  readonly r1: number;
  readonly r2: number;
  readonly same: boolean;
}

const twoWireCases: readonly TwoWireCase[] = [
  { I1: 10, I2: 6, r1: 2, r2: 2, same: true },
  { I1: 10, I2: 6, r1: 2, r2: 2, same: false },
  { I1: 8, I2: 4, r1: 4, r2: 2, same: true },
  { I1: 5, I2: 15, r1: 1, r2: 3, same: false },
  { I1: 20, I2: 10, r1: 4, r2: 4, same: false },
  { I1: 12, I2: 4, r1: 3, r2: 2, same: true },
  { I1: 6, I2: 6, r1: 3, r2: 1, same: true },
  { I1: 9, I2: 3, r1: 3, r2: 3, same: false },
  { I1: 30, I2: 10, r1: 5, r2: 5, same: true },
  { I1: 2, I2: 8, r1: 1, r2: 2, same: false },
  { I1: 16, I2: 4, r1: 4, r2: 2, same: true },
  { I1: 25, I2: 5, r1: 5, r2: 5, same: false },
];

/** twoWireFigure draws the two wires end on, a dot for current out of the page and a cross for current into it, and the point P between them. */
const twoWireFigure = (c: TwoWireCase) => {
  const scale = 300 / (c.r1 + c.r2);
  const [x1, x2] = [40, 40 + scale * (c.r1 + c.r2)];
  const xp = 40 + scale * c.r1;
  const y = 60;
  const end = (x: number, out: boolean) =>
    `<circle cx="${r2(x)}" cy="${y}" r="12"/>${
      out
        ? `<circle cx="${r2(x)}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`
        : `<path d="M${r2(x - 7)} ${y - 7} L${r2(x + 7)} ${y + 7} M${r2(x + 7)} ${y - 7} L${r2(x - 7)} ${y + 7}"/>`
    }`;
  const body = [
    end(x1, true),
    end(x2, c.same),
    `<circle cx="${r2(xp)}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`,
    label(xp, y - 10, "P"),
    label(x1, y - 20, `${c.I1} A`),
    label(x2, y - 20, `${c.I2} A`),
    `<path d="M${r2(x1)} ${y + 30} H${r2(x2)} M${r2(x1)} ${y + 24} V${y + 36} M${r2(xp)} ${y + 24} V${y + 36} M${r2(x2)} ${y + 24} V${y + 36}" stroke-width="1"/>`,
    label((x1 + xp) / 2, y + 48, `${c.r1} cm`),
    label((xp + x2) / 2, y + 48, `${c.r2} cm`),
  ].join("");
  return fig(
    svg(380, 120, body),
    `Two long parallel wires seen end on, ${c.r1 + c.r2} cm apart. The left one carries ${c.I1} A out of the page; the right one carries ${c.I2} A ${c.same ? "out of" : "into"} the page. Point P lies between them, ${c.r1} cm from the left wire and ${c.r2} cm from the right one.`,
    `从端面看两根平行长直导线，相距 ${c.r1 + c.r2} cm。左边导线中 ${c.I1} A 的电流垂直纸面向外；右边导线中 ${c.I2} A 的电流垂直纸面${c.same ? "向外" : "向里"}。P 点在两线之间，距左线 ${c.r1} cm，距右线 ${c.r2} cm。`,
  );
};

const twoWires: KnowledgePointDef = {
  id: "field-between-two-wires",
  title: t("The field between two parallel wires", "两根平行导线之间的磁场"),
  explanation: t(
    `Fields add as vectors. Between two parallel wires, each wire's field at a point is perpendicular to the line joining them, so the two fields lie along one line and either add or subtract:
- currents in the **same** direction: between the wires their fields point **opposite** ways and **subtract**;
- currents in **opposite** directions: between the wires their fields point the **same** way and **add**.

Use the right-hand rule to check. With $10\\ \\mathrm{A}$ and $6\\ \\mathrm{A}$ both out of the page, each $2\\ \\mathrm{cm}$ from P: $100\\ \\mathrm{\\mu T}$ and $60\\ \\mathrm{\\mu T}$ in opposite directions give $40\\ \\mathrm{\\mu T}$.

> **Watch out.** Between the wires it is the **same** directions that cancel; outside the pair it is the other way round.`,
    `磁场按矢量相加。在两根平行导线之间，每根导线在某点产生的磁场都垂直于两线连线，所以两个磁场在同一直线上，或相加，或相减：
- 电流方向**相同**：两线之间两个磁场方向**相反**，**相减**；
- 电流方向**相反**：两线之间两个磁场方向**相同**，**相加**。

可以用右手螺旋定则检验。$10\\ \\mathrm{A}$ 与 $6\\ \\mathrm{A}$ 都垂直纸面向外，距 P 各 $2\\ \\mathrm{cm}$：$100\\ \\mathrm{\\mu T}$ 与 $60\\ \\mathrm{\\mu T}$ 方向相反，合成 $40\\ \\mathrm{\\mu T}$。

> **注意。** 在两线**之间**，是电流**同向**时磁场抵消；在两线外侧则正好相反。`,
  ),
  generate(rng) {
    const c = rng.cycle(twoWireCases);
    const [B1, B2] = [wireB(c.I1, c.r1), wireB(c.I2, c.r2)];
    const B = c.same ? B1.sub(B2).abs() : B1.add(B2);
    const other = c.same ? B1.add(B2) : B1.sub(B2).abs();
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows two long parallel wires end on, with their currents. What is the size of the magnetic field at P? ${muNote.en}`,
          `图中是两根平行长直导线的端面及其电流。P 点磁感应强度的大小是多少？${muNote["zh-CN"]}`,
        ),
        answer: B,
        unit: "µT",
        mistakes: [
          {
            value: other,
            why: c.same
              ? t(
                  "With the currents the same way, their fields between the wires point opposite ways and subtract.",
                  "电流同向时，两线之间两个磁场方向相反，应相减。",
                )
              : t(
                  "With the currents opposite, their fields between the wires point the same way and add.",
                  "电流反向时，两线之间两个磁场方向相同，应相加。",
                ),
          },
          { value: B.div(n(100)), why: t("The distances must be in metres.", "距离要用米。") },
        ],
        solution: withCheck(
          t(
            `Left wire: $B_1 = \\dfrac{2 \\times 10^{-7} \\times ${c.I1}}{${show(n(c.r1).div(n(100)))}} = ${show(B1)}\\ \\mathrm{\\mu T}$. Right wire: $B_2 = \\dfrac{2 \\times 10^{-7} \\times ${c.I2}}{${show(n(c.r2).div(n(100)))}} = ${show(B2)}\\ \\mathrm{\\mu T}$.\n\nThe currents flow ${c.same ? "the same way, so between the wires the fields are opposite" : "opposite ways, so between the wires the fields point the same way"}: $B = ${c.same ? `|${show(B1)} - ${show(B2)}|` : `${show(B1)} + ${show(B2)}`} = ${qty(B, "µT")}$.`,
            `左线：$B_1 = \\dfrac{2 \\times 10^{-7} \\times ${c.I1}}{${show(n(c.r1).div(n(100)))}} = ${show(B1)}\\ \\mathrm{\\mu T}$。右线：$B_2 = \\dfrac{2 \\times 10^{-7} \\times ${c.I2}}{${show(n(c.r2).div(n(100)))}} = ${show(B2)}\\ \\mathrm{\\mu T}$。\n\n两电流${c.same ? "同向，两线之间磁场方向相反" : "反向，两线之间磁场方向相同"}：$B = ${c.same ? `|${show(B1)} - ${show(B2)}|` : `${show(B1)} + ${show(B2)}`} = ${qty(B, "µT")}$。`,
          ),
          t(
            `Right-hand rule: a current out of the page has an anticlockwise field, pointing up just to its right. ${c.same ? "The right wire's field points down just to its left, against it." : "The right wire, with current into the page, also points up just to its left."} ✓`,
            `右手螺旋定则：垂直纸面向外的电流，磁感线沿逆时针方向，在它右侧向上。${c.same ? "右线在其左侧的磁场向下，与之相反。" : "右线电流垂直纸面向里，在其左侧的磁场也向上。"}✓`,
          ),
        ),
      }),
      figure: twoWireFigure(c),
    };
  },
};

const slopeCasesB: readonly { readonly I: number; readonly x: number }[] = [
  { I: 5, x: 50 },
  { I: 10, x: 40 },
  { I: 4, x: 50 },
  { I: 20, x: 25 },
  { I: 8, x: 50 },
  { I: 15, x: 20 },
  { I: 2, x: 100 },
  { I: 25, x: 20 },
  { I: 6, x: 50 },
  { I: 12, x: 25 },
  { I: 3, x: 100 },
  { I: 30, x: 10 },
];

const currentFromGraph: KnowledgePointDef = {
  id: "current-from-a-b-against-1-over-r-graph",
  title: t("The current from a graph of B against 1/r", "由 B–1/r 图像求电流"),
  explanation: t(
    `To test $B = \\dfrac{\\mu_0 I}{2\\pi r}$, students measure the field at several distances from a wire with a magnetic field sensor. A graph of $B$ against $r$ curves, but $B$ against $1/r$ is a **straight line through the origin** with
$$\\text{slope} = \\frac{\\mu_0 I}{2\\pi} = 2 \\times 10^{-7}\\,I .$$
So the current is the slope divided by $2 \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$.

A line through $(50\\ \\mathrm{m^{-1}},\\ 50\\ \\mathrm{\\mu T})$ has slope $1.0 \\times 10^{-6}\\ \\mathrm{T \\cdot m}$, so $I = 5\\ \\mathrm{A}$.

> **Watch out.** Turn microtesla into tesla before dividing, and use the slope, not a single reading of $B$.`,
    `为了检验 $B = \\dfrac{\\mu_0 I}{2\\pi r}$，学生用磁场传感器测量离导线不同距离处的磁场。$B$–$r$ 图像是曲线，而 $B$–$1/r$ 图像是**过原点的直线**，
$$\\text{斜率} = \\frac{\\mu_0 I}{2\\pi} = 2 \\times 10^{-7}\\,I $$
所以电流等于斜率除以 $2 \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$。

经过 $(50\\ \\mathrm{m^{-1}},\\ 50\\ \\mathrm{\\mu T})$ 的直线斜率为 $1.0 \\times 10^{-6}\\ \\mathrm{T \\cdot m}$，所以 $I = 5\\ \\mathrm{A}$。

> **注意。** 相除前要把微特斯拉化成特斯拉，并且用斜率，而不是单个 $B$ 的读数。`,
  ),
  generate(rng) {
    const c = rng.cycle(slopeCasesB);
    const y = n("0.2").mul(n(c.I)).mul(n(c.x));
    const slope = y.div(n(c.x));
    const I = n(c.I);
    const step = c.x / 5;
    return {
      ...quantityProblem({
        prompt: t(
          `Students measure the magnetic field $B$ at several distances $r$ from a long straight wire and plot $B$ against $1/r$, getting the line in the figure. What current flows in the wire? ${muNote.en}`,
          `学生测量离长直导线不同距离 $r$ 处的磁感应强度 $B$，作出 $B$–$1/r$ 图像，得到图中的直线。导线中的电流是多少？${muNote["zh-CN"]}`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          {
            value: slope,
            why: t(
              "That is the slope in µT·m; divide it, in T·m, by $2 \\times 10^{-7}$.",
              "这是以 µT·m 为单位的斜率；要把它化成 T·m 再除以 $2 \\times 10^{-7}$。",
            ),
          },
          {
            value: I.div(n(2)).div(n("3.14159")),
            why: t(
              "That divides by $\\mu_0$ alone; the slope is $\\mu_0 I / 2\\pi$.",
              "这是只除以了 $\\mu_0$；斜率是 $\\mu_0 I / 2\\pi$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `The line passes through $(${c.x}\\ \\mathrm{m^{-1}},\\ ${show(y)}\\ \\mathrm{\\mu T})$, so its slope is $\\dfrac{${show(y)} \\times 10^{-6}}{${c.x}} = ${show(slope.div(n(1000000)))}\\ \\mathrm{T \\cdot m}$.\n\n$I = \\dfrac{\\text{slope}}{2 \\times 10^{-7}} = \\dfrac{${show(slope.div(n(1000000)))}}{2 \\times 10^{-7}} = ${qty(I, "A")}$.`,
            `直线经过 $(${c.x}\\ \\mathrm{m^{-1}},\\ ${show(y)}\\ \\mathrm{\\mu T})$，斜率为 $\\dfrac{${show(y)} \\times 10^{-6}}{${c.x}} = ${show(slope.div(n(1000000)))}\\ \\mathrm{T \\cdot m}$。\n\n$I = \\dfrac{\\text{斜率}}{2 \\times 10^{-7}} = \\dfrac{${show(slope.div(n(1000000)))}}{2 \\times 10^{-7}} = ${qty(I, "A")}$。`,
          ),
          t(
            `At $1/r = ${c.x / 2}\\ \\mathrm{m^{-1}}$, that is $r = ${show(n(2).div(n(c.x)))}\\ \\mathrm{m}$, the formula gives $2 \\times 10^{-7} \\times ${c.I} \\times ${c.x / 2} = ${show(y.div(n(2)))}\\ \\mathrm{\\mu T}$, on the line. ✓`,
            `$1/r = ${c.x / 2}\\ \\mathrm{m^{-1}}$，即 $r = ${show(n(2).div(n(c.x)))}\\ \\mathrm{m}$ 时，公式给出 $2 \\times 10^{-7} \\times ${c.I} \\times ${c.x / 2} = ${show(y.div(n(2)))}\\ \\mathrm{\\mu T}$，正在直线上。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: step * 6, xStep: step, yMin: 0, yMax: 120, yStep: 20, xName: "(1/r)/m⁻¹", yName: "B/µT" }, [
          lineMark([
            [0, 0],
            [step * 6, y.toNumber() * 1.2],
          ]),
          ...[1, 2, 3, 4, 5].map((k) => ({ kind: "point", at: [step * k, (y.toNumber() * k) / 5] }) as GraphMark),
          { kind: "guide", at: [c.x, y.toNumber()] },
        ]),
        `A graph of B in µT against 1/r in m⁻¹: measured points on a straight line through the origin, passing through (${c.x} m⁻¹, ${show(y)} µT).`,
        `B（µT）随 1/r（m⁻¹）变化的图像：测量点落在过原点的直线上，直线经过（${c.x} m⁻¹，${show(y)} µT）。`,
      ),
    };
  },
};

/** fieldOfLongStraightWires is the topic of the magnetic field of long straight currents. */
export const fieldOfLongStraightWires: TopicDef = {
  id: "field-of-long-straight-wires",
  title: t("The Field of Long Straight Wires", "长直导线的磁场"),
  summary: t(
    "Find the field of a long straight wire, the field between two parallel wires, and a current from a graph of field against 1/r.",
    "求长直导线的磁场、两根平行导线之间的磁场，并由磁场与 1/r 的图像求电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-flux-density-and-flux"],
  encompasses: [],
  intro: t(
    `Every current makes a magnetic field. Round a long straight wire the field lines are circles, and the field falls off as $1/r$: twice as far, half as strong.

That simple law lets us add the fields of several wires, as in power cables and circuit boards, and test it in the laboratory by plotting a graph that comes out straight.`,
    `电流都会产生磁场。长直导线周围的磁感线是一个个圆，磁场随 $1/r$ 减小：距离加倍，磁场减半。

有了这个简单的规律，就能把几根导线的磁场相加，如电缆和电路板中那样；还能在实验室里作一条直线图像来检验它。`,
  ),
  knowledgePoints: [longWireField, twoWires, currentFromGraph],
};

// Induction graphs

/** CrossCase is a square loop of side L m crossing a field B T of width w m at v m/s, its leading edge reaching the field at t = 0, and the time asked. */
interface CrossCase {
  readonly B: number;
  readonly L: number;
  readonly v: number;
  readonly w: number;
  readonly t: number;
}

const crossCases: readonly CrossCase[] = [
  { B: 0.5, L: 0.2, v: 2, w: 0.6, t: 0.05 },
  { B: 0.4, L: 0.1, v: 1, w: 0.5, t: 0.3 },
  { B: 0.8, L: 0.25, v: 0.5, w: 1, t: 2.2 },
  { B: 0.2, L: 0.5, v: 4, w: 1.5, t: 0.1 },
  { B: 1, L: 0.1, v: 3, w: 0.4, t: 0.2 },
  { B: 0.6, L: 0.3, v: 2, w: 0.9, t: 0.4 },
  { B: 0.3, L: 0.4, v: 5, w: 1.2, t: 0.26 },
  { B: 0.5, L: 0.5, v: 1, w: 2, t: 0.3 },
  { B: 1.2, L: 0.05, v: 2, w: 0.3, t: 0.16 },
  { B: 0.25, L: 0.2, v: 4, w: 0.8, t: 0.1 },
  { B: 0.9, L: 0.2, v: 1.5, w: 0.5, t: 0.1 },
  { B: 0.4, L: 0.3, v: 2.5, w: 1, t: 0.5 },
];

type CrossStage = "entering" | "inside" | "leaving" | "past";
const crossStage = (c: CrossCase): CrossStage => {
  const x = c.v * c.t;
  if (x < c.L) return "entering";
  if (x < c.w) return "inside";
  if (x < c.w + c.L) return "leaving";
  return "past";
};

const crossFigure = (c: CrossCase) => {
  const s = 220 / (c.w + 2 * c.L);
  const x0 = 30 + s * c.L;
  const [fw, side] = [s * c.w, s * c.L];
  const top = 30;
  const h = Math.max(side + 40, 90);
  const crosses: string[] = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      const [cx, cy] = [x0 + (fw * (i + 0.5)) / 4, top + (h * (j + 0.5)) / 3];
      crosses.push(
        `<path d="M${r2(cx - 4)} ${r2(cy - 4)} L${r2(cx + 4)} ${r2(cy + 4)} M${r2(cx + 4)} ${r2(cy - 4)} L${r2(cx - 4)} ${r2(cy + 4)}" stroke-width="1"/>`,
      );
    }
  const ly = top + h / 2 - side / 2;
  const body = [
    `<rect x="${r2(x0)}" y="${top}" width="${r2(fw)}" height="${r2(h)}" stroke-dasharray="5 4" stroke-width="1"/>`,
    ...crosses,
    `<rect x="${r2(x0 - side)}" y="${r2(ly)}" width="${r2(side)}" height="${r2(side)}" stroke-width="2"/>`,
    `<path d="M${r2(x0 - side / 2 - 14)} ${r2(top + h + 16)} H${r2(x0 - side / 2 + 10)}"/>`,
    arrowHead(x0 - side / 2 + 14, top + h + 16, 1, 0),
    label(x0 - side / 2, top + h + 34, "v"),
    label(x0 + fw / 2, top - 8, "B"),
    `<path d="M${r2(x0)} ${r2(top + h + 6)} H${r2(x0 + fw)}" stroke-width="1"/>`,
    label(x0 + fw / 2, top + h + 22, `${c.w} m`),
    // Centred over the loop, but kept clear of the edge of the field when the loop is narrower than its label.
    label(Math.min(x0 - side / 2 + 3.5 * `${c.L} m`.length, x0 - 6), ly - 8, `${c.L} m`, "end"),
  ].join("");
  return fig(
    svg(310, top + h + 44, body),
    `A square loop of side ${c.L} m moves right at speed v towards a region ${c.w} m wide of uniform magnetic field into the page; its right edge is just at the edge of the field.`,
    `边长 ${c.L} m 的正方形线圈以速度 v 向右运动，前方是宽 ${c.w} m、垂直纸面向里的匀强磁场区域；线圈右边恰好位于磁场边界。`,
  );
};

const loopCrossing: KnowledgePointDef = {
  id: "emf-while-a-loop-crosses-a-field",
  title: t("The emf while a loop crosses a field", "线圈穿过磁场区域时的电动势"),
  explanation: t(
    `A square loop of side $L$ moves at a steady speed $v$ through a region of uniform field $B$ wider than itself. The emf depends on whether the flux through it is changing:
- **entering**: the flux grows; only the front side is in the field, so $\\mathcal{E} = BLv$;
- **wholly inside**: the flux stays the same, so $\\mathcal{E} = 0$, although the loop is moving in the field;
- **leaving**: the flux falls; only the back side is in the field, so $\\mathcal{E} = BLv$ again, with the current the other way;
- **past the field**: $\\mathcal{E} = 0$.

The front side reaches the far edge after travelling the width $w$, and the loop is out after $w + L$.

> **Watch out.** A loop moving inside a uniform field has no emf round it: the two sides cutting the field cancel.`,
    `边长为 $L$ 的正方形线圈以速度 $v$ 匀速穿过宽度大于它的匀强磁场区域 $B$。电动势取决于穿过它的磁通量是否在变化：
- **进入时**：磁通量增大；只有前边在磁场中，$\\mathcal{E} = BLv$；
- **完全在磁场中**：磁通量不变，$\\mathcal{E} = 0$，尽管线圈在磁场中运动；
- **离开时**：磁通量减小；只有后边在磁场中，又是 $\\mathcal{E} = BLv$，电流方向相反；
- **穿出以后**：$\\mathcal{E} = 0$。

前边走过磁场宽度 $w$ 时到达另一侧边界，走过 $w + L$ 时线圈完全穿出。

> **注意。** 线圈在匀强磁场内部运动时，回路中没有电动势：两条切割磁感线的边产生的电动势相互抵消。`,
  ),
  generate(rng) {
    const c = rng.cycle(crossCases);
    const stage = crossStage(c);
    const BLv = n(c.B).mul(n(c.L)).mul(n(c.v));
    const emf = stage === "entering" || stage === "leaving" ? BLv : Q.zero;
    const x = n(c.v).mul(n(c.t));
    const words: Record<CrossStage, Text> = {
      entering: t("the loop is still entering the field", "线圈正在进入磁场"),
      inside: t("the loop is wholly inside the field", "线圈完全在磁场中"),
      leaving: t("the loop is leaving the field", "线圈正在离开磁场"),
      past: t("the loop has left the field", "线圈已经离开磁场"),
    };
    return {
      ...quantityProblem({
        prompt: t(
          `The square loop in the figure moves right at a steady $${c.v}\\ \\mathrm{m/s}$ through a uniform field of $${c.B}\\ \\mathrm{T}$ into the page. Its front edge reaches the field at $t = 0$. What is the emf induced in the loop at $t = ${c.t}\\ \\mathrm{s}$?`,
          `图中正方形线圈以 $${c.v}\\ \\mathrm{m/s}$ 的速度向右匀速穿过 $${c.B}\\ \\mathrm{T}$、垂直纸面向里的匀强磁场。$t = 0$ 时它的前边到达磁场边界。$t = ${c.t}\\ \\mathrm{s}$ 时线圈中的感应电动势是多少？`,
        ),
        answer: emf,
        unit: "V",
        mistakes: emf.isZero()
          ? [
              {
                value: BLv,
                why: t(
                  "Moving in a field is not enough: the emf needs the flux through the loop to change.",
                  "在磁场中运动还不够：要穿过线圈的磁通量发生变化才有电动势。",
                ),
              },
            ]
          : [
              {
                value: Q.zero,
                why: t(
                  "Only one side is in the field, so the flux is changing and there is an emf.",
                  "只有一条边在磁场中，磁通量在变化，所以有电动势。",
                ),
              },
              {
                value: n(c.B).mul(n(c.w)).mul(n(c.v)),
                why: t(
                  "Use the length of the side cutting the field, $L$, not the width of the field.",
                  "要用切割磁感线那条边的长度 $L$，而不是磁场的宽度。",
                ),
              },
            ],
        solution: withCheck(
          t(
            `By $t = ${c.t}\\ \\mathrm{s}$ the front edge has moved $${c.v} \\times ${c.t} = ${show(x)}\\ \\mathrm{m}$ into the region. The side is $${c.L}\\ \\mathrm{m}$ and the field $${c.w}\\ \\mathrm{m}$ wide, so ${words[stage].en}.\n\n${emf.isZero() ? "The flux through the loop is not changing, so $\\mathcal{E} = 0$." : `Only one side cuts the field: $\\mathcal{E} = BLv = ${c.B} \\times ${c.L} \\times ${c.v} = ${qty(emf, "V")}$.`}`,
            `到 $t = ${c.t}\\ \\mathrm{s}$，前边进入磁场区域 $${c.v} \\times ${c.t} = ${show(x)}\\ \\mathrm{m}$。线圈边长 $${c.L}\\ \\mathrm{m}$，磁场宽 $${c.w}\\ \\mathrm{m}$，所以${words[stage]["zh-CN"]}。\n\n${emf.isZero() ? "穿过线圈的磁通量不变，$\\mathcal{E} = 0$。" : `只有一条边切割磁感线：$\\mathcal{E} = BLv = ${c.B} \\times ${c.L} \\times ${c.v} = ${qty(emf, "V")}$。`}`,
          ),
          t(
            `The loop is entering until $t = ${show(n(c.L).div(n(c.v)))}\\ \\mathrm{s}$, wholly inside until $${show(n(c.w).div(n(c.v)))}\\ \\mathrm{s}$ and leaving until $${show(n(c.w + c.L).div(n(c.v)))}\\ \\mathrm{s}$; $${c.t}\\ \\mathrm{s}$ falls in the stage used. ✓`,
            `线圈到 $t = ${show(n(c.L).div(n(c.v)))}\\ \\mathrm{s}$ 为止在进入，到 $${show(n(c.w).div(n(c.v)))}\\ \\mathrm{s}$ 为止完全在内，到 $${show(n(c.w + c.L).div(n(c.v)))}\\ \\mathrm{s}$ 为止在离开；$${c.t}\\ \\mathrm{s}$ 正处在所用的那个阶段。✓`,
          ),
        ),
      }),
      figure: crossFigure(c),
    };
  },
};

const fluxGraphs: readonly (readonly Point[])[] = [
  [
    [0, 0],
    [2, 6],
    [4, 6],
    [5, 0],
  ],
  [
    [0, 8],
    [4, 0],
    [6, 0],
    [8, 4],
  ],
  [
    [0, 0],
    [1, 3],
    [3, 3],
    [6, -3],
  ],
];

const fluxCases: readonly { readonly g: number; readonly N: number; readonly t: number }[] = [
  { g: 0, N: 100, t: 1 },
  { g: 1, N: 50, t: 2 },
  { g: 2, N: 200, t: 4 },
  { g: 0, N: 20, t: 3 },
  { g: 1, N: 10, t: 7 },
  { g: 2, N: 50, t: 0.5 },
  { g: 0, N: 100, t: 4.5 },
  { g: 0, N: 100, t: 2.5 },
  { g: 2, N: 10, t: 2 },
  { g: 0, N: 250, t: 1.5 },
  { g: 1, N: 40, t: 3 },
  { g: 2, N: 30, t: 5 },
];

const fluxSlopeAt = (g: readonly Point[], x: number): { readonly slope: number; readonly a: Point; readonly b: Point } => {
  for (let i = 1; i < g.length; i++) {
    const [a, b] = [g[i - 1]!, g[i]!];
    if (x > a[0] && x < b[0]) return { slope: (b[1] - a[1]) / (b[0] - a[0]), a, b };
  }
  return { slope: 0, a: g[0]!, b: g[1]! };
};

const emfFromFluxGraph: KnowledgePointDef = {
  id: "emf-from-a-flux-time-graph",
  title: t("The emf from a graph of flux against time", "由磁通量–时间图像求电动势"),
  explanation: t(
    `Faraday's law says the emf of a coil of $N$ turns is
$$\\mathcal{E} = N\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right| ,$$
where $\\Phi$ is the flux through one turn. On a graph of $\\Phi$ against $t$, $\\Delta\\Phi/\\Delta t$ is the **slope**. So on each straight piece the emf is $N$ times the size of the slope, and where the graph is flat the emf is zero, however large the flux.

Flux rising from $0$ to $6\\ \\mathrm{mWb}$ in $2\\ \\mathrm{s}$ through $100$ turns: $100 \\times 3\\ \\mathrm{mWb/s} = 300\\ \\mathrm{mV}$. A falling flux gives an emf of the opposite sign.

> **Watch out.** Read the slope, not the value of $\\Phi$, and multiply by the number of turns.`,
    `法拉第电磁感应定律：$N$ 匝线圈的电动势为
$$\\mathcal{E} = N\\left|\\frac{\\Delta \\Phi}{\\Delta t}\\right| $$
$\\Phi$ 是穿过一匝的磁通量。在 $\\Phi$–$t$ 图像上，$\\Delta\\Phi/\\Delta t$ 就是**斜率**。所以每段直线上电动势等于 $N$ 乘斜率的大小；图线水平处电动势为零，无论磁通量多大。

$100$ 匝线圈的磁通量在 $2\\ \\mathrm{s}$ 内由 $0$ 增至 $6\\ \\mathrm{mWb}$：$100 \\times 3\\ \\mathrm{mWb/s} = 300\\ \\mathrm{mV}$。磁通量减小时电动势方向相反。

> **注意。** 看的是斜率，不是 $\\Phi$ 的值；还要乘以匝数。`,
  ),
  generate(rng) {
    const c = rng.cycle(fluxCases);
    const g = fluxGraphs[c.g] ?? fluxGraphs[0]!;
    const { slope, a, b } = fluxSlopeAt(g, c.t);
    const s = n(b[1] - a[1]).div(n(b[0] - a[0]));
    const emf = n(c.N).mul(s.abs());
    const phiAt = n(a[1]).add(s.mul(n(c.t).sub(n(a[0]))));
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the magnetic flux through each turn of a coil of $${c.N}$ turns. What is the size of the emf induced in the coil at $t = ${c.t}\\ \\mathrm{s}$?`,
          `图中是 $${c.N}$ 匝线圈中穿过每一匝的磁通量随时间的变化。$t = ${c.t}\\ \\mathrm{s}$ 时线圈中感应电动势的大小是多少？`,
        ),
        answer: emf,
        unit: "mV",
        mistakes: [
          ...(slope === 0
            ? []
            : [
                {
                  value: s.abs(),
                  why: t("That is the emf of one turn; multiply by the number of turns.", "这是一匝的电动势；要乘以匝数。"),
                },
              ]),
          ...(phiAt.isZero() || c.t === 0
            ? []
            : [
                {
                  value: n(c.N).mul(phiAt.abs()).div(n(c.t)),
                  why: t(
                    "That divides the flux at that moment by the time; use the slope of the graph there.",
                    "这是用该时刻的磁通量除以时间；要用该处图线的斜率。",
                  ),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `At $t = ${c.t}\\ \\mathrm{s}$ the graph runs from $(${a[0]}\\ \\mathrm{s},\\ ${a[1]}\\ \\mathrm{mWb})$ to $(${b[0]}\\ \\mathrm{s},\\ ${b[1]}\\ \\mathrm{mWb})$, a slope of $${show(s)}\\ \\mathrm{mWb/s}$.\n\n$\\mathcal{E} = N\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right| = ${c.N} \\times ${show(s.abs())} = ${qty(emf, "mV")}$.`,
            `$t = ${c.t}\\ \\mathrm{s}$ 时，图线由 $(${a[0]}\\ \\mathrm{s},\\ ${a[1]}\\ \\mathrm{mWb})$ 到 $(${b[0]}\\ \\mathrm{s},\\ ${b[1]}\\ \\mathrm{mWb})$，斜率为 $${show(s)}\\ \\mathrm{mWb/s}$。\n\n$\\mathcal{E} = N\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right| = ${c.N} \\times ${show(s.abs())} = ${qty(emf, "mV")}$。`,
          ),
          t(
            `Units: $1\\ \\mathrm{mWb/s} = 1\\ \\mathrm{mV}$ per turn, so $${c.N}$ turns give $${show(emf)}\\ \\mathrm{mV}$. ✓`,
            `单位：每匝 $1\\ \\mathrm{mWb/s} = 1\\ \\mathrm{mV}$，$${c.N}$ 匝得 $${show(emf)}\\ \\mathrm{mV}$。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: 8, xStep: 1, yMin: -4, yMax: 8, yStep: 1, xName: "t/s", yName: "Φ/mWb", yLabelEvery: 2 }, [
          lineMark(g),
          ...g.map((p) => ({ kind: "guide", at: p }) as GraphMark),
        ]),
        `A graph of the flux Φ in mWb against time t in s, made of straight pieces through ${g.map((p) => `(${p[0]} s, ${p[1]} mWb)`).join(", ")}.`,
        `磁通量 Φ（mWb）随时间 t（s）变化的图像，由经过 ${g.map((p) => `（${p[0]} s，${p[1]} mWb）`).join("、")} 的几段直线组成。`,
      ),
    };
  },
};

type Sense = "cw" | "acw" | "none";
const senseCategories: Record<Sense, Category> = {
  cw: {
    name: t("Clockwise, as seen in the figure's view", "顺时针（按所看方向）"),
    not: t(
      "Find whether the flux grows or falls, then the induced field opposes that change.",
      "先判断磁通量增大还是减小，感应电流的磁场总是阻碍这种变化。",
    ),
  },
  acw: {
    name: t("Anticlockwise, as seen in the figure's view", "逆时针（按所看方向）"),
    not: t(
      "Find whether the flux grows or falls, then the induced field opposes that change.",
      "先判断磁通量增大还是减小，感应电流的磁场总是阻碍这种变化。",
    ),
  },
  none: {
    name: t("No current flows", "没有电流"),
    not: t("A current is induced only while the flux through the loop changes.", "只有穿过线圈的磁通量变化时才有感应电流。"),
  },
};

const into = t("into the page", "垂直纸面向里");
const outOf = t("out of the page", "垂直纸面向外");
const senseCase = (field: Text, en: string, zh: string, k: Sense, ren: string, rzh: string): Case<Sense> => ({
  q: t(
    `A flat loop of wire lies in the plane of the page, which you look at from the front. A uniform magnetic field points ${field.en}. ${en} Which way does the induced current flow round the loop?`,
    `一个平面线圈放在纸面内，从纸面正前方看。匀强磁场方向${field["zh-CN"]}。${zh}线圈中的感应电流沿什么方向？`,
  ),
  k,
  reason: t(ren, rzh),
});

const senseCases: readonly Case<Sense>[] = [
  senseCase(
    into,
    "The loop is being pulled into the field region, so more and more of it is in the field.",
    "线圈正被拉入磁场区域，处在磁场中的部分越来越多。",
    "acw",
    "The flux into the page grows. The induced current opposes this with a field out of the page inside the loop, which is an anticlockwise current.",
    "向里的磁通量增大。感应电流要阻碍它，在线圈内产生向外的磁场，这是逆时针电流。",
  ),
  senseCase(
    into,
    "The loop is being pulled out of the field region, so less and less of it is in the field.",
    "线圈正被拉出磁场区域，处在磁场中的部分越来越少。",
    "cw",
    "The flux into the page falls. The induced current tries to keep it with a field into the page inside the loop: a clockwise current.",
    "向里的磁通量减小。感应电流要维持它，在线圈内产生向里的磁场：顺时针电流。",
  ),
  senseCase(
    outOf,
    "The loop moves sideways while wholly inside the field region, which is much larger than the loop.",
    "线圈完全处在比它大得多的磁场区域中，并在其中平移。",
    "none",
    "The whole loop stays in the same uniform field, so the flux through it does not change: no current.",
    "整个线圈始终在同一匀强磁场中，磁通量不变：没有电流。",
  ),
  senseCase(
    outOf,
    "The loop is being pulled into the field region, so more and more of it is in the field.",
    "线圈正被拉入磁场区域，处在磁场中的部分越来越多。",
    "cw",
    "The flux out of the page grows. The induced current opposes it with a field into the page inside the loop: a clockwise current.",
    "向外的磁通量增大。感应电流要阻碍它，在线圈内产生向里的磁场：顺时针电流。",
  ),
  senseCase(
    outOf,
    "The loop is being pulled out of the field region, so less and less of it is in the field.",
    "线圈正被拉出磁场区域，处在磁场中的部分越来越少。",
    "acw",
    "The flux out of the page falls. The induced current keeps it with a field out of the page inside the loop: an anticlockwise current.",
    "向外的磁通量减小。感应电流要维持它，在线圈内产生向外的磁场：逆时针电流。",
  ),
  senseCase(
    into,
    "The loop moves sideways while wholly inside the field region, which is much larger than the loop.",
    "线圈完全处在比它大得多的磁场区域中，并在其中平移。",
    "none",
    "Although the loop moves through the field, the flux through it stays the same, so no current flows.",
    "线圈虽在磁场中运动，但穿过它的磁通量不变，所以没有电流。",
  ),
  senseCase(
    into,
    "The loop is held still while the field grows stronger.",
    "线圈静止不动，磁场逐渐增强。",
    "acw",
    "The flux into the page grows, so the induced field inside the loop points out of the page: an anticlockwise current.",
    "向里的磁通量增大，所以线圈内的感应磁场向外：逆时针电流。",
  ),
  senseCase(
    into,
    "The loop is held still while the field grows weaker.",
    "线圈静止不动，磁场逐渐减弱。",
    "cw",
    "The flux into the page falls, so the induced field inside the loop points into the page to keep it up: a clockwise current.",
    "向里的磁通量减小，感应磁场向里以维持它：顺时针电流。",
  ),
  senseCase(
    outOf,
    "The loop is held still while the field grows stronger.",
    "线圈静止不动，磁场逐渐增强。",
    "cw",
    "The flux out of the page grows, so the induced field inside the loop points into the page: a clockwise current.",
    "向外的磁通量增大，所以线圈内的感应磁场向里：顺时针电流。",
  ),
  senseCase(
    outOf,
    "The loop is held still while the field grows weaker.",
    "线圈静止不动，磁场逐渐减弱。",
    "acw",
    "The flux out of the page falls, so the induced field inside the loop points out of the page to keep it up: an anticlockwise current.",
    "向外的磁通量减小，感应磁场向外以维持它：逆时针电流。",
  ),
  senseCase(
    into,
    "The loop and the field are both steady; nothing changes.",
    "线圈静止，磁场也保持不变。",
    "none",
    "A steady field through a still loop gives a steady flux, and a steady flux induces nothing.",
    "静止线圈中的恒定磁场产生不变的磁通量，不变的磁通量不会产生感应电流。",
  ),
  senseCase(
    outOf,
    "The field fills only the right half of the page. The loop, half inside the field, slides up the page along the edge of the field.",
    "磁场只占纸面右半部分。线圈一半在磁场中，沿磁场边界向上滑动。",
    "none",
    "Sliding along the edge keeps the same area of the loop in the field, so the flux does not change and no current flows.",
    "沿边界滑动时，线圈处在磁场中的面积不变，磁通量不变，没有电流。",
  ),
];

const inducedSense = sortKP(
  "direction-of-the-induced-current",
  t("The direction of the induced current", "感应电流的方向"),
  t(
    `**Lenz's law**: the induced current flows so that its own magnetic field **opposes the change** of flux that causes it.
1. Is the flux through the loop growing, falling, or steady? If steady, there is no current.
2. If it grows, the induced field inside the loop points **against** the applied field; if it falls, **along** it.
3. Turn that field into a current with the right-hand rule: a current **anticlockwise** as you look at the loop makes a field pointing **towards you**, out of the page; **clockwise** makes one into the page.

A loop entering a field into the page: flux into the page grows, the induced field points out, so the current is anticlockwise.

> **Watch out.** The induced field opposes the **change**, not the field itself: when the flux falls, it points the same way as the applied field.`,
    `**楞次定律**：感应电流的方向，总是使它自己的磁场**阻碍**引起它的磁通量的**变化**。
1. 穿过线圈的磁通量是增大、减小还是不变？不变就没有电流。
2. 增大时，线圈内感应磁场与原磁场**反向**；减小时，与原磁场**同向**。
3. 用右手螺旋定则把磁场变为电流：从正面看线圈，**逆时针**电流产生**指向你**（垂直纸面向外）的磁场；**顺时针**电流产生向里的磁场。

线圈进入向里的磁场：向里的磁通量增大，感应磁场向外，电流为逆时针。

> **注意。** 感应磁场阻碍的是磁通量的**变化**，而不是磁场本身：磁通量减小时，感应磁场与原磁场同向。`,
  ),
  senseCategories,
  senseCases,
  t(
    "The induced field opposes the change: it pushes against growing flux and props up falling flux. ✓",
    "感应磁场阻碍变化：磁通量增大时与之反向，减小时与之同向。✓",
  ),
);

/** inductionGraphs is the topic of the emf and current of loops crossing fields and of flux graphs. */
export const inductionGraphs: TopicDef = {
  id: "induction-graphs",
  title: t("Induction: Graphs and Directions", "电磁感应：图像与方向"),
  summary: t(
    "Find the emf of a loop crossing a field region, read an emf from a graph of flux against time, and find the direction of an induced current.",
    "求线圈穿过磁场区域时的电动势，从磁通量–时间图像读出电动势，并判断感应电流的方向。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motional-emf"],
  encompasses: [],
  intro: t(
    `An emf appears only while the flux through a circuit **changes**. A loop sliding into a field, sitting inside it, and sliding out again shows all three cases: an emf, none, and an emf the other way.

Graphs make this plain: the emf is the slope of the flux graph, times the number of turns. Lenz's law then gives the direction of the current.`,
    `只有穿过电路的磁通量**变化**时才会产生电动势。线圈滑入磁场、停在磁场内部、再滑出磁场，三种情况都有：有电动势、没有电动势、方向相反的电动势。

图像让这一切一目了然：电动势等于磁通量图像的斜率乘匝数。再用楞次定律判断电流的方向。`,
  ),
  knowledgePoints: [loopCrossing, emfFromFluxGraph, inducedSense],
};

// Magnetic materials

type Magnetism = "ferro" | "para" | "dia";
const magnetismCategories: Record<Magnetism, Category> = {
  ferro: {
    name: t("Ferromagnetic: strongly attracted, and can be magnetized", "铁磁性：被强烈吸引，能被磁化"),
    not: t(
      "Ferromagnetic materials are pulled strongly by an ordinary magnet; only iron, nickel, cobalt and some alloys are.",
      "铁磁性物质会被普通磁铁强烈吸引；只有铁、镍、钴及某些合金如此。",
    ),
  },
  para: {
    name: t("Paramagnetic: weakly attracted", "顺磁性：被微弱地吸引"),
    not: t(
      "A paramagnetic material is drawn only weakly into a strong field, and keeps no magnetism of its own.",
      "顺磁性物质只被强磁场微弱地吸引，自身不保留磁性。",
    ),
  },
  dia: {
    name: t("Diamagnetic: weakly repelled", "抗磁性：被微弱地排斥"),
    not: t("A diamagnetic material is pushed weakly out of a strong field.", "抗磁性物质会被强磁场微弱地推开。"),
  },
};

const material = (en: string, zh: string, k: Magnetism, ren: string, rzh: string): Case<Magnetism> => ({
  q: t(`${en} How should the material be classed?`, `${zh}这种材料属于哪一类？`),
  k,
  reason: t(ren, rzh),
});

const materialCases: readonly Case<Magnetism>[] = [
  material(
    "A steel paper clip jumps to a fridge magnet held a centimetre away and then picks up a second clip by itself.",
    "钢制回形针被相距一厘米的冰箱贴磁铁吸过去，然后自己也能吸起另一个回形针。",
    "ferro",
    "A strong pull from a weak magnet, and magnetism kept in the clip: steel, mostly iron, is ferromagnetic.",
    "弱磁铁就能强烈吸引它，回形针还保留了磁性：钢主要是铁，属于铁磁性。",
  ),
  material(
    "A small rod of aluminium hung by a thread between the poles of a strong electromagnet turns slowly to lie along the field and is drawn very weakly towards the stronger part of the field; an ordinary magnet has no visible effect on it.",
    "用细线吊在强电磁铁两极之间的小铝棒慢慢转到沿磁场方向，并被微弱地拉向磁场较强处；普通磁铁对它没有明显作用。",
    "para",
    "Only a strong field pulls it, and only weakly: aluminium is paramagnetic.",
    "只有强磁场才能吸引它，而且很弱：铝是顺磁性的。",
  ),
  material(
    "A frog-sized blob of water can be made to float in the very strong field above a research magnet, pushed up out of the field.",
    "在研究用强磁铁上方极强的磁场中，一团青蛙大小的水可以被向上推离磁场而悬浮起来。",
    "dia",
    "Water is pushed out of a strong field: it is diamagnetic. The push is tiny, which is why it takes such a strong field to lift it.",
    "水被强磁场推开：它是抗磁性的。这种推力很小，所以要极强的磁场才能把它托起。",
  ),
  material(
    "Liquid oxygen poured between the poles of a strong magnet hangs there in a bridge between them instead of running through.",
    '把液态氧倒在强磁铁两极之间，它会在两极之间连成一座"桥"挂在那里，而不是流过去。',
    "para",
    "Liquid oxygen is drawn into the strong field, but needs a strong magnet to show it and keeps no magnetism: paramagnetic.",
    "液态氧被吸入强磁场中，但需要强磁铁才能显示出来，也不保留磁性：顺磁性。",
  ),
  material(
    "A sheet of nickel is pulled firmly onto a magnet, and a nickel needle stroked with the magnet becomes a magnet itself.",
    "镍片被磁铁牢牢吸住，用磁铁摩擦过的镍针自己也变成了磁铁。",
    "ferro",
    "A strong pull, and it can be magnetized: nickel is ferromagnetic.",
    "吸引很强，而且能被磁化：镍是铁磁性的。",
  ),
  material(
    "A copper rod hung between the poles of a strong electromagnet turns slowly to lie across the field and is pushed very weakly away from the strongest part of it.",
    "吊在强电磁铁两极之间的铜棒慢慢转到与磁场垂直的方向，并被微弱地推离磁场最强处。",
    "dia",
    "A weak push out of the field: copper is diamagnetic.",
    "被微弱地推出磁场：铜是抗磁性的。",
  ),
  material(
    "A coin made of cobalt alloy snaps onto a small magnet and stays magnetized afterwards.",
    "钴合金制成的硬币被小磁铁一下吸住，之后自己还带有磁性。",
    "ferro",
    "Strong attraction and lasting magnetism: cobalt is ferromagnetic.",
    "强吸引并保持磁性：钴是铁磁性的。",
  ),
  material(
    "A small piece of bismuth placed above a strong magnet is pushed up so strongly, for a diamagnetic substance, that a thin flake of it can hover.",
    "放在强磁铁上方的一小块铋被向上推开，就抗磁性物质而言推力相当大，薄片甚至能悬浮。",
    "dia",
    "It is repelled from the field: bismuth is the most strongly diamagnetic metal, though the push is still small.",
    "它被磁场排斥：铋是抗磁性最强的金属，但推力仍然很小。",
  ),
  material(
    "A platinum wire is drawn slightly into the gap of a powerful magnet, but a fridge magnet will not pick it up.",
    "铂丝会被强磁铁的极隙微弱地吸进去，但冰箱贴磁铁吸不起它。",
    "para",
    "A slight pull only in a strong field: platinum is paramagnetic.",
    "只在强磁场中受到微弱吸引：铂是顺磁性的。",
  ),
  material(
    "The core of a transformer, made of soft iron, is pulled hard by a magnet and is easily magnetized by the coil round it.",
    "变压器的软铁芯会被磁铁用力吸引，也很容易被绕在它上面的线圈磁化。",
    "ferro",
    "Iron is the classic ferromagnetic material: strongly attracted and easily magnetized.",
    "铁是典型的铁磁性物质：被强烈吸引，容易被磁化。",
  ),
  material(
    "A titanium rod hung in a strong field turns to lie along it and is drawn weakly in; a fridge magnet does nothing to it.",
    "吊在强磁场中的钛棒转到沿磁场方向，并被微弱地吸入；冰箱贴磁铁对它没有作用。",
    "para",
    "A weak pull into a strong field only: titanium is paramagnetic.",
    "只在强磁场中受到微弱吸引：钛是顺磁性的。",
  ),
  material(
    "A gold ring held between the poles of a strong electromagnet is pushed very weakly away from the strongest part of the field.",
    "把金戒指放在强电磁铁两极之间，它被微弱地推离磁场最强处。",
    "dia",
    "A weak push out of the field: gold is diamagnetic.",
    "被微弱地推出磁场：金是抗磁性的。",
  ),
];

const materialKinds = sortKP(
  "ferro-para-and-diamagnetism",
  t("Ferromagnetic, paramagnetic and diamagnetic", "铁磁性、顺磁性和抗磁性"),
  t(
    `Every material responds to a magnetic field, but in one of three ways:
- **ferromagnetic** materials, such as iron, nickel and cobalt, are **strongly attracted** and can be magnetized, because their atoms line up together in regions called domains;
- **paramagnetic** materials, such as aluminium, platinum and oxygen, are **weakly attracted**: their atoms line up a little with a strong field, and lose it when the field goes;
- **diamagnetic** materials, such as copper, gold, water and bismuth, are **weakly repelled**: the field induces in them a small opposing magnetism.

Only ferromagnetic materials are noticeably pulled by an everyday magnet; telling the other two apart takes a strong field.

> **Watch out.** "Not picked up by a magnet" does not mean "not magnetic": paramagnetic and diamagnetic materials still respond, just weakly.`,
    `所有物质都会对磁场有所反应，方式有三种：
- **铁磁性**物质，如铁、镍、钴，被**强烈吸引**，能被磁化，因为它们的原子在叫做磁畴的小区域里整齐排列；
- **顺磁性**物质，如铝、铂、氧，被**微弱地吸引**：在强磁场中原子稍稍转向磁场方向，磁场撤去后就恢复原状；
- **抗磁性**物质，如铜、金、水、铋，被**微弱地排斥**：磁场在它们内部感应出微弱的反向磁性。

只有铁磁性物质会被日常磁铁明显吸引；要区分另外两类，需要强磁场。

> **注意。**"吸不起来"并不等于"没有磁性"：顺磁性和抗磁性物质也有反应，只是很弱。`,
  ),
  magnetismCategories,
  materialCases,
  t(
    "Only iron, nickel, cobalt and their alloys are ferromagnetic; the rest are pulled or pushed only by strong fields. ✓",
    "只有铁、镍、钴及其合金是铁磁性的；其余物质只在强磁场中被吸引或排斥。✓",
  ),
);

const domainBank: readonly Situation[] = [
  {
    q: t(
      "An iron nail lies on a table. It is not a magnet, yet a magnet picks it up. Why?",
      "桌上的铁钉本身不是磁铁，却能被磁铁吸起。为什么？",
    ),
    a: t(
      "Its domains point every which way, but the magnet's field lines them up, making the nail a magnet that is attracted",
      "它的磁畴方向杂乱，磁铁的磁场使磁畴排列整齐，铁钉变成磁铁而被吸引",
    ),
    wrong: [
      {
        text: t("The nail has no domains until the magnet creates them", "磁铁靠近之前铁钉里没有磁畴"),
        why: t(
          "The domains are always there; in unmagnetized iron they simply point in random directions.",
          "磁畴一直存在；未磁化的铁中它们只是方向杂乱。",
        ),
      },
      {
        text: t("The magnet gives the nail an electric charge", "磁铁使铁钉带上了电荷"),
        why: t("Magnetic attraction does not need charge; it comes from the lined-up domains.", "磁吸引不需要电荷，它来自排列整齐的磁畴。"),
      },
      {
        text: t("Every metal is attracted to a magnet", "所有金属都会被磁铁吸引"),
        why: t(
          "Copper, aluminium and gold are not noticeably attracted; only ferromagnetic metals are.",
          "铜、铝、金都不会被明显吸引；只有铁磁性金属才会。",
        ),
      },
    ],
    reason: t(
      "In a ferromagnet each domain is already magnetized; an outside field turns or grows the domains along it, so their fields add up.",
      "铁磁体中每个磁畴本身已经磁化；外磁场使磁畴转向或扩大到沿磁场方向，它们的磁场就叠加起来。",
    ),
  },
  {
    q: t(
      "A bar magnet is heated in a flame until it glows red, then cooled. What has happened to it?",
      "把条形磁铁在火焰中烧到发红后冷却。它发生了什么变化？",
    ),
    a: t("It has lost its magnetism: above the Curie temperature the domains are scrambled", "它失去了磁性：超过居里温度后磁畴被打乱"),
    wrong: [
      {
        text: t("It is a stronger magnet, as heat makes the atoms line up", "磁性更强，因为热使原子排列整齐"),
        why: t(
          "Heat jostles the atoms and destroys their alignment; it never lines them up.",
          "热使原子剧烈振动，破坏它们的整齐排列，而不会使它们排列整齐。",
        ),
      },
      {
        text: t("Its north and south poles have swapped", "南北极互换了"),
        why: t("Heating scrambles the domains at random; it does not reverse them neatly.", "加热把磁畴随机打乱，并不会整齐地反转它们。"),
      },
      {
        text: t("Nothing: magnetism cannot be changed by heat", "没有变化：热不能改变磁性"),
        why: t(
          "Above its Curie temperature, 770 °C for iron, a ferromagnet loses its magnetism.",
          "超过居里温度（铁约为 770 °C），铁磁体就失去磁性。",
        ),
      },
    ],
    reason: t(
      "Thermal motion overcomes the alignment of the domains; cooled without a field, they settle in random directions.",
      "热运动破坏了磁畴的整齐排列；在没有磁场时冷却，它们就停在杂乱的方向上。",
    ),
  },
  {
    q: t("A bar magnet is snapped in half. What do you get?", "把条形磁铁折成两半，会得到什么？"),
    a: t("Two smaller magnets, each with a north and a south pole", "两个小磁铁，各有一个 N 极和一个 S 极"),
    wrong: [
      {
        text: t("A separate north pole and a separate south pole", "一个单独的 N 极和一个单独的 S 极"),
        why: t("No one has ever found a single pole; every piece has both.", "从来没有人发现过单独的磁极；每一段都有两个极。"),
      },
      {
        text: t("Two pieces with no magnetism", "两段都没有磁性"),
        why: t("The domains inside are unchanged, so each half is still magnetized.", "内部的磁畴没有改变，所以每一半仍然有磁性。"),
      },
      {
        text: t("Two north poles that repel", "两个相互排斥的 N 极"),
        why: t(
          "New poles appear at the break: one piece gains a south pole, the other a north pole.",
          "断口处出现新的磁极：一段得到 S 极，另一段得到 N 极。",
        ),
      },
    ],
    reason: t(
      "A magnet is made of lined-up domains, each a tiny magnet; breaking it leaves each piece made of the same lined-up domains, with poles at both ends.",
      "磁铁由整齐排列的磁畴组成，每个磁畴都是小磁铁；折断后每段仍由同样排列的磁畴组成，两端都有磁极。",
    ),
  },
  {
    q: t("Why is the core of an electromagnet made of soft iron rather than steel?", "为什么电磁铁的铁芯用软铁而不用钢？"),
    a: t(
      "Soft iron is magnetized strongly by the coil and loses it as soon as the current stops",
      "软铁能被线圈强烈磁化，电流一断磁性就消失",
    ),
    wrong: [
      {
        text: t("Steel cannot be magnetized at all", "钢根本不能被磁化"),
        why: t(
          "Steel is ferromagnetic and is used for permanent magnets; it keeps its magnetism.",
          "钢是铁磁性的，常用来做永磁体；它会保留磁性。",
        ),
      },
      {
        text: t("Soft iron is a better conductor of current", "软铁导电性更好"),
        why: t("The core does not carry the current; it strengthens the field of the coil.", "铁芯并不通电流，它的作用是增强线圈的磁场。"),
      },
      {
        text: t("Soft iron keeps its magnetism after the current stops", "电流断开后软铁仍保持磁性"),
        why: t(
          "That is just what an electromagnet must not do: it must let go when switched off.",
          "电磁铁恰恰不能这样：断电后它必须松开。",
        ),
      },
    ],
    reason: t(
      "Domains in soft iron turn easily with the field and turn back easily; in steel they are hard to turn either way, which suits permanent magnets.",
      "软铁中的磁畴容易随磁场转向，也容易恢复；钢中的磁畴两方向都难转动，适合做永磁体。",
    ),
  },
  {
    q: t(
      "A steel needle is stroked many times in one direction with one pole of a magnet. What happens?",
      "用磁铁的一个极沿同一方向反复摩擦一根钢针，会怎样？",
    ),
    a: t("Its domains are lined up and it becomes a permanent magnet", "钢针的磁畴被排列整齐，变成永磁体"),
    wrong: [
      {
        text: t("It becomes charged by friction", "它因摩擦而带电"),
        why: t(
          "Rubbing with a magnet magnetizes; it does not leave a useful charge on a metal needle.",
          "用磁铁摩擦是使它磁化；金属针上并不会留下有用的电荷。",
        ),
      },
      {
        text: t("Nothing lasting: the needle loses any effect as soon as the magnet is taken away", "不会持久：磁铁拿开后作用立即消失"),
        why: t(
          "Steel keeps its domains lined up; that is why it is used for compass needles.",
          "钢能保持磁畴的排列，所以常用来做指南针的磁针。",
        ),
      },
      {
        text: t("It is magnetized, but only if stroked back and forth", "只有来回摩擦它才会被磁化"),
        why: t("Stroking back and forth undoes the alignment; it must be one way only.", "来回摩擦会抵消排列，必须朝同一方向。"),
      },
    ],
    reason: t(
      "Each stroke drags the needle's domains round to point the same way, and steel holds them there.",
      "每次摩擦都把钢针的磁畴拉向同一方向，钢使它们保持在那里。",
    ),
  },
  {
    q: t("Why is a copper coin not attracted by a fridge magnet?", "为什么冰箱贴磁铁吸不起铜币？"),
    a: t("Copper has no domains; it is only weakly diamagnetic", "铜没有磁畴；它只有微弱的抗磁性"),
    wrong: [
      {
        text: t("The coin is too heavy", "硬币太重了"),
        why: t(
          "Even a tiny copper flake is not attracted; the reason is the material, not the weight.",
          "再小的铜屑也不会被吸引；原因在于材料而不是重量。",
        ),
      },
      {
        text: t("Copper is a good conductor, so it carries the magnetism away", "铜是良导体，把磁性导走了"),
        why: t("Magnetism is not carried away by conduction; copper simply lacks domains.", "磁性不会被导走；只是铜没有磁畴。"),
      },
      {
        text: t("Copper is attracted, but only to the south pole", "铜会被吸引，但只被 S 极吸引"),
        why: t("Ferromagnetic materials are attracted by either pole; copper by neither.", "铁磁性物质被两个极都吸引；铜两个极都不吸引。"),
      },
    ],
    reason: t(
      "Only materials with domains, the ferromagnets, are strongly attracted; copper's response is a tiny push away.",
      "只有具有磁畴的铁磁性物质才会被强烈吸引；铜的反应是被微弱地推开。",
    ),
  },
  {
    q: t("A permanent magnet is dropped hard on the floor many times. What happens to it?", "把永磁体多次用力摔在地上，会怎样？"),
    a: t("It gets weaker, as the knocks jolt some domains out of line", "磁性变弱，因为撞击使一些磁畴偏离了原来的方向"),
    wrong: [
      {
        text: t("It gets stronger, as the knocks line up its domains", "磁性变强，因为撞击使磁畴排列整齐"),
        why: t("Random knocks scramble the alignment; they do not improve it.", "随机的撞击会打乱排列，而不会使它更整齐。"),
      },
      {
        text: t("Nothing: only heat can change a magnet", "没有变化：只有热才能改变磁铁"),
        why: t("Strong vibration also disturbs the domains.", "剧烈振动也会扰乱磁畴。"),
      },
      {
        text: t("Its poles reverse", "磁极反转"),
        why: t("Knocks scramble domains at random; they do not reverse them all together.", "撞击使磁畴随机混乱，不会使它们一起反转。"),
      },
    ],
    reason: t(
      "Like heat, violent jolts give the domains energy to turn at random, so their fields no longer add up so well.",
      "和加热一样，剧烈的撞击使磁畴获得能量随机转动，它们的磁场就不能很好地叠加了。",
    ),
  },
  {
    q: t(
      "Lava rich in iron minerals cools on the sea floor. Why do geologists find it magnetized in the direction of Earth's field at the time?",
      "富含铁矿物的熔岩在海底冷却。为什么地质学家发现它被磁化的方向是当时地磁场的方向？",
    ),
    a: t(
      "As it cooled through the Curie temperature, its domains set along Earth's field and were frozen in",
      '冷却经过居里温度时，磁畴沿地磁场方向排列并被"冻结"下来',
    ),
    wrong: [
      {
        text: t("The hot lava was a magnet that slowly weakened", "炽热的熔岩本来是磁铁，后来逐渐变弱"),
        why: t(
          "Above the Curie temperature it cannot be magnetized at all; it gains its magnetism on cooling.",
          "温度高于居里温度时它根本不能被磁化；磁性是冷却时获得的。",
        ),
      },
      {
        text: t("Sea water magnetizes all rocks", "海水使所有岩石磁化"),
        why: t("Sea water is not a source of a steady field; Earth's field is.", "海水不是恒定磁场的来源，地磁场才是。"),
      },
      {
        text: t("Iron minerals always point north whatever the field", "无论磁场如何，铁矿物总是指向北方"),
        why: t(
          "They line up with whatever field is present as they cool, which is how reversals of Earth's field are recorded.",
          "冷却时它们沿当时存在的磁场排列，地磁场的反转就是这样被记录下来的。",
        ),
      },
    ],
    reason: t(
      "Cooling in a field lines the domains up with that field; once cold, they stay, recording the field of that time.",
      "在磁场中冷却使磁畴沿该磁场排列；冷却后它们保持不变，记录下当时的磁场。",
    ),
  },
  {
    q: t(
      "A sensitive instrument is placed inside a closed box of soft iron. Why does this protect it from outside magnetic fields?",
      "把灵敏仪器放进软铁做的封闭盒子里。为什么这能使它免受外磁场干扰？",
    ),
    a: t(
      "Field lines prefer to run through the iron walls, so few pass through the space inside",
      "磁感线倾向于从铁壁中穿过，很少穿过内部空间",
    ),
    wrong: [
      {
        text: t("Iron blocks magnetic fields the way a wall blocks light", "铁像墙挡光一样挡住了磁场"),
        why: t("The field is not stopped; it is led round through the iron.", "磁场并没有被挡住，而是被引导从铁中绕过去。"),
      },
      {
        text: t("The iron box becomes charged and repels the field", "铁盒带电后排斥磁场"),
        why: t(
          "Charge does not repel a magnetic field; the iron's domains guide the field lines.",
          "电荷不会排斥磁场；是铁的磁畴引导了磁感线。",
        ),
      },
      {
        text: t("Any metal box would work as well", "任何金属盒都一样"),
        why: t(
          "Copper or aluminium hardly affect a steady field; it must be ferromagnetic.",
          "铜或铝几乎不影响恒定磁场；必须用铁磁性材料。",
        ),
      },
    ],
    reason: t(
      "Iron is easily magnetized, so the field passes through it far more readily than through air, and the space inside is left with little field.",
      "铁很容易被磁化，磁场穿过它比穿过空气容易得多，内部空间的磁场就很弱了。",
    ),
  },
  {
    q: t(
      "Why does an unmagnetized piece of iron not act as a magnet, although each of its domains is magnetized?",
      "未磁化的铁块中每个磁畴都是磁化的，为什么整块铁不表现出磁性？",
    ),
    a: t("The domains point in random directions, so their fields cancel overall", "磁畴方向杂乱，它们的磁场总体上相互抵消"),
    wrong: [
      {
        text: t("Its domains are too small to have any field", "磁畴太小，没有磁场"),
        why: t("Each domain is strongly magnetized; it is their directions that cancel.", "每个磁畴都强烈磁化；是它们的方向相互抵消。"),
      },
      {
        text: t("Its domains are all turned off until a magnet comes near", '磁铁靠近之前所有磁畴都是"关闭"的'),
        why: t(
          "Domains are never switched off below the Curie temperature; they are just disordered.",
          '在居里温度以下磁畴从不"关闭"，只是排列杂乱。',
        ),
      },
      {
        text: t("Iron is only magnetic when hot", "铁只有在热的时候才有磁性"),
        why: t("The opposite: heating above the Curie temperature removes ferromagnetism.", "正好相反：加热超过居里温度会使铁磁性消失。"),
      },
    ],
    reason: t(
      "A magnet is a piece in which most domains point the same way; in ordinary iron they are mixed and their fields add to almost nothing.",
      "磁铁是大多数磁畴指向同一方向的物体；在普通铁中磁畴混杂，磁场叠加后几乎为零。",
    ),
  },
  {
    q: t(
      "A compass is carried close to a large iron radiator. Why does its needle swing towards the radiator?",
      "把指南针拿到大铁暖气片旁边，为什么磁针会转向暖气片？",
    ),
    a: t(
      "The needle's own field magnetizes the iron, and the magnetized iron attracts the needle",
      "磁针自身的磁场使铁磁化，被磁化的铁吸引磁针",
    ),
    wrong: [
      {
        text: t("The radiator is a permanent magnet pointing north", "暖气片是指向北方的永磁体"),
        why: t(
          "Either end of the needle is attracted to unmagnetized iron, so the iron need not be a magnet.",
          "磁针的任何一端都会被未磁化的铁吸引，所以铁不必是磁铁。",
        ),
      },
      {
        text: t("Warm air pushes the needle", "热空气推动了磁针"),
        why: t("A cold radiator does the same; the cause is magnetic.", "冷的暖气片也一样；原因是磁性。"),
      },
      {
        text: t("Iron repels the far end of the needle", "铁排斥磁针的另一端"),
        why: t("Unmagnetized iron attracts either pole; it repels neither.", "未磁化的铁吸引任何一个极，不排斥任何一个极。"),
      },
    ],
    reason: t(
      "A magnet near unmagnetized iron induces a pole of the opposite kind facing it, so the two always attract.",
      "磁铁靠近未磁化的铁，会在铁上靠近它的一侧感应出异名磁极，所以两者总是相互吸引。",
    ),
  },
  {
    q: t(
      "Why are permanent magnets for motors made of hard magnetic materials such as steel or neodymium alloys?",
      "为什么电动机的永磁体用钢或钕合金等硬磁材料制造？",
    ),
    a: t(
      "Their domains are hard to turn, so they keep their magnetism against the fields and knocks of a working motor",
      "它们的磁畴难以转动，在运转电动机的磁场和振动中仍能保持磁性",
    ),
    wrong: [
      {
        text: t("They are easy to magnetize and to demagnetize", "它们容易磁化，也容易退磁"),
        why: t(
          "That describes soft magnetic materials, used for cores, not permanent magnets.",
          "这是软磁材料的特点，用于铁芯，而不是永磁体。",
        ),
      },
      {
        text: t("They conduct electricity better than iron", "它们比铁导电性好"),
        why: t("The magnet's job is to make a steady field, not to carry current.", "磁铁的作用是产生恒定磁场，而不是导电。"),
      },
      {
        text: t("They are not ferromagnetic, so they are not affected by the coil", "它们不是铁磁性的，所以不受线圈影响"),
        why: t("They are ferromagnetic; that is why they can be permanent magnets.", "它们是铁磁性的，所以才能做永磁体。"),
      },
    ],
    reason: t(
      "A permanent magnet must hold its domains in line against disturbing fields; hard magnetic materials resist being turned.",
      "永磁体必须在干扰磁场中保持磁畴的排列；硬磁材料不易被转动。",
    ),
  },
];

const domains = bankKP(
  "magnetic-domains",
  t("Magnetic domains", "磁畴"),
  t(
    `Each atom of iron acts as a tiny magnet. In regions called **domains**, typically less than a millimetre across, the atoms all point the same way, so each domain is strongly magnetized.
- In **unmagnetized** iron the domains point every which way and their fields cancel.
- An outside field makes the domains along it grow and others turn, so the iron becomes a magnet: this is why iron is attracted to a magnet, whichever pole.
- **Soft** iron lets its domains turn back when the field goes; **hard** materials such as steel keep them, making permanent magnets.
- Heating above the **Curie temperature** (about $770\\ ^\\circ\\mathrm{C}$ for iron) or hard knocks scramble the domains and destroy the magnetism.
- Breaking a magnet gives two magnets: there is no single pole.

> **Watch out.** Magnetizing iron does not create magnetism from nothing: it lines up domains that were already magnetized.`,
    `每个铁原子都像一个小磁铁。在叫做**磁畴**的小区域里（通常不到一毫米），原子都指向同一方向，所以每个磁畴都强烈磁化。
- **未磁化**的铁中，磁畴方向杂乱，磁场相互抵消。
- 外磁场使沿它方向的磁畴扩大，其他磁畴转向，铁就变成了磁铁：所以无论哪个磁极，都能吸引铁。
- **软**铁在磁场撤去后磁畴恢复原状；钢等**硬**磁材料能保持磁畴的排列，可做永磁体。
- 加热超过**居里温度**（铁约为 $770\\ ^\\circ\\mathrm{C}$）或剧烈撞击会打乱磁畴，使磁性消失。
- 把磁铁折断得到两个磁铁：不存在单独的磁极。

> **注意。** 磁化铁并不是凭空产生磁性：它只是把本来就已磁化的磁畴排列整齐。`,
  ),
  domainBank,
  t(
    "The answer explains the behaviour by how the domains are lined up, which is where all ferromagnetism comes from. ✓",
    "答案用磁畴的排列来解释现象，而铁磁性正是来源于此。✓",
  ),
);

type Dir4 = "right" | "up" | "left" | "down";
const dirAngle: Record<Dir4, number> = { right: 0, up: 90, left: 180, down: 270 };
const dirText: Record<Dir4, Text> = {
  right: t("to the right", "向右"),
  up: t("up the page", "向上"),
  left: t("to the left", "向左"),
  down: t("down the page", "向下"),
};

type Turn = "cw" | "acw" | "stable" | "unstable";
const turnCategories: Record<Turn, Category> = {
  cw: {
    name: t("It turns clockwise", "顺时针转动"),
    not: t("The torque turns the north pole the shorter way round towards the field direction.", "力矩使 N 极沿较近的方向转向磁场方向。"),
  },
  acw: {
    name: t("It turns anticlockwise", "逆时针转动"),
    not: t("The torque turns the north pole the shorter way round towards the field direction.", "力矩使 N 极沿较近的方向转向磁场方向。"),
  },
  stable: {
    name: t("It stays put, and returns if nudged", "保持不动，稍被推开会回来"),
    not: t("That needs the north pole to point along the field already.", "这要求 N 极本来就沿磁场方向。"),
  },
  unstable: {
    name: t("It stays put for now, but swings round if nudged", "暂时不动，稍被推开就会转过去"),
    not: t("That needs the north pole to point exactly against the field.", "这要求 N 极恰好逆着磁场方向。"),
  },
};

const needleCases: readonly { readonly field: Dir4; readonly north: Dir4 }[] = [
  { field: "right", north: "up" },
  { field: "up", north: "right" },
  { field: "right", north: "right" },
  { field: "left", north: "right" },
  { field: "down", north: "right" },
  { field: "left", north: "up" },
  { field: "up", north: "up" },
  { field: "up", north: "down" },
  { field: "left", north: "down" },
  { field: "down", north: "left" },
  { field: "down", north: "down" },
  { field: "right", north: "left" },
];

const needleTurn = (field: Dir4, north: Dir4): Turn => {
  const d = (dirAngle[field] - dirAngle[north] + 360) % 360;
  return d === 0 ? "stable" : d === 180 ? "unstable" : d === 90 ? "acw" : "cw";
};

const unitOf: Record<Dir4, Point> = { right: [1, 0], up: [0, -1], left: [-1, 0], down: [0, 1] };

const needleFigure = (field: Dir4, north: Dir4) => {
  const [fx, fy] = unitOf[field];
  const lines: string[] = [];
  for (const k of [-1, 0, 1]) {
    const [cx, cy] = [100 + -fy * k * 60, 90 + fx * k * 60];
    if (k === 0) continue;
    lines.push(
      `<path d="M${r2(cx - fx * 70)} ${r2(cy - fy * 70)} L${r2(cx + fx * 62)} ${r2(cy + fy * 62)}" stroke-width="1"/>`,
      arrowHead(cx + fx * 70, cy + fy * 70, fx, fy),
    );
  }
  const [nx, ny] = unitOf[north];
  const [px, py] = [-ny, nx];
  const tip: Point = [100 + nx * 40, 90 + ny * 40];
  const tail: Point = [100 - nx * 40, 90 - ny * 40];
  const side1: Point = [100 + px * 8, 90 + py * 8];
  const side2: Point = [100 - px * 8, 90 - py * 8];
  const body = [
    ...lines,
    `<polygon points="${tip.join(",")} ${side1.join(",")} ${side2.join(",")}" fill="currentColor"/>`,
    `<polygon points="${tail.join(",")} ${side1.join(",")} ${side2.join(",")}"/>`,
    `<circle cx="100" cy="90" r="2.5" fill="currentColor" stroke="none"/>`,
    label(100 + nx * 32 + px * 18, 90 + ny * 32 + py * 18 + 4.5, "N"),
    label(100 + fy * 60 + fx * 82 + (fx === 0 ? 12 : 0), 90 - fx * 60 + fy * 82 + (fy === 0 ? -6 : 4.5), "B"),
  ].join("");
  return fig(
    svg(200, 180, body),
    `A compass needle on a pivot in a uniform magnetic field pointing ${dirText[field].en}; the needle's north end, the filled half, points ${dirText[north].en}.`,
    `转轴上的小磁针处在方向${dirText[field]["zh-CN"]}的匀强磁场中；磁针的 N 端（涂黑的一半）指${dirText[north]["zh-CN"]}。`,
  );
};

const dipoleInField: KnowledgePointDef = {
  id: "magnetic-dipole-in-a-uniform-field",
  title: t("A magnetic dipole in a uniform field", "匀强磁场中的磁偶极子"),
  explanation: t(
    `A compass needle, a bar magnet and a small loop of current are all **magnetic dipoles**. In a uniform field the forces on the two poles are equal and opposite, so there is no net force, but there is a **torque** that turns the north pole towards the direction of the field, the shorter way round.
- North pole across the field: it turns, clockwise or anticlockwise, to line up.
- North pole **along** the field: no torque, and a nudge brings it back: **stable** equilibrium.
- North pole exactly **against** the field: no torque either, but the slightest nudge lets it swing right round: **unstable** equilibrium.

> **Watch out.** A uniform field only turns a dipole; it does not pull it along. Only a field that changes from place to place gives a net force.`,
    `小磁针、条形磁铁和小电流环都是**磁偶极子**。在匀强磁场中，作用在两极上的力大小相等、方向相反，合力为零，但有一个**力矩**，使 N 极沿较近的方向转向磁场方向。
- N 极与磁场垂直：它会顺时针或逆时针转动，直到与磁场一致。
- N 极**沿**磁场方向：没有力矩，稍被推开会回来：**稳定**平衡。
- N 极恰好**逆着**磁场方向：也没有力矩，但稍一推动就会转过半圈：**不稳定**平衡。

> **注意。** 匀强磁场只会使磁偶极子转动，不会拉动它。只有各处不同的非匀强磁场才会产生合力。`,
  ),
  generate(rng) {
    const c = rng.cycle(needleCases);
    const k = needleTurn(c.field, c.north);
    const reasons: Record<Turn, Text> = {
      cw: t(
        "The north pole turns the shorter way towards the field, which here is a quarter turn clockwise.",
        "N 极沿较近的方向转向磁场，这里是顺时针转四分之一圈。",
      ),
      acw: t(
        "The north pole turns the shorter way towards the field, which here is a quarter turn anticlockwise.",
        "N 极沿较近的方向转向磁场，这里是逆时针转四分之一圈。",
      ),
      stable: t(
        "The north pole already points along the field: no torque, and a nudge produces a torque turning it back.",
        "N 极已经沿磁场方向：没有力矩，稍被推开就产生使它回来的力矩。",
      ),
      unstable: t(
        "The north pole points against the field: no torque at this instant, but any nudge produces a torque that swings it round.",
        "N 极逆着磁场：此刻没有力矩，但稍被推开就产生使它转过去的力矩。",
      ),
    };
    return {
      ...classify(
        rng,
        turnCategories,
        [
          {
            q: t(
              `A compass needle on a pivot is held in a uniform magnetic field pointing ${dirText[c.field].en}, with its north end pointing ${dirText[c.north].en}, as in the figure, and then let go. What does it do?`,
              `转轴上的小磁针处在方向${dirText[c.field]["zh-CN"]}的匀强磁场中，N 端指${dirText[c.north]["zh-CN"]}，如图所示，然后松手。它会怎样？`,
            ),
            k,
            reason: reasons[k],
          },
        ],
        t(
          "At rest at the end, the north pole points along the field, as a compass does. ✓",
          "最终静止时，N 极沿磁场方向，就像指南针一样。✓",
        ),
      ),
      figure: needleFigure(c.field, c.north),
    };
  },
};

/** magneticMaterials is the topic of how materials respond to magnetic fields, and of dipoles in fields. */
export const magneticMaterials: TopicDef = {
  id: "magnetic-materials",
  title: t("Magnetic Materials and Dipoles", "磁性材料与磁偶极子"),
  summary: t(
    "Class materials as ferromagnetic, paramagnetic or diamagnetic, explain magnetism by domains, and predict how a dipole turns in a uniform field.",
    "把材料分为铁磁性、顺磁性和抗磁性，用磁畴解释磁性，并预测磁偶极子在匀强磁场中怎样转动。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-fields-and-field-lines"],
  encompasses: [],
  intro: t(
    `Why does a magnet pick up a nail but not a coin? The answer is inside the material: in iron, atoms line up together in domains, and a magnet turns those domains to point its way.

Other materials respond too, only faintly, some drawn in and some pushed out. And every magnet, from a compass needle to a loop of current, turns in a field to line up with it.`,
    `为什么磁铁能吸起铁钉，却吸不起硬币？答案在材料内部：铁原子在磁畴中整齐排列，磁铁使这些磁畴转向它的方向。

其他材料也有反应，只是很微弱，有的被吸入，有的被推出。而每个磁体，从小磁针到电流环，在磁场中都会转动，与磁场方向一致。`,
  ),
  knowledgePoints: [materialKinds, domains, dipoleInField],
};

// Lens data and graphs

/** deg rounds an angle in radians to a tenth of a degree, as an exact value. */
const deg = (rad: number): Q => n(Math.round((rad * 1800) / Math.PI) / 10);
const sinD = (d: number) => Math.sin((d * Math.PI) / 180);

const reciprocalCases: readonly number[] = [2, 2.5, 4, 5, 6.25, 8, 10, 12.5, 16, 20, 25, 40];

const reciprocalGraph: KnowledgePointDef = {
  id: "focal-length-from-a-reciprocal-graph",
  title: t("The focal length from a graph of 1/dᵢ against 1/dₒ", "由 1/dᵢ–1/dₒ 图像求焦距"),
  explanation: t(
    `Measuring $d_o$ and $d_i$ for a converging lens gives a curve if plotted directly. The thin lens equation, rearranged,
$$\\frac{1}{d_i} = -\\frac{1}{d_o} + \\frac{1}{f},$$
says that a graph of $1/d_i$ against $1/d_o$ is a **straight line of slope $-1$**, and it cuts **both axes at $1/f$**. So read an intercept and take its reciprocal.

A line meeting the axes at $5\\ \\mathrm{m^{-1}}$: $f = 1/5\\ \\mathrm{m} = 0.2\\ \\mathrm{m} = 20\\ \\mathrm{cm}$.

> **Watch out.** The intercept is $1/f$, not $f$; with distances in metres it is in $\\mathrm{m^{-1}}$, so $f$ comes out in metres.`,
    `直接用 $d_o$ 与 $d_i$ 作图，会得到一条曲线。把薄透镜公式变形为
$$\\frac{1}{d_i} = -\\frac{1}{d_o} + \\frac{1}{f},$$
可知 $1/d_i$–$1/d_o$ 图像是**斜率为 $-1$ 的直线**，与**两条坐标轴的截距都是 $1/f$**。读出截距再取倒数即可。

直线与两轴交于 $5\\ \\mathrm{m^{-1}}$：$f = 1/5\\ \\mathrm{m} = 0.2\\ \\mathrm{m} = 20\\ \\mathrm{cm}$。

> **注意。** 截距是 $1/f$，不是 $f$；距离用米时截距的单位是 $\\mathrm{m^{-1}}$，求出的 $f$ 单位是米。`,
  ),
  generate(rng) {
    const P = rng.cycle(reciprocalCases);
    const f = n(100).div(n(P));
    const step = P / 4;
    const pts = [0.2, 0.4, 0.6, 0.8].map((k): Point => [P * k, P * (1 - k)]);
    return {
      ...quantityProblem({
        prompt: t(
          "Students measure the object and image distances for a converging lens and plot $1/d_i$ against $1/d_o$, both in $\\mathrm{m^{-1}}$, as in the figure. What is the focal length of the lens?",
          "学生测量一个会聚透镜的物距和像距，作出 $1/d_i$–$1/d_o$ 图像（单位都是 $\\mathrm{m^{-1}}$），如图所示。透镜的焦距是多少？",
        ),
        answer: f,
        unit: "cm",
        mistakes: [
          { value: n(P), why: t("The intercept is $1/f$; take its reciprocal.", "截距是 $1/f$，要取倒数。") },
          { value: f.div(n(100)), why: t("$1/P$ is in metres; turn it into centimetres.", "$1/P$ 的单位是米，要化成厘米。") },
        ],
        solution: withCheck(
          t(
            `The line meets both axes at $${show(n(P))}\\ \\mathrm{m^{-1}}$, which is $1/f$.\n\n$f = \\dfrac{1}{${show(n(P))}\\ \\mathrm{m^{-1}}} = ${show(f.div(n(100)))}\\ \\mathrm{m} = ${qty(f, "cm")}$.`,
            `直线与两轴都交于 $${show(n(P))}\\ \\mathrm{m^{-1}}$，即 $1/f$。\n\n$f = \\dfrac{1}{${show(n(P))}\\ \\mathrm{m^{-1}}} = ${show(f.div(n(100)))}\\ \\mathrm{m} = ${qty(f, "cm")}$。`,
          ),
          t(
            `Take the point $(${show(n(pts[1]![0]))},\\ ${show(n(pts[1]![1]))})$: $d_o = ${show(n(1).div(n(pts[1]![0])))}\\ \\mathrm{m}$ and $d_i = ${show(n(1).div(n(pts[1]![1])))}\\ \\mathrm{m}$, and $\\dfrac{1}{d_o} + \\dfrac{1}{d_i} = ${show(n(P))}\\ \\mathrm{m^{-1}} = \\dfrac{1}{f}$. ✓`,
            `取点 $(${show(n(pts[1]![0]))},\\ ${show(n(pts[1]![1]))})$：$d_o = ${show(n(1).div(n(pts[1]![0])))}\\ \\mathrm{m}$，$d_i = ${show(n(1).div(n(pts[1]![1])))}\\ \\mathrm{m}$，$\\dfrac{1}{d_o} + \\dfrac{1}{d_i} = ${show(n(P))}\\ \\mathrm{m^{-1}} = \\dfrac{1}{f}$。✓`,
          ),
        ),
      }),
      figure: fig(
        plot(
          {
            xMax: P * 1.25,
            xStep: step,
            yMin: 0,
            yMax: P * 1.25,
            yStep: step,
            xName: "(1/dₒ)/m⁻¹",
            yName: "(1/dᵢ)/m⁻¹",
            xLabelEvery: 2,
            yLabelEvery: 2,
          },
          [
            lineMark([
              [0, P],
              [P, 0],
            ]),
            ...pts.map((p) => pointMark(p)),
            pointMark([P, 0], `${P}`),
            pointMark([0, P], `${P}`),
          ],
        ),
        `A graph of 1/dᵢ against 1/dₒ, both in m⁻¹: measured points on a straight line falling from ${P} m⁻¹ on the vertical axis to ${P} m⁻¹ on the horizontal axis.`,
        `1/dᵢ 随 1/dₒ 变化的图像（单位都是 m⁻¹）：测量点落在一条直线上，直线从纵轴上的 ${P} m⁻¹ 下降到横轴上的 ${P} m⁻¹。`,
      ),
    };
  },
};

const magCases: readonly { readonly f: number; readonly a: number; readonly b: number }[] = [
  { f: 10, a: 2, b: 4 },
  { f: 12, a: 1.5, b: 3 },
  { f: 15, a: 2, b: 3 },
  { f: 20, a: 3, b: 4 },
  { f: 25, a: 2, b: 4 },
  { f: 30, a: 1.5, b: 3 },
  { f: 8, a: 2, b: 3 },
  { f: 40, a: 3, b: 4 },
  { f: 5, a: 2, b: 4 },
  { f: 50, a: 1.5, b: 3 },
  { f: 16, a: 2, b: 3 },
  { f: 24, a: 3, b: 4 },
];

const magnificationGraph: KnowledgePointDef = {
  id: "focal-length-from-a-magnification-graph",
  title: t("The focal length from a graph of magnification against dᵢ", "由放大率–像距图像求焦距"),
  explanation: t(
    `For a real image, the size of the magnification is $m = d_i/d_o$. Multiplying the thin lens equation by $d_i$ gives
$$\\frac{d_i}{d_o} + 1 = \\frac{d_i}{f}\\quad\\Longrightarrow\\quad m = \\frac{1}{f}\\,d_i - 1 .$$
So a graph of $m$ against $d_i$ is a **straight line of slope $1/f$**, cutting the $d_i$ axis at $d_i = f$ and passing through $m = 1$ at $d_i = 2f$.

Points $(20\\ \\mathrm{cm},\\ 1)$ and $(40\\ \\mathrm{cm},\\ 3)$: slope $= 2/20\\ \\mathrm{cm} = 0.1\\ \\mathrm{cm^{-1}}$, so $f = 10\\ \\mathrm{cm}$.

> **Watch out.** The focal length is the **reciprocal** of the slope, and at $m = 1$ the image distance is $2f$, not $f$.`,
    `成实像时，放大率的大小为 $m = d_i/d_o$。把薄透镜公式两边乘以 $d_i$，得
$$\\frac{d_i}{d_o} + 1 = \\frac{d_i}{f}\\quad\\Longrightarrow\\quad m = \\frac{1}{f}\\,d_i - 1 $$
所以 $m$–$d_i$ 图像是**斜率为 $1/f$ 的直线**，与 $d_i$ 轴交于 $d_i = f$，在 $d_i = 2f$ 处 $m = 1$。

两点 $(20\\ \\mathrm{cm},\\ 1)$ 与 $(40\\ \\mathrm{cm},\\ 3)$：斜率 $= 2/20\\ \\mathrm{cm} = 0.1\\ \\mathrm{cm^{-1}}$，所以 $f = 10\\ \\mathrm{cm}$。

> **注意。** 焦距是斜率的**倒数**；$m = 1$ 时像距是 $2f$，而不是 $f$。`,
  ),
  generate(rng) {
    const c = rng.cycle(magCases);
    const [xa, xb] = [n(c.f).mul(n(c.a)), n(c.f).mul(n(c.b))];
    const [ma, mb] = [n(c.a).sub(n(1)), n(c.b).sub(n(1))];
    const slope = mb.sub(ma).div(xb.sub(xa));
    const f = n(c.f);
    return {
      ...quantityProblem({
        prompt: t(
          `Students form real images with a converging lens and plot the size of the magnification $m$ against the image distance $d_i$. The line passes through $(${show(xa)}\\ \\mathrm{cm},\\ ${show(ma)})$ and $(${show(xb)}\\ \\mathrm{cm},\\ ${show(mb)})$. What is the focal length of the lens?`,
          `学生用会聚透镜成实像，作出放大率大小 $m$ 随像距 $d_i$ 变化的图像。直线经过 $(${show(xa)}\\ \\mathrm{cm},\\ ${show(ma)})$ 和 $(${show(xb)}\\ \\mathrm{cm},\\ ${show(mb)})$。透镜的焦距是多少？`,
        ),
        answer: f,
        unit: "cm",
        mistakes: [
          {
            value: f.mul(n(2)),
            why: t(
              "At $m = 1$ the image is at $2f$, so that value is twice the focal length.",
              "$m = 1$ 时像在 $2f$ 处，这个值是焦距的两倍。",
            ),
          },
          { value: slope, why: t("That is the slope, $1/f$; take its reciprocal.", "这是斜率 $1/f$，要取倒数。") },
        ],
        solution: withCheck(
          t(
            `Slope $= \\dfrac{${show(mb)} - ${show(ma)}}{${show(xb)} - ${show(xa)}} = ${show(slope)}\\ \\mathrm{cm^{-1}} = \\dfrac{1}{f}$.\n\n$f = \\dfrac{1}{${show(slope)}} = ${qty(f, "cm")}$.`,
            `斜率 $= \\dfrac{${show(mb)} - ${show(ma)}}{${show(xb)} - ${show(xa)}} = ${show(slope)}\\ \\mathrm{cm^{-1}} = \\dfrac{1}{f}$。\n\n$f = \\dfrac{1}{${show(slope)}} = ${qty(f, "cm")}$。`,
          ),
          t(
            `At $d_i = ${show(xa)}\\ \\mathrm{cm}$, $m = ${show(xa)}/${show(f)} - 1 = ${show(ma)}$, on the line; and the line meets $m = 0$ at $d_i = f$. ✓`,
            `$d_i = ${show(xa)}\\ \\mathrm{cm}$ 时，$m = ${show(xa)}/${show(f)} - 1 = ${show(ma)}$，正在直线上；直线在 $d_i = f$ 处与 $m = 0$ 相交。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: c.f * 5, xStep: c.f / 2, yMin: 0, yMax: 4, yStep: 0.5, xName: "dᵢ/cm", yName: "m", xLabelEvery: 2, yLabelEvery: 2 }, [
          lineMark([
            [c.f, 0],
            [c.f * 5, 4],
          ]),
          pointMark([xa.toNumber(), ma.toNumber()], `(${show(xa)}, ${show(ma)})`, "se"),
          pointMark([xb.toNumber(), mb.toNumber()], `(${show(xb)}, ${show(mb)})`, "se"),
        ]),
        `A graph of the magnification m against the image distance dᵢ in cm: a straight line through (${show(xa)} cm, ${show(ma)}) and (${show(xb)} cm, ${show(mb)}).`,
        `放大率 m 随像距 dᵢ（cm）变化的图像：一条经过（${show(xa)} cm，${show(ma)}）和（${show(xb)} cm，${show(mb)}）的直线。`,
      ),
    };
  },
};

const lensLabBank: readonly Situation[] = [
  {
    q: t(
      "Why do students plot $1/d_i$ against $1/d_o$ instead of $d_i$ against $d_o$?",
      "为什么学生作 $1/d_i$–$1/d_o$ 图像，而不作 $d_i$–$d_o$ 图像？",
    ),
    a: t("The reciprocals lie on a straight line, whose intercepts give $1/f$ directly", "倒数关系是一条直线，由截距可以直接得到 $1/f$"),
    wrong: [
      {
        text: t(
          "$d_i$ against $d_o$ is a straight line too, but the reciprocals are more accurate",
          "$d_i$–$d_o$ 也是直线，只是倒数更精确",
        ),
        why: t("$d_i$ against $d_o$ is a curve (a hyperbola), which is hard to fit.", "$d_i$–$d_o$ 是一条曲线（双曲线），难以拟合。"),
      },
      {
        text: t("Reciprocals remove all measurement errors", "取倒数能消除所有测量误差"),
        why: t(
          "Taking reciprocals changes no errors away; it only makes the relation linear.",
          "取倒数并不能消除误差，只是把关系变成线性。",
        ),
      },
      {
        text: t("The slope of that graph equals $f$", "那条图线的斜率等于 $f$"),
        why: t("The slope is $-1$; $f$ comes from the intercepts.", "斜率是 $-1$；$f$ 由截距得到。"),
      },
    ],
    reason: t(
      "A straight line can be checked by eye and fitted reliably; its intercepts are $1/f$.",
      "直线可以直观检验，也便于可靠地拟合；它的截距就是 $1/f$。",
    ),
  },
  {
    q: t(
      "How should a student find the position of the image on the screen as accurately as possible?",
      "怎样才能尽量准确地确定光屏上像的位置？",
    ),
    a: t(
      "Move the screen back and forth through the sharpest position and take the middle of the range where it looks sharp",
      "前后移动光屏越过最清晰的位置，取看起来清晰的范围的中点",
    ),
    wrong: [
      {
        text: t("Stop at the first position where an image appears", "在刚出现像的位置停下"),
        why: t(
          "The image comes into focus gradually; the first blurred image is not the sharp one.",
          "像是逐渐变清晰的；最先出现的模糊像不是清晰像。",
        ),
      },
      {
        text: t("Make the image as large as possible", "使像尽可能大"),
        why: t(
          "For a fixed object distance, the size of a sharp image is fixed; a larger blur is not the image.",
          "物距一定时，清晰像的大小是确定的；更大的光斑并不是像。",
        ),
      },
      {
        text: t("Measure from the edge of the lens holder", "从透镜架的边缘量起"),
        why: t("Distances are measured from the centre of the lens.", "距离要从透镜中心量起。"),
      },
    ],
    reason: t(
      "Judging sharpness has a range of uncertainty; approaching it from both sides and taking the middle reduces it.",
      "判断清晰程度有一定的不确定范围；从两侧逼近并取中点能减小误差。",
    ),
  },
  {
    q: t(
      "A student puts the object $5\\ \\mathrm{cm}$ from a lens of focal length $10\\ \\mathrm{cm}$ and cannot find any image on the screen. Why?",
      "学生把物体放在焦距为 $10\\ \\mathrm{cm}$ 的透镜前 $5\\ \\mathrm{cm}$ 处，在光屏上找不到像。为什么？",
    ),
    a: t(
      "Inside the focal length the image is virtual, on the same side as the object, and cannot be caught on a screen",
      "物体在焦点以内时成虚像，与物体在同侧，不能用光屏承接",
    ),
    wrong: [
      {
        text: t("The image is too far away for the bench", "像太远，超出了光具座"),
        why: t(
          "That happens just outside $f$; inside $f$ there is no real image at all.",
          "这种情况发生在物体略大于 $f$ 时；在 $f$ 以内根本没有实像。",
        ),
      },
      {
        text: t("The lens is diverging", "这是发散透镜"),
        why: t("A converging lens also gives a virtual image when the object is inside $f$.", "物体在 $f$ 以内时，会聚透镜也成虚像。"),
      },
      {
        text: t("The room is too bright", "房间太亮"),
        why: t("Brightness affects how clearly a real image shows, not whether one exists.", "亮度影响实像是否清楚，而不决定是否成实像。"),
      },
    ],
    reason: t(
      "Real images form only for $d_o > f$; for $d_o < f$ the rays leave diverging, so the image is virtual.",
      "只有 $d_o > f$ 时才成实像；$d_o < f$ 时出射光线发散，像是虚像。",
    ),
  },
  {
    q: t(
      "What is a quick way to estimate the focal length of a converging lens before the experiment?",
      "实验前怎样快速估计会聚透镜的焦距？",
    ),
    a: t(
      "Focus the image of a distant window or tree on a screen; the lens-to-screen distance is about $f$",
      "把远处窗户或树木的像清晰地成在屏上，透镜到屏的距离约等于 $f$",
    ),
    wrong: [
      {
        text: t("Measure the thickness of the lens", "测量透镜的厚度"),
        why: t(
          "Thickness alone does not give $f$; it also depends on the curvature and the glass.",
          "仅凭厚度不能得出 $f$，它还取决于曲率和玻璃。",
        ),
      },
      {
        text: t("Hold the lens against the object and measure the image", "把透镜贴着物体，测量像"),
        why: t(
          "With the object at the lens, the image is at the lens too; it tells nothing.",
          "物体贴着透镜时，像也在透镜处，得不到信息。",
        ),
      },
      {
        text: t("Put the object at $2f$ first", "先把物体放在 $2f$ 处"),
        why: t("That needs $f$ to be known already.", "这需要事先已知 $f$。"),
      },
    ],
    reason: t(
      "For a very distant object $1/d_o \\approx 0$, so $d_i \\approx f$.",
      "物体很远时 $1/d_o \\approx 0$，所以 $d_i \\approx f$。",
    ),
  },
  {
    q: t(
      "Half of the lens is covered with card during the experiment. What happens to the image on the screen?",
      "实验中用卡片遮住透镜的一半，光屏上的像会怎样？",
    ),
    a: t("The whole image is still there, but dimmer", "像仍然完整，只是变暗了"),
    wrong: [
      {
        text: t("Half of the image disappears", "像少了一半"),
        why: t(
          "Every part of the lens sends light from every point of the object to its image point.",
          "透镜的每一部分都把物体上每一点发出的光送到对应的像点。",
        ),
      },
      {
        text: t("The image moves to a new position", "像移到了新的位置"),
        why: t("The focal length is unchanged, so the image stays where it was.", "焦距不变，所以像的位置不变。"),
      },
      {
        text: t("No image forms at all", "根本不成像"),
        why: t("The uncovered half still focuses the light.", "未遮住的一半仍能会聚光线。"),
      },
    ],
    reason: t(
      "Covering part of the lens cuts the amount of light, not the set of rays that reach each image point.",
      "遮住部分透镜减少的是光的多少，而不是到达每个像点的光线所来自的物点。",
    ),
  },
  {
    q: t(
      "A student chooses object distances for the reciprocal graph. Which choice gives the best line?",
      "学生为倒数图像选择物距。哪种选择能得到最好的直线？",
    ),
    a: t("Several distances spread from about $1.5f$ to $5f$", "在约 $1.5f$ 到 $5f$ 之间分散选取多个物距"),
    wrong: [
      {
        text: t("Several distances all close to $2f$", "多个物距都接近 $2f$"),
        why: t("Clustered points fix one point well but not the line through them.", "集中在一处的点只能确定一个点，确定不了直线。"),
      },
      {
        text: t("Distances just over $f$", "略大于 $f$ 的物距"),
        why: t("There the image is very far away and hard to locate on the bench.", "那时像很远，在光具座上难以确定位置。"),
      },
      {
        text: t("Distances less than $f$", "小于 $f$ 的物距"),
        why: t("No real image forms there, so $d_i$ cannot be measured with a screen.", "那时不成实像，无法用光屏测量 $d_i$。"),
      },
    ],
    reason: t(
      "A spread of points along the line pins down its slope and intercepts, while keeping each image on the bench.",
      "沿直线分散的点能确定斜率和截距，同时每个像都落在光具座上。",
    ),
  },
  {
    q: t(
      "On a graph of $1/d_i$ against $1/d_o$, the two intercepts come out as $5.1\\ \\mathrm{m^{-1}}$ and $4.9\\ \\mathrm{m^{-1}}$. What should the student take as $1/f$?",
      "在 $1/d_i$–$1/d_o$ 图像上，两个截距分别为 $5.1\\ \\mathrm{m^{-1}}$ 和 $4.9\\ \\mathrm{m^{-1}}$。$1/f$ 应取多少？",
    ),
    a: t(
      "Their mean, $5.0\\ \\mathrm{m^{-1}}$, so $f = 20\\ \\mathrm{cm}$",
      "取平均值 $5.0\\ \\mathrm{m^{-1}}$，所以 $f = 20\\ \\mathrm{cm}$",
    ),
    wrong: [
      {
        text: t("Only the larger one, since it is more accurate", "只取较大的那个，因为它更准确"),
        why: t("Neither is more accurate; both estimate the same $1/f$.", "两者都估计同一个 $1/f$，没有哪个更准确。"),
      },
      {
        text: t("Their sum, $10\\ \\mathrm{m^{-1}}$", "取两者之和 $10\\ \\mathrm{m^{-1}}$"),
        why: t("Each intercept alone is $1/f$; they are not added.", "每个截距本身就是 $1/f$，不能相加。"),
      },
      {
        text: t("Neither: the experiment must be wrong", "都不取：实验一定有错"),
        why: t("Small differences are expected from measurement uncertainty.", "测量误差会带来微小差异，这是正常的。"),
      },
    ],
    reason: t(
      "In theory both intercepts are $1/f$; averaging two estimates reduces random error.",
      "理论上两个截距都是 $1/f$；对两个估计值取平均能减小偶然误差。",
    ),
  },
  {
    q: t(
      "In the lens experiment, which quantity is the independent variable that the student sets?",
      "在透镜实验中，学生设定的自变量是哪个量？",
    ),
    a: t("The object distance $d_o$", "物距 $d_o$"),
    wrong: [
      {
        text: t("The image distance $d_i$", "像距 $d_i$"),
        why: t(
          "$d_i$ is found by moving the screen until the image is sharp: it is measured, not set.",
          "$d_i$ 是移动光屏直到像清晰时测得的，是测量量而不是设定量。",
        ),
      },
      {
        text: t("The focal length $f$", "焦距 $f$"),
        why: t(
          "$f$ is a property of the lens, kept fixed; it is what the experiment finds.",
          "$f$ 是透镜的性质，保持不变，是实验要求的量。",
        ),
      },
      {
        text: t("The brightness of the lamp", "灯的亮度"),
        why: t("Brightness does not enter the lens equation and is kept steady.", "亮度不出现在透镜公式中，保持不变即可。"),
      },
    ],
    reason: t(
      "The student places the object at chosen distances and measures where each image forms.",
      "学生把物体放在选定的距离处，测量每次成像的位置。",
    ),
  },
  {
    q: t("How can a student measure the magnification of a real image on the screen?", "怎样测量光屏上实像的放大率？"),
    a: t("Measure the heights of the image and the object with a ruler and divide", "用刻度尺量出像和物体的高度，然后相除"),
    wrong: [
      {
        text: t("Divide the object distance by the image distance", "用物距除以像距"),
        why: t("The magnification is $d_i/d_o$, the other way up.", "放大率是 $d_i/d_o$，正好相反。"),
      },
      {
        text: t("Measure the brightness of the image", "测量像的亮度"),
        why: t("Brightness is not the ratio of sizes.", "亮度不是大小的比值。"),
      },
      {
        text: t("Read it off the lens", "从透镜上读出"),
        why: t("The magnification depends on where the object is, not only on the lens.", "放大率取决于物体的位置，而不只取决于透镜。"),
      },
    ],
    reason: t(
      "Magnification is the ratio of image height to object height, which also equals $d_i/d_o$.",
      "放大率是像高与物高之比，也等于 $d_i/d_o$。",
    ),
  },
  {
    q: t(
      "Why is the experiment done with the room darkened and a bright, illuminated object?",
      "为什么实验要在较暗的房间里用明亮的发光物体进行？",
    ),
    a: t(
      "So that the image on the screen is bright against its surroundings and its sharpness can be judged",
      "使光屏上的像与周围相比更亮，便于判断是否清晰",
    ),
    wrong: [
      {
        text: t("Because a lens only works in the dark", "因为透镜只有在黑暗中才起作用"),
        why: t("A lens refracts light in any surroundings.", "透镜在任何环境中都会折射光。"),
      },
      {
        text: t("To change the focal length", "为了改变焦距"),
        why: t("The focal length does not depend on the room lighting.", "焦距与房间照明无关。"),
      },
      {
        text: t("To make the image virtual", "为了使像成为虚像"),
        why: t("Lighting does not decide whether an image is real or virtual.", "照明不决定像是实像还是虚像。"),
      },
    ],
    reason: t(
      "A faint image in a bright room is washed out; contrast makes the sharpest position easier to find.",
      "在明亮的房间里暗淡的像会被冲淡；对比度高时更容易找到最清晰的位置。",
    ),
  },
  {
    q: t(
      "Why can the focal length of a diverging lens not be found by the screen method alone?",
      "为什么不能只用光屏法测量发散透镜的焦距？",
    ),
    a: t(
      "A diverging lens forms only virtual images of real objects, which cannot be caught on a screen",
      "发散透镜对实物只成虚像，不能用光屏承接",
    ),
    wrong: [
      {
        text: t("Its focal length is infinite", "它的焦距是无穷大"),
        why: t("It has a finite, negative focal length.", "它的焦距是有限的负值。"),
      },
      {
        text: t("Its images are always too large for the screen", "它的像总是太大，光屏放不下"),
        why: t("Its images are smaller than the object and virtual.", "它的像比物体小，并且是虚像。"),
      },
      {
        text: t("It absorbs too much light", "它吸收的光太多"),
        why: t(
          "It is as transparent as a converging lens; the problem is that the image is virtual.",
          "它和会聚透镜一样透明；问题在于像是虚像。",
        ),
      },
    ],
    reason: t(
      "Rays leaving a diverging lens spread apart and never meet, so there is no real image; it is usually paired with a converging lens.",
      "从发散透镜射出的光线彼此分开，不会相交，没有实像；通常要与会聚透镜组合测量。",
    ),
  },
  {
    q: t("A student repeats each measurement of $d_i$ three times. Why?", "学生对每个 $d_i$ 都重复测量三次。为什么？"),
    a: t("To average out the random error in judging where the image is sharpest", "通过取平均减小判断最清晰位置时的偶然误差"),
    wrong: [
      {
        text: t("To remove a zero error of the metre rule", "为了消除米尺的零点误差"),
        why: t("A zero error is systematic; repeating the same reading does not remove it.", "零点误差是系统误差，重复读数不能消除它。"),
      },
      {
        text: t("To change the focal length each time", "为了每次改变焦距"),
        why: t("The lens and its focal length stay the same.", "透镜及其焦距保持不变。"),
      },
      {
        text: t("Because the image moves by itself", "因为像会自己移动"),
        why: t("The image stays put; it is the judgement of sharpness that varies.", "像不会移动，变化的是对清晰程度的判断。"),
      },
    ],
    reason: t(
      "Each judgement of sharpness differs slightly; the mean of repeats is more reliable.",
      "每次判断清晰程度都略有不同；重复测量的平均值更可靠。",
    ),
  },
];

const lensLab = bankKP(
  "designing-the-lens-experiment",
  t("Designing the lens experiment", "透镜实验的设计"),
  t(
    `To find the focal length of a converging lens on an optical bench:
- light an object (an illuminated cross or a bulb), place the lens, and move a **screen** until the image is **sharpest**; read $d_o$ and $d_i$ from the **centre** of the lens;
- set several object distances, spread between about $1.5f$ and $5f$ (a distant object gives a rough $f$ first);
- repeat each image position and average, approaching the sharp position from both sides;
- **linearize**: plot $1/d_i$ against $1/d_o$, a straight line with both intercepts $1/f$, or $m$ against $d_i$, slope $1/f$.

Objects inside $f$, and all objects for a diverging lens, give **virtual** images, which no screen can catch.

> **Watch out.** Read $d_i$ only when the image is sharp: a blurred patch of light on the screen is not the image.`,
    `在光具座上测量会聚透镜的焦距：
- 点亮物体（发光的十字或小灯），放好透镜，移动**光屏**直到像**最清晰**；从透镜**中心**读出 $d_o$ 和 $d_i$；
- 设定多个物距，分布在约 $1.5f$ 到 $5f$ 之间（可先用远处物体粗测 $f$）；
- 每个像的位置重复测量并取平均，从两侧逼近清晰位置；
- **线性化**：作 $1/d_i$–$1/d_o$ 图像，是两截距都为 $1/f$ 的直线；或作 $m$–$d_i$ 图像，斜率为 $1/f$。

物体在 $f$ 以内时，以及发散透镜对任何实物，都成**虚像**，光屏承接不到。

> **注意。** 只有像清晰时才读 $d_i$：光屏上模糊的光斑不是像。`,
  ),
  lensLabBank,
  t(
    "The answer follows from the lens equation and from how a sharp real image is found on a screen. ✓",
    "答案符合透镜公式，也符合在光屏上寻找清晰实像的方法。✓",
  ),
);

/** lensDataAndGraphs is the topic of finding a focal length from measurements and graphs. */
export const lensDataAndGraphs: TopicDef = {
  id: "lens-data-and-graphs",
  title: t("Lens Experiments and Graphs", "透镜实验与图像"),
  summary: t(
    "Find a focal length from a graph of 1/dᵢ against 1/dₒ or of magnification against image distance, and design the optical bench experiment.",
    "由 1/dᵢ–1/dₒ 图像或放大率–像距图像求焦距，并设计光具座实验。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-lens-equation"],
  encompasses: [],
  intro: t(
    `The thin lens equation can be tested on an optical bench with a lamp, a lens and a screen. Raw distances lie on a curve; plotted the right way, they fall on a straight line whose intercepts or slope give the focal length.

Choosing what to plot, which distances to set and how to judge a sharp image is the experimental side of optics.`,
    `薄透镜公式可以在光具座上用灯、透镜和光屏来检验。直接作出的距离关系是曲线；换一种方式作图，它们就落在一条直线上，由截距或斜率可得焦距。

选择作什么图、设定哪些距离、怎样判断像是否清晰，这就是光学实验的一面。`,
  ),
  knowledgePoints: [reciprocalGraph, magnificationGraph, lensLab],
};

// Diffraction gratings

const gratingNote = t("$d = 1/N$, with $N$ the number of lines per millimetre.", "$d = 1/N$，$N$ 为每毫米的刻线数。");

const angleCases: readonly { readonly N: number; readonly lam: number; readonly m: number }[] = [
  { N: 600, lam: 500, m: 1 },
  { N: 300, lam: 600, m: 2 },
  { N: 500, lam: 650, m: 1 },
  { N: 1000, lam: 450, m: 1 },
  { N: 400, lam: 550, m: 3 },
  { N: 800, lam: 600, m: 1 },
  { N: 250, lam: 500, m: 4 },
  { N: 600, lam: 450, m: 2 },
  { N: 100, lam: 600, m: 5 },
  { N: 1200, lam: 500, m: 1 },
  { N: 300, lam: 700, m: 3 },
  { N: 500, lam: 400, m: 2 },
];

const gratingAngle: KnowledgePointDef = {
  id: "angle-of-a-bright-line",
  title: t("The angle of a bright line", "亮线的衍射角"),
  explanation: t(
    `A **diffraction grating** has thousands of equally spaced slits. Light from neighbouring slits arrives in step when their path difference is a whole number of wavelengths:
$$d\\sin\\theta = m\\lambda,\\qquad m = 0, 1, 2, \\dots$$
where $d$ is the spacing of the slits. A grating with $N$ lines per millimetre has $d = 1/N\\ \\mathrm{mm}$; $600$ lines per mm gives $d = 1667\\ \\mathrm{nm}$. With so many slits, the bright lines are **sharp and bright**, far more so than with two slits.

$600$ lines per mm and $\\lambda = 500\\ \\mathrm{nm}$, first order: $\\sin\\theta = 500/1667 = 0.30$, $\\theta = 17.5^\\circ$.

> **Watch out.** At these angles $\\sin\\theta$ is not close to $\\tan\\theta$ or to $\\theta$ in radians: use the sine and the inverse sine.`,
    `**衍射光栅**有成千上万条等间距的狭缝。相邻狭缝的光程差为波长的整数倍时，光相互加强：
$$d\\sin\\theta = m\\lambda,\\qquad m = 0, 1, 2, \\dots$$
$d$ 为缝间距（光栅常量）。每毫米 $N$ 条刻线的光栅，$d = 1/N\\ \\mathrm{mm}$；每毫米 $600$ 条，$d = 1667\\ \\mathrm{nm}$。由于缝很多，亮线**又细又亮**，远胜双缝。

每毫米 $600$ 条、$\\lambda = 500\\ \\mathrm{nm}$、一级：$\\sin\\theta = 500/1667 = 0.30$，$\\theta = 17.5^\\circ$。

> **注意。** 在这样的角度下，$\\sin\\theta$ 与 $\\tan\\theta$、与弧度制的 $\\theta$ 都相差不小：要用正弦和反正弦。`,
  ),
  generate(rng) {
    const c = rng.cycle(angleCases);
    const x = (c.m * c.lam * c.N) / 1e6;
    const theta = deg(Math.asin(x));
    const order = ["", "first", "second", "third", "fourth", "fifth"][c.m];
    const orderZh = ["", "一", "二", "三", "四", "五"][c.m];
    return quantityProblem({
      prompt: t(
        `Light of wavelength $${c.lam}\\ \\mathrm{nm}$ falls normally on a grating with $${c.N}$ lines per millimetre. At what angle from the straight-through direction is the ${order}-order bright line?`,
        `波长为 $${c.lam}\\ \\mathrm{nm}$ 的光垂直照射每毫米 $${c.N}$ 条刻线的光栅。第${orderZh}级亮线与入射方向成多大角度？`,
      ),
      answer: theta,
      unit: "°",
      mistakes: [
        {
          value: deg(Math.atan(x)),
          why: t(
            "The condition is $d\\sin\\theta = m\\lambda$; that used the tangent.",
            "条件是 $d\\sin\\theta = m\\lambda$，这里误用了正切。",
          ),
        },
        ...(c.m > 1
          ? [
              {
                value: deg(Math.asin(x / c.m)),
                why: t("That is the first order; multiply $\\lambda$ by the order $m$.", "这是一级亮线；要用级次 $m$ 乘以 $\\lambda$。"),
              },
            ]
          : []),
      ],
      solution: withCheck(
        t(
          `${gratingNote.en} $d = \\dfrac{1}{${c.N}}\\ \\mathrm{mm} = ${show(n(1000000).div(n(c.N)))}\\ \\mathrm{nm}$.\n\n$\\sin\\theta = \\dfrac{m\\lambda}{d} = \\dfrac{${c.m} \\times ${c.lam}}{${show(n(1000000).div(n(c.N)))}} = ${show(n(x))}$, so $\\theta = ${qty(theta, "°")}$.`,
          `${gratingNote["zh-CN"]}$d = \\dfrac{1}{${c.N}}\\ \\mathrm{mm} = ${show(n(1000000).div(n(c.N)))}\\ \\mathrm{nm}$。\n\n$\\sin\\theta = \\dfrac{m\\lambda}{d} = \\dfrac{${c.m} \\times ${c.lam}}{${show(n(1000000).div(n(c.N)))}} = ${show(n(x))}$，所以 $\\theta = ${qty(theta, "°")}$。`,
        ),
        t(
          `$\\sin ${show(theta)}^\\circ = ${show(n(sinD(theta.toNumber()).toFixed(4)))}$, and $d\\sin\\theta = ${show(n(((1e6 / c.N) * sinD(theta.toNumber())).toFixed(0)))}\\ \\mathrm{nm} \\approx ${c.m} \\times ${c.lam}\\ \\mathrm{nm}$. ✓`,
          `$\\sin ${show(theta)}^\\circ = ${show(n(sinD(theta.toNumber()).toFixed(4)))}$，$d\\sin\\theta = ${show(n(((1e6 / c.N) * sinD(theta.toNumber())).toFixed(0)))}\\ \\mathrm{nm} \\approx ${c.m} \\times ${c.lam}\\ \\mathrm{nm}$。✓`,
        ),
      ),
    });
  },
};

const orderCases: readonly { readonly N: number; readonly lam: number; readonly total: boolean }[] = [
  { N: 600, lam: 500, total: false },
  { N: 300, lam: 600, total: true },
  { N: 500, lam: 650, total: false },
  { N: 1000, lam: 450, total: true },
  { N: 400, lam: 550, total: false },
  { N: 800, lam: 600, total: true },
  { N: 250, lam: 500, total: false },
  { N: 600, lam: 450, total: true },
  { N: 100, lam: 700, total: false },
  { N: 1200, lam: 500, total: true },
  { N: 200, lam: 640, total: true },
  { N: 500, lam: 400, total: false },
];

const highestOrder: KnowledgePointDef = {
  id: "highest-order-seen",
  title: t("The highest order seen", "能看到的最高级次"),
  explanation: t(
    `Since $\\sin\\theta$ cannot exceed $1$, the orders seen satisfy $m\\lambda < d$, that is
$$m < \\frac{d}{\\lambda}.$$
The highest order is the largest **whole number below** $d/\\lambda$. If $d/\\lambda$ is itself a whole number, that order would be at $90^\\circ$, along the grating, and is not seen. Counting both sides and the central line, the number of bright lines is $2m_{\\max} + 1$.

$600$ lines per mm, $500\\ \\mathrm{nm}$: $d/\\lambda = 1667/500 = 3.33$, so $m_{\\max} = 3$ and there are $7$ lines.

> **Watch out.** Round **down**, never to the nearest whole number, and remember the orders on both sides.`,
    `由于 $\\sin\\theta$ 不能大于 $1$，能看到的级次满足 $m\\lambda < d$，即
$$m < \\frac{d}{\\lambda}$$
最高级次是**小于** $d/\\lambda$ 的最大整数。若 $d/\\lambda$ 恰为整数，该级出现在 $90^\\circ$，沿光栅平面方向，看不到。算上两侧和中央亮线，亮线总数为 $2m_{\\max} + 1$。

每毫米 $600$ 条、$500\\ \\mathrm{nm}$：$d/\\lambda = 1667/500 = 3.33$，所以 $m_{\\max} = 3$，共 $7$ 条亮线。

> **注意。** 要**向下**取整，不能四舍五入；还要记得两侧都有亮线。`,
  ),
  generate(rng) {
    const c = rng.cycle(orderCases);
    const ratio = n(1000000).div(n(c.N)).div(n(c.lam));
    const floor = Math.floor(ratio.toNumber() + 1e-9);
    const exact = ratio.eq(n(floor));
    const mMax = exact ? floor - 1 : floor;
    const answer = c.total ? 2 * mMax + 1 : mMax;
    return quantityProblem({
      prompt: c.total
        ? t(
            `Light of wavelength $${c.lam}\\ \\mathrm{nm}$ falls normally on a grating with $${c.N}$ lines per millimetre. How many bright lines can be seen in all, counting the central one?`,
            `波长为 $${c.lam}\\ \\mathrm{nm}$ 的光垂直照射每毫米 $${c.N}$ 条刻线的光栅。连同中央亮线在内，一共能看到多少条亮线？`,
          )
        : t(
            `Light of wavelength $${c.lam}\\ \\mathrm{nm}$ falls normally on a grating with $${c.N}$ lines per millimetre. What is the highest order of bright line that can be seen?`,
            `波长为 $${c.lam}\\ \\mathrm{nm}$ 的光垂直照射每毫米 $${c.N}$ 条刻线的光栅。能看到的亮线最高是第几级？`,
          ),
      answer: n(answer),
      unit: "",
      mistakes: [
        ...(c.total
          ? [
              {
                value: n(mMax),
                why: t(
                  "That is the highest order; count the lines on both sides and the central one: $2m_{\\max} + 1$.",
                  "这是最高级次；要算两侧和中央的亮线：$2m_{\\max} + 1$。",
                ),
              },
              { value: n(2 * mMax), why: t("Include the central, zero-order line.", "要算上中央的零级亮线。") },
            ]
          : [
              {
                value: n(mMax + 1),
                why: exact
                  ? t(
                      "At $m = d/\\lambda$ the line would be at $90^\\circ$, along the grating, and is not seen.",
                      "$m = d/\\lambda$ 时亮线在 $90^\\circ$，沿光栅平面，看不到。",
                    )
                  : t(
                      "$\\sin\\theta$ would exceed $1$ for that order; round $d/\\lambda$ down.",
                      "该级次要求 $\\sin\\theta$ 大于 $1$；$d/\\lambda$ 要向下取整。",
                    ),
              },
            ]),
      ],
      solution: withCheck(
        t(
          `$d = \\dfrac{1}{${c.N}}\\ \\mathrm{mm} = ${show(n(1000000).div(n(c.N)))}\\ \\mathrm{nm}$, so $\\dfrac{d}{\\lambda} = \\dfrac{${show(n(1000000).div(n(c.N)))}}{${c.lam}} = ${show(ratio)}$.\n\n${exact ? `That is a whole number, whose line would be at $90^\\circ$, so $m_{\\max} = ${mMax}$.` : `The largest whole number below it is $m_{\\max} = ${mMax}$.`}${c.total ? ` Lines: $2 \\times ${mMax} + 1 = ${answer}$.` : ""}`,
          `$d = \\dfrac{1}{${c.N}}\\ \\mathrm{mm} = ${show(n(1000000).div(n(c.N)))}\\ \\mathrm{nm}$，所以 $\\dfrac{d}{\\lambda} = \\dfrac{${show(n(1000000).div(n(c.N)))}}{${c.lam}} = ${show(ratio)}$。\n\n${exact ? `这恰为整数，该级亮线在 $90^\\circ$，所以 $m_{\\max} = ${mMax}$。` : `小于它的最大整数为 $m_{\\max} = ${mMax}$。`}${c.total ? `亮线数：$2 \\times ${mMax} + 1 = ${answer}$。` : ""}`,
        ),
        t(
          `For $m = ${mMax}$, $\\sin\\theta = ${mMax} \\times ${c.lam}/${show(n(1000000).div(n(c.N)))} = ${show(n(mMax * c.lam).div(n(1000000).div(n(c.N))))} < 1$; for $m = ${mMax + 1}$ it would be $${show(n((mMax + 1) * c.lam).div(n(1000000).div(n(c.N))))} \\ge 1$. ✓`,
          `$m = ${mMax}$ 时，$\\sin\\theta = ${mMax} \\times ${c.lam}/${show(n(1000000).div(n(c.N)))} = ${show(n(mMax * c.lam).div(n(1000000).div(n(c.N))))} < 1$；$m = ${mMax + 1}$ 时为 $${show(n((mMax + 1) * c.lam).div(n(1000000).div(n(c.N))))} \\ge 1$。✓`,
        ),
      ),
    });
  },
};

const screenCases: readonly { readonly N: number; readonly L: number; readonly y: number; readonly m: number }[] = [
  { N: 600, L: 1, y: 32.8, m: 1 },
  { N: 300, L: 2, y: 39.8, m: 1 },
  { N: 500, L: 1.5, y: 46.3, m: 1 },
  { N: 400, L: 1.2, y: 49.9, m: 2 },
  { N: 800, L: 0.8, y: 30.1, m: 1 },
  { N: 250, L: 2.5, y: 78.6, m: 2 },
  { N: 1000, L: 0.5, y: 22.5, m: 1 },
  { N: 600, L: 0.6, y: 27.8, m: 1 },
  { N: 300, L: 1, y: 35, m: 2 },
  { N: 200, L: 2, y: 81.7, m: 3 },
  { N: 500, L: 1, y: 24.2, m: 1 },
  { N: 100, L: 3, y: 69, m: 4 },
];

const gratingFigure = (L: number, y: number, m: number) => {
  // y/L is drawn to scale: the screen stands 260 across unless the line would rise above 90, when it comes nearer.
  const ratio = y / (L * 100);
  const [gx, cy] = [40, 110];
  const h = Math.max(36, Math.min(90, ratio * 260));
  const sx = Math.round(gx + Math.min(260, 90 / ratio));
  const body = [
    `<path d="M${gx} 30 V190" stroke-width="2.5" stroke-dasharray="2 2"/>`,
    `<path d="M${sx} 20 V200" stroke-width="2"/>`,
    `<path d="M10 ${cy} H${gx}" />`,
    arrowHead(gx - 2, cy, 1, 0),
    `<path d="M${gx} ${cy} H${sx}" stroke-dasharray="4 4" stroke-width="1"/>`,
    `<path d="M${gx} ${cy} L${sx} ${r2(cy - h)}" />`,
    `<circle cx="${sx}" cy="${cy}" r="3" fill="currentColor" stroke="none"/>`,
    `<circle cx="${sx}" cy="${r2(cy - h)}" r="3" fill="currentColor" stroke="none"/>`,
    `<circle cx="${sx}" cy="${r2(cy + h)}" r="3" fill="currentColor" stroke="none"/>`,
    `<path d="M${sx + 14} ${cy} V${r2(cy - h)}" stroke-width="1"/>`,
    label(sx + 18, cy - h / 2 + 4, `${y} cm`, "start"),
    label(sx + 18, cy - h + 4, `m = ${m}`, "start"),
    label(sx + 18, cy + 4, "m = 0", "start"),
    `<path d="M${gx} 210 H${sx}" stroke-width="1"/>`,
    label((gx + sx) / 2, 226, `${L} m`),
    label(gx + 46, cy - 6, "θ"),
  ].join("");
  return fig(
    svg(400, 236, body),
    `A grating, drawn dashed, on the left and a screen ${L} m away on the right. The central bright line is straight ahead; the order-${m} line on the screen is ${y} cm from it, at angle θ from the grating.`,
    `左边虚线是光栅，右边 ${L} m 处是光屏。中央亮线在正前方；屏上第 ${m} 级亮线距中央亮线 ${y} cm，从光栅看与正前方成 θ 角。`,
  );
};

const wavelengthFromGrating: KnowledgePointDef = {
  id: "wavelength-from-a-grating",
  title: t("A wavelength measured with a grating", "用光栅测波长"),
  explanation: t(
    `To measure a wavelength, shine the light through a grating onto a screen a distance $L$ away and measure the distance $y$ from the central line to a bright line of order $m$.
1. The angle: $\\tan\\theta = y/L$.
2. The wavelength: $\\lambda = \\dfrac{d\\sin\\theta}{m}$.

With $600$ lines per mm, $L = 1.0\\ \\mathrm{m}$ and the first-order line $32.8\\ \\mathrm{cm}$ out: $\\theta = \\arctan 0.328 = 18.2^\\circ$, $\\lambda = 1667 \\times \\sin 18.2^\\circ = 519\\ \\mathrm{nm}$.

> **Watch out.** For a grating the angles are large: $y/L$ is $\\tan\\theta$, not $\\sin\\theta$, and the small-angle shortcut of the double slit gives a wrong answer.`,
    `测量波长时，让光通过光栅照到距离 $L$ 的光屏上，量出第 $m$ 级亮线到中央亮线的距离 $y$。
1. 角度：$\\tan\\theta = y/L$。
2. 波长：$\\lambda = \\dfrac{d\\sin\\theta}{m}$。

每毫米 $600$ 条、$L = 1.0\\ \\mathrm{m}$、一级亮线距中央 $32.8\\ \\mathrm{cm}$：$\\theta = \\arctan 0.328 = 18.2^\\circ$，$\\lambda = 1667 \\times \\sin 18.2^\\circ = 519\\ \\mathrm{nm}$。

> **注意。** 光栅的衍射角较大：$y/L$ 是 $\\tan\\theta$ 而不是 $\\sin\\theta$，用双缝的小角近似会得出错误结果。`,
  ),
  generate(rng) {
    const c = rng.cycle(screenCases);
    const d = 1e6 / c.N;
    const th = Math.atan(c.y / 100 / c.L);
    const lam = n(Math.round((d * Math.sin(th)) / c.m));
    const order = ["", "first", "second", "third", "fourth"][c.m];
    const orderZh = ["", "一", "二", "三", "四"][c.m];
    return {
      ...quantityProblem({
        prompt: t(
          `Light passes through a grating with $${c.N}$ lines per millimetre onto a screen $${c.L}\\ \\mathrm{m}$ away. The ${order}-order bright line is $${c.y}\\ \\mathrm{cm}$ from the central line. What is the wavelength of the light?`,
          `光通过每毫米 $${c.N}$ 条刻线的光栅照到 $${c.L}\\ \\mathrm{m}$ 外的光屏上。第${orderZh}级亮线距中央亮线 $${c.y}\\ \\mathrm{cm}$。光的波长是多少？`,
        ),
        answer: lam,
        unit: "nm",
        mistakes: [
          {
            value: n(Math.round((d * (c.y / 100 / c.L)) / c.m)),
            why: t(
              "That took $y/L$ as $\\sin\\theta$; it is $\\tan\\theta$, and the angle is too large to ignore the difference.",
              "这是把 $y/L$ 当作 $\\sin\\theta$；它是 $\\tan\\theta$，角度太大，差别不能忽略。",
            ),
          },
          ...(c.m > 1 ? [{ value: n(Math.round(d * Math.sin(th))), why: t("Divide by the order $m$.", "要除以级次 $m$。") }] : []),
        ],
        solution: withCheck(
          t(
            `$\\tan\\theta = \\dfrac{${show(n(c.y).div(n(100)))}}{${c.L}}$, so $\\theta = ${show(deg(th))}^\\circ$. $d = 1/${c.N}\\ \\mathrm{mm} = ${show(n(d.toFixed(1)))}\\ \\mathrm{nm}$.\n\n$\\lambda = \\dfrac{d\\sin\\theta}{m} = \\dfrac{${show(n(d.toFixed(1)))} \\times \\sin ${show(deg(th))}^\\circ}{${c.m}} \\approx ${qty(lam, "nm")}$.`,
            `$\\tan\\theta = \\dfrac{${show(n(c.y).div(n(100)))}}{${c.L}}$，所以 $\\theta = ${show(deg(th))}^\\circ$。$d = 1/${c.N}\\ \\mathrm{mm} = ${show(n(d.toFixed(1)))}\\ \\mathrm{nm}$。\n\n$\\lambda = \\dfrac{d\\sin\\theta}{m} = \\dfrac{${show(n(d.toFixed(1)))} \\times \\sin ${show(deg(th))}^\\circ}{${c.m}} \\approx ${qty(lam, "nm")}$。`,
          ),
          t(
            `The answer lies between $380$ and $780\\ \\mathrm{nm}$, in the visible range, and $${c.m} \\times ${show(lam)} / ${show(n(d.toFixed(1)))} = \\sin\\theta$ gives back $\\theta \\approx ${show(deg(th))}^\\circ$. ✓`,
            `答案在 $380$ 到 $780\\ \\mathrm{nm}$ 之间，属于可见光；由 $${c.m} \\times ${show(lam)} / ${show(n(d.toFixed(1)))} = \\sin\\theta$ 可得回 $\\theta \\approx ${show(deg(th))}^\\circ$。✓`,
          ),
        ),
      }),
      figure: gratingFigure(c.L, c.y, c.m),
    };
  },
};

/** diffractionGratings is the topic of the grating equation, the orders seen and measuring wavelengths. */
export const diffractionGratings: TopicDef = {
  id: "diffraction-gratings",
  title: t("Diffraction Gratings", "衍射光栅"),
  summary: t(
    "Find the angle of a bright line from a grating, the highest order seen, and a wavelength from measurements on a screen.",
    "求光栅亮线的衍射角、能看到的最高级次，并由光屏上的测量求波长。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["double-slit-interference"],
  encompasses: [],
  intro: t(
    `Two slits make soft, closely spaced fringes. Thousands of slits make sharp, bright lines spread far apart, one set for each wavelength. That is a **diffraction grating**, the heart of every spectrometer.

The same rule as for two slits, $d\\sin\\theta = m\\lambda$, now works at large angles, which makes gratings precise instruments for measuring wavelengths.`,
    `双缝产生柔和而密集的条纹。成千上万条缝则产生细而亮、分得很开的亮线，每种波长各有一组。这就是**衍射光栅**，各种光谱仪的核心。

与双缝相同的规律 $d\\sin\\theta = m\\lambda$，此时在大角度下成立，使光栅成为测量波长的精密仪器。`,
  ),
  knowledgePoints: [gratingAngle, highestOrder, wavelengthFromGrating],
};

// Refraction experiments and graphs

const sineCases: readonly { readonly x: number; readonly y: number; readonly swap: boolean }[] = [
  { x: 0.6, y: 0.9, swap: false },
  { x: 0.64, y: 0.8, swap: true },
  { x: 0.5, y: 0.8, swap: false },
  { x: 0.75, y: 0.9, swap: true },
  { x: 0.5, y: 0.7, swap: false },
  { x: 0.4, y: 0.8, swap: true },
  { x: 0.4, y: 0.7, swap: false },
  { x: 0.6, y: 0.78, swap: true },
  { x: 0.6, y: 0.87, swap: false },
  { x: 0.5, y: 0.9, swap: true },
  { x: 0.6, y: 0.81, swap: false },
  { x: 0.4, y: 0.66, swap: true },
];

const sineGraph: KnowledgePointDef = {
  id: "index-from-a-graph-of-sines",
  title: t("The refractive index from a graph of sines", "由正弦值图像求折射率"),
  explanation: t(
    `Students shine a ray into a glass block, measure the angle of incidence $\\theta_1$ in air and the angle of refraction $\\theta_2$ in the glass, and repeat for several angles. Snell's law, $\\sin\\theta_1 = n\\sin\\theta_2$, says:
- a graph of $\\sin\\theta_1$ (air) against $\\sin\\theta_2$ (glass) is a straight line through the origin with **slope $n$**;
- a graph the other way round, $\\sin\\theta_2$ against $\\sin\\theta_1$, has **slope $1/n$**.

A line through $(0.6,\\ 0.9)$ on the first graph: $n = 0.9/0.6 = 1.5$.

> **Watch out.** Check which sine is on which axis. Plotting the angles themselves does not give a straight line.`,
    `学生让光线射入玻璃砖，测量空气中的入射角 $\\theta_1$ 与玻璃中的折射角 $\\theta_2$，改变角度多次测量。由斯涅尔定律 $\\sin\\theta_1 = n\\sin\\theta_2$ 可知：
- $\\sin\\theta_1$（空气）–$\\sin\\theta_2$（玻璃）图像是过原点的直线，**斜率为 $n$**；
- 反过来作 $\\sin\\theta_2$–$\\sin\\theta_1$ 图像，**斜率为 $1/n$**。

第一种图像中直线经过 $(0.6,\\ 0.9)$：$n = 0.9/0.6 = 1.5$。

> **注意。** 要看清哪个正弦在哪条轴上。直接用角度作图得不到直线。`,
  ),
  generate(rng) {
    const c = rng.cycle(sineCases);
    const N = n(c.y).div(n(c.x));
    const [px, py] = c.swap ? [c.y, c.x] : [c.x, c.y];
    const slope = n(py).div(n(px));
    const [xn, yn] = c.swap ? ["sin θ₁", "sin θ₂"] : ["sin θ₂", "sin θ₁"];
    return {
      ...quantityProblem({
        prompt: c.swap
          ? t(
              "Students measure the angle of incidence $\\theta_1$ in air and the angle of refraction $\\theta_2$ in a transparent block, and plot $\\sin\\theta_2$ against $\\sin\\theta_1$, as in the figure. What is the refractive index of the block?",
              "学生测量空气中的入射角 $\\theta_1$ 和透明砖中的折射角 $\\theta_2$，作出 $\\sin\\theta_2$–$\\sin\\theta_1$ 图像，如图所示。透明砖的折射率是多少？",
            )
          : t(
              "Students measure the angle of incidence $\\theta_1$ in air and the angle of refraction $\\theta_2$ in a transparent block, and plot $\\sin\\theta_1$ against $\\sin\\theta_2$, as in the figure. What is the refractive index of the block?",
              "学生测量空气中的入射角 $\\theta_1$ 和透明砖中的折射角 $\\theta_2$，作出 $\\sin\\theta_1$–$\\sin\\theta_2$ 图像，如图所示。透明砖的折射率是多少？",
            ),
        answer: N,
        unit: "",
        mistakes: [
          {
            value: n(1).div(N),
            why: c.swap
              ? t("That is the slope, $1/n$, for this way round; take its reciprocal.", "这样作图时斜率是 $1/n$，要取倒数。")
              : t("The slope of this graph is $n$ itself, not $1/n$.", "这种图像的斜率就是 $n$，而不是 $1/n$。"),
          },
        ],
        solution: withCheck(
          t(
            `Slope $= \\dfrac{${show(n(py))}}{${show(n(px))}} = ${show(slope)}$. ${c.swap ? `Here the slope is $\\sin\\theta_2/\\sin\\theta_1 = 1/n$, so $n = 1/${show(slope)} = ${show(N)}$.` : `Here the slope is $\\sin\\theta_1/\\sin\\theta_2 = n$, so $n = ${show(N)}$.`}`,
            `斜率 $= \\dfrac{${show(n(py))}}{${show(n(px))}} = ${show(slope)}$。${c.swap ? `这里斜率为 $\\sin\\theta_2/\\sin\\theta_1 = 1/n$，所以 $n = 1/${show(slope)} = ${show(N)}$。` : `这里斜率为 $\\sin\\theta_1/\\sin\\theta_2 = n$，所以 $n = ${show(N)}$。`}`,
          ),
          t(
            `$n = ${show(N)}$ is greater than $1$, as it must be for light slowing in the block, and the ray bends towards the normal: $\\sin\\theta_2 < \\sin\\theta_1$. ✓`,
            `$n = ${show(N)}$ 大于 $1$，符合光在砖中变慢；光线向法线偏折：$\\sin\\theta_2 < \\sin\\theta_1$。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: 1, xStep: 0.1, yMin: 0, yMax: 1, yStep: 0.1, xName: xn, yName: yn, xLabelEvery: 2, yLabelEvery: 2 }, [
          lineMark([
            [0, 0],
            [Math.min(1, 1 / slope.toNumber()), Math.min(1, slope.toNumber())],
          ]),
          ...[0.25, 0.5, 0.75].map((k) => pointMark([px * k, py * k])),
          pointMark([px, py], `(${show(n(px))}, ${show(n(py))})`, "se"),
        ]),
        `A graph of ${yn} against ${xn}: measured points on a straight line through the origin and (${show(n(px))}, ${show(n(py))}).`,
        `${yn}–${xn} 图像：测量点落在过原点和（${show(n(px))}，${show(n(py))}）的直线上。`,
      ),
    };
  },
};

type DepthAsk = "apparent" | "real" | "index";
const depthCases: readonly { readonly ask: DepthAsk; readonly real: number; readonly n: string; readonly what: string }[] = [
  { ask: "apparent", real: 60, n: "4/3", what: "water" },
  { ask: "real", real: 24, n: "4/3", what: "water" },
  { ask: "apparent", real: 6, n: "3/2", what: "glass" },
  { ask: "index", real: 12, n: "3/2", what: "glass" },
  { ask: "apparent", real: 240, n: "4/3", what: "water" },
  { ask: "real", real: 45, n: "3/2", what: "glass" },
  { ask: "index", real: 15, n: "5/4", what: "oil" },
  { ask: "apparent", real: 4.8, n: "12/5", what: "diamond" },
  { ask: "real", real: 100, n: "4/3", what: "water" },
  { ask: "index", real: 9, n: "3/2", what: "glass" },
  { ask: "apparent", real: 20, n: "8/5", what: "glass" },
  { ask: "index", real: 36, n: "4/3", what: "water" },
];

const medium: Record<string, Text> = {
  water: t("water", "水"),
  glass: t("a glass block", "玻璃砖"),
  oil: t("a layer of clear oil", "一层透明油"),
  diamond: t("a diamond", "钻石"),
};

const apparentDepth: KnowledgePointDef = {
  id: "apparent-depth",
  title: t("Real and apparent depth", "实际深度与视深"),
  explanation: t(
    `Looking straight down into a medium of index $n$, an object at real depth $d$ appears raised, at the **apparent depth**
$$d' = \\frac{d}{n}.$$
Rays from the object bend away from the normal as they leave, so they seem to come from a point nearer the surface. A pool $2.0\\ \\mathrm{m}$ deep with $n = 4/3$ looks only $1.5\\ \\mathrm{m}$ deep. Measuring both depths is a simple way to find $n = d/d'$.

> **Watch out.** Divide by $n$; the apparent depth is always the **smaller** one. The formula holds only when looking almost straight down.`,
    `从正上方看折射率为 $n$ 的介质，实际深度为 $d$ 的物体看起来被抬高了，位于**视深**
$$d' = \\frac{d}{n}$$
处。物体发出的光离开介质时偏离法线，看起来像从离表面更近的一点发出。深 $2.0\\ \\mathrm{m}$、$n = 4/3$ 的水池看起来只有 $1.5\\ \\mathrm{m}$ 深。测出两个深度就能简便地求出 $n = d/d'$。

> **注意。** 要除以 $n$；视深总是**较小**的那个。这个公式只在几乎竖直向下看时成立。`,
  ),
  generate(rng) {
    const c = rng.cycle(depthCases);
    const N = n(c.n);
    const real = c.ask === "real" ? n(c.real).mul(N) : n(c.real);
    const app = real.div(N);
    const m = medium[c.what] ?? t("glass", "玻璃");
    const nText = show(N, 3);
    const answer = c.ask === "apparent" ? app : c.ask === "real" ? real : N;
    const unit = c.ask === "index" ? "" : "cm";
    const prompt =
      c.ask === "apparent"
        ? t(
            `A coin lies $${show(real)}\\ \\mathrm{cm}$ below the surface of ${m.en}, of refractive index $${c.n === "4/3" ? "4/3" : nText}$. Looking straight down, how deep does it appear?`,
            `一枚硬币在${m["zh-CN"]}（折射率 $${c.n === "4/3" ? "4/3" : nText}$）表面下 $${show(real)}\\ \\mathrm{cm}$ 处。竖直向下看，它看起来有多深？`,
          )
        : c.ask === "real"
          ? t(
              `Looking straight down into ${m.en}, of refractive index $${c.n === "4/3" ? "4/3" : nText}$, a mark on the bottom appears $${show(app)}\\ \\mathrm{cm}$ below the surface. How deep is it really?`,
              `竖直向下看${m["zh-CN"]}（折射率 $${c.n === "4/3" ? "4/3" : nText}$），底部的记号看起来在表面下 $${show(app)}\\ \\mathrm{cm}$ 处。它实际有多深？`,
            )
          : t(
              `A mark under ${m.en} $${show(real)}\\ \\mathrm{cm}$ thick appears, looking straight down, to be only $${show(app)}\\ \\mathrm{cm}$ below the top surface. What is the refractive index?`,
              `${m["zh-CN"]}厚 $${show(real)}\\ \\mathrm{cm}$，竖直向下看，其下的记号看起来只在上表面下 $${show(app)}\\ \\mathrm{cm}$ 处。折射率是多少？`,
            );
    const mistakes =
      c.ask === "apparent"
        ? [{ value: real.mul(N), why: t("The object appears raised, so divide by $n$.", "物体看起来被抬高，要除以 $n$。") }]
        : c.ask === "real"
          ? [
              {
                value: app.div(N),
                why: t("The real depth is the larger: multiply the apparent depth by $n$.", "实际深度较大：要用视深乘以 $n$。"),
              },
            ]
          : [
              {
                value: n(1).div(N),
                why: t("$n$ is real over apparent depth, which is more than $1$.", "$n$ 是实际深度除以视深，大于 $1$。"),
              },
            ];
    return quantityProblem({
      prompt,
      answer,
      unit,
      mistakes,
      solution: withCheck(
        t(
          c.ask === "apparent"
            ? `$d' = \\dfrac{d}{n} = \\dfrac{${show(real)}}{${nText}} = ${qty(app, "cm")}$.`
            : c.ask === "real"
              ? `$d = n\\,d' = ${nText} \\times ${show(app)} = ${qty(real, "cm")}$.`
              : `$n = \\dfrac{d}{d'} = \\dfrac{${show(real)}}{${show(app)}} = ${show(N, 3)}$.`,
          c.ask === "apparent"
            ? `$d' = \\dfrac{d}{n} = \\dfrac{${show(real)}}{${nText}} = ${qty(app, "cm")}$。`
            : c.ask === "real"
              ? `$d = n\\,d' = ${nText} \\times ${show(app)} = ${qty(real, "cm")}$。`
              : `$n = \\dfrac{d}{d'} = \\dfrac{${show(real)}}{${show(app)}} = ${show(N, 3)}$。`,
        ),
        t(
          `The apparent depth $${show(app)}\\ \\mathrm{cm}$ is less than the real depth $${show(real)}\\ \\mathrm{cm}$, by the factor $n = ${nText}$. ✓`,
          `视深 $${show(app)}\\ \\mathrm{cm}$ 小于实际深度 $${show(real)}\\ \\mathrm{cm}$，相差 $n = ${nText}$ 倍。✓`,
        ),
      ),
    });
  },
};

const layerCases: readonly { readonly n1: number; readonly a: number; readonly n2: number; readonly n3: number }[] = [
  { n1: 1, a: 40, n2: 1.5, n3: 1.33 },
  { n1: 1.33, a: 30, n2: 1.5, n3: 1 },
  { n1: 1, a: 50, n2: 1.5, n3: 1 },
  { n1: 1.5, a: 25, n2: 1.33, n3: 1 },
  { n1: 1, a: 60, n2: 1.33, n3: 1.5 },
  { n1: 1.2, a: 35, n2: 1.6, n3: 1.4 },
  { n1: 1, a: 30, n2: 2.4, n3: 1.33 },
  { n1: 1.33, a: 45, n2: 1, n3: 1.5 },
  { n1: 1.5, a: 20, n2: 1, n3: 1.33 },
  { n1: 1, a: 70, n2: 1.5, n3: 1.33 },
  { n1: 1.4, a: 40, n2: 1.2, n3: 1 },
  { n1: 1.6, a: 30, n2: 1.33, n3: 1.2 },
];

const layerFigure = (c: (typeof layerCases)[number]) => {
  const a2 = Math.asin((c.n1 * sinD(c.a)) / c.n2);
  const a3 = Math.asin((c.n1 * sinD(c.a)) / c.n3);
  const a1 = (c.a * Math.PI) / 180;
  const [y2, y3, y4] = [80, 140, 200];
  const xA = 110;
  const x0 = Math.max(25, xA - Math.tan(a1) * 60);
  const y0 = y2 - (xA - x0) / Math.tan(a1);
  const xB = xA + Math.tan(a2) * 60;
  const xC = Math.min(340, xB + Math.tan(a3) * 60);
  const yC = y3 + (xC - xB) / Math.tan(a3);
  const arc = (x: number, y: number, r: number, a: number, up: boolean) =>
    up
      ? `<path d="M${x} ${y - r} A${r} ${r} 0 0 0 ${r2(x - r * Math.sin(a))} ${r2(y - r * Math.cos(a))}" stroke-width="1"/>`
      : `<path d="M${r2(x)} ${y + r} A${r} ${r} 0 0 0 ${r2(x + r * Math.sin(a))} ${r2(y + r * Math.cos(a))}" stroke-width="1"/>`;
  const body = [
    `<rect x="20" y="${y2}" width="320" height="60" fill="currentColor" fill-opacity="0.08" stroke="none"/>`,
    `<rect x="20" y="${y3}" width="320" height="60" fill="currentColor" fill-opacity="0.16" stroke="none"/>`,
    `<path d="M20 ${y2} H340 M20 ${y3} H340" stroke-width="1"/>`,
    `<path d="M${r2(x0)} ${r2(y0)} L${xA} ${y2} L${r2(xB)} ${y3} L${r2(xC)} ${r2(yC)}" stroke-width="2"/>`,
    arrowHead((x0 + xA) / 2, (y0 + y2) / 2, xA - x0, y2 - y0),
    `<path d="M${xA} ${y2 - 40} V${y2 + 10} M${r2(xB)} ${y3 - 50} V${y3 + 40}" stroke-dasharray="4 3" stroke-width="1"/>`,
    arc(xA, y2, 24, a1, true),
    arc(xB, y3, 24, a3, false),
    label(r2(xA - Math.tan(a1) * 30 - 8), y2 - 26, "θ₁", "end"),
    label(r2(xB + Math.tan(a3) * 34 + 8), y3 + 40, "θ₃", "start"),
    label(332, y2 - 8, `n₁ = ${c.n1}`, "end"),
    label(28, y3 - 8, `n₂ = ${c.n2}`, "start"),
    label(28, y4 - 8, `n₃ = ${c.n3}`, "start"),
  ].join("");
  return fig(
    svg(360, 210, body),
    `A ray crosses three flat layers, of refractive indices ${c.n1}, ${c.n2} and ${c.n3} from top to bottom; it meets the first boundary at θ₁ = ${c.a}° and leaves into the bottom layer at angle θ₃.`,
    `一条光线依次穿过三层平行介质，自上而下折射率为 ${c.n1}、${c.n2}、${c.n3}；它以 θ₁ = ${c.a}° 射到第一个界面，进入最下层时与法线成 θ₃ 角。`,
  );
};

const parallelLayers: KnowledgePointDef = {
  id: "light-through-parallel-layers",
  title: t("Light through parallel layers", "光通过平行分层介质"),
  explanation: t(
    `When light crosses several flat, parallel layers, Snell's law holds at each boundary, and the angle of refraction at one boundary is the angle of incidence at the next. So
$$n_1\\sin\\theta_1 = n_2\\sin\\theta_2 = n_3\\sin\\theta_3 = \\dots$$
The quantity $n\\sin\\theta$ stays the same all the way through, and the angle in the last layer depends **only on the first and last media**, not on the layers between.

Air at $50^\\circ$ through a glass slab back into air leaves at $50^\\circ$ again, only shifted sideways.

> **Watch out.** You need not work through the middle layer; but using its index for the last layer is a mistake.`,
    `光穿过几层平行的平面介质时，每个界面上都遵从斯涅尔定律，而前一个界面的折射角就是后一个界面的入射角。所以
$$n_1\\sin\\theta_1 = n_2\\sin\\theta_2 = n_3\\sin\\theta_3 = \\dots$$
$n\\sin\\theta$ 始终不变，最后一层中的角度**只取决于第一层和最后一层介质**，与中间各层无关。

光从空气以 $50^\\circ$ 穿过玻璃板再回到空气，出射角仍是 $50^\\circ$，只是发生了侧移。

> **注意。** 不必逐层计算中间层；但把中间层的折射率当作最后一层的就错了。`,
  ),
  generate(rng) {
    const c = rng.cycle(layerCases);
    const k = c.n1 * sinD(c.a);
    const th3 = deg(Math.asin(k / c.n3));
    const th2 = deg(Math.asin(k / c.n2));
    return {
      ...quantityProblem({
        prompt: t(
          `A ray in a medium of refractive index $${c.n1}$ meets a flat layer of index $${c.n2}$ at $${c.a}^\\circ$ to the normal, crosses it, and enters a third medium of index $${c.n3}$, as in the figure. What angle does it make with the normal in the third medium?`,
          `光线在折射率为 $${c.n1}$ 的介质中，以与法线成 $${c.a}^\\circ$ 的角射到折射率为 $${c.n2}$ 的平行层上，穿过它后进入折射率为 $${c.n3}$ 的第三种介质，如图所示。光线在第三种介质中与法线成多大角？`,
        ),
        answer: th3,
        unit: "°",
        mistakes: [
          ...(th2.eq(th3)
            ? []
            : [
                {
                  value: th2,
                  why: t(
                    "That is the angle in the middle layer; carry on into the third medium.",
                    "这是中间层中的角度；还要继续进入第三种介质。",
                  ),
                },
              ]),
          ...(c.n1 === c.n3
            ? []
            : [
                {
                  value: n(c.a),
                  why: t(
                    "The angle comes back to $\\theta_1$ only if the last medium is the same as the first.",
                    "只有最后一种介质与第一种相同时，角度才回到 $\\theta_1$。",
                  ),
                },
              ]),
        ],
        solution: withCheck(
          t(
            `$n\\sin\\theta$ is the same in every layer: $n_3\\sin\\theta_3 = n_1\\sin\\theta_1 = ${c.n1} \\times \\sin ${c.a}^\\circ = ${show(n(k.toFixed(4)))}$.\n\n$\\sin\\theta_3 = \\dfrac{${show(n(k.toFixed(4)))}}{${c.n3}} = ${show(n((k / c.n3).toFixed(4)))}$, so $\\theta_3 = ${qty(th3, "°")}$.`,
            `每层中 $n\\sin\\theta$ 都相同：$n_3\\sin\\theta_3 = n_1\\sin\\theta_1 = ${c.n1} \\times \\sin ${c.a}^\\circ = ${show(n(k.toFixed(4)))}$。\n\n$\\sin\\theta_3 = \\dfrac{${show(n(k.toFixed(4)))}}{${c.n3}} = ${show(n((k / c.n3).toFixed(4)))}$，所以 $\\theta_3 = ${qty(th3, "°")}$。`,
          ),
          t(
            `Step by step: in the middle layer $\\theta_2 = ${show(th2)}^\\circ$, and $${c.n2} \\sin ${show(th2)}^\\circ = ${c.n3} \\sin ${show(th3)}^\\circ \\approx ${show(n(k.toFixed(3)))}$. ✓`,
            `逐层计算：中间层中 $\\theta_2 = ${show(th2)}^\\circ$，且 $${c.n2} \\sin ${show(th2)}^\\circ = ${c.n3} \\sin ${show(th3)}^\\circ \\approx ${show(n(k.toFixed(3)))}$。✓`,
          ),
        ),
      }),
      figure: layerFigure(c),
    };
  },
};

/** refractionExperimentsAndGraphs is the topic of refractive index from graphs, apparent depth and layered media. */
export const refractionExperimentsAndGraphs: TopicDef = {
  id: "refraction-experiments-and-graphs",
  title: t("Refraction: Experiments and Graphs", "折射：实验与图像"),
  summary: t(
    "Find a refractive index from a graph of sines, work with real and apparent depth, and follow a ray through parallel layers.",
    "由正弦值图像求折射率，计算实际深度与视深，并追踪光线穿过平行分层介质。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["snells-law"],
  encompasses: [],
  intro: t(
    `Snell's law is tested in the laboratory with a glass block and a protractor; plotting the sines of the angles turns the data into a straight line whose slope is the refractive index.

The same law explains why pools look shallow, and why a ray crossing a stack of layers ends up depending only on where it started and where it finished.`,
    `在实验室里，用玻璃砖和量角器就能检验斯涅尔定律；把角度的正弦值作图，数据就落在一条直线上，斜率就是折射率。

同一定律还能解释为什么水池看起来比实际浅，以及为什么光线穿过多层介质后，只与起点和终点所在的介质有关。`,
  ),
  knowledgePoints: [sineGraph, apparentDepth, parallelLayers],
};

// Beats

const beatCases: readonly { readonly f1: number; readonly f2: number; readonly t?: number }[] = [
  { f1: 440, f2: 444 },
  { f1: 256, f2: 260, t: 5 },
  { f1: 512, f2: 509 },
  { f1: 300, f2: 306, t: 2 },
  { f1: 880, f2: 875 },
  { f1: 196, f2: 198, t: 10 },
  { f1: 330, f2: 333.5 },
  { f1: 1000, f2: 1008, t: 0.5 },
  { f1: 262, f2: 259 },
  { f1: 392, f2: 395, t: 4 },
  { f1: 440, f2: 437.5 },
  { f1: 128, f2: 129, t: 30 },
];

const beatFrequency: KnowledgePointDef = {
  id: "beat-frequency",
  title: t("The beat frequency", "拍频"),
  explanation: t(
    `Two sounds of nearly equal frequencies $f_1$ and $f_2$ drift in and out of step. Where they are in step they add to a loud sound; half a beat later they cancel. The loudness rises and falls
$$f_{\\text{beat}} = |f_1 - f_2|$$
times a second, while the pitch heard is the average, $\\tfrac{1}{2}(f_1 + f_2)$.

Forks of $440\\ \\mathrm{Hz}$ and $444\\ \\mathrm{Hz}$ give $4$ beats a second; in $5\\ \\mathrm{s}$ that is $20$ beats.

> **Watch out.** The beat frequency is the **difference** of the frequencies, not their average or their sum.`,
    `两个频率 $f_1$、$f_2$ 很接近的声音时而同步、时而错开。同步时叠加成响亮的声音，过半拍后相互抵消。响度每秒起伏
$$f_{\\text{拍}} = |f_1 - f_2|$$
次，而听到的音高是平均值 $\\tfrac{1}{2}(f_1 + f_2)$。

$440\\ \\mathrm{Hz}$ 与 $444\\ \\mathrm{Hz}$ 的音叉每秒产生 $4$ 拍；$5\\ \\mathrm{s}$ 内共 $20$ 拍。

> **注意。** 拍频是两个频率之**差**，不是平均值，也不是和。`,
  ),
  generate(rng) {
    const c = rng.cycle(beatCases);
    const fb = n(c.f1).sub(n(c.f2)).abs();
    const avg = n(c.f1).add(n(c.f2)).div(n(2));
    if (c.t === undefined)
      return quantityProblem({
        prompt: t(
          `Two tuning forks of $${c.f1}\\ \\mathrm{Hz}$ and $${c.f2}\\ \\mathrm{Hz}$ are sounded together. What is the beat frequency?`,
          `频率为 $${c.f1}\\ \\mathrm{Hz}$ 和 $${c.f2}\\ \\mathrm{Hz}$ 的两个音叉同时发声。拍频是多少？`,
        ),
        answer: fb,
        unit: "Hz",
        mistakes: [
          {
            value: avg,
            why: t("That is the pitch heard; the beats come at the difference of the frequencies.", "这是听到的音高；拍频是两个频率之差。"),
          },
          { value: n(c.f1).add(n(c.f2)), why: t("Subtract the frequencies, do not add them.", "要把两个频率相减，而不是相加。") },
        ],
        solution: withCheck(
          t(`$f_{\\text{beat}} = |${c.f1} - ${c.f2}| = ${qty(fb, "Hz")}$.`, `$f_{\\text{拍}} = |${c.f1} - ${c.f2}| = ${qty(fb, "Hz")}$。`),
          t(
            `In $1\\ \\mathrm{s}$ one fork makes $${show(fb)}$ more vibrations than the other, so they fall in and out of step $${show(fb)}$ times. ✓`,
            `$1\\ \\mathrm{s}$ 内一个音叉比另一个多振动 $${show(fb)}$ 次，所以两者同步、错开 $${show(fb)}$ 次。✓`,
          ),
        ),
      });
    const count = fb.mul(n(c.t));
    return quantityProblem({
      prompt: t(
        `Two strings sound notes of $${c.f1}\\ \\mathrm{Hz}$ and $${c.f2}\\ \\mathrm{Hz}$ together for $${c.t}\\ \\mathrm{s}$. How many beats are heard in that time?`,
        `两根弦同时发出 $${c.f1}\\ \\mathrm{Hz}$ 和 $${c.f2}\\ \\mathrm{Hz}$ 的音，持续 $${c.t}\\ \\mathrm{s}$。这段时间内能听到多少拍？`,
      ),
      answer: count,
      unit: "",
      mistakes: [{ value: fb, why: t("That is the number of beats in one second; multiply by the time.", "这是每秒的拍数；要乘以时间。") }],
      solution: withCheck(
        t(
          `$f_{\\text{beat}} = |${c.f1} - ${c.f2}| = ${show(fb)}\\ \\mathrm{Hz}$, so in $${c.t}\\ \\mathrm{s}$ there are $${show(fb)} \\times ${c.t} = ${show(count)}$ beats.`,
          `$f_{\\text{拍}} = |${c.f1} - ${c.f2}| = ${show(fb)}\\ \\mathrm{Hz}$，所以 $${c.t}\\ \\mathrm{s}$ 内有 $${show(fb)} \\times ${c.t} = ${show(count)}$ 拍。`,
        ),
        t(
          `In $${c.t}\\ \\mathrm{s}$ the strings make $${show(n(c.f1).mul(n(c.t)))}$ and $${show(n(c.f2).mul(n(c.t)))}$ vibrations, which differ by $${show(count)}$. ✓`,
          `$${c.t}\\ \\mathrm{s}$ 内两弦分别振动 $${show(n(c.f1).mul(n(c.t)))}$ 次和 $${show(n(c.f2).mul(n(c.t)))}$ 次，相差 $${show(count)}$ 次。✓`,
        ),
      ),
    });
  },
};

/** UnknownForkCase is a known fork A and an unknown B giving `beats`, then one of them changed and the beats growing or shrinking. */
interface UnknownForkCase {
  readonly f0: number;
  readonly beats: number;
  readonly change: "tapeB" | "tightenB" | "fileB" | "waxA";
  readonly grow: boolean;
}

const unknownCases: readonly UnknownForkCase[] = [
  { f0: 256, beats: 4, change: "tapeB", grow: true },
  { f0: 256, beats: 4, change: "tapeB", grow: false },
  { f0: 440, beats: 3, change: "tightenB", grow: true },
  { f0: 440, beats: 3, change: "tightenB", grow: false },
  { f0: 512, beats: 6, change: "waxA", grow: true },
  { f0: 512, beats: 6, change: "waxA", grow: false },
  { f0: 384, beats: 5, change: "fileB", grow: false },
  { f0: 320, beats: 2, change: "tapeB", grow: true },
  { f0: 480, beats: 8, change: "waxA", grow: true },
  { f0: 288, beats: 3, change: "tightenB", grow: true },
  { f0: 341, beats: 4, change: "tapeB", grow: false },
  { f0: 426, beats: 5, change: "waxA", grow: false },
];

const changeText: Record<UnknownForkCase["change"], Text> = {
  tapeB: t(
    "A small piece of tape is stuck on a prong of fork B, which lowers its frequency slightly.",
    "在音叉 B 的一个叉股上贴一小块胶带，使它的频率略微降低。",
  ),
  tightenB: t(
    "Instead of fork B, the unknown is a guitar string B; its peg is turned to tighten it slightly, which raises its frequency.",
    "这里未知的 B 是一根吉他弦；把弦轴拧紧一点，使它的频率升高。",
  ),
  fileB: t(
    "The ends of the prongs of fork B are filed a little, which raises its frequency slightly.",
    "把音叉 B 叉股的末端锉去一点，使它的频率略微升高。",
  ),
  waxA: t(
    "A little wax is stuck on a prong of the known fork A, which lowers its frequency slightly.",
    "在已知音叉 A 的一个叉股上粘一点蜡，使它的频率略微降低。",
  ),
};

const unknownFromBeats: KnowledgePointDef = {
  id: "unknown-frequency-from-beats",
  title: t("An unknown frequency from beats", "由拍求未知频率"),
  explanation: t(
    `Beats with a known fork of $f_0$ tell how far an unknown frequency is from $f_0$, but not on which side: $n$ beats a second means $f = f_0 + n$ or $f_0 - n$. To decide, change one of them slightly and listen:
- if the change moves the two frequencies **apart**, the beats get **faster**;
- if it moves them **closer**, the beats get **slower**.

Loading a fork with tape or wax lowers its frequency; tightening a string or filing the prong ends raises it. A fork of $256\\ \\mathrm{Hz}$ and an unknown give $4$ beats; tape on the unknown makes them faster, so lowering it moved it away from $256$: it was already below, at $252\\ \\mathrm{Hz}$.

> **Watch out.** Ask which frequency was changed. Lowering the **known** fork has the opposite effect on your conclusion from lowering the unknown.`,
    `与频率为 $f_0$ 的已知音叉产生的拍，只能说明未知频率与 $f_0$ 相差多少，不能说明在哪一边：每秒 $n$ 拍说明 $f = f_0 + n$ 或 $f_0 - n$。要判断，就把其中一个稍加改变再听：
- 若改变使两频率**分开**，拍变**快**；
- 若使它们**靠近**，拍变**慢**。

给音叉贴胶带或粘蜡会降低频率；拧紧琴弦或锉去叉股末端会升高频率。$256\\ \\mathrm{Hz}$ 的音叉与未知音叉产生 $4$ 拍；给未知音叉贴胶带后拍变快，说明降低它使它远离 $256$：它原本就偏低，为 $252\\ \\mathrm{Hz}$。

> **注意。** 要看改变的是哪一个。降低**已知**音叉的频率，与降低未知音叉，推出的结论正好相反。`,
  ),
  generate(rng) {
    const c = rng.cycle(unknownCases);
    const onB = c.change !== "waxA";
    const d = c.change === "tapeB" || c.change === "waxA" ? -1 : 1;
    const sign = onB ? (c.grow ? d : -d) : c.grow ? -d : d;
    const fB = n(c.f0 + sign * c.beats);
    const other = n(c.f0 - sign * c.beats);
    return quantityProblem({
      prompt: t(
        `Fork A, of $${c.f0}\\ \\mathrm{Hz}$, sounded with an unknown B gives $${c.beats}$ beats per second. ${changeText[c.change].en} Sounded together again, they now beat ${c.grow ? "faster" : "more slowly"}. What was the frequency of B at first?`,
        `频率为 $${c.f0}\\ \\mathrm{Hz}$ 的音叉 A 与未知的 B 同时发声，每秒 $${c.beats}$ 拍。${changeText[c.change]["zh-CN"]}再同时发声，拍变得更${c.grow ? "快" : "慢"}了。B 原来的频率是多少？`,
      ),
      answer: fB,
      unit: "Hz",
      mistakes: [
        {
          value: other,
          why: t(
            "That is on the wrong side of A: decide whether the change moved the frequencies apart or together.",
            "这在 A 的另一侧：要判断这一改变使两频率分开还是靠近。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `B is $${c.f0} \\pm ${c.beats}$, that is $${c.f0 - c.beats}$ or $${c.f0 + c.beats}\\ \\mathrm{Hz}$. ${onB ? `B's frequency was ${d < 0 ? "lowered" : "raised"}` : "A's frequency was lowered"} and the beats got ${c.grow ? "faster, so the two moved apart" : "slower, so the two moved closer"}.\n\nSo B was ${sign < 0 ? "below" : "above"} A: $f_B = ${qty(fB, "Hz")}$.`,
          `B 为 $${c.f0} \\pm ${c.beats}$，即 $${c.f0 - c.beats}$ 或 $${c.f0 + c.beats}\\ \\mathrm{Hz}$。${onB ? `B 的频率${d < 0 ? "降低" : "升高"}了` : "A 的频率降低了"}，拍变${c.grow ? "快，说明两者分开了" : "慢，说明两者靠近了"}。\n\n所以 B ${sign < 0 ? "低于" : "高于"} A：$f_B = ${qty(fB, "Hz")}$。`,
        ),
        t(
          `Try the other value, $${show(other)}\\ \\mathrm{Hz}$: the same change would have made the beats ${c.grow ? "slower" : "faster"}, the opposite of what was heard. ✓`,
          `试另一个值 $${show(other)}\\ \\mathrm{Hz}$：同样的改变会使拍变${c.grow ? "慢" : "快"}，与听到的相反。✓`,
        ),
      ),
    });
  },
};

const tensionCases: readonly { readonly f: number; readonly f0: number; readonly k: string; readonly r: string }[] = [
  { f: 200, f0: 203, k: "1.0201", r: "1.01" },
  { f: 400, f0: 406, k: "1.0201", r: "1.01" },
  { f: 300, f0: 297, k: "0.9801", r: "0.99" },
  { f: 250, f0: 252, k: "1.0404", r: "1.02" },
  { f: 500, f0: 492, k: "0.9801", r: "0.99" },
  { f: 150, f0: 153, k: "1.0404", r: "1.02" },
  { f: 100, f0: 105, k: "1.21", r: "1.1" },
  { f: 440, f0: 434, k: "0.9801", r: "0.99" },
  { f: 320, f0: 325, k: "1.0201", r: "1.01" },
  { f: 200, f0: 195, k: "0.9604", r: "0.98" },
  { f: 350, f0: 360, k: "1.0404", r: "1.02" },
  { f: 256, f0: 260, k: "1.0201", r: "1.01" },
];

const tensionBeats: KnowledgePointDef = {
  id: "beats-after-changing-the-tension",
  title: t("Beats after changing a string's tension", "改变弦的张力后的拍"),
  explanation: t(
    `A string's wave speed is $v = \\sqrt{F/\\mu}$, and its frequency $f = v/2L$ is proportional to $v$. So the frequency goes as the **square root** of the tension:
$$\\frac{f'}{f} = \\sqrt{\\frac{F'}{F}} .$$
Musicians tune by listening to beats against a reference: as the string's frequency nears the reference, the beats slow and vanish.

A $200\\ \\mathrm{Hz}$ string against a $203\\ \\mathrm{Hz}$ fork gives $3$ beats. Raising the tension by $2.01\\%$ multiplies $f$ by $\\sqrt{1.0201} = 1.01$, to $202\\ \\mathrm{Hz}$: now $1$ beat.

> **Watch out.** A $4\\%$ rise in tension raises the frequency by only about $2\\%$, and too large a change can overshoot, giving beats again on the other side.`,
    `弦上的波速 $v = \\sqrt{F/\\mu}$，频率 $f = v/2L$ 与 $v$ 成正比。所以频率与张力的**平方根**成正比：
$$\\frac{f'}{f} = \\sqrt{\\frac{F'}{F}} $$
乐手调音时，听琴弦与标准音之间的拍：琴弦频率接近标准音时，拍变慢直至消失。

$200\\ \\mathrm{Hz}$ 的弦与 $203\\ \\mathrm{Hz}$ 的音叉产生 $3$ 拍。张力增大 $2.01\\%$，$f$ 乘以 $\\sqrt{1.0201} = 1.01$，变为 $202\\ \\mathrm{Hz}$：现在每秒 $1$ 拍。

> **注意。** 张力增大 $4\\%$，频率只升高约 $2\\%$；改变过大会调过头，在另一侧又出现拍。`,
  ),
  generate(rng) {
    const c = rng.cycle(tensionCases);
    const f2 = n(c.f).mul(n(c.r));
    const beats = f2.sub(n(c.f0)).abs();
    const wrongF = n(c.f).mul(n(c.k));
    const pct = n(c.k).sub(n(1)).mul(n(100));
    const raise = pct.sign() > 0;
    return quantityProblem({
      prompt: t(
        `A string vibrating at $${c.f}\\ \\mathrm{Hz}$ is sounded with a $${c.f0}\\ \\mathrm{Hz}$ tuning fork. Its tension is then ${raise ? "increased" : "decreased"} by $${show(pct.abs())}\\%$, with nothing else changed. How many beats per second are heard now?`,
        `一根频率为 $${c.f}\\ \\mathrm{Hz}$ 的弦与 $${c.f0}\\ \\mathrm{Hz}$ 的音叉同时发声。然后把弦的张力${raise ? "增大" : "减小"} $${show(pct.abs())}\\%$，其他不变。现在每秒听到几拍？`,
      ),
      answer: beats,
      unit: "Hz",
      mistakes: [
        {
          value: wrongF.sub(n(c.f0)).abs(),
          why: t(
            "The frequency goes as the square root of the tension, not in proportion to it.",
            "频率与张力的平方根成正比，而不是与张力成正比。",
          ),
        },
        {
          value: n(c.f).sub(n(c.f0)).abs(),
          why: t("That is the number of beats before the tension was changed.", "这是改变张力之前的拍数。"),
        },
      ],
      solution: withCheck(
        t(
          `$f' = f\\sqrt{\\dfrac{F'}{F}} = ${c.f} \\times \\sqrt{${c.k}} = ${c.f} \\times ${c.r} = ${show(f2)}\\ \\mathrm{Hz}$.\n\n$f_{\\text{beat}} = |${show(f2)} - ${c.f0}| = ${qty(beats, "Hz")}$.`,
          `$f' = f\\sqrt{\\dfrac{F'}{F}} = ${c.f} \\times \\sqrt{${c.k}} = ${c.f} \\times ${c.r} = ${show(f2)}\\ \\mathrm{Hz}$。\n\n$f_{\\text{拍}} = |${show(f2)} - ${c.f0}| = ${qty(beats, "Hz")}$。`,
        ),
        t(
          `$${c.r}^2 = ${c.k}$, the ratio of the tensions, and the ${raise ? "higher tension raised" : "lower tension lowered"} the pitch, as it should. ✓`,
          `$${c.r}^2 = ${c.k}$，正是张力之比；张力${raise ? "增大使音调升高" : "减小使音调降低"}，符合预期。✓`,
        ),
      ),
    });
  },
};

/** beats is the topic of beat frequencies, finding unknown frequencies and tuning by beats. */
export const beats: TopicDef = {
  id: "beats",
  title: t("Beats", "拍"),
  summary: t(
    "Find a beat frequency, use beats to find an unknown frequency, and predict the beats after a string's tension changes.",
    "求拍频，用拍求未知频率，并预测改变弦的张力后的拍。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["standing-waves"],
  encompasses: [],
  intro: t(
    `Sound two tuning forks of nearly the same pitch and you hear a steady throb: the sound swells and fades a few times a second. These **beats** are interference in time, the two waves drifting in and out of step.

Beats are how instruments are tuned, and how a small difference in frequency can be measured by ear.`,
    `让两个音高几乎相同的音叉同时发声，你会听到稳定的"嗡嗡"起伏：声音每秒强弱变化几次。这就是**拍**，是两列波在时间上的干涉，它们时而同步、时而错开。

乐器靠拍来调音，人耳也能借助拍测出频率的微小差别。`,
  ),
  knowledgePoints: [beatFrequency, unknownFromBeats, tensionBeats],
};

// Wave experiments and graphs

type Resonator = "string" | "open" | "closed";
const resonatorCases: readonly { readonly kind: Resonator; readonly v: number }[] = [
  { kind: "string", v: 120 },
  { kind: "closed", v: 340 },
  { kind: "open", v: 344 },
  { kind: "string", v: 80 },
  { kind: "closed", v: 336 },
  { kind: "string", v: 200 },
  { kind: "open", v: 340 },
  { kind: "string", v: 60 },
  { kind: "closed", v: 348 },
  { kind: "string", v: 150 },
  { kind: "open", v: 332 },
  { kind: "string", v: 240 },
];

const resonatorText: Record<Resonator, Text> = {
  string: t(
    "a stretched string fixed at both ends, at a fixed tension, changing its vibrating length $L$",
    "两端固定、张力不变的弦，改变其振动部分的长度 $L$",
  ),
  open: t("a tube open at both ends, using tubes of different lengths $L$", "两端开口的管，使用不同长度 $L$ 的管"),
  closed: t("a tube closed at one end, using tubes of different lengths $L$", "一端封闭的管，使用不同长度 $L$ 的管"),
};

const speedFromLengthGraph: KnowledgePointDef = {
  id: "wave-speed-from-a-graph-of-f-against-1-over-l",
  title: t("The wave speed from a graph of f against 1/L", "由 f–1/L 图像求波速"),
  explanation: t(
    `The fundamental frequency of a resonator depends on its length $L$:
- a string fixed at both ends, or a tube open at both ends: $f = \\dfrac{v}{2L}$;
- a tube closed at one end: $f = \\dfrac{v}{4L}$.

So a graph of $f$ against $1/L$ is a straight line through the origin with slope $v/2$ or $v/4$. Measure the slope, then $v = 2 \\times$ slope or $4 \\times$ slope.

A closed tube giving a slope of $85\\ \\mathrm{m/s}$: $v = 4 \\times 85 = 340\\ \\mathrm{m/s}$.

> **Watch out.** Use the factor for the right kind of resonator: $2$ for strings and open tubes, $4$ for closed tubes.`,
    `共振体的基频与长度 $L$ 有关：
- 两端固定的弦，或两端开口的管：$f = \\dfrac{v}{2L}$；
- 一端封闭的管：$f = \\dfrac{v}{4L}$。

所以 $f$–$1/L$ 图像是过原点的直线，斜率为 $v/2$ 或 $v/4$。测出斜率，则 $v = 2 \\times$ 斜率或 $4 \\times$ 斜率。

闭管得到斜率 $85\\ \\mathrm{m/s}$：$v = 4 \\times 85 = 340\\ \\mathrm{m/s}$。

> **注意。** 要用与共振体相应的系数：弦和开管为 $2$，闭管为 $4$。`,
  ),
  generate(rng) {
    const c = rng.cycle(resonatorCases);
    const factor = c.kind === "closed" ? 4 : 2;
    const slope = n(c.v).div(n(factor));
    const x = c.kind === "string" ? 4 : 2;
    const fx = slope.mul(n(x));
    const yMax = Math.ceil((fx.toNumber() * 1.25) / 100) * 100;
    return {
      ...quantityProblem({
        prompt: t(
          `Students measure the fundamental frequency $f$ of ${resonatorText[c.kind].en}, and plot $f$ against $1/L$, getting the line in the figure. What is the speed of the waves?`,
          `学生测量${resonatorText[c.kind]["zh-CN"]}时的基频 $f$，作出 $f$–$1/L$ 图像，得到图中的直线。波速是多少？`,
        ),
        answer: n(c.v),
        unit: "m/s",
        mistakes: [
          { value: slope, why: t("That is the slope; it equals $v$ divided by $2$ or $4$.", "这是斜率；它等于 $v$ 除以 $2$ 或 $4$。") },
          {
            value: slope.mul(n(6 - factor)),
            why:
              c.kind === "closed"
                ? t("A tube closed at one end has $f = v/4L$, so multiply by $4$.", "一端封闭的管 $f = v/4L$，要乘以 $4$。")
                : t("Here $f = v/2L$, so multiply by $2$, not $4$.", "这里 $f = v/2L$，要乘以 $2$，而不是 $4$。"),
          },
        ],
        solution: withCheck(
          t(
            `The line passes through $(${x}\\ \\mathrm{m^{-1}},\\ ${show(fx)}\\ \\mathrm{Hz})$, so its slope is $${show(fx)}/${x} = ${show(slope)}\\ \\mathrm{m/s}$.\n\nFor ${c.kind === "closed" ? "a closed tube $f = v/4L$" : c.kind === "open" ? "an open tube $f = v/2L$" : "a string $f = v/2L$"}, so $v = ${factor} \\times ${show(slope)} = ${qty(n(c.v), "m/s")}$.`,
            `直线经过 $(${x}\\ \\mathrm{m^{-1}},\\ ${show(fx)}\\ \\mathrm{Hz})$，斜率为 $${show(fx)}/${x} = ${show(slope)}\\ \\mathrm{m/s}$。\n\n${c.kind === "closed" ? "闭管 $f = v/4L$" : c.kind === "open" ? "开管 $f = v/2L$" : "弦 $f = v/2L$"}，所以 $v = ${factor} \\times ${show(slope)} = ${qty(n(c.v), "m/s")}$。`,
          ),
          t(
            `At $L = ${show(n(1).div(n(x)))}\\ \\mathrm{m}$: $f = \\dfrac{${c.v}}{${factor} \\times ${show(n(1).div(n(x)))}} = ${show(fx)}\\ \\mathrm{Hz}$, the point on the line. ✓`,
            `$L = ${show(n(1).div(n(x)))}\\ \\mathrm{m}$ 时：$f = \\dfrac{${c.v}}{${factor} \\times ${show(n(1).div(n(x)))}} = ${show(fx)}\\ \\mathrm{Hz}$，正是直线上的点。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: x * 1.25, xStep: x / 4, yMin: 0, yMax, yStep: yMax / 5, xName: "(1/L)/m⁻¹", yName: "f/Hz", xLabelEvery: 2 }, [
          lineMark([
            [0, 0],
            [x * 1.25, fx.toNumber() * 1.25],
          ]),
          ...[0.25, 0.5, 0.75].map((k) => pointMark([x * k, fx.toNumber() * k])),
          pointMark([x, fx.toNumber()], `(${x}, ${show(fx)})`, "se"),
        ]),
        `A graph of the fundamental frequency f in Hz against 1/L in m⁻¹: measured points on a straight line through the origin and (${x} m⁻¹, ${show(fx)} Hz).`,
        `基频 f（Hz）随 1/L（m⁻¹）变化的图像：测量点落在经过原点和（${x} m⁻¹，${show(fx)} Hz）的直线上。`,
      ),
    };
  },
};

const tubeCases: readonly { readonly f: number; readonly L1: number; readonly L2: number }[] = [
  { f: 512, L1: 16, L2: 49.2 },
  { f: 256, L1: 32.6, L2: 99.8 },
  { f: 384, L1: 21.1, L2: 64.8 },
  { f: 480, L1: 17.3, L2: 53.4 },
  { f: 320, L1: 25.2, L2: 78 },
  { f: 426, L1: 19.2, L2: 59.3 },
  { f: 288, L1: 28.4, L2: 87.4 },
  { f: 341, L1: 24.2, L2: 74.2 },
  { f: 400, L1: 20.9, L2: 63.9 },
  { f: 440, L1: 18.6, L2: 57.6 },
  { f: 500, L1: 16.8, L2: 51.8 },
  { f: 352, L1: 22.6, L2: 69.7 },
];

const tubeFigure = (L1: number, L2: number) => {
  const s = 2;
  const [x1, x2, top] = [80, 224, 24];
  const tube = (x: number, L: number, tag: string) =>
    [
      `<path d="M${x - 16} ${top} V${top + 210} H${x + 16} V${top}" stroke-width="1.5"/>`,
      `<rect x="${x - 15}" y="${r2(top + L * s)}" width="30" height="${r2(210 - L * s)}" fill="currentColor" fill-opacity="0.15" stroke="none"/>`,
      `<path d="M${x - 16} ${r2(top + L * s)} H${x + 16}" stroke-width="1"/>`,
      `<path d="M${x + 24} ${top} V${r2(top + L * s)}" stroke-width="1"/>`,
      arrowHead(x + 24, top + L * s, 0, 1),
      label(x + 30, top + (L * s) / 2 + 4, `${tag} = ${L} cm`, "start"),
    ].join("");
  return fig(
    svg(
      364,
      250,
      [
        tube(x1, L1, "L₁"),
        tube(x2, L2, "L₂"),
        `<path d="M${x1 - 12} 12 L${x1 + 12} 12 M${x2 - 12} 12 L${x2 + 12} 12" stroke-width="3"/>`,
      ].join(""),
    ),
    `Two settings of a resonance tube with a tuning fork held over the open top: the first resonance with the water ${L1} cm below the top, and the second with it ${L2} cm below.`,
    `共振管的两种状态，音叉放在开口的管口上方：第一次共振时水面在管口下 ${L1} cm，第二次共振时在 ${L2} cm。`,
  );
};

const resonanceTube: KnowledgePointDef = {
  id: "speed-of-sound-from-a-resonance-tube",
  title: t("The speed of sound from a resonance tube", "用共振管测声速"),
  explanation: t(
    `A tuning fork of frequency $f$ is held over a tube whose water level can be lowered. The air column, closed by the water, resonates loudly at lengths $L_1$ and $L_2$ about $\\lambda/4$ and $3\\lambda/4$ long. The antinode sits a little **above** the open top, by an end correction $e$, so
$$L_1 + e = \\frac{\\lambda}{4},\\qquad L_2 + e = \\frac{3\\lambda}{4} .$$
Subtracting removes $e$: $L_2 - L_1 = \\lambda/2$, so
$$v = f\\lambda = 2f(L_2 - L_1).$$

$512\\ \\mathrm{Hz}$ with $L_1 = 16.0\\ \\mathrm{cm}$ and $L_2 = 49.2\\ \\mathrm{cm}$: $v = 2 \\times 512 \\times 0.332 = 340\\ \\mathrm{m/s}$.

> **Watch out.** $v = 4fL_1$ ignores the end correction and comes out low; the difference of two lengths does not depend on it.`,
    `把频率为 $f$ 的音叉放在管口上方，管中水面可以降低。被水面封闭的空气柱在长度约为 $\\lambda/4$ 和 $3\\lambda/4$ 的 $L_1$、$L_2$ 处发生强烈共振。波腹位于开口**上方**一点，即有端点修正 $e$，所以
$$L_1 + e = \\frac{\\lambda}{4},\\qquad L_2 + e = \\frac{3\\lambda}{4} $$
两式相减消去 $e$：$L_2 - L_1 = \\lambda/2$，所以
$$v = f\\lambda = 2f(L_2 - L_1)$$

$512\\ \\mathrm{Hz}$，$L_1 = 16.0\\ \\mathrm{cm}$，$L_2 = 49.2\\ \\mathrm{cm}$：$v = 2 \\times 512 \\times 0.332 = 340\\ \\mathrm{m/s}$。

> **注意。** $v = 4fL_1$ 忽略了端点修正，结果偏小；两个长度之差与端点修正无关。`,
  ),
  generate(rng) {
    const c = rng.cycle(tubeCases);
    const diff = n(c.L2).sub(n(c.L1)).div(n(100));
    const v = n(2).mul(n(c.f)).mul(diff);
    const vr = n(Math.round(v.toNumber()));
    return {
      ...quantityProblem({
        prompt: t(
          `A $${c.f}\\ \\mathrm{Hz}$ tuning fork is held over a resonance tube while the water level is lowered. The first two loud resonances come when the water is $${c.L1}\\ \\mathrm{cm}$ and $${c.L2}\\ \\mathrm{cm}$ below the top. What is the speed of sound?`,
          `把 $${c.f}\\ \\mathrm{Hz}$ 的音叉放在共振管口上方，逐渐降低水面。前两次强烈共振出现在水面距管口 $${c.L1}\\ \\mathrm{cm}$ 和 $${c.L2}\\ \\mathrm{cm}$ 时。声速是多少？`,
        ),
        answer: vr,
        unit: "m/s",
        mistakes: [
          {
            value: n(Math.round(4 * c.f * (c.L1 / 100))),
            why: t(
              "That uses $L_1 = \\lambda/4$ and ignores the end correction; use the difference of the two lengths.",
              "这是用 $L_1 = \\lambda/4$，忽略了端点修正；要用两个长度之差。",
            ),
          },
          {
            value: n(Math.round(v.toNumber() / 2)),
            why: t("The two lengths differ by half a wavelength, not a whole one.", "两个长度相差半个波长，而不是一个波长。"),
          },
        ],
        solution: withCheck(
          t(
            `$L_2 - L_1 = ${c.L2} - ${c.L1} = ${show(n(c.L2).sub(n(c.L1)))}\\ \\mathrm{cm} = \\lambda/2$, so $\\lambda = ${show(diff.mul(n(2)))}\\ \\mathrm{m}$.\n\n$v = f\\lambda = ${c.f} \\times ${show(diff.mul(n(2)))} \\approx ${qty(vr, "m/s")}$.`,
            `$L_2 - L_1 = ${c.L2} - ${c.L1} = ${show(n(c.L2).sub(n(c.L1)))}\\ \\mathrm{cm} = \\lambda/2$，所以 $\\lambda = ${show(diff.mul(n(2)))}\\ \\mathrm{m}$。\n\n$v = f\\lambda = ${c.f} \\times ${show(diff.mul(n(2)))} \\approx ${qty(vr, "m/s")}$。`,
          ),
          t(
            `The end correction is $\\lambda/4 - L_1 = ${show(diff.mul(n(50)))} - ${c.L1} = ${show(diff.mul(n(50)).sub(n(c.L1)))}\\ \\mathrm{cm}$, small and positive as it should be, and $v$ is close to $340\\ \\mathrm{m/s}$. ✓`,
            `端点修正为 $\\lambda/4 - L_1 = ${show(diff.mul(n(50)))} - ${c.L1} = ${show(diff.mul(n(50)).sub(n(c.L1)))}\\ \\mathrm{cm}$，是一个小的正值，合理；$v$ 也接近 $340\\ \\mathrm{m/s}$。✓`,
          ),
        ),
      }),
      figure: tubeFigure(c.L1, c.L2),
    };
  },
};

const densityCases: readonly number[] = [1, 2, 4, 5, 0.5, 2.5, 8, 10, 1.25, 0.8, 0.4, 20];

const linearDensityGraph: KnowledgePointDef = {
  id: "linear-density-from-a-graph-of-v-squared-against-tension",
  title: t("Linear density from a graph of v² against tension", "由 v²–张力图像求线密度"),
  explanation: t(
    `The speed of waves on a string is $v = \\sqrt{F/\\mu}$. Squaring,
$$v^2 = \\frac{1}{\\mu}\\,F ,$$
so a graph of $v^2$ against the tension $F$ is a straight line through the origin with **slope $1/\\mu$**. The linear density (mass per length) is the reciprocal of the slope.

A slope of $500\\ \\mathrm{m/kg}$ (that is, $\\mathrm{m^2\\,s^{-2}}$ per newton): $\\mu = 1/500\\ \\mathrm{kg/m} = 2\\ \\mathrm{g/m}$.

> **Watch out.** Plot $v^2$, not $v$, to get a straight line, and remember the reciprocal comes out in $\\mathrm{kg/m}$.`,
    `弦上波速 $v = \\sqrt{F/\\mu}$。两边平方，
$$v^2 = \\frac{1}{\\mu}\\,F $$
所以 $v^2$ 随张力 $F$ 变化的图像是过原点的直线，**斜率为 $1/\\mu$**。线密度（单位长度的质量）是斜率的倒数。

斜率为 $500\\ \\mathrm{m/kg}$（即每牛顿 $\\mathrm{m^2\\,s^{-2}}$）：$\\mu = 1/500\\ \\mathrm{kg/m} = 2\\ \\mathrm{g/m}$。

> **注意。** 要用 $v^2$ 作图才得到直线；斜率的倒数单位是 $\\mathrm{kg/m}$。`,
  ),
  generate(rng) {
    const mu = n(rng.cycle(densityCases));
    const slope = n(1000).div(mu);
    const y8 = slope.mul(n(8));
    const yMax = Math.ceil((y8.toNumber() * 1.25) / 1000) * 1000;
    return {
      ...quantityProblem({
        prompt: t(
          "Students measure the wave speed $v$ on a string at several tensions $F$ and plot $v^2$ against $F$, getting the line in the figure. What is the linear density of the string?",
          "学生测量一根弦在不同张力 $F$ 下的波速 $v$，作出 $v^2$–$F$ 图像，得到图中的直线。这根弦的线密度是多少？",
        ),
        answer: mu,
        unit: "g/m",
        mistakes: [
          { value: mu.div(n(1000)), why: t("$1/\\text{slope}$ is in kg/m; turn it into g/m.", "$1/$斜率的单位是 kg/m，要化成 g/m。") },
          { value: slope, why: t("That is the slope, $1/\\mu$; take its reciprocal.", "这是斜率 $1/\\mu$，要取倒数。") },
        ],
        solution: withCheck(
          t(
            `The line passes through $(8\\ \\mathrm{N},\\ ${show(y8)}\\ \\mathrm{m^2/s^2})$: slope $= ${show(y8)}/8 = ${show(slope)}\\ \\mathrm{m/kg} = 1/\\mu$.\n\n$\\mu = \\dfrac{1}{${show(slope)}}\\ \\mathrm{kg/m} = ${show(mu.div(n(1000)))}\\ \\mathrm{kg/m} = ${qty(mu, "g/m")}$.`,
            `直线经过 $(8\\ \\mathrm{N},\\ ${show(y8)}\\ \\mathrm{m^2/s^2})$：斜率 $= ${show(y8)}/8 = ${show(slope)}\\ \\mathrm{m/kg} = 1/\\mu$。\n\n$\\mu = \\dfrac{1}{${show(slope)}}\\ \\mathrm{kg/m} = ${show(mu.div(n(1000)))}\\ \\mathrm{kg/m} = ${qty(mu, "g/m")}$。`,
          ),
          t(
            `At $8\\ \\mathrm{N}$: $v = \\sqrt{8/${show(mu.div(n(1000)))}}\\ \\mathrm{m/s}$, and $v^2 = ${show(y8)}\\ \\mathrm{m^2/s^2}$, on the line. ✓`,
            `$8\\ \\mathrm{N}$ 时：$v = \\sqrt{8/${show(mu.div(n(1000)))}}\\ \\mathrm{m/s}$，$v^2 = ${show(y8)}\\ \\mathrm{m^2/s^2}$，正在直线上。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: 10, xStep: 1, yMin: 0, yMax, yStep: yMax / 5, xName: "F/N", yName: "v²/(m²/s²)", xLabelEvery: 2 }, [
          lineMark([
            [0, 0],
            [10, slope.toNumber() * 10],
          ]),
          ...[2, 4, 6].map((x) => pointMark([x, slope.toNumber() * x])),
          pointMark([8, y8.toNumber()], `(8, ${show(y8)})`, "se"),
        ]),
        `A graph of v² in m²/s² against the tension F in N: measured points on a straight line through the origin and (8 N, ${show(y8)} m²/s²).`,
        `v²（m²/s²）随张力 F（N）变化的图像：测量点落在经过原点和（8 N，${show(y8)} m²/s²）的直线上。`,
      ),
    };
  },
};

/** waveExperimentsAndGraphs is the topic of measuring wave speeds and string densities with resonance and graphs. */
export const waveExperimentsAndGraphs: TopicDef = {
  id: "wave-experiments-and-graphs",
  title: t("Wave Experiments and Graphs", "波的实验与图像"),
  summary: t(
    "Find a wave speed from a graph of frequency against 1/L, the speed of sound from a resonance tube, and a string's linear density from a graph of v² against tension.",
    "由频率–1/L 图像求波速，用共振管测声速，并由 v²–张力图像求弦的线密度。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["standing-waves-in-pipes"],
  encompasses: [],
  intro: t(
    `Standing waves turn a laboratory into a measuring instrument. Change the length of a string or a tube, find where it resonates, and the wave speed follows; change a string's tension and its wave speed reveals how heavy it is.

The key step is the same each time: choose what to plot so that the graph is a straight line whose slope means something.`,
    `驻波能把实验室变成测量仪器。改变弦或管的长度，找出共振的位置，就能求出波速；改变弦的张力，由波速就能知道弦有多重。

每次的关键一步都相同：选择作图的量，使图像成为直线，并让斜率具有物理意义。`,
  ),
  knowledgePoints: [speedFromLengthGraph, resonanceTube, linearDensityGraph],
};

// Energy level diagrams

/** atoms are three made-up atoms, their levels in eV from the ground state up, with the level at infinity at 0 eV. */
const atoms: readonly (readonly number[])[] = [
  [-12, -7, -4, -2.5],
  [-8, -5.5, -3.2, -1.5],
  [-15, -9, -4.8, -2.4],
];

const atomFigure = (a: number, from?: number, to?: number) => {
  const lv = atoms[a] ?? atoms[0]!;
  const levels = [
    ...lv.map((e, i) => ({ n: i + 1, energy: e, text: String(e).replace("-", "−") })),
    { n: "∞" as const, energy: 0, text: "0" },
  ];
  const tr = from !== undefined && to !== undefined ? [{ from: from + 1, to: to + 1 }] : [];
  return fig(
    energyLevels(levels, tr),
    `An energy level diagram of an atom with levels at ${lv.join(", ")} eV and 0 eV for ionization${from !== undefined && to !== undefined ? `; an arrow shows a jump from n = ${from + 1} to n = ${to + 1}` : ""}.`,
    `某原子的能级图，能级为 ${lv.join("、")} eV，电离时为 0 eV${from !== undefined && to !== undefined ? `；箭头表示从 n = ${from + 1} 跃迁到 n = ${to + 1}` : ""}。`,
  );
};

const emitCases: readonly { readonly a: number; readonly from: number; readonly to: number }[] = [
  { a: 0, from: 1, to: 0 },
  { a: 1, from: 1, to: 0 },
  { a: 2, from: 1, to: 0 },
  { a: 0, from: 2, to: 1 },
  { a: 1, from: 3, to: 2 },
  { a: 2, from: 3, to: 1 },
  { a: 0, from: 3, to: 2 },
  { a: 1, from: 2, to: 1 },
  { a: 2, from: 2, to: 1 },
  { a: 0, from: 3, to: 1 },
  { a: 1, from: 3, to: 1 },
  { a: 2, from: 3, to: 2 },
];

const emittedWavelength: KnowledgePointDef = {
  id: "wavelength-of-an-emitted-photon",
  title: t("The wavelength of an emitted photon", "辐射光子的波长"),
  explanation: t(
    `When an electron drops from a higher level to a lower one, the atom emits one photon carrying the **difference** of the two energies, $E_{\\text{photon}} = E_{\\text{upper}} - E_{\\text{lower}}$. Its wavelength follows from $E = hc/\\lambda$; with $hc = 1240\\ \\mathrm{eV \\cdot nm}$,
$$\\lambda = \\frac{1240\\ \\mathrm{eV \\cdot nm}}{E_{\\text{photon}}}.$$

From $-7\\ \\mathrm{eV}$ to $-12\\ \\mathrm{eV}$: $E = 5\\ \\mathrm{eV}$, $\\lambda = 1240/5 = 248\\ \\mathrm{nm}$, in the ultraviolet. Bigger drops give shorter wavelengths.

> **Watch out.** Use the difference of the two levels, never the value of one level.`,
    `电子从较高能级跃迁到较低能级时，原子辐射一个光子，带走两能级之**差**，$E_{\\text{光子}} = E_{\\text{高}} - E_{\\text{低}}$。由 $E = hc/\\lambda$ 得波长；取 $hc = 1240\\ \\mathrm{eV \\cdot nm}$，
$$\\lambda = \\frac{1240\\ \\mathrm{eV \\cdot nm}}{E_{\\text{光子}}}$$

从 $-7\\ \\mathrm{eV}$ 到 $-12\\ \\mathrm{eV}$：$E = 5\\ \\mathrm{eV}$，$\\lambda = 1240/5 = 248\\ \\mathrm{nm}$，在紫外区。跃迁的能量差越大，波长越短。

> **注意。** 要用两个能级之差，而不是某一个能级的值。`,
  ),
  generate(rng) {
    const c = rng.cycle(emitCases);
    const lv = atoms[c.a] ?? atoms[0]!;
    const [Eu, El] = [lv[c.from]!, lv[c.to]!];
    const dE = n(Eu).sub(n(El));
    const lam = n(Math.round(1240 / dE.toNumber()));
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the energy levels of an atom. What is the wavelength of the photon emitted when the atom drops from level $n = ${c.from + 1}$ to $n = ${c.to + 1}$? (Use $hc = 1240\\ \\mathrm{eV \\cdot nm}$.)`,
          `图中是某原子的能级。原子从 $n = ${c.from + 1}$ 能级跃迁到 $n = ${c.to + 1}$ 能级时，辐射光子的波长是多少？（取 $hc = 1240\\ \\mathrm{eV \\cdot nm}$。）`,
        ),
        answer: lam,
        unit: "nm",
        mistakes: [
          {
            value: n(Math.round(1240 / Math.abs(El))),
            why: t(
              "That uses the energy of the lower level alone; use the difference of the two levels.",
              "这是只用了较低能级的能量；要用两个能级之差。",
            ),
          },
          {
            value: n(Math.round(1240 / Math.abs(Eu))),
            why: t(
              "That uses the energy of the upper level alone; use the difference of the two levels.",
              "这是只用了较高能级的能量；要用两个能级之差。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$E_{\\text{photon}} = (${show(n(Eu))}) - (${show(n(El))}) = ${show(dE)}\\ \\mathrm{eV}$.\n\n$\\lambda = \\dfrac{1240}{${show(dE)}} \\approx ${qty(lam, "nm")}$.`,
            `$E_{\\text{光子}} = (${show(n(Eu))}) - (${show(n(El))}) = ${show(dE)}\\ \\mathrm{eV}$。\n\n$\\lambda = \\dfrac{1240}{${show(dE)}} \\approx ${qty(lam, "nm")}$。`,
          ),
          t(
            `$${show(lam)}\\ \\mathrm{nm} \\times ${show(dE)}\\ \\mathrm{eV} \\approx 1240\\ \\mathrm{eV \\cdot nm}$. ✓`,
            `$${show(lam)}\\ \\mathrm{nm} \\times ${show(dE)}\\ \\mathrm{eV} \\approx 1240\\ \\mathrm{eV \\cdot nm}$。✓`,
          ),
        ),
      }),
      figure: atomFigure(c.a, c.from, c.to),
    };
  },
};

type PhotonFate = "absorbed" | "passes" | "ionizes";
const fateCategories: Record<PhotonFate, Category> = {
  absorbed: {
    name: t("It is absorbed, raising the atom to a higher level", "被吸收，使原子跃迁到较高能级"),
    not: t(
      "A photon is absorbed only if its energy exactly matches the gap from the ground state to some level.",
      "只有光子能量恰好等于基态到某一能级的能量差时才会被吸收。",
    ),
  },
  passes: {
    name: t("It passes through without being absorbed", "不被吸收，直接穿过"),
    not: t(
      "A photon passes only if its energy matches no gap and is too small to ionize.",
      "只有光子能量不等于任何能量差，又不足以电离时，才会穿过。",
    ),
  },
  ionizes: {
    name: t("It ionizes the atom, freeing the electron", "使原子电离，电子被释放"),
    not: t(
      "Ionizing needs at least the energy to lift the electron from the ground state to 0 eV.",
      "电离至少需要把电子从基态提升到 0 eV 的能量。",
    ),
  },
};

const fateCases: readonly { readonly a: number; readonly E: number }[] = [
  { a: 0, E: 8 },
  { a: 0, E: 6 },
  { a: 0, E: 13 },
  { a: 1, E: 4.8 },
  { a: 1, E: 3 },
  { a: 1, E: 8.5 },
  { a: 2, E: 10.2 },
  { a: 2, E: 8 },
  { a: 2, E: 15 },
  { a: 0, E: 5 },
  { a: 1, E: 7 },
  { a: 2, E: 20 },
];

const photonFate: KnowledgePointDef = {
  id: "absorbed-passes-or-ionizes",
  title: t("Absorbed, passing through, or ionizing", "被吸收、穿过还是电离"),
  explanation: t(
    `A photon meeting an atom in its ground state is all-or-nothing: it gives up **all** its energy or none.
- If its energy **exactly equals** the gap from the ground state to some level, it is absorbed and the atom is excited.
- If it matches no gap and is less than the ionization energy, it **passes through**.
- If it has **at least** the ionization energy (the depth of the ground state below $0\\ \\mathrm{eV}$), it frees the electron, any extra becoming the electron's kinetic energy.

With levels at $-12$, $-7$, $-4$ and $-2.5\\ \\mathrm{eV}$: an $8\\ \\mathrm{eV}$ photon is absorbed ($-12 \\to -4$), a $6\\ \\mathrm{eV}$ photon passes, a $13\\ \\mathrm{eV}$ photon ionizes.

> **Watch out.** A photon cannot give part of its energy to an atom: $6\\ \\mathrm{eV}$ does not lift the atom to the $5\\ \\mathrm{eV}$ level and keep the rest.`,
    `光子遇到处于基态的原子时，要么交出**全部**能量，要么一点也不交出。
- 若其能量**恰好等于**基态到某一能级的能量差，就被吸收，原子被激发。
- 若与任何能量差都不相等，又小于电离能，它就**穿过**原子。
- 若能量**不小于**电离能（基态低于 $0\\ \\mathrm{eV}$ 的深度），就能释放电子，多余的能量成为电子的动能。

能级为 $-12$、$-7$、$-4$、$-2.5\\ \\mathrm{eV}$ 时：$8\\ \\mathrm{eV}$ 的光子被吸收（$-12 \\to -4$），$6\\ \\mathrm{eV}$ 的光子穿过，$13\\ \\mathrm{eV}$ 的光子使原子电离。

> **注意。** 光子不能只把部分能量交给原子：$6\\ \\mathrm{eV}$ 的光子不会把原子激发到 $5\\ \\mathrm{eV}$ 的能级而保留其余能量。`,
  ),
  generate(rng) {
    const c = rng.cycle(fateCases);
    const lv = atoms[c.a] ?? atoms[0]!;
    const g = lv[0]!;
    const gaps = lv.slice(1).map((e) => Math.round((e - g) * 10) / 10);
    const k: PhotonFate = c.E >= -g ? "ionizes" : gaps.includes(c.E) ? "absorbed" : "passes";
    const reasons: Record<PhotonFate, Text> = {
      absorbed: t(
        `$${c.E}\\ \\mathrm{eV}$ is exactly the gap from $${show(n(g))}$ to $${show(n(g + c.E))}\\ \\mathrm{eV}$, so the photon is absorbed.`,
        `$${c.E}\\ \\mathrm{eV}$ 恰好等于 $${show(n(g))}$ 到 $${show(n(g + c.E))}\\ \\mathrm{eV}$ 的能量差，所以光子被吸收。`,
      ),
      passes: t(
        `The gaps from the ground state are ${gaps.join(", ")} eV and ionization takes $${-g}\\ \\mathrm{eV}$; $${c.E}\\ \\mathrm{eV}$ matches none, so the photon passes.`,
        `从基态出发的能量差为 ${gaps.join("、")} eV，电离需要 $${-g}\\ \\mathrm{eV}$；$${c.E}\\ \\mathrm{eV}$ 都不相等，所以光子穿过。`,
      ),
      ionizes: t(
        `$${c.E}\\ \\mathrm{eV}$ is at least the $${-g}\\ \\mathrm{eV}$ needed to reach $0\\ \\mathrm{eV}$, so the electron is freed with $${show(n(c.E + g))}\\ \\mathrm{eV}$ of kinetic energy.`,
        `$${c.E}\\ \\mathrm{eV}$ 不小于到达 $0\\ \\mathrm{eV}$ 所需的 $${-g}\\ \\mathrm{eV}$，所以电子被释放，动能为 $${show(n(c.E + g))}\\ \\mathrm{eV}$。`,
      ),
    };
    return {
      ...classify(
        rng,
        fateCategories,
        [
          {
            q: t(
              `An atom with the energy levels in the figure is in its ground state. A photon of $${c.E}\\ \\mathrm{eV}$ meets it. What happens to the photon?`,
              `具有图中能级的原子处于基态。一个 $${c.E}\\ \\mathrm{eV}$ 的光子射向它。这个光子会怎样？`,
            ),
            k,
            reason: reasons[k],
          },
        ],
        t(
          "A photon gives all of its energy or none: it must match a gap exactly, or be enough to ionize. ✓",
          "光子要么交出全部能量，要么一点不交：能量必须恰好等于某个能量差，或足以电离。✓",
        ),
      ),
      figure: atomFigure(c.a),
    };
  },
};

const collisionCases: readonly { readonly a: number; readonly K: number }[] = [
  { a: 0, K: 6 },
  { a: 1, K: 3 },
  { a: 2, K: 7 },
  { a: 0, K: 8.5 },
  { a: 1, K: 5 },
  { a: 2, K: 11 },
  { a: 0, K: 10 },
  { a: 1, K: 7 },
  { a: 2, K: 13 },
  { a: 0, K: 4 },
  { a: 1, K: 2 },
  { a: 2, K: 5 },
];

const electronCollision: KnowledgePointDef = {
  id: "excitation-by-electron-collision",
  title: t("Excitation by a colliding electron", "电子碰撞激发"),
  explanation: t(
    `An electron (or other particle) striking an atom need not give up all its kinetic energy. It can hand over **just** the energy of any gap it can afford, and carry on with the rest:
$$K_{\\text{after}} = K - \\Delta E .$$
So the least kinetic energy it can be left with comes from the **largest gap not greater than $K$**. If $K$ is less than the smallest gap, the atom cannot be excited and the electron bounces off with all of $K$ (the atom is far heavier).

Levels $-12$, $-7$, $-4$, $-2.5\\ \\mathrm{eV}$ and an electron of $8.5\\ \\mathrm{eV}$: gaps $5$ and $8\\ \\mathrm{eV}$ are affordable, $9.5$ is not, so it keeps at least $0.5\\ \\mathrm{eV}$.

> **Watch out.** This is the difference from photons: a $6\\ \\mathrm{eV}$ photon would pass through, but a $6\\ \\mathrm{eV}$ electron can excite the $5\\ \\mathrm{eV}$ level and keep $1\\ \\mathrm{eV}$.`,
    `撞击原子的电子（或其他粒子）不必交出全部动能。它可以只交出它付得起的某个能量差，带着其余动能继续运动：
$$K_{\\text{后}} = K - \\Delta E $$
所以它最少剩下的动能，取决于**不大于 $K$ 的最大能量差**。若 $K$ 小于最小的能量差，原子不能被激发，电子带着全部动能 $K$ 弹开（原子质量大得多）。

能级为 $-12$、$-7$、$-4$、$-2.5\\ \\mathrm{eV}$，电子动能 $8.5\\ \\mathrm{eV}$：$5$ 和 $8\\ \\mathrm{eV}$ 的能量差付得起，$9.5$ 付不起，所以它至少剩 $0.5\\ \\mathrm{eV}$。

> **注意。** 这正是与光子的不同：$6\\ \\mathrm{eV}$ 的光子会直接穿过，而 $6\\ \\mathrm{eV}$ 的电子能激发 $5\\ \\mathrm{eV}$ 的能级并保留 $1\\ \\mathrm{eV}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(collisionCases);
    const lv = atoms[c.a] ?? atoms[0]!;
    const g = lv[0]!;
    const gaps = lv.slice(1).map((e) => n(e).sub(n(g)));
    const K = n(c.K);
    const ok = gaps.filter((d) => d.cmp(K) <= 0);
    const big = ok[ok.length - 1];
    const left = big ? K.sub(big) : K;
    const small = ok[0];
    return {
      ...quantityProblem({
        prompt: t(
          `An electron with $${c.K}\\ \\mathrm{eV}$ of kinetic energy collides with an atom in its ground state, whose energy levels are shown in the figure. What is the least kinetic energy the electron can have after the collision?`,
          `动能为 $${c.K}\\ \\mathrm{eV}$ 的电子与处于基态的原子碰撞，原子的能级如图所示。碰撞后电子的动能最少是多少？`,
        ),
        answer: left,
        unit: "eV",
        mistakes: [
          ...(left.isZero()
            ? []
            : [
                {
                  value: Q.zero,
                  why: t(
                    "The electron can give only the energy of a gap; it keeps the rest.",
                    "电子只能交出某个能量差的能量，其余的保留下来。",
                  ),
                },
              ]),
          ...(big
            ? [
                {
                  value: K,
                  why: t(
                    "Unlike a photon, an electron need not match a gap exactly: it can give part of its energy.",
                    "与光子不同，电子不必恰好等于能量差：它可以交出部分能量。",
                  ),
                },
              ]
            : []),
          ...(small && big && !small.eq(big)
            ? [
                {
                  value: K.sub(small),
                  why: t(
                    "That is what is left after the smallest gap; a larger gap it can afford leaves less.",
                    "这是激发最小能量差后剩下的；激发它付得起的更大能量差，剩下的更少。",
                  ),
                },
              ]
            : []),
        ],
        solution: withCheck(
          t(
            `From the ground state at $${show(n(g))}\\ \\mathrm{eV}$ the gaps are ${gaps.map((d) => `$${show(d)}$`).join(", ")} eV. ${big ? `The largest not above $${c.K}\\ \\mathrm{eV}$ is $${show(big)}\\ \\mathrm{eV}$.\n\n$K_{\\text{after}} = ${c.K} - ${show(big)} = ${qty(left, "eV")}$.` : `All are above $${c.K}\\ \\mathrm{eV}$, so the atom cannot be excited and the electron keeps $${qty(left, "eV")}$.`}`,
            `从 $${show(n(g))}\\ \\mathrm{eV}$ 的基态出发，能量差为 ${gaps.map((d) => `$${show(d)}$`).join("、")} eV。${big ? `不大于 $${c.K}\\ \\mathrm{eV}$ 的最大者为 $${show(big)}\\ \\mathrm{eV}$。\n\n$K_{\\text{后}} = ${c.K} - ${show(big)} = ${qty(left, "eV")}$。` : `都大于 $${c.K}\\ \\mathrm{eV}$，原子不能被激发，电子保留 $${qty(left, "eV")}$。`}`,
          ),
          t(
            `The ionization energy, $${-g}\\ \\mathrm{eV}$, is more than $${c.K}\\ \\mathrm{eV}$, so the atom cannot be ionized, and the energy given, $${show(K.sub(left))}\\ \\mathrm{eV}$, is ${big ? "one of the gaps" : "zero"}. ✓`,
            `电离能 $${-g}\\ \\mathrm{eV}$ 大于 $${c.K}\\ \\mathrm{eV}$，原子不能被电离；交出的能量 $${show(K.sub(left))}\\ \\mathrm{eV}$ ${big ? "正是其中一个能量差" : "为零"}。✓`,
          ),
        ),
      }),
      figure: atomFigure(c.a),
    };
  },
};

/** energyLevelDiagrams is the topic of emission, absorption and collisional excitation read from energy level diagrams. */
export const energyLevelDiagrams: TopicDef = {
  id: "energy-level-diagrams",
  title: t("Energy Level Diagrams", "能级图"),
  summary: t(
    "Find the wavelength of an emitted photon from an energy level diagram, decide whether a photon is absorbed, passes or ionizes, and find what a colliding electron keeps.",
    "由能级图求辐射光子的波长，判断光子被吸收、穿过还是使原子电离，并求碰撞电子剩下的能量。",
  ),
  strand: "modern",
  prerequisites: ["bohr-model"],
  encompasses: [],
  intro: t(
    `Every kind of atom has its own ladder of energy levels. An energy level diagram shows the ladder, and from it you can predict the light the atom gives out, the light it absorbs, and what happens when it is struck.

The diagrams here are of made-up atoms, as in AP questions: the rules, not the particular numbers, are what carry over to any atom.`,
    `每种原子都有自己的能级"阶梯"。能级图画出了这架阶梯，由它可以预言原子发出什么光、吸收什么光，以及被撞击时会发生什么。

这里的能级图都是虚构的原子，就像 AP 考题中那样：能迁移到任何原子的是规律，而不是具体数字。`,
  ),
  knowledgePoints: [emittedWavelength, photonFate, electronCollision],
};

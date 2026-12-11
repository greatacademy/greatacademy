import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import type { CircuitPart } from "@ga/subject-physics";
import { circuit, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** G is the gravitational field strength in N/kg that Chinese middle school problems take. */
const G = 10;
/** gTex states the gravitational field strength learners are given. */
const gTex = "$g = 10\\ \\mathrm{N/kg}$";
/** KWH is the number of joules in a kilowatt-hour. */
const KWH = 3.6e6;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss makes a likely wrong value with its reason in both locales. */
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning, the check and any figure. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
  readonly figure?: Figure;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-30);

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const kept: Miss[] = [];
    for (const m of w.mistakes ?? []) {
      if (Number.isFinite(m.x) && apart(m.x, w.answer) && kept.every((k) => apart(k.x, m.x))) kept.push(m);
    }
    const p = quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

/** both joins an explanation's shared opening with the parts that differ, in both locales. */
const both = (intro: Text, en: string, zh: string): Text => t(`${intro.en}\n\n${en}`, `${intro["zh-CN"]}\n\n${zh}`);

/** same writes the same text in both locales, for formulas that need no translation. */
const same = (s: string): Text => t(s, s);

/** fig makes a figure from its drawing and its description in both locales. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** Pt is a point of a circuit diagram's grid. */
type Pt = readonly [number, number];
/** part makes one element of a circuit diagram. */
const part = (kind: CircuitPart["kind"], from: Pt, to: Pt, extra: Partial<CircuitPart> = {}): CircuitPart => ({
  kind,
  from: [from[0], from[1]],
  to: [to[0], to[1]],
  ...extra,
});
/** wire makes a plain connecting wire of a circuit diagram. */
const wire = (from: Pt, to: Pt): CircuitPart => part("wire", from, to);

// Locating a short circuit

/** shortIntro is the shared opening of the knowledge points on finding a short circuit in a long line. */
const shortIntro = t(
  `A long line, for power or a telephone, has **two** wires, each with a resistance $r$ for every kilometre. If the two wires touch at a distance $x$ from one end, a current sent in from that end goes out along one wire to the fault and back along the other, through a length $2x$ of wire:

$$R = 2rx$$

So a battery and two meters at the end of the line measure $R = \\frac{U}{I}$, and the distance to the fault follows without walking the line.`,
  `输电线或电话线都有**两根**导线，每千米导线的电阻为 $r$。如果两根导线在距一端 $x$ 处相碰短路，从这一端通入的电流沿一根导线到短路处，再沿另一根导线回来，经过的导线总长为 $2x$：

$$R = 2rx$$

所以在线路一端用电源和电表测出 $R = \\frac{U}{I}$，不必沿线寻找就能算出短路处的距离。`,
);

/** distCases are the test voltage in V, each wire's resistance in Ω per km, and the distance to the short in km. */
const distCases: readonly (readonly [number, number, number])[] = [
  [3, 0.5, 6],
  [6, 0.2, 15],
  [4.5, 0.25, 9],
  [12, 0.1, 40],
  [6, 0.5, 12],
  [3, 0.4, 2.5],
  [9, 0.3, 10],
  [1.5, 0.25, 1.5],
  [12, 0.2, 20],
  [6, 0.4, 5],
  [3, 0.1, 30],
  [4.5, 0.5, 3],
];

const distKP = quantityKP(
  "distance-to-a-short-circuit",
  t("The distance to a short circuit", "求短路处的距离"),
  both(
    shortIntro,
    `From the readings, $R = \\frac{U}{I}$; the wire that carries the current is $\\frac{R}{r}$ kilometres long, and the fault is half that far away:

$$x = \\frac{U}{2rI}$$

> **Watch out.** The current goes out **and back**: the length of wire is twice the distance to the fault.`,
    `由读数得 $R = \\frac{U}{I}$；通电导线长 $\\frac{R}{r}$ 千米，短路处的距离是它的一半：

$$x = \\frac{U}{2rI}$$

> **注意。** 电流**去而复返**：导线总长是短路处距离的两倍。`,
  ),
  distCases,
  ([U, r, x]) => {
    const I = U / (2 * r * x);
    const R = U / I;
    return {
      prompt: t(
        `A two-wire line has a resistance of $${r}\\ \\Omega$ per kilometre in each wire. Somewhere the two wires have touched. At one end, a $${U}\\ \\mathrm{V}$ battery joined across the two wires drives a current of $${sh(I)}\\ \\mathrm{A}$. How far from this end is the short circuit?`,
        `一条输电线由两根导线组成，每根导线每千米的电阻为 $${r}\\ \\Omega$。线路某处两根导线相碰短路。在线路一端把 $${U}\\ \\mathrm{V}$ 的电源接在两根导线之间，测得电流为 $${sh(I)}\\ \\mathrm{A}$。短路处距这一端多远？`,
      ),
      answer: x,
      unit: "km",
      mistakes: [
        miss(
          2 * x,
          "The current goes out along one wire and back along the other: halve the length.",
          "电流沿一根导线去、另一根导线回：导线长度要除以 2。",
        ),
        miss(
          R / 2,
          "That is one wire's resistance in ohms; divide it by the resistance per kilometre.",
          "这是一根导线的电阻（欧姆）；还要除以每千米的电阻。",
        ),
      ],
      reason: same(
        `$$R = \\frac{U}{I} = \\frac{${U}}{${sh(I)}} = ${qv(R, "Ω")}, \\quad x = \\frac{R}{2r} = \\frac{${sh(R)}}{2 \\times ${r}} = ${qv(x, "km")}$$`,
      ),
      check: t(
        `$${sh(2 * x)}\\ \\mathrm{km}$ of wire at $${r}\\ \\Omega$ per km is $${sh(R)}\\ \\Omega$, and $\\frac{${U}}{${sh(R)}} = ${sh(I)}\\ \\mathrm{A}$. ✓`,
        `$${sh(2 * x)}\\ \\mathrm{km}$ 导线、每千米 $${r}\\ \\Omega$，电阻为 $${sh(R)}\\ \\Omega$，$\\frac{${U}}{${sh(R)}} = ${sh(I)}\\ \\mathrm{A}$。✓`,
      ),
    };
  },
);

/** currCases are the test voltage in V, each wire's resistance in Ω per km, and the distance to the short in km. */
const currCases: readonly (readonly [number, number, number])[] = [
  [6, 0.4, 30],
  [3, 0.25, 15],
  [12, 0.3, 40],
  [4.5, 0.5, 7.5],
  [6, 0.2, 20],
  [12, 0.5, 15],
  [9, 0.15, 30],
  [6, 0.25, 10],
  [3, 0.2, 6],
  [4.5, 0.1, 15],
  [6, 0.5, 3],
  [12, 0.25, 10],
];

const currKP = quantityKP(
  "current-through-a-shorted-line",
  t("The current through a shorted line", "短路线路中的电流"),
  both(
    shortIntro,
    `Knowing where the fault is, find the resistance $R = 2rx$ of the wire in the loop, then the current $I = \\frac{U}{R}$.

> **Watch out.** Multiply the distance by the resistance per kilometre **and** by two.`,
    `知道短路处的位置，先求回路中导线的电阻 $R = 2rx$，再求电流 $I = \\frac{U}{R}$。

> **注意。** 距离既要乘每千米的电阻，**还要**乘 2。`,
  ),
  currCases,
  ([U, r, x]) => {
    const R = 2 * r * x;
    const I = U / R;
    return {
      prompt: t(
        `The two wires of a line, each of $${r}\\ \\Omega$ per kilometre, have touched $${x}\\ \\mathrm{km}$ from one end. What current flows when a $${U}\\ \\mathrm{V}$ battery is joined across the two wires at that end?`,
        `一条线路的两根导线每千米电阻均为 $${r}\\ \\Omega$，在距一端 $${x}\\ \\mathrm{km}$ 处相碰短路。在这一端把 $${U}\\ \\mathrm{V}$ 的电源接在两根导线之间，电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss(U / (r * x), "The loop is out and back: its wire is 2x long.", "回路去而复返：导线长 2x。"),
        miss(U / (2 * x), "Multiply the length by the resistance per kilometre to get ohms.", "长度要乘每千米的电阻，才得到电阻。"),
      ],
      reason: same(
        `$$R = 2rx = 2 \\times ${r} \\times ${x} = ${qv(R, "Ω")}, \\quad I = \\frac{U}{R} = \\frac{${U}}{${sh(R)}} = ${qv(I, "A")}$$`,
      ),
      check: t(
        `$IR = ${sh(I)} \\times ${sh(R)} = ${sh(I * R)}\\ \\mathrm{V}$, the battery's voltage. ✓`,
        `$IR = ${sh(I)} \\times ${sh(R)} = ${sh(I * R)}\\ \\mathrm{V}$，等于电源电压。✓`,
      ),
    };
  },
);

/** endsCases are the line's length in km, the test voltage in V, and the currents in A measured from end A and from end B. */
const endsCases: readonly (readonly [number, number, number, number])[] = [
  [30, 6, 0.5, 1],
  [40, 6, 1, 0.6],
  [50, 3, 0.4, 0.6],
  [20, 4.5, 1.5, 0.5],
  [60, 12, 0.8, 1.2],
  [25, 6, 0.3, 0.2],
  [36, 9, 1, 0.5],
  [80, 12, 0.6, 0.4],
  [16, 3, 1.5, 0.5],
  [100, 12, 0.4, 0.6],
  [24, 6, 0.25, 0.75],
  [70, 9, 0.9, 0.5],
];

const endsKP = quantityKP(
  "short-circuit-found-from-both-ends",
  t("A short circuit found from both ends", "从两端测量确定短路位置"),
  both(
    shortIntro,
    `If the resistance per kilometre is not known, test from **both** ends of a line of length $L$ with the same battery. From end A the loop has $R_A = 2rx$, from end B $R_B = 2r(L - x)$, so $x$ is the same share of $L$ as $R_A$ is of $R_A + R_B$:

$$x = \\frac{R_A}{R_A + R_B}L = \\frac{I_B}{I_A + I_B}L$$

> **Watch out.** The nearer end gives the **smaller** resistance and so the **larger** current.`,
    `如果不知道每千米的电阻，可以用同一电源从长为 $L$ 的线路**两端**分别测量。从 A 端测，回路电阻 $R_A = 2rx$；从 B 端测，$R_B = 2r(L - x)$。所以 $x$ 占 $L$ 的比例等于 $R_A$ 占 $R_A + R_B$ 的比例：

$$x = \\frac{R_A}{R_A + R_B}L = \\frac{I_B}{I_A + I_B}L$$

> **注意。** 离短路处近的一端电阻**小**，电流**大**。`,
  ),
  endsCases,
  ([L, U, IA, IB]) => {
    const RA = U / IA;
    const RB = U / IB;
    const x = (RA / (RA + RB)) * L;
    return {
      prompt: t(
        `A two-wire line $${L}\\ \\mathrm{km}$ long, from A to B, has a short circuit somewhere. With a $${U}\\ \\mathrm{V}$ battery across the wires, the current is $${IA}\\ \\mathrm{A}$ when tested from end A and $${IB}\\ \\mathrm{A}$ when tested from end B. How far from A is the short?`,
        `一条由两根导线组成的线路从 A 到 B 长 $${L}\\ \\mathrm{km}$，某处发生短路。用 $${U}\\ \\mathrm{V}$ 的电源接在两根导线之间测量，从 A 端测得电流 $${IA}\\ \\mathrm{A}$，从 B 端测得电流 $${IB}\\ \\mathrm{A}$。短路处距 A 多远？`,
      ),
      answer: x,
      unit: "km",
      mistakes: [
        miss(
          L - x,
          "That is the distance from B: the larger current comes from the nearer end.",
          "这是距 B 的距离：电流大的一端离短路处近。",
        ),
        miss((IB / IA) * L, "The share of the length is R_A/(R_A + R_B), not R_A/R_B.", "长度所占比例是 R_A/(R_A + R_B)，不是 R_A/R_B。"),
      ],
      reason: same(
        `$$R_A = \\frac{${U}}{${IA}} = ${qv(RA, "Ω")}, \\quad R_B = \\frac{${U}}{${IB}} = ${qv(RB, "Ω")}, \\quad x = \\frac{${sh(RA)}}{${sh(RA)} + ${sh(RB)}} \\times ${L} = ${qv(x, "km")}$$`,
      ),
      check: t(
        `The fault is $${sh(x)}\\ \\mathrm{km}$ from A and $${sh(L - x)}\\ \\mathrm{km}$ from B, and $\\frac{${sh(x)}}{${sh(L - x)}} = ${sh(x / (L - x))} = \\frac{R_A}{R_B}$. ✓`,
        `短路处距 A $${sh(x)}\\ \\mathrm{km}$、距 B $${sh(L - x)}\\ \\mathrm{km}$，$\\frac{${sh(x)}}{${sh(L - x)}} = ${sh(x / (L - x))} = \\frac{R_A}{R_B}$。✓`,
      ),
    };
  },
);

/** locatingAShortCircuitMiddle teaches finding where the two wires of a long line have touched, from meter readings at its ends. */
export const locatingAShortCircuitMiddle: TopicDef = {
  id: "locating-a-short-circuit-middle",
  title: t("Locating a Short Circuit", "确定短路位置"),
  summary: t(
    "Use Ohm's law on a long two-wire line: the distance to a short circuit from a test at one end, the current through a line shorted at a known place, and the place found from tests at both ends.",
    "对两根导线组成的长线路运用欧姆定律：由一端的测量求短路处的距离、求在已知位置短路的线路中的电流，以及由两端的测量确定短路位置。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `A storm brings down a branch, and somewhere along forty kilometres of line the two wires touch. Walking the line to find the place could take days.

An engineer at the end of the line needs only a battery, an ammeter and Ohm's law: the current tells the resistance, and the resistance tells how much wire lies between the meter and the fault.

In this lesson you find the distance to a short circuit from a test at one end, the current through a line shorted at a known place, and the place of a short found by testing from both ends.`,
    `一场暴风雨吹断了树枝，四十千米长的线路上某处两根导线碰在了一起。沿线步行寻找短路处可能要花好几天。

线路一端的工程师只需要一个电源、一个电流表和欧姆定律：由电流知道电阻，由电阻知道电表和短路处之间有多长的导线。

这节课由一端的测量求短路处的距离，求在已知位置短路的线路中的电流，并从两端测量确定短路位置。`,
  ),
  knowledgePoints: [distKP, currKP, endsKP],
};

// Resistors with ratings

/** ratingIntro is the shared opening of the knowledge points on rated resistors joined together. */
const ratingIntro = t(
  `A resistor marked "$10\\ \\Omega$ $1\\ \\mathrm{A}$" may carry at most $1\\ \\mathrm{A}$, and so may have at most $U = IR = 10\\ \\mathrm{V}$ across it. When two rated resistors are joined, **neither** may exceed its limit:

- in **series** they carry the same current, so the current is limited by the **smaller** rated current;
- in **parallel** they have the same voltage, so the voltage is limited by the **smaller** greatest voltage $I_{\\max}R$.`,
  `标有“$10\\ \\Omega$ $1\\ \\mathrm{A}$”的电阻允许通过的最大电流为 $1\\ \\mathrm{A}$，所以它两端的电压最大为 $U = IR = 10\\ \\mathrm{V}$。两个这样的电阻连在一起时，**哪一个**都不能超过自己的限度：

- **串联**时电流相同，电流受**较小**的额定电流限制；
- **并联**时电压相同，电压受**较小**的最大电压 $I_{\\max}R$ 限制。`,
);

/** RatedPair is two resistors' resistances in Ω and the greatest currents in A they may carry. */
type RatedPair = readonly [number, number, number, number];

/** seriesRated are pairs of rated resistors to be joined in series. */
const seriesRated: readonly RatedPair[] = [
  [10, 1, 20, 0.5],
  [5, 0.6, 15, 1],
  [20, 0.3, 10, 0.6],
  [8, 1.5, 6, 1],
  [30, 0.2, 20, 0.5],
  [12, 0.5, 13, 1],
  [15, 0.4, 25, 0.2],
  [6, 2, 3, 1.5],
  [40, 0.1, 70, 0.15],
  [5, 3, 4, 2],
  [50, 0.2, 30, 0.4],
  [9, 0.5, 3, 1.2],
];

const seriesRatedKP = quantityKP(
  "greatest-voltage-for-rated-resistors-in-series",
  t("The greatest voltage for rated resistors in series", "串联额定电阻两端的最大电压"),
  both(
    ratingIntro,
    `In series the current may be at most the smaller rated current $I$, so the greatest voltage across the pair is

$$U_{\\max} = I(R_1 + R_2)$$

> **Watch out.** Adding the two greatest voltages $I_1R_1 + I_2R_2$ assumes two different currents at once, which series resistors cannot have.`,
    `串联时电流最大只能取较小的额定电流 $I$，所以两电阻两端的最大总电压为

$$U_{\\max} = I(R_1 + R_2)$$

> **注意。** 把两个最大电压 $I_1R_1 + I_2R_2$ 相加，相当于同时有两个不同的电流，串联电阻不可能这样。`,
  ),
  seriesRated,
  ([R1, I1, R2, I2]) => {
    const I = Math.min(I1, I2);
    const U = I * (R1 + R2);
    return {
      prompt: t(
        `Resistor $R_1$ is marked "$${R1}\\ \\Omega$ $${I1}\\ \\mathrm{A}$" and $R_2$ "$${R2}\\ \\Omega$ $${I2}\\ \\mathrm{A}$". They are joined in series. What is the greatest supply voltage they can safely be connected to?`,
        `电阻 $R_1$ 标有“$${R1}\\ \\Omega$ $${I1}\\ \\mathrm{A}$”，$R_2$ 标有“$${R2}\\ \\Omega$ $${I2}\\ \\mathrm{A}$”。把它们串联起来，电源电压最大为多少才能保证安全？`,
      ),
      answer: U,
      unit: "V",
      mistakes: [
        miss(
          Math.max(I1, I2) * (R1 + R2),
          "The larger current would overload the other resistor: take the smaller.",
          "取较大的电流会使另一个电阻超过限度：要取较小的。",
        ),
        miss(
          I1 * R1 + I2 * R2,
          "In series both carry one current; they cannot both reach their own limits.",
          "串联时两个电阻电流相同，不可能同时达到各自的限度。",
        ),
      ],
      reason: same(`$$I = ${sh(I)}\\ \\mathrm{A}, \\quad U_{\\max} = I(R_1 + R_2) = ${sh(I)} \\times (${R1} + ${R2}) = ${qv(U, "V")}$$`),
      check: t(
        `At $${sh(I)}\\ \\mathrm{A}$ neither resistor exceeds its rating, and a larger current would exceed $${sh(I)}\\ \\mathrm{A}$, the rating of the ${I1 <= I2 ? "first" : "second"}. ✓`,
        `电流为 $${sh(I)}\\ \\mathrm{A}$ 时两个电阻都不超过额定值；电流再大就会超过${I1 <= I2 ? "第一个" : "第二个"}电阻的额定电流 $${sh(I)}\\ \\mathrm{A}$。✓`,
      ),
    };
  },
);

/** parallelRated are pairs of rated resistors to be joined in parallel. */
const parallelRated: readonly RatedPair[] = [
  [10, 1, 20, 0.4],
  [5, 0.6, 15, 0.4],
  [20, 0.3, 10, 0.5],
  [6, 1, 12, 0.6],
  [30, 0.2, 20, 0.4],
  [12, 0.5, 4, 2],
  [15, 0.4, 10, 0.5],
  [8, 1, 24, 0.6],
  [40, 0.15, 10, 0.5],
  [25, 0.2, 50, 0.2],
  [9, 1, 6, 1],
  [60, 0.1, 20, 0.5],
];

const parallelRatedKP = quantityKP(
  "greatest-current-for-rated-resistors-in-parallel",
  t("The greatest current for rated resistors in parallel", "并联额定电阻的最大干路电流"),
  both(
    ratingIntro,
    `In parallel the voltage may be at most the smaller of $I_1R_1$ and $I_2R_2$. At that voltage $U$, the main current is

$$I = \\frac{U}{R_1} + \\frac{U}{R_2}$$

> **Watch out.** Adding the two rated currents assumes both resistors are at their limits, which needs two different voltages.`,
    `并联时电压最大只能取 $I_1R_1$ 和 $I_2R_2$ 中较小的一个。在这个电压 $U$ 下，干路电流为

$$I = \\frac{U}{R_1} + \\frac{U}{R_2}$$

> **注意。** 把两个额定电流相加，相当于两个电阻同时达到限度，那需要两个不同的电压。`,
  ),
  parallelRated,
  ([R1, I1, R2, I2]) => {
    const U = Math.min(I1 * R1, I2 * R2);
    const I = U / R1 + U / R2;
    const Ubig = Math.max(I1 * R1, I2 * R2);
    return {
      prompt: t(
        `Resistor $R_1$ is marked "$${R1}\\ \\Omega$ $${I1}\\ \\mathrm{A}$" and $R_2$ "$${R2}\\ \\Omega$ $${I2}\\ \\mathrm{A}$". They are joined in parallel. What is the greatest current the main line may carry?`,
        `电阻 $R_1$ 标有“$${R1}\\ \\Omega$ $${I1}\\ \\mathrm{A}$”，$R_2$ 标有“$${R2}\\ \\Omega$ $${I2}\\ \\mathrm{A}$”。把它们并联起来，干路中允许通过的最大电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss(I1 + I2, "Both cannot be at their rated currents: they share one voltage.", "两个电阻不能同时达到额定电流：它们的电压相同。"),
        miss(
          Ubig / R1 + Ubig / R2,
          "The larger voltage would overload the other resistor: take the smaller.",
          "取较大的电压会使另一个电阻超过限度：要取较小的。",
        ),
      ],
      reason: same(
        `$$U_1 = ${sh(I1 * R1)}\\ \\mathrm{V}, \\quad U_2 = ${sh(I2 * R2)}\\ \\mathrm{V}, \\quad U = ${sh(U)}\\ \\mathrm{V}, \\quad I = \\frac{${sh(U)}}{${R1}} + \\frac{${sh(U)}}{${R2}} = ${qv(I, "A")}$$`,
      ),
      check: t(
        `The branch currents $${sh(U / R1)}\\ \\mathrm{A}$ and $${sh(U / R2)}\\ \\mathrm{A}$ are within the ratings $${I1}\\ \\mathrm{A}$ and $${I2}\\ \\mathrm{A}$, one of them just at its limit. ✓`,
        `两条支路的电流 $${sh(U / R1)}\\ \\mathrm{A}$ 和 $${sh(U / R2)}\\ \\mathrm{A}$ 都不超过额定电流 $${I1}\\ \\mathrm{A}$ 和 $${I2}\\ \\mathrm{A}$，其中一个恰好达到限度。✓`,
      ),
    };
  },
);

/** powerRated are pairs of rated resistors to be joined in series, for their greatest total power. */
const powerRated: readonly RatedPair[] = seriesRated;

const powerRatedKP = quantityKP(
  "greatest-power-of-rated-resistors-in-series",
  t("The greatest power of rated resistors in series", "串联额定电阻的最大总功率"),
  both(
    ratingIntro,
    `In series the greatest current is the smaller rated current $I$, so the greatest total power is

$$P_{\\max} = I^2(R_1 + R_2)$$

> **Watch out.** The resistor with the larger rating never reaches its own greatest power here.`,
    `串联时最大电流是较小的额定电流 $I$，所以最大总功率为

$$P_{\\max} = I^2(R_1 + R_2)$$

> **注意。** 这时额定电流较大的电阻达不到它自己的最大功率。`,
  ),
  powerRated,
  ([R1, I1, R2, I2]) => {
    const I = Math.min(I1, I2);
    const P = I * I * (R1 + R2);
    return {
      prompt: t(
        `Resistor $R_1$ is marked "$${R1}\\ \\Omega$ $${I1}\\ \\mathrm{A}$" and $R_2$ "$${R2}\\ \\Omega$ $${I2}\\ \\mathrm{A}$". Joined in series, what is the greatest total power they can safely take?`,
        `电阻 $R_1$ 标有“$${R1}\\ \\Omega$ $${I1}\\ \\mathrm{A}$”，$R_2$ 标有“$${R2}\\ \\Omega$ $${I2}\\ \\mathrm{A}$”。把它们串联起来，在保证安全的情况下，总功率最大为多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(
          I1 * I1 * R1 + I2 * I2 * R2,
          "They share one current, so they cannot both be at their greatest powers.",
          "两个电阻电流相同，不可能同时达到各自的最大功率。",
        ),
        miss(
          Math.max(I1, I2) ** 2 * (R1 + R2),
          "The larger current would overload the other resistor.",
          "取较大的电流会使另一个电阻超过限度。",
        ),
        miss(I * (R1 + R2), "That is the greatest voltage; the power is I²(R₁ + R₂).", "这是最大电压；功率是 I²(R₁ + R₂)。"),
      ],
      reason: same(`$$P_{\\max} = I^2(R_1 + R_2) = ${sh(I)}^2 \\times ${R1 + R2} = ${qv(P, "W")}$$`),
      check: t(
        `The greatest voltage is $${sh(I * (R1 + R2))}\\ \\mathrm{V}$, and $UI = ${sh(I * (R1 + R2))} \\times ${sh(I)} = ${sh(P)}\\ \\mathrm{W}$. ✓`,
        `最大电压为 $${sh(I * (R1 + R2))}\\ \\mathrm{V}$，$UI = ${sh(I * (R1 + R2))} \\times ${sh(I)} = ${sh(P)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** resistorsWithRatingsMiddle teaches the limits on rated resistors joined in series and in parallel. */
export const resistorsWithRatingsMiddle: TopicDef = {
  id: "resistors-with-ratings-middle",
  title: t("Joining Rated Resistors", "额定电阻的串联和并联"),
  summary: t(
    "Keep two rated resistors within their limits: the greatest voltage across them in series, the greatest main current with them in parallel, and the greatest power they take in series.",
    "使两个标有额定电流的电阻都不超过限度：求串联时的最大电压、并联时的最大干路电流，以及串联时的最大总功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `Every resistor, rheostat and lamp has a limit, printed on it as the greatest current it may carry. Beyond it the part overheats and burns out.

When two parts are joined, the weaker one sets the limit for both: in series the current they share, in parallel the voltage they share.

In this lesson you find the greatest voltage across two rated resistors in series, the greatest main current with them in parallel, and the greatest power they take in series.`,
    `每个电阻、变阻器和灯泡都有限度，标在它上面的是允许通过的最大电流。超过这个电流，元件就会过热烧坏。

两个元件连在一起时，较弱的那个决定了两者的限度：串联时限制它们共同的电流，并联时限制它们共同的电压。

这节课求两个额定电阻串联时的最大电压、并联时的最大干路电流，以及串联时的最大总功率。`,
  ),
  knowledgePoints: [seriesRatedKP, parallelRatedKP, powerRatedKP],
};

// Changes of voltage and current

/** changeIntro is the shared opening of the knowledge points on changes of voltage and current. */
const changeIntro = t(
  `For a fixed resistor, $U = IR$ holds at every setting, so it holds for the **changes** too: if the voltage across it changes by $\\Delta U$ and the current by $\\Delta I$,

$$R = \\frac{\\Delta U}{\\Delta I}$$

Many circuit problems give only how much the meters' readings changed; this relation uses those changes directly.`,
  `对定值电阻，任何时候都有 $U = IR$，所以对**变化量**也成立：它两端的电压变化 $\\Delta U$、电流变化 $\\Delta I$ 时，

$$R = \\frac{\\Delta U}{\\Delta I}$$

很多电路题只给出电表示数变化了多少，这个关系可以直接利用这些变化量。`,
);

/** deltaCases are a fixed resistor's voltages in V before and after, and the rise in its current in A. */
const deltaCases: readonly (readonly [number, number, number])[] = [
  [2, 3, 0.1],
  [4, 6, 0.4],
  [3, 4.5, 0.1],
  [6, 9, 0.15],
  [1.5, 4.5, 0.25],
  [2.5, 4, 0.06],
  [8, 10, 0.25],
  [3, 7, 0.25],
  [5, 6, 0.025],
  [4, 4.8, 0.2],
  [6, 7.5, 0.05],
  [9, 12, 0.5],
];

const deltaRKP = quantityKP(
  "resistance-from-changes-of-voltage-and-current",
  t("Resistance from changes of voltage and current", "由电压和电流的变化量求电阻"),
  both(
    changeIntro,
    `> **Watch out.** Divide the **change** of voltage by the **change** of current; neither reading on its own goes with $\\Delta I$.`,
    `> **注意。** 要用电压的**变化量**除以电流的**变化量**；单独某一次的读数与 $\\Delta I$ 不对应。`,
  ),
  deltaCases,
  ([U1, U2, dI]) => {
    const R = (U2 - U1) / dI;
    return {
      prompt: t(
        `The voltage across a fixed resistor is raised from $${U1}\\ \\mathrm{V}$ to $${U2}\\ \\mathrm{V}$, and the current through it rises by $${dI}\\ \\mathrm{A}$. What is its resistance?`,
        `某定值电阻两端的电压从 $${U1}\\ \\mathrm{V}$ 增大到 $${U2}\\ \\mathrm{V}$，通过它的电流增大了 $${dI}\\ \\mathrm{A}$。它的电阻是多少？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        miss(
          U2 / dI,
          "Divide the change of voltage, not the final voltage, by the change of current.",
          "要用电压的变化量除以电流的变化量，而不是用末电压。",
        ),
        miss(
          U1 / dI,
          "Divide the change of voltage, not the first voltage, by the change of current.",
          "要用电压的变化量除以电流的变化量，而不是用初电压。",
        ),
      ],
      reason: same(`$$R = \\frac{\\Delta U}{\\Delta I} = \\frac{${U2} - ${U1}}{${dI}} = ${qv(R, "Ω")}$$`),
      check: t(
        `The currents were $\\frac{${U1}}{${sh(R)}} = ${sh(U1 / R)}\\ \\mathrm{A}$ and $\\frac{${U2}}{${sh(R)}} = ${sh(U2 / R)}\\ \\mathrm{A}$, which differ by $${dI}\\ \\mathrm{A}$. ✓`,
        `前后电流分别为 $\\frac{${U1}}{${sh(R)}} = ${sh(U1 / R)}\\ \\mathrm{A}$ 和 $\\frac{${U2}}{${sh(R)}} = ${sh(U2 / R)}\\ \\mathrm{A}$，相差 $${dI}\\ \\mathrm{A}$。✓`,
      ),
    };
  },
);

/** dPowerCases are a fixed resistor's voltages in V before and after, and the rise in its current in A. */
const dPowerCases: readonly (readonly [number, number, number])[] = [
  [2, 3, 0.1],
  [4, 6, 0.4],
  [3, 4.5, 0.1],
  [6, 9, 0.15],
  [1, 3, 0.5],
  [2.5, 4, 0.06],
  [8, 10, 0.25],
  [3, 6, 0.3],
  [5, 6, 0.025],
  [4, 4.8, 0.2],
  [6, 7.5, 0.05],
  [9, 12, 0.5],
];

const dPowerKP = quantityKP(
  "change-in-the-power-of-a-fixed-resistor",
  t("The change in the power of a fixed resistor", "定值电阻电功率的变化量"),
  both(
    changeIntro,
    `The power changes from $\\frac{U_1^2}{R}$ to $\\frac{U_2^2}{R}$, so find $R$ from the changes first, then

$$\\Delta P = \\frac{U_2^2}{R} - \\frac{U_1^2}{R}$$

> **Watch out.** The change of power is **not** $\\Delta U \\cdot \\Delta I$: power is a product, and both factors changed.`,
    `电功率从 $\\frac{U_1^2}{R}$ 变为 $\\frac{U_2^2}{R}$。先由变化量求出 $R$，再求

$$\\Delta P = \\frac{U_2^2}{R} - \\frac{U_1^2}{R}$$

> **注意。** 电功率的变化量**不是** $\\Delta U \\cdot \\Delta I$：功率是乘积，两个因数都变了。`,
  ),
  dPowerCases,
  ([U1, U2, dI]) => {
    const R = (U2 - U1) / dI;
    const dP = (U2 * U2 - U1 * U1) / R;
    return {
      prompt: t(
        `The voltage across a fixed resistor is raised from $${U1}\\ \\mathrm{V}$ to $${U2}\\ \\mathrm{V}$, and the current through it rises by $${dI}\\ \\mathrm{A}$. By how much does its electric power increase?`,
        `某定值电阻两端的电压从 $${U1}\\ \\mathrm{V}$ 增大到 $${U2}\\ \\mathrm{V}$，通过它的电流增大了 $${dI}\\ \\mathrm{A}$。它的电功率增大了多少？`,
      ),
      answer: dP,
      unit: "W",
      mistakes: [
        miss(
          (U2 - U1) * dI,
          "ΔU·ΔI is not the change of a product: find each power and subtract.",
          "ΔU·ΔI 不是乘积的变化量：要分别求出前后的功率再相减。",
        ),
        miss((U2 * U2) / R, "That is the final power; subtract the first.", "这是变化后的功率；还要减去变化前的功率。"),
      ],
      reason: same(
        `$$R = \\frac{\\Delta U}{\\Delta I} = \\frac{${sh(U2 - U1)}}{${dI}} = ${qv(R, "Ω")}, \\quad \\Delta P = \\frac{${U2}^2 - ${U1}^2}{${sh(R)}} = ${qv(dP, "W")}$$`,
      ),
      check: t(
        `The current went from $${sh(U1 / R)}\\ \\mathrm{A}$ to $${sh(U2 / R)}\\ \\mathrm{A}$, and $${U2} \\times ${sh(U2 / R)} - ${U1} \\times ${sh(U1 / R)} = ${sh(dP)}\\ \\mathrm{W}$. ✓`,
        `电流从 $${sh(U1 / R)}\\ \\mathrm{A}$ 变为 $${sh(U2 / R)}\\ \\mathrm{A}$，$${U2} \\times ${sh(U2 / R)} - ${U1} \\times ${sh(U1 / R)} = ${sh(dP)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** rheoCases are the fixed resistor in Ω in series with a rheostat, and the ammeter's readings in A before and after the slider moves. */
const rheoCases: readonly (readonly [number, number, number])[] = [
  [10, 0.2, 0.3],
  [5, 0.4, 0.8],
  [20, 0.1, 0.25],
  [8, 0.5, 0.2],
  [15, 0.3, 0.6],
  [6, 1, 0.4],
  [12, 0.25, 0.75],
  [25, 0.1, 0.32],
  [4, 1.5, 0.5],
  [30, 0.1, 0.15],
  [16, 0.2, 0.5],
  [50, 0.05, 0.12],
];

const rheoKP = quantityKP(
  "change-in-the-voltage-across-a-rheostat",
  t("The change in the voltage across a rheostat", "滑动变阻器两端电压的变化量"),
  both(
    changeIntro,
    `A fixed resistor $R_1$ and a rheostat in series share a supply of constant voltage, so whatever the fixed resistor gains, the rheostat loses: their voltages change by equal amounts in opposite directions. For the rheostat too,

$$|\\Delta U_{\\text{rheostat}}| = |\\Delta U_1| = R_1|\\Delta I|$$

> **Watch out.** The rheostat's own resistance changes, so do not use it; use the fixed resistor's.`,
    `定值电阻 $R_1$ 与滑动变阻器串联在电压不变的电源上，定值电阻两端电压增加多少，变阻器两端电压就减少多少：两者的电压变化量大小相等、方向相反。所以对变阻器也有

$$|\\Delta U_{\\text{变}}| = |\\Delta U_1| = R_1|\\Delta I|$$

> **注意。** 变阻器自身的电阻在变，不能用它；要用定值电阻的阻值。`,
  ),
  rheoCases,
  ([R1, I1, I2]) => {
    const dU = R1 * Math.abs(I2 - I1);
    return {
      prompt: t(
        `A $${R1}\\ \\Omega$ fixed resistor and a sliding rheostat are in series with a supply of constant voltage; a voltmeter is across the rheostat. When the slider moves, the ammeter's reading changes from $${I1}\\ \\mathrm{A}$ to $${I2}\\ \\mathrm{A}$. By how much does the voltmeter's reading change?`,
        `$${R1}\\ \\Omega$ 的定值电阻与滑动变阻器串联在电压不变的电源上，电压表接在变阻器两端。移动滑片，电流表示数从 $${I1}\\ \\mathrm{A}$ 变为 $${I2}\\ \\mathrm{A}$。电压表示数变化了多少？`,
      ),
      answer: dU,
      unit: "V",
      mistakes: [
        miss(R1 * I2, "That is the fixed resistor's final voltage, not a change.", "这是定值电阻后来的电压，不是变化量。"),
        miss(R1 * I1, "That is the fixed resistor's first voltage, not a change.", "这是定值电阻原来的电压，不是变化量。"),
        miss(R1 * (I1 + I2), "Use the change of current, the difference of the readings.", "要用电流的变化量，即两次读数之差。"),
      ],
      reason: same(`$$|\\Delta U_{\\text{rheostat}}| = R_1|\\Delta I| = ${R1} \\times |${I2} - ${I1}| = ${qv(dU, "V")}$$`),
      check: t(
        `The fixed resistor's voltage goes from $${sh(R1 * I1)}\\ \\mathrm{V}$ to $${sh(R1 * I2)}\\ \\mathrm{V}$, a change of $${sh(dU)}\\ \\mathrm{V}$; the rheostat's changes as much the other way. ✓`,
        `定值电阻两端电压从 $${sh(R1 * I1)}\\ \\mathrm{V}$ 变为 $${sh(R1 * I2)}\\ \\mathrm{V}$，变化 $${sh(dU)}\\ \\mathrm{V}$；变阻器两端电压反向变化同样多。✓`,
      ),
    };
  },
);

/** changesOfVoltageAndCurrentMiddle teaches using the changes of meters' readings: R = ΔU/ΔI and what follows from it. */
export const changesOfVoltageAndCurrentMiddle: TopicDef = {
  id: "changes-of-voltage-and-current-middle",
  title: t("Changes of Voltage and Current", "电压和电流的变化量"),
  summary: t(
    "Work with the changes of meters' readings: a fixed resistance as ΔU/ΔI, the change in its power, which is not ΔU·ΔI, and the equal change of the voltage across a rheostat in series with it.",
    "利用电表示数的变化量：定值电阻 R = ΔU/ΔI，它电功率的变化量（不等于 ΔU·ΔI），以及与它串联的滑动变阻器两端电压的等量变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `Move a rheostat's slider and every meter in the circuit changes at once. Often what is known is not the readings themselves but how much they changed.

For a fixed resistor the changes obey Ohm's law just as the readings do, and in a series circuit what one part gains in voltage the other loses. Power is different: it is a product, and its change must be worked out from the powers themselves.

In this lesson you find a resistance from changes of voltage and current, the change in a fixed resistor's power, and the change in the voltage across a rheostat.`,
    `移动滑动变阻器的滑片，电路中所有电表的示数同时改变。常常已知的不是示数本身，而是它们变化了多少。

定值电阻的变化量和示数一样遵从欧姆定律；串联电路中一部分增加的电压正是另一部分减少的电压。电功率则不同：它是乘积，它的变化量要由前后的功率求出。

这节课由电压和电流的变化量求电阻，求定值电阻电功率的变化量，以及滑动变阻器两端电压的变化量。`,
  ),
  knowledgePoints: [deltaRKP, dPowerKP, rheoKP],
};

// Resistance boxes

/** boxIntro is the shared opening of the resistance-box knowledge points. */
const boxIntro = t(
  `A **resistance box** gives resistances that can be read exactly, unlike a sliding rheostat. In a **dial box** each knob has the digits 0 to 9 and a multiplier such as $\\times 1000$, $\\times 100$, $\\times 10$ and $\\times 1$; the resistance is the sum of each digit times its multiplier. In a **plug box** brass plugs fill the gaps between blocks; a plug in place shorts the coil beneath it, so only the coils whose plugs are **pulled out** count.`,
  `**电阻箱**能给出可以准确读出的电阻值，这一点与滑动变阻器不同。**旋盘式电阻箱**的每个旋盘上有 0 到 9 的数字和一个倍率，如 $\\times 1000$、$\\times 100$、$\\times 10$、$\\times 1$；电阻值等于各旋盘的数字乘倍率后相加。**插入式电阻箱**的铜塞插在铜块之间的空隙中；插上的铜塞把下面的电阻丝短路，所以只有**拔出**铜塞的电阻丝才接入电路。`,
);

/** dialCases are the digits shown on the ×1000, ×100, ×10 and ×1 dials of a resistance box. */
const dialCases: readonly (readonly [number, number, number, number])[] = [
  [2, 0, 1, 5],
  [0, 3, 6, 8],
  [4, 7, 0, 0],
  [1, 1, 1, 1],
  [0, 0, 5, 9],
  [9, 0, 0, 6],
  [3, 5, 2, 0],
  [0, 8, 0, 4],
  [6, 2, 7, 3],
  [0, 0, 2, 0],
  [5, 0, 5, 0],
  [7, 9, 9, 9],
];

const dialKP = quantityKP(
  "reading-a-dial-resistance-box",
  t("Reading a dial resistance box", "读旋盘式电阻箱"),
  both(
    boxIntro,
    `Multiply each dial's digit by its multiplier and add:

$$R = a \\times 1000 + b \\times 100 + c \\times 10 + d \\times 1$$

> **Watch out.** A dial at 0 still holds its place: $3 \\times 1000 + 0 \\times 100 + 5 \\times 10 + 0 = 3050\\ \\Omega$.`,
    `每个旋盘的数字乘以它的倍率，再相加：

$$R = a \\times 1000 + b \\times 100 + c \\times 10 + d \\times 1$$

> **注意。** 旋盘指 0 时仍占一位：$3 \\times 1000 + 0 \\times 100 + 5 \\times 10 + 0 = 3050\\ \\Omega$。`,
  ),
  dialCases,
  ([a, b, c, d]) => {
    const R = a * 1000 + b * 100 + c * 10 + d;
    return {
      prompt: t(
        `On a dial resistance box the $\\times 1000$ dial points to ${a}, the $\\times 100$ dial to ${b}, the $\\times 10$ dial to ${c} and the $\\times 1$ dial to ${d}. What resistance does it give?`,
        `旋盘式电阻箱的 $\\times 1000$ 旋盘指在 ${a}，$\\times 100$ 旋盘指在 ${b}，$\\times 10$ 旋盘指在 ${c}，$\\times 1$ 旋盘指在 ${d}。它接入电路的电阻是多少？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        miss(d * 1000 + c * 100 + b * 10 + a, "The ×1000 dial gives the thousands, not the units.", "×1000 旋盘给出千位，而不是个位。"),
        miss(a + b + c + d, "Multiply each digit by its dial's multiplier.", "每个数字都要乘以所在旋盘的倍率。"),
        miss(R / 10, "The ×1 dial gives whole ohms, not tenths.", "×1 旋盘给出整数欧姆，不是十分之一欧。"),
      ],
      reason: same(`$$R = ${a} \\times 1000 + ${b} \\times 100 + ${c} \\times 10 + ${d} \\times 1 = ${qv(R, "Ω")}$$`),
      check: t(
        `Read off the dials from the largest multiplier down, the digits ${a}, ${b}, ${c}, ${d} write $${R}$. ✓`,
        `从倍率最大的旋盘依次读下来，数字 ${a}、${b}、${c}、${d} 正好组成 $${R}$。✓`,
      ),
    };
  },
);

/** PLUG_COILS are the coils of the plug box in Ω, in order along it. */
const PLUG_COILS: readonly number[] = [1, 2, 2, 5, 10, 20, 50];

/** plugCases are the coils of the plug box whose plugs are pulled out, by their places along it. */
const plugCases: readonly (readonly number[])[] = [
  [1, 3, 5],
  [0, 4],
  [6],
  [0, 1, 3],
  [4, 5, 6],
  [3, 4],
  [0, 6],
  [1, 5],
  [1, 3, 4, 5],
  [0, 1, 3, 4, 5, 6],
  [5, 6],
  [0, 3],
];

/** coilList writes the coils pulled out, such as "2 Ω, 5 Ω and 20 Ω", in both locales. */
const coilList = (places: readonly number[]): Text => {
  const xs = places.map((i) => `$${PLUG_COILS[i]}\\ \\Omega$`);
  const en = xs.length === 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
  return t(en, xs.join("、"));
};

const plugKP = quantityKP(
  "reading-a-plug-resistance-box",
  t("Reading a plug resistance box", "读插入式电阻箱"),
  both(
    boxIntro,
    `Current takes the path through a plug, which has almost no resistance, and bypasses the coil beneath it. Add only the coils whose plugs are out:

$$R = \\sum R_{\\text{plugs out}}$$

> **Watch out.** With **every** plug in place the box gives almost $0\\ \\Omega$, not its greatest resistance.`,
    `电流从几乎没有电阻的铜塞通过，绕过它下面的电阻丝。只把拔出铜塞的电阻丝的阻值相加：

$$R = \\sum R_{\\text{拔出}}$$

> **注意。** 铜塞**全部**插上时电阻箱的电阻几乎为 $0\\ \\Omega$，而不是最大值。`,
  ),
  plugCases,
  (places) => {
    const total = PLUG_COILS.reduce((s, x) => s + x, 0);
    const R = places.reduce((s, i) => s + (PLUG_COILS[i] ?? 0), 0);
    const list = coilList(places);
    return {
      prompt: t(
        `A plug resistance box has coils of $1$, $2$, $2$, $5$, $10$, $20$ and $50\\ \\Omega$ in series, each under its own plug. The plugs over the ${list.en} coil${places.length === 1 ? " is" : "s are"} pulled out; the others are in place. What resistance does the box give?`,
        `插入式电阻箱中串联着 $1$、$2$、$2$、$5$、$10$、$20$、$50\\ \\Omega$ 的电阻丝，每根上方各有一个铜塞。${list["zh-CN"]}电阻丝上方的铜塞被拔出，其余铜塞都插着。电阻箱接入电路的电阻是多少？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        miss(
          total - R,
          "A plug in place shorts its coil: count the coils whose plugs are out.",
          "插上的铜塞把电阻丝短路：要算拔出铜塞的电阻丝。",
        ),
        miss(total, "Coils under plugs in place are shorted out and do not count.", "插着铜塞的电阻丝被短路，不计入。"),
      ],
      reason: same(`$$R = ${places.map((i) => PLUG_COILS[i]).join(" + ")} = ${qv(R, "Ω")}$$`),
      check: t(
        `The coils still plugged add to $${total - R}\\ \\Omega$, and $${R} + ${total - R} = ${total}\\ \\Omega$, the whole box. ✓`,
        `仍插着铜塞的电阻丝共 $${total - R}\\ \\Omega$，$${R} + ${total - R} = ${total}\\ \\Omega$，正是整个电阻箱的总电阻。✓`,
      ),
    };
  },
);

/** rangeCases are the multipliers of the dials of a resistance box. */
const rangeCases: readonly (readonly number[])[] = [
  [1000, 100, 10, 1],
  [100, 10, 1, 0.1],
  [100, 10, 1],
  [10, 1, 0.1],
  [10000, 1000, 100, 10],
  [10000, 1000, 100, 10, 1],
  [1000, 100, 10, 1, 0.1],
  [10, 1],
  [1000, 100],
  [10000, 1000, 100, 10, 1, 0.1],
  [100, 10],
  [1, 0.1],
];

const rangeKP = quantityKP(
  "greatest-resistance-of-a-dial-box",
  t("The greatest resistance of a dial box", "旋盘式电阻箱的最大阻值"),
  both(
    boxIntro,
    `Each dial reaches at most 9, so the greatest resistance is 9 times the sum of the multipliers: with dials $\\times 1000$ to $\\times 1$ it is $9999\\ \\Omega$. The smallest step is the smallest multiplier.

> **Watch out.** A box with four dials does not reach $10000\\ \\Omega$: every dial stops at 9.`,
    `每个旋盘最大指到 9，所以最大阻值等于倍率之和的 9 倍：旋盘为 $\\times 1000$ 到 $\\times 1$ 时最大为 $9999\\ \\Omega$。能调出的最小变化等于最小的倍率。

> **注意。** 四个旋盘的电阻箱达不到 $10000\\ \\Omega$：每个旋盘最大只到 9。`,
  ),
  rangeCases,
  (mults) => {
    const sum = mults.reduce((s, x) => s + x, 0);
    const R = 9 * sum;
    const names = mults.map((m) => `$\\times ${m}$`);
    return {
      prompt: t(
        `A dial resistance box has ${mults.length} dials, with multipliers ${names.join(", ")}, each marked 0 to 9. What is the greatest resistance it can give?`,
        `某旋盘式电阻箱有 ${mults.length} 个旋盘，倍率分别为 ${names.join("、")}，每个旋盘上标有 0 到 9。它能提供的最大阻值是多少？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        miss(
          10 * Math.max(...mults),
          "Each dial stops at 9, so the box falls just short of the next power of ten.",
          "每个旋盘最大只到 9，所以电阻箱差一点到下一个十的整数次幂。",
        ),
        miss(sum, "Each dial can show 9, not just 1: multiply the sum by 9.", "每个旋盘可以指到 9，而不只是 1：倍率之和要乘 9。"),
        miss(
          9 * Math.max(...mults),
          "Every dial adds its share: sum the multipliers of all the dials.",
          "每个旋盘都有贡献：要把所有旋盘的倍率加起来。",
        ),
      ],
      reason: same(`$$R_{\\max} = 9 \\times (${mults.join(" + ")}) = ${qv(R, "Ω")}$$`),
      check: t(
        `With every dial at 9 the box shows $${sh(R, 7)}$, and one more step of $${Math.min(...mults)}\\ \\Omega$ would need a dial at 10. ✓`,
        `所有旋盘都指 9 时示数为 $${sh(R, 7)}$，再增加 $${Math.min(...mults)}\\ \\Omega$ 就需要某个旋盘指到 10。✓`,
      ),
    };
  },
);

/** resistanceBoxesMiddle teaches reading dial and plug resistance boxes and their range. */
export const resistanceBoxesMiddle: TopicDef = {
  id: "resistance-boxes-middle",
  title: t("Resistance Boxes", "电阻箱"),
  summary: t(
    "Read a dial resistance box from its dials and multipliers, read a plug box from the plugs pulled out, and find the greatest resistance a dial box can give.",
    "由旋盘的数字和倍率读旋盘式电阻箱，由拔出的铜塞读插入式电阻箱，并求旋盘式电阻箱的最大阻值。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-middle"],
  encompasses: [],
  intro: t(
    `A sliding rheostat changes resistance smoothly, but nobody can read off exactly how much it puts in. When an experiment needs a known resistance, such as $35\\ \\Omega$ and not about $35\\ \\Omega$, a resistance box is used.

Some boxes have dials, one for each decimal place; older ones have rows of brass plugs that short coils out of the circuit. Both are read by adding up the resistances actually in the current's path.

In this lesson you read a dial box and a plug box, and find the greatest resistance a dial box can give.`,
    `滑动变阻器能连续改变电阻，但谁也读不出它接入了多少电阻。实验需要准确的电阻值，比如 $35\\ \\Omega$ 而不是大约 $35\\ \\Omega$ 时，就要用电阻箱。

有的电阻箱有旋盘，每个旋盘管一位数；较老的电阻箱则有一排铜塞，可以把电阻丝短路。两种电阻箱都是把电流实际经过的电阻相加来读数。

这节课读旋盘式和插入式电阻箱，并求旋盘式电阻箱的最大阻值。`,
  ),
  knowledgePoints: [dialKP, plugKP, rangeKP],
};

// Meters that overlap

/** ladderFigure draws three lamps in parallel, A₂ in the top rail between L₁ and L₂, A₁ in the bottom rail between L₂ and L₃, and A in the return line. */
const ladderFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 0]),
      wire([0, 0], [2, 0]),
      part("ammeter", [2, 0], [4, 0], { label: "A₂" }),
      wire([4, 0], [6, 0]),
      part("lamp", [2, 0], [2, 2], { label: "L₁" }),
      part("lamp", [4, 0], [4, 2], { label: "L₂" }),
      part("lamp", [6, 0], [6, 2], { label: "L₃" }),
      wire([2, 2], [4, 2]),
      part("ammeter", [4, 2], [6, 2], { label: "A₁", below: true }),
      wire([6, 2], [7, 2]),
      wire([7, 2], [7, 3]),
      part("ammeter", [7, 3], [4, 3], { label: "A", below: true }),
      wire([4, 3], [0, 3]),
    ],
    dots: [
      [2, 0],
      [4, 0],
      [4, 2],
      [6, 2],
    ],
  }),
  "Three lamps L₁, L₂ and L₃ stand side by side between a top and a bottom rail. The source feeds the top rail at its left end; ammeter A₂ is in the top rail between L₁ and L₂. The bottom rail leaves at its right end; ammeter A₁ is in it between L₂ and L₃. Ammeter A is in the line back to the source.",
  "三盏灯 L₁、L₂、L₃ 并排接在上、下两条导线之间。电源从左端接上导线，电流表 A₂ 在上导线中 L₁ 与 L₂ 之间；下导线从右端引出，电流表 A₁ 在下导线中 L₂ 与 L₃ 之间；电流表 A 在回到电源的导线中。",
);

/** ladderIntro is the shared opening of the knowledge points on ammeters in a ladder of three lamps. */
const ladderIntro = t(
  `In the circuit shown the three lamps are in **parallel**: each joins the top rail to the bottom rail. To find what an ammeter reads, follow the currents along the rails:

- the top rail carries the whole current $I$ to L₁; past L₁ only $I_2 + I_3$ is left, so A₂ reads $I_2 + I_3$;
- the bottom rail gathers $I_1$ from L₁, then $I_1 + I_2$ past L₂, so A₁ reads $I_1 + I_2$;
- A reads the whole current $I = I_1 + I_2 + I_3$.`,
  `图示电路中三盏灯**并联**：每盏灯都连接上、下两条导线。要判断电流表的示数，沿导线追踪电流：

- 上导线把总电流 $I$ 送到 L₁；经过 L₁ 后只剩 $I_2 + I_3$，所以 A₂ 的示数为 $I_2 + I_3$；
- 下导线先汇集 L₁ 的 $I_1$，经过 L₂ 后为 $I_1 + I_2$，所以 A₁ 的示数为 $I_1 + I_2$；
- A 的示数为总电流 $I = I_1 + I_2 + I_3$。`,
);

/** middleLampCases are the currents in A through L₁, L₂ and L₃. */
const middleLampCases: readonly (readonly [number, number, number])[] = [
  [0.2, 0.3, 0.5],
  [0.4, 0.1, 0.3],
  [0.5, 0.2, 0.6],
  [0.3, 0.4, 0.2],
  [0.6, 0.5, 0.1],
  [0.15, 0.25, 0.4],
  [0.8, 0.6, 0.3],
  [0.2, 0.7, 0.5],
  [1, 0.8, 0.4],
  [0.35, 0.45, 0.25],
  [0.12, 0.18, 0.3],
  [0.5, 0.9, 0.7],
];

/** r2 rounds a current to two decimals, so that sums of decimals read cleanly. */
const r2 = (x: number): number => Math.round(x * 1000) / 1000;

const middleLampKP = quantityKP(
  "middle-lamp-from-overlapping-ammeters",
  t("The middle lamp from overlapping ammeters", "由重叠的电流表求中间灯的电流"),
  both(
    ladderIntro,
    `A₁ and A₂ **both** count $I_2$, and together they count every lamp once more than A does, by $I_2$:

$$I_2 = I_{A_1} + I_{A_2} - I_A$$

> **Watch out.** Adding A₁ and A₂ counts the middle lamp twice; subtract the whole current once.`,
    `A₁ 和 A₂ **都**包含 $I_2$，两者之和比 A 的示数多出一个 $I_2$：

$$I_2 = I_{A_1} + I_{A_2} - I_A$$

> **注意。** A₁ 与 A₂ 相加时中间灯的电流算了两次；要减去一次总电流。`,
  ),
  middleLampCases,
  ([I1, I2, I3]) => {
    const A = r2(I1 + I2 + I3);
    const A1 = r2(I1 + I2);
    const A2 = r2(I2 + I3);
    return {
      prompt: t(
        `In the circuit shown, ammeter A reads $${sh(A)}\\ \\mathrm{A}$, A₁ reads $${sh(A1)}\\ \\mathrm{A}$ and A₂ reads $${sh(A2)}\\ \\mathrm{A}$. What is the current through lamp L₂?`,
        `如图所示电路中，电流表 A 的示数为 $${sh(A)}\\ \\mathrm{A}$，A₁ 的示数为 $${sh(A1)}\\ \\mathrm{A}$，A₂ 的示数为 $${sh(A2)}\\ \\mathrm{A}$。通过灯 L₂ 的电流是多少？`,
      ),
      answer: I2,
      unit: "A",
      figure: ladderFigure,
      mistakes: [
        miss(A1 + A2, "A₁ and A₂ both count L₂: subtract the whole current A.", "A₁ 和 A₂ 都包含 L₂ 的电流：要减去总电流 A。"),
        miss(A - A2, "That is L₁'s current: A₂ carries everything past L₁.", "这是 L₁ 的电流：A₂ 测的是经过 L₁ 之后的电流。"),
        miss(A - A1, "That is L₃'s current: A₁ carries L₁ and L₂.", "这是 L₃ 的电流：A₁ 测的是 L₁ 和 L₂ 的电流。"),
      ],
      reason: same(`$$I_2 = I_{A_1} + I_{A_2} - I_A = ${sh(A1)} + ${sh(A2)} - ${sh(A)} = ${qv(I2, "A")}$$`),
      check: t(
        `Then $I_1 = ${sh(A)} - ${sh(A2)} = ${sh(I1)}\\ \\mathrm{A}$ and $I_3 = ${sh(A)} - ${sh(A1)} = ${sh(I3)}\\ \\mathrm{A}$, and $${sh(I1)} + ${sh(I2)} + ${sh(I3)} = ${sh(A)}\\ \\mathrm{A}$. ✓`,
        `于是 $I_1 = ${sh(A)} - ${sh(A2)} = ${sh(I1)}\\ \\mathrm{A}$，$I_3 = ${sh(A)} - ${sh(A1)} = ${sh(I3)}\\ \\mathrm{A}$，$${sh(I1)} + ${sh(I2)} + ${sh(I3)} = ${sh(A)}\\ \\mathrm{A}$。✓`,
      ),
    };
  },
);

/** endLampCases are the currents in A through L₁, L₂ and L₃, and which end lamp is asked for. */
const endLampCases: readonly (readonly [number, number, number, 1 | 3])[] = [
  [0.3, 0.2, 0.4, 1],
  [0.5, 0.3, 0.25, 3],
  [0.6, 0.2, 0.1, 1],
  [0.2, 0.5, 0.35, 3],
  [0.45, 0.15, 0.3, 1],
  [0.1, 0.4, 0.55, 3],
  [0.7, 0.3, 0.2, 1],
  [0.25, 0.1, 0.8, 3],
  [0.15, 0.6, 0.2, 1],
  [0.4, 0.2, 0.65, 3],
  [1.2, 0.5, 0.4, 1],
  [0.3, 0.6, 0.9, 3],
];

const endLampKP = quantityKP(
  "end-lamp-from-overlapping-ammeters",
  t("An end lamp from overlapping ammeters", "由重叠的电流表求两端灯的电流"),
  both(
    ladderIntro,
    `A₂ carries every lamp but L₁, and A₁ every lamp but L₃, so

$$I_1 = I_A - I_{A_2}, \\qquad I_3 = I_A - I_{A_1}$$

> **Watch out.** A₂ is next to L₁ but does **not** carry L₁'s current: it carries what is left after L₁.`,
    `A₂ 测的是除 L₁ 以外各灯的电流，A₁ 测的是除 L₃ 以外各灯的电流，所以

$$I_1 = I_A - I_{A_2}, \\qquad I_3 = I_A - I_{A_1}$$

> **注意。** A₂ 紧挨着 L₁，但**不**测 L₁ 的电流：它测的是经过 L₁ 后剩下的电流。`,
  ),
  endLampCases,
  ([I1, I2, I3, which]) => {
    const A = r2(I1 + I2 + I3);
    const A1 = r2(I1 + I2);
    const A2 = r2(I2 + I3);
    const ans = which === 1 ? I1 : I3;
    const other = which === 1 ? I3 : I1;
    const near = which === 1 ? A2 : A1;
    return {
      prompt: t(
        `In the circuit shown, ammeter A reads $${sh(A)}\\ \\mathrm{A}$, A₁ reads $${sh(A1)}\\ \\mathrm{A}$ and A₂ reads $${sh(A2)}\\ \\mathrm{A}$. What is the current through lamp L${which === 1 ? "₁" : "₃"}?`,
        `如图所示电路中，电流表 A 的示数为 $${sh(A)}\\ \\mathrm{A}$，A₁ 的示数为 $${sh(A1)}\\ \\mathrm{A}$，A₂ 的示数为 $${sh(A2)}\\ \\mathrm{A}$。通过灯 L${which === 1 ? "₁" : "₃"} 的电流是多少？`,
      ),
      answer: ans,
      unit: "A",
      figure: ladderFigure,
      mistakes: [
        miss(
          other,
          `That is the other end lamp's current: ${which === 1 ? "A₂ leaves out L₁" : "A₁ leaves out L₃"}.`,
          `这是另一端灯的电流：${which === 1 ? "A₂ 不含 L₁" : "A₁ 不含 L₃"}。`,
        ),
        miss(near, "That ammeter carries two lamps, not one.", "这个电流表测的是两盏灯的电流，不是一盏。"),
        miss(I2, "That is the middle lamp's current, A₁ + A₂ − A.", "这是中间灯的电流 A₁ + A₂ − A。"),
      ],
      reason: same(`$$I_${which} = I_A - I_{A_${which === 1 ? 2 : 1}} = ${sh(A)} - ${sh(near)} = ${qv(ans, "A")}$$`),
      check: t(
        `The middle lamp has $${sh(A1)} + ${sh(A2)} - ${sh(A)} = ${sh(I2)}\\ \\mathrm{A}$, the other end lamp $${sh(other)}\\ \\mathrm{A}$, and the three add to $${sh(A)}\\ \\mathrm{A}$. ✓`,
        `中间灯的电流为 $${sh(A1)} + ${sh(A2)} - ${sh(A)} = ${sh(I2)}\\ \\mathrm{A}$，另一端灯为 $${sh(other)}\\ \\mathrm{A}$，三者之和为 $${sh(A)}\\ \\mathrm{A}$。✓`,
      ),
    };
  },
);

/** chainFigure draws three lamps in series, with V₁ across L₁ and L₂ and V₂ across L₂ and L₃. */
const chainFigure: Figure = fig(
  circuit({
    parts: [
      part("cell", [0, 3], [0, 1]),
      wire([0, 1], [1, 1]),
      part("lamp", [1, 1], [3, 1], { label: "L₁" }),
      part("lamp", [3, 1], [5, 1], { label: "L₂" }),
      part("lamp", [5, 1], [7, 1], { label: "L₃" }),
      wire([7, 1], [8, 1]),
      wire([8, 1], [8, 3]),
      wire([8, 3], [0, 3]),
      wire([1, 1], [1, 0]),
      part("voltmeter", [1, 0], [5, 0], { label: "V₁" }),
      wire([5, 0], [5, 1]),
      wire([3, 1], [3, 2]),
      part("voltmeter", [3, 2], [7, 2], { label: "V₂", below: true }),
      wire([7, 2], [7, 1]),
    ],
    dots: [
      [1, 1],
      [3, 1],
      [5, 1],
      [7, 1],
    ],
  }),
  "Lamps L₁, L₂ and L₃ in series with a source. Voltmeter V₁ is joined across L₁ and L₂ together, and voltmeter V₂ across L₂ and L₃ together.",
  "灯 L₁、L₂、L₃ 串联接在电源上。电压表 V₁ 接在 L₁ 和 L₂ 两端，电压表 V₂ 接在 L₂ 和 L₃ 两端。",
);

/** chainCases are the voltages in V across L₁, L₂ and L₃ in series. */
const chainCases: readonly (readonly [number, number, number])[] = [
  [2, 3, 4],
  [1.5, 1, 3.5],
  [3, 2.5, 0.5],
  [4, 1.5, 0.5],
  [1, 4, 1],
  [2.5, 2, 1.5],
  [0.5, 3.5, 2],
  [1.2, 1.8, 3],
  [3, 0.5, 2.5],
  [2, 6, 4],
  [1.5, 4.5, 6],
  [3, 5, 4],
];

const chainKP = quantityKP(
  "middle-lamp-from-overlapping-voltmeters",
  t("The middle lamp from overlapping voltmeters", "由重叠的电压表求中间灯的电压"),
  t(
    `In the circuit shown the lamps are in **series**, so their voltages add to the supply's: $U = U_1 + U_2 + U_3$. Voltmeter V₁ is across L₁ and L₂, so it reads $U_1 + U_2$; V₂ is across L₂ and L₃, so it reads $U_2 + U_3$. Together they count L₂ twice:

$$U_2 = U_{V_1} + U_{V_2} - U$$

> **Watch out.** Find which lamps lie between each voltmeter's two ends; a voltmeter beside a lamp is not always across it alone.`,
    `图示电路中三盏灯**串联**，各灯电压之和等于电源电压：$U = U_1 + U_2 + U_3$。电压表 V₁ 接在 L₁ 和 L₂ 两端，示数为 $U_1 + U_2$；V₂ 接在 L₂ 和 L₃ 两端，示数为 $U_2 + U_3$。两者之和把 L₂ 算了两次：

$$U_2 = U_{V_1} + U_{V_2} - U$$

> **注意。** 先找出每个电压表两端之间有哪几盏灯；电压表画在某盏灯旁边，不一定只测这一盏灯。`,
  ),
  chainCases,
  ([U1, U2, U3]) => {
    const U = r2(U1 + U2 + U3);
    const V1 = r2(U1 + U2);
    const V2 = r2(U2 + U3);
    return {
      prompt: t(
        `In the circuit shown the source gives $${sh(U)}\\ \\mathrm{V}$, voltmeter V₁ reads $${sh(V1)}\\ \\mathrm{V}$ and V₂ reads $${sh(V2)}\\ \\mathrm{V}$. What is the voltage across lamp L₂?`,
        `如图所示电路中，电源电压为 $${sh(U)}\\ \\mathrm{V}$，电压表 V₁ 的示数为 $${sh(V1)}\\ \\mathrm{V}$，V₂ 的示数为 $${sh(V2)}\\ \\mathrm{V}$。灯 L₂ 两端的电压是多少？`,
      ),
      answer: U2,
      unit: "V",
      figure: chainFigure,
      mistakes: [
        miss(U - V2, "That is L₁'s voltage: V₂ covers L₂ and L₃.", "这是 L₁ 的电压：V₂ 测的是 L₂ 和 L₃ 的电压。"),
        miss(U - V1, "That is L₃'s voltage: V₁ covers L₁ and L₂.", "这是 L₃ 的电压：V₁ 测的是 L₁ 和 L₂ 的电压。"),
        miss(V1 + V2, "V₁ and V₂ both cover L₂: subtract the supply's voltage.", "V₁ 和 V₂ 都包含 L₂：要减去电源电压。"),
      ],
      reason: same(`$$U_2 = U_{V_1} + U_{V_2} - U = ${sh(V1)} + ${sh(V2)} - ${sh(U)} = ${qv(U2, "V")}$$`),
      check: t(
        `Then $U_1 = ${sh(U)} - ${sh(V2)} = ${sh(U1)}\\ \\mathrm{V}$ and $U_3 = ${sh(U)} - ${sh(V1)} = ${sh(U3)}\\ \\mathrm{V}$, and $${sh(U1)} + ${sh(U2)} + ${sh(U3)} = ${sh(U)}\\ \\mathrm{V}$. ✓`,
        `于是 $U_1 = ${sh(U)} - ${sh(V2)} = ${sh(U1)}\\ \\mathrm{V}$，$U_3 = ${sh(U)} - ${sh(V1)} = ${sh(U3)}\\ \\mathrm{V}$，$${sh(U1)} + ${sh(U2)} + ${sh(U3)} = ${sh(U)}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** overlappingMetersMiddle teaches reading circuits where two ammeters or two voltmeters each take in a shared lamp. */
export const overlappingMetersMiddle: TopicDef = {
  id: "overlapping-meters-middle",
  title: t("Meters That Overlap", "测量范围重叠的电表"),
  summary: t(
    "Find what each meter takes in when two ammeters in a ladder of parallel lamps, or two voltmeters across a chain of series lamps, share a lamp, and work out each lamp's current or voltage.",
    "当并联灯组中的两个电流表、或串联灯组上的两个电压表测量范围有一盏灯重叠时，判断每个电表测的是什么，并求出各灯的电流或电压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["reading-circuit-diagrams-middle"],
  encompasses: [],
  intro: t(
    `A circuit diagram is often drawn to look tidy, not to make each meter's job plain. An ammeter between two lamps in a rail, or a voltmeter whose ends straddle two lamps, measures more than the lamp it sits beside.

The way through is to follow the current along each wire, or to find which parts lie between a voltmeter's two ends. When two meters both take in the same lamp, their sum counts that lamp twice, and the total removes it once.

In this lesson you find the current through the middle and end lamps of a parallel ladder from three ammeters, and the voltage across the middle lamp of a series chain from two voltmeters and the supply.`,
    `电路图常常画得整齐好看，却不一定让每个电表测什么一目了然。接在两盏灯之间导线上的电流表、两端跨过两盏灯的电压表，测的都不只是它旁边那盏灯。

办法是沿导线追踪电流，或者找出电压表两端之间有哪些元件。两个电表都包含同一盏灯时，它们的和把这盏灯算了两次，减去总量就去掉一次。

这节课由三个电流表的示数求并联灯组中间灯和两端灯的电流，并由两个电压表和电源电压求串联灯组中间灯的电压。`,
  ),
  knowledgePoints: [middleLampKP, endLampKP, chainKP],
};

// Heating times with two coils

/** coilsIntro is the shared opening of the knowledge points on boiling the same water with two coils. */
const coilsIntro = t(
  `A kettle has two heating coils. Coil 1 alone boils a fill of water in time $t_1$, coil 2 alone in $t_2$. The supply's voltage $U$ is fixed and losses are ignored, so the heat needed, $Q = \\frac{U^2}{R}t$, is the same each time: **the time is proportional to the resistance**, $t \\propto R$.

- In **series** the resistances add, so the times add: $t = t_1 + t_2$.
- In **parallel** the powers add: $\\frac{Q}{t} = \\frac{Q}{t_1} + \\frac{Q}{t_2}$, so $\\frac{1}{t} = \\frac{1}{t_1} + \\frac{1}{t_2}$ and $t = \\frac{t_1 t_2}{t_1 + t_2}$.`,
  `电热水壶有两根电热丝。只用电热丝 1 烧开一壶水用时 $t_1$，只用电热丝 2 用时 $t_2$。电源电压 $U$ 不变，不计热量损失，所需热量 $Q = \\frac{U^2}{R}t$ 每次都相同：**加热时间与电阻成正比**，$t \\propto R$。

- **串联**时电阻相加，时间也相加：$t = t_1 + t_2$。
- **并联**时功率相加：$\\frac{Q}{t} = \\frac{Q}{t_1} + \\frac{Q}{t_2}$，所以 $\\frac{1}{t} = \\frac{1}{t_1} + \\frac{1}{t_2}$，$t = \\frac{t_1 t_2}{t_1 + t_2}$。`,
);

/** seriesCoilCases are the times in min for coil 1 and coil 2 alone. */
const seriesCoilCases: readonly (readonly [number, number])[] = [
  [10, 15],
  [6, 12],
  [4, 6],
  [12, 20],
  [9, 18],
  [15, 30],
  [8, 12],
  [10, 30],
  [20, 30],
  [3, 9],
  [14, 21],
  [18, 36],
];

const seriesCoilKP = quantityKP(
  "heating-time-with-two-coils-in-series",
  t("The heating time with two coils in series", "两根电热丝串联时的加热时间"),
  both(
    coilsIntro,
    `> **Watch out.** Two coils in series heat **more slowly** than either alone: the resistance is larger, so the power is smaller.`,
    `> **注意。** 两根电热丝串联时比单独用任何一根都**慢**：电阻变大，功率变小。`,
  ),
  seriesCoilCases,
  ([t1, t2]) => {
    const tt = t1 + t2;
    return {
      prompt: t(
        `A kettle boils its water in $${t1}\\ \\mathrm{min}$ with coil 1 alone and in $${t2}\\ \\mathrm{min}$ with coil 2 alone, on the same supply. How long does it take with the two coils in series? (Ignore heat losses.)`,
        `电热水壶在同一电源上只用电热丝 1 时烧开一壶水用 $${t1}\\ \\mathrm{min}$，只用电热丝 2 时用 $${t2}\\ \\mathrm{min}$。把两根电热丝串联使用，烧开同样一壶水要多长时间？（不计热量损失）`,
      ),
      answer: tt,
      unit: "min",
      mistakes: [
        miss(
          (t1 * t2) / (t1 + t2),
          "That is the time in parallel; in series the resistance is larger and heating slower.",
          "这是并联时的时间；串联时电阻更大，加热更慢。",
        ),
        miss(
          (t1 + t2) / 2,
          "The times do not average: in series the resistances, and so the times, add.",
          "时间不能取平均：串联时电阻相加，时间也相加。",
        ),
      ],
      reason: same(`$$t = t_1 + t_2 = ${t1} + ${t2} = ${qv(tt, "min")}$$`),
      check: t(
        `With $R \\propto t$, the series resistance is $${t1} + ${t2} = ${tt}$ units against $${t1}$ and $${t2}$, so the power is smaller than either's and the time longer. ✓`,
        `按 $R \\propto t$，串联电阻为 $${t1} + ${t2} = ${tt}$ 份，大于 $${t1}$ 份和 $${t2}$ 份，所以功率比单独用任何一根都小，时间更长。✓`,
      ),
    };
  },
);

/** parallelCoilCases are the times in min for coil 1 and coil 2 alone. */
const parallelCoilCases: readonly (readonly [number, number])[] = [
  [10, 15],
  [6, 12],
  [12, 24],
  [20, 30],
  [15, 30],
  [30, 60],
  [24, 40],
  [20, 80],
  [21, 42],
  [3, 6],
  [45, 90],
  [27, 54],
];

const parallelCoilKP = quantityKP(
  "heating-time-with-two-coils-in-parallel",
  t("The heating time with two coils in parallel", "两根电热丝并联时的加热时间"),
  both(
    coilsIntro,
    `> **Watch out.** Two coils in parallel heat **faster** than either alone, so the time is less than the shorter time, not the average.`,
    `> **注意。** 两根电热丝并联时比单独用任何一根都**快**，时间比较短的那个还短，不是平均值。`,
  ),
  parallelCoilCases,
  ([t1, t2]) => {
    const tt = (t1 * t2) / (t1 + t2);
    return {
      prompt: t(
        `A kettle boils its water in $${t1}\\ \\mathrm{min}$ with coil 1 alone and in $${t2}\\ \\mathrm{min}$ with coil 2 alone, on the same supply. How long does it take with the two coils in parallel? (Ignore heat losses.)`,
        `电热水壶在同一电源上只用电热丝 1 时烧开一壶水用 $${t1}\\ \\mathrm{min}$，只用电热丝 2 时用 $${t2}\\ \\mathrm{min}$。把两根电热丝并联使用，烧开同样一壶水要多长时间？（不计热量损失）`,
      ),
      answer: tt,
      unit: "min",
      mistakes: [
        miss(
          t1 + t2,
          "That is the time in series; in parallel the powers add and heating is faster.",
          "这是串联时的时间；并联时功率相加，加热更快。",
        ),
        miss((t1 + t2) / 2, "The times do not average: in parallel the powers add.", "时间不能取平均：并联时功率相加。"),
      ],
      reason: same(`$$t = \\frac{t_1 t_2}{t_1 + t_2} = \\frac{${t1} \\times ${t2}}{${t1} + ${t2}} = ${qv(tt, "min")}$$`),
      check: t(
        `Each minute coil 1 gives $\\frac{1}{${t1}}$ of the heat and coil 2 $\\frac{1}{${t2}}$; together $\\frac{1}{${t1}} + \\frac{1}{${t2}} = \\frac{1}{${sh(tt)}}$ of it. ✓`,
        `每分钟电热丝 1 提供所需热量的 $\\frac{1}{${t1}}$，电热丝 2 提供 $\\frac{1}{${t2}}$，合起来为 $\\frac{1}{${t1}} + \\frac{1}{${t2}} = \\frac{1}{${sh(tt)}}$。✓`,
      ),
    };
  },
);

/** oneCoilCases are the time in min for coil 1 alone and for both coils in parallel. */
const oneCoilCases: readonly (readonly [number, number])[] = [
  [10, 6],
  [6, 4],
  [12, 8],
  [20, 12],
  [30, 20],
  [24, 15],
  [20, 16],
  [21, 14],
  [3, 2],
  [45, 30],
  [27, 18],
  [9, 6],
];

const oneCoilKP = quantityKP(
  "one-coils-heating-time-from-the-parallel-time",
  t("One coil's time from the parallel time", "由并联时间求一根电热丝的加热时间"),
  both(
    coilsIntro,
    `From $\\frac{1}{t} = \\frac{1}{t_1} + \\frac{1}{t_2}$, the time for coil 2 alone is

$$\\frac{1}{t_2} = \\frac{1}{t} - \\frac{1}{t_1}, \\qquad t_2 = \\frac{t_1 t}{t_1 - t}$$

> **Watch out.** Subtract the **rates** $\\frac{1}{t}$, not the times.`,
    `由 $\\frac{1}{t} = \\frac{1}{t_1} + \\frac{1}{t_2}$，只用电热丝 2 的时间为

$$\\frac{1}{t_2} = \\frac{1}{t} - \\frac{1}{t_1}, \\qquad t_2 = \\frac{t_1 t}{t_1 - t}$$

> **注意。** 相减的是**快慢** $\\frac{1}{t}$，不是时间本身。`,
  ),
  oneCoilCases,
  ([t1, tp]) => {
    const t2 = (t1 * tp) / (t1 - tp);
    return {
      prompt: t(
        `A kettle boils its water in $${t1}\\ \\mathrm{min}$ with coil 1 alone, and in $${tp}\\ \\mathrm{min}$ with coils 1 and 2 in parallel, on the same supply. How long would coil 2 alone take? (Ignore heat losses.)`,
        `电热水壶在同一电源上只用电热丝 1 时烧开一壶水用 $${t1}\\ \\mathrm{min}$，电热丝 1、2 并联时用 $${tp}\\ \\mathrm{min}$。只用电热丝 2 要多长时间？（不计热量损失）`,
      ),
      answer: t2,
      unit: "min",
      mistakes: [
        miss(t1 - tp, "Subtract the rates 1/t, not the times.", "要把快慢 1/t 相减，而不是把时间相减。"),
        miss(t1 + tp, "Coil 2's time comes from the rates, 1/t₂ = 1/t − 1/t₁.", "电热丝 2 的时间要由 1/t₂ = 1/t − 1/t₁ 求出。"),
      ],
      reason: same(`$$t_2 = \\frac{t_1 t}{t_1 - t} = \\frac{${t1} \\times ${tp}}{${t1} - ${tp}} = ${qv(t2, "min")}$$`),
      check: t(
        `In parallel: $\\frac{${t1} \\times ${sh(t2)}}{${t1} + ${sh(t2)}} = ${sh(tp)}\\ \\mathrm{min}$. ✓`,
        `并联时：$\\frac{${t1} \\times ${sh(t2)}}{${t1} + ${sh(t2)}} = ${sh(tp)}\\ \\mathrm{min}$。✓`,
      ),
    };
  },
);

/** heatingTimesWithTwoCoilsMiddle teaches how long two heating coils take to boil the same water together, in series and in parallel. */
export const heatingTimesWithTwoCoilsMiddle: TopicDef = {
  id: "heating-times-with-two-coils-middle",
  title: t("Heating Times with Two Coils", "两根电热丝的加热时间"),
  summary: t(
    "On a fixed supply the time to heat the same water is proportional to the resistance: find the time with two coils in series, the time with them in parallel, and one coil's time from the parallel time.",
    "电源电压不变时，加热同样的水所用时间与电阻成正比：求两根电热丝串联和并联时的加热时间，并由并联时间求一根电热丝的加热时间。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["joules-law-middle"],
  encompasses: [],
  intro: t(
    `Some kettles and cookers have two heating coils that can be used one at a time, in series or in parallel. Which way boils the water fastest, and how long does it take?

On a fixed supply every way must give the same heat $Q = \\frac{U^2}{R}t$, so the time is proportional to the resistance. In series the resistances, and so the times, add; in parallel the powers add, so the rates $\\frac{1}{t}$ add, much as two taps fill a tank together.

In this lesson you find the time with two coils in series, the time with them in parallel, and one coil's own time from the time in parallel.`,
    `有的电热水壶和电饭锅有两根电热丝，可以单独用一根，也可以串联或并联使用。哪种方式烧水最快？要用多长时间？

电源电压不变时，每种方式都要提供同样的热量 $Q = \\frac{U^2}{R}t$，所以时间与电阻成正比。串联时电阻相加，时间也相加；并联时功率相加，所以“快慢” $\\frac{1}{t}$ 相加，就像两个水龙头一起往水池里放水。

这节课求两根电热丝串联和并联时的加热时间，并由并联时的时间求一根电热丝单独使用的时间。`,
  ),
  knowledgePoints: [seriesCoilKP, parallelCoilKP, oneCoilKP],
};

// Voltage drop on long leads

/** leadsIntro is the shared opening of the knowledge points on an appliance at the end of long leads. */
const leadsIntro = t(
  `An appliance rated $P_0$ at $220\\ \\mathrm{V}$ has a resistance $R = \\frac{U_0^2}{P_0}$, which we take as fixed. Joined to a $220\\ \\mathrm{V}$ supply by long leads of total resistance $r$ (both wires together), it is in **series** with the leads:

$$I = \\frac{U}{R + r}, \\qquad U_{\\text{appliance}} = IR, \\qquad P = I^2R, \\qquad P_{\\text{leads}} = I^2r$$

So the appliance gets less than $220\\ \\mathrm{V}$ and works below its rated power, and the leads warm up.`,
  `额定电压 $220\\ \\mathrm{V}$、额定功率 $P_0$ 的用电器电阻为 $R = \\frac{U_0^2}{P_0}$，认为它不变。用总电阻为 $r$（两根导线合计）的长导线把它接到 $220\\ \\mathrm{V}$ 的电源上，它与导线**串联**：

$$I = \\frac{U}{R + r}, \\qquad U_{\\text{用电器}} = IR, \\qquad P = I^2R, \\qquad P_{\\text{导线}} = I^2r$$

所以用电器得到的电压低于 $220\\ \\mathrm{V}$，实际功率小于额定功率，导线也会发热。`,
);

/** leadCases are the appliance's rated power in W at 220 V and the leads' total resistance in Ω. */
const leadCases: readonly (readonly [number, number])[] = [
  [484, 14],
  [1210, 6],
  [1936, 4],
  [968, 9],
  [2420, 4],
  [484, 22],
  [1936, 6],
  [1100, 11],
  [1936, 7],
  [1210, 12],
  [968, 16],
  [2420, 7],
];

/** U0 is the supply's and the appliances' rated voltage in V. */
const U0 = 220;

/** leadsOf works an appliance on long leads: its resistance, the current, its voltage and power, and the leads' power. */
const leadsOf = ([P0, r]: readonly [number, number]) => {
  const R = (U0 * U0) / P0;
  const I = U0 / (R + r);
  return { P0, r, R, I, U: I * R, P: I * I * R, Pl: I * I * r, I0: P0 / U0 };
};

const leadVoltKP = quantityKP(
  "voltage-at-the-end-of-long-leads",
  t("The voltage at the end of long leads", "长导线末端用电器两端的电压"),
  both(
    leadsIntro,
    `> **Watch out.** The current is set by $R + r$, not by the rated power: the rated current $\\frac{P_0}{U_0}$ flows only when the appliance gets the full $220\\ \\mathrm{V}$.`,
    `> **注意。** 电流由 $R + r$ 决定，而不是由额定功率决定：只有用电器得到 $220\\ \\mathrm{V}$ 时才通过额定电流 $\\frac{P_0}{U_0}$。`,
  ),
  leadCases,
  (c) => {
    const w = leadsOf(c);
    return {
      prompt: t(
        `An appliance marked "$220\\ \\mathrm{V}$ $${w.P0}\\ \\mathrm{W}$" is joined to a $220\\ \\mathrm{V}$ supply by long leads whose two wires have a total resistance of $${w.r}\\ \\Omega$. Taking its resistance as fixed, what voltage does the appliance get?`,
        `标有“$220\\ \\mathrm{V}$ $${w.P0}\\ \\mathrm{W}$”的用电器用长导线接到 $220\\ \\mathrm{V}$ 的电源上，两根导线的总电阻为 $${w.r}\\ \\Omega$。认为用电器电阻不变，它两端的电压是多少？`,
      ),
      answer: w.U,
      unit: "V",
      mistakes: [
        miss(U0 - w.I0 * w.r, "The current is not the rated current: find it from R + r first.", "电流不是额定电流：要先由 R + r 求电流。"),
        miss(U0 - w.U, "That is the voltage lost in the leads, not the appliance's.", "这是导线上分得的电压，不是用电器的电压。"),
        miss(
          U0 * (1 - w.r / w.R),
          "Share the voltage in proportion to the resistances: U·R/(R + r).",
          "电压要按电阻之比分配：U·R/(R + r)。",
        ),
      ],
      reason: same(
        `$$R = \\frac{220^2}{${w.P0}} = ${qv(w.R, "Ω")}, \\quad I = \\frac{220}{${sh(w.R)} + ${w.r}} = ${qv(w.I, "A")}, \\quad U = IR = ${qv(w.U, "V")}$$`,
      ),
      check: t(
        `The leads take $${sh(w.I)} \\times ${w.r} = ${sh(w.I * w.r)}\\ \\mathrm{V}$, and $${sh(w.U)} + ${sh(w.I * w.r)} = 220\\ \\mathrm{V}$. ✓`,
        `导线分得 $${sh(w.I)} \\times ${w.r} = ${sh(w.I * w.r)}\\ \\mathrm{V}$，$${sh(w.U)} + ${sh(w.I * w.r)} = 220\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

const leadPowerKP = quantityKP(
  "actual-power-at-the-end-of-long-leads",
  t("The actual power at the end of long leads", "长导线末端用电器的实际功率"),
  both(
    leadsIntro,
    `With the voltage $U$ it actually gets, the appliance's power is $P = \\frac{U^2}{R}$, or $P = P_0\\left(\\frac{U}{U_0}\\right)^2$.

> **Watch out.** The power falls with the **square** of the voltage: $10\\%$ less voltage gives about $19\\%$ less power.`,
    `用电器实际得到电压 $U$ 时，实际功率为 $P = \\frac{U^2}{R}$，即 $P = P_0\\left(\\frac{U}{U_0}\\right)^2$。

> **注意。** 功率与电压的**平方**成正比：电压低 $10\\%$，功率约低 $19\\%$。`,
  ),
  leadCases,
  (c) => {
    const w = leadsOf(c);
    return {
      prompt: t(
        `An appliance marked "$220\\ \\mathrm{V}$ $${w.P0}\\ \\mathrm{W}$" is joined to a $220\\ \\mathrm{V}$ supply by long leads whose two wires have a total resistance of $${w.r}\\ \\Omega$. Taking its resistance as fixed, what is its actual power?`,
        `标有“$220\\ \\mathrm{V}$ $${w.P0}\\ \\mathrm{W}$”的用电器用长导线接到 $220\\ \\mathrm{V}$ 的电源上，两根导线的总电阻为 $${w.r}\\ \\Omega$。认为用电器电阻不变，它的实际功率是多少？`,
      ),
      answer: w.P,
      unit: "W",
      mistakes: [
        miss(
          w.P0,
          "The appliance does not get its rated voltage, so it does not work at its rated power.",
          "用电器得不到额定电压，所以达不到额定功率。",
        ),
        miss(
          w.P0 - w.Pl,
          "The supply does not give the rated power either: find the current from R + r.",
          "电源输出的也不是额定功率：要由 R + r 求电流。",
        ),
        miss(
          U0 * w.I,
          "That is the power the supply gives, leads included; it is also what P₀·U/U₀ gives, but power goes with the square of the voltage.",
          "这是电源输出的总功率，包括导线上的功率；也就是 P₀·U/U₀，但功率与电压的平方成正比。",
        ),
      ],
      reason: same(
        `$$R = ${qv(w.R, "Ω")}, \\quad I = \\frac{220}{${sh(w.R)} + ${w.r}} = ${qv(w.I, "A")}, \\quad P = I^2R = ${sh(w.I)}^2 \\times ${sh(w.R)} = ${qv(w.P, "W")}$$`,
      ),
      check: t(
        `$P_0\\left(\\frac{U}{U_0}\\right)^2 = ${w.P0} \\times \\left(\\frac{${sh(w.U)}}{220}\\right)^2 = ${sh(w.P)}\\ \\mathrm{W}$. ✓`,
        `$P_0\\left(\\frac{U}{U_0}\\right)^2 = ${w.P0} \\times \\left(\\frac{${sh(w.U)}}{220}\\right)^2 = ${sh(w.P)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

const leadLossKP = quantityKP(
  "power-lost-in-long-leads",
  t("The power lost in long leads", "长导线上损失的功率"),
  both(
    leadsIntro,
    `The leads carry the same current as the appliance, so they turn $P_{\\text{leads}} = I^2r$ into heat.

> **Watch out.** Use the leads' own resistance $r$ with the current, not the voltage of the supply: $\\frac{U^2}{r}$ would be the power if the leads alone were across $220\\ \\mathrm{V}$.`,
    `导线与用电器串联，电流相同，所以导线上的发热功率为 $P_{\\text{导线}} = I^2r$。

> **注意。** 要用导线自身的电阻 $r$ 和电流计算，不能用电源电压：$\\frac{U^2}{r}$ 是导线单独接在 $220\\ \\mathrm{V}$ 上的功率。`,
  ),
  leadCases,
  (c) => {
    const w = leadsOf(c);
    return {
      prompt: t(
        `An appliance marked "$220\\ \\mathrm{V}$ $${w.P0}\\ \\mathrm{W}$" is joined to a $220\\ \\mathrm{V}$ supply by long leads whose two wires have a total resistance of $${w.r}\\ \\Omega$. Taking its resistance as fixed, how much power is turned into heat in the leads?`,
        `标有“$220\\ \\mathrm{V}$ $${w.P0}\\ \\mathrm{W}$”的用电器用长导线接到 $220\\ \\mathrm{V}$ 的电源上，两根导线的总电阻为 $${w.r}\\ \\Omega$。认为用电器电阻不变，导线上发热的功率是多少？`,
      ),
      answer: w.Pl,
      unit: "W",
      mistakes: [
        miss(w.I0 * w.I0 * w.r, "The current is less than the rated current: find it from R + r.", "电流小于额定电流：要由 R + r 求电流。"),
        miss(w.P0 - w.P, "The supply's output also falls, so the loss is not P₀ − P.", "电源输出的功率也变小了，所以损失不是 P₀ − P。"),
      ],
      reason: same(
        `$$I = \\frac{220}{${sh(w.R)} + ${w.r}} = ${qv(w.I, "A")}, \\quad P_{\\text{leads}} = I^2r = ${sh(w.I)}^2 \\times ${w.r} = ${qv(w.Pl, "W")}$$`,
      ),
      check: t(
        `The supply gives $220 \\times ${sh(w.I)} = ${sh(U0 * w.I)}\\ \\mathrm{W}$: $${sh(w.P)}\\ \\mathrm{W}$ to the appliance and $${sh(w.Pl)}\\ \\mathrm{W}$ to the leads. ✓`,
        `电源输出 $220 \\times ${sh(w.I)} = ${sh(U0 * w.I)}\\ \\mathrm{W}$：用电器 $${sh(w.P)}\\ \\mathrm{W}$，导线 $${sh(w.Pl)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** voltageDropOnLongLeadsMiddle teaches an appliance at the end of long leads: its voltage, its actual power and the power lost in the leads. */
export const voltageDropOnLongLeadsMiddle: TopicDef = {
  id: "voltage-drop-on-long-leads-middle",
  title: t("Appliances on Long Leads", "长导线上的用电器"),
  summary: t(
    "Treat long leads as a resistance in series with an appliance: find the voltage the appliance gets, its actual power, and the power turned into heat in the leads.",
    "把长导线看作与用电器串联的电阻：求用电器两端的电压、它的实际功率，以及导线上发热的功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["actual-power-middle"],
  encompasses: [],
  intro: t(
    `A heater at the far end of a long extension lead, or a farmhouse at the end of a long country line, often works weakly, and the lead itself grows warm.

The leads are not perfect conductors. Their resistance is in series with the appliance, so they take a share of the supply's voltage, and the appliance's power falls with the square of what is left. The heat in the leads is wasted, and in a thin or coiled lead it can be dangerous.

In this lesson you find the voltage an appliance gets at the end of long leads, its actual power, and the power lost in the leads.`,
    `接在长长的插线板末端的电暖器，或者长长的农村线路尽头的农户，用电器常常不够劲，导线本身还会发热。

导线不是理想导体。它的电阻与用电器串联，要分走一部分电源电压，用电器的功率随剩下电压的平方减小。导线上的发热白白浪费，导线细或盘绕在一起时还可能有危险。

这节课求长导线末端用电器两端的电压、它的实际功率，以及导线上损失的功率。`,
  ),
  knowledgePoints: [leadVoltKP, leadPowerKP, leadLossKP],
};

// Heaters with three settings

/** threeIntro is the shared opening of the knowledge points on heaters with three settings. */
const threeIntro = t(
  `Many heaters have **three settings** made from two coils $R_1$ and $R_2$ on a fixed $220\\ \\mathrm{V}$. Since $P = \\frac{U^2}{R}$, the smaller the resistance, the higher the setting:

- **low**: $R_1$ and $R_2$ in **series**, $P_{\\text{low}} = \\frac{U^2}{R_1 + R_2}$;
- **middle**: $R_1$ alone, $P_{\\text{mid}} = \\frac{U^2}{R_1}$;
- **high**: $R_1$ and $R_2$ in **parallel**, $P_{\\text{high}} = \\frac{U^2}{R_1} + \\frac{U^2}{R_2}$.`,
  `许多电热器用两根电热丝 $R_1$、$R_2$ 在 $220\\ \\mathrm{V}$ 电压下组成**三个挡位**。由 $P = \\frac{U^2}{R}$，电阻越小，挡位越高：

- **低温挡**：$R_1$、$R_2$ **串联**，$P_{\\text{低}} = \\frac{U^2}{R_1 + R_2}$；
- **中温挡**：只有 $R_1$，$P_{\\text{中}} = \\frac{U^2}{R_1}$；
- **高温挡**：$R_1$、$R_2$ **并联**，$P_{\\text{高}} = \\frac{U^2}{R_1} + \\frac{U^2}{R_2}$。`,
);

/** Setting is one of the three settings of a heater. */
type Setting = "low" | "mid" | "high";

/** settingName names a setting in both locales. */
const settingName: Record<Setting, Text> = {
  low: t("low", "低温"),
  mid: t("middle", "中温"),
  high: t("high", "高温"),
};

/** powersOf gives the three settings' powers in W of coils R₁ and R₂ in Ω on 220 V. */
const powersOf = (R1: number, R2: number): Record<Setting, number> => ({
  low: (U0 * U0) / (R1 + R2),
  mid: (U0 * U0) / R1,
  high: (U0 * U0) / R1 + (U0 * U0) / R2,
});

/** settingCases are the coils R₁ and R₂ in Ω and the setting asked for. */
const settingCases: readonly (readonly [number, number, Setting])[] = [
  [44, 66, "low"],
  [55, 55, "high"],
  [40, 60, "low"],
  [48.4, 96.8, "high"],
  [88, 33, "low"],
  [50, 30, "low"],
  [44, 176, "high"],
  [110, 110, "high"],
  [22, 66, "low"],
  [80, 40, "high"],
  [100, 60, "low"],
  [121, 60.5, "high"],
];

const settingKP = quantityKP(
  "power-of-a-three-setting-heater",
  t("The power of a three-setting heater", "三挡电热器的功率"),
  both(
    threeIntro,
    `> **Watch out.** Series gives the **low** setting, not the high one: more resistance on the same voltage means less power.`,
    `> **注意。** 串联是**低温挡**，不是高温挡：电压相同时电阻越大功率越小。`,
  ),
  settingCases,
  ([R1, R2, s]) => {
    const P = powersOf(R1, R2);
    const other: Setting = s === "low" ? "high" : "low";
    return {
      prompt: t(
        `A heater on $220\\ \\mathrm{V}$ has coils $R_1 = ${R1}\\ \\Omega$ and $R_2 = ${R2}\\ \\Omega$. On its low setting they are in series, on the middle setting $R_1$ works alone, and on the high setting they are in parallel. What is its power on the ${settingName[s].en} setting?`,
        `某电热器接在 $220\\ \\mathrm{V}$ 电压上，有两根电热丝 $R_1 = ${R1}\\ \\Omega$、$R_2 = ${R2}\\ \\Omega$。低温挡时两者串联，中温挡时只有 $R_1$ 工作，高温挡时两者并联。它在${settingName[s]["zh-CN"]}挡的功率是多少？`,
      ),
      answer: P[s],
      unit: "W",
      mistakes: [
        miss(
          P[other],
          `That is the ${settingName[other].en} setting's power: ${s === "low" ? "series is the low setting" : "parallel is the high setting"}.`,
          `这是${settingName[other]["zh-CN"]}挡的功率：${s === "low" ? "串联是低温挡" : "并联是高温挡"}。`,
        ),
        miss(P.mid, "That is the middle setting, R₁ alone.", "这是中温挡，只有 R₁ 工作。"),
        miss((U0 * U0) / R2, "That is R₂ alone, which is not one of the settings.", "这是只有 R₂ 工作时的功率，不是题中的挡位。"),
      ],
      reason: same(
        s === "low"
          ? `$$P_{\\text{low}} = \\frac{U^2}{R_1 + R_2} = \\frac{220^2}{${R1} + ${R2}} = ${qv(P.low, "W")}$$`
          : `$$P_{\\text{high}} = \\frac{U^2}{R_1} + \\frac{U^2}{R_2} = \\frac{220^2}{${R1}} + \\frac{220^2}{${R2}} = ${qv(P.high, "W")}$$`,
      ),
      check: t(
        `The three settings are $${sh(P.low)}$, $${sh(P.mid)}$ and $${sh(P.high)}\\ \\mathrm{W}$, rising as the resistance falls from $${sh(R1 + R2)}$ to $${R1}$ to $${sh((R1 * R2) / (R1 + R2))}\\ \\Omega$. ✓`,
        `三个挡位的功率依次为 $${sh(P.low)}$、$${sh(P.mid)}$、$${sh(P.high)}\\ \\mathrm{W}$，随电阻从 $${sh(R1 + R2)}$、$${R1}$ 到 $${sh((R1 * R2) / (R1 + R2))}\\ \\Omega$ 减小而增大。✓`,
      ),
    };
  },
);

/** lowCases are the middle and high settings' powers in W. */
const lowCases: readonly (readonly [number, number])[] = [
  [1100, 1540],
  [880, 1100],
  [1000, 2500],
  [1210, 1650],
  [500, 1500],
  [800, 1400],
  [440, 1100],
  [1100, 3300],
  [600, 1000],
  [1000, 1250],
  [900, 1500],
  [400, 2000],
];

const lowKP = quantityKP(
  "low-setting-from-the-other-two",
  t("The low setting from the other two", "由中、高温挡求低温挡的功率"),
  both(
    threeIntro,
    `From the middle setting $R_1 = \\frac{U^2}{P_{\\text{mid}}}$. The high setting adds $R_2$'s own power, so $P_2 = P_{\\text{high}} - P_{\\text{mid}}$ and $R_2 = \\frac{U^2}{P_2}$. Then $P_{\\text{low}} = \\frac{U^2}{R_1 + R_2}$.

> **Watch out.** The low setting's power is **not** $P_{\\text{high}} - P_{\\text{mid}}$: that is $R_2$ alone, not the two in series.`,
    `由中温挡得 $R_1 = \\frac{U^2}{P_{\\text{中}}}$。高温挡多出的是 $R_2$ 自己的功率，$P_2 = P_{\\text{高}} - P_{\\text{中}}$，所以 $R_2 = \\frac{U^2}{P_2}$。于是 $P_{\\text{低}} = \\frac{U^2}{R_1 + R_2}$。

> **注意。** 低温挡的功率**不是** $P_{\\text{高}} - P_{\\text{中}}$：那是 $R_2$ 单独工作的功率，不是两者串联。`,
  ),
  lowCases,
  ([Pm, Ph]) => {
    const R1 = (U0 * U0) / Pm;
    const R2 = (U0 * U0) / (Ph - Pm);
    const Pl = (U0 * U0) / (R1 + R2);
    return {
      prompt: t(
        `A three-setting heater on $220\\ \\mathrm{V}$ has coils $R_1$ and $R_2$: in series on the low setting, $R_1$ alone on the middle and the two in parallel on the high. Its middle setting is $${Pm}\\ \\mathrm{W}$ and its high setting $${Ph}\\ \\mathrm{W}$. What is its low setting?`,
        `某三挡电热器接在 $220\\ \\mathrm{V}$ 电压上，有两根电热丝 $R_1$、$R_2$：低温挡两者串联，中温挡只有 $R_1$，高温挡两者并联。中温挡功率为 $${Pm}\\ \\mathrm{W}$，高温挡功率为 $${Ph}\\ \\mathrm{W}$。低温挡功率是多少？`,
      ),
      answer: Pl,
      unit: "W",
      mistakes: [
        miss(Ph - Pm, "That is R₂ alone; the low setting has R₁ and R₂ in series.", "这是 R₂ 单独工作的功率；低温挡是 R₁ 与 R₂ 串联。"),
        miss(Pm / 2, "R₂ is not equal to R₁ in general: find it from the high setting.", "R₂ 一般不等于 R₁：要由高温挡求出 R₂。"),
        miss(Pm - (Ph - Pm), "Powers in series do not subtract: add the resistances.", "串联时功率不能相减：要把电阻相加。"),
      ],
      reason: same(
        `$$R_1 = \\frac{220^2}{${Pm}} = ${qv(R1, "Ω")}, \\quad R_2 = \\frac{220^2}{${Ph} - ${Pm}} = ${qv(R2, "Ω")}, \\quad P_{\\text{low}} = \\frac{220^2}{${sh(R1)} + ${sh(R2)}} = ${qv(Pl, "W")}$$`,
      ),
      check: t(
        `In the same way, $P_{\\text{low}} = \\frac{P_{\\text{mid}}P_2}{P_{\\text{mid}} + P_2} = \\frac{${Pm} \\times ${Ph - Pm}}{${Pm} + ${Ph - Pm}} = ${sh(Pl)}\\ \\mathrm{W}$. ✓`,
        `同样地，$P_{\\text{低}} = \\frac{P_{\\text{中}}P_2}{P_{\\text{中}} + P_2} = \\frac{${Pm} \\times ${Ph - Pm}}{${Pm} + ${Ph - Pm}} = ${sh(Pl)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** r2Cases are the low and middle settings' powers in W. */
const r2Cases: readonly (readonly [number, number])[] = [
  [440, 1100],
  [400, 1000],
  [550, 1210],
  [220, 880],
  [484, 1210],
  [605, 968],
  [800, 2000],
  [660, 1100],
  [250, 1000],
  [968, 1760],
  [500, 880],
  [300, 1210],
];

const r2KP = quantityKP(
  "second-coil-from-the-low-and-middle-settings",
  t("The second coil from the low and middle settings", "由低、中温挡求第二根电热丝的电阻"),
  both(
    threeIntro,
    `From the low setting the two coils together have $R_1 + R_2 = \\frac{U^2}{P_{\\text{low}}}$, and from the middle setting $R_1 = \\frac{U^2}{P_{\\text{mid}}}$, so

$$R_2 = \\frac{U^2}{P_{\\text{low}}} - \\frac{U^2}{P_{\\text{mid}}}$$

> **Watch out.** Find the resistances first and subtract them; $\\frac{U^2}{P_{\\text{mid}} - P_{\\text{low}}}$ subtracts powers of different circuits.`,
    `由低温挡得两根电热丝串联的总电阻 $R_1 + R_2 = \\frac{U^2}{P_{\\text{低}}}$，由中温挡得 $R_1 = \\frac{U^2}{P_{\\text{中}}}$，所以

$$R_2 = \\frac{U^2}{P_{\\text{低}}} - \\frac{U^2}{P_{\\text{中}}}$$

> **注意。** 要先求电阻再相减；$\\frac{U^2}{P_{\\text{中}} - P_{\\text{低}}}$ 是把不同电路的功率相减。`,
  ),
  r2Cases,
  ([Pl, Pm]) => {
    const Rs = (U0 * U0) / Pl;
    const R1 = (U0 * U0) / Pm;
    const R2 = Rs - R1;
    return {
      prompt: t(
        `A three-setting heater on $220\\ \\mathrm{V}$ has coils $R_1$ and $R_2$: in series on the low setting, $R_1$ alone on the middle and the two in parallel on the high. Its low setting is $${Pl}\\ \\mathrm{W}$ and its middle setting $${Pm}\\ \\mathrm{W}$. What is $R_2$?`,
        `某三挡电热器接在 $220\\ \\mathrm{V}$ 电压上，有两根电热丝 $R_1$、$R_2$：低温挡两者串联，中温挡只有 $R_1$，高温挡两者并联。低温挡功率为 $${Pl}\\ \\mathrm{W}$，中温挡功率为 $${Pm}\\ \\mathrm{W}$。$R_2$ 是多少？`,
      ),
      answer: R2,
      unit: "Ω",
      mistakes: [
        miss((U0 * U0) / (Pm - Pl), "Subtract the resistances, not the powers.", "要把电阻相减，而不是把功率相减。"),
        miss(Rs, "That is R₁ + R₂ together; subtract R₁.", "这是 R₁ + R₂ 的总电阻；还要减去 R₁。"),
        miss(R1, "That is R₁, from the middle setting.", "这是由中温挡求出的 R₁。"),
      ],
      reason: same(
        `$$R_1 + R_2 = \\frac{220^2}{${Pl}} = ${qv(Rs, "Ω")}, \\quad R_1 = \\frac{220^2}{${Pm}} = ${qv(R1, "Ω")}, \\quad R_2 = ${sh(Rs)} - ${sh(R1)} = ${qv(R2, "Ω")}$$`,
      ),
      check: t(
        `In series $\\frac{220^2}{${sh(R1)} + ${sh(R2)}} = ${sh(Pl)}\\ \\mathrm{W}$, the low setting. ✓`,
        `串联时 $\\frac{220^2}{${sh(R1)} + ${sh(R2)}} = ${sh(Pl)}\\ \\mathrm{W}$，正是低温挡。✓`,
      ),
    };
  },
);

/** threeSettingHeatersMiddle teaches heaters whose two coils give a low, a middle and a high setting. */
export const threeSettingHeatersMiddle: TopicDef = {
  id: "three-setting-heaters-middle",
  title: t("Heaters with Three Settings", "三挡电热器"),
  summary: t(
    "Two coils give three settings, in series, one alone and in parallel: find the power on a setting, the low setting from the other two, and a coil's resistance from the settings' powers.",
    "两根电热丝串联、单独使用和并联组成三个挡位：求某一挡的功率，由中、高温挡求低温挡的功率，并由挡位功率求电热丝的电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["heater-calculations-middle"],
  encompasses: [],
  intro: t(
    `An electric blanket, a hot pot or a fan heater often has three settings: low, middle and high. Inside there may be only two heating coils.

On a fixed voltage the power is $\\frac{U^2}{R}$, so the setting is chosen by changing the resistance: both coils in series give the most resistance and the least power, one coil alone gives the middle, and both in parallel the least resistance and the most power.

In this lesson you find the power on a setting from the coils, the low setting from the middle and high ones, and a coil's resistance from the settings' powers.`,
    `电热毯、电火锅、暖风机常有低、中、高三个挡位，里面却可能只有两根电热丝。

电压一定时功率为 $\\frac{U^2}{R}$，所以挡位是靠改变电阻来选的：两根电热丝串联电阻最大、功率最小，单独一根是中温挡，两根并联电阻最小、功率最大。

这节课由电热丝求某一挡的功率，由中、高温挡求低温挡的功率，并由各挡功率求电热丝的电阻。`,
  ),
  knowledgePoints: [settingKP, lowKP, r2KP],
};

// Peak and off-peak electricity

/** tariffIntro is the shared opening of the knowledge points on peak and off-peak prices. */
const tariffIntro = t(
  `Many homes pay a **time-of-use** price: a higher **peak** price by day and evening, when demand is high, and a lower **off-peak** price at night. A two-rate meter counts the energy in each period on its own register, and each is charged at its own price:

$$\\text{cost} = W_{\\text{peak}} \\times p_{\\text{peak}} + W_{\\text{off-peak}} \\times p_{\\text{off-peak}}$$

with the energies in kW·h and the prices in yuan per kW·h.`,
  `许多家庭使用**峰谷电价**：用电多的白天和傍晚为较高的**峰时电价**，夜间为较低的**谷时电价**。分时电能表用两个计数器分别记录两个时段的用电量，各按各的电价收费：

$$\\text{电费} = W_{\\text{峰}} \\times p_{\\text{峰}} + W_{\\text{谷}} \\times p_{\\text{谷}}$$

其中电能以 kW·h 为单位，电价以元/(kW·h) 为单位。`,
);

/** billCases are the peak and off-peak energies in kW·h and the peak and off-peak prices in yuan per kW·h. */
const billCases: readonly (readonly [number, number, number, number])[] = [
  [120, 80, 0.6, 0.3],
  [150, 50, 0.56, 0.28],
  [90, 110, 0.6, 0.3],
  [200, 100, 0.55, 0.3],
  [80, 60, 0.62, 0.32],
  [130, 70, 0.58, 0.28],
  [160, 140, 0.5, 0.25],
  [100, 130, 0.6, 0.32],
  [75, 125, 0.56, 0.3],
  [180, 40, 0.6, 0.28],
  [110, 90, 0.52, 0.26],
  [140, 160, 0.62, 0.3],
];

const billKP = quantityKP(
  "bill-with-peak-and-off-peak-prices",
  t("A bill with peak and off-peak prices", "按峰谷电价计算电费"),
  both(
    tariffIntro,
    `> **Watch out.** Charge each period's energy at **its own** price; the average of the two prices is right only when the two energies are equal.`,
    `> **注意。** 每个时段的电能按**各自**的电价计费；只有两个时段用电量相等时，才能用两种电价的平均值。`,
  ),
  billCases,
  ([Wp, Wv, pp, pv]) => {
    const cost = Wp * pp + Wv * pv;
    return {
      prompt: t(
        `In a month a home uses $${Wp}\\ \\mathrm{kW \\cdot h}$ at the peak price of $${pp}$ yuan per kW·h and $${Wv}\\ \\mathrm{kW \\cdot h}$ at the off-peak price of $${pv}$ yuan per kW·h. How many yuan is the bill? (Give a number.)`,
        `某家庭一个月峰时用电 $${Wp}\\ \\mathrm{kW \\cdot h}$，峰时电价 $${pp}$ 元/(kW·h)；谷时用电 $${Wv}\\ \\mathrm{kW \\cdot h}$，谷时电价 $${pv}$ 元/(kW·h)。这个月的电费是多少元？（填数字）`,
      ),
      answer: cost,
      unit: "",
      mistakes: [
        miss((Wp + Wv) * pp, "Only the peak energy is charged at the peak price.", "只有峰时的电能按峰时电价收费。"),
        miss(Wp * pv + Wv * pp, "The prices are swapped: the peak energy goes with the peak price.", "电价对调了：峰时电能对应峰时电价。"),
        miss(
          (Wp + Wv) * ((pp + pv) / 2),
          "The average price fits only equal energies in the two periods.",
          "只有两个时段用电量相等时才能用平均电价。",
        ),
      ],
      reason: same(`$$${Wp} \\times ${pp} + ${Wv} \\times ${pv} = ${sh(Wp * pp)} + ${sh(Wv * pv)} = ${sh(cost)}$$`),
      check: t(
        `The bill lies between $${Wp + Wv} \\times ${pv} = ${sh((Wp + Wv) * pv)}$ and $${Wp + Wv} \\times ${pp} = ${sh((Wp + Wv) * pp)}$ yuan. ✓`,
        `电费介于 $${Wp + Wv} \\times ${pv} = ${sh((Wp + Wv) * pv)}$ 元和 $${Wp + Wv} \\times ${pp} = ${sh((Wp + Wv) * pp)}$ 元之间。✓`,
      ),
    };
  },
);

/** shiftCases are an appliance's power in W, its hours a day, the number of days, and the peak and off-peak prices in yuan per kW·h. */
const shiftCases: readonly (readonly [number, number, number, number, number])[] = [
  [2000, 2, 30, 0.6, 0.3],
  [1500, 3, 30, 0.56, 0.28],
  [800, 2, 30, 0.6, 0.3],
  [3000, 1, 30, 0.55, 0.3],
  [1200, 1.5, 30, 0.62, 0.32],
  [500, 4, 30, 0.58, 0.28],
  [2200, 2, 31, 0.5, 0.25],
  [1000, 3, 31, 0.6, 0.35],
  [7000, 4, 30, 0.56, 0.3],
  [1800, 1, 31, 0.6, 0.28],
  [600, 5, 30, 0.52, 0.26],
  [3500, 6, 30, 0.62, 0.3],
];

const shiftKP = quantityKP(
  "money-saved-by-moving-use-to-off-peak",
  t("Money saved by moving use to off-peak hours", "把用电移到谷时节省的电费"),
  both(
    tariffIntro,
    `Moving an appliance from peak hours to off-peak hours uses the same energy $W = Pt$ but at the lower price, so it saves

$$W \\times (p_{\\text{peak}} - p_{\\text{off-peak}})$$

> **Watch out.** The energy is still used and still paid for, at the off-peak price: the saving is the **difference** of the prices, not the whole peak price.`,
    `把用电器从峰时移到谷时使用，消耗的电能 $W = Pt$ 不变，但电价更低，所以节省

$$W \\times (p_{\\text{峰}} - p_{\\text{谷}})$$

> **注意。** 电能还是用了，也还要按谷时电价付费：节省的是两种电价的**差**，而不是全部峰时电费。`,
  ),
  shiftCases,
  ([P, h, d, pp, pv]) => {
    const W = (P / 1000) * h * d;
    const save = W * (pp - pv);
    return {
      prompt: t(
        `A $${P}\\ \\mathrm{W}$ appliance runs $${h}\\ \\mathrm{h}$ a day. Its use is moved from peak hours, at $${pp}$ yuan per kW·h, to off-peak hours, at $${pv}$ yuan per kW·h. How many yuan does this save in $${d}$ days? (Give a number.)`,
        `一台 $${P}\\ \\mathrm{W}$ 的用电器每天工作 $${h}\\ \\mathrm{h}$。把它从峰时（$${pp}$ 元/(kW·h)）改到谷时（$${pv}$ 元/(kW·h)）使用，$${d}$ 天能节省多少元电费？（填数字）`,
      ),
      answer: save,
      unit: "",
      mistakes: [
        miss(
          W * pp,
          "The energy is still paid for at the off-peak price: use the difference of the prices.",
          "电能仍要按谷时电价付费：要用两种电价之差。",
        ),
        miss((P / 1000) * h * (pp - pv), "That is one day's saving; multiply by the days.", "这是一天节省的电费；还要乘天数。"),
        miss(W * pv, "That is what the energy still costs off-peak, not the saving.", "这是谷时仍要付的电费，不是节省的电费。"),
      ],
      reason: same(
        `$$W = ${sh(P / 1000)}\\ \\mathrm{kW} \\times ${h}\\ \\mathrm{h} \\times ${d} = ${qv(W, "kW·h")}, \\quad ${sh(W)} \\times (${pp} - ${pv}) = ${sh(save)}$$`,
      ),
      check: t(
        `At peak it would cost $${sh(W * pp)}$ yuan, off-peak $${sh(W * pv)}$ yuan, and $${sh(W * pp)} - ${sh(W * pv)} = ${sh(save)}$. ✓`,
        `峰时使用要 $${sh(W * pp)}$ 元，谷时使用要 $${sh(W * pv)}$ 元，$${sh(W * pp)} - ${sh(W * pv)} = ${sh(save)}$。✓`,
      ),
    };
  },
);

/** meterCases are the peak register's readings at the start and end of a month, the off-peak register's, and the two prices. */
const meterCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [1236.5, 1386.5, 568.2, 668.2, 0.6, 0.3],
  [2045.3, 2165.3, 904.7, 984.7, 0.56, 0.28],
  [3120.8, 3210.8, 1502.4, 1622.4, 0.6, 0.3],
  [785.6, 985.6, 320.1, 420.1, 0.55, 0.3],
  [1530.2, 1600.2, 760.5, 840.5, 0.62, 0.32],
  [4012.7, 4142.7, 2031.9, 2101.9, 0.58, 0.28],
  [960.4, 1120.4, 455.3, 605.3, 0.5, 0.25],
  [2588.1, 2678.1, 1290.6, 1400.6, 0.6, 0.35],
  [3355.5, 3435.5, 1712.2, 1842.2, 0.56, 0.3],
  [1872.9, 2052.9, 933.4, 973.4, 0.6, 0.28],
  [645.7, 755.7, 288.6, 378.6, 0.52, 0.26],
  [5210.3, 5350.3, 2604.8, 2764.8, 0.62, 0.3],
];

const meterKP = quantityKP(
  "bill-from-a-two-rate-meter",
  t("A bill from a two-rate meter", "由分时电能表的读数计算电费"),
  both(
    tariffIntro,
    `Each register keeps counting from when the meter was fitted, so the energy used in a month is the **difference** of its readings at the end and at the start. Find the peak and off-peak energies this way, then price each.

> **Watch out.** A reading is a running total, not the month's use: subtract the earlier reading.`,
    `每个计数器都从安装时开始累计，所以一个月的用电量是月末与月初读数之**差**。先这样求出峰时和谷时的用电量，再分别计费。

> **注意。** 读数是累计的总数，不是这个月的用电量：要减去月初的读数。`,
  ),
  meterCases,
  ([p0, p1, v0, v1, pp, pv]) => {
    const Wp = p1 - p0;
    const Wv = v1 - v0;
    const cost = Wp * pp + Wv * pv;
    return {
      prompt: t(
        `A two-rate meter's peak register read $${p0}\\ \\mathrm{kW \\cdot h}$ at the start of a month and $${p1}\\ \\mathrm{kW \\cdot h}$ at the end; its off-peak register read $${v0}\\ \\mathrm{kW \\cdot h}$ and $${v1}\\ \\mathrm{kW \\cdot h}$. The peak price is $${pp}$ and the off-peak price $${pv}$ yuan per kW·h. How many yuan is the month's bill? (Give a number.)`,
        `某分时电能表的峰时计数器月初读数为 $${p0}\\ \\mathrm{kW \\cdot h}$，月末为 $${p1}\\ \\mathrm{kW \\cdot h}$；谷时计数器月初读数为 $${v0}\\ \\mathrm{kW \\cdot h}$，月末为 $${v1}\\ \\mathrm{kW \\cdot h}$。峰时电价 $${pp}$ 元/(kW·h)，谷时电价 $${pv}$ 元/(kW·h)。这个月的电费是多少元？（填数字）`,
      ),
      answer: cost,
      unit: "",
      mistakes: [
        miss(p1 * pp + v1 * pv, "The readings are running totals: use the differences.", "读数是累计值：要用前后读数之差。"),
        miss(
          Wp * pv + Wv * pp,
          "The prices are swapped: the peak register goes with the peak price.",
          "电价对调了：峰时计数器对应峰时电价。",
        ),
        miss((Wp + Wv) * pp, "Only the peak energy is charged at the peak price.", "只有峰时电能按峰时电价收费。"),
      ],
      reason: same(
        `$$W_{\\text{peak}} = ${p1} - ${p0} = ${sh(Wp)}\\ \\mathrm{kW \\cdot h}, \\quad W_{\\text{off-peak}} = ${v1} - ${v0} = ${sh(Wv)}\\ \\mathrm{kW \\cdot h}, \\quad ${sh(Wp)} \\times ${pp} + ${sh(Wv)} \\times ${pv} = ${sh(cost)}$$`,
      ),
      check: t(
        `The month used $${sh(Wp + Wv)}\\ \\mathrm{kW \\cdot h}$ in all, at an average of $\\frac{${sh(cost)}}{${sh(Wp + Wv)}} = ${sh(cost / (Wp + Wv))}$ yuan per kW·h, between the two prices. ✓`,
        `这个月共用电 $${sh(Wp + Wv)}\\ \\mathrm{kW \\cdot h}$，平均电价 $\\frac{${sh(cost)}}{${sh(Wp + Wv)}} = ${sh(cost / (Wp + Wv))}$ 元/(kW·h)，介于两种电价之间。✓`,
      ),
    };
  },
);

/** peakAndOffPeakElectricityMiddle teaches bills under time-of-use prices and the saving from moving use to off-peak hours. */
export const peakAndOffPeakElectricityMiddle: TopicDef = {
  id: "peak-and-off-peak-electricity-middle",
  title: t("Peak and Off-Peak Prices", "峰谷电价"),
  summary: t(
    "Work out bills under time-of-use prices: a bill from the peak and off-peak energies, the money saved by moving an appliance to off-peak hours, and a bill from the registers of a two-rate meter.",
    "按峰谷电价计算电费：由峰时和谷时的用电量计算电费，求把用电器改到谷时使用节省的电费，并由分时电能表的读数计算电费。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electricity-costs-middle"],
  encompasses: [],
  intro: t(
    `Power stations must be ready for the busiest hours of the day, yet at night much of their capacity stands idle. To spread the load, many places charge more for electricity at peak hours and less at night.

A two-rate meter counts the two periods on separate registers, and each is priced on its own. Running a washing machine, a water heater or an electric car's charger at night does not save energy, but it saves money and helps the grid.

In this lesson you work out a bill with peak and off-peak prices, the money saved by moving an appliance to off-peak hours, and a bill from a two-rate meter's readings.`,
    `发电厂必须满足一天中用电最多时段的需要，夜间却有大量发电能力闲置。为了让用电更均衡，很多地方实行峰时电价高、谷时电价低的峰谷电价。

分时电能表用两个计数器分别记录两个时段的用电量，分别计费。夜间使用洗衣机、热水器或给电动车充电并不省电，却能省钱，也能减轻电网的负担。

这节课按峰谷电价计算电费，求把用电器改到谷时使用节省的电费，并由分时电能表的读数计算电费。`,
  ),
  knowledgePoints: [billKP, shiftKP, meterKP],
};

// Motors lifting loads

/** liftIntro is the shared opening of the knowledge points on motors that lift loads. */
const liftIntro = t(
  `A motor on a voltage $U$ drawing a current $I$ takes electrical power $UI$. Part heats its coil, of resistance $R$, at $I^2R$; the rest does mechanical work. Lifting a load of weight $G = mg$ at a steady speed $v$, and ignoring friction,

$$UI = I^2R + Gv$$

Take ${gTex}.`,
  `电动机两端电压为 $U$、电流为 $I$ 时，消耗的电功率为 $UI$。其中一部分使电阻为 $R$ 的线圈发热，功率为 $I^2R$；其余部分做机械功。电动机以速度 $v$ 匀速提升重为 $G = mg$ 的物体，不计摩擦时

$$UI = I^2R + Gv$$

取 ${gTex}。`,
);

/** speedCases are the voltage in V, the current in A, the coil's resistance in Ω and the load's mass in kg. */
const speedCases: readonly (readonly [number, number, number, number])[] = [
  [12, 2, 1, 4],
  [24, 2, 2, 5],
  [36, 3, 2, 10],
  [6, 1, 1, 2],
  [220, 5, 4, 80],
  [110, 4, 2.5, 40],
  [48, 5, 1.6, 50],
  [12, 1.5, 2, 3],
  [36, 2, 3, 20],
  [220, 10, 2, 125],
  [380, 10, 3, 500],
  [24, 3, 1.5, 10],
];

const speedKP = quantityKP(
  "speed-at-which-a-motor-lifts-a-load",
  t("The speed at which a motor lifts a load", "电动机提升重物的速度"),
  both(
    liftIntro,
    `So the lifting speed is

$$v = \\frac{UI - I^2R}{mg}$$

> **Watch out.** Not all of $UI$ lifts the load: take away the coil's heat first.`,
    `所以提升速度为

$$v = \\frac{UI - I^2R}{mg}$$

> **注意。** $UI$ 并不全部用来提升重物：要先减去线圈的发热功率。`,
  ),
  speedCases,
  ([U, I, R, m]) => {
    const Pout = U * I - I * I * R;
    const v = Pout / (m * G);
    return {
      prompt: t(
        `A motor on $${U}\\ \\mathrm{V}$ draws $${I}\\ \\mathrm{A}$ while lifting a $${m}\\ \\mathrm{kg}$ load at a steady speed. Its coil's resistance is $${R}\\ \\Omega$. Ignoring friction, how fast does the load rise? (Take ${gTex}.)`,
        `一台电动机接在 $${U}\\ \\mathrm{V}$ 的电源上，匀速提升质量为 $${m}\\ \\mathrm{kg}$ 的重物时电流为 $${I}\\ \\mathrm{A}$，线圈电阻为 $${R}\\ \\Omega$。不计摩擦，重物上升的速度是多少？（取 ${gTex}）`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss((U * I) / (m * G), "The coil's heat I²R does no lifting: subtract it first.", "线圈的发热功率 I²R 不做提升功：要先减去。"),
        miss(Pout / m, "Divide by the weight mg, not the mass.", "要除以重力 mg，而不是质量。"),
        miss(
          (U * I - (U * U) / R) / (m * G),
          "The coil's heat is I²R with the actual current, not U²/R.",
          "线圈发热功率要用实际电流算 I²R，不能用 U²/R。",
        ),
      ],
      reason: same(
        `$$v = \\frac{UI - I^2R}{mg} = \\frac{${U} \\times ${I} - ${I}^2 \\times ${R}}{${m} \\times 10} = \\frac{${sh(Pout)}}{${m * G}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `Heat $${sh(I * I * R)}\\ \\mathrm{W}$ plus lifting $${m * G} \\times ${sh(v)} = ${sh(m * G * v)}\\ \\mathrm{W}$ make $${sh(U * I)}\\ \\mathrm{W} = UI$. ✓`,
        `发热 $${sh(I * I * R)}\\ \\mathrm{W}$ 加上提升功率 $${m * G} \\times ${sh(v)} = ${sh(m * G * v)}\\ \\mathrm{W}$，等于 $UI = ${sh(U * I)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** effCases are the voltage in V, the current in A, the load's mass in kg, the height in m and the time in s. */
const effCases: readonly (readonly [number, number, number, number, number])[] = [
  [12, 2, 4, 3, 6],
  [24, 2, 8, 6, 15],
  [36, 3, 18, 4, 12],
  [6, 1, 2, 1.2, 5],
  [220, 5, 100, 10, 12.5],
  [110, 4, 50, 8, 12],
  [48, 5, 20, 9, 10],
  [12, 1.5, 3, 2, 4.5],
  [36, 2, 12, 5, 12],
  [220, 10, 200, 6, 8],
  [380, 10, 350, 4, 4],
  [24, 3, 10, 3, 6.5],
];

const effKP = quantityKP(
  "lifting-efficiency-of-an-electric-motor",
  t("The efficiency of a motor lifting a load", "电动机提升重物的效率"),
  both(
    liftIntro,
    `In a time $t$ the motor takes electrical energy $W = UIt$ and does useful work $Gh = mgh$ lifting the load by $h$, so

$$\\eta = \\frac{mgh}{UIt}$$

> **Watch out.** The useful work is $mgh$, with the **weight**, not the mass.`,
    `在时间 $t$ 内，电动机消耗电能 $W = UIt$，把重物提升 $h$ 做有用功 $Gh = mgh$，所以

$$\\eta = \\frac{mgh}{UIt}$$

> **注意。** 有用功是 $mgh$，用的是**重力**，不是质量。`,
  ),
  effCases,
  ([U, I, m, h, tt]) => {
    const Wu = m * G * h;
    const W = U * I * tt;
    const eta = (Wu / W) * 100;
    return {
      prompt: t(
        `A motor on $${U}\\ \\mathrm{V}$ draws $${I}\\ \\mathrm{A}$ and lifts a $${m}\\ \\mathrm{kg}$ load by $${h}\\ \\mathrm{m}$ in $${tt}\\ \\mathrm{s}$. What is its efficiency? (Take ${gTex}.)`,
        `一台电动机接在 $${U}\\ \\mathrm{V}$ 的电源上，电流为 $${I}\\ \\mathrm{A}$，在 $${tt}\\ \\mathrm{s}$ 内把质量为 $${m}\\ \\mathrm{kg}$ 的重物提升了 $${h}\\ \\mathrm{m}$。它的效率是多少？（取 ${gTex}）`,
      ),
      answer: eta,
      unit: "%",
      mistakes: [
        miss(eta / 10, "Use the weight mg = 10m in the useful work, not the mass.", "有用功要用重力 mg = 10m，而不是质量。"),
        miss(((m * G * h) / (U * I)) * 100, "Electrical energy is UIt: multiply the power by the time.", "电能是 UIt：功率还要乘时间。"),
        miss(100 - eta, "That is the share lost, not the share used.", "这是损失的比例，不是有效利用的比例。"),
      ],
      reason: same(
        `$$\\eta = \\frac{mgh}{UIt} = \\frac{${m} \\times 10 \\times ${h}}{${U} \\times ${I} \\times ${tt}} = \\frac{${sh(Wu)}}{${sh(W)}} = ${qv(eta, "%")}$$`,
      ),
      check: t(
        `$${sh(eta)}\\%$ of $${sh(W)}\\ \\mathrm{J}$ is $${sh(Wu)}\\ \\mathrm{J}$, the work of lifting $${m * G}\\ \\mathrm{N}$ by $${h}\\ \\mathrm{m}$. ✓`,
        `$${sh(W)}\\ \\mathrm{J}$ 的 $${sh(eta)}\\%$ 为 $${sh(Wu)}\\ \\mathrm{J}$，正是把 $${m * G}\\ \\mathrm{N}$ 的重物提升 $${h}\\ \\mathrm{m}$ 做的功。✓`,
      ),
    };
  },
);

/** stallCases are the voltage in V, the current in A when the motor is held still, and the current in A when it turns normally. */
const stallCases: readonly (readonly [number, number, number])[] = [
  [6, 3, 0.5],
  [12, 6, 1],
  [3, 1.5, 0.3],
  [24, 8, 2],
  [12, 4, 0.8],
  [6, 2, 0.4],
  [36, 12, 3],
  [9, 3, 0.6],
  [24, 12, 1.5],
  [4.5, 1.5, 0.5],
  [12, 3, 0.5],
  [48, 16, 4],
];

const stallKP = quantityKP(
  "motor-output-from-a-stalled-test",
  t("A motor's output from a stalled test", "由电动机不转时的电流求输出功率"),
  both(
    liftIntro,
    `A motor held so that it **cannot turn** does no mechanical work: it is then a plain resistor, so $R = \\frac{U}{I_{\\text{stalled}}}$. When it turns normally with current $I$, its mechanical output is

$$P_{\\text{out}} = UI - I^2R$$

> **Watch out.** Ohm's law gives $R$ only when the motor is held still; while it turns, $\\frac{U}{I}$ is much larger than $R$.`,
    `电动机被卡住**不能转动**时不做机械功，相当于一个纯电阻，所以 $R = \\frac{U}{I_{\\text{卡住}}}$。正常转动、电流为 $I$ 时，它的机械输出功率为

$$P_{\\text{出}} = UI - I^2R$$

> **注意。** 只有电动机不转时才能用欧姆定律求 $R$；转动时 $\\frac{U}{I}$ 比 $R$ 大得多。`,
  ),
  stallCases,
  ([U, Is, I]) => {
    const R = U / Is;
    const Pout = U * I - I * I * R;
    return {
      prompt: t(
        `A small motor is joined to $${U}\\ \\mathrm{V}$. Held so that it cannot turn, it draws $${Is}\\ \\mathrm{A}$; turning normally, it draws $${I}\\ \\mathrm{A}$. What is its mechanical output power when turning normally?`,
        `一台小电动机接在 $${U}\\ \\mathrm{V}$ 的电源上。用手捏住转轴使它不能转动时，电流为 $${Is}\\ \\mathrm{A}$；正常转动时，电流为 $${I}\\ \\mathrm{A}$。它正常转动时输出的机械功率是多少？`,
      ),
      answer: Pout,
      unit: "W",
      mistakes: [
        miss(U * I, "Part of UI heats the coil: subtract I²R.", "UI 中有一部分使线圈发热：要减去 I²R。"),
        miss(I * I * R, "That is the coil's heat, not the mechanical output.", "这是线圈的发热功率，不是机械输出功率。"),
        miss(
          U * I - I * I * (U / I),
          "While the motor turns, U/I is not the coil's resistance: use the stalled test.",
          "电动机转动时 U/I 不是线圈电阻：要用不转时的数据。",
        ),
      ],
      reason: same(
        `$$R = \\frac{${U}}{${Is}} = ${qv(R, "Ω")}, \\quad P_{\\text{out}} = UI - I^2R = ${U} \\times ${I} - ${I}^2 \\times ${sh(R)} = ${qv(Pout, "W")}$$`,
      ),
      check: t(
        `Heat $${sh(I * I * R)}\\ \\mathrm{W}$ plus output $${sh(Pout)}\\ \\mathrm{W}$ make $${sh(U * I)}\\ \\mathrm{W} = UI$. ✓`,
        `发热 $${sh(I * I * R)}\\ \\mathrm{W}$ 加输出 $${sh(Pout)}\\ \\mathrm{W}$，等于 $UI = ${sh(U * I)}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** motorsLiftingLoadsMiddle teaches motors that lift loads: the speed, the efficiency, and the output found from a stalled test. */
export const motorsLiftingLoadsMiddle: TopicDef = {
  id: "motors-lifting-loads-middle",
  title: t("Motors Lifting Loads", "电动机提升重物"),
  summary: t(
    "Split a motor's electrical power into its coil's heat and the work of lifting: the speed at which it lifts a load, its efficiency, and its output found from the current when it is held still.",
    "把电动机的电功率分为线圈发热和提升重物做功两部分：求提升重物的速度、电动机的效率，以及由不转时的电流求输出功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-motors-middle"],
  encompasses: [],
  intro: t(
    `Cranes, lifts and winches all lift loads with electric motors. The power a motor draws does two things: a little warms its coil, and the rest lifts.

The coil's heat is $I^2R$ and the lifting power is $Gv$, and together they make $UI$. To use this, you need the coil's resistance, which a simple trick finds: hold the motor so it cannot turn, and it becomes an ordinary resistor.

In this lesson you find how fast a motor lifts a load, its efficiency in lifting, and its output from a test with the motor held still.`,
    `起重机、电梯和卷扬机都用电动机提升重物。电动机消耗的电功率有两个去处：一小部分使线圈发热，其余用来提升重物。

线圈发热功率为 $I^2R$，提升功率为 $Gv$，两者之和等于 $UI$。要用这个关系，先得知道线圈电阻，有个简单办法：让电动机不能转动，它就成了普通电阻。

这节课求电动机提升重物的速度、提升重物的效率，并由电动机不转时的测量求输出功率。`,
  ),
  knowledgePoints: [speedKP, effKP, stallKP],
};

// Generators and their efficiency

/** genIntro is the shared opening of the knowledge points on generators. */
const genIntro = t(
  `A generator turns mechanical energy into electrical energy by electromagnetic induction. Some energy is always lost, to friction and to heat in the coils, so its **efficiency** is

$$\\eta = \\frac{W_{\\text{electrical}}}{W_{\\text{mechanical}}} = \\frac{P_{\\text{electrical}}}{P_{\\text{mechanical}}}$$

The electrical power it delivers to a lamp is $UI$. Take ${gTex}.`,
  `发电机利用电磁感应把机械能转化为电能。总有一部分能量因摩擦和线圈发热而损失，所以它的**效率**为

$$\\eta = \\frac{W_{\\text{电}}}{W_{\\text{机械}}} = \\frac{P_{\\text{电}}}{P_{\\text{机械}}}$$

发电机供给灯泡的电功率为 $UI$。取 ${gTex}。`,
);

/** fallCases are the falling weight's mass in kg, its fall in m, the time in s, and the lamp's voltage in V and current in A. */
const fallCases: readonly (readonly [number, number, number, number, number])[] = [
  [5, 2, 10, 2, 0.3],
  [10, 1.5, 8, 3, 0.4],
  [4, 2.5, 10, 2.5, 0.2],
  [8, 2, 16, 1.5, 0.45],
  [6, 3, 12, 3, 0.4],
  [12, 1, 10, 2, 0.33],
  [3, 2, 6, 1.5, 0.3],
  [20, 1.5, 15, 6, 0.25],
  [15, 2, 20, 3.8, 0.3],
  [9, 2, 12, 2.5, 0.5],
  [7, 2, 10, 2, 0.49],
  [25, 1.2, 20, 6, 0.3],
];

const fallKP = quantityKP(
  "efficiency-of-a-generator-driven-by-a-falling-weight",
  t("The efficiency of a generator driven by a falling weight", "重物下落带动的发电机的效率"),
  both(
    genIntro,
    `If a weight of mass $m$ falls a height $h$ in a time $t$, turning the generator, the mechanical energy put in is $mgh$ and the electrical energy out is $UIt$:

$$\\eta = \\frac{UIt}{mgh}$$

> **Watch out.** Compare **energies** over the same time: the lamp's power $UI$ must be multiplied by $t$.`,
    `质量为 $m$ 的重物在时间 $t$ 内下落高度 $h$，带动发电机转动，输入的机械能为 $mgh$，输出的电能为 $UIt$：

$$\\eta = \\frac{UIt}{mgh}$$

> **注意。** 要比较同一段时间内的**能量**：灯泡的功率 $UI$ 要乘时间 $t$。`,
  ),
  fallCases,
  ([m, h, tt, U, I]) => {
    const Wm = m * G * h;
    const We = U * I * tt;
    const eta = (We / Wm) * 100;
    return {
      prompt: t(
        `A $${m}\\ \\mathrm{kg}$ weight falls $${h}\\ \\mathrm{m}$ at a steady speed in $${tt}\\ \\mathrm{s}$, turning a small generator. Meanwhile a lamp joined to the generator has $${U}\\ \\mathrm{V}$ across it and carries $${I}\\ \\mathrm{A}$. What is the efficiency of turning the weight's energy into electrical energy? (Take ${gTex}.)`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的重物在 $${tt}\\ \\mathrm{s}$ 内匀速下落 $${h}\\ \\mathrm{m}$，带动一台小发电机转动。这段时间内与发电机相连的灯泡两端电压为 $${U}\\ \\mathrm{V}$，电流为 $${I}\\ \\mathrm{A}$。把重物的能量转化为电能的效率是多少？（取 ${gTex}）`,
      ),
      answer: eta,
      unit: "%",
      mistakes: [
        miss(((U * I) / Wm) * 100, "Multiply the lamp's power by the time to get its energy.", "灯泡的功率要乘时间才是电能。"),
        miss(eta * 10, "The weight's energy is mgh, with g = 10 N/kg.", "重物的能量是 mgh，其中 g = 10 N/kg。"),
        miss(100 - eta, "That is the share lost, not the share turned into electrical energy.", "这是损失的比例，不是转化为电能的比例。"),
      ],
      reason: same(
        `$$\\eta = \\frac{UIt}{mgh} = \\frac{${U} \\times ${I} \\times ${tt}}{${m} \\times 10 \\times ${h}} = \\frac{${sh(We)}}{${sh(Wm)}} = ${qv(eta, "%")}$$`,
      ),
      check: t(
        `$${sh(eta)}\\%$ of $${sh(Wm)}\\ \\mathrm{J}$ is $${sh(We)}\\ \\mathrm{J}$, what the lamp used in $${tt}\\ \\mathrm{s}$. ✓`,
        `$${sh(Wm)}\\ \\mathrm{J}$ 的 $${sh(eta)}\\%$ 为 $${sh(We)}\\ \\mathrm{J}$，正是灯泡 $${tt}\\ \\mathrm{s}$ 内消耗的电能。✓`,
      ),
    };
  },
);

/** genCurrentCases are the mechanical power in W put in, the generator's efficiency in percent, and the lamp's voltage in V. */
const genCurrentCases: readonly (readonly [number, number, number])[] = [
  [10, 60, 6],
  [20, 75, 12],
  [8, 50, 5],
  [30, 80, 12],
  [15, 60, 6],
  [25, 72, 10],
  [12, 50, 8],
  [40, 75, 12],
  [18, 70, 6],
  [50, 80, 25],
  [6, 45, 3],
  [36, 75, 12],
];

const genCurrentKP = quantityKP(
  "current-from-a-generator",
  t("The current a generator supplies", "发电机供给的电流"),
  both(
    genIntro,
    `The electrical power out is $\\eta$ times the mechanical power in, and it equals $UI$:

$$I = \\frac{\\eta P_{\\text{mechanical}}}{U}$$

> **Watch out.** Apply the efficiency before dividing by the voltage: only $\\eta P$ reaches the lamp.`,
    `输出的电功率等于输入的机械功率乘效率，也等于 $UI$：

$$I = \\frac{\\eta P_{\\text{机械}}}{U}$$

> **注意。** 先乘效率，再除以电压：只有 $\\eta P$ 到达灯泡。`,
  ),
  genCurrentCases,
  ([Pm, e, U]) => {
    const I = ((e / 100) * Pm) / U;
    return {
      prompt: t(
        `A hand-cranked generator is turned with a mechanical power of $${Pm}\\ \\mathrm{W}$ and has an efficiency of $${e}\\%$. It lights a lamp with $${U}\\ \\mathrm{V}$ across it. What current flows through the lamp?`,
        `用 $${Pm}\\ \\mathrm{W}$ 的机械功率摇动一台手摇发电机，发电机的效率为 $${e}\\%$。它使一盏灯泡发光，灯泡两端电压为 $${U}\\ \\mathrm{V}$。通过灯泡的电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss(Pm / U, "Only the share η of the mechanical power becomes electrical.", "机械功率只有 η 的部分转化为电功率。"),
        miss(
          Pm / ((e / 100) * U),
          "Multiply by the efficiency, do not divide: the electrical power is less than the mechanical.",
          "要乘效率而不是除以效率：电功率小于机械功率。",
        ),
        miss((((100 - e) / 100) * Pm) / U, "That uses the share lost, not the share delivered.", "这用的是损失的部分，不是输出的部分。"),
      ],
      reason: same(`$$I = \\frac{\\eta P}{U} = \\frac{${sh(e / 100)} \\times ${Pm}}{${U}} = ${qv(I, "A")}$$`),
      check: t(
        `$UI = ${U} \\times ${sh(I)} = ${sh(U * I)}\\ \\mathrm{W}$, which is $${e}\\%$ of $${Pm}\\ \\mathrm{W}$. ✓`,
        `$UI = ${U} \\times ${sh(I)} = ${sh(U * I)}\\ \\mathrm{W}$，等于 $${Pm}\\ \\mathrm{W}$ 的 $${e}\\%$。✓`,
      ),
    };
  },
);

/** dynamoCases are the lamp's power in W, the dynamo's efficiency in percent, and the bicycle's speed in m/s. */
const dynamoCases: readonly (readonly [number, number, number])[] = [
  [3, 60, 5],
  [2.4, 50, 4],
  [6, 75, 5],
  [4.2, 50, 6],
  [4.5, 60, 5],
  [3.15, 45, 4],
  [6, 60, 8],
  [2.4, 40, 3],
  [5.4, 60, 4],
  [5, 50, 4],
  [1.5, 50, 5],
  [3, 80, 5],
];

const dynamoKP = quantityKP(
  "extra-force-to-drive-a-bicycle-dynamo",
  t("The extra force to drive a bicycle dynamo", "带动自行车发电机需要多用的力"),
  both(
    genIntro,
    `A bicycle dynamo lighting a lamp of power $P$ needs a mechanical power $\\frac{P}{\\eta}$ from the rider. At a speed $v$, power $= Fv$, so the extra driving force is

$$F = \\frac{P}{\\eta v}$$

> **Watch out.** The rider must supply **more** than the lamp's power: divide by the efficiency.`,
    `自行车发电机使功率为 $P$ 的灯发光，需要骑车人提供 $\\frac{P}{\\eta}$ 的机械功率。速度为 $v$ 时功率 $= Fv$，所以要多用的力为

$$F = \\frac{P}{\\eta v}$$

> **注意。** 骑车人提供的功率要**大于**灯的功率：要除以效率。`,
  ),
  dynamoCases,
  ([P, e, v]) => {
    const F = P / ((e / 100) * v);
    return {
      prompt: t(
        `A bicycle dynamo lights a $${P}\\ \\mathrm{W}$ lamp and has an efficiency of $${e}\\%$. Riding at $${v}\\ \\mathrm{m/s}$, how much extra force must the rider supply to drive the dynamo?`,
        `自行车发电机使一盏 $${P}\\ \\mathrm{W}$ 的灯发光，发电机效率为 $${e}\\%$。以 $${v}\\ \\mathrm{m/s}$ 的速度骑行时，骑车人为带动发电机要多用多大的力？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          P / v,
          "The dynamo is not perfect: divide the lamp's power by the efficiency too.",
          "发电机效率不是 100%：灯的功率还要除以效率。",
        ),
        miss(
          ((e / 100) * P) / v,
          "Divide by the efficiency, do not multiply: the rider gives more than the lamp gets.",
          "要除以效率而不是乘效率：骑车人提供的比灯得到的多。",
        ),
        miss(P / (e / 100), "That is the mechanical power; divide by the speed for the force.", "这是机械功率；还要除以速度才是力。"),
      ],
      reason: same(`$$F = \\frac{P}{\\eta v} = \\frac{${P}}{${sh(e / 100)} \\times ${v}} = ${qv(F, "N")}$$`),
      check: t(
        `The rider's extra power is $${sh(F)} \\times ${v} = ${sh(F * v)}\\ \\mathrm{W}$, and $${e}\\%$ of it is $${P}\\ \\mathrm{W}$. ✓`,
        `骑车人多提供的功率为 $${sh(F)} \\times ${v} = ${sh(F * v)}\\ \\mathrm{W}$，它的 $${e}\\%$ 为 $${P}\\ \\mathrm{W}$。✓`,
      ),
    };
  },
);

/** generatorsAndTheirEfficiencyMiddle teaches the energy a generator takes in and gives out, and its efficiency. */
export const generatorsAndTheirEfficiencyMiddle: TopicDef = {
  id: "generators-and-their-efficiency-middle",
  title: t("Generators and Their Efficiency", "发电机的效率"),
  summary: t(
    "Follow the energy through a generator: its efficiency when a falling weight drives it, the current it supplies from a given mechanical power, and the extra force a rider needs to drive a bicycle dynamo.",
    "追踪发电机中能量的转化：求重物下落带动发电机的效率，由机械功率求发电机供给的电流，以及骑车人带动自行车发电机要多用的力。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electromagnetic-induction-middle"],
  encompasses: [],
  intro: t(
    `A generator makes no energy of its own: every joule of electrical energy it gives out was put in as mechanical energy, by falling water, steam, wind or a person turning a crank. Some of what is put in is always lost to friction and to heat in the coils.

That is why a bicycle with its dynamo lamp switched on feels harder to pedal, and why a hand-cranked generator grows stiff when a lamp is joined to it.

In this lesson you find a generator's efficiency from a falling weight that drives it, the current it supplies from a given mechanical power, and the extra force needed to drive a bicycle dynamo.`,
    `发电机本身不产生能量：它输出的每一焦耳电能，都是由落下的水、蒸汽、风或摇动手柄的人以机械能的形式输入的。输入的能量总有一部分因摩擦和线圈发热而损失。

所以打开自行车车灯的发电机后，骑起来会觉得费力；手摇发电机接上灯泡后，摇起来也会变沉。

这节课由带动发电机的重物求发电机的效率，由机械功率求发电机供给的电流，并求带动自行车发电机要多用的力。`,
  ),
  knowledgePoints: [fallKP, genCurrentKP, dynamoKP],
};

// Saving energy in numbers

/** savingIntro is the shared opening of the knowledge points on saving energy in numbers. */
const savingIntro = t(
  `Every change of energy loses some as heat, so energy that passes through several machines in turn is lost at **each** step. If a power station has efficiency $\\eta_1$, the lines $\\eta_2$ and an appliance $\\eta_3$, the share of the fuel's energy that ends as useful work is the **product**

$$\\eta = \\eta_1 \\eta_2 \\eta_3$$

So a kilowatt-hour saved at home saves several kilowatt-hours of fuel at the power station, and the carbon dioxide that burning it would give off.`,
  `每一次能量转化都有一部分变成内能散失，所以能量依次经过几台机器时，**每一步**都有损失。发电厂的效率为 $\\eta_1$、输电线路为 $\\eta_2$、用电器为 $\\eta_3$ 时，燃料的能量中最终变成有用功的比例是它们的**乘积**

$$\\eta = \\eta_1 \\eta_2 \\eta_3$$

所以家里节约一千瓦时电，发电厂就能少烧几千瓦时的燃料，也少排放燃烧它产生的二氧化碳。`,
);

/** conversionCases are the efficiencies in percent of the power station, the lines and the appliance. */
const conversionCases: readonly (readonly [number, number, number])[] = [
  [40, 90, 80],
  [35, 92, 75],
  [40, 95, 90],
  [38, 90, 85],
  [45, 92, 80],
  [36, 95, 70],
  [40, 92, 60],
  [42, 90, 75],
  [35, 95, 85],
  [44, 92, 90],
  [38, 95, 80],
  [45, 90, 75],
];

const conversionKP = quantityKP(
  "efficiency-of-a-chain-of-conversions",
  t("The efficiency of a chain of conversions", "多次能量转化的总效率"),
  both(
    savingIntro,
    `> **Watch out.** Multiply the efficiencies; do not add or average them. The whole chain is less efficient than its **worst** step.`,
    `> **注意。** 效率要相乘，不能相加或取平均。整条链的总效率比其中**最低**的一步还低。`,
  ),
  conversionCases,
  ([e1, e2, e3]) => {
    const eta = (e1 * e2 * e3) / 10000;
    return {
      prompt: t(
        `A coal-fired power station has an efficiency of $${e1}\\%$, the lines that carry its electricity to a home $${e2}\\%$, and an electric motor in the home $${e3}\\%$. What share of the coal's energy ends as the motor's useful work?`,
        `某燃煤发电厂的效率为 $${e1}\\%$，把电能送到家庭的输电线路效率为 $${e2}\\%$，家中电动机的效率为 $${e3}\\%$。煤的能量中最终变成电动机有用功的比例是多少？`,
      ),
      answer: eta,
      unit: "%",
      mistakes: [
        miss((e1 + e2 + e3) / 3, "Efficiencies in a chain multiply; they do not average.", "依次转化的效率要相乘，不能取平均。"),
        miss((e1 * e2) / 100, "That stops at the home: multiply by the motor's efficiency too.", "这只算到家门口：还要乘电动机的效率。"),
        miss(
          e1,
          "Every later step loses more: the chain is less efficient than the power station alone.",
          "后面每一步都有损失：总效率比发电厂单独的效率还低。",
        ),
      ],
      reason: same(
        `$$\\eta = \\eta_1 \\eta_2 \\eta_3 = ${sh(e1 / 100)} \\times ${sh(e2 / 100)} \\times ${sh(e3 / 100)} = ${sh(eta / 100)} = ${qv(eta, "%")}$$`,
      ),
      check: t(
        `Of $100\\ \\mathrm{J}$ in the coal, $${e1}\\ \\mathrm{J}$ becomes electrical, $${sh((e1 * e2) / 100)}\\ \\mathrm{J}$ reaches the home and $${sh(eta)}\\ \\mathrm{J}$ does useful work. ✓`,
        `煤中的 $100\\ \\mathrm{J}$ 能量有 $${e1}\\ \\mathrm{J}$ 变成电能，$${sh((e1 * e2) / 100)}\\ \\mathrm{J}$ 送到家中，$${sh(eta)}\\ \\mathrm{J}$ 做了有用功。✓`,
      ),
    };
  },
);

/** co2Cases are the power in W saved, the hours a day, the days, and the carbon dioxide in kg given off for each kW·h generated. */
const co2Cases: readonly (readonly [number, number, number, number])[] = [
  [100, 5, 30, 0.8],
  [60, 4, 30, 0.8],
  [1000, 2, 30, 0.6],
  [40, 6, 365, 0.8],
  [200, 3, 30, 0.7],
  [1500, 1, 31, 0.8],
  [50, 10, 30, 0.9],
  [500, 2, 365, 0.6],
  [80, 5, 31, 0.7],
  [2000, 3, 30, 0.6],
  [25, 8, 365, 0.9],
  [300, 4, 30, 0.8],
];

const co2KP = quantityKP(
  "carbon-dioxide-avoided-by-saving-electricity",
  t("Carbon dioxide avoided by saving electricity", "节约用电减少的二氧化碳排放"),
  both(
    savingIntro,
    `A grid's power stations give off on average a mass $k$ of carbon dioxide for every kilowatt-hour they generate. Saving $W$ kilowatt-hours avoids

$$m = kW$$

> **Watch out.** First turn the power saved into **kilowatts** and multiply by the hours, so that $W$ is in kW·h.`,
    `电网中的发电厂平均每发 $1\\ \\mathrm{kW \\cdot h}$ 电排放质量为 $k$ 的二氧化碳。节约 $W$ 千瓦时电能，可少排放

$$m = kW$$

> **注意。** 先把节约的功率化成**千瓦**，再乘小时数，$W$ 的单位才是 kW·h。`,
  ),
  co2Cases,
  ([P, h, d, k]) => {
    const W = (P / 1000) * h * d;
    const m = k * W;
    return {
      prompt: t(
        `Switching off unneeded appliances saves $${P}\\ \\mathrm{W}$ for $${h}\\ \\mathrm{h}$ a day over $${d}$ days. If the grid gives off $${k}\\ \\mathrm{kg}$ of carbon dioxide for each kW·h it generates, how much carbon dioxide is avoided?`,
        `随手关掉不用的用电器，每天节约功率 $${P}\\ \\mathrm{W}$、共 $${h}\\ \\mathrm{h}$，坚持 $${d}$ 天。若电网每发 $1\\ \\mathrm{kW \\cdot h}$ 电排放二氧化碳 $${k}\\ \\mathrm{kg}$，可少排放多少二氧化碳？`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        miss(
          W,
          "That is the energy saved in kW·h; multiply by the mass for each kW·h.",
          "这是节约的电能（kW·h）；还要乘每千瓦时的排放量。",
        ),
        miss(k * (P / 1000) * h, "That is one day; multiply by the days.", "这是一天的量；还要乘天数。"),
        miss(m * 1000, "Turn watts into kilowatts first.", "先把瓦化成千瓦。"),
      ],
      reason: same(
        `$$W = ${sh(P / 1000)}\\ \\mathrm{kW} \\times ${h}\\ \\mathrm{h} \\times ${d} = ${qv(W, "kW·h")}, \\quad m = ${k} \\times ${sh(W)} = ${qv(m, "kg")}$$`,
      ),
      check: t(
        `Each day saves $${sh((P / 1000) * h)}\\ \\mathrm{kW \\cdot h}$ and $${sh(k * (P / 1000) * h)}\\ \\mathrm{kg}$; over $${d}$ days that is $${sh(m)}\\ \\mathrm{kg}$. ✓`,
        `每天节约 $${sh((P / 1000) * h)}\\ \\mathrm{kW \\cdot h}$，少排放 $${sh(k * (P / 1000) * h)}\\ \\mathrm{kg}$；$${d}$ 天共 $${sh(m)}\\ \\mathrm{kg}$。✓`,
      ),
    };
  },
);

/** paybackCases are the extra price in yuan of the efficient appliance, the two appliances' daily energies in kW·h, and the price in yuan per kW·h. */
const paybackCases: readonly (readonly [number, number, number, number])[] = [
  [300, 1.2, 0.7, 0.5],
  [400, 1.5, 0.7, 0.5],
  [660, 2.4, 1.4, 0.6],
  [450, 1.6, 0.6, 0.5],
  [192, 1, 0.6, 0.6],
  [1170, 3, 1.5, 0.6],
  [420, 1.3, 0.8, 0.6],
  [1200, 4, 2.4, 0.5],
  [140, 0.9, 0.5, 0.5],
  [700, 2.2, 1.2, 0.56],
  [480, 1.4, 0.9, 0.6],
  [800, 2.5, 1.5, 0.55],
];

const paybackKP = quantityKP(
  "days-to-recover-the-price-of-an-efficient-appliance",
  t("The days to recover the price of an efficient appliance", "节能电器多花的钱几天能省回来"),
  both(
    savingIntro,
    `An energy-saving appliance often costs more to buy but less to run. If it uses $W_1 - W_2$ less energy a day at a price $p$ per kW·h, it saves $(W_1 - W_2)p$ a day, and its extra price $\\Delta$ is recovered after

$$n = \\frac{\\Delta}{(W_1 - W_2)p} \\text{ days}$$

> **Watch out.** Divide by the **daily saving**, not by the efficient appliance's whole daily cost.`,
    `节能电器往往买时贵一些、用起来省一些。如果它每天少用电 $W_1 - W_2$，电价为每千瓦时 $p$，每天就省 $(W_1 - W_2)p$，多花的钱 $\\Delta$ 要用

$$n = \\frac{\\Delta}{(W_1 - W_2)p} \\text{ 天}$$

才能省回来。

> **注意。** 要除以每天**节省**的电费，而不是节能电器每天的全部电费。`,
  ),
  paybackCases,
  ([D, W1, W2, p]) => {
    const n = D / ((W1 - W2) * p);
    return {
      prompt: t(
        `An energy-saving refrigerator costs $${D}$ yuan more than an ordinary one. The ordinary one uses $${W1}\\ \\mathrm{kW \\cdot h}$ a day and the energy-saving one $${W2}\\ \\mathrm{kW \\cdot h}$. At $${p}$ yuan per kW·h, after how many days has the saving paid back the extra price? (Give a number.)`,
        `一台节能冰箱比普通冰箱贵 $${D}$ 元。普通冰箱每天耗电 $${W1}\\ \\mathrm{kW \\cdot h}$，节能冰箱每天耗电 $${W2}\\ \\mathrm{kW \\cdot h}$。电价为 $${p}$ 元/(kW·h)，多少天后省下的电费能抵上多花的钱？（填数字）`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(
          D / (W2 * p),
          "Divide by the daily saving, not by the efficient one's whole cost.",
          "要除以每天节省的电费，而不是节能冰箱每天的全部电费。",
        ),
        miss(D / (W1 - W2), "The saving is in yuan: multiply the energy saved by the price.", "省下的是钱：节约的电能还要乘电价。"),
        miss(
          D / (W1 * p),
          "Divide by the daily saving, not by the ordinary one's whole cost.",
          "要除以每天节省的电费，而不是普通冰箱每天的全部电费。",
        ),
      ],
      reason: same(
        `$$n = \\frac{\\Delta}{(W_1 - W_2)p} = \\frac{${D}}{(${W1} - ${W2}) \\times ${p}} = \\frac{${D}}{${sh((W1 - W2) * p)}} = ${sh(n)}$$`,
      ),
      check: t(
        `In $${sh(n)}$ days it saves $${sh(n)} \\times ${sh((W1 - W2) * p)} = ${D}$ yuan. ✓`,
        `$${sh(n)}$ 天共节省 $${sh(n)} \\times ${sh((W1 - W2) * p)} = ${D}$ 元。✓`,
      ),
    };
  },
);

/** savingEnergyInNumbersMiddle teaches the numbers behind saving energy: chains of efficiencies, carbon dioxide avoided and payback times. */
export const savingEnergyInNumbersMiddle: TopicDef = {
  id: "saving-energy-in-numbers-middle",
  title: t("Saving Energy in Numbers", "节约能源的计算"),
  summary: t(
    "Put numbers on saving energy: the overall efficiency of a chain of conversions, the carbon dioxide avoided by saving electricity, and the days an energy-saving appliance takes to pay back its extra price.",
    "用数字说明节约能源：求多次能量转化的总效率、节约用电减少的二氧化碳排放，以及节能电器多花的钱几天能省回来。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["energy-sources-middle", "electricity-costs-middle"],
  encompasses: [],
  intro: t(
    `Energy is never destroyed, yet we are told to save it. The reason is that every change of energy leaves some as heat spread through the surroundings, which can no longer be used.

Electricity in a home has already passed through a power station and many kilometres of lines, losing energy at each step. A small saving at the socket is a larger saving of coal, and of the carbon dioxide that burning coal gives off. An appliance that uses less may cost more to buy, and the arithmetic says when it pays.

In this lesson you find the overall efficiency of a chain of conversions, the carbon dioxide avoided by saving electricity, and how long an energy-saving appliance takes to pay back its price.`,
    `能量不会消灭，为什么还要节约能源？因为每次能量转化都有一部分变成散失到周围的内能，再也无法利用。

家里用的电已经经过了发电厂和长长的输电线，每一步都有损失。插座处的一点节约，意味着发电厂更多煤的节约，也意味着少排放燃煤产生的二氧化碳。节能电器买时可能更贵，算一算就知道它什么时候能省回来。

这节课求多次能量转化的总效率、节约用电减少的二氧化碳排放，以及节能电器多花的钱需要多久能省回来。`,
  ),
  knowledgePoints: [conversionKP, co2KP, paybackKP],
};

// Power from water and wind

/** waterIntro is the shared opening of the knowledge points on power from water and wind. */
const waterIntro = t(
  `Water stored behind a dam has gravitational potential energy. A mass $m$ falling a height $h$ can give at most $mgh$; a power station turns a share $\\eta$ of it into electrical energy. If a volume $V$ of water, of density $\\rho = 1.0 \\times 10^3\\ \\mathrm{kg/m^3}$, passes the turbines each second,

$$P = \\eta \\frac{\\rho V g h}{t}$$

Wind turbines likewise turn part of the wind's kinetic energy into electrical energy. Take ${gTex}.`,
  `水坝拦蓄的水具有重力势能。质量为 $m$ 的水下落高度 $h$，最多能提供 $mgh$ 的能量；水电站把其中 $\\eta$ 的部分转化为电能。如果每秒有体积为 $V$、密度 $\\rho = 1.0 \\times 10^3\\ \\mathrm{kg/m^3}$ 的水流过水轮机，

$$P = \\eta \\frac{\\rho V g h}{t}$$

风力发电机同样把风的一部分动能转化为电能。取 ${gTex}。`,
);

/** hydroCases are the volume of water in m³ through the turbines each second, the fall in m, and the efficiency in percent. */
const hydroCases: readonly (readonly [number, number, number])[] = [
  [10, 20, 80],
  [5, 40, 75],
  [20, 15, 80],
  [2, 50, 90],
  [8, 30, 85],
  [12, 25, 85],
  [4, 60, 75],
  [15, 12, 90],
  [6, 45, 80],
  [3, 70, 85],
  [25, 10, 80],
  [1.5, 100, 90],
];

const hydroKP = quantityKP(
  "electrical-power-of-a-small-hydroelectric-station",
  t("The electrical power of a small hydroelectric station", "小型水电站的发电功率"),
  both(
    waterIntro,
    `For the water passing in one second, $m = \\rho V$ and the energy it gives up is $mgh$; the electrical power is $\\eta$ times that.

> **Watch out.** Turn the volume into a **mass** with $\\rho = 1.0 \\times 10^3\\ \\mathrm{kg/m^3}$ before using $mgh$.`,
    `对每秒流过的水，$m = \\rho V$，它放出的能量为 $mgh$；发电功率是它的 $\\eta$ 倍。

> **注意。** 先用 $\\rho = 1.0 \\times 10^3\\ \\mathrm{kg/m^3}$ 把体积化成**质量**，再用 $mgh$。`,
  ),
  hydroCases,
  ([V, h, e]) => {
    const Pw = 1000 * V * G * h;
    const P = ((e / 100) * Pw) / 1000;
    return {
      prompt: t(
        `At a small hydroelectric station $${V}\\ \\mathrm{m^3}$ of water passes the turbines each second after falling $${h}\\ \\mathrm{m}$. If $${e}\\%$ of the water's energy becomes electrical energy, what is the station's electrical power? (Take ${gTex}.)`,
        `某小型水电站每秒有 $${V}\\ \\mathrm{m^3}$ 的水从 $${h}\\ \\mathrm{m}$ 高处落下冲击水轮机。若水的能量有 $${e}\\%$ 转化为电能，水电站的发电功率是多少？（取 ${gTex}）`,
      ),
      answer: P,
      unit: "kW",
      mistakes: [
        miss(Pw / 1000, "Only the share η of the water's energy becomes electrical.", "水的能量只有 η 的部分转化为电能。"),
        miss(P / 1000, "Turn the volume into a mass: 1 m³ of water is 1000 kg.", "要把体积化成质量：1 m³ 水的质量为 1000 kg。"),
        miss(P / G, "The energy is mgh, with g = 10 N/kg.", "能量是 mgh，其中 g = 10 N/kg。"),
      ],
      reason: same(
        `$$m = \\rho V = ${sh(1000 * V)}\\ \\mathrm{kg}, \\quad mgh = ${sh(1000 * V)} \\times 10 \\times ${h} = ${qv(Pw, "J")}, \\quad P = ${sh(e / 100)} \\times ${sh(Pw)}\\ \\mathrm{W} = ${qv(P, "kW")}$$`,
      ),
      check: t(
        `Each second the water gives up $${sh(Pw / 1000)}\\ \\mathrm{kJ}$, and $${e}\\%$ of it is $${sh(P)}\\ \\mathrm{kJ}$, so $${sh(P)}\\ \\mathrm{kW}$. ✓`,
        `每秒水放出 $${sh(Pw / 1000)}\\ \\mathrm{kJ}$ 能量，其中 $${e}\\%$ 为 $${sh(P)}\\ \\mathrm{kJ}$，即 $${sh(P)}\\ \\mathrm{kW}$。✓`,
      ),
    };
  },
);

/** windCases are a wind turbine's rated power in kW, its equivalent hours a day at full power, and one home's use in kW·h a day. */
const windCases: readonly (readonly [number, number, number])[] = [
  [1500, 8, 10],
  [2000, 6, 8],
  [3000, 8, 12],
  [1000, 9, 5],
  [2500, 7, 10],
  [1500, 10, 12],
  [600, 8, 5],
  [2000, 9, 8],
  [3600, 4, 9],
  [800, 9, 8],
  [1200, 7, 8],
  [5000, 6, 16],
];

const windKP = quantityKP(
  "homes-supplied-by-a-wind-turbine",
  t("The homes a wind turbine can supply", "一台风力发电机能供多少户用电"),
  both(
    waterIntro,
    `The wind changes, so a turbine's daily output is stated as its rated power times the **equivalent full-power hours** $h$: $W = Ph$. Dividing by one home's daily use gives the number of homes it can supply.

> **Watch out.** A turbine rated in kilowatts and homes counted in kW·h match only after multiplying by the hours.`,
    `风时大时小，所以风力发电机一天的发电量用额定功率乘**等效满负荷小时数** $h$ 表示：$W = Ph$。再除以一户人家一天的用电量，就得到能供电的户数。

> **注意。** 额定功率以千瓦计、用电量以千瓦时计，要乘小时数才能相比。`,
  ),
  windCases,
  ([P, h, E]) => {
    const W = P * h;
    const n = W / E;
    return {
      prompt: t(
        `A wind turbine is rated at $${P}\\ \\mathrm{kW}$. On average it gives as much each day as $${h}\\ \\mathrm{h}$ at full power. If a home uses $${E}\\ \\mathrm{kW \\cdot h}$ a day, how many homes can it supply? (Give a number.)`,
        `一台风力发电机的额定功率为 $${P}\\ \\mathrm{kW}$，平均每天的发电量相当于满功率工作 $${h}\\ \\mathrm{h}$。若一户人家每天用电 $${E}\\ \\mathrm{kW \\cdot h}$，它能供多少户人家用电？（填数字）`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(P / E, "Multiply the power by the hours to get the day's energy.", "功率要乘小时数才是一天的发电量。"),
        miss(
          (P * 24) / E,
          "The wind does not blow at full strength all day: use the equivalent hours.",
          "风不会整天满功率地吹：要用等效小时数。",
        ),
        miss(W, "That is the day's energy in kW·h; divide by one home's use.", "这是一天的发电量（kW·h）；还要除以每户的用电量。"),
      ],
      reason: same(`$$W = Ph = ${P} \\times ${h} = ${qv(W, "kW·h")}, \\quad n = \\frac{${sh(W)}}{${E}} = ${sh(n)}$$`),
      check: t(
        `$${sh(n)}$ homes at $${E}\\ \\mathrm{kW \\cdot h}$ each use $${sh(n * E)}\\ \\mathrm{kW \\cdot h}$, the turbine's day. ✓`,
        `$${sh(n)}$ 户、每户 $${E}\\ \\mathrm{kW \\cdot h}$，共 $${sh(n * E)}\\ \\mathrm{kW \\cdot h}$，正是一天的发电量。✓`,
      ),
    };
  },
);

/** storageCases are the energy in kW·h the pumps use at night, the water in m³ they raise, the height in m, and the generating efficiency in percent. */
const storageCases: readonly (readonly [number, number, number, number])[] = [
  [1000, 7200, 45, 90],
  [500, 3600, 40, 90],
  [2000, 14400, 45, 85],
  [800, 6000, 42, 85],
  [1500, 10800, 45, 88],
  [600, 4800, 36, 80],
  [1200, 8640, 40, 85],
  [400, 3240, 40, 75],
  [2500, 18000, 45, 92],
  [900, 6480, 40, 86],
  [3000, 21600, 42, 85],
  [700, 5040, 45, 78],
];

const storageKP = quantityKP(
  "overall-efficiency-of-pumped-storage",
  t("The overall efficiency of pumped storage", "抽水蓄能电站的总效率"),
  both(
    waterIntro,
    `A **pumped-storage** station uses cheap electricity at night to pump water up into a high reservoir, and lets it fall through its turbines by day when demand is high. The energy stored is $\\rho V g h$; the turbines turn a share $\\eta$ of it back into electrical energy. Comparing that with the electrical energy the pumps used, in joules ($1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^6\\ \\mathrm{J}$), gives the overall efficiency.

> **Watch out.** The station gives back **less** than the pumps used: it stores energy, it does not make it.`,
    `**抽水蓄能电站**在夜间用电少时用电把水抽到高处的水库，白天用电多时再让水流下冲击水轮机发电。储存的能量为 $\\rho V g h$，水轮机把其中 $\\eta$ 的部分转化回电能。把它与水泵消耗的电能（化成焦耳，$1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^6\\ \\mathrm{J}$）相比，就是总效率。

> **注意。** 电站送回的电能**少于**水泵消耗的电能：它储存能量，并不产生能量。`,
  ),
  storageCases,
  ([Win, V, h, e]) => {
    const Ep = 1000 * V * G * h;
    const Wout = (e / 100) * Ep;
    const eta = (Wout / (Win * KWH)) * 100;
    return {
      prompt: t(
        `At night the pumps of a pumped-storage station use $${Win}\\ \\mathrm{kW \\cdot h}$ to raise $${V}\\ \\mathrm{m^3}$ of water by $${h}\\ \\mathrm{m}$. By day the water falls back through the turbines, which turn $${e}\\%$ of its energy into electrical energy. What is the station's overall efficiency? (Take ${gTex}.)`,
        `某抽水蓄能电站夜间用水泵消耗电能 $${Win}\\ \\mathrm{kW \\cdot h}$，把 $${V}\\ \\mathrm{m^3}$ 的水抽高 $${h}\\ \\mathrm{m}$。白天这些水流下冲击水轮机，水的能量有 $${e}\\%$ 转化为电能。电站的总效率是多少？（取 ${gTex}）`,
      ),
      answer: eta,
      unit: "%",
      mistakes: [
        miss((Ep / (Win * KWH)) * 100, "That is the pumping alone: the turbines lose more.", "这只是抽水的效率：水轮机发电时还有损失。"),
        miss(e, "That is the turbines alone: the pumps lost energy too.", "这只是水轮机的效率：抽水时也有损失。"),
        miss(100 - eta, "That is the share lost, not the share given back.", "这是损失的比例，不是送回的比例。"),
      ],
      reason: same(
        `$$W_{\\text{in}} = ${Win} \\times 3.6 \\times 10^6 = ${qv(Win * KWH, "J")}, \\quad \\rho Vgh = ${qv(Ep, "J")}, \\quad \\eta = \\frac{${sh(e / 100)} \\times ${sh(Ep)}}{${sh(Win * KWH)}} = ${qv(eta, "%")}$$`,
      ),
      check: t(
        `By day it gives back $${sh(Wout / KWH)}\\ \\mathrm{kW \\cdot h}$ of the $${Win}\\ \\mathrm{kW \\cdot h}$ used, and $\\frac{${sh(Wout / KWH)}}{${Win}} = ${sh(eta / 100)}$. ✓`,
        `白天送回 $${sh(Wout / KWH)}\\ \\mathrm{kW \\cdot h}$，夜间用了 $${Win}\\ \\mathrm{kW \\cdot h}$，$\\frac{${sh(Wout / KWH)}}{${Win}} = ${sh(eta / 100)}$。✓`,
      ),
    };
  },
);

/** powerFromWaterAndWindMiddle teaches electricity from falling water and wind: a hydroelectric station's power, a wind turbine's homes and pumped storage. */
export const powerFromWaterAndWindMiddle: TopicDef = {
  id: "power-from-water-and-wind-middle",
  title: t("Power from Water and Wind", "水能和风能发电"),
  summary: t(
    "Put numbers on renewable power: a small hydroelectric station's power from its flow and fall, the homes a wind turbine can supply, and the overall efficiency of pumped storage.",
    "对可再生能源发电进行计算：由水流量和落差求小型水电站的发电功率，求一台风力发电机能供多少户用电，以及抽水蓄能电站的总效率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["energy-sources-middle", "generators-and-their-efficiency-middle"],
  encompasses: [],
  intro: t(
    `Falling water and moving air are renewable sources of energy: the Sun lifts the water as vapour and drives the winds. Hydroelectric stations and wind farms turn them into electricity without burning fuel.

How much they give depends on simple quantities: how much water falls, from how high, how strongly and how long the wind blows. Water can even be pumped back up hill to store energy for later, at the price of some losses.

In this lesson you find a small hydroelectric station's power, the number of homes a wind turbine can supply, and the overall efficiency of a pumped-storage station.`,
    `落下的水和流动的空气都是可再生能源：太阳把水蒸发到高处，也驱动着风。水电站和风电场不用燃烧燃料，就能把它们转化为电能。

能发多少电取决于一些简单的量：落下多少水、从多高落下，风有多大、吹多久。还可以把水抽回高处来储存能量以后再用，代价是会损失一部分能量。

这节课求小型水电站的发电功率、一台风力发电机能供多少户人家用电，以及抽水蓄能电站的总效率。`,
  ),
  knowledgePoints: [hydroKP, windKP, storageKP],
};

// Work turned into internal energy

/** workHeatIntro is the shared opening of the knowledge points on work turned into internal energy. */
const workHeatIntro = t(
  `Doing work on a body can raise its internal energy just as heating it can: stirring, rubbing and falling all warm things. If work $W$ goes into a body's internal energy, it warms it as much as the heat $Q = W$ would:

$$W = cm\\Delta t, \\qquad \\Delta t = \\frac{W}{cm}$$

Take $c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$, $c_{\\text{steel}} = 0.46 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$ and ${gTex}.`,
  `对物体做功和给它加热一样，都能增大它的内能：搅拌、摩擦、下落都能使物体变热。如果功 $W$ 全部变成物体的内能，它使物体升温的多少与吸收热量 $Q = W$ 时一样：

$$W = cm\\Delta t, \\qquad \\Delta t = \\frac{W}{cm}$$

取 $c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，$c_{\\text{钢}} = 0.46 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，${gTex}。`,
);

/** paddleCases are the falling weight in N, its fall in m, the number of falls, and the mass of water in kg. */
const paddleCases: readonly (readonly [number, number, number, number])[] = [
  [200, 1.5, 20, 0.5],
  [300, 2, 14, 1],
  [150, 1.2, 35, 0.3],
  [400, 1.5, 28, 1.5],
  [250, 2, 42, 2],
  [100, 1.4, 30, 0.25],
  [500, 1.2, 42, 2.5],
  [120, 2, 21, 0.4],
  [350, 1.5, 24, 0.8],
  [180, 1.75, 48, 0.6],
  [600, 1.4, 25, 3],
  [210, 2, 40, 1.2],
];

const paddleKP = quantityKP(
  "warming-water-by-stirring",
  t("Warming water by stirring", "搅拌使水升温"),
  both(
    workHeatIntro,
    `In Joule's experiment a falling weight $G$ turns paddles in water. Each fall of $h$ does work $Gh$; after $n$ falls the water has received $W = nGh$, and if all of it becomes the water's internal energy,

$$\\Delta t = \\frac{nGh}{c_{\\text{water}}m}$$

> **Watch out.** Count **every** fall: the work is $nGh$, not $Gh$.`,
    `在焦耳的实验中，重为 $G$ 的重物下落带动水中的叶轮转动。每下落 $h$ 做功 $Gh$；下落 $n$ 次后水得到 $W = nGh$ 的功。若它全部变成水的内能，

$$\\Delta t = \\frac{nGh}{c_{\\text{水}}m}$$

> **注意。** **每一次**下落都要算：功是 $nGh$，不是 $Gh$。`,
  ),
  paddleCases,
  ([Gw, h, n, m]) => {
    const W = n * Gw * h;
    const dt = W / (4200 * m);
    return {
      prompt: t(
        `In an experiment like Joule's, a $${Gw}\\ \\mathrm{N}$ weight falls $${h}\\ \\mathrm{m}$ and turns paddles in $${m}\\ \\mathrm{kg}$ of water; it is wound up and let fall $${n}$ times in all. If all the work becomes the water's internal energy, by how much does the water's temperature rise? ($c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$)`,
        `在类似焦耳实验的装置中，重为 $${Gw}\\ \\mathrm{N}$ 的重物下落 $${h}\\ \\mathrm{m}$，带动叶轮搅拌 $${m}\\ \\mathrm{kg}$ 的水；把重物提起再让它下落，共 $${n}$ 次。若所做的功全部变成水的内能，水的温度升高多少？（$c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$）`,
      ),
      answer: dt,
      unit: "°C",
      mistakes: [
        miss(dt / n, "That is one fall; the weight falls n times.", "这是下落一次的结果；重物共下落 n 次。"),
        miss(dt * G, "The weight is already in newtons: do not multiply by g again.", "重物的重力已经以牛为单位：不要再乘 g。"),
        miss((W / 4200) * m, "Divide by the mass too: Δt = W/(cm).", "还要除以质量：Δt = W/(cm)。"),
      ],
      reason: same(
        `$$W = nGh = ${n} \\times ${Gw} \\times ${h} = ${qv(W, "J")}, \\quad \\Delta t = \\frac{${sh(W)}}{4.2 \\times 10^3 \\times ${m}} = ${qv(dt, "°C")}$$`,
      ),
      check: t(
        `$cm\\Delta t = 4200 \\times ${m} \\times ${sh(dt)} = ${sh(4200 * m * dt)}\\ \\mathrm{J}$, the work done. ✓`,
        `$cm\\Delta t = 4200 \\times ${m} \\times ${sh(dt)} = ${sh(4200 * m * dt)}\\ \\mathrm{J}$，等于所做的功。✓`,
      ),
    };
  },
);

/** waterfallCases are a waterfall's height in m and the share in percent of the falling water's energy that warms it. */
const waterfallCases: readonly (readonly [number, number])[] = [
  [100, 50],
  [420, 50],
  [84, 100],
  [210, 60],
  [50, 84],
  [630, 40],
  [294, 60],
  [300, 56],
  [105, 100],
  [980, 30],
  [252, 25],
  [800, 63],
];

const waterfallKP = quantityKP(
  "warming-of-water-at-the-foot-of-a-waterfall",
  t("The warming of water at the foot of a waterfall", "瀑布底部的水升高的温度"),
  both(
    workHeatIntro,
    `Water falling a height $h$ loses potential energy $mgh$. If a share $k$ of it becomes the water's own internal energy, then $kmgh = c_{\\text{water}}m\\Delta t$, and the mass cancels:

$$\\Delta t = \\frac{kgh}{c_{\\text{water}}}$$

> **Watch out.** The answer does not depend on how much water falls: every kilogram falls the same height and warms itself.`,
    `水下落高度 $h$，重力势能减少 $mgh$。若其中 $k$ 的部分变成水自身的内能，则 $kmgh = c_{\\text{水}}m\\Delta t$，质量消去：

$$\\Delta t = \\frac{kgh}{c_{\\text{水}}}$$

> **注意。** 结果与落下多少水无关：每千克水都下落同样的高度、加热它自己。`,
  ),
  waterfallCases,
  ([h, k]) => {
    const dt = ((k / 100) * G * h) / 4200;
    return {
      prompt: t(
        `Water falls $${h}\\ \\mathrm{m}$ down a waterfall. If $${k}\\%$ of the energy it loses goes into its own internal energy, by how much is the water at the foot warmer than at the top? ($c_{\\text{water}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$; take ${gTex}.)`,
        `水从 $${h}\\ \\mathrm{m}$ 高的瀑布上落下。若它减少的能量有 $${k}\\%$ 变成水自身的内能，瀑布底部的水比顶部的水温度高多少？（$c_{\\text{水}} = 4.2 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$，取 ${gTex}）`,
      ),
      answer: dt,
      unit: "°C",
      mistakes: [
        miss((G * h) / 4200, "Only the share k of the energy warms the water.", "只有 k 的部分能量使水升温。"),
        miss(
          ((k / 100) * h) / 4200,
          "The energy lost per kilogram is gh, with g = 10 N/kg.",
          "每千克水减少的能量是 gh，其中 g = 10 N/kg。",
        ),
        miss(((k / 100) * G * h) / 420, "c for water is 4.2 × 10³, not 4.2 × 10².", "水的比热容是 4.2 × 10³，不是 4.2 × 10²。"),
      ],
      reason: same(
        `$$\\Delta t = \\frac{kgh}{c_{\\text{water}}} = \\frac{${sh(k / 100)} \\times 10 \\times ${h}}{4.2 \\times 10^3} = ${qv(dt, "°C")}$$`,
      ),
      check: t(
        `For $1\\ \\mathrm{kg}$: $${sh(k / 100)} \\times 10 \\times ${h} = ${sh((k / 100) * G * h)}\\ \\mathrm{J}$, and $4200 \\times 1 \\times ${sh(dt)} = ${sh(4200 * dt)}\\ \\mathrm{J}$. ✓`,
        `对 $1\\ \\mathrm{kg}$ 水：$${sh(k / 100)} \\times 10 \\times ${h} = ${sh((k / 100) * G * h)}\\ \\mathrm{J}$，$4200 \\times 1 \\times ${sh(dt)} = ${sh(4200 * dt)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** fileCases are the force in N along each stroke, the stroke's length in m, the number of strokes, the share in percent taken by the part, and its mass in kg. */
const fileCases: readonly (readonly [number, number, number, number, number])[] = [
  [20, 0.2, 100, 50, 0.2],
  [30, 0.15, 200, 46, 0.3],
  [25, 0.2, 150, 60, 0.25],
  [40, 0.1, 230, 50, 0.4],
  [15, 0.25, 120, 46, 0.1],
  [50, 0.2, 92, 50, 0.5],
  [35, 0.12, 300, 40, 0.42],
  [24, 0.25, 115, 50, 0.15],
  [45, 0.2, 100, 46, 0.6],
  [18, 0.15, 400, 60, 0.27],
  [60, 0.1, 184, 50, 0.5],
  [28, 0.25, 160, 46, 0.35],
];

const fileKP = quantityKP(
  "warming-of-a-steel-part-by-filing",
  t("The warming of a steel part by filing", "锉削使钢件升温"),
  both(
    workHeatIntro,
    `Pushing a file with a force $F$ along a stroke of length $s$ does work $Fs$ against friction; $n$ strokes do $nFs$. A share $k$ of that goes into the steel part:

$$\\Delta t = \\frac{knFs}{c_{\\text{steel}}m}$$

> **Watch out.** Steel's specific heat capacity is about a ninth of water's, so the same work warms it far more.`,
    `用力 $F$ 推锉刀移动一次距离 $s$，克服摩擦做功 $Fs$；$n$ 次做功 $nFs$。其中 $k$ 的部分进入钢件：

$$\\Delta t = \\frac{knFs}{c_{\\text{钢}}m}$$

> **注意。** 钢的比热容约为水的九分之一，同样的功使它升温多得多。`,
  ),
  fileCases,
  ([F, s, n, k, m]) => {
    const W = n * F * s;
    const dt = ((k / 100) * W) / (460 * m);
    return {
      prompt: t(
        `A worker files a $${m}\\ \\mathrm{kg}$ steel part, pushing with a force of $${F}\\ \\mathrm{N}$ along strokes of $${s}\\ \\mathrm{m}$, $${n}$ strokes in all. If $${k}\\%$ of the work goes into the part's internal energy, by how much does its temperature rise? ($c_{\\text{steel}} = 0.46 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$)`,
        `工人锉削一个质量为 $${m}\\ \\mathrm{kg}$ 的钢件，推锉刀的力为 $${F}\\ \\mathrm{N}$，每次移动 $${s}\\ \\mathrm{m}$，共 $${n}$ 次。若所做的功有 $${k}\\%$ 变成钢件的内能，钢件的温度升高多少？（$c_{\\text{钢}} = 0.46 \\times 10^3\\ \\mathrm{J/(kg \\cdot ^{\\circ}C)}$）`,
      ),
      answer: dt,
      unit: "°C",
      mistakes: [
        miss(W / (460 * m), "Only the share k of the work goes into the part.", "只有 k 的部分功进入钢件。"),
        miss(((k / 100) * W) / (4200 * m), "The part is steel, not water: use c of steel.", "钢件不是水：要用钢的比热容。"),
        miss(dt / n, "That is one stroke; count all n strokes.", "这是一次的结果；要算全部 n 次。"),
      ],
      reason: same(
        `$$W = nFs = ${n} \\times ${F} \\times ${s} = ${qv(W, "J")}, \\quad \\Delta t = \\frac{${sh(k / 100)} \\times ${sh(W)}}{460 \\times ${m}} = ${qv(dt, "°C")}$$`,
      ),
      check: t(
        `$cm\\Delta t = 460 \\times ${m} \\times ${sh(dt)} = ${sh(460 * m * dt)}\\ \\mathrm{J}$, which is $${k}\\%$ of $${sh(W)}\\ \\mathrm{J}$. ✓`,
        `$cm\\Delta t = 460 \\times ${m} \\times ${sh(dt)} = ${sh(460 * m * dt)}\\ \\mathrm{J}$，等于 $${sh(W)}\\ \\mathrm{J}$ 的 $${k}\\%$。✓`,
      ),
    };
  },
);

/** workTurnedIntoInternalEnergyMiddle teaches the warming of bodies by work: stirring, falling and rubbing. */
export const workTurnedIntoInternalEnergyMiddle: TopicDef = {
  id: "work-turned-into-internal-energy-middle",
  title: t("Work Turned into Internal Energy", "做功转化为内能的计算"),
  summary: t(
    "Use W = cmΔt when work, not heat, warms a body: water stirred by a falling weight as in Joule's experiment, water at the foot of a waterfall, and a steel part warmed by filing.",
    "做功（而不是热传递）使物体升温时，用 W = cmΔt 计算：像焦耳实验那样由下落重物搅拌的水、瀑布底部的水，以及锉削时变热的钢件。",
  ),
  strand: "thermal",
  prerequisites: ["specific-heat-middle"],
  encompasses: [],
  intro: t(
    `Rub your hands and they grow warm; a saw blade grows hot in the wood; a nail is warm after it has been hammered in. In each case work has been done, and it has become internal energy.

James Joule measured how much. A falling weight turned paddles in a can of water, and the water's tiny rise in temperature showed that a given amount of work always gives the same amount of warming, just as the same heat would. This is how we know that heat and work are two ways of transferring the same thing, energy.

In this lesson you find the warming of water stirred by a falling weight, of water at the foot of a waterfall, and of a steel part being filed.`,
    `搓搓手，手会变暖；锯木头时锯条会发烫；钉子被锤进木头后也是热的。在这些例子中都对物体做了功，功变成了物体的内能。

焦耳测量了它们之间的数量关系。他让下落的重物带动水中的叶轮转动，水温的微小升高表明：做同样多的功总使物体升高同样的温度，就像吸收同样多的热量一样。由此人们认识到，热传递和做功是转移同一种东西——能量——的两种方式。

这节课求由下落重物搅拌的水、瀑布底部的水，以及锉削时钢件升高的温度。`,
  ),
  knowledgePoints: [paddleKP, waterfallKP, fileKP],
};

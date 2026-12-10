import type { KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, type CircuitPart, choiceProblem, circuit, graph, paren, qty, quantityProblem, show } from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result of any size, such as one with π in it, as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", e = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(e)));
}
/** e is the elementary charge in coulombs. */
const e = Q.parse("1.6").mul(ten(-19));
const milli = ten(-3);
const p = (s: string) => Q.parse(s);
/** cap writes a phrase with its first letter in capitals, to start a sentence. */
const cap = (s: string) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;
/** par is the resistance of two resistors in parallel. */
const par = (a: Q, b: Q) => a.mul(b).div(a.add(b));

/** Fact is a question with one right answer, its wrong options and why the answer holds. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
}

/** factProblem asks one fact as a choice, every wrong option explained by the fact's reason. */
function factProblem(rng: Rng, f: Fact, check: Text) {
  return choiceProblem(rng, {
    prompt: f.q,
    correct: f.a,
    wrong: f.wrong.map((text) => ({ text, why: f.why })),
    solution: t(
      `${f.why.en} So the answer is **${f.a.en}**.

**Check.** ${check.en} ✓`,
      `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** ${check["zh-CN"]}✓`,
    ),
  });
}

/** series draws a supply driving two resistors in series through an ammeter, with a voltmeter across R₁ when `meter` is set. */
function seriesFigure(meter: boolean, names: readonly [string, string] = ["R₁", "R₂"]) {
  const y = meter ? 1 : 0;
  const parts: CircuitPart[] = [
    { kind: "resistor", from: [0, y], to: [2, y], label: names[0], below: meter },
    { kind: "resistor", from: [2, y], to: [4, y], label: names[1] },
    { kind: "wire", from: [4, y], to: [4, y + 2] },
    { kind: "ammeter", from: [0, y], to: [0, y + 2] },
    { kind: "wire", from: [0, y + 2], to: [1, y + 2] },
    { kind: "cell", from: [3, y + 2], to: [1, y + 2], label: "U", below: true },
    { kind: "wire", from: [3, y + 2], to: [4, y + 2] },
  ];
  if (meter)
    parts.push(
      { kind: "wire", from: [0, 1], to: [0, 0] },
      { kind: "voltmeter", from: [0, 0], to: [2, 0] },
      { kind: "wire", from: [2, 0], to: [2, 1] },
    );
  return circuit({
    parts,
    ...(meter && {
      dots: [
        [0, 1],
        [2, 1],
      ],
    }),
  });
}

/** parallelFigure draws a supply driving two resistors in parallel, an ammeter in the main line. */
const parallelFigure = () =>
  circuit({
    parts: [
      { kind: "resistor", from: [1, 0], to: [3, 0], label: "R₁" },
      { kind: "resistor", from: [1, 1], to: [3, 1], label: "R₂", below: true },
      { kind: "wire", from: [1, 0], to: [1, 1] },
      { kind: "wire", from: [3, 0], to: [3, 1] },
      { kind: "wire", from: [0, 1], to: [1, 1] },
      { kind: "wire", from: [3, 1], to: [4, 1] },
      { kind: "ammeter", from: [0, 1], to: [0, 3] },
      { kind: "wire", from: [4, 1], to: [4, 3] },
      { kind: "wire", from: [0, 3], to: [1, 3] },
      { kind: "cell", from: [3, 3], to: [1, 3], label: "U", below: true },
      { kind: "wire", from: [3, 3], to: [4, 3] },
    ],
    dots: [
      [1, 1],
      [3, 1],
    ],
  });

/** comboFigure draws R₁ in series with R₂ and R₃ in parallel, or R₁ and R₂ in series together in parallel with R₃. */
const comboFigure = (seriesFirst: boolean) =>
  seriesFirst
    ? circuit({
        parts: [
          { kind: "resistor", from: [0, 0], to: [2, 0], label: "R₁" },
          { kind: "resistor", from: [2, 0], to: [4, 0], label: "R₂" },
          { kind: "resistor", from: [2, 1], to: [4, 1], label: "R₃", below: true },
          { kind: "wire", from: [2, 0], to: [2, 1] },
          { kind: "wire", from: [4, 0], to: [4, 1] },
          { kind: "wire", from: [4, 1], to: [4, 2] },
          { kind: "wire", from: [0, 0], to: [0, 2] },
          { kind: "wire", from: [0, 2], to: [1, 2] },
          { kind: "cell", from: [3, 2], to: [1, 2], label: "U", below: true },
          { kind: "wire", from: [3, 2], to: [4, 2] },
        ],
        dots: [
          [2, 0],
          [4, 1],
        ],
      })
    : circuit({
        parts: [
          { kind: "resistor", from: [0, 0], to: [2, 0], label: "R₁" },
          { kind: "resistor", from: [2, 0], to: [4, 0], label: "R₂" },
          { kind: "resistor", from: [0, 1], to: [4, 1], label: "R₃", below: true },
          { kind: "wire", from: [0, 0], to: [0, 1] },
          { kind: "wire", from: [4, 0], to: [4, 1] },
          { kind: "wire", from: [0, 1], to: [0, 2] },
          { kind: "wire", from: [4, 1], to: [4, 2] },
          { kind: "wire", from: [0, 2], to: [1, 2] },
          { kind: "cell", from: [3, 2], to: [1, 2], label: "U", below: true },
          { kind: "wire", from: [3, 2], to: [4, 2] },
        ],
        dots: [
          [0, 1],
          [4, 1],
        ],
      });

// ---------------------------------------------------------------- electric current

const currentFromCharge: KnowledgePointDef = {
  id: "current-from-charge-and-time",
  title: t("Current, charge and time", "电流、电荷量与时间"),
  explanation: t(
    `An electric **current** is a flow of charge. Its size is the charge passing any cross-section of the conductor each second:

$$I = \\frac{q}{t},$$

in **amperes**, $1\\ \\mathrm{A} = 1\\ \\mathrm{C/s}$. A current of $0.5\\ \\mathrm{A}$ for $2$ minutes carries $q = It = 0.5 \\times 120 = 60\\ \\mathrm{C}$. By convention the current's direction is the way **positive** charge would flow, from the positive terminal round to the negative.

> **Watch out.** Put the time in seconds and the current in amperes before multiplying or dividing.`,
    `电荷的定向移动形成**电流**。电流的大小等于每秒通过导体任一横截面的电荷量：

$$I = \\frac{q}{t},$$

单位是**安培**，$1\\ \\mathrm{A} = 1\\ \\mathrm{C/s}$。$0.5\\ \\mathrm{A}$ 的电流通过 $2$ 分钟，输送电荷量 $q = It = 0.5 \\times 120 = 60\\ \\mathrm{C}$。规定**正**电荷定向移动的方向为电流的方向，在外电路中由电源正极流向负极。

> **注意。** 先把时间化成秒、电流化成安培，再相乘或相除。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["I", "q", "t", "I", "q"] as const);
    const [tv, tu, secs] = rng.pick([
      ["20", "s", 20],
      ["2", "min", 120],
      ["5", "min", 300],
      ["1", "min", 60],
      ["50", "s", 50],
      ["10", "min", 600],
    ] as const);
    const [iv, iu] = rng.pick([
      ["0.2", "A"],
      ["1.5", "A"],
      ["300", "mA"],
      ["0.6", "A"],
      ["40", "mA"],
      ["2.5", "A"],
    ] as const);
    const I = p(iv).mul(iu === "mA" ? milli : Q.one);
    const s = Q.of(secs);
    const q = I.mul(s);
    const timeText = t(`$${show(p(tv))}\\ \\mathrm{${tu}}$`, `$${show(p(tv))}\\ \\mathrm{${tu}}$`);
    if (ask === "I")
      return quantityProblem({
        prompt: t(
          `A charge of $${qty(q, "C")}$ passes through a lamp in ${timeText.en}. What is the current?`,
          `${timeText["zh-CN"]}内有 $${qty(q, "C")}$ 的电荷量通过一盏灯。电流是多少？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: q.mul(s), why: t("Divide the charge by the time: $I = \\frac{q}{t}$.", "电荷量要除以时间：$I = \\frac{q}{t}$。") },
          ...(tu === "min" ? [{ value: q.div(p(tv)), why: t("Put the time in seconds.", "时间要用秒。") }] : []),
        ],
        solution: t(
          `The time is $${show(s)}\\ \\mathrm{s}$, so

$$I = \\frac{q}{t} = \\frac{${show(q)}}{${show(s)}} = ${qty(I, "A")}.$$

**Check.** $It = ${show(I)} \\times ${show(s)} = ${show(q)}\\ \\mathrm{C}$. ✓`,
          `时间为 $${show(s)}\\ \\mathrm{s}$，所以

$$I = \\frac{q}{t} = \\frac{${show(q)}}{${show(s)}} = ${qty(I, "A")}.$$

**检验。** $It = ${show(I)} \\times ${show(s)} = ${show(q)}\\ \\mathrm{C}$。✓`,
        ),
      });
    if (ask === "q")
      return quantityProblem({
        prompt: t(
          `A current of $${qty(p(iv), iu)}$ flows for ${timeText.en}. How much charge passes?`,
          `$${qty(p(iv), iu)}$ 的电流通过 ${timeText["zh-CN"]}。通过的电荷量是多少？`,
        ),
        answer: q,
        unit: "C",
        mistakes: [
          ...(tu === "min" ? [{ value: I.mul(p(tv)), why: t("Put the time in seconds.", "时间要用秒。") }] : []),
          ...(iu === "mA" ? [{ value: p(iv).mul(s), why: t("Turn milliamperes into amperes.", "毫安要化成安培。") }] : []),
          { value: I.div(s), why: t("Multiply the current by the time: $q = It$.", "电流要乘以时间：$q = It$。") },
        ],
        solution: t(
          `With $I = ${show(I)}\\ \\mathrm{A}$ and $t = ${show(s)}\\ \\mathrm{s}$,

$$q = It = ${show(I)} \\times ${show(s)} = ${qty(q, "C")}.$$

**Check.** $\\frac{q}{t} = \\frac{${show(q)}}{${show(s)}} = ${show(I)}\\ \\mathrm{A}$. ✓`,
          `$I = ${show(I)}\\ \\mathrm{A}$，$t = ${show(s)}\\ \\mathrm{s}$，

$$q = It = ${show(I)} \\times ${show(s)} = ${qty(q, "C")}.$$

**检验。** $\\frac{q}{t} = \\frac{${show(q)}}{${show(s)}} = ${show(I)}\\ \\mathrm{A}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `How long does a current of $${qty(p(iv), iu)}$ take to carry $${qty(q, "C")}$ of charge?`,
        `$${qty(p(iv), iu)}$ 的电流输送 $${qty(q, "C")}$ 的电荷量需要多长时间？`,
      ),
      answer: s,
      unit: "s",
      mistakes: [
        ...(iu === "mA" ? [{ value: q.div(p(iv)), why: t("Turn milliamperes into amperes.", "毫安要化成安培。") }] : []),
        { value: q.mul(I), why: t("Divide the charge by the current: $t = \\frac{q}{I}$.", "电荷量要除以电流：$t = \\frac{q}{I}$。") },
      ],
      solution: t(
        `From $I = \\frac{q}{t}$, with $I = ${show(I)}\\ \\mathrm{A}$,

$$t = \\frac{q}{I} = \\frac{${show(q)}}{${show(I)}} = ${qty(s, "s")}.$$

**Check.** $It = ${show(I)} \\times ${show(s)} = ${show(q)}\\ \\mathrm{C}$. ✓`,
        `由 $I = \\frac{q}{t}$，$I = ${show(I)}\\ \\mathrm{A}$，

$$t = \\frac{q}{I} = \\frac{${show(q)}}{${show(I)}} = ${qty(s, "s")}.$$

**检验。** $It = ${show(I)} \\times ${show(s)} = ${show(q)}\\ \\mathrm{C}$。✓`,
      ),
    });
  },
};

const electronsPerSecond: KnowledgePointDef = {
  id: "electrons-through-a-wire",
  title: t("Counting the electrons in a current", "电流中的电子数"),
  explanation: t(
    `In a metal wire the moving charges are electrons, each carrying $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$. A current $I$ for a time $t$ carries a charge $It$, so the number of electrons passing is

$$n = \\frac{It}{e}.$$

Even a small current is a vast number: $1\\ \\mathrm{A}$ is $\\frac{1}{1.6 \\times 10^{-19}} = 6.25 \\times 10^{18}$ electrons every second.

> **Watch out.** Turn milliamperes and minutes into amperes and seconds first, and divide by $e$, not multiply.`,
    `金属导线中定向移动的电荷是电子，每个电子带电荷量 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。电流 $I$ 通过时间 $t$，输送电荷量 $It$，所以通过的电子数为

$$n = \\frac{It}{e}.$$

即使很小的电流，电子数也极其巨大：$1\\ \\mathrm{A}$ 就是每秒 $\\frac{1}{1.6 \\times 10^{-19}} = 6.25 \\times 10^{18}$ 个电子。

> **注意。** 先把毫安、分钟化成安培、秒，再除以 $e$，不要乘。`,
  ),
  generate(rng) {
    const [iv, iu] = rng.cycle([
      ["0.32", "A"],
      ["1.6", "A"],
      ["8", "mA"],
      ["0.8", "A"],
      ["16", "mA"],
      ["3.2", "A"],
      ["0.48", "A"],
      ["64", "mA"],
      ["2.4", "A"],
      ["0.16", "A"],
    ] as const);
    const [tv, tu, secs] = rng.pick([
      ["1", "s", 1],
      ["10", "s", 10],
      ["1", "min", 60],
      ["5", "s", 5],
    ] as const);
    const I = p(iv).mul(iu === "mA" ? milli : Q.one);
    const s = Q.of(secs);
    const n = I.mul(s).div(e);
    return quantityProblem({
      prompt: t(
        `A current of $${qty(p(iv), iu)}$ flows in a copper wire. How many electrons pass a cross-section of the wire in $${show(p(tv))}\\ \\mathrm{${tu}}$? Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.`,
        `铜导线中的电流为 $${qty(p(iv), iu)}$。$${show(p(tv))}\\ \\mathrm{${tu}}$ 内通过导线某一横截面的电子有多少个？取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        { value: I.mul(s).mul(e), why: t("Divide the charge by $e$: $n = \\frac{It}{e}$.", "电荷量要除以 $e$：$n = \\frac{It}{e}$。") },
        ...(iu === "mA" ? [{ value: p(iv).mul(s).div(e), why: t("Turn milliamperes into amperes.", "毫安要化成安培。") }] : []),
        ...(tu === "min"
          ? [{ value: I.div(e), why: t("Put the time in seconds: one minute is 60 s.", "时间要用秒：1 分钟是 60 s。") }]
          : []),
      ],
      solution: t(
        `The charge that passes is $q = It = ${show(I)} \\times ${show(s)} = ${show(I.mul(s))}\\ \\mathrm{C}$. Each electron carries $1.6 \\times 10^{-19}\\ \\mathrm{C}$, so

$$n = \\frac{q}{e} = \\frac{${show(I.mul(s))}}{1.6 \\times 10^{-19}} = ${show(n)}.$$

**Check.** $${show(n)} \\times 1.6 \\times 10^{-19} = ${show(n.mul(e))}\\ \\mathrm{C} = It$. ✓`,
        `通过的电荷量 $q = It = ${show(I)} \\times ${show(s)} = ${show(I.mul(s))}\\ \\mathrm{C}$。每个电子带 $1.6 \\times 10^{-19}\\ \\mathrm{C}$，所以

$$n = \\frac{q}{e} = \\frac{${show(I.mul(s))}}{1.6 \\times 10^{-19}} = ${show(n)}.$$

**检验。** $${show(n)} \\times 1.6 \\times 10^{-19} = ${show(n.mul(e))}\\ \\mathrm{C} = It$。✓`,
      ),
    });
  },
};

const currentFacts: readonly Fact[] = [
  {
    q: t(
      "Electrons in a metal wire drift along at about a tenth of a millimetre per second. Why does a lamp light the moment the switch closes?",
      "金属导线中电子定向移动的速率只有约每秒十分之一毫米。为什么开关一闭合灯就亮了？",
    ),
    a: t(
      "the electric field spreads along the wire at nearly the speed of light, setting all its electrons moving at once",
      "电场以接近光速沿导线建立起来，导线中各处的电子几乎同时开始定向移动",
    ),
    wrong: [
      t("the electrons near the switch race to the lamp", "开关附近的电子飞快地跑到灯那里"),
      t("electrons drift at nearly the speed of light", "电子定向移动的速率接近光速"),
      t("the lamp holds charge ready to flow", "灯里储存着随时可以流动的电荷"),
    ],
    why: t(
      "The wire is already full of free electrons; the field reaches them all almost at once, so they all start drifting together.",
      "导线中本来就充满自由电子；电场几乎同时到达各处，它们一起开始定向移动。",
    ),
  },
  {
    q: t("In a metal wire carrying a current, which way do the electrons move?", "金属导线中有电流时，电子向哪个方向移动？"),
    a: t("opposite to the direction of the current", "与电流方向相反"),
    wrong: [
      t("in the direction of the current", "与电流方向相同"),
      t("at right angles to the wire", "垂直于导线"),
      t("they do not move", "不移动"),
    ],
    why: t(
      "The current's direction is defined as the flow of positive charge; electrons are negative, so they move the other way.",
      "电流方向规定为正电荷定向移动的方向；电子带负电，所以移动方向与之相反。",
    ),
  },
  {
    q: t(
      "A wire narrows to half its cross-sectional area in one place. How does the current there compare with the current in the wide part?",
      "一根导线某处的横截面积缩小为一半。那里的电流与粗的部分相比怎样？",
    ),
    a: t("it is the same", "相等"),
    wrong: [
      t("it is twice as large", "是粗处的两倍"),
      t("it is half as large", "是粗处的一半"),
      t("it is four times as large", "是粗处的四倍"),
    ],
    why: t(
      "Charge cannot pile up anywhere along a wire, so the same charge passes every cross-section each second; the electrons simply drift faster where it is narrow.",
      "电荷不会在导线中某处堆积，所以每秒通过各横截面的电荷量相同；在细处电子只是移动得更快。",
    ),
  },
  {
    q: t("In $I = nqSv$ for a wire, what does $v$ stand for?", "导线中 $I = nqSv$ 的 $v$ 表示什么？"),
    a: t("the drift speed of the free charges", "自由电荷定向移动的速率"),
    wrong: [
      t("the speed of the electrons' random thermal motion", "电子无规则热运动的速率"),
      t("the speed at which the field spreads along the wire", "电场沿导线传播的速率"),
      t("the voltage across the wire", "导线两端的电压"),
    ],
    why: t(
      "In a time $t$ the charges within $vt$ of a cross-section pass it: $nSvt$ charges of $q$ each, so $I = nqSv$ with $v$ the drift speed.",
      "时间 $t$ 内，距截面 $vt$ 以内的电荷都通过截面：共 $nSvt$ 个，每个带 $q$，所以 $I = nqSv$，$v$ 是定向移动的速率。",
    ),
  },
  {
    q: t("What is needed for a steady current to flow in a conductor?", "导体中形成持续电流需要什么条件？"),
    a: t("free charges and a potential difference across the conductor", "有自由电荷，且导体两端存在电势差"),
    wrong: [
      t("only free charges", "只要有自由电荷"),
      t("only a potential difference", "只要有电势差"),
      t("a magnet near the conductor", "导体附近有磁体"),
    ],
    why: t(
      "Free charges must be there to move, and the voltage provides the field that drives them.",
      "要有能够移动的自由电荷，还要有电压提供驱动它们的电场。",
    ),
  },
  {
    q: t("What carries the current in a salt solution?", "盐溶液中的电流是由什么形成的？"),
    a: t("positive and negative ions moving in opposite directions", "正、负离子向相反方向移动"),
    wrong: [t("free electrons only", "只有自由电子"), t("positive ions only", "只有正离子"), t("water molecules", "水分子")],
    why: t(
      "The dissolved salt splits into positive and negative ions; both move, opposite ways, and both make up the current.",
      "溶解的盐电离成正、负离子；两种离子都向相反方向移动，共同形成电流。",
    ),
  },
  {
    q: t("How is an ammeter connected to measure the current through a lamp?", "要测量通过灯的电流，电流表怎样连接？"),
    a: t("in series with the lamp", "与灯串联"),
    wrong: [t("in parallel with the lamp", "与灯并联"), t("across the battery", "接在电池两端"), t("either way", "串联、并联都可以")],
    why: t(
      "The ammeter must have the lamp's current pass through it, so it goes in the same path.",
      "电流表必须让灯的电流通过它，所以要接在同一条路径上。",
    ),
  },
  {
    q: t(
      "At the same current, a copper wire is replaced by a thinner one of the same metal. What happens to the electrons' drift speed?",
      "电流不变，把铜导线换成同种金属的更细导线。电子定向移动的速率怎样变化？",
    ),
    a: t("it increases", "增大"),
    wrong: [t("it decreases", "减小"), t("it stays the same", "不变"), t("it becomes zero", "变为零")],
    why: t(
      "With $I = nqSv$ and $I$, $n$ and $q$ unchanged, a smaller $S$ needs a larger $v$.",
      "由 $I = nqSv$，$I$、$n$、$q$ 不变，$S$ 变小则 $v$ 变大。",
    ),
  },
  {
    q: t("Which statement about the unit of current is true?", "关于电流的单位，哪个说法正确？"),
    a: t("$1\\ \\mathrm{A}$ is $1$ coulomb passing each second", "$1\\ \\mathrm{A}$ 就是每秒通过 1 库仑电荷"),
    wrong: [
      t("$1\\ \\mathrm{A}$ is $1$ electron passing each second", "$1\\ \\mathrm{A}$ 就是每秒通过 1 个电子"),
      t("$1\\ \\mathrm{A}$ is $1$ joule each second", "$1\\ \\mathrm{A}$ 就是每秒 1 焦耳"),
      t("$1\\ \\mathrm{A}$ is $1$ volt per ohm per second", "$1\\ \\mathrm{A}$ 就是每秒 1 伏每欧"),
    ],
    why: t(
      "Current is charge per time, $I = \\frac{q}{t}$, so $1\\ \\mathrm{A} = 1\\ \\mathrm{C/s}$.",
      "电流是单位时间的电荷量，$I = \\frac{q}{t}$，所以 $1\\ \\mathrm{A} = 1\\ \\mathrm{C/s}$。",
    ),
  },
  {
    q: t("In the circuit outside a battery, which way does the conventional current flow?", "在电池外部的电路中，电流方向怎样？"),
    a: t("from the positive terminal round to the negative terminal", "从正极流出，经外电路流回负极"),
    wrong: [
      t("from the negative terminal round to the positive terminal", "从负极流出，经外电路流回正极"),
      t("both ways at once", "同时双向流动"),
      t("it changes direction every second", "每秒改变一次方向"),
    ],
    why: t(
      "Positive charge is pushed from high potential to low outside the source, from the positive terminal to the negative.",
      "在电源外部，正电荷从高电势流向低电势，即从正极流向负极。",
    ),
  },
];

const aboutCurrent: KnowledgePointDef = {
  id: "the-picture-of-a-current",
  title: t("What a current is made of", "电流的微观图景"),
  explanation: t(
    `In a metal, free electrons dart about at random at hundreds of kilometres a second, but with no voltage they go nowhere on average. A voltage sets up a field in the wire, and the electrons **drift** slowly against it, typically under a millimetre a second, on top of their random motion. For $n$ free charges $q$ per cubic metre drifting at $v$ through a cross-section $S$,

$$I = nqSv.$$

The field itself spreads along the wire at nearly the speed of light, so every electron starts drifting at once and the lamp lights immediately. The current is the same at every cross-section of one wire; where the wire is thinner the electrons drift faster.

> **Watch out.** Conventional current flows the way positive charge would go; in metals the electrons actually move the other way.`,
    `金属中的自由电子以每秒几百千米的速率做无规则运动，但没有电压时，它们平均起来并不朝哪个方向移动。加上电压后导线中建立起电场，电子在无规则运动的基础上逆着电场**定向移动**，速率一般不到每秒一毫米。设单位体积内有 $n$ 个电荷量为 $q$ 的自由电荷，以速率 $v$ 通过横截面积 $S$，则

$$I = nqSv.$$

电场以接近光速沿导线建立，所以各处电子同时开始定向移动，灯立即就亮。同一根导线各横截面的电流相等；导线细的地方电子移动得快。

> **注意。** 电流方向是正电荷移动的方向；在金属中，电子实际向相反方向移动。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(currentFacts),
      t(
        "Current is charge per second, carried by charges drifting slowly in a field that spreads almost instantly; the answer agrees.",
        "电流是每秒通过的电荷量，由在电场中缓慢定向移动的电荷形成，而电场几乎瞬间建立；答案与此相符。",
      ),
    );
  },
};

/** electricCurrent teaches current as the rate of flow of charge. */
export const electricCurrent: TopicDef = {
  id: "electric-current",
  title: t("Electric Current", "电流"),
  summary: t(
    "Use I = q/t, count the electrons in a current, and describe a current as charges drifting in a field.",
    "运用 I = q/t，计算电流中的电子数，并用电荷在电场中的定向移动描述电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-charge"],
  encompasses: [],
  intro: t(
    `Charge at rest gave us sparks and forces; charge on the move runs the modern world. A **current** is charge flowing through a conductor, and its size is how much charge passes each second.

Surprisingly, the electrons in a wire crawl along more slowly than a snail. Yet a lamp lights the instant you press the switch, because the whole wire is already full of electrons and they all start moving together.

In this lesson we measure currents and picture what they are.`,
    `静止的电荷带给我们火花和电力；运动的电荷则驱动着现代世界。**电流**就是电荷在导体中的流动，它的大小是每秒通过的电荷量。

令人惊讶的是，导线中的电子移动得比蜗牛还慢。可是一按开关，灯立刻就亮了，因为导线里本来就充满了电子，它们同时开始移动。

这节课学习电流的计算和它的微观图景。`,
  ),
  knowledgePoints: [currentFromCharge, electronsPerSecond, aboutCurrent],
};

// ---------------------------------------------------------------- resistance and Ohm's law

const ohmsLawCalc: KnowledgePointDef = {
  id: "ohms-law",
  title: t("Ohm's law", "欧姆定律"),
  explanation: t(
    `The **resistance** of a conductor is the voltage across it per ampere of current through it, $R = \\frac{U}{I}$, in **ohms**, $1\\ \\Omega = 1\\ \\mathrm{V/A}$. For metals at a steady temperature $R$ stays the same whatever the voltage, so the current is proportional to the voltage:

$$I = \\frac{U}{R}.$$

This is **Ohm's law**. A $12\\ \\mathrm{V}$ supply across a $40\\ \\Omega$ resistor drives $I = \\frac{12}{40} = 0.3\\ \\mathrm{A}$.

> **Watch out.** Use volts, amperes and ohms together: turn milliamperes and kilohms into amperes and ohms first.`,
    `导体两端的电压与通过它的电流之比叫做导体的**电阻**，$R = \\frac{U}{I}$，单位是**欧姆**，$1\\ \\Omega = 1\\ \\mathrm{V/A}$。在温度不变时，金属导体的电阻不随电压改变，所以电流与电压成正比：

$$I = \\frac{U}{R}.$$

这就是**欧姆定律**。$12\\ \\mathrm{V}$ 的电压加在 $40\\ \\Omega$ 的电阻上，电流 $I = \\frac{12}{40} = 0.3\\ \\mathrm{A}$。

> **注意。** 伏、安、欧要配套使用：先把毫安、千欧化成安培、欧姆。`,
  ),
  generate(rng) {
    const ask = rng.cycle(["I", "U", "R"] as const);
    const [R, I] = rng.pick([
      [Q.of(20), p("0.3")],
      [Q.of(40), p("0.15")],
      [Q.of(12), p("0.5")],
      [Q.of(1000), p("0.006")],
      [Q.of(2200), p("0.005")],
      [Q.of(5), p("1.2")],
      [Q.of(150), p("0.04")],
      [Q.of(8), p("0.75")],
    ] as const);
    const U = I.mul(R);
    const rText = R.cmp(Q.of(1000)) >= 0 ? qty(R.div(Q.of(1000)), "kΩ") : qty(R, "Ω");
    const iText = I.cmp(p("0.1")) < 0 ? qty(I.div(milli), "mA") : qty(I, "A");
    if (ask === "I")
      return quantityProblem({
        prompt: t(
          `A voltage of $${qty(U, "V")}$ is applied across a $${rText}$ resistor. What current flows through it?`,
          `在 $${rText}$ 的电阻两端加 $${qty(U, "V")}$ 的电压。通过它的电流是多少？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [
          { value: U.mul(R), why: t("Divide the voltage by the resistance: $I = \\frac{U}{R}$.", "电压要除以电阻：$I = \\frac{U}{R}$。") },
          {
            value: R.div(U),
            why: t("It is voltage over resistance, not resistance over voltage.", "是电压除以电阻，而不是电阻除以电压。"),
          },
        ],
        solution: t(
          `By Ohm's law, with $R = ${show(R)}\\ \\Omega$,

$$I = \\frac{U}{R} = \\frac{${show(U)}}{${show(R)}} = ${qty(I, "A")}.$$

**Check.** $IR = ${show(I)} \\times ${show(R)} = ${show(U)}\\ \\mathrm{V}$. ✓`,
          `由欧姆定律，$R = ${show(R)}\\ \\Omega$，

$$I = \\frac{U}{R} = \\frac{${show(U)}}{${show(R)}} = ${qty(I, "A")}.$$

**检验。** $IR = ${show(I)} \\times ${show(R)} = ${show(U)}\\ \\mathrm{V}$。✓`,
        ),
      });
    if (ask === "U")
      return quantityProblem({
        prompt: t(
          `A current of $${iText}$ flows through a $${rText}$ resistor. What is the voltage across it?`,
          `通过 $${rText}$ 电阻的电流为 $${iText}$。它两端的电压是多少？`,
        ),
        answer: U,
        unit: "V",
        mistakes: [
          { value: I.div(R), why: t("Multiply the current by the resistance: $U = IR$.", "电流要乘以电阻：$U = IR$。") },
          ...(I.cmp(p("0.1")) < 0 ? [{ value: U.div(milli), why: t("Turn milliamperes into amperes.", "毫安要化成安培。") }] : []),
        ],
        solution: t(
          `With $I = ${show(I)}\\ \\mathrm{A}$ and $R = ${show(R)}\\ \\Omega$,

$$U = IR = ${show(I)} \\times ${show(R)} = ${qty(U, "V")}.$$

**Check.** $\\frac{U}{R} = \\frac{${show(U)}}{${show(R)}} = ${show(I)}\\ \\mathrm{A}$. ✓`,
          `$I = ${show(I)}\\ \\mathrm{A}$，$R = ${show(R)}\\ \\Omega$，

$$U = IR = ${show(I)} \\times ${show(R)} = ${qty(U, "V")}.$$

**检验。** $\\frac{U}{R} = \\frac{${show(U)}}{${show(R)}} = ${show(I)}\\ \\mathrm{A}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A voltage of $${qty(U, "V")}$ across a conductor drives a current of $${iText}$ through it. What is its resistance?`,
        `导体两端电压为 $${qty(U, "V")}$ 时，通过它的电流为 $${iText}$。它的电阻是多少？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        { value: U.mul(I), why: t("Divide the voltage by the current: $R = \\frac{U}{I}$.", "电压要除以电流：$R = \\frac{U}{I}$。") },
        { value: I.div(U), why: t("It is voltage over current: $R = \\frac{U}{I}$.", "是电压除以电流：$R = \\frac{U}{I}$。") },
        ...(I.cmp(p("0.1")) < 0 ? [{ value: R.mul(milli), why: t("Turn milliamperes into amperes.", "毫安要化成安培。") }] : []),
      ],
      solution: t(
        `The resistance is the voltage per ampere, with $I = ${show(I)}\\ \\mathrm{A}$:

$$R = \\frac{U}{I} = \\frac{${show(U)}}{${show(I)}} = ${qty(R, "Ω")}.$$

**Check.** $IR = ${show(I)} \\times ${show(R)} = ${show(U)}\\ \\mathrm{V}$. ✓`,
        `电阻等于每安培电流对应的电压，$I = ${show(I)}\\ \\mathrm{A}$：

$$R = \\frac{U}{I} = \\frac{${show(U)}}{${show(I)}} = ${qty(R, "Ω")}.$$

**检验。** $IR = ${show(I)} \\times ${show(R)} = ${show(U)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

/** iuPoints are points read off a straight characteristic: a voltage in volts and a current in amperes. */
const iuPoints = [
  [2, "0.4"],
  [3, "0.3"],
  [4, "0.2"],
  [6, "0.4"],
  [4, "0.5"],
  [5, "0.2"],
  [6, "0.5"],
  [6, "0.2"],
  [4, "0.1"],
  [2, "0.5"],
] as const;

const resistanceFromGraph: KnowledgePointDef = {
  id: "resistance-from-an-i-u-graph",
  title: t("Resistance from a characteristic graph", "由伏安特性曲线求电阻"),
  explanation: t(
    `Plotting the current through a conductor against the voltage across it gives its **I–U characteristic**. For an ohmic conductor it is a straight line through the origin, and any point on it gives

$$R = \\frac{U}{I}.$$

On an $I$–$U$ graph the slope is $\\frac{I}{U} = \\frac{1}{R}$: the steeper line has the **smaller** resistance. Plotted the other way, as $U$ against $I$, the slope is $R$ itself.

> **Watch out.** Read which quantity is on which axis before dividing; an $I$–$U$ slope is the reciprocal of the resistance.`,
    `以电压为横坐标、电流为纵坐标画出的图像叫做导体的**伏安特性曲线**。对于遵从欧姆定律的导体，它是一条过原点的直线，取线上任一点都有

$$R = \\frac{U}{I}.$$

在 $I$–$U$ 图像中，斜率为 $\\frac{I}{U} = \\frac{1}{R}$：直线越陡，电阻越**小**。如果反过来画 $U$–$I$ 图像，斜率就是 $R$。

> **注意。** 先看清哪个量在哪条轴上再相除；$I$–$U$ 图像的斜率是电阻的倒数。`,
  ),
  generate(rng) {
    const [u0, i0s] = rng.cycle(iuPoints);
    const i0 = Number(i0s);
    const flipped = rng.pick([false, true, false]);
    const R = Q.of(u0).div(p(i0s));
    const svg = flipped
      ? graph({ xMax: 0.8, xStep: 0.1, yMin: 0, yMax: 8, yStep: 1, xName: "I/A", yName: "U/V", xLabelEvery: 2, yLabelEvery: 2 }, [
          {
            kind: "line",
            points: [
              [0, 0],
              [i0 * Math.min(8 / u0, 0.8 / i0), u0 * Math.min(8 / u0, 0.8 / i0)],
            ],
            accent: true,
          },
          { kind: "guide", at: [i0, u0] },
        ])
      : graph({ xMax: 8, xStep: 1, yMin: 0, yMax: 0.8, yStep: 0.1, xName: "U/V", yName: "I/A", xLabelEvery: 2, yLabelEvery: 2 }, [
          {
            kind: "line",
            points: [
              [0, 0],
              [u0 * Math.min(8 / u0, 0.8 / i0), i0 * Math.min(8 / u0, 0.8 / i0)],
            ],
            accent: true,
          },
          { kind: "guide", at: [u0, i0] },
        ]);
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the ${flipped ? "voltage across a resistor against the current through it" : "current through a resistor against the voltage across it"}. What is its resistance?`,
          `图像表示一个电阻${flipped ? "两端电压随通过它的电流变化的关系（U–I 图像）" : "中电流随两端电压变化的关系（I–U 图像）"}。它的电阻是多少？`,
        ),
        answer: R,
        unit: "Ω",
        mistakes: [
          {
            value: p(i0s).div(Q.of(u0)),
            why: t("Resistance is voltage over current, whichever axis each is on.", "电阻是电压除以电流，与它们画在哪条轴上无关。"),
          },
        ],
        solution: t(
          `The marked point of the line has $U = ${u0}\\ \\mathrm{V}$ and $I = ${i0s}\\ \\mathrm{A}$, so

$$R = \\frac{U}{I} = \\frac{${u0}}{${i0s}} = ${qty(R, "Ω")}.$$

**Check.** The line passes through the origin, so every point gives the same ratio; ${flipped ? `here the slope of the $U$–$I$ line is $R$ itself` : `here the slope $\\frac{I}{U} = ${show(p(i0s).div(Q.of(u0)))}$ is $\\frac{1}{R}$`}. ✓`,
          `直线上标出的点 $U = ${u0}\\ \\mathrm{V}$，$I = ${i0s}\\ \\mathrm{A}$，所以

$$R = \\frac{U}{I} = \\frac{${u0}}{${i0s}} = ${qty(R, "Ω")}.$$

**检验。** 直线过原点，各点的比值都相同；${flipped ? "这里 $U$–$I$ 图像的斜率就是 $R$" : `这里斜率 $\\frac{I}{U} = ${show(p(i0s).div(Q.of(u0)))}$ 等于 $\\frac{1}{R}$`}。✓`,
        ),
      }),
      figure: {
        svg,
        alt: t(
          `A straight line through the origin on a graph of ${flipped ? "U against I" : "I against U"}, passing through the point where U is ${u0} V and I is ${i0s} A, marked with dashed guides.`,
          `${flipped ? "U–I" : "I–U"} 图像上一条过原点的直线，经过 U = ${u0} V、I = ${i0s} A 的点，并用虚线标出。`,
        ),
      },
    };
  },
};

/** characteristics are curved I–U graphs: a lamp's resistance grows as it heats, a thermistor's falls. */
const characteristics = [
  { en: "a filament lamp", zh: "小灯泡", rises: true },
  { en: "a thermistor", zh: "热敏电阻", rises: false },
  { en: "a lamp with a tungsten filament", zh: "钨丝灯泡", rises: true },
  { en: "a semiconductor thermistor", zh: "半导体热敏电阻", rises: false },
] as const;

const readingCharacteristics: KnowledgePointDef = {
  id: "reading-characteristic-graphs",
  title: t("Reading I–U graphs, straight and curved", "读伏安特性曲线"),
  explanation: t(
    `An **ohmic** conductor's $I$–$U$ graph is a straight line through the origin. Many are not:

- a **filament lamp** heats up as the voltage rises, its resistance grows, and its $I$–$U$ curve bends **towards the $U$ axis**;
- a **thermistor** of semiconductor conducts better when hot, so its resistance falls and its curve bends **towards the $I$ axis**.

At any point the resistance is $\\frac{U}{I}$, the slope of the line **from the origin** to that point, not the slope of the curve there. Comparing two straight lines on an $I$–$U$ graph, the steeper one has the smaller resistance.

> **Watch out.** On a $U$–$I$ graph everything is turned round: the steeper line has the **larger** resistance, and a lamp's curve bends upwards.`,
    `遵从欧姆定律的导体，$I$–$U$ 图像是一条过原点的直线。很多导体并非如此：

- **小灯泡**随电压升高而变热，电阻增大，$I$–$U$ 图像向 **$U$ 轴**弯曲；
- 半导体**热敏电阻**温度升高时导电性变好，电阻减小，图像向 **$I$ 轴**弯曲。

图像上任一点的电阻是 $\\frac{U}{I}$，即该点与**原点**连线斜率的倒数，而不是曲线在该点切线的斜率。在 $I$–$U$ 图像中比较两条直线，越陡的电阻越小。

> **注意。** 在 $U$–$I$ 图像中一切都反过来：越陡的直线电阻越**大**，小灯泡的曲线向上弯曲。`,
  ),
  generate(rng) {
    const kind = rng.cycle(["line", "curve", "line", "curve", "line"] as const);
    const flipped = rng.pick([false, true]);
    const view = flipped
      ? { xMax: 0.6, xStep: 0.1, yMin: 0, yMax: 6, yStep: 1, xName: "I/A", yName: "U/V", xLabelEvery: 2, yLabelEvery: 2 }
      : { xMax: 6, xStep: 1, yMin: 0, yMax: 0.6, yStep: 0.1, xName: "U/V", yName: "I/A", xLabelEvery: 2, yLabelEvery: 2 };
    // Points are given as (U, I) and turned round for a U–I graph.
    const turn = (pts: readonly (readonly [number, number])[]) => pts.map(([u, i]) => (flipped ? ([i, u] as const) : ([u, i] as const)));
    if (kind === "line") {
      const steepA = rng.pick([true, false]);
      const askLarger = rng.pick([true, false]);
      const lineA: [number, number][] = steepA
        ? [
            [0, 0],
            [3, 0.6],
          ]
        : [
            [0, 0],
            [6, 0.3],
          ];
      const lineB: [number, number][] = steepA
        ? [
            [0, 0],
            [6, 0.3],
          ]
        : [
            [0, 0],
            [3, 0.6],
          ];
      // A steeper I–U line, more current per volt, means less resistance.
      const aSmaller = steepA;
      const aLarger = !aSmaller;
      const correctIsA = askLarger ? aLarger : aSmaller;
      const optA = t("conductor a", "导体 a");
      const optB = t("conductor b", "导体 b");
      const optSame = t("they are equal", "一样大");
      const optCant = t("it cannot be told from the graph", "无法从图像判断");
      const correct = correctIsA ? optA : optB;
      const end = (pts: [number, number][]) => turn([pts[1] as [number, number]])[0] as readonly [number, number];
      return {
        ...choiceProblem(rng, {
          prompt: t(
            `The ${flipped ? "U–I" : "I–U"} graphs of two conductors a and b are shown. Which has the ${askLarger ? "larger" : "smaller"} resistance?`,
            `图中是导体 a、b 的 ${flipped ? "U–I" : "I–U"} 图像。哪个导体的电阻较${askLarger ? "大" : "小"}？`,
          ),
          correct,
          wrong: [optA, optB, optSame, optCant]
            .filter((o) => o !== correct)
            .map((text) => ({
              text,
              why: t(
                "Compare $\\frac{U}{I}$ at the same current or voltage, or remember which way the slope works.",
                "在相同电流或电压下比较 $\\frac{U}{I}$，或者记住斜率代表什么。",
              ),
            })),
          solution: t(
            `At $U = 3\\ \\mathrm{V}$, conductor ${steepA ? "a" : "b"} carries $0.6\\ \\mathrm{A}$ and the other $0.15\\ \\mathrm{A}$: resistances of $5\\ \\Omega$ and $20\\ \\Omega$. So **${correct.en}** has the ${askLarger ? "larger" : "smaller"} resistance.

**Check.** On ${flipped ? "a U–I graph the steeper line has the larger resistance" : "an I–U graph the steeper line has the smaller resistance"}; line ${flipped ? (aLarger ? "a" : "b") : aSmaller ? "a" : "b"} is the steeper. ✓`,
            `在 $U = 3\\ \\mathrm{V}$ 时，导体 ${steepA ? "a" : "b"} 的电流为 $0.6\\ \\mathrm{A}$，另一个为 $0.15\\ \\mathrm{A}$：电阻分别为 $5\\ \\Omega$ 和 $20\\ \\Omega$。所以**${correct["zh-CN"]}**的电阻较${askLarger ? "大" : "小"}。

**检验。** ${flipped ? "在 U–I 图像中越陡的直线电阻越大" : "在 I–U 图像中越陡的直线电阻越小"}；直线 ${flipped ? (aLarger ? "a" : "b") : aSmaller ? "a" : "b"} 较陡。✓`,
          ),
        }),
        figure: {
          svg: graph(view, [
            { kind: "line", points: turn(lineA), accent: true },
            { kind: "line", points: turn(lineB) },
            { kind: "label", at: end(lineA), text: "a", dir: "ne" },
            { kind: "label", at: end(lineB), text: "b", dir: "ne" },
          ]),
          alt: t(
            `Two straight lines through the origin on a ${flipped ? "U–I" : "I–U"} graph, labelled a and b; ${steepA ? "a" : "b"} reaches 0.6 A at 3 V and the other 0.3 A at 6 V.`,
            `${flipped ? "U–I" : "I–U"} 图像中两条过原点的直线 a、b；${steepA ? "a" : "b"} 在 3 V 时为 0.6 A，另一条在 6 V 时为 0.3 A。`,
          ),
        },
      };
    }
    const c = rng.pick(characteristics);
    const curve = Array.from({ length: 13 }, (_, k) => {
      const u = (k / 12) * 6;
      // A lamp: I grows like √U; a thermistor: I grows like U².
      const i = c.rises ? 0.5 * Math.sqrt(u / 6) : 0.5 * (u / 6) ** 2;
      return [Math.round(u * 1000) / 1000, Math.round(i * 1000) / 1000] as const;
    });
    const correct = c.rises ? t("it increases", "增大") : t("it decreases", "减小");
    const other = c.rises ? t("it decreases", "减小") : t("it increases", "增大");
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The ${flipped ? "U–I" : "I–U"} graph of ${c.en} is shown. As the voltage across it rises, what happens to its resistance?`,
          `图中是${c.zh}的 ${flipped ? "U–I" : "I–U"} 图像。随着两端电压升高，它的电阻怎样变化？`,
        ),
        correct,
        wrong: [
          {
            text: other,
            why: t("Find $\\frac{U}{I}$ at two points of the curve and compare them.", "在曲线上取两点，比较它们的 $\\frac{U}{I}$。"),
          },
          {
            text: t("it stays the same", "不变"),
            why: t("The graph is curved, so $\\frac{U}{I}$ is not the same everywhere.", "图像是曲线，所以各点的 $\\frac{U}{I}$ 不相同。"),
          },
          {
            text: t("it is zero", "为零"),
            why: t(
              "Current flows only because the voltage drives it; $\\frac{U}{I}$ is never zero here.",
              "电流是电压驱动的；这里 $\\frac{U}{I}$ 不会为零。",
            ),
          },
        ],
        solution: t(
          `The resistance at a point is $\\frac{U}{I}$. Here at $3\\ \\mathrm{V}$ the current is about $${show(sci(c.rises ? 0.5 * Math.sqrt(0.5) : 0.125), 2)}\\ \\mathrm{A}$, and at $6\\ \\mathrm{V}$ it is $0.5\\ \\mathrm{A}$, so $\\frac{U}{I}$ goes from about $${show(sci(c.rises ? 3 / (0.5 * Math.sqrt(0.5)) : 24), 2)}\\ \\Omega$ to $12\\ \\Omega$: **${correct.en}**.

**Check.** ${c.rises ? "A filament heats up as more current flows, and hot metal resists more" : "A semiconductor thermistor conducts better as it warms up"}; the curve bends ${flipped ? (c.rises ? "upwards, towards the U axis" : "towards the I axis") : c.rises ? "towards the U axis" : "towards the I axis"}. ✓`,
          `某点的电阻是 $\\frac{U}{I}$。这里在 $3\\ \\mathrm{V}$ 时电流约为 $${show(sci(c.rises ? 0.5 * Math.sqrt(0.5) : 0.125), 2)}\\ \\mathrm{A}$，在 $6\\ \\mathrm{V}$ 时为 $0.5\\ \\mathrm{A}$，所以 $\\frac{U}{I}$ 从约 $${show(sci(c.rises ? 3 / (0.5 * Math.sqrt(0.5)) : 24), 2)}\\ \\Omega$ 变为 $12\\ \\Omega$：**${correct["zh-CN"]}**。

**检验。** ${c.rises ? "电流增大时灯丝变热，金属温度越高电阻越大" : "半导体热敏电阻温度升高时导电性变好"}；曲线${flipped ? (c.rises ? "向上弯，即向 U 轴弯曲" : "向 I 轴弯曲") : c.rises ? "向 U 轴弯曲" : "向 I 轴弯曲"}。✓`,
        ),
      }),
      figure: {
        svg: graph(view, [{ kind: "line", points: turn(curve), accent: true }]),
        alt: t(
          `The ${flipped ? "U–I" : "I–U"} curve of ${c.en}, from the origin to 0.5 A at 6 V, bending ${c.rises ? "towards the U axis" : "towards the I axis"}.`,
          `${c.zh}的 ${flipped ? "U–I" : "I–U"} 曲线，从原点到 6 V、0.5 A，向${c.rises ? " U 轴" : " I 轴"}弯曲。`,
        ),
      },
    };
  },
};

/** ohmsLaw teaches resistance, Ohm's law and characteristic graphs. */
export const ohmsLaw: TopicDef = {
  id: "resistance-and-ohms-law",
  title: t("Resistance and Ohm's Law", "电阻与欧姆定律"),
  summary: t(
    "Use R = U/I and I = U/R, find a resistance from an I–U or U–I graph, and read the curved characteristics of lamps and thermistors.",
    "运用 R = U/I 和 I = U/R，由 I–U 或 U–I 图像求电阻，并读懂小灯泡和热敏电阻的伏安特性曲线。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-current", "electric-potential"],
  encompasses: [],
  intro: t(
    `Push harder and more flows: put a bigger voltage across a wire and a bigger current runs through it. In 1827 Georg Ohm found that for a metal wire at a steady temperature the two are simply proportional, and the ratio, the wire's **resistance**, tells you how hard it is for current to get through.

Not everything obeys his law. A lamp's filament resists more as it glows hotter, and a thermistor less. Graphs of current against voltage show at a glance which is which.

In this lesson we use Ohm's law and read characteristic graphs.`,
    `推得越用力，流得越多：导线两端的电压越大，通过它的电流就越大。1827 年欧姆发现，温度不变时，金属导线中的电流与电压成正比，它们的比值——导线的**电阻**——表示电流通过它的难易程度。

并非所有导体都遵从欧姆定律。灯丝越热电阻越大，热敏电阻则相反。电流随电压变化的图像让人一眼就能看出区别。

这节课运用欧姆定律，并学习读伏安特性曲线。`,
  ),
  knowledgePoints: [ohmsLawCalc, resistanceFromGraph, readingCharacteristics],
};

// ---------------------------------------------------------------- resistivity

/** metals are conductors with their resistivities in Ω·m. */
const metals = [
  { en: "copper", zh: "铜", rho: p("1.7").mul(ten(-8)), latex: "1.7 \\times 10^{-8}" },
  { en: "aluminium", zh: "铝", rho: p("2.9").mul(ten(-8)), latex: "2.9 \\times 10^{-8}" },
  { en: "nichrome", zh: "镍铬合金", rho: p("1.0").mul(ten(-6)), latex: "1.0 \\times 10^{-6}" },
  { en: "constantan", zh: "康铜", rho: p("5.0").mul(ten(-7)), latex: "5.0 \\times 10^{-7}" },
] as const;

const resistanceFromResistivity: KnowledgePointDef = {
  id: "resistance-from-resistivity",
  title: t("Resistance from resistivity", "电阻定律"),
  explanation: t(
    `A wire's resistance grows with its length $L$ and shrinks with its cross-sectional area $S$:

$$R = \\rho\\frac{L}{S},$$

where the **resistivity** $\\rho$, in $\\Omega\\cdot\\mathrm{m}$, belongs to the material: about $1.7 \\times 10^{-8}\\ \\Omega\\cdot\\mathrm{m}$ for copper, $1.0 \\times 10^{-6}\\ \\Omega\\cdot\\mathrm{m}$ for nichrome. $100\\ \\mathrm{m}$ of copper wire of cross-section $1\\ \\mathrm{mm^{2}}$ has $R = 1.7 \\times 10^{-8} \\times \\frac{100}{10^{-6}} = 1.7\\ \\Omega$.

> **Watch out.** $1\\ \\mathrm{mm^{2}} = 10^{-6}\\ \\mathrm{m^{2}}$, not $10^{-3}$.`,
    `导线的电阻随长度 $L$ 增大而增大，随横截面积 $S$ 增大而减小：

$$R = \\rho\\frac{L}{S},$$

其中**电阻率** $\\rho$ 由材料决定，单位是 $\\Omega\\cdot\\mathrm{m}$：铜约为 $1.7 \\times 10^{-8}\\ \\Omega\\cdot\\mathrm{m}$，镍铬合金约为 $1.0 \\times 10^{-6}\\ \\Omega\\cdot\\mathrm{m}$。长 $100\\ \\mathrm{m}$、横截面积 $1\\ \\mathrm{mm^{2}}$ 的铜导线，$R = 1.7 \\times 10^{-8} \\times \\frac{100}{10^{-6}} = 1.7\\ \\Omega$。

> **注意。** $1\\ \\mathrm{mm^{2}} = 10^{-6}\\ \\mathrm{m^{2}}$，而不是 $10^{-3}$。`,
  ),
  generate(rng) {
    const m = rng.cycle(metals);
    const L = Q.of(rng.pick([2, 5, 10, 50, 100, 200, 1000]));
    const mm2 = p(rng.pick(["0.5", "1", "2", "2.5", "0.2", "4"]));
    const S = mm2.mul(ten(-6));
    const R = m.rho.mul(L).div(S);
    return quantityProblem({
      prompt: t(
        `What is the resistance of a ${m.en} wire $${qty(L, "m")}$ long with a cross-sectional area of $${show(mm2)}\\ \\mathrm{mm^{2}}$? The resistivity of ${m.en} is $${m.latex}\\ \\Omega\\cdot\\mathrm{m}$.`,
        `一根长 $${qty(L, "m")}$、横截面积为 $${show(mm2)}\\ \\mathrm{mm^{2}}$ 的${m.zh}导线，电阻是多少？${m.zh}的电阻率为 $${m.latex}\\ \\Omega\\cdot\\mathrm{m}$。`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        {
          value: R.mul(milli),
          why: t(
            "$1\\ \\mathrm{mm^{2}} = 10^{-6}\\ \\mathrm{m^{2}}$: a square millimetre is a millionth of a square metre.",
            "$1\\ \\mathrm{mm^{2}} = 10^{-6}\\ \\mathrm{m^{2}}$：一平方毫米是一平方米的百万分之一。",
          ),
        },
        {
          value: m.rho.mul(S).div(L),
          why: t(
            "Length goes on top and area underneath: $R = \\rho\\frac{L}{S}$.",
            "长度在分子上，面积在分母上：$R = \\rho\\frac{L}{S}$。",
          ),
        },
      ],
      solution: t(
        `In square metres the area is $S = ${show(S)}\\ \\mathrm{m^{2}}$, so

$$R = \\rho\\frac{L}{S} = ${m.latex} \\times \\frac{${show(L)}}{${show(S)}} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** $\\frac{RS}{L} ${approx(R.mul(S).div(L))} ${show(R.mul(S).div(L))}\\ \\Omega\\cdot\\mathrm{m}$, the resistivity of ${m.en}. ✓`,
        `横截面积 $S = ${show(S)}\\ \\mathrm{m^{2}}$，所以

$$R = \\rho\\frac{L}{S} = ${m.latex} \\times \\frac{${show(L)}}{${show(S)}} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** $\\frac{RS}{L} ${approx(R.mul(S).div(L))} ${show(R.mul(S).div(L))}\\ \\Omega\\cdot\\mathrm{m}$，正是${m.zh}的电阻率。✓`,
      ),
    });
  },
};

/** reshapes are ways of reshaping a wire without changing its volume, with the factor they multiply its resistance by. */
const reshapes = [
  {
    en: "stretched evenly to twice its length",
    zh: "均匀拉长到原来的 2 倍",
    factor: Q.of(4),
    why: { en: "twice the length and half the area", zh: "长度变为 2 倍，横截面积变为一半" },
  },
  {
    en: "stretched evenly to three times its length",
    zh: "均匀拉长到原来的 3 倍",
    factor: Q.of(9),
    why: { en: "three times the length and a third of the area", zh: "长度变为 3 倍，横截面积变为三分之一" },
  },
  {
    en: "folded in half, the two halves twisted together as one wire",
    zh: "对折后两股绞合成一根导线",
    factor: Q.of(1, 4),
    why: { en: "half the length and twice the area", zh: "长度变为一半，横截面积变为 2 倍" },
  },
  {
    en: "drawn out evenly until its cross-sectional area is half what it was",
    zh: "均匀拉长，使横截面积变为原来的一半",
    factor: Q.of(4),
    why: { en: "half the area and so twice the length", zh: "横截面积变为一半，所以长度变为 2 倍" },
  },
  {
    en: "cut in half, keeping one half",
    zh: "截去一半，只保留一半",
    factor: Q.of(1, 2),
    why: { en: "half the length and the same area", zh: "长度变为一半，横截面积不变" },
  },
  {
    en: "folded into three equal parts twisted together as one wire",
    zh: "三折后绞合成一根导线",
    factor: Q.of(1, 9),
    why: { en: "a third of the length and three times the area", zh: "长度变为三分之一，横截面积变为 3 倍" },
  },
] as const;

const stretchingAWire: KnowledgePointDef = {
  id: "stretching-a-wire",
  title: t("Stretching and folding a wire", "导线拉长或对折后的电阻"),
  explanation: t(
    `Stretching a wire changes both $L$ and $S$, because its **volume** $LS$ stays the same. Stretched evenly to $n$ times its length, its area becomes $\\frac{1}{n}$ of what it was, so

$$R' = \\rho\\frac{nL}{S/n} = n^{2}R.$$

Folding a wire in half does the opposite: half the length, twice the area, a quarter of the resistance. Cutting a piece off changes only the length.

> **Watch out.** When a wire is stretched, the area shrinks too: the resistance grows by the **square** of the factor.`,
    `把导线拉长，$L$ 和 $S$ 都会改变，因为它的**体积** $LS$ 不变。均匀拉长到原来的 $n$ 倍，横截面积变为原来的 $\\frac{1}{n}$，所以

$$R' = \\rho\\frac{nL}{S/n} = n^{2}R.$$

对折则相反：长度减半，面积加倍，电阻变为四分之一。截去一段只改变长度。

> **注意。** 导线拉长时横截面积也随之变小：电阻按倍数的**平方**增大。`,
  ),
  generate(rng) {
    const r = rng.cycle(reshapes);
    const R = Q.of(rng.pick([4, 8, 10, 12, 16, 20, 36]));
    const R2 = R.mul(r.factor);
    const lengthOnly = r.factor.eq(Q.of(4))
      ? R.mul(Q.of(2))
      : r.factor.eq(Q.of(9))
        ? R.mul(Q.of(3))
        : r.factor.eq(Q.of(1, 4))
          ? R.div(Q.of(2))
          : r.factor.eq(Q.of(1, 9))
            ? R.div(Q.of(3))
            : R.div(Q.of(4));
    return quantityProblem({
      prompt: t(
        `A uniform wire has a resistance of $${qty(R, "Ω")}$. It is ${r.en}. What is its resistance now?`,
        `一根粗细均匀的导线电阻为 $${qty(R, "Ω")}$。把它${r.zh}。现在它的电阻是多少？`,
      ),
      answer: R2,
      unit: "Ω",
      mistakes: [
        {
          value: lengthOnly,
          why: r.factor.eq(Q.of(1, 2))
            ? t("Cutting changes only the length, by half.", "截断只改变长度，变为一半。")
            : t("The area changes as well as the length, because the volume stays the same.", "体积不变，所以长度改变时横截面积也改变。"),
        },
      ],
      solution: t(
        `The wire now has ${r.why.en}. In $R = \\rho\\frac{L}{S}$ that multiplies the resistance by $${show(r.factor)}$:

$$R' = ${show(r.factor)} \\times ${show(R)} = ${qty(R2, "Ω")}.$$

**Check.** The material and so $\\rho$ are unchanged, and the volume $LS$ ${r.factor.eq(Q.of(1, 2)) ? "has halved with the length, as half the wire is gone" : "is the same as before"}. ✓`,
        `导线现在${r.why.zh}。由 $R = \\rho\\frac{L}{S}$，电阻变为原来的 $${show(r.factor)}$ 倍：

$$R' = ${show(r.factor)} \\times ${show(R)} = ${qty(R2, "Ω")}.$$

**检验。** 材料不变，$\\rho$ 不变；体积 $LS$ ${r.factor.eq(Q.of(1, 2)) ? "随长度减半，因为去掉了一半导线" : "与原来相同"}。✓`,
      ),
    });
  },
};

const resistivityFromMeasurements: KnowledgePointDef = {
  id: "resistivity-from-measurements",
  title: t("Measuring a resistivity", "测量金属的电阻率"),
  explanation: t(
    `To measure a metal's resistivity, measure a wire's length $L$ with a metre rule, its diameter $d$ with a micrometer, and its resistance from the voltage across it and the current through it, $R = \\frac{U}{I}$. With $S = \\frac{\\pi d^{2}}{4}$,

$$\\rho = \\frac{RS}{L} = \\frac{\\pi d^{2} U}{4IL}.$$

> **Watch out.** Use the **diameter** in metres and square it; $S = \\pi r^{2}$ with $r = \\frac{d}{2}$.`,
    `测量金属的电阻率时，用米尺测导线长度 $L$，用螺旋测微器测直径 $d$，再测出导线两端电压和通过它的电流，得 $R = \\frac{U}{I}$。由 $S = \\frac{\\pi d^{2}}{4}$，

$$\\rho = \\frac{RS}{L} = \\frac{\\pi d^{2} U}{4IL}.$$

> **注意。** 直径要化成米再平方；$S = \\pi r^{2}$，其中 $r = \\frac{d}{2}$。`,
  ),
  generate(rng) {
    const d = p(rng.cycle(["0.5", "0.4", "0.2", "0.6", "0.3", "0.8", "1.0"]));
    const L = p(rng.pick(["0.5", "0.8", "1", "1.2", "0.6"]));
    const U = p(rng.pick(["1.5", "2.0", "2.4", "3.0", "1.2"]));
    const I = p(rng.pick(["0.3", "0.5", "0.4", "0.6", "0.25"]));
    const dm = d.mul(milli);
    const S = sci((Math.PI * dm.toNumber() ** 2) / 4);
    const R = U.div(I);
    const rho = R.mul(S).div(L);
    return quantityProblem({
      prompt: t(
        `A metal wire $${qty(L, "m")}$ long has a diameter of $${qty(d, "mm")}$. With $${qty(U, "V")}$ across it, a current of $${qty(I, "A")}$ flows. What is the resistivity of the metal?`,
        `一根长 $${qty(L, "m")}$ 的金属丝，直径为 $${qty(d, "mm")}$。在它两端加 $${qty(U, "V")}$ 的电压，电流为 $${qty(I, "A")}$。这种金属的电阻率是多少？`,
      ),
      answer: rho,
      unit: "Ω*m",
      sigFigs: 2,
      mistakes: [
        {
          value: rho.mul(Q.of(4)),
          why: t(
            "Use the radius, half the diameter: $S = \\frac{\\pi d^{2}}{4}$.",
            "要用半径，即直径的一半：$S = \\frac{\\pi d^{2}}{4}$。",
          ),
        },
        { value: R.mul(L).div(S), why: t("Resistivity is $\\frac{RS}{L}$: the area on top.", "电阻率是 $\\frac{RS}{L}$：面积在分子上。") },
      ],
      solution: t(
        `The wire's resistance is $R = \\frac{U}{I} = \\frac{${show(U)}}{${show(I)}} = ${show(R)}\\ \\Omega$, and its cross-section is $S = \\frac{\\pi d^{2}}{4} = \\frac{\\pi \\times (${show(dm)})^{2}}{4} \\approx ${show(S, 3)}\\ \\mathrm{m^{2}}$. So

$$\\rho = \\frac{RS}{L} \\approx \\frac{${show(R)} \\times ${show(S, 3)}}{${show(L)}} \\approx ${qty(rho, "Ω*m", 2)}.$$

**Check.** That is the size of the resistivity of an alloy such as nichrome or constantan, between $10^{-7}$ and $10^{-5}\\ \\Omega\\cdot\\mathrm{m}$, as the wire's tens of ohms per metre suggest. ✓`,
        `金属丝的电阻 $R = \\frac{U}{I} = \\frac{${show(U)}}{${show(I)}} = ${show(R)}\\ \\Omega$，横截面积 $S = \\frac{\\pi d^{2}}{4} = \\frac{\\pi \\times (${show(dm)})^{2}}{4} \\approx ${show(S, 3)}\\ \\mathrm{m^{2}}$。所以

$$\\rho = \\frac{RS}{L} \\approx \\frac{${show(R)} \\times ${show(S, 3)}}{${show(L)}} \\approx ${qty(rho, "Ω*m", 2)}.$$

**检验。** 这与镍铬合金、康铜等合金的电阻率同一量级，在 $10^{-7}$ 到 $10^{-5}\\ \\Omega\\cdot\\mathrm{m}$ 之间，与金属丝每米十几欧的电阻相符。✓`,
      ),
    });
  },
};

/** resistivity teaches the law of resistance R = ρL/S. */
export const resistivity: TopicDef = {
  id: "resistivity",
  title: t("Resistivity", "电阻定律与电阻率"),
  summary: t(
    "Use R = ρL/S, find how stretching, folding or cutting a wire changes its resistance, and find a resistivity from measurements.",
    "运用 R = ρL/S，求导线拉长、对折或截断后的电阻，并由测量数据求电阻率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-and-ohms-law"],
  encompasses: [],
  intro: t(
    `Why are power cables thick and made of copper or aluminium, while the element of a toaster is a thin coil of nichrome? A wire's resistance depends on three things: how long it is, how thick it is, and what it is made of.

The material's part is its **resistivity**, a property of the substance like its density. Copper's is about sixty times smaller than nichrome's.

In this lesson we work out resistances from the shape and material of a wire.`,
    `为什么输电线又粗又是铜或铝做的，而烤面包机的电热丝却是细细的镍铬合金丝？导线的电阻取决于三点：多长、多粗、用什么材料做成。

材料的影响用**电阻率**表示，它像密度一样是物质的属性。铜的电阻率比镍铬合金小约六十倍。

这节课由导线的形状和材料计算电阻。`,
  ),
  knowledgePoints: [resistanceFromResistivity, stretchingAWire, resistivityFromMeasurements],
};

// ---------------------------------------------------------------- series circuits

/** seriesSets are a supply voltage and two resistances in series, chosen to give round currents. */
const seriesSets = [
  ["12", 4, 8],
  ["6", 10, 20],
  ["9", 6, 12],
  ["12", 10, 30],
  ["24", 20, 60],
  ["10", 15, 10],
  ["4.5", 5, 10],
  ["18", 30, 60],
  ["3", 2, 4],
  ["15", 25, 50],
] as const;

/** seriesValues gives the supply, resistances, current and part voltages of a series set. */
function seriesValues([u, r1, r2]: (typeof seriesSets)[number]) {
  const U = p(u);
  const R1 = Q.of(r1);
  const R2 = Q.of(r2);
  const R = R1.add(R2);
  const I = U.div(R);
  return { U, R1, R2, R, I, U1: I.mul(R1), U2: I.mul(R2) };
}

const seriesTotal: KnowledgePointDef = {
  id: "resistors-in-series",
  title: t("Resistors in series", "串联电阻"),
  explanation: t(
    `Resistors joined end to end, with only one path for the current, are in **series**. The same current flows through each, and the voltages across them add up to the supply voltage, so the total resistance is the sum:

$$R = R_1 + R_2 + \\cdots, \\qquad I = \\frac{U}{R_1 + R_2}.$$

$4\\ \\Omega$ and $8\\ \\Omega$ in series on $12\\ \\mathrm{V}$ make $12\\ \\Omega$ and carry $1\\ \\mathrm{A}$.

> **Watch out.** In series the total resistance is **larger** than any one of the resistors.`,
    `电阻首尾相连、电流只有一条路径的连接叫做**串联**。通过各电阻的电流相同，各电阻两端电压之和等于电源电压，所以总电阻等于各电阻之和：

$$R = R_1 + R_2 + \\cdots, \\qquad I = \\frac{U}{R_1 + R_2}.$$

$4\\ \\Omega$ 和 $8\\ \\Omega$ 串联接在 $12\\ \\mathrm{V}$ 上，总电阻 $12\\ \\Omega$，电流 $1\\ \\mathrm{A}$。

> **注意。** 串联总电阻**大于**其中任何一个电阻。`,
  ),
  generate(rng) {
    const v = seriesValues(rng.cycle(seriesSets));
    const askR = rng.pick([true, false]);
    if (askR)
      return quantityProblem({
        prompt: t(
          `Resistors of $${qty(v.R1, "Ω")}$ and $${qty(v.R2, "Ω")}$ are connected in series. What is their total resistance?`,
          `$${qty(v.R1, "Ω")}$ 和 $${qty(v.R2, "Ω")}$ 的两个电阻串联。总电阻是多少？`,
        ),
        answer: v.R,
        unit: "Ω",
        mistakes: [
          {
            value: par(v.R1, v.R2),
            why: t("That is the rule for parallel; in series the resistances add.", "那是并联的规律；串联时电阻相加。"),
          },
        ],
        solution: t(
          `The current has one path through both, so the resistances add:

$$R = R_1 + R_2 = ${show(v.R1)} + ${show(v.R2)} = ${qty(v.R, "Ω")}.$$

**Check.** The total is larger than either resistor, as it must be in series. ✓`,
          `电流只有一条路径通过两个电阻，所以电阻相加：

$$R = R_1 + R_2 = ${show(v.R1)} + ${show(v.R2)} = ${qty(v.R, "Ω")}.$$

**检验。** 总电阻大于每一个电阻，串联正应如此。✓`,
        ),
      });
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, $R_2 = ${qty(v.R2, "Ω")}$ and the supply voltage is $U = ${qty(v.U, "V")}$. What does the ammeter read?`,
          `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，电源电压 $U = ${qty(v.U, "V")}$。电流表的示数是多少？`,
        ),
        answer: v.I,
        unit: "A",
        mistakes: [
          {
            value: v.U.div(v.R1),
            why: t("The current passes through both resistors: divide by $R_1 + R_2$.", "电流通过两个电阻：要除以 $R_1 + R_2$。"),
          },
          {
            value: v.U.div(par(v.R1, v.R2)),
            why: t("The resistors are in series, so their resistances add.", "两个电阻串联，电阻要相加。"),
          },
        ],
        solution: t(
          `The total resistance is $R = ${show(v.R1)} + ${show(v.R2)} = ${show(v.R)}\\ \\Omega$, so

$$I = \\frac{U}{R} = \\frac{${show(v.U)}}{${show(v.R)}} = ${qty(v.I, "A")}.$$

**Check.** The voltages $${show(v.U1)}\\ \\mathrm{V}$ and $${show(v.U2)}\\ \\mathrm{V}$ across the two resistors add up to $${show(v.U)}\\ \\mathrm{V}$. ✓`,
          `总电阻 $R = ${show(v.R1)} + ${show(v.R2)} = ${show(v.R)}\\ \\Omega$，所以

$$I = \\frac{U}{R} = \\frac{${show(v.U)}}{${show(v.R)}} = ${qty(v.I, "A")}.$$

**检验。** 两个电阻两端的电压 $${show(v.U1)}\\ \\mathrm{V}$ 与 $${show(v.U2)}\\ \\mathrm{V}$ 之和为 $${show(v.U)}\\ \\mathrm{V}$。✓`,
        ),
      }),
      figure: {
        svg: seriesFigure(false),
        alt: t("A supply U in series with an ammeter and resistors R₁ and R₂.", "电源 U 与电流表、电阻 R₁、R₂ 串联。"),
      },
    };
  },
};

const voltageDivider: KnowledgePointDef = {
  id: "voltage-divider",
  title: t("Sharing the voltage in series", "串联分压"),
  explanation: t(
    `In series the same current flows through each resistor, so each takes a share of the voltage in proportion to its resistance:

$$\\frac{U_1}{U_2} = \\frac{R_1}{R_2}, \\qquad U_1 = \\frac{R_1}{R_1 + R_2}\\,U.$$

$10\\ \\Omega$ and $30\\ \\Omega$ on $12\\ \\mathrm{V}$ share it $3\\ \\mathrm{V}$ and $9\\ \\mathrm{V}$. A voltmeter, connected **in parallel** across a resistor, reads that resistor's share.

> **Watch out.** The larger resistor takes the **larger** share of the voltage in series.`,
    `串联时通过各电阻的电流相同，所以各电阻分得的电压与电阻成正比：

$$\\frac{U_1}{U_2} = \\frac{R_1}{R_2}, \\qquad U_1 = \\frac{R_1}{R_1 + R_2}\\,U.$$

$10\\ \\Omega$ 和 $30\\ \\Omega$ 串联接在 $12\\ \\mathrm{V}$ 上，分得 $3\\ \\mathrm{V}$ 和 $9\\ \\mathrm{V}$。电压表**并联**在电阻两端，示数就是它分得的电压。

> **注意。** 串联时电阻越大，分得的电压越**大**。`,
  ),
  generate(rng) {
    const v = seriesValues(rng.cycle(seriesSets));
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, $R_2 = ${qty(v.R2, "Ω")}$ and the supply voltage is $U = ${qty(v.U, "V")}$. What does the voltmeter across $R_1$ read?`,
          `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，电源电压 $U = ${qty(v.U, "V")}$。并联在 $R_1$ 两端的电压表示数是多少？`,
        ),
        answer: v.U1,
        unit: "V",
        mistakes: [
          {
            value: v.U2,
            why: t("That is the share of $R_2$; the voltmeter is across $R_1$.", "那是 $R_2$ 分得的电压；电压表并联在 $R_1$ 两端。"),
          },
          { value: v.U, why: t("The supply voltage is shared between the two resistors.", "电源电压由两个电阻分担。") },
        ],
        solution: t(
          `The resistors share the voltage in proportion to their resistances:

$$U_1 = \\frac{R_1}{R_1 + R_2}\\,U = \\frac{${show(v.R1)}}{${show(v.R)}} \\times ${show(v.U)} = ${qty(v.U1, "V")}.$$

**Check.** The current is $\\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$, and $${show(v.I)} \\times ${show(v.R1)} = ${show(v.U1)}\\ \\mathrm{V}$. ✓`,
          `两个电阻按电阻之比分担电压：

$$U_1 = \\frac{R_1}{R_1 + R_2}\\,U = \\frac{${show(v.R1)}}{${show(v.R)}} \\times ${show(v.U)} = ${qty(v.U1, "V")}.$$

**检验。** 电流为 $\\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$，$${show(v.I)} \\times ${show(v.R1)} = ${show(v.U1)}\\ \\mathrm{V}$。✓`,
        ),
      }),
      figure: {
        svg: seriesFigure(true),
        alt: t(
          "A supply U in series with an ammeter and resistors R₁ and R₂, with a voltmeter connected across R₁.",
          "电源 U 与电流表、电阻 R₁、R₂ 串联，电压表并联在 R₁ 两端。",
        ),
      },
    };
  },
};

const seriesFromReading: KnowledgePointDef = {
  id: "series-circuit-from-a-reading",
  title: t("Working back from a meter reading", "由电表示数分析串联电路"),
  explanation: t(
    `One reading often settles a whole series circuit. If a voltmeter shows $U_1$ across a known $R_1$, the current is $I = \\frac{U_1}{R_1}$, the same everywhere in the loop. Then the other voltage is $U_2 = U - U_1$ and the other resistance $R_2 = \\frac{U_2}{I}$.

> **Watch out.** Use each resistor's own voltage with its own resistance: $I = \\frac{U_1}{R_1}$, not $\\frac{U}{R_1}$.`,
    `一个电表示数往往就能确定整个串联电路。若电压表测得已知电阻 $R_1$ 两端电压为 $U_1$，则电流 $I = \\frac{U_1}{R_1}$，回路中处处相同。于是另一电阻两端电压 $U_2 = U - U_1$，另一电阻 $R_2 = \\frac{U_2}{I}$。

> **注意。** 每个电阻要用它自己的电压：$I = \\frac{U_1}{R_1}$，而不是 $\\frac{U}{R_1}$。`,
  ),
  generate(rng) {
    const v = seriesValues(rng.cycle(seriesSets));
    const askU = rng.pick([true, false]);
    return {
      ...quantityProblem({
        prompt: askU
          ? t(
              `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$ and $R_2 = ${qty(v.R2, "Ω")}$, and the voltmeter reads $${qty(v.U1, "V")}$. What is the supply voltage $U$?`,
              `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，电压表示数为 $${qty(v.U1, "V")}$。电源电压 $U$ 是多少？`,
            )
          : t(
              `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, the supply voltage is $U = ${qty(v.U, "V")}$ and the voltmeter reads $${qty(v.U1, "V")}$. What is $R_2$?`,
              `如图，$R_1 = ${qty(v.R1, "Ω")}$，电源电压 $U = ${qty(v.U, "V")}$，电压表示数为 $${qty(v.U1, "V")}$。$R_2$ 是多少？`,
            ),
        answer: askU ? v.U : v.R2,
        unit: askU ? "V" : "Ω",
        mistakes: askU
          ? [
              {
                value: v.U1.add(v.U1.mul(v.R1).div(v.R2)),
                why: t(
                  "The voltages share in proportion to the resistances: $U_2 = \\frac{R_2}{R_1}U_1$.",
                  "电压按电阻之比分配：$U_2 = \\frac{R_2}{R_1}U_1$。",
                ),
              },
              { value: v.U1, why: t("The voltmeter shows only the share across $R_1$.", "电压表只显示 $R_1$ 两端的电压。") },
            ]
          : [
              { value: v.U.div(v.I), why: t("That is the total resistance; take away $R_1$.", "那是总电阻；要减去 $R_1$。") },
              { value: v.U1.div(v.I), why: t("That is $R_1$; $R_2$ has the rest of the voltage.", "那是 $R_1$；$R_2$ 分得其余的电压。") },
            ],
        solution: askU
          ? t(
              `The current through $R_1$ is $I = \\frac{U_1}{R_1} = \\frac{${show(v.U1)}}{${show(v.R1)}} = ${show(v.I)}\\ \\mathrm{A}$, and the same current flows through $R_2$, so $U_2 = IR_2 = ${show(v.U2)}\\ \\mathrm{V}$ and

$$U = U_1 + U_2 = ${show(v.U1)} + ${show(v.U2)} = ${qty(v.U, "V")}.$$

**Check.** $\\frac{U}{R_1 + R_2} = \\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$. ✓`,
              `通过 $R_1$ 的电流 $I = \\frac{U_1}{R_1} = \\frac{${show(v.U1)}}{${show(v.R1)}} = ${show(v.I)}\\ \\mathrm{A}$，同一电流通过 $R_2$，所以 $U_2 = IR_2 = ${show(v.U2)}\\ \\mathrm{V}$，

$$U = U_1 + U_2 = ${show(v.U1)} + ${show(v.U2)} = ${qty(v.U, "V")}.$$

**检验。** $\\frac{U}{R_1 + R_2} = \\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$。✓`,
            )
          : t(
              `The current is $I = \\frac{U_1}{R_1} = \\frac{${show(v.U1)}}{${show(v.R1)}} = ${show(v.I)}\\ \\mathrm{A}$. The rest of the voltage, $U_2 = ${show(v.U)} - ${show(v.U1)} = ${show(v.U2)}\\ \\mathrm{V}$, is across $R_2$, so

$$R_2 = \\frac{U_2}{I} = \\frac{${show(v.U2)}}{${show(v.I)}} = ${qty(v.R2, "Ω")}.$$

**Check.** $\\frac{U_1}{U_2} = \\frac{${show(v.U1)}}{${show(v.U2)}}$ equals $\\frac{R_1}{R_2} = \\frac{${show(v.R1)}}{${show(v.R2)}}$. ✓`,
              `电流 $I = \\frac{U_1}{R_1} = \\frac{${show(v.U1)}}{${show(v.R1)}} = ${show(v.I)}\\ \\mathrm{A}$。其余电压 $U_2 = ${show(v.U)} - ${show(v.U1)} = ${show(v.U2)}\\ \\mathrm{V}$ 加在 $R_2$ 上，所以

$$R_2 = \\frac{U_2}{I} = \\frac{${show(v.U2)}}{${show(v.I)}} = ${qty(v.R2, "Ω")}.$$

**检验。** $\\frac{U_1}{U_2} = \\frac{${show(v.U1)}}{${show(v.U2)}}$ 等于 $\\frac{R_1}{R_2} = \\frac{${show(v.R1)}}{${show(v.R2)}}$。✓`,
            ),
      }),
      figure: {
        svg: seriesFigure(true),
        alt: t(
          "A supply U in series with an ammeter and resistors R₁ and R₂, with a voltmeter connected across R₁.",
          "电源 U 与电流表、电阻 R₁、R₂ 串联，电压表并联在 R₁ 两端。",
        ),
      },
    };
  },
};

/** seriesCircuits teaches resistors in series and the sharing of voltage. */
export const seriesCircuits: TopicDef = {
  id: "series-circuits",
  title: t("Series Circuits", "串联电路"),
  summary: t(
    "Add resistances in series, share a voltage between series resistors, and work a series circuit out from one meter reading.",
    "求串联电阻，计算串联电阻的分压，并由一个电表示数分析串联电路。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-and-ohms-law"],
  encompasses: [],
  intro: t(
    `Old strings of fairy lights had a famous fault: when one bulb failed, the whole string went dark. The bulbs were in **series**, one after another on a single path, so a break anywhere stopped the current everywhere.

In a series circuit the current is the same all the way round, and the supply's voltage is shared out among the parts, the bigger resistances taking bigger shares.

In this lesson we work out currents and voltages in series circuits.`,
    `老式的彩灯串有个出名的毛病：一个灯泡坏了，整串都不亮。灯泡是**串联**的，一个接一个排在同一条路径上，所以任何一处断开，各处都没有电流。

串联电路中电流处处相同，电源电压由各部分分担，电阻越大分得越多。

这节课计算串联电路中的电流和电压。`,
  ),
  knowledgePoints: [seriesTotal, voltageDivider, seriesFromReading],
};

// ---------------------------------------------------------------- parallel circuits

/** parallelSets are a supply voltage and two resistances in parallel. */
const parallelSets = [
  ["6", 3, 6],
  ["12", 4, 12],
  ["12", 6, 12],
  ["9", 9, 18],
  ["6", 10, 15],
  ["24", 20, 30],
  ["10", 20, 20],
  ["12", 30, 60],
  ["3", 2, 6],
  ["18", 12, 36],
] as const;

/** parallelValues gives the supply, resistances, total resistance and currents of a parallel set. */
function parallelValues([u, r1, r2]: (typeof parallelSets)[number]) {
  const U = p(u);
  const R1 = Q.of(r1);
  const R2 = Q.of(r2);
  const R = par(R1, R2);
  return { U, R1, R2, R, I: U.div(R), I1: U.div(R1), I2: U.div(R2) };
}

const parallelTotal: KnowledgePointDef = {
  id: "resistors-in-parallel",
  title: t("Resistors in parallel", "并联电阻"),
  explanation: t(
    `Resistors connected side by side between the same two points are in **parallel**. Each has the full voltage across it, and the currents through them add, so

$$\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots, \\qquad R = \\frac{R_1 R_2}{R_1 + R_2}\\ \\text{for two}.$$

$3\\ \\Omega$ and $6\\ \\Omega$ in parallel make $\\frac{3 \\times 6}{3 + 6} = 2\\ \\Omega$; $n$ equal resistors $R_0$ make $\\frac{R_0}{n}$.

> **Watch out.** In parallel the total resistance is **smaller** than the smallest of the resistors: each new branch is one more path.`,
    `几个电阻并排连接在相同的两点之间，叫做**并联**。每个电阻两端电压都等于总电压，通过它们的电流相加，所以

$$\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots, \\qquad \\text{两个电阻时 } R = \\frac{R_1 R_2}{R_1 + R_2}.$$

$3\\ \\Omega$ 和 $6\\ \\Omega$ 并联，总电阻 $\\frac{3 \\times 6}{3 + 6} = 2\\ \\Omega$；$n$ 个相同电阻 $R_0$ 并联，总电阻为 $\\frac{R_0}{n}$。

> **注意。** 并联总电阻**小于**其中最小的电阻：每多一条支路就多一条通路。`,
  ),
  generate(rng) {
    const equal = rng.cycle([false, false, true, false, false] as const);
    if (equal) {
      const n = rng.pick([2, 3, 4, 5]);
      const R0 = Q.of(rng.pick([12, 24, 60, 120]));
      const R = R0.div(Q.of(n));
      return quantityProblem({
        prompt: t(
          `${cap(["", "", "two", "three", "four", "five"][n] as string)} identical resistors of $${qty(R0, "Ω")}$ each are connected in parallel. What is their total resistance?`,
          `${["", "", "两", "三", "四", "五"][n]}个阻值都是 $${qty(R0, "Ω")}$ 的电阻并联。总电阻是多少？`,
        ),
        answer: R,
        unit: "Ω",
        mistakes: [
          {
            value: R0.mul(Q.of(n)),
            why: t("That is the rule for series; in parallel the total is smaller than each.", "那是串联的规律；并联总电阻比每一个都小。"),
          },
        ],
        solution: t(
          `Each resistor adds $\\frac{1}{${show(R0)}}$ to $\\frac{1}{R}$, so $\\frac{1}{R} = \\frac{${n}}{${show(R0)}}$ and

$$R = \\frac{${show(R0)}}{${n}} = ${qty(R, "Ω")}.$$

**Check.** $${n}$ equal paths share the current, so the whole passes $${n}$ times as much as one: its resistance is a ${n === 2 ? "half" : n === 3 ? "third" : n === 4 ? "quarter" : "fifth"}. ✓`,
          `每个电阻给 $\\frac{1}{R}$ 加上 $\\frac{1}{${show(R0)}}$，所以 $\\frac{1}{R} = \\frac{${n}}{${show(R0)}}$，

$$R = \\frac{${show(R0)}}{${n}} = ${qty(R, "Ω")}.$$

**检验。** $${n}$ 条相同的支路分担电流，总电流是一条支路的 $${n}$ 倍：总电阻是一个电阻的 $\\frac{1}{${n}}$。✓`,
        ),
      });
    }
    const v = parallelValues(rng.cycle(parallelSets));
    return quantityProblem({
      prompt: t(
        `Resistors of $${qty(v.R1, "Ω")}$ and $${qty(v.R2, "Ω")}$ are connected in parallel. What is their total resistance?`,
        `$${qty(v.R1, "Ω")}$ 和 $${qty(v.R2, "Ω")}$ 的两个电阻并联。总电阻是多少？`,
      ),
      answer: v.R,
      unit: "Ω",
      mistakes: [
        {
          value: v.R1.add(v.R2),
          why: t("That is the rule for series; in parallel the reciprocals add.", "那是串联的规律；并联时倒数相加。"),
        },
        {
          value: Q.one.div(v.R1).add(Q.one.div(v.R2)),
          why: t("That is $\\frac{1}{R}$; turn it over to get $R$.", "那是 $\\frac{1}{R}$；取倒数才是 $R$。"),
        },
      ],
      solution: t(
        `For two resistors in parallel, product over sum:

$$R = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{${show(v.R1)} \\times ${show(v.R2)}}{${show(v.R1)} + ${show(v.R2)}} = ${qty(v.R, "Ω")}.$$

**Check.** $\\frac{1}{${show(v.R1)}} + \\frac{1}{${show(v.R2)}} = \\frac{1}{${show(v.R)}}$, and $${show(v.R)}\\ \\Omega$ is less than the smaller resistor. ✓`,
        `两个电阻并联，总电阻等于积除以和：

$$R = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{${show(v.R1)} \\times ${show(v.R2)}}{${show(v.R1)} + ${show(v.R2)}} = ${qty(v.R, "Ω")}.$$

**检验。** $\\frac{1}{${show(v.R1)}} + \\frac{1}{${show(v.R2)}} = \\frac{1}{${show(v.R)}}$，且 $${show(v.R)}\\ \\Omega$ 小于较小的电阻。✓`,
      ),
    });
  },
};

const currentDivider: KnowledgePointDef = {
  id: "current-divider",
  title: t("Sharing the current in parallel", "并联分流"),
  explanation: t(
    `Parallel branches have the same voltage across them, so each carries a current inversely proportional to its resistance:

$$\\frac{I_1}{I_2} = \\frac{R_2}{R_1}, \\qquad I_1 = \\frac{R_2}{R_1 + R_2}\\,I.$$

A main current of $3\\ \\mathrm{A}$ into $3\\ \\Omega$ and $6\\ \\Omega$ in parallel splits $2\\ \\mathrm{A}$ and $1\\ \\mathrm{A}$.

> **Watch out.** In parallel the **smaller** resistance takes the larger current; note the other branch's resistance on top.`,
    `并联支路两端电压相同，所以各支路电流与电阻成反比：

$$\\frac{I_1}{I_2} = \\frac{R_2}{R_1}, \\qquad I_1 = \\frac{R_2}{R_1 + R_2}\\,I.$$

$3\\ \\mathrm{A}$ 的干路电流流入并联的 $3\\ \\Omega$ 和 $6\\ \\Omega$，分为 $2\\ \\mathrm{A}$ 和 $1\\ \\mathrm{A}$。

> **注意。** 并联时电阻**小**的支路电流大；注意分子是另一条支路的电阻。`,
  ),
  generate(rng) {
    const v = parallelValues(rng.cycle(parallelSets));
    const ask1 = rng.pick([true, false]);
    const [Ia, Ib, Ra] = ask1 ? [v.I1, v.I2, "R_1"] : [v.I2, v.I1, "R_2"];
    return quantityProblem({
      prompt: t(
        `A current of $${qty(v.I, "A")}$ flows into a pair of resistors in parallel, $R_1 = ${qty(v.R1, "Ω")}$ and $R_2 = ${qty(v.R2, "Ω")}$. What current flows through $${Ra}$?`,
        `$${qty(v.I, "A")}$ 的电流流入并联的两个电阻 $R_1 = ${qty(v.R1, "Ω")}$ 和 $R_2 = ${qty(v.R2, "Ω")}$。通过 $${Ra}$ 的电流是多少？`,
      ),
      answer: Ia,
      unit: "A",
      mistakes: [
        {
          value: Ib,
          why: t(
            "The smaller resistance takes the larger current: the other branch's resistance goes on top.",
            "电阻小的支路电流大：分子是另一条支路的电阻。",
          ),
        },
        { value: v.I.div(Q.of(2)), why: t("The current splits equally only between equal resistors.", "只有电阻相等时电流才平分。") },
      ],
      solution: t(
        `The branches have the same voltage, $U = IR = ${show(v.I)} \\times ${show(v.R)} = ${show(v.U)}\\ \\mathrm{V}$, since together they make $${show(v.R)}\\ \\Omega$. So

$$I_{${Ra.slice(2)}} = \\frac{U}{${Ra}} = \\frac{${show(v.U)}}{${show(ask1 ? v.R1 : v.R2)}} = ${qty(Ia, "A")}.$$

**Check.** The two branch currents $${show(v.I1)}\\ \\mathrm{A}$ and $${show(v.I2)}\\ \\mathrm{A}$ add up to $${show(v.I)}\\ \\mathrm{A}$. ✓`,
        `两个电阻并联的总电阻为 $${show(v.R)}\\ \\Omega$，各支路电压相同，$U = IR = ${show(v.I)} \\times ${show(v.R)} = ${show(v.U)}\\ \\mathrm{V}$。所以

$$I_{${Ra.slice(2)}} = \\frac{U}{${Ra}} = \\frac{${show(v.U)}}{${show(ask1 ? v.R1 : v.R2)}} = ${qty(Ia, "A")}.$$

**检验。** 两条支路的电流 $${show(v.I1)}\\ \\mathrm{A}$ 与 $${show(v.I2)}\\ \\mathrm{A}$ 之和为 $${show(v.I)}\\ \\mathrm{A}$。✓`,
      ),
    });
  },
};

const parallelBranches: KnowledgePointDef = {
  id: "parallel-circuit-currents",
  title: t("Currents in a parallel circuit", "并联电路中的电流"),
  explanation: t(
    `With resistors in parallel across a supply, find each branch current from the full supply voltage, $I_1 = \\frac{U}{R_1}$, $I_2 = \\frac{U}{R_2}$. An ammeter in the main line reads their sum:

$$I = I_1 + I_2.$$

Adding a branch adds its current and leaves the others unchanged, as long as the supply voltage holds.

> **Watch out.** Each branch has the **whole** supply voltage across it, not a share.`,
    `电阻并联接在电源两端，用电源电压分别求各支路电流，$I_1 = \\frac{U}{R_1}$，$I_2 = \\frac{U}{R_2}$。干路中的电流表示数是它们的和：

$$I = I_1 + I_2.$$

只要电源电压不变，增加一条支路就增加它的电流，其他支路的电流不变。

> **注意。** 每条支路两端都是**全部**电源电压，而不是分得的一部分。`,
  ),
  generate(rng) {
    const v = parallelValues(rng.cycle(parallelSets));
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, $R_2 = ${qty(v.R2, "Ω")}$ and the supply voltage is $U = ${qty(v.U, "V")}$. What does the ammeter read?`,
          `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，电源电压 $U = ${qty(v.U, "V")}$。电流表的示数是多少？`,
        ),
        answer: v.I,
        unit: "A",
        mistakes: [
          { value: v.U.div(v.R1.add(v.R2)), why: t("The resistors are in parallel, not in series.", "两个电阻是并联，而不是串联。") },
          {
            value: v.I1,
            why: t(
              "The ammeter is in the main line: it reads the sum of both branch currents.",
              "电流表在干路上：示数是两条支路电流之和。",
            ),
          },
        ],
        solution: t(
          `Each branch has the full $${show(v.U)}\\ \\mathrm{V}$ across it: $I_1 = \\frac{${show(v.U)}}{${show(v.R1)}} = ${show(v.I1)}\\ \\mathrm{A}$ and $I_2 = \\frac{${show(v.U)}}{${show(v.R2)}} = ${show(v.I2)}\\ \\mathrm{A}$. The ammeter in the main line reads

$$I = I_1 + I_2 = ${qty(v.I, "A")}.$$

**Check.** The two in parallel make $\\frac{${show(v.R1)} \\times ${show(v.R2)}}{${show(v.R1.add(v.R2))}} = ${show(v.R)}\\ \\Omega$, and $\\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$. ✓`,
          `每条支路两端都是 $${show(v.U)}\\ \\mathrm{V}$：$I_1 = \\frac{${show(v.U)}}{${show(v.R1)}} = ${show(v.I1)}\\ \\mathrm{A}$，$I_2 = \\frac{${show(v.U)}}{${show(v.R2)}} = ${show(v.I2)}\\ \\mathrm{A}$。干路中的电流表示数为

$$I = I_1 + I_2 = ${qty(v.I, "A")}.$$

**检验。** 两电阻并联的总电阻 $\\frac{${show(v.R1)} \\times ${show(v.R2)}}{${show(v.R1.add(v.R2))}} = ${show(v.R)}\\ \\Omega$，$\\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$。✓`,
        ),
      }),
      figure: {
        svg: parallelFigure(),
        alt: t(
          "A supply U with an ammeter in the main line, driving resistors R₁ and R₂ connected in parallel.",
          "电源 U 和干路上的电流表，向并联的电阻 R₁、R₂ 供电。",
        ),
      },
    };
  },
};

/** parallelCircuits teaches resistors in parallel and the sharing of current. */
export const parallelCircuits: TopicDef = {
  id: "parallel-circuits",
  title: t("Parallel Circuits", "并联电路"),
  summary: t(
    "Combine resistances in parallel, share a current between parallel branches, and find the currents in a parallel circuit.",
    "求并联电阻，计算并联支路的分流，并求并联电路中的电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-and-ohms-law"],
  encompasses: [],
  intro: t(
    `Switch off the kitchen light and the fridge keeps humming. The circuits in a house are in **parallel**: each appliance sits on its own branch between the same two wires, with the full mains voltage across it, and works whatever the others do.

Each branch draws its own current, and the main line carries the sum, which is why plugging in too many appliances can overload it.

In this lesson we work out resistances and currents in parallel circuits.`,
    `关掉厨房的灯，冰箱照样在运转。家里的电路是**并联**的：每个用电器各在一条支路上，接在同样的两根导线之间，两端都是全部电源电压，互不影响地工作。

每条支路有自己的电流，干路中的电流是它们的和，所以同时接入太多用电器会使干路过载。

这节课计算并联电路中的电阻和电流。`,
  ),
  knowledgePoints: [parallelTotal, currentDivider, parallelBranches],
};

// ---------------------------------------------------------------- combinations of resistors

/** comboSets are a supply voltage and three resistances; with `first` R₁ is in series with R₂ ∥ R₃, otherwise R₁ + R₂ is in parallel with R₃. */
const comboSets = [
  { first: true, u: "12", r: [2, 6, 3] },
  { first: false, u: "12", r: [2, 4, 6] },
  { first: true, u: "9", r: [1, 4, 4] },
  { first: true, u: "12", r: [4, 6, 12] },
  { first: false, u: "6", r: [1, 2, 6] },
  { first: true, u: "18", r: [5, 10, 10] },
  { first: true, u: "10", r: [3, 3, 6] },
  { first: false, u: "12", r: [4, 8, 12] },
  { first: true, u: "24", r: [6, 12, 12] },
  { first: true, u: "6", r: [1, 3, 6] },
  { first: false, u: "9", r: [3, 6, 18] },
  { first: true, u: "16", r: [4, 12, 6] },
] as const;

/** comboValues gives the total resistance, the main current and the current and voltage of each resistor of a combination. */
function comboValues(c: (typeof comboSets)[number]) {
  const U = p(c.u);
  const [R1, R2, R3] = c.r.map((x) => Q.of(x)) as [Q, Q, Q];
  if (c.first) {
    const Rp = par(R2, R3);
    const R = R1.add(Rp);
    const I = U.div(R);
    const Up = I.mul(Rp);
    return { U, R1, R2, R3, R, I, I1: I, I2: Up.div(R2), I3: Up.div(R3), U1: I.mul(R1), U2: Up, U3: Up };
  }
  const Rs = R1.add(R2);
  const R = par(Rs, R3);
  const I = U.div(R);
  const Is = U.div(Rs);
  return { U, R1, R2, R3, R, I, I1: Is, I2: Is, I3: U.div(R3), U1: Is.mul(R1), U2: Is.mul(R2), U3: U };
}

/** comboAlt describes a combination for a reader who cannot see the figure. */
const comboAlt = (first: boolean) =>
  first
    ? t(
        "A supply U connected to R₁ in series with R₂ and R₃, which are in parallel with each other.",
        "电源 U 连接 R₁，R₁ 与并联的 R₂、R₃ 串联。",
      )
    : t("A supply U connected to R₁ and R₂ in series, the pair in parallel with R₃.", "电源 U 连接串联的 R₁、R₂，它们再与 R₃ 并联。");

const comboResistance: KnowledgePointDef = {
  id: "resistance-of-a-combination",
  title: t("The resistance of a combination", "混联电路的总电阻"),
  explanation: t(
    `A circuit mixing series and parallel is simplified step by step. Find each group that is purely in series or purely in parallel, replace it by its single equivalent, and repeat. For $R_1$ in series with $R_2 \\parallel R_3$:

$$R = R_1 + \\frac{R_2 R_3}{R_2 + R_3}.$$

With $2\\ \\Omega$, $6\\ \\Omega$ and $3\\ \\Omega$ that is $2 + 2 = 4\\ \\Omega$.

> **Watch out.** Two resistors are in parallel only if **both** their ends join directly; check the junctions before combining.`,
    `既有串联又有并联的电路要逐步化简。找出纯串联或纯并联的一组，用一个等效电阻代替，反复进行。$R_1$ 与 $R_2 \\parallel R_3$ 串联时：

$$R = R_1 + \\frac{R_2 R_3}{R_2 + R_3}.$$

$2\\ \\Omega$、$6\\ \\Omega$、$3\\ \\Omega$ 时，$R = 2 + 2 = 4\\ \\Omega$。

> **注意。** 只有两个电阻的**两端**都直接相连时才是并联；合并之前先看清连接点。`,
  ),
  generate(rng) {
    const c = rng.cycle(comboSets);
    const v = comboValues(c);
    const pair = c.first ? par(v.R2, v.R3) : v.R1.add(v.R2);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, $R_2 = ${qty(v.R2, "Ω")}$ and $R_3 = ${qty(v.R3, "Ω")}$. What is the total resistance connected to the supply?`,
          `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，$R_3 = ${qty(v.R3, "Ω")}$。接在电源上的总电阻是多少？`,
        ),
        answer: v.R,
        unit: "Ω",
        mistakes: [
          {
            value: v.R1.add(v.R2).add(v.R3),
            why: t("Not all three are in series: look at where the wires join.", "三个电阻并不都是串联：看清导线的连接点。"),
          },
          {
            value: c.first ? par(v.R1.add(v.R2), v.R3) : v.R1.add(par(v.R2, v.R3)),
            why: t("Check which pair is in parallel from the junctions in the figure.", "从图中的连接点判断哪两个电阻并联。"),
          },
        ],
        solution: c.first
          ? t(
              `$R_2$ and $R_3$ join at both ends, so they are in parallel: $\\frac{${show(v.R2)} \\times ${show(v.R3)}}{${show(v.R2)} + ${show(v.R3)}} = ${show(pair)}\\ \\Omega$. That pair is in series with $R_1$:

$$R = ${show(v.R1)} + ${show(pair)} = ${qty(v.R, "Ω")}.$$

**Check.** The total is more than $R_1$ alone and less than $R_1 + R_2$, as a series resistor plus a parallel pair must be. ✓`,
              `$R_2$ 和 $R_3$ 两端分别相连，是并联：$\\frac{${show(v.R2)} \\times ${show(v.R3)}}{${show(v.R2)} + ${show(v.R3)}} = ${show(pair)}\\ \\Omega$。这一组再与 $R_1$ 串联：

$$R = ${show(v.R1)} + ${show(pair)} = ${qty(v.R, "Ω")}.$$

**检验。** 总电阻大于 $R_1$，小于 $R_1 + R_2$，符合一个串联电阻加一组并联电阻的情形。✓`,
            )
          : t(
              `$R_1$ and $R_2$ lie one after the other on the top path, so they are in series: $${show(v.R1)} + ${show(v.R2)} = ${show(pair)}\\ \\Omega$. That path is in parallel with $R_3$:

$$R = \\frac{${show(pair)} \\times ${show(v.R3)}}{${show(pair)} + ${show(v.R3)}} = ${qty(v.R, "Ω")}.$$

**Check.** The total is less than either path, $${show(pair)}\\ \\Omega$ or $${show(v.R3)}\\ \\Omega$, as it must be in parallel. ✓`,
              `$R_1$ 和 $R_2$ 在上面的路径上前后相连，是串联：$${show(v.R1)} + ${show(v.R2)} = ${show(pair)}\\ \\Omega$。这条路径再与 $R_3$ 并联：

$$R = \\frac{${show(pair)} \\times ${show(v.R3)}}{${show(pair)} + ${show(v.R3)}} = ${qty(v.R, "Ω")}.$$

**检验。** 总电阻小于任何一条路径的电阻（$${show(pair)}\\ \\Omega$ 和 $${show(v.R3)}\\ \\Omega$），并联正应如此。✓`,
            ),
      }),
      figure: { svg: comboFigure(c.first), alt: comboAlt(c.first) },
    };
  },
};

const comboCurrent: KnowledgePointDef = {
  id: "current-in-a-combination",
  title: t("Currents in a combination", "混联电路中的电流"),
  explanation: t(
    `To find the currents in a combination, first find the total resistance and the main current $I = \\frac{U}{R}$. Then work inwards: the voltage across a parallel group is the main current times its equivalent resistance, and each branch carries that voltage divided by its own resistance.

> **Watch out.** A branch's current comes from the voltage across **that branch**, not from the supply voltage, unless the branch is connected straight across the supply.`,
    `求混联电路中的电流，先求总电阻和干路电流 $I = \\frac{U}{R}$。再由外向内分析：并联部分两端的电压等于干路电流乘以它的等效电阻，每条支路的电流等于这个电压除以支路电阻。

> **注意。** 支路电流要用**该支路**两端的电压来求；除非支路直接接在电源两端，否则不能用电源电压。`,
  ),
  generate(rng) {
    const c = rng.cycle(comboSets);
    const v = comboValues(c);
    const which = c.first ? rng.pick(["3", "2"] as const) : rng.pick(["1", "3"] as const);
    const ans = which === "1" ? v.I1 : which === "2" ? v.I2 : v.I3;
    const Rw = which === "1" ? v.R1 : which === "2" ? v.R2 : v.R3;
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, $R_2 = ${qty(v.R2, "Ω")}$, $R_3 = ${qty(v.R3, "Ω")}$ and the supply voltage is $U = ${qty(v.U, "V")}$. What current flows through $R_${which}$?`,
          `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，$R_3 = ${qty(v.R3, "Ω")}$，电源电压 $U = ${qty(v.U, "V")}$。通过 $R_${which}$ 的电流是多少？`,
        ),
        answer: ans,
        unit: "A",
        mistakes: [
          {
            value: v.U.div(Rw),
            why: t(`$R_${which}$ does not have the whole supply voltage across it.`, `$R_${which}$ 两端并不是全部电源电压。`),
          },
          {
            value: v.I,
            why: t("That is the main current; it divides between the parallel branches.", "那是干路电流；它在并联支路间分配。"),
          },
        ],
        solution: c.first
          ? t(
              `The total resistance is $${show(v.R1)} + ${show(par(v.R2, v.R3))} = ${show(v.R)}\\ \\Omega$, so the main current is $\\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$. Across the parallel pair the voltage is $${show(v.I)} \\times ${show(par(v.R2, v.R3))} = ${show(v.U2)}\\ \\mathrm{V}$, so

$$I_${which} = \\frac{${show(v.U2)}}{${show(Rw)}} = ${qty(ans, "A")}.$$

**Check.** The branch currents $${show(v.I2)}\\ \\mathrm{A}$ and $${show(v.I3)}\\ \\mathrm{A}$ add up to the main current $${show(v.I)}\\ \\mathrm{A}$. ✓`,
              `总电阻 $${show(v.R1)} + ${show(par(v.R2, v.R3))} = ${show(v.R)}\\ \\Omega$，干路电流 $\\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$。并联部分两端电压为 $${show(v.I)} \\times ${show(par(v.R2, v.R3))} = ${show(v.U2)}\\ \\mathrm{V}$，所以

$$I_${which} = \\frac{${show(v.U2)}}{${show(Rw)}} = ${qty(ans, "A")}.$$

**检验。** 支路电流 $${show(v.I2)}\\ \\mathrm{A}$ 与 $${show(v.I3)}\\ \\mathrm{A}$ 之和等于干路电流 $${show(v.I)}\\ \\mathrm{A}$。✓`,
            )
          : t(
              `Both paths are connected straight across the supply, so each has $${show(v.U)}\\ \\mathrm{V}$. ${which === "3" ? `So` : `The path through $R_1$ and $R_2$ has $${show(v.R1.add(v.R2))}\\ \\Omega$, so`}

$$I_${which} = \\frac{${show(v.U)}}{${show(which === "3" ? v.R3 : v.R1.add(v.R2))}} = ${qty(ans, "A")}.$$

**Check.** The two path currents $${show(v.I1)}\\ \\mathrm{A}$ and $${show(v.I3)}\\ \\mathrm{A}$ add up to $\\frac{U}{R} = \\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$. ✓`,
              `两条路径都直接接在电源两端，各有 $${show(v.U)}\\ \\mathrm{V}$。${which === "3" ? "所以" : `$R_1$、$R_2$ 所在路径的电阻为 $${show(v.R1.add(v.R2))}\\ \\Omega$，所以`}

$$I_${which} = \\frac{${show(v.U)}}{${show(which === "3" ? v.R3 : v.R1.add(v.R2))}} = ${qty(ans, "A")}.$$

**检验。** 两条路径的电流 $${show(v.I1)}\\ \\mathrm{A}$ 与 $${show(v.I3)}\\ \\mathrm{A}$ 之和等于 $\\frac{U}{R} = \\frac{${show(v.U)}}{${show(v.R)}} = ${show(v.I)}\\ \\mathrm{A}$。✓`,
            ),
      }),
      figure: { svg: comboFigure(c.first), alt: comboAlt(c.first) },
    };
  },
};

const comboVoltage: KnowledgePointDef = {
  id: "voltage-in-a-combination",
  title: t("Voltages in a combination", "混联电路中的电压"),
  explanation: t(
    `Around any path from one terminal of the supply to the other, the voltages across the parts in series add up to the supply voltage. Parts in parallel share the same voltage. So for $R_1$ in series with a parallel pair of equivalent resistance $R_p$,

$$U_1 = \\frac{R_1}{R_1 + R_p}\\,U, \\qquad U_p = \\frac{R_p}{R_1 + R_p}\\,U,$$

the series rule for sharing a voltage, with the pair counted as one resistor.

> **Watch out.** Use the pair's **equivalent** resistance when sharing the voltage, not either resistor alone.`,
    `沿电源一端到另一端的任何一条路径，串联各部分的电压之和等于电源电压；并联各部分电压相等。所以 $R_1$ 与等效电阻为 $R_p$ 的并联部分串联时，

$$U_1 = \\frac{R_1}{R_1 + R_p}\\,U, \\qquad U_p = \\frac{R_p}{R_1 + R_p}\\,U,$$

即把并联部分当作一个电阻，按串联分压计算。

> **注意。** 分压时要用并联部分的**等效**电阻，而不是其中某一个电阻。`,
  ),
  generate(rng) {
    const c = rng.cycle(comboSets);
    const v = comboValues(c);
    const which = c.first ? rng.pick(["1", "2"] as const) : rng.pick(["1", "2"] as const);
    const ans = which === "1" ? v.U1 : v.U2;
    const Rp = par(v.R2, v.R3);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit, $R_1 = ${qty(v.R1, "Ω")}$, $R_2 = ${qty(v.R2, "Ω")}$, $R_3 = ${qty(v.R3, "Ω")}$ and the supply voltage is $U = ${qty(v.U, "V")}$. What is the voltage across $R_${which}$?`,
          `如图，$R_1 = ${qty(v.R1, "Ω")}$，$R_2 = ${qty(v.R2, "Ω")}$，$R_3 = ${qty(v.R3, "Ω")}$，电源电压 $U = ${qty(v.U, "V")}$。$R_${which}$ 两端的电压是多少？`,
        ),
        answer: ans,
        unit: "V",
        mistakes: c.first
          ? [
              {
                value: v.U.mul(v.R1).div(v.R1.add(v.R2)),
                why: t(
                  "Share the voltage with the pair's equivalent resistance, not with $R_2$ alone.",
                  "分压时要用并联部分的等效电阻，而不是 $R_2$。",
                ),
              },
              { value: which === "1" ? v.U2 : v.U1, why: t(`That is the voltage across the other part.`, `那是另一部分两端的电压。`) },
            ]
          : [
              {
                value: v.U,
                why: t(
                  `$R_${which}$ shares its path's voltage with the other series resistor.`,
                  `$R_${which}$ 与同一路径上的另一个电阻分担电压。`,
                ),
              },
              {
                value: which === "1" ? v.U2 : v.U1,
                why: t("That is the voltage across the other resistor of the path.", "那是同一路径上另一个电阻两端的电压。"),
              },
            ],
        solution: c.first
          ? t(
              `$R_2$ and $R_3$ in parallel make $R_p = ${show(Rp)}\\ \\Omega$, in series with $R_1 = ${show(v.R1)}\\ \\Omega$. They share the supply voltage in proportion:

$$U_${which === "1" ? "1" : "2"} = \\frac{${show(which === "1" ? v.R1 : Rp)}}{${show(v.R1)} + ${show(Rp)}} \\times ${show(v.U)} = ${qty(ans, "V")}.$$

**Check.** $U_1 + U_2 = ${show(v.U1)} + ${show(v.U2)} = ${show(v.U)}\\ \\mathrm{V}$, the supply voltage. ✓`,
              `$R_2$、$R_3$ 并联的等效电阻 $R_p = ${show(Rp)}\\ \\Omega$，与 $R_1 = ${show(v.R1)}\\ \\Omega$ 串联，按电阻之比分担电源电压：

$$U_${which === "1" ? "1" : "2"} = \\frac{${show(which === "1" ? v.R1 : Rp)}}{${show(v.R1)} + ${show(Rp)}} \\times ${show(v.U)} = ${qty(ans, "V")}.$$

**检验。** $U_1 + U_2 = ${show(v.U1)} + ${show(v.U2)} = ${show(v.U)}\\ \\mathrm{V}$，等于电源电压。✓`,
            )
          : t(
              `The path through $R_1$ and $R_2$ is straight across the supply, so it has the whole $${show(v.U)}\\ \\mathrm{V}$, shared between its two resistors in proportion:

$$U_${which} = \\frac{${show(which === "1" ? v.R1 : v.R2)}}{${show(v.R1)} + ${show(v.R2)}} \\times ${show(v.U)} = ${qty(ans, "V")}.$$

**Check.** $U_1 + U_2 = ${show(v.U1)} + ${show(v.U2)} = ${show(v.U)}\\ \\mathrm{V}$; $R_3$ plays no part in it. ✓`,
              `$R_1$、$R_2$ 所在路径直接接在电源两端，两端电压为 $${show(v.U)}\\ \\mathrm{V}$，由两个电阻按比例分担：

$$U_${which} = \\frac{${show(which === "1" ? v.R1 : v.R2)}}{${show(v.R1)} + ${show(v.R2)}} \\times ${show(v.U)} = ${qty(ans, "V")}.$$

**检验。** $U_1 + U_2 = ${show(v.U1)} + ${show(v.U2)} = ${show(v.U)}\\ \\mathrm{V}$；$R_3$ 不影响这一结果。✓`,
            ),
      }),
      figure: { svg: comboFigure(c.first), alt: comboAlt(c.first) },
    };
  },
};

/** combinationsOfResistors teaches circuits that mix series and parallel. */
export const combinationsOfResistors: TopicDef = {
  id: "combinations-of-resistors",
  title: t("Combinations of Resistors", "混联电路"),
  summary: t(
    "Simplify a circuit that mixes series and parallel, and find the currents and voltages in each of its parts.",
    "化简既有串联又有并联的电路，并求各部分的电流和电压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["series-circuits", "parallel-circuits"],
  encompasses: [
    { topic: "series-circuits", weight: 0.3 },
    { topic: "parallel-circuits", weight: 0.3 },
  ],
  intro: t(
    `Real circuits are rarely all series or all parallel. A car's headlamps are in parallel with each other, but in series with a fuse and a switch.

The trick is to look for the simple pieces: a group purely in series or purely in parallel can be swapped for a single resistor. Step by step the whole circuit shrinks to one resistance, and then you work back out to each part.

In this lesson we take combinations apart.`,
    `实际电路很少全是串联或全是并联。汽车的两个前灯互相并联，却又与保险丝和开关串联。

窍门是找出简单的部分：纯串联或纯并联的一组可以用一个电阻代替。一步步把整个电路化简为一个电阻，再反过来求出各部分。

这节课学习分析混联电路。`,
  ),
  knowledgePoints: [comboResistance, comboCurrent, comboVoltage],
};

// ---------------------------------------------------------------- electrical power

/** powerSets are the givens of a power problem: the voltage and current, the current and resistance, or the voltage and resistance. */
const powerSets = [
  { by: "UI", a: "220", b: "0.5" },
  { by: "IR", a: "2", b: "5" },
  { by: "UR", a: "12", b: "6" },
  { by: "UI", a: "12", b: "2" },
  { by: "IR", a: "0.5", b: "20" },
  { by: "UR", a: "220", b: "484" },
  { by: "UI", a: "6", b: "0.3" },
  { by: "IR", a: "3", b: "4" },
  { by: "UR", a: "6", b: "12" },
  { by: "UI", a: "3", b: "0.2" },
  { by: "IR", a: "0.2", b: "100" },
  { by: "UR", a: "9", b: "3" },
] as const;

const powerFormulas: KnowledgePointDef = {
  id: "electrical-power-formulas",
  title: t("Electrical power", "电功率"),
  explanation: t(
    `A current $I$ driven through a voltage $U$ transfers energy at the rate

$$P = UI,$$

in watts. For a resistor, $U = IR$ turns this into

$$P = I^{2}R = \\frac{U^{2}}{R}.$$

Pick the form that uses what you know: $2\\ \\mathrm{A}$ in $5\\ \\Omega$ gives $P = 2^{2} \\times 5 = 20\\ \\mathrm{W}$, and $12\\ \\mathrm{V}$ across $6\\ \\Omega$ gives $\\frac{12^{2}}{6} = 24\\ \\mathrm{W}$.

> **Watch out.** In $I^{2}R$ and $\\frac{U^{2}}{R}$ the current or voltage is **squared**.`,
    `电流 $I$ 在电压 $U$ 下做功的快慢是

$$P = UI,$$

单位是瓦特。对电阻，由 $U = IR$ 得

$$P = I^{2}R = \\frac{U^{2}}{R}.$$

用已知量选择合适的公式：$2\\ \\mathrm{A}$ 的电流通过 $5\\ \\Omega$，$P = 2^{2} \\times 5 = 20\\ \\mathrm{W}$；$12\\ \\mathrm{V}$ 加在 $6\\ \\Omega$ 上，$P = \\frac{12^{2}}{6} = 24\\ \\mathrm{W}$。

> **注意。** $I^{2}R$ 和 $\\frac{U^{2}}{R}$ 中电流、电压要**平方**。`,
  ),
  generate(rng) {
    const s = rng.cycle(powerSets);
    const a = p(s.a);
    const b = p(s.b);
    if (s.by === "UI") {
      const P = a.mul(b);
      return quantityProblem({
        prompt: t(
          `A device takes a current of $${qty(b, "A")}$ from a $${qty(a, "V")}$ supply. What power does it use?`,
          `一个用电器接在 $${qty(a, "V")}$ 的电源上，电流为 $${qty(b, "A")}$。它的电功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [{ value: a.div(b), why: t("Power is voltage times current: $P = UI$.", "电功率等于电压乘以电流：$P = UI$。") }],
        solution: t(
          `The power is the voltage times the current:

$$P = UI = ${show(a)} \\times ${show(b)} = ${qty(P, "W")}.$$

**Check.** Each coulomb transfers $${show(a)}\\ \\mathrm{J}$, and $${show(b)}$ coulombs pass each second: $${show(P)}\\ \\mathrm{J}$ each second. ✓`,
          `电功率等于电压乘以电流：

$$P = UI = ${show(a)} \\times ${show(b)} = ${qty(P, "W")}.$$

**检验。** 每库仑电荷转化 $${show(a)}\\ \\mathrm{J}$ 的能量，每秒通过 $${show(b)}$ 库仑：每秒 $${show(P)}\\ \\mathrm{J}$。✓`,
        ),
      });
    }
    if (s.by === "IR") {
      const P = a.mul(a).mul(b);
      return quantityProblem({
        prompt: t(
          `A current of $${qty(a, "A")}$ flows through a $${qty(b, "Ω")}$ resistor. At what rate does it transfer energy?`,
          `$${qty(a, "A")}$ 的电流通过 $${qty(b, "Ω")}$ 的电阻。电阻的电功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [{ value: a.mul(b), why: t("Square the current: $P = I^{2}R$.", "电流要平方：$P = I^{2}R$。") }],
        solution: t(
          `With the current and resistance known, use $P = I^{2}R$:

$$P = ${paren(a)}^{2} \\times ${show(b)} = ${qty(P, "W")}.$$

**Check.** The voltage is $IR = ${show(a.mul(b))}\\ \\mathrm{V}$, and $UI = ${show(a.mul(b))} \\times ${show(a)} = ${show(P)}\\ \\mathrm{W}$. ✓`,
          `已知电流和电阻，用 $P = I^{2}R$：

$$P = ${paren(a)}^{2} \\times ${show(b)} = ${qty(P, "W")}.$$

**检验。** 电压 $IR = ${show(a.mul(b))}\\ \\mathrm{V}$，$UI = ${show(a.mul(b))} \\times ${show(a)} = ${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      });
    }
    const P = a.mul(a).div(b);
    return quantityProblem({
      prompt: t(
        `A voltage of $${qty(a, "V")}$ is applied across a $${qty(b, "Ω")}$ resistor. What power does it use?`,
        `$${qty(a, "V")}$ 的电压加在 $${qty(b, "Ω")}$ 的电阻上。它的电功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        { value: a.div(b), why: t("That is the current; power is $\\frac{U^{2}}{R}$.", "那是电流；电功率是 $\\frac{U^{2}}{R}$。") },
        { value: a.mul(a).mul(b), why: t("Divide by the resistance: $P = \\frac{U^{2}}{R}$.", "要除以电阻：$P = \\frac{U^{2}}{R}$。") },
      ],
      solution: t(
        `With the voltage and resistance known, use $P = \\frac{U^{2}}{R}$:

$$P = \\frac{${show(a)}^{2}}{${show(b)}} = ${qty(P, "W")}.$$

**Check.** The current is $\\frac{U}{R} = ${show(a.div(b))}\\ \\mathrm{A}$, and $UI = ${show(a)} \\times ${show(a.div(b))} = ${show(P)}\\ \\mathrm{W}$. ✓`,
        `已知电压和电阻，用 $P = \\frac{U^{2}}{R}$：

$$P = \\frac{${show(a)}^{2}}{${show(b)}} = ${qty(P, "W")}.$$

**检验。** 电流 $\\frac{U}{R} = ${show(a.div(b))}\\ \\mathrm{A}$，$UI = ${show(a)} \\times ${show(a.div(b))} = ${show(P)}\\ \\mathrm{W}$。✓`,
      ),
    });
  },
};

/** appliances are household appliances with a power in watts. */
const appliances = [
  { en: "a 1500 W kettle", zh: "1500 W 的电水壶", w: 1500 },
  { en: "a 100 W television", zh: "100 W 的电视机", w: 100 },
  { en: "a 2000 W heater", zh: "2000 W 的电暖器", w: 2000 },
  { en: "a 40 W lamp", zh: "40 W 的电灯", w: 40 },
  { en: "a 1200 W air conditioner", zh: "1200 W 的空调", w: 1200 },
  { en: "a 250 W computer", zh: "250 W 的电脑", w: 250 },
] as const;

const kilowattHours: KnowledgePointDef = {
  id: "kilowatt-hours",
  title: t("Electrical energy and the kilowatt-hour", "电功与千瓦时"),
  explanation: t(
    `The energy a device uses is its power times the time it runs, $W = Pt = UIt$. In joules, with $P$ in watts and $t$ in seconds, the numbers get large, so electricity is sold by the **kilowatt-hour**, the energy used by $1\\ \\mathrm{kW}$ in $1\\ \\mathrm{h}$:

$$1\\ \\mathrm{kWh} = 1000\\ \\mathrm{W} \\times 3600\\ \\mathrm{s} = 3.6 \\times 10^{6}\\ \\mathrm{J}.$$

A $1500\\ \\mathrm{W}$ kettle used for $2\\ \\mathrm{h}$ uses $1.5 \\times 2 = 3\\ \\mathrm{kWh}$.

> **Watch out.** For kilowatt-hours, put the power in **kilowatts** and the time in **hours**.`,
    `用电器消耗的电能等于功率乘以通电时间，$W = Pt = UIt$。用焦耳表示时（$P$ 用瓦，$t$ 用秒）数值很大，所以电能以**千瓦时**计价，即 $1\\ \\mathrm{kW}$ 的用电器工作 $1\\ \\mathrm{h}$ 消耗的电能：

$$1\\ \\mathrm{kWh} = 1000\\ \\mathrm{W} \\times 3600\\ \\mathrm{s} = 3.6 \\times 10^{6}\\ \\mathrm{J}.$$

$1500\\ \\mathrm{W}$ 的电水壶工作 $2\\ \\mathrm{h}$，消耗 $1.5 \\times 2 = 3\\ \\mathrm{kWh}$。

> **注意。** 求千瓦时，功率用**千瓦**，时间用**小时**。`,
  ),
  generate(rng) {
    const a = rng.cycle(appliances);
    const ask = rng.pick(["kWh", "kWh", "J"] as const);
    const kw = Q.of(a.w).div(Q.of(1000));
    if (ask === "J") {
      const mins = rng.pick([5, 10, 30, 2]);
      const W = Q.of(a.w).mul(Q.of(mins * 60));
      return quantityProblem({
        prompt: t(
          `How much electrical energy, in joules, does ${a.en} use in $${mins}\\ \\mathrm{min}$?`,
          `${a.zh}工作 $${mins}\\ \\mathrm{min}$ 消耗多少焦耳的电能？`,
        ),
        answer: W,
        unit: "J",
        strict: true,
        mistakes: [{ value: Q.of(a.w).mul(Q.of(mins)), why: t("Put the time in seconds.", "时间要用秒。") }],
        solution: t(
          `The time is $${mins} \\times 60 = ${mins * 60}\\ \\mathrm{s}$, so

$$W = Pt = ${a.w} \\times ${mins * 60} = ${qty(W, "J")}.$$

**Check.** In kilowatt-hours that is $${show(kw)} \\times \\frac{${mins}}{60} = ${show(W.div(Q.of(3_600_000)))}\\ \\mathrm{kWh}$, and $${show(W.div(Q.of(3_600_000)))} \\times 3.6 \\times 10^{6} = ${show(W)}\\ \\mathrm{J}$. ✓`,
          `时间为 $${mins} \\times 60 = ${mins * 60}\\ \\mathrm{s}$，所以

$$W = Pt = ${a.w} \\times ${mins * 60} = ${qty(W, "J")}.$$

**检验。** 用千瓦时表示为 $${show(kw)} \\times \\frac{${mins}}{60} = ${show(W.div(Q.of(3_600_000)))}\\ \\mathrm{kWh}$，$${show(W.div(Q.of(3_600_000)))} \\times 3.6 \\times 10^{6} = ${show(W)}\\ \\mathrm{J}$。✓`,
        ),
      });
    }
    const hours = p(rng.pick(["2", "0.5", "3", "1.5", "4"]));
    const days = rng.pick([1, 30, 7]);
    const W = kw.mul(hours).mul(Q.of(days));
    return quantityProblem({
      prompt:
        days === 1
          ? t(
              `How many kilowatt-hours does ${a.en} use in $${show(hours)}\\ \\mathrm{h}$?`,
              `${a.zh}工作 $${show(hours)}\\ \\mathrm{h}$ 消耗多少千瓦时的电能？`,
            )
          : t(
              `${cap(a.en)} runs for $${show(hours)}\\ \\mathrm{h}$ a day. How many kilowatt-hours does it use in ${days} days?`,
              `${a.zh}每天工作 $${show(hours)}\\ \\mathrm{h}$。${days} 天消耗多少千瓦时的电能？`,
            ),
      answer: W,
      unit: "kWh",
      strict: true,
      mistakes: [{ value: W.mul(Q.of(1000)), why: t("Put the power in kilowatts.", "功率要用千瓦。") }],
      solution: t(
        `In kilowatts the power is $${show(kw)}\\ \\mathrm{kW}$, and it runs for $${days === 1 ? show(hours) : `${show(hours)} \\times ${days} = ${show(hours.mul(Q.of(days)))}`}\\ \\mathrm{h}$, so

$$W = Pt = ${show(kw)} \\times ${show(hours.mul(Q.of(days)))} = ${qty(W, "kWh")}.$$

**Check.** That is $${show(W)} \\times 3.6 \\times 10^{6} = ${show(W.mul(Q.of(3_600_000)))}\\ \\mathrm{J}$, the same as $${a.w}\\ \\mathrm{W} \\times ${show(hours.mul(Q.of(days * 3600)))}\\ \\mathrm{s}$. ✓`,
        `功率为 $${show(kw)}\\ \\mathrm{kW}$，工作时间 $${days === 1 ? show(hours) : `${show(hours)} \\times ${days} = ${show(hours.mul(Q.of(days)))}`}\\ \\mathrm{h}$，所以

$$W = Pt = ${show(kw)} \\times ${show(hours.mul(Q.of(days)))} = ${qty(W, "kWh")}.$$

**检验。** 即 $${show(W)} \\times 3.6 \\times 10^{6} = ${show(W.mul(Q.of(3_600_000)))}\\ \\mathrm{J}$，与 $${a.w}\\ \\mathrm{W} \\times ${show(hours.mul(Q.of(days * 3600)))}\\ \\mathrm{s}$ 相同。✓`,
      ),
    });
  },
};

/** ratings are a device's rated voltage and power and the voltage it is actually given. */
const ratings = [
  ["220", "100", "110"],
  ["220", "40", "110"],
  ["12", "6", "6"],
  ["6", "3", "3"],
  ["36", "18", "24"],
  ["12", "24", "9"],
  ["220", "800", "110"],
  ["220", "1000", "200"],
  ["6", "1.8", "3"],
  ["110", "55", "55"],
] as const;

const ratedPower: KnowledgePointDef = {
  id: "rated-and-actual-power",
  title: t("Rated power and actual power", "额定功率与实际功率"),
  explanation: t(
    `A lamp marked "$220\\ \\mathrm{V}$ $100\\ \\mathrm{W}$" uses $100\\ \\mathrm{W}$ only at its **rated voltage** of $220\\ \\mathrm{V}$. Its resistance, taken as fixed, follows from the rating:

$$R = \\frac{U_{\\text{rated}}^{2}}{P_{\\text{rated}}} = \\frac{220^{2}}{100} = 484\\ \\Omega.$$

At another voltage the **actual power** is $P = \\frac{U^{2}}{R}$, so it goes as the square of the voltage: at half the voltage, a quarter of the power.

> **Watch out.** The power does not fall in proportion to the voltage: halving $U$ also halves $I$, so $P$ falls to a **quarter**.`,
    `标有“$220\\ \\mathrm{V}$ $100\\ \\mathrm{W}$”的灯泡，只有在**额定电压** $220\\ \\mathrm{V}$ 下功率才是 $100\\ \\mathrm{W}$。认为电阻不变，由铭牌得

$$R = \\frac{U_{\\text{额}}^{2}}{P_{\\text{额}}} = \\frac{220^{2}}{100} = 484\\ \\Omega.$$

在其他电压下，**实际功率** $P = \\frac{U^{2}}{R}$，与电压的平方成正比：电压减半，功率变为四分之一。

> **注意。** 功率并不与电压成正比：$U$ 减半时 $I$ 也减半，$P$ 变为**四分之一**。`,
  ),
  generate(rng) {
    const [u0, p0, u1] = rng.cycle(ratings);
    const U0 = p(u0);
    const P0 = p(p0);
    const U1 = p(u1);
    const R = U0.mul(U0).div(P0);
    const P1 = U1.mul(U1).div(R);
    const askR = rng.pick([false, false, true]);
    const label = t(
      `"$${show(U0)}\\ \\mathrm{V}$ $${show(P0)}\\ \\mathrm{W}$"`,
      `“$${show(U0)}\\ \\mathrm{V}$ $${show(P0)}\\ \\mathrm{W}$”`,
    );
    if (askR)
      return quantityProblem({
        prompt: t(
          `A lamp is marked ${label.en}. What is its resistance when it works normally?`,
          `一盏灯标有${label["zh-CN"]}。它正常工作时的电阻是多少？`,
        ),
        answer: R,
        unit: "Ω",
        mistakes: [
          { value: U0.div(P0), why: t("Square the voltage: $R = \\frac{U^{2}}{P}$.", "电压要平方：$R = \\frac{U^{2}}{P}$。") },
          {
            value: P0.div(U0),
            why: t("That is the rated current; the resistance is $\\frac{U^{2}}{P}$.", "那是额定电流；电阻是 $\\frac{U^{2}}{P}$。"),
          },
        ],
        solution: t(
          `At its rating, $P = \\frac{U^{2}}{R}$, so

$$R = \\frac{U^{2}}{P} = \\frac{${show(U0)}^{2}}{${show(P0)}} ${approx(R)} ${qty(R, "Ω")}.$$

**Check.** The rated current is $\\frac{P}{U} = ${show(P0.div(U0))}\\ \\mathrm{A}$, and $\\frac{U}{I} = \\frac{${show(U0)}}{${show(P0.div(U0))}} ${approx(R)} ${show(R)}\\ \\Omega$. ✓`,
          `额定状态下 $P = \\frac{U^{2}}{R}$，所以

$$R = \\frac{U^{2}}{P} = \\frac{${show(U0)}^{2}}{${show(P0)}} ${approx(R)} ${qty(R, "Ω")}.$$

**检验。** 额定电流 $\\frac{P}{U} = ${show(P0.div(U0))}\\ \\mathrm{A}$，$\\frac{U}{I} = \\frac{${show(U0)}}{${show(P0.div(U0))}} ${approx(R)} ${show(R)}\\ \\Omega$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A lamp is marked ${label.en}. Taking its resistance as fixed, what power does it use when connected to $${qty(U1, "V")}$?`,
        `一盏灯标有${label["zh-CN"]}。认为电阻不变，把它接在 $${qty(U1, "V")}$ 的电压上，实际功率是多少？`,
      ),
      answer: P1,
      unit: "W",
      mistakes: [
        {
          value: P0.mul(U1).div(U0),
          why: t("The power goes as the square of the voltage, not in proportion to it.", "功率与电压的平方成正比，而不是与电压成正比。"),
        },
        { value: P0, why: t("The lamp uses its rated power only at its rated voltage.", "灯只有在额定电压下才达到额定功率。") },
      ],
      solution: t(
        `From the rating, $R = \\frac{${show(U0)}^{2}}{${show(P0)}} ${approx(R)} ${show(R)}\\ \\Omega$. At $${show(U1)}\\ \\mathrm{V}$,

$$P = \\frac{U^{2}}{R} = ${show(P0)} \\times \\left(\\frac{${show(U1)}}{${show(U0)}}\\right)^{2} ${approx(P1)} ${qty(P1, "W")}.$$

**Check.** The voltage is less than rated, so the power is less than $${show(P0)}\\ \\mathrm{W}$, by the square of the ratio $\\frac{${show(U1)}}{${show(U0)}}$. ✓`,
        `由铭牌，$R = \\frac{${show(U0)}^{2}}{${show(P0)}} ${approx(R)} ${show(R)}\\ \\Omega$。在 $${show(U1)}\\ \\mathrm{V}$ 下，

$$P = \\frac{U^{2}}{R} = ${show(P0)} \\times \\left(\\frac{${show(U1)}}{${show(U0)}}\\right)^{2} ${approx(P1)} ${qty(P1, "W")}.$$

**检验。** 电压低于额定电压，功率小于 $${show(P0)}\\ \\mathrm{W}$，按比值 $\\frac{${show(U1)}}{${show(U0)}}$ 的平方减小。✓`,
      ),
    });
  },
};

/** electricalPower teaches electrical power and energy. */
export const electricalPower: TopicDef = {
  id: "electrical-power",
  title: t("Electrical Power and Energy", "电功与电功率"),
  summary: t(
    "Use P = UI = I²R = U²/R, measure energy in joules and kilowatt-hours, and find a device's actual power from its rating.",
    "运用 P = UI = I²R = U²/R，用焦耳和千瓦时计算电能，并由铭牌求用电器的实际功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-and-ohms-law"],
  encompasses: [],
  intro: t(
    `Every appliance in a home carries a label: a kettle says $1500\\ \\mathrm{W}$, a phone charger $20\\ \\mathrm{W}$. That number is its **power**, the rate at which it turns electrical energy into heat, light or motion.

The electricity bill counts the energy in kilowatt-hours, so a kettle boiling for twenty minutes costs about as much as a lamp left on all day.

In this lesson we calculate electrical power and energy.`,
    `家里每个用电器都有铭牌：电水壶标着 $1500\\ \\mathrm{W}$，手机充电器标着 $20\\ \\mathrm{W}$。这个数就是它的**电功率**，表示它把电能转化为内能、光能或机械能的快慢。

电费按千瓦时计算电能，所以电水壶烧二十分钟水的花费，和一盏灯亮一整天差不多。

这节课计算电功和电功率。`,
  ),
  knowledgePoints: [powerFormulas, kilowattHours, ratedPower],
};

// ---------------------------------------------------------------- the heating effect and motors

/** heatSets are a current, a resistance and a time written with its unit and in seconds. */
const heatSets = [
  ["2", 10, "1", "min", 60],
  ["0.5", 40, "5", "min", 300],
  ["3", 5, "10", "s", 10],
  ["1", 100, "2", "min", 120],
  ["0.2", 50, "1", "h", 3600],
  ["4", 2, "30", "s", 30],
  ["1.5", 20, "1", "min", 60],
  ["0.3", 200, "10", "min", 600],
  ["5", 44, "1", "min", 60],
  ["2", 3, "20", "s", 20],
] as const;

const jouleHeating: KnowledgePointDef = {
  id: "joule-heating",
  title: t("Joule's law of heating", "焦耳定律"),
  explanation: t(
    `A current heats the conductor it flows through. **Joule's law** gives the heat:

$$Q = I^{2}Rt.$$

$2\\ \\mathrm{A}$ through $10\\ \\Omega$ for one minute gives $Q = 2^{2} \\times 10 \\times 60 = 2400\\ \\mathrm{J}$. In a **pure resistor**, such as a heater or a lamp's filament, all the electrical energy becomes heat, so there $Q = UIt = \\frac{U^{2}}{R}t$ as well.

> **Watch out.** Square the current, and put the time in seconds.`,
    `电流通过导体时导体会发热。**焦耳定律**给出产生的热量：

$$Q = I^{2}Rt.$$

$2\\ \\mathrm{A}$ 的电流通过 $10\\ \\Omega$ 的电阻 1 分钟，$Q = 2^{2} \\times 10 \\times 60 = 2400\\ \\mathrm{J}$。在电热器、灯丝等**纯电阻**中，电能全部转化为内能，所以还有 $Q = UIt = \\frac{U^{2}}{R}t$。

> **注意。** 电流要平方，时间要用秒。`,
  ),
  generate(rng) {
    const [iv, r, tv, tu, secs] = rng.cycle(heatSets);
    const I = p(iv);
    const R = Q.of(r);
    const s = Q.of(secs);
    const H = I.mul(I).mul(R).mul(s);
    return quantityProblem({
      prompt: t(
        `A current of $${qty(I, "A")}$ flows through a $${qty(R, "Ω")}$ resistor for $${show(p(tv))}\\ \\mathrm{${tu}}$. How much heat does it produce?`,
        `$${qty(I, "A")}$ 的电流通过 $${qty(R, "Ω")}$ 的电阻，时间 $${show(p(tv))}\\ \\mathrm{${tu}}$。产生的热量是多少？`,
      ),
      answer: H,
      unit: "J",
      mistakes: [
        { value: I.mul(R).mul(s), why: t("Square the current: $Q = I^{2}Rt$.", "电流要平方：$Q = I^{2}Rt$。") },
        ...(tu !== "s" ? [{ value: I.mul(I).mul(R).mul(p(tv)), why: t("Put the time in seconds.", "时间要用秒。") }] : []),
      ],
      solution: t(
        `The time is $${show(s)}\\ \\mathrm{s}$. By Joule's law,

$$Q = I^{2}Rt = ${paren(I)}^{2} \\times ${show(R)} \\times ${show(s)} = ${qty(H, "J")}.$$

**Check.** The power is $I^{2}R = ${show(I.mul(I).mul(R))}\\ \\mathrm{W}$, and over $${show(s)}\\ \\mathrm{s}$ that is $${show(H)}\\ \\mathrm{J}$. ✓`,
        `时间为 $${show(s)}\\ \\mathrm{s}$。由焦耳定律，

$$Q = I^{2}Rt = ${paren(I)}^{2} \\times ${show(R)} \\times ${show(s)} = ${qty(H, "J")}.$$

**检验。** 热功率 $I^{2}R = ${show(I.mul(I).mul(R))}\\ \\mathrm{W}$，$${show(s)}\\ \\mathrm{s}$ 内产生 $${show(H)}\\ \\mathrm{J}$。✓`,
      ),
    });
  },
};

/** motorSets are a motor's voltage, current and coil resistance while it turns. */
const motorSets = [
  ["220", "5", "2"],
  ["12", "2", "0.5"],
  ["6", "0.5", "2"],
  ["36", "2", "1"],
  ["110", "10", "1"],
  ["24", "3", "0.8"],
  ["220", "4", "2.5"],
  ["3", "0.3", "1"],
] as const;

const motorPower: KnowledgePointDef = {
  id: "power-of-a-motor",
  title: t("Input, heat and output of a motor", "电动机的输入功率、热功率和输出功率"),
  explanation: t(
    `A turning motor is **not** a pure resistor. Of the electrical power it takes in, $P_{\\text{in}} = UI$, only part becomes heat in its coil of resistance $r$; the rest does mechanical work:

$$P_{\\text{heat}} = I^{2}r, \\qquad P_{\\text{out}} = UI - I^{2}r.$$

A motor on $220\\ \\mathrm{V}$ taking $5\\ \\mathrm{A}$ with a $2\\ \\Omega$ coil takes in $1100\\ \\mathrm{W}$, wastes $50\\ \\mathrm{W}$ as heat and delivers $1050\\ \\mathrm{W}$.

> **Watch out.** For a turning motor $U \\ne Ir$: do not use $\\frac{U^{2}}{r}$ or $\\frac{U}{r}$, which treat it as a pure resistor.`,
    `转动的电动机**不是**纯电阻。它的输入功率 $P_{\\text{入}} = UI$ 中，只有一部分在电阻为 $r$ 的线圈中转化为内能，其余对外做机械功：

$$P_{\\text{热}} = I^{2}r, \\qquad P_{\\text{出}} = UI - I^{2}r.$$

接在 $220\\ \\mathrm{V}$ 上、电流 $5\\ \\mathrm{A}$、线圈电阻 $2\\ \\Omega$ 的电动机，输入 $1100\\ \\mathrm{W}$，发热 $50\\ \\mathrm{W}$，输出 $1050\\ \\mathrm{W}$。

> **注意。** 电动机转动时 $U \\ne Ir$：不能用 $\\frac{U^{2}}{r}$ 或 $\\frac{U}{r}$，那是把它当作纯电阻。`,
  ),
  generate(rng) {
    const [u, i, rr] = rng.cycle(motorSets);
    const U = p(u);
    const I = p(i);
    const r = p(rr);
    const heat = I.mul(I).mul(r);
    const out = U.mul(I).sub(heat);
    const askHeat = rng.pick([true, false]);
    return quantityProblem({
      prompt: t(
        `A motor with a coil of resistance $${qty(r, "Ω")}$ runs on $${qty(U, "V")}$ and takes a current of $${qty(I, "A")}$. ${askHeat ? "At what rate is heat produced in its coil?" : "What mechanical power does it deliver?"}`,
        `一台电动机线圈电阻为 $${qty(r, "Ω")}$，接在 $${qty(U, "V")}$ 的电压上正常转动，电流为 $${qty(I, "A")}$。${askHeat ? "线圈的发热功率是多少？" : "它输出的机械功率是多少？"}`,
      ),
      answer: askHeat ? heat : out,
      unit: "W",
      mistakes: askHeat
        ? [
            {
              value: U.mul(I),
              why: t("That is the input power; only $I^{2}r$ of it becomes heat.", "那是输入功率；其中只有 $I^{2}r$ 转化为内能。"),
            },
            {
              value: U.mul(U).div(r),
              why: t(
                "A turning motor is not a pure resistor: $U \\ne Ir$, so use $I^{2}r$.",
                "转动的电动机不是纯电阻：$U \\ne Ir$，要用 $I^{2}r$。",
              ),
            },
          ]
        : [
            {
              value: U.mul(I),
              why: t(
                "Part of the input is lost as heat in the coil: take away $I^{2}r$.",
                "输入功率中有一部分在线圈中发热：要减去 $I^{2}r$。",
              ),
            },
            {
              value: U.mul(I).sub(U.mul(U).div(r)).abs(),
              why: t(
                "The heat is $I^{2}r$, not $\\frac{U^{2}}{r}$: the motor is not a pure resistor.",
                "热功率是 $I^{2}r$，而不是 $\\frac{U^{2}}{r}$：电动机不是纯电阻。",
              ),
            },
          ],
      solution: t(
        `The motor takes in $P_{\\text{in}} = UI = ${show(U)} \\times ${show(I)} = ${show(U.mul(I))}\\ \\mathrm{W}$, and its coil turns $P_{\\text{heat}} = I^{2}r = ${paren(I)}^{2} \\times ${show(r)} = ${show(heat)}\\ \\mathrm{W}$ into heat. ${askHeat ? "So the heat is produced at" : "The rest is mechanical:"}

$$${askHeat ? `P_{\\text{heat}} = ${qty(heat, "W")}` : `P_{\\text{out}} = ${show(U.mul(I))} - ${show(heat)} = ${qty(out, "W")}`}.$$

**Check.** $${show(heat)} + ${show(out)} = ${show(U.mul(I))}\\ \\mathrm{W}$: heat and work together account for all the input. ✓`,
        `电动机输入功率 $P_{\\text{入}} = UI = ${show(U)} \\times ${show(I)} = ${show(U.mul(I))}\\ \\mathrm{W}$，线圈发热功率 $P_{\\text{热}} = I^{2}r = ${paren(I)}^{2} \\times ${show(r)} = ${show(heat)}\\ \\mathrm{W}$。${askHeat ? "所以发热功率为" : "其余为机械功率："}

$$${askHeat ? `P_{\\text{热}} = ${qty(heat, "W")}` : `P_{\\text{出}} = ${show(U.mul(I))} - ${show(heat)} = ${qty(out, "W")}`}.$$

**检验。** $${show(heat)} + ${show(out)} = ${show(U.mul(I))}\\ \\mathrm{W}$：发热与做功之和等于输入功率。✓`,
      ),
    });
  },
};

/** stallSets are a small voltage and current that do not turn a motor, then a voltage and current at which it runs. */
const stallSets = [
  ["0.3", "0.3", "2", "0.8"],
  ["0.2", "0.4", "2", "1"],
  ["0.4", "0.2", "6", "0.5"],
  ["0.5", "0.5", "3", "1"],
  ["0.6", "0.3", "12", "1"],
  ["0.2", "0.2", "4", "0.5"],
] as const;

const stalledMotor: KnowledgePointDef = {
  id: "motor-held-still",
  title: t("A motor held still, and a motor's efficiency", "电动机不转时与电动机的效率"),
  explanation: t(
    `When a motor does not turn, because the voltage is too small or the shaft is held, it does no work: it is a **pure resistor**, and its coil resistance is

$$r = \\frac{U_0}{I_0}.$$

Once it runs, the output is $UI - I^{2}r$ and the **efficiency** is

$$\\eta = \\frac{UI - I^{2}r}{UI} \\times 100\\%.$$

A running motor whose shaft jams suddenly draws $\\frac{U}{r}$, a large current, and its coil can burn out.

> **Watch out.** Find $r$ from the reading when the motor is **not** turning; the running reading includes the work done.`,
    `电动机不转时（电压太小或转轴被卡住），不对外做功，相当于**纯电阻**，线圈电阻为

$$r = \\frac{U_0}{I_0}.$$

转动后，输出功率为 $UI - I^{2}r$，**效率**为

$$\\eta = \\frac{UI - I^{2}r}{UI} \\times 100\\%.$$

正在转动的电动机突然被卡住，电流变为 $\\frac{U}{r}$，很大，线圈可能被烧坏。

> **注意。** 要用电动机**不转**时的示数求 $r$；转动时的示数包含了对外做功的部分。`,
  ),
  generate(rng) {
    const [u0, i0, u, i] = rng.cycle(stallSets);
    const r = p(u0).div(p(i0));
    const U = p(u);
    const I = p(i);
    const out = U.mul(I).sub(I.mul(I).mul(r));
    const eta = out.div(U.mul(I)).mul(Q.of(100));
    const askEta = rng.pick([true, false]);
    const setup = t(
      `With $${qty(p(u0), "V")}$ across a small motor, it does not turn and the current is $${qty(p(i0), "A")}$. With $${qty(U, "V")}$ across it, it runs normally and the current is $${qty(I, "A")}$.`,
      `给一台小电动机加 $${qty(p(u0), "V")}$ 的电压时，它不转动，电流为 $${qty(p(i0), "A")}$；加 $${qty(U, "V")}$ 的电压时，它正常转动，电流为 $${qty(I, "A")}$。`,
    );
    return quantityProblem({
      prompt: askEta
        ? t(`${setup.en} What is its efficiency when running normally?`, `${setup["zh-CN"]}它正常转动时的效率是多少？`)
        : t(
            `${setup.en} What mechanical power does it deliver when running normally?`,
            `${setup["zh-CN"]}它正常转动时输出的机械功率是多少？`,
          ),
      answer: askEta ? eta : out,
      unit: askEta ? "%" : "W",
      ...(askEta && { sigFigs: 3 }),
      mistakes: askEta
        ? [
            {
              value: I.mul(I).mul(r).div(U.mul(I)).mul(Q.of(100)),
              why: t(
                "That is the share lost as heat; the efficiency is the useful share.",
                "那是发热损失所占的比例；效率是有用部分所占的比例。",
              ),
            },
          ]
        : [
            { value: U.mul(I), why: t("Take away the heat in the coil, $I^{2}r$.", "要减去线圈发热功率 $I^{2}r$。") },
            {
              value: U.mul(I).sub(I.mul(I).mul(U.div(I))),
              why: t(
                "Find $r$ from the reading when the motor does not turn, not from the running one.",
                "要用电动机不转时的示数求 $r$，而不是转动时的。",
              ),
            },
          ],
      solution: t(
        `Not turning, the motor is a pure resistor: $r = \\frac{${show(p(u0))}}{${show(p(i0))}} = ${show(r)}\\ \\Omega$. Running, it takes in $UI = ${show(U.mul(I))}\\ \\mathrm{W}$ and loses $I^{2}r = ${show(I.mul(I).mul(r))}\\ \\mathrm{W}$ as heat, so it delivers $${show(out)}\\ \\mathrm{W}$${askEta ? " and" : "."}

$$${askEta ? `\\eta = \\frac{${show(out)}}{${show(U.mul(I))}} \\times 100\\% ${approx(eta, 3)} ${qty(eta, "%", 3)}` : `P_{\\text{out}} = ${show(U.mul(I))} - ${show(I.mul(I).mul(r))} = ${qty(out, "W")}`}.$$

**Check.** The heat and the output add up to the input, $${show(I.mul(I).mul(r))} + ${show(out)} = ${show(U.mul(I))}\\ \\mathrm{W}$. ✓`,
        `不转时电动机是纯电阻：$r = \\frac{${show(p(u0))}}{${show(p(i0))}} = ${show(r)}\\ \\Omega$。转动时输入 $UI = ${show(U.mul(I))}\\ \\mathrm{W}$，发热 $I^{2}r = ${show(I.mul(I).mul(r))}\\ \\mathrm{W}$，所以输出 $${show(out)}\\ \\mathrm{W}$${askEta ? "，" : "。"}

$$${askEta ? `\\eta = \\frac{${show(out)}}{${show(U.mul(I))}} \\times 100\\% ${approx(eta, 3)} ${qty(eta, "%", 3)}` : `P_{\\text{出}} = ${show(U.mul(I))} - ${show(I.mul(I).mul(r))} = ${qty(out, "W")}`}.$$

**检验。** 发热功率与输出功率之和等于输入功率，$${show(I.mul(I).mul(r))} + ${show(out)} = ${show(U.mul(I))}\\ \\mathrm{W}$。✓`,
      ),
    });
  },
};

/** heatingAndMotors teaches Joule heating and the power of motors. */
export const heatingAndMotors: TopicDef = {
  id: "heating-effect-and-motors",
  title: t("The Heating Effect and Motors", "焦耳定律与电动机"),
  summary: t(
    "Use Q = I²Rt, split a motor's input into heat and mechanical power, and find a motor's coil resistance and efficiency.",
    "运用 Q = I²Rt，把电动机的输入功率分为热功率和机械功率，并求电动机的线圈电阻和效率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-power"],
  encompasses: [{ topic: "electrical-power", weight: 0.3 }],
  intro: t(
    `A toaster and a fan both plug into the same socket, but one turns nearly all its energy into heat and the other into a breeze. A current always warms the wire it flows through, at a rate $I^{2}R$; in a heater that is the whole point, in a motor it is waste.

A motor's coil has resistance too, so a motor never turns all its input into work, and if it jams it heats up fast.

In this lesson we separate the heat from the work.`,
    `烤面包机和电风扇插在同一个插座上，一个几乎把电能全部变成热，另一个却变成了风。电流通过导线时总会使它发热，发热功率为 $I^{2}R$；在电热器里这正是目的，在电动机里却是损耗。

电动机的线圈也有电阻，所以电动机不可能把输入的电能全部转化为机械能；一旦被卡住，就会迅速发热。

这节课学习区分电热和机械功。`,
  ),
  knowledgePoints: [jouleHeating, motorPower, stalledMotor],
};

// ---------------------------------------------------------------- emf and internal resistance

/** sourceFigure draws a source E, r driving a resistor R through an ammeter, with a voltmeter across R. */
const sourceFigure = () =>
  circuit({
    parts: [
      { kind: "voltmeter", from: [1, 0], to: [3, 0] },
      { kind: "wire", from: [1, 0], to: [1, 1] },
      { kind: "wire", from: [3, 0], to: [3, 1] },
      { kind: "resistor", from: [1, 1], to: [3, 1], label: "R", below: true },
      { kind: "wire", from: [0, 1], to: [1, 1] },
      { kind: "wire", from: [3, 1], to: [4, 1] },
      { kind: "ammeter", from: [0, 1], to: [0, 3] },
      { kind: "wire", from: [4, 1], to: [4, 3] },
      { kind: "wire", from: [0, 3], to: [1, 3] },
      { kind: "cell", from: [3, 3], to: [1, 3], label: "E, r", below: true },
      { kind: "wire", from: [3, 3], to: [4, 3] },
    ],
    dots: [
      [1, 1],
      [3, 1],
    ],
  });

/** sourceSets are an emf, an internal resistance and an external resistance. */
const sourceSets = [
  ["3", "1", "5"],
  ["1.5", "0.5", "2.5"],
  ["6", "1", "11"],
  ["12", "0.5", "5.5"],
  ["9", "1", "8"],
  ["4.5", "0.5", "4"],
  ["3", "0.6", "2.4"],
  ["6", "2", "10"],
  ["1.5", "1", "2"],
  ["12", "2", "22"],
] as const;

const closedCircuit: KnowledgePointDef = {
  id: "current-and-terminal-voltage",
  title: t("Current and terminal voltage", "闭合电路欧姆定律"),
  explanation: t(
    `A source does work on the charges passing through it: its **emf** $E$ is the work done per coulomb. Some of that is spent inside the source, which has an **internal resistance** $r$. Around the whole circuit,

$$E = U + Ir, \\qquad I = \\frac{E}{R + r},$$

where $U = IR$ is the **terminal voltage**, the voltage across the external circuit. A $3\\ \\mathrm{V}$ cell with $r = 1\\ \\Omega$ driving $5\\ \\Omega$ gives $I = 0.5\\ \\mathrm{A}$ and $U = 2.5\\ \\mathrm{V}$: half a volt is lost inside the cell.

> **Watch out.** The terminal voltage is less than the emf whenever a current flows: $U = E - Ir$.`,
    `电源对通过它的电荷做功，**电动势** $E$ 等于非静电力移送单位电荷所做的功。电源内部也有电阻，叫做**内阻** $r$，其中也要消耗一部分能量。对整个电路，

$$E = U + Ir, \\qquad I = \\frac{E}{R + r},$$

其中 $U = IR$ 是**路端电压**，即外电路两端的电压。电动势 $3\\ \\mathrm{V}$、内阻 $1\\ \\Omega$ 的电池接 $5\\ \\Omega$ 的电阻，$I = 0.5\\ \\mathrm{A}$，$U = 2.5\\ \\mathrm{V}$：有半伏电压降在电池内部。

> **注意。** 只要有电流，路端电压就小于电动势：$U = E - Ir$。`,
  ),
  generate(rng) {
    const [e0, r0, R0] = rng.cycle(sourceSets);
    const E = p(e0);
    const r = p(r0);
    const R = p(R0);
    const I = E.div(R.add(r));
    const U = I.mul(R);
    const askI = rng.pick([true, false]);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit the source has emf $E = ${qty(E, "V")}$ and internal resistance $r = ${qty(r, "Ω")}$, and $R = ${qty(R, "Ω")}$. What does the ${askI ? "ammeter" : "voltmeter"} read?`,
          `如图，电源电动势 $E = ${qty(E, "V")}$，内阻 $r = ${qty(r, "Ω")}$，$R = ${qty(R, "Ω")}$。${askI ? "电流表" : "电压表"}的示数是多少？`,
        ),
        answer: askI ? I : U,
        unit: askI ? "A" : "V",
        mistakes: askI
          ? [
              {
                value: E.div(R),
                why: t("The current passes through the source too: divide by $R + r$.", "电流也通过电源内部：要除以 $R + r$。"),
              },
            ]
          : [
              {
                value: E,
                why: t("Part of the emf is lost across the internal resistance: $U = E - Ir$.", "电动势有一部分降在内阻上：$U = E - Ir$。"),
              },
              {
                value: I.mul(r),
                why: t(
                  "That is the voltage lost inside the source; the voltmeter reads the rest.",
                  "那是电源内部的电压；电压表测的是其余部分。",
                ),
              },
            ],
        solution: t(
          `The current flows through $R$ and through the source, so

$$I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R)} + ${show(r)}} = ${show(I)}\\ \\mathrm{A}${askI ? "." : `,\\qquad U = IR = ${show(I)} \\times ${show(R)} = ${qty(U, "V")}.`}$$

**Check.** $U + Ir = ${show(U)} + ${show(I.mul(r))} = ${show(E)}\\ \\mathrm{V}$, the emf. ✓`,
          `电流通过 $R$，也通过电源内部，所以

$$I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R)} + ${show(r)}} = ${show(I)}\\ \\mathrm{A}${askI ? "." : `,\\qquad U = IR = ${show(I)} \\times ${show(R)} = ${qty(U, "V")}.`}$$

**检验。** $U + Ir = ${show(U)} + ${show(I.mul(r))} = ${show(E)}\\ \\mathrm{V}$，等于电动势。✓`,
        ),
      }),
      figure: {
        svg: sourceFigure(),
        alt: t(
          "A source of emf E and internal resistance r drives a resistor R through an ammeter; a voltmeter is connected across R.",
          "电动势为 E、内阻为 r 的电源通过电流表向电阻 R 供电，电压表并联在 R 两端。",
        ),
      },
    };
  },
};

const shortCircuit: KnowledgePointDef = {
  id: "short-circuit-and-internal-resistance",
  title: t("Open circuit, short circuit and finding r", "断路、短路与求内阻"),
  explanation: t(
    `Two extremes follow from $U = E - Ir$:

- **open circuit**, no current: the terminal voltage equals the emf, $U = E$;
- **short circuit**, $R = 0$: the terminal voltage is zero and the current is as large as it gets, $I_{\\text{short}} = \\frac{E}{r}$, which can damage the source.

Between them, a measured pair $U$ and $I$ gives the internal resistance:

$$r = \\frac{E - U}{I}.$$

> **Watch out.** A short circuit is limited only by the **internal** resistance, which is small; that is why it is dangerous.`,
    `由 $U = E - Ir$ 可得两种极端情况：

- **断路**，没有电流：路端电压等于电动势，$U = E$；
- **短路**，$R = 0$：路端电压为零，电流最大，$I_{\\text{短}} = \\frac{E}{r}$，可能损坏电源。

在两者之间，由测得的一组 $U$、$I$ 可求内阻：

$$r = \\frac{E - U}{I}.$$

> **注意。** 短路电流只受很小的**内阻**限制，所以短路很危险。`,
  ),
  generate(rng) {
    const [e0, r0, R0] = rng.cycle(sourceSets);
    const E = p(e0);
    const r = p(r0);
    const I = E.div(p(R0).add(r));
    const U = E.sub(I.mul(r));
    const askShort = rng.pick([true, false]);
    if (askShort)
      return quantityProblem({
        prompt: t(
          `A source has emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$. What current flows if its terminals are joined by a wire of negligible resistance?`,
          `一个电源电动势为 $${qty(E, "V")}$，内阻为 $${qty(r, "Ω")}$。用电阻可忽略的导线把两极直接连接起来，电流是多少？`,
        ),
        answer: E.div(r),
        unit: "A",
        mistakes: [
          {
            value: E.mul(r),
            why: t("Divide the emf by the internal resistance: $I = \\frac{E}{r}$.", "电动势要除以内阻：$I = \\frac{E}{r}$。"),
          },
        ],
        solution: t(
          `With $R = 0$, only the internal resistance limits the current:

$$I_{\\text{short}} = \\frac{E}{r} = \\frac{${show(E)}}{${show(r)}} = ${qty(E.div(r), "A")}.$$

**Check.** All the emf is then lost inside the source, $Ir = ${show(E.div(r))} \\times ${show(r)} = ${show(E)}\\ \\mathrm{V}$, so the terminal voltage is zero. ✓`,
          `$R = 0$ 时，只有内阻限制电流：

$$I_{\\text{短}} = \\frac{E}{r} = \\frac{${show(E)}}{${show(r)}} = ${qty(E.div(r), "A")}.$$

**检验。** 这时电动势全部降在内阻上，$Ir = ${show(E.div(r))} \\times ${show(r)} = ${show(E)}\\ \\mathrm{V}$，路端电压为零。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A voltmeter connected straight across a battery with nothing else attached reads $${qty(E, "V")}$. When a resistor is connected, the current is $${qty(I, "A")}$ and the voltmeter reads $${qty(U, "V")}$. What is the battery's internal resistance?`,
        `电池不接用电器时，直接接在两极的电压表示数为 $${qty(E, "V")}$。接上一个电阻后，电流为 $${qty(I, "A")}$，电压表示数为 $${qty(U, "V")}$。电池的内阻是多少？`,
      ),
      answer: r,
      unit: "Ω",
      mistakes: [
        {
          value: U.div(I),
          why: t(
            "That is the external resistance; the internal one takes the lost voltage $E - U$.",
            "那是外电阻；内阻对应损失的电压 $E - U$。",
          ),
        },
        {
          value: E.div(I),
          why: t(
            "That is the total resistance $R + r$; use only the voltage lost inside, $E - U$.",
            "那是总电阻 $R + r$；只用内部损失的电压 $E - U$。",
          ),
        },
      ],
      solution: t(
        `With no current, the voltmeter reads the emf: $E = ${show(E)}\\ \\mathrm{V}$. With the resistor, $${show(E.sub(U))}\\ \\mathrm{V}$ is lost inside, so

$$r = \\frac{E - U}{I} = \\frac{${show(E)} - ${show(U)}}{${show(I)}} = ${qty(r, "Ω")}.$$

**Check.** $E - Ir = ${show(E)} - ${show(I)} \\times ${show(r)} = ${show(U)}\\ \\mathrm{V}$. ✓`,
        `不接用电器时电压表示数就是电动势：$E = ${show(E)}\\ \\mathrm{V}$。接上电阻后，有 $${show(E.sub(U))}\\ \\mathrm{V}$ 降在电池内部，所以

$$r = \\frac{E - U}{I} = \\frac{${show(E)} - ${show(U)}}{${show(I)}} = ${qty(r, "Ω")}.$$

**检验。** $E - Ir = ${show(E)} - ${show(I)} \\times ${show(r)} = ${show(U)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

/** sourceLines are the emf, internal resistance and short-circuit current of a source's U–I line. */
const sourceLines = [
  ["1.5", "0.5", "3"],
  ["3", "1", "3"],
  ["6", "2", "3"],
  ["2", "0.5", "4"],
  ["3", "0.5", "6"],
  ["6", "1", "6"],
  ["1.5", "0.25", "6"],
  ["9", "3", "3"],
  ["4", "1", "4"],
  ["3", "1.5", "2"],
] as const;

const sourceGraph: KnowledgePointDef = {
  id: "u-i-graph-of-a-source",
  title: t("The U–I graph of a source", "电源的 U–I 图像"),
  explanation: t(
    `As the external resistance changes, the terminal voltage and current of a source follow $U = E - Ir$: a straight line sloping down.

- Where it meets the $U$ axis, $I = 0$: the intercept is the **emf** $E$.
- Its slope is $-r$, so the internal resistance is the **size of the slope**, $r = \\frac{\\Delta U}{\\Delta I}$.
- Where it meets the $I$ axis, $U = 0$: the short-circuit current $\\frac{E}{r}$, provided the $U$ axis starts at zero.

> **Watch out.** $r$ is the slope, $\\frac{E - U}{I}$, not $\\frac{U}{I}$ at a point, which is the external resistance.`,
    `外电阻改变时，电源的路端电压与电流满足 $U = E - Ir$：一条向下倾斜的直线。

- 与 $U$ 轴的交点处 $I = 0$：截距就是**电动势** $E$。
- 斜率为 $-r$，所以内阻等于**斜率的绝对值**，$r = \\frac{\\Delta U}{\\Delta I}$。
- 与 $I$ 轴的交点处 $U = 0$：短路电流 $\\frac{E}{r}$，前提是 $U$ 轴从零开始。

> **注意。** $r$ 是斜率 $\\frac{E - U}{I}$，而不是某点的 $\\frac{U}{I}$，那是外电阻。`,
  ),
  generate(rng) {
    const [e0, r0, s0] = rng.cycle(sourceLines);
    const ask = rng.pick(["E", "r", "r", "I"] as const);
    const E = Number(e0);
    const Isc = Number(s0);
    const yStep = E <= 3 ? 0.5 : 1;
    const r = p(r0);
    const I1q = Isc % 3 === 0 ? p(s0).mul(Q.of(2, 3)) : p(s0).div(Q.of(2));
    const U1q = p(e0).sub(I1q.mul(r));
    const [I1, U1] = [show(I1q), show(U1q)];
    const svg = graph(
      {
        xMax: Isc,
        xStep: Isc <= 4 ? 0.5 : 1,
        yMin: 0,
        yMax: E + yStep,
        yStep,
        xName: "I/A",
        yName: "U/V",
        xLabelEvery: Isc <= 4 ? 2 : 1,
        yLabelEvery: 1,
      },
      [
        {
          kind: "line",
          points: [
            [0, E],
            [Isc, 0],
          ],
          accent: true,
        },
        { kind: "guide", at: [I1q.toNumber(), U1q.toNumber()] },
      ],
    );
    const ans = ask === "E" ? p(e0) : ask === "r" ? r : p(s0);
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the terminal voltage $U$ of a source against the current $I$ it delivers. What is ${ask === "E" ? "its emf" : ask === "r" ? "its internal resistance" : "its short-circuit current"}?`,
          `图像表示某电源的路端电压 $U$ 随电流 $I$ 变化的关系。它的${ask === "E" ? "电动势" : ask === "r" ? "内阻" : "短路电流"}是多少？`,
        ),
        answer: ans,
        unit: ask === "E" ? "V" : ask === "r" ? "Ω" : "A",
        mistakes:
          ask === "r"
            ? [
                {
                  value: U1q.div(I1q),
                  why: t(
                    "$\\frac{U}{I}$ at a point is the external resistance; the internal resistance is the size of the slope, $\\frac{E - U}{I}$.",
                    "某点的 $\\frac{U}{I}$ 是外电阻；内阻是斜率的绝对值，$\\frac{E - U}{I}$。",
                  ),
                },
                {
                  value: p(s0).div(p(e0)),
                  why: t(
                    "The slope is $\\frac{\\Delta U}{\\Delta I}$: voltage over current.",
                    "斜率是 $\\frac{\\Delta U}{\\Delta I}$：电压除以电流。",
                  ),
                },
              ]
            : ask === "E"
              ? [
                  {
                    value: p(e0).div(Q.of(2)),
                    why: t("The emf is where the line meets the $U$ axis, at $I = 0$.", "电动势是直线与 $U$ 轴的交点，即 $I = 0$ 处。"),
                  },
                ]
              : [
                  {
                    value: p(s0).div(Q.of(2)),
                    why: t(
                      "The short-circuit current is where the line meets the $I$ axis, at $U = 0$.",
                      "短路电流是直线与 $I$ 轴的交点，即 $U = 0$ 处。",
                    ),
                  },
                ],
        solution: t(
          `The line meets the $U$ axis at $E = ${e0}\\ \\mathrm{V}$ and the $I$ axis at $${s0}\\ \\mathrm{A}$. ${
            ask === "E"
              ? `So the emf is $${qty(ans, "V")}$.`
              : ask === "r"
                ? `The size of its slope is the internal resistance:

$$r = \\frac{\\Delta U}{\\Delta I} = \\frac{${e0}}{${s0}} = ${qty(r, "Ω")}.$$`
                : `There $U = 0$, so the short-circuit current is $${qty(ans, "A")}$.`
          }

**Check.** At the marked point $I = ${I1}\\ \\mathrm{A}$, $U = ${U1}\\ \\mathrm{V}$, and $E - Ir = ${e0} - ${I1} \\times ${r0} = ${U1}\\ \\mathrm{V}$. ✓`,
          `直线与 $U$ 轴交于 $E = ${e0}\\ \\mathrm{V}$，与 $I$ 轴交于 $${s0}\\ \\mathrm{A}$。${
            ask === "E"
              ? `所以电动势为 $${qty(ans, "V")}$。`
              : ask === "r"
                ? `斜率的绝对值就是内阻：

$$r = \\frac{\\Delta U}{\\Delta I} = \\frac{${e0}}{${s0}} = ${qty(r, "Ω")}.$$`
                : `该处 $U = 0$，所以短路电流为 $${qty(ans, "A")}$。`
          }

**检验。** 在标出的点 $I = ${I1}\\ \\mathrm{A}$，$U = ${U1}\\ \\mathrm{V}$，$E - Ir = ${e0} - ${I1} \\times ${r0} = ${U1}\\ \\mathrm{V}$。✓`,
        ),
      }),
      figure: {
        svg,
        alt: t(
          `A straight line on a U–I graph from ${e0} V on the U axis down to ${s0} A on the I axis, with the point at ${I1} A, ${U1} V marked.`,
          `U–I 图像中一条直线，从 U 轴上的 ${e0} V 降到 I 轴上的 ${s0} A，并标出 ${I1} A、${U1} V 的点。`,
        ),
      },
    };
  },
};

/** emfAndInternalResistance teaches the closed-circuit law E = U + Ir. */
export const emfAndInternalResistance: TopicDef = {
  id: "emf-and-internal-resistance",
  title: t("Emf and Internal Resistance", "电动势与闭合电路欧姆定律"),
  summary: t(
    "Use E = U + Ir and I = E/(R + r), find the short-circuit current and the internal resistance, and read a source's emf and internal resistance from its U–I graph.",
    "运用 E = U + Ir 和 I = E/(R + r)，求短路电流和内阻，并由电源的 U–I 图像读出电动势和内阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["series-circuits"],
  encompasses: [{ topic: "series-circuits", weight: 0.2 }],
  intro: t(
    `Turn on a car's headlamps and then start the engine: the lamps dim for a moment. The starter motor draws a huge current, and the battery's voltage sags, because some of its voltage is used up inside the battery itself.

A real source has an **emf**, the energy it gives each coulomb, and an **internal resistance**. The more current it delivers, the more voltage it loses inside, and the less reaches the circuit.

In this lesson we work with whole circuits, source included.`,
    `打开汽车前灯再发动汽车，灯会暗一下。起动电机需要很大的电流，电池两端的电压随之下降，因为一部分电压降在了电池内部。

实际的电源有**电动势**，即它给每库仑电荷的能量，还有**内阻**。输出的电流越大，内部损失的电压越多，外电路得到的电压就越少。

这节课学习包括电源在内的整个闭合电路。`,
  ),
  knowledgePoints: [closedCircuit, shortCircuit, sourceGraph],
};

// ---------------------------------------------------------------- dynamic circuit analysis

/** dynamicFigure draws a source E, r with an ammeter, a rheostat R and a fixed part in series, and a voltmeter across the rheostat, the fixed part or the source. */
function dynamicFigure(meter: "rheostat" | "fixed" | "source", lamp: boolean) {
  const parts: CircuitPart[] = [
    { kind: "rheostat", from: [0, 1], to: [2, 1], label: "R", below: true },
    lamp
      ? { kind: "lamp", from: [2, 1], to: [4, 1], label: "L", below: true }
      : { kind: "resistor", from: [2, 1], to: [4, 1], label: "R₀", below: true },
    { kind: "wire", from: [4, 1], to: [4, 3] },
    { kind: "ammeter", from: [0, 1], to: [0, 3] },
    { kind: "wire", from: [0, 3], to: [1, 3] },
    { kind: "cell", from: [3, 3], to: [1, 3], label: "E, r" },
    { kind: "wire", from: [3, 3], to: [4, 3] },
  ];
  if (meter === "source")
    parts.push(
      { kind: "wire", from: [1, 3], to: [1, 4] },
      { kind: "voltmeter", from: [1, 4], to: [3, 4] },
      { kind: "wire", from: [3, 4], to: [3, 3] },
    );
  else {
    const x = meter === "rheostat" ? 0 : 2;
    parts.push(
      { kind: "wire", from: [x, 1], to: [x, 0] },
      { kind: "voltmeter", from: [x, 0], to: [x + 2, 0] },
      { kind: "wire", from: [x + 2, 0], to: [x + 2, 1] },
    );
  }
  const dots: [number, number][] =
    meter === "source"
      ? [
          [1, 3],
          [3, 3],
        ]
      : meter === "rheostat"
        ? [
            [0, 1],
            [2, 1],
          ]
        : [
            [2, 1],
            [4, 1],
          ];
  return circuit({ parts, dots });
}

const metersWhenRChanges: KnowledgePointDef = {
  id: "meters-when-a-rheostat-changes",
  title: t("Meters when a rheostat changes", "滑动变阻器变化时电表示数的变化"),
  explanation: t(
    `When one resistance in a circuit changes, work outwards and then back in:

1. the changed part's resistance → the total resistance $R + r$ changes the same way;
2. the main current $I = \\frac{E}{R_{\\text{total}}}$ changes the **opposite** way;
3. the terminal voltage $U = E - Ir$ changes the **same** way as the external resistance;
4. a fixed resistor in series carries $I$, so its voltage $IR_0$ follows the current;
5. the changing part's voltage is what is left, $E - I(r + R_0)$, so it changes the same way as its own resistance.

> **Watch out.** A rheostat's voltage cannot be found from $IR$ directly, since both change; find it as what the **other** parts leave.`,
    `电路中某个电阻变化时，先由局部到整体，再由整体到局部：

1. 变化部分的电阻 → 总电阻 $R + r$ 同向变化；
2. 干路电流 $I = \\frac{E}{R_{\\text{总}}}$ **反向**变化；
3. 路端电压 $U = E - Ir$ 与外电阻**同向**变化；
4. 串联的定值电阻通过电流 $I$，其电压 $IR_0$ 随电流变化；
5. 变化部分的电压是其余部分剩下的，$E - I(r + R_0)$，与它自身电阻同向变化。

> **注意。** 滑动变阻器的电压不能直接用 $IR$ 判断，因为 $I$、$R$ 都在变；要用**其他**部分剩下的电压来判断。`,
  ),
  generate(rng) {
    const meter = rng.cycle(["rheostat", "fixed", "source", "fixed", "rheostat", "source"] as const);
    const lamp = rng.pick([false, true]);
    const up = rng.pick([true, false]);
    // R rising: the current falls; the voltage across the rheostat and across the source rises, across the fixed part falls.
    const aUp = !up;
    const vUp = meter === "fixed" ? !up : up;
    const name = lamp ? t("the lamp L", "灯 L") : t("$R_0$", "$R_0$");
    const across =
      meter === "rheostat" ? t("the rheostat R", "滑动变阻器 R") : meter === "fixed" ? name : t("the terminals of the source", "电源两端");
    const opt = (a: boolean, v: boolean) =>
      t(
        `the ammeter reading ${a ? "rises" : "falls"} and the voltmeter reading ${v ? "rises" : "falls"}`,
        `电流表示数${a ? "变大" : "变小"}，电压表示数${v ? "变大" : "变小"}`,
      );
    const correct = opt(aUp, vUp);
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `In the circuit the voltmeter is across ${across.en}${lamp ? ", and the lamp's resistance stays the same" : ""}. The slider of the rheostat is moved so that its resistance ${up ? "increases" : "decreases"}. What happens to the meter readings?`,
          `如图，电压表并联在${across["zh-CN"]}两端${lamp ? "，灯的电阻不变" : ""}。移动滑动变阻器的滑片，使其接入电路的电阻${up ? "增大" : "减小"}。两电表的示数怎样变化？`,
        ),
        correct,
        wrong: [
          [aUp, !vUp],
          [!aUp, vUp],
          [!aUp, !vUp],
        ].map(([a, v]) => ({
          text: opt(a as boolean, v as boolean),
          why:
            a !== aUp
              ? t(
                  `The total resistance ${up ? "increases" : "decreases"}, so the main current ${up ? "falls" : "rises"}.`,
                  `总电阻${up ? "增大" : "减小"}，所以干路电流${up ? "减小" : "增大"}。`,
                )
              : t("Find the voltmeter's part from what the rest of the circuit leaves.", "由电路其余部分剩下的电压判断电压表测的部分。"),
        })),
        solution: t(
          `The rheostat's resistance ${up ? "increases" : "decreases"}, so the total $R + R_0 + r$ ${up ? "increases" : "decreases"} and the current $I = \\frac{E}{R + R_0 + r}$ ${aUp ? "rises" : "falls"}: the ammeter reading ${aUp ? "rises" : "falls"}. ${
            meter === "fixed"
              ? `The voltage across ${name.en} is $IR_0$, which follows the current and ${vUp ? "rises" : "falls"}.`
              : meter === "source"
                ? `The terminal voltage $U = E - Ir$ ${vUp ? "rises" : "falls"} as $I$ ${aUp ? "rises" : "falls"}.`
                : `The voltage across the rheostat is $E - I(r + R_0)$, which ${vUp ? "rises" : "falls"} as $I$ ${aUp ? "rises" : "falls"}.`
          } So **${correct.en}**.

**Check.** The voltmeter across ${meter === "fixed" ? "a fixed part follows the current" : "the rheostat or the source moves the same way as the rheostat's resistance"}, and the ammeter always moves the opposite way to it. ✓`,
          `滑动变阻器电阻${up ? "增大" : "减小"}，总电阻 $R + R_0 + r$ ${up ? "增大" : "减小"}，电流 $I = \\frac{E}{R + R_0 + r}$ ${aUp ? "增大" : "减小"}：电流表示数${aUp ? "变大" : "变小"}。${
            meter === "fixed"
              ? `${name["zh-CN"]}两端电压为 $IR_0$，随电流${vUp ? "增大" : "减小"}。`
              : meter === "source"
                ? `路端电压 $U = E - Ir$ 随 $I$ ${aUp ? "增大" : "减小"}而${vUp ? "增大" : "减小"}。`
                : `滑动变阻器两端电压为 $E - I(r + R_0)$，随 $I$ ${aUp ? "增大" : "减小"}而${vUp ? "增大" : "减小"}。`
          }所以**${correct["zh-CN"]}**。

**检验。** ${meter === "fixed" ? "并联在定值部分两端的电压表随电流变化" : "并联在滑动变阻器或电源两端的电压表与变阻器电阻同向变化"}，电流表总与变阻器电阻反向变化。✓`,
        ),
      }),
      figure: {
        svg: dynamicFigure(meter, lamp),
        alt: t(
          `A source E, r in series with an ammeter, a rheostat R and ${lamp ? "a lamp L" : "a resistor R₀"}, with a voltmeter across ${meter === "rheostat" ? "the rheostat" : meter === "fixed" ? (lamp ? "the lamp" : "R₀") : "the source"}.`,
          `电源 E、r 与电流表、滑动变阻器 R、${lamp ? "灯 L" : "电阻 R₀"}串联，电压表并联在${meter === "rheostat" ? "滑动变阻器" : meter === "fixed" ? (lamp ? "灯" : "R₀") : "电源"}两端。`,
        ),
      },
    };
  },
};

const dynamicFacts: readonly Fact[] = [
  {
    q: t(
      "A source has internal resistance. When the external resistance increases, what happens to the terminal voltage?",
      "电源有内阻。外电阻增大时，路端电压怎样变化？",
    ),
    a: t("it increases", "增大"),
    wrong: [t("it decreases", "减小"), t("it stays the same", "不变"), t("it becomes zero", "变为零")],
    why: t(
      "A larger external resistance means a smaller current, so less voltage $Ir$ is lost inside and $U = E - Ir$ rises.",
      "外电阻增大，电流减小，内部损失的电压 $Ir$ 减小，$U = E - Ir$ 增大。",
    ),
  },
  {
    q: t(
      "Another lamp is connected in parallel with lamps already lit by a battery with internal resistance. What happens to the brightness of the lamps already lit?",
      "由有内阻的电池供电的几盏并联灯泡正在发光，再并联一盏灯。原来的灯亮度怎样变化？",
    ),
    a: t("they become dimmer", "变暗"),
    wrong: [t("they become brighter", "变亮"), t("they stay the same", "不变"), t("they go out", "熄灭")],
    why: t(
      "Another branch lowers the external resistance, the current rises, more voltage is lost inside, and the terminal voltage across each lamp falls.",
      "多一条支路，外电阻减小，电流增大，内部损失电压增大，每盏灯两端的路端电压减小。",
    ),
  },
  {
    q: t(
      "In a circuit, one resistor's resistance increases. What happens to the current through a resistor connected in series with it?",
      "电路中某个电阻的阻值增大。与它串联的电阻中的电流怎样变化？",
    ),
    a: t("it decreases", "减小"),
    wrong: [t("it increases", "增大"), t("it stays the same", "不变"), t("it reverses", "反向")],
    why: t(
      "Parts in series with the changed resistor change the opposite way to it: its larger resistance lowers the current along its path.",
      "与变化电阻串联的部分与它反向变化：电阻增大使所在路径的电流减小。",
    ),
  },
  {
    q: t(
      "In a circuit, one resistor's resistance increases. What happens to the current through a resistor connected in parallel with it?",
      "电路中某个电阻的阻值增大。与它并联的电阻中的电流怎样变化？",
    ),
    a: t("it increases", "增大"),
    wrong: [t("it decreases", "减小"), t("it stays the same", "不变"), t("it becomes zero", "变为零")],
    why: t(
      "A larger resistance raises the voltage across the parallel part, so the branch beside it carries more current: parallel parts change the same way.",
      "电阻增大使并联部分的电压升高，旁边的支路电流增大：并联部分同向变化。",
    ),
  },
  {
    q: t(
      "A source with internal resistance is left with nothing connected. What does an ideal voltmeter across its terminals read?",
      "有内阻的电源不接任何用电器。接在两极的理想电压表示数是多少？",
    ),
    a: t("the emf", "电动势"),
    wrong: [t("zero", "零"), t("half the emf", "电动势的一半"), t("more than the emf", "大于电动势")],
    why: t("With no current, nothing is lost inside: $U = E - Ir = E$.", "没有电流，内部不损失电压：$U = E - Ir = E$。"),
  },
  {
    q: t(
      "If the internal resistance of a source could be made zero, what would happen to the terminal voltage as the external resistance changes?",
      "如果电源内阻为零，外电阻变化时路端电压怎样变化？",
    ),
    a: t("it would stay equal to the emf", "始终等于电动势"),
    wrong: [
      t("it would rise with the external resistance", "随外电阻增大而增大"),
      t("it would fall with the external resistance", "随外电阻增大而减小"),
      t("it would be zero", "为零"),
    ],
    why: t("With $r = 0$, $U = E - Ir = E$ whatever the current.", "$r = 0$ 时，无论电流多大，$U = E - Ir = E$。"),
  },
  {
    q: t(
      "A lamp is in series with a rheostat across a battery. The rheostat's resistance is reduced. What happens to the lamp?",
      "灯与滑动变阻器串联接在电池上。减小变阻器的电阻，灯怎样变化？",
    ),
    a: t("it becomes brighter", "变亮"),
    wrong: [t("it becomes dimmer", "变暗"), t("it stays the same", "亮度不变"), t("it goes out", "熄灭")],
    why: t(
      "Less resistance in the loop means more current through the lamp, and its power $I^{2}R_L$ grows.",
      "回路电阻减小，通过灯的电流增大，灯的功率 $I^{2}R_L$ 增大。",
    ),
  },
  {
    q: t("A source with internal resistance is short-circuited. Which is true?", "有内阻的电源被短路。哪个说法正确？"),
    a: t("the terminal voltage is zero and the current is $\\frac{E}{r}$", "路端电压为零，电流为 $\\frac{E}{r}$"),
    wrong: [
      t("the terminal voltage equals the emf", "路端电压等于电动势"),
      t("the current is zero", "电流为零"),
      t("the current is infinite", "电流为无穷大"),
    ],
    why: t(
      "With $R = 0$ the only resistance is $r$: $I = \\frac{E}{r}$, and all the emf is lost inside.",
      "$R = 0$ 时只有内阻 $r$：$I = \\frac{E}{r}$，电动势全部降在内部。",
    ),
  },
  {
    q: t(
      "When a source delivers a larger current, what happens to the power lost as heat inside it?",
      "电源输出的电流增大时，电源内部的发热功率怎样变化？",
    ),
    a: t("it increases, as the square of the current", "增大，与电流的平方成正比"),
    wrong: [
      t("it decreases", "减小"),
      t("it stays the same", "不变"),
      t("it increases in proportion to the current", "与电流成正比地增大"),
    ],
    why: t("The power lost inside is $I^{2}r$.", "内部发热功率为 $I^{2}r$。"),
  },
  {
    q: t(
      "A branch is removed from a set of resistors in parallel across a source with internal resistance. What happens to the main current?",
      "接在有内阻的电源上的几个并联电阻中，去掉一条支路。干路电流怎样变化？",
    ),
    a: t("it decreases", "减小"),
    wrong: [t("it increases", "增大"), t("it stays the same", "不变"), t("it becomes zero", "变为零")],
    why: t(
      "One path fewer raises the external resistance, so the total resistance rises and the main current falls.",
      "少一条通路，外电阻增大，总电阻增大，干路电流减小。",
    ),
  },
];

const dynamicRules: KnowledgePointDef = {
  id: "rules-of-changing-circuits",
  title: t("Rules for changing circuits", "电路动态变化的规律"),
  explanation: t(
    `A few rules settle most changing circuits quickly:

- larger external resistance: smaller current, larger terminal voltage; open circuit, $U = E$; short circuit, $U = 0$ and $I = \\frac{E}{r}$;
- a part in **series** with the changing resistor changes the **opposite** way to its resistance;
- a part in **parallel** with the changing resistor changes the **same** way.

More branches in parallel always lower the resistance of the group.

> **Watch out.** These rules hold because the source has internal resistance; with $r = 0$ the terminal voltage would not change at all.`,
    `几条规律可以迅速解决大多数动态电路问题：

- 外电阻增大，电流减小，路端电压增大；断路时 $U = E$；短路时 $U = 0$，$I = \\frac{E}{r}$；
- 与变化电阻**串联**的部分，其电流、电压与它的电阻**反向**变化；
- 与变化电阻**并联**的部分**同向**变化（“串反并同”）。

并联的支路越多，这一组的总电阻越小。

> **注意。** 这些规律成立是因为电源有内阻；若 $r = 0$，路端电压根本不会改变。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dynamicFacts),
      t(
        "Follow the change through: resistance, then current, then the voltages; the answer agrees.",
        "顺着变化推理：先电阻，再电流，再电压；答案与此相符。",
      ),
    );
  },
};

/** powerSources are an emf and internal resistance whose maximum output power comes out clearly. */
const powerSources = [
  ["6", "1"],
  ["3", "0.5"],
  ["12", "2"],
  ["9", "1.5"],
  ["6", "2"],
  ["1.5", "0.25"],
  ["3", "1"],
  ["12", "4"],
] as const;

const maximumPower: KnowledgePointDef = {
  id: "maximum-output-power",
  title: t("The largest output power", "电源的最大输出功率"),
  explanation: t(
    `The power a source delivers to an external resistance $R$ is

$$P = I^{2}R = \\frac{E^{2}R}{(R + r)^{2}}.$$

It is zero for a short circuit and for an open circuit, and largest when the external resistance **matches** the internal one, $R = r$:

$$P_{\\max} = \\frac{E^{2}}{4r}.$$

At that point the efficiency is only $50\\%$: as much power is wasted inside as is delivered.

> **Watch out.** The output is largest at $R = r$, not at the smallest $R$, where the current is largest but most power is lost inside.`,
    `电源向外电阻 $R$ 输出的功率为

$$P = I^{2}R = \\frac{E^{2}R}{(R + r)^{2}}.$$

短路和断路时输出功率都为零；当外电阻**等于**内阻，即 $R = r$ 时输出功率最大：

$$P_{\\max} = \\frac{E^{2}}{4r}.$$

这时效率只有 $50\\%$：内部消耗的功率与输出功率一样多。

> **注意。** 输出功率在 $R = r$ 时最大，而不是在 $R$ 最小时；$R$ 最小时电流最大，但大部分功率消耗在内部。`,
  ),
  generate(rng) {
    const [e0, r0] = rng.cycle(powerSources);
    const E = p(e0);
    const r = p(r0);
    const ask = rng.pick(["max", "R", "two"] as const);
    const Pmax = E.mul(E).div(r.mul(Q.of(4)));
    if (ask === "two") {
      const R = r.mul(Q.of(2));
      const P = E.mul(E)
        .mul(R)
        .div(R.add(r).mul(R.add(r)));
      return quantityProblem({
        prompt: t(
          `A source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$ is connected to a $${qty(R, "Ω")}$ resistor. What power does it deliver to the resistor?`,
          `电动势 $${qty(E, "V")}$、内阻 $${qty(r, "Ω")}$ 的电源接 $${qty(R, "Ω")}$ 的电阻。电源的输出功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [
          {
            value: E.mul(E).div(R),
            why: t(
              "Not all the emf is across $R$: find the current $\\frac{E}{R + r}$ first.",
              "电动势并不全部加在 $R$ 上：先求电流 $\\frac{E}{R + r}$。",
            ),
          },
          { value: Pmax, why: t("That is the largest output, reached only when $R = r$.", "那是最大输出功率，只有 $R = r$ 时才能达到。") },
        ],
        solution: t(
          `The current is $I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R.add(r))}} ${approx(E.div(R.add(r)))} ${show(E.div(R.add(r)))}\\ \\mathrm{A}$, so the output is

$$P = I^{2}R = \\frac{E^{2}R}{(R + r)^{2}} = \\frac{${show(E)}^{2} \\times ${show(R)}}{${show(R.add(r))}^{2}} ${approx(P)} ${qty(P, "W")}.$$

**Check.** That is less than the largest output, $\\frac{E^{2}}{4r} = ${show(Pmax)}\\ \\mathrm{W}$, since $R \\ne r$. ✓`,
          `电流 $I = \\frac{E}{R + r} = \\frac{${show(E)}}{${show(R.add(r))}} ${approx(E.div(R.add(r)))} ${show(E.div(R.add(r)))}\\ \\mathrm{A}$，所以输出功率

$$P = I^{2}R = \\frac{E^{2}R}{(R + r)^{2}} = \\frac{${show(E)}^{2} \\times ${show(R)}}{${show(R.add(r))}^{2}} ${approx(P)} ${qty(P, "W")}.$$

**检验。** 由于 $R \\ne r$，它小于最大输出功率 $\\frac{E^{2}}{4r} = ${show(Pmax)}\\ \\mathrm{W}$。✓`,
        ),
      });
    }
    if (ask === "R")
      return quantityProblem({
        prompt: t(
          `A source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$ drives a variable resistor. At what resistance does the resistor take the most power?`,
          `电动势 $${qty(E, "V")}$、内阻 $${qty(r, "Ω")}$ 的电源接一个可变电阻。可变电阻取多大时，它获得的功率最大？`,
        ),
        answer: r,
        unit: "Ω",
        mistakes: [
          {
            value: r.mul(Q.of(2)),
            why: t("The power is largest when the external resistance equals the internal one.", "外电阻等于内阻时功率最大。"),
          },
          {
            value: r.div(Q.of(2)),
            why: t("The power is largest when the external resistance equals the internal one.", "外电阻等于内阻时功率最大。"),
          },
        ],
        solution: t(
          `The output $P = \\frac{E^{2}R}{(R + r)^{2}}$ is largest when the external resistance matches the internal one:

$$R = r = ${qty(r, "Ω")}.$$

**Check.** Then $P = \\frac{E^{2}}{4r} = \\frac{${show(E)}^{2}}{4 \\times ${show(r)}} = ${show(Pmax)}\\ \\mathrm{W}$, while $R = ${show(r.mul(Q.of(2)))}\\ \\Omega$ gives only $${show(
            E.mul(E)
              .mul(Q.of(2))
              .div(r.mul(Q.of(9))),
            3,
          )}\\ \\mathrm{W}$. ✓`,
          `输出功率 $P = \\frac{E^{2}R}{(R + r)^{2}}$ 在外电阻等于内阻时最大：

$$R = r = ${qty(r, "Ω")}.$$

**检验。** 这时 $P = \\frac{E^{2}}{4r} = \\frac{${show(E)}^{2}}{4 \\times ${show(r)}} = ${show(Pmax)}\\ \\mathrm{W}$，而 $R = ${show(r.mul(Q.of(2)))}\\ \\Omega$ 时只有 $${show(
            E.mul(E)
              .mul(Q.of(2))
              .div(r.mul(Q.of(9))),
            3,
          )}\\ \\mathrm{W}$。✓`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A source of emf $${qty(E, "V")}$ and internal resistance $${qty(r, "Ω")}$ drives a variable resistor. What is the largest power the source can deliver to it?`,
        `电动势 $${qty(E, "V")}$、内阻 $${qty(r, "Ω")}$ 的电源接一个可变电阻。电源的最大输出功率是多少？`,
      ),
      answer: Pmax,
      unit: "W",
      mistakes: [
        {
          value: E.mul(E).div(r),
          why: t(
            "At $R = r$ the current is $\\frac{E}{2r}$, so the power is $\\frac{E^{2}}{4r}$.",
            "$R = r$ 时电流为 $\\frac{E}{2r}$，功率为 $\\frac{E^{2}}{4r}$。",
          ),
        },
        {
          value: E.mul(E).div(r.mul(Q.of(2))),
          why: t(
            "Square the current $\\frac{E}{2r}$ fully: the power is $\\frac{E^{2}}{4r}$.",
            "电流 $\\frac{E}{2r}$ 要整体平方：功率为 $\\frac{E^{2}}{4r}$。",
          ),
        },
      ],
      solution: t(
        `The output is largest at $R = r = ${show(r)}\\ \\Omega$. Then $I = \\frac{E}{2r} = ${show(E.div(r.mul(Q.of(2))))}\\ \\mathrm{A}$ and

$$P_{\\max} = \\frac{E^{2}}{4r} = \\frac{${show(E)}^{2}}{4 \\times ${show(r)}} = ${qty(Pmax, "W")}.$$

**Check.** $I^{2}R = ${paren(E.div(r.mul(Q.of(2))))}^{2} \\times ${show(r)} = ${show(Pmax)}\\ \\mathrm{W}$, and the same is lost inside. ✓`,
        `外电阻 $R = r = ${show(r)}\\ \\Omega$ 时输出功率最大。这时 $I = \\frac{E}{2r} = ${show(E.div(r.mul(Q.of(2))))}\\ \\mathrm{A}$，

$$P_{\\max} = \\frac{E^{2}}{4r} = \\frac{${show(E)}^{2}}{4 \\times ${show(r)}} = ${qty(Pmax, "W")}.$$

**检验。** $I^{2}R = ${paren(E.div(r.mul(Q.of(2))))}^{2} \\times ${show(r)} = ${show(Pmax)}\\ \\mathrm{W}$，内部消耗的功率与之相同。✓`,
      ),
    });
  },
};

/** dynamicCircuits teaches how a circuit responds when one of its resistances changes. */
export const dynamicCircuits: TopicDef = {
  id: "dynamic-circuit-analysis",
  title: t("Changing Circuits", "闭合电路的动态分析"),
  summary: t(
    "Tell which meter readings rise or fall when a rheostat changes, use the rules for series and parallel parts, and find the largest power a source can deliver.",
    "判断滑动变阻器变化时各电表示数的增减，运用“串反并同”等规律，并求电源的最大输出功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["emf-and-internal-resistance", "combinations-of-resistors", "electrical-power"],
  encompasses: [{ topic: "emf-and-internal-resistance", weight: 0.3 }],
  intro: t(
    `Turn the volume knob of an old radio, or slide a dimmer switch, and a resistance changes. Everything else in the circuit responds: the current, the voltage at the source's terminals, the voltage across every part.

Because the source has internal resistance, even its terminal voltage moves. Reasoning in order, from the part that changes to the whole circuit and back, settles every reading without a single calculation.

In this lesson we follow changes through a circuit.`,
    `转动老式收音机的音量旋钮，或者推动调光开关，都是在改变一个电阻。电路中的其他量随之变化：电流、电源两端的电压、各部分的电压。

由于电源有内阻，连路端电压也会变化。按顺序推理，从变化的部分到整个电路再回到各部分，不用计算就能判断每个电表的示数。

这节课学习分析电路的动态变化。`,
  ),
  knowledgePoints: [metersWhenRChanges, dynamicRules, maximumPower],
};

// ---------------------------------------------------------------- converting a galvanometer

/** shuntSets are a galvanometer's full-scale current in mA and resistance in Ω, and the ammeter range wanted in A. */
const shuntSets = [
  ["1", "100", "0.6"],
  ["3", "30", "3"],
  ["2", "98", "0.1"],
  ["5", "95", "0.1"],
  ["10", "99", "1"],
  ["1", "200", "1"],
  ["2", "50", "0.6"],
  ["1", "120", "0.6"],
  ["0.5", "200", "0.1"],
  ["3", "100", "0.6"],
] as const;

const shuntResistor: KnowledgePointDef = {
  id: "galvanometer-to-ammeter",
  title: t("Making an ammeter: the shunt", "把电流计改装成电流表"),
  explanation: t(
    `A galvanometer of resistance $R_g$ reads full scale at a tiny current $I_g$. To measure up to a larger current $I$, connect a small **shunt** resistor $R_s$ **in parallel** with it to carry the rest, $I - I_g$. Both share the voltage $I_g R_g$, so

$$R_s = \\frac{I_g R_g}{I - I_g}.$$

To make a $1\\ \\mathrm{mA}$, $99\\ \\Omega$ galvanometer into a $0.1\\ \\mathrm{A}$ ammeter, $R_s = \\frac{0.001 \\times 99}{0.099} = 1\\ \\Omega$.

> **Watch out.** The shunt carries $I - I_g$, not $I$; and it goes in **parallel**.`,
    `电流计内阻为 $R_g$，满偏电流 $I_g$ 很小。要测量较大的电流 $I$，就给它**并联**一个小电阻 $R_s$（分流电阻）分担其余电流 $I - I_g$。两者电压都是 $I_g R_g$，所以

$$R_s = \\frac{I_g R_g}{I - I_g}.$$

把 $1\\ \\mathrm{mA}$、$99\\ \\Omega$ 的电流计改装成 $0.1\\ \\mathrm{A}$ 的电流表，$R_s = \\frac{0.001 \\times 99}{0.099} = 1\\ \\Omega$。

> **注意。** 分流电阻中的电流是 $I - I_g$，而不是 $I$；它要**并联**。`,
  ),
  generate(rng) {
    const [ig, rg, i] = rng.cycle(shuntSets);
    const Ig = p(ig).mul(milli);
    const Rg = p(rg);
    const I = p(i);
    const Ug = Ig.mul(Rg);
    const Rs = Ug.div(I.sub(Ig));
    return quantityProblem({
      prompt: t(
        `A galvanometer has resistance $${qty(Rg, "Ω")}$ and reads full scale at $${qty(p(ig), "mA")}$. What resistor must be connected in parallel with it to make an ammeter reading up to $${qty(I, "A")}$?`,
        `一个电流计内阻为 $${qty(Rg, "Ω")}$，满偏电流为 $${qty(p(ig), "mA")}$。要把它改装成量程为 $${qty(I, "A")}$ 的电流表，需要并联多大的电阻？`,
      ),
      answer: Rs,
      unit: "Ω",
      mistakes: [
        { value: Ug.div(I), why: t("The shunt carries only the rest of the current, $I - I_g$.", "分流电阻只通过其余的电流 $I - I_g$。") },
        {
          value: I.div(Ig).sub(Q.one).mul(Rg),
          why: t(
            "That is a series multiplier's rule; a shunt in parallel is small, $\\frac{R_g}{n - 1}$.",
            "那是串联分压电阻的规律；并联分流电阻很小，为 $\\frac{R_g}{n - 1}$。",
          ),
        },
      ],
      solution: t(
        `At full scale the galvanometer carries $I_g = ${show(Ig)}\\ \\mathrm{A}$ with $U_g = I_g R_g = ${show(Ug)}\\ \\mathrm{V}$ across it. The shunt carries the rest, $${show(I)} - ${show(Ig)} = ${show(I.sub(Ig))}\\ \\mathrm{A}$, at the same voltage:

$$R_s = \\frac{I_g R_g}{I - I_g} = \\frac{${show(Ug)}}{${show(I.sub(Ig))}} ${approx(Rs)} ${qty(Rs, "Ω")}.$$

**Check.** The shunt is much smaller than $R_g$, so most of the current takes it, as an ammeter needs: $\\frac{R_g}{R_s} = \\frac{I - I_g}{I_g} ${approx(I.sub(Ig).div(Ig))} ${show(I.sub(Ig).div(Ig))}$. ✓`,
        `满偏时电流计中电流 $I_g = ${show(Ig)}\\ \\mathrm{A}$，两端电压 $U_g = I_g R_g = ${show(Ug)}\\ \\mathrm{V}$。分流电阻通过其余电流 $${show(I)} - ${show(Ig)} = ${show(I.sub(Ig))}\\ \\mathrm{A}$，电压相同：

$$R_s = \\frac{I_g R_g}{I - I_g} = \\frac{${show(Ug)}}{${show(I.sub(Ig))}} ${approx(Rs)} ${qty(Rs, "Ω")}.$$

**检验。** 分流电阻远小于 $R_g$，大部分电流从它通过，正符合电流表的需要：$\\frac{R_g}{R_s} = \\frac{I - I_g}{I_g} ${approx(I.sub(Ig).div(Ig))} ${show(I.sub(Ig).div(Ig))}$。✓`,
      ),
    });
  },
};

/** multiplierSets are a galvanometer's full-scale current in mA and resistance in Ω, and the voltmeter range wanted in V. */
const multiplierSets = [
  ["1", "100", "3"],
  ["3", "30", "3"],
  ["2", "500", "10"],
  ["1", "200", "15"],
  ["5", "20", "15"],
  ["1", "1000", "3"],
  ["10", "10", "10"],
  ["2", "100", "6"],
  ["0.5", "200", "5"],
  ["1", "50", "1"],
] as const;

const multiplierResistor: KnowledgePointDef = {
  id: "galvanometer-to-voltmeter",
  title: t("Making a voltmeter: the multiplier", "把电流计改装成电压表"),
  explanation: t(
    `A galvanometer reads full scale with only $U_g = I_g R_g$ across it. To measure up to a larger voltage $U$, connect a large **multiplier** resistor $R_m$ **in series** with it to take the rest of the voltage. At full scale the current is $I_g$ through both:

$$R_m = \\frac{U}{I_g} - R_g.$$

To make a $1\\ \\mathrm{mA}$, $100\\ \\Omega$ galvanometer into a $3\\ \\mathrm{V}$ voltmeter, $R_m = \\frac{3}{0.001} - 100 = 2900\\ \\Omega$.

> **Watch out.** $\\frac{U}{I_g}$ is the **whole** meter's resistance; take away the galvanometer's own $R_g$.`,
    `电流计满偏时两端电压只有 $U_g = I_g R_g$。要测量较大的电压 $U$，就给它**串联**一个大电阻 $R_m$（分压电阻）分担其余电压。满偏时两者电流都是 $I_g$：

$$R_m = \\frac{U}{I_g} - R_g.$$

把 $1\\ \\mathrm{mA}$、$100\\ \\Omega$ 的电流计改装成 $3\\ \\mathrm{V}$ 的电压表，$R_m = \\frac{3}{0.001} - 100 = 2900\\ \\Omega$。

> **注意。** $\\frac{U}{I_g}$ 是改装后**整个**电表的电阻；要减去电流计自身的 $R_g$。`,
  ),
  generate(rng) {
    const [ig, rg, u] = rng.cycle(multiplierSets);
    const Ig = p(ig).mul(milli);
    const Rg = p(rg);
    const U = p(u);
    const Rm = U.div(Ig).sub(Rg);
    return quantityProblem({
      prompt: t(
        `A galvanometer has resistance $${qty(Rg, "Ω")}$ and reads full scale at $${qty(p(ig), "mA")}$. What resistor must be connected in series with it to make a voltmeter reading up to $${qty(U, "V")}$?`,
        `一个电流计内阻为 $${qty(Rg, "Ω")}$，满偏电流为 $${qty(p(ig), "mA")}$。要把它改装成量程为 $${qty(U, "V")}$ 的电压表，需要串联多大的电阻？`,
      ),
      answer: Rm,
      unit: "Ω",
      mistakes: [
        { value: U.div(Ig), why: t("That is the whole meter's resistance; take away $R_g$.", "那是整个电表的电阻；要减去 $R_g$。") },
        { value: U.div(p(ig)).sub(Rg), why: t("Turn milliamperes into amperes.", "毫安要化成安培。") },
      ],
      solution: t(
        `At full scale $I_g = ${show(Ig)}\\ \\mathrm{A}$ flows through the galvanometer and the multiplier together, with $${show(U)}\\ \\mathrm{V}$ across both. Their total resistance is $\\frac{U}{I_g} = ${show(U.div(Ig))}\\ \\Omega$, so

$$R_m = \\frac{U}{I_g} - R_g = ${show(U.div(Ig))} - ${show(Rg)} = ${qty(Rm, "Ω")}.$$

**Check.** $I_g(R_g + R_m) = ${show(Ig)} \\times ${show(U.div(Ig))} = ${show(U)}\\ \\mathrm{V}$. ✓`,
        `满偏时电流 $I_g = ${show(Ig)}\\ \\mathrm{A}$ 同时通过电流计和分压电阻，两者总电压为 $${show(U)}\\ \\mathrm{V}$。总电阻 $\\frac{U}{I_g} = ${show(U.div(Ig))}\\ \\Omega$，所以

$$R_m = \\frac{U}{I_g} - R_g = ${show(U.div(Ig))} - ${show(Rg)} = ${qty(Rm, "Ω")}.$$

**检验。** $I_g(R_g + R_m) = ${show(Ig)} \\times ${show(U.div(Ig))} = ${show(U)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

const meterFacts: readonly Fact[] = [
  {
    q: t("To turn a galvanometer into an ammeter with a larger range, what is added?", "把电流计改装成量程更大的电流表，需要怎样做？"),
    a: t("a small resistor in parallel", "并联一个小电阻"),
    wrong: [
      t("a large resistor in series", "串联一个大电阻"),
      t("a small resistor in series", "串联一个小电阻"),
      t("a large resistor in parallel", "并联一个大电阻"),
    ],
    why: t(
      "The extra current must bypass the galvanometer, so the resistor goes alongside it, and small, so it takes most of the current.",
      "多出的电流要绕过电流计，所以电阻要与它并联，而且要小，才能分走大部分电流。",
    ),
  },
  {
    q: t("To turn a galvanometer into a voltmeter, what is added?", "把电流计改装成电压表，需要怎样做？"),
    a: t("a large resistor in series", "串联一个大电阻"),
    wrong: [
      t("a small resistor in parallel", "并联一个小电阻"),
      t("a small resistor in series", "串联一个小电阻"),
      t("a large resistor in parallel", "并联一个大电阻"),
    ],
    why: t(
      "The extra voltage must be taken by something carrying the same current, so the resistor goes in series, and large, to take most of it.",
      "多出的电压要由通过同一电流的电阻分担，所以要串联，而且要大，才能分担大部分电压。",
    ),
  },
  {
    q: t("What is the resistance of an ideal ammeter?", "理想电流表的电阻是多少？"),
    a: t("zero", "零"),
    wrong: [
      t("infinite", "无穷大"),
      t("equal to the circuit's resistance", "等于电路的电阻"),
      t("about $1\\ \\mathrm{k\\Omega}$", "约 $1\\ \\mathrm{k\\Omega}$"),
    ],
    why: t(
      "An ammeter goes in series; to leave the current unchanged it should add no resistance.",
      "电流表串联在电路中；要不改变电流，它就不应增加电阻。",
    ),
  },
  {
    q: t("What is the resistance of an ideal voltmeter?", "理想电压表的电阻是多少？"),
    a: t("infinite", "无穷大"),
    wrong: [t("zero", "零"), t("equal to the resistor it measures", "等于被测电阻"), t("about $1\\ \\Omega$", "约 $1\\ \\Omega$")],
    why: t(
      "A voltmeter goes in parallel; to draw no current away from the circuit its resistance should be infinite.",
      "电压表并联在电路中；要不分走电流，它的电阻应为无穷大。",
    ),
  },
  {
    q: t(
      "A galvanometer of resistance $R_g$ is made into an ammeter $n$ times its range. What is the shunt resistance?",
      "把内阻为 $R_g$ 的电流计改装成量程为原来 $n$ 倍的电流表，分流电阻是多少？",
    ),
    a: t("$\\frac{R_g}{n - 1}$", "$\\frac{R_g}{n - 1}$"),
    wrong: [t("$\\frac{R_g}{n}$", "$\\frac{R_g}{n}$"), t("$(n - 1)R_g$", "$(n - 1)R_g$"), t("$nR_g$", "$nR_g$")],
    why: t(
      "The shunt carries $(n - 1)I_g$ at the galvanometer's voltage $I_g R_g$, so $R_s = \\frac{I_g R_g}{(n - 1)I_g}$.",
      "分流电阻通过 $(n - 1)I_g$，电压为 $I_g R_g$，所以 $R_s = \\frac{I_g R_g}{(n - 1)I_g}$。",
    ),
  },
  {
    q: t(
      "A galvanometer of resistance $R_g$ is made into a voltmeter $n$ times its full-scale voltage. What is the multiplier resistance?",
      "把内阻为 $R_g$ 的电流计改装成量程为其满偏电压 $n$ 倍的电压表，分压电阻是多少？",
    ),
    a: t("$(n - 1)R_g$", "$(n - 1)R_g$"),
    wrong: [t("$nR_g$", "$nR_g$"), t("$\\frac{R_g}{n - 1}$", "$\\frac{R_g}{n - 1}$"), t("$\\frac{R_g}{n}$", "$\\frac{R_g}{n}$")],
    why: t(
      "The whole meter has $nR_g$ at the same current; the galvanometer is $R_g$ of that, the multiplier the remaining $(n - 1)R_g$.",
      "同一电流下整个电表电阻为 $nR_g$；电流计占 $R_g$，分压电阻为其余的 $(n - 1)R_g$。",
    ),
  },
  {
    q: t(
      "After a galvanometer is made into an ammeter, what current flows through the galvanometer itself at full scale?",
      "电流计改装成电流表后，满偏时通过电流计本身的电流是多少？",
    ),
    a: t("still its own full-scale current $I_g$", "仍然是它的满偏电流 $I_g$"),
    wrong: [t("the new full-scale current", "改装后的量程电流"), t("zero", "零"), t("half the new full-scale current", "改装后量程的一半")],
    why: t(
      "The galvanometer itself is unchanged; the shunt carries the extra current, and the scale is simply relabelled.",
      "电流计本身没有改变；多出的电流由分流电阻承担，只是刻度重新标注。",
    ),
  },
  {
    q: t(
      "How does the resistance of the ammeter made from a galvanometer compare with the galvanometer's own resistance?",
      "由电流计改装成的电流表，其电阻与电流计自身电阻相比怎样？",
    ),
    a: t("it is smaller", "更小"),
    wrong: [t("it is larger", "更大"), t("it is the same", "相同"), t("it is zero exactly", "恰好为零")],
    why: t(
      "A resistor in parallel always lowers the resistance, below even the smaller of the two.",
      "并联电阻总使总电阻减小，比其中较小的还小。",
    ),
  },
  {
    q: t(
      "How does the resistance of the voltmeter made from a galvanometer compare with the galvanometer's own resistance?",
      "由电流计改装成的电压表，其电阻与电流计自身电阻相比怎样？",
    ),
    a: t("it is larger", "更大"),
    wrong: [t("it is smaller", "更小"), t("it is the same", "相同"), t("it is infinite exactly", "恰好为无穷大")],
    why: t("A resistor in series adds to the resistance: the meter's is $R_g + R_m$.", "串联电阻使总电阻增大：电表电阻为 $R_g + R_m$。"),
  },
  {
    q: t(
      "A voltmeter with a resistance not much larger than the resistor it measures is connected across it. How does its reading compare with the true voltage before it was connected?",
      "一个电阻不比被测电阻大多少的电压表并联在被测电阻两端。它的示数与接入前的真实电压相比怎样？",
    ),
    a: t("it is smaller", "偏小"),
    wrong: [t("it is larger", "偏大"), t("it is the same", "相同"), t("it is zero", "为零")],
    why: t(
      "The meter in parallel lowers the resistance of that part, so the part takes a smaller share of the voltage.",
      "电压表并联后，这部分的电阻减小，分得的电压也减小。",
    ),
  },
];

const meterRules: KnowledgePointDef = {
  id: "how-meters-are-made",
  title: t("How meters are made and how they behave", "电表的改装与电表的电阻"),
  explanation: t(
    `Both meters are built round a galvanometer:

- an **ammeter** has a small shunt in parallel, so its resistance is small: $\\frac{R_g}{n - 1}$ for $n$ times the range;
- a **voltmeter** has a large multiplier in series, so its resistance is large: $(n - 1)R_g$ added for $n$ times the full-scale voltage.

An ideal ammeter has zero resistance and an ideal voltmeter infinite resistance. Real meters disturb the circuit a little: a voltmeter in parallel lowers the resistance it measures across.

> **Watch out.** Converting a meter does not change the galvanometer: at full scale it still carries just $I_g$.`,
    `两种电表都是由电流计改装而成的：

- **电流表**并联一个小的分流电阻，所以电阻很小：量程扩大为 $n$ 倍时为 $\\frac{R_g}{n - 1}$；
- **电压表**串联一个大的分压电阻，所以电阻很大：量程扩大为满偏电压的 $n$ 倍时要串联 $(n - 1)R_g$。

理想电流表电阻为零，理想电压表电阻为无穷大。实际电表会稍微影响电路：电压表并联后，被测部分的电阻减小。

> **注意。** 改装并不改变电流计本身：满偏时通过它的仍然只是 $I_g$。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(meterFacts),
      t(
        "An ammeter is a galvanometer with a small resistor in parallel, a voltmeter one with a large resistor in series; the answer agrees.",
        "电流表是并联了小电阻的电流计，电压表是串联了大电阻的电流计；答案与此相符。",
      ),
    );
  },
};

/** ammetersAndVoltmeters teaches converting a galvanometer into an ammeter or a voltmeter. */
export const ammetersAndVoltmeters: TopicDef = {
  id: "ammeters-and-voltmeters",
  title: t("Converting a Galvanometer", "电表的改装"),
  summary: t(
    "Find the shunt that makes a galvanometer into an ammeter and the multiplier that makes it into a voltmeter, and explain the resistances of meters.",
    "求把电流计改装成电流表所需的分流电阻和改装成电压表所需的分压电阻，并说明电表电阻的特点。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["series-circuits", "parallel-circuits"],
  encompasses: [],
  intro: t(
    `Inside most dial meters is the same delicate part: a **galvanometer**, a coil that turns a needle across the whole scale for a current of a milliampere or less.

On its own it would be useless for a car battery or a mains circuit. Add a tiny resistor alongside it and it becomes an ammeter for amperes; add a large one in series and it becomes a voltmeter for hundreds of volts.

In this lesson we design meters of any range.`,
    `大多数指针式电表里都有同一个精密部件：**电流计**（表头），一个线圈，电流只要一毫安甚至更小，指针就能偏转到满刻度。

单独使用它，测不了汽车电池或家庭电路。给它并联一个很小的电阻，它就成了测安培级电流的电流表；串联一个大电阻，它就成了测几百伏电压的电压表。

这节课学习设计各种量程的电表。`,
  ),
  knowledgePoints: [shuntResistor, multiplierResistor, meterRules],
};

// ---------------------------------------------------------------- measuring emf and internal resistance

/** twoReadings are a cell's emf and internal resistance and two currents at which it was measured. */
const twoReadings = [
  ["3", "1", "0.2", "0.6"],
  ["1.5", "0.5", "0.2", "0.6"],
  ["6", "2", "0.5", "1"],
  ["4.5", "1.5", "0.4", "1"],
  ["3", "0.5", "0.4", "1.2"],
  ["1.5", "1", "0.1", "0.4"],
  ["9", "3", "0.5", "1.5"],
  ["2", "0.4", "0.5", "1.5"],
  ["6", "1", "1", "2"],
  ["1.5", "0.75", "0.2", "0.8"],
] as const;

const emfFromTwoReadings: KnowledgePointDef = {
  id: "emf-from-two-readings",
  title: t("Emf and internal resistance from two readings", "由两组数据求电动势和内阻"),
  explanation: t(
    `To measure a cell's emf and internal resistance, connect it to a rheostat, an ammeter in series and a voltmeter across the cell's terminals, and take readings at two settings. Each pair obeys $E = U + Ir$:

$$E = U_1 + I_1 r, \\qquad E = U_2 + I_2 r.$$

Subtracting, $r = \\frac{U_1 - U_2}{I_2 - I_1}$, and then $E = U_1 + I_1 r$.

> **Watch out.** The larger current goes with the **smaller** voltage; keep each reading paired.`,
    `测量电池的电动势和内阻，把它与滑动变阻器、电流表串联，电压表接在电池两端，在两个位置读数。每组数据都满足 $E = U + Ir$：

$$E = U_1 + I_1 r, \\qquad E = U_2 + I_2 r.$$

两式相减得 $r = \\frac{U_1 - U_2}{I_2 - I_1}$，再由 $E = U_1 + I_1 r$ 求 $E$。

> **注意。** 电流大时电压**小**；每组读数要对应起来。`,
  ),
  generate(rng) {
    const [e0, r0, i1, i2] = rng.cycle(twoReadings);
    const E = p(e0);
    const r = p(r0);
    const I1 = p(i1);
    const I2 = p(i2);
    const U1 = E.sub(I1.mul(r));
    const U2 = E.sub(I2.mul(r));
    const askE = rng.pick([true, false]);
    return quantityProblem({
      prompt: t(
        `In measuring a battery, when the ammeter reads $${qty(I1, "A")}$ the voltmeter across the battery reads $${qty(U1, "V")}$; when the ammeter reads $${qty(I2, "A")}$ it reads $${qty(U2, "V")}$. What is the battery's ${askE ? "emf" : "internal resistance"}?`,
        `测量一节电池时，电流表示数为 $${qty(I1, "A")}$ 时，接在电池两端的电压表示数为 $${qty(U1, "V")}$；电流表示数为 $${qty(I2, "A")}$ 时，电压表示数为 $${qty(U2, "V")}$。电池的${askE ? "电动势" : "内阻"}是多少？`,
      ),
      answer: askE ? E : r,
      unit: askE ? "V" : "Ω",
      mistakes: askE
        ? [
            {
              value: U1,
              why: t(
                "The voltmeter reads less than the emf while a current flows: $E = U + Ir$.",
                "有电流时电压表示数小于电动势：$E = U + Ir$。",
              ),
            },
            {
              value: U1.add(I1.mul(U1.div(I1))),
              why: t(
                "Find $r$ from the change in the readings, not from $\\frac{U}{I}$.",
                "$r$ 要由两组读数的变化求，而不是 $\\frac{U}{I}$。",
              ),
            },
          ]
        : [
            {
              value: U1.div(I1),
              why: t(
                "$\\frac{U}{I}$ is the external resistance; $r$ comes from the change, $\\frac{U_1 - U_2}{I_2 - I_1}$.",
                "$\\frac{U}{I}$ 是外电阻；$r$ 由变化量求，$\\frac{U_1 - U_2}{I_2 - I_1}$。",
              ),
            },
            {
              value: I2.sub(I1).div(U1.sub(U2)),
              why: t("It is the change in voltage over the change in current.", "是电压变化量除以电流变化量。"),
            },
          ],
      solution: t(
        `Both readings obey $E = U + Ir$: $E = ${show(U1)} + ${show(I1)}r$ and $E = ${show(U2)} + ${show(I2)}r$. Subtracting,

$$r = \\frac{U_1 - U_2}{I_2 - I_1} = \\frac{${show(U1)} - ${show(U2)}}{${show(I2)} - ${show(I1)}} = ${show(r)}\\ \\Omega${askE ? `,\\qquad E = ${show(U1)} + ${show(I1)} \\times ${show(r)} = ${qty(E, "V")}.` : "."}$$

**Check.** The second reading agrees: $${show(U2)} + ${show(I2)} \\times ${show(r)} = ${show(E)}\\ \\mathrm{V}$. ✓`,
        `两组读数都满足 $E = U + Ir$：$E = ${show(U1)} + ${show(I1)}r$，$E = ${show(U2)} + ${show(I2)}r$。两式相减，

$$r = \\frac{U_1 - U_2}{I_2 - I_1} = \\frac{${show(U1)} - ${show(U2)}}{${show(I2)} - ${show(I1)}} = ${show(r)}\\ \\Omega${askE ? `,\\qquad E = ${show(U1)} + ${show(I1)} \\times ${show(r)} = ${qty(E, "V")}.` : "."}$$

**检验。** 第二组读数也符合：$${show(U2)} + ${show(I2)} \\times ${show(r)} = ${show(E)}\\ \\mathrm{V}$。✓`,
      ),
    });
  },
};

/** dataLines are a cell's emf and internal resistance, the largest current measured and the voltage the U axis starts at. */
const dataLines = [
  ["1.5", "0.5", "0.6", "1"],
  ["1.5", "1", "0.5", "1"],
  ["1.6", "0.5", "0.6", "1"],
  ["3", "1.5", "0.6", "2"],
  ["3", "2", "0.5", "2"],
  ["1.5", "0.25", "0.8", "1.2"],
  ["1.4", "0.5", "0.6", "1"],
  ["3", "1", "0.6", "2"],
  ["1.5", "0.8", "0.5", "1"],
  ["3", "2.5", "0.4", "2"],
] as const;

const emfFromDataGraph: KnowledgePointDef = {
  id: "emf-from-a-graph-of-data",
  title: t("Reading the graph of measurements", "由实验图像求电动势和内阻"),
  explanation: t(
    `With many readings, plot $U$ against $I$ and draw the best straight line through the points, which averages out their scatter. Its intercept on the $U$ axis is $E$, and the size of its slope is $r$.

To spread the points out, the $U$ axis often **does not start at zero**. Then the line meets the $I$ axis at some current that is **not** the short-circuit current, and $r$ must be found from the slope:

$$r = \\frac{E - U}{I}$$

using a point on the line.

> **Watch out.** Check where the $U$ axis starts before reading the intercept on the $I$ axis.`,
    `测得多组数据后，画出 $U$–$I$ 图像，作一条尽量通过各点的直线，以减小偶然误差。直线在 $U$ 轴上的截距为 $E$，斜率的绝对值为 $r$。

为了使各点分散开，$U$ 轴往往**不从零开始**。这时直线与 $I$ 轴的交点**不是**短路电流，$r$ 要由斜率求出：

$$r = \\frac{E - U}{I}$$

取直线上的一点代入。

> **注意。** 读 $I$ 轴上的截距之前，先看 $U$ 轴从多少开始。`,
  ),
  generate(rng) {
    const [e0, r0, im, ym] = rng.cycle(dataLines);
    const E = p(e0);
    const r = p(r0);
    const Imax = p(im);
    const Uend = E.sub(Imax.mul(r));
    const askE = rng.pick([false, true, false]);
    const yMin = Number(ym);
    const steps = Math.round((Number(e0) - yMin) / 0.1) + 1;
    const pts = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].filter((x) => x < Imax.toNumber() - 0.01);
    const svg = graph(
      {
        xMax: Imax.toNumber(),
        xStep: 0.1,
        yMin,
        yMax: yMin + steps * 0.1,
        yStep: 0.1,
        xName: "I/A",
        yName: "U/V",
        yLabelEvery: steps > 8 ? 2 : 1,
      },
      [
        {
          kind: "line",
          points: [
            [0, Number(e0)],
            [Imax.toNumber(), Uend.toNumber()],
          ],
          accent: true,
        },
        ...pts.map((x, k) => ({
          kind: "point" as const,
          at: [x, Number(e0) - x * Number(r0) + (k % 2 === 0 ? 0.015 : -0.015)] as [number, number],
        })),
        { kind: "guide", at: [Imax.toNumber(), Uend.toNumber()] },
      ],
    );
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the readings taken in measuring a battery, the voltage $U$ across it against the current $I$, with the best straight line drawn through them. What is the battery's ${askE ? "emf" : "internal resistance"}?`,
          `图像是测量一节电池时得到的数据，电池两端电压 $U$ 随电流 $I$ 变化，并作出了拟合直线。电池的${askE ? "电动势" : "内阻"}是多少？`,
        ),
        answer: askE ? E : r,
        unit: askE ? "V" : "Ω",
        mistakes: askE
          ? [
              {
                value: Uend,
                why: t("The emf is where the line meets the $U$ axis, at $I = 0$.", "电动势是直线与 $U$ 轴的交点，即 $I = 0$ 处。"),
              },
            ]
          : [
              {
                value: E.div(Imax),
                why: t(
                  "The $U$ axis does not start at zero, so the line's end is not the short-circuit current; use the slope.",
                  "$U$ 轴不从零开始，直线的端点不是短路电流；要用斜率。",
                ),
              },
              {
                value: Uend.div(Imax),
                why: t(
                  "$\\frac{U}{I}$ at a point is the external resistance; $r$ is the slope, $\\frac{E - U}{I}$.",
                  "某点的 $\\frac{U}{I}$ 是外电阻；$r$ 是斜率，$\\frac{E - U}{I}$。",
                ),
              },
            ],
        solution: t(
          `The line meets the $U$ axis at $E = ${show(E)}\\ \\mathrm{V}$. ${
            askE
              ? `So the emf is $${qty(E, "V")}$.`
              : `At its marked end, $I = ${show(Imax)}\\ \\mathrm{A}$ and $U = ${show(Uend)}\\ \\mathrm{V}$, so

$$r = \\frac{E - U}{I} = \\frac{${show(E)} - ${show(Uend)}}{${show(Imax)}} = ${qty(r, "Ω")}.$$`
          }

**Check.** The $U$ axis starts at $${show(p(ym))}\\ \\mathrm{V}$, not zero, so ${askE ? "only the U-axis intercept gives E directly" : `$\\frac{${show(E)}}{${show(Imax)}}$ would be wrong; $E - Ir = ${show(E)} - ${show(Imax)} \\times ${show(r)} = ${show(Uend)}\\ \\mathrm{V}$ matches the line`}. ✓`,
          `直线与 $U$ 轴交于 $E = ${show(E)}\\ \\mathrm{V}$。${
            askE
              ? `所以电动势为 $${qty(E, "V")}$。`
              : `在标出的端点，$I = ${show(Imax)}\\ \\mathrm{A}$，$U = ${show(Uend)}\\ \\mathrm{V}$，所以

$$r = \\frac{E - U}{I} = \\frac{${show(E)} - ${show(Uend)}}{${show(Imax)}} = ${qty(r, "Ω")}.$$`
          }

**检验。** $U$ 轴从 $${show(p(ym))}\\ \\mathrm{V}$ 而不是从零开始，所以${askE ? "只有 U 轴上的截距直接给出 E" : `$\\frac{${show(E)}}{${show(Imax)}}$ 是错的；$E - Ir = ${show(E)} - ${show(Imax)} \\times ${show(r)} = ${show(Uend)}\\ \\mathrm{V}$ 与直线相符`}。✓`,
        ),
      }),
      figure: {
        svg,
        alt: t(
          `Measured points on a U–I graph whose U axis starts at ${ym} V, with a best straight line from ${e0} V at I = 0 down to ${show(Uend)} V at ${im} A, that end marked with dashed guides.`,
          `U 轴从 ${ym} V 开始的 U–I 图像上的实验数据点，以及拟合直线：I = 0 时为 ${e0} V，${im} A 时为 ${show(Uend)} V，该端点用虚线标出。`,
        ),
      },
    };
  },
};

const experimentFacts: readonly Fact[] = [
  {
    q: t(
      "In measuring a cell, the voltmeter is connected straight across the cell and the ammeter is outside it, in series with the rheostat. How do the measured emf and internal resistance compare with the true values?",
      "测量电池时，电压表直接接在电池两端，电流表在外面与滑动变阻器串联。测得的电动势和内阻与真实值相比怎样？",
    ),
    a: t("both are too small", "都偏小"),
    wrong: [
      t("both are too large", "都偏大"),
      t("the emf is right, the internal resistance too large", "电动势准确，内阻偏大"),
      t("both are exactly right", "都准确"),
    ],
    why: t(
      "The voltmeter draws a little current that the ammeter misses; in effect it measures the cell in parallel with the voltmeter, a smaller emf and resistance.",
      "电压表分走一点电流，电流表没有测到；实际测的是电池与电压表并联后的等效电源，电动势和内阻都偏小。",
    ),
  },
  {
    q: t(
      "In measuring a cell, the ammeter is connected next to the cell and the voltmeter across the cell and ammeter together. How do the results compare with the true values?",
      "测量电池时，电流表紧接电池，电压表接在电池和电流表两端。测得的结果与真实值相比怎样？",
    ),
    a: t("the emf is right, the internal resistance too large", "电动势准确，内阻偏大"),
    wrong: [
      t("both are too small", "都偏小"),
      t("both are too large", "都偏大"),
      t("the emf is too large, the internal resistance right", "电动势偏大，内阻准确"),
    ],
    why: t(
      "The ammeter's resistance is counted as part of the source: the measured $r$ is $r + R_A$, while the emf is unaffected.",
      "电流表的电阻被算作电源的一部分：测得的内阻为 $r + R_A$，电动势不受影响。",
    ),
  },
  {
    q: t(
      "Why is an old dry cell, rather than a new one, often used to measure internal resistance?",
      "测量内阻时为什么常用旧干电池而不用新的？",
    ),
    a: t("its larger internal resistance makes the terminal voltage change noticeably", "它的内阻较大，路端电压变化明显"),
    wrong: [
      t("its emf is larger", "它的电动势较大"),
      t("it gives a steadier current", "它的电流更稳定"),
      t("it has no internal resistance", "它没有内阻"),
    ],
    why: t(
      "With a tiny $r$ the voltage $U = E - Ir$ hardly changes, and the slope cannot be measured well.",
      "$r$ 很小时，$U = E - Ir$ 几乎不变，斜率测不准。",
    ),
  },
  {
    q: t(
      "Why should the current not be large, nor left on long, while measuring a cell?",
      "测量电池时，为什么电流不宜过大、通电时间不宜过长？",
    ),
    a: t("the cell's emf and internal resistance change as it is drained", "电池放电时电动势和内阻会发生变化"),
    wrong: [
      t("the ammeter would read backwards", "电流表会反偏"),
      t("the voltmeter would read zero", "电压表示数会为零"),
      t("the rheostat would become a conductor", "滑动变阻器会变成导体"),
    ],
    why: t(
      "A heavily drained cell polarises: its emf falls and its internal resistance rises, so the readings drift.",
      "电池大电流放电时会极化：电动势下降，内阻增大，读数随之漂移。",
    ),
  },
  {
    q: t(
      "Why is a straight line drawn through the plotted points rather than joining them up?",
      "为什么要作一条直线通过各数据点，而不是把它们连成折线？",
    ),
    a: t("to average out the random errors in the readings", "为了减小读数的偶然误差"),
    wrong: [
      t("to make the slope zero", "为了使斜率为零"),
      t("because joining them is not allowed", "因为不允许连接各点"),
      t("to remove the systematic error of the meters", "为了消除电表的系统误差"),
    ],
    why: t(
      "$U = E - Ir$ is a straight line; the best line through scattered points averages their random errors.",
      "$U = E - Ir$ 是直线；通过分散各点的最佳直线可以平均掉偶然误差。",
    ),
  },
  {
    q: t("On a U–I graph of measurements, where is the emf read?", "在实验得到的 U–I 图像中，电动势从哪里读出？"),
    a: t("the intercept of the line on the $U$ axis", "直线在 $U$ 轴上的截距"),
    wrong: [
      t("the intercept of the line on the $I$ axis", "直线在 $I$ 轴上的截距"),
      t("the slope of the line", "直线的斜率"),
      t("the area under the line", "直线下的面积"),
    ],
    why: t("At $I = 0$ nothing is lost inside, so $U = E$.", "$I = 0$ 时内部不损失电压，$U = E$。"),
  },
  {
    q: t(
      "On a U–I graph of measurements whose $U$ axis starts at $1.0\\ \\mathrm{V}$, what does the line's intercept on the $I$ axis give?",
      "在 $U$ 轴从 $1.0\\ \\mathrm{V}$ 开始的实验 U–I 图像中，直线在 $I$ 轴上的截距表示什么？",
    ),
    a: t("the current at which $U = 1.0\\ \\mathrm{V}$", "$U = 1.0\\ \\mathrm{V}$ 时的电流"),
    wrong: [t("the short-circuit current", "短路电流"), t("the emf", "电动势"), t("the internal resistance", "内阻")],
    why: t(
      "The $I$ axis is drawn at $U = 1.0\\ \\mathrm{V}$, not $U = 0$, so it does not show the short-circuit current.",
      "$I$ 轴画在 $U = 1.0\\ \\mathrm{V}$ 处而不是 $U = 0$ 处，所以交点不是短路电流。",
    ),
  },
  {
    q: t(
      "With only a resistance box and an ammeter, how can a cell's emf and internal resistance be found?",
      "只用电阻箱和电流表，怎样求电池的电动势和内阻？",
    ),
    a: t("from two settings, using $E = I(R + r)$ for each", "取两个阻值，对每组用 $E = I(R + r)$"),
    wrong: [
      t("from one setting, using $E = IR$", "取一个阻值，用 $E = IR$"),
      t("it cannot be done without a voltmeter", "没有电压表无法测量"),
      t("from $E = \\frac{I}{R}$", "用 $E = \\frac{I}{R}$"),
    ],
    why: t(
      "Each known $R$ with its current gives one equation $E = I(R + r)$; two equations give both unknowns.",
      "每个已知的 $R$ 和对应的电流给出一个方程 $E = I(R + r)$；两个方程解出两个未知量。",
    ),
  },
  {
    q: t(
      "With only a resistance box and a voltmeter across the cell, which equation is used for each reading?",
      "只用电阻箱和接在电池两端的电压表，每组读数用哪个方程？",
    ),
    a: t("$E = U + \\frac{U}{R}r$", "$E = U + \\frac{U}{R}r$"),
    wrong: [
      t("$E = U + Ur$", "$E = U + Ur$"),
      t("$E = \\frac{U}{R}$", "$E = \\frac{U}{R}$"),
      t("$E = U - \\frac{U}{R}r$", "$E = U - \\frac{U}{R}r$"),
    ],
    why: t(
      "The current is $\\frac{U}{R}$ through the box, so $E = U + Ir$ becomes $E = U + \\frac{U}{R}r$.",
      "通过电阻箱的电流为 $\\frac{U}{R}$，所以 $E = U + Ir$ 变为 $E = U + \\frac{U}{R}r$。",
    ),
  },
  {
    q: t(
      "Before closing the switch to measure a cell, where should the slider of the rheostat (connected as a variable resistor) be set?",
      "测量电池前，闭合开关之前，作限流用的滑动变阻器滑片应放在哪里？",
    ),
    a: t("where its resistance is largest", "使接入电阻最大的位置"),
    wrong: [
      t("where its resistance is zero", "使接入电阻为零的位置"),
      t("exactly in the middle", "正中间"),
      t("anywhere at all", "任意位置"),
    ],
    why: t(
      "Starting with the most resistance keeps the current small and protects the cell and the meters.",
      "从最大电阻开始可以使电流最小，保护电池和电表。",
    ),
  },
];

const experimentRules: KnowledgePointDef = {
  id: "measuring-emf-method-and-errors",
  title: t("The method and its errors", "实验方法与误差分析"),
  explanation: t(
    `The usual circuit puts the voltmeter straight across the cell and the ammeter in series with a rheostat. Because the voltmeter draws a little current the ammeter misses, both the measured $E$ and $r$ come out a little **small**. With the ammeter next to the cell instead, $E$ is right but the measured $r$ includes the ammeter's resistance and is **too large**; as $r$ is small, the first circuit is preferred.

Good practice: use an old cell with a noticeable $r$, keep the current small and brief, start with the rheostat at its largest, and draw the best straight line.

> **Watch out.** Errors from the meters' connection are **systematic**: more readings do not remove them.`,
    `常用电路把电压表直接接在电池两端，电流表与滑动变阻器串联。由于电压表分走一点电流而电流表没有测到，测得的 $E$ 和 $r$ 都**偏小**。若把电流表紧接电池，$E$ 准确，但测得的 $r$ 包含了电流表的电阻，**偏大**；由于 $r$ 本身很小，一般采用前一种电路。

实验要点：用内阻较明显的旧电池，电流要小、通电时间要短，开始时滑动变阻器调到最大，作最佳拟合直线。

> **注意。** 电表接法带来的误差是**系统误差**：多测几组也不能消除。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(experimentFacts),
      t(
        "Each reading obeys E = U + Ir, and the meters' own resistances explain the errors; the answer agrees.",
        "每组读数都满足 E = U + Ir，电表自身的电阻解释了误差；答案与此相符。",
      ),
    );
  },
};

/** measuringEmf teaches the experiment to measure a cell's emf and internal resistance. */
export const measuringEmf: TopicDef = {
  id: "measuring-emf-and-internal-resistance",
  title: t("Measuring Emf and Internal Resistance", "测量电源的电动势和内阻"),
  summary: t(
    "Find a cell's emf and internal resistance from two readings or from a graph of many, and explain the method and its errors.",
    "由两组数据或多组数据的图像求电池的电动势和内阻，并说明实验方法和误差。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["emf-and-internal-resistance"],
  encompasses: [{ topic: "emf-and-internal-resistance", weight: 0.3 }],
  intro: t(
    `A battery's label gives its emf, but not its internal resistance, and both change as it ages. With a voltmeter, an ammeter and a rheostat they can be measured in a few minutes.

Each setting of the rheostat gives a current and a terminal voltage. Two readings are enough in principle; many readings on a graph do better, and the graph shows both quantities at a glance.

In this lesson we carry out the measurement and judge its errors.`,
    `电池的标签上写着电动势，却没有写内阻，而且两者都会随电池老化而变化。用一个电压表、一个电流表和一个滑动变阻器，几分钟就能把它们测出来。

滑动变阻器每调到一个位置，就得到一组电流和路端电压。原则上两组数据就够了；多测几组画成图像效果更好，图像能直观地给出这两个量。

这节课进行这个测量，并分析它的误差。`,
  ),
  knowledgePoints: [emfFromTwoReadings, emfFromDataGraph, experimentRules],
};

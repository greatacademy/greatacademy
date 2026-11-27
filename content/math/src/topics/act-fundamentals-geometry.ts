import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Mark, type Point, Q, sketch } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";

// ACT Math Fundamentals, geometry: the midsegment of a trapezoid, the area covered by two crossing rectangular strips,
// and the diagonal and volume of a rectangular prism.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
): TopicDef {
  return {
    id,
    title,
    summary,
    prerequisites,
    encompasses: [],
    xp: 10,
    standards: standards.map((s) => `CCSS.${s}`),
    knowledgePoints,
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key writes a mistake's value so that equal values, whole or fractional, compare equal. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake of each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

// ---------------------------------------------------------------------------
// Trapezoid midsegment

/** trapezoidFigure draws trapezoid ABCD with bases AB and DC and midsegment EF, labeling the three lengths. */
function trapezoidFigure(top: string, bottom: string, middle: string): Figure {
  const [a, b, c, d]: [Point, Point, Point, Point] = [
    [0, 0],
    [8, 0],
    [6, 3.2],
    [2, 3.2],
  ];
  const [e, f]: [Point, Point] = [
    [1, 1.6],
    [7, 1.6],
  ];
  const marks: Mark[] = [
    { kind: "polygon", points: [a, b, c, d] },
    { kind: "segment", a: e, b: f, accent: true },
    { kind: "ticks", a, b: e, count: 1 },
    { kind: "ticks", a: e, b: d, count: 1 },
    { kind: "ticks", a: b, b: f, count: 2 },
    { kind: "ticks", a: f, b: c, count: 2 },
    { kind: "label", at: a, text: "A", dir: "sw" },
    { kind: "label", at: b, text: "B", dir: "se" },
    { kind: "label", at: c, text: "C", dir: "ne" },
    { kind: "label", at: d, text: "D", dir: "nw" },
    { kind: "label", at: e, text: "E", dir: "w" },
    { kind: "label", at: f, text: "F", dir: "e" },
    { kind: "side", a, b, text: bottom },
    { kind: "side", a: c, b: d, text: top },
    { kind: "label", at: [4, 1.6], text: middle, dir: "n" },
  ];
  return {
    svg: sketch(marks),
    alt: t(
      `Trapezoid ABCD with AB parallel to DC. E and F are the midpoints of legs AD and BC, and EF is the midsegment. AB is labeled ${bottom}, DC is labeled ${top} and EF is labeled ${middle}.`,
      `梯形 ABCD，AB 平行于 DC。E、F 分别是腰 AD、BC 的中点，EF 是中位线。AB 标为 ${bottom}，DC 标为 ${top}，EF 标为 ${middle}。`,
    ),
  };
}

/** findingTheLengthOfATrapezoidMidsegment uses the midsegment of a trapezoid, the average of the two bases. */
export const findingTheLengthOfATrapezoidMidsegment: TopicDef = {
  ...topic(
    "finding-the-length-of-a-trapezoid-midsegment",
    t("Finding the Length of a Trapezoid Midsegment", "求梯形中位线的长"),
    t(
      "Find the midsegment of a trapezoid as the average of its bases, and find a base from the midsegment and the other base.",
      "把梯形的中位线求为两底的平均数，并由中位线和一条底求另一条底。",
    ),
    ["properties-of-trapezoids"],
    ["HSG.CO.C.11"],
    [
      kp(
        "the-midsegment-from-the-bases",
        t("The midsegment from the bases", "由两底求中位线"),
        t(
          "The **midsegment** of a trapezoid joins the midpoints of its two legs. It is parallel to the bases, and its length is their average:\n\n$$EF = \\frac{AB + DC}{2}$$\n\nWith bases $10$ and $16$, the midsegment is $\\frac{10 + 16}{2} = 13$. It always lies between the two bases in length.\n\n> **Watch out.** Average the bases; do not subtract them. With bases $10$ and $16$, $16 - 10 = 6$ is shorter than both bases, while a midsegment must lie between them, as $13$ does.",
          "梯形的**中位线**连接两腰的中点。它平行于两底，长度等于两底的平均数：\n\n$$EF = \\frac{AB + DC}{2}$$\n\n两底为 $10$ 和 $16$ 时，中位线为 $\\frac{10 + 16}{2} = 13$。中位线的长度总在两底之间。\n\n> **注意。** 要求两底的平均数，不是相减。两底为 $10$ 和 $16$ 时，$16 - 10 = 6$ 比两条底都短，而中位线的长度必须在两底之间，$13$ 正是如此。",
        ),
        (rng) => {
          const top = rng.int(3, 18);
          const bottom = top + rng.int(2, 14);
          const answer = Q.of(top + bottom, 2);
          return {
            ...numberProblem({
              prompt: t(
                `In trapezoid $ABCD$, $AB \\parallel DC$, $DC = ${top}$ and $AB = ${bottom}$. $E$ and $F$ are the midpoints of legs $AD$ and $BC$. What is $EF$?`,
                `在梯形 $ABCD$ 中，$AB \\parallel DC$，$DC = ${top}$，$AB = ${bottom}$。$E$、$F$ 分别是腰 $AD$、$BC$ 的中点。$EF$ 是多少？`,
              ),
              answer,
              mistakes: [
                why(top + bottom, `This is the sum of the bases; the midsegment is half of it.`, `这是两底之和；中位线是它的一半。`),
                why(
                  bottom - top,
                  `This subtracts the bases; the midsegment is their average, between $${top}$ and $${bottom}$.`,
                  `这是两底相减；中位线是两底的平均数，在 $${top}$ 与 $${bottom}$ 之间。`,
                ),
                why(
                  Q.of(bottom - top, 2),
                  `This is half the difference of the bases, how far the midsegment is from each base, not its length.`,
                  `这是两底之差的一半，即中位线与每条底相差多少，而不是中位线的长。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: recall the midsegment.** $EF$ joins the midpoints of the legs, so its length is the average of the bases $AB = ${bottom}$ and $DC = ${top}$.\n\n**Step 2: average the bases.**${steps(`EF = \\frac{${bottom} + ${top}}{2} = ${answer.toLatex()}`)}**Check.** $${answer.toLatex()}$ lies between $${top}$ and $${bottom}$, the same distance $${Q.of(bottom - top, 2).toLatex()}$ from each.`,
                `**第一步：回忆中位线。** $EF$ 连接两腰的中点，所以它的长度是两底 $AB = ${bottom}$ 和 $DC = ${top}$ 的平均数。\n\n**第二步：求两底的平均数。**${steps(`EF = \\frac{${bottom} + ${top}}{2} = ${answer.toLatex()}`)}**检验。** $${answer.toLatex()}$ 在 $${top}$ 与 $${bottom}$ 之间，与两者都相差 $${Q.of(bottom - top, 2).toLatex()}$。`,
              ),
            }),
            figure: trapezoidFigure(`${top}`, `${bottom}`, "?"),
          };
        },
      ),
      kp(
        "a-base-from-the-midsegment",
        t("A base from the midsegment", "由中位线求底"),
        t(
          "If the midsegment and one base are known, double the midsegment and subtract the known base. With midsegment $13$ and base $10$: $\\frac{10 + x}{2} = 13$, so $10 + x = 26$ and $x = 16$. The other base is as far above the midsegment as the known base is below it: $13 + 3 = 16$.\n\n> **Watch out.** The gap is not the base: with midsegment $13$ and base $10$, $13 - 10 = 3$ is how far the midsegment is from each base; the other base is $2(13) - 10 = 16$.",
          "已知中位线和一条底时，把中位线乘 $2$ 再减去已知的底。中位线为 $13$、一条底为 $10$ 时：$\\frac{10 + x}{2} = 13$，所以 $10 + x = 26$，$x = 16$。另一条底比中位线大的部分，等于已知底比中位线小的部分：$13 + 3 = 16$。\n\n> **注意。** 差不是底：中位线为 $13$、一条底为 $10$ 时，$13 - 10 = 3$ 是中位线与每条底相差的量；另一条底是 $2(13) - 10 = 16$。",
        ),
        (rng) => {
          const top = rng.int(3, 18);
          const bottom = top + 2 * rng.int(1, 7);
          const middle = (top + bottom) / 2;
          const askTop = rng.bool();
          const [known, answer] = askTop ? [bottom, top] : [top, bottom];
          const [knownName, unknownName] = askTop ? ["AB", "DC"] : ["DC", "AB"];
          return {
            ...numberProblem({
              prompt: t(
                `In trapezoid $ABCD$, $AB \\parallel DC$ and $AB$ is the longer base. The midsegment $EF$, joining the midpoints of the legs, has length $${middle}$, and $${knownName} = ${known}$. What is $${unknownName}$?`,
                `在梯形 $ABCD$ 中，$AB \\parallel DC$，$AB$ 是较长的底。连接两腰中点的中位线 $EF$ 长 $${middle}$，$${knownName} = ${known}$。$${unknownName}$ 是多少？`,
              ),
              answer,
              mistakes: [
                why(
                  Q.of(middle + known, 2),
                  `This averages the midsegment with $${knownName}$; the midsegment is the average of the two bases, so solve $\\frac{${known} + ${unknownName}}{2} = ${middle}$.`,
                  `这是把中位线与 $${knownName}$ 求平均；中位线是两底的平均数，应解 $\\frac{${known} + ${unknownName}}{2} = ${middle}$。`,
                ),
                why(
                  Math.abs(middle - known),
                  `This is the gap $${Math.abs(middle - known)}$ between the midsegment and $${knownName}$; $${unknownName}$ is that far on the other side of the midsegment.`,
                  `这是中位线与 $${knownName}$ 之差 $${Math.abs(middle - known)}$；$${unknownName}$ 在中位线的另一侧，与它也相差这么多。`,
                ),
                why(
                  middle + known,
                  `This adds the midsegment and $${knownName}$; double the midsegment first, then subtract $${known}$.`,
                  `这是把中位线与 $${knownName}$ 相加；应先把中位线乘 $2$，再减去 $${known}$。`,
                ),
                why(
                  2 * middle + known,
                  `This adds $${known}$ to $2(${middle})$ instead of subtracting it.`,
                  `这里把 $${known}$ 加到 $2(${middle})$ 上，而应减去它。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: write the midsegment as the average of the bases.**${steps(`\\frac{${known} + ${unknownName}}{2} = ${middle}`)}**Step 2: double and subtract.**${steps(`${known} + ${unknownName} = ${2 * middle}`, `${unknownName} = ${answer}`)}**Check.** $\\frac{${known} + ${answer}}{2} = \\frac{${known + answer}}{2} = ${middle}$, and $${unknownName} = ${answer}$ is ${askTop ? "shorter" : "longer"} than $${knownName} = ${known}$, as it should be with $AB$ the longer base.`,
                `**第一步：把中位线写成两底的平均数。**${steps(`\\frac{${known} + ${unknownName}}{2} = ${middle}`)}**第二步：乘 $2$ 再相减。**${steps(`${known} + ${unknownName} = ${2 * middle}`, `${unknownName} = ${answer}`)}**检验。** $\\frac{${known} + ${answer}}{2} = \\frac{${known + answer}}{2} = ${middle}$，且 $${unknownName} = ${answer}$ ${askTop ? "短于" : "长于"} $${knownName} = ${known}$，符合 $AB$ 是较长底的条件。`,
              ),
            }),
            figure: askTop ? trapezoidFigure("?", `${bottom}`, `${middle}`) : trapezoidFigure(`${top}`, "?", `${middle}`),
          };
        },
      ),
    ],
  ),
  intro: t(
    "A trapezoid has bases $8$ and $14$. Its midsegment, the segment joining the midpoints of the legs, is the average of the bases: $\\frac{8 + 14}{2} = 11$.\n\nCheck: $11$ is $3$ more than $8$ and $3$ less than $14$, so it sits halfway between the bases.\n\nIn this lesson we find the midsegment of a trapezoid from its bases, and a base from the midsegment and the other base.",
    "一个梯形的两底为 $8$ 和 $14$。它的中位线（连接两腰中点的线段）等于两底的平均数：$\\frac{8 + 14}{2} = 11$。\n\n检验：$11$ 比 $8$ 大 $3$，比 $14$ 小 $3$，正好在两底的中间。\n\n本课我们由两底求梯形的中位线，并由中位线和一条底求另一条底。",
  ),
};

// ---------------------------------------------------------------------------
// Crossing strips

/** stripsFigure draws a w × h rectangle crossed by a horizontal strip of width a and a vertical strip of width b. */
function stripsFigure(w: number, h: number, a: number, b: number, shadeStrips: boolean): Figure {
  // Draw at a fixed shape so that the figure does not depend on the numbers beyond their labels.
  const [W, H, A, B] = [10, 6, 1.2, 1.4];
  const [x0, y0] = [3.6, 2.2];
  const rect: Point[] = [
    [0, 0],
    [W, 0],
    [W, H],
    [0, H],
  ];
  const hStrip: Point[] = [
    [0, y0],
    [W, y0],
    [W, y0 + A],
    [0, y0 + A],
  ];
  const vStrip: Point[] = [
    [x0, 0],
    [x0 + B, 0],
    [x0 + B, H],
    [x0, H],
  ];
  const corners: Point[][] = [
    [
      [0, 0],
      [x0, 0],
      [x0, y0],
      [0, y0],
    ],
    [
      [x0 + B, 0],
      [W, 0],
      [W, y0],
      [x0 + B, y0],
    ],
    [
      [0, y0 + A],
      [x0, y0 + A],
      [x0, H],
      [0, H],
    ],
    [
      [x0 + B, y0 + A],
      [W, y0 + A],
      [W, H],
      [x0 + B, H],
    ],
  ];
  const marks: Mark[] = [
    ...(shadeStrips
      ? [{ kind: "shade", points: hStrip } as const, { kind: "shade", points: vStrip } as const]
      : corners.map((points) => ({ kind: "shade", points }) as const)),
    { kind: "polygon", points: rect },
    { kind: "segment", a: [0, y0], b: [W, y0] },
    { kind: "segment", a: [0, y0 + A], b: [W, y0 + A] },
    { kind: "segment", a: [x0, 0], b: [x0, H] },
    { kind: "segment", a: [x0 + B, 0], b: [x0 + B, H] },
    { kind: "side", a: [0, 0], b: [W, 0], text: `${w}` },
    { kind: "side", a: [W, 0], b: [W, H], text: `${h}` },
    { kind: "side", a: [0, y0 + A], b: [0, y0], text: `${a}` },
    { kind: "side", a: [x0 + B, H], b: [x0, H], text: `${b}` },
  ];
  return {
    svg: sketch(marks),
    alt: t(
      `A ${w} by ${h} rectangle crossed by a horizontal strip ${a} wide running its full length and a vertical strip ${b} wide running its full height. ${shadeStrips ? "The two strips are shaded." : "The four corner pieces outside the strips are shaded."}`,
      `一个 ${w} × ${h} 的长方形，被一条宽 ${a}、贯穿全长的水平条带和一条宽 ${b}、贯穿全高的竖直条带穿过。${shadeStrips ? "两条条带被涂上阴影。" : "条带外的四个角块被涂上阴影。"}`,
    ),
  };
}

/** findingTheAreaCoveredByCrossingRectangularStrips finds the area of two crossing strips and of what they leave. */
export const findingTheAreaCoveredByCrossingRectangularStrips: TopicDef = {
  ...topic(
    "finding-the-area-covered-by-crossing-rectangular-strips",
    t("Finding the Area Covered by Crossing Rectangular Strips", "求交叉矩形条带覆盖的面积"),
    t(
      "Find the area covered by two perpendicular strips that cross a rectangle, counting the overlap once, and the area of the rectangle they leave uncovered.",
      "求穿过长方形的两条互相垂直的条带所覆盖的面积（重叠部分只计一次），以及它们未覆盖的面积。",
    ),
    ["area-of-rectangles-and-squares"],
    ["7.G.B.6"],
    [
      kp(
        "the-area-of-the-strips",
        t("The area of the strips", "条带的面积"),
        t(
          "A strip $a$ wide running the full length $w$ of a rectangle has area $aw$; a strip $b$ wide running the full height $h$ has area $bh$. Where they cross, an $a$ by $b$ rectangle is in both, so adding the strips counts it twice. The area covered is\n\n$$aw + bh - ab$$\n\nFor a $20$ by $12$ lawn with paths $2$ and $3$ wide: $2(20) + 3(12) - 2(3) = 70$.\n\n> **Watch out.** Adding the two strips counts the crossing twice: $2(20) + 3(12) = 76$ is $2(3) = 6$ too many.",
          "宽 $a$、贯穿长方形全长 $w$ 的条带面积为 $aw$；宽 $b$、贯穿全高 $h$ 的条带面积为 $bh$。两者交叉处有一个 $a \\times b$ 的长方形同时属于两条条带，把两条带面积相加会把它算两次。覆盖的面积为\n\n$$aw + bh - ab$$\n\n例如 $20 \\times 12$ 的草坪上有宽 $2$ 和 $3$ 的两条小路：$2(20) + 3(12) - 2(3) = 70$。\n\n> **注意。** 两条条带直接相加会把交叉处算两次：$2(20) + 3(12) = 76$ 多算了 $2(3) = 6$。",
        ),
        (rng) => {
          const [w, h] = [rng.int(12, 30), rng.int(8, 20)];
          const [a, b] = [rng.int(1, 5), rng.int(1, 5)];
          const answer = a * w + b * h - a * b;
          return {
            ...numberProblem({
              prompt: t(
                `A rectangular lawn is $${w}$ m long and $${h}$ m wide. A path $${a}$ m wide runs the full length of the lawn, and a path $${b}$ m wide runs the full width, crossing the first path. What is the total area of the paths?`,
                `一块长方形草坪长 $${w}$ 米、宽 $${h}$ 米。一条宽 $${a}$ 米的小路贯穿草坪全长，另一条宽 $${b}$ 米的小路贯穿草坪全宽，与第一条小路交叉。两条小路的总面积是多少？`,
              ),
              answer,
              unit: "m^2",
              mistakes: [
                why(
                  a * w + b * h,
                  `This counts the $${a}$ by $${b}$ crossing twice; subtract $${a * b}$ once.`,
                  `这把 $${a} \\times ${b}$ 的交叉处算了两次；要减去一次 $${a * b}$。`,
                ),
                why(
                  a * w + b * h - 2 * a * b,
                  `This subtracts the crossing twice; it belongs to the paths, so it is counted once.`,
                  `这把交叉处减了两次；它属于小路，应算一次。`,
                ),
                why(
                  (w - b) * (h - a),
                  `This is the lawn left uncovered, not the area of the paths.`,
                  `这是未被覆盖的草坪面积，而不是小路的面积。`,
                ),
                why(
                  a * h + b * w - a * b,
                  `This pairs each path with the wrong side: the $${a}$ m path runs the full length $${w}$ m, so its area is $${a}(${w})$.`,
                  `这里把小路和边配错了：宽 $${a}$ 米的小路贯穿全长 $${w}$ 米，面积是 $${a}(${w})$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: find the area of each path.** The paths have areas $${a}(${w}) = ${a * w}$ and $${b}(${h}) = ${b * h}$ m².\n\n**Step 2: count the crossing once.** The $${a}$ by $${b}$ crossing is in both paths, so subtract it once:${steps(`${a * w} + ${b * h} - ${a * b} = ${answer}`)}**Check.** The lawn left over fits into a $${w - b}$ by $${h - a}$ rectangle of area $${(w - b) * (h - a)}$, and $${w * h} - ${(w - b) * (h - a)} = ${answer}$.`,
                `**第一步：求每条小路的面积。** 两条小路的面积分别为 $${a}(${w}) = ${a * w}$ 和 $${b}(${h}) = ${b * h}$ 平方米。\n\n**第二步：交叉处只算一次。** $${a} \\times ${b}$ 的交叉处同时属于两条小路，减去一次：${steps(`${a * w} + ${b * h} - ${a * b} = ${answer}`)}**检验。** 剩下的草坪可拼成 $${w - b} \\times ${h - a}$ 的长方形，面积 $${(w - b) * (h - a)}$，而 $${w * h} - ${(w - b) * (h - a)} = ${answer}$。`,
              ),
            }),
            figure: stripsFigure(w, h, a, b, true),
          };
        },
      ),
      kp(
        "the-area-left-uncovered",
        t("The area left uncovered", "未覆盖的面积"),
        t(
          "The strips cut the rectangle into four corner pieces. Slide them together and they form one rectangle $w - b$ by $h - a$, so the uncovered area is\n\n$$(w - b)(h - a)$$\n\nSubtracting both strips from $wh$ without adding back the crossing removes the overlap twice. For the $20$ by $12$ lawn with paths $3$ (across the length) and $2$ (across the width): $(20 - 2)(12 - 3) = 162$.\n\n> **Watch out.** A strip along the length shortens the width: the path $3$ wide along the $20$ side leaves corners $12 - 3 = 9$ tall, so $(20 - 3)(12 - 2) = 170$ pairs the widths with the wrong sides.",
          "两条条带把长方形分成四个角块。把它们拼在一起，就成为一个 $(w - b) \\times (h - a)$ 的长方形，所以未覆盖的面积为\n\n$$(w - b)(h - a)$$\n\n如果从 $wh$ 中减去两条条带而不把交叉处加回来，重叠部分就被减了两次。例如 $20 \\times 12$ 的草坪，沿长的小路宽 $3$，沿宽的小路宽 $2$：$(20 - 2)(12 - 3) = 162$。\n\n> **注意。** 沿长方向的条带缩短的是宽：沿 $20$ 那条边、宽 $3$ 的小路使角块的高为 $12 - 3 = 9$，所以 $(20 - 3)(12 - 2) = 170$ 是把宽度配错了边。",
        ),
        (rng) => {
          const [w, h] = [rng.int(12, 30), rng.int(8, 20)];
          const [a, b] = [rng.int(1, 5), rng.int(1, 5)];
          const answer = (w - b) * (h - a);
          return {
            ...numberProblem({
              prompt: t(
                `A rectangular garden is $${w}$ ft long and $${h}$ ft wide. A walkway $${a}$ ft wide runs the full length of the garden, and a walkway $${b}$ ft wide runs the full width, crossing the first. The rest of the garden is planted. What area is planted?`,
                `一块长方形花园长 $${w}$ 英尺、宽 $${h}$ 英尺。一条宽 $${a}$ 英尺的走道贯穿花园全长，另一条宽 $${b}$ 英尺的走道贯穿花园全宽，与第一条交叉。花园其余部分种上植物。种植的面积是多少？`,
              ),
              answer,
              unit: "ft^2",
              mistakes: [
                why(
                  w * h - a * w - b * h,
                  `This subtracts both walkways from $${w * h}$ and so removes the $${a}$ by $${b}$ crossing twice; add $${a * b}$ back.`,
                  `这从 $${w * h}$ 中减去了两条走道，把 $${a} \\times ${b}$ 的交叉处减了两次；要把 $${a * b}$ 加回来。`,
                ),
                why(
                  (w - a) * (h - b),
                  `This pairs each walkway with the wrong side: the $${a}$ ft walkway runs along the length, so it shortens the width, $${h} - ${a}$.`,
                  `这里把走道和边配错了：宽 $${a}$ 英尺的走道沿长方向，缩短的是宽，即 $${h} - ${a}$。`,
                ),
                why(
                  w * h - a * b,
                  `This removes only the crossing; the whole of both walkways is not planted.`,
                  `这里只减去了交叉处；两条走道的全部都没有种植。`,
                ),
                why(
                  (w - b) * (h - a) + a * b,
                  `This adds the crossing to the planted area, but the crossing is walkway.`,
                  `这把交叉处加进了种植面积，但交叉处属于走道。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: find the size of the planted corners.** The walkway along the length shortens the width to $${h} - ${a} = ${h - a}$ ft; the walkway across shortens the length to $${w} - ${b} = ${w - b}$ ft.\n\n**Step 2: put the four corners together.** They fit into one rectangle $${w - b}$ ft by $${h - a}$ ft:${steps(`${w - b} \\times ${h - a} = ${answer}`)}**Check.** $${w * h} - (${a * w} + ${b * h} - ${a * b}) = ${answer}$.`,
                `**第一步：求种植角块的尺寸。** 沿长方向的走道把宽缩短为 $${h} - ${a} = ${h - a}$ 英尺；横穿的走道把长缩短为 $${w} - ${b} = ${w - b}$ 英尺。\n\n**第二步：把四个角块拼在一起。** 它们拼成一个 $${w - b}$ 英尺乘 $${h - a}$ 英尺的长方形：${steps(`${w - b} \\times ${h - a} = ${answer}`)}**检验。** $${w * h} - (${a * w} + ${b * h} - ${a * b}) = ${answer}$。`,
              ),
            }),
            figure: stripsFigure(w, h, a, b, false),
          };
        },
      ),
    ],
  ),
  intro: t(
    "A $30$ by $20$ field has a path $2$ wide along its length and a path $4$ wide across it. The paths cover $2(30) + 4(20) - 2(4) = 132$: the $2$ by $4$ crossing lies in both paths, so it is subtracted once.\n\nCheck: the four corners left fit into a $(30 - 4)$ by $(20 - 2)$ rectangle, $26 \\times 18 = 468$, and $600 - 468 = 132$.\n\nIn this lesson we find the area two crossing strips cover, counting their overlap once, and the area they leave uncovered.",
    "一块 $30 \\times 20$ 的场地上，有一条沿长方向、宽 $2$ 的小路和一条横穿、宽 $4$ 的小路。两条小路覆盖 $2(30) + 4(20) - 2(4) = 132$：$2 \\times 4$ 的交叉处同时属于两条小路，所以减去一次。\n\n检验：剩下的四个角块可拼成 $(30 - 4) \\times (20 - 2)$ 的长方形，$26 \\times 18 = 468$，而 $600 - 468 = 132$。\n\n本课我们求两条交叉条带覆盖的面积（重叠部分只计一次），以及它们未覆盖的面积。",
  ),
};

// ---------------------------------------------------------------------------
// Rectangular prisms

/** prismFigure draws a box with length, width and height labeled, and its space diagonal when diagonal is set. */
function prismFigure(l: string, w: string, h: string, diagonal: boolean): Figure {
  const [L, H, dx, dy] = [5, 3, 2, 1.3];
  const p = (x: number, y: number, back: boolean): Point => (back ? [x + dx, y + dy] : [x, y]);
  const front = [p(0, 0, false), p(L, 0, false), p(L, H, false), p(0, H, false)];
  const marks: Mark[] = [
    { kind: "polygon", points: front },
    { kind: "segment", a: p(0, H, false), b: p(0, H, true) },
    { kind: "segment", a: p(L, H, false), b: p(L, H, true) },
    { kind: "segment", a: p(L, 0, false), b: p(L, 0, true) },
    { kind: "segment", a: p(0, H, true), b: p(L, H, true) },
    { kind: "segment", a: p(L, 0, true), b: p(L, H, true) },
    { kind: "segment", a: p(0, 0, false), b: p(0, 0, true), dashed: true },
    { kind: "segment", a: p(0, 0, true), b: p(L, 0, true), dashed: true },
    { kind: "segment", a: p(0, 0, true), b: p(0, H, true), dashed: true },
    { kind: "side", a: p(0, 0, false), b: p(L, 0, false), text: l },
    { kind: "side", a: p(L, 0, false), b: p(L, 0, true), text: w },
    { kind: "side", a: p(0, H, false), b: p(0, 0, false), text: h },
    ...(diagonal
      ? ([
          { kind: "segment", a: p(0, 0, false), b: p(L, H, true), accent: true },
          { kind: "label", at: p(0, 0, false), text: "P", dir: "sw" },
          { kind: "label", at: p(L, H, true), text: "Q", dir: "ne" },
        ] as const)
      : []),
  ];
  return {
    svg: sketch(marks),
    alt: t(
      `A rectangular box with length ${l}, width ${w} and height ${h}.${diagonal ? " A diagonal runs through the inside of the box from corner P at the front bottom left to the opposite corner Q at the back top right." : ""}`,
      `一个长方体，长 ${l}、宽 ${w}、高 ${h}。${diagonal ? "一条对角线从前面左下角 P 穿过长方体内部，到达相对的后面右上角 Q。" : ""}`,
    ),
  };
}

/** quadruples are whole numbers l, w, h, d with l² + w² + h² = d². */
const quadruples: readonly (readonly [number, number, number, number])[] = [
  [1, 2, 2, 3],
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [4, 4, 7, 9],
  [2, 6, 9, 11],
  [6, 6, 7, 11],
  [3, 4, 12, 13],
  [2, 5, 14, 15],
  [2, 10, 11, 15],
  [8, 9, 12, 17],
  [6, 10, 15, 19],
];

/** reasoningFromARectangularPrism finds the space diagonal of a box and its volume from the areas of its faces. */
export const reasoningFromARectangularPrism: TopicDef = {
  ...topic(
    "reasoning-from-a-rectangular-prism",
    t("Reasoning From a Rectangular Prism", "由长方体进行推理"),
    t(
      "Find the diagonal through a rectangular prism from its three dimensions, and its volume from the areas of three faces that meet at a corner.",
      "由长方体的三个维度求穿过其内部的对角线，并由交于一个顶点的三个面的面积求其体积。",
    ),
    ["volumes-of-right-rectangular-prisms", "the-pythagorean-theorem"],
    ["HSG.GMD.A.3"],
    [
      kp(
        "the-diagonal-through-a-box",
        t("The diagonal through a box", "长方体的体对角线"),
        t(
          "The diagonal through a box with dimensions $l$, $w$ and $h$ is the hypotenuse of a right triangle whose legs are the height $h$ and the diagonal of the base, $\\sqrt{l^{2} + w^{2}}$. So its length is\n\n$$d = \\sqrt{l^{2} + w^{2} + h^{2}}$$\n\nFor a $2$ by $3$ by $6$ box: $d = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$. It is shorter than $l + w + h$, the length of a path along three edges.\n\n> **Watch out.** Take the square root at the end: for the $2$ by $3$ by $6$ box, $4 + 9 + 36 = 49$ is $d^{2}$; the diagonal is $\\sqrt{49} = 7$.",
          "长、宽、高为 $l$、$w$、$h$ 的长方体，其体对角线是一个直角三角形的斜边，这个三角形的两条直角边是高 $h$ 和底面对角线 $\\sqrt{l^{2} + w^{2}}$。所以体对角线长为\n\n$$d = \\sqrt{l^{2} + w^{2} + h^{2}}$$\n\n例如 $2 \\times 3 \\times 6$ 的长方体：$d = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$。它比沿三条棱走的路径长 $l + w + h$ 短。\n\n> **注意。** 最后要开平方：对 $2 \\times 3 \\times 6$ 的长方体，$4 + 9 + 36 = 49$ 是 $d^{2}$；对角线是 $\\sqrt{49} = 7$。",
        ),
        (rng) => {
          const k = rng.int(1, 3);
          const q = rng.pick(quadruples);
          const [l, w, h] = rng.shuffle(q.slice(0, 3)).map((v) => v * k) as [number, number, number];
          const diagonal = q[3] * k;
          return {
            ...numberProblem({
              prompt: t(
                `A rectangular box is $${l}$ cm long, $${w}$ cm wide and $${h}$ cm tall. What is the length of the diagonal $PQ$ from one corner through the inside of the box to the opposite corner?`,
                `一个长方体盒子长 $${l}$ 厘米、宽 $${w}$ 厘米、高 $${h}$ 厘米。从一个顶点穿过盒子内部到相对顶点的对角线 $PQ$ 有多长？`,
              ),
              answer: diagonal,
              unit: "cm",
              mistakes: [
                why(
                  l + w + h,
                  `This is the length of a path along three edges, $${l} + ${w} + ${h}$; the diagonal cuts straight through and is shorter.`,
                  `这是沿三条棱走的路径长 $${l} + ${w} + ${h}$；对角线直穿内部，比它短。`,
                ),
                why(
                  diagonal * diagonal,
                  `This is $PQ^{2} = ${diagonal * diagonal}$; take the square root.`,
                  `这是 $PQ^{2} = ${diagonal * diagonal}$；还要开平方。`,
                ),
                why(
                  Math.max(l, w, h) + 1,
                  `This is only one more than the longest edge, $${Math.max(l, w, h)}$; compute $\\sqrt{${l}^{2} + ${w}^{2} + ${h}^{2}}$ instead of estimating.`,
                  `这只比最长的棱 $${Math.max(l, w, h)}$ 多 $1$；要计算 $\\sqrt{${l}^{2} + ${w}^{2} + ${h}^{2}}$，而不是估计。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the diagonal of the base.** The base is $${l}$ by $${w}$, so its diagonal is $\\sqrt{${l}^{2} + ${w}^{2}} = \\sqrt{${l * l + w * w}}$.\n\n**Step 2: add the height.** That diagonal and the height $${h}$ are the legs of a right triangle with hypotenuse $PQ$:${steps(`PQ = \\sqrt{${l}^{2} + ${w}^{2} + ${h}^{2}} = \\sqrt{${diagonal * diagonal}} = ${diagonal}`)}**Check.** $${diagonal}^{2} = ${diagonal * diagonal} = ${l * l} + ${w * w} + ${h * h}$, and $${diagonal}$ is less than $${l} + ${w} + ${h} = ${l + w + h}$.`,
                `**第一步：底面的对角线。** 底面是 $${l} \\times ${w}$，对角线为 $\\sqrt{${l}^{2} + ${w}^{2}} = \\sqrt{${l * l + w * w}}$。\n\n**第二步：加上高。** 这条对角线和高 $${h}$ 是以 $PQ$ 为斜边的直角三角形的两条直角边：${steps(`PQ = \\sqrt{${l}^{2} + ${w}^{2} + ${h}^{2}} = \\sqrt{${diagonal * diagonal}} = ${diagonal}`)}**检验。** $${diagonal}^{2} = ${diagonal * diagonal} = ${l * l} + ${w * w} + ${h * h}$，且 $${diagonal}$ 小于 $${l} + ${w} + ${h} = ${l + w + h}$。`,
              ),
            }),
            figure: prismFigure(`${l}`, `${w}`, `${h}`, true),
          };
        },
      ),
      kp(
        "the-volume-from-three-faces",
        t("The volume from three faces", "由三个面求体积"),
        t(
          "If three faces of a box that meet at a corner have areas $lw$, $wh$ and $lh$, their product is $(lw)(wh)(lh) = (lwh)^{2}$, the square of the volume. So the volume is the square root of the product of the three face areas. With faces $6$, $12$ and $8$: $\\sqrt{6 \\cdot 12 \\cdot 8} = \\sqrt{576} = 24$. Alternatively find the edges: $l = 2$, $w = 3$, $h = 4$ give these areas.\n\n> **Watch out.** The product of the faces is the square of the volume: with faces $6$, $12$ and $8$, $576$ is $(lwh)^{2}$, and the volume is $\\sqrt{576} = 24$.",
          "若长方体交于一个顶点的三个面面积为 $lw$、$wh$、$lh$，它们的积为 $(lw)(wh)(lh) = (lwh)^{2}$，即体积的平方。所以体积等于三个面面积之积的平方根。例如三个面为 $6$、$12$、$8$：$\\sqrt{6 \\cdot 12 \\cdot 8} = \\sqrt{576} = 24$。也可以先求棱长：$l = 2$、$w = 3$、$h = 4$ 正好给出这些面积。\n\n> **注意。** 三个面面积之积是体积的平方：三个面为 $6$、$12$、$8$ 时，$576$ 是 $(lwh)^{2}$，体积是 $\\sqrt{576} = 24$。",
        ),
        (rng) => {
          const [l, w, h] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 9)];
          const [front, side, top] = [l * h, w * h, l * w];
          const volume = l * w * h;
          return {
            ...numberProblem({
              prompt: t(
                `Three faces of a rectangular box that meet at one corner have areas $${front}$ in², $${side}$ in² and $${top}$ in². What is the volume of the box?`,
                `一个长方体盒子交于同一顶点的三个面的面积分别为 $${front}$ 平方英寸、$${side}$ 平方英寸和 $${top}$ 平方英寸。盒子的体积是多少？`,
              ),
              answer: volume,
              unit: "in^3",
              mistakes: [
                why(
                  front * side * top,
                  `This is the product of the faces, $(lwh)^{2}$; the volume is its square root.`,
                  `这是三个面面积之积，即 $(lwh)^{2}$；体积是它的平方根。`,
                ),
                why(
                  front + side + top,
                  `This adds the face areas, which is half the surface area, not the volume.`,
                  `这是把三个面面积相加，得到的是表面积的一半，不是体积。`,
                ),
                why(
                  2 * (front + side + top),
                  `This is the surface area of the box, $2(${front} + ${side} + ${top})$, not its volume.`,
                  `这是盒子的表面积 $2(${front} + ${side} + ${top})$，不是体积。`,
                ),
                why(
                  volume * 2,
                  `This is twice the volume; the square root of the product already gives $lwh$.`,
                  `这是体积的 $2$ 倍；乘积的平方根已经就是 $lwh$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: multiply the three face areas.** Each edge appears in two faces, so the product is the square of the volume:${steps(`(lh)(wh)(lw) = (lwh)^{2}`)}**Step 2: take the square root.**${steps(`lwh = \\sqrt{${front} \\cdot ${side} \\cdot ${top}} = \\sqrt{${front * side * top}} = ${volume}`)}**Check.** Edges of $${l}$, $${w}$ and $${h}$ in give the faces $${l} \\cdot ${h} = ${front}$, $${w} \\cdot ${h} = ${side}$ and $${l} \\cdot ${w} = ${top}$, and $${l} \\cdot ${w} \\cdot ${h} = ${volume}$.`,
                `**第一步：把三个面面积相乘。** 每条棱都出现在两个面中，所以乘积是体积的平方：${steps(`(lh)(wh)(lw) = (lwh)^{2}`)}**第二步：开平方。**${steps(`lwh = \\sqrt{${front} \\cdot ${side} \\cdot ${top}} = \\sqrt{${front * side * top}} = ${volume}`)}**检验。** 棱长为 $${l}$、$${w}$、$${h}$ 英寸时，三个面为 $${l} \\cdot ${h} = ${front}$、$${w} \\cdot ${h} = ${side}$、$${l} \\cdot ${w} = ${top}$，且 $${l} \\cdot ${w} \\cdot ${h} = ${volume}$。`,
              ),
            }),
            figure: prismFigure("l", "w", "h", false),
          };
        },
      ),
    ],
  ),
  intro: t(
    "A box is $3$ by $4$ by $12$. The diagonal of its $3$ by $4$ base is $\\sqrt{9 + 16} = 5$, and that diagonal with the height $12$ forms a right triangle, so the diagonal through the box is $\\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$.\n\nCheck: $5$, $12$, $13$ is a right triangle, since $25 + 144 = 169$, and $13$ is less than $3 + 4 + 12 = 19$.\n\nIn this lesson we find the diagonal through a rectangular prism from its dimensions, and its volume from the areas of three faces that meet at a corner.",
    "一个长方体为 $3 \\times 4 \\times 12$。它 $3 \\times 4$ 的底面对角线为 $\\sqrt{9 + 16} = 5$，这条对角线与高 $12$ 构成直角三角形，所以体对角线为 $\\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$。\n\n检验：$5$、$12$、$13$ 构成直角三角形，因为 $25 + 144 = 169$；且 $13$ 小于 $3 + 4 + 12 = 19$。\n\n本课我们由长方体的三个维度求体对角线，并由交于一个顶点的三个面的面积求体积。",
  ),
};

/** actFundamentalsGeometryTopics are the ACT Math Fundamentals geometry topics. */
export const actFundamentalsGeometryTopics: TopicDef[] = [
  findingTheLengthOfATrapezoidMidsegment,
  findingTheAreaCoveredByCrossingRectangularStrips,
  reasoningFromARectangularPrism,
];

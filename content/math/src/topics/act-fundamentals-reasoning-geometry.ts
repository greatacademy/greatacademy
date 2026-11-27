import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { same, t } from "@ga/content";
import { plane, Q } from "@ga/subject-math";

import { type Label, type Pt, rectFigure, ringFigure, sceneFigure, sectorFigure, squareCircleFigure } from "../exam-figures.ts";
import { numberProblem, steps, why } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { pickChoice } from "./grade-4-fractions.ts";

// ACT Math Fundamentals, reasoning in geometry: estimating from figures drawn to scale, angles along a line, rigid
// motions, right triangles joined along a side, corresponding parts, measures recovered from other measures, and
// circles with a second condition.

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

/** withFigure attaches a figure to a problem. */
const withFigure = (p: Problem, figure: Figure): Problem => ({ ...p, figure });

/** fr writes a reduced fraction in LaTeX. */
const fr = (n: number, d: number) => Q.of(n, d).toLatex();

/** deg writes a degree measure. */
const deg = (v: number | string) => `${v}^{\\circ}`;

/** rad converts degrees to radians. */
const rad = (d: number) => (d * Math.PI) / 180;

/** polar is the point at a distance and a direction from the origin. */
const polar = (r: number, d: number): Pt => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key writes a mistake's value so that equal values, whole or fractional, compare equal. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake of each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

/** because gives the reason for a wrong option. */
const because = (option: Text, en: string, zh: string): Reason => [option.en, en, zh];

/** shown reads the number written in an option such as $12$. */
const shown = (option: Text) => Number(option.en.replace(/\$/g, ""));

/** lengthOptions lists a measure and three others well apart from it, so that an estimate from the figure decides. */
function lengthOptions(answer: number, unit: number): { readonly correct: Text; readonly wrong: readonly Text[] } {
  const others = [answer + 2 * unit, answer + 4 * unit, answer - 2 * unit, answer - 4 * unit, answer + 6 * unit].filter((v) => v > 0);
  return { correct: same(`$${answer}$`), wrong: others.slice(0, 3).map((v) => same(`$${v}$`)) };
}

// ---------------------------------------------------------------------------
// Estimating lengths

/** segmentFigure draws a segment with named points at the given positions, labeling one part with a length. */
function segmentFigure(xs: readonly number[], from: number, to: number, label: string): Figure {
  const names = ["A", "B", "C", "D", "E"];
  const end = xs[xs.length - 1] as number;
  const top = end * 0.04;
  return sceneFigure({
    shapes: [
      {
        pts: [
          [0, 0],
          [end, 0],
        ],
      },
      ...xs.map((x): { pts: readonly Pt[] } => ({
        pts: [
          [x, -top],
          [x, top],
        ],
      })),
    ],
    labels: [
      ...xs.map((x, i) => ({ at: [x, top] as Pt, text: names[i] as string, from: [x, -end] as Pt, by: 14 })),
      {
        at: [((xs[from] as number) + (xs[to] as number)) / 2, -top],
        text: label,
        from: [(xs[from] as number) / 2 + (xs[to] as number) / 2, end],
        by: 14,
      },
    ],
  });
}

/** estimatingSegmentLengthsFromOtherLengthsInAFigure estimates lengths by comparing them with a labeled length. */
export const estimatingSegmentLengthsFromOtherLengthsInAFigure: TopicDef = {
  ...topic(
    "estimating-segment-lengths-from-other-lengths-in-a-figure",
    t("Estimating Segment Lengths From Other Lengths in a Figure", "由图中其他长度估计线段长"),
    t(
      "Use a labeled length in a figure drawn to scale as a ruler, to estimate an unlabeled segment or a measure that depends on one.",
      "把按比例绘制的图中已标出的长度当作尺子，估计未标出的线段或依赖它的量。",
    ),
    ["the-segment-addition-postulate"],
    ["7.G.A.1"],
    [
      kp(
        "comparing-a-segment-with-a-labeled-one",
        t("Comparing a segment with a labeled one", "把线段与已标出的线段比较"),
        t(
          "When a figure is drawn to scale, a labeled segment acts as a ruler. Ask how many copies of it would fit along the segment you want, then multiply. If $AB = 10$ and $BC$ looks about two and a half times as long, then $BC$ is about $25$. The answer choices are far enough apart that a careful comparison decides.\n\n> **Watch out.** A shorter segment has a smaller length: if $AB = 10$ and $BC$ looks about half as long, $BC$ is about $5$, not $20$.",
          "图按比例绘制时，已标出的线段就像一把尺子。看所求线段大约能放下几段它，再相乘。若 $AB = 10$，而 $BC$ 看起来约为它的两倍半，则 $BC$ 约为 $25$。选项相差较大，仔细比较就能判断。\n\n> **注意。** 较短的线段长度较小：若 $AB = 10$，而 $BC$ 看起来约为它的一半，则 $BC$ 约为 $5$，不是 $20$。",
        ),
        (rng) => {
          const unit = rng.pick([4, 6, 8, 10, 12, 14, 16, 18, 20]);
          const k = rng.pick([1, 2, 3, 4]);
          const half = rng.pick([0, 1]);
          const shownHalf = k * 2 + half;
          const answer = (unit * shownHalf) / 2;
          const { correct, wrong } = lengthOptions(answer, unit / 2);
          const asked = rng.bool();
          const xs = asked ? [0, unit, unit + answer] : [0, answer, answer + unit];
          const [givenA, givenB, askA, askB] = asked ? ["A", "B", "B", "C"] : ["B", "C", "A", "B"];
          const reasons = wrong.map((o) =>
            because(
              o,
              `A length of $${shown(o)}$ would make $\\overline{${askA}${askB}}$ $${fr(shown(o), unit)}$ times as long as $\\overline{${givenA}${givenB}}$; in the figure it is about $${fr(shownHalf, 2)}$ times as long.`,
              `长度为 $${shown(o)}$ 时，$\\overline{${askA}${askB}}$ 应是 $\\overline{${givenA}${givenB}}$ 的 $${fr(shown(o), unit)}$ 倍；而图中约为 $${fr(shownHalf, 2)}$ 倍。`,
            ),
          );
          return withFigure(
            reasoned(
              pickChoice(
                rng,
                t(
                  `In the figure, drawn to scale, $${givenA}${givenB} = ${unit}$. Which value is closest to the length of $\\overline{${askA}${askB}}$?`,
                  `图按比例绘制，$${givenA}${givenB} = ${unit}$。下列哪个值最接近 $\\overline{${askA}${askB}}$ 的长度？`,
                ),
                correct,
                wrong,
                t(
                  `**Step 1: use the labeled segment as a ruler.** $\\overline{${askA}${askB}}$ is about $${fr(shownHalf, 2)}$ times as long as $\\overline{${givenA}${givenB}}$.\n\n**Step 2: multiply.** $${fr(shownHalf, 2)} \\cdot ${unit} = ${answer}$.\n\n**Check.** $${answer} \\div ${unit} = ${fr(shownHalf, 2)}$, and about that many copies of $\\overline{${givenA}${givenB}}$ fit along $\\overline{${askA}${askB}}$ in the figure.`,
                  `**第一步：把已标出的线段当作尺子。** $\\overline{${askA}${askB}}$ 约为 $\\overline{${givenA}${givenB}}$ 的 $${fr(shownHalf, 2)}$ 倍。\n\n**第二步：相乘。** $${fr(shownHalf, 2)} \\cdot ${unit} = ${answer}$。\n\n**检验。** $${answer} \\div ${unit} = ${fr(shownHalf, 2)}$，图中 $\\overline{${askA}${askB}}$ 上大约能放下这么多段 $\\overline{${givenA}${givenB}}$。`,
                ),
              ),
              reasons,
            ),
            asked ? segmentFigure(xs, 0, 1, `${unit}`) : segmentFigure(xs, 1, 2, `${unit}`),
          );
        },
      ),
      kp(
        "estimating-a-measure-that-depends-on-a-length",
        t("Estimating a measure that depends on a length", "估计依赖长度的量"),
        t(
          "Some questions need the estimate as a step. For the area of a rectangle whose width is labeled, first compare the length with the width to estimate the length, and then use the area formula. A rectangle of width $6$ and length about twice that has an area near $6 \\cdot 12 = 72$.\n\n> **Watch out.** For that rectangle the perimeter is about $2(12 + 6) = 36$, not $12 + 6 = 18$: all four sides count.",
          "有些题目把估计作为一步。求已标出宽的长方形面积时，先把长与宽比较以估计长，再用面积公式。宽为 $6$、长约为宽两倍的长方形，面积约为 $6 \\cdot 12 = 72$。\n\n> **注意。** 这个长方形的周长约为 $2(12 + 6) = 36$，不是 $12 + 6 = 18$：四条边都要算。",
        ),
        (rng) => {
          const w = rng.pick([4, 5, 6, 7, 8, 9, 10, 12]);
          const k = rng.pick([2, 3]);
          const l = w * k;
          const area = rng.bool();
          const answer = area ? l * w : 2 * (l + w);
          const step = area ? w * w : 2 * w;
          const others = [answer + step, answer + 2 * step, answer - step, answer + 3 * step].filter((v) => v > 0);
          const reasons = others.slice(0, 3).map((v) => {
            const times = k + (v - answer) / step;
            return because(
              same(`$${v}$`),
              `This needs a longer side of about $${l + (v - answer) / (area ? w : 2)}$, ${times === 1 ? "equal to the shorter side" : `$${times}$ times the shorter side`}; in the figure it looks about $${k}$ times as long.`,
              `这需要较长边约为 $${l + (v - answer) / (area ? w : 2)}$，${times === 1 ? "与较短边相等" : `是较短边的 $${times}$ 倍`}；而图中看起来约为 $${k}$ 倍。`,
            );
          });
          return withFigure(
            reasoned(
              pickChoice(
                rng,
                t(
                  `In the rectangle, drawn to scale, the shorter side is $${w}$. Which value is closest to the ${area ? "area" : "perimeter"} of the rectangle?`,
                  `长方形按比例绘制，较短边为 $${w}$。下列哪个值最接近这个长方形的${area ? "面积" : "周长"}？`,
                ),
                same(`$${answer}$`),
                others.slice(0, 3).map((v) => same(`$${v}$`)),
                t(
                  `**Step 1: estimate the longer side.** It looks about $${k}$ times the shorter one, so it is about $${l}$.\n\n**Step 2: the ${area ? "area" : "perimeter"}.** ${area ? `$${l} \\cdot ${w} = ${answer}$.` : `$2(${l} + ${w}) = ${answer}$.`}\n\n**Check.** $${l} \\div ${w} = ${k}$, so about $${k}$ copies of the shorter side fit along the longer side, as in the figure.`,
                  `**第一步：估计较长边。** 它看起来约为较短边的 $${k}$ 倍，所以约为 $${l}$。\n\n**第二步：${area ? "面积" : "周长"}。** ${area ? `$${l} \\cdot ${w} = ${answer}$。` : `$2(${l} + ${w}) = ${answer}$。`}\n\n**检验。** $${l} \\div ${w} = ${k}$，即较长边上大约能放下 $${k}$ 段较短边，与图相符。`,
                ),
              ),
              reasons,
            ),
            rectFigure(l, w, null, `${w}`),
          );
        },
      ),
    ],
  ),
  intro: t(
    "In a figure drawn to scale, $AB = 8$, and $\\overline{BC}$ looks about $3$ times as long as $\\overline{AB}$. So $BC$ is about $3 \\cdot 8 = 24$, and $AC$ is about $8 + 24 = 32$.\n\nCheck: $\\overline{AC}$ holds about $4$ copies of $\\overline{AB}$, and $4 \\cdot 8 = 32$.\n\nIn this lesson we use a labeled length in a figure drawn to scale as a ruler, to estimate an unlabeled segment or a measure that depends on one.",
    "在按比例绘制的图中，$AB = 8$，$\\overline{BC}$ 看起来约为 $\\overline{AB}$ 的 $3$ 倍。所以 $BC$ 约为 $3 \\cdot 8 = 24$，$AC$ 约为 $8 + 24 = 32$。\n\n检验：$\\overline{AC}$ 上大约能放下 $4$ 段 $\\overline{AB}$，$4 \\cdot 8 = 32$。\n\n本课我们把按比例绘制的图中已标出的长度当作尺子，估计未标出的线段或依赖它的量。",
  ),
};

// ---------------------------------------------------------------------------
// Angles along a line

/** rayFigure draws a line with rays from a point on it, labeling the angles in order from the right. */
function rayFigure(directions: readonly number[], labels: readonly string[]): Figure {
  const edges = [0, ...directions, 180];
  return sceneFigure({
    shapes: [{ pts: [polar(1, 0), polar(1, 180)] }, ...directions.map((d): { pts: readonly Pt[] } => ({ pts: [[0, 0], polar(1, d)] }))],
    labels: labels.map((text, i) => ({ at: polar(0.62, ((edges[i] as number) + (edges[i + 1] as number)) / 2), text })),
  });
}

/** findingAnglesFromLinearPairsAndAdjacentAngles finds angles along a line from expressions and relations. */
export const findingAnglesFromLinearPairsAndAdjacentAngles: TopicDef = {
  ...topic(
    "finding-angles-from-linear-pairs-and-adjacent-angles",
    t("Finding Angles from Linear Pairs and Adjacent Angles", "由邻补角和相邻角求角"),
    t(
      "Use the fact that angles along a straight line add to $180^{\\circ}$ to find angles given by expressions or by a relation between them.",
      "利用直线上的角之和为 $180^{\\circ}$，求由表达式或相互关系给出的角。",
    ),
    ["supplementary-angles", "non-adjacent-complementary-angles"],
    ["7.G.B.5"],
    [
      kp(
        "a-linear-pair-given-by-expressions",
        t("A linear pair given by expressions", "用表达式给出的邻补角"),
        t(
          "Two adjacent angles forming a straight line are a **linear pair**, and they add to $180^{\\circ}$. When they are written with a variable, set their sum equal to $180$ and solve. Then substitute back, because the question usually asks for an angle and not for $x$. Checking that both angles add to $180^{\\circ}$ catches slips.\n\n> **Watch out.** Solving gives $x$, not the angle: for $(2x + 10)^{\\circ}$ and $(x + 20)^{\\circ}$ on a line, $3x + 30 = 180$ gives $x = 50$, and the angle $(2x + 10)^{\\circ}$ is $110^{\\circ}$.",
          "两个相邻且合成一条直线的角叫**邻补角**，它们的和是 $180^{\\circ}$。如果用变量表示，就令它们的和等于 $180$ 并求解。然后代回去，因为题目通常问的是角，而不是 $x$。验算两角之和是否为 $180^{\\circ}$ 可以发现错误。\n\n> **注意。** 解出的是 $x$，不是角：直线上的 $(2x + 10)^{\\circ}$ 和 $(x + 20)^{\\circ}$ 满足 $3x + 30 = 180$，得 $x = 50$，角 $(2x + 10)^{\\circ}$ 是 $110^{\\circ}$。",
        ),
        (rng) => {
          const u = rng.int(2, 5);
          const v = rng.int(1, 5);
          const x = rng.pick([10, 12, 14, 15, 16, 18, 20, 22, 24]);
          const a = rng.pick([-10, -6, -4, 4, 6, 8, 10, 12, 14]);
          const first = u * x + a;
          const second = 180 - first;
          const b = second - v * x;
          if (second <= 10 || first <= 10) return findingAnglesFallback(rng);
          const bText = b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
          const c = (n: number) => (n === 1 ? "" : `${n}`);
          const ae = `${c(u)}x ${a < 0 ? "-" : "+"} ${Math.abs(a)}`;
          const be = `${c(v)}x${bText}`;
          const askFirst = rng.bool();
          const answer = askFirst ? first : second;
          return withFigure(
            numberProblem({
              prompt: t(
                `The two angles shown form a straight line and measure $(${ae})^{\\circ}$ and $(${be})^{\\circ}$. What is the measure, in degrees, of the angle labeled $(${askFirst ? ae : be})^{\\circ}$?`,
                `图中两个角合成一条直线，分别为 $(${ae})^{\\circ}$ 和 $(${be})^{\\circ}$。标为 $(${askFirst ? ae : be})^{\\circ}$ 的角是多少度？`,
              ),
              answer,
              mistakes: [
                why(
                  x,
                  `This is $x$, not the angle; substitute $x = ${x}$ into $${askFirst ? ae : be}$.`,
                  `这是 $x$，不是角；把 $x = ${x}$ 代入 $${askFirst ? ae : be}$。`,
                ),
                why(askFirst ? second : first, `This is the other angle of the pair.`, `这是另一个角。`),
                why(
                  90 - x,
                  `The angles form a straight line, so they add to $180^{\\circ}$, not $90^{\\circ}$.`,
                  `两角合成一条直线，和是 $180^{\\circ}$，不是 $90^{\\circ}$。`,
                ),
                why(
                  answer + 2 * x,
                  `Substituting $x = ${x}$ into $${askFirst ? ae : be}$ gives $${answer}$; this adds $2x$ too many.`,
                  `把 $x = ${x}$ 代入 $${askFirst ? ae : be}$ 得 $${answer}$；这里多加了 $2x$。`,
                ),
              ].filter(firsts),
              unit: "°",
              solution: t(
                `**Step 1: solve for $x$.** A linear pair adds to $180^{\\circ}$.${steps(`(${ae}) + (${be}) = 180`, `${u + v}x = ${180 - a - b}`, `x = ${x}`)}**Step 2: substitute back.** The angle is $${deg(answer)}$.\n\n**Check.** The two angles are $${deg(first)}$ and $${deg(second)}$, and $${first} + ${second} = 180$.`,
                `**第一步：求 $x$。** 邻补角之和为 $180^{\\circ}$。${steps(`(${ae}) + (${be}) = 180`, `${u + v}x = ${180 - a - b}`, `x = ${x}`)}**第二步：代回去。** 这个角是 $${deg(answer)}$。\n\n**检验。** 两个角分别是 $${deg(first)}$ 和 $${deg(second)}$，$${first} + ${second} = 180$。`,
              ),
            }),
            rayFigure([second], [`(${be})°`, `(${ae})°`]),
          );
        },
      ),
      kp(
        "three-adjacent-angles-on-a-line",
        t("Three adjacent angles on a line", "直线上的三个相邻角"),
        t(
          "Angles side by side along a straight line all add to $180^{\\circ}$, however many there are. If one is known and the other two are related, as when one is twice the other, write both with a single variable. With $40^{\\circ}$ known and the others $x$ and $2x$, we get $3x = 140$ after subtracting, and so on.\n\n> **Watch out.** The known angle is part of the $180^{\\circ}$: with $30^{\\circ}$ known and the others $x$ and $2x$, $3x = 150$ gives $x = 50$, not $3x = 180$ with $x = 60$.",
          "沿一条直线并排的角，无论有几个，和都是 $180^{\\circ}$。如果已知一个角，另外两个有关系，比如一个是另一个的两倍，就用同一个变量表示它们。已知 $40^{\\circ}$，另外两个是 $x$ 和 $2x$ 时，相减后得 $3x = 140$，依此类推。\n\n> **注意。** 已知角也在 $180^{\\circ}$ 之内：已知 $30^{\\circ}$，另外两个是 $x$ 和 $2x$ 时，$3x = 150$ 得 $x = 50$，而不是 $3x = 180$ 得 $x = 60$。",
        ),
        (rng) => {
          const k = rng.pick([2, 3, 4, 5]);
          const x = rng.pick([10, 12, 15, 18, 20, 24, 25, 30].filter((v) => v * (k + 1) < 160));
          const known = 180 - x * (k + 1);
          const askBig = rng.bool();
          const answer = askBig ? k * x : x;
          const d1 = known;
          const d2 = known + x;
          return withFigure(
            numberProblem({
              prompt: t(
                `Three adjacent angles lie along a straight line. One measures $${deg(known)}$, and of the other two, one is $${k}$ times the other. What is the measure, in degrees, of the ${askBig ? "larger" : "smaller"} of those two?`,
                `三个相邻角沿一条直线排列。其中一个是 $${deg(known)}$，另外两个中，一个是另一个的 $${k}$ 倍。这两个角中${askBig ? "较大" : "较小"}的是多少度？`,
              ),
              answer,
              mistakes: [
                why(
                  askBig ? x : k * x,
                  `This is the ${askBig ? "smaller" : "larger"} of the two angles.`,
                  `这是两个角中${askBig ? "较小" : "较大"}的那个。`,
                ),
                why(
                  180 - known,
                  `This is the two angles together; they share $${180 - known}^{\\circ}$ in $${k + 1}$ parts.`,
                  `这是两个角的和；它们按 $${k + 1}$ 份分 $${180 - known}^{\\circ}$。`,
                ),
                why(
                  Q.of(180 - known, k),
                  `This divides by $${k}$; the two angles are $x$ and $${k}x$, which make $${k + 1}x$.`,
                  `这里除以了 $${k}$；两个角是 $x$ 和 $${k}x$，合起来是 $${k + 1}x$。`,
                ),
                why(
                  180 - answer,
                  `This treats the angle as half of a linear pair; three angles share the $180^{\\circ}$.`,
                  `这是把这个角当作邻补角之一；实际是三个角共同组成 $180^{\\circ}$。`,
                ),
              ].filter(firsts),
              unit: "°",
              solution: t(
                `**Step 1: one variable.** The three angles add to $180^{\\circ}$. Call the smaller of the two $x$, so that the other is $${k}x$.${steps(`${known} + x + ${k}x = 180`, `${k + 1}x = ${180 - known}`, `x = ${x}`)}**Step 2: the angle.** The ${askBig ? "larger" : "smaller"} angle is $${deg(answer)}$.\n\n**Check.** $${known} + ${x} + ${k * x} = 180$, and $${k * x}$ is $${k}$ times $${x}$.`,
                `**第一步：用一个变量表示。** 三个角的和是 $180^{\\circ}$。设这两个角中较小的为 $x$，则另一个是 $${k}x$。${steps(`${known} + x + ${k}x = 180`, `${k + 1}x = ${180 - known}`, `x = ${x}`)}**第二步：求角。** ${askBig ? "较大" : "较小"}的角是 $${deg(answer)}$。\n\n**检验。** $${known} + ${x} + ${k * x} = 180$，且 $${k * x}$ 是 $${x}$ 的 $${k}$ 倍。`,
              ),
            }),
            rayFigure([d1, d2], [`${known}°`, "x°", `${k}x°`]),
          );
        },
      ),
    ],
  ),
  intro: t(
    "Angles of $(3x + 10)^{\\circ}$ and $(x + 30)^{\\circ}$ form a straight line, so $4x + 40 = 180$ and $x = 35$. The angles are $3 \\cdot 35 + 10 = 115^{\\circ}$ and $35 + 30 = 65^{\\circ}$.\n\nCheck: $115 + 65 = 180$.\n\nIn this lesson we use the fact that angles along a straight line add to $180^{\\circ}$ to find angles given by expressions or by a relation between them.",
    "角 $(3x + 10)^{\\circ}$ 和 $(x + 30)^{\\circ}$ 合成一条直线，所以 $4x + 40 = 180$，$x = 35$。两个角分别是 $3 \\cdot 35 + 10 = 115^{\\circ}$ 和 $35 + 30 = 65^{\\circ}$。\n\n检验：$115 + 65 = 180$。\n\n本课我们利用直线上的角之和为 $180^{\\circ}$，求由表达式或相互关系给出的角。",
  ),
};

/** findingAnglesFallback is the linear pair with fixed coefficients, used when the drawn numbers leave a degenerate angle. */
function findingAnglesFallback(rng: Rng): Problem {
  const x = rng.pick([20, 25, 30, 35]);
  const first = 2 * x + 10;
  const second = 180 - first;
  const b = second - x;
  return withFigure(
    numberProblem({
      prompt: t(
        `The two angles shown form a straight line and measure $(2x + 10)^{\\circ}$ and $(x + ${b})^{\\circ}$. What is the measure, in degrees, of the angle labeled $(2x + 10)^{\\circ}$?`,
        `图中两个角合成一条直线，分别为 $(2x + 10)^{\\circ}$ 和 $(x + ${b})^{\\circ}$。标为 $(2x + 10)^{\\circ}$ 的角是多少度？`,
      ),
      answer: first,
      mistakes: [
        why(x, `This is $x$, not the angle; substitute $x = ${x}$ into $2x + 10$.`, `这是 $x$，不是角；把 $x = ${x}$ 代入 $2x + 10$。`),
        why(second, `This is the other angle of the pair.`, `这是另一个角。`),
        why(
          90 - x,
          `The angles form a straight line, so they add to $180^{\\circ}$, not $90^{\\circ}$.`,
          `两角合成一条直线，和是 $180^{\\circ}$，不是 $90^{\\circ}$。`,
        ),
      ].filter(firsts),
      unit: "°",
      solution: t(
        `**Step 1: solve for $x$.** A linear pair adds to $180^{\\circ}$, so $3x + ${10 + b} = 180$ and $x = ${x}$.\n\n**Step 2: substitute back.** The angle is $2 \\cdot ${x} + 10 = ${deg(first)}$.\n\n**Check.** The other angle is $${x} + ${b} = ${second}$, and $${first} + ${second} = 180$.`,
        `**第一步：求 $x$。** 邻补角之和为 $180^{\\circ}$，所以 $3x + ${10 + b} = 180$，$x = ${x}$。\n\n**第二步：代回去。** 这个角是 $2 \\cdot ${x} + 10 = ${deg(first)}$。\n\n**检验。** 另一个角是 $${x} + ${b} = ${second}$，$${first} + ${second} = 180$。`,
      ),
    }),
    rayFigure([second], [`(x + ${b})°`, "(2x + 10)°"]),
  );
}

// ---------------------------------------------------------------------------
// Rigid motions

/** Motion is a rigid motion of the plane given by its name and its action on points. */
interface Motion {
  readonly en: string;
  readonly zh: string;
  readonly apply: (p: readonly [number, number]) => readonly [number, number];
}

/** motions lists the reflections and rotations used in sequences. */
const motions: readonly Motion[] = [
  { en: "reflect it over the $x$-axis", zh: "关于 $x$ 轴作反射", apply: ([x, y]) => [x, -y] },
  { en: "reflect it over the $y$-axis", zh: "关于 $y$ 轴作反射", apply: ([x, y]) => [-x, y] },
  { en: "reflect it over the line $y = x$", zh: "关于直线 $y = x$ 作反射", apply: ([x, y]) => [y, x] },
  { en: "rotate it $180^{\\circ}$ about the origin", zh: "绕原点旋转 $180^{\\circ}$", apply: ([x, y]) => [-x, -y] },
  { en: "rotate it $90^{\\circ}$ counterclockwise about the origin", zh: "绕原点逆时针旋转 $90^{\\circ}$", apply: ([x, y]) => [-y, x] },
];

/** reasoningFromRigidMotions follows points through rigid motions and uses the measures they preserve. */
export const reasoningFromRigidMotions: TopicDef = {
  ...topic(
    "reasoning-from-rigid-motions",
    t("Reasoning From Rigid Motions", "由刚体运动推理"),
    t(
      "Follow a point through a sequence of rigid motions, and use the fact that rigid motions preserve lengths and angles to find unknown measures.",
      "跟踪一个点经过一系列刚体运动后的位置，并利用刚体运动保持长度和角度不变来求未知量。",
    ),
    ["applying-sequences-of-rigid-motions"],
    ["8.G.A.1", "HSG.CO.B.6"],
    [
      kp(
        "following-a-point-through-a-sequence",
        t("Following a point through a sequence", "跟踪点经过一系列运动"),
        t(
          "Carry out a sequence of motions in the stated order, using each result as the next input. Order matters: translating and then reflecting generally differs from reflecting and then translating. Over the $x$-axis $(x, y)$ becomes $(x, -y)$; over the $y$-axis it becomes $(-x, y)$; a turn of $90^{\\circ}$ counterclockwise gives $(-y, x)$.\n\n> **Watch out.** Order matters: $(1, 2)$ moved $3$ right and then reflected over the $y$-axis ends at $(-4, 2)$, but reflected first and then moved $3$ right it ends at $(2, 2)$.",
          "按所给顺序依次进行运动，把每一步的结果作为下一步的输入。顺序很重要：先平移再反射，一般不同于先反射再平移。关于 $x$ 轴，$(x, y)$ 变为 $(x, -y)$；关于 $y$ 轴变为 $(-x, y)$；逆时针旋转 $90^{\\circ}$ 得 $(-y, x)$。\n\n> **注意。** 顺序很重要：$(1, 2)$ 先向右平移 $3$ 再关于 $y$ 轴反射，得 $(-4, 2)$；先反射再向右平移 $3$，得 $(2, 2)$。",
        ),
        (rng) => {
          const P: readonly [number, number] = [rng.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), rng.pick([-7, -5, -3, -2, 1, 2, 4, 6, 7])];
          const h = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
          const k = rng.pick([-6, -3, -2, -1, 1, 2, 3, 6]);
          const m = rng.pick(motions);
          const moved: readonly [number, number] = [P[0] + h, P[1] + k];
          const translateFirst = rng.bool();
          const end: readonly [number, number] = translateFirst ? m.apply(moved) : ((q) => [q[0] + h, q[1] + k] as const)(m.apply(P));
          const other: readonly [number, number] = translateFirst ? ((q) => [q[0] + h, q[1] + k] as const)(m.apply(P)) : m.apply(moved);
          const shift = t(
            `move it ${Math.abs(h)} units ${h > 0 ? "right" : "left"} and ${Math.abs(k)} units ${k > 0 ? "up" : "down"}`,
            `向${h > 0 ? "右" : "左"}平移 ${Math.abs(h)} 个单位，再向${k > 0 ? "上" : "下"}平移 ${Math.abs(k)} 个单位`,
          );
          const askX = rng.bool();
          const answer = end[askX ? 0 : 1];
          const mid: readonly [number, number] = translateFirst ? moved : m.apply(P);
          const a = translateFirst ? shift.en : m.en;
          const b = translateFirst ? m.en : shift.en;
          const az = translateFirst ? shift["zh-CN"] : m.zh;
          const bz = translateFirst ? m.zh : shift["zh-CN"];
          return numberProblem({
            prompt: t(
              `Start with the point $(${P[0]}, ${P[1]})$. First ${a}. Then ${b}. What is the ${askX ? "$x$" : "$y$"}-coordinate of the final point?`,
              `从点 $(${P[0]}, ${P[1]})$ 开始。先${az}。然后${bz}。最后所得点的${askX ? "横" : "纵"}坐标是多少？`,
            ),
            answer,
            mistakes: [
              why(
                other[askX ? 0 : 1],
                `This does the two motions in the other order, which ends at $(${other[0]}, ${other[1]})$.`,
                `这是按相反的顺序进行两次运动，结果是 $(${other[0]}, ${other[1]})$。`,
              ),
              why(
                end[askX ? 1 : 0],
                `This is the ${askX ? "$y$" : "$x$"}-coordinate of the final point.`,
                `这是最后所得点的${askX ? "纵" : "横"}坐标。`,
              ),
              why(
                -answer,
                `The sign is wrong: the final point is $(${end[0]}, ${end[1]})$.`,
                `符号错了：最后所得点是 $(${end[0]}, ${end[1]})$。`,
              ),
              why(
                mid[askX ? 0 : 1],
                `This stops after the first motion, at $(${mid[0]}, ${mid[1]})$.`,
                `这是只做了第一次运动，得到 $(${mid[0]}, ${mid[1]})$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the first motion.** After it the point is $(${mid[0]}, ${mid[1]})$.\n\n**Step 2: the second motion, applied to that result.** The point becomes $(${end[0]}, ${end[1]})$, so the ${askX ? "$x$" : "$y$"}-coordinate is $${answer}$.\n\n**Check.** ${other[0] === end[0] && other[1] === end[1] ? `Here the other order also ends at $(${end[0]}, ${end[1]})$.` : `In the other order the point would end at $(${other[0]}, ${other[1]})$, a different point, so the stated order matters.`}`,
              `**第一步：第一次运动。** 之后点是 $(${mid[0]}, ${mid[1]})$。\n\n**第二步：对这个结果进行第二次运动。** 点变为 $(${end[0]}, ${end[1]})$，所以${askX ? "横" : "纵"}坐标是 $${answer}$。\n\n**检验。** ${other[0] === end[0] && other[1] === end[1] ? `这里按相反顺序也得到 $(${end[0]}, ${end[1]})$。` : `按相反顺序会得到 $(${other[0]}, ${other[1]})$，是另一个点，所以要按所给顺序进行。`}`,
            ),
          });
        },
      ),
      kp(
        "measures-a-rigid-motion-preserves",
        t("Measures a rigid motion preserves", "刚体运动保持的量"),
        t(
          "Translations, reflections and rotations move a figure without changing its size or shape, so each side and angle of the image equals the matching part of the original. Equal parts give an equation. If $\\overline{AB}$ maps to $\\overline{DE}$, with $AB = 2x + 1$ and $DE = 3x - 4$, then $2x + 1 = 3x - 4$ and $x = 5$.\n\n> **Watch out.** Solving gives $x$, not the length: there $x = 5$, and the side is $2 \\cdot 5 + 1 = 11$.",
          "平移、反射和旋转只移动图形，不改变大小和形状，所以像的每条边和每个角都等于原图中对应的部分。相等的部分给出方程。若 $\\overline{AB}$ 映射到 $\\overline{DE}$，$AB = 2x + 1$，$DE = 3x - 4$，则 $2x + 1 = 3x - 4$，$x = 5$。\n\n> **注意。** 解出的是 $x$，不是长度：这里 $x = 5$，边长是 $2 \\cdot 5 + 1 = 11$。",
        ),
        (rng) => {
          const x = rng.int(2, 12);
          const u = rng.int(2, 4);
          const v = u + rng.int(1, 3);
          const a = rng.int(1, 12);
          const b = (u - v) * x + a;
          const motion = rng.pick([t("reflected", "反射"), t("rotated", "旋转"), t("translated", "平移")]);
          const len = u * x + a;
          const bPart = b < 0 ? `- ${-b}` : b === 0 ? "" : `+ ${b}`;
          const [A, B, C, D, E, F] = rng.pick([
            ["A", "B", "C", "D", "E", "F"],
            ["P", "Q", "R", "S", "T", "U"],
            ["J", "K", "L", "M", "N", "O"],
          ] as const);
          const pair = rng.pick([
            [A, B, D, E],
            [B, C, E, F],
            [A, C, D, F],
          ] as const);
          return numberProblem({
            prompt: t(
              `Triangle $${A}${B}${C}$ is ${motion.en} onto triangle $${D}${E}${F}$, with the vertices in that order. If $${pair[0]}${pair[1]} = ${u}x + ${a}$ and $${pair[2]}${pair[3]} = ${v}x ${bPart}$, what is $${pair[2]}${pair[3]}$?`,
              `三角形 $${A}${B}${C}$ 经${motion["zh-CN"]}与三角形 $${D}${E}${F}$ 重合，顶点按此顺序对应。若 $${pair[0]}${pair[1]} = ${u}x + ${a}$，$${pair[2]}${pair[3]} = ${v}x ${bPart}$，求 $${pair[2]}${pair[3]}$。`,
            ),
            answer: len,
            mistakes: [
              why(x, `This is $x$, not the length; substitute $x = ${x}$.`, `这是 $x$，不是长度；还要代入 $x = ${x}$。`),
              why(
                len + u,
                `This substitutes $x = ${x + 1}$; the equation gives $x = ${x}$.`,
                `这是代入了 $x = ${x + 1}$；方程给出 $x = ${x}$。`,
              ),
              why(u * x, `This leaves out the $+ ${a}$ in $${u}x + ${a}$.`, `这里漏掉了 $${u}x + ${a}$ 中的 $+ ${a}$。`),
              why(
                2 * len,
                `This adds the two matching sides; they are equal, and the question asks for one of them.`,
                `这里把两条对应边相加了；它们相等，题目只问其中一条。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: set the matching sides equal.** A rigid motion preserves lengths.${steps(`${u}x + ${a} = ${v}x ${bPart}`, `x = ${x}`)}**Step 2: substitute.** $${pair[2]}${pair[3]} = ${v} \\cdot ${x} ${bPart} = ${len}$.\n\n**Check.** $${pair[0]}${pair[1]} = ${u} \\cdot ${x} + ${a} = ${len}$ as well.`,
              `**第一步：令对应边相等。** 刚体运动保持长度不变。${steps(`${u}x + ${a} = ${v}x ${bPart}`, `x = ${x}`)}**第二步：代入。** $${pair[2]}${pair[3]} = ${v} \\cdot ${x} ${bPart} = ${len}$。\n\n**检验。** $${pair[0]}${pair[1]} = ${u} \\cdot ${x} + ${a} = ${len}$，同样相等。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Start at $(2, 3)$, move $1$ unit right to $(3, 3)$, then rotate $90^{\\circ}$ counterclockwise about the origin to $(-3, 3)$. The motions keep lengths, so a side of $7$ in a triangle is still $7$ in its image.\n\nCheck: in the other order, the turn gives $(-3, 2)$ and the move gives $(-2, 2)$, a different point, so the order of the motions matters.\n\nIn this lesson we follow a point through a sequence of rigid motions, and use the lengths and angles they preserve to find unknown measures.",
    "从 $(2, 3)$ 开始，向右平移 $1$ 个单位到 $(3, 3)$，再绕原点逆时针旋转 $90^{\\circ}$ 到 $(-3, 3)$。这些运动保持长度不变，所以三角形中长为 $7$ 的边在像中仍是 $7$。\n\n检验：按相反顺序，旋转得 $(-3, 2)$，平移得 $(-2, 2)$，是另一个点，所以运动的顺序很重要。\n\n本课我们跟踪一个点经过一系列刚体运动后的位置，并利用它们保持的长度和角度求未知量。",
  ),
};

// ---------------------------------------------------------------------------
// Compound right triangles

/** sharedLegs lists right triangles (leg, shared leg, hypotenuse) grouped by the leg they share. */
const sharedLegs: readonly (readonly (readonly [number, number])[])[] = [
  // shared 12
  [
    [5, 13],
    [9, 15],
    [16, 20],
    [35, 37],
  ],
  // shared 24
  [
    [7, 25],
    [10, 26],
    [18, 30],
    [32, 40],
  ],
  // shared 8
  [
    [6, 10],
    [15, 17],
  ],
  // shared 15
  [
    [8, 17],
    [20, 25],
    [36, 39],
  ],
  // shared 20
  [
    [15, 25],
    [21, 29],
    [48, 52],
  ],
];

const sharedValue = [12, 24, 8, 15, 20];

/** chains lists two right triangles joined along a side: legs a and b with hypotenuse c, then legs c and d with hypotenuse e. */
const chains: readonly (readonly [number, number, number, number, number])[] = [
  [3, 4, 5, 12, 13],
  [6, 8, 10, 24, 26],
  [9, 12, 15, 8, 17],
  [9, 12, 15, 20, 25],
  [9, 12, 15, 36, 39],
  [5, 12, 13, 84, 85],
  [7, 24, 25, 60, 65],
  [15, 20, 25, 60, 65],
  [12, 16, 20, 15, 25],
  [12, 16, 20, 21, 29],
  [8, 15, 17, 144, 145],
  [4, 3, 5, 12, 13],
  [8, 6, 10, 24, 26],
  [12, 9, 15, 8, 17],
  [12, 9, 15, 20, 25],
  [12, 9, 15, 36, 39],
  [12, 5, 13, 84, 85],
  [24, 7, 25, 60, 65],
  [20, 15, 25, 60, 65],
  [16, 12, 20, 15, 25],
  [16, 12, 20, 21, 29],
  [15, 8, 17, 144, 145],
];

/** reasoningFromCompoundRightTriangles finds lengths in figures made of two right triangles. */
export const reasoningFromCompoundRightTriangles: TopicDef = {
  ...topic(
    "reasoning-from-compound-right-triangles",
    t("Reasoning From Compound Right Triangles", "由复合直角三角形推理"),
    t(
      "Find lengths in figures made of two right triangles that share a leg or that are joined along a hypotenuse, by carrying a length from one triangle to the other.",
      "在由两个直角三角形组成的图形中（共用一条直角边，或沿斜边相接），把一个三角形中的长度带到另一个三角形中求长度。",
    ),
    ["the-pythagorean-theorem"],
    ["8.G.B.7"],
    [
      kp(
        "two-right-triangles-sharing-a-leg",
        t("Two right triangles sharing a leg", "共用一条直角边的两个直角三角形"),
        t(
          "An altitude splits a triangle into two right triangles that share it as a leg. Neither triangle alone usually has enough given, so find the shared leg from the triangle that has two known sides, then use it in the other. Each triangle gets its own use of the Pythagorean theorem.\n\n> **Watch out.** With $AB = 13$ and $AD = 5$, the shared leg is $BD = \\sqrt{13^{2} - 5^{2}} = 12$, not $13 - 5 = 8$: subtract the squares, not the lengths.",
          "高把三角形分成两个直角三角形，它们共用这条高作为直角边。通常单独一个三角形的条件不够，所以先由已知两边的三角形求出公共直角边，再用到另一个三角形中。每个三角形各用一次勾股定理。\n\n> **注意。** $AB = 13$，$AD = 5$ 时，公共直角边 $BD = \\sqrt{13^{2} - 5^{2}} = 12$，不是 $13 - 5 = 8$：要减平方，而不是减长度。",
        ),
        (rng) => {
          const i = rng.int(0, sharedLegs.length - 1);
          const h = sharedValue[i] as number;
          const [[p, ph], [q, qh]] = rng.sample(sharedLegs[i] as readonly (readonly [number, number])[], 2) as [
            readonly [number, number],
            readonly [number, number],
          ];
          const A: Pt = [-p, 0];
          const C: Pt = [q, 0];
          const B: Pt = [0, h];
          const D: Pt = [0, 0];
          const form = rng.int(0, 2);
          const answer = form === 0 ? qh : form === 1 ? p + q : ((p + q) * h) / 2;
          const asked =
            form === 0
              ? t("the length of $\\overline{BC}$", "$\\overline{BC}$ 的长")
              : form === 1
                ? t("the length of $\\overline{AC}$", "$\\overline{AC}$ 的长")
                : t("the area of triangle $ABC$", "三角形 $ABC$ 的面积");
          const labels: Label[] = [
            { at: A, text: "A", from: [0, h / 3], by: 14 },
            { at: C, text: "C", from: [0, h / 3], by: 14 },
            { at: B, text: "B", from: [0, 0], by: 14 },
            { at: D, text: "D", from: B, by: 14 },
            { at: [-p / 2, h / 2], text: `${ph}`, from: [0, 0], by: 14 },
            { at: [-p / 2, 0], text: `${p}`, from: B, by: 14 },
            form === 1 ? { at: [q / 2, h / 2], text: `${qh}`, from: [0, 0], by: 14 } : { at: [q / 2, 0], text: `${q}`, from: B, by: 14 },
          ];
          const figure = sceneFigure({
            shapes: [{ pts: [A, C, B], closed: true }, { pts: [B, D] }],
            rights: [{ at: D, a: C, b: B }],
            labels,
          });
          return withFigure(
            numberProblem({
              prompt: t(
                `In the figure, $\\overline{BD}$ is perpendicular to $\\overline{AC}$. What is ${asked.en}?`,
                `图中 $\\overline{BD}$ 垂直于 $\\overline{AC}$。求${asked["zh-CN"]}。`,
              ),
              answer,
              mistakes: [
                why(
                  h,
                  `This is the shared leg $BD$, found on the way; it is not the measure asked for.`,
                  `这是中途求出的公共直角边 $BD$，不是所求的量。`,
                ),
                why(ph + q, `This adds $AB$ and $DC$, sides of different triangles.`, `这是把不同三角形中的边 $AB$ 和 $DC$ 相加了。`),
                form === 0
                  ? why(p + q, `This is $AC$, the base of the large triangle, not $BC$.`, `这是大三角形的底 $AC$，不是 $BC$。`)
                  : why(qh, `This is $BC$, the hypotenuse of triangle $CBD$.`, `这是三角形 $CBD$ 的斜边 $BC$。`),
                why(
                  ph * q,
                  `This multiplies $AB$ by $DC$; no measure in the figure is that product.`,
                  `这是 $AB$ 乘 $DC$；图中没有哪个量等于这个乘积。`,
                ),
                why(
                  Math.max(1, answer + h),
                  `This adds $BD = ${h}$ once more; $BD$ enters only through the ${form === 2 ? "area formula" : "Pythagorean theorem"}.`,
                  `这里又加了一次 $BD = ${h}$；$BD$ 只在${form === 2 ? "面积公式" : "勾股定理"}中用到。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the shared leg.** Triangle $ABD$ has two known sides: $BD = \\sqrt{${ph}^{2} - ${p}^{2}} = ${h}$.\n\n**Step 2: the other triangle.** ${form === 0 ? `In triangle $CBD$, $BC = \\sqrt{${h}^{2} + ${q}^{2}} = ${qh}$.` : form === 1 ? `In triangle $CBD$, $DC = \\sqrt{${qh}^{2} - ${h}^{2}} = ${q}$, so $AC = ${p} + ${q} = ${p + q}$.` : `The base is $${p} + ${q} = ${p + q}$, and $BD$ is the height, so the area is $\\frac{1}{2}(${p + q})(${h}) = ${answer}$.`}\n\n**Check.** ${form === 2 ? `The two right triangles have areas $\\frac{1}{2}(${p})(${h}) = ${fr(p * h, 2)}$ and $\\frac{1}{2}(${q})(${h}) = ${fr(q * h, 2)}$, which add to $${answer}$.` : `$${h}^{2} + ${q}^{2} = ${h * h} + ${q * q} = ${qh * qh} = ${qh}^{2}$.`}`,
                `**第一步：公共直角边。** 三角形 $ABD$ 已知两边：$BD = \\sqrt{${ph}^{2} - ${p}^{2}} = ${h}$。\n\n**第二步：另一个三角形。** ${form === 0 ? `在三角形 $CBD$ 中，$BC = \\sqrt{${h}^{2} + ${q}^{2}} = ${qh}$。` : form === 1 ? `在三角形 $CBD$ 中，$DC = \\sqrt{${qh}^{2} - ${h}^{2}} = ${q}$，所以 $AC = ${p} + ${q} = ${p + q}$。` : `底是 $${p} + ${q} = ${p + q}$，$BD$ 是高，所以面积是 $\\frac{1}{2}(${p + q})(${h}) = ${answer}$。`}\n\n**检验。** ${form === 2 ? `两个直角三角形的面积分别是 $\\frac{1}{2}(${p})(${h}) = ${fr(p * h, 2)}$ 和 $\\frac{1}{2}(${q})(${h}) = ${fr(q * h, 2)}$，合起来是 $${answer}$。` : `$${h}^{2} + ${q}^{2} = ${h * h} + ${q * q} = ${qh * qh} = ${qh}^{2}$。`}`,
              ),
            }),
            figure,
          );
        },
      ),
      kp(
        "two-right-triangles-joined-along-a-side",
        t("Two right triangles joined along a side", "沿一边相接的两个直角三角形"),
        t(
          "When the hypotenuse of one right triangle is a leg of the next, that side links them. Find it from the first triangle, then treat it as a leg in the second. Keep it as an exact value along the way: rounding the link early spoils the final answer.\n\n> **Watch out.** With legs $1$ and $2$ the link is $\\sqrt{5}$, and a second leg of $2$ gives $\\sqrt{5 + 4} = 3$ exactly; rounding the link to $2.2$ gives $\\sqrt{8.84}$, about $2.97$.",
          "一个直角三角形的斜边是另一个的直角边时，这条边把它们联系起来。先由第一个三角形求出它，再在第二个三角形中把它当作直角边。过程中要保留精确值：过早对这条边取近似会使最后的答案不准确。\n\n> **注意。** 两条直角边为 $1$ 和 $2$ 时，连接边是 $\\sqrt{5}$，另一条直角边为 $2$ 时得 $\\sqrt{5 + 4} = 3$，恰好是整数；若把连接边近似为 $2.2$，得 $\\sqrt{8.84}$，约为 $2.97$。",
        ),
        (rng) => {
          const [a, b, c, d, e] = rng.pick(chains) as readonly [number, number, number, number, number];
          const B: Pt = [0, 0];
          const A: Pt = [0, a];
          const C: Pt = [b, 0];
          const D: Pt = [b + (d * a) / c, (d * b) / c];
          const askD = rng.bool();
          const figure = sceneFigure({
            shapes: [{ pts: [A, B, C, D], closed: true }, { pts: [A, C] }],
            rights: [
              { at: B, a: A, b: C },
              { at: C, a: A, b: D },
            ],
            labels: [
              { at: A, text: "A", from: C, by: 14 },
              { at: B, text: "B", from: D, by: 14 },
              { at: C, text: "C", from: A, by: 14 },
              { at: D, text: "D", from: B, by: 14 },
              { at: [0, a / 2], text: `${a}`, from: C, by: 14 },
              { at: [b / 2, 0], text: `${b}`, from: A, by: 14 },
              askD
                ? { at: [(b + D[0]) / 2, D[1] / 2], text: `${d}`, from: A, by: 14 }
                : { at: [D[0] / 2, (a + D[1]) / 2], text: `${e}`, from: C, by: 14 },
            ],
          });
          return withFigure(
            numberProblem({
              prompt: t(
                `In the figure, angles $B$ and $ACD$ are right angles. What is the length of $\\overline{${askD ? "AD" : "CD"}}$?`,
                `图中 $\\angle B$ 和 $\\angle ACD$ 都是直角。求 $\\overline{${askD ? "AD" : "CD"}}$ 的长。`,
              ),
              answer: askD ? e : d,
              mistakes: [
                why(
                  a + b + d,
                  `This adds side lengths; in a right triangle the sides combine through their squares.`,
                  `这里把边长相加了；直角三角形的边要通过平方联系起来。`,
                ),
                why(
                  c,
                  `This is $AC$, the side linking the two triangles, found in the first step.`,
                  `这是第一步求出的连接两个三角形的边 $AC$。`,
                ),
                why(
                  askD ? a + d : b + d,
                  `This adds two lengths; use the Pythagorean theorem in triangle $ACD$.`,
                  `这里把两个长度相加了；应在三角形 $ACD$ 中用勾股定理。`,
                ),
                askD
                  ? why(
                      b + d,
                      `This adds two lengths; use the Pythagorean theorem in triangle $ACD$.`,
                      `这里把两个长度相加了；应在三角形 $ACD$ 中用勾股定理。`,
                    )
                  : why(
                      e - c,
                      `This subtracts the lengths; subtract the squares, $${e}^{2} - ${c}^{2}$.`,
                      `这里减的是长度；应减平方 $${e}^{2} - ${c}^{2}$。`,
                    ),
                why(
                  (askD ? e : d) + 1,
                  askD
                    ? `$${c}^{2} + ${d}^{2} = ${e * e}$, which is $${e}^{2}$, not $${e + 1}^{2}$.`
                    : `$${e}^{2} - ${c}^{2} = ${d * d}$, which is $${d}^{2}$, not $${d + 1}^{2}$.`,
                  askD
                    ? `$${c}^{2} + ${d}^{2} = ${e * e}$，是 $${e}^{2}$，不是 $${e + 1}^{2}$。`
                    : `$${e}^{2} - ${c}^{2} = ${d * d}$，是 $${d}^{2}$，不是 $${d + 1}^{2}$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the linking side.** $\\overline{AC}$ links the two triangles, so find it first: $AC = \\sqrt{${a}^{2} + ${b}^{2}} = ${c}$.\n\n**Step 2: the second triangle.** ${askD ? `It is a leg of triangle $ACD$, so $AD = \\sqrt{${c}^{2} + ${d}^{2}} = ${e}$.` : `It is a leg of triangle $ACD$ with hypotenuse $${e}$, so $CD = \\sqrt{${e}^{2} - ${c}^{2}} = ${d}$.`}\n\n**Check.** $${c}^{2} + ${d}^{2} = ${c * c} + ${d * d} = ${e * e} = ${e}^{2}$.`,
                `**第一步：连接边。** 边 $\\overline{AC}$ 把两个三角形联系起来，所以先求它：$AC = \\sqrt{${a}^{2} + ${b}^{2}} = ${c}$。\n\n**第二步：第二个三角形。** ${askD ? `它是三角形 $ACD$ 的直角边，所以 $AD = \\sqrt{${c}^{2} + ${d}^{2}} = ${e}$。` : `它是三角形 $ACD$ 的直角边，斜边为 $${e}$，所以 $CD = \\sqrt{${e}^{2} - ${c}^{2}} = ${d}$。`}\n\n**检验。** $${c}^{2} + ${d}^{2} = ${c * c} + ${d * d} = ${e * e} = ${e}^{2}$。`,
              ),
            }),
            figure,
          );
        },
      ),
    ],
  ),
  intro: t(
    "In triangle $ABC$ the altitude $\\overline{BD}$ meets $\\overline{AC}$ at $D$, with $AB = 13$, $AD = 5$ and $DC = 9$. From triangle $ABD$, $BD = \\sqrt{13^{2} - 5^{2}} = 12$; then in triangle $CBD$, $BC = \\sqrt{12^{2} + 9^{2}} = 15$.\n\nCheck: $12^{2} + 9^{2} = 144 + 81 = 225 = 15^{2}$.\n\nIn this lesson we find lengths in figures made of two right triangles that share a leg or are joined along a side, carrying a length from one triangle to the other.",
    "在三角形 $ABC$ 中，高 $\\overline{BD}$ 交 $\\overline{AC}$ 于 $D$，$AB = 13$，$AD = 5$，$DC = 9$。由三角形 $ABD$ 得 $BD = \\sqrt{13^{2} - 5^{2}} = 12$；再在三角形 $CBD$ 中，$BC = \\sqrt{12^{2} + 9^{2}} = 15$。\n\n检验：$12^{2} + 9^{2} = 144 + 81 = 225 = 15^{2}$。\n\n本课我们在由两个直角三角形组成的图形中（共用一条直角边或沿一边相接）求长度，把一个三角形中的长度带到另一个三角形中。",
  ),
};

// ---------------------------------------------------------------------------
// Corresponding parts

/** vertexSets are pairs of triangle names; the order of the letters states which vertices correspond. */
const vertexSets: readonly (readonly [string, string])[] = [
  ["ABC", "DEF"],
  ["PQR", "STU"],
  ["JKL", "MNO"],
  ["GHI", "XYZ"],
  ["ABC", "XYZ"],
  ["RST", "UVW"],
];

/** matchingPartsAcrossCongruenceAndSimilarity reads corresponding parts from the order of the vertices. */
export const matchingPartsAcrossCongruenceAndSimilarity: TopicDef = {
  ...topic(
    "matching-parts-across-congruence-and-similarity",
    t("Matching Parts Across Congruence and Similarity", "匹配全等与相似中的对应部分"),
    t(
      "Read which sides and angles correspond from the order of the letters in a congruence or similarity statement, and use the correspondence to find a length.",
      "由全等或相似陈述中字母的顺序读出对应的边和角，并利用对应关系求长度。",
    ),
    ["properties-of-congruence", "similarity-and-similar-polygons"],
    ["HSG.CO.B.7", "HSG.SRT.A.2"],
    [
      kp(
        "reading-parts-from-the-order-of-the-letters",
        t("Reading parts from the order of the letters", "由字母顺序读对应部分"),
        t(
          "A statement such as $\\triangle ABC \\cong \\triangle FDE$ matches letters by position: $A$ with $F$, $B$ with $D$, $C$ with $E$. So side $\\overline{BC}$, the second and third letters, matches $\\overline{DE}$, the second and third letters of the other name. The look of the figure does not matter; the order of the letters decides.\n\n> **Watch out.** In $\\triangle ABC \\cong \\triangle FDE$, $\\overline{AB}$ matches $\\overline{FD}$, not $\\overline{DE}$, even when $\\overline{DE}$ is drawn in the same place as $\\overline{AB}$.",
          "$\\triangle ABC \\cong \\triangle FDE$ 这样的陈述按位置配对字母：$A$ 对 $F$，$B$ 对 $D$，$C$ 对 $E$。所以边 $\\overline{BC}$（第二、三个字母）对应 $\\overline{DE}$（另一个名称的第二、三个字母）。图的样子不起作用，由字母顺序决定。\n\n> **注意。** 在 $\\triangle ABC \\cong \\triangle FDE$ 中，$\\overline{AB}$ 对应 $\\overline{FD}$，不是 $\\overline{DE}$，即使 $\\overline{DE}$ 画在与 $\\overline{AB}$ 相同的位置。",
        ),
        (rng) => {
          const [one, base] = rng.pick(vertexSets) as readonly [string, string];
          const two = rng.shuffle([...base]).join("");
          const sim = rng.bool();
          const sign = sim ? "\\sim" : "\\cong";
          const word = sim ? t("similar", "相似") : t("congruent", "全等");
          const i = rng.int(0, 2);
          const j = (i + 1) % 3;
          const k = (i + 2) % 3;
          const side = rng.bool();
          const seg = (x: string, y: string) => same(`$\\overline{${x}${y}}$`);
          const ang = (x: string) => same(`$\\angle ${x}$`);
          const prompt = side
            ? t(
                `Given $\\triangle ${one} ${sign} \\triangle ${two}$, which side of the second triangle corresponds to $\\overline{${one[i]}${one[j]}}$?`,
                `已知 $\\triangle ${one} ${sign} \\triangle ${two}$（${word["zh-CN"]}），第二个三角形中哪条边与 $\\overline{${one[i]}${one[j]}}$ 对应？`,
              )
            : t(
                `Given $\\triangle ${one} ${sign} \\triangle ${two}$, which angle of the second triangle corresponds to $\\angle ${one[i]}$?`,
                `已知 $\\triangle ${one} ${sign} \\triangle ${two}$（${word["zh-CN"]}），第二个三角形中哪个角与 $\\angle ${one[i]}$ 对应？`,
              );
          const a = two[i] as string;
          const b = two[j] as string;
          const c = two[k] as string;
          const pairs = [0, 1, 2].map((n) => `${one[n]} \\leftrightarrow ${two[n]}`).join(", \\ ");
          const sideReasons: Reason[] = [
            because(
              seg(b, c),
              `$\\overline{${b}${c}}$ matches $\\overline{${one[j]}${one[k]}}$, since $${b}$ and $${c}$ sit where $${one[j]}$ and $${one[k]}$ sit.`,
              `$\\overline{${b}${c}}$ 对应 $\\overline{${one[j]}${one[k]}}$，因为 $${b}$、$${c}$ 与 $${one[j]}$、$${one[k]}$ 位置相同。`,
            ),
            because(
              seg(a, c),
              `$\\overline{${a}${c}}$ matches $\\overline{${one[i]}${one[k]}}$, since $${c}$ sits where $${one[k]}$ sits.`,
              `$\\overline{${a}${c}}$ 对应 $\\overline{${one[i]}${one[k]}}$，因为 $${c}$ 与 $${one[k]}$ 位置相同。`,
            ),
            because(
              seg(one[i] as string, one[k] as string),
              `This is a side of the first triangle, $\\triangle ${one}$.`,
              `这是第一个三角形 $\\triangle ${one}$ 的边。`,
            ),
          ];
          const angleReasons: Reason[] = [
            because(
              ang(b),
              `$\\angle ${b}$ matches $\\angle ${one[j]}$, the letter in the same place.`,
              `$\\angle ${b}$ 对应位置相同的 $\\angle ${one[j]}$。`,
            ),
            because(
              ang(c),
              `$\\angle ${c}$ matches $\\angle ${one[k]}$, the letter in the same place.`,
              `$\\angle ${c}$ 对应位置相同的 $\\angle ${one[k]}$。`,
            ),
            because(
              ang(one[j] as string),
              `This is an angle of the first triangle, $\\triangle ${one}$.`,
              `这是第一个三角形 $\\triangle ${one}$ 的角。`,
            ),
          ];
          return side
            ? reasoned(
                pickChoice(
                  rng,
                  prompt,
                  seg(a, b),
                  [seg(b, c), seg(a, c), seg(one[i] as string, one[k] as string)],
                  t(
                    `**Step 1: pair the letters by position.** $${pairs}$.\n\n**Step 2: read the side.** $${one[i]}$ goes with $${a}$ and $${one[j]}$ goes with $${b}$, so $\\overline{${one[i]}${one[j]}}$ corresponds to $\\overline{${a}${b}}$.\n\n**Check.** In $\\triangle ${two}$ the letters $${a}$ and $${b}$ hold places $${i + 1}$ and $${j + 1}$, the same places as $${one[i]}$ and $${one[j]}$ in $\\triangle ${one}$.`,
                    `**第一步：按位置配对字母。** $${pairs}$。\n\n**第二步：读出边。** $${one[i]}$ 对 $${a}$，$${one[j]}$ 对 $${b}$，所以 $\\overline{${one[i]}${one[j]}}$ 对应 $\\overline{${a}${b}}$。\n\n**检验。** 在 $\\triangle ${two}$ 中，$${a}$ 和 $${b}$ 位于第 $${i + 1}$、$${j + 1}$ 位，与 $\\triangle ${one}$ 中 $${one[i]}$、$${one[j]}$ 的位置相同。`,
                  ),
                ),
                sideReasons,
              )
            : reasoned(
                pickChoice(
                  rng,
                  prompt,
                  ang(a),
                  [ang(b), ang(c), ang(one[j] as string)],
                  t(
                    `**Step 1: pair the letters by position.** $${pairs}$.\n\n**Step 2: read the angle.** $${one[i]}$ is in the same place as $${a}$, so $\\angle ${one[i]}$ corresponds to $\\angle ${a}$.\n\n**Check.** $${a}$ is letter $${i + 1}$ of $\\triangle ${two}$, and $${one[i]}$ is letter $${i + 1}$ of $\\triangle ${one}$.`,
                    `**第一步：按位置配对字母。** $${pairs}$。\n\n**第二步：读出角。** $${one[i]}$ 与 $${a}$ 位置相同，所以 $\\angle ${one[i]}$ 对应 $\\angle ${a}$。\n\n**检验。** $${a}$ 是 $\\triangle ${two}$ 的第 $${i + 1}$ 个字母，$${one[i]}$ 是 $\\triangle ${one}$ 的第 $${i + 1}$ 个字母。`,
                  ),
                ),
                angleReasons,
              );
        },
      ),
      kp(
        "a-length-from-a-stated-similarity",
        t("A length from a stated similarity", "由相似陈述求长度"),
        t(
          "After matching the parts by the letters, similar triangles have proportional sides. Set up a proportion with each ratio written in the same order, first triangle over second. For $\\triangle ABC \\sim \\triangle EFD$, the sides $\\overline{AB}$ and $\\overline{EF}$ correspond, as do $\\overline{BC}$ and $\\overline{FD}$, so $\\frac{AB}{EF} = \\frac{BC}{FD}$.\n\n> **Watch out.** For $\\triangle ABC \\sim \\triangle DEF$ with $AB = 3$, $BC = 4$ and $DE = 6$, $EF = 2 \\cdot 4 = 8$, not $4 + 3 = 7$: similar sides are multiplied by the scale factor, not increased by the same amount.",
          "按字母配对后，相似三角形的对应边成比例。列比例式时，每个比都按同样的顺序写，第一个三角形比第二个三角形。对 $\\triangle ABC \\sim \\triangle EFD$，$\\overline{AB}$ 与 $\\overline{EF}$ 对应，$\\overline{BC}$ 与 $\\overline{FD}$ 对应，所以 $\\frac{AB}{EF} = \\frac{BC}{FD}$。\n\n> **注意。** 对 $\\triangle ABC \\sim \\triangle DEF$，$AB = 3$，$BC = 4$，$DE = 6$ 时，$EF = 2 \\cdot 4 = 8$，不是 $4 + 3 = 7$：相似三角形的边要乘比例因子，而不是加上同一个数。",
        ),
        (rng) => {
          const [one, base] = rng.pick(vertexSets) as readonly [string, string];
          const two = rng.shuffle([...base]).join("");
          const k = rng.pick([2, 3, 4, 5]);
          const sides = rng.pick([
            [3, 4, 5],
            [4, 5, 6],
            [5, 6, 7],
            [2, 3, 4],
            [5, 5, 8],
            [6, 7, 9],
          ] as const);
          const m = rng.int(1, 3);
          const lens = sides.map((s) => s * m);
          const s = (w: string, i: number) => `${w[i]}${w[(i + 1) % 3]}`;
          const i = rng.int(0, 2);
          const j = (i + 1) % 3;
          const a = lens[i] as number;
          const b = lens[j] as number;
          return numberProblem({
            prompt: t(
              `$\\triangle ${one} \\sim \\triangle ${two}$. If $${s(one, i)} = ${a}$, $${s(one, j)} = ${b}$ and $${s(two, i)} = ${a * k}$, what is $${s(two, j)}$?`,
              `$\\triangle ${one} \\sim \\triangle ${two}$。若 $${s(one, i)} = ${a}$，$${s(one, j)} = ${b}$，$${s(two, i)} = ${a * k}$，求 $${s(two, j)}$。`,
            ),
            answer: b * k,
            mistakes: [
              why(
                a * k + (b - a),
                `This adds the difference of the sides; similar sides are multiplied by the scale factor $${k}$.`,
                `这里加上了两边之差；相似三角形的边要乘比例因子 $${k}$。`,
              ),
              why(
                Q.of(a * a * k, b),
                `One ratio is upside down: write both as first triangle over second, $\\frac{${s(one, i)}}{${s(two, i)}} = \\frac{${s(one, j)}}{${s(two, j)}}$.`,
                `有一个比写反了：两个比都要写成第一个三角形比第二个三角形，$\\frac{${s(one, i)}}{${s(two, i)}} = \\frac{${s(one, j)}}{${s(two, j)}}$。`,
              ),
              why(b + k, `This adds the scale factor; multiply by it.`, `这里加上了比例因子；应乘以它。`),
              why(a * k, `This is $${s(two, i)}$, the given side of the second triangle.`, `这是第二个三角形中已知的边 $${s(two, i)}$。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: match the sides.** The order of the letters shows that $\\overline{${s(one, i)}}$ matches $\\overline{${s(two, i)}}$ and $\\overline{${s(one, j)}}$ matches $\\overline{${s(two, j)}}$.\n\n**Step 2: scale.** Corresponding sides are proportional:${steps(`\\frac{${a * k}}{${a}} = ${k}`, `${s(two, j)} = ${k} \\cdot ${b} = ${b * k}`)}**Check.** $\\frac{${b * k}}{${b}} = ${k} = \\frac{${a * k}}{${a}}$.`,
              `**第一步：配对边。** 字母顺序表明 $\\overline{${s(one, i)}}$ 对应 $\\overline{${s(two, i)}}$，$\\overline{${s(one, j)}}$ 对应 $\\overline{${s(two, j)}}$。\n\n**第二步：缩放。** 对应边成比例：${steps(`\\frac{${a * k}}{${a}} = ${k}`, `${s(two, j)} = ${k} \\cdot ${b} = ${b * k}`)}**检验。** $\\frac{${b * k}}{${b}} = ${k} = \\frac{${a * k}}{${a}}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "$\\triangle ABC \\sim \\triangle DFE$ pairs $A$ with $D$, $B$ with $F$ and $C$ with $E$. With $AB = 4$, $BC = 6$ and $DF = 8$, the scale factor is $\\frac{8}{4} = 2$, so $FE = 2 \\cdot 6 = 12$.\n\nCheck: $\\frac{DF}{AB} = \\frac{8}{4} = 2$ and $\\frac{FE}{BC} = \\frac{12}{6} = 2$.\n\nIn this lesson we read corresponding sides and angles from the order of the letters in a congruence or similarity statement, and use the correspondence to find a length.",
    "$\\triangle ABC \\sim \\triangle DFE$ 把 $A$ 与 $D$、$B$ 与 $F$、$C$ 与 $E$ 配对。$AB = 4$，$BC = 6$，$DF = 8$ 时，比例因子是 $\\frac{8}{4} = 2$，所以 $FE = 2 \\cdot 6 = 12$。\n\n检验：$\\frac{DF}{AB} = \\frac{8}{4} = 2$，$\\frac{FE}{BC} = \\frac{12}{6} = 2$。\n\n本课我们由全等或相似陈述中字母的顺序读出对应的边和角，并利用对应关系求长度。",
  ),
};

/** recoveringLengthsFromSimilarityDescriptions finds lengths from similarity described in words or by parallel lines. */
export const recoveringLengthsFromSimilarityDescriptions: TopicDef = {
  ...topic(
    "recovering-lengths-from-similarity-descriptions",
    t("Recovering Lengths From Similarity Descriptions", "由相似描述还原长度"),
    t(
      "Find lengths and perimeters of a triangle described as similar to another, and lengths cut off by a line parallel to one side.",
      "求被描述为与另一三角形相似的三角形的长度和周长，以及平行于一边的直线截出的长度。",
    ),
    ["the-aa-similarity-criterion"],
    ["HSG.SRT.B.5"],
    [
      kp(
        "a-similar-triangle-described-in-words",
        t("A similar triangle described in words", "用文字描述的相似三角形"),
        t(
          "When a description gives one matching pair, like the longest sides, their quotient is the scale factor, and every other length is scaled by it. The longest side must match the longest side, the shortest the shortest. Perimeters scale by the same factor, so a perimeter can be found without finding each side.\n\n> **Watch out.** If the longest sides are $6$ and $18$, the factor is $\\frac{18}{6} = 3$, so a shortest side of $3$ becomes $9$, not $3 + 12 = 15$.",
          "描述中给出一对对应量（比如最长边）时，它们的商就是比例因子，其他长度都按它缩放。最长边对应最长边，最短边对应最短边。周长也按同一比例因子缩放，所以不必求每条边就能求出周长。\n\n> **注意。** 若两个最长边分别是 $6$ 和 $18$，比例因子是 $\\frac{18}{6} = 3$，所以长为 $3$ 的最短边变为 $9$，不是 $3 + 12 = 15$。",
        ),
        (rng) => {
          const sides = rng.pick([
            [3, 4, 6],
            [5, 6, 9],
            [4, 7, 8],
            [5, 7, 10],
            [6, 8, 9],
            [2, 5, 6],
            [7, 8, 12],
          ] as const);
          const [a, b, c] = sides;
          const k = rng.int(2, 6);
          const perimeter = rng.bool();
          const asked = perimeter ? (a + b + c) * k : a * k;
          return numberProblem({
            prompt: t(
              `A triangle has sides of lengths $${a}$, $${b}$ and $${c}$. In a similar triangle, the longest side has length $${c * k}$. What is ${perimeter ? "the perimeter of the similar triangle" : "the length of its shortest side"}?`,
              `一个三角形的三边长为 $${a}$、$${b}$、$${c}$。在一个与它相似的三角形中，最长边长为 $${c * k}$。求${perimeter ? "这个相似三角形的周长" : "它最短边的长"}。`,
            ),
            answer: asked,
            mistakes: perimeter
              ? [
                  why(
                    a + b + c * k,
                    `This scales only the longest side; every side is multiplied by $${k}$.`,
                    `这里只缩放了最长边；每条边都要乘 $${k}$。`,
                  ),
                  why(a * k, `This is the shortest side of the similar triangle, not its perimeter.`, `这是相似三角形的最短边，不是周长。`),
                  why(
                    asked + k,
                    `This adds the scale factor to the perimeter; the perimeter is $${k}$ times $${a + b + c}$.`,
                    `这里把比例因子加到了周长上；周长是 $${a + b + c}$ 的 $${k}$ 倍。`,
                  ),
                  why((a + b + c) * (k + 1), `The scale factor is $${k}$, not $${k + 1}$.`, `比例因子是 $${k}$，不是 $${k + 1}$。`),
                ].filter(firsts)
              : [
                  why(
                    a + (c * k - c),
                    `This adds the increase of the longest side; similar sides are multiplied by $${k}$.`,
                    `这里加上了最长边的增加量；相似三角形的边要乘 $${k}$。`,
                  ),
                  why(c * k - c, `This is how much the longest side grew, not a side.`, `这是最长边增加的量，不是边长。`),
                  why(
                    asked + k,
                    `This adds the scale factor; the shortest side is $${k} \\cdot ${a}$.`,
                    `这里加上了比例因子；最短边是 $${k} \\cdot ${a}$。`,
                  ),
                  why(b * k, `This is the middle side; the shortest side matches $${a}$.`, `这是中间的边；最短边对应 $${a}$。`),
                ].filter(firsts),
            solution: t(
              `**Step 1: the scale factor.** The longest sides correspond: $\\frac{${c * k}}{${c}} = ${k}$.\n\n**Step 2: scale.** ${perimeter ? `Perimeters scale by the same factor: $${k}(${a} + ${b} + ${c}) = ${asked}$.` : `The shortest sides correspond too: $${k} \\cdot ${a} = ${asked}$.`}\n\n**Check.** ${perimeter ? `The sides are $${a * k}$, $${b * k}$ and $${c * k}$, which add to $${asked}$.` : `$\\frac{${asked}}{${a}} = ${k} = \\frac{${c * k}}{${c}}$.`}`,
              `**第一步：比例因子。** 最长边相互对应：$\\frac{${c * k}}{${c}} = ${k}$。\n\n**第二步：缩放。** ${perimeter ? `周长按同一比例因子缩放：$${k}(${a} + ${b} + ${c}) = ${asked}$。` : `最短边也相互对应：$${k} \\cdot ${a} = ${asked}$。`}\n\n**检验。** ${perimeter ? `三边是 $${a * k}$、$${b * k}$、$${c * k}$，合起来是 $${asked}$。` : `$\\frac{${asked}}{${a}} = ${k} = \\frac{${c * k}}{${c}}$。`}`,
            ),
          });
        },
      ),
      kp(
        "a-length-cut-off-by-a-parallel-line",
        t("A length cut off by a parallel line", "平行线截出的长度"),
        t(
          "A line parallel to one side of a triangle cuts off a smaller triangle similar to the whole, because the corresponding angles are equal. Compare whole with whole: if $AD = 4$ and $DB = 6$, the whole side $AB$ is $10$, not $6$, so $\\frac{DE}{BC} = \\frac{4}{10}$. Using $\\frac{4}{6}$ is the common mistake.\n\n> **Watch out.** With $AD = 2$, $DB = 3$ and $BC = 10$, $DE = 10 \\cdot \\frac{2}{5} = 4$, not $10 \\cdot \\frac{2}{3}$: the small triangle's side $AD$ is compared with the whole side $AB = 5$.",
          "平行于三角形一边的直线截出一个与原三角形相似的小三角形，因为同位角相等。要用整条边比较：若 $AD = 4$，$DB = 6$，则整条边 $AB$ 是 $10$，不是 $6$，所以 $\\frac{DE}{BC} = \\frac{4}{10}$。用 $\\frac{4}{6}$ 是常见错误。\n\n> **注意。** $AD = 2$，$DB = 3$，$BC = 10$ 时，$DE = 10 \\cdot \\frac{2}{5} = 4$，不是 $10 \\cdot \\frac{2}{3}$：小三角形的边 $AD$ 要与整条边 $AB = 5$ 比较。",
        ),
        (rng) => {
          const [u, v] = rng.pick([
            [1, 2],
            [1, 3],
            [2, 3],
            [1, 1],
            [3, 2],
            [2, 1],
            [3, 1],
            [2, 5],
            [3, 5],
            [3, 4],
          ] as const);
          const n = u + v;
          const m = rng.int(1, 4);
          const w = rng.int(1, 5);
          const AD = u * m;
          const DB = v * m;
          const BC = n * w;
          const DE = u * w;
          const askBC = rng.bool();
          const A: Pt = [0.45, 1];
          const B: Pt = [0, 0];
          const C: Pt = [1.3, 0];
          const f = u / n;
          const D: Pt = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
          const E: Pt = [A[0] + (C[0] - A[0]) * f, A[1] + (C[1] - A[1]) * f];
          const figure = sceneFigure({
            shapes: [{ pts: [A, B, C], closed: true }, { pts: [D, E] }],
            labels: [
              { at: A, text: "A", from: [0.6, 0], by: 14 },
              { at: B, text: "B", from: A, by: 14 },
              { at: C, text: "C", from: A, by: 14 },
              { at: D, text: "D", from: E, by: 14 },
              { at: E, text: "E", from: D, by: 14 },
              { at: [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2], text: `${AD}`, from: C, by: 14 },
              { at: [(B[0] + D[0]) / 2, (B[1] + D[1]) / 2], text: `${DB}`, from: C, by: 14 },
              ...(askBC
                ? [{ at: [(D[0] + E[0]) / 2, D[1]] as Pt, text: `${DE}`, from: A, by: 10 }]
                : [{ at: [0.65, 0] as Pt, text: `${BC}`, from: A, by: 14 }]),
            ],
          });
          return withFigure(
            numberProblem({
              prompt: t(
                `In the figure, $\\overline{DE}$ is parallel to $\\overline{BC}$. What is the length of $\\overline{${askBC ? "BC" : "DE"}}$?`,
                `图中 $\\overline{DE}$ 平行于 $\\overline{BC}$。求 $\\overline{${askBC ? "BC" : "DE"}}$ 的长。`,
              ),
              answer: askBC ? BC : DE,
              mistakes: askBC
                ? [
                    why(
                      Q.of(DE * DB, AD),
                      `This compares $DB$ with $AD$; the whole side $AB = ${AD + DB}$ matches $BC$.`,
                      `这里用 $DB$ 与 $AD$ 比较；与 $BC$ 对应的是整条边 $AB = ${AD + DB}$。`,
                    ),
                    why(DE + DB, `This adds lengths; similar sides are in proportion.`, `这里把长度相加了；相似三角形的边成比例。`),
                    why(
                      DE * AD,
                      `This multiplies $DE$ by $AD$; multiply by the scale factor $\\frac{AB}{AD}$.`,
                      `这里用 $DE$ 乘 $AD$；应乘比例因子 $\\frac{AB}{AD}$。`,
                    ),
                    why(
                      BC + 1,
                      `$${DE} \\cdot \\frac{${AD + DB}}{${AD}} = ${BC}$; this is one more.`,
                      `$${DE} \\cdot \\frac{${AD + DB}}{${AD}} = ${BC}$；这个数多了 $1$。`,
                    ),
                  ].filter(firsts)
                : [
                    why(
                      Q.of(BC * AD, DB),
                      `This compares $AD$ with $DB$; $AD$ is compared with the whole side $AB = ${AD + DB}$.`,
                      `这里用 $AD$ 与 $DB$ 比较；$AD$ 应与整条边 $AB = ${AD + DB}$ 比较。`,
                    ),
                    why(BC - DB, `This subtracts lengths; similar sides are in proportion.`, `这里把长度相减了；相似三角形的边成比例。`),
                    why(
                      Q.of(BC, 2),
                      `This halves $BC$; $\\overline{DE}$ is a midsegment only when $AD = DB$.`,
                      `这是把 $BC$ 减半；只有 $AD = DB$ 时 $\\overline{DE}$ 才是中位线。`,
                    ),
                    why(
                      DE + 1,
                      `$${BC} \\cdot \\frac{${AD}}{${AD + DB}} = ${DE}$; this is one more.`,
                      `$${BC} \\cdot \\frac{${AD}}{${AD + DB}} = ${DE}$；这个数多了 $1$。`,
                    ),
                  ].filter(firsts),
              solution: t(
                `**Step 1: the whole side.** The parallel line makes triangle $ADE$ similar to triangle $ABC$, so compare the whole side $AB = ${AD} + ${DB} = ${AD + DB}$ with $AD$.\n\n**Step 2: the proportion.**${steps(askBC ? "\\frac{BC}{DE} = \\frac{AB}{AD}" : "\\frac{DE}{BC} = \\frac{AD}{AB}", askBC ? `BC = ${DE} \\cdot ${AD === 1 ? `${AD + DB}` : `\\frac{${AD + DB}}{${AD}}`} = ${BC}` : `DE = ${BC} \\cdot \\frac{${AD}}{${AD + DB}} = ${DE}`)}**Check.** $\\frac{DE}{BC} = \\frac{${DE}}{${BC}} = ${fr(DE, BC)}$ and $\\frac{AD}{AB} = \\frac{${AD}}{${AD + DB}} = ${fr(AD, AD + DB)}$.`,
                `**第一步：整条边。** 平行线使三角形 $ADE$ 与三角形 $ABC$ 相似，所以要用整条边 $AB = ${AD} + ${DB} = ${AD + DB}$ 与 $AD$ 比较。\n\n**第二步：比例式。**${steps(askBC ? "\\frac{BC}{DE} = \\frac{AB}{AD}" : "\\frac{DE}{BC} = \\frac{AD}{AB}", askBC ? `BC = ${DE} \\cdot ${AD === 1 ? `${AD + DB}` : `\\frac{${AD + DB}}{${AD}}`} = ${BC}` : `DE = ${BC} \\cdot \\frac{${AD}}{${AD + DB}} = ${DE}`)}**检验。** $\\frac{DE}{BC} = \\frac{${DE}}{${BC}} = ${fr(DE, BC)}$，$\\frac{AD}{AB} = \\frac{${AD}}{${AD + DB}} = ${fr(AD, AD + DB)}$。`,
              ),
            }),
            figure,
          );
        },
      ),
    ],
  ),
  intro: t(
    "A triangle has sides $3$, $4$ and $6$, and a similar triangle has longest side $18$. The scale factor is $\\frac{18}{6} = 3$, so its sides are $9$, $12$ and $18$, and its perimeter is $39$.\n\nCheck: $3(3 + 4 + 6) = 3 \\cdot 13 = 39$, the original perimeter scaled by the same factor.\n\nIn this lesson we find lengths and perimeters of a triangle described as similar to another, and lengths cut off by a line parallel to one side of a triangle.",
    "一个三角形的三边为 $3$、$4$、$6$，与它相似的三角形最长边为 $18$。比例因子是 $\\frac{18}{6} = 3$，所以三边为 $9$、$12$、$18$，周长为 $39$。\n\n检验：$3(3 + 4 + 6) = 3 \\cdot 13 = 39$，正是原周长按同一比例因子缩放。\n\n本课我们求被描述为与另一三角形相似的三角形的长度和周长，以及平行于三角形一边的直线截出的长度。",
  ),
};

// ---------------------------------------------------------------------------
// Measures recovered from other measures

/** recoveringMeasuresOfSquaresAndRectangles goes from area to perimeter and back. */
export const recoveringMeasuresOfSquaresAndRectangles: TopicDef = {
  ...topic(
    "recovering-measures-of-squares-and-rectangles",
    t("Recovering Measures of Squares and Rectangles", "还原正方形和长方形的量"),
    t(
      "Recover the side of a square or the sides of a rectangle from its area, perimeter or a relation between its sides, then find another measure.",
      "由面积、周长或边之间的关系还原正方形的边或长方形的边，再求另一个量。",
    ),
    ["area-of-rectangles-and-squares", "properties-of-rectangles-and-squares"],
    ["4.MD.A.3"],
    [
      kp(
        "from-one-measure-of-a-square-to-another",
        t("From one measure of a square to another", "由正方形的一个量求另一个量"),
        t(
          "Everything about a square follows from its side, so recover the side first. An area of $49$ gives a side of $\\sqrt{49} = 7$; a perimeter of $28$ gives a side of $\\frac{28}{4} = 7$. Going straight from area to perimeter by dividing or multiplying by four skips this step and is a common error.\n\n> **Watch out.** A square of area $36$ has side $6$ and perimeter $24$, not $\\frac{36}{4} = 9$ or $4 \\cdot 36 = 144$.",
          "正方形的一切都由边决定，所以先还原边。面积 $49$ 给出边长 $\\sqrt{49} = 7$；周长 $28$ 给出边长 $\\frac{28}{4} = 7$。直接把面积乘或除以四得到周长，跳过了这一步，是常见错误。\n\n> **注意。** 面积为 $36$ 的正方形边长是 $6$，周长是 $24$，不是 $\\frac{36}{4} = 9$ 或 $4 \\cdot 36 = 144$。",
        ),
        (rng) => {
          const s = rng.int(3, 25);
          const form = rng.int(0, 2);
          if (form === 0)
            return numberProblem({
              prompt: t(
                `A square has area $${s * s}$ square units. What is its perimeter?`,
                `一个正方形的面积是 $${s * s}$ 平方单位。它的周长是多少？`,
              ),
              answer: 4 * s,
              mistakes: [
                why(s, `This is the side; the perimeter is four sides.`, `这是边长；周长是四条边之和。`),
                why(4 * s * s, `This multiplies the area by $4$; find the side first.`, `这是把面积乘 $4$；应先求边长。`),
                why(
                  Q.of(s * s, 4),
                  `This divides the area by $4$; find the side first, $\\sqrt{${s * s}}$.`,
                  `这是把面积除以 $4$；应先求边长 $\\sqrt{${s * s}}$。`,
                ),
                why(2 * s, `This counts two sides; a square has four.`, `这里只算了两条边；正方形有四条边。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the side.** The perimeter depends on it: $\\sqrt{${s * s}} = ${s}$.\n\n**Step 2: the perimeter.** $4 \\cdot ${s} = ${4 * s}$.\n\n**Check.** A side of $\\frac{${4 * s}}{4} = ${s}$ gives an area of $${s}^{2} = ${s * s}$.`,
                `**第一步：边长。** 周长由它决定：$\\sqrt{${s * s}} = ${s}$。\n\n**第二步：周长。** $4 \\cdot ${s} = ${4 * s}$。\n\n**检验。** 边长 $\\frac{${4 * s}}{4} = ${s}$ 时面积是 $${s}^{2} = ${s * s}$。`,
              ),
            });
          if (form === 1)
            return numberProblem({
              prompt: t(
                `A square has perimeter $${4 * s}$ units. What is its area?`,
                `一个正方形的周长是 $${4 * s}$ 单位。它的面积是多少？`,
              ),
              answer: s * s,
              mistakes: [
                why(s, `This is the side; the area is the side squared.`, `这是边长；面积是边长的平方。`),
                why(
                  16 * s * s,
                  `This squares the perimeter; square the side, $\\frac{${4 * s}}{4}$.`,
                  `这是把周长平方；应把边长 $\\frac{${4 * s}}{4}$ 平方。`,
                ),
                why(4 * s, `This is the perimeter, which was given.`, `这是已知的周长。`),
                why(2 * s * s, `This doubles the area; the area is $${s}^{2}$.`, `这是面积的两倍；面积是 $${s}^{2}$。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the side.** $\\frac{${4 * s}}{4} = ${s}$.\n\n**Step 2: the area.** $${s}^{2} = ${s * s}$.\n\n**Check.** A side of $\\sqrt{${s * s}} = ${s}$ gives a perimeter of $4 \\cdot ${s} = ${4 * s}$.`,
                `**第一步：边长。** $\\frac{${4 * s}}{4} = ${s}$。\n\n**第二步：面积。** $${s}^{2} = ${s * s}$。\n\n**检验。** 边长 $\\sqrt{${s * s}} = ${s}$ 时周长是 $4 \\cdot ${s} = ${4 * s}$。`,
              ),
            });
          const m = rng.pick([2, 3]);
          return numberProblem({
            prompt: t(
              `A square has area $${s * s}$. A second square has sides $${m}$ times as long. What is the perimeter of the second square?`,
              `一个正方形的面积是 $${s * s}$。第二个正方形的边长是它的 $${m}$ 倍。第二个正方形的周长是多少？`,
            ),
            answer: 4 * m * s,
            mistakes: [
              why(m * s, `This is the side of the second square, not its perimeter.`, `这是第二个正方形的边长，不是周长。`),
              why(4 * s, `This is the perimeter of the first square.`, `这是第一个正方形的周长。`),
              why(
                4 * m * m * s,
                `This scales the perimeter by $${m}^{2}$; lengths scale by $${m}$, only areas by $${m}^{2}$.`,
                `这里把周长乘了 $${m}^{2}$；长度乘 $${m}$，只有面积才乘 $${m}^{2}$。`,
              ),
              why(m * m * s * s, `This is the area of the second square.`, `这是第二个正方形的面积。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: the first side.** $\\sqrt{${s * s}} = ${s}$, so the second side is $${m} \\cdot ${s} = ${m * s}$.\n\n**Step 2: the perimeter.** $4 \\cdot ${m * s} = ${4 * m * s}$.\n\n**Check.** The first perimeter is $${4 * s}$, and $${m} \\cdot ${4 * s} = ${4 * m * s}$: perimeters scale by the same factor as sides.`,
              `**第一步：第一个正方形的边长。** $\\sqrt{${s * s}} = ${s}$，所以第二个的边长是 $${m} \\cdot ${s} = ${m * s}$。\n\n**第二步：周长。** $4 \\cdot ${m * s} = ${4 * m * s}$。\n\n**检验。** 第一个正方形的周长是 $${4 * s}$，$${m} \\cdot ${4 * s} = ${4 * m * s}$：周长与边长按同一倍数缩放。`,
            ),
          });
        },
      ),
      kp(
        "from-a-relation-to-the-sides-of-a-rectangle",
        t("From a relation to the sides of a rectangle", "由关系求长方形的边"),
        t(
          "A rectangle has two unknown sides, so two facts are needed. If the length is $k$ times the width and the perimeter is $P$, write both sides with one letter: $2(kw + w) = P$. Solve for $w$, find the length, and only then compute the area or whatever else is asked for.\n\n> **Watch out.** A rectangle twice as long as it is wide with perimeter $30$ has $2(2w + w) = 30$, so $w = 5$, length $10$ and area $50$; it is not a square with side $\\frac{30}{4}$.",
          "长方形有两条未知的边，所以需要两个条件。若长是宽的 $k$ 倍，周长是 $P$，就用同一个字母表示两边：$2(kw + w) = P$。解出 $w$，求出长，然后再算面积或其他所求的量。\n\n> **注意。** 长是宽的两倍、周长为 $30$ 的长方形满足 $2(2w + w) = 30$，所以 $w = 5$，长为 $10$，面积为 $50$；它不是边长为 $\\frac{30}{4}$ 的正方形。",
        ),
        (rng) => {
          const w = rng.int(2, 15);
          const form = rng.int(0, 2);
          const k = rng.int(2, 5);
          const d = rng.int(2, 12);
          if (form === 0) {
            const l = k * w;
            const P = 2 * (l + w);
            return withFigure(
              numberProblem({
                prompt: t(
                  `The length of a rectangle is $${k}$ times its width, and its perimeter is $${P}$. What is its area?`,
                  `长方形的长是宽的 $${k}$ 倍，周长是 $${P}$。它的面积是多少？`,
                ),
                answer: l * w,
                mistakes: [
                  why(P, `This is the perimeter, which was given.`, `这是已知的周长。`),
                  why(w * w, `This squares the width; the area is length times width.`, `这是宽的平方；面积是长乘宽。`),
                  why(l * l, `This squares the length; the area is length times width.`, `这是长的平方；面积是长乘宽。`),
                  why(2 * l * w, `This doubles the area; the area is $${l} \\cdot ${w}$.`, `这是面积的两倍；面积是 $${l} \\cdot ${w}$。`),
                ].filter(firsts),
                solution: t(
                  `**Step 1: the width.** Write both sides with $w$ and use the perimeter.${steps(`2(${k}w + w) = ${P}`, `w = ${w}`)}**Step 2: the area.** The length is $${k} \\cdot ${w} = ${l}$, so the area is $${l} \\cdot ${w} = ${l * w}$.\n\n**Check.** $2(${l} + ${w}) = ${P}$, and $${l}$ is $${k}$ times $${w}$.`,
                  `**第一步：宽。** 用 $w$ 表示两边，由周长求 $w$。${steps(`2(${k}w + w) = ${P}`, `w = ${w}`)}**第二步：面积。** 长是 $${k} \\cdot ${w} = ${l}$，所以面积是 $${l} \\cdot ${w} = ${l * w}$。\n\n**检验。** $2(${l} + ${w}) = ${P}$，且 $${l}$ 是 $${w}$ 的 $${k}$ 倍。`,
                ),
              }),
              rectFigure(k, 1, `${k}w`, "w"),
            );
          }
          if (form === 1) {
            const l = w + d;
            const P = 2 * (l + w);
            return withFigure(
              numberProblem({
                prompt: t(
                  `The length of a rectangle is $${d}$ more than its width, and its perimeter is $${P}$. What is its area?`,
                  `长方形的长比宽多 $${d}$，周长是 $${P}$。它的面积是多少？`,
                ),
                answer: l * w,
                mistakes: [
                  why(P, `This is the perimeter, which was given.`, `这是已知的周长。`),
                  why(w * w, `This squares the width; the area is length times width.`, `这是宽的平方；面积是长乘宽。`),
                  why(l * l, `This squares the length; the area is length times width.`, `这是长的平方；面积是长乘宽。`),
                  why(l + w, `This is half the perimeter, a length plus a width, not an area.`, `这是周长的一半，即长加宽，不是面积。`),
                ].filter(firsts),
                solution: t(
                  `**Step 1: the width.** Write both sides with $w$ and use the perimeter.${steps(`2(w + ${d} + w) = ${P}`, `w = ${w}`)}**Step 2: the area.** The length is $${w} + ${d} = ${l}$, so the area is $${l} \\cdot ${w} = ${l * w}$.\n\n**Check.** $2(${l} + ${w}) = ${P}$, and $${l} - ${w} = ${d}$.`,
                  `**第一步：宽。** 用 $w$ 表示两边，由周长求 $w$。${steps(`2(w + ${d} + w) = ${P}`, `w = ${w}`)}**第二步：面积。** 长是 $${w} + ${d} = ${l}$，所以面积是 $${l} \\cdot ${w} = ${l * w}$。\n\n**检验。** $2(${l} + ${w}) = ${P}$，且 $${l} - ${w} = ${d}$。`,
                ),
              }),
              rectFigure(w + d, w, `w + ${d}`, "w"),
            );
          }
          const l = w + d;
          return numberProblem({
            prompt: t(
              `A rectangle has area $${l * w}$ and width $${w}$. What is its perimeter?`,
              `长方形的面积是 $${l * w}$，宽是 $${w}$。它的周长是多少？`,
            ),
            answer: 2 * (l + w),
            mistakes: [
              why(l + w, `This is half the perimeter; there are two lengths and two widths.`, `这是周长的一半；有两条长和两条宽。`),
              why(l, `This is the length, not the perimeter.`, `这是长，不是周长。`),
              why(2 * l + w, `This counts only one width; the perimeter has two.`, `这里只算了一条宽；周长包含两条宽。`),
              why(l * w, `This is the area, which was given.`, `这是已知的面积。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: the length.** Area is length times width: $\\frac{${l * w}}{${w}} = ${l}$.\n\n**Step 2: the perimeter.** $2(${l} + ${w}) = ${2 * (l + w)}$.\n\n**Check.** $${l} \\cdot ${w} = ${l * w}$, the given area.`,
              `**第一步：长。** 面积等于长乘宽：$\\frac{${l * w}}{${w}} = ${l}$。\n\n**第二步：周长。** $2(${l} + ${w}) = ${2 * (l + w)}$。\n\n**检验。** $${l} \\cdot ${w} = ${l * w}$，正是已知的面积。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A square of area $64$ has side $\\sqrt{64} = 8$ and perimeter $4 \\cdot 8 = 32$. A rectangle whose length is $3$ times its width and whose perimeter is also $32$ has $2(3w + w) = 32$, so $w = 4$, its length is $12$ and its area is $48$.\n\nCheck: $2(12 + 4) = 32$ and $12 = 3 \\cdot 4$.\n\nIn this lesson we recover the side of a square or the sides of a rectangle from an area, a perimeter or a relation between the sides, and then find another measure.",
    "面积为 $64$ 的正方形边长是 $\\sqrt{64} = 8$，周长是 $4 \\cdot 8 = 32$。长是宽的 $3$ 倍、周长也是 $32$ 的长方形满足 $2(3w + w) = 32$，所以 $w = 4$，长为 $12$，面积为 $48$。\n\n检验：$2(12 + 4) = 32$，且 $12 = 3 \\cdot 4$。\n\n本课我们由面积、周长或边之间的关系还原正方形的边或长方形的边，再求另一个量。",
  ),
};

/** triangleOnGrid draws a triangle on a coordinate grid. */
function triangleOnGrid(p: Pt, q: Pt, r: Pt, box?: boolean): Figure {
  const xs = [p[0], q[0], r[0], 0];
  const ys = [p[1], q[1], r[1], 0];
  const [x0, x1, y0, y1] = [Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1];
  const size = Math.max(x1 - x0, y1 - y0);
  const dashed = box
    ? (() => {
        const [a, b, c, d] = [
          Math.min(p[0], q[0], r[0]),
          Math.max(p[0], q[0], r[0]),
          Math.min(p[1], q[1], r[1]),
          Math.max(p[1], q[1], r[1]),
        ];
        const corners: Pt[] = [
          [a, c],
          [b, c],
          [b, d],
          [a, d],
        ];
        return corners.map((u, i) => ({ kind: "segment" as const, a: u, b: corners[(i + 1) % 4] as Pt, dashed: true }));
      })()
    : [];
  return {
    svg: plane({ xMin: x0, xMax: x0 + size, yMin: y0, yMax: y0 + size, labelEvery: size > 14 ? 2 : 1 }, [
      ...dashed,
      { kind: "segment", a: p, b: q, accent: true },
      { kind: "segment", a: q, b: r, accent: true },
      { kind: "segment", a: r, b: p, accent: true },
      { kind: "point", at: p },
      { kind: "point", at: q },
      { kind: "point", at: r },
    ]),
    alt: t(
      `A coordinate grid with a triangle whose vertices are $(${p[0]}, ${p[1]})$, $(${q[0]}, ${q[1]})$ and $(${r[0]}, ${r[1]})$.`,
      `坐标网格上的一个三角形，顶点为 $(${p[0]}, ${p[1]})$、$(${q[0]}, ${q[1]})$ 和 $(${r[0]}, ${r[1]})$。`,
    ),
  };
}

/** findingACoordinateTrianglesArea finds areas of triangles from their vertices. */
export const findingACoordinateTrianglesArea: TopicDef = {
  ...topic(
    "finding-a-coordinate-triangles-area",
    t("Finding a Coordinate Triangle's Area", "求坐标三角形的面积"),
    t(
      "Find the area of a triangle from the coordinates of its vertices, using a side along a grid line as the base or an enclosing rectangle when no side is.",
      "由顶点坐标求三角形的面积：有边沿网格线时以它为底，否则用外接长方形。",
    ),
    ["finding-areas-and-perimeters-in-the-coordinate-plane"],
    ["6.G.A.3"],
    [
      kp(
        "a-side-along-a-grid-line",
        t("A side along a grid line", "有一边沿网格线"),
        t(
          "If two vertices share a coordinate, the side between them lies along a grid line, and its length is the difference of the other coordinates. Use it as the base. The height is the distance from the third vertex to that line, again a difference of coordinates. The triangle need not have a right angle for this to work.\n\n> **Watch out.** The area is half the base times the height: a base of $6$ and a height of $4$ give $\\frac{1}{2} \\cdot 6 \\cdot 4 = 12$, not $24$.",
          "如果两个顶点有一个坐标相同，它们之间的边就沿着网格线，长度是另一个坐标的差。用它作底。高是第三个顶点到这条直线的距离，同样是坐标之差。这个方法不要求三角形有直角。\n\n> **注意。** 面积是底乘高的一半：底为 $6$、高为 $4$ 时面积是 $\\frac{1}{2} \\cdot 6 \\cdot 4 = 12$，不是 $24$。",
        ),
        (rng) => {
          const a = rng.int(-6, 2);
          const y = rng.int(-5, 3);
          const base = 2 * rng.int(1, 5);
          const h = rng.int(2, 8);
          const up = rng.bool() ? 1 : -1;
          const x3 = rng.int(a - 2, a + base + 2);
          const horizontal = rng.bool();
          const pts: readonly [Pt, Pt, Pt] = horizontal
            ? [
                [a, y],
                [a + base, y],
                [x3, y + up * h],
              ]
            : [
                [y, a],
                [y, a + base],
                [y + up * h, x3],
              ];
          const answer = (base * h) / 2;
          return withFigure(
            numberProblem({
              prompt: t(
                `What is the area of the triangle with vertices $(${pts[0][0]}, ${pts[0][1]})$, $(${pts[1][0]}, ${pts[1][1]})$ and $(${pts[2][0]}, ${pts[2][1]})$?`,
                `求顶点为 $(${pts[0][0]}, ${pts[0][1]})$、$(${pts[1][0]}, ${pts[1][1]})$、$(${pts[2][0]}, ${pts[2][1]})$ 的三角形的面积。`,
              ),
              answer,
              mistakes: [
                why(
                  base * h,
                  `This is base times height without the $\\frac{1}{2}$; a triangle is half of that rectangle.`,
                  `这是底乘高，漏了 $\\frac{1}{2}$；三角形是这个长方形的一半。`,
                ),
                why(
                  base + h,
                  `This adds the base and the height; the area multiplies them and halves the product.`,
                  `这里把底和高相加了；面积是两者之积的一半。`,
                ),
                why(h * h, `This uses the height twice; the base is $${base}$.`, `这里把高用了两次；底是 $${base}$。`),
                why(Q.of(base * base, 2), `This uses the base as the height; the height is $${h}$.`, `这里把底当成了高；高是 $${h}$。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the base.** The first two vertices share their ${horizontal ? "$y$" : "$x$"}-coordinate, so the side between them lies on a grid line and has length $${a + base} - ${a < 0 ? `(${a})` : a} = ${base}$.\n\n**Step 2: the height and the area.** The height is the distance from the third vertex to that line, $|${y + up * h} - ${y < 0 ? `(${y})` : y}| = ${h}$, so the area is $\\frac{1}{2}(${base})(${h}) = ${answer}$.\n\n**Check.** Twice the area is $${2 * answer} = ${base} \\cdot ${h}$, the rectangle on the same base and height.`,
                `**第一步：底。** 前两个顶点的${horizontal ? "纵" : "横"}坐标相同，所以它们之间的边在网格线上，长为 $${a + base} - ${a < 0 ? `(${a})` : a} = ${base}$。\n\n**第二步：高和面积。** 高是第三个顶点到这条直线的距离 $|${y + up * h} - ${y < 0 ? `(${y})` : y}| = ${h}$，所以面积是 $\\frac{1}{2}(${base})(${h}) = ${answer}$。\n\n**检验。** 面积的两倍是 $${2 * answer} = ${base} \\cdot ${h}$，即同底同高的长方形。`,
              ),
            }),
            triangleOnGrid(pts[0], pts[1], pts[2]),
          );
        },
      ),
      kp(
        "using-an-enclosing-rectangle",
        t("Using an enclosing rectangle", "用外接长方形"),
        t(
          "When no side lies along a grid line, draw the smallest rectangle around the triangle, with sides on grid lines. The rectangle is made up of the triangle and right triangles at the corners. Their legs can be read off the grid, so subtract their areas from the area of the rectangle to leave the area wanted.\n\n> **Watch out.** Each corner triangle is half of a rectangle: a corner with legs $3$ and $4$ takes away $\\frac{3 \\cdot 4}{2} = 6$, not $12$.",
          "如果没有边沿网格线，就画出外接最小的、各边在网格线上的长方形。这个长方形由所求三角形和角上的直角三角形组成。这些直角三角形的直角边可以从网格读出，从长方形面积中减去它们的面积，就得到所求面积。\n\n> **注意。** 每个角上的三角形都是一个长方形的一半：直角边为 $3$ 和 $4$ 的角上三角形要减去 $\\frac{3 \\cdot 4}{2} = 6$，不是 $12$。",
        ),
        (rng) => {
          // Vertices at a corner of the box and on the two far sides.
          const X = rng.int(4, 8);
          const Y = rng.int(4, 8);
          const u = rng.int(1, X - 1);
          const v = rng.int(1, Y - 1);
          const ox = rng.int(-2, 2);
          const oy = rng.int(-2, 2);
          const p: Pt = [ox, oy];
          const q: Pt = [ox + X, oy + v];
          const r: Pt = [ox + u, oy + Y];
          const box = X * Y;
          const c1 = X * v;
          const c2 = (X - u) * (Y - v);
          const c3 = u * Y;
          const answer = Q.of(2 * box - c1 - c2 - c3, 2);
          return withFigure(
            numberProblem({
              prompt: t(
                `What is the area of the triangle with vertices $(${p[0]}, ${p[1]})$, $(${q[0]}, ${q[1]})$ and $(${r[0]}, ${r[1]})$?`,
                `求顶点为 $(${p[0]}, ${p[1]})$、$(${q[0]}, ${q[1]})$、$(${r[0]}, ${r[1]})$ 的三角形的面积。`,
              ),
              answer,
              mistakes: [
                why(
                  box,
                  `This is the area of the enclosing rectangle; the three corner triangles still have to be taken away.`,
                  `这是外接长方形的面积；还要减去角上的三个三角形。`,
                ),
                why(
                  Q.of(box, 2),
                  `This is half the rectangle; the triangle is not half of it here, so subtract the corner triangles.`,
                  `这是长方形的一半；这里三角形不是它的一半，应减去角上的三角形。`,
                ),
                why(
                  Q.of(c1 + c2 + c3, 2),
                  `This is the total area of the corner triangles, the part outside the triangle.`,
                  `这是角上三个三角形的总面积，即三角形外面的部分。`,
                ),
                why(
                  box - c1 - c2 - c3,
                  `This subtracts the corner rectangles; each corner triangle is half of one.`,
                  `这里减去的是角上的长方形；每个角上三角形只是它的一半。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the enclosing rectangle.** No side lies on a grid line, so enclose the triangle in a rectangle of area $${X} \\cdot ${Y} = ${box}$.\n\n**Step 2: subtract the corner triangles.**${steps(`${box} - \\frac{${X} \\cdot ${v}}{2} - \\frac{${X - u} \\cdot ${Y - v}}{2} - \\frac{${u} \\cdot ${Y}}{2} = ${answer.toLatex()}`)}**Check.** $${answer.toLatex()} + ${Q.of(c1, 2).toLatex()} + ${Q.of(c2, 2).toLatex()} + ${Q.of(c3, 2).toLatex()} = ${box}$, the whole rectangle.`,
                `**第一步：外接长方形。** 没有边在网格线上，所以用面积为 $${X} \\cdot ${Y} = ${box}$ 的长方形围住三角形。\n\n**第二步：减去角上的三角形。**${steps(`${box} - \\frac{${X} \\cdot ${v}}{2} - \\frac{${X - u} \\cdot ${Y - v}}{2} - \\frac{${u} \\cdot ${Y}}{2} = ${answer.toLatex()}`)}**检验。** $${answer.toLatex()} + ${Q.of(c1, 2).toLatex()} + ${Q.of(c2, 2).toLatex()} + ${Q.of(c3, 2).toLatex()} = ${box}$，正是整个长方形。`,
              ),
            }),
            triangleOnGrid(p, q, r, true),
          );
        },
      ),
    ],
  ),
  intro: t(
    "The triangle with vertices $(1, 2)$, $(7, 2)$ and $(4, 6)$ has a base from $(1, 2)$ to $(7, 2)$ of length $7 - 1 = 6$, and its third vertex is $6 - 2 = 4$ above that line. Its area is $\\frac{1}{2} \\cdot 6 \\cdot 4 = 12$.\n\nCheck: the enclosing rectangle is $6$ by $4$, of area $24$; its two corner triangles each have area $\\frac{1}{2} \\cdot 3 \\cdot 4 = 6$, and $24 - 6 - 6 = 12$.\n\nIn this lesson we find the area of a triangle from the coordinates of its vertices, using a side along a grid line as the base, or an enclosing rectangle when no side lies on one.",
    "顶点为 $(1, 2)$、$(7, 2)$、$(4, 6)$ 的三角形，以 $(1, 2)$ 到 $(7, 2)$ 的边为底，长 $7 - 1 = 6$，第三个顶点在这条直线上方 $6 - 2 = 4$。面积是 $\\frac{1}{2} \\cdot 6 \\cdot 4 = 12$。\n\n检验：外接长方形是 $6$ 乘 $4$，面积 $24$；角上的两个三角形面积各为 $\\frac{1}{2} \\cdot 3 \\cdot 4 = 6$，$24 - 6 - 6 = 12$。\n\n本课我们由顶点坐标求三角形的面积：有边沿网格线时以它为底，否则用外接长方形。",
  ),
};

/** boxFigure draws a rectangular box with labels on three edges. */
function boxFigure(l: string, w: string, h: string): Figure {
  const [L, W, H] = [1.6, 0.6, 0.9];
  const f: readonly Pt[] = [
    [0, 0],
    [L, 0],
    [L, H],
    [0, H],
  ];
  const b = f.map((p): Pt => [p[0] + W * 0.7, p[1] + W * 0.5]);
  const edge = (a: Pt, c: Pt, dash?: boolean) => ({ pts: [a, c], ...(dash ? { dash: true } : {}) });
  return sceneFigure({
    shapes: [
      { pts: f, closed: true },
      edge(f[1] as Pt, b[1] as Pt),
      edge(f[2] as Pt, b[2] as Pt),
      edge(f[3] as Pt, b[3] as Pt),
      edge(b[1] as Pt, b[2] as Pt),
      edge(b[2] as Pt, b[3] as Pt),
      edge(f[0] as Pt, b[0] as Pt, true),
      edge(b[0] as Pt, b[1] as Pt, true),
      edge(b[0] as Pt, b[3] as Pt, true),
    ],
    labels: [
      { at: [L / 2, 0], text: l, from: [L / 2, H], by: 14 },
      { at: [L + (W * 0.7) / 2, (W * 0.5) / 2], text: w, from: [0, H], by: 16 },
      { at: [0, H / 2], text: h, from: [L, H / 2], by: 14 },
    ],
  });
}

/** cylinderFigure draws a cylinder with its radius and height labeled. */
function cylinderFigure(r: string, h: string): Figure {
  const ellipse = (y: number, from: number, to: number) =>
    Array.from({ length: 25 }, (_, i): Pt => {
      const a = rad(from + ((to - from) * i) / 24);
      return [Math.cos(a), y + 0.3 * Math.sin(a)];
    });
  return sceneFigure({
    shapes: [
      { pts: ellipse(1.6, 0, 360), closed: true },
      { pts: ellipse(0, 180, 360) },
      { pts: ellipse(0, 0, 180), dash: true },
      {
        pts: [
          [-1, 0],
          [-1, 1.6],
        ],
      },
      {
        pts: [
          [1, 0],
          [1, 1.6],
        ],
      },
      {
        pts: [
          [0, 1.6],
          [1, 1.6],
        ],
      },
    ],
    labels: [
      { at: [0.5, 1.6], text: r, from: [0.5, 0], by: 12 },
      { at: [1, 0.8], text: h, from: [0, 0.8], by: 14 },
    ],
  });
}

/** recoveringSolidMeasuresFromDiagrams finds a missing measure of a labeled solid from its volume or surface area. */
export const recoveringSolidMeasuresFromDiagrams: TopicDef = {
  ...topic(
    "recovering-solid-measures-from-diagrams",
    t("Recovering Solid Measures From Diagrams", "由示意图还原立体的量"),
    t(
      "Use a labeled diagram of a box or a cylinder together with its volume to find a missing measure, then find a further measure from it.",
      "利用长方体或圆柱的标注示意图及其体积求出缺失的量，再由此求另一个量。",
    ),
    ["volumes-of-cylinders", "surface-areas-of-rectangular-solids"],
    ["7.G.B.6", "8.G.C.9"],
    [
      kp(
        "a-box-with-one-edge-missing",
        t("A box with one edge missing", "缺一条棱的长方体"),
        t(
          "A diagram labels the edges it knows and leaves a letter on the others. Write the volume formula $V = lwh$ with those labels, then solve for the letter by dividing. Once all three edges are known, other measures are available, such as the surface area $2(lw + lh + wh)$, which counts each pair of opposite faces.\n\n> **Watch out.** A box $2$ by $3$ by $4$ has surface area $2(6 + 8 + 12) = 52$, not $6 + 8 + 12 = 26$: it has six faces, in three pairs.",
          "示意图标出已知的棱，其余的棱用字母表示。把这些标注代入体积公式 $V = lwh$，再用除法解出字母。三条棱都知道后，就能求其他量，比如表面积 $2(lw + lh + wh)$，它计入了每对相对的面。\n\n> **注意。** $2$ 乘 $3$ 乘 $4$ 的长方体表面积是 $2(6 + 8 + 12) = 52$，不是 $6 + 8 + 12 = 26$：它有六个面，分成三对。",
        ),
        (rng) => {
          const l = rng.int(3, 12);
          const w = rng.int(2, 8);
          const h = rng.int(2, 9);
          const V = l * w * h;
          const S = 2 * (l * w + l * h + w * h);
          const surface = rng.bool();
          return withFigure(
            numberProblem({
              prompt: t(
                `The volume of the box shown is $${V}$ cubic units. What is ${surface ? "its surface area, in square units" : "the value of $h$"}?`,
                `图中长方体的体积是 $${V}$ 立方单位。求${surface ? "它的表面积（平方单位）" : "$h$ 的值"}。`,
              ),
              answer: surface ? S : h,
              mistakes: surface
                ? [
                    why(
                      S / 2,
                      `This counts one face of each pair; opposite faces are equal, so double it.`,
                      `这里每对面只算了一个；相对的面相等，应乘 $2$。`,
                    ),
                    why(
                      l * w + l * h + w * h + l,
                      `This counts one face of each pair and adds an edge; the surface area is $2(lw + lh + wh)$.`,
                      `这里每对面只算了一个，又加上了一条棱；表面积是 $2(lw + lh + wh)$。`,
                    ),
                    why(V, `This is the volume, which was given.`, `这是已知的体积。`),
                    why(
                      2 * (l + w + h),
                      `This adds edges; the surface area adds the areas of the faces.`,
                      `这里把棱长相加了；表面积是各面面积之和。`,
                    ),
                  ].filter(firsts)
                : [
                    why(
                      V - l - w,
                      `This subtracts the edges from the volume; the edges multiply, so divide.`,
                      `这里用体积减去棱长；棱长是相乘的，应作除法。`,
                    ),
                    why(
                      Q.of(V, l),
                      `This divides by $${l}$ only; divide by $${l} \\cdot ${w} = ${l * w}$.`,
                      `这里只除以了 $${l}$；应除以 $${l} \\cdot ${w} = ${l * w}$。`,
                    ),
                    why(
                      Q.of(V, w),
                      `This divides by $${w}$ only; divide by $${l} \\cdot ${w} = ${l * w}$.`,
                      `这里只除以了 $${w}$；应除以 $${l} \\cdot ${w} = ${l * w}$。`,
                    ),
                    why(
                      h + 1,
                      `$${l} \\cdot ${w} \\cdot ${h + 1} = ${l * w * (h + 1)}$, not $${V}$.`,
                      `$${l} \\cdot ${w} \\cdot ${h + 1} = ${l * w * (h + 1)}$，不是 $${V}$。`,
                    ),
                  ].filter(firsts),
              solution: t(
                `**Step 1: the missing edge.** Put the labels into the volume formula: $${l} \\cdot ${w} \\cdot h = ${V}$, so $${l * w}h = ${V}$ and $h = ${h}$.\n\n**Step 2: ${surface ? "the surface area" : "the answer"}.** ${surface ? `Each pair of opposite faces counts twice, so the surface area is $2(${l * w} + ${l * h} + ${w * h}) = ${S}$.` : `So $h = \\frac{${V}}{${l * w}} = ${h}$.`}\n\n**Check.** $${l} \\cdot ${w} \\cdot ${h} = ${V}$, the given volume.`,
                `**第一步：缺失的棱。** 把标注代入体积公式：$${l} \\cdot ${w} \\cdot h = ${V}$，即 $${l * w}h = ${V}$，所以 $h = ${h}$。\n\n**第二步：${surface ? "表面积" : "答案"}。** ${surface ? `每对相对的面都算两次，所以表面积是 $2(${l * w} + ${l * h} + ${w * h}) = ${S}$。` : `所以 $h = \\frac{${V}}{${l * w}} = ${h}$。`}\n\n**检验。** $${l} \\cdot ${w} \\cdot ${h} = ${V}$，正是已知的体积。`,
              ),
            }),
            boxFigure(`${l}`, `${w}`, "h"),
          );
        },
      ),
      kp(
        "a-cylinder-with-one-measure-missing",
        t("A cylinder with one measure missing", "缺一个量的圆柱"),
        t(
          "A cylinder's volume is $V = \\pi r^{2}h$, its base area times its height. When a diagram gives $r$ and the volume, divide by $\\pi r^{2}$ to find $h$. When it gives $h$, divide by $\\pi h$ and then take a square root to find $r$. Volumes here are given as a multiple of $\\pi$, so $\\pi$ cancels.\n\n> **Watch out.** With volume $36\\pi$ and $h = 4$, $r^{2} = 9$, so $r = 3$, not $9$: finish with the square root.",
          "圆柱的体积是 $V = \\pi r^{2}h$，即底面积乘高。示意图给出 $r$ 和体积时，除以 $\\pi r^{2}$ 求 $h$。给出 $h$ 时，除以 $\\pi h$ 再开平方求 $r$。这里的体积写成 $\\pi$ 的倍数，所以 $\\pi$ 可以约去。\n\n> **注意。** 体积为 $36\\pi$、$h = 4$ 时，$r^{2} = 9$，所以 $r = 3$，不是 $9$：最后要开平方。",
        ),
        (rng) => {
          const r = rng.int(2, 9);
          const h = rng.int(2, 12);
          const k = r * r * h;
          const askH = rng.bool();
          return withFigure(
            numberProblem({
              prompt: t(
                `The volume of the cylinder shown is $${k}\\pi$ cubic units. What is the value of $${askH ? "h" : "r"}$?`,
                `图中圆柱的体积是 $${k}\\pi$ 立方单位。求 $${askH ? "h" : "r"}$ 的值。`,
              ),
              answer: askH ? h : r,
              solveFor: askH ? "h" : "r",
              mistakes: askH
                ? [
                    why(
                      Q.of(k, r),
                      `This divides by $r$; the formula has $r^{2} = ${r * r}$.`,
                      `这里除以了 $r$；公式中是 $r^{2} = ${r * r}$。`,
                    ),
                    why(
                      k - r * r,
                      `This subtracts $r^{2}$; in $V = \\pi r^{2}h$ the factors multiply, so divide.`,
                      `这里减去了 $r^{2}$；$V = \\pi r^{2}h$ 中各因数相乘，应作除法。`,
                    ),
                    why(
                      h + r,
                      `$\\pi \\cdot ${r}^{2} \\cdot ${h + r} = ${r * r * (h + r)}\\pi$, not $${k}\\pi$.`,
                      `$\\pi \\cdot ${r}^{2} \\cdot ${h + r} = ${r * r * (h + r)}\\pi$，不是 $${k}\\pi$。`,
                    ),
                  ].filter(firsts)
                : [
                    why(Q.of(k, h), `This is $r^{2}$; take its square root to find $r$.`, `这是 $r^{2}$；还要开平方才得 $r$。`),
                    why(
                      Q.of(k, 2 * h),
                      `This divides by $2h$; divide by $h$ to get $r^{2}$, then take the square root.`,
                      `这里除以了 $2h$；应除以 $h$ 得 $r^{2}$，再开平方。`,
                    ),
                    why(
                      r + h,
                      `$\\pi (${r + h})^{2} \\cdot ${h} = ${(r + h) * (r + h) * h}\\pi$, not $${k}\\pi$.`,
                      `$\\pi (${r + h})^{2} \\cdot ${h} = ${(r + h) * (r + h) * h}\\pi$，不是 $${k}\\pi$。`,
                    ),
                  ].filter(firsts),
              solution: t(
                `**Step 1: put the labels into $V = \\pi r^{2}h$.** The factor $\\pi$ cancels because the volume is a multiple of it: ${askH ? `$${k} = ${r * r}h$` : `$${k} = ${h}r^{2}$`}.\n\n**Step 2: solve.**${steps(askH ? `h = \\frac{${k}}{${r * r}} = ${h}` : `r^{2} = \\frac{${k}}{${h}} = ${r * r}, \\quad r = ${r}`)}**Check.** $\\pi \\cdot ${r}^{2} \\cdot ${h} = ${k}\\pi$.`,
                `**第一步：把标注代入 $V = \\pi r^{2}h$。** 体积是 $\\pi$ 的倍数，所以 $\\pi$ 可以约去：${askH ? `$${k} = ${r * r}h$` : `$${k} = ${h}r^{2}$`}。\n\n**第二步：求解。**${steps(askH ? `h = \\frac{${k}}{${r * r}} = ${h}` : `r^{2} = \\frac{${k}}{${h}} = ${r * r}, \\quad r = ${r}`)}**检验。** $\\pi \\cdot ${r}^{2} \\cdot ${h} = ${k}\\pi$。`,
              ),
            }),
            askH ? cylinderFigure(`${r}`, "h") : cylinderFigure("r", `${h}`),
          );
        },
      ),
    ],
  ),
  intro: t(
    "A box $5$ by $4$ by $h$ has volume $60$, so $20h = 60$ and $h = 3$. Its surface area is then $2(5 \\cdot 4 + 5 \\cdot 3 + 4 \\cdot 3) = 2(20 + 15 + 12) = 94$.\n\nCheck: $5 \\cdot 4 \\cdot 3 = 60$, the given volume.\n\nIn this lesson we use a labeled diagram of a box or a cylinder together with its volume to find a missing measure, and then a further measure from it.",
    "一个 $5$ 乘 $4$ 乘 $h$ 的长方体体积是 $60$，所以 $20h = 60$，$h = 3$。于是它的表面积是 $2(5 \\cdot 4 + 5 \\cdot 3 + 4 \\cdot 3) = 2(20 + 15 + 12) = 94$。\n\n检验：$5 \\cdot 4 \\cdot 3 = 60$，正是已知的体积。\n\n本课我们利用长方体或圆柱的标注示意图及其体积求出缺失的量，再由此求另一个量。",
  ),
};

// ---------------------------------------------------------------------------
// Circles

/** reasoningFromCompositeCircleFigures finds shaded areas and lengths of figures built from circles. */
export const reasoningFromCompositeCircleFigures: TopicDef = {
  ...topic(
    "reasoning-from-composite-circle-figures",
    t("Reasoning From Composite Circle Figures", "由组合圆形图推理"),
    t(
      "Find the area between two circles and the part of a square outside its inscribed circle, by subtracting the area of one region from another.",
      "用一个区域的面积减去另一个区域的面积，求两圆之间的面积和正方形内切圆之外的部分。",
    ),
    ["composite-shapes-with-circles"],
    ["7.G.B.4", "7.G.B.6"],
    [
      kp(
        "the-area-between-two-circles",
        t("The area between two circles", "两圆之间的面积"),
        t(
          "The region between two circles with one center is the larger disk with the smaller one removed, so its area is $\\pi R^{2} - \\pi r^{2}$. Square each radius before subtracting. The tempting $\\pi(R - r)^{2}$ gives the area of a circle whose radius is the gap, which is much too small.\n\n> **Watch out.** With radii $5$ and $3$ the ring is $25\\pi - 9\\pi = 16\\pi$, not $\\pi(5 - 3)^{2} = 4\\pi$.",
          "同心两圆之间的区域，是大圆去掉小圆，所以面积是 $\\pi R^{2} - \\pi r^{2}$。要先分别平方再相减。容易误用的 $\\pi(R - r)^{2}$ 是半径等于两圆间距的圆的面积，比实际小得多。\n\n> **注意。** 半径为 $5$ 和 $3$ 时，圆环面积是 $25\\pi - 9\\pi = 16\\pi$，不是 $\\pi(5 - 3)^{2} = 4\\pi$。",
        ),
        (rng) => {
          const r = rng.int(1, 8);
          const R = r + rng.int(1, 6);
          const k = R * R - r * r;
          return withFigure(
            numberProblem({
              prompt: t(
                `The two circles shown share a center, with radii as labeled. The area of the shaded ring, in square units, is $k\\pi$. What is $k$?`,
                `图中两圆同心，半径如图所标。阴影圆环的面积（平方单位）是 $k\\pi$。求 $k$。`,
              ),
              answer: k,
              solveFor: "k",
              mistakes: [
                why(
                  (R - r) * (R - r),
                  `This squares the gap $${R} - ${r}$; square each radius first, then subtract: $${R * R} - ${r * r}$.`,
                  `这里把间距 $${R} - ${r}$ 平方了；应先分别平方再相减：$${R * R} - ${r * r}$。`,
                ),
                why(
                  R - r,
                  `This is the gap between the radii, a length; the ring's area uses the squares of the radii.`,
                  `这是两半径之差，是长度；圆环面积要用半径的平方。`,
                ),
                why(
                  R * R + r * r,
                  `This adds the two disks; the small disk is removed, so subtract it.`,
                  `这里把两个圆的面积相加了；小圆被挖去，应相减。`,
                ),
                why(
                  2 * (R - r),
                  `This doubles the gap between the radii; the area is $${R}^{2} - ${r}^{2}$ times $\\pi$.`,
                  `这里把两半径之差乘了 $2$；面积是 $${R}^{2} - ${r}^{2}$ 乘 $\\pi$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the two disks.** The large disk has area $\\pi(${R})^{2} = ${R * R}\\pi$ and the small one $\\pi(${r})^{2} = ${r * r}\\pi$.\n\n**Step 2: subtract.** The ring is the large disk with the small one removed.${steps(`${R * R}\\pi - ${r * r}\\pi = ${k}\\pi`)}So $k = ${k}$.\n\n**Check.** $${r * r}\\pi + ${k}\\pi = ${R * R}\\pi$, the whole large disk.`,
                `**第一步：两个圆。** 大圆面积是 $\\pi(${R})^{2} = ${R * R}\\pi$，小圆面积是 $\\pi(${r})^{2} = ${r * r}\\pi$。\n\n**第二步：相减。** 圆环是大圆去掉小圆。${steps(`${R * R}\\pi - ${r * r}\\pi = ${k}\\pi`)}所以 $k = ${k}$。\n\n**检验。** $${r * r}\\pi + ${k}\\pi = ${R * R}\\pi$，正是整个大圆。`,
              ),
            }),
            ringFigure(r, R),
          );
        },
      ),
      kp(
        "a-square-around-a-circle",
        t("A square around a circle", "圆外的正方形"),
        t(
          "A circle inscribed in a square touches all four sides, so its diameter equals the side of the square and its radius is half the side. The shaded corners are the square with the circle removed: $s^{2} - \\pi\\left(\\frac{s}{2}\\right)^{2}$. Using the whole side as the radius is the common error here.\n\n> **Watch out.** In a square of side $10$ the circle's radius is $5$, so the corners have area $100 - 25\\pi$, not $100 - 100\\pi$.",
          "正方形的内切圆与四条边都相切，所以直径等于正方形的边长，半径是边长的一半。阴影的四个角是正方形去掉圆：$s^{2} - \\pi\\left(\\frac{s}{2}\\right)^{2}$。把整条边当作半径是这里常见的错误。\n\n> **注意。** 边长为 $10$ 的正方形中，圆的半径是 $5$，所以四个角的面积是 $100 - 25\\pi$，不是 $100 - 100\\pi$。",
        ),
        (rng) => {
          const r = rng.int(3, 20);
          const s = 2 * r;
          const byPerimeter = rng.bool();
          const area = `${s * s} - ${r * r}\\pi`;
          const math = (v: string) => same(`$${v}$`);
          return withFigure(
            reasoned(
              pickChoice(
                rng,
                t(
                  `A circle is inscribed in a square with ${byPerimeter ? `perimeter $${4 * s}$` : `side length $${s}$`}. What is the area of the shaded region inside the square and outside the circle?`,
                  `圆内切于${byPerimeter ? `周长为 $${4 * s}$` : `边长为 $${s}$`} 的正方形。正方形内、圆外的阴影区域面积是多少？`,
                ),
                math(area),
                [math(`${s * s} - ${s * s}\\pi`), math(`${s * s} - ${s}\\pi`), math(`${4 * s} - ${r * r}\\pi`)],
                t(
                  `**Step 1: the radius.** ${byPerimeter ? `The side is $${4 * s} \\div 4 = ${s}$. ` : ""}The circle touches all four sides, so its diameter equals the side $${s}$ and its radius is $${r}$.\n\n**Step 2: subtract the circle from the square.** $${s}^{2} - \\pi(${r})^{2} = ${area}$.\n\n**Check.** $${r * r}\\pi \\approx ${(r * r * Math.PI).toFixed(1)}$ is less than $${s * s}$, so the shaded area is positive, as it must be.`,
                  `**第一步：半径。** ${byPerimeter ? `边长是 $${4 * s} \\div 4 = ${s}$。` : ""}圆与四条边都相切，所以直径等于边长 $${s}$，半径是 $${r}$。\n\n**第二步：从正方形中减去圆。** $${s}^{2} - \\pi(${r})^{2} = ${area}$。\n\n**检验。** $${r * r}\\pi \\approx ${(r * r * Math.PI).toFixed(1)}$ 小于 $${s * s}$，所以阴影面积为正，理应如此。`,
                ),
              ),
              [
                because(
                  math(`${s * s} - ${s * s}\\pi`),
                  `This uses the side $${s}$ as the radius; the radius is half the side, $${r}$.`,
                  `这里把边长 $${s}$ 当成了半径；半径是边长的一半 $${r}$。`,
                ),
                because(
                  math(`${s * s} - ${s}\\pi`),
                  `This takes the circle's area as $${s}\\pi$, using the diameter without squaring; the area is $\\pi(${r})^{2} = ${r * r}\\pi$.`,
                  `这里把圆面积当作 $${s}\\pi$，用了直径又没有平方；圆面积是 $\\pi(${r})^{2} = ${r * r}\\pi$。`,
                ),
                because(
                  math(`${4 * s} - ${r * r}\\pi`),
                  `This uses the perimeter $${4 * s}$ in place of the square's area $${s * s}$.`,
                  `这里用周长 $${4 * s}$ 代替了正方形的面积 $${s * s}$。`,
                ),
              ],
            ),
            squareCircleFigure(byPerimeter ? { shade: true } : { side: `${s}`, shade: true }),
          );
        },
      ),
    ],
  ),
  intro: t(
    "Two circles share a center, with radii $5$ and $3$. The ring between them is the large disk with the small one removed: $\\pi(5)^{2} - \\pi(3)^{2} = 25\\pi - 9\\pi = 16\\pi$.\n\nCheck: the small disk and the ring together make the large disk, $9\\pi + 16\\pi = 25\\pi$.\n\nIn this lesson we find the area between two circles and the part of a square outside its inscribed circle, by subtracting the area of one region from another.",
    "两圆同心，半径为 $5$ 和 $3$。它们之间的圆环是大圆去掉小圆：$\\pi(5)^{2} - \\pi(3)^{2} = 25\\pi - 9\\pi = 16\\pi$。\n\n检验：小圆与圆环合起来是大圆，$9\\pi + 16\\pi = 25\\pi$。\n\n本课我们用一个区域的面积减去另一个区域的面积，求两圆之间的面积和正方形内切圆之外的部分。",
  ),
};

/** centralAngles lists central angles in degrees. */
const centralAngles = [30, 45, 60, 72, 90, 120, 135, 150, 180, 210, 240, 270, 300];

/** recoveringMeasuresFromCentralAngles finds a radius or a central angle from an arc length or a sector area. */
export const recoveringMeasuresFromCentralAngles: TopicDef = {
  ...topic(
    "recovering-measures-from-central-angles",
    t("Recovering Measures From Central Angles", "由圆心角还原量"),
    t(
      "Use the share of a circle that a central angle takes to recover the radius from an arc or sector, or the angle from an arc or sector and the radius.",
      "利用圆心角占整圆的份额，由弧或扇形还原半径，或由弧或扇形和半径还原圆心角。",
    ),
    ["calculating-areas-of-circular-sectors"],
    ["HSG.C.B.5"],
    [
      kp(
        "the-radius-from-a-sector",
        t("The radius from a sector", "由扇形求半径"),
        t(
          "A central angle takes the fraction $\\frac{\\theta}{360}$ of the circle, so the arc is that fraction of the circumference and the sector is that fraction of the area. Dividing a given arc or sector by this fraction recovers the whole circle's measure, from which the radius follows. For an area this last step needs a square root.\n\n> **Watch out.** A $90^{\\circ}$ sector of area $9\\pi$ is $\\frac{1}{4}$ of the circle, so $\\pi r^{2} = 36\\pi$ and $r = 6$, not $36$.",
          "圆心角占整圆的 $\\frac{\\theta}{360}$，所以弧是圆周长的这一份额，扇形是圆面积的这一份额。用已知的弧或扇形除以这个份额，就得到整圆的量，再由此求半径。对面积来说，最后一步要开平方。\n\n> **注意。** 面积为 $9\\pi$ 的 $90^{\\circ}$ 扇形占圆的 $\\frac{1}{4}$，所以 $\\pi r^{2} = 36\\pi$，$r = 6$，不是 $36$。",
        ),
        (rng) => {
          const a = rng.pick(centralAngles);
          const arc = rng.bool();
          const options = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30].filter((r) =>
            arc ? (a * r) % 180 === 0 : (a * r * r) % 360 === 0,
          );
          const r = rng.pick(options.length ? options : [12]);
          const v = arc ? (a * r) / 180 : (a * r * r) / 360;
          const name = arc ? t("arc", "弧") : t("sector", "扇形");
          const whole = arc ? 2 * r : r * r;
          return withFigure(
            numberProblem({
              prompt: arc
                ? t(
                    `In the figure, a central angle of $${deg(a)}$ cuts off an arc of length $${v}\\pi$. What is the radius of the circle?`,
                    `图中 $${deg(a)}$ 的圆心角所对的弧长为 $${v}\\pi$。求圆的半径。`,
                  )
                : t(
                    `In the figure, a sector with a central angle of $${deg(a)}$ has area $${v}\\pi$. What is the radius of the circle?`,
                    `图中圆心角为 $${deg(a)}$ 的扇形面积为 $${v}\\pi$。求圆的半径。`,
                  ),
              answer: r,
              mistakes: [
                why(
                  whole,
                  arc
                    ? `This is $2r$, the circumference divided by $\\pi$; halve it to get $r$.`
                    : `This is $r^{2}$, the area divided by $\\pi$; take its square root to get $r$.`,
                  arc
                    ? `这是 $2r$，即圆周长除以 $\\pi$；还要除以 $2$ 才得 $r$。`
                    : `这是 $r^{2}$，即圆面积除以 $\\pi$；还要开平方才得 $r$。`,
                ),
                why(
                  v,
                  `This is the given ${name.en} divided by $\\pi$; it is only $${fr(a, 360)}$ of the circle.`,
                  `这是已知的${name["zh-CN"]}除以 $\\pi$；它只占整圆的 $${fr(a, 360)}$。`,
                ),
                why(
                  Q.of(360, a),
                  `This is $\\frac{360}{${a}}$, the number of such ${name.en}s in the circle, not the radius.`,
                  `这是 $\\frac{360}{${a}}$，即整圆含有几个这样的${name["zh-CN"]}，不是半径。`,
                ),
                why(
                  r + 2,
                  arc
                    ? `A radius of $${r + 2}$ gives an arc of $${Q.of(a * (r + 2), 180).toLatex()}\\pi$, not $${v}\\pi$.`
                    : `A radius of $${r + 2}$ gives a sector of $${Q.of(a * (r + 2) * (r + 2), 360).toLatex()}\\pi$, not $${v}\\pi$.`,
                  arc
                    ? `半径为 $${r + 2}$ 时弧长是 $${Q.of(a * (r + 2), 180).toLatex()}\\pi$，不是 $${v}\\pi$。`
                    : `半径为 $${r + 2}$ 时扇形面积是 $${Q.of(a * (r + 2) * (r + 2), 360).toLatex()}\\pi$，不是 $${v}\\pi$。`,
                ),
                ...(arc
                  ? [
                      why(
                        Q.of(r, 2),
                        `This halves the radius once too often: $2\\pi r = ${whole}\\pi$ gives $r = ${r}$.`,
                        `这里多除了一次 $2$：$2\\pi r = ${whole}\\pi$ 得 $r = ${r}$。`,
                      ),
                    ]
                  : []),
              ].filter(firsts),
              solution: t(
                `**Step 1: the share of the circle.** The ${name.en} takes $\\frac{${a}}{360} = ${fr(a, 360)}$ of the circle, so divide to recover the whole ${arc ? "circumference" : "area"}.${steps(arc ? `2\\pi r = ${v}\\pi \\div ${fr(a, 360)} = ${whole}\\pi` : `\\pi r^{2} = ${v}\\pi \\div ${fr(a, 360)} = ${whole}\\pi`)}**Step 2: the radius.** ${arc ? `$2r = ${whole}$, so $r = ${r}$.` : `$r^{2} = ${whole}$, so $r = ${r}$.`}\n\n**Check.** ${arc ? `$${fr(a, 360)} \\cdot 2\\pi(${r}) = ${v}\\pi$` : `$${fr(a, 360)} \\cdot \\pi(${r})^{2} = ${v}\\pi$`}, the given ${name.en}.`,
                `**第一步：占整圆的份额。** ${name["zh-CN"]}占整圆的 $\\frac{${a}}{360} = ${fr(a, 360)}$，所以用除法还原整个${arc ? "圆周长" : "圆面积"}。${steps(arc ? `2\\pi r = ${v}\\pi \\div ${fr(a, 360)} = ${whole}\\pi` : `\\pi r^{2} = ${v}\\pi \\div ${fr(a, 360)} = ${whole}\\pi`)}**第二步：半径。** ${arc ? `$2r = ${whole}$，所以 $r = ${r}$。` : `$r^{2} = ${whole}$，所以 $r = ${r}$。`}\n\n**检验。** ${arc ? `$${fr(a, 360)} \\cdot 2\\pi(${r}) = ${v}\\pi$` : `$${fr(a, 360)} \\cdot \\pi(${r})^{2} = ${v}\\pi$`}，正是已知的${name["zh-CN"]}。`,
              ),
            }),
            sectorFigure(a, deg(a).replace("^{\\circ}", "°"), null),
          );
        },
      ),
      kp(
        "the-central-angle-from-a-sector",
        t("The central angle from a sector", "由扇形求圆心角"),
        t(
          "If the radius is known too, compare the part with the whole. The arc over the circumference, or the sector over the area of the circle, is the share of the circle, and multiplying by $360^{\\circ}$ turns that share into degrees. An arc of $4\\pi$ on a circle of radius $6$ is $\\frac{4\\pi}{12\\pi} = \\frac{1}{3}$ of it, or $120^{\\circ}$.\n\n> **Watch out.** Divide by the whole circle, not by the radius: an arc of $3\\pi$ on a circle of radius $6$ is $\\frac{3\\pi}{12\\pi} = \\frac{1}{4}$ of it, so $90^{\\circ}$.",
          "半径也已知时，就比较部分和整体。弧长除以圆周长，或扇形面积除以圆面积，就是占整圆的份额，乘 $360^{\\circ}$ 就化成度数。半径为 $6$ 的圆上弧长 $4\\pi$ 占 $\\frac{4\\pi}{12\\pi} = \\frac{1}{3}$，即 $120^{\\circ}$。\n\n> **注意。** 要除以整圆的量，不是除以半径：半径为 $6$ 的圆上弧长 $3\\pi$ 占 $\\frac{3\\pi}{12\\pi} = \\frac{1}{4}$，所以是 $90^{\\circ}$。",
        ),
        (rng) => {
          const a = rng.pick(centralAngles);
          const arc = rng.bool();
          const options = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30].filter((r) =>
            arc ? (a * r) % 180 === 0 : (a * r * r) % 360 === 0,
          );
          const r = rng.pick(options.length ? options : [12]);
          const v = arc ? (a * r) / 180 : (a * r * r) / 360;
          const whole = arc ? 2 * r : r * r;
          return withFigure(
            numberProblem({
              prompt: arc
                ? t(
                    `A circle of radius $${r}$ has an arc of length $${v}\\pi$. What is the measure, in degrees, of its central angle?`,
                    `半径为 $${r}$ 的圆上有一段长为 $${v}\\pi$ 的弧。它所对的圆心角是多少度？`,
                  )
                : t(
                    `A circle of radius $${r}$ has a sector of area $${v}\\pi$. What is the measure, in degrees, of its central angle?`,
                    `半径为 $${r}$ 的圆中有一个面积为 $${v}\\pi$ 的扇形。它的圆心角是多少度？`,
                  ),
              answer: a,
              mistakes: [
                why(
                  Q.of(v * 180, whole),
                  `This multiplies the share by $180$; a whole circle is $360^{\\circ}$.`,
                  `这里用份额乘了 $180$；整圆是 $360^{\\circ}$。`,
                ),
                why(
                  Q.of(v * 360, r),
                  `This divides by the radius $${r}$; divide by the whole ${arc ? "circumference" : "area"}, $${whole}\\pi$.`,
                  `这里除以了半径 $${r}$；应除以整圆的${arc ? "周长" : "面积"} $${whole}\\pi$。`,
                ),
                why(
                  360 - a,
                  `This is the angle of the rest of the circle, outside the ${arc ? "arc" : "sector"}.`,
                  `这是${arc ? "弧" : "扇形"}以外其余部分的角。`,
                ),
                why(Q.of(a, 2), `This halves the angle; the share times $360$ is $${a}$.`, `这里把角减半了；份额乘 $360$ 是 $${a}$。`),
              ].filter(firsts),
              unit: "°",
              solution: t(
                `**Step 1: the whole circle.** With radius $${r}$, the whole ${arc ? `circumference is $2\\pi(${r}) = ${whole}\\pi$` : `area is $\\pi(${r})^{2} = ${whole}\\pi$`}.\n\n**Step 2: the share, in degrees.**${steps(`\\frac{${v}\\pi}{${whole}\\pi} \\cdot 360 = ${a}`)}**Check.** $\\frac{${a}}{360} \\cdot ${whole}\\pi = ${v}\\pi$, the given ${arc ? "arc" : "sector"}.`,
                `**第一步：整圆。** 半径为 $${r}$，整圆的${arc ? `周长是 $2\\pi(${r}) = ${whole}\\pi$` : `面积是 $\\pi(${r})^{2} = ${whole}\\pi$`}。\n\n**第二步：份额化成度数。**${steps(`\\frac{${v}\\pi}{${whole}\\pi} \\cdot 360 = ${a}`)}**检验。** $\\frac{${a}}{360} \\cdot ${whole}\\pi = ${v}\\pi$，正是已知的${arc ? "弧" : "扇形"}。`,
              ),
            }),
            sectorFigure(a, "?", `${r}`),
          );
        },
      ),
    ],
  ),
  intro: t(
    "A central angle of $120^{\\circ}$ cuts off an arc of length $4\\pi$. The angle takes $\\frac{120}{360} = \\frac{1}{3}$ of the circle, so the circumference is $4\\pi \\div \\frac{1}{3} = 12\\pi$. Then $2\\pi r = 12\\pi$ and $r = 6$.\n\nCheck: $\\frac{1}{3} \\cdot 2\\pi(6) = 4\\pi$, the given arc.\n\nIn this lesson we use the share of a circle that a central angle takes to recover the radius from an arc or sector, or the angle from an arc or sector and the radius.",
    "$120^{\\circ}$ 的圆心角所对的弧长为 $4\\pi$。这个角占整圆的 $\\frac{120}{360} = \\frac{1}{3}$，所以圆周长是 $4\\pi \\div \\frac{1}{3} = 12\\pi$。于是 $2\\pi r = 12\\pi$，$r = 6$。\n\n检验：$\\frac{1}{3} \\cdot 2\\pi(6) = 4\\pi$，正是已知的弧长。\n\n本课我们利用圆心角占整圆的份额，由弧或扇形还原半径，或由弧或扇形和半径还原圆心角。",
  ),
};

/** circlePoints are right triangles whose legs are coordinates of a point on a circle centered at the origin. */
const circlePoints: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
  [7, 24, 25],
  [10, 24, 26],
  [12, 16, 20],
  [15, 20, 25],
  [20, 21, 29],
];

/** usingACircleWithASecondCondition finds a point or a chord of a circle from the equation or the size of the circle and a further condition. */
export const usingACircleWithASecondCondition: TopicDef = {
  ...topic(
    "using-a-circle-with-a-second-condition",
    t("Using a Circle With a Second Condition", "利用圆和第二个条件"),
    t(
      "Combine a circle's equation, area or circumference with a further condition, such as a coordinate and a quadrant or a chord's distance from the center.",
      "把圆的方程、面积或周长与另一个条件（如坐标和象限、弦到圆心的距离）结合起来。",
    ),
    ["equations-of-circles-centered-at-the-origin"],
    ["HSG.GPE.A.1", "HSG.C.A.2"],
    [
      kp(
        "a-point-on-a-circle-in-a-quadrant",
        t("A point on a circle in a quadrant", "圆上某象限中的点"),
        t(
          "A point $(x, y)$ on the circle $x^{2} + y^{2} = r^{2}$ makes a right triangle with the axes, so one coordinate and the radius give the other by subtraction. The equation allows two signs, and the quadrant, which is the second condition, chooses one. In quadrant II, for example, $x$ is negative and $y$ is positive.\n\n> **Watch out.** On $x^{2} + y^{2} = 25$ with $x = 3$, subtract squares: $y^{2} = 25 - 9 = 16$, so $y = \\pm 4$, not $25 - 3$; in quadrant IV it is $y = -4$.",
          "圆 $x^{2} + y^{2} = r^{2}$ 上的点 $(x, y)$ 与坐标轴构成直角三角形，所以由一个坐标和半径相减可得另一个坐标。方程允许两种符号，第二个条件象限决定取哪一种。例如在第二象限，$x$ 为负，$y$ 为正。\n\n> **注意。** 在 $x^{2} + y^{2} = 25$ 上 $x = 3$ 时，要减去平方：$y^{2} = 25 - 9 = 16$，所以 $y = \\pm 4$，不是 $25 - 3$；在第四象限 $y = -4$。",
        ),
        (rng) => {
          const tr = rng.pick(circlePoints) as readonly [number, number, number];
          const swap = rng.bool();
          const a = swap ? tr[1] : tr[0];
          const b = swap ? tr[0] : tr[1];
          const r = tr[2];
          const q = rng.int(1, 4);
          const sx = q === 1 || q === 4 ? 1 : -1;
          const sy = q <= 2 ? 1 : -1;
          const names = ["I", "II", "III", "IV"][q - 1] as string;
          const zh = ["一", "二", "三", "四"][q - 1] as string;
          const giveX = rng.bool();
          const answer = giveX ? sy * b : sx * a;
          const form = rng.int(0, 2);
          const size =
            form === 0
              ? `$x^{2} + y^{2} = ${r * r}$`
              : form === 1
                ? `the circle centered at the origin with area $${r * r}\\pi$`
                : `the circle centered at the origin with circumference $${2 * r}\\pi$`;
          const sizeZh =
            form === 0
              ? `$x^{2} + y^{2} = ${r * r}$`
              : form === 1
                ? `圆心在原点、面积为 $${r * r}\\pi$ 的圆`
                : `圆心在原点、周长为 $${2 * r}\\pi$ 的圆`;
          const given = giveX ? `x = ${sx * a}` : `y = ${sy * b}`;
          return numberProblem({
            prompt: t(
              `A point in quadrant ${names} lies on ${form === 0 ? "the circle " : ""}${size}, and at that point $${given}$. What is its ${giveX ? "$y$" : "$x$"}-coordinate?`,
              `第${zh}象限中的一点在${form === 0 ? "圆 " : ""}${sizeZh}上，在该点处 $${given}$。它的${giveX ? "纵" : "横"}坐标是多少？`,
            ),
            answer,
            mistakes: [
              why(
                -answer,
                `This has the wrong sign: in quadrant ${names} the ${giveX ? "$y$" : "$x$"}-coordinate is ${answer > 0 ? "positive" : "negative"}.`,
                `符号错了：在第${zh}象限${giveX ? "纵" : "横"}坐标为${answer > 0 ? "正" : "负"}。`,
              ),
              why(
                r - (giveX ? a : b),
                `This subtracts lengths; subtract squares: $${r * r} - ${(giveX ? a : b) ** 2} = ${(giveX ? b : a) ** 2}$, then take the square root.`,
                `这里把长度相减了；应把平方相减：$${r * r} - ${(giveX ? a : b) ** 2} = ${(giveX ? b : a) ** 2}$，再开平方。`,
              ),
              why(
                giveX ? sx * a : sy * b,
                `This is the given coordinate; the question asks for the other one.`,
                `这是已知的坐标；题目问的是另一个坐标。`,
              ),
              why(r, `This is the radius, the distance from the origin, not a coordinate.`, `这是半径，即到原点的距离，不是坐标。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: the equation.** ${form === 0 ? `The equation gives $r^{2} = ${r * r}$.` : form === 1 ? `The area $\\pi r^{2} = ${r * r}\\pi$ gives $r^{2} = ${r * r}$, so the circle is $x^{2} + y^{2} = ${r * r}$.` : `The circumference $2\\pi r = ${2 * r}\\pi$ gives $r = ${r}$, so the circle is $x^{2} + y^{2} = ${r * r}$.`}\n\n**Step 2: the other coordinate.** Subtract the known square: $${giveX ? "y" : "x"}^{2} =${r * r} - ${(giveX ? a : b) ** 2} = ${(giveX ? b : a) ** 2}$, so $${giveX ? "y" : "x"} = \\pm ${giveX ? b : a}$. In quadrant ${names} that coordinate is ${answer > 0 ? "positive" : "negative"}, so it is $${answer}$.\n\n**Check.** $(${giveX ? sx * a : answer})^{2} + (${giveX ? answer : sy * b})^{2} = ${a * a} + ${b * b} = ${r * r}$.`,
              `**第一步：方程。** ${form === 0 ? `由方程得 $r^{2} = ${r * r}$。` : form === 1 ? `由面积 $\\pi r^{2} = ${r * r}\\pi$ 得 $r^{2} = ${r * r}$，所以圆是 $x^{2} + y^{2} = ${r * r}$。` : `由周长 $2\\pi r = ${2 * r}\\pi$ 得 $r = ${r}$，所以圆是 $x^{2} + y^{2} = ${r * r}$。`}\n\n**第二步：另一个坐标。** 减去已知的平方：$${giveX ? "y" : "x"}^{2} =${r * r} - ${(giveX ? a : b) ** 2} = ${(giveX ? b : a) ** 2}$，所以$${giveX ? "y" : "x"} = \\pm ${giveX ? b : a}$。在第${zh}象限这个坐标为${answer > 0 ? "正" : "负"}，所以它是 $${answer}$。\n\n**检验。** $(${giveX ? sx * a : answer})^{2} + (${giveX ? answer : sy * b})^{2} = ${a * a} + ${b * b} = ${r * r}$。`,
            ),
          });
        },
      ),
      kp(
        "a-chord-at-a-distance-from-the-center",
        t("A chord at a distance from the center", "到圆心有一定距离的弦"),
        t(
          "A line from the center perpendicular to a chord bisects it, forming a right triangle with half the chord and the radius as hypotenuse. So the radius, the distance from the center and half the chord satisfy the Pythagorean theorem. Remember to double the half chord at the end if the whole chord is wanted.\n\n> **Watch out.** With radius $5$ and distance $3$, half the chord is $\\sqrt{25 - 9} = 4$ and the chord is $8$, not $5 - 3 = 2$ and not $4$.",
          "从圆心到弦的垂线平分这条弦，与半条弦构成直角三角形，半径是斜边。所以半径、圆心到弦的距离和半条弦满足勾股定理。如果求的是整条弦，最后要把半条弦乘 $2$。\n\n> **注意。** 半径为 $5$、距离为 $3$ 时，半条弦是 $\\sqrt{25 - 9} = 4$，弦长是 $8$，不是 $5 - 3 = 2$，也不是 $4$。",
        ),
        (rng) => {
          const tr = rng.pick(circlePoints) as readonly [number, number, number];
          const swap = rng.bool();
          const d = swap ? tr[1] : tr[0];
          const half = swap ? tr[0] : tr[1];
          const r = tr[2];
          const form = rng.int(0, 2);
          const figure: Figure = {
            svg: plane({ xMin: -r - 2, xMax: r + 2, yMin: -r - 2, yMax: r + 2, labelEvery: r > 12 ? 10 : 5 }, [
              { kind: "circle", center: [0, 0], r },
              { kind: "segment", a: [-half, d], b: [half, d], accent: true },
              { kind: "segment", a: [0, 0], b: [0, d], dashed: true },
              { kind: "point", at: [0, 0], label: "O", dir: "sw" },
            ]),
            alt: t(
              "A circle centered at the origin with a horizontal chord above the center and a dashed segment from the center to the chord.",
              "圆心在原点的圆，圆心上方有一条水平的弦，一条虚线段从圆心垂直连到弦。",
            ),
          };
          if (form === 0)
            return {
              ...numberProblem({
                prompt: t(
                  `The circle has radius $${r}$, and the chord is $${d}$ units from the center. What is the length of the chord?`,
                  `圆的半径是 $${r}$，弦到圆心的距离是 $${d}$。求弦长。`,
                ),
                answer: 2 * half,
                mistakes: [
                  why(half, `This is half the chord; the perpendicular bisects it, so double it.`, `这是半条弦；垂线平分弦，应乘 $2$。`),
                  why(
                    r - d,
                    `This subtracts lengths; the half chord is $\\sqrt{${r}^{2} - ${d}^{2}}$.`,
                    `这里把长度相减了；半条弦是 $\\sqrt{${r}^{2} - ${d}^{2}}$。`,
                  ),
                  why(
                    2 * (r - d),
                    `This doubles $${r} - ${d}$; subtract the squares and take the square root first.`,
                    `这里把 $${r} - ${d}$ 乘了 $2$；应先把平方相减再开平方。`,
                  ),
                  why(
                    r + d,
                    `This adds the radius and the distance; they are the hypotenuse and a leg of a right triangle.`,
                    `这里把半径与距离相加了；它们是直角三角形的斜边和一条直角边。`,
                  ),
                ].filter(firsts),
                solution: t(
                  `**Step 1: half the chord.** The perpendicular from the center bisects the chord, so half the chord is a leg with hypotenuse $${r}$ and other leg $${d}$.${steps(`\\sqrt{${r}^{2} - ${d}^{2}} = \\sqrt{${r * r - d * d}} = ${half}`)}**Step 2: the whole chord.** $2 \\cdot ${half} = ${2 * half}$.\n\n**Check.** $${half}^{2} + ${d}^{2} = ${half * half + d * d} = ${r}^{2}$.`,
                  `**第一步：半条弦。** 圆心到弦的垂线平分弦，所以半条弦是直角边，斜边是 $${r}$，另一条直角边是 $${d}$。${steps(`\\sqrt{${r}^{2} - ${d}^{2}} = \\sqrt{${r * r - d * d}} = ${half}`)}**第二步：整条弦。** $2 \\cdot ${half} = ${2 * half}$。\n\n**检验。** $${half}^{2} + ${d}^{2} = ${half * half + d * d} = ${r}^{2}$。`,
                ),
              }),
              figure,
            };
          if (form === 1)
            return {
              ...numberProblem({
                prompt: t(
                  `A chord of length $${2 * half}$ is $${d}$ units from the center of the circle. What is the radius of the circle?`,
                  `长为 $${2 * half}$ 的弦到圆心的距离是 $${d}$。求圆的半径。`,
                ),
                answer: r,
                mistakes: [
                  why(
                    2 * half + d,
                    `This adds the chord and the distance; the radius is the hypotenuse $\\sqrt{${half}^{2} + ${d}^{2}}$.`,
                    `这里把弦长与距离相加了；半径是斜边 $\\sqrt{${half}^{2} + ${d}^{2}}$。`,
                  ),
                  why(
                    half + d,
                    `This adds the two legs; the hypotenuse is $\\sqrt{${half}^{2} + ${d}^{2}}$.`,
                    `这里把两条直角边相加了；斜边是 $\\sqrt{${half}^{2} + ${d}^{2}}$。`,
                  ),
                  why(2 * r, `This is the diameter; the radius is half of it.`, `这是直径；半径是它的一半。`),
                  why(half, `This is half the chord, a leg of the right triangle, not the radius.`, `这是半条弦，是直角边，不是半径。`),
                ].filter(firsts),
                solution: t(
                  `**Step 1: the legs.** The perpendicular bisects the chord, so the legs are half the chord, $${2 * half} \\div 2 = ${half}$, and the distance $${d}$.\n\n**Step 2: the radius is the hypotenuse.**${steps(`r = \\sqrt{${half}^{2} + ${d}^{2}} = \\sqrt{${r * r}} = ${r}`)}**Check.** $${r}^{2} - ${d}^{2} = ${half * half} = ${half}^{2}$, so the half chord is $${half}$.`,
                  `**第一步：直角边。** 垂线平分弦，所以两条直角边是半条弦 $${2 * half} \\div 2 = ${half}$ 和距离 $${d}$。\n\n**第二步：半径是斜边。**${steps(`r = \\sqrt{${half}^{2} + ${d}^{2}} = \\sqrt{${r * r}} = ${r}`)}**检验。** $${r}^{2} - ${d}^{2} = ${half * half} = ${half}^{2}$，所以半条弦是 $${half}$。`,
                ),
              }),
              figure,
            };
          return {
            ...numberProblem({
              prompt: t(
                `The circle has area $${r * r}\\pi$, and a chord has length $${2 * half}$. How far is the chord from the center?`,
                `圆的面积是 $${r * r}\\pi$，一条弦长为 $${2 * half}$。这条弦到圆心的距离是多少？`,
              ),
              answer: d,
              mistakes: [
                why(
                  r - half,
                  `This subtracts lengths; subtract squares: $\\sqrt{${r}^{2} - ${half}^{2}}$.`,
                  `这里把长度相减了；应把平方相减：$\\sqrt{${r}^{2} - ${half}^{2}}$。`,
                ),
                why(half, `This is half the chord, not its distance from the center.`, `这是半条弦，不是它到圆心的距离。`),
                why(r, `This is the radius, the hypotenuse of the right triangle.`, `这是半径，即直角三角形的斜边。`),
                r - 2 * half < 0
                  ? why(
                      r + half,
                      `This adds the radius and half the chord; the distance is a leg, $\\sqrt{${r}^{2} - ${half}^{2}}$.`,
                      `这里把半径与半条弦相加了；距离是直角边 $\\sqrt{${r}^{2} - ${half}^{2}}$。`,
                    )
                  : why(
                      r - 2 * half,
                      `This subtracts the whole chord from the radius; use half the chord and subtract squares.`,
                      `这里用半径减去整条弦；应使用半条弦并把平方相减。`,
                    ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the radius and half the chord.** The area $\\pi r^{2} = ${r * r}\\pi$ gives $r = ${r}$. The perpendicular bisects the chord, so half the chord is $${2 * half} \\div 2 = ${half}$.\n\n**Step 2: the distance is the other leg.**${steps(`\\sqrt{${r}^{2} - ${half}^{2}} = \\sqrt{${d * d}} = ${d}`)}**Check.** $${half}^{2} + ${d}^{2} = ${r * r} = ${r}^{2}$.`,
                `**第一步：半径和半条弦。** 由面积 $\\pi r^{2} = ${r * r}\\pi$ 得 $r = ${r}$。垂线平分弦，所以半条弦是 $${2 * half} \\div 2 = ${half}$。\n\n**第二步：距离是另一条直角边。**${steps(`\\sqrt{${r}^{2} - ${half}^{2}} = \\sqrt{${d * d}} = ${d}`)}**检验。** $${half}^{2} + ${d}^{2} = ${r * r} = ${r}^{2}$。`,
              ),
            }),
            figure,
          };
        },
      ),
    ],
  ),
  intro: t(
    "A point in quadrant II lies on $x^{2} + y^{2} = 25$, with $y = 3$. Then $x^{2} = 25 - 9 = 16$, so $x = \\pm 4$, and in quadrant II $x$ is negative: $x = -4$.\n\nCheck: $(-4)^{2} + 3^{2} = 16 + 9 = 25$, and $(-4, 3)$ is in quadrant II.\n\nIn this lesson we combine a circle's equation, area or circumference with a further condition, such as a coordinate and a quadrant or a chord's distance from the center.",
    "第二象限中的一点在 $x^{2} + y^{2} = 25$ 上，且 $y = 3$。于是 $x^{2} = 25 - 9 = 16$，$x = \\pm 4$，在第二象限 $x$ 为负：$x = -4$。\n\n检验：$(-4)^{2} + 3^{2} = 16 + 9 = 25$，且 $(-4, 3)$ 在第二象限。\n\n本课我们把圆的方程、面积或周长与另一个条件（如坐标和象限、弦到圆心的距离）结合起来。",
  ),
};

// ---------------------------------------------------------------------------
// Inverse ratios

/** evaluatingTrigonometricFunctionsOfInverseRatios evaluates a trigonometric function of an inverse trigonometric ratio. */
export const evaluatingTrigonometricFunctionsOfInverseRatios: TopicDef = {
  ...topic(
    "evaluating-trigonometric-functions-of-inverse-ratios",
    t("Evaluating Trigonometric Functions of Inverse Ratios", "求反比值的三角函数值"),
    t(
      "Evaluate expressions such as $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ exactly by drawing a right triangle from the given ratio, including ratios that are negative.",
      "根据已知比值画直角三角形，精确求出 $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ 这样的表达式的值，包括比值为负的情形。",
    ),
    ["evaluating-expressions-containing-inverse-trigonometric-functions"],
    ["HSF.TF.B.6", "HSG.SRT.C.8"],
    [
      kp(
        "from-a-positive-ratio-to-a-triangle",
        t("From a positive ratio to a triangle", "由正比值到三角形"),
        t(
          "$\\sin^{-1}\\frac{3}{5}$ names an acute angle whose sine is $\\frac{3}{5}$. Draw a right triangle where the opposite side is $3$ and the hypotenuse is $5$. The Pythagorean theorem gives the adjacent side, $4$, and then any other ratio of that angle can be read off: its cosine is $\\frac{4}{5}$ and its tangent is $\\frac{3}{4}$.\n\n> **Watch out.** $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ is $\\frac{4}{5}$, adjacent over hypotenuse, not $\\frac{5}{4}$ or $\\frac{3}{5}$: the given ratio is the sine, not the answer.",
          "$\\sin^{-1}\\frac{3}{5}$ 表示正弦为 $\\frac{3}{5}$ 的锐角。画一个对边为 $3$、斜边为 $5$ 的直角三角形。由勾股定理得邻边为 $4$，然后就能读出这个角的其他比值：余弦是 $\\frac{4}{5}$，正切是 $\\frac{3}{4}$。\n\n> **注意。** $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ 是邻边比斜边 $\\frac{4}{5}$，不是 $\\frac{5}{4}$，也不是 $\\frac{3}{5}$：已知比值是正弦，不是答案。",
        ),
        (rng) => {
          const tr = rng.pick(circlePoints) as readonly [number, number, number];
          const swap = rng.bool();
          const opp = swap ? tr[1] : tr[0];
          const adj = swap ? tr[0] : tr[1];
          const hyp = tr[2];
          const ratios = {
            sin: [opp, hyp],
            cos: [adj, hyp],
            tan: [opp, adj],
          } as const;
          const inner = rng.pick(["sin", "cos", "tan"] as const);
          const outer = rng.pick((["sin", "cos", "tan"] as const).filter((n) => n !== inner));
          const [n1, d1] = ratios[inner];
          const [n2, d2] = ratios[outer];
          const answer = Q.of(n2, d2);
          const sides = {
            sin: [t("opposite", "对边"), t("hypotenuse", "斜边")],
            cos: [t("adjacent", "邻边"), t("hypotenuse", "斜边")],
            tan: [t("opposite", "对边"), t("adjacent", "邻边")],
          } as const;
          const third =
            inner === "sin"
              ? t(`adjacent $= \\sqrt{${hyp}^{2} - ${opp}^{2}} = ${adj}$`, `邻边 $= \\sqrt{${hyp}^{2} - ${opp}^{2}} = ${adj}$`)
              : inner === "cos"
                ? t(`opposite $= \\sqrt{${hyp}^{2} - ${adj}^{2}} = ${opp}$`, `对边 $= \\sqrt{${hyp}^{2} - ${adj}^{2}} = ${opp}$`)
                : t(`hypotenuse $= \\sqrt{${opp}^{2} + ${adj}^{2}} = ${hyp}$`, `斜边 $= \\sqrt{${opp}^{2} + ${adj}^{2}} = ${hyp}$`);
          return numberProblem({
            prompt: t(
              `What is the exact value of $\\${outer}\\left(\\${inner}^{-1} ${fr(n1, d1)}\\right)$?`,
              `求 $\\${outer}\\left(\\${inner}^{-1} ${fr(n1, d1)}\\right)$ 的精确值。`,
            ),
            answer,
            mistakes: [
              why(
                Q.of(n1, d1),
                `This is the $\\${inner}$ of the angle, the ratio given; the question asks for its $\\${outer}$.`,
                `这是这个角的 $\\${inner}$ 值，即已知比值；题目问的是 $\\${outer}$ 值。`,
              ),
              why(
                Q.of(d2, n2),
                `This flips the answer: $\\${outer}$ is ${sides[outer][0].en} over ${sides[outer][1].en}.`,
                `这里把答案倒过来了：$\\${outer}$ 是${sides[outer][0]["zh-CN"]}比${sides[outer][1]["zh-CN"]}。`,
              ),
              why(
                Q.of(d1, n1),
                `This flips the given ratio; draw the triangle and read the $\\${outer}$ from its sides.`,
                `这里把已知比值倒过来了；应画出三角形，再由边读出 $\\${outer}$ 值。`,
              ),
              why(
                Q.of(adj, opp),
                `This is adjacent over opposite, the cotangent, not the $\\${outer}$.`,
                `这是邻边比对边，即余切，不是 $\\${outer}$。`,
              ),
              why(
                Q.of(hyp, opp),
                `This is hypotenuse over opposite, the cosecant, not the $\\${outer}$.`,
                `这是斜边比对边，即余割，不是 $\\${outer}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the triangle.** The inner expression names an acute angle whose $\\${inner}$ is $${fr(n1, d1)}$, so draw a right triangle with ${sides[inner][0].en} $${n1}$ and ${sides[inner][1].en} $${d1}$. The Pythagorean theorem gives the third side: ${third.en}.\n\n**Step 2: the outer ratio.** The sides are opposite $${opp}$, adjacent $${adj}$ and hypotenuse $${hyp}$, and $\\${outer}$ is ${sides[outer][0].en} over ${sides[outer][1].en}: $\\frac{${n2}}{${d2}}${answer.toLatex() === `\\frac{${n2}}{${d2}}` ? "" : ` = ${answer.toLatex()}`}$.\n\n**Check.** $${opp}^{2} + ${adj}^{2} = ${opp * opp + adj * adj} = ${hyp}^{2}$, so the triangle is a right triangle.`,
              `**第一步：三角形。** 内层表示一个 $\\${inner}$ 值为 $${fr(n1, d1)}$ 的锐角，所以画出${sides[inner][0]["zh-CN"]}为 $${n1}$、${sides[inner][1]["zh-CN"]}为 $${d1}$ 的直角三角形。由勾股定理得第三条边：${third["zh-CN"]}。\n\n**第二步：外层比值。** 对边 $${opp}$、邻边 $${adj}$、斜边 $${hyp}$，$\\${outer}$ 是${sides[outer][0]["zh-CN"]}比${sides[outer][1]["zh-CN"]}：$\\frac{${n2}}{${d2}}${answer.toLatex() === `\\frac{${n2}}{${d2}}` ? "" : ` = ${answer.toLatex()}`}$。\n\n**检验。** $${opp}^{2} + ${adj}^{2} = ${opp * opp + adj * adj} = ${hyp}^{2}$，所以这确实是直角三角形。`,
            ),
          });
        },
      ),
      kp(
        "from-a-negative-ratio-to-a-quadrant",
        t("From a negative ratio to a quadrant", "由负比值到象限"),
        t(
          "A negative ratio puts the angle outside quadrant I. $\\sin^{-1}$ and $\\tan^{-1}$ give an angle in quadrant IV, with negative values allowed, while $\\cos^{-1}$ gives an angle in quadrant II. The triangle still gives the sizes of the other ratios, and the quadrant gives their signs. So $\\sin\\left(\\cos^{-1}\\left(-\\frac{3}{5}\\right)\\right)$ is positive, $\\frac{4}{5}$.\n\n> **Watch out.** $\\tan\\left(\\sin^{-1}\\left(-\\frac{3}{5}\\right)\\right)$ is in quadrant IV, so it is $-\\frac{3}{4}$, not $\\frac{3}{4}$: the sign comes from the quadrant.",
          "负比值使角不在第一象限。$\\sin^{-1}$ 和 $\\tan^{-1}$ 给出第四象限的角（取负值），$\\cos^{-1}$ 给出第二象限的角。三角形仍然给出其他比值的大小，象限决定它们的符号。所以 $\\sin\\left(\\cos^{-1}\\left(-\\frac{3}{5}\\right)\\right)$ 是正的，等于 $\\frac{4}{5}$。\n\n> **注意。** $\\tan\\left(\\sin^{-1}\\left(-\\frac{3}{5}\\right)\\right)$ 的角在第四象限，所以值是 $-\\frac{3}{4}$，不是 $\\frac{3}{4}$：符号由象限决定。",
        ),
        (rng) => {
          const tr = rng.pick(circlePoints) as readonly [number, number, number];
          const swap = rng.bool();
          const opp = swap ? tr[1] : tr[0];
          const adj = swap ? tr[0] : tr[1];
          const hyp = tr[2];
          const form = rng.int(0, 3);
          const cases = [
            { inner: "sin", n1: -opp, d1: hyp, outer: "cos", answer: Q.of(adj, hyp), en: "IV", zh: "四", sign: t("positive", "正") },
            { inner: "sin", n1: -opp, d1: hyp, outer: "tan", answer: Q.of(-opp, adj), en: "IV", zh: "四", sign: t("negative", "负") },
            { inner: "cos", n1: -adj, d1: hyp, outer: "sin", answer: Q.of(opp, hyp), en: "II", zh: "二", sign: t("positive", "正") },
            { inner: "cos", n1: -adj, d1: hyp, outer: "tan", answer: Q.of(-opp, adj), en: "II", zh: "二", sign: t("negative", "负") },
          ] as const;
          const k = cases[form] as (typeof cases)[number];
          const sinL = k.inner === "sin" ? fr(k.n1, k.d1) : Q.of(opp, hyp).toLatex();
          const cosL = k.inner === "cos" ? fr(k.n1, k.d1) : Q.of(adj, hyp).toLatex();
          const tanCheck = `\\left(${sinL}\\right) \\div \\left(${cosL}\\right) = ${k.answer.toLatex()}`;
          return numberProblem({
            prompt: t(
              `What is the exact value of $\\${k.outer}\\left(\\${k.inner}^{-1}\\left(${fr(k.n1, k.d1)}\\right)\\right)$?`,
              `求 $\\${k.outer}\\left(\\${k.inner}^{-1}\\left(${fr(k.n1, k.d1)}\\right)\\right)$ 的精确值。`,
            ),
            answer: k.answer,
            mistakes: [
              why(
                k.answer.neg(),
                `This has the wrong sign: in quadrant ${k.en}, $\\${k.outer}$ is ${k.sign.en}.`,
                `符号错了：在第${k.zh}象限，$\\${k.outer}$ 为${k.sign["zh-CN"]}。`,
              ),
              why(
                Q.of(k.n1, k.d1),
                `This is the given ratio, the $\\${k.inner}$ of the angle; the question asks for its $\\${k.outer}$.`,
                `这是已知比值，即这个角的 $\\${k.inner}$ 值；题目问的是 $\\${k.outer}$ 值。`,
              ),
              why(
                Q.of(adj, opp),
                `This is adjacent over opposite, the size of a cotangent, not of the $\\${k.outer}$.`,
                `这是邻边比对边，是余切的大小，不是 $\\${k.outer}$ 的。`,
              ),
              why(
                Q.of(hyp, opp),
                `This is hypotenuse over opposite, the size of a cosecant, not of the $\\${k.outer}$.`,
                `这是斜边比对边，是余割的大小，不是 $\\${k.outer}$ 的。`,
              ),
              why(
                Q.of(-adj, opp),
                `This is a negative adjacent over opposite, a cotangent, not the $\\${k.outer}$.`,
                `这是负的邻边比对边，即余切，不是 $\\${k.outer}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the quadrant.** A negative input puts the value of $\\${k.inner}^{-1}$ in quadrant ${k.en}, where $\\${k.outer}$ is ${k.sign.en}.\n\n**Step 2: the size from a triangle.** A right triangle with opposite $${opp}$, adjacent $${adj}$ and hypotenuse $${hyp}$ gives $|\\${k.outer}| = ${k.answer.abs().toLatex()}$, so the value is $${k.answer.toLatex()}$.\n\n**Check.** ${k.outer === "tan" ? `$\\tan = \\frac{\\sin}{\\cos} = ${tanCheck}$.` : `$\\left(${fr(k.n1, k.d1)}\\right)^{2} + \\left(${k.answer.toLatex()}\\right)^{2} = 1$, as $\\sin^{2} + \\cos^{2} = 1$ requires.`}`,
              `**第一步：象限。** 输入为负，所以 $\\${k.inner}^{-1}$ 的值在第${k.zh}象限，在该象限 $\\${k.outer}$ 为${k.sign["zh-CN"]}。\n\n**第二步：由三角形求大小。** 对边 $${opp}$、邻边 $${adj}$、斜边 $${hyp}$ 的直角三角形给出 $|\\${k.outer}| = ${k.answer.abs().toLatex()}$，所以值是 $${k.answer.toLatex()}$。\n\n**检验。** ${k.outer === "tan" ? `$\\tan = \\frac{\\sin}{\\cos} = ${tanCheck}$。` : `$\\left(${fr(k.n1, k.d1)}\\right)^{2} + \\left(${k.answer.toLatex()}\\right)^{2} = 1$，符合 $\\sin^{2} + \\cos^{2} = 1$。`}`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "To evaluate $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$, draw a right triangle with opposite side $3$ and hypotenuse $5$. The adjacent side is $\\sqrt{25 - 9} = 4$, so the cosine is $\\frac{4}{5}$.\n\nCheck: $\\left(\\frac{3}{5}\\right)^{2} + \\left(\\frac{4}{5}\\right)^{2} = \\frac{9}{25} + \\frac{16}{25} = 1$.\n\nIn this lesson we evaluate expressions such as $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ exactly by drawing a right triangle from the given ratio, including ratios that are negative.",
    "求 $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ 时，画一个对边为 $3$、斜边为 $5$ 的直角三角形。邻边是 $\\sqrt{25 - 9} = 4$，所以余弦是 $\\frac{4}{5}$。\n\n检验：$\\left(\\frac{3}{5}\\right)^{2} + \\left(\\frac{4}{5}\\right)^{2} = \\frac{9}{25} + \\frac{16}{25} = 1$。\n\n本课我们根据已知比值画直角三角形，精确求出 $\\cos\\left(\\sin^{-1}\\frac{3}{5}\\right)$ 这样的表达式的值，包括比值为负的情形。",
  ),
};

/** actFundamentalsReasoningGeometryTopics lists the geometry reasoning topics of ACT Math Fundamentals. */
export const actFundamentalsReasoningGeometryTopics: readonly TopicDef[] = [
  estimatingSegmentLengthsFromOtherLengthsInAFigure,
  findingAnglesFromLinearPairsAndAdjacentAngles,
  reasoningFromRigidMotions,
  reasoningFromCompoundRightTriangles,
  matchingPartsAcrossCongruenceAndSimilarity,
  recoveringLengthsFromSimilarityDescriptions,
  recoveringMeasuresOfSquaresAndRectangles,
  findingACoordinateTrianglesArea,
  recoveringSolidMeasuresFromDiagrams,
  reasoningFromCompositeCircleFigures,
  recoveringMeasuresFromCentralAngles,
  usingACircleWithASecondCondition,
  evaluatingTrigonometricFunctionsOfInverseRatios,
];

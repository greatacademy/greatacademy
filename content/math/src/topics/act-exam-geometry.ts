import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { ExamSpec } from "../exam.ts";
import { sg, sketchFigure, spec, step, words, worked } from "../exam.ts";
import {
  diameterFigure,
  diameterTriangleFigure,
  heightFigure,
  hexagonSpokesFigure,
  inscribedAngleFigure,
  pointsFigure,
  polyFigure,
  rectFigure,
  rectPlot,
  regularPts,
  rightPts,
  ringFigure,
  sectorFigure,
  squareCircleFigure,
  squareInCircleFigure,
  triangleInRectFigure,
  twoCirclesFigure,
  twoSquaresFigure,
} from "../exam-figures.ts";
import { article } from "../problems.ts";
import { ask, askExact } from "./act-exam-kit.ts";

// ACT Math Prep, Geometry: lines and angles, polygons, transformations, right triangles, area, circles, the coordinate plane, solids and conics.

const triples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
] as const;

function linePoints(
  l1: string,
  l2: string,
  l3: string,
  alt: ReturnType<typeof t>,
  extra: readonly (readonly [number, number, string])[] = [],
) {
  return sketchFigure(
    {
      segs: [[30, 120, 290, 120]],
      labels: [[60, 110, l1], [160, 110, l2], [260, 110, l3], ...extra],
      circles: [
        [60, 120, 2],
        [160, 120, 2],
        [260, 120, 2],
      ],
    },
    alt,
  );
}

function circleFig(
  labels: readonly (readonly [number, number, string])[],
  segs: readonly (readonly [number, number, number, number])[],
  alt: ReturnType<typeof t>,
) {
  return sketchFigure({ circles: [[160, 120, 90]], segs, labels }, alt);
}

function roomFig(a: number, b: number, c: number, d: number) {
  return sketchFigure(
    {
      segs: [
        [60, 40, 260, 40],
        [260, 40, 260, 120],
        [260, 120, 160, 120],
        [160, 120, 160, 200],
        [160, 200, 60, 200],
        [60, 200, 60, 40],
      ],
      labels: [
        [160, 32, `${a}`],
        [278, 84, `${b}`],
        [210, 138, `${c}`],
        [145, 164, `${d}`],
      ],
    },
    t(
      `An L-shaped figure with a top side of ${a}, a right side of ${b}, an inner horizontal side of ${c} and an inner vertical side of ${d}; all corners are right angles.`,
      `L 形图形，上边长 ${a}，右边长 ${b}，内侧水平边长 ${c}，内侧竖直边长 ${d}；所有角都是直角。`,
    ),
  );
}

/** pn writes a number to substitute, in parentheses when it is negative. */
const pn = (n: number): string => (n < 0 ? `(${n})` : `${n}`);

/** actExamGeometry are the exam-style questions of the ACT Geometry unit that have no SAT counterpart. */
export const actExamGeometry: ExamSpec[] = [
  spec("Finding Lengths on a Line", "求直线上的长度", ["the-segment-addition-postulate"], (rng, hard) => {
    const [ab, bc, k] = [rng.int(3, 30), rng.int(3, 30), rng.int(2, 5)];
    const fig = linePoints("A", "B", "C", t(`Points $A$, $B$ and $C$ lie on a line in that order.`, `点 $A$、$B$、$C$ 依次在一条直线上。`));
    if (!hard)
      return ask(
        rng,
        `Points $A$, $B$ and $C$ lie on a line in that order. If $AC = ${ab + bc}$ and $AB = ${ab}$, what is $BC$?`,
        `点 $A$、$B$、$C$ 依次在一条直线上。若 $AC = ${ab + bc}$，$AB = ${ab}$，$BC$ 是多少？`,
        bc,
        [ab + bc + ab, ab, Math.abs(ab - bc) + 1, bc + 1],
        worked(
          [
            step(
              "Add the parts",
              "把两段相加",
              `$B$ lies between $A$ and $C$, so $AB + BC = AC$ and $BC = AC - AB$.`,
              `$B$ 在 $A$ 与 $C$ 之间，所以 $AB + BC = AC$，$BC = AC - AB$。`,
            ),
            step("Subtract", "相减", `$BC = ${ab + bc} - ${ab} = ${bc}$.`, `$BC = ${ab + bc} - ${ab} = ${bc}$。`),
          ],
          t(`$AB + BC = ${ab} + ${bc} = ${ab + bc}$, which is $AC$.`, `$AB + BC = ${ab} + ${bc} = ${ab + bc}$，正是 $AC$。`),
          [
            t(
              `This adds $AB$ to $AC$; $AB$ is part of $AC$, so subtract it.`,
              `这里把 $AB$ 加到了 $AC$ 上；$AB$ 是 $AC$ 的一部分，应当减去。`,
            ),
            t(`This is $AB$, the other part of $AC$, not $BC$.`, `这是 $AB$，即 $AC$ 的另一部分，不是 $BC$。`),
            t(
              `This does not come from $AC - AB$: $${ab} + ${Math.abs(ab - bc) + 1} \\ne ${ab + bc}$.`,
              `这不是由 $AC - AB$ 得到的：$${ab} + ${Math.abs(ab - bc) + 1} \\ne ${ab + bc}$。`,
            ),
            t(`This is one more than $${ab + bc} - ${ab} = ${bc}$.`, `这比 $${ab + bc} - ${ab} = ${bc}$ 多 $1$。`),
          ],
        ),
        fig,
      );
    return ask(
      rng,
      `Points $A$, $B$ and $C$ lie on a line in that order, and $BC$ is $${k}$ times $AB$. If $AC = ${ab * (k + 1)}$, what is the length of $BC$?`,
      `点 $A$、$B$、$C$ 依次在一条直线上，$BC$ 是 $AB$ 的 $${k}$ 倍。若 $AC = ${ab * (k + 1)}$，$BC$ 的长是多少？`,
      ab * k,
      [ab, ab * (k + 1) * k, ab * (k + 1) - k, ab * (k - 1)],
      worked(
        [
          step(
            "Write the parts",
            "写出两段",
            `Let $AB = x$. Then $BC = ${k}x$, and $x + ${k}x = ${ab * (k + 1)}$.`,
            `设 $AB = x$，则 $BC = ${k}x$，且 $x + ${k}x = ${ab * (k + 1)}$。`,
          ),
          step(
            "Solve for AB",
            "求 AB",
            `$${k + 1}x = ${ab * (k + 1)}$, so $x = ${ab}$.`,
            `$${k + 1}x = ${ab * (k + 1)}$，所以 $x = ${ab}$。`,
          ),
          step("Find BC", "求 BC", `$BC = ${k}(${ab}) = ${ab * k}$.`, `$BC = ${k}(${ab}) = ${ab * k}$。`),
        ],
        t(
          `$AB + BC = ${ab} + ${ab * k} = ${ab * (k + 1)}$, and $${ab * k}$ is $${k}$ times $${ab}$.`,
          `$AB + BC = ${ab} + ${ab * k} = ${ab * (k + 1)}$，且 $${ab * k}$ 是 $${ab}$ 的 $${k}$ 倍。`,
        ),
        [
          t(`This is $AB$; $BC$ is $${k}$ times as long.`, `这是 $AB$；$BC$ 是它的 $${k}$ 倍。`),
          t(
            `This multiplies $AC$ by $${k}$; $BC$ is $${k}$ times $AB$, not $AC$.`,
            `这里把 $AC$ 乘了 $${k}$；$BC$ 是 $AB$ 的 $${k}$ 倍，不是 $AC$ 的。`,
          ),
          t(
            `This subtracts $${k}$ from $AC$; instead split $AC$ into $${k + 1}$ equal parts.`,
            `这里从 $AC$ 中减去了 $${k}$；应当把 $AC$ 分成 $${k + 1}$ 等份。`,
          ),
          t(`This is $${k - 1}$ parts of $AB$; $BC$ is $${k}$ parts.`, `这是 $AB$ 的 $${k - 1}$ 份；$BC$ 是 $${k}$ 份。`),
        ],
      ),
      fig,
    );
  }),
  spec(
    "Finding Reflex and Divided Angles",
    "求优角和被分割的角",
    ["acute-obtuse-and-reflex-angles", "solving-problems-with-angles"],
    (rng, hard) => {
      const [a, p, q, u] = [rng.int(20, 170), rng.int(1, 5), rng.int(1, 5), rng.int(3, 12)];
      if (!hard)
        return ask(
          rng,
          `An angle measures $${a}^\\circ$. What is the measure of the reflex angle that completes a full turn with it?`,
          `一个角为 $${a}^\\circ$。与它合成一周的优角是多少度？`,
          360 - a,
          [180 - a, 180 + a, 360 + a, 90 + a],
          worked(
            [
              step(
                "Use a full turn",
                "利用一周角",
                `The angle and the reflex angle together make a full turn of $360^\\circ$.`,
                `这个角与优角合起来是一周角 $360^\\circ$。`,
              ),
              step(
                "Subtract",
                "相减",
                `$360^\\circ - ${a}^\\circ = ${360 - a}^\\circ$.`,
                `$360^\\circ - ${a}^\\circ = ${360 - a}^\\circ$。`,
              ),
            ],
            t(
              `$${a}^\\circ + ${360 - a}^\\circ = 360^\\circ$, and $${360 - a}^\\circ$ is more than $180^\\circ$, as a reflex angle must be.`,
              `$${a}^\\circ + ${360 - a}^\\circ = 360^\\circ$，且 $${360 - a}^\\circ$ 大于 $180^\\circ$，符合优角的要求。`,
            ),
            [
              t(
                `This is the supplement, which completes a straight angle of $180^\\circ$, not a full turn.`,
                `这是补角，它与原角合成平角 $180^\\circ$，不是一周。`,
              ),
              t(
                `This adds $${a}^\\circ$ to $180^\\circ$; subtract it from $360^\\circ$ instead.`,
                `这里把 $${a}^\\circ$ 加到 $180^\\circ$ 上；应当用 $360^\\circ$ 减去它。`,
              ),
              t(
                `This is more than a full turn; subtract $${a}^\\circ$ from $360^\\circ$.`,
                `这超过了一周；应当用 $360^\\circ$ 减去 $${a}^\\circ$。`,
              ),
              t(
                `This adds $${a}^\\circ$ to a right angle; a full turn is $360^\\circ$.`,
                `这里把 $${a}^\\circ$ 加到直角上；一周是 $360^\\circ$。`,
              ),
            ],
          ),
        );
      const [mn, mx] = [Math.min(p, q + 1), Math.max(p, q + 1)];
      const whole = (p + q + 1) * u;
      return ask(
        rng,
        `A ray divides an angle of $${(p + q + 1) * u}^\\circ$ into two angles in the ratio $${p} : ${q + 1}$. What is the measure of the smaller angle?`,
        `一条射线把 $${(p + q + 1) * u}^\\circ$ 的角分成比为 $${p} : ${q + 1}$ 的两个角。较小的角是多少度？`,
        Math.min(p, q + 1) * u,
        [Math.max(p, q + 1) * u === Math.min(p, q + 1) * u ? 2 * p * u : Math.max(p, q + 1) * u, p * q * u, u, (p + q + 1) * u],
        worked(
          [
            step(
              "Count the parts",
              "数份数",
              `The ratio $${p} : ${q + 1}$ has $${p} + ${q + 1} = ${p + q + 1}$ equal parts.`,
              `比 $${p} : ${q + 1}$ 共有 $${p} + ${q + 1} = ${p + q + 1}$ 等份。`,
            ),
            step(
              "Find one part",
              "求一份",
              `$${whole} \\div ${p + q + 1} = ${u}$, so one part is $${u}^\\circ$.`,
              `$${whole} \\div ${p + q + 1} = ${u}$，所以一份是 $${u}^\\circ$。`,
            ),
            step(
              "Take the smaller angle",
              "取较小的角",
              `The smaller angle has $${mn}$ ${mn === 1 ? "part" : "parts"}: $${mn} \\cdot ${u} = ${mn * u}$.`,
              `较小的角占 $${mn}$ 份：$${mn} \\cdot ${u} = ${mn * u}$。`,
            ),
          ],
          t(
            `The two angles are $${p * u}^\\circ$ and $${(q + 1) * u}^\\circ$; they add to $${whole}^\\circ$ and are in the ratio $${p} : ${q + 1}$.`,
            `两个角是 $${p * u}^\\circ$ 和 $${(q + 1) * u}^\\circ$；它们的和是 $${whole}^\\circ$，比为 $${p} : ${q + 1}$。`,
          ),
          [
            mx === mn
              ? t(`This is the whole angle; the two parts are equal, so each is half of it.`, `这是整个角；两部分相等，各是它的一半。`)
              : t(`This is the larger of the two angles.`, `这是两个角中较大的那个。`),
            t(
              `This multiplies the numbers of the ratio; divide the angle by the $${p + q + 1}$ parts instead.`,
              `这里把比中的数相乘了；应当把角分成 $${p + q + 1}$ 份。`,
            ),
            t(`This is one part; the smaller angle has $${mn}$ parts.`, `这是一份；较小的角占 $${mn}$ 份。`),
            t(`This is the whole angle, before it is divided.`, `这是分割之前的整个角。`),
          ],
        ),
      );
    },
  ),
  spec("Problem-Solving With Intersecting Lines", "解决相交直线问题", ["vertical-angles"], (rng, hard) => {
    const [a0, x, k] = [rng.int(25, 155), rng.int(10, 40), rng.int(2, 4)];
    const a = a0 === 90 ? 91 : a0;
    const d = rng.int(1, 9);
    if (!hard)
      return ask(
        rng,
        `Two lines intersect, and one of the angles formed measures $${a}^\\circ$. What are the measures of the other three angles?`,
        `两条直线相交，其中一个角为 $${a}^\\circ$。其余三个角分别是多少度？`,
        `${a}^\\circ, ${180 - a}^\\circ, ${180 - a}^\\circ`,
        [
          `${a}^\\circ, ${a}^\\circ, ${180 - a}^\\circ`,
          `${a}^\\circ, ${90 - (a % 90)}^\\circ, ${90 - (a % 90)}^\\circ`,
          `${180 - a}^\\circ, ${180 - a}^\\circ, ${180 - a}^\\circ`,
          `${360 - a}^\\circ, ${180 - a}^\\circ, ${180 - a}^\\circ`,
        ],
        worked(
          [
            step(
              "Find the vertical angle",
              "求对顶角",
              `The angle opposite the $${a}^\\circ$ angle is vertical to it, so it is also $${a}^\\circ$.`,
              `与 $${a}^\\circ$ 角相对的角是它的对顶角，也是 $${a}^\\circ$。`,
            ),
            step(
              "Find the adjacent angles",
              "求相邻的角",
              `Each of the other two angles forms a straight line with it: $180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$.`,
              `另外两个角各与它组成平角：$180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$。`,
            ),
          ],
          t(
            `$${a} + ${180 - a} + ${a} + ${180 - a} = 360$, a full turn around the intersection.`,
            `$${a} + ${180 - a} + ${a} + ${180 - a} = 360$，正好绕交点一周。`,
          ),
          [
            t(
              `Only the vertical angle equals $${a}^\\circ$; the two angles beside the given one are both $${180 - a}^\\circ$.`,
              `只有对顶角等于 $${a}^\\circ$；与已知角相邻的两个角都是 $${180 - a}^\\circ$。`,
            ),
            a < 90
              ? t(
                  `This uses complements; adjacent angles at an intersection add to $180^\\circ$, not $90^\\circ$.`,
                  `这里用了余角；相交直线的相邻角和为 $180^\\circ$，不是 $90^\\circ$。`,
                )
              : t(`Adjacent angles at an intersection add to $180^\\circ$.`, `相交直线的相邻角和为 $180^\\circ$。`),
            t(
              `The vertical angle equals the given angle, $${a}^\\circ$, not its supplement.`,
              `对顶角等于已知角 $${a}^\\circ$，不是它的补角。`,
            ),
            t(
              `$${360 - a}^\\circ$ is the rest of a full turn; the vertical angle equals $${a}^\\circ$.`,
              `$${360 - a}^\\circ$ 是一周中剩下的部分；对顶角等于 $${a}^\\circ$。`,
            ),
          ],
        ),
      );
    const notEq = (v: number) =>
      t(
        `At $x = ${v}$ the two angles are not equal; $x - ${d} = ${x - d}$ gives $x = ${x}$.`,
        `$x = ${v}$ 时两个角不相等；由 $x - ${d} = ${x - d}$ 得 $x = ${x}$。`,
      );
    return ask(
      rng,
      `Two lines intersect, and a pair of vertical angles measure $(${k + 1}x - ${d})^\\circ$ and $(${k}x + ${x - d})^\\circ$. What is the value of $x$?`,
      `两条直线相交，一对对顶角分别为 $(${k + 1}x - ${d})^\\circ$ 和 $(${k}x + ${x - d})^\\circ$。$x$ 的值是多少？`,
      x,
      [x - d, x + d, x - 2 * d, 2 * x],
      worked(
        [
          step(
            "Set the angles equal",
            "令两角相等",
            `Vertical angles are equal: $${k + 1}x - ${d} = ${k}x + ${x - d}$.`,
            `对顶角相等：$${k + 1}x - ${d} = ${k}x + ${x - d}$。`,
          ),
          step(
            "Solve",
            "求解",
            `Subtract $${k}x$ from both sides: $x - ${d} = ${x - d}$, so $x = ${x - d} + ${d} = ${x}$.`,
            `两边减去 $${k}x$：$x - ${d} = ${x - d}$，所以 $x = ${x - d} + ${d} = ${x}$。`,
          ),
        ],
        t(
          `Both angles are $${(k + 1) * x - d}^\\circ$: $${k + 1}(${x}) - ${d} = ${(k + 1) * x - d}$ and $${k}(${x}) + ${x - d} = ${k * x + x - d}$.`,
          `两个角都是 $${(k + 1) * x - d}^\\circ$：$${k + 1}(${x}) - ${d} = ${(k + 1) * x - d}$，$${k}(${x}) + ${x - d} = ${k * x + x - d}$。`,
        ),
        [
          t(`This is the value of $x - ${d}$, not of $x$; add $${d}$ back.`, `这是 $x - ${d}$ 的值，不是 $x$ 的值；还要加回 $${d}$。`),
          notEq(x + d),
          notEq(x - 2 * d),
          notEq(2 * x),
        ],
      ),
    );
  }),
  spec("Solving Angle Bisector Problems", "解决角平分线问题", ["angle-bisectors"], (rng, hard) => {
    const [a, x, k, c] = [rng.int(10, 80), rng.int(5, 15), rng.int(2, 5), rng.nonZero(1, 9)];
    if (!hard)
      return ask(
        rng,
        `Ray $BD$ bisects $\\angle ABC$. If $m\\angle ABC = ${2 * a}^\\circ$, what is $m\\angle ABD$?`,
        `射线 $BD$ 平分 $\\angle ABC$。若 $m\\angle ABC = ${2 * a}^\\circ$，$m\\angle ABD$ 是多少？`,
        a,
        [2 * a, 4 * a, 180 - 2 * a, 90 - a === a ? a + 1 : 90 - a],
        worked(
          [
            step(
              "Use the bisector",
              "利用平分线",
              `A bisector splits $\\angle ABC$ into two equal angles, $\\angle ABD$ and $\\angle DBC$.`,
              `平分线把 $\\angle ABC$ 分成两个相等的角 $\\angle ABD$ 和 $\\angle DBC$。`,
            ),
            step("Halve the angle", "取一半", `$${2 * a}^\\circ \\div 2 = ${a}^\\circ$.`, `$${2 * a}^\\circ \\div 2 = ${a}^\\circ$。`),
          ],
          t(
            `$${a}^\\circ + ${a}^\\circ = ${2 * a}^\\circ$, the whole angle.`,
            `$${a}^\\circ + ${a}^\\circ = ${2 * a}^\\circ$，正是整个角。`,
          ),
          [
            t(`This is the whole $\\angle ABC$, not half of it.`, `这是整个 $\\angle ABC$，不是它的一半。`),
            t(`This doubles the angle; a bisector halves it.`, `这里把角加倍了；平分线是把角平分。`),
            t(`This is the supplement of $\\angle ABC$, which the bisector does not involve.`, `这是 $\\angle ABC$ 的补角，与平分线无关。`),
            90 - a === a
              ? t(`This is one more than half of $${2 * a}^\\circ$.`, `这比 $${2 * a}^\\circ$ 的一半多 $1$。`)
              : t(
                  `This is the complement of $${a}^\\circ$; nothing here forms a right angle.`,
                  `这是 $${a}^\\circ$ 的余角；这里没有直角。`,
                ),
          ],
        ),
      );
    const rest = c === x ? "" : ` ${sg(c - x)}`;
    const part = k * x + c;
    return ask(
      rng,
      `Ray $BD$ bisects $\\angle ABC$. If $m\\angle ABD = (${k}x + ${c})^\\circ$ and $m\\angle DBC = (${k + 1}x ${c === x ? "" : sg(c - x)})^\\circ$, what is $m\\angle ABC$?`,
      `射线 $BD$ 平分 $\\angle ABC$。若 $m\\angle ABD = (${k}x + ${c})^\\circ$，$m\\angle DBC = (${k + 1}x ${c === x ? "" : sg(c - x)})^\\circ$，$m\\angle ABC$ 是多少？`,
      2 * (k * x + c),
      [k * x + c, x, 2 * x, 2 * (k * x + c) + 2],
      worked(
        [
          step(
            "Set the parts equal",
            "令两部分相等",
            `The bisector makes the two parts equal: $${k}x + ${c} = ${k + 1}x${rest}$.`,
            `平分线使两部分相等：$${k}x + ${c} = ${k + 1}x${rest}$。`,
          ),
          step(
            "Solve for x",
            "求 x",
            `Subtract $${k}x$ from both sides: $${c} = x${rest}$, so $x = ${x}$.`,
            `两边减去 $${k}x$：$${c} = x${rest}$，所以 $x = ${x}$。`,
          ),
          step(
            "Add the parts",
            "两部分相加",
            `Each part is $${k}(${x}) + ${c} = ${part}^\\circ$, so $m\\angle ABC = 2 \\cdot ${part} = ${2 * part}^\\circ$.`,
            `每部分是 $${k}(${x}) + ${c} = ${part}^\\circ$，所以 $m\\angle ABC = 2 \\cdot ${part} = ${2 * part}^\\circ$。`,
          ),
        ],
        t(`$m\\angle DBC = ${k + 1}(${x})${rest} = ${part}$ too.`, `$m\\angle DBC = ${k + 1}(${x})${rest} = ${part}$，也相等。`),
        [
          t(`This is one of the two equal parts; $\\angle ABC$ is both together.`, `这是两个相等部分中的一个；$\\angle ABC$ 是两者之和。`),
          t(`This is the value of $x$, not an angle measure.`, `这是 $x$ 的值，不是角的度数。`),
          t(`This doubles $x$ instead of doubling the angle $${k}x + ${c}$.`, `这里把 $x$ 加倍了，而不是把角 $${k}x + ${c}$ 加倍。`),
          t(`This is $2$ more than $2 \\cdot ${part} = ${2 * part}$.`, `这比 $2 \\cdot ${part} = ${2 * part}$ 多 $2$。`),
        ],
      ),
    );
  }),
  spec("Relating Sides to Opposite Angles", "边与对角的关系", ["side-angle-relationships-in-triangles"], (rng, hard) => {
    const [a0, b] = [rng.int(25, 55), rng.int(56, 80)];
    const a = 180 - a0 - b === b ? a0 + 1 : a0;
    const c = 180 - a - b;
    if (!hard) {
      const big = c > b ? "R" : "Q";
      return words(
        rng,
        t(
          `In triangle $PQR$, $m\\angle P = ${a}^\\circ$ and $m\\angle Q = ${b}^\\circ$. Which angle is opposite the longest side?`,
          `三角形 $PQR$ 中，$m\\angle P = ${a}^\\circ$，$m\\angle Q = ${b}^\\circ$。哪个角对着最长边？`,
        ),
        c > b ? t("$\\angle R$", "$\\angle R$") : t("$\\angle Q$", "$\\angle Q$"),
        [
          c > b ? t("$\\angle Q$", "$\\angle Q$") : t("$\\angle R$", "$\\angle R$"),
          t("$\\angle P$", "$\\angle P$"),
          t("All three sides are equal.", "三条边相等。"),
        ],
        worked(
          [
            step(
              "Find the third angle",
              "求第三个角",
              `$m\\angle R = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$.`,
              `$m\\angle R = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$。`,
            ),
            step(
              "Find the largest angle",
              "找最大角",
              `The largest of $${a}^\\circ$, $${b}^\\circ$ and $${c}^\\circ$ is $\\angle ${big} = ${Math.max(b, c)}^\\circ$, and the longest side lies opposite the largest angle.`,
              `$${a}^\\circ$、$${b}^\\circ$、$${c}^\\circ$ 中最大的是 $\\angle ${big} = ${Math.max(b, c)}^\\circ$，最长边对着最大角。`,
            ),
          ],
          t(
            `$${a} + ${b} + ${c} = 180$, and side $${big === "R" ? "PQ" : "PR"}$, opposite $\\angle ${big}$, is the longest.`,
            `$${a} + ${b} + ${c} = 180$，$\\angle ${big}$ 所对的边 $${big === "R" ? "PQ" : "PR"}$ 最长。`,
          ),
          [
            c > b
              ? t(
                  `$\\angle Q$ is $${b}^\\circ$, smaller than $\\angle R = ${c}^\\circ$.`,
                  `$\\angle Q$ 是 $${b}^\\circ$，比 $\\angle R = ${c}^\\circ$ 小。`,
                )
              : t(
                  `$\\angle R$ is $${c}^\\circ$, smaller than $\\angle Q = ${b}^\\circ$.`,
                  `$\\angle R$ 是 $${c}^\\circ$，比 $\\angle Q = ${b}^\\circ$ 小。`,
                ),
            t(
              `$\\angle P$ is $${a}^\\circ$, smaller than $\\angle Q$, so it faces a shorter side.`,
              `$\\angle P$ 是 $${a}^\\circ$，比 $\\angle Q$ 小，所以对着较短的边。`,
            ),
            t(
              `The angles are all different, so the sides are too; equal sides need equal angles.`,
              `三个角各不相同，所以三条边也不同；边相等需要角相等。`,
            ),
          ],
        ),
      );
    }
    const [s, m] = [rng.int(5, 9), rng.int(10, 14)];
    const l = rng.int(m + 1, s + m - 1);
    return words(
      rng,
      t(
        `In triangle $PQR$, $PQ = ${s}$, $QR = ${m}$ and $PR = ${l}$. Which lists the angles from smallest to largest?`,
        `三角形 $PQR$ 中，$PQ = ${s}$，$QR = ${m}$，$PR = ${l}$。哪项把角从小到大排列？`,
      ),
      t("$\\angle R, \\angle P, \\angle Q$", "$\\angle R, \\angle P, \\angle Q$"),
      [
        t("$\\angle P, \\angle Q, \\angle R$", "$\\angle P, \\angle Q, \\angle R$"),
        t("$\\angle Q, \\angle P, \\angle R$", "$\\angle Q, \\angle P, \\angle R$"),
        t("$\\angle R, \\angle Q, \\angle P$", "$\\angle R, \\angle Q, \\angle P$"),
      ],
      worked(
        [
          step("Order the sides", "给边排序", `$${s} < ${m} < ${l}$, so $PQ < QR < PR$.`, `$${s} < ${m} < ${l}$，所以 $PQ < QR < PR$。`),
          step(
            "Match each angle to its opposite side",
            "找每个角的对边",
            `$\\angle R$ faces $PQ$, $\\angle P$ faces $QR$, and $\\angle Q$ faces $PR$.`,
            `$\\angle R$ 对 $PQ$，$\\angle P$ 对 $QR$，$\\angle Q$ 对 $PR$。`,
          ),
          step(
            "Order the angles",
            "给角排序",
            `Shorter sides face smaller angles, so the order is $\\angle R, \\angle P, \\angle Q$.`,
            `较短的边对着较小的角，所以顺序是 $\\angle R, \\angle P, \\angle Q$。`,
          ),
        ],
        t(
          `The largest angle, $\\angle Q$, is the one vertex not on the longest side $PR$.`,
          `最大的角 $\\angle Q$ 正是不在最长边 $PR$ 上的那个顶点。`,
        ),
        [
          t(`This lists the angles in alphabetical order, not by the sides they face.`, `这是按字母顺序排列，不是按对边排列。`),
          t(`This lists the angles from largest to smallest.`, `这是把角从大到小排列。`),
          t(
            `$\\angle Q$ faces the longest side $PR$, so it is the largest, not the middle angle.`,
            `$\\angle Q$ 对着最长边 $PR$，所以它最大，不在中间。`,
          ),
        ],
      ),
    );
  }),
  spec("Applying the Triangle Inequality", "运用三角形不等式", ["the-triangle-inequality"], (rng, hard) => {
    const [a, b] = [rng.int(3, 12), rng.int(13, 25)];
    if (!hard) {
      const ws = rng.bool() || b - a < 2 ? [b - a, a + b, a + b + 1] : [b - a - 1, b - a, a + b];
      const why = (v: number) =>
        v === b - a
          ? t(
              `With $${b - a}$, the sides $${a}$ and $${b - a}$ add to exactly $${b}$, so the triangle would flatten into a segment.`,
              `取 $${b - a}$ 时，$${a}$ 与 $${b - a}$ 之和恰好是 $${b}$，三角形会压扁成线段。`,
            )
          : v === a + b
            ? t(
                `With $${a + b}$, the sides $${a}$ and $${b}$ add to exactly the third side, so they would lie flat along it.`,
                `取 $${a + b}$ 时，$${a}$ 与 $${b}$ 之和恰好等于第三边，会平铺在它上面。`,
              )
            : v === a + b + 1
              ? t(
                  `$${a + b + 1}$ is longer than $${a} + ${b}$, so the other two sides could not reach.`,
                  `$${a + b + 1}$ 比 $${a} + ${b}$ 还长，另外两边够不着。`,
                )
              : t(`$${v}$ is too short: $${a} + ${v} < ${b}$.`, `$${v}$ 太短：$${a} + ${v} < ${b}$。`);
      return askExact(
        rng,
        `Two sides of a triangle have lengths $${a}$ and $${b}$. Which could be the length of the third side?`,
        `三角形两边长为 $${a}$ 和 $${b}$。第三边的长可能是多少？`,
        b,
        ws,
        worked(
          [
            step(
              "Bound the third side",
              "确定第三边的范围",
              `The third side must be longer than the difference and shorter than the sum: $${b} - ${a} < x < ${b} + ${a}$, that is $${b - a} < x < ${a + b}$.`,
              `第三边必须大于两边之差、小于两边之和：$${b} - ${a} < x < ${b} + ${a}$，即 $${b - a} < x < ${a + b}$。`,
            ),
            step(
              "Test the options",
              "检验选项",
              `Of the choices, only $${b}$ lies strictly between $${b - a}$ and $${a + b}$.`,
              `各选项中只有 $${b}$ 严格介于 $${b - a}$ 与 $${a + b}$ 之间。`,
            ),
          ],
          t(
            `With sides $${a}$, $${b}$ and $${b}$, each pair adds to more than the third: $${a} + ${b} > ${b}$ and $${b} + ${b} > ${a}$.`,
            `三边为 $${a}$、$${b}$、$${b}$ 时，任意两边之和都大于第三边：$${a} + ${b} > ${b}$，$${b} + ${b} > ${a}$。`,
          ),
          ws.map(why),
        ),
        polyFigure(
          [
            [0, 0],
            [2, 0],
            [0.5, 1],
          ],
          { s: [`${b}`, "?", `${a}`] },
        ),
      );
    }
    return ask(
      rng,
      `Two sides of a triangle have lengths $${a}$ and $${b}$. If the third side is a whole number, how many lengths are possible?`,
      `三角形两边长为 $${a}$ 和 $${b}$。第三边是整数时，有多少种可能的长度？`,
      2 * a - 1,
      [2 * a, 2 * a + 1, a + b, b - a],
      worked(
        [
          step(
            "Bound the third side",
            "确定第三边的范围",
            `$${b} - ${a} < x < ${b} + ${a}$, that is $${b - a} < x < ${a + b}$.`,
            `$${b} - ${a} < x < ${b} + ${a}$，即 $${b - a} < x < ${a + b}$。`,
          ),
          step(
            "List the whole numbers",
            "列出整数",
            `The whole numbers that fit run from $${b - a + 1}$ to $${a + b - 1}$.`,
            `符合条件的整数从 $${b - a + 1}$ 到 $${a + b - 1}$。`,
          ),
          step(
            "Count them",
            "数个数",
            `$${a + b - 1} - ${b - a + 1} + 1 = ${2 * a - 1}$.`,
            `$${a + b - 1} - ${b - a + 1} + 1 = ${2 * a - 1}$。`,
          ),
        ],
        t(
          `The range from $${b - a}$ to $${a + b}$ is $2 \\cdot ${a} = ${2 * a}$ wide, and with both ends left out it holds $${2 * a} - 1 = ${2 * a - 1}$ whole numbers.`,
          `从 $${b - a}$ 到 $${a + b}$ 的范围宽 $2 \\cdot ${a} = ${2 * a}$，去掉两个端点后含 $${2 * a} - 1 = ${2 * a - 1}$ 个整数。`,
        ),
        [
          t(
            `This is the width $${a + b} - ${b - a}$ of the range; the whole numbers strictly inside it number one fewer.`,
            `这是范围的宽度 $${a + b} - ${b - a}$；严格在其内部的整数比它少一个。`,
          ),
          t(
            `This counts the endpoints $${b - a}$ and $${a + b}$, which are not allowed.`,
            `这里把端点 $${b - a}$ 和 $${a + b}$ 也算进去了，它们不可以。`,
          ),
          t(`This is the sum of the two sides, an upper bound, not the number of lengths.`, `这是两边之和，即上界，不是长度的个数。`),
          t(`This is the difference of the two sides, a lower bound, not the number of lengths.`, `这是两边之差，即下界，不是长度的个数。`),
        ],
      ),
      polyFigure(
        [
          [0, 0],
          [2, 0],
          [0.5, 1],
        ],
        { s: [`${b}`, "?", `${a}`] },
      ),
    );
  }),
  spec(
    "Classifying Triangles",
    "三角形分类",
    ["the-converse-of-the-pythagorean-theorem", "side-angle-relationships-in-triangles"],
    (rng, hard) => {
      const [a, b] = [rng.int(20, 80), rng.int(20, 80)];
      const kind = rng.int(0, 2);
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(1, 4);
      const opts = [t("acute", "锐角三角形"), t("right", "直角三角形"), t("obtuse", "钝角三角形")];
      const sum = a + b;
      if (!hard) {
        const third = 180 - sum;
        // Angles of 60, 60 and 60 make the triangle equilateral as well as acute, so that option is replaced.
        const equi = a === 60 && b === 60;
        const top = Math.max(a, b, third);
        return words(
          rng,
          t(
            `A triangle has angles of $${a}^\\circ$ and $${b}^\\circ$. What kind of triangle is it?`,
            `三角形有两个角为 $${a}^\\circ$ 和 $${b}^\\circ$。它是什么三角形？`,
          ),
          third > 90 ? t("obtuse", "钝角三角形") : third === 90 ? t("right", "直角三角形") : t("acute", "锐角三角形"),
          [
            third > 90 ? t("acute", "锐角三角形") : t("obtuse", "钝角三角形"),
            third === 90 ? t("acute", "锐角三角形") : t("right", "直角三角形"),
            equi ? t("right isosceles", "等腰直角三角形") : t("equilateral", "等边三角形"),
          ],
          worked(
            [
              step(
                "Find the third angle",
                "求第三个角",
                `$180^\\circ - ${a}^\\circ - ${b}^\\circ = ${third}^\\circ$.`,
                `$180^\\circ - ${a}^\\circ - ${b}^\\circ = ${third}^\\circ$。`,
              ),
              third > 90
                ? step(
                    "Classify by the largest angle",
                    "按最大角分类",
                    `The angle of $${third}^\\circ$ is more than $90^\\circ$, so the triangle is obtuse.`,
                    `$${third}^\\circ$ 的角大于 $90^\\circ$，所以是钝角三角形。`,
                  )
                : third === 90
                  ? step(
                      "Classify by the largest angle",
                      "按最大角分类",
                      `One angle is exactly $90^\\circ$, so it is a right triangle.`,
                      `有一个角恰好是 $90^\\circ$，所以是直角三角形。`,
                    )
                  : step(
                      "Classify by the largest angle",
                      "按最大角分类",
                      `All three angles, $${a}^\\circ$, $${b}^\\circ$ and $${third}^\\circ$, are less than $90^\\circ$, so the triangle is acute.`,
                      `三个角 $${a}^\\circ$、$${b}^\\circ$、$${third}^\\circ$ 都小于 $90^\\circ$，所以是锐角三角形。`,
                    ),
            ],
            t(`$${a} + ${b} + ${third} = 180$.`, `$${a} + ${b} + ${third} = 180$。`),
            [
              third > 90
                ? t(
                    `An acute triangle has every angle under $90^\\circ$, but the third angle is $${third}^\\circ$.`,
                    `锐角三角形每个角都小于 $90^\\circ$，但第三个角是 $${third}^\\circ$。`,
                  )
                : t(
                    `No angle is more than $90^\\circ$; the largest is $${top}^\\circ$.`,
                    `没有大于 $90^\\circ$ 的角；最大的是 $${top}^\\circ$。`,
                  ),
              third === 90
                ? t(
                    `The third angle is exactly $90^\\circ$, so not every angle is acute.`,
                    `第三个角恰好是 $90^\\circ$，所以不是每个角都是锐角。`,
                  )
                : t(
                    `No angle is exactly $90^\\circ$; the angles are $${a}^\\circ$, $${b}^\\circ$ and $${third}^\\circ$.`,
                    `没有恰好 $90^\\circ$ 的角；三个角是 $${a}^\\circ$、$${b}^\\circ$、$${third}^\\circ$。`,
                  ),
              equi
                ? t(
                    `A right isosceles triangle has angles of $90^\\circ$, $45^\\circ$ and $45^\\circ$; these angles are all $60^\\circ$.`,
                    `等腰直角三角形的角是 $90^\\circ$、$45^\\circ$、$45^\\circ$；这里三个角都是 $60^\\circ$。`,
                  )
                : t(
                    `An equilateral triangle has three $60^\\circ$ angles; these are $${a}^\\circ$, $${b}^\\circ$ and $${third}^\\circ$.`,
                    `等边三角形的三个角都是 $60^\\circ$；这里是 $${a}^\\circ$、$${b}^\\circ$、$${third}^\\circ$。`,
                  ),
            ],
          ),
        );
      }
      const long = (c + (kind === 0 ? -1 : kind === 1 ? 0 : 1)) * k;
      const wrong = opts.filter((_, i) => i !== kind);
      const [L, S] = [long * long, (p * k) ** 2 + (q * k) ** 2];
      const rel = kind === 0 ? "<" : kind === 1 ? "=" : ">";
      const whyFor = (i: number) =>
        i === 0
          ? t(
              `An acute triangle needs $${long}^2 < ${p * k}^2 + ${q * k}^2$, but $${L} ${rel} ${S}$.`,
              `锐角三角形需要 $${long}^2 < ${p * k}^2 + ${q * k}^2$，但 $${L} ${rel} ${S}$。`,
            )
          : i === 1
            ? t(
                `A right triangle needs $${long}^2 = ${p * k}^2 + ${q * k}^2$ exactly, but $${L} ${rel} ${S}$.`,
                `直角三角形需要 $${long}^2 = ${p * k}^2 + ${q * k}^2$ 恰好成立，但 $${L} ${rel} ${S}$。`,
              )
            : t(
                `An obtuse triangle needs $${long}^2 > ${p * k}^2 + ${q * k}^2$, but $${L} ${rel} ${S}$.`,
                `钝角三角形需要 $${long}^2 > ${p * k}^2 + ${q * k}^2$，但 $${L} ${rel} ${S}$。`,
              );
      return words(
        rng,
        t(
          `A triangle has sides of length $${p * k}$, $${q * k}$ and $${long}$. What kind of triangle is it?`,
          `三角形三边长为 $${p * k}$、$${q * k}$、$${long}$。它是什么三角形？`,
        ),
        opts[kind] ?? t("right", "直角三角形"),
        [...wrong, t("equilateral", "等边三角形")],
        worked(
          [
            step("Square the longest side", "最长边平方", `$${long}^2 = ${L}$.`, `$${long}^2 = ${L}$。`),
            step(
              "Add the squares of the other two",
              "另两边的平方和",
              `$${p * k}^2 + ${q * k}^2 = ${(p * k) ** 2} + ${(q * k) ** 2} = ${S}$.`,
              `$${p * k}^2 + ${q * k}^2 = ${(p * k) ** 2} + ${(q * k) ** 2} = ${S}$。`,
            ),
            step(
              "Compare",
              "比较",
              `$${L} ${rel} ${S}$, so the triangle is ${kind === 0 ? "acute" : kind === 1 ? "right" : "obtuse"}.`,
              `$${L} ${rel} ${S}$，所以是${kind === 0 ? "锐角" : kind === 1 ? "直角" : "钝角"}三角形。`,
            ),
          ],
          t(
            `Legs of $${p * k}$ and $${q * k}$ would meet at a right angle across a side of $${c * k}$, and $${long}$ is ${kind === 0 ? "shorter" : kind === 1 ? "exactly that" : "longer"}.`,
            `长 $${p * k}$ 和 $${q * k}$ 的两边成直角时第三边是 $${c * k}$，而 $${long}$ ${kind === 0 ? "比它短" : kind === 1 ? "恰好等于它" : "比它长"}。`,
          ),
          [...[0, 1, 2].filter((i) => i !== kind).map(whyFor), t(`The three sides are not all equal.`, `三条边并不都相等。`)],
        ),
      );
    },
  ),
  spec(
    "Identifying Angle and Shape Properties",
    "判断角和图形的性质",
    ["properties-of-rectangles-and-squares", "properties-of-parallelograms"],
    (rng, hard) => {
      const [a, l, w] = [rng.int(20, 80), rng.int(9, 30), rng.int(2, 8)];
      if (!hard)
        return words(
          rng,
          t(
            `A quadrilateral has four right angles and sides $${l}$, $${w}$, $${l}$ and $${w}$. Which name fits it best?`,
            `四边形有四个直角，四边依次为 $${l}$、$${w}$、$${l}$、$${w}$。哪个名称最合适？`,
          ),
          t("rectangle", "长方形"),
          [t("square", "正方形"), t("rhombus", "菱形"), t("trapezoid", "梯形")],
          worked(
            [
              step("Look at the angles", "看角", `Four right angles make the shape a rectangle.`, `四个直角说明它是长方形。`),
              step(
                "Look at the sides",
                "看边",
                `The adjacent sides $${l}$ and $${w}$ are unequal, so it is not a square.`,
                `相邻边 $${l}$ 与 $${w}$ 不相等，所以不是正方形。`,
              ),
            ],
            t(
              `Opposite sides match, $${l}$ with $${l}$ and $${w}$ with $${w}$, as in every rectangle.`,
              `对边相等，$${l}$ 对 $${l}$，$${w}$ 对 $${w}$，与长方形一致。`,
            ),
            [
              t(`A square needs four equal sides, but $${l} \\ne ${w}$.`, `正方形需要四边相等，但 $${l} \\ne ${w}$。`),
              t(`A rhombus has four equal sides; these sides are $${l}$ and $${w}$.`, `菱形四边相等；这里的边是 $${l}$ 和 $${w}$。`),
              t(`The shape has two pairs of parallel sides; rectangle names it exactly.`, `这个图形有两组平行边；长方形才是准确的名称。`),
            ],
          ),
        );
      return words(
        rng,
        t(
          `Parallelogram $ABCD$ has $m\\angle A = ${a}^\\circ$ and $AB = ${l}$. Which statement must be true?`,
          `平行四边形 $ABCD$ 中 $m\\angle A = ${a}^\\circ$，$AB = ${l}$。哪个说法一定正确？`,
        ),
        t(`$m\\angle C = ${a}^\\circ$ and $CD = ${l}$`, `$m\\angle C = ${a}^\\circ$，$CD = ${l}$`),
        [
          t(`$m\\angle B = ${a}^\\circ$ and $BC = ${l}$`, `$m\\angle B = ${a}^\\circ$，$BC = ${l}$`),
          t(`$m\\angle C = ${180 - a}^\\circ$ and $CD = ${l}$`, `$m\\angle C = ${180 - a}^\\circ$，$CD = ${l}$`),
          t(`$m\\angle D = ${a}^\\circ$ and $AD = ${l}$`, `$m\\angle D = ${a}^\\circ$，$AD = ${l}$`),
        ],
        worked(
          [
            step(
              "Use opposite angles",
              "利用对角",
              `$\\angle C$ is opposite $\\angle A$, so $m\\angle C = ${a}^\\circ$.`,
              `$\\angle C$ 与 $\\angle A$ 相对，所以 $m\\angle C = ${a}^\\circ$。`,
            ),
            step("Use opposite sides", "利用对边", `$CD$ is opposite $AB$, so $CD = ${l}$.`, `$CD$ 与 $AB$ 相对，所以 $CD = ${l}$。`),
          ],
          t(
            `$\\angle B$ and $\\angle D$ are each $180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$, and $${a} + ${180 - a} + ${a} + ${180 - a} = 360$.`,
            `$\\angle B$ 与 $\\angle D$ 都是 $180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$，且 $${a} + ${180 - a} + ${a} + ${180 - a} = 360$。`,
          ),
          [
            t(
              `$\\angle B$ is next to $\\angle A$, so it is $${180 - a}^\\circ$; and $BC$ need not equal $AB$.`,
              `$\\angle B$ 与 $\\angle A$ 相邻，所以是 $${180 - a}^\\circ$；而且 $BC$ 不一定等于 $AB$。`,
            ),
            t(
              `$\\angle C$ is opposite $\\angle A$, so it equals $${a}^\\circ$, not its supplement.`,
              `$\\angle C$ 与 $\\angle A$ 相对，所以等于 $${a}^\\circ$，不是它的补角。`,
            ),
            t(
              `$\\angle D$ is next to $\\angle A$, so it is $${180 - a}^\\circ$; and $AD$ need not equal $AB$.`,
              `$\\angle D$ 与 $\\angle A$ 相邻，所以是 $${180 - a}^\\circ$；而且 $AD$ 不一定等于 $AB$。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Finding Interior Angles of Polygons", "求多边形的内角", ["angles-of-polygons"], (rng, hard) => {
    const n = rng.int(5, 40);
    const [a, b] = [rng.int(90, 130), rng.int(90, 130)];
    const known = rng.int(1, 3) * 2;
    if (!hard)
      return ask(
        rng,
        `What is the sum of the interior angles of a polygon with $${n}$ sides?`,
        `$${n}$ 边形的内角和是多少度？`,
        (n - 2) * 180,
        [n * 180, (n - 1) * 180, 360, (n - 3) * 180],
        worked(
          [
            step(
              "Split into triangles",
              "分成三角形",
              `The diagonals from one vertex split the polygon into $${n} - 2 = ${n - 2}$ triangles.`,
              `从一个顶点出发的对角线把多边形分成 $${n} - 2 = ${n - 2}$ 个三角形。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$${n - 2} \\cdot 180^\\circ = ${(n - 2) * 180}^\\circ$.`,
              `$${n - 2} \\cdot 180^\\circ = ${(n - 2) * 180}^\\circ$。`,
            ),
          ],
          t(
            `Each interior angle and its exterior angle make $180^\\circ$, and the exterior angles add to $360^\\circ$: $${n} \\cdot 180 - 360 = ${(n - 2) * 180}$.`,
            `每个内角与其外角之和为 $180^\\circ$，外角和为 $360^\\circ$：$${n} \\cdot 180 - 360 = ${(n - 2) * 180}$。`,
          ),
          [
            t(`This counts $${n}$ triangles; the diagonals make $${n - 2}$.`, `这里算了 $${n}$ 个三角形；对角线分出的是 $${n - 2}$ 个。`),
            t(
              `This counts $${n - 1}$ triangles; the diagonals make $${n - 2}$.`,
              `这里算了 $${n - 1}$ 个三角形；对角线分出的是 $${n - 2}$ 个。`,
            ),
            t(`This is the sum of the exterior angles, not the interior ones.`, `这是外角和，不是内角和。`),
            t(
              `This counts $${n - 3}$ triangles, the number of diagonals from one vertex; those diagonals make $${n - 2}$ triangles.`,
              `这里算了 $${n - 3}$ 个三角形，那是从一个顶点出发的对角线条数；这些对角线分出 $${n - 2}$ 个三角形。`,
            ),
          ],
        ),
      );
    const given = a + b + 190 + 2 * known;
    const fifth = 540 - given;
    return ask(
      rng,
      `A pentagon has angles of $${a}^\\circ$, $${b}^\\circ$, $${90 + known}^\\circ$ and $${100 + known}^\\circ$. What is the measure of the fifth angle?`,
      `五边形有四个角为 $${a}^\\circ$、$${b}^\\circ$、$${90 + known}^\\circ$、$${100 + known}^\\circ$。第五个角是多少度？`,
      540 - a - b - 190 - 2 * known,
      [720 - a - b - 190 - 2 * known, 360 - a - b - 90 - 2 * known, 540 - a - b - 190 - 2 * known + 10, 540 - a - b - 190 - 2 * known - 10],
      worked(
        [
          step(
            "Find the angle sum",
            "求内角和",
            `A pentagon's angles add to $(5 - 2)180^\\circ = 540^\\circ$.`,
            `五边形内角和为 $(5 - 2)180^\\circ = 540^\\circ$。`,
          ),
          step(
            "Add the known angles",
            "已知角相加",
            `$${a} + ${b} + ${90 + known} + ${100 + known} = ${given}$.`,
            `$${a} + ${b} + ${90 + known} + ${100 + known} = ${given}$。`,
          ),
          step("Subtract", "相减", `$540 - ${given} = ${fifth}$.`, `$540 - ${given} = ${fifth}$。`),
        ],
        t(`$${given} + ${fifth} = 540$.`, `$${given} + ${fifth} = 540$。`),
        [
          t(
            `This uses $720^\\circ$, the angle sum of a hexagon; a pentagon's angles add to $540^\\circ$.`,
            `这里用了六边形的内角和 $720^\\circ$；五边形内角和是 $540^\\circ$。`,
          ),
          t(
            `This is $80^\\circ$ less than the answer; the five angles must add to $540^\\circ$.`,
            `这比答案少 $80^\\circ$；五个角之和必须是 $540^\\circ$。`,
          ),
          t(`With this, the five angles add to $550^\\circ$, not $540^\\circ$.`, `这样五个角之和是 $550^\\circ$，不是 $540^\\circ$。`),
          t(`With this, the five angles add to $530^\\circ$, not $540^\\circ$.`, `这样五个角之和是 $530^\\circ$，不是 $540^\\circ$。`),
        ],
      ),
      polyFigure(regularPts(5), { a: [`${a}°`, `${b}°`, `${90 + known}°`, `${100 + known}°`, "?"] }),
    );
  }),
  spec("Finding Angles in Parallelograms", "求平行四边形的角", ["properties-of-parallelograms"], (rng, hard) => {
    const [a0, x, k] = [rng.int(35, 145), rng.int(10, 20), rng.int(2, 5)];
    // A right angle would make the parallelogram a rectangle and every angle equal.
    const a = a0 === 90 ? 100 : a0;
    const c = rng.int(1, 15);
    if (!hard)
      return ask(
        rng,
        `In parallelogram $ABCD$, $m\\angle A = ${a}^\\circ$. What is $m\\angle B$?`,
        `平行四边形 $ABCD$ 中，$m\\angle A = ${a}^\\circ$。$m\\angle B$ 是多少？`,
        180 - a,
        [a === 90 ? 45 : a, 360 - a, 90 - (a % 90), 360 - 2 * a === 180 - a ? 181 - a : Math.abs(360 - 2 * a)],
        worked(
          [
            step(
              "Use consecutive angles",
              "利用相邻角",
              `$\\angle A$ and $\\angle B$ are next to each other, so they add to $180^\\circ$.`,
              `$\\angle A$ 与 $\\angle B$ 相邻，所以和为 $180^\\circ$。`,
            ),
            step("Subtract", "相减", `$180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$.`, `$180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$。`),
          ],
          t(
            `$\\angle C = ${a}^\\circ$ and $\\angle D = ${180 - a}^\\circ$, so the four angles add to $2(${a} + ${180 - a}) = 360$.`,
            `$\\angle C = ${a}^\\circ$，$\\angle D = ${180 - a}^\\circ$，四个角之和为 $2(${a} + ${180 - a}) = 360$。`,
          ),
          [
            t(
              `This is $m\\angle C$, the angle opposite $\\angle A$; $\\angle B$ is next to it.`,
              `这是 $\\angle A$ 的对角 $m\\angle C$；$\\angle B$ 与它相邻。`,
            ),
            t(
              `This subtracts from $360^\\circ$; consecutive angles add to $180^\\circ$.`,
              `这里用 $360^\\circ$ 去减；相邻角之和是 $180^\\circ$。`,
            ),
            a < 90
              ? t(`This is the complement of $\\angle A$; consecutive angles are supplementary.`, `这是 $\\angle A$ 的余角；相邻角互补。`)
              : t(`Consecutive angles are supplementary: $180^\\circ - ${a}^\\circ$.`, `相邻角互补：$180^\\circ - ${a}^\\circ$。`),
            t(
              `This doubles $\\angle A$ and subtracts from $360^\\circ$; $\\angle B$ is simply $180^\\circ - ${a}^\\circ$.`,
              `这里把 $\\angle A$ 加倍后用 $360^\\circ$ 去减；$\\angle B$ 就是 $180^\\circ - ${a}^\\circ$。`,
            ),
          ],
        ),
      );
    const rest = c === x ? "" : ` ${sg(c - x)}`;
    const A = k * x + c;
    return ask(
      rng,
      `In parallelogram $ABCD$, $m\\angle A = (${k}x + ${c})^\\circ$ and $m\\angle C = (${k + 1}x ${c === x ? "" : sg(c - x)})^\\circ$. What is $m\\angle B$?`,
      `平行四边形 $ABCD$ 中，$m\\angle A = (${k}x + ${c})^\\circ$，$m\\angle C = (${k + 1}x ${c === x ? "" : sg(c - x)})^\\circ$。$m\\angle B$ 是多少？`,
      180 - k * x - c,
      [k * x + c, x, 360 - k * x - c, 180 - x],
      worked(
        [
          step(
            "Set opposite angles equal",
            "令对角相等",
            `Opposite angles are equal: $${k}x + ${c} = ${k + 1}x${rest}$.`,
            `对角相等：$${k}x + ${c} = ${k + 1}x${rest}$。`,
          ),
          step(
            "Solve for x",
            "求 x",
            `Subtract $${k}x$ from both sides: $${c} = x${rest}$, so $x = ${x}$ and $m\\angle A = ${k}(${x}) + ${c} = ${A}^\\circ$.`,
            `两边减去 $${k}x$：$${c} = x${rest}$，所以 $x = ${x}$，$m\\angle A = ${k}(${x}) + ${c} = ${A}^\\circ$。`,
          ),
          step(
            "Use consecutive angles",
            "利用相邻角",
            `$m\\angle B = 180^\\circ - ${A}^\\circ = ${180 - A}^\\circ$.`,
            `$m\\angle B = 180^\\circ - ${A}^\\circ = ${180 - A}^\\circ$。`,
          ),
        ],
        t(
          `$m\\angle C = ${k + 1}(${x})${rest} = ${A}$, matching $\\angle A$.`,
          `$m\\angle C = ${k + 1}(${x})${rest} = ${A}$，与 $\\angle A$ 相等。`,
        ),
        [
          t(
            `This is $m\\angle A$, which equals $m\\angle C$; $\\angle B$ is supplementary to it.`,
            `这是 $m\\angle A$，它等于 $m\\angle C$；$\\angle B$ 与它互补。`,
          ),
          t(`This is the value of $x$, not an angle measure.`, `这是 $x$ 的值，不是角的度数。`),
          t(
            `This subtracts from $360^\\circ$; consecutive angles add to $180^\\circ$.`,
            `这里用 $360^\\circ$ 去减；相邻角之和是 $180^\\circ$。`,
          ),
          t(
            `This subtracts $x$ from $180^\\circ$; subtract the whole angle $${A}^\\circ$.`,
            `这里用 $180^\\circ$ 减去 $x$；应当减去整个角 $${A}^\\circ$。`,
          ),
        ],
      ),
    );
  }),
  spec(
    "Finding Lengths With Parallel Sides",
    "利用平行边求长度",
    ["properties-of-trapezoids", "properties-of-parallelograms"],
    (rng, hard) => {
      const [a, b] = [rng.int(4, 20), rng.int(21, 40)];
      const sum = a + b + ((a + b) % 2);
      if (!hard)
        return ask(
          rng,
          `A parallelogram has one side of length $${a}$ and a perimeter of $${2 * (a + b)}$. What is the length of an adjacent side?`,
          `平行四边形一边长 $${a}$，周长 $${2 * (a + b)}$。相邻边的长是多少？`,
          b,
          [2 * b, 2 * (a + b) - a, a + b, b - a],
          worked(
            [
              step(
                "Halve the perimeter",
                "周长取一半",
                `Opposite sides are equal, so two adjacent sides make half the perimeter: $${2 * (a + b)} \\div 2 = ${a + b}$.`,
                `对边相等，所以两条相邻边之和是周长的一半：$${2 * (a + b)} \\div 2 = ${a + b}$。`,
              ),
              step("Subtract the known side", "减去已知边", `$${a + b} - ${a} = ${b}$.`, `$${a + b} - ${a} = ${b}$。`),
            ],
            t(`$2(${a}) + 2(${b}) = ${2 * (a + b)}$.`, `$2(${a}) + 2(${b}) = ${2 * (a + b)}$。`),
            [
              t(`This is both sides of length $${b}$ together; one side is half of it.`, `这是两条长 $${b}$ 的边之和；一条边是它的一半。`),
              t(
                `This subtracts only one side from the perimeter; the other three sides are not all the same length.`,
                `这里只从周长中减去了一条边；剩下的三条边并不一样长。`,
              ),
              t(`This is half the perimeter, two adjacent sides together.`, `这是周长的一半，即两条相邻边之和。`),
              t(
                `This subtracts the known side twice; half the perimeter minus $${a}$ is $${b}$.`,
                `这里把已知边减了两次；周长的一半减去 $${a}$ 是 $${b}$。`,
              ),
            ],
          ),
        );
      return ask(
        rng,
        `The bases of a trapezoid have lengths $${a}$ and $${sum - a}$. What is the length of the segment joining the midpoints of the legs?`,
        `梯形两底长为 $${a}$ 和 $${sum - a}$。连接两腰中点的线段长是多少？`,
        sum / 2,
        [sum, sum - 2 * a, sum / 2 + 1, a],
        worked(
          [
            step(
              "Use the midsegment",
              "利用中位线",
              `The segment joining the midpoints of the legs is the midsegment, and its length is the average of the bases.`,
              `连接两腰中点的线段是中位线，它的长是两底的平均数。`,
            ),
            step(
              "Average the bases",
              "求两底的平均数",
              `$\\frac{${a} + ${sum - a}}{2} = \\frac{${sum}}{2} = ${sum / 2}$.`,
              `$\\frac{${a} + ${sum - a}}{2} = \\frac{${sum}}{2} = ${sum / 2}$。`,
            ),
          ],
          t(
            `$${sum / 2}$ lies between the bases, $${sum / 2 - a}$ more than $${a}$ and $${sum - a - sum / 2}$ less than $${sum - a}$.`,
            `$${sum / 2}$ 介于两底之间，比 $${a}$ 多 $${sum / 2 - a}$，比 $${sum - a}$ 少 $${sum - a - sum / 2}$。`,
          ),
          [
            t(`This is the sum of the bases; the midsegment is half of it.`, `这是两底之和；中位线是它的一半。`),
            t(`This is the difference of the bases, $${sum - a} - ${a}$.`, `这是两底之差 $${sum - a} - ${a}$。`),
            t(`This is one more than the average $${sum / 2}$.`, `这比平均数 $${sum / 2}$ 多 $1$。`),
            t(`This is the shorter base; the midsegment is longer than it.`, `这是较短的底；中位线比它长。`),
          ],
        ),
      );
    },
  ),
  spec("Finding Lengths in Regular Polygons", "求正多边形的长度", ["regular-polygons"], (rng, hard) => {
    const [n, s, k] = [rng.pick([5, 6, 8, 9, 10, 12]), rng.int(2, 15), rng.int(2, 6)];
    if (!hard) {
      const per = (v: number) =>
        t(
          `With sides of $${v}$ the perimeter would be $${n} \\cdot ${v} = ${n * v}$, not $${n * s}$.`,
          `边长为 $${v}$ 时周长是 $${n} \\cdot ${v} = ${n * v}$，不是 $${n * s}$。`,
        );
      return ask(
        rng,
        `A regular polygon with $${n}$ sides has a perimeter of $${n * s}$. What is the length of each side?`,
        `正 $${n}$ 边形的周长是 $${n * s}$。每边长是多少？`,
        s,
        [n * s - n, s + n, s + 1, n],
        worked(
          [
            step(
              "Use equal sides",
              "利用边相等",
              `A regular polygon has $${n}$ equal sides, so each is the perimeter divided by $${n}$.`,
              `正多边形有 $${n}$ 条相等的边，所以每边长是周长除以 $${n}$。`,
            ),
            step("Divide", "相除", `$${n * s} \\div ${n} = ${s}$.`, `$${n * s} \\div ${n} = ${s}$。`),
          ],
          t(`$${n} \\cdot ${s} = ${n * s}$.`, `$${n} \\cdot ${s} = ${n * s}$。`),
          [
            t(`This subtracts $${n}$ from the perimeter instead of dividing by it.`, `这里从周长中减去了 $${n}$，而不是除以它。`),
            per(s + n),
            per(s + 1),
            t(`This is the number of sides, not the length of one.`, `这是边数，不是一条边的长。`),
          ],
        ),
        polyFigure(regularPts(n), { s: ["?"] }),
      );
    }
    return ask(
      rng,
      `A regular hexagon is made of $6$ equilateral triangles with a common vertex. If the perimeter of one triangle is $${3 * s * k}$, what is the perimeter of the hexagon?`,
      `正六边形由 $6$ 个共顶点的等边三角形组成。若一个三角形的周长是 $${3 * s * k}$，六边形的周长是多少？`,
      6 * s * k,
      [18 * s * k, 3 * s * k, 12 * s * k, 6 * s * k + 6],
      worked(
        [
          step(
            "Find a side of the triangle",
            "求三角形的边长",
            `An equilateral triangle has three equal sides: $${3 * s * k} \\div 3 = ${s * k}$.`,
            `等边三角形三边相等：$${3 * s * k} \\div 3 = ${s * k}$。`,
          ),
          step(
            "Find the hexagon's sides",
            "求六边形的边",
            `The boundary of the hexagon is made of the outer sides of the six triangles, one from each, so each of its $6$ sides is $${s * k}$.`,
            `六边形的边界由六个三角形的外侧边组成，每个三角形一条，所以它的 $6$ 条边都是 $${s * k}$。`,
          ),
          step("Multiply", "相乘", `$6 \\cdot ${s * k} = ${6 * s * k}$.`, `$6 \\cdot ${s * k} = ${6 * s * k}$。`),
        ],
        t(
          `The hexagon has $6$ sides of the same length to the triangle's $3$, so its perimeter is twice as long: $2 \\cdot ${3 * s * k} = ${6 * s * k}$.`,
          `六边形有 $6$ 条同样长的边，三角形有 $3$ 条，所以周长是它的两倍：$2 \\cdot ${3 * s * k} = ${6 * s * k}$。`,
        ),
        [
          t(
            `This adds the perimeters of all six triangles, which counts the inner spokes too.`,
            `这里把六个三角形的周长都加起来了，内部的边也被算进去。`,
          ),
          t(
            `This is one triangle's perimeter; the hexagon has $6$ sides, not $3$.`,
            `这是一个三角形的周长；六边形有 $6$ 条边，不是 $3$ 条。`,
          ),
          t(`This counts $12$ sides; the six spokes inside are not part of the boundary.`, `这里算了 $12$ 条边；内部的六条边不在边界上。`),
          t(`This is $6$ more than $6 \\cdot ${s * k}$.`, `这比 $6 \\cdot ${s * k}$ 多 $6$。`),
        ],
      ),
      hexagonSpokesFigure(),
    );
  }),
  spec("Translating and Reflecting a Point", "平移和翻折点", ["reflections-of-points-in-the-coordinate-plane"], (rng, hard) => {
    const [x, y, a, b] = [rng.nonZero(-9, 9), rng.nonZero(-9, 9), rng.int(1, 9), rng.int(1, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the image of $(${x}, ${y})$ when it is reflected across the $x$-axis?`,
        `$(${x}, ${y})$ 关于 $x$ 轴翻折后的像是什么？`,
        `(${x}, ${-y})`,
        [`(${-x}, ${y})`, `(${-x}, ${-y})`, `(${y}, ${x})`, `(${x}, ${y})`],
        worked(
          [
            step(
              "Keep x",
              "x 不变",
              `Reflecting across the $x$-axis keeps the $x$-coordinate, $${x}$.`,
              `关于 $x$ 轴翻折，$x$ 坐标 $${x}$ 不变。`,
            ),
            step(
              "Change the sign of y",
              "y 变号",
              `$${y}$ becomes $${-y}$, so the image is $(${x}, ${-y})$.`,
              `$${y}$ 变成 $${-y}$，所以像是 $(${x}, ${-y})$。`,
            ),
          ],
          t(
            `The midpoint of $(${x}, ${y})$ and $(${x}, ${-y})$ is $(${x}, 0)$, on the $x$-axis.`,
            `$(${x}, ${y})$ 与 $(${x}, ${-y})$ 的中点是 $(${x}, 0)$，在 $x$ 轴上。`,
          ),
          [
            t(`This reflects across the $y$-axis, which changes the sign of $x$.`, `这是关于 $y$ 轴翻折，改变的是 $x$ 的符号。`),
            t(`This changes both signs, a rotation of $180^\\circ$ about the origin.`, `这里两个符号都变了，是绕原点旋转 $180^\\circ$。`),
            t(`This swaps the coordinates, a reflection across the line $y = x$.`, `这里交换了坐标，是关于直线 $y = x$ 翻折。`),
            t(
              `This is the original point; it is not on the $x$-axis, so the reflection moves it.`,
              `这是原来的点；它不在 $x$ 轴上，翻折后会移动。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `The point $(${x}, ${y})$ is translated $${a}$ units right and $${b}$ units down, and then reflected across the $y$-axis. What is its image?`,
      `点 $(${x}, ${y})$ 向右平移 $${a}$ 个单位，向下平移 $${b}$ 个单位，再关于 $y$ 轴翻折。它的像是什么？`,
      `(${-(x + a)}, ${y - b})`,
      [
        `(${x + a}, ${-(y - b)})`,
        `(${-x + a}, ${y - b})`,
        `(${-(x + a)}, ${y + b})`,
        `(${x + a}, ${y - b})`,
        `(${-(x + a) + 1}, ${y - b})`,
        `(${-(x + a)}, ${y - b + 1})`,
      ],
      worked(
        [
          step(
            "Translate",
            "平移",
            `Right $${a}$ adds $${a}$ to $x$ and down $${b}$ subtracts $${b}$ from $y$: $(${x} + ${a}, ${y} - ${b}) = (${x + a}, ${y - b})$.`,
            `向右 $${a}$ 使 $x$ 加 $${a}$，向下 $${b}$ 使 $y$ 减 $${b}$：$(${x} + ${a}, ${y} - ${b}) = (${x + a}, ${y - b})$。`,
          ),
          step(
            "Reflect",
            "翻折",
            `Reflecting across the $y$-axis changes the sign of $x$: $(${-(x + a)}, ${y - b})$.`,
            `关于 $y$ 轴翻折使 $x$ 变号：$(${-(x + a)}, ${y - b})$。`,
          ),
        ],
        t(
          `Undo the steps: reflecting $(${-(x + a)}, ${y - b})$ back gives $(${x + a}, ${y - b})$, and moving $${a}$ left and $${b}$ up returns to $(${x}, ${y})$.`,
          `倒推：把 $(${-(x + a)}, ${y - b})$ 翻折回去得 $(${x + a}, ${y - b})$，再向左 $${a}$、向上 $${b}$ 回到 $(${x}, ${y})$。`,
        ),
        [
          t(`This reflects across the $x$-axis instead of the $y$-axis.`, `这是关于 $x$ 轴翻折，而不是 $y$ 轴。`),
          t(`This reflects first and translates second; here the order changes the result.`, `这里先翻折后平移；这道题中顺序会改变结果。`),
          t(`This moves the point up $${b}$ units instead of down.`, `这里把点向上移了 $${b}$ 个单位，而不是向下。`),
          t(
            `This is the point after the translation only; the reflection still has to change the sign of $x$.`,
            `这只是平移后的点；翻折还要改变 $x$ 的符号。`,
          ),
          t(`The $x$-coordinate is one too large; it should be $${-(x + a)}$.`, `$x$ 坐标多了 $1$；应为 $${-(x + a)}$。`),
          t(`The $y$-coordinate is one too large; it should be $${y - b}$.`, `$y$ 坐标多了 $1$；应为 $${y - b}$。`),
        ],
      ),
    );
  }),
  spec("Applying a Rigid Motion", "应用刚体变换", ["applying-sequences-of-rigid-motions"], (rng, hard) => {
    const [x, y, l, a] = [rng.nonZero(-9, 9), rng.nonZero(-9, 9), rng.int(3, 20), rng.int(20, 90)];
    if (!hard)
      return ask(
        rng,
        `Segment $AB$ has length $${l}$ and makes an angle of $${a}^\\circ$ with a line. It is rotated and then translated to become $A'B'$. What is the length of $A'B'$?`,
        `线段 $AB$ 长 $${l}$，与一条直线成 $${a}^\\circ$ 角。它先旋转再平移得到 $A'B'$。$A'B'$ 的长是多少？`,
        l,
        [2 * l, l + a, a, l + 1],
        worked(
          [
            step(
              "Use rigid motions",
              "利用刚体变换",
              `Rotations and translations move a figure without stretching it, so they keep every length.`,
              `旋转和平移只移动图形而不拉伸它，所以保持所有长度。`,
            ),
            step(
              "Read the length",
              "读出长度",
              `$A'B' = AB = ${l}$; the angle of $${a}^\\circ$ tells where the segment points, not how long it is.`,
              `$A'B' = AB = ${l}$；$${a}^\\circ$ 的角只说明线段的方向，与长度无关。`,
            ),
          ],
          t(
            `Each motion can be undone, and undoing both brings $A'B'$ back onto $AB$, so the two segments match exactly.`,
            `每个变换都可以撤销，撤销后 $A'B'$ 回到 $AB$ 上，两条线段完全重合。`,
          ),
          [
            t(
              `This doubles the length; neither a rotation nor a translation stretches the segment.`,
              `这里把长度加倍了；旋转和平移都不会拉伸线段。`,
            ),
            t(
              `This adds the angle measure to the length; an angle does not change a length.`,
              `这里把角的度数加到了长度上；角不改变长度。`,
            ),
            t(`This is the angle measure, not a length.`, `这是角的度数，不是长度。`),
            t(`This is one more than the length; rigid motions keep it at $${l}$.`, `这比长度多 $1$；刚体变换使它保持 $${l}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `The point $(${x}, ${y})$ is rotated $90^\\circ$ counterclockwise about the origin. What is its image?`,
      `点 $(${x}, ${y})$ 绕原点逆时针旋转 $90^\\circ$。它的像是什么？`,
      `(${-y}, ${x})`,
      [`(${y}, ${-x})`, `(${-x}, ${-y})`, `(${y}, ${x})`, `(${-y}, ${-x})`, `(${-x}, ${y})`],
      worked(
        [
          step(
            "Use the rotation rule",
            "利用旋转规则",
            `A $90^\\circ$ counterclockwise turn about the origin sends $(x, y)$ to $(-y, x)$.`,
            `绕原点逆时针旋转 $90^\\circ$ 把 $(x, y)$ 变成 $(-y, x)$。`,
          ),
          step("Apply it", "代入", `$(${x}, ${y})$ goes to $(${-y}, ${x})$.`, `$(${x}, ${y})$ 变成 $(${-y}, ${x})$。`),
        ],
        t(
          `The directions to the point and to its image are perpendicular: $${pn(x)} \\cdot ${pn(-y)} + ${pn(y)} \\cdot ${pn(x)} = 0$, and both points are the same distance from the origin.`,
          `从原点指向该点和指向像的方向互相垂直：$${pn(x)} \\cdot ${pn(-y)} + ${pn(y)} \\cdot ${pn(x)} = 0$，且两点到原点的距离相等。`,
        ),
        [
          t(`This is the clockwise turn, which sends $(x, y)$ to $(y, -x)$.`, `这是顺时针旋转，它把 $(x, y)$ 变成 $(y, -x)$。`),
          t(`This is a rotation of $180^\\circ$, which changes both signs.`, `这是旋转 $180^\\circ$，两个符号都改变。`),
          t(
            `This swaps the coordinates without a sign change, a reflection across $y = x$.`,
            `这里只交换坐标而不变号，是关于 $y = x$ 翻折。`,
          ),
          t(`This is a reflection across the line $y = -x$.`, `这是关于直线 $y = -x$ 翻折。`),
          t(`This is a reflection across the $y$-axis.`, `这是关于 $y$ 轴翻折。`),
        ],
      ),
    );
  }),
  spec("Dilating a Figure", "位似变换", ["dilations-of-figures-in-the-coordinate-plane"], (rng, hard) => {
    const [x, y, k, l, w] = [rng.nonZero(-9, 9), rng.nonZero(-9, 9), rng.int(2, 5), rng.int(2, 12), rng.int(2, 12)];
    if (!hard)
      return ask(
        rng,
        `What is the image of $(${x}, ${y})$ under a dilation centered at the origin with scale factor $${k}$?`,
        `$(${x}, ${y})$ 在以原点为中心、比例因子为 $${k}$ 的位似下的像是什么？`,
        `(${k * x}, ${k * y})`,
        [`(${x + k}, ${y + k})`, `(${k * x}, ${y})`, `(${x}, ${k * y})`, `(${k * k * x}, ${k * k * y})`],
        worked(
          [
            step(
              "Use the scale factor",
              "利用比例因子",
              `A dilation centered at the origin multiplies both coordinates by the scale factor $${k}$.`,
              `以原点为中心的位似把两个坐标都乘以比例因子 $${k}$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$(${k} \\cdot ${pn(x)}, ${k} \\cdot ${pn(y)}) = (${k * x}, ${k * y})$.`,
              `$(${k} \\cdot ${pn(x)}, ${k} \\cdot ${pn(y)}) = (${k * x}, ${k * y})$。`,
            ),
          ],
          t(
            `The image lies on the ray from the origin through $(${x}, ${y})$, $${k}$ times as far out: $${k * x} \\div ${pn(x)} = ${k * y} \\div ${pn(y)} = ${k}$.`,
            `像在从原点经过 $(${x}, ${y})$ 的射线上，距离是原来的 $${k}$ 倍：$${k * x} \\div ${pn(x)} = ${k * y} \\div ${pn(y)} = ${k}$。`,
          ),
          [
            t(`This adds $${k}$ to each coordinate, a translation, not a dilation.`, `这里给每个坐标加 $${k}$，是平移，不是位似。`),
            t(`This scales only $x$; both coordinates are multiplied.`, `这里只放大了 $x$；两个坐标都要乘。`),
            t(`This scales only $y$; both coordinates are multiplied.`, `这里只放大了 $y$；两个坐标都要乘。`),
            t(`This multiplies by $${k}$ twice; the coordinates scale by $${k}$ once.`, `这里乘了两次 $${k}$；坐标只乘一次 $${k}$。`),
          ],
        ),
        pointsFigure([[x, y]]),
      );
    return ask(
      rng,
      `A rectangle measuring $${l}$ by $${w}$ is dilated with scale factor $${k}$. What is the area of the image?`,
      `长 $${l}$、宽 $${w}$ 的长方形经比例因子 $${k}$ 位似。像的面积是多少？`,
      k * k * l * w,
      [k * l * w, 2 * k * (l + w), k * k * (l + w), k * k * l * w + k],
      worked(
        [
          step("Scale each side", "放大每条边", `The image measures $${k * l}$ by $${k * w}$.`, `像的长是 $${k * l}$，宽是 $${k * w}$。`),
          step("Multiply", "相乘", `$${k * l} \\cdot ${k * w} = ${k * k * l * w}$.`, `$${k * l} \\cdot ${k * w} = ${k * k * l * w}$。`),
        ],
        t(
          `Area scales by $${k}^2 = ${k * k}$: the original area is $${l} \\cdot ${w} = ${l * w}$, and $${k * k} \\cdot ${l * w} = ${k * k * l * w}$.`,
          `面积乘以 $${k}^2 = ${k * k}$：原面积是 $${l} \\cdot ${w} = ${l * w}$，而 $${k * k} \\cdot ${l * w} = ${k * k * l * w}$。`,
        ),
        [
          t(
            `This multiplies the area by $${k}$; length and width both grow by $${k}$, so the area grows by $${k * k}$.`,
            `这里把面积乘了 $${k}$；长和宽都乘 $${k}$，所以面积乘 $${k * k}$。`,
          ),
          t(`This is the perimeter of the image, not its area.`, `这是像的周长，不是面积。`),
          t(`This adds the sides instead of multiplying them.`, `这里把边相加了，而不是相乘。`),
          t(`This is $${k}$ more than the area of the image.`, `这比像的面积多 $${k}$。`),
        ],
      ),
      rectFigure(l, w, `${l}`, `${w}`),
    );
  }),
  spec("Finding Lengths Using Parallel Lines", "利用平行线求长度", ["the-triangle-proportionality-theorem"], (rng, hard) => {
    const [p, q, u, v] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 6), rng.int(2, 6)];
    const fig = sketchFigure(
      {
        segs: [
          [160, 30, 40, 210],
          [160, 30, 280, 210],
          [40, 210, 280, 210],
          [100, 120, 220, 120],
        ],
        labels: [
          [160, 22, "A"],
          [86, 120, "D"],
          [234, 120, "E"],
          [30, 222, "B"],
          [290, 222, "C"],
        ],
      },
      t(
        "Triangle $ABC$ with $D$ on $AB$, $E$ on $AC$ and $DE$ parallel to $BC$.",
        "三角形 $ABC$，$D$ 在 $AB$ 上，$E$ 在 $AC$ 上，$DE$ 平行于 $BC$。",
      ),
    );
    if (!hard) {
      const cross = (val: number) =>
        t(
          `With $EC = ${val}$ the cross products $${p * u} \\cdot ${val}$ and $${q * u} \\cdot ${p * v}$ are not equal, so the proportion fails.`,
          `若 $EC = ${val}$，交叉乘积 $${p * u} \\cdot ${val}$ 与 $${q * u} \\cdot ${p * v}$ 不相等，比例不成立。`,
        );
      return ask(
        rng,
        `In the figure, $DE \\parallel BC$, $AD = ${p * u}$, $DB = ${q * u}$ and $AE = ${p * v}$. What is $EC$?`,
        `图中 $DE \\parallel BC$，$AD = ${p * u}$，$DB = ${q * u}$，$AE = ${p * v}$。$EC$ 是多少？`,
        q * v,
        [q * u, p * v + q * u - p * u, p * q, q * v + p],
        worked(
          [
            step(
              "Set up the proportion",
              "列比例式",
              `A line parallel to one side divides the other two sides in the same ratio: $\\frac{AD}{DB} = \\frac{AE}{EC}$, so $\\frac{${p * u}}{${q * u}} = \\frac{${p * v}}{EC}$.`,
              `平行于一边的直线把另两边分成相同的比：$\\frac{AD}{DB} = \\frac{AE}{EC}$，即 $\\frac{${p * u}}{${q * u}} = \\frac{${p * v}}{EC}$。`,
            ),
            step(
              "Solve",
              "求解",
              `$EC = \\frac{${p * v} \\cdot ${q * u}}{${p * u}} = ${q * v}$.`,
              `$EC = \\frac{${p * v} \\cdot ${q * u}}{${p * u}} = ${q * v}$。`,
            ),
          ],
          t(
            `The cross products agree: $${p * u} \\cdot ${q * v} = ${q * u} \\cdot ${p * v} = ${p * q * u * v}$.`,
            `交叉乘积相等：$${p * u} \\cdot ${q * v} = ${q * u} \\cdot ${p * v} = ${p * q * u * v}$。`,
          ),
          [
            t(
              `This is $DB$; $EC$ matches $DB$ in position but has its own length on side $AC$.`,
              `这是 $DB$；$EC$ 与 $DB$ 位置对应，但在 $AC$ 上有自己的长度。`,
            ),
            t(
              `This adds to $AE$ the same amount that $DB$ adds to $AD$; the sides are divided in the same ratio, not by equal amounts.`,
              `这里给 $AE$ 加上了 $DB$ 比 $AD$ 多出的量；两边按相同的比分割，而不是相差相同的量。`,
            ),
            cross(p * q),
            cross(q * v + p),
          ],
        ),
        fig,
      );
    }
    return ask(
      rng,
      `In the figure, $DE \\parallel BC$, $AD = ${p * u}$, $DB = ${q * u}$ and $BC = ${(p + q) * v}$. What is $DE$?`,
      `图中 $DE \\parallel BC$，$AD = ${p * u}$，$DB = ${q * u}$，$BC = ${(p + q) * v}$。$DE$ 是多少？`,
      p * v,
      [q * v, (p + q) * v - p, Q.of((p + q) * v * p, q), p * v + 1],
      worked(
        [
          step(
            "Use similar triangles",
            "利用相似三角形",
            `Since $DE \\parallel BC$, triangle $ADE$ is similar to triangle $ABC$, so $\\frac{DE}{BC} = \\frac{AD}{AB}$.`,
            `因为 $DE \\parallel BC$，三角形 $ADE$ 与三角形 $ABC$ 相似，所以 $\\frac{DE}{BC} = \\frac{AD}{AB}$。`,
          ),
          step("Find AB", "求 AB", `$AB = ${p * u} + ${q * u} = ${(p + q) * u}$.`, `$AB = ${p * u} + ${q * u} = ${(p + q) * u}$。`),
          step(
            "Solve",
            "求解",
            `$DE = ${(p + q) * v} \\cdot \\frac{${p * u}}{${(p + q) * u}} = ${p * v}$.`,
            `$DE = ${(p + q) * v} \\cdot \\frac{${p * u}}{${(p + q) * u}} = ${p * v}$。`,
          ),
        ],
        t(
          `The cross products agree: $${p * v} \\cdot ${(p + q) * u} = ${(p + q) * v} \\cdot ${p * u} = ${p * (p + q) * u * v}$.`,
          `交叉乘积相等：$${p * v} \\cdot ${(p + q) * u} = ${(p + q) * v} \\cdot ${p * u} = ${p * (p + q) * u * v}$。`,
        ),
        [
          t(
            `This uses $\\frac{DB}{AB}$; $DE$ matches $AD$, the part next to $A$.`,
            `这里用了 $\\frac{DB}{AB}$；与 $DE$ 对应的是靠近 $A$ 的 $AD$。`,
          ),
          t(
            `This subtracts $${p}$ from $BC$; similar triangles scale by a ratio, not by a difference.`,
            `这里从 $BC$ 中减去了 $${p}$；相似三角形按比例缩放，而不是相差一个数。`,
          ),
          t(`This uses $\\frac{AD}{DB}$ instead of $\\frac{AD}{AB}$.`, `这里用了 $\\frac{AD}{DB}$，而不是 $\\frac{AD}{AB}$。`),
          t(`This is one more than $${p * v}$.`, `这比 $${p * v}$ 多 $1$。`),
        ],
      ),
      fig,
    );
  }),
  spec(
    "Finding Diagonals and Perimeters With the Pythagorean Theorem",
    "用毕达哥拉斯定理求对角线和周长",
    ["diagonals-of-squares"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(1, 8);
      const [P, R, C] = [p * k, q * k, c * k];
      if (!hard)
        return ask(
          rng,
          `A rectangle measures $${p * k}$ by $${q * k}$. What is the length of its diagonal?`,
          `长方形长宽为 $${p * k}$ 和 $${q * k}$。对角线长是多少？`,
          c * k,
          [(p + q) * k, 2 * (p + q) * k, (c + 1) * k, c * k + 1],
          worked(
            [
              step(
                "Find the right triangle",
                "找直角三角形",
                `The diagonal is the hypotenuse of a right triangle with legs $${P}$ and $${R}$.`,
                `对角线是两直角边为 $${P}$ 和 $${R}$ 的直角三角形的斜边。`,
              ),
              step(
                "Use the Pythagorean theorem",
                "用毕达哥拉斯定理",
                `$\\sqrt{${P}^2 + ${R}^2} = \\sqrt{${P * P} + ${R * R}} = \\sqrt{${C * C}} = ${C}$.`,
                `$\\sqrt{${P}^2 + ${R}^2} = \\sqrt{${P * P} + ${R * R}} = \\sqrt{${C * C}} = ${C}$。`,
              ),
            ],
            t(
              `$${C}$ is longer than each side but shorter than $${P} + ${R} = ${P + R}$, as a hypotenuse must be.`,
              `$${C}$ 比每条边都长，但比 $${P} + ${R} = ${P + R}$ 短，符合斜边的要求。`,
            ),
            [
              t(
                `This adds the sides; the diagonal is a shortcut, shorter than going along both sides.`,
                `这里把两边相加了；对角线是捷径，比沿两边走要短。`,
              ),
              t(`This is the perimeter, not the diagonal.`, `这是周长，不是对角线。`),
              t(
                `With this, $${(c + 1) * k}^2 = ${((c + 1) * k) ** 2}$, not $${P}^2 + ${R}^2 = ${C * C}$.`,
                `这样 $${(c + 1) * k}^2 = ${((c + 1) * k) ** 2}$，不等于 $${P}^2 + ${R}^2 = ${C * C}$。`,
              ),
              t(`This is one more than $\\sqrt{${C * C}} = ${C}$.`, `这比 $\\sqrt{${C * C}} = ${C}$ 多 $1$。`),
            ],
          ),
        );
      return ask(
        rng,
        `A rectangle has a diagonal of length $${c * k}$ and one side of length $${p * k}$. What is its perimeter?`,
        `长方形对角线长 $${c * k}$，一边长 $${p * k}$。周长是多少？`,
        2 * (p + q) * k,
        [(p + q) * k, 2 * (c + p) * k, p * q * k * k, 2 * (p + q) * k + 2],
        worked(
          [
            step(
              "Find the other side",
              "求另一边",
              `The diagonal is the hypotenuse: $\\sqrt{${C}^2 - ${P}^2} = \\sqrt{${C * C} - ${P * P}} = \\sqrt{${R * R}} = ${R}$.`,
              `对角线是斜边：$\\sqrt{${C}^2 - ${P}^2} = \\sqrt{${C * C} - ${P * P}} = \\sqrt{${R * R}} = ${R}$。`,
            ),
            step("Add all four sides", "四边相加", `$2(${P} + ${R}) = ${2 * (P + R)}$.`, `$2(${P} + ${R}) = ${2 * (P + R)}$。`),
          ],
          t(
            `$${P}^2 + ${R}^2 = ${P * P} + ${R * R} = ${C * C} = ${C}^2$.`,
            `$${P}^2 + ${R}^2 = ${P * P} + ${R * R} = ${C * C} = ${C}^2$。`,
          ),
          [
            t(`This is half the perimeter, one length plus one width.`, `这是周长的一半，即一长加一宽。`),
            t(`This uses the diagonal as a side; the other side is $${R}$.`, `这里把对角线当成了边；另一边是 $${R}$。`),
            t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
            t(`This is $2$ more than $2(${P} + ${R})$.`, `这比 $2(${P} + ${R})$ 多 $2$。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Finding Lengths in Figures With the Pythagorean Theorem",
    "在图形中用毕达哥拉斯定理求长度",
    ["solving-problems-with-embedded-right-triangles", "solving-real-world-problems-using-the-pythagorean-theorem"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(1, 8);
      const [P, R, C] = [p * k, q * k, c * k];
      const check = t(
        `$${P}^2 + ${R}^2 = ${P * P} + ${R * R} = ${C * C} = ${C}^2$.`,
        `$${P}^2 + ${R}^2 = ${P * P} + ${R * R} = ${C * C} = ${C}^2$。`,
      );
      if (!hard)
        return ask(
          rng,
          `A straight cable $${c * k}$ feet long runs from a point on a vertical tower to a stake on level ground $${p * k}$ feet from the tower's base. How high up the tower is the cable attached, in feet?`,
          `一根 $${c * k}$ 英尺长的直缆绳从竖直塔架上的一点连到水平地面上的木桩，木桩离塔底 $${p * k}$ 英尺。缆绳固定在塔上多高处（英尺）？`,
          q * k,
          [(c - p) * k, (c + p) * k, c * k, q * k + 1],
          worked(
            [
              step(
                "Find the right triangle",
                "找直角三角形",
                `The tower, the ground and the cable form a right triangle, with the cable as the hypotenuse.`,
                `塔、地面和缆绳组成直角三角形，缆绳是斜边。`,
              ),
              step(
                "Solve for the height",
                "求高度",
                `$\\sqrt{${C}^2 - ${P}^2} = \\sqrt{${C * C} - ${P * P}} = \\sqrt{${R * R}} = ${R}$.`,
                `$\\sqrt{${C}^2 - ${P}^2} = \\sqrt{${C * C} - ${P * P}} = \\sqrt{${R * R}} = ${R}$。`,
              ),
            ],
            check,
            [
              t(
                `This subtracts the lengths; subtract their squares and then take the square root.`,
                `这里把长度相减了；应当把平方相减再开方。`,
              ),
              t(`This adds the lengths; the height is a leg, shorter than the cable.`, `这里把长度相加了；高是直角边，比缆绳短。`),
              t(`This is the cable itself, the hypotenuse.`, `这是缆绳本身，即斜边。`),
              t(`This is one more than the height $${R}$.`, `这比高度 $${R}$ 多 $1$。`),
            ],
          ),
          polyFigure(rightPts(p, q), { s: ["?", `${p * k}`, `${c * k}`], right: 1 }),
        );
      const sq = (v: number) => t(`With this, $${v}^2 = ${v * v}$, not $${C * C}$.`, `这样 $${v}^2 = ${v * v}$，不等于 $${C * C}$。`);
      return ask(
        rng,
        `A hiker walks $${p * k}$ miles north and then $${q * k}$ miles east, and stops. How far is the hiker from the start, in miles, measured in a straight line?`,
        `徒步者向北走 $${p * k}$ 英里，再向东走 $${q * k}$ 英里后停下。他离起点的直线距离是多少英里？`,
        c * k,
        [(p + q) * k, (q - p) * k > 0 ? (q - p) * k : (p - q) * k, c * k + 2, c * k - 1],
        worked(
          [
            step(
              "Find the right angle",
              "找直角",
              `North and east are perpendicular, so the two legs of the walk meet at a right angle and the straight line back is the hypotenuse.`,
              `向北与向东互相垂直，所以两段路成直角，回到起点的直线是斜边。`,
            ),
            step(
              "Use the Pythagorean theorem",
              "用毕达哥拉斯定理",
              `$\\sqrt{${P}^2 + ${R}^2} = \\sqrt{${P * P} + ${R * R}} = \\sqrt{${C * C}} = ${C}$.`,
              `$\\sqrt{${P}^2 + ${R}^2} = \\sqrt{${P * P} + ${R * R}} = \\sqrt{${C * C}} = ${C}$。`,
            ),
          ],
          check,
          [
            t(`This is the distance walked, not the straight-line distance.`, `这是走过的路程，不是直线距离。`),
            t(
              `This subtracts the legs; the straight line is the hypotenuse, longer than either leg.`,
              `这里把两段相减了；直线是斜边，比任一直角边都长。`,
            ),
            sq(C + 2),
            sq(C - 1),
          ],
        ),
        polyFigure(rightPts(q, p), { s: [`${p * k}`, `${q * k}`, "?"], right: 1 }),
      );
    },
  ),
  spec(
    "Finding Altitudes and Areas With the Pythagorean Theorem",
    "用毕达哥拉斯定理求高和面积",
    ["finding-altitudes-using-the-pythagorean-theorem"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(1, 8);
      const [P, R, C] = [p * k, q * k, c * k];
      const halve = step(
        "Halve the base",
        "把底边平分",
        `The altitude meets the base at its midpoint, splitting it into halves of $${2 * P} \\div 2 = ${P}$.`,
        `高与底边交于中点，把底边分成两半，每半 $${2 * P} \\div 2 = ${P}$。`,
      );
      const alt = step(
        "Find the altitude",
        "求高",
        `In the right triangle with hypotenuse $${C}$ and leg $${P}$: $\\sqrt{${C}^2 - ${P}^2} = \\sqrt{${C * C} - ${P * P}} = ${R}$.`,
        `在斜边为 $${C}$、一条直角边为 $${P}$ 的直角三角形中：$\\sqrt{${C}^2 - ${P}^2} = \\sqrt{${C * C} - ${P * P}} = ${R}$。`,
      );
      if (!hard)
        return ask(
          rng,
          `An isosceles triangle has legs of length $${c * k}$ and a base of length $${2 * p * k}$. What is the altitude to the base?`,
          `等腰三角形腰长 $${c * k}$，底边长 $${2 * p * k}$。底边上的高是多少？`,
          q * k,
          [2 * q * k, c * k, (c - p) * k, q * k + 1],
          worked(
            [halve, alt],
            t(
              `$${P}^2 + ${R}^2 = ${P * P} + ${R * R} = ${C * C} = ${C}^2$.`,
              `$${P}^2 + ${R}^2 = ${P * P} + ${R * R} = ${C * C} = ${C}^2$。`,
            ),
            [
              t(`This doubles the altitude; it is a single leg of the right triangle.`, `这里把高加倍了；高只是直角三角形的一条直角边。`),
              t(
                `This is the leg of the isosceles triangle, the hypotenuse of the right triangle, not the altitude.`,
                `这是等腰三角形的腰，即直角三角形的斜边，不是高。`,
              ),
              t(`This subtracts lengths; subtract their squares and take the square root.`, `这里把长度相减了；应当把平方相减再开方。`),
              t(`This is one more than the altitude $${R}$.`, `这比高 $${R}$ 多 $1$。`),
            ],
          ),
        );
      return ask(
        rng,
        `An isosceles triangle has legs of length $${c * k}$ and a base of length $${2 * p * k}$. What is its area?`,
        `等腰三角形腰长 $${c * k}$，底边长 $${2 * p * k}$。面积是多少？`,
        p * q * k * k,
        [2 * p * q * k * k, p * c * k * k, c * q * k * k, p * q * k * k + k],
        worked(
          [
            halve,
            alt,
            step(
              "Find the area",
              "求面积",
              `$\\frac{1}{2} \\cdot ${2 * P} \\cdot ${R} = ${P * R}$.`,
              `$\\frac{1}{2} \\cdot ${2 * P} \\cdot ${R} = ${P * R}$。`,
            ),
          ],
          t(
            `The altitude cuts the triangle into two right triangles of area $\\frac{1}{2} \\cdot ${P} \\cdot ${R}$ each, and together they make $${P} \\cdot ${R} = ${P * R}$.`,
            `高把三角形分成两个直角三角形，每个面积 $\\frac{1}{2} \\cdot ${P} \\cdot ${R}$，合起来是 $${P} \\cdot ${R} = ${P * R}$。`,
          ),
          [
            t(`This leaves out the $\\frac{1}{2}$ of the triangle area formula.`, `这里漏掉了三角形面积公式中的 $\\frac{1}{2}$。`),
            t(`This uses the leg $${C}$ as the height; the height is the altitude $${R}$.`, `这里把腰 $${C}$ 当成了高；高是 $${R}$。`),
            t(
              `This multiplies the leg $${C}$ by the altitude; use the base $${2 * P}$ with the $\\frac{1}{2}$.`,
              `这里把腰 $${C}$ 乘以高；应当用底边 $${2 * P}$ 并乘 $\\frac{1}{2}$。`,
            ),
            t(`This is $${k}$ more than the area.`, `这比面积多 $${k}$。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Checking and Applying Pythagorean Relationships",
    "检验和应用毕达哥拉斯关系",
    ["the-converse-of-the-pythagorean-theorem"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(1, 8);
      const d = rng.int(1, 2);
      const [P, R, C] = [p * k, q * k, c * k];
      if (!hard)
        return words(
          rng,
          t(
            `A triangle has sides of length $${p * k}$, $${q * k}$ and $${c * k}$. Which statement is true?`,
            `三角形三边长为 $${p * k}$、$${q * k}$、$${c * k}$。哪个说法正确？`,
          ),
          t(`The angle opposite the side of length $${c * k}$ is a right angle.`, `长为 $${c * k}$ 的边所对的角是直角。`),
          [
            t(`The angle opposite the side of length $${p * k}$ is a right angle.`, `长为 $${p * k}$ 的边所对的角是直角。`),
            t(`The angle opposite the side of length $${q * k}$ is a right angle.`, `长为 $${q * k}$ 的边所对的角是直角。`),
            t("The triangle has no right angle.", "这个三角形没有直角。"),
          ],
          worked(
            [
              step(
                "Square the sides",
                "各边平方",
                `$${P}^2 = ${P * P}$, $${R}^2 = ${R * R}$ and $${C}^2 = ${C * C}$.`,
                `$${P}^2 = ${P * P}$，$${R}^2 = ${R * R}$，$${C}^2 = ${C * C}$。`,
              ),
              step(
                "Compare",
                "比较",
                `$${P * P} + ${R * R} = ${C * C}$, so by the converse of the Pythagorean theorem the angle opposite $${C}$ is a right angle.`,
                `$${P * P} + ${R * R} = ${C * C}$，由毕达哥拉斯定理的逆定理，$${C}$ 所对的角是直角。`,
              ),
            ],
            t(`A right angle is always opposite the longest side, and $${C}$ is the longest.`, `直角总是对着最长边，而 $${C}$ 最长。`),
            [
              t(`$${P}$ is the shortest side; a right angle lies opposite the longest side.`, `$${P}$ 是最短边；直角对着最长边。`),
              t(`$${R}$ is not the longest side; a right angle lies opposite the longest side.`, `$${R}$ 不是最长边；直角对着最长边。`),
              t(
                `$${P}^2 + ${R}^2 = ${C}^2$ exactly, so the triangle has a right angle.`,
                `$${P}^2 + ${R}^2 = ${C}^2$ 恰好成立，所以三角形有直角。`,
              ),
            ],
          ),
        );
      const sq = (v: number) =>
        v * v > C * C
          ? t(
              `With this, $x^2 = ${v * v}$, more than $${C * C}$, so the angle would be obtuse.`,
              `这样 $x^2 = ${v * v}$，大于 $${C * C}$，这个角会是钝角。`,
            )
          : t(
              `With this, $x^2 = ${v * v}$, less than $${C * C}$, so the angle would be acute.`,
              `这样 $x^2 = ${v * v}$，小于 $${C * C}$，这个角会是锐角。`,
            );
      return ask(
        rng,
        `A triangle has sides $${p * k}$, $${q * k}$ and $x$, with $x$ the longest side. For which value of $x$ is the angle opposite $x$ a right angle?`,
        `三角形三边为 $${p * k}$、$${q * k}$ 和最长边 $x$。$x$ 为何值时，它的对角是直角？`,
        c * k,
        [(p + q) * k, (c + d) * k, (c + d + 1) * k, (q + 1) * k],
        worked(
          [
            step(
              "Write the condition",
              "写出条件",
              `The angle opposite $x$ is right exactly when $x^2 = ${P}^2 + ${R}^2$.`,
              `当且仅当 $x^2 = ${P}^2 + ${R}^2$ 时，$x$ 所对的角是直角。`,
            ),
            step(
              "Solve",
              "求解",
              `$x^2 = ${P * P} + ${R * R} = ${C * C}$, so $x = ${C}$.`,
              `$x^2 = ${P * P} + ${R * R} = ${C * C}$，所以 $x = ${C}$。`,
            ),
          ],
          t(`$${C}$ is longer than $${R}$, so it is indeed the longest side.`, `$${C}$ 比 $${R}$ 长，确实是最长边。`),
          [
            t(
              `This adds the two sides; with $x = ${P} + ${R}$ the triangle would collapse into a segment.`,
              `这里把两边相加了；$x = ${P} + ${R}$ 时三角形会压扁成线段。`,
            ),
            sq((c + d) * k),
            sq((c + d + 1) * k),
            sq((q + 1) * k),
          ],
        ),
      );
    },
  ),
  spec(
    "Finding a Length From an Angle Measure",
    "由角度求长度",
    ["calculating-side-lengths-of-right-triangles-using-trigonometry"],
    (rng, hard) => {
      const [a, h, s] = [rng.pick([25, 35, 40, 55, 65, 70]), rng.int(5, 40), rng.int(2, 9)];
      if (!hard)
        return ask(
          rng,
          `In a right triangle, the hypotenuse has length $${h}$ and one acute angle measures $${a}^\\circ$. Which expression gives the length of the side opposite that angle?`,
          `直角三角形斜边长 $${h}$，一个锐角为 $${a}^\\circ$。哪个式子给出该角对边的长？`,
          `${h}\\sin ${a}^\\circ`,
          [`${h}\\cos ${a}^\\circ`, `${h}\\tan ${a}^\\circ`, `\\frac{${h}}{\\sin ${a}^\\circ}`, `\\frac{\\sin ${a}^\\circ}{${h}}`],
          worked(
            [
              step(
                "Choose the ratio",
                "选择比值",
                `The opposite side and the hypotenuse go with sine: $\\sin ${a}^\\circ = \\frac{\\text{opposite}}{${h}}$.`,
                `对边和斜边对应正弦：$\\sin ${a}^\\circ = \\frac{\\text{对边}}{${h}}$。`,
              ),
              step(
                "Solve",
                "求解",
                `Multiply both sides by $${h}$: the opposite side is $${h}\\sin ${a}^\\circ$.`,
                `两边乘 $${h}$：对边是 $${h}\\sin ${a}^\\circ$。`,
              ),
            ],
            t(
              `Since $\\sin ${a}^\\circ < 1$, the side $${h}\\sin ${a}^\\circ$ is shorter than the hypotenuse $${h}$, as a leg must be.`,
              `因为 $\\sin ${a}^\\circ < 1$，$${h}\\sin ${a}^\\circ$ 比斜边 $${h}$ 短，符合直角边的要求。`,
            ),
            [
              t(`Cosine pairs the hypotenuse with the adjacent side, not the opposite side.`, `余弦对应的是邻边与斜边，不是对边。`),
              t(`Tangent is opposite over adjacent; the hypotenuse is not part of it.`, `正切是对边比邻边；不涉及斜边。`),
              t(
                `This divides by the sine; from $\\sin ${a}^\\circ = \\frac{x}{${h}}$, multiply both sides by $${h}$.`,
                `这里除以了正弦；由 $\\sin ${a}^\\circ = \\frac{x}{${h}}$，应当两边乘 $${h}$。`,
              ),
              t(
                `This divides the sine by $${h}$; the opposite side is $${h}$ times the sine.`,
                `这里用正弦除以 $${h}$；对边是正弦的 $${h}$ 倍。`,
              ),
            ],
          ),
        );
      return ask(
        rng,
        `A $${s * 10}$-foot shadow lies on level ground, and the angle of elevation from the tip of the shadow to the top of a pole is $${a}^\\circ$. Which expression gives the height of the pole in feet?`,
        `水平地面上影子长 $${s * 10}$ 英尺，从影子末端看杆顶的仰角是 $${a}^\\circ$。哪个式子给出杆高（英尺）？`,
        `${s * 10}\\tan ${a}^\\circ`,
        [
          `${s * 10}\\sin ${a}^\\circ`,
          `${s * 10}\\cos ${a}^\\circ`,
          `\\frac{${s * 10}}{\\tan ${a}^\\circ}`,
          `\\frac{\\tan ${a}^\\circ}{${s * 10}}`,
        ],
        worked(
          [
            step(
              "Label the sides",
              "标出各边",
              `The pole is opposite the angle, and the shadow, $${s * 10}$ feet, is adjacent to it.`,
              `杆是该角的对边，影子 $${s * 10}$ 英尺是邻边。`,
            ),
            step(
              "Choose the ratio",
              "选择比值",
              `$\\tan ${a}^\\circ = \\frac{h}{${s * 10}}$, so $h = ${s * 10}\\tan ${a}^\\circ$.`,
              `$\\tan ${a}^\\circ = \\frac{h}{${s * 10}}$，所以 $h = ${s * 10}\\tan ${a}^\\circ$。`,
            ),
          ],
          t(
            `At $45^\\circ$ the pole would be as tall as the shadow is long, since $\\tan 45^\\circ = 1$; a steeper angle gives a taller pole, and $\\tan$ grows with the angle.`,
            `仰角为 $45^\\circ$ 时杆高等于影长，因为 $\\tan 45^\\circ = 1$；角越陡杆越高，而 $\\tan$ 随角增大。`,
          ),
          [
            t(
              `Sine uses the hypotenuse, the line from the tip of the shadow to the top of the pole, and that line is not $${s * 10}$ feet.`,
              `正弦要用斜边，即影子末端到杆顶的连线，而它不是 $${s * 10}$ 英尺。`,
            ),
            t(`Cosine is adjacent over hypotenuse; the height is the opposite side.`, `余弦是邻边比斜边；杆高是对边。`),
            t(`This divides the shadow by the tangent; multiply by it instead.`, `这里用影长除以正切；应当乘以正切。`),
            t(
              `This divides the tangent by the shadow; the height is the shadow times the tangent.`,
              `这里用正切除以影长；杆高是影长乘以正切。`,
            ),
          ],
        ),
      );
    },
  ),
  spec(
    "Writing an Inverse-Trigonometric Expression",
    "写反三角表达式",
    ["calculating-angles-in-right-triangles-using-trigonometry"],
    (rng, hard) => {
      const [a, b] = [rng.int(3, 15), rng.int(16, 30)];
      if (!hard)
        return ask(
          rng,
          `In a right triangle, the side opposite angle $\\theta$ has length $${a}$ and the hypotenuse has length $${b}$. Which expression gives $\\theta$?`,
          `直角三角形中，角 $\\theta$ 的对边长 $${a}$，斜边长 $${b}$。哪个式子给出 $\\theta$？`,
          `\\sin^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
          [
            `\\cos^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
            `\\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
            `\\sin^{-1}\\left(\\frac{${b}}{${a}}\\right)`,
            `\\sin\\left(\\frac{${a}}{${b}}\\right)`,
          ],
          worked(
            [
              step(
                "Choose the ratio",
                "选择比值",
                `Opposite over hypotenuse is the sine: $\\sin\\theta = \\frac{${a}}{${b}}$.`,
                `对边比斜边是正弦：$\\sin\\theta = \\frac{${a}}{${b}}$。`,
              ),
              step(
                "Undo the sine",
                "反求角",
                `$\\theta = \\sin^{-1}\\left(\\frac{${a}}{${b}}\\right)$.`,
                `$\\theta = \\sin^{-1}\\left(\\frac{${a}}{${b}}\\right)$。`,
              ),
            ],
            t(
              `Since $${a} < ${b}$, the ratio is less than $1$, so $\\sin^{-1}$ of it is defined and gives an acute angle.`,
              `因为 $${a} < ${b}$，比值小于 $1$，所以它的 $\\sin^{-1}$ 有定义，并给出一个锐角。`,
            ),
            [
              t(`Cosine is adjacent over hypotenuse, and $${a}$ is the opposite side.`, `余弦是邻边比斜边，而 $${a}$ 是对边。`),
              t(
                `Tangent is opposite over adjacent, and $${b}$ is the hypotenuse, not the adjacent side.`,
                `正切是对边比邻边，而 $${b}$ 是斜边，不是邻边。`,
              ),
              t(
                `This flips the ratio; $\\frac{${b}}{${a}}$ is greater than $1$, and no sine is that large.`,
                `这里把比值颠倒了；$\\frac{${b}}{${a}}$ 大于 $1$，没有正弦值这么大。`,
              ),
              t(
                `This takes the sine of the ratio; to find the angle, undo the sine with $\\sin^{-1}$.`,
                `这里对比值取了正弦；求角应当用 $\\sin^{-1}$ 反求。`,
              ),
            ],
          ),
        );
      return ask(
        rng,
        `A ramp rises $${a}$ feet over a horizontal distance of $${b}$ feet. Which expression gives the angle the ramp makes with the ground?`,
        `斜坡在 $${b}$ 英尺的水平距离上升高 $${a}$ 英尺。哪个式子给出斜坡与地面的夹角？`,
        `\\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
        [
          `\\tan^{-1}\\left(\\frac{${b}}{${a}}\\right)`,
          `\\sin^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
          `\\cos^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
          `\\tan\\left(\\frac{${a}}{${b}}\\right)`,
        ],
        worked(
          [
            step(
              "Label the sides",
              "标出各边",
              `The rise, $${a}$, is opposite the angle at the ground, and the horizontal distance, $${b}$, is adjacent to it.`,
              `升高 $${a}$ 是地面处夹角的对边，水平距离 $${b}$ 是邻边。`,
            ),
            step(
              "Undo the tangent",
              "反求角",
              `$\\tan\\theta = \\frac{${a}}{${b}}$, so $\\theta = \\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)$.`,
              `$\\tan\\theta = \\frac{${a}}{${b}}$，所以 $\\theta = \\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)$。`,
            ),
          ],
          t(
            `Since $${a} < ${b}$, $\\frac{${a}}{${b}} < 1 = \\tan 45^\\circ$, so the ramp is less steep than $45^\\circ$, as a rise shorter than its run should be.`,
            `因为 $${a} < ${b}$，$\\frac{${a}}{${b}} < 1 = \\tan 45^\\circ$，所以斜坡比 $45^\\circ$ 平缓，与升高小于水平距离相符。`,
          ),
          [
            t(
              `This puts the run over the rise, which gives the angle at the top of the ramp.`,
              `这里把水平距离放在了升高上面，得到的是斜坡顶端的角。`,
            ),
            t(
              `Sine needs the length of the ramp itself, the hypotenuse, not the horizontal distance.`,
              `正弦要用斜坡本身的长度，即斜边，而不是水平距离。`,
            ),
            t(
              `Cosine is adjacent over hypotenuse, and neither given length is the hypotenuse.`,
              `余弦是邻边比斜边，而已知的两个长度都不是斜边。`,
            ),
            t(`This takes the tangent of the ratio; undo the tangent with $\\tan^{-1}$.`, `这里对比值取了正切；应当用 $\\tan^{-1}$ 反求。`),
          ],
        ),
      );
    },
  ),
  spec("Finding Areas of Composite Rectilinear Figures", "求组合直线图形的面积", ["composite-shapes"], (rng, hard) => {
    const [c, b, d, e] = [rng.int(3, 8), rng.int(2, 6), rng.int(2, 6), rng.int(3, 8)];
    const a = c + e;
    const fig = roomFig(a, b, c, d);
    if (!hard)
      return ask(
        rng,
        `All corners in the figure are right angles. What is the area of the figure?`,
        `图中所有角都是直角。图形的面积是多少？`,
        a * b + e * d,
        [a * (b + d), a * b, a * b + c * d, 2 * (a + b + d)],
        worked(
          [
            step(
              "Split the figure",
              "分割图形",
              `Cut along the line of the inner side of length $${c}$: an upper $${a}$ by $${b}$ rectangle and a lower rectangle.`,
              `沿长 $${c}$ 的内侧边所在直线切开：上面是 $${a}$ 乘 $${b}$ 的长方形，下面是另一个长方形。`,
            ),
            step(
              "Find the lower rectangle",
              "求下面的长方形",
              `It is $${a} - ${c} = ${e}$ wide and $${d}$ tall.`,
              `它宽 $${a} - ${c} = ${e}$，高 $${d}$。`,
            ),
            step(
              "Add the areas",
              "面积相加",
              `$${a} \\cdot ${b} + ${e} \\cdot ${d} = ${a * b} + ${e * d} = ${a * b + e * d}$.`,
              `$${a} \\cdot ${b} + ${e} \\cdot ${d} = ${a * b} + ${e * d} = ${a * b + e * d}$。`,
            ),
          ],
          t(
            `The surrounding $${a}$ by $${b + d}$ rectangle has area $${a * (b + d)}$, and removing the missing $${c}$ by $${d}$ corner leaves $${a * (b + d)} - ${c * d} = ${a * b + e * d}$.`,
            `外围 $${a}$ 乘 $${b + d}$ 的长方形面积是 $${a * (b + d)}$，去掉缺的 $${c}$ 乘 $${d}$ 的角，剩下 $${a * (b + d)} - ${c * d} = ${a * b + e * d}$。`,
          ),
          [
            t(
              `This is the whole surrounding rectangle; the $${c}$ by $${d}$ corner is cut out of it.`,
              `这是整个外围长方形；$${c}$ 乘 $${d}$ 的角被切掉了。`,
            ),
            t(`This is only the upper rectangle.`, `这只是上面的长方形。`),
            t(
              `This adds the missing corner, $${c}$ by $${d}$, instead of the lower piece, $${e}$ by $${d}$.`,
              `这里加的是缺掉的角（$${c}$ 乘 $${d}$），而不是下面的部分（$${e}$ 乘 $${d}$）。`,
            ),
            t(`This is the perimeter, not the area.`, `这是周长，不是面积。`),
          ],
        ),
        fig,
      );
    return ask(
      rng,
      `All corners in the figure are right angles. What is the perimeter of the figure?`,
      `图中所有角都是直角。图形的周长是多少？`,
      2 * (a + b + d),
      [a + b + c + d, a * b + e * d, 2 * (a + b), 2 * (a + b + d) + c],
      worked(
        [
          step(
            "Find the unlabeled sides",
            "求未标出的边",
            `The bottom is $${a} - ${c} = ${e}$ and the left side is $${b} + ${d} = ${b + d}$.`,
            `底边是 $${a} - ${c} = ${e}$，左边是 $${b} + ${d} = ${b + d}$。`,
          ),
          step(
            "Add all six sides",
            "六条边相加",
            `$${a} + ${b} + ${c} + ${d} + ${e} + ${b + d} = ${2 * (a + b + d)}$.`,
            `$${a} + ${b} + ${c} + ${d} + ${e} + ${b + d} = ${2 * (a + b + d)}$。`,
          ),
        ],
        t(
          `Pushing the inner corner out to make the full $${a}$ by $${b + d}$ rectangle does not change the perimeter: $2(${a} + ${b + d}) = ${2 * (a + b + d)}$.`,
          `把内凹的角推出去补成 $${a}$ 乘 $${b + d}$ 的长方形，周长不变：$2(${a} + ${b + d}) = ${2 * (a + b + d)}$。`,
        ),
        [
          t(`This adds only the four labeled sides; the bottom and the left side count too.`, `这里只加了标出的四条边；底边和左边也要算。`),
          t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
          t(`This is the perimeter of the upper rectangle only.`, `这只是上面长方形的周长。`),
          t(
            `This adds the inner side of $${c}$ a second time; it is already in the sum once.`,
            `这里把长 $${c}$ 的内侧边又加了一次；它已经算过一次了。`,
          ),
        ],
      ),
      fig,
    );
  }),
  spec("Finding Areas of Divided Rectangles", "求被分割长方形的面积", ["areas-of-rectangles"], (rng, hard) => {
    const [a, b, h, k] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 12), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A rectangle of height $${h}$ is divided by a vertical segment into two rectangles with widths $${a}$ and $${b}$. What is the area of the original rectangle?`,
        `高 $${h}$ 的长方形被一条竖直线段分成宽 $${a}$ 和 $${b}$ 的两个长方形。原长方形的面积是多少？`,
        h * (a + b),
        [h * a, h * b, h + a + b, h * a * b],
        worked(
          [
            step("Add the widths", "宽相加", `The total width is $${a} + ${b} = ${a + b}$.`, `总宽是 $${a} + ${b} = ${a + b}$。`),
            step(
              "Multiply by the height",
              "乘以高",
              `$${h} \\cdot ${a + b} = ${h * (a + b)}$.`,
              `$${h} \\cdot ${a + b} = ${h * (a + b)}$。`,
            ),
          ],
          t(
            `The two pieces have areas $${h} \\cdot ${a} = ${h * a}$ and $${h} \\cdot ${b} = ${h * b}$, and $${h * a} + ${h * b} = ${h * (a + b)}$.`,
            `两块的面积是 $${h} \\cdot ${a} = ${h * a}$ 和 $${h} \\cdot ${b} = ${h * b}$，而 $${h * a} + ${h * b} = ${h * (a + b)}$。`,
          ),
          [
            t(`This is only the piece of width $${a}$.`, `这只是宽 $${a}$ 的那一块。`),
            t(`This is only the piece of width $${b}$.`, `这只是宽 $${b}$ 的那一块。`),
            t(`This adds the lengths; area multiplies the height by the width.`, `这里把长度相加了；面积是高乘以宽。`),
            t(`This multiplies the two widths together; add them first.`, `这里把两个宽相乘了；应当先相加。`),
          ],
        ),
      );
    return ask(
      rng,
      `A rectangle is divided by a vertical segment into two rectangles with areas $${a * h}$ and $${b * h}$. If its height is $${h}$ and a third piece of width $${k}$ and the same height is added, what is the new total area?`,
      `长方形被一条竖直线段分成面积为 $${a * h}$ 和 $${b * h}$ 的两个长方形。若高为 $${h}$，再添一块宽 $${k}$、同样高的长方形，新的总面积是多少？`,
      h * (a + b + k),
      [h * (a + b), h * k, (a + b) * k, h * (a + b) * k],
      worked(
        [
          step("Find the original area", "求原面积", `$${a * h} + ${b * h} = ${h * (a + b)}$.`, `$${a * h} + ${b * h} = ${h * (a + b)}$。`),
          step(
            "Find the new piece",
            "求新的一块",
            `It is $${k}$ wide and $${h}$ tall: $${h} \\cdot ${k} = ${h * k}$.`,
            `它宽 $${k}$、高 $${h}$：$${h} \\cdot ${k} = ${h * k}$。`,
          ),
          step("Add", "相加", `$${h * (a + b)} + ${h * k} = ${h * (a + b + k)}$.`, `$${h * (a + b)} + ${h * k} = ${h * (a + b + k)}$。`),
        ],
        t(
          `The widths are $${a * h} \\div ${h} = ${a}$, $${b * h} \\div ${h} = ${b}$ and $${k}$, and $${h} \\cdot ${a + b + k} = ${h * (a + b + k)}$.`,
          `三块的宽是 $${a * h} \\div ${h} = ${a}$、$${b * h} \\div ${h} = ${b}$ 和 $${k}$，而 $${h} \\cdot ${a + b + k} = ${h * (a + b + k)}$。`,
        ),
        [
          t(`This is the area before the new piece is added.`, `这是添上新的一块之前的面积。`),
          t(`This is only the new piece.`, `这只是新的一块。`),
          t(
            `This multiplies the old width by the new width; the new piece's area is $${h} \\cdot ${k}$.`,
            `这里把原来的宽乘以新的宽；新一块的面积是 $${h} \\cdot ${k}$。`,
          ),
          t(`This multiplies the old area by $${k}$ instead of adding the new piece.`, `这里把原面积乘了 $${k}$，而不是加上新的一块。`),
        ],
      ),
    );
  }),
  spec("Using a Given Perimeter", "利用已知周长", ["perimeters-of-shapes", "modeling-with-rectangles"], (rng, hard) => {
    const [w, l, k] = [rng.int(3, 15), rng.int(16, 30), rng.int(2, 4)];
    if (!hard) {
      const one = t(
        `This subtracts one width from the perimeter; the perimeter holds two widths and two lengths.`,
        `这里只从周长中减去了一个宽；周长包含两个宽和两个长。`,
      );
      return ask(
        rng,
        `A rectangle has a perimeter of $${2 * (l + w)}$ and a width of $${w}$. What is its length?`,
        `长方形周长 $${2 * (l + w)}$，宽 $${w}$。长是多少？`,
        l,
        [2 * l + w, 2 * (l + w) - w, l + w, l - w],
        worked(
          [
            step(
              "Halve the perimeter",
              "周长取一半",
              `The length and the width together make half the perimeter: $${2 * (l + w)} \\div 2 = ${l + w}$.`,
              `长与宽之和是周长的一半：$${2 * (l + w)} \\div 2 = ${l + w}$。`,
            ),
            step("Subtract the width", "减去宽", `$${l + w} - ${w} = ${l}$.`, `$${l + w} - ${w} = ${l}$。`),
          ],
          t(`$2(${l} + ${w}) = ${2 * (l + w)}$.`, `$2(${l} + ${w}) = ${2 * (l + w)}$。`),
          [
            one,
            one,
            t(`This is half the perimeter, the length and the width together.`, `这是周长的一半，即长与宽之和。`),
            t(`This subtracts the width twice from half the perimeter.`, `这里从周长的一半中减了两次宽。`),
          ],
        ),
      );
    }
    return ask(
      rng,
      `A rectangle's length is $${k}$ times its width, and its perimeter is $${2 * (k + 1) * w}$. What is its area?`,
      `长方形的长是宽的 $${k}$ 倍，周长 $${2 * (k + 1) * w}$。面积是多少？`,
      k * w * w,
      [(k + 1) * w * w, 2 * k * w, w * w, k * k * w * w],
      worked(
        [
          step(
            "Write the perimeter",
            "写出周长",
            `With width $w$ and length $${k}w$: $2(${k}w + w) = ${2 * (k + 1) * w}$.`,
            `设宽为 $w$，长为 $${k}w$：$2(${k}w + w) = ${2 * (k + 1) * w}$。`,
          ),
          step(
            "Solve",
            "求解",
            `$${2 * (k + 1)}w = ${2 * (k + 1) * w}$, so $w = ${w}$ and the length is $${k * w}$.`,
            `$${2 * (k + 1)}w = ${2 * (k + 1) * w}$，所以 $w = ${w}$，长是 $${k * w}$。`,
          ),
          step("Find the area", "求面积", `$${k * w} \\cdot ${w} = ${k * w * w}$.`, `$${k * w} \\cdot ${w} = ${k * w * w}$。`),
        ],
        t(
          `$2(${k * w} + ${w}) = ${2 * (k + 1) * w}$, and $${k * w}$ is $${k}$ times $${w}$.`,
          `$2(${k * w} + ${w}) = ${2 * (k + 1) * w}$，且 $${k * w}$ 是 $${w}$ 的 $${k}$ 倍。`,
        ),
        [
          t(
            `This multiplies the width by the length plus the width; the area is length times width.`,
            `这里用宽乘以长与宽之和；面积是长乘以宽。`,
          ),
          t(`This doubles the length instead of multiplying the length by the width.`, `这里把长加倍了，而不是用长乘以宽。`),
          t(
            `This is the area of a square with side $${w}$; the length is $${k * w}$.`,
            `这是边长为 $${w}$ 的正方形面积；长是 $${k * w}$。`,
          ),
          t(`This squares the length; the width is $${w}$, not $${k * w}$.`, `这里把长平方了；宽是 $${w}$，不是 $${k * w}$。`),
        ],
      ),
    );
  }),
  spec("Finding Areas of Quadrilaterals", "求四边形的面积", ["area-of-trapezoids"], (rng, hard) => {
    const [b1, h, d] = [rng.int(3, 15), rng.int(2, 12), rng.int(1, 6) * 2];
    const b2 = b1 + d;
    if (!hard)
      return ask(
        rng,
        `A parallelogram has a base of $${b1}$ and a height of $${h}$. What is its area?`,
        `平行四边形底 $${b1}$，高 $${h}$。面积是多少？`,
        b1 * h,
        [Q.of(b1 * h, 2), 2 * (b1 + h), b1 + h, b1 * h + h],
        worked(
          [
            step(
              "Use base times height",
              "利用底乘高",
              `A parallelogram can be cut and rearranged into a rectangle with the same base and height, so its area is base times height.`,
              `平行四边形可以剪拼成底和高都相同的长方形，所以面积是底乘高。`,
            ),
            step("Multiply", "相乘", `$${b1} \\cdot ${h} = ${b1 * h}$.`, `$${b1} \\cdot ${h} = ${b1 * h}$。`),
          ],
          t(
            `A diagonal cuts it into two triangles of area $\\frac{1}{2} \\cdot ${b1} \\cdot ${h}$ each, and together they make $${b1 * h}$.`,
            `一条对角线把它分成两个三角形，每个面积 $\\frac{1}{2} \\cdot ${b1} \\cdot ${h}$，合起来是 $${b1 * h}$。`,
          ),
          [
            t(
              `This halves the product, which is the area of one triangle; the parallelogram is two such triangles.`,
              `这里把乘积减半了，那是一个三角形的面积；平行四边形是两个这样的三角形。`,
            ),
            t(`This doubles the sum of base and height; area multiplies base by height.`, `这里把底与高之和加倍了；面积是底乘以高。`),
            t(`This adds base and height; multiply them instead.`, `这里把底和高相加了；应当相乘。`),
            t(`This is $${h}$ more than base times height.`, `这比底乘高多 $${h}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `A trapezoid has bases of $${b1}$ and $${b2}$ and a height of $${h}$. What is its area?`,
      `梯形两底为 $${b1}$ 和 $${b2}$，高 $${h}$。面积是多少？`,
      ((b1 + b2) * h) / 2,
      [(b1 + b2) * h, b1 * b2 * h, b1 * h, ((b1 + b2) * h) / 2 + h],
      worked(
        [
          step(
            "Average the bases",
            "求两底的平均数",
            `$\\frac{${b1} + ${b2}}{2} = \\frac{${b1 + b2}}{2} = ${(b1 + b2) / 2}$.`,
            `$\\frac{${b1} + ${b2}}{2} = \\frac{${b1 + b2}}{2} = ${(b1 + b2) / 2}$。`,
          ),
          step(
            "Multiply by the height",
            "乘以高",
            `$${(b1 + b2) / 2} \\cdot ${h} = ${((b1 + b2) * h) / 2}$.`,
            `$${(b1 + b2) / 2} \\cdot ${h} = ${((b1 + b2) * h) / 2}$。`,
          ),
        ],
        t(
          `Two copies of the trapezoid, one turned over, make a parallelogram with base $${b1 + b2}$ and height $${h}$, of area $${(b1 + b2) * h}$; the trapezoid is half of it, $${((b1 + b2) * h) / 2}$.`,
          `两个这样的梯形（一个倒放）拼成底 $${b1 + b2}$、高 $${h}$ 的平行四边形，面积 $${(b1 + b2) * h}$；梯形是它的一半，$${((b1 + b2) * h) / 2}$。`,
        ),
        [
          t(`This leaves out the $\\frac{1}{2}$; it is the area of two trapezoids.`, `这里漏掉了 $\\frac{1}{2}$；这是两个梯形的面积。`),
          t(`This multiplies the bases; add them and halve the sum.`, `这里把两底相乘了；应当相加后取一半。`),
          t(`This uses only the shorter base, as if the shape were a parallelogram.`, `这里只用了较短的底，好像它是平行四边形。`),
          t(`This is $${h}$ more than the area.`, `这比面积多 $${h}$。`),
        ],
      ),
    );
  }),
  spec("Finding Areas of Triangles", "求三角形的面积", ["areas-of-triangles"], (rng, hard) => {
    const [b, h, k] = [rng.int(1, 12) * 2, rng.int(3, 15), rng.int(2, 4)];
    const A = (b * h) / 2;
    if (!hard)
      return ask(
        rng,
        `A triangle has a base of $${b}$ and a height of $${h}$. What is its area?`,
        `三角形底 $${b}$，高 $${h}$。面积是多少？`,
        (b * h) / 2,
        [b * h, b + h, 2 * b * h, (b * h) / 2 + 1],
        worked(
          [
            step(
              "Use the formula",
              "利用公式",
              `A triangle is half of a parallelogram with the same base and height: $A = \\frac{1}{2}bh$.`,
              `三角形是同底等高的平行四边形的一半：$A = \\frac{1}{2}bh$。`,
            ),
            step("Multiply", "相乘", `$\\frac{1}{2} \\cdot ${b} \\cdot ${h} = ${A}$.`, `$\\frac{1}{2} \\cdot ${b} \\cdot ${h} = ${A}$。`),
          ],
          t(
            `Half the base times the height gives the same: $${b / 2} \\cdot ${h} = ${A}$.`,
            `底的一半乘高也一样：$${b / 2} \\cdot ${h} = ${A}$。`,
          ),
          [
            t(
              `This leaves out the $\\frac{1}{2}$; it is the area of a parallelogram.`,
              `这里漏掉了 $\\frac{1}{2}$；这是平行四边形的面积。`,
            ),
            t(`This adds base and height; the area multiplies them.`, `这里把底和高相加了；面积是相乘。`),
            t(`This doubles the product instead of halving it.`, `这里把乘积加倍了，而不是减半。`),
            t(
              `This is one more than $\\frac{1}{2} \\cdot ${b} \\cdot ${h} = ${A}$.`,
              `这比 $\\frac{1}{2} \\cdot ${b} \\cdot ${h} = ${A}$ 多 $1$。`,
            ),
          ],
        ),
        heightFigure(`${b}`, `${h}`),
      );
    return ask(
      rng,
      `A triangle has an area of $${(b * h) / 2}$ and a base of $${b}$. If the height is multiplied by $${k}$ and the base stays the same, what is the new area?`,
      `三角形面积 $${(b * h) / 2}$，底 $${b}$。若高乘 $${k}$，底不变，新面积是多少？`,
      (k * b * h) / 2,
      [(k * k * b * h) / 2, (b * h) / 2 + k, k * b * h, h * k],
      worked(
        [
          step(
            "Relate area to height",
            "面积与高的关系",
            `With the base fixed, the area $\\frac{1}{2}bh$ is proportional to the height.`,
            `底不变时，面积 $\\frac{1}{2}bh$ 与高成正比。`,
          ),
          step("Multiply", "相乘", `$${k} \\cdot ${A} = ${k * A}$.`, `$${k} \\cdot ${A} = ${k * A}$。`),
        ],
        t(
          `The original height is $2 \\cdot ${A} \\div ${b} = ${h}$; the new height $${k * h}$ gives $\\frac{1}{2} \\cdot ${b} \\cdot ${k * h} = ${k * A}$.`,
          `原来的高是 $2 \\cdot ${A} \\div ${b} = ${h}$；新的高 $${k * h}$ 给出 $\\frac{1}{2} \\cdot ${b} \\cdot ${k * h} = ${k * A}$。`,
        ),
        [
          t(
            `This multiplies by $${k}^2$, as if the base grew too; only the height changes.`,
            `这里乘了 $${k}^2$，好像底也变大了；只有高改变。`,
          ),
          t(`This adds $${k}$ to the area instead of multiplying it by $${k}$.`, `这里给面积加了 $${k}$，而不是乘以 $${k}$。`),
          t(`This leaves out the $\\frac{1}{2}$ when finding the new area.`, `求新面积时漏掉了 $\\frac{1}{2}$。`),
          t(`This is the new height, not the new area.`, `这是新的高，不是新的面积。`),
        ],
      ),
    );
  }),
  spec("Finding Shaded Areas With Circles", "求含圆的阴影面积", ["composite-shapes-with-circles"], (rng, hard) => {
    const [r, k, d] = [rng.int(2, 30), rng.int(1, 6), rng.int(1, 9)];
    if (!hard)
      return ask(
        rng,
        `A circle of radius $${r}$ is inscribed in a square. What is the area of the region inside the square and outside the circle?`,
        `半径 $${r}$ 的圆内切于正方形。正方形内、圆外区域的面积是多少？`,
        `${4 * r * r} - ${r * r}\\pi`,
        [`${r * r} - ${r * r}\\pi`, `${2 * r * r} - ${r * r}\\pi`, `${4 * r * r} - ${2 * r}\\pi`, `${4 * r * r}\\pi - ${r * r}`],
        worked(
          [
            step(
              "Find the side of the square",
              "求正方形的边长",
              `The circle touches all four sides, so the side of the square is the diameter, $2 \\cdot ${r} = ${2 * r}$.`,
              `圆与四边都相切，所以正方形的边长等于直径 $2 \\cdot ${r} = ${2 * r}$。`,
            ),
            step(
              "Find both areas",
              "求两个面积",
              `The square has area $${2 * r}^2 = ${4 * r * r}$, and the circle has area $\\pi \\cdot ${r}^2 = ${r * r}\\pi$.`,
              `正方形面积 $${2 * r}^2 = ${4 * r * r}$，圆面积 $\\pi \\cdot ${r}^2 = ${r * r}\\pi$。`,
            ),
            step("Subtract", "相减", `$${4 * r * r} - ${r * r}\\pi$.`, `$${4 * r * r} - ${r * r}\\pi$。`),
          ],
          t(
            `The result is $${r * r}(4 - \\pi)$, and since $\\pi \\approx 3.14$, it is a little less than a quarter of the square, as the four corners suggest.`,
            `结果是 $${r * r}(4 - \\pi)$；因为 $\\pi \\approx 3.14$，它略小于正方形的四分之一，与四个角的大小相符。`,
          ),
          [
            t(
              `This uses $${r}^2$ for the square; its side is the diameter $${2 * r}$, so its area is $${4 * r * r}$.`,
              `这里把正方形面积算成 $${r}^2$；它的边长是直径 $${2 * r}$，面积是 $${4 * r * r}$。`,
            ),
            t(
              `This uses $2 \\cdot ${r}^2$ for the square; its area is $${2 * r}^2 = ${4 * r * r}$.`,
              `这里把正方形面积算成 $2 \\cdot ${r}^2$；它的面积是 $${2 * r}^2 = ${4 * r * r}$。`,
            ),
            t(
              `This subtracts the circumference $2\\pi r$ instead of the area $\\pi r^2$.`,
              `这里减去的是周长 $2\\pi r$，而不是面积 $\\pi r^2$。`,
            ),
            t(`This puts $\\pi$ on the square's area instead of the circle's.`, `这里把 $\\pi$ 放在了正方形的面积上，而不是圆的面积上。`),
          ],
        ),
        squareCircleFigure({ radius: `${r}`, shade: true }),
      );
    const R = r + k + d;
    return ask(
      rng,
      `Two concentric circles have radii $${r}$ and $${r + k + d}$. What is the area of the ring between them?`,
      `两个同心圆半径为 $${r}$ 和 $${r + k + d}$。两圆之间圆环的面积是多少？`,
      `${(r + k + d) ** 2 - r * r}\\pi`,
      [`${(k + d) ** 2}\\pi`, `${2 * (k + d)}\\pi`, `${(r + k + d) ** 2 + r * r}\\pi`, `${(r + k + d) ** 2}\\pi`],
      worked(
        [
          step(
            "Find both areas",
            "求两个面积",
            `The outer circle has area $\\pi \\cdot ${R}^2 = ${R * R}\\pi$, and the inner one $\\pi \\cdot ${r}^2 = ${r * r}\\pi$.`,
            `外圆面积 $\\pi \\cdot ${R}^2 = ${R * R}\\pi$，内圆面积 $\\pi \\cdot ${r}^2 = ${r * r}\\pi$。`,
          ),
          step(
            "Subtract",
            "相减",
            `$${R * R}\\pi - ${r * r}\\pi = ${R * R - r * r}\\pi$.`,
            `$${R * R}\\pi - ${r * r}\\pi = ${R * R - r * r}\\pi$。`,
          ),
        ],
        t(
          `$${R}^2 - ${r}^2 = (${R} - ${r})(${R} + ${r}) = ${k + d} \\cdot ${R + r} = ${R * R - r * r}$.`,
          `$${R}^2 - ${r}^2 = (${R} - ${r})(${R} + ${r}) = ${k + d} \\cdot ${R + r} = ${R * R - r * r}$。`,
        ),
        [
          t(
            `This squares the width of the ring; subtract the squares of the radii instead.`,
            `这里把圆环的宽平方了；应当把两个半径的平方相减。`,
          ),
          t(
            `This is $2\\pi$ times the width of the ring; the area needs the squares of the radii.`,
            `这是 $2\\pi$ 乘以圆环的宽；面积要用半径的平方。`,
          ),
          t(`This adds the inner circle instead of removing it.`, `这里加上了内圆，而不是去掉它。`),
          t(`This is the whole outer circle; the inner circle is not part of the ring.`, `这是整个外圆；内圆不属于圆环。`),
        ],
      ),
      ringFigure(r, r + k + d),
    );
  }),
  spec("Comparing Areas of Figures", "比较图形的面积", ["calculating-perimeters-and-areas-of-scaled-shapes"], (rng, hard) => {
    const [a, k, b, h] = [rng.int(2, 15), rng.int(2, 6), rng.int(1, 8) * 2, rng.int(2, 15)];
    if (!hard)
      return ask(
        rng,
        `One square has side $${a}$ and another has side $${k * a}$. The area of the larger is how many times the area of the smaller?`,
        `一个正方形边长 $${a}$，另一个边长 $${k * a}$。大正方形面积是小正方形面积的多少倍？`,
        k * k,
        [k, 2 * k, 4 * k, k * k * a],
        worked(
          [
            step(
              "Find both areas",
              "求两个面积",
              `The squares have areas $${a}^2 = ${a * a}$ and $${k * a}^2 = ${k * a * k * a}$.`,
              `两个正方形的面积是 $${a}^2 = ${a * a}$ 和 $${k * a}^2 = ${k * a * k * a}$。`,
            ),
            step("Divide", "相除", `$${k * a * k * a} \\div ${a * a} = ${k * k}$.`, `$${k * a * k * a} \\div ${a * a} = ${k * k}$。`),
          ],
          t(
            `Each side is $${k}$ times as long, so the larger square holds $${k}$ rows of $${k}$ copies of the smaller one: $${k} \\cdot ${k} = ${k * k}$.`,
            `每边是原来的 $${k}$ 倍，所以大正方形能放 $${k}$ 行、每行 $${k}$ 个小正方形：$${k} \\cdot ${k} = ${k * k}$。`,
          ),
          [
            t(`This is the ratio of the sides; areas compare as the square of that ratio.`, `这是边长之比；面积之比是它的平方。`),
            t(`This doubles the side ratio; square it instead.`, `这里把边长之比加倍了；应当平方。`),
            t(`This multiplies the side ratio by $4$; the area ratio is $${k}^2$.`, `这里把边长之比乘了 $4$；面积之比是 $${k}^2$。`),
            t(
              `This multiplies by the side $${a}$ as well; the ratio of the areas does not depend on the size of the squares.`,
              `这里还乘了边长 $${a}$；面积之比与正方形的大小无关。`,
            ),
          ],
        ),
        twoSquaresFigure(`${a}`, `${k * a}`, k),
      );
    return ask(
      rng,
      `A triangle has base $${b}$ and height $${h}$, and a rectangle with the same base and height is drawn next to it. By how much does the rectangle's area exceed the triangle's?`,
      `三角形底 $${b}$，高 $${h}$，旁边画一个底和高都相同的长方形。长方形面积比三角形大多少？`,
      (b * h) / 2,
      [b * h, 2 * b * h, b + h, (b * h) / 2 + b],
      worked(
        [
          step(
            "Find both areas",
            "求两个面积",
            `The rectangle has area $${b} \\cdot ${h} = ${b * h}$, and the triangle $\\frac{1}{2} \\cdot ${b} \\cdot ${h} = ${(b * h) / 2}$.`,
            `长方形面积 $${b} \\cdot ${h} = ${b * h}$，三角形面积 $\\frac{1}{2} \\cdot ${b} \\cdot ${h} = ${(b * h) / 2}$。`,
          ),
          step("Subtract", "相减", `$${b * h} - ${(b * h) / 2} = ${(b * h) / 2}$.`, `$${b * h} - ${(b * h) / 2} = ${(b * h) / 2}$。`),
        ],
        t(
          `The rectangle is exactly two copies of the triangle, so it exceeds the triangle by one triangle, $${(b * h) / 2}$.`,
          `长方形正好是两个这样的三角形，所以比三角形多出一个三角形，即 $${(b * h) / 2}$。`,
        ),
        [
          t(
            `This is the rectangle's whole area; the triangle's area still has to come off.`,
            `这是长方形的全部面积；还要减去三角形的面积。`,
          ),
          t(`This doubles the rectangle's area; subtract the triangle instead.`, `这里把长方形面积加倍了；应当减去三角形。`),
          t(`This adds the base and the height; areas multiply them.`, `这里把底和高相加了；面积是相乘。`),
          t(`This is $${b}$ more than the difference.`, `这比差多 $${b}$。`),
        ],
      ),
      triangleInRectFigure(`${b}`, `${h}`),
    );
  }),
  spec("Finding Areas of Nested Regions", "求嵌套区域的面积", ["finding-areas-between-shapes"], (rng, hard) => {
    const [l, w, m, s] = [rng.int(12, 30), rng.int(10, 20), rng.int(1, 4), rng.int(2, 7)];
    if (!hard)
      return ask(
        rng,
        `A rectangular yard measures $${l}$ by $${w}$ feet and contains a square shed with side $${s}$ feet. What is the area of the yard outside the shed, in square feet?`,
        `长方形院子长 $${l}$ 英尺、宽 $${w}$ 英尺，内有边长 $${s}$ 英尺的正方形小屋。小屋外的院子面积是多少平方英尺？`,
        l * w - s * s,
        [l * w, l * w - 4 * s, l * w + s * s, (l - s) * (w - s) - 1],
        worked(
          [
            step(
              "Find both areas",
              "求两个面积",
              `The yard has area $${l} \\cdot ${w} = ${l * w}$, and the shed $${s}^2 = ${s * s}$.`,
              `院子面积 $${l} \\cdot ${w} = ${l * w}$，小屋面积 $${s}^2 = ${s * s}$。`,
            ),
            step("Subtract", "相减", `$${l * w} - ${s * s} = ${l * w - s * s}$.`, `$${l * w} - ${s * s} = ${l * w - s * s}$。`),
          ],
          t(`$${l * w - s * s} + ${s * s} = ${l * w}$, the whole yard.`, `$${l * w - s * s} + ${s * s} = ${l * w}$，正是整个院子。`),
          [
            t(`This is the whole yard; the shed covers part of it.`, `这是整个院子；小屋占了一部分。`),
            t(
              `This subtracts the shed's perimeter, $4 \\cdot ${s}$, instead of its area.`,
              `这里减去的是小屋的周长 $4 \\cdot ${s}$，而不是面积。`,
            ),
            t(`This adds the shed's area instead of subtracting it.`, `这里加上了小屋的面积，而不是减去。`),
            t(
              `This does not come from removing the shed's $${s * s}$ square feet from the yard's $${l * w}$.`,
              `这不是从院子的 $${l * w}$ 平方英尺中去掉小屋的 $${s * s}$ 平方英尺得到的。`,
            ),
          ],
        ),
      );
    const [L, W] = [l + 2 * m, w + 2 * m];
    const F = L * W - l * w;
    return ask(
      rng,
      `A picture measuring $${l}$ by $${w}$ inches has a frame of uniform width $${m}$ inches around it. What is the area of the frame alone, in square inches?`,
      `长 $${l}$ 英寸、宽 $${w}$ 英寸的画四周有宽度均为 $${m}$ 英寸的画框。画框本身的面积是多少平方英寸？`,
      (l + 2 * m) * (w + 2 * m) - l * w,
      [(l + m) * (w + m) - l * w, (l + 2 * m) * (w + 2 * m), 2 * m * (l + w), (l + 2 * m) * (w + 2 * m) - l * w + m],
      worked(
        [
          step(
            "Find the outer rectangle",
            "求外面的长方形",
            `The frame adds $${m}$ on each side, so the outside measures $${l} + 2 \\cdot ${m} = ${L}$ by $${w} + 2 \\cdot ${m} = ${W}$.`,
            `画框每边加宽 $${m}$，所以外面长 $${l} + 2 \\cdot ${m} = ${L}$，宽 $${w} + 2 \\cdot ${m} = ${W}$。`,
          ),
          step(
            "Find both areas",
            "求两个面积",
            `The outside has area $${L} \\cdot ${W} = ${L * W}$, and the picture $${l} \\cdot ${w} = ${l * w}$.`,
            `外面面积 $${L} \\cdot ${W} = ${L * W}$，画的面积 $${l} \\cdot ${w} = ${l * w}$。`,
          ),
          step("Subtract", "相减", `$${L * W} - ${l * w} = ${F}$.`, `$${L * W} - ${l * w} = ${F}$。`),
        ],
        t(
          `The frame is two strips of $${L}$ by $${m}$ and two of $${w}$ by $${m}$: $2 \\cdot ${L * m} + 2 \\cdot ${w * m} = ${F}$.`,
          `画框由两条 $${L}$ 乘 $${m}$ 和两条 $${w}$ 乘 $${m}$ 的长条组成：$2 \\cdot ${L * m} + 2 \\cdot ${w * m} = ${F}$。`,
        ),
        [
          t(
            `This adds $${m}$ to each dimension only once; the frame is on both sides, so add $2 \\cdot ${m}$.`,
            `这里每个方向只加了一次 $${m}$；画框在两侧都有，应加 $2 \\cdot ${m}$。`,
          ),
          t(`This is the area of the picture and the frame together.`, `这是画和画框合起来的面积。`),
          t(`This leaves out the four corner squares of the frame.`, `这里漏掉了画框四个角上的小正方形。`),
          t(`This is $${m}$ more than the frame's area.`, `这比画框的面积多 $${m}$。`),
        ],
      ),
    );
  }),
  spec("Finding a Length From Area", "由面积求长度", ["finding-side-lengths-of-squares-and-cubes-from-area-or-volume"], (rng, hard) => {
    const [s, l, b] = [rng.int(3, 30), rng.int(3, 20), rng.int(2, 15)];
    if (!hard)
      return ask(
        rng,
        `A square has an area of $${s * s}$. What is its side length?`,
        `正方形面积 $${s * s}$。边长是多少？`,
        s,
        [2 * s, 4 * s, Q.of(s * s, 2), s * s],
        worked(
          [
            step(
              "Undo the square",
              "开平方",
              `A square's area is its side times itself, so the side is the square root of the area.`,
              `正方形的面积是边长乘边长，所以边长是面积的平方根。`,
            ),
            step("Take the root", "求平方根", `$\\sqrt{${s * s}} = ${s}$.`, `$\\sqrt{${s * s}} = ${s}$。`),
          ],
          t(`$${s} \\cdot ${s} = ${s * s}$.`, `$${s} \\cdot ${s} = ${s * s}$。`),
          [
            t(`With side $${2 * s}$ the area would be $${4 * s * s}$.`, `边长为 $${2 * s}$ 时面积是 $${4 * s * s}$。`),
            t(`This is the perimeter of the square, not its side.`, `这是正方形的周长，不是边长。`),
            t(`This halves the area; the side is the square root of the area.`, `这里把面积减半了；边长是面积的平方根。`),
            t(`This is the area itself.`, `这就是面积本身。`),
          ],
        ),
      );
    const area = (v: number) =>
      t(
        `With height $${v}$ the area would be $\\frac{1}{2} \\cdot ${2 * b} \\cdot ${v} = ${b * v}$, not $${l * b}$.`,
        `高为 $${v}$ 时面积是 $\\frac{1}{2} \\cdot ${2 * b} \\cdot ${v} = ${b * v}$，不是 $${l * b}$。`,
      );
    return ask(
      rng,
      `A triangle has an area of $${l * b}$ and a base of $${2 * b}$. What is its height?`,
      `三角形面积 $${l * b}$，底 $${2 * b}$。高是多少？`,
      l,
      [2 * l, Q.of(l, 2), l + b, l * b],
      worked(
        [
          step(
            "Write the formula",
            "列出公式",
            `$\\frac{1}{2} \\cdot ${2 * b} \\cdot h = ${l * b}$, that is $${b}h = ${l * b}$.`,
            `$\\frac{1}{2} \\cdot ${2 * b} \\cdot h = ${l * b}$，即 $${b}h = ${l * b}$。`,
          ),
          step("Solve", "求解", `$h = ${l * b} \\div ${b} = ${l}$.`, `$h = ${l * b} \\div ${b} = ${l}$。`),
        ],
        t(`$\\frac{1}{2} \\cdot ${2 * b} \\cdot ${l} = ${l * b}$.`, `$\\frac{1}{2} \\cdot ${2 * b} \\cdot ${l} = ${l * b}$。`),
        [
          area(2 * l),
          t(
            `This divides the area by the whole base and then halves again; from $${b}h = ${l * b}$, $h = ${l}$.`,
            `这里用面积除以整条底后又减半；由 $${b}h = ${l * b}$ 得 $h = ${l}$。`,
          ),
          area(l + b),
          t(`This is the area, not the height.`, `这是面积，不是高。`),
        ],
      ),
    );
  }),
  spec("Finding the Circumference of a Circle", "求圆的周长", ["the-circumference-of-a-circle"], (rng, hard) => {
    const [r, k] = [rng.int(2, 30), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the circumference of a circle with diameter $${2 * r}$?`,
        `直径 $${2 * r}$ 的圆，周长是多少？`,
        `${2 * r}\\pi`,
        [`${r}\\pi`, `${4 * r}\\pi`, `${r * r}\\pi`, `${4 * r * r}\\pi`],
        worked(
          [
            step(
              "Use the formula",
              "利用公式",
              `The circumference is $\\pi$ times the diameter: $C = \\pi d$.`,
              `周长是 $\\pi$ 乘以直径：$C = \\pi d$。`,
            ),
            step("Multiply", "相乘", `$\\pi \\cdot ${2 * r} = ${2 * r}\\pi$.`, `$\\pi \\cdot ${2 * r} = ${2 * r}\\pi$。`),
          ],
          t(
            `The radius is $${r}$, and $2\\pi r = 2 \\cdot ${r} \\cdot \\pi = ${2 * r}\\pi$ as well.`,
            `半径是 $${r}$，而 $2\\pi r = 2 \\cdot ${r} \\cdot \\pi = ${2 * r}\\pi$，结果相同。`,
          ),
          [
            t(`This uses the radius in $\\pi d$; the diameter is $${2 * r}$.`, `这里在 $\\pi d$ 中用了半径；直径是 $${2 * r}$。`),
            t(`This doubles the diameter; $C = \\pi d$ uses the diameter once.`, `这里把直径加倍了；$C = \\pi d$ 只用一次直径。`),
            t(`This is the area $\\pi r^2$, not the circumference.`, `这是面积 $\\pi r^2$，不是周长。`),
            t(
              `This squares the diameter, which gives $4$ times the area, not the circumference.`,
              `这里把直径平方了，得到的是面积的 $4$ 倍，不是周长。`,
            ),
          ],
        ),
        diameterFigure(`${2 * r}`),
      );
    return ask(
      rng,
      `A circle has an area of $${r * r}\\pi$. A second circle's radius is $${k}$ times as long. What is the circumference of the second circle?`,
      `一个圆面积 $${r * r}\\pi$。第二个圆的半径是它的 $${k}$ 倍。第二个圆的周长是多少？`,
      `${2 * k * r}\\pi`,
      [`${k * r}\\pi`, `${2 * r}\\pi`, `${k * k * r * r}\\pi`, `${2 * k * k * r}\\pi`, `${2 * k * r + 2}\\pi`],
      worked(
        [
          step(
            "Find the first radius",
            "求第一个半径",
            `$\\pi r^2 = ${r * r}\\pi$ gives $r^2 = ${r * r}$, so $r = ${r}$.`,
            `由 $\\pi r^2 = ${r * r}\\pi$ 得 $r^2 = ${r * r}$，所以 $r = ${r}$。`,
          ),
          step("Find the second radius", "求第二个半径", `$${k} \\cdot ${r} = ${k * r}$.`, `$${k} \\cdot ${r} = ${k * r}$。`),
          step(
            "Find the circumference",
            "求周长",
            `$2\\pi \\cdot ${k * r} = ${2 * k * r}\\pi$.`,
            `$2\\pi \\cdot ${k * r} = ${2 * k * r}\\pi$。`,
          ),
        ],
        t(
          `The first circle's circumference is $${2 * r}\\pi$, and multiplying the radius by $${k}$ multiplies the circumference by $${k}$: $${k} \\cdot ${2 * r} = ${2 * k * r}$.`,
          `第一个圆的周长是 $${2 * r}\\pi$，半径乘 $${k}$，周长也乘 $${k}$：$${k} \\cdot ${2 * r} = ${2 * k * r}$。`,
        ),
        [
          t(`This uses $\\pi r$; the circumference is $2\\pi r$.`, `这里用了 $\\pi r$；周长是 $2\\pi r$。`),
          t(`This is the circumference of the first circle.`, `这是第一个圆的周长。`),
          t(`This is the area of the second circle, not its circumference.`, `这是第二个圆的面积，不是周长。`),
          t(`This multiplies by $${k}^2$; a length grows by the factor $${k}$ itself.`, `这里乘了 $${k}^2$；长度只乘 $${k}$。`),
          t(`This is $2\\pi$ more than $${2 * k * r}\\pi$.`, `这比 $${2 * k * r}\\pi$ 多 $2\\pi$。`),
        ],
      ),
    );
  }),
  spec("Finding Distance Along a Circle", "求沿圆的距离", ["calculating-arc-lengths-of-circular-sectors"], (rng, hard) => {
    const [r, n] = [rng.int(1, 8) * 6, rng.int(2, 15)];
    const a = rng.pick([30, 60, 90, 120, 150]);
    if (!hard)
      return ask(
        rng,
        `A wheel of radius $${r}$ inches rolls $${n}$ full turns without slipping. How many inches does it travel?`,
        `半径 $${r}$ 英寸的轮子无滑动滚动 $${n}$ 整圈。它走了多少英寸？`,
        `${2 * r * n}\\pi`,
        [`${r * n}\\pi`, `${r * r * n}\\pi`, `${2 * r}\\pi`, `${4 * r * n}\\pi`],
        worked(
          [
            step(
              "Find one turn",
              "求一圈",
              `Each turn rolls out one circumference: $2\\pi \\cdot ${r} = ${2 * r}\\pi$ inches.`,
              `每滚一圈走一个周长：$2\\pi \\cdot ${r} = ${2 * r}\\pi$ 英寸。`,
            ),
            step(
              "Multiply by the turns",
              "乘以圈数",
              `$${n} \\cdot ${2 * r}\\pi = ${2 * r * n}\\pi$.`,
              `$${n} \\cdot ${2 * r}\\pi = ${2 * r * n}\\pi$。`,
            ),
          ],
          t(
            `The diameter is $${2 * r}$, and $${n}$ turns of $\\pi d$ give $${n} \\cdot ${2 * r}\\pi = ${2 * r * n}\\pi$ inches.`,
            `直径是 $${2 * r}$，$${n}$ 圈 $\\pi d$ 得 $${n} \\cdot ${2 * r}\\pi = ${2 * r * n}\\pi$ 英寸。`,
          ),
          [
            t(`This uses $\\pi r$ for one turn; a turn is $2\\pi r$.`, `这里一圈用了 $\\pi r$；一圈是 $2\\pi r$。`),
            t(
              `This uses the area $\\pi r^2$ for a turn; the wheel rolls out its circumference.`,
              `这里一圈用了面积 $\\pi r^2$；轮子滚出的是周长。`,
            ),
            t(`This is one turn; the wheel makes $${n}$.`, `这是一圈；轮子滚了 $${n}$ 圈。`),
            t(`This uses $4\\pi r$ for a turn, twice the circumference.`, `这里一圈用了 $4\\pi r$，是周长的两倍。`),
          ],
        ),
      );
    const L = (a * r) / 180;
    const more = (j: number) =>
      t(
        `This is $${j === 1 ? "" : j}\\pi$ more than $\\frac{${a}}{360} \\cdot ${2 * r}\\pi$.`,
        `这比 $\\frac{${a}}{360} \\cdot ${2 * r}\\pi$ 多 $${j === 1 ? "" : j}\\pi$。`,
      );
    return ask(
      rng,
      `What is the length of an arc with a central angle of $${a}^\\circ$ on a circle of radius $${r}$?`,
      `半径 $${r}$ 的圆上，圆心角 $${a}^\\circ$ 所对的弧长是多少？`,
      `${(a * r) / 180 === 1 ? "" : (a * r) / 180}\\pi`,
      [`${(a * r) / 90}\\pi`, `${(a * r) / 60}\\pi`, `${(a * r) / 180 + 1}\\pi`, `${(a * r) / 180 + 2}\\pi`, `${(a * r) / 180 + 3}\\pi`],
      worked(
        [
          step("Find the circumference", "求周长", `$2\\pi \\cdot ${r} = ${2 * r}\\pi$.`, `$2\\pi \\cdot ${r} = ${2 * r}\\pi$。`),
          step(
            "Take the fraction",
            "取相应的部分",
            `The arc is $\\frac{${a}}{360}$ of the circle: $\\frac{${a}}{360} \\cdot ${2 * r}\\pi = ${L === 1 ? "" : L}\\pi$.`,
            `弧占整圆的 $\\frac{${a}}{360}$：$\\frac{${a}}{360} \\cdot ${2 * r}\\pi = ${L === 1 ? "" : L}\\pi$。`,
          ),
        ],
        t(
          `$${a}^\\circ$ out of $360^\\circ$ is the same share as $${L === 1 ? "" : L}\\pi$ out of $${2 * r}\\pi$: $${a} \\cdot ${2 * r} = 360 \\cdot ${L}$.`,
          `$${a}^\\circ$ 占 $360^\\circ$ 的比例，与 $${L === 1 ? "" : L}\\pi$ 占 $${2 * r}\\pi$ 的比例相同：$${a} \\cdot ${2 * r} = 360 \\cdot ${L}$。`,
        ),
        [
          t(
            `This is twice the arc: it takes $\\frac{${a}}{180}$ of the circumference instead of $\\frac{${a}}{360}$.`,
            `这是弧长的两倍：它取了周长的 $\\frac{${a}}{180}$，而不是 $\\frac{${a}}{360}$。`,
          ),
          t(
            `This is three times the arc; the arc is $\\frac{${a}}{360}$ of the circumference.`,
            `这是弧长的三倍；弧长是周长的 $\\frac{${a}}{360}$。`,
          ),
          more(1),
          more(2),
          more(3),
        ],
      ),
      sectorFigure(a, `${a}°`, `${r}`),
    );
  }),
  spec("Comparing Areas of Circles", "比较圆的面积", ["relating-the-circumference-and-area-of-a-circle"], (rng, hard) => {
    const [r, k] = [rng.int(2, 15), rng.int(2, 6)];
    const R = k * r;
    if (!hard)
      return ask(
        rng,
        `A circle has radius $${r}$, and a second has radius $${k * r}$. The second circle's area is how many times the first's?`,
        `一个圆半径 $${r}$，第二个圆半径 $${k * r}$。第二个圆的面积是第一个的多少倍？`,
        k * k,
        [k, 2 * k, k * k * r, k + r],
        worked(
          [
            step(
              "Find both areas",
              "求两个面积",
              `$\\pi \\cdot ${r}^2 = ${r * r}\\pi$ and $\\pi \\cdot ${R}^2 = ${R * R}\\pi$.`,
              `$\\pi \\cdot ${r}^2 = ${r * r}\\pi$，$\\pi \\cdot ${R}^2 = ${R * R}\\pi$。`,
            ),
            step("Divide", "相除", `$${R * R}\\pi \\div ${r * r}\\pi = ${k * k}$.`, `$${R * R}\\pi \\div ${r * r}\\pi = ${k * k}$。`),
          ],
          t(
            `The radius grows by a factor of $${k}$, and area grows by the square of that factor, $${k}^2 = ${k * k}$.`,
            `半径扩大为 $${k}$ 倍，面积扩大为这个倍数的平方，$${k}^2 = ${k * k}$。`,
          ),
          [
            t(`This is the ratio of the radii; areas compare as its square.`, `这是半径之比；面积之比是它的平方。`),
            t(`This doubles the ratio of the radii; square it instead.`, `这里把半径之比加倍了；应当平方。`),
            t(
              `This multiplies by the radius $${r}$ as well; the ratio does not depend on the size of the circles.`,
              `这里还乘了半径 $${r}$；比值与圆的大小无关。`,
            ),
            t(`This adds the factor to the radius; divide the areas instead.`, `这里把倍数加到了半径上；应当把面积相除。`),
          ],
        ),
        twoCirclesFigure(`${r}`, `${k * r}`, k),
      );
    return ask(
      rng,
      `A circle has a circumference of $${2 * r}\\pi$. A second has a circumference of $${2 * k * r}\\pi$. What is the difference between their areas?`,
      `一个圆周长 $${2 * r}\\pi$，第二个周长 $${2 * k * r}\\pi$。它们的面积之差是多少？`,
      `${(k * k - 1) * r * r}\\pi`,
      [`${(k - 1) ** 2 * r * r}\\pi`, `${2 * (k - 1) * r}\\pi`, `${k * k * r * r}\\pi`, `${(k * k + 1) * r * r}\\pi`],
      worked(
        [
          step(
            "Find the radii",
            "求半径",
            `$2\\pi r = ${2 * r}\\pi$ gives $r = ${r}$, and $2\\pi r = ${2 * R}\\pi$ gives $r = ${R}$.`,
            `由 $2\\pi r = ${2 * r}\\pi$ 得 $r = ${r}$，由 $2\\pi r = ${2 * R}\\pi$ 得 $r = ${R}$。`,
          ),
          step(
            "Find the areas",
            "求面积",
            `$\\pi \\cdot ${r}^2 = ${r * r}\\pi$ and $\\pi \\cdot ${R}^2 = ${R * R}\\pi$.`,
            `$\\pi \\cdot ${r}^2 = ${r * r}\\pi$，$\\pi \\cdot ${R}^2 = ${R * R}\\pi$。`,
          ),
          step(
            "Subtract",
            "相减",
            `$${R * R}\\pi - ${r * r}\\pi = ${R * R - r * r}\\pi$.`,
            `$${R * R}\\pi - ${r * r}\\pi = ${R * R - r * r}\\pi$。`,
          ),
        ],
        t(
          `$${R * R} - ${r * r} = ${r * r}(${k}^2 - 1) = ${r * r} \\cdot ${k * k - 1} = ${R * R - r * r}$.`,
          `$${R * R} - ${r * r} = ${r * r}(${k}^2 - 1) = ${r * r} \\cdot ${k * k - 1} = ${R * R - r * r}$。`,
        ),
        [
          t(
            `This squares the difference of the radii; subtract the squared radii instead.`,
            `这里把半径之差平方了；应当把半径的平方相减。`,
          ),
          t(`This is the difference of the circumferences, not of the areas.`, `这是周长之差，不是面积之差。`),
          t(`This is the larger circle's area alone.`, `这只是大圆的面积。`),
          t(`This adds the areas instead of subtracting them.`, `这里把面积相加了，而不是相减。`),
        ],
      ),
    );
  }),
  spec("Finding Arc Measure", "求弧的度数", ["central-angles-and-arcs"], (rng, hard) => {
    const [a, b] = [rng.int(20, 170), rng.int(20, 80)];
    const fig = circleFig(
      [[160, 138, "O"]],
      [
        [160, 120, 240, 80],
        [160, 120, 90, 60],
      ],
      t("A circle with center $O$ and two radii forming a central angle.", "圆心为 $O$ 的圆，两条半径构成圆心角。"),
    );
    if (!hard)
      return ask(
        rng,
        `A central angle of a circle measures $${a}^\\circ$. What is the measure of its major arc?`,
        `圆的一个圆心角为 $${a}^\\circ$。它所对的优弧是多少度？`,
        360 - a,
        [180 - a, a, 2 * a === 360 - a ? 361 - a : 2 * a, 180 + a],
        worked(
          [
            step(
              "Use the whole circle",
              "利用整圆",
              `The minor arc matches the central angle, $${a}^\\circ$, and the two arcs together make $360^\\circ$.`,
              `劣弧等于圆心角 $${a}^\\circ$，两段弧合起来是 $360^\\circ$。`,
            ),
            step("Subtract", "相减", `$360^\\circ - ${a}^\\circ = ${360 - a}^\\circ$.`, `$360^\\circ - ${a}^\\circ = ${360 - a}^\\circ$。`),
          ],
          t(
            `$${a} + ${360 - a} = 360$, and $${360 - a}^\\circ$ is more than $180^\\circ$, as a major arc must be.`,
            `$${a} + ${360 - a} = 360$，且 $${360 - a}^\\circ$ 大于 $180^\\circ$，符合优弧的要求。`,
          ),
          [
            t(`This subtracts from $180^\\circ$; a full circle is $360^\\circ$.`, `这里用 $180^\\circ$ 去减；整圆是 $360^\\circ$。`),
            t(`This is the minor arc, which matches the central angle.`, `这是劣弧，它等于圆心角。`),
            2 * a === 360 - a
              ? t(`This is one more than $360 - ${a}$.`, `这比 $360 - ${a}$ 多 $1$。`)
              : t(`This doubles the central angle; the major arc is the rest of the circle.`, `这里把圆心角加倍了；优弧是圆的其余部分。`),
            t(
              `This adds $${a}^\\circ$ to $180^\\circ$; subtract it from $360^\\circ$ instead.`,
              `这里把 $${a}^\\circ$ 加到 $180^\\circ$ 上；应当用 $360^\\circ$ 减去它。`,
            ),
          ],
        ),
        fig,
      );
    const third = 360 - a - b;
    return ask(
      rng,
      `Three central angles fill a circle. Two of them measure $${a}^\\circ$ and $${b}^\\circ$. What is the measure of the arc cut by the third?`,
      `三个圆心角铺满一个圆。其中两个是 $${a}^\\circ$ 和 $${b}^\\circ$。第三个所对的弧是多少度？`,
      360 - a - b,
      [180 - a - b === 360 - a - b ? 1 : Math.abs(180 - a - b), a + b, 360 - a, 360 - b],
      worked(
        [
          step(
            "Use the full circle",
            "利用整圆",
            `The three central angles fill the circle, so they add to $360^\\circ$.`,
            `三个圆心角铺满整个圆，所以和为 $360^\\circ$。`,
          ),
          step(
            "Subtract",
            "相减",
            `$360^\\circ - ${a}^\\circ - ${b}^\\circ = ${third}^\\circ$.`,
            `$360^\\circ - ${a}^\\circ - ${b}^\\circ = ${third}^\\circ$。`,
          ),
          step(
            "Match the arc",
            "对应弧",
            `An arc has the same measure as its central angle, so the arc is $${third}^\\circ$.`,
            `弧的度数等于它的圆心角，所以这段弧是 $${third}^\\circ$。`,
          ),
        ],
        t(`$${a} + ${b} + ${third} = 360$.`, `$${a} + ${b} + ${third} = 360$。`),
        [
          t(
            `This subtracts from $180^\\circ$; the angles around a center add to $360^\\circ$.`,
            `这里用 $180^\\circ$ 去减；绕圆心一周的角之和是 $360^\\circ$。`,
          ),
          t(`This is the sum of the other two angles.`, `这是另外两个角之和。`),
          t(
            `This subtracts only $${a}^\\circ$; the angle of $${b}^\\circ$ must come off too.`,
            `这里只减去了 $${a}^\\circ$；$${b}^\\circ$ 的角也要减去。`,
          ),
          t(
            `This subtracts only $${b}^\\circ$; the angle of $${a}^\\circ$ must come off too.`,
            `这里只减去了 $${b}^\\circ$；$${a}^\\circ$ 的角也要减去。`,
          ),
        ],
      ),
      fig,
    );
  }),
  spec("Finding Angles in Circles", "求圆中的角", ["inscribed-angles"], (rng, hard) => {
    const [a, b] = [rng.int(15, 85), rng.int(15, 75)];
    if (!hard)
      return ask(
        rng,
        `An inscribed angle and a central angle cut the same arc. The central angle measures $${2 * a}^\\circ$. What does the inscribed angle measure?`,
        `圆周角和圆心角对着同一段弧。圆心角为 $${2 * a}^\\circ$。圆周角是多少度？`,
        a,
        [2 * a, 4 * a, 180 - 2 * a === a ? a + 1 : 180 - 2 * a, 360 - 2 * a],
        worked(
          [
            step(
              "Use the inscribed angle theorem",
              "利用圆周角定理",
              `An inscribed angle is half the central angle that cuts the same arc.`,
              `圆周角等于同弧所对圆心角的一半。`,
            ),
            step("Halve", "取一半", `$${2 * a}^\\circ \\div 2 = ${a}^\\circ$.`, `$${2 * a}^\\circ \\div 2 = ${a}^\\circ$。`),
          ],
          t(
            `The arc measures $${2 * a}^\\circ$, the same as the central angle, and $\\frac{1}{2} \\cdot ${2 * a} = ${a}$.`,
            `这段弧是 $${2 * a}^\\circ$，与圆心角相同，而 $\\frac{1}{2} \\cdot ${2 * a} = ${a}$。`,
          ),
          [
            t(`This is the central angle; the inscribed angle is half of it.`, `这是圆心角；圆周角是它的一半。`),
            t(`This doubles the central angle instead of halving it.`, `这里把圆心角加倍了，而不是取一半。`),
            180 - 2 * a === a
              ? t(`This is one more than half of $${2 * a}^\\circ$.`, `这比 $${2 * a}^\\circ$ 的一半多 $1$。`)
              : t(
                  `This is the supplement of the central angle; the inscribed angle is half of it.`,
                  `这是圆心角的补角；圆周角是圆心角的一半。`,
                ),
            t(
              `This is the major arc; the inscribed angle is half the arc of $${2 * a}^\\circ$.`,
              `这是优弧；圆周角是 $${2 * a}^\\circ$ 那段弧的一半。`,
            ),
          ],
        ),
        inscribedAngleFigure(2 * a),
      );
    return ask(
      rng,
      `Triangle $ABC$ is inscribed in a circle with $AB$ as a diameter. If $m\\angle A = ${b}^\\circ$, what is $m\\angle B$?`,
      `三角形 $ABC$ 内接于圆，$AB$ 是直径。若 $m\\angle A = ${b}^\\circ$，$m\\angle B$ 是多少？`,
      90 - b,
      [b === 45 ? 46 : b, 180 - b, 2 * b, 90 + b],
      worked(
        [
          step(
            "Find the right angle",
            "找直角",
            `$AB$ is a diameter, so the angle at $C$ cuts a semicircle and $m\\angle C = 90^\\circ$.`,
            `$AB$ 是直径，所以 $C$ 处的角对着半圆，$m\\angle C = 90^\\circ$。`,
          ),
          step(
            "Use the angle sum",
            "利用内角和",
            `$m\\angle B = 180^\\circ - 90^\\circ - ${b}^\\circ = ${90 - b}^\\circ$.`,
            `$m\\angle B = 180^\\circ - 90^\\circ - ${b}^\\circ = ${90 - b}^\\circ$。`,
          ),
        ],
        t(`$${b} + ${90 - b} + 90 = 180$.`, `$${b} + ${90 - b} + 90 = 180$。`),
        [
          b === 45
            ? t(`This is one more than $90 - 45 = 45$.`, `这比 $90 - 45 = 45$ 多 $1$。`)
            : t(`This is $m\\angle A$; $\\angle B$ is its complement.`, `这是 $m\\angle A$；$\\angle B$ 是它的余角。`),
          t(
            `This leaves out the right angle at $C$; the three angles add to $180^\\circ$.`,
            `这里漏掉了 $C$ 处的直角；三个角之和是 $180^\\circ$。`,
          ),
          t(
            `This doubles $\\angle A$; nothing in the figure makes $\\angle B$ twice $\\angle A$.`,
            `这里把 $\\angle A$ 加倍了；图中没有条件使 $\\angle B$ 是 $\\angle A$ 的两倍。`,
          ),
          t(`This adds $${b}^\\circ$ to the right angle; subtract it instead.`, `这里把 $${b}^\\circ$ 加到了直角上；应当减去。`),
        ],
      ),
      diameterTriangleFigure(b),
    );
  }),
  spec("Problem-Solving With Circle Lengths", "解决圆的长度问题", ["relating-the-circumference-and-area-of-a-circle"], (rng, hard) => {
    const [r, k, p] = [rng.int(2, 30), rng.int(2, 6), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A circle has an area of $${r * r}\\pi$. What is its diameter?`,
        `圆的面积是 $${r * r}\\pi$。直径是多少？`,
        2 * r,
        [r, r * r, 4 * r, 2 * r * r],
        worked(
          [
            step(
              "Find the radius",
              "求半径",
              `$\\pi r^2 = ${r * r}\\pi$ gives $r^2 = ${r * r}$, so $r = ${r}$.`,
              `由 $\\pi r^2 = ${r * r}\\pi$ 得 $r^2 = ${r * r}$，所以 $r = ${r}$。`,
            ),
            step("Double it", "乘以 2", `$d = 2 \\cdot ${r} = ${2 * r}$.`, `$d = 2 \\cdot ${r} = ${2 * r}$。`),
          ],
          t(
            `A diameter of $${2 * r}$ gives radius $${r}$ and area $\\pi \\cdot ${r}^2 = ${r * r}\\pi$.`,
            `直径 $${2 * r}$ 对应半径 $${r}$，面积 $\\pi \\cdot ${r}^2 = ${r * r}\\pi$。`,
          ),
          [
            t(`This is the radius; the diameter is twice as long.`, `这是半径；直径是它的两倍。`),
            t(`This is $r^2$, the area divided by $\\pi$, not a length.`, `这是 $r^2$，即面积除以 $\\pi$，不是长度。`),
            t(`This doubles the diameter.`, `这里把直径又加倍了。`),
            t(`This doubles $r^2$ instead of doubling $r$.`, `这里把 $r^2$ 加倍了，而不是把 $r$ 加倍。`),
          ],
        ),
      );
    const R = p * k;
    return ask(
      rng,
      `A square is inscribed in a circle of radius $${p * k}$. What is the area of the square?`,
      `正方形内接于半径为 $${p * k}$ 的圆。正方形的面积是多少？`,
      2 * (p * k) ** 2,
      [(p * k) ** 2, 4 * (p * k) ** 2, 2 * p * k, 8 * p * k],
      worked(
        [
          step(
            "Find the diagonal",
            "求对角线",
            `The square's diagonal passes through the center, so it is a diameter: $2 \\cdot ${R} = ${2 * R}$.`,
            `正方形的对角线经过圆心，所以是直径：$2 \\cdot ${R} = ${2 * R}$。`,
          ),
          step(
            "Relate the diagonal to the side",
            "对角线与边的关系",
            `A diagonal is $\\sqrt{2}$ times the side $s$, so $s^2 = \\frac{${2 * R}^2}{2} = \\frac{${4 * R * R}}{2} = ${2 * R * R}$.`,
            `对角线是边长 $s$ 的 $\\sqrt{2}$ 倍，所以 $s^2 = \\frac{${2 * R}^2}{2} = \\frac{${4 * R * R}}{2} = ${2 * R * R}$。`,
          ),
          step("Read the area", "读出面积", `The area of the square is $s^2 = ${2 * R * R}$.`, `正方形的面积是 $s^2 = ${2 * R * R}$。`),
        ],
        t(
          `The diagonals of a square are perpendicular and meet at the center, so they cut it into four right triangles with legs $${R}$: $4 \\cdot \\frac{1}{2} \\cdot ${R}^2 = ${2 * R * R}$.`,
          `正方形的对角线互相垂直且交于圆心，把它分成四个直角边为 $${R}$ 的直角三角形：$4 \\cdot \\frac{1}{2} \\cdot ${R}^2 = ${2 * R * R}$。`,
        ),
        [
          t(`This squares the radius; the side of the square is longer than the radius.`, `这里把半径平方了；正方形的边比半径长。`),
          t(
            `This is the area of the square around the circle, whose side is the diameter.`,
            `这是外切于圆的正方形的面积，它的边长是直径。`,
          ),
          t(`This is the diameter, a length, not an area.`, `这是直径，是长度，不是面积。`),
          t(`This is the perimeter of the square around the circle, not an area.`, `这是外切于圆的正方形的周长，不是面积。`),
        ],
      ),
      squareInCircleFigure(`${p * k}`),
    );
  }),
  spec("Finding the Midpoint of a Segment", "求线段的中点", ["midpoints-in-the-coordinate-plane"], (rng, hard) => {
    const [x, y, dx, dy] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(1, 8) * 2, rng.int(1, 8) * 2];
    if (!hard) {
      const [mx, my] = [x + dx / 2, y + dy / 2];
      return ask(
        rng,
        `What is the midpoint of the segment from $(${x}, ${y})$ to $(${x + dx}, ${y + dy})$?`,
        `从 $(${x}, ${y})$ 到 $(${x + dx}, ${y + dy})$ 的线段的中点是什么？`,
        `(${x + dx / 2}, ${y + dy / 2})`,
        [
          `(${dx / 2}, ${dy / 2})`,
          `(${dx}, ${dy})`,
          `(${2 * x + dx}, ${2 * y + dy})`,
          `(${x + dx / 2 + 1}, ${y + dy / 2})`,
          `(${x + dx / 2}, ${y + dy / 2 + 1})`,
        ],
        worked(
          [
            step(
              "Average the x-coordinates",
              "x 坐标取平均",
              `$\\frac{${x} + ${pn(x + dx)}}{2} = \\frac{${2 * x + dx}}{2} = ${mx}$.`,
              `$\\frac{${x} + ${pn(x + dx)}}{2} = \\frac{${2 * x + dx}}{2} = ${mx}$。`,
            ),
            step(
              "Average the y-coordinates",
              "y 坐标取平均",
              `$\\frac{${y} + ${pn(y + dy)}}{2} = \\frac{${2 * y + dy}}{2} = ${my}$.`,
              `$\\frac{${y} + ${pn(y + dy)}}{2} = \\frac{${2 * y + dy}}{2} = ${my}$。`,
            ),
          ],
          t(
            `The midpoint is $${dx / 2}$ right and $${dy / 2}$ up from $(${x}, ${y})$, and $(${x + dx}, ${y + dy})$ is the same $${dx / 2}$ right and $${dy / 2}$ up from the midpoint.`,
            `中点在 $(${x}, ${y})$ 右方 $${dx / 2}$、上方 $${dy / 2}$，而 $(${x + dx}, ${y + dy})$ 也在中点右方 $${dx / 2}$、上方 $${dy / 2}$。`,
          ),
          [
            t(
              `This is half the change in each coordinate; add it to the first endpoint.`,
              `这是各坐标变化量的一半；还要加到第一个端点上。`,
            ),
            t(
              `This is the change from one endpoint to the other, not a point on the segment.`,
              `这是从一个端点到另一个端点的变化量，不是线段上的点。`,
            ),
            t(`This adds the coordinates without dividing by $2$.`, `这里把坐标相加后没有除以 $2$。`),
            t(`The $x$-coordinate is one too large; it should be $${mx}$.`, `$x$ 坐标多了 $1$；应为 $${mx}$。`),
            t(`The $y$-coordinate is one too large; it should be $${my}$.`, `$y$ 坐标多了 $1$；应为 $${my}$。`),
          ],
        ),
      );
    }
    const [ex, ey] = [x + 2 * dx, y + 2 * dy];
    return ask(
      rng,
      `The midpoint of a segment is $(${x + dx}, ${y + dy})$, and one endpoint is $(${x}, ${y})$. What is the other endpoint?`,
      `线段中点是 $(${x + dx}, ${y + dy})$，一个端点是 $(${x}, ${y})$。另一个端点是什么？`,
      `(${x + 2 * dx}, ${y + 2 * dy})`,
      [`(${x + dx / 2}, ${y + dy / 2})`, `(${dx}, ${dy})`, `(${2 * x + dx}, ${2 * y + dy})`, `(${x - dx}, ${y - dy})`],
      worked(
        [
          step(
            "Find the step to the midpoint",
            "求到中点的变化",
            `From $(${x}, ${y})$ to $(${x + dx}, ${y + dy})$ is $${dx}$ right and $${dy}$ up.`,
            `从 $(${x}, ${y})$ 到 $(${x + dx}, ${y + dy})$ 是向右 $${dx}$、向上 $${dy}$。`,
          ),
          step(
            "Take the same step again",
            "再走同样一步",
            `$(${x + dx} + ${dx}, ${y + dy} + ${dy}) = (${ex}, ${ey})$.`,
            `$(${x + dx} + ${dx}, ${y + dy} + ${dy}) = (${ex}, ${ey})$。`,
          ),
        ],
        t(
          `The midpoint of $(${x}, ${y})$ and $(${ex}, ${ey})$ is $\\left(\\frac{${x} + ${pn(ex)}}{2}, \\frac{${y} + ${pn(ey)}}{2}\\right) = (${x + dx}, ${y + dy})$.`,
          `$(${x}, ${y})$ 与 $(${ex}, ${ey})$ 的中点是 $\\left(\\frac{${x} + ${pn(ex)}}{2}, \\frac{${y} + ${pn(ey)}}{2}\\right) = (${x + dx}, ${y + dy})$。`,
        ),
        [
          t(
            `This is the midpoint between the given endpoint and the given midpoint, not the other endpoint.`,
            `这是已知端点与已知中点之间的中点，不是另一个端点。`,
          ),
          t(`This is the step from the endpoint to the midpoint, not a point.`, `这是从端点到中点的变化量，不是点。`),
          t(
            `This adds the endpoint to the midpoint; double the midpoint and subtract the endpoint instead.`,
            `这里把端点与中点相加了；应当把中点乘以 $2$ 再减去端点。`,
          ),
          t(
            `This steps the wrong way, past the given endpoint instead of past the midpoint.`,
            `这里走反了方向，越过的是已知端点，而不是中点。`,
          ),
        ],
      ),
    );
  }),
  spec("Finding a Point Dividing a Segment", "求分割线段的点", ["partitioning-line-segments"], (rng, hard) => {
    const [x, y, dx, dy, p] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(1, 6) * 4, rng.int(1, 6) * 4, rng.int(1, 3)];
    if (!hard)
      return ask(
        rng,
        `Point $P$ lies on the segment from $A(${x}, ${y})$ to $B(${x + dx}, ${y + dy})$ and is $\\frac{1}{4}$ of the way from $A$ to $B$. What are the coordinates of $P$?`,
        `点 $P$ 在从 $A(${x}, ${y})$ 到 $B(${x + dx}, ${y + dy})$ 的线段上，从 $A$ 到 $B$ 走了 $\\frac{1}{4}$。$P$ 的坐标是什么？`,
        `(${x + dx / 4}, ${y + dy / 4})`,
        [
          `(${x + dx / 2}, ${y + dy / 2})`,
          `(${dx / 4}, ${dy / 4})`,
          `(${x + (3 * dx) / 4}, ${y + (3 * dy) / 4})`,
          `(${x + dx / 4}, ${y + dy / 2})`,
        ],
        worked(
          [
            step(
              "Find the changes",
              "求变化量",
              `From $A$ to $B$, $x$ changes by $${dx}$ and $y$ by $${dy}$.`,
              `从 $A$ 到 $B$，$x$ 变化 $${dx}$，$y$ 变化 $${dy}$。`,
            ),
            step(
              "Take a quarter",
              "取四分之一",
              `$\\frac{1}{4}$ of the changes is $${dx / 4}$ and $${dy / 4}$.`,
              `变化量的 $\\frac{1}{4}$ 是 $${dx / 4}$ 和 $${dy / 4}$。`,
            ),
            step(
              "Add to A",
              "加到 A 上",
              `$(${x} + ${dx / 4}, ${y} + ${dy / 4}) = (${x + dx / 4}, ${y + dy / 4})$.`,
              `$(${x} + ${dx / 4}, ${y} + ${dy / 4}) = (${x + dx / 4}, ${y + dy / 4})$。`,
            ),
          ],
          t(
            `From $P$ to $B$ the changes are $${(3 * dx) / 4}$ and $${(3 * dy) / 4}$, three times those from $A$ to $P$, so $AP$ is $\\frac{1}{4}$ of $AB$.`,
            `从 $P$ 到 $B$ 的变化量是 $${(3 * dx) / 4}$ 和 $${(3 * dy) / 4}$，是从 $A$ 到 $P$ 的三倍，所以 $AP$ 是 $AB$ 的 $\\frac{1}{4}$。`,
          ),
          [
            t(`This is the midpoint, $\\frac{1}{2}$ of the way.`, `这是中点，走了 $\\frac{1}{2}$。`),
            t(`This is a quarter of the change, not yet added to $A$.`, `这是变化量的四分之一，还没有加到 $A$ 上。`),
            t(
              `This is $\\frac{3}{4}$ of the way from $A$, which is $\\frac{1}{4}$ of the way from $B$.`,
              `这是从 $A$ 走了 $\\frac{3}{4}$，即从 $B$ 走了 $\\frac{1}{4}$。`,
            ),
            t(`The $y$-coordinate goes halfway instead of a quarter of the way.`, `$y$ 坐标走了一半，而不是四分之一。`),
          ],
        ),
      );
    const q = 4 - p;
    const px = x + (p * dx) / 4;
    return ask(
      rng,
      `Point $P$ divides the segment from $A(${x}, ${y})$ to $B(${x + dx}, ${y + dy})$ so that $AP : PB = ${p} : ${q}$. What is the $x$-coordinate of $P$?`,
      `点 $P$ 分割从 $A(${x}, ${y})$ 到 $B(${x + dx}, ${y + dy})$ 的线段，使 $AP : PB = ${p} : ${q}$。$P$ 的 $x$ 坐标是多少？`,
      x + (p * dx) / 4,
      [x + (q * dx) / 4 === x + (p * dx) / 4 ? x + dx : x + (q * dx) / 4, (p * dx) / 4, x + dx, x + (p * dx) / 4 + 1],
      worked(
        [
          step(
            "Find the fraction",
            "求比例",
            `$AP : PB = ${p} : ${q}$ splits $AB$ into $${p} + ${q} = 4$ equal parts, and $P$ is $${p}$ of them from $A$, so it is $\\frac{${p}}{4}$ of the way.`,
            `$AP : PB = ${p} : ${q}$ 把 $AB$ 分成 $${p} + ${q} = 4$ 等份，$P$ 离 $A$ 有 $${p}$ 份，所以在 $\\frac{${p}}{4}$ 处。`,
          ),
          step(
            "Move along x",
            "沿 x 方向移动",
            `$${x} + \\frac{${p}}{4} \\cdot ${dx} = ${x} + ${(p * dx) / 4} = ${px}$.`,
            `$${x} + \\frac{${p}}{4} \\cdot ${dx} = ${x} + ${(p * dx) / 4} = ${px}$。`,
          ),
        ],
        t(
          `From $P$ to $B$ the $x$-change is $${x + dx} - ${pn(px)} = ${(q * dx) / 4}$, and $${(p * dx) / 4} : ${(q * dx) / 4} = ${p} : ${q}$.`,
          `从 $P$ 到 $B$，$x$ 的变化是 $${x + dx} - ${pn(px)} = ${(q * dx) / 4}$，而 $${(p * dx) / 4} : ${(q * dx) / 4} = ${p} : ${q}$。`,
        ),
        [
          p === q
            ? t(`This is the $x$-coordinate of $B$; $P$ lies between $A$ and $B$.`, `这是 $B$ 的 $x$ 坐标；$P$ 在 $A$ 与 $B$ 之间。`)
            : t(
                `This uses $\\frac{${q}}{4}$, the share of $PB$, instead of $\\frac{${p}}{4}$.`,
                `这里用了 $PB$ 所占的 $\\frac{${q}}{4}$，而不是 $\\frac{${p}}{4}$。`,
              ),
          t(
            `This is the change from $A$ to $P$; add it to $A$'s $x$-coordinate, $${x}$.`,
            `这是从 $A$ 到 $P$ 的变化量；还要加上 $A$ 的 $x$ 坐标 $${x}$。`,
          ),
          t(`This is the $x$-coordinate of $B$; $P$ lies between $A$ and $B$.`, `这是 $B$ 的 $x$ 坐标；$P$ 在 $A$ 与 $B$ 之间。`),
          t(`This is one more than $${px}$.`, `这比 $${px}$ 多 $1$。`),
        ],
      ),
    );
  }),
  spec("Finding the Distance Between Points", "求两点间的距离", ["the-distance-formula"], (rng, hard) => {
    const [p, q, c] = rng.pick(triples);
    const [x, y, k] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(1, 3)];
    const [P, R, C] = [p * k, q * k, c * k];
    if (!hard)
      return ask(
        rng,
        `What is the distance between $(${x}, ${y})$ and $(${x + p * k}, ${y + q * k})$?`,
        `$(${x}, ${y})$ 与 $(${x + p * k}, ${y + q * k})$ 之间的距离是多少？`,
        c * k,
        [(p + q) * k, (c + 1) * k, (q - p) * k > 0 ? (q - p) * k : (p - q) * k, c * k + 1],
        worked(
          [
            step("Find the differences", "求坐标差", `$x$ changes by $${P}$ and $y$ by $${R}$.`, `$x$ 变化 $${P}$，$y$ 变化 $${R}$。`),
            step(
              "Use the distance formula",
              "用距离公式",
              `$\\sqrt{${P}^2 + ${R}^2} = \\sqrt{${P * P} + ${R * R}} = \\sqrt{${C * C}} = ${C}$.`,
              `$\\sqrt{${P}^2 + ${R}^2} = \\sqrt{${P * P} + ${R * R}} = \\sqrt{${C * C}} = ${C}$。`,
            ),
          ],
          t(
            `The two points and $(${x + P}, ${y})$ form a right triangle with legs $${P}$ and $${R}$, and $${P * P} + ${R * R} = ${C * C} = ${C}^2$.`,
            `这两点与 $(${x + P}, ${y})$ 组成直角边为 $${P}$ 和 $${R}$ 的直角三角形，而 $${P * P} + ${R * R} = ${C * C} = ${C}^2$。`,
          ),
          [
            t(
              `This adds the differences; the distance is the hypotenuse, shorter than their sum.`,
              `这里把坐标差相加了；距离是斜边，比它们的和短。`,
            ),
            t(
              `With this, $${(c + 1) * k}^2 = ${((c + 1) * k) ** 2}$, not $${C * C}$.`,
              `这样 $${(c + 1) * k}^2 = ${((c + 1) * k) ** 2}$，不等于 $${C * C}$。`,
            ),
            t(`This subtracts the differences; square them and add.`, `这里把坐标差相减了；应当平方后相加。`),
            t(`This is one more than $\\sqrt{${C * C}} = ${C}$.`, `这比 $\\sqrt{${C * C}} = ${C}$ 多 $1$。`),
          ],
        ),
      );
    return ask(
      rng,
      `The point $(${x + p * k}, t)$ is at distance $${c * k}$ from $(${x}, ${y})$, and $t > ${y}$. What is $t$?`,
      `点 $(${x + p * k}, t)$ 到 $(${x}, ${y})$ 的距离是 $${c * k}$，且 $t > ${y}$。$t$ 是多少？`,
      y + q * k,
      [y - q * k, q * k, y + c * k, y + q * k + 1],
      worked(
        [
          step("Find the horizontal difference", "求水平差", `$${x + P} - ${pn(x)} = ${P}$.`, `$${x + P} - ${pn(x)} = ${P}$。`),
          step(
            "Find the vertical difference",
            "求竖直差",
            `$${P}^2 + d^2 = ${C}^2$ gives $d^2 = ${C * C} - ${P * P} = ${R * R}$, so $d = ${R}$.`,
            `由 $${P}^2 + d^2 = ${C}^2$ 得 $d^2 = ${C * C} - ${P * P} = ${R * R}$，所以 $d = ${R}$。`,
          ),
          step(
            "Choose the sign",
            "确定方向",
            `$t > ${y}$, so $t = ${y} + ${R} = ${y + R}$.`,
            `$t > ${y}$，所以 $t = ${y} + ${R} = ${y + R}$。`,
          ),
        ],
        t(
          `$\\sqrt{${P}^2 + (${y + R} - ${pn(y)})^2} = \\sqrt{${P * P} + ${R * R}} = ${C}$.`,
          `$\\sqrt{${P}^2 + (${y + R} - ${pn(y)})^2} = \\sqrt{${P * P} + ${R * R}} = ${C}$。`,
        ),
        [
          t(`This is the point below; the question says $t > ${y}$.`, `这是下方的点；题目说 $t > ${y}$。`),
          t(`This is the vertical difference; add it to $${y}$.`, `这是竖直差；还要加到 $${y}$ 上。`),
          t(
            `This adds the whole distance vertically; the vertical leg is only $${R}$.`,
            `这里把整段距离都加到了竖直方向；竖直的直角边只有 $${R}$。`,
          ),
          t(`This is one more than $${y + R}$.`, `这比 $${y + R}$ 多 $1$。`),
        ],
      ),
    );
  }),
  spec("Finding Slope From Two Points", "由两点求斜率", ["slope-of-a-line"], (rng, hard) => {
    const [x, y, dx, dy] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(1, 9), rng.nonZero(-9, 9)];
    if (!hard) {
      const ml = Q.of(dy, dx).toLatex();
      const rr = dx === 1 ? ml : `\\frac{${dy}}{${dx}}`;
      return ask(
        rng,
        `What is the slope of the line through $(${x}, ${y})$ and $(${x + dx}, ${y + dy})$?`,
        `经过 $(${x}, ${y})$ 和 $(${x + dx}, ${y + dy})$ 的直线的斜率是多少？`,
        Q.of(dy, dx),
        [Q.of(dx, dy), Q.of(-dy, dx), Q.of(dy, dx).add(Q.of(1)), Q.of(dx + 1, dy)],
        worked(
          [
            step(
              "Find the changes",
              "求变化量",
              `The rise is $${y + dy} - ${pn(y)} = ${dy}$ and the run is $${x + dx} - ${pn(x)} = ${dx}$.`,
              `竖直变化是 $${y + dy} - ${pn(y)} = ${dy}$，水平变化是 $${x + dx} - ${pn(x)} = ${dx}$。`,
            ),
            step(
              "Divide rise by run",
              "竖直变化除以水平变化",
              `$m = ${rr === ml ? ml : `${rr} = ${ml}`}$.`,
              `$m = ${rr === ml ? ml : `${rr} = ${ml}`}$。`,
            ),
          ],
          t(
            `Starting at $(${x}, ${y})$ and moving $${dx}$ right, a slope of $${ml}$ changes $y$ by $${ml} \\cdot ${dx} = ${dy}$, reaching $y = ${y + dy}$.`,
            `从 $(${x}, ${y})$ 向右移动 $${dx}$，斜率 $${ml}$ 使 $y$ 变化 $${ml} \\cdot ${dx} = ${dy}$，到达 $y = ${y + dy}$。`,
          ),
          [
            t(`This is run over rise; slope is rise over run.`, `这是水平变化比竖直变化；斜率是竖直变化比水平变化。`),
            t(
              `This has the wrong sign; $y$ ${dy > 0 ? "rises" : "falls"} as $x$ increases.`,
              `符号错了；$x$ 增大时 $y$ ${dy > 0 ? "增大" : "减小"}。`,
            ),
            t(`This is $1$ more than the slope $${ml}$.`, `这比斜率 $${ml}$ 多 $1$。`),
            t(
              `This puts the run, plus one, over the rise; slope is rise over run.`,
              `这里把水平变化加一后放在竖直变化上面；斜率是竖直变化比水平变化。`,
            ),
          ],
        ),
      );
    }
    const c = y + dy * dx;
    return ask(
      rng,
      `The line through $(${x}, ${y})$ and $(${x + dx}, c)$ has slope $${dy}$. What is $c$?`,
      `经过 $(${x}, ${y})$ 和 $(${x + dx}, c)$ 的直线斜率是 $${dy}$。$c$ 是多少？`,
      y + dy * dx,
      [y + dy, y - dy * dx, dy * dx, y + dy * dx + 1],
      worked(
        [
          step("Find the run", "求水平变化", `The run is $${x + dx} - ${pn(x)} = ${dx}$.`, `水平变化是 $${x + dx} - ${pn(x)} = ${dx}$。`),
          step(
            "Find the rise",
            "求竖直变化",
            `The rise is the slope times the run: $c - ${pn(y)} = ${pn(dy)} \\cdot ${dx} = ${dy * dx}$.`,
            `竖直变化等于斜率乘水平变化：$c - ${pn(y)} = ${pn(dy)} \\cdot ${dx} = ${dy * dx}$。`,
          ),
          step("Solve", "求解", `$c = ${y} + ${pn(dy * dx)} = ${c}$.`, `$c = ${y} + ${pn(dy * dx)} = ${c}$。`),
        ],
        t(
          `From $(${x}, ${y})$ to $(${x + dx}, ${c})$ the rise is $${dy * dx}$ over a run of $${dx}$, and $${dy * dx} \\div ${dx} = ${dy}$.`,
          `从 $(${x}, ${y})$ 到 $(${x + dx}, ${c})$，竖直变化 $${dy * dx}$，水平变化 $${dx}$，而 $${dy * dx} \\div ${dx} = ${dy}$。`,
        ),
        [
          t(
            `This changes $y$ by one slope's worth; the run is $${dx}$, so the rise is $${dx}$ times the slope.`,
            `这里只让 $y$ 变化了一个斜率；水平变化是 $${dx}$，竖直变化应是斜率的 $${dx}$ 倍。`,
          ),
          t(`This subtracts the rise instead of adding it.`, `这里减去了竖直变化，而不是加上。`),
          t(`This is the rise, not the $y$-coordinate; add it to $${y}$.`, `这是竖直变化，不是 $y$ 坐标；还要加到 $${y}$ 上。`),
          t(`This is one more than $${c}$.`, `这比 $${c}$ 多 $1$。`),
        ],
      ),
    );
  }),
  spec("Finding Slope From an Equation", "由方程求斜率", ["slope-intercept-form"], (rng, hard) => {
    const [a, b, c] = [rng.int(2, 9), rng.int(2, 9), rng.int(1, 20)];
    if (!hard)
      return ask(
        rng,
        `What is the slope of the line $y = ${a}x + ${c}$?`,
        `直线 $y = ${a}x + ${c}$ 的斜率是多少？`,
        a,
        [c, -a, Q.of(1, a), a + c],
        worked(
          [
            step(
              "Match the form",
              "对照形式",
              `The equation is in slope-intercept form $y = mx + b$, where $m$ is the slope and $b$ the $y$-intercept.`,
              `方程是斜截式 $y = mx + b$，其中 $m$ 是斜率，$b$ 是 $y$ 轴截距。`,
            ),
            step(
              "Read the slope",
              "读出斜率",
              `The coefficient of $x$ is $${a}$, so $m = ${a}$.`,
              `$x$ 的系数是 $${a}$，所以 $m = ${a}$。`,
            ),
          ],
          t(
            `At $x = 0$, $y = ${c}$, and at $x = 1$, $y = ${a + c}$: $y$ rises $${a}$ for each step of $1$ in $x$.`,
            `$x = 0$ 时 $y = ${c}$，$x = 1$ 时 $y = ${a + c}$：$x$ 每增加 $1$，$y$ 增加 $${a}$。`,
          ),
          [
            t(`This is the $y$-intercept, the constant term.`, `这是 $y$ 轴截距，即常数项。`),
            t(`This has the wrong sign; the coefficient of $x$ is positive.`, `符号错了；$x$ 的系数是正的。`),
            t(`This is the reciprocal of the slope.`, `这是斜率的倒数。`),
            t(
              `This adds the intercept to the slope; the slope is the coefficient of $x$ alone.`,
              `这里把截距加到了斜率上；斜率只是 $x$ 的系数。`,
            ),
          ],
        ),
      );
    const ml = Q.of(-a, b).toLatex();
    const raw = `-\\frac{${a}}{${b}}`;
    return ask(
      rng,
      `What is the slope of the line $${a}x + ${b}y = ${c}$?`,
      `直线 $${a}x + ${b}y = ${c}$ 的斜率是多少？`,
      Q.of(-a, b),
      [Q.of(a, b), Q.of(-b, a), Q.of(b, a), Q.of(c, b)],
      worked(
        [
          step(
            "Isolate the y-term",
            "移项",
            `Subtract $${a}x$ from both sides: $${b}y = -${a}x + ${c}$.`,
            `两边减去 $${a}x$：$${b}y = -${a}x + ${c}$。`,
          ),
          step(
            "Divide by the coefficient of y",
            "除以 y 的系数",
            `$y = -\\frac{${a}}{${b}}x + \\frac{${c}}{${b}}$.`,
            `$y = -\\frac{${a}}{${b}}x + \\frac{${c}}{${b}}$。`,
          ),
          step(
            "Read the slope",
            "读出斜率",
            `The coefficient of $x$ is the slope: $m = ${raw === ml ? ml : `${raw} = ${ml}`}$.`,
            `$x$ 的系数就是斜率：$m = ${raw === ml ? ml : `${raw} = ${ml}`}$。`,
          ),
        ],
        t(
          `Moving $${b}$ to the right adds $${a * b}$ to $${a}x$, so $${b}y$ must drop by $${a * b}$ and $y$ by $${a}$: a fall of $${a}$ over a run of $${b}$.`,
          `向右移动 $${b}$，$${a}x$ 增加 $${a * b}$，所以 $${b}y$ 必须减少 $${a * b}$，$y$ 减少 $${a}$：水平变化 $${b}$，竖直下降 $${a}$。`,
        ),
        [
          t(`This drops the minus sign that appears when $${a}x$ moves to the other side.`, `这里漏掉了 $${a}x$ 移到另一边时产生的负号。`),
          t(
            `This divides the wrong way; the slope is $-\\frac{${a}}{${b}}$, the coefficient of $x$ over the coefficient of $y$ with the sign changed.`,
            `这里除反了；斜率是 $-\\frac{${a}}{${b}}$，即 $x$ 的系数除以 $y$ 的系数再变号。`,
          ),
          t(`This is the reciprocal of the slope with the sign dropped as well.`, `这是斜率的倒数，而且还漏掉了负号。`),
          t(`This is the $y$-intercept, $\\frac{${c}}{${b}}$.`, `这是 $y$ 轴截距 $\\frac{${c}}{${b}}$。`),
        ],
      ),
    );
  }),
  spec("Comparing and Reading Slopes", "比较和读斜率", ["properties-of-lines-in-slope-intercept-form"], (rng, hard) => {
    const [m1, m2, b] = [rng.int(2, 5), rng.int(6, 9), rng.int(1, 12)];
    if (!hard) {
      const m3 = m1 + 1 === m2 ? m1 - 1 : m1 + 1;
      return words(
        rng,
        t(
          `Which line is the steepest: $y = ${m1}x + ${b}$, $y = -${m2}x + ${b}$, $y = \\frac{1}{${m1}}x$ or $y = ${m3}x - ${b}$?`,
          `哪条直线最陡：$y = ${m1}x + ${b}$，$y = -${m2}x + ${b}$，$y = \\frac{1}{${m1}}x$，还是 $y = ${m3}x - ${b}$？`,
        ),
        t(`$y = -${m2}x + ${b}$`, `$y = -${m2}x + ${b}$`),
        [
          t(`$y = ${m1}x + ${b}$`, `$y = ${m1}x + ${b}$`),
          t(`$y = \\frac{1}{${m1}}x$`, `$y = \\frac{1}{${m1}}x$`),
          t(`$y = ${m3}x - ${b}$`, `$y = ${m3}x - ${b}$`),
        ],
        worked(
          [
            step(
              "List the slopes",
              "列出斜率",
              `The slopes are $${m1}$, $-${m2}$, $\\frac{1}{${m1}}$ and $${m3}$.`,
              `斜率分别是 $${m1}$，$-${m2}$，$\\frac{1}{${m1}}$ 和 $${m3}$。`,
            ),
            step(
              "Compare sizes",
              "比较大小",
              `Steepness is the size of the slope, whatever its sign: the sizes are $${m1}$, $${m2}$, $\\frac{1}{${m1}}$ and $${m3}$, and $${m2}$ is the largest.`,
              `陡峭程度看斜率的大小，不论正负：大小分别是 $${m1}$，$${m2}$，$\\frac{1}{${m1}}$ 和 $${m3}$，其中 $${m2}$ 最大。`,
            ),
          ],
          t(
            `For each step of $1$ in $x$, $y = -${m2}x + ${b}$ changes by $${m2}$, more than any other line; it falls rather than rises, but it falls the fastest.`,
            `$x$ 每增加 $1$，$y = -${m2}x + ${b}$ 变化 $${m2}$，比其他直线都多；它是下降而不是上升，但下降得最快。`,
          ),
          [
            t(`This slope has size $${m1}$, less than $${m2}$.`, `这条直线斜率的大小是 $${m1}$，小于 $${m2}$。`),
            t(
              `This slope, $\\frac{1}{${m1}}$, is less than $1$, so this line is the flattest.`,
              `这条直线的斜率 $\\frac{1}{${m1}}$ 小于 $1$，所以它最平缓。`,
            ),
            t(
              `This is the largest positive slope, but $-${m2}$ has a larger size, $${m2}$.`,
              `这是最大的正斜率，但 $-${m2}$ 的大小 $${m2}$ 更大。`,
            ),
          ],
        ),
      );
    }
    const sum = Q.of(m1 * m1 - 1, m1).toLatex();
    return ask(
      rng,
      `What is the slope of a line perpendicular to $y = ${m1}x + ${b}$, plus the slope of a line parallel to it?`,
      `与 $y = ${m1}x + ${b}$ 垂直的直线的斜率，加上与它平行的直线的斜率，等于多少？`,
      Q.of(m1 * m1 - 1, m1),
      [Q.of(m1 * m1 + 1, m1), 2 * m1, 0, Q.of(-1, m1)],
      worked(
        [
          step("Find the parallel slope", "求平行线的斜率", `Parallel lines have the same slope, $${m1}$.`, `平行线斜率相同，为 $${m1}$。`),
          step(
            "Find the perpendicular slope",
            "求垂直线的斜率",
            `Perpendicular slopes are negative reciprocals: $-\\frac{1}{${m1}}$.`,
            `互相垂直的直线斜率互为负倒数：$-\\frac{1}{${m1}}$。`,
          ),
          step(
            "Add",
            "相加",
            `$${m1} - \\frac{1}{${m1}} = \\frac{${m1 * m1}}{${m1}} - \\frac{1}{${m1}} = ${sum}$.`,
            `$${m1} - \\frac{1}{${m1}} = \\frac{${m1 * m1}}{${m1}} - \\frac{1}{${m1}} = ${sum}$。`,
          ),
        ],
        t(
          `$${m1} \\cdot \\left(-\\frac{1}{${m1}}\\right) = -1$, as perpendicular slopes must give, and $${sum} + \\frac{1}{${m1}} = \\frac{${m1 * m1}}{${m1}} = ${m1}$.`,
          `$${m1} \\cdot \\left(-\\frac{1}{${m1}}\\right) = -1$，符合垂直斜率的要求，而且 $${sum} + \\frac{1}{${m1}} = \\frac{${m1 * m1}}{${m1}} = ${m1}$。`,
        ),
        [
          t(
            `This uses $+\\frac{1}{${m1}}$; a perpendicular slope is the negative reciprocal.`,
            `这里用了 $+\\frac{1}{${m1}}$；垂直线的斜率是负倒数。`,
          ),
          t(
            `This uses $${m1}$ for both lines; a perpendicular line has slope $-\\frac{1}{${m1}}$.`,
            `这里两条直线都用了 $${m1}$；垂直线的斜率是 $-\\frac{1}{${m1}}$。`,
          ),
          t(
            `This adds $${m1}$ and $-${m1}$; the perpendicular slope is the negative reciprocal, not just the opposite.`,
            `这里把 $${m1}$ 与 $-${m1}$ 相加；垂直线的斜率是负倒数，不只是相反数。`,
          ),
          t(
            `This is the perpendicular slope alone; the parallel slope $${m1}$ still has to be added.`,
            `这只是垂直线的斜率；还要加上平行线的斜率 $${m1}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Finding a Point on a Line", "求直线上的点", ["identifying-solutions-to-linear-equations"], (rng, hard) => {
    const [m, b, x, k] = [rng.int(2, 9), rng.nonZero(-9, 9), rng.nonZero(-9, 9), rng.int(1, 5)];
    const y = m * x + b;
    if (!hard)
      return ask(
        rng,
        `Which point lies on the line $y = ${m}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}$?`,
        `哪个点在直线 $y = ${m}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ 上？`,
        `(${x}, ${m * x + b})`,
        [`(${x}, ${m * x - b})`, `(${m * x + b}, ${x})`, `(${x}, ${m * x + b + 1})`, `(${x + 1}, ${m * x + b})`],
        worked(
          [
            step(
              "Substitute each x",
              "代入 x",
              `A point lies on the line when its $y$ equals $${m}x ${sg(b)}$ at its $x$. For $x = ${x}$: $${m} \\cdot ${pn(x)} ${sg(b)} = ${y}$.`,
              `一个点在直线上，当且仅当它的 $y$ 等于它的 $x$ 处的 $${m}x ${sg(b)}$。$x = ${x}$ 时：$${m} \\cdot ${pn(x)} ${sg(b)} = ${y}$。`,
            ),
            step("Match the point", "对应点", `So $(${x}, ${y})$ is on the line.`, `所以 $(${x}, ${y})$ 在直线上。`),
          ],
          t(`$${y} = ${m} \\cdot ${pn(x)} ${sg(b)}$ holds.`, `$${y} = ${m} \\cdot ${pn(x)} ${sg(b)}$ 成立。`),
          [
            t(
              `This subtracts the intercept where the equation adds it, or adds it where the equation subtracts it.`,
              `这里把截距的符号弄反了。`,
            ),
            t(
              `This swaps the coordinates; at $x = ${y}$ the line gives $y = ${m * y + b}$.`,
              `这里把坐标交换了；$x = ${y}$ 时直线给出 $y = ${m * y + b}$。`,
            ),
            t(`At $x = ${x}$ the line gives $y = ${y}$, not $${y + 1}$.`, `$x = ${x}$ 时直线给出 $y = ${y}$，不是 $${y + 1}$。`),
            t(`At $x = ${x + 1}$ the line gives $y = ${y + m}$, not $${y}$.`, `$x = ${x + 1}$ 时直线给出 $y = ${y + m}$，不是 $${y}$。`),
          ],
        ),
      );
    const y1 = m * (x + k) + b;
    return ask(
      rng,
      `The point $(${x}, c)$ lies on the line through $(${x + k}, ${m * (x + k) + b})$ with slope $${m}$. What is $c$?`,
      `点 $(${x}, c)$ 在经过 $(${x + k}, ${m * (x + k) + b})$、斜率为 $${m}$ 的直线上。$c$ 是多少？`,
      m * x + b,
      [m * (x + k) + b + m * k, m * x, m * (x + k) + b - k, m * x + b + 1],
      worked(
        [
          step(
            "Find the run",
            "求水平变化",
            `From $x = ${x + k}$ to $x = ${x}$ is $${k}$ to the left.`,
            `从 $x = ${x + k}$ 到 $x = ${x}$ 是向左 $${k}$。`,
          ),
          step(
            "Find the change in y",
            "求 y 的变化",
            `With slope $${m}$, moving $${k}$ left lowers $y$ by $${m} \\cdot ${k} = ${m * k}$.`,
            `斜率为 $${m}$，向左移 $${k}$，$y$ 减少 $${m} \\cdot ${k} = ${m * k}$。`,
          ),
          step("Subtract", "相减", `$c = ${y1} - ${m * k} = ${y}$.`, `$c = ${y1} - ${m * k} = ${y}$。`),
        ],
        t(
          `From $(${x}, ${y})$ to $(${x + k}, ${y1})$ the rise is $${m * k}$ over a run of $${k}$, and $${m * k} \\div ${k} = ${m}$.`,
          `从 $(${x}, ${y})$ 到 $(${x + k}, ${y1})$，竖直变化 $${m * k}$，水平变化 $${k}$，而 $${m * k} \\div ${k} = ${m}$。`,
        ),
        [
          t(
            `This raises $y$; moving left on a line with positive slope lowers it.`,
            `这里让 $y$ 增大了；在斜率为正的直线上向左移，$y$ 减小。`,
          ),
          t(`This is only the slope times $${x}$; the line also has an intercept of $${b}$.`, `这只是斜率乘 $${x}$；直线还有截距 $${b}$。`),
          t(
            `This lowers $y$ by the run, $${k}$; it drops by the slope times the run, $${m * k}$.`,
            `这里让 $y$ 减少了水平变化 $${k}$；应减少斜率乘水平变化，即 $${m * k}$。`,
          ),
          t(`This is one more than $${y}$.`, `这比 $${y}$ 多 $1$。`),
        ],
      ),
    );
  }),
  spec(
    "Placing Figures in the Coordinate Plane",
    "在坐标平面中放置图形",
    ["finding-areas-and-perimeters-in-the-coordinate-plane", "calculating-areas-of-rectangles-in-the-plane"],
    (rng, hard) => {
      const [x, y, w, h] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(2, 12), rng.int(2, 12)];
      if (!hard)
        return ask(
          rng,
          `Three vertices of a rectangle are $(${x}, ${y})$, $(${x + w}, ${y})$ and $(${x + w}, ${y + h})$. What is the fourth vertex?`,
          `长方形三个顶点是 $(${x}, ${y})$，$(${x + w}, ${y})$，$(${x + w}, ${y + h})$。第四个顶点是什么？`,
          `(${x}, ${y + h})`,
          [`(${x + w}, ${y + 2 * h})`, `(${x + w + w}, ${y + h})`, `(${y + h}, ${x})`, `(${x - w}, ${y + h})`],
          worked(
            [
              step(
                "Find the sides",
                "找出边",
                `$(${x}, ${y})$ to $(${x + w}, ${y})$ is a horizontal side, and $(${x + w}, ${y})$ to $(${x + w}, ${y + h})$ a vertical one.`,
                `$(${x}, ${y})$ 到 $(${x + w}, ${y})$ 是水平边，$(${x + w}, ${y})$ 到 $(${x + w}, ${y + h})$ 是竖直边。`,
              ),
              step(
                "Complete the rectangle",
                "补全长方形",
                `The fourth vertex lies straight above $(${x}, ${y})$ and level with $(${x + w}, ${y + h})$: it shares $x = ${x}$ with the first and $y = ${y + h}$ with the third, giving $(${x}, ${y + h})$.`,
                `第四个顶点在 $(${x}, ${y})$ 正上方，与 $(${x + w}, ${y + h})$ 同高：它的 $x = ${x}$ 与第一个点相同，$y = ${y + h}$ 与第三个点相同，即 $(${x}, ${y + h})$。`,
              ),
            ],
            t(
              `The sides from $(${x}, ${y + h})$ are $${w}$ across to $(${x + w}, ${y + h})$ and $${h}$ down to $(${x}, ${y})$, matching the opposite sides.`,
              `从 $(${x}, ${y + h})$ 出发，水平到 $(${x + w}, ${y + h})$ 是 $${w}$，竖直到 $(${x}, ${y})$ 是 $${h}$，与对边相等。`,
            ),
            [
              t(
                `This continues the vertical side upward instead of closing the rectangle.`,
                `这里把竖直边继续向上延长了，而没有闭合长方形。`,
              ),
              t(
                `This continues the top side to the right instead of going back to $x = ${x}$.`,
                `这里把上边继续向右延长了，而没有回到 $x = ${x}$。`,
              ),
              t(`This swaps the coordinates of $(${x}, ${y + h})$.`, `这里把 $(${x}, ${y + h})$ 的坐标交换了。`),
              t(
                `This goes $${w}$ to the left of $x = ${x}$, outside the rectangle.`,
                `这里走到了 $x = ${x}$ 左边 $${w}$ 处，在长方形之外。`,
              ),
            ],
          ),
          rectPlot(x, y, w, h, true),
        );
      return ask(
        rng,
        `A rectangle has vertices $(${x}, ${y})$, $(${x + w}, ${y})$, $(${x + w}, ${y + h})$ and $(${x}, ${y + h})$. What is its area?`,
        `长方形的顶点是 $(${x}, ${y})$，$(${x + w}, ${y})$，$(${x + w}, ${y + h})$，$(${x}, ${y + h})$。面积是多少？`,
        w * h,
        [2 * (w + h), w + h, w * h + w, (x + w) * (y + h) === w * h ? w * h + 1 : (x + w) * (y + h)],
        worked(
          [
            step("Find the width", "求宽", `$${x + w} - ${pn(x)} = ${w}$.`, `$${x + w} - ${pn(x)} = ${w}$。`),
            step("Find the height", "求高", `$${y + h} - ${pn(y)} = ${h}$.`, `$${y + h} - ${pn(y)} = ${h}$。`),
            step("Multiply", "相乘", `$${w} \\cdot ${h} = ${w * h}$.`, `$${w} \\cdot ${h} = ${w * h}$。`),
          ],
          t(
            `The rectangle holds $${h}$ rows of $${w}$ unit squares: $${w * h}$ in all.`,
            `长方形内有 $${h}$ 行、每行 $${w}$ 个单位正方形：共 $${w * h}$ 个。`,
          ),
          [
            t(`This is the perimeter, not the area.`, `这是周长，不是面积。`),
            t(`This adds the width and the height; area multiplies them.`, `这里把宽和高相加了；面积是相乘。`),
            t(`This is $${w}$ more than $${w} \\cdot ${h}$.`, `这比 $${w} \\cdot ${h}$ 多 $${w}$。`),
            (x + w) * (y + h) === w * h
              ? t(`This is one more than $${w * h}$.`, `这比 $${w * h}$ 多 $1$。`)
              : t(`This multiplies the coordinates of a vertex; use the side lengths instead.`, `这里把一个顶点的坐标相乘了；应当用边长。`),
          ],
        ),
        rectPlot(x, y, w, h, false),
      );
    },
  ),
  spec("Locating Points in the Coordinate Plane", "在坐标平面中确定点的位置", ["the-coordinate-plane"], (rng, hard) => {
    const [x, y, a, b] = [rng.int(1, 12), rng.int(1, 12), rng.int(1, 9), rng.int(1, 9)];
    const quadrant = rng.int(1, 4);
    const sx = quadrant === 1 || quadrant === 4 ? x : -x;
    const sy = quadrant === 1 || quadrant === 2 ? y : -y;
    const names = [t("Quadrant I", "第一象限"), t("Quadrant II", "第二象限"), t("Quadrant III", "第三象限"), t("Quadrant IV", "第四象限")];
    const signs = [
      t("both coordinates positive", "两个坐标都为正"),
      t("negative $x$ and positive $y$", "$x$ 为负、$y$ 为正"),
      t("both coordinates negative", "两个坐标都为负"),
      t("positive $x$ and negative $y$", "$x$ 为正、$y$ 为负"),
    ];
    const sign = (i: number) => signs[i] ?? t("", "");
    if (!hard)
      return words(
        rng,
        t(`In which quadrant does $(${sx}, ${sy})$ lie?`, `$(${sx}, ${sy})$ 在哪个象限？`),
        names[quadrant - 1] ?? t("", ""),
        names.filter((_, i) => i !== quadrant - 1),
        worked(
          [
            step(
              "Read the signs",
              "看正负",
              `The $x$-coordinate $${sx}$ is ${sx > 0 ? "positive" : "negative"}, and the $y$-coordinate $${sy}$ is ${sy > 0 ? "positive" : "negative"}.`,
              `$x$ 坐标 $${sx}$ 为${sx > 0 ? "正" : "负"}，$y$ 坐标 $${sy}$ 为${sy > 0 ? "正" : "负"}。`,
            ),
            step(
              "Match the quadrant",
              "对应象限",
              `The quadrants are numbered counterclockwise from the upper right, and the one with ${sign(quadrant - 1).en} is ${names[quadrant - 1]?.en}.`,
              `象限从右上方开始按逆时针编号，${sign(quadrant - 1)["zh-CN"]}的是${names[quadrant - 1]?.["zh-CN"]}。`,
            ),
          ],
          t(
            `From the origin, $(${sx}, ${sy})$ is $${x}$ to the ${sx > 0 ? "right" : "left"} and $${y}$ ${sy > 0 ? "up" : "down"}, which is the ${sx > 0 ? "right" : "left"} ${sy > 0 ? "upper" : "lower"} part of the plane.`,
            `从原点出发，$(${sx}, ${sy})$ 在${sx > 0 ? "右" : "左"}方 $${x}$、${sy > 0 ? "上" : "下"}方 $${y}$ 处，位于平面的${sx > 0 ? "右" : "左"}${sy > 0 ? "上" : "下"}部分。`,
          ),
          [0, 1, 2, 3]
            .filter((i) => i !== quadrant - 1)
            .map((i) => t(`${names[i]?.en} has ${sign(i).en}.`, `${names[i]?.["zh-CN"]}是${sign(i)["zh-CN"]}。`)),
        ),
      );
    return ask(
      rng,
      `A point starts at $(${sx}, ${sy})$, moves $${a}$ units left and then $${b}$ units up. What are its new coordinates?`,
      `一个点从 $(${sx}, ${sy})$ 出发，向左移 $${a}$ 个单位，再向上移 $${b}$ 个单位。新坐标是什么？`,
      `(${sx - a}, ${sy + b})`,
      [`(${sx + a}, ${sy + b})`, `(${sx - a}, ${sy - b})`, `(${sx + b}, ${sy - a})`, `(${sy + b}, ${sx - a})`, `(${sx + a}, ${sy - b})`],
      worked(
        [
          step("Move left", "向左移", `Left lowers $x$: $${sx} - ${a} = ${sx - a}$.`, `向左使 $x$ 减小：$${sx} - ${a} = ${sx - a}$。`),
          step("Move up", "向上移", `Up raises $y$: $${sy} + ${b} = ${sy + b}$.`, `向上使 $y$ 增大：$${sy} + ${b} = ${sy + b}$。`),
        ],
        t(
          `From $(${sx - a}, ${sy + b})$, moving $${a}$ right and $${b}$ down returns to $(${sx}, ${sy})$.`,
          `从 $(${sx - a}, ${sy + b})$ 向右移 $${a}$、向下移 $${b}$，回到 $(${sx}, ${sy})$。`,
        ),
        [
          t(`This moves right instead of left.`, `这里向右移了，而不是向左。`),
          t(`This moves down instead of up.`, `这里向下移了，而不是向上。`),
          t(
            `This applies each move to the wrong coordinate, and in the wrong direction.`,
            `这里把每次移动用到了另一个坐标上，方向也反了。`,
          ),
          t(`This swaps the $x$- and $y$-coordinates of the answer.`, `这里把答案的 $x$ 坐标和 $y$ 坐标交换了。`),
          t(`This moves right and down, the reverse of both moves.`, `这里向右、向下移了，两次移动都反了。`),
        ],
      ),
    );
  }),
  spec("Finding a Dimension From Volume", "由体积求尺寸", ["volumes-of-cylinders", "volumes-of-right-rectangular-prisms"], (rng, hard) => {
    const [l, w, h, r] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 12), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A rectangular box has a volume of $${l * w * h}$, a length of $${l}$ and a width of $${w}$. What is its height?`,
        `长方体盒子体积 $${l * w * h}$，长 $${l}$，宽 $${w}$。高是多少？`,
        h,
        [l * w, h + 1, l * w * h - l - w, 2 * h],
        worked(
          [
            step(
              "Write the formula",
              "列出公式",
              `$V = lwh$, so $${l} \\cdot ${w} \\cdot h = ${l * w * h}$, that is $${l * w}h = ${l * w * h}$.`,
              `$V = lwh$，所以 $${l} \\cdot ${w} \\cdot h = ${l * w * h}$，即 $${l * w}h = ${l * w * h}$。`,
            ),
            step("Divide", "相除", `$h = ${l * w * h} \\div ${l * w} = ${h}$.`, `$h = ${l * w * h} \\div ${l * w} = ${h}$。`),
          ],
          t(`$${l} \\cdot ${w} \\cdot ${h} = ${l * w * h}$.`, `$${l} \\cdot ${w} \\cdot ${h} = ${l * w * h}$。`),
          [
            t(`This is the area of the base, $${l} \\cdot ${w}$, not the height.`, `这是底面积 $${l} \\cdot ${w}$，不是高。`),
            t(`With height $${h + 1}$ the volume would be $${l * w * (h + 1)}$.`, `高为 $${h + 1}$ 时体积是 $${l * w * (h + 1)}$。`),
            t(
              `This subtracts the length and width from the volume; divide by their product instead.`,
              `这里从体积中减去了长和宽；应当除以它们的积。`,
            ),
            t(`With height $${2 * h}$ the volume would be $${2 * l * w * h}$.`, `高为 $${2 * h}$ 时体积是 $${2 * l * w * h}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `A cylinder has a volume of $${r * r * h}\\pi$ and a radius of $${r}$. What is its height?`,
      `圆柱体积 $${r * r * h}\\pi$，半径 $${r}$。高是多少？`,
      h,
      [r * h, 2 * h, h + r, r * r * h],
      worked(
        [
          step(
            "Write the formula",
            "列出公式",
            `$V = \\pi r^2 h$, so $\\pi \\cdot ${r}^2 \\cdot h = ${r * r * h}\\pi$, that is $${r * r}\\pi h = ${r * r * h}\\pi$.`,
            `$V = \\pi r^2 h$，所以 $\\pi \\cdot ${r}^2 \\cdot h = ${r * r * h}\\pi$，即 $${r * r}\\pi h = ${r * r * h}\\pi$。`,
          ),
          step("Divide", "相除", `$h = ${r * r * h}\\pi \\div ${r * r}\\pi = ${h}$.`, `$h = ${r * r * h}\\pi \\div ${r * r}\\pi = ${h}$。`),
        ],
        t(
          `$\\pi \\cdot ${r}^2 \\cdot ${h} = ${r * r} \\cdot ${h}\\pi = ${r * r * h}\\pi$.`,
          `$\\pi \\cdot ${r}^2 \\cdot ${h} = ${r * r} \\cdot ${h}\\pi = ${r * r * h}\\pi$。`,
        ),
        [
          t(
            `This divides by $${r}\\pi$ instead of $${r}^2\\pi$; the radius is squared.`,
            `这里除以了 $${r}\\pi$，而不是 $${r}^2\\pi$；半径要平方。`,
          ),
          t(`With height $${2 * h}$ the volume would be $${2 * r * r * h}\\pi$.`, `高为 $${2 * h}$ 时体积是 $${2 * r * r * h}\\pi$。`),
          t(
            `This adds the radius to the height; divide the volume by $\\pi r^2$ instead.`,
            `这里把半径加到了高上；应当用体积除以 $\\pi r^2$。`,
          ),
          t(`This is the volume divided by $\\pi$, not yet divided by $${r}^2$.`, `这是体积除以 $\\pi$，还没有除以 $${r}^2$。`),
        ],
      ),
    );
  }),
  spec("Converting Volume in Context", "在情境中换算体积", ["converting-units-of-volume-to-smaller-units"], (rng, hard) => {
    const [a, b, c, rate] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 9), rng.int(2, 8)];
    const V = a * b * c;
    if (!hard)
      return ask(
        rng,
        `A box measures $${a}$ feet by $${b}$ feet by $${c}$ feet. What is its volume in cubic yards? ($1$ yard $= 3$ feet)`,
        `盒子长宽高为 $${a}$ 英尺、$${b}$ 英尺、$${c}$ 英尺。体积是多少立方码？（$1$ 码 $= 3$ 英尺）`,
        Q.of(a * b * c, 27),
        [Q.of(a * b * c, 3), Q.of(a * b * c, 9), a * b * c, 27 * a * b * c],
        worked(
          [
            step(
              "Find the cubic feet",
              "求立方英尺数",
              `$${a} \\cdot ${b} \\cdot ${c} = ${V}$ cubic feet.`,
              `$${a} \\cdot ${b} \\cdot ${c} = ${V}$ 立方英尺。`,
            ),
            step(
              "Find the cubic feet in a cubic yard",
              "求一立方码的立方英尺数",
              `A cubic yard is $3$ feet on each of its three edges: $3^3 = 27$ cubic feet.`,
              `一立方码的三条棱都是 $3$ 英尺：$3^3 = 27$ 立方英尺。`,
            ),
            step(
              "Divide",
              "相除",
              `$\\frac{${V}}{27} = ${Q.of(V, 27).toLatex()}$ cubic yards.`,
              `$\\frac{${V}}{27} = ${Q.of(V, 27).toLatex()}$ 立方码。`,
            ),
          ],
          t(
            `In yards the box measures $\\frac{${a}}{3}$ by $\\frac{${b}}{3}$ by $\\frac{${c}}{3}$, and $\\frac{${a} \\cdot ${b} \\cdot ${c}}{3 \\cdot 3 \\cdot 3} = \\frac{${V}}{27}$.`,
            `以码为单位，盒子长宽高为 $\\frac{${a}}{3}$、$\\frac{${b}}{3}$、$\\frac{${c}}{3}$，而 $\\frac{${a} \\cdot ${b} \\cdot ${c}}{3 \\cdot 3 \\cdot 3} = \\frac{${V}}{27}$。`,
          ),
          [
            t(
              `This divides by $3$ once; each of the three dimensions shrinks by $3$, so divide by $27$.`,
              `这里只除了一次 $3$；三个方向都要除以 $3$，所以除以 $27$。`,
            ),
            t(
              `This divides by $9$, which converts square feet to square yards; volume needs $27$.`,
              `这里除以 $9$，那是平方英尺换平方码；体积要用 $27$。`,
            ),
            t(`This is the volume in cubic feet, not yet converted.`, `这是以立方英尺计的体积，还没有换算。`),
            t(
              `This multiplies by $27$; a cubic yard is larger than a cubic foot, so there are fewer of them.`,
              `这里乘了 $27$；立方码比立方英尺大，所以个数更少。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `A trench is $${a}$ yards long, $${b}$ yards wide and $${c}$ yards deep. Removing dirt costs $\\$${rate}$ per cubic foot. What is the total cost, in dollars?`,
      `沟长 $${a}$ 码、宽 $${b}$ 码、深 $${c}$ 码。清运泥土每立方英尺 $${rate}$ 美元。总费用是多少美元？`,
      27 * a * b * c * rate,
      [a * b * c * rate, 3 * a * b * c * rate, 9 * a * b * c * rate, 27 * a * b * c],
      worked(
        [
          step(
            "Find the cubic yards",
            "求立方码数",
            `$${a} \\cdot ${b} \\cdot ${c} = ${V}$ cubic yards.`,
            `$${a} \\cdot ${b} \\cdot ${c} = ${V}$ 立方码。`,
          ),
          step(
            "Convert to cubic feet",
            "换算成立方英尺",
            `A cubic yard is $3^3 = 27$ cubic feet, so $${V} \\cdot 27 = ${27 * V}$ cubic feet.`,
            `一立方码是 $3^3 = 27$ 立方英尺，所以 $${V} \\cdot 27 = ${27 * V}$ 立方英尺。`,
          ),
          step(
            "Find the cost",
            "求费用",
            `$${27 * V} \\cdot ${rate} = ${27 * V * rate}$ dollars.`,
            `$${27 * V} \\cdot ${rate} = ${27 * V * rate}$ 美元。`,
          ),
        ],
        t(
          `In feet the trench measures $${3 * a}$ by $${3 * b}$ by $${3 * c}$, and $${3 * a} \\cdot ${3 * b} \\cdot ${3 * c} = ${27 * V}$ cubic feet.`,
          `以英尺为单位，沟长宽深为 $${3 * a}$、$${3 * b}$、$${3 * c}$，而 $${3 * a} \\cdot ${3 * b} \\cdot ${3 * c} = ${27 * V}$ 立方英尺。`,
        ),
        [
          t(
            `This prices cubic yards at the rate per cubic foot; convert to cubic feet first.`,
            `这里按每立方英尺的价格计算了立方码；应先换算成立方英尺。`,
          ),
          t(
            `This multiplies by $3$ once; each of the three dimensions grows by $3$, so multiply by $27$.`,
            `这里只乘了一次 $3$；三个方向都要乘 $3$，所以乘 $27$。`,
          ),
          t(
            `This multiplies by $9$, which converts square yards to square feet; volume needs $27$.`,
            `这里乘了 $9$，那是平方码换平方英尺；体积要用 $27$。`,
          ),
          t(
            `This is the volume in cubic feet, not yet multiplied by the rate of $\\$${rate}$.`,
            `这是以立方英尺计的体积，还没有乘以单价 $${rate}$ 美元。`,
          ),
        ],
      ),
    );
  }),
  spec("Packing Congruent Solids", "装填全等的立体", ["packing-rectangular-boxes"], (rng, hard) => {
    const [a, b, c, s] = [rng.int(2, 6), rng.int(2, 6), rng.int(2, 6), rng.int(2, 4)];
    if (!hard)
      return ask(
        rng,
        `How many cubes with edge $${s}$ inches fit in a box measuring $${a * s}$ by $${b * s}$ by $${c * s}$ inches?`,
        `长宽高为 $${a * s}$、$${b * s}$、$${c * s}$ 英寸的盒子能装多少个棱长 $${s}$ 英寸的立方体？`,
        a * b * c,
        [a * b * c * s, a + b + c, (a + 1) * b * c, a * b * c + s],
        worked(
          [
            step(
              "Count along each edge",
              "数每条棱上的个数",
              `$${a * s} \\div ${s} = ${a}$, $${b * s} \\div ${s} = ${b}$ and $${c * s} \\div ${s} = ${c}$ cubes fit along the three edges.`,
              `三条棱上分别能放 $${a * s} \\div ${s} = ${a}$、$${b * s} \\div ${s} = ${b}$、$${c * s} \\div ${s} = ${c}$ 个立方体。`,
            ),
            step("Multiply", "相乘", `$${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$.`, `$${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$。`),
          ],
          t(
            `The box holds $${a * s * b * s * c * s}$ cubic inches and each cube $${s}^3 = ${s ** 3}$, and $${a * s * b * s * c * s} \\div ${s ** 3} = ${a * b * c}$; the cubes fill the box exactly.`,
            `盒子容积 $${a * s * b * s * c * s}$ 立方英寸，每个立方体 $${s}^3 = ${s ** 3}$，而 $${a * s * b * s * c * s} \\div ${s ** 3} = ${a * b * c}$；立方体正好填满盒子。`,
          ),
          [
            t(
              `This multiplies by the edge $${s}$ as well; count cubes, not inches.`,
              `这里还乘了棱长 $${s}$；要数的是立方体个数，不是英寸。`,
            ),
            t(
              `This adds the counts along the edges; the cubes fill a solid block, so multiply.`,
              `这里把各棱上的个数相加了；立方体排成实心的块，应当相乘。`,
            ),
            t(
              `This puts one cube too many along the first edge; $${a * s} \\div ${s} = ${a}$.`,
              `这里第一条棱上多放了一个；$${a * s} \\div ${s} = ${a}$。`,
            ),
            t(`This adds the edge length $${s}$ to the count.`, `这里把棱长 $${s}$ 加到了个数上。`),
          ],
        ),
      );
    const vol = (a * s + 1) * (b * s + 1) * c * s;
    const naive = Math.floor(vol / s ** 3);
    return ask(
      rng,
      `A box measures $${a * s + 1}$ by $${b * s + 1}$ by $${c * s}$ inches. How many whole cubes with edge $${s}$ inches can be packed in it?`,
      `盒子长宽高为 $${a * s + 1}$、$${b * s + 1}$、$${c * s}$ 英寸。最多能装多少个棱长 $${s}$ 英寸的完整立方体？`,
      a * b * c,
      [
        (a + 1) * (b + 1) * c,
        (a + 1) * b * c,
        Math.floor(((a * s + 1) * (b * s + 1) * c * s) / s ** 3) === a * b * c
          ? a * b * c + 1
          : Math.floor(((a * s + 1) * (b * s + 1) * c * s) / s ** 3),
        a * b * (c + 1),
      ],
      worked(
        [
          step(
            "Count along each edge",
            "数每条棱上的个数",
            `$${a * s + 1} \\div ${s}$ is $${a}$ with $1$ inch left over, $${b * s + 1} \\div ${s}$ is $${b}$ with $1$ left over, and $${c * s} \\div ${s} = ${c}$.`,
            `$${a * s + 1} \\div ${s}$ 得 $${a}$ 余 $1$ 英寸，$${b * s + 1} \\div ${s}$ 得 $${b}$ 余 $1$，$${c * s} \\div ${s} = ${c}$。`,
          ),
          step(
            "Drop the leftovers",
            "舍去余下的部分",
            `A gap of $1$ inch is too narrow for a cube of edge $${s}$, so only whole counts are used.`,
            `$1$ 英寸的空隙放不下棱长 $${s}$ 的立方体，所以只取整数个。`,
          ),
          step("Multiply", "相乘", `$${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$.`, `$${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$。`),
        ],
        t(
          `The $${a * b * c}$ cubes fill a block of $${a * s}$ by $${b * s}$ by $${c * s}$ inches, which fits in the box, while one more along any edge would need $${(a + 1) * s}$, $${(b + 1) * s}$ or $${(c + 1) * s}$ inches.`,
          `这 $${a * b * c}$ 个立方体组成 $${a * s}$ 乘 $${b * s}$ 乘 $${c * s}$ 英寸的块，能放进盒子；任何一条棱上再多放一个，就需要 $${(a + 1) * s}$、$${(b + 1) * s}$ 或 $${(c + 1) * s}$ 英寸。`,
        ),
        [
          t(
            `This rounds the first two counts up; the leftover inch cannot hold a cube.`,
            `这里把前两个个数向上取整了；余下的 $1$ 英寸放不下立方体。`,
          ),
          t(
            `This rounds the first count up; $${a + 1}$ cubes need $${(a + 1) * s}$ inches, more than $${a * s + 1}$.`,
            `这里把第一个个数向上取整了；$${a + 1}$ 个立方体需要 $${(a + 1) * s}$ 英寸，超过 $${a * s + 1}$。`,
          ),
          naive === a * b * c
            ? t(`This is one more than $${a * b * c}$.`, `这比 $${a * b * c}$ 多 $1$。`)
            : t(
                `This divides the volumes, $${vol} \\div ${s ** 3}$, which counts the wasted space as if it could be cut into cubes.`,
                `这里把体积相除，$${vol} \\div ${s ** 3}$，相当于把用不上的空间也切成了立方体。`,
              ),
          t(
            `This puts one cube too many along the third edge; $${c * s} \\div ${s} = ${c}$.`,
            `这里第三条棱上多放了一个；$${c * s} \\div ${s} = ${c}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Identifying Features of a Solid", "判断立体的特征", ["composite-solids"], (rng, hard) => {
    const n = rng.int(3, 30);
    if (!hard)
      return ask(
        rng,
        `How many faces, edges and vertices does a prism have if its bases are $${n}$-sided polygons?`,
        `底面是 $${n}$ 边形的棱柱有多少个面、棱和顶点？`,
        `${n + 2} \\text{ faces}, ${3 * n} \\text{ edges}, ${2 * n} \\text{ vertices}`,
        [
          `${n} \\text{ faces}, ${3 * n} \\text{ edges}, ${2 * n} \\text{ vertices}`,
          `${n + 2} \\text{ faces}, ${2 * n} \\text{ edges}, ${2 * n} \\text{ vertices}`,
          `${n + 1} \\text{ faces}, ${2 * n} \\text{ edges}, ${n + 1} \\text{ vertices}`,
          `${n + 2} \\text{ faces}, ${3 * n} \\text{ edges}, ${n} \\text{ vertices}`,
        ],
        worked(
          [
            step(
              "Count the faces",
              "数面",
              `Two bases and $${n}$ side faces: $${n} + 2 = ${n + 2}$.`,
              `两个底面加 $${n}$ 个侧面：$${n} + 2 = ${n + 2}$。`,
            ),
            step(
              "Count the edges",
              "数棱",
              `Each base has $${n}$ edges, and $${n}$ more join the bases: $${n} + ${n} + ${n} = ${3 * n}$.`,
              `每个底面有 $${n}$ 条棱，另有 $${n}$ 条连接两个底面：$${n} + ${n} + ${n} = ${3 * n}$。`,
            ),
            step(
              "Count the vertices",
              "数顶点",
              `Each base has $${n}$ corners: $2 \\cdot ${n} = ${2 * n}$.`,
              `每个底面有 $${n}$ 个角：$2 \\cdot ${n} = ${2 * n}$。`,
            ),
          ],
          t(
            `Euler's formula for a solid like this holds: $V - E + F = ${2 * n} - ${3 * n} + ${n + 2} = 2$.`,
            `这类立体满足欧拉公式：$V - E + F = ${2 * n} - ${3 * n} + ${n + 2} = 2$。`,
          ),
          [
            t(`This counts only the side faces; the two bases are faces too.`, `这里只数了侧面；两个底面也是面。`),
            t(
              `This counts only the edges of the two bases; $${n}$ more edges join them.`,
              `这里只数了两个底面的棱；还有 $${n}$ 条棱连接它们。`,
            ),
            t(`These are the counts for a pyramid with that base, not a prism.`, `这是同样底面的棱锥的数目，不是棱柱。`),
            t(
              `This counts the corners of only one base; the other base has $${n}$ more.`,
              `这里只数了一个底面的角；另一个底面还有 $${n}$ 个。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `How many faces, edges and vertices does a pyramid have if its base is ${article(n)} $${n}$-sided polygon?`,
      `底面是 $${n}$ 边形的棱锥有多少个面、棱和顶点？`,
      `${n + 1} \\text{ faces}, ${2 * n} \\text{ edges}, ${n + 1} \\text{ vertices}`,
      [
        `${n} \\text{ faces}, ${2 * n} \\text{ edges}, ${n + 1} \\text{ vertices}`,
        `${n + 1} \\text{ faces}, ${3 * n} \\text{ edges}, ${n + 1} \\text{ vertices}`,
        `${n + 2} \\text{ faces}, ${3 * n} \\text{ edges}, ${2 * n} \\text{ vertices}`,
        `${n + 1} \\text{ faces}, ${2 * n} \\text{ edges}, ${n} \\text{ vertices}`,
      ],
      worked(
        [
          step(
            "Count the faces",
            "数面",
            `The base and $${n}$ triangles: $${n} + 1 = ${n + 1}$.`,
            `底面加 $${n}$ 个三角形：$${n} + 1 = ${n + 1}$。`,
          ),
          step(
            "Count the edges",
            "数棱",
            `The base has $${n}$ edges, and $${n}$ more run up to the apex: $${n} + ${n} = ${2 * n}$.`,
            `底面有 $${n}$ 条棱，另有 $${n}$ 条通向顶点：$${n} + ${n} = ${2 * n}$。`,
          ),
          step(
            "Count the vertices",
            "数顶点",
            `The base has $${n}$ corners, plus the apex: $${n} + 1 = ${n + 1}$.`,
            `底面有 $${n}$ 个角，再加顶点：$${n} + 1 = ${n + 1}$。`,
          ),
        ],
        t(
          `Euler's formula holds: $V - E + F = ${n + 1} - ${2 * n} + ${n + 1} = 2$.`,
          `满足欧拉公式：$V - E + F = ${n + 1} - ${2 * n} + ${n + 1} = 2$。`,
        ),
        [
          t(`This counts only the triangular faces; the base is a face too.`, `这里只数了三角形面；底面也是面。`),
          t(
            `This counts $3 \\cdot ${n}$ edges as for a prism; a pyramid has only one base, so $${n} + ${n}$.`,
            `这里像棱柱一样数了 $3 \\cdot ${n}$ 条棱；棱锥只有一个底面，所以是 $${n} + ${n}$。`,
          ),
          t(`These are the counts for a prism with that base, not a pyramid.`, `这是同样底面的棱柱的数目，不是棱锥。`),
          t(`This leaves out the apex, where the triangles meet.`, `这里漏掉了三角形相交的顶点。`),
        ],
      ),
    );
  }),
  spec("Writing Ellipse Equations", "写椭圆方程", ["equations-of-ellipses-centered-at-a-general-point"], (rng, hard) => {
    const [h, k, a] = [rng.nonZero(-9, 9), rng.nonZero(-9, 9), rng.int(3, 9)];
    const b = a + rng.int(1, 5);
    const X = `(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2`;
    const Y = `(y ${k < 0 ? "+" : "-"} ${Math.abs(k)})^2`;
    const X2 = `(x ${h < 0 ? "-" : "+"} ${Math.abs(h)})^2`;
    const Y2 = `(y ${k < 0 ? "-" : "+"} ${Math.abs(k)})^2`;
    const form = t(
      `An ellipse with center $(h, k)$ that extends $p$ horizontally and $q$ vertically is $\\frac{(x - h)^2}{p^2} + \\frac{(y - k)^2}{q^2} = 1$.`,
      `中心为 $(h, k)$、水平伸展 $p$、竖直伸展 $q$ 的椭圆是 $\\frac{(x - h)^2}{p^2} + \\frac{(y - k)^2}{q^2} = 1$。`,
    );
    const swapped = t(
      `This swaps the denominators, which stretches the ellipse $${a}$ horizontally and $${b}$ vertically.`,
      `这里把分母交换了，椭圆就变成水平伸展 $${a}$、竖直伸展 $${b}$。`,
    );
    const signs = t(
      `This flips the signs inside the parentheses, which puts the center at $(${-h}, ${-k})$.`,
      `这里把括号内的符号弄反了，中心就成了 $(${-h}, ${-k})$。`,
    );
    const minus = t(`The minus sign makes this a hyperbola, not an ellipse.`, `减号使它成为双曲线，而不是椭圆。`);
    const check = t(
      `At $x = ${h + b}$, $y = ${k}$: $\\frac{${b}^2}{${b * b}} + 0 = 1$, and at $x = ${h}$, $y = ${k + a}$: $0 + \\frac{${a}^2}{${a * a}} = 1$, so both extreme points lie on the curve.`,
      `$x = ${h + b}$，$y = ${k}$ 时：$\\frac{${b}^2}{${b * b}} + 0 = 1$；$x = ${h}$，$y = ${k + a}$ 时：$0 + \\frac{${a}^2}{${a * a}} = 1$，两个端点都在曲线上。`,
    );
    if (!hard)
      return ask(
        rng,
        `Which equation is an ellipse with center $(${h}, ${k})$ that extends $${b}$ units horizontally and $${a}$ units vertically from its center?`,
        `哪个方程是中心为 $(${h}, ${k})$、从中心水平伸展 $${b}$ 个单位、竖直伸展 $${a}$ 个单位的椭圆？`,
        `\\frac{${X}}{${b * b}} + \\frac{${Y}}{${a * a}} = 1`,
        [
          `\\frac{${X}}{${a * a}} + \\frac{${Y}}{${b * b}} = 1`,
          `\\frac{${X2}}{${b * b}} + \\frac{${Y2}}{${a * a}} = 1`,
          `\\frac{${X}}{${b}} + \\frac{${Y}}{${a}} = 1`,
          `\\frac{${X}}{${b * b}} - \\frac{${Y}}{${a * a}} = 1`,
        ],
        worked(
          [
            step("Recall the form", "回忆标准形式", form.en, form["zh-CN"]),
            step(
              "Substitute",
              "代入",
              `With $h = ${h}$, $k = ${k}$, $p = ${b}$ and $q = ${a}$: $\\frac{${X}}{${b}^2} + \\frac{${Y}}{${a}^2} = 1$.`,
              `取 $h = ${h}$，$k = ${k}$，$p = ${b}$，$q = ${a}$：$\\frac{${X}}{${b}^2} + \\frac{${Y}}{${a}^2} = 1$。`,
            ),
            step(
              "Square the extents",
              "计算平方",
              `$\\frac{${X}}{${b * b}} + \\frac{${Y}}{${a * a}} = 1$.`,
              `$\\frac{${X}}{${b * b}} + \\frac{${Y}}{${a * a}} = 1$。`,
            ),
          ],
          check,
          [
            swapped,
            signs,
            t(
              `The denominators must be the squares of the extents, $${b}^2$ and $${a}^2$.`,
              `分母必须是伸展量的平方 $${b}^2$ 和 $${a}^2$。`,
            ),
            minus,
          ],
        ),
      );
    return ask(
      rng,
      `An ellipse has vertices at $(${h - b}, ${k})$ and $(${h + b}, ${k})$ and one co-vertex at $(${h}, ${k + a})$. Which equation represents it?`,
      `椭圆的顶点在 $(${h - b}, ${k})$ 和 $(${h + b}, ${k})$，一个余顶点在 $(${h}, ${k + a})$。哪个方程表示它？`,
      `\\frac{${X}}{${b * b}} + \\frac{${Y}}{${a * a}} = 1`,
      [
        `\\frac{${X}}{${a * a}} + \\frac{${Y}}{${b * b}} = 1`,
        `\\frac{${X2}}{${b * b}} + \\frac{${Y2}}{${a * a}} = 1`,
        `\\frac{${X}}{${4 * b * b}} + \\frac{${Y}}{${a * a}} = 1`,
        `\\frac{${X}}{${b * b}} - \\frac{${Y}}{${a * a}} = 1`,
      ],
      worked(
        [
          step(
            "Find the center",
            "求中心",
            `The center is the midpoint of the vertices: $\\left(\\frac{${h - b} + ${pn(h + b)}}{2}, ${k}\\right) = (${h}, ${k})$.`,
            `中心是两顶点的中点：$\\left(\\frac{${h - b} + ${pn(h + b)}}{2}, ${k}\\right) = (${h}, ${k})$。`,
          ),
          step(
            "Find the extents",
            "求伸展量",
            `The vertices are $${b}$ from the center horizontally, and the co-vertex $${a}$ vertically.`,
            `顶点到中心的水平距离是 $${b}$，余顶点到中心的竖直距离是 $${a}$。`,
          ),
          step(
            "Write the equation",
            "写出方程",
            `$\\frac{${X}}{${b}^2} + \\frac{${Y}}{${a}^2} = 1$, that is $\\frac{${X}}{${b * b}} + \\frac{${Y}}{${a * a}} = 1$.`,
            `$\\frac{${X}}{${b}^2} + \\frac{${Y}}{${a}^2} = 1$，即 $\\frac{${X}}{${b * b}} + \\frac{${Y}}{${a * a}} = 1$。`,
          ),
        ],
        check,
        [
          swapped,
          signs,
          t(
            `This squares the whole distance between the vertices, $${2 * b}$; the denominator uses the distance from the center, $${b}$.`,
            `这里把两顶点之间的整段距离 $${2 * b}$ 平方了；分母用的是到中心的距离 $${b}$。`,
          ),
          minus,
        ],
      ),
    );
  }),
  spec("Finding Features of an Ellipse", "求椭圆的特征", ["vertices-and-eccentricity-of-ellipses"], (rng, hard) => {
    const [p, q, c] = rng.pick(triples);
    const [h, k, m] = [rng.int(-9, 9), rng.int(-9, 9), rng.int(1, 3)];
    const X = h === 0 ? "x^2" : `(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2`;
    const Y = k === 0 ? "y^2" : `(y ${k < 0 ? "+" : "-"} ${Math.abs(k)})^2`;
    const [A, B, F] = [c * m, q * m, p * m];
    if (!hard)
      return ask(
        rng,
        `What is the center of the ellipse $\\frac{${X}}{${(c * m) ** 2}} + \\frac{${Y}}{${(q * m) ** 2}} = 1$?`,
        `椭圆 $\\frac{${X}}{${(c * m) ** 2}} + \\frac{${Y}}{${(q * m) ** 2}} = 1$ 的中心是什么？`,
        `(${h}, ${k})`,
        [`(${-h}, ${-k})`, `(${k}, ${h})`, `(${c * m}, ${q * m})`, `(${h + 1}, ${k})`, `(${h}, ${k + 1})`],
        worked(
          [
            step(
              "Match the form",
              "对照形式",
              `An ellipse $\\frac{(x - h)^2}{p^2} + \\frac{(y - k)^2}{q^2} = 1$ has center $(h, k)$: the values subtracted from $x$ and $y$.`,
              `椭圆 $\\frac{(x - h)^2}{p^2} + \\frac{(y - k)^2}{q^2} = 1$ 的中心是 $(h, k)$，即从 $x$ 和 $y$ 中减去的值。`,
            ),
            step(
              "Read h and k",
              "读出 h 和 k",
              `$${X === "x^2" ? "x^2 = (x - 0)^2" : `${X} = (x - ${pn(h)})^2`}$ and $${Y === "y^2" ? "y^2 = (y - 0)^2" : `${Y} = (y - ${pn(k)})^2`}$, so the center is $(${h}, ${k})$.`,
              `$${X === "x^2" ? "x^2 = (x - 0)^2" : `${X} = (x - ${pn(h)})^2`}$，$${Y === "y^2" ? "y^2 = (y - 0)^2" : `${Y} = (y - ${pn(k)})^2`}$，所以中心是 $(${h}, ${k})$。`,
            ),
          ],
          t(
            `At $(${h}, ${k})$ both squares are $0$, the smallest they can be, and the ellipse is symmetric about that point.`,
            `在 $(${h}, ${k})$ 处两个平方都等于 $0$，取到最小值，椭圆关于这一点对称。`,
          ),
          [
            t(
              `This takes the signs as written; the center uses the values subtracted, so the signs flip.`,
              `这里直接照抄了符号；中心取的是被减去的值，所以符号相反。`,
            ),
            t(`This swaps the coordinates; $x$ goes with $${h}$.`, `这里把坐标交换了；$x$ 对应 $${h}$。`),
            t(
              `These are the horizontal and vertical extents, $\\sqrt{${A * A}}$ and $\\sqrt{${B * B}}$, not the center.`,
              `这是水平和竖直伸展量 $\\sqrt{${A * A}}$ 和 $\\sqrt{${B * B}}$，不是中心。`,
            ),
            t(`The $x$-coordinate is one too large; it should be $${h}$.`, `$x$ 坐标多了 $1$；应为 $${h}$。`),
            t(`The $y$-coordinate is one too large; it should be $${k}$.`, `$y$ 坐标多了 $1$；应为 $${k}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the distance between the two foci of $\\frac{${X}}{${(c * m) ** 2}} + \\frac{${Y}}{${(q * m) ** 2}} = 1$?`,
      `$\\frac{${X}}{${(c * m) ** 2}} + \\frac{${Y}}{${(q * m) ** 2}} = 1$ 的两个焦点之间的距离是多少？`,
      2 * p * m,
      [p * m, 2 * c * m, 2 * q * m, 4 * p * m],
      worked(
        [
          step(
            "Find the extents",
            "求伸展量",
            `$\\sqrt{${A * A}} = ${A}$ horizontally and $\\sqrt{${B * B}} = ${B}$ vertically, so the major axis is horizontal.`,
            `水平方向 $\\sqrt{${A * A}} = ${A}$，竖直方向 $\\sqrt{${B * B}} = ${B}$，所以长轴是水平的。`,
          ),
          step(
            "Find the focal distance",
            "求焦距",
            `Each focus is $f$ from the center, where $f^2 = ${A}^2 - ${B}^2 = ${A * A} - ${B * B} = ${F * F}$, so $f = ${F}$.`,
            `每个焦点到中心的距离为 $f$，$f^2 = ${A}^2 - ${B}^2 = ${A * A} - ${B * B} = ${F * F}$，所以 $f = ${F}$。`,
          ),
          step(
            "Double it",
            "乘以 2",
            `The foci lie on opposite sides of the center: $2 \\cdot ${F} = ${2 * F}$.`,
            `两个焦点在中心两侧：$2 \\cdot ${F} = ${2 * F}$。`,
          ),
        ],
        t(
          `A focus is $${F}$ from the center and a co-vertex is $${B}$ from it, so their distance is $\\sqrt{${F * F} + ${B * B}} = ${A}$, half the major axis, as it must be for an ellipse.`,
          `焦点到中心 $${F}$，余顶点到中心 $${B}$，所以二者距离是 $\\sqrt{${F * F} + ${B * B}} = ${A}$，正是长半轴，符合椭圆的性质。`,
        ),
        [
          t(
            `This is the distance from the center to one focus; the two foci are twice as far apart.`,
            `这是中心到一个焦点的距离；两焦点之间的距离是它的两倍。`,
          ),
          t(`This is the length of the major axis, the distance between the vertices.`, `这是长轴的长度，即两个顶点之间的距离。`),
          t(`This is the length of the minor axis, the distance between the co-vertices.`, `这是短轴的长度，即两个余顶点之间的距离。`),
          t(`This doubles the distance between the foci again.`, `这里把两焦点之间的距离又加倍了。`),
        ],
      ),
    );
  }),
  spec("Working With Hyperbolas", "双曲线", ["equations-of-hyperbolas-centered-at-the-origin"], (rng, hard) => {
    const [a, b, s] = [rng.int(2, 12), rng.int(2, 12), rng.int(0, 1)];
    const [u, v] = s ? ["y", "x"] : ["x", "y"];
    if (!hard)
      return ask(
        rng,
        `Where are the vertices of the hyperbola $\\frac{${s ? "y" : "x"}^2}{${a * a}} - \\frac{${s ? "x" : "y"}^2}{${b * b}} = 1$?`,
        `双曲线 $\\frac{${s ? "y" : "x"}^2}{${a * a}} - \\frac{${s ? "x" : "y"}^2}{${b * b}} = 1$ 的顶点在哪里？`,
        s ? `(0, \\pm ${a})` : `(\\pm ${a}, 0)`,
        [
          s ? `(\\pm ${a}, 0)` : `(0, \\pm ${a})`,
          s ? `(0, \\pm ${a + b})` : `(\\pm ${a + b}, 0)`,
          s ? `(\\pm ${b}, 0)` : `(0, \\pm ${b})`,
          s ? `(0, \\pm ${a * a})` : `(\\pm ${a * a}, 0)`,
          s ? `(0, \\pm ${a + 1})` : `(\\pm ${a + 1}, 0)`,
        ],
        worked(
          [
            step(
              "Find the axis",
              "找轴",
              `The positive term is the $${u}^2$ term, so the hyperbola opens along the $${u}$-axis and the vertices lie on it.`,
              `正项是 $${u}^2$ 项，所以双曲线沿 $${u}$ 轴开口，顶点在 $${u}$ 轴上。`,
            ),
            step(
              "Set the other variable to zero",
              "令另一个变量为零",
              `With $${v} = 0$: $\\frac{${u}^2}{${a * a}} = 1$, so $${u}^2 = ${a * a}$ and $${u} = \\pm ${a}$.`,
              `令 $${v} = 0$：$\\frac{${u}^2}{${a * a}} = 1$，所以 $${u}^2 = ${a * a}$，$${u} = \\pm ${a}$。`,
            ),
          ],
          t(
            `Putting $${v} = 0$, $${u} = ${a}$ in the equation gives $\\frac{${a * a}}{${a * a}} - 0 = 1$.`,
            `把 $${v} = 0$，$${u} = ${a}$ 代入方程得 $\\frac{${a * a}}{${a * a}} - 0 = 1$。`,
          ),
          [
            t(
              `This puts the vertices on the $${v}$-axis; they lie on the axis of the positive term.`,
              `这里把顶点放在了 $${v}$ 轴上；顶点在正项对应的轴上。`,
            ),
            t(
              `This adds $${b}$, from the other denominator; the vertices come from $${a * a}$ alone.`,
              `这里加上了另一个分母给出的 $${b}$；顶点只由 $${a * a}$ 决定。`,
            ),
            t(
              `This uses the other denominator and the other axis; the $${v}^2$ term is subtracted.`,
              `这里用了另一个分母和另一条轴；$${v}^2$ 项是被减去的。`,
            ),
            t(
              `This uses the denominator itself; take its square root, $\\sqrt{${a * a}} = ${a}$.`,
              `这里直接用了分母；应当开平方，$\\sqrt{${a * a}} = ${a}$。`,
            ),
            t(
              `At $${u} = ${a + 1}$ the left side is $\\frac{${(a + 1) ** 2}}{${a * a}}$, not $1$.`,
              `$${u} = ${a + 1}$ 时左边是 $\\frac{${(a + 1) ** 2}}{${a * a}}$，不是 $1$。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `What are the slopes of the asymptotes of $\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1$?`,
      `$\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1$ 的渐近线的斜率是多少？`,
      `\\pm\\frac{${b}}{${a}}`,
      [
        `\\pm\\frac{${a}}{${b}}`,
        a === b ? `\\pm\\frac{${b + 2}}{${a}}` : `\\pm\\frac{${b * b}}{${a * a}}`,
        a === b ? `\\pm\\frac{${b}}{${a + 2}}` : `\\pm\\frac{${a * a}}{${b * b}}`,
        `\\pm\\frac{${b + 1}}{${a}}`,
        `\\pm ${a * b}`,
      ],
      worked(
        [
          step(
            "Find a and b",
            "求 a 和 b",
            `The denominators are $${a}^2$ under $x^2$ and $${b}^2$ under $y^2$.`,
            `$x^2$ 下的分母是 $${a}^2$，$y^2$ 下的分母是 $${b}^2$。`,
          ),
          step(
            "Write the asymptotes",
            "写出渐近线",
            `For $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ the asymptotes are $y = \\pm\\frac{b}{a}x$: here $y = \\pm\\frac{${b}}{${a}}x$.`,
            `对 $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$，渐近线是 $y = \\pm\\frac{b}{a}x$：这里是 $y = \\pm\\frac{${b}}{${a}}x$。`,
          ),
        ],
        t(
          `Far from the center the $1$ hardly matters, so $\\frac{x^2}{${a * a}} \\approx \\frac{y^2}{${b * b}}$, giving $y^2 \\approx \\frac{${b * b}}{${a * a}}x^2$ and $y \\approx \\pm\\frac{${b}}{${a}}x$.`,
          `远离中心时 $1$ 几乎可以忽略，所以 $\\frac{x^2}{${a * a}} \\approx \\frac{y^2}{${b * b}}$，得 $y^2 \\approx \\frac{${b * b}}{${a * a}}x^2$，$y \\approx \\pm\\frac{${b}}{${a}}x$。`,
        ),
        [
          t(
            `This inverts the slope; for $x^2$ first, the slope is $\\frac{b}{a}$, the $y$-value over the $x$-value.`,
            `这里把斜率倒过来了；$x^2$ 在前时斜率是 $\\frac{b}{a}$，即 $y$ 方向比 $x$ 方向。`,
          ),
          a === b
            ? t(`This adds $2$ to the numerator; the slope is $\\frac{${b}}{${a}}$.`, `这里分子多加了 $2$；斜率是 $\\frac{${b}}{${a}}$。`)
            : t(`This uses the denominators themselves; take their square roots first.`, `这里直接用了分母；应先开平方。`),
          a === b
            ? t(`This adds $2$ to the denominator; the slope is $\\frac{${b}}{${a}}$.`, `这里分母多加了 $2$；斜率是 $\\frac{${b}}{${a}}$。`)
            : t(
                `This uses the denominators themselves, upside down; the slope is $\\frac{${b}}{${a}}$.`,
                `这里直接用了分母，而且倒过来了；斜率是 $\\frac{${b}}{${a}}$。`,
              ),
          t(`This adds $1$ to the numerator; the slope is $\\frac{${b}}{${a}}$.`, `这里分子多加了 $1$；斜率是 $\\frac{${b}}{${a}}$。`),
          t(`This multiplies $${a}$ and $${b}$; the slope is their quotient.`, `这里把 $${a}$ 和 $${b}$ 相乘了；斜率是它们的商。`),
        ],
      ),
    );
  }),
  spec("Analyzing Intersections of Conics", "分析圆锥曲线的交点", ["intersections-of-circles-with-lines"], (rng, hard) => {
    const [r, d, p] = [rng.int(2, 20), rng.int(1, 9), rng.pick(triples)];
    const k = rng.int(1, 7);
    const [u, v, c] = p;
    const [U, V, C] = [u * k, v * k, c * k];
    if (!hard)
      return ask(
        rng,
        `How many points do the circle $x^2 + y^2 = ${r * r}$ and the horizontal line $y = ${r + d}$ have in common?`,
        `圆 $x^2 + y^2 = ${r * r}$ 和水平线 $y = ${r + d}$ 有多少个公共点？`,
        0,
        [1, 2, 4],
        worked(
          [
            step(
              "Find the radius",
              "求半径",
              `$x^2 + y^2 = ${r * r}$ is centered at the origin with radius $\\sqrt{${r * r}} = ${r}$.`,
              `$x^2 + y^2 = ${r * r}$ 的圆心在原点，半径 $\\sqrt{${r * r}} = ${r}$。`,
            ),
            step(
              "Compare the heights",
              "比较高度",
              `The circle reaches only as high as $y = ${r}$, and the line is at $y = ${r + d}$, above it.`,
              `圆最高只到 $y = ${r}$，而直线在 $y = ${r + d}$，在它上方。`,
            ),
          ],
          t(
            `Substituting $y = ${r + d}$ gives $x^2 = ${r * r} - ${(r + d) ** 2} = ${r * r - (r + d) ** 2}$, and no square is negative, so there are no solutions.`,
            `代入 $y = ${r + d}$ 得 $x^2 = ${r * r} - ${(r + d) ** 2} = ${r * r - (r + d) ** 2}$，平方不可能为负，所以无解。`,
          ),
          [
            t(
              `One common point happens only when the line touches the top of the circle, at $y = ${r}$.`,
              `只有当直线在 $y = ${r}$ 处与圆顶相切时才有一个公共点。`,
            ),
            t(`Two common points happen only when the line is lower than $y = ${r}$.`, `只有当直线低于 $y = ${r}$ 时才有两个公共点。`),
            t(`A line meets a circle at most twice.`, `直线与圆最多有两个交点。`),
          ],
        ),
      );
    return ask(
      rng,
      `The circle $x^2 + y^2 = ${(c * k) ** 2}$ and the line $y = ${v * k}$ meet at two points. What is the distance between those points?`,
      `圆 $x^2 + y^2 = ${(c * k) ** 2}$ 和直线 $y = ${v * k}$ 交于两点。两点之间的距离是多少？`,
      2 * u * k,
      [u * k, 2 * c * k, 2 * v * k, 4 * u * k],
      worked(
        [
          step(
            "Substitute",
            "代入",
            `$x^2 + ${V}^2 = ${C * C}$, so $x^2 = ${C * C} - ${V * V} = ${U * U}$.`,
            `$x^2 + ${V}^2 = ${C * C}$，所以 $x^2 = ${C * C} - ${V * V} = ${U * U}$。`,
          ),
          step(
            "Solve",
            "求解",
            `$x = \\pm ${U}$, so the points are $(${-U}, ${V})$ and $(${U}, ${V})$.`,
            `$x = \\pm ${U}$，所以两点是 $(${-U}, ${V})$ 和 $(${U}, ${V})$。`,
          ),
          step(
            "Find the distance",
            "求距离",
            `They lie on a horizontal line: $${U} - (${-U}) = ${2 * U}$.`,
            `它们在同一条水平线上：$${U} - (${-U}) = ${2 * U}$。`,
          ),
        ],
        t(
          `$${U}^2 + ${V}^2 = ${U * U} + ${V * V} = ${C * C}$, so both points are on the circle.`,
          `$${U}^2 + ${V}^2 = ${U * U} + ${V * V} = ${C * C}$，所以两点都在圆上。`,
        ),
        [
          t(
            `This is the distance from the $y$-axis to one point; the points are on both sides.`,
            `这是 $y$ 轴到其中一点的距离；两点在两侧。`,
          ),
          t(`This is the diameter; the line $y = ${V}$ does not pass through the center.`, `这是直径；直线 $y = ${V}$ 不经过圆心。`),
          t(`This doubles the height of the line instead of finding $x$.`, `这里把直线的高度加倍了，而不是求 $x$。`),
          t(`This doubles the distance between the points again.`, `这里把两点之间的距离又加倍了。`),
        ],
      ),
    );
  }),
];

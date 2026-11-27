import type { Text } from "@ga/content";
import { t } from "@ga/content";
import type { ExamSpec } from "../exam.ts";
import { cx, mc, par, sg, sketchFigure, spec, spr, step, worked } from "../exam.ts";
import {
  bowtieFigure,
  cevianFigure,
  chordFigure,
  circumcircleFigure,
  equilateralFigure,
  exteriorFigure,
  incircleFigure,
  isoPts,
  kiteFigure,
  polyFigure,
  radiusFigure,
  rectFigure,
  rightPts,
  squareCircleFigure,
} from "../exam-figures.ts";

// SAT Math Prep, Geometry and Trigonometry: lines and angles, area and perimeter, right triangles, circles and inscribed shapes.

const spots: Record<string, readonly [number, number]> = {
  UL: [170, 60],
  UR: [222, 60],
  DL: [160, 90],
  DR: [212, 90],
  ul: [100, 160],
  ur: [152, 160],
  dl: [90, 190],
  dr: [142, 190],
};

const parallelFig = (labels: Record<string, string>) => {
  const list = Object.entries(labels);
  return sketchFigure(
    {
      segs: [
        [30, 70, 290, 70],
        [30, 170, 290, 170],
        [90, 220, 230, 20],
      ],
      labels: [[300, 66, "ℓ"], [300, 166, "m"], ...list.map(([k, v]) => [...spots[k]!, v] as const)],
    },
    t(
      `Lines ℓ and m cut by a transversal, with angles marked ${list.map(([, v]) => v).join(", ")}.`,
      `直线 ℓ 和 m 被一条截线所截，标出的角为 ${list.map(([, v]) => v).join("、")}。`,
    ),
  );
};

const triFig = (a: string, b: string, c: string) =>
  sketchFigure(
    {
      segs: [
        [50, 200, 270, 200],
        [270, 200, 130, 40],
        [130, 40, 50, 200],
      ],
      labels: [
        [80, 192, a],
        [236, 192, b],
        [134, 72, c],
      ],
    },
    t(`A triangle with angles marked ${a}, ${b} and ${c}.`, `一个三角形，标出的角为 ${a}、${b} 和 ${c}。`),
  );

const rightFig = (leg1: string, leg2: string, hyp: string) =>
  sketchFigure(
    {
      segs: [
        [60, 40, 60, 200],
        [60, 200, 270, 200],
        [270, 200, 60, 40],
        [60, 186, 74, 186],
        [74, 186, 74, 200],
      ],
      labels: [
        [40, 124, leg1],
        [165, 222, leg2],
        [178, 108, hyp],
      ],
    },
    t(
      `A right triangle with legs marked ${leg1} and ${leg2} and hypotenuse marked ${hyp}.`,
      `一个直角三角形，直角边标为 ${leg1} 和 ${leg2}，斜边标为 ${hyp}。`,
    ),
  );

/** whole keeps the mistakes whose values are whole numbers, each a value with what is wrong with it. */
const whole = (...mistakes: (readonly [number, Text])[]) => mistakes.filter(([v]) => Number.isInteger(v));

/** values lists the values of mistakes. */
const values = (mistakes: readonly (readonly [number, Text])[]) => mistakes.map(([v]) => v);

/** whys lists what is wrong with each of the mistakes. */
const whys = (mistakes: readonly (readonly [number, Text])[]) => mistakes.map(([, w]) => w);

/** rootThree writes n times the square root of 3, as "\sqrt{3}" when n is 1. */
const rootThree = (n: number) => (n === 1 ? "\\sqrt{3}" : `${n}\\sqrt{3}`);

/** satExamGeometry1 are the exam-style questions on lines and angles, area and perimeter, right triangles, circles and inscribed shapes. */
export const satExamGeometry1: ExamSpec[] = [
  spec("Corresponding Angles", "同位角", ["corresponding-angles"], (rng, hard) => {
    const a = rng.int(35, 85) + rng.pick([0, 60]);
    if (!hard)
      return mc(
        rng,
        t(
          `In the figure, line $\\ell$ is parallel to line $m$. What is the value of $x$?`,
          `图中直线 $\\ell$ 平行于直线 $m$。$x$ 的值是多少？`,
        ),
        a,
        [180 - a, a + 10, a + 20],
        worked(
          [
            step(
              "Name the angle pair",
              "认出这对角",
              `The $${a}^\\circ$ angle at line $\\ell$ and the $x^\\circ$ angle at line $m$ sit in the same position at each crossing, above the line and to the right of the transversal. They are corresponding angles.`,
              `直线 $\\ell$ 上的 $${a}^\\circ$ 角与直线 $m$ 上的 $x^\\circ$ 角在各自交点处位置相同，都在直线上方、截线右侧，是同位角。`,
            ),
            step(
              "Use the parallel lines",
              "利用平行线",
              `When the lines are parallel, corresponding angles are equal, so $x = ${a}$.`,
              `两直线平行时，同位角相等，所以 $x = ${a}$。`,
            ),
          ],
          t(
            `The angle beside $x^\\circ$ on line $m$ is $180 - ${a} = ${180 - a}$ degrees, the same as the angle beside $${a}^\\circ$ on line $\\ell$, as parallel lines require.`,
            `直线 $m$ 上与 $x^\\circ$ 相邻的角是 $180 - ${a} = ${180 - a}$ 度，与直线 $\\ell$ 上和 $${a}^\\circ$ 相邻的角相同，符合平行线的要求。`,
          ),
          [
            t(
              `This is the supplement of $${a}^\\circ$. Corresponding angles are equal; only angles that form a straight line add to $180$.`,
              `这是 $${a}^\\circ$ 的补角。同位角相等；只有组成平角的两个角才相加得 $180$。`,
            ),
            t(`This is $10$ more than the given angle. Corresponding angles are exactly equal.`, `这比已知角多 $10$。同位角恰好相等。`),
            t(`This is $20$ more than the given angle. Corresponding angles are exactly equal.`, `这比已知角多 $20$。同位角恰好相等。`),
          ],
        ),
        parallelFig({ UR: `${a}°`, ur: "x°" }),
      );
    const x = rng.int(10, 30);
    const [p, q] = [rng.int(2, 3), rng.int(4, 5)];
    const b = rng.int(5, 20);
    const c = (q - p) * x - b;
    const tail = c === 0 ? "" : ` ${sg(-c)}`;
    const l1 = `(${p}x + ${b})°`;
    const l2 = `(${q}x${tail})°`;
    const angle = p * x + b;
    const ms = whole(
      [
        angle,
        t(
          `This is the measure of each angle, $${angle}^\\circ$, not the value of $x$.`,
          `这是每个角的度数 $${angle}^\\circ$，不是 $x$ 的值。`,
        ),
      ],
      [
        (180 - b + c) / (p + q),
        t(
          `This sets the two angles to add to $180$. Corresponding angles are equal, so set the expressions equal.`,
          `这是让两个角的和为 $180$。同位角相等，应令两个式子相等。`,
        ),
      ],
    );
    return spr(
      t(
        `In the figure, line $\\ell$ is parallel to line $m$. What is the value of $x$?`,
        `图中直线 $\\ell$ 平行于直线 $m$。$x$ 的值是多少？`,
      ),
      x,
      values(ms),
      worked(
        [
          step(
            "Set the corresponding angles equal",
            "令同位角相等",
            `The two marked angles are corresponding angles, so $${p}x + ${b} = ${q}x${tail}$.`,
            `两个标出的角是同位角，所以 $${p}x + ${b} = ${q}x${tail}$。`,
          ),
          step(
            "Solve",
            "解方程",
            `Subtract $${p}x$ from both sides${c === 0 ? "" : ` and add $${c}$`}: $${cx(q - p)} = ${b + c}$, so $x = ${x}$.`,
            `两边减去 $${p}x$${c === 0 ? "" : `，再加上 $${c}$`}：$${cx(q - p)} = ${b + c}$，所以 $x = ${x}$。`,
          ),
        ],
        t(
          `$${p} \\times ${x} + ${b} = ${angle}$ and $${q} \\times ${x}${tail} = ${angle}$, so both angles measure $${angle}^\\circ$.`,
          `$${p} \\times ${x} + ${b} = ${angle}$，$${q} \\times ${x}${tail} = ${angle}$，两个角都是 $${angle}^\\circ$。`,
        ),
        whys(ms),
      ),
      parallelFig({ UL: l1, ul: l2 }),
    );
  }),
  spec("Consecutive Angles", "同旁内角", ["consecutive-angles"], (rng, hard) => {
    const a = rng.int(35, 145);
    if (!hard)
      return mc(
        rng,
        t(
          `In the figure, line $\\ell$ is parallel to line $m$. What is the value of $x$?`,
          `图中直线 $\\ell$ 平行于直线 $m$。$x$ 的值是多少？`,
        ),
        180 - a,
        [a === 90 ? 100 : a, 360 - a, 180 - a + 10],
        worked(
          [
            step(
              "Name the angle pair",
              "认出这对角",
              `Both marked angles lie between the parallel lines, on the same side of the transversal. They are consecutive interior angles.`,
              `两个标出的角都在两条平行线之间，并且在截线的同一侧，是同旁内角。`,
            ),
            step(
              "Use the parallel lines",
              "利用平行线",
              `Consecutive interior angles add to $180$, so $x = 180 - ${a} = ${180 - a}$.`,
              `同旁内角互补，和为 $180$，所以 $x = 180 - ${a} = ${180 - a}$。`,
            ),
          ],
          t(`$${180 - a} + ${a} = 180$.`, `$${180 - a} + ${a} = 180$。`),
          [
            a === 90
              ? t(
                  `This is $10$ more than $90$. When one consecutive angle is a right angle, the other is a right angle too.`,
                  `这比 $90$ 多 $10$。同旁内角中一个是直角时，另一个也是直角。`,
                )
              : t(
                  `This makes the angles equal. Equal angles are corresponding or alternate; these two are on the same side, between the lines, so they add to $180$.`,
                  `这是让两个角相等。相等的是同位角或内错角；这两个角在两线之间、截线同侧，和为 $180$。`,
                ),
            t(`This subtracts from $360$. Consecutive interior angles add to $180$.`, `这是用 $360$ 去减。同旁内角的和是 $180$。`),
            t(
              `This is $10$ more than $180 - ${a}$; the two angles would then add to $190$.`,
              `这比 $180 - ${a}$ 多 $10$；两个角的和就成了 $190$。`,
            ),
          ],
        ),
        parallelFig({ DR: `${a}°`, ur: "x°" }),
      );
    const x = rng.int(10, 30);
    const b = 180 - 4 * x - rng.int(1, 3) * 10;
    const c = 180 - 4 * x - b;
    const ms = whole(
      [
        3 * x + b,
        t(
          `This is the measure of the first angle, $${3 * x + b}^\\circ$, not $x$.`,
          `这是第一个角的度数 $${3 * x + b}^\\circ$，不是 $x$。`,
        ),
      ],
      [
        x + c,
        t(`This is the measure of the second angle, $${x + c}^\\circ$, not $x$.`, `这是第二个角的度数 $${x + c}^\\circ$，不是 $x$。`),
      ],
      [(c - b) / 2, t(`This sets the angles equal. Consecutive interior angles add to $180$.`, `这是令两个角相等。同旁内角的和是 $180$。`)],
    );
    return spr(
      t(
        `In the figure, line $\\ell$ is parallel to line $m$. What is the value of $x$?`,
        `图中直线 $\\ell$ 平行于直线 $m$。$x$ 的值是多少？`,
      ),
      x,
      values(ms),
      worked(
        [
          step(
            "Add the angles to 180",
            "令两角和为 180",
            `The angles are consecutive interior angles, so $(3x ${sg(b)}) + (x ${sg(c)}) = 180$.`,
            `这两个角是同旁内角，所以 $(3x ${sg(b)}) + (x ${sg(c)}) = 180$。`,
          ),
          step(
            "Solve",
            "解方程",
            `Combine like terms: $4x + ${b + c} = 180$, so $4x = ${4 * x}$ and $x = ${x}$.`,
            `合并同类项：$4x + ${b + c} = 180$，所以 $4x = ${4 * x}$，$x = ${x}$。`,
          ),
        ],
        t(
          `The angles are $3 \\times ${x} ${sg(b)} = ${3 * x + b}$ and $${x} ${sg(c)} = ${x + c}$, and $${3 * x + b} + ${x + c} = 180$.`,
          `两个角是 $3 \\times ${x} ${sg(b)} = ${3 * x + b}$ 和 $${x} ${sg(c)} = ${x + c}$，而 $${3 * x + b} + ${x + c} = 180$。`,
        ),
        whys(ms),
      ),
      parallelFig({ DR: `(3x ${sg(b)})°`, ur: `(x ${sg(c)})°` }),
    );
  }),
  spec("Vertical Angles", "对顶角", ["vertical-angles"], (rng, hard) => {
    const a = rng.int(25, 155);
    if (!hard)
      return mc(
        rng,
        t(
          `In the figure, the marked angles are formed where the slanted line crosses line $\\ell$. What is the value of $x$?`,
          `图中标出的角由斜线与直线 $\\ell$ 相交而成。$x$ 的值是多少？`,
        ),
        a,
        [180 - a === a ? a + 5 : 180 - a, 360 - a, a + 15],
        worked(
          [
            step(
              "Name the angle pair",
              "认出这对角",
              `The two marked angles are opposite each other at the same crossing, so they are vertical angles.`,
              `两个标出的角在同一交点处相对，是对顶角。`,
            ),
            step("Use the rule", "运用性质", `Vertical angles are equal, so $x = ${a}$.`, `对顶角相等，所以 $x = ${a}$。`),
          ],
          t(
            `Each angle beside them on line $\\ell$ is $180 - ${a} = ${180 - a}$, and $${a} + ${180 - a} = 180$ on both sides of the crossing.`,
            `直线 $\\ell$ 上与它们相邻的角都是 $180 - ${a} = ${180 - a}$，交点两侧都有 $${a} + ${180 - a} = 180$。`,
          ),
          [
            a === 90
              ? t(`This is $5$ more than $90$. Vertical angles are exactly equal.`, `这比 $90$ 多 $5$。对顶角恰好相等。`)
              : t(
                  `This is the supplement of $${a}^\\circ$, the angle next to it on line $\\ell$. The opposite angle equals it.`,
                  `这是 $${a}^\\circ$ 的补角，即直线 $\\ell$ 上与它相邻的角。相对的角与它相等。`,
                ),
            t(`This subtracts from $360$. Vertical angles are simply equal.`, `这是用 $360$ 去减。对顶角直接相等。`),
            t(`This is $15$ more than the given angle. Vertical angles are exactly equal.`, `这比已知角多 $15$。对顶角恰好相等。`),
          ],
        ),
        parallelFig({ UR: `${a}°`, DL: "x°" }),
      );
    const x = rng.int(10, 35);
    const [b, p] = [rng.int(5, 25), rng.int(2, 3)];
    const c = (p + 1) * x - p * x - b;
    const tail = c === 0 ? "" : ` ${sg(-c)}`;
    const angle = p * x + b;
    const ms = whole(
      [
        angle,
        t(
          `This is the measure of each angle, $${angle}^\\circ$, not the value of $x$.`,
          `这是每个角的度数 $${angle}^\\circ$，不是 $x$ 的值。`,
        ),
      ],
      [
        (180 - b + c) / (2 * p + 1),
        t(
          `This makes the angles add to $180$, as angles beside each other on a line do. Vertical angles are equal.`,
          `这是让两个角的和为 $180$，那是同一直线上相邻的角。对顶角相等。`,
        ),
      ],
    );
    return spr(
      t(
        `Two lines intersect, forming vertical angles of measure $(${p}x + ${b})^\\circ$ and $(${p + 1}x${tail})^\\circ$. What is the value of $x$?`,
        `两条直线相交，形成度数为 $(${p}x + ${b})^\\circ$ 和 $(${p + 1}x${tail})^\\circ$ 的对顶角。$x$ 的值是多少？`,
      ),
      x,
      values(ms),
      worked(
        [
          step(
            "Set the angles equal",
            "令两角相等",
            `Vertical angles are equal: $${p}x + ${b} = ${p + 1}x${tail}$.`,
            `对顶角相等：$${p}x + ${b} = ${p + 1}x${tail}$。`,
          ),
          step(
            "Solve",
            "解方程",
            `Subtract $${p}x$ from both sides: $${b} = x${tail}$, so ${c === 0 ? `$x = ${x}$` : `$x = ${b} ${sg(c)} = ${x}$`}.`,
            `两边减去 $${p}x$：$${b} = x${tail}$，所以 ${c === 0 ? `$x = ${x}$` : `$x = ${b} ${sg(c)} = ${x}$`}。`,
          ),
        ],
        t(
          `$${p} \\times ${x} + ${b} = ${angle}$ and $${p + 1} \\times ${x}${tail} = ${angle}$.`,
          `$${p} \\times ${x} + ${b} = ${angle}$，$${p + 1} \\times ${x}${tail} = ${angle}$。`,
        ),
        whys(ms),
      ),
    );
  }),
  spec("Problem-Solving With Corresponding Angles", "用同位角解题", ["parallel-lines-and-transversals"], (rng, hard) => {
    const [a, c] = [rng.int(40, 80), rng.int(30, 70)];
    if (!hard)
      return mc(
        rng,
        t(
          `In the figure, line $\\ell$ is parallel to line $m$, and a triangle has one side on line $m$. One of its base angles is $${c}^\\circ$, and the transversal side makes an angle of $${a}^\\circ$ with line $\\ell$. What is the measure of the third angle of the triangle, in degrees?`,
          `图中直线 $\\ell$ 平行于直线 $m$，一个三角形有一边在 $m$ 上。它的一个底角是 $${c}^\\circ$，截线所在的边与 $\\ell$ 成 $${a}^\\circ$ 角。这个三角形的第三个角是多少度？`,
        ),
        180 - a - c,
        [a + c, 180 - a, 180 - c],
        worked(
          [
            step(
              "Move the angle to line m",
              "把角移到另一条直线上",
              `The angle the transversal makes with line $m$ corresponds to the $${a}^\\circ$ angle at line $\\ell$, so the triangle's other base angle is $${a}^\\circ$.`,
              `截线与直线 $m$ 所成的角和 $\\ell$ 处的 $${a}^\\circ$ 角是同位角，所以三角形的另一个底角是 $${a}^\\circ$。`,
            ),
            step(
              "Use the angle sum",
              "用内角和",
              `The angles of a triangle add to $180$: $180 - ${a} - ${c} = ${180 - a - c}$.`,
              `三角形内角和为 $180$：$180 - ${a} - ${c} = ${180 - a - c}$。`,
            ),
          ],
          t(`$${a} + ${c} + ${180 - a - c} = 180$.`, `$${a} + ${c} + ${180 - a - c} = 180$。`),
          [
            t(
              `This adds the two known angles. The third angle is what is left of $180$ after both.`,
              `这是把两个已知角相加。第三个角是 $180$ 减去这两个角后剩下的部分。`,
            ),
            t(`This leaves out the $${c}^\\circ$ base angle.`, `这里漏掉了 $${c}^\\circ$ 的底角。`),
            t(
              `This leaves out the $${a}^\\circ$ angle carried over from line $\\ell$.`,
              `这里漏掉了从直线 $\\ell$ 移过来的 $${a}^\\circ$ 角。`,
            ),
          ],
        ),
      );
    const k = rng.int(2, 4);
    const x = rng.int(12, 25);
    const ms = whole(
      [
        k * x,
        t(`This is the measure of the angle, $${k}x$, not $x$. Divide by $${k}$.`, `这是角的度数 $${k}x$，不是 $x$，还要除以 $${k}$。`),
      ],
      [
        180 - k * x,
        t(
          `This is the given angle. The corresponding angle is its supplement, $180 - ${180 - k * x}$.`,
          `这是已知的角。同位角是它的补角 $180 - ${180 - k * x}$。`,
        ),
      ],
      [
        (180 - k * x) / k,
        t(`This divides the given angle by $${k}$ without first taking its supplement.`, `这是直接把已知角除以 $${k}$，没有先求它的补角。`),
      ],
    );
    return spr(
      t(
        `Lines $\\ell$ and $m$ are parallel and are cut by a transversal. One angle on line $\\ell$ measures $${k}x^\\circ$, and its corresponding angle on line $m$ is supplementary to an angle measuring $${180 - k * x}^\\circ$. What is the value of $x$?`,
        `直线 $\\ell$ 和 $m$ 平行，被一条截线所截。$\\ell$ 上的一个角为 $${k}x^\\circ$，它在 $m$ 上的同位角与一个 $${180 - k * x}^\\circ$ 的角互补。$x$ 的值是多少？`,
      ),
      x,
      values(ms),
      worked(
        [
          step(
            "Find the angle on line m",
            "求另一条直线上的角",
            `Supplementary angles add to $180$, so the angle on line $m$ is $180 - ${180 - k * x} = ${k * x}$ degrees.`,
            `互补的两个角和为 $180$，所以直线 $m$ 上的角是 $180 - ${180 - k * x} = ${k * x}$ 度。`,
          ),
          step(
            "Set the corresponding angles equal",
            "令同位角相等",
            `$${k}x = ${k * x}$, so $x = \\frac{${k * x}}{${k}} = ${x}$.`,
            `$${k}x = ${k * x}$，所以 $x = \\frac{${k * x}}{${k}} = ${x}$。`,
          ),
        ],
        t(
          `$${k} \\times ${x} = ${k * x}$, and $${k * x} + ${180 - k * x} = 180$.`,
          `$${k} \\times ${x} = ${k * x}$，而 $${k * x} + ${180 - k * x} = 180$。`,
        ),
        whys(ms),
      ),
    );
  }),
  spec("Interior Angles of Triangles", "三角形的内角", ["angles-of-a-triangle"], (rng, hard) => {
    const [a, b] = [rng.int(25, 85), rng.int(25, 65)];
    if (!hard)
      return mc(
        rng,
        t(`In the triangle shown, what is the value of $x$?`, `在图示三角形中，$x$ 的值是多少？`),
        180 - a - b,
        [a + b, 180 - a, 180 - b],
        worked(
          [
            step(
              "Use the angle sum",
              "用内角和",
              `The angles of a triangle add to $180$: $${a} + ${b} + x = 180$.`,
              `三角形内角和为 $180$：$${a} + ${b} + x = 180$。`,
            ),
            step("Solve", "解方程", `$x = 180 - ${a} - ${b} = ${180 - a - b}$.`, `$x = 180 - ${a} - ${b} = ${180 - a - b}$。`),
          ],
          t(`$${a} + ${b} + ${180 - a - b} = 180$.`, `$${a} + ${b} + ${180 - a - b} = 180$。`),
          [
            t(`This adds the two known angles instead of subtracting them from $180$.`, `这是把两个已知角相加，而不是用 $180$ 减去它们。`),
            t(
              `This subtracts only the $${a}^\\circ$ angle; the $${b}^\\circ$ angle must come off too.`,
              `这只减去了 $${a}^\\circ$ 的角，$${b}^\\circ$ 的角也要减去。`,
            ),
            t(
              `This subtracts only the $${b}^\\circ$ angle; the $${a}^\\circ$ angle must come off too.`,
              `这只减去了 $${b}^\\circ$ 的角，$${a}^\\circ$ 的角也要减去。`,
            ),
          ],
        ),
        triFig(`${a}°`, `${b}°`, "x°"),
      );
    const x = rng.int(10, 30);
    const c = rng.int(2, 3);
    const third = 180 - (c + 1) * x;
    const ms = whole(
      [c * x, t(`This is the second angle, $${c}x = ${c * x}$, not $x$.`, `这是第二个角 $${c}x = ${c * x}$，不是 $x$。`)],
      [
        ((c + 1) * x) / c,
        t(
          `This combines $x$ and $${c}x$ as $${c}x$, leaving out the plain $x$. Together they make $${c + 1}x$.`,
          `这是把 $x$ 和 $${c}x$ 合并成了 $${c}x$，漏掉了单独的 $x$。它们合起来是 $${c + 1}x$。`,
        ),
      ],
    );
    return spr(
      t(
        `The angles of a triangle measure $x^\\circ$, $${c}x^\\circ$ and $${third}^\\circ$. What is the value of $x$?`,
        `三角形的三个角为 $x^\\circ$、$${c}x^\\circ$ 和 $${third}^\\circ$。$x$ 的值是多少？`,
      ),
      x,
      values(ms),
      worked(
        [
          step("Use the angle sum", "用内角和", `$x + ${c}x + ${third} = 180$.`, `$x + ${c}x + ${third} = 180$。`),
          step(
            "Solve",
            "解方程",
            `Combine like terms: $${c + 1}x + ${third} = 180$, so $${c + 1}x = ${(c + 1) * x}$ and $x = ${x}$.`,
            `合并同类项：$${c + 1}x + ${third} = 180$，所以 $${c + 1}x = ${(c + 1) * x}$，$x = ${x}$。`,
          ),
        ],
        t(
          `The angles are $${x}$, $${c * x}$ and $${third}$, and $${x} + ${c * x} + ${third} = 180$.`,
          `三个角是 $${x}$、$${c * x}$ 和 $${third}$，而 $${x} + ${c * x} + ${third} = 180$。`,
        ),
        whys(ms),
      ),
    );
  }),
  spec("Interior Angles of Special Triangles", "特殊三角形的内角", ["isosceles-triangles"], (rng, hard) => {
    const apex = rng.int(10, 80) * 2;
    if (!hard)
      return mc(
        rng,
        t(
          `An isosceles triangle has a vertex angle of $${apex}^\\circ$, between its two equal sides. What is the measure of each base angle, in degrees?`,
          `一个等腰三角形两条等边之间的顶角为 $${apex}^\\circ$。每个底角是多少度？`,
        ),
        (180 - apex) / 2,
        [180 - apex, apex, (180 - apex) / 2 + 10],
        worked(
          [
            step(
              "Find what the base angles share",
              "求两个底角的和",
              `The base angles take the rest of the $180^\\circ$: $180 - ${apex} = ${180 - apex}$.`,
              `两个底角占内角和 $180^\\circ$ 中剩下的部分：$180 - ${apex} = ${180 - apex}$。`,
            ),
            step(
              "Split it equally",
              "平均分",
              `The base angles of an isosceles triangle are equal, so each is $\\frac{${180 - apex}}{2} = ${(180 - apex) / 2}$.`,
              `等腰三角形的两个底角相等，所以每个是 $\\frac{${180 - apex}}{2} = ${(180 - apex) / 2}$。`,
            ),
          ],
          t(
            `$${apex} + ${(180 - apex) / 2} + ${(180 - apex) / 2} = 180$.`,
            `$${apex} + ${(180 - apex) / 2} + ${(180 - apex) / 2} = 180$。`,
          ),
          [
            t(`This is both base angles together. Each one is half of it.`, `这是两个底角的和，每个底角是它的一半。`),
            t(`This is the vertex angle itself. The base angles are the other two.`, `这是顶角本身。底角是另外两个角。`),
            t(
              `This is $10$ more than each base angle; the three angles would then add to $200$.`,
              `这比每个底角多 $10$；三个角的和就成了 $200$。`,
            ),
          ],
        ),
        polyFigure(isoPts(apex), { a: [null, null, `${apex}°`] }),
      );
    const base = rng.int(20, 80);
    return spr(
      t(
        `An isosceles triangle has a base angle of $${base}^\\circ$. What is the measure of the vertex angle, in degrees?`,
        `一个等腰三角形的底角为 $${base}^\\circ$。顶角是多少度？`,
      ),
      180 - 2 * base,
      [180 - base, base, 2 * base],
      worked(
        [
          step(
            "Use both base angles",
            "两个底角都要用",
            `The base angles are equal, so both are $${base}^\\circ$.`,
            `两个底角相等，都是 $${base}^\\circ$。`,
          ),
          step(
            "Use the angle sum",
            "用内角和",
            `The vertex angle is $180 - 2 \\times ${base} = ${180 - 2 * base}$.`,
            `顶角是 $180 - 2 \\times ${base} = ${180 - 2 * base}$。`,
          ),
        ],
        t(`$${base} + ${base} + ${180 - 2 * base} = 180$.`, `$${base} + ${base} + ${180 - 2 * base} = 180$。`),
        [
          t(
            `This subtracts only one base angle. The two base angles are equal, so subtract both.`,
            `这只减去了一个底角。两个底角相等，两个都要减。`,
          ),
          t(`This is the base angle given, not the vertex angle.`, `这是已知的底角，不是顶角。`),
          t(
            `This is the two base angles together. The vertex angle is what is left of $180$.`,
            `这是两个底角的和。顶角是 $180$ 减去它剩下的部分。`,
          ),
        ],
      ),
      polyFigure(isoPts(180 - 2 * base), { a: [`${base}°`, null, "?"] }),
    );
  }),
  spec("Exterior Angles of Triangles", "三角形的外角", ["exterior-angles-of-triangles"], (rng, hard) => {
    const [a, b] = [rng.int(25, 75), rng.int(25, 75)];
    if (!hard)
      return mc(
        rng,
        t(
          `Two interior angles of a triangle measure $${a}^\\circ$ and $${b}^\\circ$. What is the measure of the exterior angle at the third vertex, in degrees?`,
          `一个三角形的两个内角为 $${a}^\\circ$ 和 $${b}^\\circ$。第三个顶点处的外角是多少度？`,
        ),
        a + b,
        [180 - a - b, 180 - a, 360 - a - b],
        worked(
          [
            step(
              "Find the third interior angle",
              "求第三个内角",
              `$180 - ${a} - ${b} = ${180 - a - b}$.`,
              `$180 - ${a} - ${b} = ${180 - a - b}$。`,
            ),
            step(
              "Take its supplement",
              "求它的补角",
              `The exterior angle and the interior angle at the same vertex form a straight line: $180 - ${180 - a - b} = ${a + b}$.`,
              `同一顶点处的外角与内角组成平角：$180 - ${180 - a - b} = ${a + b}$。`,
            ),
          ],
          t(
            `An exterior angle equals the sum of the two remote interior angles: $${a} + ${b} = ${a + b}$.`,
            `外角等于两个不相邻内角之和：$${a} + ${b} = ${a + b}$。`,
          ),
          [
            t(`This is the third interior angle. The exterior angle is its supplement.`, `这是第三个内角。外角是它的补角。`),
            t(
              `This is the supplement of the $${a}^\\circ$ angle alone. The exterior angle uses both remote angles.`,
              `这只是 $${a}^\\circ$ 角的补角。外角要用两个不相邻的内角。`,
            ),
            t(
              `This subtracts the two angles from $360$. The exterior and interior angles at the third vertex add to $180$, not $360$.`,
              `这是用 $360$ 减去两个角。第三个顶点处的外角与内角之和是 $180$，不是 $360$。`,
            ),
          ],
        ),
        exteriorFigure(a, b, `${a}°`, `${b}°`, "?"),
      );
    const x = rng.int(10, 20);
    const k = rng.int(2, 4);
    const ext = (k + 1) * x + a;
    const ms = whole(
      [
        k * x + a,
        t(
          `This is the second remote angle, $${k}x + ${a} = ${k * x + a}$, not $x$.`,
          `这是第二个不相邻内角 $${k}x + ${a} = ${k * x + a}$，不是 $x$。`,
        ),
      ],
      [(k + 1) * x, t(`This is $${k + 1}x$. It still has to be divided by $${k + 1}$.`, `这是 $${k + 1}x$，还要除以 $${k + 1}$。`)],
      [
        (ext - a) / k,
        t(
          `This combines $x$ and $${k}x$ as $${k}x$, leaving out the plain $x$. Together they make $${k + 1}x$.`,
          `这是把 $x$ 和 $${k}x$ 合并成了 $${k}x$，漏掉了单独的 $x$。它们合起来是 $${k + 1}x$。`,
        ),
      ],
    );
    return spr(
      t(
        `An exterior angle of a triangle measures $${ext}^\\circ$. The two remote interior angles measure $x^\\circ$ and $(${k}x + ${a})^\\circ$. What is the value of $x$?`,
        `三角形的一个外角为 $${ext}^\\circ$。两个不相邻的内角为 $x^\\circ$ 和 $(${k}x + ${a})^\\circ$。$x$ 的值是多少？`,
      ),
      x,
      values(ms),
      worked(
        [
          step(
            "Use the exterior angle rule",
            "用外角性质",
            `The remote interior angles add to the exterior angle: $x + (${k}x + ${a}) = ${ext}$.`,
            `两个不相邻内角之和等于外角：$x + (${k}x + ${a}) = ${ext}$。`,
          ),
          step(
            "Solve",
            "解方程",
            `$${k + 1}x + ${a} = ${ext}$, so $${k + 1}x = ${(k + 1) * x}$ and $x = ${x}$.`,
            `$${k + 1}x + ${a} = ${ext}$，所以 $${k + 1}x = ${(k + 1) * x}$，$x = ${x}$。`,
          ),
        ],
        t(
          `The remote angles are $${x}$ and $${k} \\times ${x} + ${a} = ${k * x + a}$, and $${x} + ${k * x + a} = ${ext}$.`,
          `两个不相邻内角是 $${x}$ 和 $${k} \\times ${x} + ${a} = ${k * x + a}$，而 $${x} + ${k * x + a} = ${ext}$。`,
        ),
        whys(ms),
      ),
      exteriorFigure(42, 62, "x°", `(${k}x + ${a})°`, `${ext}°`),
    );
  }),
  spec("Solving Problems With Multiple Triangles", "解多个三角形的问题", ["problem-solving-with-angles-of-triangles"], (rng, hard) => {
    const [a, b, c] = [rng.int(30, 60), rng.int(40, 70), rng.int(30, 60)];
    const shared = 180 - a - b;
    if (!hard)
      return mc(
        rng,
        t(
          `Segments $AD$ and $BE$ intersect at $C$, forming triangles $ABC$ and $DEC$. In triangle $ABC$, angle $A$ is $${a}^\\circ$ and angle $B$ is $${b}^\\circ$. In triangle $DEC$, angle $D$ is $${c}^\\circ$. What is the measure of angle $E$, in degrees?`,
          `线段 $AD$ 和 $BE$ 交于 $C$，形成三角形 $ABC$ 和 $DEC$。在三角形 $ABC$ 中，$\\angle A = ${a}^\\circ$，$\\angle B = ${b}^\\circ$。在三角形 $DEC$ 中，$\\angle D = ${c}^\\circ$。$\\angle E$ 是多少度？`,
        ),
        180 - shared - c,
        [shared, 180 - c, a + b - c + 20],
        worked(
          [
            step(
              "Find the angle at C in the first triangle",
              "求第一个三角形在交点处的角",
              `$\\angle ACB = 180 - ${a} - ${b} = ${shared}$.`,
              `$\\angle ACB = 180 - ${a} - ${b} = ${shared}$。`,
            ),
            step(
              "Carry it across",
              "移到另一个三角形",
              `$\\angle DCE$ is vertical to $\\angle ACB$, so it is also $${shared}^\\circ$.`,
              `$\\angle DCE$ 与 $\\angle ACB$ 是对顶角，所以也是 $${shared}^\\circ$。`,
            ),
            step(
              "Use the angle sum",
              "用内角和",
              `In triangle $DEC$: $\\angle E = 180 - ${shared} - ${c} = ${180 - shared - c}$.`,
              `在三角形 $DEC$ 中：$\\angle E = 180 - ${shared} - ${c} = ${180 - shared - c}$。`,
            ),
          ],
          t(`$${c} + ${shared} + ${180 - shared - c} = 180$.`, `$${c} + ${shared} + ${180 - shared - c} = 180$。`),
          [
            t(`This is the angle at $C$, shared by both triangles, not angle $E$.`, `这是两个三角形在 $C$ 处共有的角，不是 $\\angle E$。`),
            t(`This subtracts only angle $D$. The angle at $C$ must come off too.`, `这只减去了 $\\angle D$，$C$ 处的角也要减去。`),
            t(
              `This is $20$ more than the right value; triangle $DEC$ would then have angles adding to $200$.`,
              `这比正确值多 $20$；三角形 $DEC$ 的内角和就成了 $200$。`,
            ),
          ],
        ),
        bowtieFigure(a, b, c),
      );
    const sum = 360 - a - b - c - a + 5;
    return spr(
      t(
        `Triangles $ABC$ and $ACD$ share side $AC$, with $D$ and $B$ on opposite sides of it. Angle $B$ is $${b}^\\circ$, angle $BAC$ is $${a}^\\circ$, angle $D$ is $${c}^\\circ$ and angle $DAC$ is $${a - 5}^\\circ$. What is the sum of the angles $BCA$ and $DCA$, in degrees?`,
        `三角形 $ABC$ 和 $ACD$ 共用边 $AC$，$D$、$B$ 在其两侧。$\\angle B = ${b}^\\circ$，$\\angle BAC = ${a}^\\circ$，$\\angle D = ${c}^\\circ$，$\\angle DAC = ${a - 5}^\\circ$。$\\angle BCA$ 与 $\\angle DCA$ 之和是多少度？`,
      ),
      sum,
      [360 - a - b - c, 180 - b - c, a + b + c],
      worked(
        [
          step(
            "Count the angle total",
            "求内角总和",
            `Two triangles have $2 \\times 180 = 360$ degrees in all.`,
            `两个三角形内角总和为 $2 \\times 180 = 360$ 度。`,
          ),
          step(
            "Subtract the known angles",
            "减去已知的角",
            `$360 - ${a} - ${b} - ${c} - ${a - 5} = ${sum}$.`,
            `$360 - ${a} - ${b} - ${c} - ${a - 5} = ${sum}$。`,
          ),
        ],
        t(
          `Separately, $\\angle BCA = 180 - ${a} - ${b} = ${180 - a - b}$ and $\\angle DCA = 180 - ${c} - ${a - 5} = ${180 - c - a + 5}$, and $${180 - a - b} + ${180 - c - a + 5} = ${sum}$.`,
          `分别计算，$\\angle BCA = 180 - ${a} - ${b} = ${180 - a - b}$，$\\angle DCA = 180 - ${c} - ${a - 5} = ${180 - c - a + 5}$，而 $${180 - a - b} + ${180 - c - a + 5} = ${sum}$。`,
        ),
        [
          t(`This leaves out angle $DAC$, $${a - 5}^\\circ$.`, `这里漏掉了 $\\angle DAC$，即 $${a - 5}^\\circ$。`),
          t(
            `This uses $180$, the total of one triangle. Two triangles have $360$ degrees.`,
            `这用的是一个三角形的内角和 $180$。两个三角形共有 $360$ 度。`,
          ),
          t(
            `This adds some of the given angles. The answer is what is left of $360$ after all four given angles.`,
            `这是把部分已知角相加。答案是 $360$ 减去四个已知角后剩下的部分。`,
          ),
        ],
      ),
      kiteFigure(a, b, a - 5, c),
    );
  }),
  spec("Interior and Exterior Angles in Connected Triangles", "相连三角形的内角和外角", ["the-exterior-angle-theorem"], (rng, hard) => {
    const [a, b] = [rng.int(20, 50), rng.int(30, 60)];
    if (!hard)
      return mc(
        rng,
        t(
          `Point $D$ lies on side $BC$ of triangle $ABC$. Angle $ABD$ is $${b}^\\circ$ and angle $BAD$ is $${a}^\\circ$. What is the measure of angle $ADC$, in degrees?`,
          `点 $D$ 在三角形 $ABC$ 的边 $BC$ 上。$\\angle ABD = ${b}^\\circ$，$\\angle BAD = ${a}^\\circ$。$\\angle ADC$ 是多少度？`,
        ),
        a + b,
        [180 - a - b, 180 - a, 180 - b],
        worked(
          [
            step(
              "Find angle ADB",
              "求三角形内的角",
              `In triangle $ABD$, $\\angle ADB = 180 - ${a} - ${b} = ${180 - a - b}$.`,
              `在三角形 $ABD$ 中，$\\angle ADB = 180 - ${a} - ${b} = ${180 - a - b}$。`,
            ),
            step(
              "Use the straight line",
              "利用平角",
              `$B$, $D$ and $C$ lie on a line, so $\\angle ADC = 180 - ${180 - a - b} = ${a + b}$.`,
              `$B$、$D$、$C$ 在一条直线上，所以 $\\angle ADC = 180 - ${180 - a - b} = ${a + b}$。`,
            ),
          ],
          t(
            `$\\angle ADC$ is an exterior angle of triangle $ABD$, so it equals $${a} + ${b} = ${a + b}$.`,
            `$\\angle ADC$ 是三角形 $ABD$ 的外角，所以等于 $${a} + ${b} = ${a + b}$。`,
          ),
          [
            t(
              `This is $\\angle ADB$, inside triangle $ABD$. $\\angle ADC$ is its supplement.`,
              `这是三角形 $ABD$ 内的 $\\angle ADB$。$\\angle ADC$ 是它的补角。`,
            ),
            t(
              `This is the supplement of angle $BAD$ alone. The exterior angle uses both remote angles.`,
              `这只是 $\\angle BAD$ 的补角。外角要用两个不相邻的内角。`,
            ),
            t(
              `This is the supplement of angle $ABD$ alone. The exterior angle uses both remote angles.`,
              `这只是 $\\angle ABD$ 的补角。外角要用两个不相邻的内角。`,
            ),
          ],
        ),
        cevianFigure(a, b),
      );
    const c = rng.int(20, 40);
    return spr(
      t(
        `Point $D$ lies on side $BC$ of triangle $ABC$. Angle $ABD$ is $${b}^\\circ$, angle $BAD$ is $${a}^\\circ$ and angle $DAC$ is $${c}^\\circ$. What is the measure of angle $ACD$, in degrees?`,
        `点 $D$ 在三角形 $ABC$ 的边 $BC$ 上。$\\angle ABD = ${b}^\\circ$，$\\angle BAD = ${a}^\\circ$，$\\angle DAC = ${c}^\\circ$。$\\angle ACD$ 是多少度？`,
      ),
      180 - a - b - c,
      [a + b, a + b + c, 180 - a - c],
      worked(
        [
          step(
            "Find the whole angle at A",
            "求顶点处的整个角",
            `$\\angle BAC = ${a} + ${c} = ${a + c}$.`,
            `$\\angle BAC = ${a} + ${c} = ${a + c}$。`,
          ),
          step(
            "Use the large triangle",
            "用大三角形",
            `In triangle $ABC$, $\\angle ACD = 180 - ${a + c} - ${b} = ${180 - a - b - c}$.`,
            `在三角形 $ABC$ 中，$\\angle ACD = 180 - ${a + c} - ${b} = ${180 - a - b - c}$。`,
          ),
        ],
        t(
          `In triangle $ADC$, $\\angle ADC = ${a} + ${b} = ${a + b}$ as an exterior angle, and $${a + b} + ${c} + ${180 - a - b - c} = 180$.`,
          `在三角形 $ADC$ 中，作为外角 $\\angle ADC = ${a} + ${b} = ${a + b}$，而 $${a + b} + ${c} + ${180 - a - b - c} = 180$。`,
        ),
        [
          t(
            `This is angle $ADC$, the exterior angle of triangle $ABD$, not angle $ACD$.`,
            `这是三角形 $ABD$ 的外角 $\\angle ADC$，不是 $\\angle ACD$。`,
          ),
          t(
            `This adds the given angles. Angle $ACD$ is what is left of $180$.`,
            `这是把已知角相加。$\\angle ACD$ 是 $180$ 减去它们剩下的部分。`,
          ),
          t(`This leaves out angle $B$, $${b}^\\circ$.`, `这里漏掉了 $\\angle B$，即 $${b}^\\circ$。`),
        ],
      ),
      cevianFigure(a, b, c),
    );
  }),
  spec("Areas of Rectangles and Squares", "矩形和正方形的面积", ["area-of-rectangles-and-squares"], (rng, hard) => {
    const [l, w, s] = [rng.int(6, 25), rng.int(2, 15), rng.int(3, 30)];
    if (!hard)
      return mc(
        rng,
        t(`A rectangle has length $${l}$ and width $${w}$. What is its area?`, `矩形长 $${l}$，宽 $${w}$。它的面积是多少？`),
        l * w,
        [2 * (l + w), l + w, l * l],
        worked(
          [step("Multiply length by width", "长乘宽", `$${l} \\times ${w} = ${l * w}$.`, `$${l} \\times ${w} = ${l * w}$。`)],
          t(`$\\frac{${l * w}}{${l}} = ${w}$, the width.`, `$\\frac{${l * w}}{${l}} = ${w}$，正是宽。`),
          [
            t(`This is the perimeter, the distance around, not the area.`, `这是周长，即一周的长度，不是面积。`),
            t(`This adds the length and width instead of multiplying.`, `这是把长和宽相加，而不是相乘。`),
            t(`This squares the length. The area multiplies length by width.`, `这是长的平方。面积是长乘宽。`),
          ],
        ),
      );
    return spr(
      t(
        `A square has area $${s * s}$. A rectangle has the same perimeter as the square and a width of $${s - 1}$. What is the area of the rectangle?`,
        `正方形面积为 $${s * s}$。一个矩形的周长与正方形相同，宽为 $${s - 1}$。矩形的面积是多少？`,
      ),
      (s + 1) * (s - 1),
      [s * s, s * (s - 1), 4 * s],
      worked(
        [
          step(
            "Find the square's perimeter",
            "求正方形的周长",
            `The side is $\\sqrt{${s * s}} = ${s}$, so the perimeter is $4 \\times ${s} = ${4 * s}$.`,
            `边长为 $\\sqrt{${s * s}} = ${s}$，所以周长为 $4 \\times ${s} = ${4 * s}$。`,
          ),
          step(
            "Find the rectangle's length",
            "求矩形的长",
            `Length plus width is half the perimeter, $${2 * s}$, so the length is $${2 * s} - ${s - 1} = ${s + 1}$.`,
            `长加宽是周长的一半 $${2 * s}$，所以长为 $${2 * s} - ${s - 1} = ${s + 1}$。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$${s + 1} \\times ${s - 1} = ${(s + 1) * (s - 1)}$.`,
            `$${s + 1} \\times ${s - 1} = ${(s + 1) * (s - 1)}$。`,
          ),
        ],
        t(
          `The rectangle's perimeter is $2(${s + 1} + ${s - 1}) = ${4 * s}$, the same as the square's.`,
          `矩形的周长为 $2(${s + 1} + ${s - 1}) = ${4 * s}$，与正方形相同。`,
        ),
        [
          t(
            `This is the square's area. The rectangle has the same perimeter, not the same area.`,
            `这是正方形的面积。矩形与它周长相同，面积不同。`,
          ),
          t(
            `This uses the square's side as the rectangle's length. The length is $${s + 1}$.`,
            `这是把正方形的边长当成了矩形的长。长应为 $${s + 1}$。`,
          ),
          t(`This is the perimeter of the square, not an area.`, `这是正方形的周长，不是面积。`),
        ],
      ),
    );
  }),
  spec("Perimeters of Squares, Rectangles, and Triangles", "正方形、矩形和三角形的周长", ["perimeter"], (rng, hard) => {
    const [l, w, k] = [rng.int(6, 25), rng.int(2, 15), rng.int(2, 5)];
    if (!hard)
      return mc(
        rng,
        t(`A rectangle has length $${l}$ and width $${w}$. What is its perimeter?`, `矩形长 $${l}$，宽 $${w}$。它的周长是多少？`),
        2 * (l + w),
        [l + w, l * w, 2 * l + w],
        worked(
          [
            step(
              "Add all four sides",
              "四条边相加",
              `A rectangle has two lengths and two widths: $${l} + ${w} + ${l} + ${w} = 2(${l} + ${w}) = ${2 * (l + w)}$.`,
              `矩形有两条长和两条宽：$${l} + ${w} + ${l} + ${w} = 2(${l} + ${w}) = ${2 * (l + w)}$。`,
            ),
          ],
          t(`Half the perimeter is $${l + w}$, one length plus one width.`, `周长的一半是 $${l + w}$，即一条长加一条宽。`),
          [
            t(`This is one length and one width, only half the way around.`, `这是一条长加一条宽，只是一周的一半。`),
            t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
            t(`This counts both lengths but only one width.`, `这算了两条长，却只算了一条宽。`),
          ],
        ),
        rectFigure(l, w, `${l}`, `${w}`),
      );
    const per = 2 * (k + 1) * w;
    return spr(
      t(
        `The length of a rectangle is $${k}$ times its width, and its perimeter is $${per}$. What is its length?`,
        `矩形的长是宽的 $${k}$ 倍，周长为 $${per}$。它的长是多少？`,
      ),
      k * w,
      [w, (k + 1) * w, 2 * k * w],
      worked(
        [
          step(
            "Write the perimeter",
            "写出周长",
            `With width $x$, the length is $${k}x$ and the perimeter is $2(${k}x + x) = ${2 * (k + 1)}x$.`,
            `设宽为 $x$，长为 $${k}x$，周长为 $2(${k}x + x) = ${2 * (k + 1)}x$。`,
          ),
          step(
            "Solve and find the length",
            "解出并求长",
            `$${2 * (k + 1)}x = ${per}$ gives $x = ${w}$, so the length is $${k} \\times ${w} = ${k * w}$.`,
            `由 $${2 * (k + 1)}x = ${per}$ 得 $x = ${w}$，所以长为 $${k} \\times ${w} = ${k * w}$。`,
          ),
        ],
        t(`$2(${k * w} + ${w}) = ${per}$.`, `$2(${k * w} + ${w}) = ${per}$。`),
        [
          t(`This is the width. The length is $${k}$ times it.`, `这是宽。长是它的 $${k}$ 倍。`),
          t(`This is half the perimeter, length plus width.`, `这是周长的一半，即长加宽。`),
          t(`This is both lengths together. The question asks for one.`, `这是两条长的和，题目问的是一条长。`),
        ],
      ),
      rectFigure(k, 1, `${k}x`, "x"),
    );
  }),
  spec(
    "Calculating Areas in the Coordinate Plane",
    "在坐标平面中计算面积",
    ["finding-areas-and-perimeters-in-the-coordinate-plane"],
    (rng, hard) => {
      const [x, y, w, h] = [rng.int(-6, 3), rng.int(-5, 3), rng.int(2, 9), rng.int(2, 9)];
      if (!hard)
        return mc(
          rng,
          t(
            `A rectangle has vertices at $(${x}, ${y})$, $(${x + w}, ${y})$, $(${x + w}, ${y + h})$ and $(${x}, ${y + h})$. What is its area?`,
            `矩形的顶点为 $(${x}, ${y})$、$(${x + w}, ${y})$、$(${x + w}, ${y + h})$ 和 $(${x}, ${y + h})$。它的面积是多少？`,
          ),
          w * h,
          [2 * (w + h), w + h, w * h + w],
          worked(
            [
              step(
                "Find the side lengths",
                "求边长",
                `The horizontal side runs from $x = ${x}$ to $x = ${x + w}$, so it is $${x + w} - ${par(x)} = ${w}$. The vertical side runs from $y = ${y}$ to $y = ${y + h}$, so it is $${y + h} - ${par(y)} = ${h}$.`,
                `水平边从 $x = ${x}$ 到 $x = ${x + w}$，长 $${x + w} - ${par(x)} = ${w}$。竖直边从 $y = ${y}$ 到 $y = ${y + h}$，长 $${y + h} - ${par(y)} = ${h}$。`,
              ),
              step("Multiply", "相乘", `$${w} \\times ${h} = ${w * h}$.`, `$${w} \\times ${h} = ${w * h}$。`),
            ],
            t(
              `The other two sides, from $(${x}, ${y + h})$ to $(${x + w}, ${y + h})$ and from $(${x + w}, ${y})$ to $(${x + w}, ${y + h})$, have the same lengths $${w}$ and $${h}$.`,
              `另外两条边，从 $(${x}, ${y + h})$ 到 $(${x + w}, ${y + h})$、从 $(${x + w}, ${y})$ 到 $(${x + w}, ${y + h})$，长度同样是 $${w}$ 和 $${h}$。`,
            ),
            [
              t(`This is the perimeter, not the area.`, `这是周长，不是面积。`),
              t(`This adds the side lengths instead of multiplying them.`, `这是把边长相加，而不是相乘。`),
              t(
                `This counts one row too many: it is $(${h} + 1) \\times ${w}$, as if the height were $${h + 1}$.`,
                `这多算了一行：它是 $(${h} + 1) \\times ${w}$，好像高是 $${h + 1}$。`,
              ),
            ],
          ),
        );
      return spr(
        t(
          `A triangle has vertices at $(${x}, ${y})$, $(${x + 2 * w}, ${y})$ and $(${x + 1}, ${y + h})$. What is its area?`,
          `三角形的顶点为 $(${x}, ${y})$、$(${x + 2 * w}, ${y})$ 和 $(${x + 1}, ${y + h})$。它的面积是多少？`,
        ),
        w * h,
        [2 * w * h, w + h, 2 * w + h],
        worked(
          [
            step(
              "Find the base",
              "求底",
              `Two vertices lie on the line $y = ${y}$, so the base is $${x + 2 * w} - ${par(x)} = ${2 * w}$.`,
              `两个顶点在直线 $y = ${y}$ 上，所以底为 $${x + 2 * w} - ${par(x)} = ${2 * w}$。`,
            ),
            step(
              "Find the height",
              "求高",
              `The third vertex is at $y = ${y + h}$, so the height is $${y + h} - ${par(y)} = ${h}$.`,
              `第三个顶点在 $y = ${y + h}$ 处，所以高为 $${y + h} - ${par(y)} = ${h}$。`,
            ),
            step(
              "Use the area formula",
              "用面积公式",
              `$\\frac{1}{2} \\times ${2 * w} \\times ${h} = ${w * h}$.`,
              `$\\frac{1}{2} \\times ${2 * w} \\times ${h} = ${w * h}$。`,
            ),
          ],
          t(
            `The height is the vertical distance to the base, so where the third vertex sits left or right does not matter; the triangle is half of a $${2 * w}$ by $${h}$ rectangle, whose area is $${2 * w * h}$.`,
            `高是到底边的竖直距离，第三个顶点左右位置不影响面积；三角形是 $${2 * w}$ 乘 $${h}$ 矩形面积 $${2 * w * h}$ 的一半。`,
          ),
          [
            t(`This forgets the $\\frac{1}{2}$ in the triangle area formula.`, `这里忘了三角形面积公式中的 $\\frac{1}{2}$。`),
            t(`This adds half the base and the height instead of multiplying.`, `这是把底的一半与高相加，而不是相乘。`),
            t(`This adds the base and the height instead of multiplying.`, `这是把底与高相加，而不是相乘。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Constructing Functions Representing Area and Perimeter",
    "构造表示面积和周长的函数",
    ["area-of-rectangles-and-squares"],
    (rng, hard) => {
      const [d, p] = [rng.int(2, 40), rng.int(10, 40) * 2];
      if (!hard)
        return mc(
          rng,
          t(
            `A rectangle has width $x$ and length $${d}$ more than its width. Which function gives its area?`,
            `矩形宽为 $x$，长比宽多 $${d}$。哪个函数给出它的面积？`,
          ),
          `A(x) = x(x + ${d})`,
          [`A(x) = 2x + ${d}`, `A(x) = x + ${d}`, `A(x) = 4x + ${2 * d}`, `A(x) = x^2 + ${d}`],
          worked(
            [
              step(
                "Write the length",
                "写出长",
                `The length is $${d}$ more than the width $x$, so it is $x + ${d}$.`,
                `长比宽 $x$ 多 $${d}$，所以长是 $x + ${d}$。`,
              ),
              step(
                "Multiply width by length",
                "宽乘长",
                `Area is width times length: $A(x) = x(x + ${d})$.`,
                `面积是宽乘长：$A(x) = x(x + ${d})$。`,
              ),
            ],
            t(
              `With $x = 1$ the rectangle is $1$ by $${1 + d}$, area $${1 + d}$, and $1(1 + ${d}) = ${1 + d}$.`,
              `取 $x = 1$，矩形是 $1$ 乘 $${1 + d}$，面积 $${1 + d}$，而 $1(1 + ${d}) = ${1 + d}$。`,
            ),
            [
              t(
                `This adds the width and the length, $x + (x + ${d})$. Area multiplies them.`,
                `这是把宽和长相加 $x + (x + ${d})$。面积要相乘。`,
              ),
              t(`This is only the length. Area is the width times the length.`, `这只是长。面积是宽乘长。`),
              t(`This is the perimeter, $2x + 2(x + ${d})$, not the area.`, `这是周长 $2x + 2(x + ${d})$，不是面积。`),
              t(
                `This multiplies $x$ by $x$ but adds the $${d}$. Distributing $x(x + ${d})$ gives $x^2 + ${d}x$.`,
                `这是 $x$ 乘 $x$ 后直接加 $${d}$。展开 $x(x + ${d})$ 得 $x^2 + ${d}x$。`,
              ),
            ],
          ),
        );
      return mc(
        rng,
        t(
          `A rectangle has perimeter $${p}$ and width $x$. Which function gives its area?`,
          `矩形周长为 $${p}$，宽为 $x$。哪个函数给出它的面积？`,
        ),
        `A(x) = x(${p / 2} - x)`,
        [`A(x) = x(${p} - x)`, `A(x) = x(${p} - 2x)`, `A(x) = ${p}x`, `A(x) = x(${p / 2} + x)`],
        worked(
          [
            step(
              "Find the length",
              "求长",
              `The perimeter is $2(\\text{width} + \\text{length}) = ${p}$, so width plus length is $${p / 2}$ and the length is $${p / 2} - x$.`,
              `周长 $2(\\text{宽} + \\text{长}) = ${p}$，所以宽加长是 $${p / 2}$，长为 $${p / 2} - x$。`,
            ),
            step("Multiply width by length", "宽乘长", `$A(x) = x(${p / 2} - x)$.`, `$A(x) = x(${p / 2} - x)$。`),
          ],
          t(
            `With $x = 1$ the length is $${p / 2 - 1}$, and the perimeter is $2(1 + ${p / 2 - 1}) = ${p}$, as given.`,
            `取 $x = 1$，长为 $${p / 2 - 1}$，周长 $2(1 + ${p / 2 - 1}) = ${p}$，与题目一致。`,
          ),
          [
            t(
              `This takes the length as $${p} - x$, using the whole perimeter. Width plus length is only half of it, $${p / 2}$.`,
              `这把长当成 $${p} - x$，用了整个周长。宽加长只是它的一半 $${p / 2}$。`,
            ),
            t(
              `This takes the length as $${p} - 2x$, the two lengths together. One length is $${p / 2} - x$.`,
              `这把长当成 $${p} - 2x$，那是两条长的和。一条长是 $${p / 2} - x$。`,
            ),
            t(`This multiplies the width by the perimeter, not by the length.`, `这是用宽乘周长，而不是乘长。`),
            t(
              `This adds the width to $${p / 2}$. The length is what is left after the width, $${p / 2} - x$.`,
              `这是把宽加到 $${p / 2}$ 上。长是减去宽后剩下的 $${p / 2} - x$。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Areas of Right Triangles", "直角三角形的面积", ["areas-of-right-triangles"], (rng, hard) => {
    const [a, b] = [rng.int(2, 15) * 2, rng.int(3, 20)];
    const [p, q, c, k] = rng.pick([
      [3, 4, 5, 2],
      [5, 12, 13, 1],
      [8, 15, 17, 1],
      [3, 4, 5, 3],
      [6, 8, 10, 2],
      [7, 24, 25, 1],
    ] as const);
    if (!hard)
      return mc(
        rng,
        t(
          `A right triangle has legs of lengths $${a}$ and $${b}$. What is its area?`,
          `直角三角形的直角边长为 $${a}$ 和 $${b}$。它的面积是多少？`,
        ),
        (a * b) / 2,
        [a * b, a + b, 2 * a * b],
        worked(
          [
            step(
              "Use the legs as base and height",
              "以直角边为底和高",
              `The legs meet at a right angle, so one is the base and the other is the height.`,
              `两条直角边成直角，所以一条是底，另一条是高。`,
            ),
            step(
              "Use the area formula",
              "用面积公式",
              `$\\frac{1}{2} \\times ${a} \\times ${b} = ${(a * b) / 2}$.`,
              `$\\frac{1}{2} \\times ${a} \\times ${b} = ${(a * b) / 2}$。`,
            ),
          ],
          t(
            `Two copies of the triangle make a $${a}$ by $${b}$ rectangle of area $${a * b}$, and $2 \\times ${(a * b) / 2} = ${a * b}$.`,
            `两个这样的三角形拼成 $${a}$ 乘 $${b}$ 的矩形，面积 $${a * b}$，而 $2 \\times ${(a * b) / 2} = ${a * b}$。`,
          ),
          [
            t(
              `This forgets the $\\frac{1}{2}$; it is the area of the rectangle on the two legs.`,
              `这里忘了 $\\frac{1}{2}$，那是以两直角边为边的矩形面积。`,
            ),
            t(`This adds the legs instead of multiplying them.`, `这是把两条直角边相加，而不是相乘。`),
            t(`This doubles the product instead of halving it.`, `这是把乘积翻倍，而不是取一半。`),
          ],
        ),
        rightFig(`${a}`, `${b}`, "c"),
      );
    const scale = rng.int(1, 5);
    const [leg, hyp, other] = [p * k * scale, c * k * scale, q * k * scale];
    return spr(
      t(
        `A right triangle has a leg of length $${leg}$ and a hypotenuse of length $${hyp}$. What is its area?`,
        `直角三角形一条直角边长 $${leg}$，斜边长 $${hyp}$。它的面积是多少？`,
      ),
      (leg * other) / 2,
      [leg * other, leg * hyp, (p + q + c) * k * scale],
      worked(
        [
          step(
            "Find the other leg",
            "求另一条直角边",
            `By the Pythagorean theorem, $\\sqrt{${hyp}^2 - ${leg}^2} = \\sqrt{${hyp * hyp} - ${leg * leg}} = \\sqrt{${other * other}} = ${other}$.`,
            `由勾股定理，$\\sqrt{${hyp}^2 - ${leg}^2} = \\sqrt{${hyp * hyp} - ${leg * leg}} = \\sqrt{${other * other}} = ${other}$。`,
          ),
          step(
            "Use the legs",
            "用两条直角边",
            `$\\frac{1}{2} \\times ${leg} \\times ${other} = ${(leg * other) / 2}$.`,
            `$\\frac{1}{2} \\times ${leg} \\times ${other} = ${(leg * other) / 2}$。`,
          ),
        ],
        t(
          `$${leg}^2 + ${other}^2 = ${leg * leg + other * other} = ${hyp}^2$.`,
          `$${leg}^2 + ${other}^2 = ${leg * leg + other * other} = ${hyp}^2$。`,
        ),
        [
          t(`This forgets the $\\frac{1}{2}$ in the triangle area formula.`, `这里忘了三角形面积公式中的 $\\frac{1}{2}$。`),
          t(
            `This multiplies a leg by the hypotenuse. The base and height are the two legs, which meet at the right angle.`,
            `这是用直角边乘斜边。底和高是在直角处相交的两条直角边。`,
          ),
          t(`This is the perimeter, $${leg} + ${other} + ${hyp}$, not the area.`, `这是周长 $${leg} + ${other} + ${hyp}$，不是面积。`),
        ],
      ),
    );
  }),
  spec("The Pythagorean Theorem", "勾股定理", ["the-pythagorean-theorem"], (rng, hard) => {
    const [p, q, c] = rng.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
      [20, 21, 29],
    ] as const);
    const s = rng.int(1, 7);
    if (!hard)
      return mc(
        rng,
        t(
          `A right triangle has legs of lengths $${p * s}$ and $${q * s}$. What is the length of the hypotenuse?`,
          `直角三角形的直角边长为 $${p * s}$ 和 $${q * s}$。斜边长是多少？`,
        ),
        c * s,
        [(p + q) * s, Math.abs(q - p) * s, (c + 1) * s],
        worked(
          [
            step(
              "Square and add the legs",
              "两直角边平方相加",
              `$c^2 = ${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2} + ${(q * s) ** 2} = ${(c * s) ** 2}$.`,
              `$c^2 = ${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2} + ${(q * s) ** 2} = ${(c * s) ** 2}$。`,
            ),
            step(
              "Take the square root",
              "开平方",
              `$c = \\sqrt{${(c * s) ** 2}} = ${c * s}$.`,
              `$c = \\sqrt{${(c * s) ** 2}} = ${c * s}$。`,
            ),
          ],
          t(
            `The hypotenuse $${c * s}$ is longer than each leg and shorter than their sum $${(p + q) * s}$, as every triangle's sides must be.`,
            `斜边 $${c * s}$ 比每条直角边长，又比两直角边之和 $${(p + q) * s}$ 短，符合三角形边长的要求。`,
          ),
          [
            t(
              `This adds the legs. The Pythagorean theorem adds their squares, then takes the square root.`,
              `这是把两条直角边相加。勾股定理是把它们的平方相加，再开平方。`,
            ),
            t(
              `This subtracts the legs. For the hypotenuse, add the squares of the legs.`,
              `这是两条直角边相减。求斜边要把两直角边的平方相加。`,
            ),
            t(
              `This is close but not exact: $${(c + 1) * s}^2 = ${((c + 1) * s) ** 2}$, not $${(c * s) ** 2}$.`,
              `这接近但不对：$${(c + 1) * s}^2 = ${((c + 1) * s) ** 2}$，不是 $${(c * s) ** 2}$。`,
            ),
          ],
        ),
        rightFig(`${p * s}`, `${q * s}`, "c"),
      );
    return spr(
      t(
        `A right triangle has a hypotenuse of length $${c * s}$ and a leg of length $${q * s}$. What is the length of the other leg?`,
        `直角三角形的斜边长 $${c * s}$，一条直角边长 $${q * s}$。另一条直角边长是多少？`,
      ),
      p * s,
      [(c - q) * s, (c + q) * s, c * s],
      worked(
        [
          step(
            "Subtract the squares",
            "平方相减",
            `The leg squared is the hypotenuse squared minus the other leg squared: $${(c * s) ** 2} - ${(q * s) ** 2} = ${(p * s) ** 2}$.`,
            `直角边的平方等于斜边的平方减去另一直角边的平方：$${(c * s) ** 2} - ${(q * s) ** 2} = ${(p * s) ** 2}$。`,
          ),
          step("Take the square root", "开平方", `$\\sqrt{${(p * s) ** 2}} = ${p * s}$.`, `$\\sqrt{${(p * s) ** 2}} = ${p * s}$。`),
        ],
        t(
          `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$.`,
          `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$。`,
        ),
        [
          t(
            `This subtracts the lengths, not their squares. Square, subtract, then take the square root.`,
            `这是长度相减，而不是平方相减。要先平方、再相减、再开方。`,
          ),
          t(`This adds the sides. A leg is shorter than the hypotenuse.`, `这是把边相加。直角边比斜边短。`),
          t(`This is the hypotenuse itself, not the other leg.`, `这是斜边本身，不是另一条直角边。`),
        ],
      ),
    );
  }),
  spec(
    "Modeling Situations Using the Pythagorean Theorem",
    "用勾股定理为情境建模",
    ["solving-real-world-problems-using-the-pythagorean-theorem"],
    (rng, hard) => {
      const [p, q, c] = rng.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [6, 8, 10],
      ] as const);
      const s = rng.int(1, 8);
      if (!hard)
        return mc(
          rng,
          t(
            `A cyclist rides $${p * s}$ miles north and then $${q * s}$ miles east. How far is the cyclist from the starting point, in miles?`,
            `一名骑行者向北骑 $${p * s}$ 英里，再向东骑 $${q * s}$ 英里。他距起点多少英里？`,
          ),
          c * s,
          [(p + q) * s, (q - p) * s, (c + 2) * s],
          worked(
            [
              step(
                "Draw the right triangle",
                "画出直角三角形",
                `North and east meet at a right angle, so the two rides are legs and the distance back to the start is the hypotenuse.`,
                `向北和向东成直角，所以两段路程是直角边，回到起点的距离是斜边。`,
              ),
              step(
                "Use the Pythagorean theorem",
                "用勾股定理",
                `$\\sqrt{${p * s}^2 + ${q * s}^2} = \\sqrt{${(p * s) ** 2 + (q * s) ** 2}} = ${c * s}$.`,
                `$\\sqrt{${p * s}^2 + ${q * s}^2} = \\sqrt{${(p * s) ** 2 + (q * s) ** 2}} = ${c * s}$。`,
              ),
            ],
            t(
              `$${c * s}^2 = ${(c * s) ** 2}$, and $${(p * s) ** 2} + ${(q * s) ** 2} = ${(c * s) ** 2}$.`,
              `$${c * s}^2 = ${(c * s) ** 2}$，而 $${(p * s) ** 2} + ${(q * s) ** 2} = ${(c * s) ** 2}$。`,
            ),
            [
              t(`This is the distance ridden, not the straight-line distance from the start.`, `这是骑过的总路程，不是到起点的直线距离。`),
              t(`This subtracts the two rides. Square them, add, then take the square root.`, `这是两段路程相减。要平方、相加、再开方。`),
              t(
                `This is close but not exact: $${(c + 2) * s}^2 = ${((c + 2) * s) ** 2}$, not $${(c * s) ** 2}$.`,
                `这接近但不对：$${(c + 2) * s}^2 = ${((c + 2) * s) ** 2}$，不是 $${(c * s) ** 2}$。`,
              ),
            ],
          ),
        );
      return spr(
        t(
          `A $${c * s}$-foot ladder leans against a wall with its base $${p * s}$ feet from the wall. How high up the wall does it reach, in feet?`,
          `一把 $${c * s}$ 英尺长的梯子靠在墙上，底端离墙 $${p * s}$ 英尺。它能达到墙上多高（英尺）？`,
        ),
        q * s,
        [(c - p) * s, (c + p) * s, c * s],
        worked(
          [
            step(
              "Draw the right triangle",
              "画出直角三角形",
              `The wall meets the ground at a right angle. The ladder is the hypotenuse, $${c * s}$, and the distance from the wall is a leg, $${p * s}$.`,
              `墙与地面成直角。梯子是斜边 $${c * s}$，离墙的距离是一条直角边 $${p * s}$。`,
            ),
            step(
              "Find the other leg",
              "求另一条直角边",
              `$\\sqrt{${(c * s) ** 2} - ${(p * s) ** 2}} = \\sqrt{${(q * s) ** 2}} = ${q * s}$.`,
              `$\\sqrt{${(c * s) ** 2} - ${(p * s) ** 2}} = \\sqrt{${(q * s) ** 2}} = ${q * s}$。`,
            ),
          ],
          t(
            `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$.`,
            `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$。`,
          ),
          [
            t(`This subtracts the lengths, not their squares.`, `这是长度相减，而不是平方相减。`),
            t(
              `This adds the ladder and the distance. The height is a leg, shorter than the ladder.`,
              `这是把梯长和距离相加。高度是直角边，比梯子短。`,
            ),
            t(
              `This is the length of the ladder. It reaches less high than its length unless it stands straight up.`,
              `这是梯子的长度。除非竖直放置，梯子能到的高度小于它的长度。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Problem-Solving With Isosceles Right Triangles", "用等腰直角三角形解题", ["isosceles-right-triangles"], (rng, hard) => {
    const a = rng.int(2, 30);
    if (!hard)
      return mc(
        rng,
        t(
          `An isosceles right triangle has legs of length $${a}$. What is the length of its hypotenuse?`,
          `等腰直角三角形的直角边长为 $${a}$。斜边长是多少？`,
        ),
        `${a}\\sqrt{2}`,
        [`${2 * a}`, `${a}\\sqrt{3}`, `\\frac{${a}\\sqrt{2}}{2}`, `${2 * a}\\sqrt{2}`],
        worked(
          [
            step(
              "Use the Pythagorean theorem",
              "用勾股定理",
              `$c^2 = ${a}^2 + ${a}^2 = 2 \\times ${a * a} = ${2 * a * a}$.`,
              `$c^2 = ${a}^2 + ${a}^2 = 2 \\times ${a * a} = ${2 * a * a}$。`,
            ),
            step(
              "Simplify the root",
              "化简根式",
              `$c = \\sqrt{${a * a} \\times 2} = ${a}\\sqrt{2}$. In a $45$-$45$-$90$ triangle the hypotenuse is a leg times $\\sqrt{2}$.`,
              `$c = \\sqrt{${a * a} \\times 2} = ${a}\\sqrt{2}$。在 $45$-$45$-$90$ 三角形中，斜边等于直角边乘 $\\sqrt{2}$。`,
            ),
          ],
          t(
            `$(${a}\\sqrt{2})^2 = ${a * a} \\times 2 = ${2 * a * a} = ${a}^2 + ${a}^2$.`,
            `$(${a}\\sqrt{2})^2 = ${a * a} \\times 2 = ${2 * a * a} = ${a}^2 + ${a}^2$。`,
          ),
          [
            t(
              `This adds the legs. The hypotenuse is shorter than their sum: it is a leg times $\\sqrt{2}$.`,
              `这是把两条直角边相加。斜边比它们的和短，等于直角边乘 $\\sqrt{2}$。`,
            ),
            t(
              `$\\sqrt{3}$ belongs to the $30$-$60$-$90$ triangle. With two equal legs, use $\\sqrt{2}$.`,
              `$\\sqrt{3}$ 属于 $30$-$60$-$90$ 三角形。两条直角边相等时用 $\\sqrt{2}$。`,
            ),
            t(
              `This divides by $\\sqrt{2}$, which gives a leg from the hypotenuse. Here the leg is given, so multiply.`,
              `这是除以 $\\sqrt{2}$，那是由斜边求直角边。这里已知直角边，应该乘。`,
            ),
            t(`This doubles the leg before multiplying by $\\sqrt{2}$.`, `这是先把直角边翻倍再乘 $\\sqrt{2}$。`),
          ],
        ),
        polyFigure(rightPts(1, 1), { s: [`${a}`, `${a}`, "?"], right: 1 }),
      );
    return spr(
      t(
        `An isosceles right triangle has a hypotenuse of length $${2 * a}$. What is its area?`,
        `等腰直角三角形的斜边长为 $${2 * a}$。它的面积是多少？`,
      ),
      a * a,
      [a * a * 2, a * a * 4, 2 * a],
      worked(
        [
          step(
            "Find a leg",
            "求直角边",
            `The hypotenuse is a leg times $\\sqrt{2}$, so each leg is $\\frac{${2 * a}}{\\sqrt{2}} = ${a}\\sqrt{2}$.`,
            `斜边等于直角边乘 $\\sqrt{2}$，所以每条直角边是 $\\frac{${2 * a}}{\\sqrt{2}} = ${a}\\sqrt{2}$。`,
          ),
          step(
            "Use the legs",
            "用两条直角边",
            `$\\frac{1}{2}(${a}\\sqrt{2})(${a}\\sqrt{2}) = \\frac{1}{2} \\times ${2 * a * a} = ${a * a}$.`,
            `$\\frac{1}{2}(${a}\\sqrt{2})(${a}\\sqrt{2}) = \\frac{1}{2} \\times ${2 * a * a} = ${a * a}$。`,
          ),
        ],
        t(
          `The legs squared add to $${2 * a * a} + ${2 * a * a} = ${4 * a * a} = ${2 * a}^2$, the hypotenuse squared.`,
          `两直角边的平方和是 $${2 * a * a} + ${2 * a * a} = ${4 * a * a} = ${2 * a}^2$，正是斜边的平方。`,
        ),
        [
          t(`This forgets the $\\frac{1}{2}$: it is the leg squared.`, `这里忘了 $\\frac{1}{2}$，它是直角边的平方。`),
          t(`This is the hypotenuse squared, not the area.`, `这是斜边的平方，不是面积。`),
          t(`This is the hypotenuse itself, a length, not an area.`, `这是斜边本身，是长度不是面积。`),
        ],
      ),
      polyFigure(rightPts(1, 1), { s: ["", "", `${2 * a}`], right: 1 }),
    );
  }),
  spec("Problem-Solving With Special Triangles", "用特殊三角形解题", ["thirty-sixty-ninety-triangles"], (rng, hard) => {
    const a = rng.int(2, 30);
    if (!hard)
      return mc(
        rng,
        t(
          `In a $30$-$60$-$90$ triangle, the shortest side has length $${a}$. What is the length of the hypotenuse?`,
          `在 $30$-$60$-$90$ 三角形中，最短边长为 $${a}$。斜边长是多少？`,
        ),
        2 * a,
        [`${a}\\sqrt{3}`, `${a}\\sqrt{2}`, 3 * a],
        worked(
          [
            step(
              "Recall the side ratio",
              "回忆边长比",
              `The sides of a $30$-$60$-$90$ triangle are in the ratio $1 : \\sqrt{3} : 2$, opposite $30^\\circ$, $60^\\circ$ and $90^\\circ$.`,
              `$30$-$60$-$90$ 三角形三边之比为 $1 : \\sqrt{3} : 2$，分别对着 $30^\\circ$、$60^\\circ$ 和 $90^\\circ$。`,
            ),
            step(
              "Scale it",
              "按比例放大",
              `The shortest side is $${a}$, so the hypotenuse is $2 \\times ${a} = ${2 * a}$.`,
              `最短边是 $${a}$，所以斜边是 $2 \\times ${a} = ${2 * a}$。`,
            ),
          ],
          t(
            `The middle side is $${a}\\sqrt{3}$, and $${a}^2 + (${a}\\sqrt{3})^2 = ${a * a} + ${3 * a * a} = ${4 * a * a} = ${2 * a}^2$.`,
            `中间的边是 $${a}\\sqrt{3}$，而 $${a}^2 + (${a}\\sqrt{3})^2 = ${a * a} + ${3 * a * a} = ${4 * a * a} = ${2 * a}^2$。`,
          ),
          [
            t(`This is the side opposite $60^\\circ$, not the hypotenuse.`, `这是 $60^\\circ$ 所对的边，不是斜边。`),
            t(`$\\sqrt{2}$ belongs to the $45$-$45$-$90$ triangle.`, `$\\sqrt{2}$ 属于 $45$-$45$-$90$ 三角形。`),
            t(`This uses a ratio of $3$. The hypotenuse is twice the shortest side.`, `这是用了 $3$ 倍。斜边是最短边的两倍。`),
          ],
        ),
        polyFigure(rightPts(Math.sqrt(3), 1), { a: ["60°", null, "30°"], s: [`${a}`, null, "?"], right: 1 }),
      );
    return mc(
      rng,
      t(
        `In a $30$-$60$-$90$ triangle, the hypotenuse has length $${2 * a}$. What is the length of the side opposite the $60^\\circ$ angle?`,
        `在 $30$-$60$-$90$ 三角形中，斜边长为 $${2 * a}$。$60^\\circ$ 角所对的边长是多少？`,
      ),
      `${a}\\sqrt{3}`,
      [`${a}`, `${2 * a}\\sqrt{3}`, `${a}\\sqrt{2}`, `${a + 1}\\sqrt{3}`],
      worked(
        [
          step(
            "Find the shortest side",
            "求最短边",
            `The hypotenuse is twice the shortest side, so the side opposite $30^\\circ$ is $\\frac{${2 * a}}{2} = ${a}$.`,
            `斜边是最短边的两倍，所以 $30^\\circ$ 所对的边是 $\\frac{${2 * a}}{2} = ${a}$。`,
          ),
          step(
            "Multiply by the root of 3",
            "乘以根号三",
            `The side opposite $60^\\circ$ is the shortest side times $\\sqrt{3}$: $${a}\\sqrt{3}$.`,
            `$60^\\circ$ 所对的边等于最短边乘 $\\sqrt{3}$：$${a}\\sqrt{3}$。`,
          ),
        ],
        t(
          `$${a}^2 + (${a}\\sqrt{3})^2 = ${a * a} + ${3 * a * a} = ${4 * a * a} = ${2 * a}^2$.`,
          `$${a}^2 + (${a}\\sqrt{3})^2 = ${a * a} + ${3 * a * a} = ${4 * a * a} = ${2 * a}^2$。`,
        ),
        [
          t(`This is the side opposite $30^\\circ$, the shortest side.`, `这是 $30^\\circ$ 所对的最短边。`),
          t(
            `This multiplies the hypotenuse by $\\sqrt{3}$. Halve it first to get the shortest side.`,
            `这是用斜边乘 $\\sqrt{3}$。应先取一半得到最短边。`,
          ),
          t(`$\\sqrt{2}$ belongs to the $45$-$45$-$90$ triangle.`, `$\\sqrt{2}$ 属于 $45$-$45$-$90$ 三角形。`),
          t(`The shortest side is $${a}$, half the hypotenuse, not $${a + 1}$.`, `最短边是斜边的一半 $${a}$，不是 $${a + 1}$。`),
        ],
      ),
      polyFigure(rightPts(Math.sqrt(3), 1), { a: ["60°", null, "30°"], s: [null, "?", `${2 * a}`], right: 1 }),
    );
  }),
  spec(
    "Further Problem-Solving With Special Triangles",
    "进一步用特殊三角形解题",
    ["area-of-thirty-sixty-ninety-triangles"],
    (rng, hard) => {
      const a = rng.int(1, 30) * 2;
      const h = rootThree(a / 2);
      if (!hard)
        return mc(
          rng,
          t(`An equilateral triangle has side length $${a}$. What is its height?`, `等边三角形的边长为 $${a}$。它的高是多少？`),
          h,
          [`${a}\\sqrt{3}`, `${a / 2}`, `${a}\\sqrt{2}`, `${a / 2 + 1}\\sqrt{3}`],
          worked(
            [
              step(
                "Split the triangle",
                "分割三角形",
                `The height cuts the base in half and makes two $30$-$60$-$90$ triangles, each with hypotenuse $${a}$ and shortest side $${a / 2}$.`,
                `高把底边平分，形成两个 $30$-$60$-$90$ 三角形，每个的斜边为 $${a}$，最短边为 $${a / 2}$。`,
              ),
              step(
                "Use the side ratio",
                "用边长比",
                `The height is opposite $60^\\circ$, so it is $${a / 2}$ times $\\sqrt{3}$: $${h}$.`,
                `高对着 $60^\\circ$ 角，所以等于 $${a / 2}$ 乘 $\\sqrt{3}$：$${h}$。`,
              ),
            ],
            t(
              `$${a / 2}^2 + (${h})^2 = ${(a * a) / 4} + ${(3 * a * a) / 4} = ${a * a} = ${a}^2$.`,
              `$${a / 2}^2 + (${h})^2 = ${(a * a) / 4} + ${(3 * a * a) / 4} = ${a * a} = ${a}^2$。`,
            ),
            [
              t(
                `This multiplies the whole side by $\\sqrt{3}$. The short leg is half the side.`,
                `这是用整条边乘 $\\sqrt{3}$。短直角边只是边长的一半。`,
              ),
              t(`This is half the base, the short leg, not the height.`, `这是底边的一半，即短直角边，不是高。`),
              t(`$\\sqrt{2}$ belongs to the $45$-$45$-$90$ triangle.`, `$\\sqrt{2}$ 属于 $45$-$45$-$90$ 三角形。`),
              t(`The short leg is $${a / 2}$, not $${a / 2 + 1}$.`, `短直角边是 $${a / 2}$，不是 $${a / 2 + 1}$。`),
            ],
          ),
          equilateralFigure(`${a}`, "?"),
        );
      return spr(
        t(
          `An equilateral triangle has side length $${a}$. Its area is $k\\sqrt{3}$. What is the value of $k$?`,
          `等边三角形的边长为 $${a}$，面积为 $k\\sqrt{3}$。$k$ 的值是多少？`,
        ),
        (a * a) / 4,
        [(a * a) / 2, a * a, a / 2],
        worked(
          [
            step(
              "Find the height",
              "求高",
              `The height makes two $30$-$60$-$90$ triangles with short leg $${a / 2}$, so the height is $${h}$.`,
              `高形成两个短直角边为 $${a / 2}$ 的 $30$-$60$-$90$ 三角形，所以高为 $${h}$。`,
            ),
            step(
              "Use the area formula",
              "用面积公式",
              `$\\frac{1}{2} \\times ${a} \\times ${h} = ${rootThree((a * a) / 4)}$, so $k = ${(a * a) / 4}$.`,
              `$\\frac{1}{2} \\times ${a} \\times ${h} = ${rootThree((a * a) / 4)}$，所以 $k = ${(a * a) / 4}$。`,
            ),
          ],
          t(
            `The formula $\\frac{\\sqrt{3}}{4}s^2$ gives $\\frac{\\sqrt{3}}{4} \\times ${a * a} = ${rootThree((a * a) / 4)}$.`,
            `公式 $\\frac{\\sqrt{3}}{4}s^2$ 给出 $\\frac{\\sqrt{3}}{4} \\times ${a * a} = ${rootThree((a * a) / 4)}$。`,
          ),
          [
            t(
              `This multiplies the base by the height and forgets the $\\frac{1}{2}$, so it is twice the area.`,
              `这是用底乘高，漏掉了 $\\frac{1}{2}$，得到的是面积的两倍。`,
            ),
            t(`This is the side squared. The area is $\\frac{\\sqrt{3}}{4}$ of it.`, `这是边长的平方。面积是它的 $\\frac{\\sqrt{3}}{4}$。`),
            t(`This is half the side, the short leg, not the area.`, `这是边长的一半，即短直角边，不是面积。`),
          ],
        ),
        equilateralFigure(`${a}`, null),
      );
    },
  ),
  spec(
    "Solving Right Triangle Problems by Manipulating Radicals",
    "通过根式运算解直角三角形问题",
    ["the-pythagorean-theorem"],
    (rng, hard) => {
      const [a, b, n] = [rng.int(2, 9), rng.int(2, 9), rng.pick([2, 3, 5, 6, 7])];
      if (!hard)
        return spr(
          t(
            `A right triangle has legs of lengths $${a}\\sqrt{${n}}$ and $${b}\\sqrt{${n}}$. The square of its hypotenuse is $k$. What is the value of $k$?`,
            `直角三角形的直角边长为 $${a}\\sqrt{${n}}$ 和 $${b}\\sqrt{${n}}$。斜边的平方为 $k$。$k$ 的值是多少？`,
          ),
          (a * a + b * b) * n,
          [a * a + b * b, (a + b) ** 2 * n, (a + b) * n],
          worked(
            [
              step(
                "Square each leg",
                "每条直角边平方",
                `$(${a}\\sqrt{${n}})^2 = ${a * a} \\times ${n} = ${a * a * n}$ and $(${b}\\sqrt{${n}})^2 = ${b * b} \\times ${n} = ${b * b * n}$.`,
                `$(${a}\\sqrt{${n}})^2 = ${a * a} \\times ${n} = ${a * a * n}$，$(${b}\\sqrt{${n}})^2 = ${b * b} \\times ${n} = ${b * b * n}$。`,
              ),
              step(
                "Add",
                "相加",
                `$k = ${a * a * n} + ${b * b * n} = ${(a * a + b * b) * n}$.`,
                `$k = ${a * a * n} + ${b * b * n} = ${(a * a + b * b) * n}$。`,
              ),
            ],
            t(
              `Factoring out $${n}$: $${n}(${a}^2 + ${b}^2) = ${n} \\times ${a * a + b * b} = ${(a * a + b * b) * n}$.`,
              `提出 $${n}$：$${n}(${a}^2 + ${b}^2) = ${n} \\times ${a * a + b * b} = ${(a * a + b * b) * n}$。`,
            ),
            [
              t(
                `This squares only the whole-number parts. $(\\sqrt{${n}})^2 = ${n}$ multiplies each square.`,
                `这只平方了整数部分。$(\\sqrt{${n}})^2 = ${n}$ 也要乘进每个平方。`,
              ),
              t(
                `This squares the sum of the legs. The theorem adds the squares of the legs.`,
                `这是把两直角边之和平方。定理是把两直角边的平方相加。`,
              ),
              t(`This adds the coefficients and multiplies by $${n}$ without squaring.`, `这是把系数相加再乘 $${n}$，没有平方。`),
            ],
          ),
          polyFigure(rightPts(b, a), { s: [`${a}√${n}`, `${b}√${n}`, null], right: 1 }),
        );
      const [p, q, c] = rng.pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
      ] as const);
      return mc(
        rng,
        t(
          `A right triangle has legs of lengths $${p * a}\\sqrt{${n}}$ and $${q * a}\\sqrt{${n}}$. What is the length of the hypotenuse?`,
          `直角三角形的直角边长为 $${p * a}\\sqrt{${n}}$ 和 $${q * a}\\sqrt{${n}}$。斜边长是多少？`,
        ),
        `${c * a}\\sqrt{${n}}`,
        [`${(p + q) * a}\\sqrt{${n}}`, `${c * a}`, `${c * a * n}`, `${c * a}\\sqrt{${2 * n}}`],
        worked(
          [
            step(
              "Find the common factor",
              "找公因数",
              `Both legs are multiples of $${a}\\sqrt{${n}}$: $${p}$ and $${q}$ of them.`,
              `两条直角边都是 $${a}\\sqrt{${n}}$ 的倍数，分别是 $${p}$ 倍和 $${q}$ 倍。`,
            ),
            step(
              "Use the triple",
              "用勾股数",
              `A $${p}$-$${q}$-$${c}$ right triangle scaled by $${a}\\sqrt{${n}}$ has hypotenuse $${c} \\times ${a}\\sqrt{${n}} = ${c * a}\\sqrt{${n}}$.`,
              `把 $${p}$-$${q}$-$${c}$ 直角三角形放大 $${a}\\sqrt{${n}}$ 倍，斜边为 $${c} \\times ${a}\\sqrt{${n}} = ${c * a}\\sqrt{${n}}$。`,
            ),
          ],
          t(
            `$(${p * a}\\sqrt{${n}})^2 + (${q * a}\\sqrt{${n}})^2 = ${(p * a) ** 2 * n} + ${(q * a) ** 2 * n} = ${(c * a) ** 2 * n} = (${c * a}\\sqrt{${n}})^2$.`,
            `$(${p * a}\\sqrt{${n}})^2 + (${q * a}\\sqrt{${n}})^2 = ${(p * a) ** 2 * n} + ${(q * a) ** 2 * n} = ${(c * a) ** 2 * n} = (${c * a}\\sqrt{${n}})^2$。`,
          ),
          [
            t(
              `This adds the legs. The hypotenuse comes from the squares of the legs.`,
              `这是把两条直角边相加。斜边要由两直角边的平方求出。`,
            ),
            t(`This drops the $\\sqrt{${n}}$ that every side shares.`, `这里丢掉了每条边共有的 $\\sqrt{${n}}$。`),
            t(`This multiplies by $${n}$ instead of $\\sqrt{${n}}$.`, `这是乘了 $${n}$，而不是 $\\sqrt{${n}}$。`),
            t(
              `This doubles the number under the root. The common factor $\\sqrt{${n}}$ stays as it is.`,
              `这是把根号下的数翻倍。公因数 $\\sqrt{${n}}$ 保持不变。`,
            ),
          ],
        ),
        polyFigure(rightPts(q, p), { s: [`${p * a}√${n}`, `${q * a}√${n}`, "?"], right: 1 }),
      );
    },
  ),
  spec("Radians", "弧度", ["introduction-to-radians"], (rng, hard) => {
    const d = rng.pick([15, 30, 36, 40, 45, 60, 72, 90, 120, 135, 144, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360, 20, 10, 18, 12]);
    const g = gcd2(d, 180);
    const frac = d === 180 ? "\\pi" : `\\frac{${d / g === 1 ? "" : d / g}\\pi}{${180 / g}}`;
    const form = 180 / g === 1 ? (d / g === 1 ? "\\pi" : `${d / g}\\pi`) : frac;
    const reduce =
      180 / g === 1
        ? `$\\frac{${d}}{180} = ${d / g}$`
        : `$\\frac{${d}}{180}$ reduces to $\\frac{${d / g}}{${180 / g}}$ after dividing by $${g}$`;
    const reduceZh =
      180 / g === 1 ? `$\\frac{${d}}{180} = ${d / g}$` : `$\\frac{${d}}{180}$ 约去 $${g}$ 后为 $\\frac{${d / g}}{${180 / g}}$`;
    if (!hard)
      return mc(
        rng,
        t(`What is $${d}^\\circ$ in radians?`, `$${d}^\\circ$ 等于多少弧度？`),
        form,
        [`\\frac{${d + 1}\\pi}{180}`, `\\frac{${d}}{\\pi}`, `\\frac{180}{${d}\\pi}`, `${d}\\pi`],
        worked(
          [
            step(
              "Multiply by the conversion factor",
              "乘以换算因子",
              `$180^\\circ$ is $\\pi$ radians, so multiply by $\\frac{\\pi}{180}$: $${d} \\times \\frac{\\pi}{180} = \\frac{${d}\\pi}{180}$.`,
              `$180^\\circ$ 等于 $\\pi$ 弧度，所以乘以 $\\frac{\\pi}{180}$：$${d} \\times \\frac{\\pi}{180} = \\frac{${d}\\pi}{180}$。`,
            ),
            step("Simplify", "化简", `${reduce}, so the angle is $${form}$.`, `${reduceZh}，所以这个角是 $${form}$。`),
          ],
          t(`Back to degrees: $${form} \\times \\frac{180}{\\pi} = ${d}$.`, `换回度数：$${form} \\times \\frac{180}{\\pi} = ${d}$。`),
          [
            t(
              `This adds $1$ to the degrees. Multiply exactly by $\\frac{\\pi}{180}$.`,
              `这是给度数加了 $1$。应准确地乘以 $\\frac{\\pi}{180}$。`,
            ),
            t(
              `This divides by $\\pi$. Degrees become radians by multiplying by $\\frac{\\pi}{180}$.`,
              `这是除以 $\\pi$。度化弧度要乘以 $\\frac{\\pi}{180}$。`,
            ),
            t(
              `This turns the conversion factor upside down. Use $\\frac{\\pi}{180}$, not $\\frac{180}{\\pi}$.`,
              `这是把换算因子倒过来了。应该用 $\\frac{\\pi}{180}$，而不是 $\\frac{180}{\\pi}$。`,
            ),
            t(`This multiplies by $\\pi$ but forgets to divide by $180$.`, `这是乘了 $\\pi$，却忘了除以 $180$。`),
          ],
        ),
      );
    return spr(
      t(`An angle measures $${form}$ radians. What is its measure in degrees?`, `一个角为 $${form}$ 弧度。它是多少度？`),
      d,
      [d * 2, d + 45, d + 90],
      worked(
        [
          step(
            "Multiply by the conversion factor",
            "乘以换算因子",
            `$\\pi$ radians is $180^\\circ$, so multiply by $\\frac{180}{\\pi}$: $${form} \\times \\frac{180}{\\pi}$.`,
            `$\\pi$ 弧度等于 $180^\\circ$，所以乘以 $\\frac{180}{\\pi}$：$${form} \\times \\frac{180}{\\pi}$。`,
          ),
          step(
            "Simplify",
            "化简",
            `The $\\pi$ cancels, leaving ${180 / g === 1 ? `$${d / g} \\times 180 = ${d}$` : `$\\frac{${d / g} \\times 180}{${180 / g}} = ${d}$`}.`,
            `$\\pi$ 约去，剩下 ${180 / g === 1 ? `$${d / g} \\times 180 = ${d}$` : `$\\frac{${d / g} \\times 180}{${180 / g}} = ${d}$`}。`,
          ),
        ],
        t(`$${d} \\times \\frac{\\pi}{180}$ simplifies back to $${form}$.`, `$${d} \\times \\frac{\\pi}{180}$ 化简后回到 $${form}$。`),
        [
          t(
            `This doubles the angle. One $\\pi$ is $180^\\circ$, not $360^\\circ$.`,
            `这是把角翻倍了。一个 $\\pi$ 是 $180^\\circ$，不是 $360^\\circ$。`,
          ),
          t(`This adds $45$. Multiply by $\\frac{180}{\\pi}$ exactly.`, `这是加了 $45$。应准确地乘以 $\\frac{180}{\\pi}$。`),
          t(`This adds $90$. Multiply by $\\frac{180}{\\pi}$ exactly.`, `这是加了 $90$。应准确地乘以 $\\frac{180}{\\pi}$。`),
        ],
      ),
    );
  }),
  spec("Arc Lengths of Sectors", "扇形的弧长", ["calculating-arc-lengths-of-circular-sectors"], (rng, hard) => {
    const [r, k, d] = [rng.int(2, 12), rng.int(1, 5), rng.pick([3, 4, 6])];
    const theta = 180 / d;
    if (!hard)
      return mc(
        rng,
        t(
          `A circle has radius $${r * d}$. What is the length of the arc cut by a central angle of $${theta}^\\circ$?`,
          `圆的半径为 $${r * d}$。$${theta}^\\circ$ 的圆心角所对的弧长是多少？`,
        ),
        `${r}\\pi`,
        [`${2 * r}\\pi`, `${r * d}\\pi`, `${r * r}\\pi`, `${r + 1}\\pi`],
        worked(
          [
            step(
              "Find the circumference",
              "求周长",
              `$2\\pi r = 2\\pi \\times ${r * d} = ${2 * r * d}\\pi$.`,
              `$2\\pi r = 2\\pi \\times ${r * d} = ${2 * r * d}\\pi$。`,
            ),
            step(
              "Take the fraction of the circle",
              "取圆的相应部分",
              `The angle is $\\frac{${theta}}{360} = \\frac{1}{${2 * d}}$ of the circle, so the arc is $\\frac{${2 * r * d}\\pi}{${2 * d}} = ${r}\\pi$.`,
              `这个角占整圆的 $\\frac{${theta}}{360} = \\frac{1}{${2 * d}}$，所以弧长为 $\\frac{${2 * r * d}\\pi}{${2 * d}} = ${r}\\pi$。`,
            ),
          ],
          t(
            `In radians the angle is $\\frac{\\pi}{${d}}$, and $r\\theta = ${r * d} \\times \\frac{\\pi}{${d}} = ${r}\\pi$.`,
            `用弧度表示，这个角是 $\\frac{\\pi}{${d}}$，而 $r\\theta = ${r * d} \\times \\frac{\\pi}{${d}} = ${r}\\pi$。`,
          ),
          [
            t(
              `This uses $\\frac{${theta}}{180}$ of the circumference; a full circle is $360^\\circ$.`,
              `这是取了周长的 $\\frac{${theta}}{180}$；整圆是 $360^\\circ$。`,
            ),
            t(`This is $\\pi$ times the radius, half the circumference, not the arc.`, `这是半径乘 $\\pi$，即半个周长，不是这段弧。`),
            t(`This uses the area formula's square. Arc length uses the circumference.`, `这是用了面积公式里的平方。弧长要用周长。`),
            t(
              `This is close but not exact: the arc is $\\frac{1}{${2 * d}}$ of $${2 * r * d}\\pi$, which is $${r}\\pi$.`,
              `这接近但不对：弧长是 $${2 * r * d}\\pi$ 的 $\\frac{1}{${2 * d}}$，即 $${r}\\pi$。`,
            ),
          ],
        ),
      );
    return spr(
      t(
        `A central angle of $${k}$ radians cuts an arc of length $${k * r}$ in a circle. What is the radius of the circle?`,
        `$${k}$ 弧度的圆心角所对的弧长为 $${k * r}$。圆的半径是多少？`,
      ),
      r,
      [k * r, k * k * r, r + k],
      worked(
        [
          step(
            "Write the arc length",
            "写出弧长",
            `With the angle in radians, arc length is $s = r\\theta$: $${k * r} = r \\times ${k}$.`,
            `圆心角用弧度表示时，弧长 $s = r\\theta$：$${k * r} = r \\times ${k}$。`,
          ),
          step("Solve", "解方程", `$r = \\frac{${k * r}}{${k}} = ${r}$.`, `$r = \\frac{${k * r}}{${k}} = ${r}$。`),
        ],
        t(`$${r} \\times ${k} = ${k * r}$, the given arc length.`, `$${r} \\times ${k} = ${k * r}$，正是已知的弧长。`),
        [
          t(`This is the arc length itself. Divide it by the angle to get the radius.`, `这是弧长本身。要除以圆心角才得半径。`),
          t(`This multiplies the arc length by the angle instead of dividing.`, `这是用弧长乘圆心角，而不是除。`),
          t(`This adds the angle to the radius. Arc length is the radius times the angle.`, `这是把角加到半径上。弧长是半径乘圆心角。`),
        ],
      ),
    );
  }),
  spec("Areas and Circumferences of Circles", "圆的面积和周长", ["areas-of-circles"], (rng, hard) => {
    const r = rng.int(2, 40);
    if (!hard)
      return mc(
        rng,
        t(`A circle has radius $${r}$. What is its area?`, `圆的半径为 $${r}$。它的面积是多少？`),
        `${r * r}\\pi`,
        [`${2 * r}\\pi`, `${r * r * 2}\\pi`, `${r}\\pi`, `${r * r + 1}\\pi`],
        worked(
          [
            step("Square the radius", "半径平方", `$r^2 = ${r}^2 = ${r * r}$.`, `$r^2 = ${r}^2 = ${r * r}$。`),
            step("Multiply by pi", "乘以圆周率", `$A = \\pi r^2 = ${r * r}\\pi$.`, `$A = \\pi r^2 = ${r * r}\\pi$。`),
          ],
          t(
            `$\\frac{${r * r}\\pi}{\\pi} = ${r * r} = ${r} \\times ${r}$.`,
            `$\\frac{${r * r}\\pi}{\\pi} = ${r * r} = ${r} \\times ${r}$。`,
          ),
          [
            t(`This is the circumference, $2\\pi r$, not the area.`, `这是周长 $2\\pi r$，不是面积。`),
            t(`This doubles the area. The formula is $\\pi r^2$ with no $2$.`, `这是面积的两倍。公式是 $\\pi r^2$，没有 $2$。`),
            t(`This forgets to square the radius.`, `这里忘了把半径平方。`),
            t(`This is close but not exact: $${r}^2 = ${r * r}$.`, `这接近但不对：$${r}^2 = ${r * r}$。`),
          ],
        ),
        radiusFigure(`${r}`),
      );
    return spr(
      t(
        `A circle has circumference $${2 * r}\\pi$. Its area is $k\\pi$. What is the value of $k$?`,
        `圆的周长为 $${2 * r}\\pi$，面积为 $k\\pi$。$k$ 的值是多少？`,
      ),
      r * r,
      [2 * r, 4 * r * r, r],
      worked(
        [
          step("Find the radius", "求半径", `$2\\pi r = ${2 * r}\\pi$, so $r = ${r}$.`, `$2\\pi r = ${2 * r}\\pi$，所以 $r = ${r}$。`),
          step(
            "Find the area",
            "求面积",
            `$\\pi r^2 = ${r * r}\\pi$, so $k = ${r * r}$.`,
            `$\\pi r^2 = ${r * r}\\pi$，所以 $k = ${r * r}$。`,
          ),
        ],
        t(
          `A radius of $${r}$ gives circumference $2\\pi \\times ${r} = ${2 * r}\\pi$, as given.`,
          `半径 $${r}$ 的周长为 $2\\pi \\times ${r} = ${2 * r}\\pi$，与题目一致。`,
        ),
        [
          t(
            `This is the circumference's coefficient, the diameter. The area needs the radius squared.`,
            `这是周长的系数，即直径。面积要用半径的平方。`,
          ),
          t(`This squares the diameter instead of the radius.`, `这是把直径平方，而不是半径。`),
          t(`This is the radius, not its square.`, `这是半径，不是它的平方。`),
        ],
      ),
    );
  }),
  spec("Isosceles Triangles Formed Within Circles", "圆内的等腰三角形", ["isosceles-triangles-in-circles"], (rng, hard) => {
    const a = rng.int(10, 80) * 2;
    if (!hard)
      return mc(
        rng,
        t(
          `Points $A$ and $B$ lie on a circle with center $O$, and angle $AOB$ measures $${a}^\\circ$. What is the measure of angle $OAB$, in degrees?`,
          `点 $A$、$B$ 在圆心为 $O$ 的圆上，$\\angle AOB = ${a}^\\circ$。$\\angle OAB$ 是多少度？`,
        ),
        (180 - a) / 2,
        [180 - a, a, (180 - a) / 2 + 10],
        worked(
          [
            step(
              "Spot the isosceles triangle",
              "认出等腰三角形",
              `$OA$ and $OB$ are both radii, so they are equal and triangle $OAB$ is isosceles. Its base angles, at $A$ and $B$, are equal.`,
              `$OA$ 和 $OB$ 都是半径，长度相等，所以三角形 $OAB$ 是等腰三角形，$A$、$B$ 处的两个底角相等。`,
            ),
            step(
              "Share out the rest of 180",
              "平分剩下的度数",
              `$\\frac{180 - ${a}}{2} = \\frac{${180 - a}}{2} = ${(180 - a) / 2}$.`,
              `$\\frac{180 - ${a}}{2} = \\frac{${180 - a}}{2} = ${(180 - a) / 2}$。`,
            ),
          ],
          t(`$${a} + ${(180 - a) / 2} + ${(180 - a) / 2} = 180$.`, `$${a} + ${(180 - a) / 2} + ${(180 - a) / 2} = 180$。`),
          [
            t(`This is both base angles together. Each is half of it.`, `这是两个底角的和，每个底角是它的一半。`),
            t(`This is the central angle itself, not the angle at $A$.`, `这是圆心角本身，不是 $A$ 处的角。`),
            t(
              `This adds $10$ to the base angle; the angles then add to $${180 + 20}$, not $180$.`,
              `这是在底角上加了 $10$；三个角的和就变成 $${180 + 20}$，而不是 $180$。`,
            ),
          ],
        ),
        chordFigure(a, `${a}°`, "?"),
      );
    const b = rng.int(15, 75);
    return spr(
      t(
        `Points $A$ and $B$ lie on a circle with center $O$, and angle $OAB$ measures $${b}^\\circ$. What is the measure of angle $AOB$, in degrees?`,
        `点 $A$、$B$ 在圆心为 $O$ 的圆上，$\\angle OAB = ${b}^\\circ$。$\\angle AOB$ 是多少度？`,
      ),
      180 - 2 * b,
      [2 * b, 180 - b, b],
      worked(
        [
          step(
            "Spot the isosceles triangle",
            "认出等腰三角形",
            `$OA = OB$ as radii, so the angle at $B$ equals the angle at $A$: both are $${b}^\\circ$.`,
            `$OA = OB$ 都是半径，所以 $B$ 处的角等于 $A$ 处的角，都是 $${b}^\\circ$。`,
          ),
          step(
            "Use the angle sum",
            "用内角和",
            `$\\angle AOB = 180 - 2 \\times ${b} = ${180 - 2 * b}$.`,
            `$\\angle AOB = 180 - 2 \\times ${b} = ${180 - 2 * b}$。`,
          ),
        ],
        t(`$${180 - 2 * b} + ${b} + ${b} = 180$.`, `$${180 - 2 * b} + ${b} + ${b} = 180$。`),
        [
          t(`This is the two base angles together, not the angle at $O$.`, `这是两个底角的和，不是 $O$ 处的角。`),
          t(
            `This subtracts only one base angle. The angle at $B$ is also $${b}^\\circ$.`,
            `这只减去了一个底角。$B$ 处的角也是 $${b}^\\circ$。`,
          ),
          t(`This is the given base angle, not the angle at $O$.`, `这是已知的底角，不是 $O$ 处的角。`),
        ],
      ),
      chordFigure(180 - 2 * b, "?", `${b}°`),
    );
  }),
  spec("Tangent Lines to Circles", "圆的切线", ["tangent-lines-to-circles"], (rng, hard) => {
    const [p, q, c] = rng.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
    ] as const);
    const s = rng.int(1, 7);
    const fig = sketchFigure(
      {
        segs: [
          [120, 120, 120, 40],
          [120, 40, 290, 40],
          [290, 40, 120, 120],
        ],
        circles: [[120, 120, 80]],
        labels: [
          [120, 136, "O"],
          [120, 32, "P"],
          [298, 34, "Q"],
        ],
      },
      t(
        "A circle with center O, a radius to the point of tangency P, a tangent segment PQ and a segment from O to Q.",
        "圆心为 O 的圆，半径连到切点 P，切线段 PQ，以及从 O 到 Q 的线段。",
      ),
    );
    if (!hard)
      return mc(
        rng,
        t(
          `In the figure, $\\overline{PQ}$ is tangent to the circle with center $O$ at $P$. If $OP = ${p * s}$ and $PQ = ${q * s}$, what is $OQ$?`,
          `图中 $\\overline{PQ}$ 与圆心为 $O$ 的圆相切于 $P$。若 $OP = ${p * s}$，$PQ = ${q * s}$，则 $OQ$ 是多少？`,
        ),
        c * s,
        [(p + q) * s, (q - p) * s, (c + 1) * s],
        worked(
          [
            step(
              "Find the right angle",
              "找出直角",
              `A tangent is perpendicular to the radius at the point of tangency, so angle $OPQ$ is $90^\\circ$ and $OQ$ is the hypotenuse.`,
              `切线与过切点的半径垂直，所以 $\\angle OPQ = 90^\\circ$，$OQ$ 是斜边。`,
            ),
            step(
              "Use the Pythagorean theorem",
              "用勾股定理",
              `$OQ = \\sqrt{${p * s}^2 + ${q * s}^2} = \\sqrt{${(p * s) ** 2 + (q * s) ** 2}} = ${c * s}$.`,
              `$OQ = \\sqrt{${p * s}^2 + ${q * s}^2} = \\sqrt{${(p * s) ** 2 + (q * s) ** 2}} = ${c * s}$。`,
            ),
          ],
          t(
            `$${c * s}^2 = ${(c * s) ** 2} = ${(p * s) ** 2} + ${(q * s) ** 2}$.`,
            `$${c * s}^2 = ${(c * s) ** 2} = ${(p * s) ** 2} + ${(q * s) ** 2}$。`,
          ),
          [
            t(
              `This adds the two sides. The hypotenuse comes from the sum of their squares.`,
              `这是把两条边相加。斜边要由它们的平方和求出。`,
            ),
            t(`This subtracts the two sides. For the hypotenuse, add the squares.`, `这是两条边相减。求斜边要把平方相加。`),
            t(
              `This is close but not exact: $${(c + 1) * s}^2 = ${((c + 1) * s) ** 2}$, not $${(c * s) ** 2}$.`,
              `这接近但不对：$${(c + 1) * s}^2 = ${((c + 1) * s) ** 2}$，不是 $${(c * s) ** 2}$。`,
            ),
          ],
        ),
        fig,
      );
    return spr(
      t(
        `In the figure, $\\overline{PQ}$ is tangent to the circle with center $O$ at $P$. If $OQ = ${c * s}$ and $PQ = ${q * s}$, what is the radius of the circle?`,
        `图中 $\\overline{PQ}$ 与圆心为 $O$ 的圆相切于 $P$。若 $OQ = ${c * s}$，$PQ = ${q * s}$，则圆的半径是多少？`,
      ),
      p * s,
      [(c - q) * s, (c + q) * s, c * s],
      worked(
        [
          step(
            "Find the right angle",
            "找出直角",
            `The radius $OP$ is perpendicular to the tangent at $P$, so triangle $OPQ$ has its right angle at $P$ and hypotenuse $OQ = ${c * s}$.`,
            `半径 $OP$ 与切线在 $P$ 处垂直，所以三角形 $OPQ$ 在 $P$ 处为直角，斜边 $OQ = ${c * s}$。`,
          ),
          step(
            "Find the missing leg",
            "求缺少的直角边",
            `$OP = \\sqrt{${(c * s) ** 2} - ${(q * s) ** 2}} = \\sqrt{${(p * s) ** 2}} = ${p * s}$.`,
            `$OP = \\sqrt{${(c * s) ** 2} - ${(q * s) ** 2}} = \\sqrt{${(p * s) ** 2}} = ${p * s}$。`,
          ),
        ],
        t(
          `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$.`,
          `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$。`,
        ),
        [
          t(`This subtracts the lengths, not their squares.`, `这是长度相减，而不是平方相减。`),
          t(`This adds the two sides. The radius is a leg, shorter than $OQ$.`, `这是把两条边相加。半径是直角边，比 $OQ$ 短。`),
          t(`This is $OQ$, the hypotenuse, not the radius.`, `这是斜边 $OQ$，不是半径。`),
        ],
      ),
      fig,
    );
  }),
  spec("Bisectors of Chords", "弦的垂直平分线", ["perpendicular-bisectors-of-chords"], (rng, hard) => {
    const [p, q, c] = rng.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
    ] as const);
    const s = rng.int(1, 7);
    if (!hard)
      return mc(
        rng,
        t(
          `A circle has radius $${c * s}$. A chord is $${p * s}$ units from the center. What is the length of the chord?`,
          `圆的半径为 $${c * s}$。一条弦距圆心 $${p * s}$ 个单位。弦长是多少？`,
        ),
        2 * q * s,
        [q * s, 2 * c * s, 2 * p * s],
        worked(
          [
            step(
              "Draw the right triangle",
              "画出直角三角形",
              `The perpendicular from the center to the chord bisects it. A radius to one end of the chord, the $${p * s}$-unit perpendicular and half the chord form a right triangle with hypotenuse $${c * s}$.`,
              `从圆心到弦的垂线平分这条弦。连到弦一端的半径、长 $${p * s}$ 的垂线和半条弦组成直角三角形，斜边为 $${c * s}$。`,
            ),
            step(
              "Find half the chord",
              "求半条弦",
              `$\\sqrt{${(c * s) ** 2} - ${(p * s) ** 2}} = \\sqrt{${(q * s) ** 2}} = ${q * s}$.`,
              `$\\sqrt{${(c * s) ** 2} - ${(p * s) ** 2}} = \\sqrt{${(q * s) ** 2}} = ${q * s}$。`,
            ),
            step(
              "Double it",
              "乘以二",
              `The chord is $2 \\times ${q * s} = ${2 * q * s}$.`,
              `弦长为 $2 \\times ${q * s} = ${2 * q * s}$。`,
            ),
          ],
          t(
            `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$.`,
            `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2 + (q * s) ** 2} = ${c * s}^2$。`,
          ),
          [
            t(`This is half the chord. The perpendicular splits the chord into two equal halves.`, `这是半条弦。垂线把弦分成相等的两半。`),
            t(
              `This is the diameter, the longest chord. This chord is $${p * s}$ units from the center, so it is shorter.`,
              `这是直径，最长的弦。这条弦距圆心 $${p * s}$，所以更短。`,
            ),
            t(`This doubles the distance from the center instead of half the chord.`, `这是把到圆心的距离翻倍，而不是把半条弦翻倍。`),
          ],
        ),
      );
    return spr(
      t(
        `A chord of length $${2 * q * s}$ in a circle is $${p * s}$ units from the center. What is the radius of the circle?`,
        `圆中一条长 $${2 * q * s}$ 的弦距圆心 $${p * s}$ 个单位。圆的半径是多少？`,
      ),
      c * s,
      [(p + q) * s, 2 * q * s, (2 * q + p) * s],
      worked(
        [
          step(
            "Halve the chord",
            "取半条弦",
            `The perpendicular from the center bisects the chord, so each half is $\\frac{${2 * q * s}}{2} = ${q * s}$.`,
            `从圆心作的垂线平分弦，每一半是 $\\frac{${2 * q * s}}{2} = ${q * s}$。`,
          ),
          step(
            "Find the radius",
            "求半径",
            `The radius is the hypotenuse: $\\sqrt{${q * s}^2 + ${p * s}^2} = \\sqrt{${(q * s) ** 2 + (p * s) ** 2}} = ${c * s}$.`,
            `半径是斜边：$\\sqrt{${q * s}^2 + ${p * s}^2} = \\sqrt{${(q * s) ** 2 + (p * s) ** 2}} = ${c * s}$。`,
          ),
        ],
        t(
          `A chord $${p * s}$ from the center of a circle of radius $${c * s}$ has half-length $\\sqrt{${(c * s) ** 2} - ${(p * s) ** 2}} = ${q * s}$, so the whole chord is $${2 * q * s}$.`,
          `半径 $${c * s}$ 的圆中距圆心 $${p * s}$ 的弦，半长为 $\\sqrt{${(c * s) ** 2} - ${(p * s) ** 2}} = ${q * s}$，整条弦是 $${2 * q * s}$。`,
        ),
        [
          t(`This adds the legs. The radius comes from the sum of their squares.`, `这是把两条直角边相加。半径要由它们的平方和求出。`),
          t(
            `This is the chord itself. The radius is the hypotenuse of the triangle on half the chord.`,
            `这是弦本身。半径是以半条弦为直角边的三角形的斜边。`,
          ),
          t(
            `This adds the whole chord and the distance. Use half the chord and square both legs.`,
            `这是把整条弦和距离相加。应取半条弦，并把两直角边平方。`,
          ),
        ],
      ),
    );
  }),
  spec("The Canonical Equation of a Circle", "圆的标准方程", ["equations-of-circles"], (rng, hard) => {
    const [h, k, r] = [rng.nonZero(-9, 9), rng.nonZero(-9, 9), rng.int(2, 12)];
    if (!hard)
      return mc(
        rng,
        t(
          `Which equation represents a circle with center $(${h}, ${k})$ and radius $${r}$?`,
          `哪个方程表示圆心为 $(${h}, ${k})$、半径为 $${r}$ 的圆？`,
        ),
        `(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}`,
        [
          `(x ${sg(h)})^2 + (y ${sg(k)})^2 = ${r * r}`,
          `(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r}`,
          `(x ${sg(h)})^2 + (y ${sg(k)})^2 = ${r}`,
          `(x ${sg(-k)})^2 + (y ${sg(-h)})^2 = ${r * r + 1}`,
        ],
        worked(
          [
            step(
              "Recall the form",
              "回忆标准形式",
              `A circle with center $(h, k)$ and radius $r$ is $(x - h)^2 + (y - k)^2 = r^2$.`,
              `圆心为 $(h, k)$、半径为 $r$ 的圆是 $(x - h)^2 + (y - k)^2 = r^2$。`,
            ),
            step(
              "Substitute",
              "代入",
              `$(x - ${par(h)})^2 + (y - ${par(k)})^2 = ${r}^2$, which is $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$.`,
              `$(x - ${par(h)})^2 + (y - ${par(k)})^2 = ${r}^2$，即 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$。`,
            ),
          ],
          t(
            `The point $(${h + r}, ${k})$ is $${r}$ to the right of the center, and $(${h + r} ${sg(-h)})^2 + (${k} ${sg(-k)})^2 = ${r}^2 + 0 = ${r * r}$.`,
            `点 $(${h + r}, ${k})$ 在圆心右侧 $${r}$ 处，而 $(${h + r} ${sg(-h)})^2 + (${k} ${sg(-k)})^2 = ${r}^2 + 0 = ${r * r}$。`,
          ),
          [
            t(
              `These signs give the center $(${-h}, ${-k})$. Inside the parentheses the coordinates are subtracted.`,
              `这样的符号对应圆心 $(${-h}, ${-k})$。括号里要减去圆心坐标。`,
            ),
            t(`The right side is $r^2$, so it should be $${r * r}$, not $${r}$.`, `右边是 $r^2$，应为 $${r * r}$，而不是 $${r}$。`),
            t(`This has both the wrong signs and $r$ in place of $r^2$.`, `这里符号错了，右边也把 $r^2$ 写成了 $r$。`),
            t(`This swaps the coordinates of the center and has the wrong right side.`, `这里交换了圆心的两个坐标，右边也不对。`),
          ],
        ),
      );
    return spr(
      t(
        `The circle $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ has what radius?`,
        `圆 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ 的半径是多少？`,
      ),
      r,
      [r * r, 2 * r, Math.abs(h) + r],
      worked(
        [
          step(
            "Read the right side",
            "读出右边",
            `In $(x - h)^2 + (y - k)^2 = r^2$, the right side is the radius squared, so $r^2 = ${r * r}$.`,
            `在 $(x - h)^2 + (y - k)^2 = r^2$ 中，右边是半径的平方，所以 $r^2 = ${r * r}$。`,
          ),
          step("Take the square root", "开平方", `$r = \\sqrt{${r * r}} = ${r}$.`, `$r = \\sqrt{${r * r}} = ${r}$。`),
        ],
        t(`$${r}^2 = ${r * r}$.`, `$${r}^2 = ${r * r}$。`),
        [
          t(`This is $r^2$. The radius is its square root.`, `这是 $r^2$。半径是它的平方根。`),
          t(`This is the diameter, twice the radius.`, `这是直径，即半径的两倍。`),
          t(`This adds a coordinate of the center. The center does not change the radius.`, `这是加上了圆心的坐标。圆心位置不影响半径。`),
        ],
      ),
    );
  }),
  spec("Canonical Equations of Transformed Circles", "变换后的圆的标准方程", ["transforming-circles"], (rng, hard) => {
    const [h, k, r, a, b] = [rng.nonZero(-6, 6), rng.nonZero(-6, 6), rng.int(2, 9), rng.int(1, 5), rng.int(1, 5)];
    if (!hard)
      return mc(
        rng,
        t(
          `The circle $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ is shifted right $${a}$ units and up $${b}$ units. What is the center of the new circle?`,
          `圆 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ 向右平移 $${a}$ 个单位，向上平移 $${b}$ 个单位。新圆的圆心是什么？`,
        ),
        `(${h + a}, ${k + b})`,
        [`(${h - a}, ${k - b})`, `(${h + b}, ${k + a})`, `(${-h + a}, ${-k + b})`, `(${h + a}, ${k - b})`],
        worked(
          [
            step(
              "Read the center",
              "读出圆心",
              `$(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ has center $(${h}, ${k})$: the coordinates are what is subtracted from $x$ and $y$.`,
              `$(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ 的圆心是 $(${h}, ${k})$：圆心坐标是从 $x$ 和 $y$ 中减去的数。`,
            ),
            step(
              "Move the center",
              "移动圆心",
              `Right $${a}$ adds $${a}$ to the first coordinate, and up $${b}$ adds $${b}$ to the second: $(${h} + ${a}, ${k} + ${b}) = (${h + a}, ${k + b})$.`,
              `向右 $${a}$ 使横坐标加 $${a}$，向上 $${b}$ 使纵坐标加 $${b}$：$(${h} + ${a}, ${k} + ${b}) = (${h + a}, ${k + b})$。`,
            ),
          ],
          t(
            `The new circle is $(x ${sg(-(h + a))})^2 + (y ${sg(-(k + b))})^2 = ${r * r}$, the same radius with the center moved.`,
            `新圆为 $(x ${sg(-(h + a))})^2 + (y ${sg(-(k + b))})^2 = ${r * r}$，半径不变，圆心移动了。`,
          ),
          [
            t(
              `This moves the center left and down. Right and up add to the coordinates.`,
              `这是把圆心向左、向下移动了。向右、向上要加到坐标上。`,
            ),
            t(`This adds the horizontal shift to $y$ and the vertical shift to $x$.`, `这是把水平平移加到了纵坐标、竖直平移加到了横坐标。`),
            t(
              `This reads the center with the wrong signs, as $(${-h}, ${-k})$, before shifting.`,
              `这是先把圆心的符号读反成 $(${-h}, ${-k})$，再平移。`,
            ),
            t(`This moves the center down instead of up.`, `这是把圆心向下移，而不是向上。`),
          ],
        ),
      );
    const big = r * (a + 1);
    return spr(
      t(
        `The radius of the circle $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ is multiplied by $${a + 1}$, and the center stays fixed. The new equation is $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = c$. What is the value of $c$?`,
        `圆 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ 的半径乘以 $${a + 1}$，圆心不变。新方程为 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = c$。$c$ 的值是多少？`,
      ),
      big ** 2,
      [r * r * (a + 1), big, r * r + a + 1],
      worked(
        [
          step("Find the radius", "求半径", `The radius is $\\sqrt{${r * r}} = ${r}$.`, `半径为 $\\sqrt{${r * r}} = ${r}$。`),
          step("Scale it", "放大", `The new radius is $${a + 1} \\times ${r} = ${big}$.`, `新半径为 $${a + 1} \\times ${r} = ${big}$。`),
          step("Square it", "平方", `$c = ${big}^2 = ${big ** 2}$.`, `$c = ${big}^2 = ${big ** 2}$。`),
        ],
        t(
          `Scaling the radius by $${a + 1}$ scales $r^2$ by $${a + 1}^2 = ${(a + 1) ** 2}$, and $${r * r} \\times ${(a + 1) ** 2} = ${big ** 2}$.`,
          `半径乘以 $${a + 1}$，$r^2$ 就乘以 $${a + 1}^2 = ${(a + 1) ** 2}$，而 $${r * r} \\times ${(a + 1) ** 2} = ${big ** 2}$。`,
        ),
        [
          t(
            `This multiplies $r^2$ by $${a + 1}$. The radius is multiplied, so $r^2$ grows by $${a + 1}^2$.`,
            `这是把 $r^2$ 乘以 $${a + 1}$。乘的是半径，所以 $r^2$ 要乘 $${a + 1}^2$。`,
          ),
          t(`This is the new radius. The right side is its square.`, `这是新半径。右边是它的平方。`),
          t(`This adds $${a + 1}$ to $r^2$ instead of multiplying the radius.`, `这是在 $r^2$ 上加 $${a + 1}$，而不是把半径相乘。`),
        ],
      ),
    );
  }),
  spec(
    "General Equations of Circles in the Coordinate Plane",
    "坐标平面中圆的一般方程",
    ["determining-circle-properties-by-completing-the-square"],
    (rng, hard) => {
      const [h, k, r] = [rng.nonZero(-7, 7), rng.nonZero(-7, 7), rng.int(2, 9)];
      const c = h * h + k * k - r * r;
      const eq = `x^2 ${sg(-2 * h)}x + y^2 ${sg(-2 * k)}y ${c === 0 ? "" : sg(c)} = 0`;
      const complete = [
        step(
          "Complete the square in x",
          "对横坐标配方",
          `Half of $${-2 * h}$ is $${-h}$, and $${par(-h)}^2 = ${h * h}$: $x^2 ${sg(-2 * h)}x = (x ${sg(-h)})^2 - ${h * h}$.`,
          `$${-2 * h}$ 的一半是 $${-h}$，$${par(-h)}^2 = ${h * h}$：$x^2 ${sg(-2 * h)}x = (x ${sg(-h)})^2 - ${h * h}$。`,
        ),
        step(
          "Complete the square in y",
          "对纵坐标配方",
          `Half of $${-2 * k}$ is $${-k}$, and $${par(-k)}^2 = ${k * k}$: $y^2 ${sg(-2 * k)}y = (y ${sg(-k)})^2 - ${k * k}$.`,
          `$${-2 * k}$ 的一半是 $${-k}$，$${par(-k)}^2 = ${k * k}$：$y^2 ${sg(-2 * k)}y = (y ${sg(-k)})^2 - ${k * k}$。`,
        ),
        step(
          "Collect the constants",
          "整理常数",
          `$(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${h * h} + ${k * k}${c === 0 ? "" : ` ${sg(-c)}`} = ${r * r}$.`,
          `$(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${h * h} + ${k * k}${c === 0 ? "" : ` ${sg(-c)}`} = ${r * r}$。`,
        ),
      ];
      const check = t(
        `Expanding $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ gives $x^2 ${sg(-2 * h)}x + ${h * h} + y^2 ${sg(-2 * k)}y + ${k * k} = ${r * r}$, which is the given equation.`,
        `展开 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${r * r}$ 得 $x^2 ${sg(-2 * h)}x + ${h * h} + y^2 ${sg(-2 * k)}y + ${k * k} = ${r * r}$，正是原方程。`,
      );
      if (!hard)
        return mc(
          rng,
          t(`What is the center of the circle $${eq}$?`, `圆 $${eq}$ 的圆心是什么？`),
          `(${h}, ${k})`,
          [`(${-h}, ${-k})`, `(${2 * h}, ${2 * k})`, `(${k}, ${h})`, `(${-2 * h}, ${-2 * k})`],
          worked(
            [
              ...complete,
              step(
                "Read the center",
                "读出圆心",
                `The center is the point subtracted from $x$ and $y$: $(${h}, ${k})$.`,
                `圆心是从 $x$ 和 $y$ 中减去的点：$(${h}, ${k})$。`,
              ),
            ],
            check,
            [
              t(
                `This keeps the signs of half the coefficients. In $(x - h)^2$ the sign flips, so the center is $(${h}, ${k})$.`,
                `这是保留了一次项系数一半的符号。在 $(x - h)^2$ 中符号要变，圆心是 $(${h}, ${k})$。`,
              ),
              t(`This uses the whole coefficients with the sign flipped. Halve them first.`, `这是用整个系数并变号。应先取一半。`),
              t(`This swaps the coordinates. The $x$ term gives the first coordinate.`, `这是交换了坐标。$x$ 项给出横坐标。`),
              t(`This uses the whole coefficients without halving or flipping the sign.`, `这是直接用了整个系数，既没取一半也没变号。`),
            ],
          ),
        );
      return spr(
        t(`What is the radius of the circle $${eq}$?`, `圆 $${eq}$ 的半径是多少？`),
        r,
        [r * r, Math.abs(h) + Math.abs(k), Math.abs(c) + 1],
        worked(
          [...complete, step("Take the square root", "开平方", `$r^2 = ${r * r}$, so $r = ${r}$.`, `$r^2 = ${r * r}$，所以 $r = ${r}$。`)],
          check,
          [
            t(`This is $r^2$. The radius is its square root.`, `这是 $r^2$。半径是它的平方根。`),
            t(
              `This adds the coordinates of the center. The radius comes from the constant after completing the square.`,
              `这是把圆心坐标相加。半径来自配方后的常数。`,
            ),
            t(
              `This builds on the constant $${Math.abs(c)}$ in the given equation. That constant is not $r^2$; after completing the square the right side is $${r * r}$.`,
              `这是从原方程中的常数 $${Math.abs(c)}$ 出发。这个常数不是 $r^2$；配方后右边是 $${r * r}$。`,
            ),
          ],
        ),
      );
    },
  ),
  spec(
    "Solving Problems Involving the Canonical Equation of a Circle",
    "用圆的标准方程解题",
    ["circles-in-the-coordinate-plane"],
    (rng, hard) => {
      const [p, q, c] = rng.pick([
        [3, 4, 5],
        [5, 12, 13],
        [6, 8, 10],
        [8, 15, 17],
      ] as const);
      const [h, k] = [rng.nonZero(-6, 6), rng.nonZero(-6, 6)];
      if (!hard)
        return mc(
          rng,
          t(
            `A circle has center $(${h}, ${k})$ and passes through $(${h + p}, ${k + q})$. Which equation represents the circle?`,
            `圆的圆心为 $(${h}, ${k})$，且过点 $(${h + p}, ${k + q})$。哪个方程表示这个圆？`,
          ),
          `(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${c * c}`,
          [
            `(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${c}`,
            `(x ${sg(h)})^2 + (y ${sg(k)})^2 = ${c * c}`,
            `(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${p + q}`,
            `(x ${sg(h)})^2 + (y ${sg(k)})^2 = ${c}`,
          ],
          worked(
            [
              step(
                "Find the radius squared",
                "求半径的平方",
                `The radius runs from the center to the point: it moves $${p}$ across and $${q}$ up, so $r^2 = ${p}^2 + ${q}^2 = ${c * c}$.`,
                `半径从圆心连到这个点：横向移动 $${p}$，纵向移动 $${q}$，所以 $r^2 = ${p}^2 + ${q}^2 = ${c * c}$。`,
              ),
              step(
                "Write the equation",
                "写出方程",
                `$(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${c * c}$.`,
                `$(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = ${c * c}$。`,
              ),
            ],
            t(
              `Substitute the point: $(${h + p} ${sg(-h)})^2 + (${k + q} ${sg(-k)})^2 = ${p * p} + ${q * q} = ${c * c}$.`,
              `代入这个点：$(${h + p} ${sg(-h)})^2 + (${k + q} ${sg(-k)})^2 = ${p * p} + ${q * q} = ${c * c}$。`,
            ),
            [
              t(
                `The right side is $r^2$, so it should be $${c * c}$, not the radius $${c}$.`,
                `右边是 $r^2$，应为 $${c * c}$，而不是半径 $${c}$。`,
              ),
              t(
                `These signs give the center $(${-h}, ${-k})$. Inside the parentheses the coordinates are subtracted.`,
                `这样的符号对应圆心 $(${-h}, ${-k})$。括号里要减去圆心坐标。`,
              ),
              t(
                `This adds the horizontal and vertical distances. Square them first, then add.`,
                `这是把横向和纵向距离相加。应先平方再相加。`,
              ),
              t(`This has both the wrong signs and the radius in place of $r^2$.`, `这里符号错了，右边也用了半径而不是 $r^2$。`),
            ],
          ),
        );
      return spr(
        t(
          `The endpoints of a diameter of a circle are $(${h - p}, ${k - q})$ and $(${h + p}, ${k + q})$. The circle's equation is $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = s$. What is the value of $s$?`,
          `圆的一条直径的端点为 $(${h - p}, ${k - q})$ 和 $(${h + p}, ${k + q})$。圆的方程为 $(x ${sg(-h)})^2 + (y ${sg(-k)})^2 = s$。$s$ 的值是多少？`,
        ),
        c * c,
        [4 * c * c, c, 2 * c],
        worked(
          [
            step(
              "Find the center",
              "求圆心",
              `The center is the midpoint of the diameter: $\\left(\\frac{${h - p} + ${par(h + p)}}{2}, \\frac{${k - q} + ${par(k + q)}}{2}\\right) = (${h}, ${k})$.`,
              `圆心是直径的中点：$\\left(\\frac{${h - p} + ${par(h + p)}}{2}, \\frac{${k - q} + ${par(k + q)}}{2}\\right) = (${h}, ${k})$。`,
            ),
            step(
              "Find the radius squared",
              "求半径的平方",
              `From the center to $(${h + p}, ${k + q})$ is $${p}$ across and $${q}$ up, so $s = r^2 = ${p}^2 + ${q}^2 = ${c * c}$.`,
              `从圆心到 $(${h + p}, ${k + q})$ 横向 $${p}$、纵向 $${q}$，所以 $s = r^2 = ${p}^2 + ${q}^2 = ${c * c}$。`,
            ),
          ],
          t(
            `The diameter squared is $${2 * p}^2 + ${2 * q}^2 = ${4 * c * c}$, and a quarter of it is $${c * c}$.`,
            `直径的平方是 $${2 * p}^2 + ${2 * q}^2 = ${4 * c * c}$，它的四分之一是 $${c * c}$。`,
          ),
          [
            t(
              `This is the diameter squared. The equation uses the radius, half the diameter.`,
              `这是直径的平方。方程要用半径，即直径的一半。`,
            ),
            t(`This is the radius. The right side is the radius squared.`, `这是半径。右边是半径的平方。`),
            t(`This is the diameter, not the radius squared.`, `这是直径，不是半径的平方。`),
          ],
        ),
      );
    },
  ),
  spec("Solving Problems Involving Inscribed Squares", "解内接正方形问题", ["squares-inscribed-in-circles"], (rng, hard) => {
    const s = rng.int(2, 30);
    const half = s % 2 === 0 ? `${s / 2}` : `\\frac{${s}}{2}`;
    const radius = s === 2 ? "\\sqrt{2}" : s % 2 === 0 ? `${s / 2}\\sqrt{2}` : `\\frac{${s}\\sqrt{2}}{2}`;
    if (!hard)
      return mc(
        rng,
        t(
          `A square with side length $${s}$ is inscribed in a circle. What is the radius of the circle?`,
          `边长为 $${s}$ 的正方形内接于圆。圆的半径是多少？`,
        ),
        radius,
        [`${s}\\sqrt{2}`, half, `${s}`, `${2 * s}\\sqrt{2}`],
        worked(
          [
            step(
              "Find the diagonal",
              "求对角线",
              `The diagonal splits the square into two $45$-$45$-$90$ triangles, so it is $${s}\\sqrt{2}$.`,
              `对角线把正方形分成两个 $45$-$45$-$90$ 三角形，所以对角线长 $${s}\\sqrt{2}$。`,
            ),
            step(
              "Halve it",
              "取一半",
              `The corners lie on the circle, so the diagonal is a diameter, and the radius is $\\frac{${s}\\sqrt{2}}{2} = ${radius}$.`,
              `正方形的顶点在圆上，所以对角线是直径，半径为 $\\frac{${s}\\sqrt{2}}{2} = ${radius}$。`,
            ),
          ],
          t(
            `From the center to a corner is half the side across and half the side up: $\\sqrt{(${half})^2 + (${half})^2} = ${radius}$.`,
            `从中心到一个顶点横向和纵向都是边长的一半：$\\sqrt{(${half})^2 + (${half})^2} = ${radius}$。`,
          ),
          [
            t(`This is the diagonal, the diameter. The radius is half of it.`, `这是对角线，即直径。半径是它的一半。`),
            t(
              `This is half the side, the distance from the center to a side, not to a corner.`,
              `这是边长的一半，即中心到边的距离，而不是到顶点的距离。`,
            ),
            t(
              `This is the side. The circle passes through the corners, so its radius is half the diagonal.`,
              `这是边长。圆过正方形的顶点，所以半径是对角线的一半。`,
            ),
            t(`This doubles the diagonal instead of halving it.`, `这是把对角线翻倍，而不是取一半。`),
          ],
        ),
      );
    return spr(
      t(
        `A square is inscribed in a circle of radius $${s}$. What is the area of the square?`,
        `一个正方形内接于半径为 $${s}$ 的圆。正方形的面积是多少？`,
      ),
      2 * s * s,
      [s * s, 4 * s * s, 4 * s],
      worked(
        [
          step(
            "Find the diagonal",
            "求对角线",
            `The diagonal of the square is a diameter: $2 \\times ${s} = ${2 * s}$.`,
            `正方形的对角线是直径：$2 \\times ${s} = ${2 * s}$。`,
          ),
          step(
            "Use the diagonal",
            "用对角线",
            `The square splits into two triangles on the diagonal, each with base $${2 * s}$ and height $${s}$, so the area is $2 \\times \\frac{1}{2} \\times ${2 * s} \\times ${s} = ${2 * s * s}$.`,
            `正方形沿对角线分成两个三角形，每个底为 $${2 * s}$、高为 $${s}$，所以面积为 $2 \\times \\frac{1}{2} \\times ${2 * s} \\times ${s} = ${2 * s * s}$。`,
          ),
        ],
        t(
          `A square with area $${2 * s * s}$ has side $\\sqrt{${2 * s * s}} = ${s}\\sqrt{2}$, and its diagonal is $${s}\\sqrt{2} \\times \\sqrt{2} = ${2 * s}$, the diameter.`,
          `面积为 $${2 * s * s}$ 的正方形边长为 $\\sqrt{${2 * s * s}} = ${s}\\sqrt{2}$，对角线是 $${s}\\sqrt{2} \\times \\sqrt{2} = ${2 * s}$，正是直径。`,
        ),
        [
          t(`This uses the radius as the side of the square.`, `这是把半径当成了正方形的边长。`),
          t(
            `This uses the diameter as the side. The diameter is the diagonal, longer than a side.`,
            `这是把直径当成了边长。直径是对角线，比边长长。`,
          ),
          t(`This is the perimeter of a square of side $${s}$, not an area.`, `这是边长为 $${s}$ 的正方形的周长，不是面积。`),
        ],
      ),
    );
  }),
  spec("Solving Problems Involving Inscribed Circles", "解内切圆问题", ["circles-inscribed-in-squares"], (rng, hard) => {
    const r = rng.int(2, 30);
    if (!hard)
      return mc(
        rng,
        t(
          `A circle of radius $${r}$ is inscribed in a square. What is the area of the square?`,
          `半径为 $${r}$ 的圆内切于正方形。正方形的面积是多少？`,
        ),
        4 * r * r,
        [r * r, 2 * r * r, 8 * r],
        worked(
          [
            step(
              "Find the side",
              "求边长",
              `The circle touches all four sides, so the side of the square equals the diameter: $2 \\times ${r} = ${2 * r}$.`,
              `圆与四条边都相切，所以正方形的边长等于直径：$2 \\times ${r} = ${2 * r}$。`,
            ),
            step("Square it", "平方", `$${2 * r}^2 = ${4 * r * r}$.`, `$${2 * r}^2 = ${4 * r * r}$。`),
          ],
          t(
            `The square is larger than the circle, whose area is $${r * r}\\pi \\approx ${Math.round(r * r * Math.PI)}$, and $${4 * r * r} > ${Math.round(r * r * Math.PI)}$.`,
            `正方形比圆大，圆的面积为 $${r * r}\\pi \\approx ${Math.round(r * r * Math.PI)}$，而 $${4 * r * r} > ${Math.round(r * r * Math.PI)}$。`,
          ),
          [
            t(`This uses the radius as the side. The side is the diameter.`, `这是把半径当成了边长。边长是直径。`),
            t(
              `This is half the area: it is the square inscribed in the circle, not around it.`,
              `这是面积的一半：那是圆内接的正方形，不是外切的。`,
            ),
            t(`This is the perimeter of the square, not its area.`, `这是正方形的周长，不是面积。`),
          ],
        ),
        squareCircleFigure({ radius: `${r}` }),
      );
    return mc(
      rng,
      t(
        `A circle is inscribed in a square of side $${2 * r}$. What is the area of the region inside the square and outside the circle?`,
        `一个圆内切于边长 $${2 * r}$ 的正方形。正方形内、圆外的区域面积是多少？`,
      ),
      `${4 * r * r} - ${r * r}\\pi`,
      [`${4 * r * r} - ${2 * r}\\pi`, `${4 * r * r}\\pi - ${r * r}`, `${2 * r * r} - ${r * r}\\pi`, `${4 * r * r} - ${4 * r * r}\\pi`],
      worked(
        [
          step("Find the square's area", "求正方形的面积", `$${2 * r}^2 = ${4 * r * r}$.`, `$${2 * r}^2 = ${4 * r * r}$。`),
          step(
            "Find the circle's area",
            "求圆的面积",
            `The diameter equals the side, $${2 * r}$, so the radius is $${r}$ and the area is $${r * r}\\pi$.`,
            `直径等于边长 $${2 * r}$，所以半径为 $${r}$，面积为 $${r * r}\\pi$。`,
          ),
          step("Subtract", "相减", `$${4 * r * r} - ${r * r}\\pi$.`, `$${4 * r * r} - ${r * r}\\pi$。`),
        ],
        t(
          `$${r * r}\\pi \\approx ${(r * r * Math.PI).toFixed(1)}$, so the region is about $${(4 * r * r - r * r * Math.PI).toFixed(1)}$, positive and smaller than the square.`,
          `$${r * r}\\pi \\approx ${(r * r * Math.PI).toFixed(1)}$，所以这块区域约为 $${(4 * r * r - r * r * Math.PI).toFixed(1)}$，是正数且比正方形小。`,
        ),
        [
          t(`This subtracts the circumference, $${2 * r}\\pi$, not the area.`, `这是减去了周长 $${2 * r}\\pi$，而不是面积。`),
          t(`This attaches $\\pi$ to the square's area instead of the circle's.`, `这是把 $\\pi$ 放在了正方形面积上，而不是圆的面积上。`),
          t(
            `This uses $${2 * r * r}$, the square inscribed in the circle, for the square's area.`,
            `这是用了圆内接正方形的面积 $${2 * r * r}$ 作为正方形面积。`,
          ),
          t(`This uses the side as the circle's radius. The radius is half the side.`, `这是把边长当成了圆的半径。半径是边长的一半。`),
        ],
      ),
      squareCircleFigure({ side: `${2 * r}`, shade: true }),
    );
  }),
  spec(
    "Solving Problems Involving Circles Inscribed in Equilateral Triangles",
    "解等边三角形内切圆问题",
    ["circles-inscribed-in-equilateral-triangles"],
    (rng, hard) => {
      const r = rng.int(2, 30);
      if (!hard)
        return mc(
          rng,
          t(
            `A circle of radius $${r}$ is inscribed in an equilateral triangle. What is the height of the triangle?`,
            `半径为 $${r}$ 的圆内切于等边三角形。三角形的高是多少？`,
          ),
          3 * r,
          [2 * r, `${r}\\sqrt{3}`, 4 * r],
          worked(
            [
              step(
                "Locate the center",
                "确定圆心位置",
                `In an equilateral triangle the center of the inscribed circle is where the heights meet, and it divides each height in the ratio $2 : 1$ from the vertex.`,
                `在等边三角形中，内切圆的圆心就是各条高的交点，它把每条高从顶点起按 $2 : 1$ 分开。`,
              ),
              step(
                "Use the short part",
                "用较短的一段",
                `The radius is the short part, one third of the height, so the height is $3 \\times ${r} = ${3 * r}$.`,
                `半径是较短的一段，即高的三分之一，所以高为 $3 \\times ${r} = ${3 * r}$。`,
              ),
            ],
            t(
              `From the center to a vertex is $${2 * r}$, twice the radius, and $${2 * r} + ${r} = ${3 * r}$.`,
              `从圆心到顶点是 $${2 * r}$，即半径的两倍，而 $${2 * r} + ${r} = ${3 * r}$。`,
            ),
            [
              t(`This is the distance from the center to a vertex, two thirds of the height.`, `这是圆心到顶点的距离，即高的三分之二。`),
              t(
                `This multiplies by $\\sqrt{3}$. The radius is one third of the height, so multiply by $3$.`,
                `这是乘了 $\\sqrt{3}$。半径是高的三分之一，应乘 $3$。`,
              ),
              t(
                `This uses a $3 : 1$ split. The center divides the height $2 : 1$, so the height is $3$ radii.`,
                `这是按 $3 : 1$ 分。圆心把高按 $2 : 1$ 分开，所以高是半径的 $3$ 倍。`,
              ),
            ],
          ),
          incircleFigure(`${r}`),
        );
      return mc(
        rng,
        t(
          `A circle of radius $${r}$ is inscribed in an equilateral triangle. What is the side length of the triangle?`,
          `半径为 $${r}$ 的圆内切于等边三角形。三角形的边长是多少？`,
        ),
        `${2 * r}\\sqrt{3}`,
        [`${r}\\sqrt{3}`, `${3 * r}`, `${6 * r}`, `${3 * r}\\sqrt{3}`],
        worked(
          [
            step(
              "Find the height",
              "求高",
              `The radius is one third of the height, so the height is $${3 * r}$.`,
              `半径是高的三分之一，所以高为 $${3 * r}$。`,
            ),
            step(
              "Use the height formula",
              "用高的公式",
              `The height of an equilateral triangle is $\\frac{s\\sqrt{3}}{2}$, so $\\frac{s\\sqrt{3}}{2} = ${3 * r}$ and $s = \\frac{${6 * r}}{\\sqrt{3}} = ${2 * r}\\sqrt{3}$.`,
              `等边三角形的高是 $\\frac{s\\sqrt{3}}{2}$，所以 $\\frac{s\\sqrt{3}}{2} = ${3 * r}$，$s = \\frac{${6 * r}}{\\sqrt{3}} = ${2 * r}\\sqrt{3}$。`,
            ),
          ],
          t(
            `$\\frac{${2 * r}\\sqrt{3} \\times \\sqrt{3}}{2} = \\frac{${6 * r}}{2} = ${3 * r}$, the height.`,
            `$\\frac{${2 * r}\\sqrt{3} \\times \\sqrt{3}}{2} = \\frac{${6 * r}}{2} = ${3 * r}$，正是高。`,
          ),
          [
            t(`This is half the side. The side is $2 \\times ${r}\\sqrt{3}$.`, `这是边长的一半。边长是 $2 \\times ${r}\\sqrt{3}$。`),
            t(`This is the height, not the side.`, `这是高，不是边长。`),
            t(`This doubles the height without dividing by $\\sqrt{3}$.`, `这是把高翻倍，却没有除以 $\\sqrt{3}$。`),
            t(
              `This multiplies the height by $\\sqrt{3}$. Solving $\\frac{s\\sqrt{3}}{2} = ${3 * r}$ divides by $\\sqrt{3}$ instead.`,
              `这是用高乘 $\\sqrt{3}$。解 $\\frac{s\\sqrt{3}}{2} = ${3 * r}$ 应除以 $\\sqrt{3}$。`,
            ),
          ],
        ),
        incircleFigure(`${r}`),
      );
    },
  ),
  spec(
    "Solving Problems Involving Equilateral Triangles Inscribed in Circles",
    "解圆内接等边三角形问题",
    ["equilateral-triangles-inscribed-in-circles"],
    (rng, hard) => {
      const r = rng.int(1, 30) * 2;
      const side = rootThree(r);
      if (!hard)
        return mc(
          rng,
          t(
            `An equilateral triangle is inscribed in a circle of radius $${r}$. What is the height of the triangle?`,
            `一个等边三角形内接于半径为 $${r}$ 的圆。三角形的高是多少？`,
          ),
          (3 * r) / 2,
          [r, 2 * r, 3 * r],
          worked(
            [
              step(
                "Locate the center",
                "确定圆心位置",
                `The center of the circle is where the heights meet. It divides each height $2 : 1$, and the radius, from the center to a vertex, is the longer part.`,
                `圆心是各条高的交点，它把每条高按 $2 : 1$ 分开；半径是从圆心到顶点的那段，较长。`,
              ),
              step(
                "Scale up",
                "按比例求高",
                `The radius is two thirds of the height, so the height is $\\frac{3}{2} \\times ${r} = ${(3 * r) / 2}$.`,
                `半径是高的三分之二，所以高为 $\\frac{3}{2} \\times ${r} = ${(3 * r) / 2}$。`,
              ),
            ],
            t(
              `The short part, from the center to the side, is $\\frac{${r}}{2} = ${r / 2}$, and $${r} + ${r / 2} = ${(3 * r) / 2}$.`,
              `较短的一段，从圆心到边，是 $\\frac{${r}}{2} = ${r / 2}$，而 $${r} + ${r / 2} = ${(3 * r) / 2}$。`,
            ),
            [
              t(`This is the radius, only the part of the height from the vertex to the center.`, `这是半径，只是从顶点到圆心的那段高。`),
              t(`This is the diameter. The height reaches only half a radius past the center.`, `这是直径。高越过圆心后只再延伸半个半径。`),
              t(
                `This treats the radius as one third of the height; that is the inscribed circle. Here the radius is two thirds.`,
                `这是把半径当成高的三分之一，那是内切圆。这里半径是高的三分之二。`,
              ),
            ],
          ),
          circumcircleFigure(`${r}`),
        );
      return mc(
        rng,
        t(
          `An equilateral triangle is inscribed in a circle of radius $${r}$. What is the side length of the triangle?`,
          `一个等边三角形内接于半径为 $${r}$ 的圆。三角形的边长是多少？`,
        ),
        side,
        [`${2 * r}\\sqrt{3}`, `${r}\\sqrt{2}`, `${(3 * r) / 2}`, `${2 * r}`],
        worked(
          [
            step(
              "Find the height",
              "求高",
              `The radius is two thirds of the height, so the height is $\\frac{3}{2} \\times ${r} = ${(3 * r) / 2}$.`,
              `半径是高的三分之二，所以高为 $\\frac{3}{2} \\times ${r} = ${(3 * r) / 2}$。`,
            ),
            step(
              "Use the height formula",
              "用高的公式",
              `$\\frac{s\\sqrt{3}}{2} = ${(3 * r) / 2}$, so $s = \\frac{${3 * r}}{\\sqrt{3}} = ${side}$.`,
              `$\\frac{s\\sqrt{3}}{2} = ${(3 * r) / 2}$，所以 $s = \\frac{${3 * r}}{\\sqrt{3}} = ${side}$。`,
            ),
          ],
          t(
            `$\\frac{${side} \\times \\sqrt{3}}{2} = \\frac{${3 * r}}{2} = ${(3 * r) / 2}$, the height.`,
            `$\\frac{${side} \\times \\sqrt{3}}{2} = \\frac{${3 * r}}{2} = ${(3 * r) / 2}$，正是高。`,
          ),
          [
            t(`This is twice the side. The side is the radius times $\\sqrt{3}$.`, `这是边长的两倍。边长是半径乘 $\\sqrt{3}$。`),
            t(
              `$\\sqrt{2}$ belongs to a square inscribed in the circle, not an equilateral triangle.`,
              `$\\sqrt{2}$ 属于圆内接正方形，不属于等边三角形。`,
            ),
            t(`This is the height, not the side.`, `这是高，不是边长。`),
            t(`This is the diameter. A side of the triangle is a chord shorter than the diameter.`, `这是直径。三角形的边是比直径短的弦。`),
          ],
        ),
        circumcircleFigure(`${r}`),
      );
    },
  ),
];

function gcd2(a: number, b: number): number {
  return b === 0 ? a : gcd2(b, a % b);
}

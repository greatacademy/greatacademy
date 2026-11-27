import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { ExamSpec } from "../exam.ts";
import { mc, sketchFigure, spec, spr, step, words, worked } from "../exam.ts";
import { altitudeFigure, anglePts, polyFigure, rightPts, twoTrianglesFigure } from "../exam-figures.ts";

// SAT Math Prep, Geometry and Trigonometry: surface area and volume, congruence and similarity, and trigonometry.

const triples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
] as const;

const trigFig = (a: string, b: string, c: string) =>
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
        [60, 30, "A"],
        [48, 214, "C"],
        [282, 214, "B"],
        [40, 124, a],
        [165, 222, b],
        [178, 108, c],
      ],
    },
    t(
      `A right triangle ABC with the right angle at C, where BC is ${a}, AC is ${b} and AB is ${c}.`,
      `直角三角形 ABC，直角在 C，BC 为 ${a}，AC 为 ${b}，AB 为 ${c}。`,
    ),
  );

/** satExamGeometry2 are the exam-style questions on surface area and volume, congruence and similarity, and trigonometry. */
export const satExamGeometry2: ExamSpec[] = [
  spec("Volumes of Right Rectangular Prisms", "长方体的体积", ["volumes-of-right-rectangular-prisms"], (rng, hard) => {
    const [l, w, h] = [rng.int(2, 15), rng.int(2, 12), rng.int(2, 10)];
    if (!hard)
      return mc(
        rng,
        t(
          `A right rectangular prism has dimensions $${l}$, $${w}$ and $${h}$. What is its volume?`,
          `长方体的长、宽、高为 $${l}$、$${w}$、$${h}$。它的体积是多少？`,
        ),
        l * w * h,
        [2 * (l * w + l * h + w * h), l + w + h, l * w + h],
        worked(
          [
            step("Find the base area", "求底面积", `$${l} \\times ${w} = ${l * w}$.`, `$${l} \\times ${w} = ${l * w}$。`),
            step(
              "Multiply by the height",
              "乘以高",
              `$V = ${l * w} \\times ${h} = ${l * w * h}$.`,
              `$V = ${l * w} \\times ${h} = ${l * w * h}$。`,
            ),
          ],
          t(
            `In another order, $${w} \\times ${h} = ${w * h}$ and $${w * h} \\times ${l} = ${l * w * h}$.`,
            `换一种顺序，$${w} \\times ${h} = ${w * h}$，$${w * h} \\times ${l} = ${l * w * h}$。`,
          ),
          [
            t(`This is the surface area, the total area of the six faces, not the volume.`, `这是表面积，即六个面的总面积，不是体积。`),
            t(`This adds the dimensions instead of multiplying them.`, `这是把三个尺寸相加，而不是相乘。`),
            t(`This adds the height to the base area instead of multiplying by it.`, `这是把高加到底面积上，而不是乘以高。`),
          ],
        ),
      );
    return spr(
      t(
        `A right rectangular prism has volume $${l * w * h}$, length $${l}$ and width $${w}$. What is its height?`,
        `长方体的体积为 $${l * w * h}$，长 $${l}$，宽 $${w}$。它的高是多少？`,
      ),
      h,
      [l * w, l * h, h + 1],
      worked(
        [
          step("Find the base area", "求底面积", `$${l} \\times ${w} = ${l * w}$.`, `$${l} \\times ${w} = ${l * w}$。`),
          step(
            "Divide the volume by it",
            "用体积除以底面积",
            `$h = \\frac{${l * w * h}}{${l * w}} = ${h}$.`,
            `$h = \\frac{${l * w * h}}{${l * w}} = ${h}$。`,
          ),
        ],
        t(`$${l} \\times ${w} \\times ${h} = ${l * w * h}$.`, `$${l} \\times ${w} \\times ${h} = ${l * w * h}$。`),
        [
          t(`This is the base area. Divide the volume by it to get the height.`, `这是底面积。用体积除以它才得高。`),
          t(
            `This multiplies the length by the height you were asked to find; divide the volume by length times width.`,
            `这是用长乘所求的高；应该用体积除以长乘宽。`,
          ),
          t(
            `This is one more than the height: $${l * w} \\times ${h + 1} = ${l * w * (h + 1)}$, not $${l * w * h}$.`,
            `这比高多 $1$：$${l * w} \\times ${h + 1} = ${l * w * (h + 1)}$，不是 $${l * w * h}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Surface Areas of Right Rectangular Prisms", "长方体的表面积", ["surface-areas-of-rectangular-solids"], (rng, hard) => {
    const [l, w, h] = [rng.int(2, 15), rng.int(2, 12), rng.int(2, 10)];
    const sa = 2 * (l * w + l * h + w * h);
    if (!hard)
      return mc(
        rng,
        t(
          `A right rectangular prism has dimensions $${l}$, $${w}$ and $${h}$. What is its surface area?`,
          `长方体的长、宽、高为 $${l}$、$${w}$、$${h}$。它的表面积是多少？`,
        ),
        sa,
        [l * w * h, sa / 2, sa + 2 * l * w],
        worked(
          [
            step(
              "Find one face of each pair",
              "求每对面中的一个",
              `The faces come in three matching pairs, with areas $${l} \\times ${w} = ${l * w}$, $${l} \\times ${h} = ${l * h}$ and $${w} \\times ${h} = ${w * h}$.`,
              `六个面分成三对相同的面，面积分别为 $${l} \\times ${w} = ${l * w}$、$${l} \\times ${h} = ${l * h}$ 和 $${w} \\times ${h} = ${w * h}$。`,
            ),
            step(
              "Double and add",
              "加倍后相加",
              `$2(${l * w} + ${l * h} + ${w * h}) = 2 \\times ${sa / 2} = ${sa}$.`,
              `$2(${l * w} + ${l * h} + ${w * h}) = 2 \\times ${sa / 2} = ${sa}$。`,
            ),
          ],
          t(
            `Adding all six faces one by one: $${l * w} + ${l * w} + ${l * h} + ${l * h} + ${w * h} + ${w * h} = ${sa}$.`,
            `把六个面逐个相加：$${l * w} + ${l * w} + ${l * h} + ${l * h} + ${w * h} + ${w * h} = ${sa}$。`,
          ),
          [
            t(`This is the volume, not the surface area.`, `这是体积，不是表面积。`),
            t(
              `This counts only one face of each pair. Each face has a matching face opposite it.`,
              `这只算了每对面中的一个。每个面都有一个相对的相同面。`,
            ),
            t(
              `This counts the top and bottom twice over: there are only two faces of area $${l * w}$.`,
              `这把上下底面多算了一遍：面积为 $${l * w}$ 的面只有两个。`,
            ),
          ],
        ),
      );
    return spr(
      t(
        `A right rectangular prism has surface area $${sa}$, length $${l}$ and width $${w}$. What is its height?`,
        `长方体的表面积为 $${sa}$，长 $${l}$，宽 $${w}$。它的高是多少？`,
      ),
      h,
      [l + w, h + 1, sa - l * w],
      worked(
        [
          step(
            "Write the surface area",
            "写出表面积",
            `Two bases of area $${l * w}$ and four sides that together are $2(${l} + ${w})h = ${2 * (l + w)}h$: $${2 * l * w} + ${2 * (l + w)}h = ${sa}$.`,
            `两个底面积为 $${l * w}$，四个侧面合起来是 $2(${l} + ${w})h = ${2 * (l + w)}h$：$${2 * l * w} + ${2 * (l + w)}h = ${sa}$。`,
          ),
          step(
            "Solve",
            "解方程",
            `$${2 * (l + w)}h = ${sa - 2 * l * w}$, so $h = \\frac{${sa - 2 * l * w}}{${2 * (l + w)}} = ${h}$.`,
            `$${2 * (l + w)}h = ${sa - 2 * l * w}$，所以 $h = \\frac{${sa - 2 * l * w}}{${2 * (l + w)}} = ${h}$。`,
          ),
        ],
        t(
          `$2(${l * w} + ${l * h} + ${w * h}) = 2 \\times ${sa / 2} = ${sa}$.`,
          `$2(${l * w} + ${l * h} + ${w * h}) = 2 \\times ${sa / 2} = ${sa}$。`,
        ),
        [
          t(
            `This adds the length and width. The height comes from what is left after the two bases.`,
            `这是把长和宽相加。高要由减去两个底面后剩下的面积求出。`,
          ),
          t(
            `This is one more than the height; it gives a surface area of $${sa + 2 * (l + w)}$.`,
            `这比高多 $1$；它给出的表面积是 $${sa + 2 * (l + w)}$。`,
          ),
          t(
            `This subtracts one base from the surface area and stops. Subtract both bases, then divide by $${2 * (l + w)}$.`,
            `这是从表面积中减去一个底面就停了。应减去两个底面，再除以 $${2 * (l + w)}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Volumes and Surface Areas of Cubes", "正方体的体积和表面积", ["surface-areas-of-cubes"], (rng, hard) => {
    const s = rng.int(2, 30);
    if (!hard)
      return mc(
        rng,
        t(`A cube has edge length $${s}$. What is its surface area?`, `正方体的棱长为 $${s}$。它的表面积是多少？`),
        6 * s * s,
        [s ** 3, 4 * s * s, 12 * s],
        worked(
          [
            step(
              "Find one face",
              "求一个面",
              `Each face is a square of area $${s}^2 = ${s * s}$.`,
              `每个面是面积为 $${s}^2 = ${s * s}$ 的正方形。`,
            ),
            step(
              "Count the faces",
              "数面数",
              `A cube has $6$ faces: $6 \\times ${s * s} = ${6 * s * s}$.`,
              `正方体有 $6$ 个面：$6 \\times ${s * s} = ${6 * s * s}$。`,
            ),
          ],
          t(`$\\frac{${6 * s * s}}{6} = ${s * s} = ${s} \\times ${s}$.`, `$\\frac{${6 * s * s}}{6} = ${s * s} = ${s} \\times ${s}$。`),
          [
            t(`This is the volume, $s^3$, not the surface area.`, `这是体积 $s^3$，不是表面积。`),
            t(`This counts only the four side faces and leaves out the top and bottom.`, `这只算了四个侧面，漏掉了上下两个面。`),
            t(`This is the total length of the $12$ edges, not an area.`, `这是 $12$ 条棱的总长，不是面积。`),
          ],
        ),
      );
    return spr(
      t(`A cube has surface area $${6 * s * s}$. What is its volume?`, `正方体的表面积为 $${6 * s * s}$。它的体积是多少？`),
      s ** 3,
      [s * s, 6 * s, s ** 3 + s],
      worked(
        [
          step("Find one face", "求一个面", `$\\frac{${6 * s * s}}{6} = ${s * s}$.`, `$\\frac{${6 * s * s}}{6} = ${s * s}$。`),
          step("Find the edge", "求棱长", `$\\sqrt{${s * s}} = ${s}$.`, `$\\sqrt{${s * s}} = ${s}$。`),
          step("Cube it", "求立方", `$${s}^3 = ${s ** 3}$.`, `$${s}^3 = ${s ** 3}$。`),
        ],
        t(
          `An edge of $${s}$ gives surface area $6 \\times ${s}^2 = ${6 * s * s}$, as given.`,
          `棱长 $${s}$ 的表面积为 $6 \\times ${s}^2 = ${6 * s * s}$，与题目一致。`,
        ),
        [
          t(`This is the area of one face. The volume is the edge cubed.`, `这是一个面的面积。体积是棱长的立方。`),
          t(`This multiplies the edge by $6$. The volume is the edge cubed.`, `这是用棱长乘 $6$。体积是棱长的立方。`),
          t(`This adds the edge to the volume. The volume is just $${s}^3$.`, `这是在体积上又加了棱长。体积就是 $${s}^3$。`),
        ],
      ),
    );
  }),
  spec("Volumes of Cylinders", "圆柱的体积", ["volumes-of-cylinders"], (rng, hard) => {
    const [r, h] = [rng.int(2, 12), rng.int(2, 15)];
    if (!hard)
      return mc(
        rng,
        t(
          `A right circular cylinder has radius $${r}$ and height $${h}$. What is its volume?`,
          `圆柱的半径为 $${r}$，高为 $${h}$。它的体积是多少？`,
        ),
        `${r * r * h}\\pi`,
        [`${2 * r * h}\\pi`, `${r * h}\\pi`, `${4 * r * r * h}\\pi`, `${r * r * h + 1}\\pi`],
        worked(
          [
            step(
              "Find the base area",
              "求底面积",
              `$\\pi r^2 = \\pi \\times ${r}^2 = ${r * r}\\pi$.`,
              `$\\pi r^2 = \\pi \\times ${r}^2 = ${r * r}\\pi$。`,
            ),
            step(
              "Multiply by the height",
              "乘以高",
              `$V = ${r * r}\\pi \\times ${h} = ${r * r * h}\\pi$.`,
              `$V = ${r * r}\\pi \\times ${h} = ${r * r * h}\\pi$。`,
            ),
          ],
          t(
            `$\\frac{${r * r * h}\\pi}{${h}} = ${r * r}\\pi$, the area of a circle of radius $${r}$.`,
            `$\\frac{${r * r * h}\\pi}{${h}} = ${r * r}\\pi$，正是半径 $${r}$ 的圆的面积。`,
          ),
          [
            t(
              `This uses the circumference $2\\pi r$ in place of the base area; $2\\pi rh$ is the curved surface, not the volume.`,
              `这是用周长 $2\\pi r$ 代替了底面积；$2\\pi rh$ 是侧面积，不是体积。`,
            ),
            t(`This forgets to square the radius.`, `这里忘了把半径平方。`),
            t(`This uses the diameter, $${2 * r}$, in place of the radius.`, `这是用直径 $${2 * r}$ 代替了半径。`),
            t(
              `This is close but not exact: $${r * r} \\times ${h} = ${r * r * h}$.`,
              `这接近但不对：$${r * r} \\times ${h} = ${r * r * h}$。`,
            ),
          ],
        ),
      );
    return spr(
      t(
        `A right circular cylinder has volume $${r * r * h}\\pi$ and height $${h}$. What is its radius?`,
        `圆柱的体积为 $${r * r * h}\\pi$，高为 $${h}$。它的半径是多少？`,
      ),
      r,
      [r * r, 2 * r, r * h],
      worked(
        [
          step(
            "Divide by the height",
            "除以高",
            `$\\pi r^2 \\times ${h} = ${r * r * h}\\pi$, so $r^2 = \\frac{${r * r * h}}{${h}} = ${r * r}$.`,
            `$\\pi r^2 \\times ${h} = ${r * r * h}\\pi$，所以 $r^2 = \\frac{${r * r * h}}{${h}} = ${r * r}$。`,
          ),
          step("Take the square root", "开平方", `$r = \\sqrt{${r * r}} = ${r}$.`, `$r = \\sqrt{${r * r}} = ${r}$。`),
        ],
        t(`$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$.`, `$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$。`),
        [
          t(`This is $r^2$. The radius is its square root.`, `这是 $r^2$。半径是它的平方根。`),
          t(`This is the diameter, twice the radius.`, `这是直径，即半径的两倍。`),
          t(`This divides the volume by $${r}$ instead of by the height, then stops.`, `这是用体积除以 $${r}$ 而不是除以高，然后就停了。`),
        ],
      ),
    );
  }),
  spec(
    "Volumes of Cylinders: Word Problems",
    "圆柱体积应用题",
    ["solving-real-world-problems-involving-volumes-of-cylinders-cones-and-spheres"],
    (rng, hard) => {
      const [r, h, c] = [rng.int(2, 10), rng.int(3, 12), rng.int(2, 9)];
      if (!hard)
        return mc(
          rng,
          t(
            `A cylindrical can has diameter $${2 * r}$ inches and height $${h}$ inches. What is its volume, in cubic inches?`,
            `一个圆柱形罐子直径 $${2 * r}$ 英寸，高 $${h}$ 英寸。它的体积是多少立方英寸？`,
          ),
          `${r * r * h}\\pi`,
          [`${4 * r * r * h}\\pi`, `${2 * r * h}\\pi`, `${r * h}\\pi`, `${2 * r * r * h}\\pi`],
          worked(
            [
              step(
                "Find the radius",
                "求半径",
                `The radius is half the diameter: $\\frac{${2 * r}}{2} = ${r}$.`,
                `半径是直径的一半：$\\frac{${2 * r}}{2} = ${r}$。`,
              ),
              step(
                "Use the volume formula",
                "用体积公式",
                `$V = \\pi r^2h = \\pi \\times ${r * r} \\times ${h} = ${r * r * h}\\pi$.`,
                `$V = \\pi r^2h = \\pi \\times ${r * r} \\times ${h} = ${r * r * h}\\pi$。`,
              ),
            ],
            t(
              `$${r * r * h}\\pi \\approx ${Math.round(r * r * h * Math.PI)}$ cubic inches, less than the $${4 * r * r * h}$ of a box around the can.`,
              `$${r * r * h}\\pi \\approx ${Math.round(r * r * h * Math.PI)}$ 立方英寸，小于罐子外接长方体的 $${4 * r * r * h}$。`,
            ),
            [
              t(`This uses the diameter as the radius.`, `这是把直径当成了半径。`),
              t(`This uses $2\\pi r h$, the curved surface area, not the volume.`, `这是用了侧面积 $2\\pi rh$，不是体积。`),
              t(`This forgets to square the radius.`, `这里忘了把半径平方。`),
              t(`This doubles the volume, using $2\\pi r^2h$.`, `这是用 $2\\pi r^2h$，把体积算成了两倍。`),
            ],
          ),
        );
      return spr(
        t(
          `A cylindrical tank of radius $${r}$ feet holds water to a depth of $${h}$ feet. After $${c * r * r}\\pi$ cubic feet more water is added, what is the depth of the water, in feet?`,
          `半径 $${r}$ 英尺的圆柱形水箱中水深 $${h}$ 英尺。再加入 $${c * r * r}\\pi$ 立方英尺水后，水深是多少英尺？`,
        ),
        h + c,
        [c, h, h + c * r],
        worked(
          [
            step(
              "Find the base area",
              "求底面积",
              `$\\pi \\times ${r}^2 = ${r * r}\\pi$ square feet.`,
              `$\\pi \\times ${r}^2 = ${r * r}\\pi$ 平方英尺。`,
            ),
            step(
              "Find the rise",
              "求水面上升的高度",
              `Each foot of depth holds $${r * r}\\pi$ cubic feet, so the water rises $\\frac{${c * r * r}\\pi}{${r * r}\\pi} = ${c}$ feet.`,
              `每英尺水深容纳 $${r * r}\\pi$ 立方英尺，所以水面上升 $\\frac{${c * r * r}\\pi}{${r * r}\\pi} = ${c}$ 英尺。`,
            ),
            step("Add to the old depth", "加上原来的水深", `$${h} + ${c} = ${h + c}$.`, `$${h} + ${c} = ${h + c}$。`),
          ],
          t(
            `Water to depth $${h + c}$ fills $${r * r}\\pi \\times ${h + c} = ${r * r * (h + c)}\\pi$, which is $${r * r * h}\\pi + ${c * r * r}\\pi$.`,
            `水深 $${h + c}$ 时水量为 $${r * r}\\pi \\times ${h + c} = ${r * r * (h + c)}\\pi$，正是 $${r * r * h}\\pi + ${c * r * r}\\pi$。`,
          ),
          [
            t(
              `This is how much the water rises, not the new depth. Add it to $${h}$.`,
              `这是水面上升的高度，不是新的水深。要加上 $${h}$。`,
            ),
            t(`This is the depth before the water is added.`, `这是加水之前的水深。`),
            t(
              `This divides the added volume by $${r}\\pi$ instead of $${r * r}\\pi$; the base area uses the radius squared.`,
              `这是用加入的体积除以 $${r}\\pi$ 而不是 $${r * r}\\pi$；底面积要用半径的平方。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Volumes of Spheres", "球的体积", ["volumes-of-spheres"], (rng, hard) => {
    const r = rng.int(2, 30);
    const v = Q.of(4 * r ** 3, 3).toLatex();
    if (!hard)
      return mc(
        rng,
        t(`A sphere has radius $${r}$. What is its volume?`, `球的半径为 $${r}$。它的体积是多少？`),
        `${v}\\pi`,
        [`${4 * r * r}\\pi`, `${r ** 3}\\pi`, `${Q.of(4 * r * r, 3).toLatex()}\\pi`, `${2 * r ** 3}\\pi`],
        worked(
          [
            step("Cube the radius", "求半径的立方", `$${r}^3 = ${r ** 3}$.`, `$${r}^3 = ${r ** 3}$。`),
            step(
              "Use the volume formula",
              "用体积公式",
              `$V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3} \\times ${r ** 3}\\pi = ${v}\\pi$.`,
              `$V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3} \\times ${r ** 3}\\pi = ${v}\\pi$。`,
            ),
          ],
          t(`$${v} \\times \\frac{3}{4} = ${r ** 3} = ${r}^3$.`, `$${v} \\times \\frac{3}{4} = ${r ** 3} = ${r}^3$。`),
          [
            t(`This is the surface area, $4\\pi r^2$, not the volume.`, `这是表面积 $4\\pi r^2$，不是体积。`),
            t(`This leaves out the $\\frac{4}{3}$.`, `这里漏掉了 $\\frac{4}{3}$。`),
            t(`This squares the radius instead of cubing it.`, `这是把半径平方，而不是立方。`),
            t(`This uses $2$ in place of $\\frac{4}{3}$.`, `这是用 $2$ 代替了 $\\frac{4}{3}$。`),
          ],
        ),
      );
    return spr(
      t(`A sphere has volume $${v}\\pi$. What is its radius?`, `球的体积为 $${v}\\pi$。它的半径是多少？`),
      r,
      [r * r, 2 * r, r + 3],
      worked(
        [
          step(
            "Remove the four thirds",
            "去掉四分之三系数",
            `$\\frac{4}{3}\\pi r^3 = ${v}\\pi$, so $r^3 = ${v} \\times \\frac{3}{4} = ${r ** 3}$.`,
            `$\\frac{4}{3}\\pi r^3 = ${v}\\pi$，所以 $r^3 = ${v} \\times \\frac{3}{4} = ${r ** 3}$。`,
          ),
          step("Take the cube root", "开立方", `$r = \\sqrt[3]{${r ** 3}} = ${r}$.`, `$r = \\sqrt[3]{${r ** 3}} = ${r}$。`),
        ],
        t(
          `$\\frac{4}{3}\\pi \\times ${r}^3 = \\frac{4}{3} \\times ${r ** 3}\\pi = ${v}\\pi$.`,
          `$\\frac{4}{3}\\pi \\times ${r}^3 = \\frac{4}{3} \\times ${r ** 3}\\pi = ${v}\\pi$。`,
        ),
        [
          t(`This is $r^2$. Take the cube root of $r^3 = ${r ** 3}$ to get $r$.`, `这是 $r^2$。应对 $r^3 = ${r ** 3}$ 开立方得 $r$。`),
          t(`This is the diameter, twice the radius.`, `这是直径，即半径的两倍。`),
          t(
            `Cube it to check: $${r + 3}^3 = ${(r + 3) ** 3}$, not $${r ** 3}$.`,
            `立方检验：$${r + 3}^3 = ${(r + 3) ** 3}$，不是 $${r ** 3}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Volumes of Cones", "圆锥的体积", ["volumes-of-right-cones"], (rng, hard) => {
    const [r, h] = [rng.int(2, 12), rng.int(1, 8) * 3];
    if (!hard)
      return mc(
        rng,
        t(
          `A right circular cone has radius $${r}$ and height $${h}$. What is its volume?`,
          `圆锥的半径为 $${r}$，高为 $${h}$。它的体积是多少？`,
        ),
        `${(r * r * h) / 3}\\pi`,
        [`${r * r * h}\\pi`, `${2 * r * h}\\pi`, `${(r * h) / 3}\\pi`, `${(r * r * h) / 3 + 1}\\pi`],
        worked(
          [
            step("Find the base area", "求底面积", `$\\pi \\times ${r}^2 = ${r * r}\\pi$.`, `$\\pi \\times ${r}^2 = ${r * r}\\pi$。`),
            step(
              "Take a third of base times height",
              "取底面积乘高的三分之一",
              `$V = \\frac{1}{3} \\times ${r * r}\\pi \\times ${h} = ${(r * r * h) / 3}\\pi$.`,
              `$V = \\frac{1}{3} \\times ${r * r}\\pi \\times ${h} = ${(r * r * h) / 3}\\pi$。`,
            ),
          ],
          t(
            `A cylinder with the same base and height holds $${r * r * h}\\pi$, three times as much: $3 \\times ${(r * r * h) / 3} = ${r * r * h}$.`,
            `同底同高的圆柱容积为 $${r * r * h}\\pi$，是它的三倍：$3 \\times ${(r * r * h) / 3} = ${r * r * h}$。`,
          ),
          [
            t(`This is the cylinder with the same base and height. A cone is one third of it.`, `这是同底同高的圆柱。圆锥是它的三分之一。`),
            t(`This uses $2\\pi r h$, which is not a volume formula.`, `这是用了 $2\\pi rh$，它不是体积公式。`),
            t(`This forgets to square the radius.`, `这里忘了把半径平方。`),
            t(
              `This is close but not exact: $\\frac{${r * r * h}}{3} = ${(r * r * h) / 3}$.`,
              `这接近但不对：$\\frac{${r * r * h}}{3} = ${(r * r * h) / 3}$。`,
            ),
          ],
        ),
      );
    return spr(
      t(
        `A right circular cone has volume $${(r * r * h) / 3}\\pi$ and radius $${r}$. What is its height?`,
        `圆锥的体积为 $${(r * r * h) / 3}\\pi$，半径为 $${r}$。它的高是多少？`,
      ),
      h,
      [h / 3, 3 * h, r * h],
      worked(
        [
          step(
            "Write the volume",
            "写出体积",
            `$\\frac{1}{3}\\pi \\times ${r * r} \\times h = ${(r * r * h) / 3}\\pi$.`,
            `$\\frac{1}{3}\\pi \\times ${r * r} \\times h = ${(r * r * h) / 3}\\pi$。`,
          ),
          step(
            "Solve",
            "解方程",
            `Multiply by $3$: $${r * r}h = ${r * r * h}$, so $h = ${h}$.`,
            `两边乘以 $3$：$${r * r}h = ${r * r * h}$，所以 $h = ${h}$。`,
          ),
        ],
        t(
          `$\\frac{1}{3} \\times ${r * r} \\times ${h} = ${(r * r * h) / 3}$.`,
          `$\\frac{1}{3} \\times ${r * r} \\times ${h} = ${(r * r * h) / 3}$。`,
        ),
        [
          t(
            `This divides by $3$ instead of multiplying. Undo the $\\frac{1}{3}$ by multiplying by $3$.`,
            `这是除以 $3$ 而不是乘以 $3$。要乘以 $3$ 来消去 $\\frac{1}{3}$。`,
          ),
          t(`This multiplies by $3$ twice.`, `这是乘了两次 $3$。`),
          t(
            `This divides by $${r}$ instead of $${r * r}$; the base area uses the radius squared.`,
            `这是除以 $${r}$ 而不是 $${r * r}$；底面积要用半径的平方。`,
          ),
        ],
      ),
    );
  }),
  spec("Volumes of Composite Solids", "组合体的体积", ["volumes-of-right-cones"], (rng, hard) => {
    const [r, h, k] = [rng.int(2, 9), rng.int(2, 12), rng.int(1, 5) * 3];
    if (!hard)
      return mc(
        rng,
        t(
          `A solid is made of a cylinder of radius $${r}$ and height $${h}$ with a cone of the same radius and height $${k}$ on top. What is the total volume?`,
          `一个立体由半径 $${r}$、高 $${h}$ 的圆柱和其上半径相同、高 $${k}$ 的圆锥组成。总体积是多少？`,
        ),
        `${r * r * (h + k / 3)}\\pi`,
        [`${r * r * (h + k)}\\pi`, `${r * r * h}\\pi`, `${(r * r * k) / 3}\\pi`, `${r * r * (h + k / 3) + r}\\pi`],
        worked(
          [
            step(
              "Find the cylinder",
              "求圆柱的体积",
              `$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$.`,
              `$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$。`,
            ),
            step(
              "Find the cone",
              "求圆锥的体积",
              `$\\frac{1}{3}\\pi \\times ${r}^2 \\times ${k} = ${(r * r * k) / 3}\\pi$.`,
              `$\\frac{1}{3}\\pi \\times ${r}^2 \\times ${k} = ${(r * r * k) / 3}\\pi$。`,
            ),
            step(
              "Add",
              "相加",
              `$${r * r * h}\\pi + ${(r * r * k) / 3}\\pi = ${r * r * (h + k / 3)}\\pi$.`,
              `$${r * r * h}\\pi + ${(r * r * k) / 3}\\pi = ${r * r * (h + k / 3)}\\pi$。`,
            ),
          ],
          t(
            `Factoring out the base area: $${r * r}\\pi(${h} + \\frac{${k}}{3}) = ${r * r}\\pi \\times ${h + k / 3} = ${r * r * (h + k / 3)}\\pi$.`,
            `提出底面积：$${r * r}\\pi(${h} + \\frac{${k}}{3}) = ${r * r}\\pi \\times ${h + k / 3} = ${r * r * (h + k / 3)}\\pi$。`,
          ),
          [
            t(
              `This treats the cone as a cylinder. A cone holds only one third of a cylinder with the same base and height.`,
              `这是把圆锥当成了圆柱。圆锥只有同底同高圆柱的三分之一。`,
            ),
            t(`This is the cylinder alone; the cone on top must be added.`, `这只是圆柱，还要加上顶上的圆锥。`),
            t(`This is the cone alone; the cylinder must be added.`, `这只是圆锥，还要加上圆柱。`),
            t(`This adds the radius to the volume by mistake.`, `这是误把半径加到了体积上。`),
          ],
        ),
      );
    const [a, b] = [rng.int(3, 15), rng.int(1, 2)];
    const e = a + b + 1;
    return spr(
      t(
        `A cube of edge $${e}$ has a smaller cube of edge $${a}$ removed from one corner. What is the volume of the remaining solid?`,
        `棱长 $${e}$ 的正方体从一角切去棱长 $${a}$ 的小正方体。剩余立体的体积是多少？`,
      ),
      e ** 3 - a ** 3,
      [e ** 3, (b + 1) ** 3, e ** 3 + a ** 3],
      worked(
        [
          step("Find the large cube", "求大正方体的体积", `$${e}^3 = ${e ** 3}$.`, `$${e}^3 = ${e ** 3}$。`),
          step("Find the small cube", "求小正方体的体积", `$${a}^3 = ${a ** 3}$.`, `$${a}^3 = ${a ** 3}$。`),
          step("Subtract", "相减", `$${e ** 3} - ${a ** 3} = ${e ** 3 - a ** 3}$.`, `$${e ** 3} - ${a ** 3} = ${e ** 3 - a ** 3}$。`),
        ],
        t(
          `$${e ** 3 - a ** 3} + ${a ** 3} = ${e ** 3}$, the whole cube.`,
          `$${e ** 3 - a ** 3} + ${a ** 3} = ${e ** 3}$，正是整个正方体。`,
        ),
        [
          t(`This is the whole cube before the corner is removed.`, `这是切去一角之前的整个正方体。`),
          t(
            `This cubes the difference of the edges, $${e} - ${a} = ${b + 1}$. Subtract the volumes, not the edges.`,
            `这是把棱长之差 $${e} - ${a} = ${b + 1}$ 立方。要减的是体积，不是棱长。`,
          ),
          t(`This adds the small cube instead of removing it.`, `这是把小正方体加上了，而不是去掉。`),
        ],
      ),
    );
  }),
  spec(
    "Constructing Functions Representing Surface Area and Volume",
    "构造表示表面积和体积的函数",
    ["constructing-functions-representing-volumes-of-cylinders-cones-and-pyramids"],
    (rng, hard) => {
      const [d, k] = [rng.int(2, 30), rng.int(2, 30)];
      if (!hard)
        return mc(
          rng,
          t(
            `A cylinder has radius $x$ and height $${d}$ more than its radius. Which function gives its volume?`,
            `圆柱半径为 $x$，高比半径多 $${d}$。哪个函数给出它的体积？`,
          ),
          `V(x) = \\pi x^2(x + ${d})`,
          [`V(x) = \\pi x(x + ${d})`, `V(x) = 2\\pi x(x + ${d})`, `V(x) = \\pi x^2 + ${d}`, `V(x) = \\frac{1}{3}\\pi x^2(x + ${d})`],
          worked(
            [
              step(
                "Write the height",
                "写出高",
                `The height is $${d}$ more than the radius: $x + ${d}$.`,
                `高比半径多 $${d}$：$x + ${d}$。`,
              ),
              step(
                "Multiply base area by height",
                "底面积乘高",
                `The base area is $\\pi x^2$, so $V(x) = \\pi x^2(x + ${d})$.`,
                `底面积为 $\\pi x^2$，所以 $V(x) = \\pi x^2(x + ${d})$。`,
              ),
            ],
            t(
              `With $x = 1$ the cylinder has radius $1$ and height $${1 + d}$, volume $${1 + d}\\pi$, and $\\pi \\times 1^2 \\times (1 + ${d}) = ${1 + d}\\pi$.`,
              `取 $x = 1$，圆柱半径 $1$、高 $${1 + d}$，体积 $${1 + d}\\pi$，而 $\\pi \\times 1^2 \\times (1 + ${d}) = ${1 + d}\\pi$。`,
            ),
            [
              t(`This forgets to square the radius in the base area.`, `这里忘了把底面积中的半径平方。`),
              t(`This is the curved surface area, $2\\pi rh$, not the volume.`, `这是侧面积 $2\\pi rh$，不是体积。`),
              t(
                `This adds $${d}$ to the base area instead of multiplying by the height $x + ${d}$.`,
                `这是把 $${d}$ 加到底面积上，而不是乘以高 $x + ${d}$。`,
              ),
              t(
                `The $\\frac{1}{3}$ belongs to a cone. A cylinder is base area times height.`,
                `$\\frac{1}{3}$ 属于圆锥。圆柱的体积是底面积乘高。`,
              ),
            ],
          ),
        );
      return mc(
        rng,
        t(
          `A box has a square base of side $x$ and height $${k}$, and no top. Which function gives its outside surface area?`,
          `一个无盖盒子底面是边长 $x$ 的正方形，高 $${k}$。哪个函数给出它的外表面积？`,
        ),
        `S(x) = x^2 + ${4 * k}x`,
        [`S(x) = 2x^2 + ${4 * k}x`, `S(x) = ${k}x^2`, `S(x) = x^2 + ${k}x`, `S(x) = 6x^2`],
        worked(
          [
            step(
              "Count the faces",
              "数面数",
              `With no top there are $5$ faces: one square base and four rectangular sides.`,
              `没有盖时共有 $5$ 个面：一个正方形底面和四个矩形侧面。`,
            ),
            step(
              "Add their areas",
              "面积相加",
              `The base is $x^2$, and each side is $x \\times ${k} = ${k}x$, so $S(x) = x^2 + 4 \\times ${k}x = x^2 + ${4 * k}x$.`,
              `底面是 $x^2$，每个侧面是 $x \\times ${k} = ${k}x$，所以 $S(x) = x^2 + 4 \\times ${k}x = x^2 + ${4 * k}x$。`,
            ),
          ],
          t(
            `With $x = 1$: a $1$ by $1$ base and four $1$ by $${k}$ sides make $1 + ${4 * k} = ${1 + 4 * k}$, and $1^2 + ${4 * k} \\times 1 = ${1 + 4 * k}$.`,
            `取 $x = 1$：$1$ 乘 $1$ 的底面和四个 $1$ 乘 $${k}$ 的侧面共 $1 + ${4 * k} = ${1 + 4 * k}$，而 $1^2 + ${4 * k} \\times 1 = ${1 + 4 * k}$。`,
          ),
          [
            t(
              `This includes a top. The box has no top, so there is only one square face.`,
              `这里算上了盖。盒子没有盖，所以只有一个正方形面。`,
            ),
            t(`This multiplies the base by the height, which is the volume, not a surface area.`, `这是底面积乘高，那是体积，不是表面积。`),
            t(`This counts only one of the four sides.`, `这只算了四个侧面中的一个。`),
            t(
              `This is the surface area of a closed cube of edge $x$, but the height is $${k}$ and there is no top.`,
              `这是棱长为 $x$ 的封闭正方体的表面积，但高是 $${k}$，而且没有盖。`,
            ),
          ],
        ),
      );
    },
  ),
  spec(
    "Surface Areas of Combined Rectangular Prisms",
    "组合长方体的表面积",
    ["surface-areas-of-combined-rectangular-prisms"],
    (rng, hard) => {
      const s = rng.int(2, 30);
      const n = rng.int(3, 6);
      if (!hard)
        return mc(
          rng,
          t(
            `Two cubes of edge $${s}$ are glued face to face. What is the surface area of the resulting solid?`,
            `两个棱长 $${s}$ 的正方体面对面粘在一起。所得立体的表面积是多少？`,
          ),
          10 * s * s,
          [12 * s * s, 8 * s * s, 6 * s * s],
          worked(
            [
              step(
                "Count the faces",
                "数面数",
                `Two cubes have $12$ faces, but the two glued faces are hidden, leaving $10$.`,
                `两个正方体共有 $12$ 个面，但粘合的两个面被遮住，剩下 $10$ 个。`,
              ),
              step(
                "Multiply by the face area",
                "乘以每个面的面积",
                `$10 \\times ${s}^2 = 10 \\times ${s * s} = ${10 * s * s}$.`,
                `$10 \\times ${s}^2 = 10 \\times ${s * s} = ${10 * s * s}$。`,
              ),
            ],
            t(
              `The solid is a $${2 * s}$ by $${s}$ by $${s}$ prism: $2(${2 * s * s} + ${2 * s * s} + ${s * s}) = ${10 * s * s}$.`,
              `这个立体是 $${2 * s}$ 乘 $${s}$ 乘 $${s}$ 的长方体：$2(${2 * s * s} + ${2 * s * s} + ${s * s}) = ${10 * s * s}$。`,
            ),
            [
              t(`This counts all $12$ faces, including the two glued together inside.`, `这算了全部 $12$ 个面，包括粘在里面的两个。`),
              t(
                `This removes four faces. Gluing hides one face of each cube, two in all.`,
                `这去掉了四个面。粘合只遮住每个正方体的一个面，共两个。`,
              ),
              t(`This is the surface area of one cube.`, `这是一个正方体的表面积。`),
            ],
          ),
        );
      return spr(
        t(
          `$${n}$ cubes of edge $${s}$ are glued in a row, face to face. What is the surface area of the resulting solid?`,
          `$${n}$ 个棱长 $${s}$ 的正方体面对面粘成一排。所得立体的表面积是多少？`,
        ),
        (4 * n + 2) * s * s,
        [6 * n * s * s, 4 * n * s * s, (4 * n + 2) * s],
        worked(
          [
            step(
              "Count the faces",
              "数面数",
              `Each cube shows $4$ faces around the row, $4 \\times ${n} = ${4 * n}$ in all, plus the $2$ end faces: $${4 * n + 2}$ faces.`,
              `每个正方体在这一排的四周露出 $4$ 个面，共 $4 \\times ${n} = ${4 * n}$ 个，再加 $2$ 个端面：共 $${4 * n + 2}$ 个面。`,
            ),
            step(
              "Multiply by the face area",
              "乘以每个面的面积",
              `$${4 * n + 2} \\times ${s * s} = ${(4 * n + 2) * s * s}$.`,
              `$${4 * n + 2} \\times ${s * s} = ${(4 * n + 2) * s * s}$。`,
            ),
          ],
          t(
            `All $${6 * n}$ faces minus the $${2 * (n - 1)}$ hidden in the $${n - 1}$ joins: $${6 * n} - ${2 * (n - 1)} = ${4 * n + 2}$.`,
            `全部 $${6 * n}$ 个面减去 $${n - 1}$ 处粘合中遮住的 $${2 * (n - 1)}$ 个：$${6 * n} - ${2 * (n - 1)} = ${4 * n + 2}$。`,
          ),
          [
            t(
              `This counts every face of every cube, including the hidden ones at the joins.`,
              `这算了每个正方体的每个面，包括粘合处被遮住的面。`,
            ),
            t(`This leaves out the $2$ end faces.`, `这里漏掉了 $2$ 个端面。`),
            t(
              `This multiplies by the edge $${s}$ instead of the face area $${s * s}$.`,
              `这是乘以棱长 $${s}$，而不是面的面积 $${s * s}$。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Congruent Triangles", "全等三角形", ["solving-problems-describing-congruent-triangles"], (rng, hard) => {
    const [a, b, x, c] = [rng.int(25, 70), rng.int(30, 75), rng.int(4, 20), rng.int(1, 9)];
    if (!hard)
      return mc(
        rng,
        t(
          `Triangle $ABC$ is congruent to triangle $DEF$, with angle $A$ corresponding to angle $D$ and angle $B$ to angle $E$. If angle $A$ is $${a}^\\circ$ and angle $E$ is $${b}^\\circ$, what is the measure of angle $F$, in degrees?`,
          `三角形 $ABC$ 与三角形 $DEF$ 全等，$\\angle A$ 对应 $\\angle D$，$\\angle B$ 对应 $\\angle E$。若 $\\angle A = ${a}^\\circ$，$\\angle E = ${b}^\\circ$，则 $\\angle F$ 是多少度？`,
        ),
        180 - a - b,
        [a, b, a + b],
        worked(
          [
            step(
              "Match the angles",
              "对应角相等",
              `Corresponding angles of congruent triangles are equal, so angle $D$ is $${a}^\\circ$ like angle $A$, and angle $E$ is $${b}^\\circ$.`,
              `全等三角形的对应角相等，所以 $\\angle D$ 与 $\\angle A$ 一样是 $${a}^\\circ$，$\\angle E$ 是 $${b}^\\circ$。`,
            ),
            step(
              "Use the angle sum",
              "用内角和",
              `The angles of $DEF$ add to $180^\\circ$: $F = 180 - ${a} - ${b} = ${180 - a - b}$.`,
              `$DEF$ 的内角和是 $180^\\circ$：$\\angle F = 180 - ${a} - ${b} = ${180 - a - b}$。`,
            ),
          ],
          t(
            `$${a} + ${b} + ${180 - a - b} = 180$, and angle $C$ of $ABC$ is also $${180 - a - b}^\\circ$.`,
            `$${a} + ${b} + ${180 - a - b} = 180$，三角形 $ABC$ 的 $\\angle C$ 也是 $${180 - a - b}^\\circ$。`,
          ),
          [
            t(`This is angle $D$, which matches angle $A$, not angle $F$.`, `这是与 $\\angle A$ 对应的 $\\angle D$，不是 $\\angle F$。`),
            t(`This is angle $E$, the angle given in the question.`, `这是题目给出的 $\\angle E$。`),
            t(
              `This adds the two known angles. Angle $F$ is $180^\\circ$ minus their sum.`,
              `这是把两个已知角相加。$\\angle F$ 是 $180^\\circ$ 减去它们的和。`,
            ),
          ],
        ),
        twoTrianglesFigure(
          anglePts(a, b),
          { v: ["A", "B", "C"], a: [`${a}°`, null, null] },
          { v: ["D", "E", "F"], a: [null, `${b}°`, "?"] },
        ),
      );
    return spr(
      t(
        `Triangle $ABC$ is congruent to triangle $DEF$, with $A$, $B$, $C$ corresponding to $D$, $E$, $F$. If $AB = 2x + ${c}$ and $DE = ${2 * x + c}$, what is the value of $x$?`,
        `三角形 $ABC$ 与三角形 $DEF$ 全等，$A$、$B$、$C$ 对应 $D$、$E$、$F$。若 $AB = 2x + ${c}$，$DE = ${2 * x + c}$，则 $x$ 的值是多少？`,
      ),
      x,
      [2 * x + c, 2 * x, x + c],
      worked(
        [
          step(
            "Set corresponding sides equal",
            "令对应边相等",
            `$AB$ corresponds to $DE$, so $2x + ${c} = ${2 * x + c}$.`,
            `$AB$ 对应 $DE$，所以 $2x + ${c} = ${2 * x + c}$。`,
          ),
          step(
            "Solve",
            "解方程",
            `Subtract $${c}$: $2x = ${2 * x}$. Divide by $2$: $x = ${x}$.`,
            `减去 $${c}$：$2x = ${2 * x}$。除以 $2$：$x = ${x}$。`,
          ),
        ],
        t(`$2 \\times ${x} + ${c} = ${2 * x + c}$, the length of $DE$.`, `$2 \\times ${x} + ${c} = ${2 * x + c}$，正是 $DE$ 的长。`),
        [
          t(`This is the length of $DE$, not the value of $x$.`, `这是 $DE$ 的长，不是 $x$ 的值。`),
          t(`This is $2x$. Divide by $2$ to get $x$.`, `这是 $2x$。还要除以 $2$ 才得 $x$。`),
          t(
            `This adds $${c}$ instead of subtracting it: $2x = ${2 * x + c} + ${c}$ is wrong.`,
            `这是加上了 $${c}$ 而不是减去：$2x = ${2 * x + c} + ${c}$ 不对。`,
          ),
        ],
      ),
      twoTrianglesFigure(
        anglePts(55, 65),
        { v: ["A", "B", "C"], s: [`2x + ${c}`, null, null] },
        { v: ["D", "E", "F"], s: [`${2 * x + c}`, null, null] },
      ),
    );
  }),
  spec(
    "Finding Corresponding Angles in Similar Shapes",
    "求相似图形的对应角",
    ["side-lengths-and-angle-measures-of-similar-polygons"],
    (rng, hard) => {
      const [a, b, k] = [rng.int(25, 75), rng.int(30, 70), rng.int(2, 6)];
      if (!hard)
        return mc(
          rng,
          t(
            `Triangle $ABC$ is similar to triangle $XYZ$, with $A$ corresponding to $X$ and $B$ to $Y$. If angle $A$ is $${a}^\\circ$ and angle $Y$ is $${b}^\\circ$, what is angle $C$, in degrees?`,
            `三角形 $ABC$ 与三角形 $XYZ$ 相似，$A$ 对应 $X$，$B$ 对应 $Y$。若 $\\angle A = ${a}^\\circ$，$\\angle Y = ${b}^\\circ$，则 $\\angle C$ 是多少度？`,
          ),
          180 - a - b,
          [a, b, a + b],
          worked(
            [
              step(
                "Match the angles",
                "对应角相等",
                `Corresponding angles of similar triangles are equal, so angle $B$ equals angle $Y$: $${b}^\\circ$.`,
                `相似三角形的对应角相等，所以 $\\angle B = \\angle Y = ${b}^\\circ$。`,
              ),
              step(
                "Use the angle sum",
                "用内角和",
                `$C = 180 - ${a} - ${b} = ${180 - a - b}$.`,
                `$\\angle C = 180 - ${a} - ${b} = ${180 - a - b}$。`,
              ),
            ],
            t(`$${a} + ${b} + ${180 - a - b} = 180$.`, `$${a} + ${b} + ${180 - a - b} = 180$。`),
            [
              t(`This is angle $A$, not angle $C$.`, `这是 $\\angle A$，不是 $\\angle C$。`),
              t(`This is angle $B$, which equals angle $Y$.`, `这是与 $\\angle Y$ 相等的 $\\angle B$。`),
              t(
                `This adds the two known angles. Angle $C$ is $180^\\circ$ minus their sum.`,
                `这是把两个已知角相加。$\\angle C$ 是 $180^\\circ$ 减去它们的和。`,
              ),
            ],
          ),
        );
      return spr(
        t(
          `Triangle $ABC$ is similar to triangle $XYZ$, with $A$ corresponding to $X$. The side lengths of $XYZ$ are $${k}$ times those of $ABC$. If angle $A$ is $${a}^\\circ$, what is angle $X$, in degrees?`,
          `三角形 $ABC$ 与三角形 $XYZ$ 相似，$A$ 对应 $X$。$XYZ$ 的边长是 $ABC$ 的 $${k}$ 倍。若 $\\angle A = ${a}^\\circ$，则 $\\angle X$ 是多少度？`,
        ),
        a,
        [k * a, a + k, 180 - a],
        worked(
          [
            step(
              "Recall what similarity keeps",
              "回想相似保持什么",
              `Similar figures have the same shape: lengths are multiplied by $${k}$, but corresponding angles stay equal.`,
              `相似图形形状相同：长度乘以 $${k}$，但对应角保持相等。`,
            ),
            step(
              "Match the angle",
              "对应角",
              `Angle $X$ corresponds to angle $A$, so it is $${a}^\\circ$.`,
              `$\\angle X$ 对应 $\\angle A$，所以是 $${a}^\\circ$。`,
            ),
          ],
          t(
            `If every angle were multiplied by $${k}$, the angles of $XYZ$ would add to $${k} \\times 180 = ${k * 180}$, not $180$.`,
            `若每个角都乘以 $${k}$，$XYZ$ 的内角和将是 $${k} \\times 180 = ${k * 180}$，而不是 $180$。`,
          ),
          [
            t(
              `This multiplies the angle by the scale factor. Only lengths scale; angles stay the same.`,
              `这是把角乘以比例因子。只有长度缩放，角不变。`,
            ),
            t(`This adds the scale factor to the angle. Angles do not change under scaling.`, `这是把比例因子加到角上。缩放不改变角。`),
            t(`This is the supplement of angle $A$, not the corresponding angle.`, `这是 $\\angle A$ 的补角，不是对应角。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Finding Corresponding Lengths in Similar Shapes",
    "求相似图形的对应长度",
    ["side-lengths-and-angle-measures-of-similar-polygons"],
    (rng, hard) => {
      const [a, b, k] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 6)];
      if (!hard)
        return mc(
          rng,
          t(
            `Rectangle $P$ is similar to rectangle $Q$. Rectangle $P$ measures $${a}$ by $${b}$, and the side of $Q$ that corresponds to the side of length $${a}$ is $${k * a}$. What is the other side of $Q$?`,
            `矩形 $P$ 与矩形 $Q$ 相似。$P$ 为 $${a}$ 乘 $${b}$，$Q$ 中与长为 $${a}$ 的边对应的边长为 $${k * a}$。$Q$ 的另一条边是多少？`,
          ),
          k * b,
          [b, k * a + b, b + k * a - a],
          worked(
            [
              step("Find the scale factor", "求比例因子", `$\\frac{${k * a}}{${a}} = ${k}$.`, `$\\frac{${k * a}}{${a}} = ${k}$。`),
              step("Scale the other side", "缩放另一条边", `$${k} \\times ${b} = ${k * b}$.`, `$${k} \\times ${b} = ${k * b}$。`),
            ],
            t(
              `Both rectangles have the same ratio of sides: $\\frac{${a}}{${b}}$ and $\\frac{${k * a}}{${k * b}}$ are equal, since the second is the first with both parts multiplied by $${k}$.`,
              `两个矩形的边长之比相同：$\\frac{${a}}{${b}}$ 与 $\\frac{${k * a}}{${k * b}}$ 相等，后者就是前者分子分母同乘 $${k}$。`,
            ),
            [
              t(
                `This keeps the side of $P$ unchanged. Every side of $Q$ is $${k}$ times as long.`,
                `这是保持 $P$ 的边不变。$Q$ 的每条边都是原来的 $${k}$ 倍。`,
              ),
              t(
                `This adds the known side of $Q$ to $${b}$. Similar shapes scale by multiplying.`,
                `这是把 $Q$ 的已知边加到 $${b}$ 上。相似图形按乘法缩放。`,
              ),
              t(
                `This adds the difference $${k * a} - ${a} = ${k * a - a}$ to $${b}$. Similar shapes scale by a factor, not by adding the same amount.`,
                `这是把差 $${k * a} - ${a} = ${k * a - a}$ 加到 $${b}$ 上。相似图形按比例因子缩放，不是加上同一个数。`,
              ),
            ],
          ),
          twoTrianglesFigure(
            [
              [0, 0],
              [a / b, 0],
              [a / b, 1],
              [0, 1],
            ],
            { s: [`${a}`, `${b}`, null, null] },
            { s: [`${k * a}`, "?", null, null] },
            1.5,
          ),
        );
      return spr(
        t(
          `Triangles $T$ and $U$ are similar. Two corresponding sides measure $${a}$ and $${k * a}$. The perimeter of $T$ is $${3 * a + b}$. What is the perimeter of $U$?`,
          `三角形 $T$ 和 $U$ 相似。两条对应边为 $${a}$ 和 $${k * a}$。$T$ 的周长为 $${3 * a + b}$。$U$ 的周长是多少？`,
        ),
        k * (3 * a + b),
        [3 * a + b + k, k * k * (3 * a + b), 3 * a + b],
        worked(
          [
            step("Find the scale factor", "求比例因子", `$\\frac{${k * a}}{${a}} = ${k}$.`, `$\\frac{${k * a}}{${a}} = ${k}$。`),
            step(
              "Scale the perimeter",
              "缩放周长",
              `Every side of $U$ is $${k}$ times a side of $T$, so the perimeter is too: $${k} \\times ${3 * a + b} = ${k * (3 * a + b)}$.`,
              `$U$ 的每条边都是 $T$ 对应边的 $${k}$ 倍，所以周长也是：$${k} \\times ${3 * a + b} = ${k * (3 * a + b)}$。`,
            ),
          ],
          t(
            `$\\frac{${k * (3 * a + b)}}{${3 * a + b}} = ${k} = \\frac{${k * a}}{${a}}$.`,
            `$\\frac{${k * (3 * a + b)}}{${3 * a + b}} = ${k} = \\frac{${k * a}}{${a}}$。`,
          ),
          [
            t(`This adds the scale factor to the perimeter instead of multiplying by it.`, `这是把比例因子加到周长上，而不是乘以它。`),
            t(
              `This scales by $${k}^2$, the factor for areas. A perimeter is a length and scales by $${k}$.`,
              `这是按面积的比例 $${k}^2$ 缩放。周长是长度，按 $${k}$ 缩放。`,
            ),
            t(`This is the perimeter of $T$, not of $U$.`, `这是 $T$ 的周长，不是 $U$ 的。`),
          ],
        ),
      );
    },
  ),
  spec("Solving Problems With Similar Triangles", "用相似三角形解题", ["reasoning-about-similar-triangles"], (rng, hard) => {
    const [a, b, k] = [rng.int(2, 10), rng.int(2, 10), rng.int(2, 5)];
    const fig = sketchFigure(
      {
        segs: [
          [160, 30, 40, 210],
          [160, 30, 280, 210],
          [40, 210, 280, 210],
          [120, 90, 200, 90],
        ],
        labels: [
          [160, 22, "A"],
          [108, 90, "D"],
          [212, 90, "E"],
          [28, 222, "B"],
          [292, 222, "C"],
        ],
      },
      t("Triangle ABC with segment DE parallel to BC, D on AB and E on AC.", "三角形 ABC，线段 DE 平行于 BC，D 在 AB 上，E 在 AC 上。"),
    );
    if (!hard)
      return mc(
        rng,
        t(
          `In the figure, $\\overline{DE}$ is parallel to $\\overline{BC}$. If $AD = ${a}$, $AB = ${k * a}$ and $DE = ${b}$, what is $BC$?`,
          `图中 $\\overline{DE}$ 平行于 $\\overline{BC}$。若 $AD = ${a}$，$AB = ${k * a}$，$DE = ${b}$，则 $BC$ 是多少？`,
        ),
        k * b,
        [b + (k - 1) * a, k * a + b, b],
        worked(
          [
            step(
              "Find the similar triangles",
              "找出相似三角形",
              `Since $\\overline{DE} \\parallel \\overline{BC}$, angle $ADE$ equals angle $ABC$, and angle $A$ is shared, so triangle $ADE$ is similar to triangle $ABC$.`,
              `因为 $\\overline{DE} \\parallel \\overline{BC}$，$\\angle ADE = \\angle ABC$，且 $\\angle A$ 公共，所以三角形 $ADE$ 与 $ABC$ 相似。`,
            ),
            step(
              "Find the scale factor",
              "求比例因子",
              `$\\frac{AB}{AD} = \\frac{${k * a}}{${a}} = ${k}$.`,
              `$\\frac{AB}{AD} = \\frac{${k * a}}{${a}} = ${k}$。`,
            ),
            step("Scale the side", "缩放边长", `$BC = ${k} \\times ${b} = ${k * b}$.`, `$BC = ${k} \\times ${b} = ${k * b}$。`),
          ],
          t(
            `$\\frac{DE}{BC} = \\frac{${b}}{${k * b}} = \\frac{1}{${k}}$, the same as $\\frac{AD}{AB} = \\frac{${a}}{${k * a}}$.`,
            `$\\frac{DE}{BC} = \\frac{${b}}{${k * b}} = \\frac{1}{${k}}$，与 $\\frac{AD}{AB} = \\frac{${a}}{${k * a}}$ 相同。`,
          ),
          [
            t(
              `This adds $DB = ${(k - 1) * a}$ to $DE$. Similar triangles scale by a factor, not by adding a length.`,
              `这是把 $DB = ${(k - 1) * a}$ 加到 $DE$ 上。相似三角形按比例因子缩放，不是加上一段长度。`,
            ),
            t(
              `This adds $AB$ to $DE$. Multiply $DE$ by the scale factor $${k}$ instead.`,
              `这是把 $AB$ 加到 $DE$ 上。应该用 $DE$ 乘以比例因子 $${k}$。`,
            ),
            t(`This is $DE$. The parallel side $BC$ is $${k}$ times as long.`, `这是 $DE$。平行的边 $BC$ 是它的 $${k}$ 倍。`),
          ],
        ),
        fig,
      );
    return spr(
      t(
        `In the figure, $\\overline{DE}$ is parallel to $\\overline{BC}$. If $AD = ${a}$, $DB = ${(k - 1) * a}$ and $BC = ${k * b}$, what is $DE$?`,
        `图中 $\\overline{DE}$ 平行于 $\\overline{BC}$。若 $AD = ${a}$，$DB = ${(k - 1) * a}$，$BC = ${k * b}$，则 $DE$ 是多少？`,
      ),
      b,
      [k * b, (k - 1) * b, k * k * b],
      worked(
        [
          step(
            "Find the whole side",
            "求整条边",
            `$AB = AD + DB = ${a} + ${(k - 1) * a} = ${k * a}$.`,
            `$AB = AD + DB = ${a} + ${(k - 1) * a} = ${k * a}$。`,
          ),
          step(
            "Find the scale factor",
            "求比例因子",
            `Triangles $ADE$ and $ABC$ are similar, and $\\frac{AB}{AD} = \\frac{${k * a}}{${a}} = ${k}$.`,
            `三角形 $ADE$ 与 $ABC$ 相似，$\\frac{AB}{AD} = \\frac{${k * a}}{${a}} = ${k}$。`,
          ),
          step("Divide", "相除", `$DE = \\frac{${k * b}}{${k}} = ${b}$.`, `$DE = \\frac{${k * b}}{${k}} = ${b}$。`),
        ],
        t(
          `$\\frac{DE}{BC} = \\frac{${b}}{${k * b}} = \\frac{1}{${k}} = \\frac{${a}}{${k * a}} = \\frac{AD}{AB}$.`,
          `$\\frac{DE}{BC} = \\frac{${b}}{${k * b}} = \\frac{1}{${k}} = \\frac{${a}}{${k * a}} = \\frac{AD}{AB}$。`,
        ),
        [
          t(`This is $BC$ itself. $DE$ is the shorter parallel side.`, `这就是 $BC$ 本身。$DE$ 是较短的那条平行边。`),
          t(
            `This uses $\\frac{DB}{AB}$ in place of $\\frac{AD}{AB}$. $DE$ belongs to the small triangle $ADE$, whose side on $AB$ is $AD$.`,
            `这是用 $\\frac{DB}{AB}$ 代替了 $\\frac{AD}{AB}$。$DE$ 属于小三角形 $ADE$，它在 $AB$ 上的边是 $AD$。`,
          ),
          t(`This multiplies $BC$ by $${k}$ instead of dividing.`, `这是用 $BC$ 乘以 $${k}$，而不是除以 $${k}$。`),
        ],
      ),
      fig,
    );
  }),
  spec(
    "Further Problem-Solving With Embedded Right Triangles",
    "进一步解嵌入直角三角形问题",
    ["the-aa-similarity-criterion"],
    (rng, hard) => {
      const [p, q] = rng.pick([
        [1, 4],
        [1, 9],
        [4, 9],
        [2, 8],
        [3, 12],
        [1, 16],
        [4, 16],
        [9, 16],
        [3, 27],
        [2, 18],
        [5, 20],
        [2, 32],
        [4, 25],
        [9, 25],
        [16, 25],
        [1, 25],
        [6, 24],
        [8, 18],
        [6, 6],
        [7, 7],
        [3, 3],
        [5, 5],
        [1, 36],
        [4, 36],
        [9, 36],
      ] as const);
      const alt = Math.round(Math.sqrt(p * q));
      const similar = step(
        "Use the similar triangles",
        "用相似三角形",
        `The altitude splits $ABC$ into triangles $ACD$ and $CBD$, which are similar, so $\\frac{AD}{CD} = \\frac{CD}{DB}$ and $CD^2 = ${p} \\times ${q} = ${p * q}$.`,
        `高把 $ABC$ 分成相似的三角形 $ACD$ 和 $CBD$，所以 $\\frac{AD}{CD} = \\frac{CD}{DB}$，$CD^2 = ${p} \\times ${q} = ${p * q}$。`,
      );
      if (!hard)
        return spr(
          t(
            `In right triangle $ABC$, the altitude from the right angle at $C$ meets the hypotenuse at $D$, with $AD = ${p}$ and $DB = ${q}$. What is $CD$?`,
            `在直角三角形 $ABC$ 中，从直角顶点 $C$ 作的高交斜边于 $D$，$AD = ${p}$，$DB = ${q}$。$CD$ 是多少？`,
          ),
          alt,
          [p + q, Math.abs(q - p), alt + 1],
          worked(
            [similar, step("Take the square root", "开平方", `$CD = \\sqrt{${p * q}} = ${alt}$.`, `$CD = \\sqrt{${p * q}} = ${alt}$。`)],
            t(
              `$\\frac{${p}}{${alt}}$ and $\\frac{${alt}}{${q}}$ are equal, since $${p} \\times ${q} = ${alt} \\times ${alt} = ${p * q}$.`,
              `$\\frac{${p}}{${alt}}$ 与 $\\frac{${alt}}{${q}}$ 相等，因为 $${p} \\times ${q} = ${alt} \\times ${alt} = ${p * q}$。`,
            ),
            [
              t(`This is the hypotenuse $AB$, not the altitude.`, `这是斜边 $AB$，不是高。`),
              t(
                `This subtracts the two parts of the hypotenuse. The altitude is the square root of their product.`,
                `这是把斜边的两段相减。高是两段乘积的平方根。`,
              ),
              t(
                `Square it to check: $${alt + 1}^2 = ${(alt + 1) ** 2}$, not $${p * q}$.`,
                `平方检验：$${alt + 1}^2 = ${(alt + 1) ** 2}$，不是 $${p * q}$。`,
              ),
            ],
          ),
          altitudeFigure(p, q, "?"),
        );
      const area = Q.of((p + q) * alt, 2);
      return spr(
        t(
          `In right triangle $ABC$, the altitude from the right angle at $C$ meets the hypotenuse at $D$, with $AD = ${p}$ and $DB = ${q}$. What is the area of triangle $ABC$?`,
          `在直角三角形 $ABC$ 中，从直角顶点 $C$ 作的高交斜边于 $D$，$AD = ${p}$，$DB = ${q}$。三角形 $ABC$ 的面积是多少？`,
        ),
        area,
        [(p + q) * alt, p * q, Q.of(q * alt, 2)],
        worked(
          [
            similar,
            step("Find the altitude", "求高", `$CD = \\sqrt{${p * q}} = ${alt}$.`, `$CD = \\sqrt{${p * q}} = ${alt}$。`),
            step(
              "Use the hypotenuse as the base",
              "以斜边为底",
              `The base $AB$ is $${p} + ${q} = ${p + q}$ and its height is $CD$: $\\frac{1}{2} \\times ${p + q} \\times ${alt} = ${area.toLatex()}$.`,
              `底 $AB$ 为 $${p} + ${q} = ${p + q}$，对应的高是 $CD$：$\\frac{1}{2} \\times ${p + q} \\times ${alt} = ${area.toLatex()}$。`,
            ),
          ],
          t(
            `The two small triangles have areas $\\frac{1}{2} \\times ${p} \\times ${alt}$ and $\\frac{1}{2} \\times ${q} \\times ${alt}$, which add to $\\frac{1}{2} \\times ${(p + q) * alt} = ${area.toLatex()}$.`,
            `两个小三角形的面积为 $\\frac{1}{2} \\times ${p} \\times ${alt}$ 和 $\\frac{1}{2} \\times ${q} \\times ${alt}$，相加为 $\\frac{1}{2} \\times ${(p + q) * alt} = ${area.toLatex()}$。`,
          ),
          [
            t(`This forgets the $\\frac{1}{2}$ in the area of a triangle.`, `这里漏掉了三角形面积公式中的 $\\frac{1}{2}$。`),
            t(`This is $CD^2$, the square of the altitude, not an area of the triangle.`, `这是高的平方 $CD^2$，不是三角形的面积。`),
            t(
              `This is the area of triangle $CBD$ only; triangle $ACD$ must be added.`,
              `这只是三角形 $CBD$ 的面积，还要加上三角形 $ACD$。`,
            ),
          ],
        ),
        altitudeFigure(p, q, null),
      );
    },
  ),
  spec("Identifying Information Needed to Determine Similarity", "判断确定相似所需的信息", ["the-aa-similarity-criterion"], (rng, hard) => {
    const [a, b, c] = [rng.int(25, 75), rng.int(30, 70), rng.int(1, 9)];
    if (!hard)
      return words(
        rng,
        t(
          `In triangles $ABC$ and $DEF$, angle $A$ and angle $D$ both measure $${a}^\\circ$. Which additional fact is enough to conclude that the triangles are similar?`,
          `在三角形 $ABC$ 和 $DEF$ 中，$\\angle A$ 和 $\\angle D$ 都是 $${a}^\\circ$。再知道哪个事实就足以断定两个三角形相似？`,
        ),
        t(`Angle $B$ and angle $E$ both measure $${b}^\\circ$.`, `$\\angle B$ 和 $\\angle E$ 都是 $${b}^\\circ$。`),
        [
          t(`$AB = ${c + 2}$ and $DE = ${c + 3}$`, `$AB = ${c + 2}$，$DE = ${c + 3}$`),
          t(`$BC = EF$`, `$BC = EF$`),
          t(`$AC = DF$`, `$AC = DF$`),
        ],
        worked(
          [
            step(
              "List what is known",
              "列出已知",
              `One pair of corresponding angles is equal: $A = D = ${a}^\\circ$.`,
              `已知一组对应角相等：$\\angle A = \\angle D = ${a}^\\circ$。`,
            ),
            step(
              "Use angle-angle similarity",
              "用角角相似",
              `A second pair of equal angles is enough: if $B = E = ${b}^\\circ$, the triangles are similar by AA.`,
              `再有一组相等的角就够了：若 $\\angle B = \\angle E = ${b}^\\circ$，由角角相似可知两三角形相似。`,
            ),
          ],
          t(
            `With two pairs equal, the third angles are both $180 - ${a} - ${b} = ${180 - a - b}$ degrees, so all three angles match.`,
            `两组角相等后，第三个角都是 $180 - ${a} - ${b} = ${180 - a - b}$ 度，所以三个角都对应相等。`,
          ),
          [
            t(
              `One pair of sides says nothing about the shape: any two lengths have some ratio. Similarity needs a second angle or two proportional sides with the included angle.`,
              `一组边说明不了形状：任何两个长度都有比值。相似需要第二组角，或两组成比例的边及其夹角。`,
            ),
            t(
              `One pair of equal sides with one equal angle does not fix the shape, and $BC$ is not next to angle $A$.`,
              `一组相等的边加一组相等的角不能确定形状，而且 $BC$ 不与 $\\angle A$ 相邻。`,
            ),
            t(
              `One pair of equal sides beside the equal angle is not enough; the other sides $AB$ and $DE$ could be any lengths.`,
              `等角旁的一组相等的边不够；另一组边 $AB$ 和 $DE$ 可以是任意长度。`,
            ),
          ],
        ),
      );
    return words(
      rng,
      t(
        `In triangles $ABC$ and $DEF$, $\\frac{AB}{DE} = \\frac{AC}{DF} = \\frac{${c + 1}}{${b}}$. Which additional fact is enough to conclude that the triangles are similar?`,
        `在三角形 $ABC$ 和 $DEF$ 中，$\\frac{AB}{DE} = \\frac{AC}{DF} = \\frac{${c + 1}}{${b}}$。再知道哪个事实就足以断定两个三角形相似？`,
      ),
      t(`Angle $A$ and angle $D$ both measure $${a}^\\circ$.`, `$\\angle A$ 和 $\\angle D$ 都是 $${a}^\\circ$。`),
      [
        t(`Angle $B$ and angle $F$ both measure $${a}^\\circ$.`, `$\\angle B$ 和 $\\angle F$ 都是 $${a}^\\circ$。`),
        t(`$BC = ${c + 4}$`, `$BC = ${c + 4}$`),
        t(`$AB = ${c + 2}$`, `$AB = ${c + 2}$`),
      ],
      worked(
        [
          step(
            "List what is known",
            "列出已知",
            `Two pairs of sides are proportional: $AB$ with $DE$, and $AC$ with $DF$.`,
            `已知两组边成比例：$AB$ 与 $DE$，$AC$ 与 $DF$。`,
          ),
          step(
            "Use side-angle-side similarity",
            "用边角边相似",
            `The angle between $AB$ and $AC$ is angle $A$, and the angle between $DE$ and $DF$ is angle $D$. If these included angles are equal, the triangles are similar.`,
            `$AB$ 与 $AC$ 的夹角是 $\\angle A$，$DE$ 与 $DF$ 的夹角是 $\\angle D$。若这两个夹角相等，两三角形相似。`,
          ),
        ],
        t(
          `The equal angles must sit between the proportional sides: vertex $A$ is shared by $AB$ and $AC$, and vertex $D$ by $DE$ and $DF$.`,
          `相等的角必须夹在成比例的边之间：顶点 $A$ 是 $AB$ 和 $AC$ 的公共端点，顶点 $D$ 是 $DE$ 和 $DF$ 的公共端点。`,
        ),
        [
          t(
            `Angle $B$ corresponds to angle $E$, not $F$, so these angles are not a corresponding pair.`,
            `$\\angle B$ 对应 $\\angle E$，不是 $\\angle F$，所以这两个角不是对应角。`,
          ),
          t(`A length for $BC$ alone says nothing without $EF$ to compare it with.`, `只知道 $BC$ 的长度，没有 $EF$ 可比，说明不了什么。`),
          t(
            `A length for $AB$ adds nothing: the ratio $\\frac{AB}{DE}$ is already known. The missing piece is the included angle.`,
            `知道 $AB$ 的长度没有新信息：比值 $\\frac{AB}{DE}$ 已经知道。缺的是夹角。`,
          ),
        ],
      ),
    );
  }),
  spec("Relating Length and Area in Similar Shapes", "相似图形的长度与面积", ["areas-of-similar-polygons"], (rng, hard) => {
    const [a, k] = [rng.int(2, 30), rng.int(2, 6)];
    if (!hard)
      return mc(
        rng,
        t(
          `Two similar polygons have corresponding sides in a ratio of $1$ to $${k}$. The smaller has area $${a}$. What is the area of the larger?`,
          `两个相似多边形的对应边之比为 $1$ 比 $${k}$。较小者面积为 $${a}$。较大者面积是多少？`,
        ),
        k * k * a,
        [k * a, k ** 3 * a, a + k],
        worked(
          [
            step(
              "Square the length factor",
              "把长度比例平方",
              `Area is length times length, so it scales by $${k}^2 = ${k * k}$.`,
              `面积是长度乘长度，所以按 $${k}^2 = ${k * k}$ 缩放。`,
            ),
            step("Scale the area", "缩放面积", `$${k * k} \\times ${a} = ${k * k * a}$.`, `$${k * k} \\times ${a} = ${k * k * a}$。`),
          ],
          t(
            `A $1$ by $1$ square scaled by $${k}$ becomes $${k}$ by $${k}$, with area $${k * k}$, and $\\frac{${k * k * a}}{${a}} = ${k * k}$.`,
            `$1$ 乘 $1$ 的正方形按 $${k}$ 缩放后变成 $${k}$ 乘 $${k}$，面积 $${k * k}$，而 $\\frac{${k * k * a}}{${a}} = ${k * k}$。`,
          ),
          [
            t(
              `This scales the area by $${k}$, the length factor. Area scales by its square.`,
              `这是按长度比例 $${k}$ 缩放面积。面积按它的平方缩放。`,
            ),
            t(`This scales by $${k}^3$, the factor for volumes.`, `这是按体积的比例 $${k}^3$ 缩放。`),
            t(`This adds the factor to the area instead of multiplying.`, `这是把比例加到面积上，而不是相乘。`),
          ],
        ),
      );
    return spr(
      t(
        `Two similar triangles have areas $${a}$ and $${k * k * a}$. The shortest side of the smaller is $${a + 1}$. What is the shortest side of the larger?`,
        `两个相似三角形的面积为 $${a}$ 和 $${k * k * a}$。较小者的最短边为 $${a + 1}$。较大者的最短边是多少？`,
      ),
      k * (a + 1),
      [k * k * (a + 1), a + 1 + k, (k + 1) * (a + 1)],
      worked(
        [
          step("Find the area ratio", "求面积比", `$\\frac{${k * k * a}}{${a}} = ${k * k}$.`, `$\\frac{${k * k * a}}{${a}} = ${k * k}$。`),
          step(
            "Take the square root",
            "开平方",
            `The length factor is $\\sqrt{${k * k}} = ${k}$.`,
            `长度比例是 $\\sqrt{${k * k}} = ${k}$。`,
          ),
          step("Scale the side", "缩放边长", `$${k} \\times ${a + 1} = ${k * (a + 1)}$.`, `$${k} \\times ${a + 1} = ${k * (a + 1)}$。`),
        ],
        t(
          `$(\\frac{${k * (a + 1)}}{${a + 1}})^2 = ${k}^2 = ${k * k}$, the area ratio.`,
          `$(\\frac{${k * (a + 1)}}{${a + 1}})^2 = ${k}^2 = ${k * k}$，正是面积比。`,
        ),
        [
          t(
            `This uses the area ratio $${k * k}$ as the length factor. Take its square root first.`,
            `这是把面积比 $${k * k}$ 当成了长度比例。要先开平方。`,
          ),
          t(`This adds the length factor instead of multiplying by it.`, `这是加上长度比例，而不是乘以它。`),
          t(
            `This multiplies by $${k + 1}$; the length factor is $\\sqrt{${k * k}} = ${k}$.`,
            `这是乘以 $${k + 1}$；长度比例是 $\\sqrt{${k * k}} = ${k}$。`,
          ),
        ],
      ),
      twoTrianglesFigure(anglePts(50, 70), { s: [null, `${a + 1}`, null] }, { s: [null, "?", null] }, 1.6),
    );
  }),
  spec(
    "Length, Surface Area, and Volume in Similar Solids",
    "相似立体的长度、表面积和体积",
    ["surface-areas-and-volumes-of-similar-solids"],
    (rng, hard) => {
      const [v, k] = [rng.int(2, 30), rng.int(2, 5)];
      if (!hard)
        return mc(
          rng,
          t(
            `Two similar solids have corresponding edges in a ratio of $1$ to $${k}$. The smaller has volume $${v}$. What is the volume of the larger?`,
            `两个相似立体的对应棱之比为 $1$ 比 $${k}$。较小者体积为 $${v}$。较大者体积是多少？`,
          ),
          k ** 3 * v,
          [k * k * v, k * v, 3 * k * v],
          worked(
            [
              step(
                "Cube the length factor",
                "把长度比例立方",
                `Volume is length times length times length, so it scales by $${k}^3 = ${k ** 3}$.`,
                `体积是三个长度相乘，所以按 $${k}^3 = ${k ** 3}$ 缩放。`,
              ),
              step(
                "Scale the volume",
                "缩放体积",
                `$${k ** 3} \\times ${v} = ${k ** 3 * v}$.`,
                `$${k ** 3} \\times ${v} = ${k ** 3 * v}$。`,
              ),
            ],
            t(
              `A unit cube scaled by $${k}$ has edges $${k}$ and volume $${k}^3 = ${k ** 3}$, and $\\frac{${k ** 3 * v}}{${v}} = ${k ** 3}$.`,
              `单位正方体按 $${k}$ 缩放后棱长为 $${k}$，体积 $${k}^3 = ${k ** 3}$，而 $\\frac{${k ** 3 * v}}{${v}} = ${k ** 3}$。`,
            ),
            [
              t(
                `This scales by $${k}^2$, the factor for areas. Volume scales by the cube.`,
                `这是按面积的比例 $${k}^2$ 缩放。体积按立方缩放。`,
              ),
              t(`This scales by $${k}$, the factor for lengths.`, `这是按长度的比例 $${k}$ 缩放。`),
              t(`This multiplies by $3 \\times ${k}$ instead of $${k}^3$.`, `这是乘以 $3 \\times ${k}$，而不是 $${k}^3$。`),
            ],
          ),
        );
      return spr(
        t(
          `Two similar solids have volumes $${v}$ and $${k ** 3 * v}$. The smaller has surface area $${v + 2}$. What is the surface area of the larger?`,
          `两个相似立体的体积为 $${v}$ 和 $${k ** 3 * v}$。较小者表面积为 $${v + 2}$。较大者表面积是多少？`,
        ),
        k * k * (v + 2),
        [k ** 3 * (v + 2), k * (v + 2), v + 2 + k],
        worked(
          [
            step(
              "Find the volume ratio",
              "求体积比",
              `$\\frac{${k ** 3 * v}}{${v}} = ${k ** 3}$.`,
              `$\\frac{${k ** 3 * v}}{${v}} = ${k ** 3}$。`,
            ),
            step(
              "Take the cube root",
              "开立方",
              `The length factor is $\\sqrt[3]{${k ** 3}} = ${k}$.`,
              `长度比例是 $\\sqrt[3]{${k ** 3}} = ${k}$。`,
            ),
            step(
              "Square it for area",
              "平方得面积比",
              `Surface area scales by $${k}^2 = ${k * k}$: $${k * k} \\times ${v + 2} = ${k * k * (v + 2)}$.`,
              `表面积按 $${k}^2 = ${k * k}$ 缩放：$${k * k} \\times ${v + 2} = ${k * k * (v + 2)}$。`,
            ),
          ],
          t(
            `$${k}^3 = ${k ** 3}$ matches the volume ratio, and $${k}^2 = ${k * k}$ is the area ratio.`,
            `$${k}^3 = ${k ** 3}$ 与体积比相符，$${k}^2 = ${k * k}$ 是面积比。`,
          ),
          [
            t(
              `This scales the surface area by the volume ratio $${k ** 3}$. Areas scale by $${k}^2$.`,
              `这是按体积比 $${k ** 3}$ 缩放表面积。面积按 $${k}^2$ 缩放。`,
            ),
            t(`This scales by the length factor $${k}$. Areas scale by its square.`, `这是按长度比例 $${k}$ 缩放。面积按它的平方缩放。`),
            t(`This adds the length factor instead of multiplying by its square.`, `这是加上长度比例，而不是乘以它的平方。`),
          ],
        ),
      );
    },
  ),
  spec("Trigonometric Ratios in Right Triangles", "直角三角形中的三角比", ["the-trigonometric-ratios"], (rng, hard) => {
    const [p, q, c] = rng.pick(triples);
    const s = rng.int(1, 6);
    const fig = trigFig(`${p * s}`, `${q * s}`, `${c * s}`);
    const fr = (a: number, b: number) => `\\frac{${a}}{${b}}`;
    const red = (a: number, b: number) => (s === 1 ? fr(a, b) : `${fr(a * s, b * s)} = ${fr(a, b)}`);
    const pyth = t(
      `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2} + ${(q * s) ** 2} = ${(c * s) ** 2} = ${c * s}^2$, so $AB$ is the hypotenuse and the sides are labeled correctly.`,
      `$${p * s}^2 + ${q * s}^2 = ${(p * s) ** 2} + ${(q * s) ** 2} = ${(c * s) ** 2} = ${c * s}^2$，所以 $AB$ 是斜边，各边对应无误。`,
    );
    if (!hard)
      return mc(
        rng,
        t(`In right triangle $ABC$ shown, what is the value of $\\sin A$?`, `在图示直角三角形 $ABC$ 中，$\\sin A$ 的值是多少？`),
        fr(p, c),
        [fr(q, c), fr(p, q), fr(q, p), fr(c, p)],
        worked(
          [
            step(
              "Name the sides from the angle",
              "从这个角看各边",
              `From $A$, the opposite side is $BC = ${p * s}$ and the hypotenuse is $AB = ${c * s}$.`,
              `从 $A$ 看，对边是 $BC = ${p * s}$，斜边是 $AB = ${c * s}$。`,
            ),
            step("Write opposite over hypotenuse", "写出对边比斜边", `$\\sin A = ${red(p, c)}$.`, `$\\sin A = ${red(p, c)}$。`),
          ],
          pyth,
          [
            t(`This is $\\cos A$, adjacent over hypotenuse.`, `这是 $\\cos A$，邻边比斜边。`),
            t(`This is $\\tan A$, opposite over adjacent.`, `这是 $\\tan A$，对边比邻边。`),
            t(`This is adjacent over opposite, the tangent of angle $B$.`, `这是邻边比对边，即 $\\angle B$ 的正切。`),
            t(
              `This is upside down: hypotenuse over opposite. A sine is never more than $1$.`,
              `这是颠倒的：斜边比对边。正弦不会大于 $1$。`,
            ),
          ],
        ),
        fig,
      );
    return mc(
      rng,
      t(`In right triangle $ABC$ shown, what is the value of $\\tan B$?`, `在图示直角三角形 $ABC$ 中，$\\tan B$ 的值是多少？`),
      fr(q, p),
      [fr(p, q), fr(q, c), fr(p, c), fr(c, q)],
      worked(
        [
          step(
            "Name the sides from the angle",
            "从这个角看各边",
            `From $B$, the opposite side is $AC = ${q * s}$ and the adjacent leg is $BC = ${p * s}$.`,
            `从 $B$ 看，对边是 $AC = ${q * s}$，邻边是 $BC = ${p * s}$。`,
          ),
          step("Write opposite over adjacent", "写出对边比邻边", `$\\tan B = ${red(q, p)}$.`, `$\\tan B = ${red(q, p)}$。`),
        ],
        pyth,
        [
          t(`This is $\\tan A$. From $B$, the opposite side is $AC$, not $BC$.`, `这是 $\\tan A$。从 $B$ 看，对边是 $AC$，不是 $BC$。`),
          t(`This is $\\sin B$, opposite over hypotenuse.`, `这是 $\\sin B$，对边比斜边。`),
          t(`This is $\\cos B$, adjacent over hypotenuse.`, `这是 $\\cos B$，邻边比斜边。`),
          t(`This is hypotenuse over opposite, which is not the tangent.`, `这是斜边比对边，不是正切。`),
        ],
      ),
      fig,
    );
  }),
  spec(
    "Calculating Lengths and Areas Using Trigonometry",
    "用三角函数计算长度和面积",
    ["calculating-side-lengths-of-right-triangles-using-trigonometry"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const s = rng.int(1, 6);
      if (!hard)
        return mc(
          rng,
          t(
            `In a right triangle, the hypotenuse has length $${c * s}$ and $\\sin A = \\frac{${p}}{${c}}$. What is the length of the side opposite angle $A$?`,
            `直角三角形的斜边长 $${c * s}$，$\\sin A = \\frac{${p}}{${c}}$。$\\angle A$ 的对边长是多少？`,
          ),
          p * s,
          [q * s, (c - p) * s, p * s + 1],
          worked(
            [
              step(
                "Write the sine",
                "写出正弦",
                `$\\sin A = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, so the opposite side is the hypotenuse times $\\sin A$.`,
                `$\\sin A = \\frac{\\text{对边}}{\\text{斜边}}$，所以对边等于斜边乘 $\\sin A$。`,
              ),
              step(
                "Multiply",
                "相乘",
                `$${c * s} \\times \\frac{${p}}{${c}} = ${p * s}$.`,
                `$${c * s} \\times \\frac{${p}}{${c}} = ${p * s}$。`,
              ),
            ],
            t(
              `$\\frac{${p * s}}{${c * s}}$ reduces to $\\frac{${p}}{${c}}$, the given sine.`,
              `$\\frac{${p * s}}{${c * s}}$ 约分得 $\\frac{${p}}{${c}}$，正是给出的正弦。`,
            ),
            [
              t(
                `This is the other leg, adjacent to $A$; it goes with $\\cos A$.`,
                `这是另一条直角边，即 $A$ 的邻边，它与 $\\cos A$ 相关。`,
              ),
              t(
                `This subtracts in the ratio. The opposite side is the fraction $\\frac{${p}}{${c}}$ of the hypotenuse.`,
                `这是在比值中做了减法。对边是斜边的 $\\frac{${p}}{${c}}$。`,
              ),
              t(
                `This is one more than the opposite side: $\\frac{${p * s + 1}}{${c * s}}$ does not reduce to $\\frac{${p}}{${c}}$.`,
                `这比对边多 $1$：$\\frac{${p * s + 1}}{${c * s}}$ 约分后不是 $\\frac{${p}}{${c}}$。`,
              ),
            ],
          ),
        );
      return spr(
        t(
          `In a right triangle, the leg adjacent to angle $A$ has length $${q * s}$ and $\\tan A = \\frac{${p}}{${q}}$. What is the area of the triangle?`,
          `直角三角形中，$\\angle A$ 的邻边长 $${q * s}$，$\\tan A = \\frac{${p}}{${q}}$。三角形的面积是多少？`,
        ),
        (p * q * s * s) / 2,
        [p * q * s * s, (p + q) * s, c * q * s * s],
        worked(
          [
            step(
              "Find the opposite leg",
              "求对边",
              `$\\tan A = \\frac{\\text{opposite}}{\\text{adjacent}}$, so the opposite leg is $${q * s} \\times \\frac{${p}}{${q}} = ${p * s}$.`,
              `$\\tan A = \\frac{\\text{对边}}{\\text{邻边}}$，所以对边是 $${q * s} \\times \\frac{${p}}{${q}} = ${p * s}$。`,
            ),
            step(
              "Use the legs as base and height",
              "以两条直角边为底和高",
              `$\\frac{1}{2} \\times ${p * s} \\times ${q * s} = ${(p * q * s * s) / 2}$.`,
              `$\\frac{1}{2} \\times ${p * s} \\times ${q * s} = ${(p * q * s * s) / 2}$。`,
            ),
          ],
          t(
            `$\\frac{${p * s}}{${q * s}}$ reduces to $\\frac{${p}}{${q}}$, the given tangent.`,
            `$\\frac{${p * s}}{${q * s}}$ 约分得 $\\frac{${p}}{${q}}$，正是给出的正切。`,
          ),
          [
            t(`This forgets the $\\frac{1}{2}$ in the area of a triangle.`, `这里漏掉了三角形面积公式中的 $\\frac{1}{2}$。`),
            t(`This adds the two legs instead of multiplying them.`, `这是把两条直角边相加，而不是相乘。`),
            t(
              `This multiplies the hypotenuse $${c * s}$ by a leg. The hypotenuse is not a height to that leg; use the two legs.`,
              `这是用斜边 $${c * s}$ 乘一条直角边。斜边不是那条边上的高；应该用两条直角边。`,
            ),
          ],
        ),
      );
    },
  ),
  spec(
    "Calculating Trigonometric Ratios Using the Pythagorean Theorem",
    "用勾股定理计算三角比",
    ["calculating-trigonometric-ratios-from-descriptions"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const s = rng.int(2, 7);
      if (!hard)
        return mc(
          rng,
          t(
            `In right triangle $ABC$ with right angle at $C$, $AC = ${q * s}$ and $BC = ${p * s}$. What is $\\cos A$?`,
            `在直角三角形 $ABC$ 中，$C$ 是直角，$AC = ${q * s}$，$BC = ${p * s}$。$\\cos A$ 是多少？`,
          ),
          `\\frac{${q}}{${c}}`,
          [`\\frac{${p}}{${c}}`, `\\frac{${p}}{${q}}`, `\\frac{${c}}{${q}}`, `\\frac{${q}}{${p}}`],
          worked(
            [
              step(
                "Find the hypotenuse",
                "求斜边",
                `$AB = \\sqrt{${q * s}^2 + ${p * s}^2} = \\sqrt{${(q * s) ** 2 + (p * s) ** 2}} = ${c * s}$.`,
                `$AB = \\sqrt{${q * s}^2 + ${p * s}^2} = \\sqrt{${(q * s) ** 2 + (p * s) ** 2}} = ${c * s}$。`,
              ),
              step(
                "Write adjacent over hypotenuse",
                "写出邻边比斜边",
                `The side adjacent to $A$ is $AC = ${q * s}$: $\\cos A = \\frac{${q * s}}{${c * s}} = \\frac{${q}}{${c}}$.`,
                `$A$ 的邻边是 $AC = ${q * s}$：$\\cos A = \\frac{${q * s}}{${c * s}} = \\frac{${q}}{${c}}$。`,
              ),
            ],
            t(
              `$(\\frac{${q}}{${c}})^2 + (\\frac{${p}}{${c}})^2 = \\frac{${q * q} + ${p * p}}{${c * c}} = 1$, as $\\cos^2 A + \\sin^2 A$ must be.`,
              `$(\\frac{${q}}{${c}})^2 + (\\frac{${p}}{${c}})^2 = \\frac{${q * q} + ${p * p}}{${c * c}} = 1$，符合 $\\cos^2 A + \\sin^2 A = 1$。`,
            ),
            [
              t(`This is $\\sin A$: $BC$ is opposite $A$, not adjacent.`, `这是 $\\sin A$：$BC$ 是 $A$ 的对边，不是邻边。`),
              t(`This is $\\tan A$, opposite over adjacent.`, `这是 $\\tan A$，对边比邻边。`),
              t(
                `This is upside down: hypotenuse over adjacent. A cosine is never more than $1$.`,
                `这是颠倒的：斜边比邻边。余弦不会大于 $1$。`,
              ),
              t(`This is adjacent over opposite, the tangent of angle $B$.`, `这是邻边比对边，即 $\\angle B$ 的正切。`),
            ],
          ),
        );
      return spr(
        t(
          `In a right triangle, $\\sin A = \\frac{${p * s}}{${c * s}}$ for an acute angle $A$. What is the value of $\\cos A$?`,
          `在直角三角形中，锐角 $A$ 满足 $\\sin A = \\frac{${p * s}}{${c * s}}$。$\\cos A$ 的值是多少？`,
        ),
        Q.of(q, c),
        [Q.of(p, c), Q.of(p, q), Q.of(q, p)],
        worked(
          [
            step(
              "Reduce the sine",
              "约分正弦",
              `$\\frac{${p * s}}{${c * s}} = \\frac{${p}}{${c}}$, so take a triangle with opposite side $${p}$ and hypotenuse $${c}$.`,
              `$\\frac{${p * s}}{${c * s}} = \\frac{${p}}{${c}}$，所以取对边 $${p}$、斜边 $${c}$ 的三角形。`,
            ),
            step(
              "Find the adjacent side",
              "求邻边",
              `$\\sqrt{${c}^2 - ${p}^2} = \\sqrt{${c * c - p * p}} = ${q}$.`,
              `$\\sqrt{${c}^2 - ${p}^2} = \\sqrt{${c * c - p * p}} = ${q}$。`,
            ),
            step("Write adjacent over hypotenuse", "写出邻边比斜边", `$\\cos A = \\frac{${q}}{${c}}$.`, `$\\cos A = \\frac{${q}}{${c}}$。`),
          ],
          t(
            `$(\\frac{${p}}{${c}})^2 + (\\frac{${q}}{${c}})^2 = \\frac{${p * p} + ${q * q}}{${c * c}} = 1$.`,
            `$(\\frac{${p}}{${c}})^2 + (\\frac{${q}}{${c}})^2 = \\frac{${p * p} + ${q * q}}{${c * c}} = 1$。`,
          ),
          [
            t(`This is the sine itself, reduced. The cosine uses the adjacent side.`, `这是约分后的正弦本身。余弦要用邻边。`),
            t(`This is $\\tan A$, opposite over adjacent.`, `这是 $\\tan A$，对边比邻边。`),
            t(`This is adjacent over opposite, not adjacent over hypotenuse.`, `这是邻边比对边，不是邻边比斜边。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Cofunction Relationships and Identities",
    "余函数关系和恒等式",
    ["trigonometric-functions-of-complementary-angles"],
    (rng, hard) => {
      const a0 = rng.int(10, 80);
      // At 45 degrees the sine and cosine coincide, so two options would be correct.
      const a = a0 === 45 ? 40 : a0;
      const x = rng.int(3, 29);
      if (!hard)
        return mc(
          rng,
          t(`If $\\sin ${a}^\\circ = k$, which expression also equals $k$?`, `若 $\\sin ${a}^\\circ = k$，哪个式子也等于 $k$？`),
          `\\cos ${90 - a}^\\circ`,
          [`\\cos ${a}^\\circ`, `\\sin ${90 - a}^\\circ`, `\\tan ${a}^\\circ`, `\\cos ${180 - a}^\\circ`],
          worked(
            [
              step("Find the complement", "求余角", `$90 - ${a} = ${90 - a}$.`, `$90 - ${a} = ${90 - a}$。`),
              step(
                "Swap sine for cosine",
                "正弦换成余弦",
                `The sine of an angle is the cosine of its complement, so $\\sin ${a}^\\circ = \\cos ${90 - a}^\\circ$.`,
                `一个角的正弦等于它的余角的余弦，所以 $\\sin ${a}^\\circ = \\cos ${90 - a}^\\circ$。`,
              ),
            ],
            t(
              `In a right triangle with acute angles $${a}^\\circ$ and $${90 - a}^\\circ$, the side opposite the $${a}^\\circ$ angle is adjacent to the $${90 - a}^\\circ$ angle, so both ratios are that side over the hypotenuse.`,
              `在锐角为 $${a}^\\circ$ 和 $${90 - a}^\\circ$ 的直角三角形中，$${a}^\\circ$ 角的对边正是 $${90 - a}^\\circ$ 角的邻边，所以两个比值都是这条边比斜边。`,
            ),
            [
              t(
                `This changes the function but keeps the angle. $\\cos ${a}^\\circ$ equals $\\sin ${90 - a}^\\circ$, not $\\sin ${a}^\\circ$.`,
                `这是换了函数却没换角。$\\cos ${a}^\\circ$ 等于 $\\sin ${90 - a}^\\circ$，不等于 $\\sin ${a}^\\circ$。`,
              ),
              t(
                `This changes the angle but keeps the function; it equals $\\cos ${a}^\\circ$. Both must change together.`,
                `这是换了角却没换函数；它等于 $\\cos ${a}^\\circ$。两者必须同时换。`,
              ),
              t(
                `$\\tan ${a}^\\circ$ is $\\frac{\\sin ${a}^\\circ}{\\cos ${a}^\\circ}$, which is not $\\sin ${a}^\\circ$.`,
                `$\\tan ${a}^\\circ = \\frac{\\sin ${a}^\\circ}{\\cos ${a}^\\circ}$，不等于 $\\sin ${a}^\\circ$。`,
              ),
              t(
                `$${180 - a}^\\circ$ is the supplement, not the complement, and $\\cos ${180 - a}^\\circ$ is negative.`,
                `$${180 - a}^\\circ$ 是补角，不是余角，而且 $\\cos ${180 - a}^\\circ$ 是负数。`,
              ),
            ],
          ),
        );
      const c = 90 - 3 * x;
      const X = x;
      return spr(
        t(
          `If $\\sin(2x + ${c})^\\circ = \\cos(x)^\\circ$ and the angles are acute, what is the value of $x$?`,
          `若 $\\sin(2x + ${c})^\\circ = \\cos(x)^\\circ$，且这些角都是锐角，则 $x$ 的值是多少？`,
        ),
        X,
        [c, 90 - X, 90 - c],
        worked(
          [
            step(
              "Use the cofunction rule",
              "用余函数关系",
              `For acute angles, a sine equals a cosine exactly when the two angles are complementary: $(2x + ${c}) + x = 90$.`,
              `对锐角来说，正弦等于余弦恰好当两个角互余：$(2x + ${c}) + x = 90$。`,
            ),
            step(
              "Solve",
              "解方程",
              `$3x + ${c} = 90$, so $3x = ${90 - c}$ and $x = ${X}$.`,
              `$3x + ${c} = 90$，所以 $3x = ${90 - c}$，$x = ${X}$。`,
            ),
          ],
          t(
            `The angles are $2 \\times ${X} + ${c} = ${2 * X + c}$ and $${X}$, which add to $90$.`,
            `两个角是 $2 \\times ${X} + ${c} = ${2 * X + c}$ 和 $${X}$，和为 $90$。`,
          ),
          [
            t(`This is the constant in the first angle, not $x$.`, `这是第一个角中的常数，不是 $x$。`),
            t(
              `This is the measure of the angle $2x + ${c}$, which is the complement of $x$.`,
              `这是角 $2x + ${c}$ 的度数，它是 $x$ 的余角。`,
            ),
            t(`This is $3x$. Divide by $3$ to get $x$.`, `这是 $3x$。还要除以 $3$ 才得 $x$。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Relations Between Trigonometric Ratios in Similar Right Triangles",
    "相似直角三角形中三角比的关系",
    ["trigonometric-ratios-in-similar-right-triangles"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(2, 7);
      if (!hard)
        return mc(
          rng,
          t(
            `Right triangles $ABC$ and $DEF$ are similar, with $A$ corresponding to $D$, and $\\sin A = \\frac{${p}}{${c}}$. The sides of $DEF$ are $${k}$ times as long. What is $\\sin D$?`,
            `直角三角形 $ABC$ 与 $DEF$ 相似，$A$ 对应 $D$，$\\sin A = \\frac{${p}}{${c}}$。$DEF$ 的边长是原来的 $${k}$ 倍。$\\sin D$ 是多少？`,
          ),
          `\\frac{${p}}{${c}}`,
          [`\\frac{${k * p}}{${c}}`, `\\frac{${p}}{${k * c}}`, `\\frac{${q}}{${c}}`, `\\frac{${p}}{${q}}`],
          worked(
            [
              step(
                "Scale both sides of the ratio",
                "比值的两边都缩放",
                `In $DEF$ the side opposite $D$ and the hypotenuse are both $${k}$ times as long as in $ABC$.`,
                `在 $DEF$ 中，$D$ 的对边和斜边都是 $ABC$ 中的 $${k}$ 倍。`,
              ),
              step(
                "Simplify",
                "化简",
                `$\\sin D = \\frac{${k} \\times ${p}}{${k} \\times ${c}} = \\frac{${p}}{${c}}$.`,
                `$\\sin D = \\frac{${k} \\times ${p}}{${k} \\times ${c}} = \\frac{${p}}{${c}}$。`,
              ),
            ],
            t(
              `Angle $D$ equals angle $A$, and a sine depends only on the angle, so $\\sin D = \\sin A$.`,
              `$\\angle D = \\angle A$，正弦只取决于角，所以 $\\sin D = \\sin A$。`,
            ),
            [
              t(`This scales only the opposite side. The hypotenuse grows by $${k}$ too.`, `这只缩放了对边。斜边也扩大了 $${k}$ 倍。`),
              t(`This scales only the hypotenuse. The opposite side grows by $${k}$ too.`, `这只缩放了斜边。对边也扩大了 $${k}$ 倍。`),
              t(`This is $\\cos A$, adjacent over hypotenuse.`, `这是 $\\cos A$，邻边比斜边。`),
              t(`This is $\\tan A$, opposite over adjacent.`, `这是 $\\tan A$，对边比邻边。`),
            ],
          ),
        );
      return spr(
        t(
          `Right triangles $ABC$ and $DEF$ are similar, with $A$ corresponding to $D$ and right angles at $C$ and $F$. If $\\tan A = \\frac{${p}}{${q}}$ and $EF = ${k * p}$, what is $DF$?`,
          `直角三角形 $ABC$ 与 $DEF$ 相似，$A$ 对应 $D$，直角在 $C$ 和 $F$。若 $\\tan A = \\frac{${p}}{${q}}$，$EF = ${k * p}$，则 $DF$ 是多少？`,
        ),
        k * q,
        [k * p, k * c, q],
        worked(
          [
            step(
              "Carry the ratio over",
              "比值不变",
              `Angle $D$ equals angle $A$, so $\\tan D = \\frac{${p}}{${q}}$.`,
              `$\\angle D = \\angle A$，所以 $\\tan D = \\frac{${p}}{${q}}$。`,
            ),
            step(
              "Name the sides",
              "确定各边",
              `From $D$, $EF$ is opposite and $DF$ is adjacent: $\\frac{${k * p}}{DF} = \\frac{${p}}{${q}}$.`,
              `从 $D$ 看，$EF$ 是对边，$DF$ 是邻边：$\\frac{${k * p}}{DF} = \\frac{${p}}{${q}}$。`,
            ),
            step(
              "Solve",
              "解方程",
              `$DF = ${k * p} \\times \\frac{${q}}{${p}} = ${k * q}$.`,
              `$DF = ${k * p} \\times \\frac{${q}}{${p}} = ${k * q}$。`,
            ),
          ],
          t(`$\\frac{${k * p}}{${k * q}}$ reduces to $\\frac{${p}}{${q}}$.`, `$\\frac{${k * p}}{${k * q}}$ 约分得 $\\frac{${p}}{${q}}$。`),
          [
            t(`This is $EF$, the side opposite $D$, not the adjacent side $DF$.`, `这是 $D$ 的对边 $EF$，不是邻边 $DF$。`),
            t(`This is the hypotenuse $DE$.`, `这是斜边 $DE$。`),
            t(`This is the side of $ABC$. $DEF$ is $${k}$ times as large.`, `这是 $ABC$ 的边。$DEF$ 是它的 $${k}$ 倍。`),
          ],
        ),
        twoTrianglesFigure(
          rightPts(q, p),
          { v: ["B", "C", "A"], right: 1 },
          { v: ["E", "F", "D"], s: [`${k * p}`, "?", null], right: 1 },
          1.4,
        ),
      );
    },
  ),
  spec(
    "Problem-Solving Using Trigonometric Ratios in Similar Right Triangles",
    "用相似直角三角形的三角比解题",
    ["trigonometric-ratios-in-similar-right-triangles"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(2, 7);
      if (!hard)
        return spr(
          t(
            `A pole casts a shadow $${q * k}$ feet long, and the sun's rays make an angle $A$ with the ground, where $\\tan A = \\frac{${p}}{${q}}$. How tall is the pole, in feet?`,
            `一根杆子的影子长 $${q * k}$ 英尺，阳光与地面成 $A$ 角，$\\tan A = \\frac{${p}}{${q}}$。杆子多高（英尺）？`,
          ),
          p * k,
          [q * k, c * k, p + k],
          worked(
            [
              step(
                "Name the sides",
                "确定各边",
                `The pole and its shadow are the legs of a right triangle. From $A$, the pole is opposite and the shadow is adjacent.`,
                `杆子和影子是直角三角形的两条直角边。从 $A$ 看，杆子是对边，影子是邻边。`,
              ),
              step(
                "Multiply by the tangent",
                "乘以正切",
                `$\\text{height} = ${q * k} \\times \\frac{${p}}{${q}} = ${p * k}$.`,
                `$\\text{高} = ${q * k} \\times \\frac{${p}}{${q}} = ${p * k}$。`,
              ),
            ],
            t(
              `$\\frac{${p * k}}{${q * k}}$ reduces to $\\frac{${p}}{${q}}$, the given tangent.`,
              `$\\frac{${p * k}}{${q * k}}$ 约分得 $\\frac{${p}}{${q}}$，正是给出的正切。`,
            ),
            [
              t(`This is the length of the shadow, not the height.`, `这是影子的长度，不是高。`),
              t(
                `This is the hypotenuse, the length of the ray from the top of the pole to the tip of the shadow.`,
                `这是斜边，即从杆顶到影子末端的光线长度。`,
              ),
              t(
                `This adds $${k}$ to $${p}$. The shadow is $${k}$ times $${q}$, so the height is $${k}$ times $${p}$.`,
                `这是把 $${k}$ 加到 $${p}$ 上。影子是 $${q}$ 的 $${k}$ 倍，所以高是 $${p}$ 的 $${k}$ 倍。`,
              ),
            ],
          ),
          polyFigure(rightPts(q, p), { a: [null, null, "A"], s: ["?", `${q * k}`, null], right: 1 }),
        );
      return spr(
        t(
          `In triangles $ABC$ and $DEF$, angles $C$ and $F$ are right angles and angle $A$ equals angle $D$. If $\\cos A = \\frac{${q}}{${c}}$ and $DE = ${k * c}$, what is $EF$?`,
          `在三角形 $ABC$ 和 $DEF$ 中，$\\angle C$、$\\angle F$ 是直角，$\\angle A = \\angle D$。若 $\\cos A = \\frac{${q}}{${c}}$，$DE = ${k * c}$，则 $EF$ 是多少？`,
        ),
        k * p,
        [k * q, k * c, p],
        worked(
          [
            step(
              "Use the cosine",
              "用余弦",
              `$\\cos D = \\cos A = \\frac{${q}}{${c}}$, and $DE$ is the hypotenuse, so $DF = ${k * c} \\times \\frac{${q}}{${c}} = ${k * q}$.`,
              `$\\cos D = \\cos A = \\frac{${q}}{${c}}$，$DE$ 是斜边，所以 $DF = ${k * c} \\times \\frac{${q}}{${c}} = ${k * q}$。`,
            ),
            step(
              "Use the Pythagorean theorem",
              "用勾股定理",
              `$EF = \\sqrt{${k * c}^2 - ${k * q}^2} = \\sqrt{${(k * c) ** 2 - (k * q) ** 2}} = ${k * p}$.`,
              `$EF = \\sqrt{${k * c}^2 - ${k * q}^2} = \\sqrt{${(k * c) ** 2 - (k * q) ** 2}} = ${k * p}$。`,
            ),
          ],
          t(
            `$${k * p}^2 + ${k * q}^2 = ${(k * p) ** 2 + (k * q) ** 2} = ${k * c}^2$.`,
            `$${k * p}^2 + ${k * q}^2 = ${(k * p) ** 2 + (k * q) ** 2} = ${k * c}^2$。`,
          ),
          [
            t(`This is $DF$, the leg adjacent to $D$. $EF$ is the other leg.`, `这是 $D$ 的邻边 $DF$。$EF$ 是另一条直角边。`),
            t(`This is the hypotenuse $DE$.`, `这是斜边 $DE$。`),
            t(
              `This is the side of a triangle with hypotenuse $${c}$. $DEF$ is $${k}$ times as large.`,
              `这是斜边为 $${c}$ 的三角形的边。$DEF$ 是它的 $${k}$ 倍。`,
            ),
          ],
        ),
        polyFigure(rightPts(q, p), { v: ["E", "F", "D"], s: ["?", null, `${k * c}`], right: 1 }),
      );
    },
  ),
  spec(
    "Trigonometric Ratios of Large Special Angles",
    "大特殊角的三角比",
    ["extending-the-trigonometric-ratios-to-large-angles"],
    (rng, hard) => {
      const items = [
        [120, "\\frac{\\sqrt{3}}{2}", "-\\frac{1}{2}"],
        [135, "\\frac{\\sqrt{2}}{2}", "-\\frac{\\sqrt{2}}{2}"],
        [150, "\\frac{1}{2}", "-\\frac{\\sqrt{3}}{2}"],
        [210, "-\\frac{1}{2}", "-\\frac{\\sqrt{3}}{2}"],
        [225, "-\\frac{\\sqrt{2}}{2}", "-\\frac{\\sqrt{2}}{2}"],
        [240, "-\\frac{\\sqrt{3}}{2}", "-\\frac{1}{2}"],
        [300, "-\\frac{\\sqrt{3}}{2}", "\\frac{1}{2}"],
        [315, "-\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{2}}{2}"],
        [330, "-\\frac{1}{2}", "\\frac{\\sqrt{3}}{2}"],
      ] as const;
      const [d, sin, cos] = rng.pick(items);
      const k = rng.int(0, 2);
      const shown = d + 360 * k;
      const rest = [
        "\\frac{1}{2}",
        "-\\frac{1}{2}",
        "\\frac{\\sqrt{2}}{2}",
        "-\\frac{\\sqrt{2}}{2}",
        "\\frac{\\sqrt{3}}{2}",
        "-\\frac{\\sqrt{3}}{2}",
      ];
      const quad = d < 180 ? 2 : d < 270 ? 3 : 4;
      const [qEn, qZh] = [
        ["", ""],
        ["", ""],
        ["second", "第二"],
        ["third", "第三"],
        ["fourth", "第四"],
      ][quad] as [string, string];
      const ref = quad === 2 ? 180 - d : quad === 3 ? d - 180 : 360 - d;
      const refWork = quad === 2 ? `180 - ${d}` : quad === 3 ? `${d} - 180` : `360 - ${d}`;
      const size = (v: string) => v.replace(/^-/, "");
      const square = (v: string) => (size(v).includes("3") ? "\\frac{3}{4}" : size(v).includes("2}}") ? "\\frac{2}{4}" : "\\frac{1}{4}");
      const solve = (fn: "sin" | "cos", value: string, other: string) => {
        const [coord, coordZh] = fn === "sin" ? ["y", "纵"] : ["x", "横"];
        const neg = value.startsWith("-");
        const reduce =
          k === 0
            ? []
            : [
                step(
                  "Remove full turns",
                  "去掉整圈",
                  `$${shown} - ${360 * k} = ${d}$, so $\\${fn} ${shown}^\\circ = \\${fn} ${d}^\\circ$.`,
                  `$${shown} - ${360 * k} = ${d}$，所以 $\\${fn} ${shown}^\\circ = \\${fn} ${d}^\\circ$。`,
                ),
              ];
        const why = (v: string) => {
          if (size(v) === size(value))
            return t(
              `This has the wrong sign. $${d}^\\circ$ is in the ${qEn} quadrant, where the $${coord}$-coordinate is ${neg ? "negative" : "positive"}.`,
              `符号错了。$${d}^\\circ$ 在${qZh}象限，那里的${coordZh}坐标是${neg ? "负" : "正"}的。`,
            );
          if (v === other)
            return t(
              `This is $\\${fn === "sin" ? "cos" : "sin"} ${d}^\\circ$, the $${fn === "sin" ? "x" : "y"}$-coordinate, not the $${coord}$-coordinate.`,
              `这是 $\\${fn === "sin" ? "cos" : "sin"} ${d}^\\circ$，即${fn === "sin" ? "横" : "纵"}坐标，不是${coordZh}坐标。`,
            );
          if (v.startsWith("-") === neg)
            return t(
              `The sign is right but the size is not. The reference angle is $${ref}^\\circ$, and $\\${fn} ${ref}^\\circ = ${size(value)}$.`,
              `符号对了，大小不对。参考角是 $${ref}^\\circ$，而 $\\${fn} ${ref}^\\circ = ${size(value)}$。`,
            );
          return t(
            `Both the sign and the size are wrong. The reference angle $${ref}^\\circ$ gives size $${size(value)}$, and the $${coord}$-coordinate is ${neg ? "negative" : "positive"} in the ${qEn} quadrant.`,
            `符号和大小都不对。参考角 $${ref}^\\circ$ 给出大小 $${size(value)}$，而${qZh}象限的${coordZh}坐标是${neg ? "负" : "正"}的。`,
          );
        };
        const wrong = rest.filter((v) => v !== value);
        return {
          wrong,
          solution: worked(
            [
              ...reduce,
              step(
                "Find the reference angle",
                "求参考角",
                `$${d}^\\circ$ is in the ${qEn} quadrant, and its reference angle is $${refWork} = ${ref}$ degrees.`,
                `$${d}^\\circ$ 在${qZh}象限，参考角是 $${refWork} = ${ref}$ 度。`,
              ),
              step("Find the size", "求大小", `$\\${fn} ${ref}^\\circ = ${size(value)}$.`, `$\\${fn} ${ref}^\\circ = ${size(value)}$。`),
              step(
                "Choose the sign",
                "确定符号",
                `The ${fn === "sin" ? "sine" : "cosine"} is the $${coord}$-coordinate on the unit circle, which is ${neg ? "negative" : "positive"} in the ${qEn} quadrant, so the value is $${value}$.`,
                `${fn === "sin" ? "正弦" : "余弦"}是单位圆上的${coordZh}坐标，在${qZh}象限为${neg ? "负" : "正"}，所以值为 $${value}$。`,
              ),
            ],
            t(
              `$\\sin^2 ${d}^\\circ + \\cos^2 ${d}^\\circ = ${square(sin)} + ${square(cos)} = 1$, as it must be.`,
              `$\\sin^2 ${d}^\\circ + \\cos^2 ${d}^\\circ = ${square(sin)} + ${square(cos)} = 1$，符合要求。`,
            ),
            wrong.map(why),
          ),
        };
      };
      if (!hard) {
        const { wrong, solution } = solve("sin", sin, cos);
        return mc(rng, t(`What is the value of $\\sin ${shown}^\\circ$?`, `$\\sin ${shown}^\\circ$ 的值是多少？`), sin, wrong, solution);
      }
      const { wrong, solution } = solve("cos", cos, sin);
      return mc(rng, t(`What is the value of $\\cos ${shown}^\\circ$?`, `$\\cos ${shown}^\\circ$ 的值是多少？`), cos, wrong, solution);
    },
  ),
];

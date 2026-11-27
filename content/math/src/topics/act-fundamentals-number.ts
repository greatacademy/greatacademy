import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Coefficient, paren, poly, Q } from "@ga/subject-math";

import { expressionProblem, numberProblem, pointLatex, pointProblem, say, steps, vectorLatex, why, withMistakes } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// ACT Math Fundamentals, number and quantity: net displacement from compass legs, parity deduced from an expression
// known to be even or odd, expressions mixing complex operations, and reasoning from complex products and nonreal zeros.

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

/** pairWhy pairs a wrong point or vector with what to say about it. */
type PairWhy = readonly [values: readonly Coefficient[], en: string, zh: string];

/** pairsExplained builds a point problem whose wrong pairs each say what went wrong, the first reason of each pair kept. */
function pairsExplained(p: Parameters<typeof pointProblem>[0], pairs: readonly PairWhy[]): Problem {
  const write = p.vector ? vectorLatex : pointLatex;
  const seen = new Set<string>();
  const kept = pairs.filter(([v]) => !seen.has(write(v)) && seen.add(write(v)));
  return withMistakes(
    pointProblem({ ...p, wrong: kept.map(([v]) => v) }),
    kept.map(([v, en, zh]) => say(write(v), en, zh)),
  );
}

// ---------------------------------------------------------------------------
// Direction and displacement

/** Leg is one straight stretch of a trip along a compass direction. */
interface Leg {
  readonly dir: "east" | "west" | "north" | "south";
  readonly km: number;
}

const dirZh = { east: "东", west: "西", north: "北", south: "南" } as const;

/** legs splits a net change into two opposite legs of positive length. */
function legs(rng: Rng, net: number, plus: Leg["dir"], minus: Leg["dir"]): Leg[] {
  const back = rng.int(1, 6);
  const forward = back + net;
  return forward > 0
    ? [
        { dir: plus, km: forward },
        { dir: minus, km: back },
      ]
    : [
        { dir: plus, km: back },
        { dir: minus, km: back - net },
      ];
}

const triples: readonly [number, number][] = [
  [3, 4],
  [4, 3],
  [6, 8],
  [8, 6],
  [5, 12],
  [12, 5],
  [9, 12],
];

/** reasoningFromDirectionAndDisplacement combines legs of a trip, or displacement vectors, into one net displacement. */
export const reasoningFromDirectionAndDisplacement: TopicDef = {
  ...topic(
    "reasoning-from-direction-and-displacement",
    t("Reasoning From Direction and Displacement", "由方向与位移进行推理"),
    t(
      "Combine legs of a trip in compass directions, or displacement vectors, into one net displacement, and find the straight-line distance or the displacement that returns to the start.",
      "把沿罗盘方向的各段行程或各个位移向量合成一个总位移，并求出直线距离或回到起点所需的位移。",
    ),
    ["two-dimensional-vectors-expressed-in-component-form"],
    ["HSN.VM.A.3"],
    [
      kp(
        "straight-line-distance-from-legs",
        t("Straight-line distance from legs of a trip", "由各段行程求直线距离"),
        t(
          "The straight-line distance from the start depends only on the net displacement, not on the path. Add the east legs and subtract the west legs to get the net east–west change, do the same with north and south, and then use the Pythagorean theorem. Walking $7$ km east, $5$ km north, $3$ km west and $2$ km south gives a net $4$ km east and $3$ km north, so the walker ends $\\sqrt{4^{2} + 3^{2}} = 5$ km from the start, although the path was $17$ km long.\n\n> **Watch out.** The net changes are at right angles, so do not just add them: $4 + 3 = 7$ km would be the distance along a path east and then north, while the straight line is $5$ km.",
          "离起点的直线距离只取决于总位移，与路径无关。把向东的各段相加、减去向西的各段，得到东西方向的净变化；南北方向同样处理；再用勾股定理。向东走 $7$ 千米、向北 $5$ 千米、向西 $3$ 千米、再向南 $2$ 千米，净位移是向东 $4$ 千米、向北 $3$ 千米，所以终点离起点 $\\sqrt{4^{2} + 3^{2}} = 5$ 千米，尽管走过的路程是 $17$ 千米。\n\n> **注意。** 两个净变化互相垂直，不能直接相加：$4 + 3 = 7$ 千米是先向东再向北走的路程，而直线距离是 $5$ 千米。",
        ),
        (rng) => {
          const [x, y] = rng.pick(triples);
          const dx = x * rng.sign();
          const dy = y * rng.sign();
          const trip = rng.shuffle([...legs(rng, dx, "east", "west"), ...legs(rng, dy, "north", "south")]);
          const path = trip.reduce((s, l) => s + l.km, 0);
          const en = trip.map((l) => `${l.km} km ${l.dir}`).join(", then ");
          const zh = trip.map((l) => `向${dirZh[l.dir]}走 ${l.km} 千米`).join("，再");
          const sum = (d: Leg["dir"]) => trip.filter((l) => l.dir === d).reduce((s, l) => s + l.km, 0);
          const [e, w, n, s] = [sum("east"), sum("west"), sum("north"), sum("south")];
          const distance = Math.sqrt(dx * dx + dy * dy);
          const across = dx > 0 ? t(`${dx} km east`, `向东 ${dx} 千米`) : t(`${-dx} km west`, `向西 ${-dx} 千米`);
          const up = dy > 0 ? t(`${dy} km north`, `向北 ${dy} 千米`) : t(`${-dy} km south`, `向南 ${-dy} 千米`);
          return numberProblem({
            prompt: t(
              `A hiker walks ${en}. How far is the hiker from the starting point, in a straight line, in kilometers?`,
              `一位徒步者先${zh}。徒步者离起点的直线距离是多少千米？`,
            ),
            answer: distance,
            unit: "km",
            mistakes: [
              why(
                path,
                `This is the length of the path walked, $${path}$ km; the straight-line distance depends only on the net change.`,
                `这是走过的路程 $${path}$ 千米；直线距离只取决于净变化。`,
              ),
              why(
                x + y,
                `This adds the net changes $${x}$ and $${y}$; they are at right angles, so use the Pythagorean theorem.`,
                `这是把净变化 $${x}$ 和 $${y}$ 相加；它们互相垂直，要用勾股定理。`,
              ),
              why(
                Math.abs(x - y),
                `This subtracts the net changes; they are at right angles, so combine them with the Pythagorean theorem.`,
                `这是把两个净变化相减；它们互相垂直，要用勾股定理合成。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the net east–west change.** $${e} - ${w} = ${dx}$, so the net change is ${across.en}.\n\n**Step 2: the net north–south change.** $${n} - ${s} = ${dy}$, so it is ${up.en}.\n\n**Step 3: the straight-line distance.** The two changes are at right angles:${steps(`\\sqrt{${x}^{2} + ${y}^{2}} = \\sqrt{${x * x + y * y}} = ${distance}`)}**Check.** $${distance}^{2} = ${distance * distance} = ${x * x} + ${y * y}$, and $${distance}$ km is less than the $${path}$ km walked.`,
              `**第一步：东西方向的净变化。** $${e} - ${w} = ${dx}$，净变化为${across["zh-CN"]}。\n\n**第二步：南北方向的净变化。** $${n} - ${s} = ${dy}$，净变化为${up["zh-CN"]}。\n\n**第三步：直线距离。** 两个变化互相垂直：${steps(`\\sqrt{${x}^{2} + ${y}^{2}} = \\sqrt{${x * x + y * y}} = ${distance}`)}**检验。** $${distance}^{2} = ${distance * distance} = ${x * x} + ${y * y}$，且 $${distance}$ 千米小于走过的 $${path}$ 千米。`,
            ),
          });
        },
      ),
      kp(
        "combining-displacement-vectors",
        t("Combining displacement vectors", "合成位移向量"),
        t(
          "Displacements add componentwise: moving by $\\langle a, b \\rangle$ and then by $\\langle c, d \\rangle$ is one move by $\\langle a + c, b + d \\rangle$. Starting at $(x, y)$, the object ends at $(x + a + c, y + b + d)$. The displacement that brings it back to the start is the opposite of the total, $\\langle -(a + c), -(b + d) \\rangle$. For moves $\\langle 3, -2 \\rangle$ and $\\langle -5, 6 \\rangle$ the total is $\\langle -2, 4 \\rangle$, and the way back is $\\langle 2, -4 \\rangle$.\n\n> **Watch out.** Change the sign of both components to go back: $\\langle 2, 4 \\rangle$ undoes only the east–west part of $\\langle -2, 4 \\rangle$ and doubles the north–south part.",
          "位移按分量相加：先按 $\\langle a, b \\rangle$ 移动、再按 $\\langle c, d \\rangle$ 移动，相当于一次按 $\\langle a + c, b + d \\rangle$ 移动。从 $(x, y)$ 出发，物体最后到达 $(x + a + c, y + b + d)$。使它回到起点的位移是总位移的相反向量 $\\langle -(a + c), -(b + d) \\rangle$。对位移 $\\langle 3, -2 \\rangle$ 和 $\\langle -5, 6 \\rangle$，总位移是 $\\langle -2, 4 \\rangle$，返回的位移是 $\\langle 2, -4 \\rangle$。\n\n> **注意。** 返回时两个分量都要变号：$\\langle 2, 4 \\rangle$ 只抵消了 $\\langle -2, 4 \\rangle$ 的东西分量，南北分量反而加倍了。",
        ),
        (rng) => {
          const [x, y] = [rng.int(-6, 6), rng.int(-6, 6)];
          const [a, b, c, d] = [rng.nonZero(-8, 8), rng.nonZero(-8, 8), rng.nonZero(-8, 8), rng.nonZero(-8, 8)];
          const [sx, sy] = [a + c, b + d];
          const moves = `$${vectorLatex([a, b])}$`;
          const then = `$${vectorLatex([c, d])}$`;
          const start = `(${x}, ${y})`;
          if (rng.bool()) {
            return pairsExplained(
              {
                prompt: t(
                  `A robot starts at $${start}$ and moves by the displacement ${moves} and then by ${then}. At what point does it stop?`,
                  `一个机器人从 $${start}$ 出发，先按位移 ${moves} 移动，再按 ${then} 移动。它停在哪个点？`,
                ),
                answer: [x + sx, y + sy],
                solution: t(
                  `**Step 1: add the displacements.** $${vectorLatex([a, b])} + ${vectorLatex([c, d])} = ${vectorLatex([sx, sy])}$.\n\n**Step 2: move the start by the total.** The robot stops at $(${x} + ${sx < 0 ? `(${sx})` : sx}, ${y} + ${sy < 0 ? `(${sy})` : sy}) = (${x + sx}, ${y + sy})$.\n\n**Check.** One move at a time: $${start} \\to (${x + a}, ${y + b}) \\to (${x + sx}, ${y + sy})$.`,
                  `**第一步：把位移相加。** $${vectorLatex([a, b])} + ${vectorLatex([c, d])} = ${vectorLatex([sx, sy])}$。\n\n**第二步：把起点按总位移移动。** 机器人停在 $(${x} + ${sx < 0 ? `(${sx})` : sx}, ${y} + ${sy < 0 ? `(${sy})` : sy}) = (${x + sx}, ${y + sy})$。\n\n**检验。** 逐次移动：$${start} \\to (${x + a}, ${y + b}) \\to (${x + sx}, ${y + sy})$。`,
                ),
              },
              [
                [
                  [sx, sy],
                  `This is the total displacement written as a point; the robot starts at $${start}$, so add it to the start.`,
                  `这是把总位移当成了点；机器人从 $${start}$ 出发，要把总位移加到起点上。`,
                ],
                [
                  [x - sx, y - sy],
                  `This subtracts the displacements from the start; moving by a displacement adds its components.`,
                  `这是从起点减去位移；按位移移动要加上它的分量。`,
                ],
                [
                  [x + a - c, y + b - d],
                  `This subtracts the second displacement $${vectorLatex([c, d])}$; both moves are added.`,
                  `这里减去了第二个位移 $${vectorLatex([c, d])}$；两次移动都要相加。`,
                ],
              ],
            );
          }
          return pairsExplained(
            {
              prompt: t(
                `A robot moves by the displacement ${moves} and then by ${then}. What single displacement brings it straight back to where it started?`,
                `一个机器人先按位移 ${moves} 移动，再按 ${then} 移动。哪一个位移能使它直接回到出发点？`,
              ),
              answer: [-sx, -sy],
              vector: true,
              solution: t(
                `**Step 1: the total displacement.** $${vectorLatex([a, b])} + ${vectorLatex([c, d])} = ${vectorLatex([sx, sy])}$.\n\n**Step 2: reverse it.** The way back is its opposite, $${vectorLatex([-sx, -sy])}$.\n\n**Check.** $${vectorLatex([sx, sy])} + ${vectorLatex([-sx, -sy])} = \\langle 0, 0 \\rangle$: the robot is back where it started.`,
                `**第一步：总位移。** $${vectorLatex([a, b])} + ${vectorLatex([c, d])} = ${vectorLatex([sx, sy])}$。\n\n**第二步：取相反向量。** 返回的位移是它的相反向量 $${vectorLatex([-sx, -sy])}$。\n\n**检验。** $${vectorLatex([sx, sy])} + ${vectorLatex([-sx, -sy])} = \\langle 0, 0 \\rangle$：机器人回到了出发点。`,
              ),
            },
            [
              [
                [sx, sy],
                "This is the total displacement itself, which moves the robot farther away; the way back is its opposite.",
                "这是总位移本身，会让机器人走得更远；返回的位移是它的相反向量。",
              ],
              [
                [-a + c, -b + d],
                `This reverses only the first move; the second, $${vectorLatex([c, d])}$, must be reversed too.`,
                `这里只反转了第一次移动；第二次移动 $${vectorLatex([c, d])}$ 也要反转。`,
              ],
              [
                [-sx, sy],
                "This changes the sign of the first component only; both components must change sign.",
                "这里只改变了第一个分量的符号；两个分量都要变号。",
              ],
            ],
          );
        },
      ),
    ],
  ),
  intro: t(
    "A hiker walks $5$ km east, $2$ km north, $1$ km west and $1$ km north. The net change is $5 - 1 = 4$ km east and $2 + 1 = 3$ km north, so the hiker ends $\\sqrt{4^{2} + 3^{2}} = 5$ km from the start.\n\nCheck: $4^{2} + 3^{2} = 25 = 5^{2}$, and $5$ km is less than the $9$ km walked.\n\nIn this lesson we combine legs of a trip in compass directions, and displacement vectors, into one net displacement, and find the straight-line distance, the end point or the way back.",
    "一位徒步者向东走 $5$ 千米、向北 $2$ 千米、向西 $1$ 千米、再向北 $1$ 千米。净变化为向东 $5 - 1 = 4$ 千米、向北 $2 + 1 = 3$ 千米，所以终点离起点 $\\sqrt{4^{2} + 3^{2}} = 5$ 千米。\n\n检验：$4^{2} + 3^{2} = 25 = 5^{2}$，且 $5$ 千米小于走过的 $9$ 千米。\n\n本课我们把沿罗盘方向的各段行程和各个位移向量合成一个总位移，并求出直线距离、终点或返回的位移。",
  ),
};

// ---------------------------------------------------------------------------
// Parity

/** parityWord names a parity, 0 for even and 1 for odd. */
const parityWord = (p: number) => (p ? t("odd", "奇数") : t("even", "偶数"));

/** oneVariable are expressions in n with their parity for an n of parity p. */
const oneVariable: readonly [string, (p: number) => number][] = [
  ["n + 1", (p) => p ^ 1],
  ["n + 2", (p) => p],
  ["n^{2}", (p) => p],
  ["n^{2} + 1", (p) => p ^ 1],
  ["3n", (p) => p],
  ["3n + 1", (p) => p ^ 1],
  ["5n + 2", (p) => p],
  ["2n + 1", () => 1],
  ["n(n + 1)", () => 0],
  ["n^{2} + n + 1", () => 1],
];

/** twoVariables are expressions in m and n with their parity for an m of parity a and an n of parity b. */
const twoVariables: readonly [string, (a: number, b: number) => number][] = [
  ["m + n", (a, b) => a ^ b],
  ["mn", (a, b) => a & b],
  ["m^{2} + n", (a, b) => a ^ b],
  ["m + 2n", (a) => a],
  ["2m + n", (_, b) => b],
  ["mn + m", (a, b) => (a & b) ^ a],
  ["m^{2}n", (a, b) => a & b],
  ["m + n + 1", (a, b) => a ^ b ^ 1],
  ["3m + n^{2}", (a, b) => a ^ b],
  ["mn + 1", (a, b) => (a & b) ^ 1],
];

/** valueOne evaluates the expressions of oneVariable at an integer n. */
const valueOne: Readonly<Record<string, (n: number) => number>> = {
  "n + 1": (n) => n + 1,
  "n + 2": (n) => n + 2,
  "n^{2}": (n) => n * n,
  "n^{2} + 1": (n) => n * n + 1,
  "3n": (n) => 3 * n,
  "3n + 1": (n) => 3 * n + 1,
  "5n + 2": (n) => 5 * n + 2,
  "2n + 1": (n) => 2 * n + 1,
  "n(n + 1)": (n) => n * (n + 1),
  "n^{2} + n + 1": (n) => n * n + n + 1,
};

/** valueTwo evaluates the expressions of twoVariables at integers m and n. */
const valueTwo: Readonly<Record<string, (m: number, n: number) => number>> = {
  "m + n": (m, n) => m + n,
  mn: (m, n) => m * n,
  "m^{2} + n": (m, n) => m * m + n,
  "m + 2n": (m, n) => m + 2 * n,
  "2m + n": (m, n) => 2 * m + n,
  "mn + m": (m, n) => m * n + m,
  "m^{2}n": (m, n) => m * m * n,
  "m + n + 1": (m, n) => m + n + 1,
  "3m + n^{2}": (m, n) => 3 * m + n * n,
  "mn + 1": (m, n) => m * n + 1,
};

/** deducingParityFromAnIntegerValuedExpression deduces the parity of integers from expressions known to be even or odd. */
export const deducingParityFromAnIntegerValuedExpression: TopicDef = {
  ...topic(
    "deducing-parity-from-an-integer-valued-expression",
    t("Deducing Parity From an Integer-Valued Expression", "由整数值表达式推断奇偶性"),
    t(
      "Work back from an expression known to be even or odd to the parity of the integer in it, and decide which other expressions must be even or odd.",
      "由已知为偶数或奇数的表达式倒推其中整数的奇偶性，并判断其他哪些表达式必为偶数或奇数。",
    ),
    ["parity"],
    ["HSA.SSE.A.1"],
    [
      kp(
        "working-back-to-the-parity-of-n",
        t("Working back to the parity of n", "倒推 n 的奇偶性"),
        t(
          "Undo the expression one step at a time, tracking only parity. If $3n + 5$ is even, then $3n$ is even minus odd, which is odd. A product with an odd factor $3$ has the parity of its other factor, so $n$ is odd. Once the parity of $n$ is known, every expression in $n$ has a known parity: here $n + 1$ is even and $n^{2}$ is odd. An expression such as $n(n + 1)$ is even for every integer $n$, since one of two consecutive integers is even.\n\n> **Watch out.** An even $3n + 5$ does not make $n$ even: $n = 1$ gives $3 + 5 = 8$, which is even, with $n$ odd. Subtract the $5$ first.",
          "逐步还原表达式，只跟踪奇偶性。若 $3n + 5$ 是偶数，则 $3n$ 是偶数减奇数，为奇数。含奇因数 $3$ 的乘积与另一个因数的奇偶性相同，所以 $n$ 是奇数。知道 $n$ 的奇偶性后，每个关于 $n$ 的表达式的奇偶性都确定了：这里 $n + 1$ 是偶数，$n^{2}$ 是奇数。像 $n(n + 1)$ 这样的表达式对每个整数 $n$ 都是偶数，因为两个相邻整数中必有一个是偶数。\n\n> **注意。** $3n + 5$ 是偶数并不说明 $n$ 是偶数：$n = 1$ 时 $3 + 5 = 8$ 是偶数，而 $n$ 是奇数。要先减去 $5$。",
        ),
        (rng) => {
          const a = rng.pick([1, 3, 5, 7]);
          const b = rng.int(1, 9);
          const s = rng.int(0, 1);
          const p = s ^ (b % 2);
          const q = rng.int(0, 1);
          const right = rng.pick(oneVariable.filter(([, f]) => f(p) === q));
          const wrong = rng.sample(
            oneVariable.filter(([, f]) => f(p) !== q),
            3,
          );
          const given = `${a === 1 ? "" : a}n + ${b}`;
          const term = `${a === 1 ? "" : a}n`;
          // An example n of the deduced parity, for the check.
          const ex = p ? 3 : 4;
          const reasons: Reason[] = wrong.map(([e]) => [
            mathText(e).en,
            `When $n$ is ${parityWord(p).en}, $${e}$ is ${parityWord(q ^ 1).en}: for $n = ${ex}$ it is $${valueOne[e]!(ex)}$.`,
            `当 $n$ 是${parityWord(p)["zh-CN"]}时，$${e}$ 是${parityWord(q ^ 1)["zh-CN"]}：$n = ${ex}$ 时它等于 $${valueOne[e]!(ex)}$。`,
          ]);
          return reasoned(
            pickChoice(
              rng,
              t(
                `$n$ is an integer, and $${given}$ is ${parityWord(s).en}. Which of the following must be ${parityWord(q).en}?`,
                `$n$ 是整数，且 $${given}$ 是${parityWord(s)["zh-CN"]}。下列哪一个必为${parityWord(q)["zh-CN"]}？`,
              ),
              mathText(right[0]),
              wrong.map(([e]) => mathText(e)),
              t(
                `**Step 1: work back to the parity of $n$.** $${term} = (${given}) - ${b}$ is ${parityWord(s).en} minus ${parityWord(b % 2).en}, so it is ${parityWord(p).en}${a === 1 ? "" : `, and since $${a}$ is odd, $n$ is ${parityWord(p).en} too`}.\n\n**Step 2: find the parity of each option.** Then $${right[0]}$ is ${parityWord(q).en}, while ${wrong.map(([e]) => `$${e}$`).join(", ")} are ${parityWord(q ^ 1).en}.\n\n**Check.** Take $n = ${ex}$: $${given} = ${a * ex + b}$ is ${parityWord(s).en}, as given, and $${right[0]} = ${valueOne[right[0]]!(ex)}$ is ${parityWord(q).en}.`,
                `**第一步：倒推 $n$ 的奇偶性。** $${term} = (${given}) - ${b}$ 是${parityWord(s)["zh-CN"]}减${parityWord(b % 2)["zh-CN"]}，为${parityWord(p)["zh-CN"]}${a === 1 ? "" : `；因为 $${a}$ 是奇数，$n$ 也是${parityWord(p)["zh-CN"]}`}。\n\n**第二步：判断每个选项的奇偶性。** 于是 $${right[0]}$ 是${parityWord(q)["zh-CN"]}，而 ${wrong.map(([e]) => `$${e}$`).join("、")} 都是${parityWord(q ^ 1)["zh-CN"]}。\n\n**检验。** 取 $n = ${ex}$：$${given} = ${a * ex + b}$ 是${parityWord(s)["zh-CN"]}，与已知相符，而 $${right[0]} = ${valueOne[right[0]]!(ex)}$ 是${parityWord(q)["zh-CN"]}。`,
              ),
            ),
            reasons,
          );
        },
      ),
      kp(
        "parity-of-expressions-in-two-integers",
        t("Parity of expressions in two integers", "含两个整数的表达式的奇偶性"),
        t(
          "With the parities of $m$ and $n$ known, find the parity of an expression from the rules for sums and products: a sum is odd exactly when it has an odd number of odd terms, and a product is odd exactly when every factor is odd. A term with an even coefficient, such as $2n$, is always even. If $m$ is odd and $n$ is even, then $mn$ is even, $m + n$ is odd and $mn + m$ is even plus odd, which is odd. When the parities are not stated, first work them out from what is given, as for a single integer.\n\n> **Watch out.** A product is odd only when every factor is odd: with $m = 3$ and $n = 4$, $mn = 12$ is even although $m$ is odd.",
          "已知 $m$ 和 $n$ 的奇偶性时，用和与积的规则求表达式的奇偶性：和为奇数当且仅当其中奇数项的个数为奇数；积为奇数当且仅当每个因数都是奇数。系数为偶数的项，如 $2n$，总是偶数。若 $m$ 是奇数、$n$ 是偶数，则 $mn$ 是偶数，$m + n$ 是奇数，$mn + m$ 是偶数加奇数，为奇数。如果没有直接给出奇偶性，先像对单个整数那样由已知条件推出。\n\n> **注意。** 只有每个因数都是奇数时积才是奇数：$m = 3$、$n = 4$ 时，虽然 $m$ 是奇数，$mn = 12$ 却是偶数。",
        ),
        (rng) => {
          const [a, b] = [rng.int(0, 1), rng.int(0, 1)];
          const clue = (v: string, parity: number) => {
            const k = rng.pick([1, 3, 5]);
            const c = rng.int(1, 9);
            // at writes the clue at a value of its integer, for the check.
            const at = (x: number) => `${k === 1 ? x : `${k}(${x})`} + ${c} = ${k * x + c}`;
            return { tex: `${k === 1 ? "" : k}${v} + ${c}`, parity: parity ^ (c % 2), c, at };
          };
          const [cm, cn] = [clue("m", a), clue("n", b)];
          const counts = [0, 1].map((q) => twoVariables.filter(([, f]) => f(a, b) === q).length);
          const q = rng.pick([0, 1].filter((v) => counts[v]! >= 1 && counts[v ^ 1]! >= 3));
          const right = rng.pick(twoVariables.filter(([, f]) => f(a, b) === q));
          const wrong = rng.sample(
            twoVariables.filter(([, f]) => f(a, b) !== q),
            3,
          );
          // Example values of the deduced parities, for the check.
          const [em, en] = [a ? 3 : 2, b ? 5 : 4];
          const reasons: Reason[] = wrong.map(([e]) => [
            mathText(e).en,
            `With $m$ ${parityWord(a).en} and $n$ ${parityWord(b).en}, $${e}$ is ${parityWord(q ^ 1).en}: for $m = ${em}$ and $n = ${en}$ it is $${valueTwo[e]!(em, en)}$.`,
            `$m$ 是${parityWord(a)["zh-CN"]}、$n$ 是${parityWord(b)["zh-CN"]}时，$${e}$ 是${parityWord(q ^ 1)["zh-CN"]}：$m = ${em}$、$n = ${en}$ 时它等于 $${valueTwo[e]!(em, en)}$。`,
          ]);
          return reasoned(
            pickChoice(
              rng,
              t(
                `$m$ and $n$ are integers, $${cm.tex}$ is ${parityWord(cm.parity).en} and $${cn.tex}$ is ${parityWord(cn.parity).en}. Which of the following must be ${parityWord(q).en}?`,
                `$m$ 和 $n$ 是整数，$${cm.tex}$ 是${parityWord(cm.parity)["zh-CN"]}，$${cn.tex}$ 是${parityWord(cn.parity)["zh-CN"]}。下列哪一个必为${parityWord(q)["zh-CN"]}？`,
              ),
              mathText(right[0]),
              wrong.map(([e]) => mathText(e)),
              t(
                `**Step 1: the parities of $m$ and $n$.** Subtracting ${cm.c} from $${cm.tex}$ and ${cn.c} from $${cn.tex}$, and dividing out the odd coefficients, shows that $m$ is ${parityWord(a).en} and $n$ is ${parityWord(b).en}.\n\n**Step 2: the parity of each option.** Apply the rules for sums and products to each expression: $${right[0]}$ is ${parityWord(q).en}, while ${wrong.map(([e]) => `$${e}$`).join(", ")} are ${parityWord(q ^ 1).en}.\n\n**Check.** Take $m = ${em}$ and $n = ${en}$: the given expressions are $${cm.at(em)}$ and $${cn.at(en)}$, as given, and $${right[0]} = ${valueTwo[right[0]]!(em, en)}$ is ${parityWord(q).en}.`,
                `**第一步：$m$ 和 $n$ 的奇偶性。** 从 $${cm.tex}$ 中减去 ${cm.c}、从 $${cn.tex}$ 中减去 ${cn.c}，再去掉奇数系数，可知 $m$ 是${parityWord(a)["zh-CN"]}，$n$ 是${parityWord(b)["zh-CN"]}。\n\n**第二步：每个选项的奇偶性。** 对每个表达式运用和与积的规则：$${right[0]}$ 是${parityWord(q)["zh-CN"]}，而 ${wrong.map(([e]) => `$${e}$`).join("、")} 都是${parityWord(q ^ 1)["zh-CN"]}。\n\n**检验。** 取 $m = ${em}$、$n = ${en}$：已知的两个表达式为 $${cm.at(em)}$ 和 $${cn.at(en)}$，与已知相符，而 $${right[0]} = ${valueTwo[right[0]]!(em, en)}$ 是${parityWord(q)["zh-CN"]}。`,
              ),
            ),
            reasons,
          );
        },
      ),
    ],
  ),
  intro: t(
    "Suppose $n$ is an integer and $n + 4$ is odd. Then $n = (n + 4) - 4$ is odd minus even, so $n$ is odd. From there, $n^{2}$ is odd (odd times odd) and $n + 1$ is even.\n\nCheck: $n = 1$ makes $n + 4 = 5$ odd, and $n^{2} = 1$ is odd while $n + 1 = 2$ is even.\n\nIn this lesson we work back from an expression known to be even or odd to the parity of the integers in it, and decide which other expressions must be even or odd.",
    "设 $n$ 是整数，且 $n + 4$ 是奇数。那么 $n = (n + 4) - 4$ 是奇数减偶数，所以 $n$ 是奇数。于是 $n^{2}$ 是奇数（奇数乘奇数），$n + 1$ 是偶数。\n\n检验：$n = 1$ 时 $n + 4 = 5$ 是奇数，$n^{2} = 1$ 是奇数，$n + 1 = 2$ 是偶数。\n\n本课我们由已知为偶数或奇数的表达式倒推其中整数的奇偶性，并判断其他哪些表达式必为偶数或奇数。",
  ),
};

// ---------------------------------------------------------------------------
// Complex numbers

/** cx writes a + bi. */
const cx = (a: number, b: number) => poly([a, ""], [b, "i"]);

/** cxPar writes (a + bi). */
const cxPar = (a: number, b: number) => `(${cx(a, b)})`;

/** powersOfI are i^0, i^1, i^2 and i^3 as [real, imaginary]. */
const powersOfI: readonly (readonly [number, number])[] = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

/** iPower is i^n as [real, imaginary]. */
const iPower = (n: number) => powersOfI[n % 4]!;

/** evaluatingMixedComplexExpressions evaluates expressions that combine several operations on complex numbers. */
export const evaluatingMixedComplexExpressions: TopicDef = {
  ...topic(
    "evaluating-mixed-complex-expressions",
    t("Evaluating Mixed Complex Expressions", "计算混合运算的复数表达式"),
    t(
      "Evaluate expressions that combine products, squares, sums and powers of $i$, following the order of operations and writing the result as $a + bi$.",
      "按运算顺序计算含乘积、平方、和与 $i$ 的乘方的复数表达式，并把结果写成 $a + bi$ 的形式。",
    ),
    ["multiplying-complex-numbers"],
    ["HSN.CN.A.2"],
    [
      kp(
        "a-product-and-a-sum",
        t("A product and a sum", "乘积与和"),
        t(
          "Follow the order of operations: multiply first, using $i^{2} = -1$, and then add or subtract by combining real parts and imaginary parts separately. For $(2 + i)(3 - 4i) - (1 - 6i)$, the product is $6 - 8i + 3i - 4i^{2} = 10 - 5i$, and then $10 - 5i - 1 + 6i = 9 + i$. Subtracting a complex number changes the sign of both of its parts.\n\n> **Watch out.** $-4i^{2}$ is $+4$, not $-4$: taking $i^{2} = 1$ makes the product $2 - 5i$ and the answer $1 + i$ instead of $9 + i$.",
          "按运算顺序：先相乘，并利用 $i^{2} = -1$；再把实部与虚部分别合并来进行加减。对 $(2 + i)(3 - 4i) - (1 - 6i)$，乘积是 $6 - 8i + 3i - 4i^{2} = 10 - 5i$，于是 $10 - 5i - 1 + 6i = 9 + i$。减去一个复数时，它的两个部分都要变号。\n\n> **注意。** $-4i^{2}$ 是 $+4$，不是 $-4$：若取 $i^{2} = 1$，乘积会变成 $2 - 5i$，结果是 $1 + i$ 而不是 $9 + i$。",
        ),
        (rng) => {
          const [a, b, c, d] = [rng.nonZero(-5, 5), rng.nonZero(-5, 5), rng.nonZero(-5, 5), rng.nonZero(-5, 5)];
          const [e, f] = [rng.nonZero(-9, 9), rng.nonZero(-9, 9)];
          const sign = rng.sign();
          const [pr, pi] = [a * c - b * d, a * d + b * c];
          const answer = cx(pr + sign * e, pi + sign * f);
          const expr = `${cxPar(a, b)}${cxPar(c, d)} ${sign > 0 ? "+" : "-"} ${cxPar(e, f)}`;
          return expressionProblem({
            prompt: t(`Simplify $${expr}$. Write the answer in the form $a + bi$.`, `化简 $${expr}$，结果写成 $a + bi$ 的形式。`),
            answer,
            simplified: true,
            mistakes: [
              say(
                cx(a * c + b * d + sign * e, pi + sign * f),
                `This takes $i^{2}$ as $1$; since $i^{2} = -1$, the term $${poly([b * d, "i^{2}"])}$ is $${-b * d}$.`,
                `这里把 $i^{2}$ 当成了 $1$；因为 $i^{2} = -1$，$${poly([b * d, "i^{2}"])}$ 这一项等于 $${-b * d}$。`,
              ),
              say(
                cx(pr + sign * e, pi - sign * f),
                `The imaginary part of $${cxPar(e, f)}$ has the wrong sign; ${sign > 0 ? "adding" : "subtracting"} it ${sign > 0 ? "adds" : "subtracts"} both parts.`,
                `$${cxPar(e, f)}$ 的虚部符号错了；${sign > 0 ? "加上" : "减去"}它时两个部分都要${sign > 0 ? "加上" : "减去"}。`,
              ),
              say(
                cx(pr + e, pi + f),
                `This adds $${cxPar(e, f)}$ instead of subtracting it; subtracting changes the sign of both parts.`,
                `这里加上了 $${cxPar(e, f)}$，而应减去它；减去时两个部分都要变号。`,
              ),
            ],
            solution: t(
              `**Step 1: multiply first, using $i^{2} = -1$.**${steps(`${cxPar(a, b)}${cxPar(c, d)} = ${poly([a * c, ""], [a * d + b * c, "i"], [b * d, "i^{2}"])} = ${cx(pr, pi)}`)}**Step 2: ${sign > 0 ? "add" : "subtract"} $${cx(e, f)}$, part by part.**${steps(`${cx(pr, pi)} ${sign > 0 ? "+" : "-"} ${cxPar(e, f)} = ${answer}`)}**Check.** Real parts: $${a * c} - ${paren(b * d)} ${sign > 0 ? "+" : "-"} ${paren(e)} = ${pr + sign * e}$. Imaginary parts: $${a * d} + ${paren(b * c)} ${sign > 0 ? "+" : "-"} ${paren(f)} = ${pi + sign * f}$.`,
              `**第一步：先相乘，并用 $i^{2} = -1$。**${steps(`${cxPar(a, b)}${cxPar(c, d)} = ${poly([a * c, ""], [a * d + b * c, "i"], [b * d, "i^{2}"])} = ${cx(pr, pi)}`)}**第二步：分别按实部、虚部${sign > 0 ? "加上" : "减去"} $${cx(e, f)}$。**${steps(`${cx(pr, pi)} ${sign > 0 ? "+" : "-"} ${cxPar(e, f)} = ${answer}`)}**检验。** 实部：$${a * c} - ${paren(b * d)} ${sign > 0 ? "+" : "-"} ${paren(e)} = ${pr + sign * e}$。虚部：$${a * d} + ${paren(b * c)} ${sign > 0 ? "+" : "-"} ${paren(f)} = ${pi + sign * f}$。`,
            ),
          });
        },
      ),
      kp(
        "squares-and-powers-of-i",
        t("Squares and powers of i", "平方与 i 的乘方"),
        t(
          "Square a complex number as a binomial: $(a + bi)^{2} = a^{2} + 2abi + b^{2}i^{2} = (a^{2} - b^{2}) + 2abi$. Reduce a power of $i$ with the cycle $i, -1, -i, 1$, which repeats every four powers: divide the exponent by $4$ and keep the remainder, so $i^{27} = i^{3} = -i$ since $27 = 4 \\cdot 6 + 3$. Then combine the parts. For example, $(3 - i)^{2} + i^{27} = 9 - 6i - 1 - i = 8 - 7i$.\n\n> **Watch out.** $(3 - i)^{2}$ is not $9 + i^{2}$ or $9 + 1$: the cross term $2(3)(-i) = -6i$ is part of the square, and $(-i)^{2} = -1$.",
          "像二项式那样求复数的平方：$(a + bi)^{2} = a^{2} + 2abi + b^{2}i^{2} = (a^{2} - b^{2}) + 2abi$。用每四次重复一次的循环 $i, -1, -i, 1$ 化简 $i$ 的乘方：把指数除以 $4$ 取余数，因为 $27 = 4 \\cdot 6 + 3$，所以 $i^{27} = i^{3} = -i$。最后合并各部分。例如 $(3 - i)^{2} + i^{27} = 9 - 6i - 1 - i = 8 - 7i$。\n\n> **注意。** $(3 - i)^{2}$ 不是 $9 + i^{2}$，也不是 $9 + 1$：交叉项 $2(3)(-i) = -6i$ 是平方的一部分，且 $(-i)^{2} = -1$。",
        ),
        (rng) => {
          const [a, b] = [rng.nonZero(-6, 6), rng.nonZero(-6, 6)];
          const n = rng.int(5, 60);
          const k = rng.nonZero(-4, 4);
          const [ur, ui] = iPower(n);
          const [sr, si] = [a * a - b * b, 2 * a * b];
          const answer = cx(sr + k * ur, si + k * ui);
          const coeff = k === 1 ? "" : k === -1 ? "-" : String(k);
          const expr = `${cxPar(a, b)}^{2} ${k > 0 ? "+" : "-"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}i^{${n}}`;
          const [wr, wi] = iPower(n + 2);
          return expressionProblem({
            prompt: t(`Simplify $${expr}$. Write the answer in the form $a + bi$.`, `化简 $${expr}$，结果写成 $a + bi$ 的形式。`),
            answer,
            simplified: true,
            mistakes: [
              say(
                cx(a * a + b * b + k * ur, si + k * ui),
                `This takes $${poly([b * b, "i^{2}"])}$ as $+${b * b}$; since $i^{2} = -1$, the real part of the square is $${a * a} - ${b * b} = ${sr}$.`,
                `这里把 $${poly([b * b, "i^{2}"])}$ 当成了 $+${b * b}$；因为 $i^{2} = -1$，平方的实部是 $${a * a} - ${b * b} = ${sr}$。`,
              ),
              say(
                cx(sr + k * wr, si + k * wi),
                `This uses the wrong place in the cycle: $${n}$ leaves remainder $${n % 4}$ when divided by $4$, so $i^{${n}} = ${cx(ur, ui)}$.`,
                `这里在循环中取错了位置：$${n}$ 除以 $4$ 余 $${n % 4}$，所以 $i^{${n}} = ${cx(ur, ui)}$。`,
              ),
              say(
                cx(a * a + k * ur, b * b + k * ui),
                `This squares the two parts separately; the square of a binomial has the cross term $${poly([si, "i"])}$, and $${paren(b)}^{2}i^{2}$ is real.`,
                `这里把两个部分分别平方；二项式的平方有交叉项 $${poly([si, "i"])}$，而 $${paren(b)}^{2}i^{2}$ 是实数。`,
              ),
            ],
            solution: t(
              `**Step 1: square the binomial.** $${cxPar(a, b)}^{2} = ${poly([a * a, ""], [si, "i"], [b * b, "i^{2}"])} = ${cx(sr, si)}$.\n\n**Step 2: reduce the power of $i$.** Since $${n} = 4 \\cdot ${Math.floor(n / 4)} + ${n % 4}$, $i^{${n}} = ${cx(ur, ui)}$, so $${coeff}i^{${n}} = ${cx(k * ur, k * ui)}$.\n\n**Step 3: combine.**${steps(`${cx(sr, si)} + ${cxPar(k * ur, k * ui)} = ${answer}`)}**Check.** Real parts: $${sr} + ${paren(k * ur)} = ${sr + k * ur}$. Imaginary parts: $${si} + ${paren(k * ui)} = ${si + k * ui}$.`,
              `**第一步：把二项式平方。** $${cxPar(a, b)}^{2} = ${poly([a * a, ""], [si, "i"], [b * b, "i^{2}"])} = ${cx(sr, si)}$。\n\n**第二步：化简 $i$ 的乘方。** 因为 $${n} = 4 \\cdot ${Math.floor(n / 4)} + ${n % 4}$，$i^{${n}} = ${cx(ur, ui)}$，所以 $${coeff}i^{${n}} = ${cx(k * ur, k * ui)}$。\n\n**第三步：合并。**${steps(`${cx(sr, si)} + ${cxPar(k * ur, k * ui)} = ${answer}`)}**检验。** 实部：$${sr} + ${paren(k * ur)} = ${sr + k * ur}$。虚部：$${si} + ${paren(k * ui)} = ${si + k * ui}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Simplify $(1 + 2i)(3 - i) + i^{6}$. Multiply first: $3 - i + 6i - 2i^{2} = 3 + 5i + 2 = 5 + 5i$. Since $6 = 4 \\cdot 1 + 2$, $i^{6} = i^{2} = -1$. So the value is $5 + 5i - 1 = 4 + 5i$.\n\nCheck: the real parts are $3$, $2$ and $-1$, which add to $4$; the imaginary parts are $-1$ and $6$, which add to $5$.\n\nIn this lesson we evaluate expressions that combine products, sums, squares and powers of $i$, and write each result as $a + bi$.",
    "化简 $(1 + 2i)(3 - i) + i^{6}$。先相乘：$3 - i + 6i - 2i^{2} = 3 + 5i + 2 = 5 + 5i$。因为 $6 = 4 \\cdot 1 + 2$，$i^{6} = i^{2} = -1$。所以结果为 $5 + 5i - 1 = 4 + 5i$。\n\n检验：实部 $3$、$2$、$-1$ 之和为 $4$；虚部 $-1$、$6$ 之和为 $5$。\n\n本课我们计算含乘积、和、平方与 $i$ 的乘方的复数表达式，并把每个结果写成 $a + bi$ 的形式。",
  ),
};

/** reasoningFromComplexProductsAndNonrealZeros finds unknowns that make a complex product real and quadratics with a given nonreal zero. */
export const reasoningFromComplexProductsAndNonrealZeros: TopicDef = {
  ...topic(
    "reasoning-from-complex-products-and-nonreal-zeros",
    t("Reasoning From Complex Products and Nonreal Zeros", "由复数乘积与非实数零点进行推理"),
    t(
      "Find the value that makes a product of complex numbers real, and find the coefficients of a real quadratic from one nonreal zero and its conjugate.",
      "求使复数乘积为实数的值，并由一个非实数零点及其共轭复数求实系数二次式的系数。",
    ),
    ["multiplying-complex-numbers", "the-complex-conjugate-and-the-roots-of-a-quadratic-equation"],
    ["HSN.CN.C.7"],
    [
      kp(
        "making-a-product-real",
        t("Making a product real", "使乘积为实数"),
        t(
          "A complex number is real exactly when its imaginary part is $0$. Expand the product, collect the imaginary part and set it equal to $0$. For $(k + 2i)(3 - i) = 3k - ki + 6i - 2i^{2} = (3k + 2) + (6 - k)i$, the product is real when $6 - k = 0$, that is, $k = 6$.\n\n> **Watch out.** Set the imaginary part to $0$, not the real part: $3k + 2 = 0$ gives $k = -\\frac{2}{3}$, and then the imaginary part is $6 + \\frac{2}{3}$, not $0$.",
          "复数是实数当且仅当它的虚部为 $0$。展开乘积，合并出虚部，令它等于 $0$。对 $(k + 2i)(3 - i) = 3k - ki + 6i - 2i^{2} = (3k + 2) + (6 - k)i$，当 $6 - k = 0$ 即 $k = 6$ 时乘积是实数。\n\n> **注意。** 要令虚部为 $0$，而不是实部：由 $3k + 2 = 0$ 得 $k = -\\frac{2}{3}$，这时虚部为 $6 + \\frac{2}{3}$，不是 $0$。",
        ),
        (rng) => {
          const k = rng.nonZero(-6, 6);
          const d = rng.int(1, 5);
          const divisors = Array.from({ length: Math.abs(k * d) }, (_, i) => i + 1).filter((c) => (k * d) % c === 0 && c <= 9);
          const c = rng.pick(divisors.length > 1 ? divisors.slice(1) : divisors);
          const b = (k * d) / c;
          const product = `(k ${b > 0 ? "+" : "-"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i)(${c} - ${d === 1 ? "" : d}i)`;
          return numberProblem({
            prompt: t(`For what real number $k$ is $${product}$ a real number?`, `实数 $k$ 取何值时，$${product}$ 是实数？`),
            answer: k,
            mistakes: [
              why(
                -k,
                `The sign is wrong: at $k = ${-k}$ the imaginary part is $${b * c} - ${d}(${-k}) = ${b * c + d * k}$, not $0$.`,
                `符号错了：$k = ${-k}$ 时虚部为 $${b * c} - ${d}(${-k}) = ${b * c + d * k}$，不是 $0$。`,
              ),
              why(
                Q.of(c * d, b),
                `This inverts the fraction; $${poly([b * c, ""], [-d, "k"])} = 0$ gives $k = \\frac{${b * c}}{${d}}$.`,
                `这里把分数颠倒了；由 $${poly([b * c, ""], [-d, "k"])} = 0$ 得 $k = \\frac{${b * c}}{${d}}$。`,
              ),
              why(
                Q.of(-b * d, c),
                `This sets the real part, $${poly([c, "k"], [b * d, ""])}$, to $0$; the product is real when the imaginary part is $0$.`,
                `这是令实部 $${poly([c, "k"], [b * d, ""])}$ 为 $0$；乘积为实数要求虚部为 $0$。`,
              ),
              why(
                b * c,
                `This is $${b * c}$, the constant of the imaginary part; divide by $${d}$ to solve $${poly([b * c, ""], [-d, "k"])} = 0$.`,
                `这是虚部中的常数 $${b * c}$；要除以 $${d}$ 来解 $${poly([b * c, ""], [-d, "k"])} = 0$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: expand and sort into real and imaginary parts.** $${product} = ${poly([c, "k"], [-d, "ki"], [b * c, "i"], [-b * d, "i^{2}"])} = (${poly([c, "k"], [b * d, ""])}) + (${poly([b * c, ""], [-d, "k"])})i$.\n\n**Step 2: set the imaginary part to $0$.**${steps(`${poly([b * c, ""], [-d, "k"])} = 0`, `k = ${k}`)}**Check.** At $k = ${k}$ the real part is $${c}(${k}) + ${paren(b * d)} = ${c * k + b * d}$ and the imaginary part is $${b * c} - ${d}(${k}) = 0$, so the product is the real number $${c * k + b * d}$.`,
              `**第一步：展开并分成实部与虚部。** $${product} = ${poly([c, "k"], [-d, "ki"], [b * c, "i"], [-b * d, "i^{2}"])} = (${poly([c, "k"], [b * d, ""])}) + (${poly([b * c, ""], [-d, "k"])})i$。\n\n**第二步：令虚部为 $0$。**${steps(`${poly([b * c, ""], [-d, "k"])} = 0`, `k = ${k}`)}**检验。** $k = ${k}$ 时实部为 $${c}(${k}) + ${paren(b * d)} = ${c * k + b * d}$，虚部为 $${b * c} - ${d}(${k}) = 0$，所以乘积是实数 $${c * k + b * d}$。`,
            ),
          });
        },
      ),
      kp(
        "a-quadratic-from-a-nonreal-zero",
        t("A quadratic from a nonreal zero", "由非实数零点求二次式"),
        t(
          "If a quadratic with real coefficients has a nonreal zero $p + qi$, its other zero is the conjugate $p - qi$. The quadratic $x^{2} + bx + c$ with these zeros has $-b$ equal to their sum, $2p$, and $c$ equal to their product, $(p + qi)(p - qi) = p^{2} + q^{2}$. For the zero $2 + 3i$: the sum is $4$ and the product is $4 + 9 = 13$, so the quadratic is $x^{2} - 4x + 13$.\n\n> **Watch out.** The product of conjugates is $p^{2} + q^{2}$, not $p^{2} - q^{2}$: $(2 + 3i)(2 - 3i) = 4 - 9i^{2} = 13$, not $4 - 9 = -5$.",
          "若实系数二次式有非实数零点 $p + qi$，则它的另一个零点是共轭复数 $p - qi$。以它们为零点的二次式 $x^{2} + bx + c$ 中，$-b$ 等于两零点之和 $2p$，$c$ 等于两零点之积 $(p + qi)(p - qi) = p^{2} + q^{2}$。对零点 $2 + 3i$：和为 $4$，积为 $4 + 9 = 13$，所以二次式是 $x^{2} - 4x + 13$。\n\n> **注意。** 共轭复数之积是 $p^{2} + q^{2}$，不是 $p^{2} - q^{2}$：$(2 + 3i)(2 - 3i) = 4 - 9i^{2} = 13$，不是 $4 - 9 = -5$。",
        ),
        (rng) => {
          const p = rng.nonZero(-6, 6);
          const q = rng.int(1, 7);
          const askB = rng.bool();
          const zero = cx(p, q);
          const answer = askB ? -2 * p : p * p + q * q;
          return numberProblem({
            prompt: t(
              `The quadratic $x^{2} + bx + c$, where $b$ and $c$ are real numbers, has $${zero}$ as one of its zeros. What is the value of $${askB ? "b" : "c"}$?`,
              `二次式 $x^{2} + bx + c$（$b$、$c$ 为实数）的一个零点是 $${zero}$。$${askB ? "b" : "c"}$ 的值是多少？`,
            ),
            answer,
            mistakes: (askB
              ? [
                  why(
                    2 * p,
                    `This is the sum of the zeros; $b$ is its opposite, $${-2 * p}$.`,
                    `这是两零点之和；$b$ 是它的相反数 $${-2 * p}$。`,
                  ),
                  why(
                    -p,
                    `This uses only the real part of one zero; the sum of the two zeros is $${2 * p}$, so $b = ${-2 * p}$.`,
                    `这里只用了一个零点的实部；两零点之和为 $${2 * p}$，所以 $b = ${-2 * p}$。`,
                  ),
                  why(p * p + q * q, `This is the product of the zeros, which is $c$, not $b$.`, `这是两零点之积，即 $c$，不是 $b$。`),
                ]
              : [
                  why(
                    p * p - q * q,
                    `This takes $i^{2}$ as $1$; $(${zero})(${cx(p, -q)}) = ${paren(p)}^{2} - ${q * q}i^{2} = ${p * p + q * q}$.`,
                    `这里把 $i^{2}$ 当成了 $1$；$(${zero})(${cx(p, -q)}) = ${paren(p)}^{2} - ${q * q}i^{2} = ${p * p + q * q}$。`,
                  ),
                  why(
                    -2 * p,
                    `This is $b$, the opposite of the sum of the zeros; $c$ is their product.`,
                    `这是 $b$，即两零点之和的相反数；$c$ 是两零点之积。`,
                  ),
                  why(
                    p * p + q,
                    `This forgets to square $${q}$; the product is $${paren(p)}^{2} + ${q}^{2}$.`,
                    `这里忘了把 $${q}$ 平方；积是 $${paren(p)}^{2} + ${q}^{2}$。`,
                  ),
                ]
            ).filter(firsts),
            solution: t(
              `**Step 1: the other zero.** The coefficients are real, so the other zero is the conjugate $${cx(p, -q)}$.\n\n**Step 2: the sum and the product.** The sum of the zeros is $${2 * p}$ and their product is $${p < 0 ? `(${p})` : p}^{2} + ${q}^{2} = ${p * p + q * q}$, so the quadratic is $${poly([1, "x^{2}"], [-2 * p, "x"], [p * p + q * q, ""])}$ and $${askB ? "b" : "c"} = ${answer}$.\n\n**Check.** $(${zero})^{2} = ${cx(p * p - q * q, 2 * p * q)}$ and $${-2 * p}(${zero}) = ${cx(-2 * p * p, -2 * p * q)}$; adding these and $${p * p + q * q}$ gives $0$.`,
              `**第一步：另一个零点。** 系数是实数，所以另一个零点是共轭复数 $${cx(p, -q)}$。\n\n**第二步：和与积。** 两零点之和为 $${2 * p}$，之积为 $${p < 0 ? `(${p})` : p}^{2} + ${q}^{2} = ${p * p + q * q}$，所以二次式是 $${poly([1, "x^{2}"], [-2 * p, "x"], [p * p + q * q, ""])}$，$${askB ? "b" : "c"} = ${answer}$。\n\n**检验。** $(${zero})^{2} = ${cx(p * p - q * q, 2 * p * q)}$，$${-2 * p}(${zero}) = ${cx(-2 * p * p, -2 * p * q)}$；把它们与 $${p * p + q * q}$ 相加得 $0$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "For what real $k$ is $(k + i)(2 - i)$ real? Expand: $2k - ki + 2i - i^{2} = (2k + 1) + (2 - k)i$. A complex number is real when its imaginary part is $0$, so $2 - k = 0$ and $k = 2$.\n\nCheck: $(2 + i)(2 - i) = 4 - i^{2} = 5$, a real number.\n\nIn this lesson we find the value that makes a product of complex numbers real, and the coefficients of a real quadratic from one nonreal zero and its conjugate.",
    "实数 $k$ 取何值时 $(k + i)(2 - i)$ 是实数？展开：$2k - ki + 2i - i^{2} = (2k + 1) + (2 - k)i$。复数的虚部为 $0$ 时它是实数，所以 $2 - k = 0$，$k = 2$。\n\n检验：$(2 + i)(2 - i) = 4 - i^{2} = 5$，是实数。\n\n本课我们求使复数乘积为实数的值，并由一个非实数零点及其共轭复数求实系数二次式的系数。",
  ),
};

/** actFundamentalsNumberTopics are the topics of this file. */
export const actFundamentalsNumberTopics: TopicDef[] = [
  reasoningFromDirectionAndDisplacement,
  deducingParityFromAnIntegerValuedExpression,
  evaluatingMixedComplexExpressions,
  reasoningFromComplexProductsAndNonrealZeros,
];

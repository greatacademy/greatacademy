import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { dec, linear, Q } from "@ga/subject-math";

import { numberProblem } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { type Pair, type Walk, walkThrough } from "./early-grades-more-kit.ts";
import { pickChoice } from "./grade-4-fractions.ts";
import { introduced } from "./grade-6-kit.ts";

// SAT Math Fundamentals, problem solving and data analysis: ratios in context, unit conversions through base units,
// density and physical models, and how means, medians and spreads respond to changes in the data.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
  intro?: readonly [scene: Pair, check: Pair, plan: Pair],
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
    ...(intro && { intro: introduced(...intro) }),
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** Why is a wrong number with the reason a learner reaches it, in English and Chinese. */
type Why = readonly [value: number | Q, en: string, zh: string];

/** asQ turns a number into a rational number. */
const asQ = (v: number | Q): Q => (v instanceof Q ? v : Q.of(v));

/** worked builds a number problem worked in labelled steps with a check, answering each distinct wrong value with its reason. */
function worked(
  prompt: Pair,
  answer: number | Q,
  walk: readonly Walk[],
  check: Pair,
  whys: readonly Why[],
  extra: { readonly form?: "integer" | "decimal"; readonly unit?: string } = {},
): Problem {
  const right = asQ(answer);
  const kept = whys.filter(([v], i) => !asQ(v).eq(right) && whys.findIndex(([w]) => asQ(w).eq(asQ(v))) === i);
  return numberProblem({
    prompt: t(prompt[0], prompt[1]),
    answer,
    ...extra,
    mistakes: kept.map(([value, en, zh]) => ({ value, why: t(en, zh) })),
    solution: walkThrough(walk, check),
  });
}

/** Unit is a unit of measure with its size in a base unit and its names. */
interface Unit {
  readonly symbol: string;
  readonly size: Q;
  readonly en: string;
  readonly zh: string;
}

/** convertProblem converts an amount between two units through their base unit. */
function convertProblem(rng: Rng, units: readonly Unit[], base: Unit, amounts: (from: Unit, to: Unit) => Q): Problem {
  const [from, to] = rng.sample([...units], 2) as [Unit, Unit];
  const amount = amounts(from, to);
  const value = amount.mul(from.size).div(to.size);
  const inBase = amount.mul(from.size).div(base.size);
  const show = (q: Q) => dec(q);
  const fromB = from.size.div(base.size);
  const toB = to.size.div(base.size);
  const one = (u: Unit) => (u.en === "feet" ? "foot" : u.en === "inches" ? "inch" : u.en.slice(0, -1));
  const larger = to.size.sub(from.size).sign() > 0;
  const a = (u: Unit) => (/^[aeiou]|^hour/.test(one(u)) ? "an" : "a");
  const intoBase: Walk = [
    [`Into ${base.en}`, `换算成${base.zh}`],
    [
      `Each ${one(from)} is $${show(fromB)}$ ${base.en}, so multiply by $${show(fromB)}$ to count the ${base.en}:`,
      `每 $1$ ${from.zh}是 $${show(fromB)}$ ${base.zh}，所以乘以 $${show(fromB)}$，求出有多少${base.zh}：`,
    ],
    [`${show(amount)} \\times ${show(fromB)} = ${show(inBase)}`],
  ];
  const outOfBase: Walk = [
    [`Into ${to.en}`, `换算成${to.zh}`],
    [
      `Each ${one(to)} is $${show(toB)}$ ${base.en}, so divide by $${show(toB)}$ to count how many ${to.en} the ${base.en} make:`,
      `每 $1$ ${to.zh}是 $${show(toB)}$ ${base.zh}，所以除以 $${show(toB)}$，求出这些${base.zh}能凑成多少${to.zh}：`,
    ],
    [`${show(inBase)} \\div ${show(toB)} = ${show(value)}`],
  ];
  const back = from.size.eq(base.size)
    ? `${show(value)} \\times ${show(toB)} = ${show(amount)}`
    : to.size.eq(base.size)
      ? `${show(value)} \\div ${show(fromB)} = ${show(amount)}`
      : `${show(value)} \\times ${show(toB)} \\div ${show(fromB)} = ${show(amount)}`;
  const walk: readonly Walk[] = from.size.eq(base.size)
    ? [
        [
          ["Start in the base unit", "从基本单位出发"],
          [`The amount is already in the base unit, ${base.en}.`, `数量已经用基本单位${base.zh}表示。`],
        ],
        outOfBase,
      ]
    : to.size.eq(base.size)
      ? [
          [
            ["Name the base unit", "认出基本单位"],
            [`The new unit is the base unit, ${base.en}.`, `新单位就是基本单位${base.zh}。`],
          ],
          intoBase,
        ]
      : [intoBase, outOfBase];
  return worked(
    [`Convert $${show(amount)}$ ${from.en} to ${to.en}.`, `把 $${show(amount)}$ ${from.zh}换算成${to.zh}。`],
    value,
    walk,
    [
      `${a(to) === "an" ? "An" : "A"} ${one(to)} is ${larger ? "larger" : "smaller"} than ${a(from)} ${one(from)}, so the number should get ${larger ? "smaller" : "bigger"}, and $${show(value)}$ is ${larger ? "less" : "more"} than $${show(amount)}$. Converting back gives $${back}$ ${from.en}.`,
      `${to.zh}比${from.zh}${larger ? "大" : "小"}，所以数值应该变${larger ? "小" : "大"}；$${show(value)}$ 确实比 $${show(amount)}$ ${larger ? "小" : "大"}。反过来换算：$${back}$ ${from.zh}。`,
    ],
    (
      [
        [
          amount.mul(to.size).div(from.size),
          "This multiplies by the size of the new unit and divides by the size of the old one: the factor is upside down.",
          "这里乘以新单位的大小、除以原单位的大小，把系数颠倒了。",
        ],
        [
          amount.mul(from.size),
          `This stops at ${base.en}; the question asks for ${to.en}, so the ${base.en} still have to be divided by the size of one ${one(to)}.`,
          `这里停在了${base.zh}；题目问的是${to.zh}，还要再除以 $1$ ${to.zh}的大小。`,
        ],
        [
          amount.div(to.size),
          `This divides the starting amount by the size of the new unit without first changing it to ${base.en}.`,
          `这里没有先换算成${base.zh}，就直接用原数除以新单位的大小。`,
        ],
        [value.mul(Q.of(10)), "This is ten times the answer: a place value was miscounted.", "这是正确答案的 $10$ 倍：数位数错了。"],
      ] as const
    ).map(
      ([v, en, zh]): Why =>
        v.eq(amount)
          ? [
              v,
              `This copies the starting number; ${to.en} and ${from.en} are different sizes, so the number must change.`,
              `这里照抄了原来的数；${to.zh}和${from.zh}大小不同，数值必须改变。`,
            ]
          : [v, en, zh],
    ),
    { form: "decimal", unit: to.symbol },
  );
}

/** amountFor picks an amount with at most two decimal places. */
function amountFor(rng: Rng): () => Q {
  return () => Q.of(rng.int(1, 999), rng.pick([1, 10, 100]));
}

/** areaWalk works an area conversion to a larger square unit: the size of that unit, then the division. */
function areaWalk(from: string, to: string, f: number, amount: Q, value: Q): readonly Walk[] {
  const ff = dec(Q.of(f * f));
  return [
    [
      ["The size of the large square unit", "大平方单位有多大"],
      [
        `$1 \\text{ ${to}} = ${f} \\text{ ${from}}$, so a square $1$ ${to} on each side holds $${f}$ rows of $${f}$ small squares: $1 \\text{ ${to}}^2 = ${f}^2 = ${ff} \\text{ ${from}}^2$.`,
        `$1 \\text{ ${to}} = ${f} \\text{ ${from}}$，所以边长 $1$ ${to} 的正方形里有 $${f}$ 行、每行 $${f}$ 个小正方形：$1 \\text{ ${to}}^2 = ${f}^2 = ${ff} \\text{ ${from}}^2$。`,
      ],
    ],
    [
      ["Divide", "相除"],
      [`Each large square uses $${ff}$ small ones, so count the groups:`, `每个大正方形要用 $${ff}$ 个小正方形，所以数一数有多少组：`],
      [`${dec(amount)} \\div ${ff} = ${dec(value)}`],
    ],
  ];
}

/** areaSlips are the wrong areas from using the length factor once and from multiplying, with their reasons. */
function areaSlips(f: number, amount: Q): Why[] {
  return [
    [
      amount.div(Q.of(f)),
      `This divides by the length factor $${f}$ only; a square unit is $${f}$ by $${f}$, so divide by $${f}^2 = ${dec(Q.of(f * f))}$.`,
      `这里只除以了长度系数 $${f}$；平方单位是 $${f}$ 乘 $${f}$，要除以 $${f}^2 = ${dec(Q.of(f * f))}$。`,
    ],
    [
      amount.mul(Q.of(f * f)),
      `This multiplies by $${dec(Q.of(f * f))}$; a larger unit needs fewer of itself, so the area must be divided.`,
      `这里乘以了 $${dec(Q.of(f * f))}$；单位越大，需要的个数越少，所以要做除法。`,
    ],
  ];
}

/** mean is the mean of a list of numbers. */
function mean(xs: readonly number[]): Q {
  return Q.of(
    xs.reduce((a, b) => a + b, 0),
    xs.length,
  );
}

/** median is the median of a list of numbers. */
function median(xs: readonly number[]): Q {
  const s = [...xs].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 === 1 ? Q.of(s[(n - 1) / 2]!) : Q.of(s[n / 2 - 1]! + s[n / 2]!, 2);
}

/** list writes numbers separated by commas. */
function list(xs: readonly number[]): string {
  return xs.join(", ");
}

// ---------------------------------------------------------------------------
// Ratios

/** manipulatingRatiosInVariousContexts splits totals by a ratio and chains ratios through a common term. */
export const manipulatingRatiosInVariousContexts = topic(
  "manipulating-ratios-in-various-contexts",
  t("Manipulating Ratios in Various Contexts", "在各种情境中运用比"),
  t(
    "Split a total in a given ratio, and combine two ratios that share a quantity into one.",
    "按给定的比分配总量，并把含有同一个量的两个比合并成一个比。",
  ),
  ["further-reasoning-with-equivalent-ratios"],
  ["6.RP.A.3", "7.RP.A.2"],
  [
    kp(
      "splitting-a-total",
      t("Splitting a total in a ratio", "按比分配总量"),
      t(
        "If two quantities are in the ratio $a : b$, the total is made of $a + b$ equal parts. Divide the total by $a + b$ to find one part, then multiply by $a$ or $b$. A ratio of $3 : 5$ with a total of $64$ gives parts of $8$, so the quantities are $24$ and $40$.\n\n> **Watch out.** Divide by the total number of parts, $a + b$, not by $a$ or $b$ alone: the ratio $3 : 5$ means $3$ parts out of $8$, not $3$ out of $5$.",
        "如果两个量的比为 $a : b$，总量由 $a + b$ 份相等的部分组成。用总量除以 $a + b$ 求出一份，再乘以 $a$ 或 $b$。比为 $3 : 5$、总量为 $64$ 时，每份是 $8$，所以两个量分别是 $24$ 和 $40$。\n\n> **注意。** 要除以总份数 $a + b$，而不是只除以 $a$ 或 $b$：比 $3 : 5$ 表示 $8$ 份中占 $3$ 份，而不是 $5$ 份中占 $3$ 份。",
      ),
      (rng) => {
        const [a, b] = rng.pick([
          [2, 3],
          [3, 5],
          [4, 7],
          [1, 4],
          [5, 3],
          [7, 2],
          [3, 8],
          [5, 6],
        ] as const);
        const part = rng.int(2, 25);
        const context = rng.pick([
          ["red marbles to blue marbles", "红色弹珠与蓝色弹珠", "marbles", "颗弹珠", "red marbles", "红色弹珠", "blue marbles", "蓝色弹珠"],
          ["adults to children at a concert", "音乐会上成人与儿童", "people", "人", "adults", "成人", "children", "儿童"],
          [
            "flour to sugar by weight in a mix",
            "混合物中面粉与糖的重量",
            "grams",
            "克",
            "grams of flour",
            "克面粉",
            "grams of sugar",
            "克糖",
          ],
        ] as const);
        const askFirst = rng.bool();
        const total = (a + b) * part;
        const value = (askFirst ? a : b) * part;
        const [mine, other] = askFirst ? [a, b] : [b, a];
        const [name, nameZh, otherName, otherZh] = askFirst
          ? [context[4], context[5], context[6], context[7]]
          : [context[6], context[7], context[4], context[5]];
        return worked(
          [
            `The ratio of ${context[0]} is $${a} : ${b}$, and there are $${total}$ ${context[2]} in all. How many ${askFirst ? context[4] : context[6]} are there?`,
            `${context[1]}的比为 $${a} : ${b}$，一共有 $${total}$ ${context[3]}。${askFirst ? context[5] : context[7]}有多少？`,
          ],
          value,
          [
            [
              ["Count the parts", "数总份数"],
              [
                `The ratio $${a} : ${b}$ splits the total into $${a} + ${b} = ${a + b}$ equal parts.`,
                `比 $${a} : ${b}$ 把总量分成 $${a} + ${b} = ${a + b}$ 份相等的部分。`,
              ],
            ],
            [
              ["Find one part", "求一份"],
              ["Divide the total by the number of parts:", "用总量除以份数："],
              [`${total} \\div ${a + b} = ${part}`],
            ],
            [
              ["Take the share asked for", "取所求的份数"],
              [`The ${name} make up $${mine}$ of the parts:`, `${nameZh}占其中 $${mine}$ 份：`],
              [`${mine} \\times ${part} = ${value}`],
            ],
          ],
          [
            `The ${otherName} are $${other} \\times ${part} = ${other * part}$, and $${value} + ${other * part} = ${total}$, the total.`,
            `${otherZh}是 $${other} \\times ${part} = ${other * part}$，而 $${value} + ${other * part} = ${total}$，正是总量。`,
          ],
          [
            [other * part, `This is the number of ${otherName}, the other share.`, `这是${otherZh}的数量，即另一份。`],
            [
              Q.of(total * mine, other),
              `This takes $\\frac{${mine}}{${other}}$ of the total, but the ${name} are $${mine}$ parts out of $${a + b}$.`,
              `这里取了总量的 $\\frac{${mine}}{${other}}$，但${nameZh}是 $${a + b}$ 份中的 $${mine}$ 份。`,
            ],
            [part, `This is one part; the ${name} make up $${mine}$ parts.`, `这只是一份；${nameZh}占 $${mine}$ 份。`],
          ],
        );
      },
    ),
    kp(
      "chaining-ratios",
      t("Chaining ratios", "连比"),
      t(
        "If $A : B = p : q$ and $B : C = r : s$, rewrite both with the same number for $B$: multiply the first ratio by $r$ and the second by $q$. Then $A : B : C = pr : qr : qs$, and $A : C = pr : qs$.\n\n> **Watch out.** The shared quantity has to match before you combine: reading $A : C = p : s$ straight off the two ratios skips the step that gives $B$ the same number in both.",
        "若 $A : B = p : q$，$B : C = r : s$，就把两个比改写成 $B$ 对应同一个数：第一个比乘以 $r$，第二个比乘以 $q$。于是 $A : B : C = pr : qr : qs$，$A : C = pr : qs$。\n\n> **注意。** 合并之前，共同的量必须对应同一个数：直接从两个比读出 $A : C = p : s$，就跳过了让 $B$ 在两个比中取同一个数的那一步。",
      ),
      (rng) => {
        const p = rng.int(1, 9);
        const q = rng.int(1, 9);
        const r = rng.int(1, 9);
        const s = rng.int(1, 9);
        if (p === q && r === s) return manipulatingRatiosInVariousContexts.knowledgePoints[1]!.generate(rng);
        const c = rng.int(1, 6) * q * s;
        const a = Q.of(p * r * c, q * s);
        const sheep = Q.of(c * r, s).toLatex();
        return worked(
          [
            `On a farm, the ratio of goats to sheep is $${p} : ${q}$ and the ratio of sheep to cows is $${r} : ${s}$. If there are $${c}$ cows, how many goats are there?`,
            `在一个农场里，山羊与绵羊的比为 $${p} : ${q}$，绵羊与奶牛的比为 $${r} : ${s}$。如果有 $${c}$ 头奶牛，那么有多少只山羊？`,
          ],
          a,
          [
            [
              ["Find the sheep", "求绵羊的数量"],
              [
                `Sheep to cows is $${r} : ${s}$, so there are $\\frac{${r}}{${s}}$ as many sheep as cows:`,
                `绵羊与奶牛的比为 $${r} : ${s}$，所以绵羊数是奶牛数的 $\\frac{${r}}{${s}}$：`,
              ],
              [`${c} \\times \\frac{${r}}{${s}} = ${sheep}`],
            ],
            [
              ["Find the goats", "求山羊的数量"],
              [
                `Goats to sheep is $${p} : ${q}$, so there are $\\frac{${p}}{${q}}$ as many goats as sheep:`,
                `山羊与绵羊的比为 $${p} : ${q}$，所以山羊数是绵羊数的 $\\frac{${p}}{${q}}$：`,
              ],
              [`${sheep} \\times \\frac{${p}}{${q}} = ${a.toLatex()}`],
            ],
          ],
          [
            `Going back, $${a.toLatex()} \\times \\frac{${q}}{${p}} = ${sheep}$ sheep, and $${sheep} \\times \\frac{${s}}{${r}} = ${c}$ cows.`,
            `反过来算：$${a.toLatex()} \\times \\frac{${q}}{${p}} = ${sheep}$ 只绵羊，$${sheep} \\times \\frac{${s}}{${r}} = ${c}$ 头奶牛。`,
          ],
          [
            [
              Q.of(p * c, s),
              `This reads goats to cows as $${p} : ${s}$, skipping the sheep. Find the sheep first, then the goats.`,
              `这里把山羊与奶牛的比当成了 $${p} : ${s}$，跳过了绵羊。应先求绵羊，再求山羊。`,
            ],
            [
              Q.of(p * s * c, q * r),
              `This turns the sheep-to-cows ratio upside down: there are $\\frac{${r}}{${s}}$ as many sheep as cows, not $\\frac{${s}}{${r}}$.`,
              `这里把绵羊与奶牛的比弄颠倒了：绵羊数是奶牛数的 $\\frac{${r}}{${s}}$，不是 $\\frac{${s}}{${r}}$。`,
            ],
            [
              Q.of(c * (p + q), r + s),
              "This adds the terms of each ratio; ratios are chained by multiplying through the shared quantity.",
              "这里把每个比的两项相加了；连比要通过共同的量相乘。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A pancake batter uses $2$ cups of flour for every $3$ cups of milk, and you want $15$ cups of batter. The ratio says how the whole splits into equal parts.",
      "一种煎饼面糊每 $2$ 杯面粉配 $3$ 杯牛奶，你想做 $15$ 杯面糊。这个比告诉我们整体怎样分成相等的几份。",
    ],
    [
      "$2 : 3$ makes $5$ parts, so one part is $3$ cups: $6$ cups of flour and $9$ cups of milk, and $6 + 9 = 15$.",
      "$2 : 3$ 共 $5$ 份，每份 $3$ 杯：面粉 $6$ 杯，牛奶 $9$ 杯，$6 + 9 = 15$。",
    ],
    [
      "split a total in a given ratio, chain two ratios through a shared quantity, and find an amount after a ratio changes.",
      "按给定的比分配总量，通过共同的量把两个比连起来，并求比改变后的数量。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Units

const gram: Unit = { symbol: "g", size: Q.of(1), en: "grams", zh: "克" };
const metricMass: readonly Unit[] = [
  { symbol: "mg", size: Q.of(1, 1000), en: "milligrams", zh: "毫克" },
  { symbol: "cg", size: Q.of(1, 100), en: "centigrams", zh: "厘克" },
  gram,
  { symbol: "kg", size: Q.of(1000), en: "kilograms", zh: "千克" },
];
const pound: Unit = { symbol: "lb", size: Q.of(16), en: "pounds", zh: "磅" };
const customaryMass: readonly Unit[] = [
  { symbol: "oz", size: Q.of(1), en: "ounces", zh: "盎司" },
  pound,
  { symbol: "ton", size: Q.of(32000), en: "tons", zh: "短吨" },
];
const meter: Unit = { symbol: "m", size: Q.of(1), en: "meters", zh: "米" };
const metricLength: readonly Unit[] = [
  { symbol: "mm", size: Q.of(1, 1000), en: "millimeters", zh: "毫米" },
  { symbol: "cm", size: Q.of(1, 100), en: "centimeters", zh: "厘米" },
  meter,
  { symbol: "km", size: Q.of(1000), en: "kilometers", zh: "千米" },
];
const foot: Unit = { symbol: "ft", size: Q.of(12), en: "feet", zh: "英尺" };
const customaryLength: readonly Unit[] = [
  { symbol: "in", size: Q.of(1), en: "inches", zh: "英寸" },
  foot,
  { symbol: "yd", size: Q.of(36), en: "yards", zh: "码" },
];
const second: Unit = { symbol: "s", size: Q.of(1), en: "seconds", zh: "秒" };
const times: readonly Unit[] = [
  second,
  { symbol: "min", size: Q.of(60), en: "minutes", zh: "分钟" },
  { symbol: "h", size: Q.of(3600), en: "hours", zh: "小时" },
  { symbol: "d", size: Q.of(86400), en: "days", zh: "天" },
  { symbol: "wk", size: Q.of(604800), en: "weeks", zh: "周" },
];

/** unitConversionsUsingBaseUnitsOfMass converts between metric or customary units of mass. */
export const unitConversionsUsingBaseUnitsOfMass: TopicDef = topic(
  "unit-conversions-using-base-units-of-mass",
  t("Unit Conversions Using Base Units of Mass", "以基本单位换算质量单位"),
  t(
    "Convert between units of mass by going through a base unit: grams for metric units and ounces for customary units.",
    "通过基本单位换算质量单位：公制单位通过克，英制单位通过盎司。",
  ),
  ["two-step-unit-conversions", "converting-units-of-mass-to-larger-units"],
  ["6.RP.A.3.D", "HSN.Q.A.1"],
  [
    kp(
      "metric-mass",
      t("Metric units of mass", "公制质量单位"),
      t(
        "Every metric unit of mass is a power of ten times a gram: a milligram is $0.001$ g, a centigram $0.01$ g and a kilogram $1000$ g. Multiplying by the size of the old unit counts the grams; dividing by the size of the new unit counts how many new units those grams fill. For example, $2.5$ kg in centigrams: $2.5 \\times 1000 = 2500$ g, and $2500 \\div 0.01 = 250{,}000$ cg. Centigrams are much smaller, so the number grows.\n\n> **Watch out.** Do both steps. Stopping at grams, or dividing the starting amount by the new unit's size without first changing it to grams, gives the wrong number, and so does turning the factor upside down. Count the zeros carefully: one place too many is ten times too big.",
        "每个公制质量单位都是克的十的幂倍：毫克是 $0.001$ g，厘克是 $0.01$ g，千克是 $1000$ g。乘以原单位的大小，就数出了有多少克；除以新单位的大小，就数出这些克能凑成多少个新单位。例如把 $2.5$ kg 换算成厘克：$2.5 \\times 1000 = 2500$ g，$2500 \\div 0.01 = 250{,}000$ cg。厘克小得多，所以数值变大。\n\n> **注意。** 两步都要做。只换算到克就停下，或者没有先换成克就直接用原数除以新单位的大小，都会出错；把系数颠倒也不对。数零要仔细：多一位就大了十倍。",
      ),
      (rng) => convertProblem(rng, metricMass, gram, amountFor(rng)),
    ),
    kp(
      "customary-mass",
      t("Customary units of mass", "英制质量单位"),
      t(
        "In customary units, $1$ pound is $16$ ounces and $1$ ton is $2000$ pounds, so a ton is $2000 \\times 16 = 32{,}000$ ounces. Convert through ounces: multiply by the number of ounces in the starting unit, then divide by the number in the new unit. For example, $3$ tons is $3 \\times 32{,}000 = 96{,}000$ oz, and $96{,}000 \\div 16 = 6000$ lb.\n\n> **Watch out.** Going to a larger unit makes the number smaller, so multiplying there is a sign the factor is upside down. Do not stop at ounces when the question asks for pounds or tons.",
        "在英制单位中，$1$ 磅等于 $16$ 盎司，$1$ 短吨等于 $2000$ 磅，所以 $1$ 短吨等于 $2000 \\times 16 = 32{,}000$ 盎司。通过盎司换算：先乘以原单位含有的盎司数，再除以新单位含有的盎司数。例如 $3$ 短吨是 $3 \\times 32{,}000 = 96{,}000$ 盎司，$96{,}000 \\div 16 = 6000$ 磅。\n\n> **注意。** 换算成较大的单位，数值会变小；如果这时却在做乘法，说明系数颠倒了。题目问磅或短吨时，不要停在盎司。",
      ),
      (rng) =>
        convertProblem(rng, customaryMass, { ...customaryMass[0]! }, (from, to) => {
          const ratio = to.size.div(from.size);
          return ratio.sub(Q.one).sign() > 0
            ? ratio.mul(Q.of(rng.int(1, 40), rng.pick([1, 2, 4])))
            : Q.of(rng.int(1, 60), rng.pick([1, 2, 4]));
        }),
    ),
  ],
  [
    [
      "A recipe calls for $1.5$ kg of flour, but your kitchen scale only shows grams, and a second recipe gives sugar in centigrams. Rather than learning a factor for every pair of units, measure every unit in one base unit: grams for metric masses, ounces for customary ones.",
      "一份食谱要 $1.5$ kg 面粉，可你的厨房秤只显示克；另一份食谱又用厘克给出糖的量。与其为每一对单位记一个系数，不如把每个单位都用同一个基本单位来量：公制质量用克，英制质量用盎司。",
    ],
    [
      "$1.5 \\times 1000 = 1500$ g, and grams are smaller than kilograms, so the number should grow, and it does.",
      "$1.5 \\times 1000 = 1500$ g；克比千克小，所以数值应该变大，确实变大了。",
    ],
    [
      "convert any mass in two steps, multiplying by the size of the old unit to reach the base unit and dividing by the size of the new one, and check whether the number should get bigger or smaller.",
      "分两步换算任何质量：乘以原单位的大小得到基本单位，再除以新单位的大小，并检验数值应该变大还是变小。",
    ],
  ],
);

/** unitConversionsUsingBaseUnitsOfLength converts between metric or customary units of length. */
export const unitConversionsUsingBaseUnitsOfLength: TopicDef = topic(
  "unit-conversions-using-base-units-of-length",
  t("Unit Conversions Using Base Units of Length", "以基本单位换算长度单位"),
  t(
    "Convert between units of length by going through a base unit: meters for metric units and inches for customary units.",
    "通过基本单位换算长度单位：公制单位通过米，英制单位通过英寸。",
  ),
  ["two-step-unit-conversions", "converting-metric-units-of-length-to-larger-units"],
  ["6.RP.A.3.D", "HSN.Q.A.1"],
  [
    kp(
      "metric-length",
      t("Metric units of length", "公制长度单位"),
      t(
        "Metric lengths are powers of ten times a meter: $1$ mm is $0.001$ m, $1$ cm is $0.01$ m and $1$ km is $1000$ m. Converting from kilometers to millimeters therefore multiplies by $1000$ to reach meters and then divides by $0.001$, which is the same as multiplying by $1000$ again: $1000 \\times 1000 = 1{,}000{,}000$. For example, $0.4$ km is $0.4 \\times 1000 = 400$ m, and $400 \\div 0.001 = 400{,}000$ mm.\n\n> **Watch out.** Without the meter in between it is easy to use only one of the two factors, or to apply a factor the wrong way round. Check the direction: millimeters are smaller, so there must be more of them.",
        "公制长度单位是米的十的幂倍：$1$ mm 是 $0.001$ m，$1$ cm 是 $0.01$ m，$1$ km 是 $1000$ m。所以从千米换算到毫米，先乘以 $1000$ 得到米，再除以 $0.001$，也就是再乘以 $1000$：$1000 \\times 1000 = 1{,}000{,}000$。例如 $0.4$ km 是 $0.4 \\times 1000 = 400$ m，$400 \\div 0.001 = 400{,}000$ mm。\n\n> **注意。** 不经过米这一步，就容易只用了两个系数中的一个，或者把系数用反。检查方向：毫米更小，个数一定更多。",
      ),
      (rng) => convertProblem(rng, metricLength, meter, amountFor(rng)),
    ),
    kp(
      "customary-length",
      t("Customary units of length", "英制长度单位"),
      t(
        "In customary units, $1$ foot is $12$ inches and $1$ yard is $3$ feet, so a yard is $3 \\times 12 = 36$ inches. Convert through inches: multiply by the inches in the old unit, then divide by the inches in the new one. For example, $8$ yd is $8 \\times 36 = 288$ in, and $288 \\div 12 = 24$ ft. A larger unit gives a smaller number, so feet, being smaller than yards, give more.\n\n> **Watch out.** Stopping at inches answers a different question, and dividing by the old unit's size instead of multiplying turns the factor upside down. Compare the size of the answer with the starting number before you finish.",
        "在英制单位中，$1$ 英尺等于 $12$ 英寸，$1$ 码等于 $3$ 英尺，所以 $1$ 码等于 $3 \\times 12 = 36$ 英寸。通过英寸换算：先乘以原单位含有的英寸数，再除以新单位含有的英寸数。例如 $8$ 码是 $8 \\times 36 = 288$ 英寸，$288 \\div 12 = 24$ 英尺。单位越大，数值越小；英尺比码小，所以个数更多。\n\n> **注意。** 停在英寸就答非所问了；该乘原单位的大小却去除，就是把系数颠倒了。结束之前，把答案的大小和原来的数比一比。",
      ),
      (rng) =>
        convertProblem(rng, customaryLength, { ...customaryLength[0]! }, (from, to) => {
          const ratio = to.size.div(from.size);
          return ratio.sub(Q.one).sign() > 0
            ? ratio.mul(Q.of(rng.int(1, 40), rng.pick([1, 2, 4])))
            : Q.of(rng.int(1, 60), rng.pick([1, 2, 4]));
        }),
    ),
  ],
  [
    [
      "A trail map gives a hike as $2.4$ km, and your step counter wants the distance in centimeters. A direct factor between kilometers and centimeters is easy to get wrong, so measure every unit in one base unit: meters for metric lengths, inches for customary ones.",
      "一张步道地图标出一段路长 $2.4$ km，而计步器要用厘米输入距离。千米和厘米之间的直接系数很容易弄错，所以把每个单位都用同一个基本单位来量：公制长度用米，英制长度用英寸。",
    ],
    [
      "$2.4 \\times 1000 = 2400$ m, and $2400 \\div 0.01 = 240{,}000$ cm; centimeters are smaller, so there should be more of them, and there are.",
      "$2.4 \\times 1000 = 2400$ m，$2400 \\div 0.01 = 240{,}000$ cm；厘米更小，个数应该更多，确实更多。",
    ],
    [
      "convert any length through its base unit, multiplying by the size of the old unit and dividing by the size of the new one, and check that a larger unit gives a smaller number.",
      "通过基本单位换算任何长度：乘以原单位的大小，再除以新单位的大小，并检验单位越大、数值越小。",
    ],
  ],
);

/** unitConversionsUsingUnitsOfTime converts between seconds, minutes, hours, days and weeks. */
export const unitConversionsUsingUnitsOfTime: TopicDef = {
  ...topic(
    "unit-conversions-using-units-of-time",
    t("Unit Conversions Using Units of Time", "时间单位的换算"),
    t(
      "Convert between seconds, minutes, hours, days and weeks, through seconds, and convert rates per unit of time.",
      "通过秒在秒、分钟、小时、天和周之间换算，并换算单位时间内的比率。",
    ),
    ["two-step-unit-conversions", "converting-units-of-time-to-larger-units"],
    ["6.RP.A.3.D", "HSN.Q.A.1"],
    [
      kp(
        "converting-times",
        t("Converting between units of time", "时间单位之间的换算"),
        t(
          "Units of time are not powers of ten: $1$ minute is $60$ seconds, $1$ hour is $60 \\times 60 = 3600$ seconds, $1$ day is $24 \\times 3600 = 86{,}400$ seconds and $1$ week is $7$ days. Writing each unit in seconds turns any conversion into one multiplication and one division. For example, $3$ hours in minutes: $3 \\times 3600 = 10{,}800$ s, and $10{,}800 \\div 60 = 180$ min. Minutes are shorter than hours, so there are more of them.\n\n> **Watch out.** Stopping at seconds, or skipping the first step and dividing the starting number by the new unit's size, gives the wrong count; so does turning a factor upside down. Shifting the decimal point by habit does not work here, because these factors are not powers of ten.",
          "时间单位不是十的幂倍：$1$ 分钟是 $60$ 秒，$1$ 小时是 $60 \\times 60 = 3600$ 秒，$1$ 天是 $24 \\times 3600 = 86{,}400$ 秒，$1$ 周是 $7$ 天。把每个单位都写成秒，任何换算都只需要一次乘法和一次除法。例如把 $3$ 小时换算成分钟：$3 \\times 3600 = 10{,}800$ 秒，$10{,}800 \\div 60 = 180$ 分钟。分钟比小时短，所以个数更多。\n\n> **注意。** 停在秒，或者跳过第一步直接用原数除以新单位的大小，得到的个数都不对；把系数颠倒也不对。这里的系数不是十的幂，不能凭习惯移动小数点。",
        ),
        (rng) =>
          convertProblem(rng, times, second, (from, to) => {
            const ratio = to.size.div(from.size);
            return ratio.sub(Q.one).sign() > 0
              ? ratio.mul(Q.of(rng.int(1, 30), rng.pick([1, 2, 4])))
              : Q.of(rng.int(1, 40), rng.pick([1, 2]));
          }),
      ),
      kp(
        "converting-a-rate-per-time",
        t("Converting a rate per unit of time", "换算单位时间的比率"),
        t(
          "A rate such as liters per minute tells how much flows in one unit of time. A longer unit of time lets more flow, so the rate moves the same way as the time unit, the opposite of a plain conversion: there are $60$ minutes in an hour, so $3$ liters per minute is $3 \\times 60 = 180$ liters per hour. Multiply by the number of small units in the large one when going to the larger time unit, and divide when going to the smaller one.\n\n> **Watch out.** Dividing when you go to a longer time unit gives a rate that is too small; ask whether more or less water flows in the new unit of time. Multiply by the factor once, not by its square, and do not just copy the given rate.",
          "像每分钟多少升这样的比率，表示一个单位时间里流过多少。时间单位越长，流过的就越多，所以比率与时间单位同向变化，这和普通的单位换算正好相反：$1$ 小时有 $60$ 分钟，所以每分钟 $3$ 升就是每小时 $3 \\times 60 = 180$ 升。换算到较大的时间单位时，乘以大单位中所含小单位的个数；换算到较小的时间单位时，就除以这个数。\n\n> **注意。** 换算到更长的时间单位时如果做了除法，比率就太小了；先想一想，在新的时间单位里流过的水是更多还是更少。系数只乘一次，不要乘它的平方，也不要照抄已知的比率。",
        ),
        (rng) => {
          const [small, big, factor] = rng.pick([
            ["minute", "hour", 60],
            ["hour", "day", 24],
            ["day", "week", 7],
            ["second", "minute", 60],
          ] as const);
          const zh: Record<string, string> = { minute: "分钟", hour: "小时", day: "天", second: "秒", week: "周" };
          const r = Q.of(rng.int(1, 40), rng.pick([1, 2, 4]));
          const toBig = rng.bool();
          const given = toBig ? r : r.mul(Q.of(factor));
          const value = toBig ? r.mul(Q.of(factor)) : r;
          const [fromU, toU] = toBig ? [small, big] : [big, small];
          const an = (u: string) => (u === "hour" ? "an" : "a");
          return worked(
            [
              `A pump moves $${dec(given)}$ liters of water per ${fromU}. How many liters does it move per ${toU}?`,
              `一台水泵每${zh[fromU]}抽水 $${dec(given)}$ 升。它每${zh[toU]}抽水多少升？`,
            ],
            value,
            [
              [
                ["Compare the time units", "比较时间单位"],
                [
                  `There are $${factor}$ ${small}s in ${an(big)} ${big}, so one ${toU} is ${toBig ? `$${factor}$ times as long as one ${fromU}` : `$\\frac{1}{${factor}}$ of one ${fromU}`}.`,
                  `$1$ ${zh[big]}有 $${factor}$ ${zh[small]}，所以 $1$ ${zh[toU]}${toBig ? `是 $1$ ${zh[fromU]}的 $${factor}$ 倍` : `是 $1$ ${zh[fromU]}的 $\\frac{1}{${factor}}$`}。`,
                ],
              ],
              [
                ["Scale the rate", "换算比率"],
                [
                  `In ${toBig ? "the longer" : "the shorter"} time the pump moves ${toBig ? `$${factor}$ times as much` : `$\\frac{1}{${factor}}$ as much`} water, so ${toBig ? "multiply" : "divide"} by $${factor}$:`,
                  `在${toBig ? "更长" : "更短"}的时间里，水泵抽的水是原来的${toBig ? ` $${factor}$ 倍` : ` $\\frac{1}{${factor}}$`}，所以${toBig ? "乘以" : "除以"} $${factor}$：`,
                ],
                [`${dec(given)} ${toBig ? "\\times" : "\\div"} ${factor} = ${dec(value)}`],
              ],
            ],
            [
              `The pump moves $${dec(value)}$ liters per ${toU}. ${toBig ? `A ${big} is longer than ${an(small)} ${small}, so the rate per ${big} should be the larger number` : `${an(small) === "an" ? "An" : "A"} ${small} is shorter than ${an(big)} ${big}, so the rate per ${small} should be the smaller number`}, and it is. Going back: $${dec(value)} ${toBig ? "\\div" : "\\times"} ${factor} = ${dec(given)}$.`,
              `水泵每${zh[toU]}抽水 $${dec(value)}$ 升。${toBig ? `${zh[big]}比${zh[small]}长，所以每${zh[big]}的比率应该是较大的数` : `${zh[small]}比${zh[big]}短，所以每${zh[small]}的比率应该是较小的数`}，确实如此。反过来算：$${dec(value)} ${toBig ? "\\div" : "\\times"} ${factor} = ${dec(given)}$。`,
            ],
            [
              [
                toBig ? given.div(Q.of(factor)) : given.mul(Q.of(factor)),
                toBig
                  ? `This divides by $${factor}$, but more water flows in ${an(big)} ${big} than in ${an(small)} ${small}, so the rate must grow.`
                  : `This multiplies by $${factor}$, but less water flows in ${an(small)} ${small} than in ${an(big)} ${big}, so the rate must shrink.`,
                toBig
                  ? `这里除以了 $${factor}$；可是 $1$ ${zh[big]}里流过的水比 $1$ ${zh[small]}多，比率应该变大。`
                  : `这里乘以了 $${factor}$；可是 $1$ ${zh[small]}里流过的水比 $1$ ${zh[big]}少，比率应该变小。`,
              ],
              [
                given,
                `This copies the given rate; a rate per ${fromU} is not the same as a rate per ${toU}.`,
                `这里照抄了已知的比率；每${zh[fromU]}的比率不等于每${zh[toU]}的比率。`,
              ],
              [
                given.mul(Q.of(factor * factor)),
                `This multiplies by $${factor}$ twice; the time unit changes by the factor only once${toBig ? "" : ", and here the rate should be divided"}.`,
                `这里乘了两次 $${factor}$；时间单位只变了一次这个倍数${toBig ? "" : "，而且这里应该做除法"}。`,
              ],
            ],
            { form: "decimal" },
          );
        },
      ),
    ],
  ),
  intro: introduced(
    [
      "A film runs $2.5$ hours and you want its length in minutes; a tap drips $3$ liters per minute and you want liters per hour. The steps between time units are $60$, $60$, $24$ and $7$, not powers of ten, so it pays to work through one base unit, the second.",
      "一部电影长 $2.5$ 小时，你想知道它有多少分钟；一个水龙头每分钟滴 $3$ 升，你想知道每小时多少升。相邻时间单位之间是 $60$、$60$、$24$ 和 $7$ 倍，不是十的幂，所以最好通过一个基本单位“秒”来换算。",
    ],
    [
      "$2.5 \\times 3600 = 9000$ s and $9000 \\div 60 = 150$ min, more minutes than hours; a longer time holds more water, so $3 \\times 60 = 180$ liters per hour.",
      "$2.5 \\times 3600 = 9000$ 秒，$9000 \\div 60 = 150$ 分钟，分钟数比小时数多；时间越长流过的水越多，所以每小时 $3 \\times 60 = 180$ 升。",
    ],
    [
      "convert between seconds, minutes, hours, days and weeks through seconds, and convert a rate per unit of time, deciding first whether the number should get bigger or smaller.",
      "通过秒在秒、分钟、小时、天和周之间换算，并换算单位时间的比率，每次先判断数值应该变大还是变小。",
    ],
  ),
};

/** convertingUnitsOfAreaToLargerUnits converts square units to larger square units by dividing by the squared factor. */
export const convertingUnitsOfAreaToLargerUnits: TopicDef = {
  ...topic(
    "converting-units-of-area-to-larger-units",
    t("Converting Units of Area to Larger Units", "把面积单位换算成较大的单位"),
    t(
      "Convert areas to larger square units by dividing by the square of the length conversion factor.",
      "用长度换算因子的平方去除，把面积换算成较大的平方单位。",
    ),
    ["converting-units-of-area"],
    ["HSN.Q.A.1", "6.RP.A.3.D"],
    [
      kp(
        "metric-areas",
        t("Metric units of area", "公制面积单位"),
        t(
          "A square meter is $100$ cm by $100$ cm, so it holds $100$ rows of $100$ square centimeters: $1 \\text{ m}^2 = 100^2 = 10{,}000 \\text{ cm}^2$. To change square centimeters to square meters, count how many groups of $10{,}000$ there are, so divide by $10{,}000$; likewise $1 \\text{ km}^2 = 1000^2 = 1{,}000{,}000 \\text{ m}^2$. For example, $35{,}000 \\text{ cm}^2 \\div 10{,}000 = 3.5 \\text{ m}^2$.\n\n> **Watch out.** Dividing by the length factor, $100$, forgets that a square has two sides; dividing by it squared is right. Multiplying makes the number bigger, but a larger unit needs fewer of itself. Count the zeros of the squared factor carefully.",
          "$1$ 平方米是 $100$ cm 乘 $100$ cm，里面有 $100$ 行、每行 $100$ 个平方厘米：$1 \\text{ m}^2 = 100^2 = 10{,}000 \\text{ cm}^2$。把平方厘米换算成平方米，就是数一数有多少个 $10{,}000$，所以除以 $10{,}000$；同理 $1 \\text{ km}^2 = 1000^2 = 1{,}000{,}000 \\text{ m}^2$。例如 $35{,}000 \\text{ cm}^2 \\div 10{,}000 = 3.5 \\text{ m}^2$。\n\n> **注意。** 只除以长度系数 $100$，就忘了正方形有两条边；要除以它的平方。做乘法会让数值变大，但单位越大，需要的个数越少。平方后的系数要仔细数零。",
        ),
        (rng) => {
          const [from, to, f, toZh] = rng.pick([
            ["cm", "m", 100, "平方米"],
            ["mm", "cm", 10, "平方厘米"],
            ["m", "km", 1000, "平方千米"],
            ["mm", "m", 1000, "平方米"],
          ] as const);
          const amount = Q.of(rng.int(1, 99) * f * rng.pick([1, 10, 100]), rng.pick([1, 10]));
          const value = amount.div(Q.of(f * f));
          return worked(
            [
              `A region has an area of $${dec(amount)} \\text{ ${from}}^2$. What is its area in square ${{ cm: "centimeters", m: "meters", km: "kilometers", mm: "millimeters" }[to]}?`,
              `一个区域的面积为 $${dec(amount)} \\text{ ${from}}^2$。它的面积是多少${toZh}？`,
            ],
            value,
            areaWalk(from, to, f, amount, value),
            [
              `The area is $${dec(value)} \\text{ ${to}}^2$. The new unit is larger, so the number should get smaller, and it does. Going back: $${dec(value)} \\times ${dec(Q.of(f * f))} = ${dec(amount)}$.`,
              `面积是 $${dec(value)} \\text{ ${to}}^2$。新单位更大，数值应该变小，确实变小了。反过来算：$${dec(value)} \\times ${dec(Q.of(f * f))} = ${dec(amount)}$。`,
            ],
            [
              ...areaSlips(f, amount),
              [
                amount.div(Q.of(f * f * 10)),
                `This divides by $${dec(Q.of(f * f * 10))}$, ten times $${f}^2$: a zero too many was counted in the squared factor.`,
                `这里除以了 $${dec(Q.of(f * f * 10))}$，是 $${f}^2$ 的 $10$ 倍：平方后的系数多数了一个零。`,
              ],
            ],
            { form: "decimal", unit: `${to}^2` },
          );
        },
      ),
      kp(
        "customary-areas",
        t("Customary units of area", "英制面积单位"),
        t(
          "Since $1$ ft $= 12$ in, a square foot holds $12$ rows of $12$ square inches, so it is $12^2 = 144$ square inches; since $1$ yd $= 3$ ft, a square yard is $3^2 = 9$ square feet, and $36^2 = 1296$ square inches. Divide by these squared factors to convert to the larger unit. For example, a floor of $180 \\text{ ft}^2$ is $180 \\div 9 = 20 \\text{ yd}^2$.\n\n> **Watch out.** Dividing by the length factor alone, such as $3$ instead of $9$, forgets that area has two dimensions, and doubling the factor is not squaring it. Multiplying gives a bigger number, which cannot be right for a larger unit.",
          "由于 $1$ ft $= 12$ in，$1$ 平方英尺里有 $12$ 行、每行 $12$ 个平方英寸，即 $12^2 = 144$ 平方英寸；由于 $1$ yd $= 3$ ft，$1$ 平方码是 $3^2 = 9$ 平方英尺，也是 $36^2 = 1296$ 平方英寸。换算成较大的单位时除以这些平方后的系数。例如 $180 \\text{ ft}^2$ 的地板是 $180 \\div 9 = 20 \\text{ yd}^2$。\n\n> **注意。** 只除以长度系数（比如除以 $3$ 而不是 $9$），就忘了面积有两个方向；把系数乘以 $2$ 也不是平方。做乘法会得到更大的数，对较大的单位来说不可能对。",
        ),
        (rng) => {
          const [from, to, f, toEn, toZh] = rng.pick([
            ["in", "ft", 12, "feet", "平方英尺"],
            ["ft", "yd", 3, "yards", "平方码"],
            ["in", "yd", 36, "yards", "平方码"],
          ] as const);
          const value = Q.of(rng.int(1, 60), rng.pick([1, 2, 4]));
          const amount = value.mul(Q.of(f * f));
          return worked(
            [
              `A floor has an area of $${dec(amount)} \\text{ ${from}}^2$. What is its area in square ${toEn}?`,
              `一块地板的面积为 $${dec(amount)} \\text{ ${from}}^2$。它的面积是多少${toZh}？`,
            ],
            value,
            areaWalk(from, to, f, amount, value),
            [
              `The area is $${dec(value)} \\text{ ${to}}^2$. Square ${toEn} are larger, so the number should get smaller, and it does. Going back: $${dec(value)} \\times ${dec(Q.of(f * f))} = ${dec(amount)}$.`,
              `面积是 $${dec(value)} \\text{ ${to}}^2$。${toZh}更大，数值应该变小，确实变小了。反过来算：$${dec(value)} \\times ${dec(Q.of(f * f))} = ${dec(amount)}$。`,
            ],
            [
              ...areaSlips(f, amount),
              [
                amount.div(Q.of(2 * f)),
                `This divides by $2 \\times ${f} = ${2 * f}$; doubling the length factor is not squaring it, and $${f}^2 = ${f * f}$.`,
                `这里除以了 $2 \\times ${f} = ${2 * f}$；把长度系数乘以 $2$ 不是平方，$${f}^2 = ${f * f}$。`,
              ],
            ],
            { form: "decimal", unit: `${to}^2` },
          );
        },
      ),
    ],
  ),
  intro: introduced(
    [
      "A tiler has covered a floor with $90{,}000$ tiles, each one square centimeter, and the shop prices flooring by the square meter. A square meter is $100$ cm on each side, so it is filled by $100$ rows of $100$ square centimeters, $10{,}000$ in all, not $100$.",
      "一位铺砖工用 $90{,}000$ 块边长 $1$ 厘米的小砖铺满了一块地面，而商店按平方米给地板定价。$1$ 平方米边长 $100$ cm，所以由 $100$ 行、每行 $100$ 个平方厘米铺满，一共 $10{,}000$ 个，而不是 $100$ 个。",
    ],
    [
      "$90{,}000 \\div 10{,}000 = 9 \\text{ m}^2$, a smaller number for the larger unit, and $9 \\times 10{,}000 = 90{,}000$ brings back the area.",
      "$90{,}000 \\div 10{,}000 = 9 \\text{ m}^2$，单位更大，数值更小；$9 \\times 10{,}000 = 90{,}000$ 又回到原来的面积。",
    ],
    [
      "change an area to a larger square unit by dividing by the square of the length factor, in metric and customary units, and check by multiplying back.",
      "在公制和英制单位中，用长度系数的平方去除，把面积换算成较大的平方单位，并乘回去检验。",
    ],
  ),
};

/** convertingBetweenMixedUnitsContainingSquares converts rates per square unit and accelerations. */
export const convertingBetweenMixedUnitsContainingSquares = topic(
  "converting-between-mixed-units-containing-squares",
  t("Converting Between Mixed Units Containing Squares", "换算含平方的复合单位"),
  t(
    "Convert compound units with a squared unit, such as dollars per square foot or meters per second squared.",
    "换算含平方单位的复合单位，比如每平方英尺多少美元或米每二次方秒。",
  ),
  ["converting-units-of-area-to-larger-units", "units-of-rates-of-change"],
  ["HSN.Q.A.1"],
  [
    kp(
      "per-square-unit",
      t("Rates per square unit", "每平方单位的比率"),
      t(
        "A price per square unit grows when the unit grows: a square yard is $9$ square feet, so a cost of $\\$4$ per square foot is $\\$36$ per square yard. Multiply by the number of small square units in one large square unit.\n\n> **Watch out.** The price moves the same way as the unit, so a larger square unit costs more. Use the squared factor, $9$ between square yards and square feet, not the length factor $3$.",
        "单位变大时，每平方单位的价格也变大：$1$ 平方码是 $9$ 平方英尺，所以每平方英尺 $\\$4$ 就是每平方码 $\\$36$。乘以一个大平方单位中所含小平方单位的个数。\n\n> **注意。** 价格与单位同向变化，平方单位越大价格越高。要用平方后的系数，平方码与平方英尺之间是 $9$，不是长度系数 $3$。",
      ),
      (rng) => {
        const [small, big, f, smallZh, bigZh] = rng.pick([
          ["square foot", "square yard", 9, "平方英尺", "平方码"],
          ["square centimeter", "square meter", 10000, "平方厘米", "平方米"],
          ["square inch", "square foot", 144, "平方英寸", "平方英尺"],
        ] as const);
        const rate = Q.of(rng.int(1, 40), rng.pick([1, 4, 100]));
        const toBig = rng.bool();
        const given = toBig ? rate : rate.mul(Q.of(f));
        const value = toBig ? rate.mul(Q.of(f)) : rate;
        const side = Math.round(Math.sqrt(f));
        return worked(
          [
            `A material costs $\\$${dec(given)}$ per ${toBig ? small : big}. What is the cost per ${toBig ? big : small}, in dollars?`,
            `一种材料每${toBig ? smallZh : bigZh} $\\$${dec(given)}$。每${toBig ? bigZh : smallZh}多少美元？`,
          ],
          value,
          [
            [
              ["Compare the square units", "比较平方单位"],
              toBig
                ? [
                    `One ${big} is $${f}$ ${small}s, so it holds $${f}$ times as much material as one ${small}.`,
                    `$1$ ${bigZh}等于 $${f}$ ${smallZh}，所以它的材料是 $1$ ${smallZh}的 $${f}$ 倍。`,
                  ]
                : [
                    `One ${small} is $\\frac{1}{${f}}$ of a ${big}, so it holds $\\frac{1}{${f}}$ as much material.`,
                    `$1$ ${smallZh}是 $1$ ${bigZh}的 $\\frac{1}{${f}}$，所以材料也只有它的 $\\frac{1}{${f}}$。`,
                  ],
            ],
            [
              ["Scale the price", "换算价格"],
              toBig
                ? ["More material costs more, so multiply:", "材料越多费用越高，所以相乘："]
                : ["Less material costs less, so divide:", "材料越少费用越低，所以相除："],
              [`${dec(given)} ${toBig ? "\\times" : "\\div"} ${f} = ${dec(value)}`],
            ],
          ],
          [
            `Going back, $${dec(value)} ${toBig ? "\\div" : "\\times"} ${f} = ${dec(given)}$, the given price.`,
            `反过来算：$${dec(value)} ${toBig ? "\\div" : "\\times"} ${f} = ${dec(given)}$，正是已知的价格。`,
          ],
          [
            toBig
              ? [
                  given.div(Q.of(f)),
                  `This divides by $${f}$; a larger square unit holds more material, so it costs more.`,
                  `这里除以了 $${f}$；平方单位越大，材料越多，价格应该越高。`,
                ]
              : [
                  given.mul(Q.of(f)),
                  `This multiplies by $${f}$; a smaller square unit holds less material, so it costs less.`,
                  `这里乘以了 $${f}$；平方单位越小，材料越少，价格应该越低。`,
                ],
            [
              toBig ? given.mul(Q.of(side)) : given.div(Q.of(side)),
              `This uses the length factor $${side}$; the square unit is $${side}^2 = ${f}$ times as large.`,
              `这里用了长度系数 $${side}$；平方单位相差 $${side}^2 = ${f}$ 倍。`,
            ],
          ],
          { form: "decimal" },
        );
      },
    ),
    kp(
      "accelerations",
      t("Units of acceleration", "加速度的单位"),
      t(
        "Acceleration is measured in units such as $\\text{m}/\\text{s}^2$: length divided by time squared. Convert the length and the squared time separately. Since $1 \\text{ min} = 60 \\text{ s}$, $1 \\text{ min}^2 = 3600 \\text{ s}^2$, so $2 \\text{ m}/\\text{s}^2 = 2 \\cdot 3600 = 7200 \\text{ m}/\\text{min}^2$.\n\n> **Watch out.** Only the time is squared: change minutes squared with $60^2 = 3600$, but change the length with its plain factor, such as $100$ for centimeters.",
        "加速度用 $\\text{m}/\\text{s}^2$ 这样的单位表示：长度除以时间的平方。分别换算长度和时间的平方。由于 $1 \\text{ min} = 60 \\text{ s}$，$1 \\text{ min}^2 = 3600 \\text{ s}^2$，所以 $2 \\text{ m}/\\text{s}^2 = 2 \\cdot 3600 = 7200 \\text{ m}/\\text{min}^2$。\n\n> **注意。** 只有时间是平方的：分钟的平方用 $60^2 = 3600$ 换算，长度则用它本身的系数，比如换成厘米乘以 $100$。",
      ),
      (rng) => {
        const a = Q.of(rng.int(1, 30), rng.pick([1, 2, 10]));
        const kind = rng.pick(["min", "cm", "km-min"] as const);
        const value = kind === "min" ? a.mul(Q.of(3600)) : kind === "cm" ? a.mul(Q.of(100)) : a.mul(Q.of(3600, 1000));
        const target = kind === "min" ? "\\text{m}/\\text{min}^2" : kind === "cm" ? "\\text{cm}/\\text{s}^2" : "\\text{km}/\\text{min}^2";
        const square: Walk = [
          ["Square the time factor", "时间系数平方"],
          [
            "$1 \\text{ min} = 60 \\text{ s}$, so $1 \\text{ min}^2 = 60^2 = 3600 \\text{ s}^2$.",
            "$1 \\text{ min} = 60 \\text{ s}$，所以 $1 \\text{ min}^2 = 60^2 = 3600 \\text{ s}^2$。",
          ],
        ];
        const walk: Walk[] =
          kind === "cm"
            ? [
                [
                  ["Convert the length", "换算长度"],
                  [
                    "$1 \\text{ m} = 100 \\text{ cm}$, so the length part is multiplied by $100$:",
                    "$1 \\text{ m} = 100 \\text{ cm}$，所以长度部分乘以 $100$：",
                  ],
                  [`${dec(a)} \\times 100 = ${dec(value)}`],
                ],
                [
                  ["Keep the time unit", "时间单位不变"],
                  ["The time unit is still seconds squared, so nothing else changes.", "时间单位仍是秒的平方，其余不变。"],
                ],
              ]
            : kind === "min"
              ? [
                  square,
                  [
                    ["Scale the acceleration", "换算加速度"],
                    [
                      "A minute squared is $3600$ seconds squared, so the number is $3600$ times as large:",
                      "$1$ 分钟的平方是 $3600$ 秒的平方，所以数值变为 $3600$ 倍：",
                    ],
                    [`${dec(a)} \\times 3600 = ${dec(value)}`],
                  ],
                ]
              : [
                  square,
                  [
                    ["Convert both parts", "换算两部分"],
                    [
                      "Multiply by $3600$ for the time, and divide by $1000$ to change meters to kilometers:",
                      "乘以 $3600$ 换算时间，再除以 $1000$ 把米换成千米：",
                    ],
                    [`${dec(a)} \\times 3600 \\div 1000 = ${dec(value)}`],
                  ],
                ];
        const back = kind === "cm" ? "\\div 100" : kind === "min" ? "\\div 3600" : "\\times 1000 \\div 3600";
        return worked(
          [
            `An object accelerates at $${dec(a)} \\text{ m}/\\text{s}^2$. What is its acceleration in $${target}$?`,
            `一个物体的加速度为 $${dec(a)} \\text{ m}/\\text{s}^2$。用 $${target}$ 表示，它的加速度是多少？`,
          ],
          value,
          walk,
          [
            `Going back, $${dec(value)} ${back} = ${dec(a)}$, the given acceleration in meters per second squared.`,
            `反过来算：$${dec(value)} ${back} = ${dec(a)}$，正是已知的以米每二次方秒为单位的加速度。`,
          ],
          [
            kind === "cm"
              ? [
                  a.mul(Q.of(10000)),
                  "This squares the length factor; only the time is squared, so multiply by $100$ once.",
                  "这里把长度系数也平方了；只有时间是平方的，所以只乘一次 $100$。",
                ]
              : [
                  a.mul(Q.of(60)),
                  "This uses $60$; the time unit is squared, so the factor is $60^2 = 3600$.",
                  "这里用了 $60$；时间单位是平方的，所以系数是 $60^2 = 3600$。",
                ],
            kind === "km-min"
              ? [
                  a.mul(Q.of(60, 1000)),
                  "This uses $60$ for the squared minutes; the factor is $60^2 = 3600$.",
                  "这里对分钟的平方只用了 $60$；系数应是 $60^2 = 3600$。",
                ]
              : kind === "cm"
                ? [
                    a.div(Q.of(100)),
                    "This divides by $100$; centimeters are smaller than meters, so there are more of them.",
                    "这里除以了 $100$；厘米比米小，所以个数更多。",
                  ]
                : [
                    a.div(Q.of(100)),
                    "This divides by $100$, but no unit here changes by $100$; a minute squared is $3600$ seconds squared.",
                    "这里除以了 $100$，但这里没有哪个单位相差 $100$ 倍；$1$ 分钟的平方是 $3600$ 秒的平方。",
                  ],
            [
              a.mul(Q.of(3600 * 1000)),
              kind === "cm"
                ? "This uses the factors for minutes and kilometers; only the length changes, from meters to centimeters."
                : kind === "min"
                  ? "This also multiplies by $1000$, but the length stays in meters."
                  : "This multiplies by $1000$; kilometers are larger than meters, so divide by $1000$.",
              kind === "cm"
                ? "这里用了分钟和千米的系数；只有长度变了，从米换成厘米。"
                : kind === "min"
                  ? "这里还乘了 $1000$，但长度仍然用米。"
                  : "这里乘了 $1000$；千米比米大，应该除以 $1000$。",
            ],
          ],
          { form: "decimal" },
        );
      },
    ),
  ],
  [
    [
      "Carpet costs $\\$4$ per square foot, and the store lists prices per square yard. A square yard is $3$ feet by $3$ feet, so it holds $9$ square feet of carpet.",
      "地毯每平方英尺 $\\$4$，而商店按每平方码标价。$1$ 平方码是 $3$ 英尺乘 $3$ 英尺，所以能铺 $9$ 平方英尺的地毯。",
    ],
    [
      "$4 \\times 9 = 36$ dollars per square yard, and $36 \\div 9 = 4$ returns the price per square foot.",
      "每平方码 $4 \\times 9 = 36$ 美元，$36 \\div 9 = 4$ 又回到每平方英尺的价格。",
    ],
    [
      "convert prices per square unit with the squared factor, and convert accelerations, where only the time is squared.",
      "用平方后的系数换算每平方单位的价格，并换算加速度，其中只有时间是平方的。",
    ],
  ],
);

/** density relates mass, volume and density. */
export const density = topic(
  "density",
  t("Density", "密度"),
  t(
    "Use density, mass per unit volume, to find the density, mass or volume of an object.",
    "利用密度（单位体积的质量）求物体的密度、质量或体积。",
  ),
  ["volumes-of-rectangular-solids", "units-in-formulas"],
  ["HSG.MG.A.2", "HSN.Q.A.1"],
  [
    kp(
      "finding-density",
      t("Finding density", "求密度"),
      t(
        "Density is mass divided by volume: $\\rho = \\frac{m}{V}$. Its unit combines the two, such as grams per cubic centimeter. For a block, find the volume first by multiplying its three dimensions, then divide the mass by it.\n\n> **Watch out.** Divide the mass by the volume, not the volume by the mass, and use all three dimensions: the area of one face is not the volume.",
        "密度等于质量除以体积：$\\rho = \\frac{m}{V}$。它的单位由两者组合而成，比如克每立方厘米。对于长方体块，先把三个尺寸相乘求出体积，再用质量除以体积。\n\n> **注意。** 是质量除以体积，不是体积除以质量；而且三个尺寸都要用上，一个面的面积不是体积。",
      ),
      (rng) => {
        const [l, w, h] = [rng.int(2, 10), rng.int(2, 10), rng.int(1, 6)];
        const rho = Q.of(rng.int(2, 120), 10);
        const V = l * w * h;
        const m = rho.mul(Q.of(V));
        return worked(
          [
            `A block measures $${l}$ cm by $${w}$ cm by $${h}$ cm and has a mass of $${dec(m)}$ grams. What is its density, in grams per cubic centimeter?`,
            `一个块体的尺寸为 $${l}$ cm 乘 $${w}$ cm 乘 $${h}$ cm，质量为 $${dec(m)}$ 克。它的密度是多少克每立方厘米？`,
          ],
          rho,
          [
            [
              ["Find the volume", "求体积"],
              ["Multiply the three dimensions:", "把三个尺寸相乘："],
              [`V = ${l} \\times ${w} \\times ${h} = ${V} \\text{ cm}^3`],
            ],
            [
              ["Divide the mass by the volume", "用质量除以体积"],
              ["Density is mass per unit volume:", "密度是单位体积的质量："],
              [`\\rho = \\frac{${dec(m)}}{${V}} = ${dec(rho)} \\text{ g}/\\text{cm}^3`],
            ],
          ],
          [
            `Going back, $${dec(rho)} \\times ${V} = ${dec(m)}$ grams, the given mass.`,
            `反过来算：$${dec(rho)} \\times ${V} = ${dec(m)}$ 克，正是已知的质量。`,
          ],
          [
            [
              Q.of(V).div(m),
              "This divides the volume by the mass; density is mass divided by volume.",
              "这里用体积除以质量；密度是质量除以体积。",
            ],
            [
              m.div(Q.of(l * w)),
              `This divides by the area of one face, $${l} \\times ${w}$; the volume also needs the height $${h}$.`,
              `这里除以的是一个面的面积 $${l} \\times ${w}$；体积还要乘上高 $${h}$。`,
            ],
            [m.div(Q.of(l + w + h)), "This adds the dimensions; the volume is their product.", "这里把三个尺寸相加了；体积是它们的乘积。"],
          ],
          { form: "decimal" },
        );
      },
    ),
    kp(
      "mass-or-volume-from-density",
      t("Mass or volume from density", "由密度求质量或体积"),
      t(
        "Rearranging $\\rho = \\frac{m}{V}$ gives $m = \\rho V$ and $V = \\frac{m}{\\rho}$. Check the units: kilograms per cubic meter times cubic meters gives kilograms, and dividing kilograms by kilograms per cubic meter gives cubic meters.\n\n> **Watch out.** Let the units decide whether to multiply or divide. A mass comes from density times volume; a volume comes from mass divided by density, never density divided by mass.",
        "把 $\\rho = \\frac{m}{V}$ 变形得 $m = \\rho V$，$V = \\frac{m}{\\rho}$。检查单位：千克每立方米乘以立方米得到千克，千克除以千克每立方米得到立方米。\n\n> **注意。** 用单位来判断该乘还是该除。质量等于密度乘以体积；体积等于质量除以密度，绝不是密度除以质量。",
      ),
      (rng) => {
        const rho = rng.int(2, 30) * 50;
        const V = Q.of(rng.int(1, 40), rng.pick([1, 2, 10]));
        const m = Q.of(rho).mul(V);
        const askMass = rng.bool();
        return askMass
          ? worked(
              [
                `A liquid has a density of $${rho}$ kilograms per cubic meter. What is the mass, in kilograms, of $${dec(V)}$ cubic meters of it?`,
                `一种液体的密度为 $${rho}$ 千克每立方米。$${dec(V)}$ 立方米这种液体的质量是多少千克？`,
              ],
              m,
              [
                [
                  ["Choose the formula", "选择公式"],
                  [
                    "Kilograms per cubic meter times cubic meters gives kilograms, so $m = \\rho V$.",
                    "千克每立方米乘以立方米得到千克，所以 $m = \\rho V$。",
                  ],
                ],
                [
                  ["Multiply", "相乘"],
                  ["Substitute the density and the volume:", "代入密度和体积："],
                  [`m = ${rho} \\times ${dec(V)} = ${dec(m)}`],
                ],
              ],
              [
                `Going back, $\\frac{${dec(m)}}{${dec(V)}} = ${rho}$ kilograms per cubic meter, the given density.`,
                `反过来算：$\\frac{${dec(m)}}{${dec(V)}} = ${rho}$ 千克每立方米，正是已知的密度。`,
              ],
              [
                [
                  Q.of(rho).div(V),
                  "This divides the density by the volume; a mass is density times volume.",
                  "这里用密度除以体积；质量等于密度乘以体积。",
                ],
                [
                  V.div(Q.of(rho)),
                  "This divides the volume by the density; a mass is density times volume.",
                  "这里用体积除以密度；质量等于密度乘以体积。",
                ],
                [
                  Q.of(rho),
                  "This is the density, the mass of one cubic meter; multiply it by the volume.",
                  "这是密度，即 $1$ 立方米的质量；还要乘以体积。",
                ],
              ],
              { form: "decimal" },
            )
          : worked(
              [
                `A liquid has a density of $${rho}$ kilograms per cubic meter. What volume, in cubic meters, does $${dec(m)}$ kilograms of it occupy?`,
                `一种液体的密度为 $${rho}$ 千克每立方米。$${dec(m)}$ 千克这种液体的体积是多少立方米？`,
              ],
              V,
              [
                [
                  ["Choose the formula", "选择公式"],
                  [
                    "Kilograms divided by kilograms per cubic meter gives cubic meters, so $V = \\frac{m}{\\rho}$.",
                    "千克除以千克每立方米得到立方米，所以 $V = \\frac{m}{\\rho}$。",
                  ],
                ],
                [
                  ["Divide", "相除"],
                  ["Substitute the mass and the density:", "代入质量和密度："],
                  [`V = \\frac{${dec(m)}}{${rho}} = ${dec(V)}`],
                ],
              ],
              [
                `Going back, $${rho} \\times ${dec(V)} = ${dec(m)}$ kilograms, the given mass.`,
                `反过来算：$${rho} \\times ${dec(V)} = ${dec(m)}$ 千克，正是已知的质量。`,
              ],
              [
                [
                  m.mul(Q.of(rho)),
                  "This multiplies the mass by the density; a volume is mass divided by density.",
                  "这里用质量乘以密度；体积等于质量除以密度。",
                ],
                [
                  Q.of(rho).div(m),
                  "This divides the density by the mass; a volume is mass divided by density.",
                  "这里用密度除以质量；体积等于质量除以密度。",
                ],
                [m, "This is the mass itself; divide it by the density to find the volume.", "这是质量本身；还要除以密度才得到体积。"],
              ],
              { form: "decimal" },
            );
      },
    ),
  ],
  [
    [
      "A steel cube $2$ cm on each side weighs $64$ grams, while a wooden cube of the same size weighs only $4$ grams. Density compares how much mass each cubic centimeter carries.",
      "一个边长 $2$ cm 的钢块重 $64$ 克，同样大小的木块只重 $4$ 克。密度比较的是每立方厘米含有多少质量。",
    ],
    [
      "Each cube is $2 \\times 2 \\times 2 = 8 \\text{ cm}^3$, so steel is $\\frac{64}{8} = 8$ g per cm³ and wood is $\\frac{4}{8} = 0.5$ g per cm³.",
      "每个立方块的体积都是 $2 \\times 2 \\times 2 = 8 \\text{ cm}^3$，所以钢是每立方厘米 $\\frac{64}{8} = 8$ 克，木头是每立方厘米 $\\frac{4}{8} = 0.5$ 克。",
    ],
    [
      "find a density from a mass and a volume, and use a density to find a mass or a volume.",
      "由质量和体积求密度，并用密度求质量或体积。",
    ],
  ],
);

/** interpretingDescriptionsOfPhysicalPhenomena builds and uses linear models of physical situations described in words. */
export const interpretingDescriptionsOfPhysicalPhenomena = topic(
  "interpreting-descriptions-of-physical-phenomena",
  t("Interpreting Descriptions of Physical Phenomena", "解读对物理现象的描述"),
  t(
    "Turn a description of a physical situation into a linear model, and use the model to find an output or an input.",
    "把对物理情境的描述转化为线性模型，并用模型求输出或输入。",
  ),
  ["interpreting-rate-of-change-and-initial-value-in-context"],
  ["HSF.LE.A.2", "HSF.LE.B.5"],
  [
    kp(
      "using-a-described-model",
      t("Using a described model", "运用描述的模型"),
      t(
        'A description such as "a spring is $12$ cm long and stretches $3$ cm for each kilogram hung from it" gives a starting value and a constant rate of change, so the model is linear: $L = 12 + 3m$. Substitute the given input to find the output, or set the output and solve for the input.\n\n> **Watch out.** A quantity that falls, such as a candle burning down, has a negative rate, so the change is subtracted from the start. Multiply the rate by the input; do not multiply the starting value by it.',
        "像“一根弹簧长 $12$ cm，每挂 $1$ 千克伸长 $3$ cm”这样的描述给出了初始值和固定的变化率，所以模型是线性的：$L = 12 + 3m$。代入给定的输入求输出，或者令输出为已知值再解出输入。\n\n> **注意。** 减少的量（比如蜡烛燃烧变短）变化率是负的，要从初始值中减去变化量。是变化率乘以输入，不要把初始值也乘进去。",
      ),
      (rng) => {
        const ctx = rng.pick([
          {
            en: (a: number, r: number) =>
              `A spring is $${a}$ cm long with nothing attached and stretches $${r}$ cm for each kilogram hung from it.`,
            zh: (a: number, r: number) => `一根弹簧不挂物体时长 $${a}$ cm，每挂 $1$ 千克伸长 $${r}$ cm。`,
            out: ["length of the spring, in centimeters", "弹簧的长度（厘米）"],
            at: (n: number) => [`with $${n}$ kilograms hung from it`, `挂 $${n}$ 千克时，`],
            how: ["How many kilograms must hang from it for its length to be", "挂多少千克时，弹簧的长度等于"],
            unit: "cm",
            inp: ["kilograms", "千克"],
          },
          {
            en: (a: number, r: number) => `A candle is $${a}$ cm tall when lit and burns down $${r}$ cm each hour.`,
            zh: (a: number, r: number) => `一支蜡烛点燃时高 $${a}$ cm，每小时燃烧 $${r}$ cm。`,
            out: ["height of the candle, in centimeters", "蜡烛的高度（厘米）"],
            at: (n: number) => [`after $${n}$ hours`, `经过 $${n}$ 小时后，`],
            how: ["After how many hours is the height of the candle", "经过多少小时后，蜡烛的高度等于"],
            unit: "cm",
            inp: ["hours", "小时"],
          },
          {
            en: (a: number, r: number) => `Water in a tank is $${a}$ °C and is heated by $${r}$ °C each minute.`,
            zh: (a: number, r: number) => `水箱里的水温为 $${a}$ °C，每分钟升高 $${r}$ °C。`,
            out: ["temperature of the water, in °C", "水温（°C）"],
            at: (n: number) => [`after $${n}$ minutes`, `经过 $${n}$ 分钟后，`],
            how: ["After how many minutes is the temperature of the water", "经过多少分钟后，水温等于"],
            unit: "°C",
            inp: ["minutes", "分钟"],
          },
        ]);
        const down = ctx.inp[0] === "hours";
        const r = rng.int(1, 6);
        const n = rng.int(1, 8);
        const a = down ? r * n + rng.int(2, 20) : rng.int(5, 40);
        const out = down ? a - r * n : a + r * n;
        const askOut = rng.bool();
        const sign = down ? "-" : "+";
        const what = ctx.out[0]!.split(",")[0];
        const whatZh = ctx.out[1]!.replace(/（.*）$/, "");
        const each = ctx.inp[0]!.slice(0, -1);
        const model: Walk = [
          ["Write the model", "写出模型"],
          [
            `The start is $${a}$, and it ${down ? "drops" : "rises"} by $${r}$ for each ${each}, so with $x$ ${ctx.inp[0]}:`,
            `初始值是 $${a}$，每${ctx.inp[1]}${down ? "减少" : "增加"} $${r}$，所以设${ctx.inp[1]}数为 $x$：`,
          ],
          [`y = ${down ? linear(-r, a) : linear(r, a)}`],
        ];
        const prompt: Pair = askOut
          ? [`${ctx.en(a, r)} What is the ${ctx.out[0]}, ${ctx.at(n)[0]}?`, `${ctx.zh(a, r)}${ctx.at(n)[1]}${ctx.out[1]}是多少？`]
          : [`${ctx.en(a, r)} ${ctx.how[0]} $${out}$ ${ctx.unit}?`, `${ctx.zh(a, r)}${ctx.how[1]} $${out}$ ${ctx.unit}？`];
        return askOut
          ? worked(
              prompt,
              out,
              [
                model,
                [
                  ["Substitute the input", "代入输入"],
                  [`Put $x = ${n}$:`, `代入 $x = ${n}$：`],
                  [`y = ${a} ${sign} ${r} \\times ${n} = ${out}`],
                ],
              ],
              [
                `The change is $${r} \\times ${n} = ${r * n}$, and $${a}$ ${down ? "less" : "plus"} $${r * n}$ is $${out}$.`,
                `变化量是 $${r} \\times ${n} = ${r * n}$，$${a}$ ${down ? "减去" : "加上"} $${r * n}$ 等于 $${out}$。`,
              ],
              [
                [
                  down ? a + r * n : a - r * n,
                  down
                    ? `This adds the change; the ${what} goes down, so subtract $${r * n}$.`
                    : `This subtracts the change; the ${what} goes up, so add $${r * n}$.`,
                  down
                    ? `这里加上了变化量；${whatZh}在减少，应减去 $${r * n}$。`
                    : `这里减去了变化量；${whatZh}在增加，应加上 $${r * n}$。`,
                ],
                [r * n, `This is only the change; add it to the start, $${a}$.`, `这只是变化量；还要和初始值 $${a}$ 合起来。`],
                [
                  a * r * n,
                  `This multiplies the start by the change; the start $${a}$ is ${down ? "reduced" : "increased"} by $${r * n}$.`,
                  `这里把初始值和变化量相乘了；应该是初始值 $${a}$ ${down ? "减去" : "加上"} $${r * n}$。`,
                ],
              ],
            )
          : worked(
              prompt,
              n,
              [
                model,
                [
                  ["Set the output and solve", "令输出等于已知值并求解"],
                  [`Put $y = ${out}$ and solve for $x$:`, `令 $y = ${out}$，解出 $x$：`],
                  [`${a} ${sign} ${r}x = ${out}`, `${r}x = ${down ? `${a} - ${out}` : `${out} - ${a}`} = ${r * n}`, `x = ${n}`],
                ],
              ],
              [`Substituting, $${a} ${sign} ${r} \\times ${n} = ${out}$.`, `代入检验：$${a} ${sign} ${r} \\times ${n} = ${out}$。`],
              [
                [
                  Q.of(out, r),
                  `This divides the output by the rate and ignores the start, $${a}$.`,
                  `这里只用输出除以变化率，忽略了初始值 $${a}$。`,
                ],
                [
                  Q.of(a + out, r),
                  down
                    ? `This adds the start and the output; the drop is the difference $${a} - ${out}$.`
                    : `This adds the start to the output; the rise is the difference $${out} - ${a}$.`,
                  down ? `这里把初始值与输出相加；减少量是差 $${a} - ${out}$。` : `这里把初始值与输出相加；增加量是差 $${out} - ${a}$。`,
                ],
                [
                  n + 1,
                  `This is one too many: $${a} ${sign} ${r} \\times ${n + 1} = ${down ? a - r * (n + 1) : a + r * (n + 1)}$, not $${out}$.`,
                  `这里多了一个：$${a} ${sign} ${r} \\times ${n + 1} = ${down ? a - r * (n + 1) : a + r * (n + 1)}$，不是 $${out}$。`,
                ],
              ],
            );
      },
    ),
    kp(
      "matching-a-model-to-a-description",
      t("Matching a model to a description", "选出与描述相符的模型"),
      t(
        "In a linear model $y = b + mx$ of a physical process, the constant $b$ is the value at the start and $m$ is the change per unit of input. A quantity that decreases has a negative $m$. Read both from the description before comparing equations.\n\n> **Watch out.** Do not swap the two numbers: the starting value stands alone and the rate multiplies $t$. Then check the sign of the rate against the words, such as rises or descends.",
        "在物理过程的线性模型 $y = b + mx$ 中，常数 $b$ 是开始时的值，$m$ 是输入每增加一个单位时的变化量。减少的量对应负的 $m$。比较方程之前，先从描述中读出这两个数。\n\n> **注意。** 两个数不要对调：初始值单独作为常数项，变化率乘以 $t$。再根据“上升”“下降”等字眼检查变化率的符号。",
      ),
      (rng) => {
        const a = rng.int(20, 90);
        const r = rng.int(2, 9);
        const falling = rng.bool();
        const opt = (b: number, m: number) => t(`$h = ${linear(m, b, "t")}$`, `$h = ${linear(m, b, "t")}$`);
        const m = falling ? -r : r;
        const flipped = opt(a, -m);
        const swapped = opt(r, falling ? -a : a);
        const below = opt(-a, m);
        return reasoned(
          pickChoice(
            rng,
            t(
              falling
                ? `A balloon is $${a}$ meters above the ground and descends at a constant $${r}$ meters per second. Which equation gives its height $h$, in meters, after $t$ seconds?`
                : `A lift starts $${a}$ meters above the ground and rises at a constant $${r}$ meters per second. Which equation gives its height $h$, in meters, after $t$ seconds?`,
              falling
                ? `一个气球离地面 $${a}$ 米，以每秒 $${r}$ 米的速度匀速下降。哪个方程表示 $t$ 秒后它的高度 $h$（米）？`
                : `一部升降机从离地面 $${a}$ 米处出发，以每秒 $${r}$ 米的速度匀速上升。哪个方程表示 $t$ 秒后它的高度 $h$（米）？`,
            ),
            opt(a, m),
            [flipped, swapped, below],
            walkThrough(
              [
                [
                  ["Read the starting value", "读出初始值"],
                  [
                    `At $t = 0$ the height is $${a}$ meters, so the constant term is $${a}$.`,
                    `$t = 0$ 时高度是 $${a}$ 米，所以常数项是 $${a}$。`,
                  ],
                ],
                [
                  ["Read the rate", "读出变化率"],
                  [
                    `It ${falling ? "descends" : "rises"} $${r}$ meters each second, so the rate is $${m}$ and multiplies $t$:`,
                    `它每秒${falling ? "下降" : "上升"} $${r}$ 米，所以变化率是 $${m}$，乘以 $t$：`,
                  ],
                  [`h = ${linear(m, a, "t")}`],
                ],
              ],
              [
                `After $1$ second, $h = ${a + m}$, which is $${r}$ meters ${falling ? "lower" : "higher"} than the start.`,
                `$1$ 秒后 $h = ${a + m}$，比开始时${falling ? "低" : "高"} $${r}$ 米。`,
              ],
            ),
          ),
          [
            [
              flipped.en,
              falling
                ? "This rate is positive, so the height would grow; a balloon that descends has a negative rate."
                : "This rate is negative, so the height would shrink; a lift that rises has a positive rate.",
              falling
                ? "这个变化率是正的，高度会增加；下降的气球变化率是负的。"
                : "这个变化率是负的，高度会减少；上升的升降机变化率是正的。",
            ],
            [
              swapped.en,
              `This swaps the numbers: the height starts at $${a}$, and $${r}$ is the change each second.`,
              `这里把两个数对调了：高度从 $${a}$ 开始，$${r}$ 是每秒的变化量。`,
            ],
            [
              below.en,
              `This starts at $${-a}$, below the ground; the starting height is $${a}$ meters above it.`,
              `这里从 $${-a}$ 开始，在地面以下；初始高度是地面以上 $${a}$ 米。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A spring is $12$ cm long with nothing on it and stretches $3$ cm for each kilogram you hang from it. The words give a starting value and a steady rate, which is all a linear model needs.",
      "一根弹簧不挂物体时长 $12$ cm，每挂 $1$ 千克伸长 $3$ cm。这段话给出了初始值和固定的变化率，正是线性模型所需要的。",
    ],
    [
      "The model is $L = 12 + 3m$, so $4$ kilograms gives $L = 12 + 3 \\times 4 = 24$ cm.",
      "模型为 $L = 12 + 3m$，所以挂 $4$ 千克时 $L = 12 + 3 \\times 4 = 24$ cm。",
    ],
    [
      "turn a description into a linear model, use it to find an output or an input, and pick the equation that matches a description.",
      "把描述转化为线性模型，用它求输出或输入，并选出与描述相符的方程。",
    ],
  ],
);

/** interpretingRatesOfChangeOfPhysicalPhenomena computes and interprets rates of change of physical quantities with units. */
export const interpretingRatesOfChangeOfPhysicalPhenomena = topic(
  "interpreting-rates-of-change-of-physical-phenomena",
  t("Interpreting Rates of Change of Physical Phenomena", "解读物理现象的变化率"),
  t(
    "Find the rate of change of a physical quantity from two measurements, with its units, and interpret what it means.",
    "由两次测量求物理量的变化率及其单位，并解释它的含义。",
  ),
  ["units-of-rates-of-change", "interpreting-descriptions-of-physical-phenomena"],
  ["HSF.IF.B.6", "HSN.Q.A.1"],
  [
    kp(
      "rate-from-two-measurements",
      t("A rate from two measurements", "由两次测量求变化率"),
      t(
        "The average rate of change between two measurements is the change in the quantity divided by the change in time, and its unit is the quantity's unit per time unit. If a tank holds $120$ L at $2$ min and $45$ L at $7$ min, the rate is $\\frac{45 - 120}{7 - 2} = -15$ liters per minute: it is draining.\n\n> **Watch out.** Subtract in the same order on top and bottom, later minus earlier, so a falling quantity gets a negative rate. Divide the change in the quantity by the change in time, not by the time read off the clock.",
        "两次测量之间的平均变化率等于量的变化除以时间的变化，单位是量的单位每时间单位。如果水箱在第 $2$ 分钟有 $120$ L，在第 $7$ 分钟有 $45$ L，变化率为 $\\frac{45 - 120}{7 - 2} = -15$ 升每分钟：水在流出。\n\n> **注意。** 分子分母要按同样的顺序相减，都是后减前，这样减少的量得到负的变化率。是用量的变化除以时间的变化，不是除以某一时刻的读数。",
      ),
      (rng) => {
        const t1 = rng.int(0, 6);
        const dt = rng.int(2, 8);
        const r = rng.nonZero(-12, 12);
        const v1 = rng.int(50, 200);
        const v2 = v1 + r * dt;
        const ctx = rng.pick([
          ["the water in a tank", "水箱中的水", "liters", "升", "minute", "分钟"],
          ["the temperature of a cooling oven", "正在冷却的烤箱的温度", "degrees", "度", "minute", "分钟"],
          ["the charge stored in a battery", "电池中储存的电量", "units", "个单位", "hour", "小时"],
        ] as const);
        return worked(
          [
            `At $t = ${t1}$ ${ctx[4]}s, ${ctx[0]} measures $${v1}$ ${ctx[2]}, and at $t = ${t1 + dt}$ ${ctx[4]}s it measures $${v2}$ ${ctx[2]}. What is the average rate of change, in ${ctx[2]} per ${ctx[4]}?`,
            `在 $t = ${t1}$ ${ctx[5]}时，${ctx[1]}为 $${v1}$ ${ctx[3]}；在 $t = ${t1 + dt}$ ${ctx[5]}时为 $${v2}$ ${ctx[3]}。平均变化率是每${ctx[5]}多少${ctx[3]}？`,
          ],
          r,
          [
            [
              ["Find both changes", "求两个变化量"],
              ["Subtract later minus earlier, for the quantity and for the time:", "量和时间都用后减前："],
              [`${v2} - ${v1} = ${r * dt}`, `${t1 + dt} - ${t1} = ${dt}`],
            ],
            [
              ["Divide", "相除"],
              ["The rate is the change in the quantity per unit of time:", "变化率是每单位时间内量的变化："],
              [`\\frac{${r * dt}}{${dt}} = ${r}`],
            ],
          ],
          [
            `Going forward, $${v1} ${r < 0 ? "-" : "+"} ${Math.abs(r)} \\times ${dt} = ${v2}$ ${ctx[2]}, the second measurement.`,
            `顺着算：$${v1} ${r < 0 ? "-" : "+"} ${Math.abs(r)} \\times ${dt} = ${v2}$ ${ctx[3]}，正是第二次的测量值。`,
          ],
          [
            [-r, "This subtracts earlier minus later; that gives the opposite sign.", "这里用前减后，得到的符号相反。"],
            [
              Q.of(dt, r * dt),
              "This divides the change in time by the change in the quantity; the fraction is upside down.",
              "这里用时间的变化除以量的变化，分数颠倒了。",
            ],
            [
              r * dt,
              `This is the whole change over $${dt}$ ${ctx[4]}s; divide by $${dt}$ for each ${ctx[4]}.`,
              `这是 $${dt}$ ${ctx[5]}内的总变化量；还要除以 $${dt}$ 才是每${ctx[5]}的变化。`,
            ],
            [
              Q.of(v2, t1 + dt),
              "This divides one reading by one time; a rate of change divides the changes.",
              "这里用一个读数除以一个时刻；变化率是两个变化量相除。",
            ],
          ],
        );
      },
    ),
    kp(
      "interpreting-a-rate",
      t("Interpreting a rate", "解释变化率"),
      t(
        "In a model such as $d = 340t$ for the distance sound travels, the coefficient $340$ is a rate: each additional second adds $340$ meters. Interpret a coefficient by saying how much the output changes when the input increases by one unit, with both units named.\n\n> **Watch out.** The coefficient of $t$ is a change, not an amount: the constant is the starting value, and the total after one unit is the constant plus the rate.",
        "在声音传播距离的模型 $d = 340t$ 中，系数 $340$ 是变化率：每多一秒，距离增加 $340$ 米。解释系数时，要说明输入增加一个单位时输出变化多少，并说出两者的单位。\n\n> **注意。** $t$ 的系数是变化量，不是总量：常数项是初始值，一个单位后的总量是常数项加上变化率。",
      ),
      (rng) => {
        const r = rng.int(2, 60);
        const b = rng.int(5, 200);
        const ctx = rng.pick([
          {
            what: ["the volume $V$, in liters, of water in a pool", "泳池中水的体积 $V$（升）"],
            inp: ["minutes", "分钟", "minute"],
            out: ["liters", "升"],
            v: "V",
          },
          {
            what: ["the distance $d$, in kilometers, a train is from its station", "火车离车站的距离 $d$（千米）"],
            inp: ["hours", "小时", "hour"],
            out: ["kilometers", "千米"],
            v: "d",
          },
          {
            what: ["the mass $M$, in grams, of crystals in a solution", "溶液中晶体的质量 $M$（克）"],
            inp: ["days", "天", "day"],
            out: ["grams", "克"],
            v: "M",
          },
        ]);
        const opt = (en: string, zh: string) => t(en, zh);
        const start = opt(`The number of ${ctx.out[0]} at the start`, `开始时的${ctx.out[1]}数`);
        const reach = opt(`The number of ${ctx.inp[0]} needed to reach ${b} ${ctx.out[0]}`, `达到 ${b} ${ctx.out[1]}所需的${ctx.inp[1]}数`);
        const total = opt(`The total ${ctx.out[0]} after one ${ctx.inp[2]}`, `一${ctx.inp[1]}后的总${ctx.out[1]}数`);
        return reasoned(
          pickChoice(
            rng,
            t(
              `The equation $${ctx.v} = ${b} + ${r}t$ models ${ctx.what[0]} after $t$ ${ctx.inp[0]}. What does $${r}$ represent?`,
              `方程 $${ctx.v} = ${b} + ${r}t$ 表示 $t$ ${ctx.inp[1]}后${ctx.what[1]}。$${r}$ 表示什么？`,
            ),
            opt(`The increase in ${ctx.out[0]} each ${ctx.inp[2]}`, `每${ctx.inp[1]}增加的${ctx.out[1]}数`),
            [start, reach, total],
            walkThrough(
              [
                [
                  ["Find what multiplies the input", "找出乘以输入的数"],
                  [
                    `$${r}$ multiplies $t$, so it is a rate: ${ctx.out[0]} per ${ctx.inp[2]}.`,
                    `$${r}$ 乘以 $t$，所以它是变化率：每${ctx.inp[1]}多少${ctx.out[1]}。`,
                  ],
                ],
                [
                  ["Say what it means", "说出含义"],
                  [
                    `Each additional ${ctx.inp[2]} adds $${r}$ ${ctx.out[0]}, so $${r}$ is the increase in ${ctx.out[0]} each ${ctx.inp[2]}.`,
                    `每多一${ctx.inp[1]}增加 $${r}$ ${ctx.out[1]}，所以 $${r}$ 是每${ctx.inp[1]}增加的${ctx.out[1]}数。`,
                  ],
                ],
              ],
              [
                `At $t = 0$ the value is $${b}$ and at $t = 1$ it is $${b + r}$, a difference of $${r}$.`,
                `$t = 0$ 时值为 $${b}$，$t = 1$ 时为 $${b + r}$，相差 $${r}$。`,
              ],
            ),
          ),
          [
            [
              start.en,
              `The value at the start, when $t = 0$, is the constant $${b}$, not $${r}$.`,
              `开始时（$t = 0$）的值是常数 $${b}$，不是 $${r}$。`,
            ],
            [
              reach.en,
              `$${r}$ is not a count of ${ctx.inp[0]}; it is in ${ctx.out[0]} per ${ctx.inp[2]}, and $${b}$ is already the starting value.`,
              `$${r}$ 不是${ctx.inp[1]}数；它的单位是每${ctx.inp[1]}多少${ctx.out[1]}，而 $${b}$ 本来就是初始值。`,
            ],
            [
              total.en,
              `After one ${ctx.inp[2]} the total is $${b} + ${r} = ${b + r}$; $${r}$ is only the increase.`,
              `一${ctx.inp[1]}后的总量是 $${b} + ${r} = ${b + r}$；$${r}$ 只是增加的量。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A tank holds $120$ liters at minute $2$ and $45$ liters at minute $7$. How fast it drains is a rate, measured in liters per minute.",
      "水箱在第 $2$ 分钟有 $120$ 升，在第 $7$ 分钟有 $45$ 升。它流出得有多快是一个变化率，单位是升每分钟。",
    ],
    [
      "$\\frac{45 - 120}{7 - 2} = -15$ liters per minute, and $120 - 15 \\times 5 = 45$.",
      "$\\frac{45 - 120}{7 - 2} = -15$ 升每分钟，而 $120 - 15 \\times 5 = 45$。",
    ],
    [
      "find a rate of change from two measurements with its units, and say what the rate in a model means.",
      "由两次测量求出带单位的变化率，并说出模型中变化率的含义。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Statistics

/** combiningMeans finds the mean of combined groups from the groups' sizes and means. */
export const combiningMeans = topic(
  "combining-means",
  t("Combining Means", "合并平均数"),
  t(
    "Find the mean of two combined groups from their sizes and means, and find one group's mean from the combined mean.",
    "由两组的人数和平均数求合并后的平均数，并由合并后的平均数求其中一组的平均数。",
  ),
  ["mean-of-a-data-set"],
  ["6.SP.B.5.C", "HSS.ID.A.2"],
  [
    kp(
      "the-combined-mean",
      t("The combined mean", "合并后的平均数"),
      t(
        "The mean of a combined group is not the average of the two means unless the groups are the same size. Multiply each mean by its group size to get each total, add the totals, and divide by the total number of values: $\\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.\n\n> **Watch out.** Do not just average the two means; the larger group pulls the combined mean toward its own. And pair each mean with its own group size.",
        "合并后的平均数一般不是两个平均数的平均，除非两组人数相同。把每组的平均数乘以人数得到各组总和，把总和相加，再除以总个数：$\\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$。\n\n> **注意。** 不要直接求两个平均数的平均；人数多的一组会把合并平均数拉向自己。每个平均数要与本组人数相乘。",
      ),
      (rng) => {
        const n1 = rng.int(5, 30);
        const n2 = rng.int(5, 30);
        const m1 = rng.int(60, 95);
        const m2 = rng.int(60, 95);
        const value = Q.of(n1 * m1 + n2 * m2, n1 + n2);
        if (!value.isInteger() && rng.bool(0.7)) return combiningMeans.knowledgePoints[0]!.generate(rng);
        return worked(
          [
            `A class of $${n1}$ students has a mean test score of $${m1}$, and another class of $${n2}$ students has a mean score of $${m2}$. What is the mean score of all $${n1 + n2}$ students?`,
            `一个班 $${n1}$ 名学生的测验平均分为 $${m1}$，另一个班 $${n2}$ 名学生的平均分为 $${m2}$。全部 $${n1 + n2}$ 名学生的平均分是多少？`,
          ],
          value,
          [
            [
              ["Find each total", "求各组总分"],
              ["Each mean times its class size gives that class's total:", "每个平均数乘以本班人数得到本班总分："],
              [`${n1} \\times ${m1} = ${n1 * m1}`, `${n2} \\times ${m2} = ${n2 * m2}`],
            ],
            [
              ["Divide by everyone", "除以总人数"],
              [`Add the totals and divide by all $${n1 + n2}$ students:`, `把总分相加，再除以全部 $${n1 + n2}$ 名学生：`],
              [`\\frac{${n1 * m1} + ${n2 * m2}}{${n1 + n2}} = ${value.toLatex()}`],
            ],
          ],
          m1 === m2
            ? [
                `Both classes have mean $${m1}$, so all the students together do too.`,
                `两个班的平均分都是 $${m1}$，所以全体学生的平均分也是。`,
              ]
            : [
                `The answer lies between $${Math.min(m1, m2)}$ and $${Math.max(m1, m2)}$, ${n1 === n2 ? "halfway, as the classes are the same size" : `nearer $${n1 > n2 ? m1 : m2}$, the mean of the larger class`}.`,
                `答案在 $${Math.min(m1, m2)}$ 和 $${Math.max(m1, m2)}$ 之间，${n1 === n2 ? "两班人数相同，恰好在正中间" : `更靠近人数较多的那个班的平均分 $${n1 > n2 ? m1 : m2}$`}。`,
              ],
          [
            [
              Q.of(m1 + m2, 2),
              "This averages the two means; the classes are not the same size, so each mean must be weighted by its class size.",
              "这里求了两个平均数的平均；两班人数不同，每个平均数要按本班人数加权。",
            ],
            [
              Q.of(n1 * m1 + n2 * m2),
              `This is the total of all the scores; divide it by the $${n1 + n2}$ students.`,
              `这是全部分数的总和；还要除以 $${n1 + n2}$ 名学生。`,
            ],
            [
              Q.of(n2 * m1 + n1 * m2, n1 + n2),
              "This pairs each mean with the other class's size; multiply each mean by its own class size.",
              "这里把平均数与另一个班的人数相乘了；每个平均数要乘以本班人数。",
            ],
          ],
        );
      },
    ),
    kp(
      "a-group-mean-from-the-combined-mean",
      t("A group's mean from the combined mean", "由合并平均数求一组的平均数"),
      t(
        "Work with totals. The combined total is the combined mean times the number of values; subtract the known group's total to get the other group's total, then divide by that group's size.\n\n> **Watch out.** Subtract totals, not means, and divide the remaining total by the size of that group alone, not by the size of the whole set.",
        "用总和来计算。合并后的总和等于合并平均数乘以总个数；减去已知组的总和，得到另一组的总和，再除以那一组的个数。\n\n> **注意。** 要减总和，不是减平均数；剩下的总和要除以那一组自己的个数，不是除以全部的个数。",
      ),
      (rng) => {
        const n1 = rng.int(4, 20);
        const n2 = rng.int(4, 20);
        const m1 = rng.int(10, 60);
        const m2 = rng.int(10, 60);
        const total = n1 * m1 + n2 * m2;
        if (m1 === m2 || total % (n1 + n2) !== 0) return combiningMeans.knowledgePoints[1]!.generate(rng);
        const m = total / (n1 + n2);
        const rest = total - n1 * m1;
        return worked(
          [
            `The mean weight of $${n1 + n2}$ packages is $${m}$ kg. The mean weight of $${n1}$ of them is $${m1}$ kg. What is the mean weight of the other $${n2}$ packages, in kilograms?`,
            `$${n1 + n2}$ 个包裹的平均重量为 $${m}$ kg，其中 $${n1}$ 个的平均重量为 $${m1}$ kg。其余 $${n2}$ 个包裹的平均重量是多少千克？`,
          ],
          m2,
          [
            [
              ["Find the two totals", "求两个总重"],
              [`All the packages, and the $${n1}$ known ones, weigh in all:`, `全部包裹与已知的 $${n1}$ 个包裹分别共重：`],
              [`${n1 + n2} \\times ${m} = ${total}`, `${n1} \\times ${m1} = ${n1 * m1}`],
            ],
            [
              ["Find the other packages' total", "求其余包裹的总重"],
              ["Subtract the known total:", "减去已知的总重："],
              [`${total} - ${n1 * m1} = ${rest}`],
            ],
            [
              ["Divide by their number", "除以其余包裹的个数"],
              [`Share it among the other $${n2}$ packages:`, `平均分给其余 $${n2}$ 个包裹：`],
              [`\\frac{${rest}}{${n2}} = ${m2}`],
            ],
          ],
          [
            `Going back, $\\frac{${n1 * m1} + ${n2} \\times ${m2}}{${n1 + n2}} = \\frac{${total}}{${n1 + n2}} = ${m}$ kg, the given mean.`,
            `反过来算：$\\frac{${n1 * m1} + ${n2} \\times ${m2}}{${n1 + n2}} = \\frac{${total}}{${n1 + n2}} = ${m}$ kg，正是已知的平均数。`,
          ],
          [
            [
              2 * m - m1,
              `This treats $${m}$ as the average of the two means; the groups have different sizes, so work with totals.`,
              `这里把 $${m}$ 当成两个平均数的平均；两组个数不同，要用总和来算。`,
            ],
            [
              Q.of(rest, n1 + n2),
              `This divides by all $${n1 + n2}$ packages; the remaining total belongs to the other $${n2}$ only.`,
              `这里除以了全部 $${n1 + n2}$ 个包裹；剩下的总重只属于其余 $${n2}$ 个。`,
            ],
            [
              Q.of(total - m1, n2),
              `This subtracts the mean $${m1}$; subtract the known total $${n1} \\times ${m1} = ${n1 * m1}$.`,
              `这里减去的是平均数 $${m1}$；应减去已知的总重 $${n1} \\times ${m1} = ${n1 * m1}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A class of $10$ students averages $90$ on a test and a class of $30$ averages $70$. Averaging the two means gives $80$, but three quarters of the students are in the second class.",
      "一个 $10$ 人的班测验平均 $90$ 分，一个 $30$ 人的班平均 $70$ 分。两个平均数的平均是 $80$，但四分之三的学生在第二个班。",
    ],
    [
      "The totals are $900$ and $2100$, so the mean of all $40$ is $\\frac{3000}{40} = 75$, nearer $70$.",
      "两班总分分别是 $900$ 和 $2100$，所以 $40$ 人的平均分是 $\\frac{3000}{40} = 75$，更靠近 $70$。",
    ],
    [
      "combine two groups' means through their totals, and work back from a combined mean to one group's mean.",
      "通过总和合并两组的平均数，并由合并平均数反求一组的平均数。",
    ],
  ],
);

/** determiningUnknownObservationsGivenStatisticalMetrics finds a missing value from a mean or a change in the mean. */
export const determiningUnknownObservationsGivenStatisticalMetrics = topic(
  "determining-unknown-observations-given-statistical-metrics",
  t("Determining Unknown Observations Given Statistical Metrics", "由统计量确定未知观测值"),
  t(
    "Find a missing data value from the mean of the data, or from how the mean changes when the value is added.",
    "由数据的平均数，或者由加入一个值后平均数的变化，求出缺失的数据值。",
  ),
  ["mean-of-a-data-set", "the-median-of-a-data-set"],
  ["6.SP.B.5.C"],
  [
    kp(
      "a-missing-value-from-the-mean",
      t("A missing value from the mean", "由平均数求缺失值"),
      t(
        "If $n$ values have mean $\\bar{x}$, their sum is $n\\bar{x}$. So a missing value is the required sum minus the sum of the known values. With a mean of $8$ for the five values $6, 9, 7, 10$ and $x$, the sum must be $40$, so $x = 40 - 32 = 8$.\n\n> **Watch out.** Count the missing value too: there are $n$ values, so the required sum is $n$ times the mean, not $n - 1$ times it.",
        "如果 $n$ 个值的平均数为 $\\bar{x}$，它们的和就是 $n\\bar{x}$。所以缺失的值等于应有的和减去已知值的和。五个值 $6, 9, 7, 10$ 和 $x$ 的平均数为 $8$ 时，和必须是 $40$，所以 $x = 40 - 32 = 8$。\n\n> **注意。** 缺失的值也要算在个数里：一共有 $n$ 个值，所以应有的和是平均数的 $n$ 倍，不是 $n - 1$ 倍。",
      ),
      (rng) => {
        const n = rng.int(4, 7);
        const known = Array.from({ length: n - 1 }, () => rng.int(1, 30));
        const x = rng.int(1, 40);
        const sum = known.reduce((a, b) => a + b, 0) + x;
        if (sum % n !== 0) return determiningUnknownObservationsGivenStatisticalMetrics.knowledgePoints[0]!.generate(rng);
        const m = sum / n;
        return worked(
          [
            `The mean of the data set $${list(known)}, x$ is $${m}$. What is $x$?`,
            `数据组 $${list(known)}, x$ 的平均数为 $${m}$。$x$ 是多少？`,
          ],
          x,
          [
            [
              ["Find the required sum", "求应有的和"],
              [`There are $${n}$ values with mean $${m}$, so they add up to:`, `一共 $${n}$ 个值，平均数为 $${m}$，所以它们的和是：`],
              [`${n} \\times ${m} = ${sum}`],
            ],
            [
              ["Add the known values", "求已知值的和"],
              ["The values other than $x$ add up to:", "除 $x$ 以外的值之和为："],
              [`${known.join(" + ")} = ${sum - x}`],
            ],
            [
              ["Subtract", "相减"],
              ["The missing value makes up the difference:", "缺失的值补足差额："],
              [`x = ${sum} - ${sum - x} = ${x}`],
            ],
          ],
          [
            `With $x = ${x}$, the sum is $${sum}$ and $\\frac{${sum}}{${n}} = ${m}$, the given mean.`,
            `$x = ${x}$ 时，和为 $${sum}$，$\\frac{${sum}}{${n}} = ${m}$，正是已知的平均数。`,
          ],
          [
            [
              m * (n - 1) - (sum - x),
              `This multiplies the mean by $${n - 1}$; with $x$ there are $${n}$ values.`,
              `这里用平均数乘以 $${n - 1}$；算上 $x$ 一共有 $${n}$ 个值。`,
            ],
            [m, "This is the mean itself; a missing value need not equal the mean.", "这是平均数本身；缺失的值不一定等于平均数。"],
            [
              sum - x - m,
              `This subtracts the mean from the known sum; subtract the known sum from the required sum, $${sum}$.`,
              `这里用已知值的和减去平均数；应该用应有的和 $${sum}$ 减去已知值的和。`,
            ],
          ],
        );
      },
    ),
    kp(
      "a-value-from-a-change-in-mean",
      t("A value from a change in the mean", "由平均数的变化求值"),
      t(
        "When a value is added to a data set, compare totals before and after. If $n$ values have mean $a$ and the $n + 1$ values have mean $b$, the new value is $(n + 1)b - na$. Adding a value above the mean raises the mean, and one below lowers it.\n\n> **Watch out.** The new value is not the new mean plus the change: the change is shared among all $n + 1$ values, so the new value is far from the mean. Use $n + 1$ for the count after the value is added.",
        "向数据组中加入一个值时，比较加入前后的总和。如果 $n$ 个值的平均数为 $a$，加入后 $n + 1$ 个值的平均数为 $b$，新值就是 $(n + 1)b - na$。加入高于平均数的值会使平均数升高，低于平均数的值会使它降低。\n\n> **注意。** 新值不是新平均数加上变化量：这个变化分摊到了全部 $n + 1$ 个值上，所以新值离平均数很远。加入后的个数要用 $n + 1$。",
      ),
      (rng) => {
        const n = rng.int(3, 15);
        const a = rng.int(50, 90);
        const d = rng.nonZero(-4, 4);
        const b = a + d;
        const value = (n + 1) * b - n * a;
        if (value <= 0) return determiningUnknownObservationsGivenStatisticalMetrics.knowledgePoints[1]!.generate(rng);
        return worked(
          [
            `A player's mean score over $${n}$ games is $${a}$ points. After one more game, the mean over all $${n + 1}$ games is $${b}$ points. How many points did the player score in that game?`,
            `一名选手 $${n}$ 场比赛的平均得分为 $${a}$ 分。再打一场后，全部 $${n + 1}$ 场的平均得分为 $${b}$ 分。这名选手在那场比赛中得了多少分？`,
          ],
          value,
          [
            [
              ["Find both totals", "求前后两个总分"],
              [`The total over $${n}$ games, and then over $${n + 1}$ games:`, `$${n}$ 场的总分，以及 $${n + 1}$ 场的总分：`],
              [`${n} \\times ${a} = ${n * a}`, `${n + 1} \\times ${b} = ${(n + 1) * b}`],
            ],
            [
              ["Subtract", "相减"],
              ["The new game adds the difference:", "新的一场比赛带来的就是两者之差："],
              [`${(n + 1) * b} - ${n * a} = ${value}`],
            ],
          ],
          [
            `Going back, $\\frac{${n * a} + ${value}}{${n + 1}} = \\frac{${(n + 1) * b}}{${n + 1}} = ${b}$, the new mean.`,
            `反过来算：$\\frac{${n * a} + ${value}}{${n + 1}} = \\frac{${(n + 1) * b}}{${n + 1}} = ${b}$，正是新的平均数。`,
          ],
          [
            [
              b + d,
              `This adds the change in the mean once; that change is shared among all $${n + 1}$ games.`,
              `这里只把平均数的变化加了一次；这个变化是分摊到全部 $${n + 1}$ 场上的。`,
            ],
            [
              b,
              "This is the new mean; the new score must pull the mean, so it differs from it.",
              "这是新的平均数；新的得分拉动了平均数，所以与它不同。",
            ],
            [
              2 * b - a,
              `This treats $${b}$ as the average of $${a}$ and the new score; there are $${n}$ earlier games, not one.`,
              `这里把 $${b}$ 当成 $${a}$ 与新得分的平均；之前有 $${n}$ 场比赛，不是一场。`,
            ],
            [
              n * b - (n - 1) * a,
              `This counts one game too few on each side; the totals are over $${n}$ and $${n + 1}$ games.`,
              `这里前后都少算了一场；两个总分分别对应 $${n}$ 场和 $${n + 1}$ 场。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "Four quiz scores are $6$, $9$, $7$ and $10$, and the teacher says the mean of all five scores is $8$. The fifth score is missing, but the mean fixes what the five must add up to.",
      "四次小测的成绩是 $6$、$9$、$7$ 和 $10$，老师说五次成绩的平均数是 $8$。第五次的成绩缺失了，但平均数决定了五次成绩的和。",
    ],
    [
      "The five add up to $5 \\times 8 = 40$, and the four known add up to $32$, so the fifth is $40 - 32 = 8$.",
      "五次成绩之和是 $5 \\times 8 = 40$，已知四次之和是 $32$，所以第五次是 $40 - 32 = 8$。",
    ],
    [
      "find a missing value from a mean or a median, and find a new value from how much it changes the mean.",
      "由平均数或中位数求缺失的值，并由平均数的变化求新加入的值。",
    ],
  ],
);

/** boundingStatisticsForGroupedData bounds the mean and locates the median of data grouped into intervals. */
export const boundingStatisticsForGroupedData = topic(
  "bounding-statistics-for-grouped-data",
  t("Bounding Statistics for Grouped Data", "估计分组数据统计量的范围"),
  t(
    "From a frequency table of intervals, find the least and greatest possible mean and the interval that contains the median.",
    "由区间的频数表，求平均数可能的最小值和最大值，以及中位数所在的区间。",
  ),
  ["calculating-means-from-frequency-tables", "calculating-medians-from-frequency-tables"],
  ["6.SP.B.5", "HSS.ID.A.2"],
  [
    kp(
      "bounds-on-the-mean",
      t("Bounds on the mean", "平均数的范围"),
      t(
        "When data are grouped into intervals, the exact values are unknown, but each value lies in its interval. The least possible mean puts every value at the lower end of its interval and the greatest puts every value at the upper end; the true mean lies between them.\n\n> **Watch out.** Weight each end by its frequency and divide by the number of values, not by the number of intervals.",
        "当数据分组成区间时，确切的值是未知的，但每个值都在它所在的区间里。把每个值都放在区间的下端得到平均数可能的最小值，都放在上端得到可能的最大值；真实的平均数在两者之间。\n\n> **注意。** 每个端点要乘以它的频数，再除以数据的个数，不是除以区间的个数。",
      ),
      (rng) => {
        const w = rng.pick([5, 10]);
        const start = rng.int(0, 5) * w;
        const freqs = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)];
        const lows = [0, 1, 2].map((i) => start + i * w);
        const highs = lows.map((l) => l + w - 1);
        const n = freqs[0]! + freqs[1]! + freqs[2]!;
        const max = rng.bool();
        const ends = max ? highs : lows;
        const value = Q.of(
          ends.reduce((s, e, i) => s + e * freqs[i]!, 0),
          n,
        );
        const other = Q.of(
          (max ? lows : highs).reduce((s, e, i) => s + e * freqs[i]!, 0),
          n,
        );
        const rows = lows.map((l, i) => `${l}\\text{–}${highs[i]}: ${freqs[i]}`).join(",\\ ");
        const sum = ends.reduce((s, e, i) => s + e * freqs[i]!, 0);
        return worked(
          [
            `The whole-number ages of the members of a club are grouped as follows (age range: number of members): $${rows}$. What is the ${max ? "greatest" : "least"} possible mean age?`,
            `一个俱乐部成员的年龄（整数）分组如下（年龄范围：人数）：$${rows}$。平均年龄最${max ? "大" : "小"}可能是多少？`,
          ],
          value,
          [
            [
              [`Use the ${max ? "top" : "bottom"} of each range`, `取每个范围的${max ? "上端" : "下端"}`],
              [
                `The mean is ${max ? "greatest" : "least"} when every member is as ${max ? "old" : "young"} as their range allows: $${ends.join(", ")}$.`,
                `每个成员都取其范围内${max ? "最大" : "最小"}的年龄时，平均数${max ? "最大" : "最小"}：$${ends.join("$、$")}$。`,
              ],
            ],
            [
              ["Add the ages", "求年龄总和"],
              ["Multiply each age by its number of members and add:", "每个年龄乘以对应人数，再相加："],
              [`${ends.map((e, i) => `${freqs[i]} \\times ${e}`).join(" + ")} = ${sum}`],
            ],
            [
              ["Divide by the members", "除以人数"],
              [`There are $${n}$ members:`, `一共 $${n}$ 名成员：`],
              [`\\frac{${sum}}{${n}} = ${value.toLatex()}`],
            ],
          ],
          [
            `The ${max ? "least" : "greatest"} possible mean is $${other.toLatex()}$, and $${value.toLatex()}$ is ${max ? "above" : "below"} it, as it should be.`,
            `平均数可能的最${max ? "小" : "大"}值是 $${other.toLatex()}$，$${value.toLatex()}$ 在它${max ? "之上" : "之下"}，符合预期。`,
          ],
          [
            [
              other,
              `This uses the ${max ? "bottom" : "top"} of each range, which gives the ${max ? "least" : "greatest"} possible mean.`,
              `这里用了每个范围的${max ? "下端" : "上端"}，得到的是可能的最${max ? "小" : "大"}平均数。`,
            ],
            [
              Q.of(
                ends.reduce((s, e) => s + e, 0),
                3,
              ),
              "This averages the three ends and ignores the numbers of members.",
              "这里只求了三个端点的平均，忽略了各组人数。",
            ],
            [
              Q.of(sum, 3),
              `This divides by the $3$ ranges; divide by the $${n}$ members.`,
              `这里除以了 $3$ 个范围；应除以 $${n}$ 名成员。`,
            ],
          ],
        );
      },
    ),
    kp(
      "the-interval-of-the-median",
      t("The interval containing the median", "中位数所在的区间"),
      t(
        "The median of $n$ ordered values is the middle one, in position $\\frac{n + 1}{2}$ (or the average of the two middle ones when $n$ is even). Add up the frequencies from the lowest interval until the running total reaches that position: that interval contains the median.\n\n> **Watch out.** The median interval is not the one with the most values, nor the middle interval of the table. Find it from the running totals.",
        "$n$ 个有序值的中位数是正中间的那个，位于第 $\\frac{n + 1}{2}$ 个（$n$ 为偶数时是中间两个的平均）。从最低的区间开始累加频数，直到累计总数达到这个位置：那个区间就包含中位数。\n\n> **注意。** 中位数所在的区间不一定是频数最大的区间，也不一定是表格正中间的区间。要用累计频数来找。",
      ),
      (rng) => {
        const w = rng.pick([10, 20]);
        let freqs: number[];
        let n = 0;
        do {
          freqs = [rng.int(1, 12), rng.int(1, 12), rng.int(1, 12), rng.int(1, 12)];
          n = freqs.reduce((a, b) => a + b, 0);
        } while (n % 2 === 0);
        const pos = (n + 1) / 2;
        let run = 0;
        let idx = 0;
        for (let i = 0; i < 4; i++) {
          run += freqs[i]!;
          if (run >= pos) {
            idx = i;
            break;
          }
        }
        const label = (i: number) => `${i * w}\\text{–}${(i + 1) * w - 1}`;
        const opt = (i: number) => t(`$${label(i)}$`, `$${label(i)}$`);
        const runs = freqs.map((_, i) => freqs.slice(0, i + 1).reduce((a, b) => a + b, 0));
        const why = (i: number): Reason =>
          i < idx
            ? [
                opt(i).en,
                `Only $${runs[i]}$ values lie up to the end of this interval, fewer than $${pos}$.`,
                `到这个区间末尾只有 $${runs[i]}$ 个值，少于 $${pos}$。`,
              ]
            : [
                opt(i).en,
                `Value $${pos}$ is already reached in $${label(idx)}$, before this interval.`,
                `第 $${pos}$ 个值在区间 $${label(idx)}$ 中就已达到，在这个区间之前。`,
              ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `The minutes that $${n}$ students spent reading are grouped as (minutes: students) $${[0, 1, 2, 3].map((i) => `${label(i)}: ${freqs[i]}`).join(",\\ ")}$. Which interval contains the median?`,
              `$${n}$ 名学生的阅读时间分组为（分钟：人数）$${[0, 1, 2, 3].map((i) => `${label(i)}: ${freqs[i]}`).join(",\\ ")}$。中位数在哪个区间？`,
            ),
            opt(idx),
            [0, 1, 2, 3].filter((i) => i !== idx).map(opt),
            walkThrough(
              [
                [
                  ["Find the middle position", "求中间的位置"],
                  [`There are $${n}$ values, an odd number, so the median is value number`, `共有 $${n}$ 个值，是奇数，所以中位数是第`],
                  [`\\frac{${n} + 1}{2} = ${pos}`],
                ],
                [
                  ["Add up the frequencies", "累加频数"],
                  [
                    `The running totals are ${runs.map((r) => `$${r}$`).join(", ")}; the first to reach $${pos}$ is in $${label(idx)}$.`,
                    `累计频数依次为 ${runs.map((r) => `$${r}$`).join("、")}；第一个达到 $${pos}$ 的在区间 $${label(idx)}$。`,
                  ],
                ],
              ],
              idx === 0
                ? [
                    `The first interval alone holds $${runs[0]}$ values, at least $${pos}$, so value $${pos}$ is there.`,
                    `第一个区间就有 $${runs[0]}$ 个值，不少于 $${pos}$，所以第 $${pos}$ 个值在这里。`,
                  ]
                : [
                    `Before $${label(idx)}$ there are only $${runs[idx - 1]}$ values, fewer than $${pos}$, and through it there are $${runs[idx]}$.`,
                    `区间 $${label(idx)}$ 之前只有 $${runs[idx - 1]}$ 个值，少于 $${pos}$；算上它有 $${runs[idx]}$ 个。`,
                  ],
            ),
          ),
          [0, 1, 2, 3].filter((i) => i !== idx).map(why),
        );
      },
    ),
  ],
  [
    [
      "A table says $3$ club members are aged $10$ to $14$ and $2$ are aged $15$ to $19$, but not their exact ages. The mean cannot be found exactly, yet it can be pinned between two values.",
      "一张表说俱乐部有 $3$ 名成员年龄在 $10$ 到 $14$ 岁，$2$ 名在 $15$ 到 $19$ 岁，但没有给出确切年龄。平均数无法精确求出，却可以夹在两个值之间。",
    ],
    [
      "All at the bottom gives $\\frac{3 \\times 10 + 2 \\times 15}{5} = 12$, and all at the top gives $\\frac{3 \\times 14 + 2 \\times 19}{5} = 16$, so the mean is between $12$ and $16$.",
      "全取下端得 $\\frac{3 \\times 10 + 2 \\times 15}{5} = 12$，全取上端得 $\\frac{3 \\times 14 + 2 \\times 19}{5} = 16$，所以平均数在 $12$ 与 $16$ 之间。",
    ],
    [
      "find the least and greatest possible mean of grouped data, and find the interval that holds the median.",
      "求分组数据平均数可能的最小值和最大值，并找出中位数所在的区间。",
    ],
  ],
);

/** effectsOfDataChangeOnTheMean finds the new mean after a value is changed or removed. */
export const effectsOfDataChangeOnTheMean = topic(
  "effects-of-data-change-on-the-mean",
  t("Effects of Data Change on the Mean", "数据变化对平均数的影响"),
  t(
    "Find how the mean changes when one value is corrected or removed, by working with the total.",
    "利用总和，求更正或删除一个值后平均数的变化。",
  ),
  ["determining-unknown-observations-given-statistical-metrics"],
  ["6.SP.B.5.C", "HSS.ID.A.3"],
  [
    kp(
      "correcting-a-value",
      t("Correcting a value", "更正一个值"),
      t(
        "Changing one of $n$ values by $d$ changes the total by $d$, so the mean changes by $\\frac{d}{n}$. If one of $20$ scores is raised by $10$ points, the mean rises by $\\frac{10}{20} = 0.5$ point.\n\n> **Watch out.** The mean does not move by the whole correction: the change is spread over all $n$ values. And the count stays $n$, since no value is added or removed.",
        "把 $n$ 个值中的一个改变 $d$，总和就改变 $d$，所以平均数改变 $\\frac{d}{n}$。如果 $20$ 个分数中的一个提高 $10$ 分，平均数就提高 $\\frac{10}{20} = 0.5$ 分。\n\n> **注意。** 平均数并不改变整个更正量：这个变化分摊到了全部 $n$ 个值上。而且个数仍是 $n$，因为没有加入或删除值。",
      ),
      (rng) => {
        const n = rng.pick([4, 5, 8, 10, 20, 25, 40, 50]);
        const m = rng.int(40, 90);
        const wrongV = rng.int(10, 99);
        const d = rng.nonZero(-30, 30);
        const right = wrongV + d;
        if (right <= 0) return effectsOfDataChangeOnTheMean.knowledgePoints[0]!.generate(rng);
        const value = Q.of(m).add(Q.of(d, n));
        const op = d < 0 ? "-" : "+";
        const shift = dec(Q.of(Math.abs(d), n));
        return worked(
          [
            `The mean of $${n}$ measurements was calculated as $${m}$. Then one measurement recorded as $${wrongV}$ was found to be $${right}$. What is the correct mean?`,
            `$${n}$ 个测量值的平均数算得为 $${m}$。后来发现其中一个记为 $${wrongV}$ 的测量值应为 $${right}$。正确的平均数是多少？`,
          ],
          value,
          [
            [
              ["Find the change in the total", "求总和的变化"],
              ["Only one value changes, so the total changes by the same amount:", "只有一个值改变，所以总和改变同样的量："],
              [`${right} - ${wrongV} = ${d}`],
            ],
            [
              ["Share it among the values", "分摊到每个值"],
              [
                `The count is still $${n}$, so the mean changes by $\\frac{${d}}{${n}}$:`,
                `个数仍是 $${n}$，所以平均数改变 $\\frac{${d}}{${n}}$：`,
              ],
              [`${m} ${op} ${shift} = ${dec(value)}`],
            ],
          ],
          [
            `With totals, $${n} \\times ${m} = ${n * m}$ becomes $${n * m} ${op} ${Math.abs(d)} = ${n * m + d}$, and $\\frac{${n * m + d}}{${n}} = ${dec(value)}$.`,
            `用总和来算：$${n} \\times ${m} = ${n * m}$ 变为 $${n * m} ${op} ${Math.abs(d)} = ${n * m + d}$，$\\frac{${n * m + d}}{${n}} = ${dec(value)}$。`,
          ],
          [
            [
              Q.of(m + d),
              `This moves the mean by the whole correction, $${d}$; spread over $${n}$ values it moves the mean by $\\frac{${d}}{${n}}$.`,
              `这里让平均数改变了整个更正量 $${d}$；分摊到 $${n}$ 个值上，平均数只改变 $\\frac{${d}}{${n}}$。`,
            ],
            [
              Q.of(m).sub(Q.of(d, n)),
              `This moves the mean the wrong way; the value ${d > 0 ? "went up" : "went down"}, so the mean ${d > 0 ? "rises" : "falls"}.`,
              `这里平均数变化的方向反了；那个值${d > 0 ? "变大" : "变小"}了，所以平均数应${d > 0 ? "升高" : "降低"}。`,
            ],
            [
              Q.of(m * n + d, n - 1),
              `This divides by $${n - 1}$; no value is removed, so there are still $${n}$.`,
              `这里除以了 $${n - 1}$；没有删除任何值，所以仍有 $${n}$ 个。`,
            ],
          ],
          { form: "decimal" },
        );
      },
    ),
    kp(
      "removing-a-value",
      t("Removing a value", "删除一个值"),
      t(
        "To remove a value, subtract it from the total and divide by one fewer value. If $n$ values have mean $\\bar{x}$ and the value $v$ is removed, the new mean is $\\frac{n\\bar{x} - v}{n - 1}$. Removing a value above the mean lowers the mean.\n\n> **Watch out.** Make both changes: take the value out of the total, and divide by $n - 1$, not $n$. Subtract it from the total, not from the mean.",
        "删除一个值时，从总和中减去它，再除以少一个的个数。如果 $n$ 个值的平均数为 $\\bar{x}$，删除值 $v$ 后，新的平均数为 $\\frac{n\\bar{x} - v}{n - 1}$。删除一个高于平均数的值会使平均数降低。\n\n> **注意。** 两处都要改：从总和中减去这个值，并且除以 $n - 1$，不是 $n$。是从总和中减去，不是从平均数中减去。",
      ),
      (rng) => {
        const n = rng.int(5, 16);
        const m2 = rng.int(20, 80);
        const v = rng.int(1, 150);
        const total = (n - 1) * m2 + v;
        if (total % n !== 0) return effectsOfDataChangeOnTheMean.knowledgePoints[1]!.generate(rng);
        const m = total / n;
        return worked(
          [
            `The mean of $${n}$ numbers is $${m}$. When the number $${v}$ is removed, what is the mean of the remaining numbers?`,
            `$${n}$ 个数的平均数为 $${m}$。去掉数 $${v}$ 后，剩下各数的平均数是多少？`,
          ],
          m2,
          [
            [
              ["Find the total", "求总和"],
              [`$${n}$ numbers with mean $${m}$ add up to:`, `$${n}$ 个数、平均数为 $${m}$，总和为：`],
              [`${n} \\times ${m} = ${total}`],
            ],
            [
              ["Remove the number", "去掉这个数"],
              [`Take $${v}$ out of the total:`, `从总和中去掉 $${v}$：`],
              [`${total} - ${v} = ${total - v}`],
            ],
            [
              ["Divide by the numbers left", "除以剩下的个数"],
              [`$${n - 1}$ numbers remain:`, `剩下 $${n - 1}$ 个数：`],
              [`\\frac{${total - v}}{${n - 1}} = ${m2}`],
            ],
          ],
          [
            `Putting $${v}$ back, $\\frac{${n - 1} \\times ${m2} + ${v}}{${n}} = \\frac{${total}}{${n}} = ${m}$, the original mean.`,
            `把 $${v}$ 放回去：$\\frac{${n - 1} \\times ${m2} + ${v}}{${n}} = \\frac{${total}}{${n}} = ${m}$，正是原来的平均数。`,
          ],
          [
            [
              Q.of(total - v, n),
              `This still divides by $${n}$; after the removal only $${n - 1}$ numbers are left.`,
              `这里仍除以 $${n}$；去掉一个后只剩 $${n - 1}$ 个数。`,
            ],
            [
              Q.of(total, n - 1),
              `This divides the old total by $${n - 1}$ without taking out $${v}$.`,
              `这里没有从总和中去掉 $${v}$，就直接除以了 $${n - 1}$。`,
            ],
            [
              Q.of(m - v, n - 1),
              `This subtracts $${v}$ from the mean; subtract it from the total, $${total}$.`,
              `这里从平均数中减去了 $${v}$；应从总和 $${total}$ 中减去。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A teacher finds that one of $20$ test scores was entered as $70$ instead of $80$. Fixing it adds $10$ points to the total, but the mean does not jump by $10$.",
      "老师发现 $20$ 个测验分数中有一个把 $80$ 录成了 $70$。改正后总分多了 $10$ 分，但平均数并不会提高 $10$ 分。",
    ],
    [
      "The $10$ points are shared by $20$ scores, so the mean rises by $\\frac{10}{20} = 0.5$.",
      "这 $10$ 分由 $20$ 个分数分摊，所以平均数提高 $\\frac{10}{20} = 0.5$。",
    ],
    [
      "find the new mean after a value is corrected, after a value is removed, and after a value is added.",
      "求更正一个值、删除一个值以及加入一个值后的新平均数。",
    ],
  ],
);

/** comparingEffectsOfDataChangeOnMeasuresOfCentrality compares how the mean and median respond to a change. */
export const comparingEffectsOfDataChangeOnMeasuresOfCentrality = topic(
  "comparing-effects-of-data-change-on-measures-of-centrality",
  t("Comparing Effects of Data Change on Measures of Centrality", "比较数据变化对集中趋势量的影响"),
  t(
    "Decide whether changing or adding a value changes the mean, the median, both or neither.",
    "判断改变或加入一个值后，平均数、中位数是否改变。",
  ),
  ["effects-of-data-change-on-the-mean", "comparing-measures-of-center"],
  ["6.SP.B.5.D", "HSS.ID.A.3"],
  [
    kp(
      "changing-an-extreme-value",
      t("Changing an extreme value", "改变一个极端值"),
      t(
        "The mean uses every value, so changing any value changes it. The median depends only on the middle position, so making the largest value even larger, or the smallest even smaller, leaves the median unchanged. Changing a middle value can change both.\n\n> **Watch out.** Do not assume the median moves whenever the data change. Write the values in order again and read the middle one before and after.",
        "平均数用到每一个值，所以改变任何一个值都会改变它。中位数只取决于中间位置的值，所以把最大值变得更大，或把最小值变得更小，中位数不变。改变中间的值可能同时改变两者。\n\n> **注意。** 不要以为数据一变中位数就变。把值重新排好顺序，比较改变前后正中间的值。",
      ),
      (rng) => {
        const n = rng.pick([5, 7, 9]);
        const xs = rng
          .sample(
            Array.from({ length: 40 }, (_, i) => i + 1),
            n,
          )
          .sort((a, b) => a - b);
        const which = rng.pick(["max", "min", "middle"] as const);
        const ys = [...xs];
        const mid = (n - 1) / 2;
        if (which === "max") ys[n - 1] = xs[n - 1]! + rng.int(5, 30);
        else if (which === "min") ys[0] = xs[0]! - rng.int(1, xs[0]!);
        else ys[mid] = xs[mid]! + Math.max(1, Math.floor((xs[mid + 1]! - xs[mid]!) / 2));
        if (ys[mid] === xs[mid] && which === "middle")
          return comparingEffectsOfDataChangeOnMeasuresOfCentrality.knowledgePoints[0]!.generate(rng);
        const meanChanges = !mean(xs).eq(mean(ys));
        const medianChanges = !median(xs).eq(median(ys));
        const label = (a: boolean, b: boolean) =>
          a && b
            ? t("Both the mean and the median change", "平均数和中位数都改变")
            : a
              ? t("Only the mean changes", "只有平均数改变")
              : b
                ? t("Only the median changes", "只有中位数改变")
                : t("Neither changes", "两者都不变");
        const from = which === "max" ? xs[n - 1] : which === "min" ? xs[0] : xs[mid];
        const to = which === "max" ? ys[n - 1] : which === "min" ? ys[0] : ys[mid];
        const all: [boolean, boolean][] = [
          [true, true],
          [true, false],
          [false, true],
          [false, false],
        ];
        const sum = (zs: readonly number[]) => zs.reduce((s, z) => s + z, 0);
        const [s1, s2] = [sum(xs), sum(ys)];
        const [md1, md2] = [median(xs).toLatex(), median(ys).toLatex()];
        const why = ([a, b]: [boolean, boolean]): Reason =>
          a !== meanChanges
            ? [
                label(a, b).en,
                `The total goes from $${s1}$ to $${s2}$, so the mean changes.`,
                `总和从 $${s1}$ 变为 $${s2}$，所以平均数改变。`,
              ]
            : medianChanges
              ? [
                  label(a, b).en,
                  `The middle value moves from $${md1}$ to $${md2}$, so the median changes.`,
                  `中间的值从 $${md1}$ 变为 $${md2}$，所以中位数改变。`,
                ]
              : [
                  label(a, b).en,
                  `The middle value is $${md1}$ both before and after, so the median does not change.`,
                  `改变前后中间的值都是 $${md1}$，所以中位数不变。`,
                ];
        const others = all.filter(([a, b]) => a !== meanChanges || b !== medianChanges);
        return reasoned(
          pickChoice(
            rng,
            t(
              `In the data set $${list(xs)}$, the value $${from}$ is changed to $${to}$. Which statement is true?`,
              `在数据组 $${list(xs)}$ 中，把值 $${from}$ 改为 $${to}$。下列哪个说法正确？`,
            ),
            label(meanChanges, medianChanges),
            others.map(([a, b]) => label(a, b)),
            walkThrough(
              [
                [
                  ["Check the mean", "检查平均数"],
                  [
                    `The total goes from $${s1}$ to $${s2}$, and the count stays $${n}$, so the mean changes.`,
                    `总和从 $${s1}$ 变为 $${s2}$，个数仍是 $${n}$，所以平均数改变。`,
                  ],
                ],
                [
                  ["Check the median", "检查中位数"],
                  [
                    `In order, the new data are $${list([...ys].sort((p, q) => p - q))}$. The middle value was $${md1}$ and is now $${md2}$, so the median ${medianChanges ? "changes too" : "stays the same"}.`,
                    `新数据按顺序是 $${list([...ys].sort((p, q) => p - q))}$。中间的值原来是 $${md1}$，现在是 $${md2}$，所以中位数${medianChanges ? "也改变了" : "保持不变"}。`,
                  ],
                ],
              ],
              [
                `The changed value is ${which === "middle" ? "the middle one, so it can move the median" : `the ${which === "max" ? "largest" : "smallest"}, which stays at the end, so the median cannot move`}.`,
                `被改变的值${which === "middle" ? "是中间的那个，所以可能改变中位数" : `是${which === "max" ? "最大" : "最小"}的，仍在一端，所以中位数不会动`}。`,
              ],
            ),
          ),
          others.map(why),
        );
      },
    ),
    kp(
      "adding-a-value",
      t("Adding a value", "加入一个值"),
      t(
        "Adding a value equal to the mean leaves the mean unchanged; a larger value raises it and a smaller one lowers it. The median of an odd number of values moves to the average of two middle values, which may or may not equal the old median, so compute it to be sure.\n\n> **Watch out.** Compare the new value with the mean, not with the median or the largest value. A value below the mean lowers it even when it is larger than most of the data.",
        "加入一个等于平均数的值，平均数不变；加入更大的值会使它升高，更小的值会使它降低。奇数个值加入一个后，中位数变为中间两个值的平均，它可能等于也可能不等于原来的中位数，所以要计算才能确定。\n\n> **注意。** 要把新值与平均数比较，不是与中位数或最大值比较。新值低于平均数时，即使它比大多数数据都大，平均数也会降低。",
      ),
      (rng) => {
        const n = rng.pick([5, 7]);
        const xs = rng
          .sample(
            Array.from({ length: 30 }, (_, i) => i + 1),
            n,
          )
          .sort((a, b) => a - b);
        const m = mean(xs);
        const choice = rng.pick(["mean", "above", "below"] as const);
        const v =
          choice === "mean" && m.isInteger()
            ? Number(m.n)
            : choice === "below"
              ? rng.int(1, Math.max(1, Math.floor(Number(m.n) / Number(m.d)) - 1))
              : Math.ceil(Number(m.n) / Number(m.d)) + rng.int(1, 15);
        const m2 = mean([...xs, v]);
        const d = m2.sub(m).sign();
        const label = (s: number) =>
          t(
            s > 0 ? "The mean increases" : s < 0 ? "The mean decreases" : "The mean stays the same",
            s > 0 ? "平均数增大" : s < 0 ? "平均数减小" : "平均数不变",
          );
        const sum = xs.reduce((s, x) => s + x, 0);
        const rel = d > 0 ? ["greater than", "大于"] : d < 0 ? ["less than", "小于"] : ["equal to", "等于"];
        const why = (s: number): Reason => [
          label(s).en,
          `The mean would ${s > 0 ? "rise only if" : s < 0 ? "fall only if" : "stay the same only if"} $${v}$ were ${s > 0 ? "greater than" : s < 0 ? "less than" : "equal to"} $${m.toLatex()}$, but it is ${rel[0]} it.`,
          `只有当 $${v}$ ${s > 0 ? "大于" : s < 0 ? "小于" : "等于"} $${m.toLatex()}$ 时，平均数才会${s > 0 ? "增大" : s < 0 ? "减小" : "不变"}，而它${rel[1]}平均数。`,
        ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `The value $${v}$ is added to the data set $${list(xs)}$. What happens to the mean?`,
              `把值 $${v}$ 加入数据组 $${list(xs)}$。平均数会怎样变化？`,
            ),
            label(d),
            [1, -1, 0].filter((s) => s !== d).map(label),
            walkThrough(
              [
                [
                  ["Find the mean", "求平均数"],
                  [`The ${n} values add up to $${sum}$:`, `这 ${n} 个值的和是 $${sum}$：`],
                  [`\\frac{${sum}}{${n}} = ${m.toLatex()}`],
                ],
                [
                  ["Compare the new value", "比较新值"],
                  [
                    `$${v}$ is ${rel[0]} the mean, so the mean ${d > 0 ? "increases" : d < 0 ? "decreases" : "stays the same"}.`,
                    `$${v}$ ${rel[1]}平均数，所以平均数${d > 0 ? "增大" : d < 0 ? "减小" : "不变"}。`,
                  ],
                ],
              ],
              [
                `The new mean is $\\frac{${sum} + ${v}}{${n + 1}} = ${m2.toLatex()}$, ${d > 0 ? "larger than" : d < 0 ? "smaller than" : "the same as"} $${m.toLatex()}$.`,
                `新的平均数是 $\\frac{${sum} + ${v}}{${n + 1}} = ${m2.toLatex()}$，${d !== 0 ? "比" : "与"} $${m.toLatex()}$ ${d > 0 ? "大" : d < 0 ? "小" : "相同"}。`,
              ],
            ),
          ),
          [1, -1, 0].filter((s) => s !== d).map(why),
        );
      },
    ),
  ],
  [
    [
      "Five friends earn $10$, $12$, $15$, $18$ and $20$ dollars, and the last one gets a raise to $50$ dollars. One number in the data changed; the question is which summary feels it.",
      "五个朋友分别挣 $10$、$12$、$15$、$18$ 和 $20$ 美元，最后一个人加薪到 $50$ 美元。数据里只变了一个数，问题是哪个统计量会受到影响。",
    ],
    [
      "The mean goes from $\\frac{75}{5} = 15$ to $\\frac{105}{5} = 21$, while the middle value is still $15$.",
      "平均数从 $\\frac{75}{5} = 15$ 变为 $\\frac{105}{5} = 21$，而中间的值仍是 $15$。",
    ],
    [
      "decide whether changing a value moves the mean, the median or both, and see how adding a value moves them.",
      "判断改变一个值会不会改变平均数、中位数或两者，并看加入一个值后它们怎样变化。",
    ],
  ],
);

/** statisticalEffectsOfDataTransformations finds the mean and standard deviation after every value is transformed linearly. */
export const statisticalEffectsOfDataTransformations = topic(
  "statistical-effects-of-data-transformations",
  t("Statistical Effects of Data Transformations", "数据变换的统计效果"),
  t(
    "Find the new mean, median and standard deviation when every value is multiplied by a constant or has a constant added.",
    "当每个值都乘以一个常数或加上一个常数时，求新的平均数、中位数和标准差。",
  ),
  ["comparing-data-sets-using-standard-deviation-and-mad"],
  ["HSS.ID.A.2", "HSS.ID.A.3"],
  [
    kp(
      "centers-under-a-transformation",
      t("Centers under a transformation", "变换后的中心"),
      t(
        "If every value $x$ becomes $ax + b$, every measure of center does the same: the new mean is $a\\bar{x} + b$ and the new median is $a$ times the old median plus $b$. Converting temperatures with $F = 1.8C + 32$ converts the mean temperature the same way.\n\n> **Watch out.** Keep the order of the operations: multiply the center by $a$ first, then add $b$. Doing it the other way gives $a(\\bar{x} + b)$, which is a different number.",
        "如果每个值 $x$ 都变成 $ax + b$，每个集中趋势量也同样变化：新的平均数为 $a\\bar{x} + b$，新的中位数为原中位数的 $a$ 倍再加 $b$。用 $F = 1.8C + 32$ 换算温度时，平均温度也按同样的方式换算。\n\n> **注意。** 运算顺序不能变：先把中心乘以 $a$，再加 $b$。顺序反过来得到的是 $a(\\bar{x} + b)$，是另一个数。",
      ),
      (rng) => {
        const a = rng.int(2, 6);
        const b = rng.nonZero(-20, 20);
        const m = rng.int(5, 60);
        const which = rng.pick([
          ["mean", "平均数"],
          ["median", "中位数"],
        ] as const);
        const value = a * m + b;
        const op = b < 0 ? "-" : "+";
        const [shiftEn, shiftZh] = b > 0 ? [`add $${b}$`, `加上 $${b}$`] : [`subtract $${-b}$`, `减去 $${-b}$`];
        return worked(
          [
            `A data set has a ${which[0]} of $${m}$. Each value is multiplied by $${a}$ and then ${b > 0 ? `increased by $${b}$` : `decreased by $${-b}$`}. What is the ${which[0]} of the new data set?`,
            `一组数据的${which[1]}为 $${m}$。把每个值乘以 $${a}$，再${b > 0 ? `加上 $${b}$` : `减去 $${-b}$`}。新数据的${which[1]}是多少？`,
          ],
          value,
          [
            [
              ["Transform the center like a value", "像变换每个值一样变换中心"],
              [
                `Every value is multiplied by $${a}$ and then shifted, so the ${which[0]} is too.`,
                `每个值都先乘以 $${a}$ 再平移，所以${which[1]}也一样。`,
              ],
            ],
            [
              ["Multiply, then shift", "先乘，再平移"],
              [`Multiply $${m}$ by $${a}$, then ${shiftEn}:`, `把 $${m}$ 乘以 $${a}$，再${shiftZh}：`],
              [`${a} \\times ${m} ${op} ${Math.abs(b)} = ${value}`],
            ],
          ],
          [
            `Undoing the steps, $(${value} ${b < 0 ? "+" : "-"} ${Math.abs(b)}) \\div ${a} = ${m}$, the original ${which[0]}.`,
            `把步骤倒过来：$(${value} ${b < 0 ? "+" : "-"} ${Math.abs(b)}) \\div ${a} = ${m}$，正是原来的${which[1]}。`,
          ],
          [
            [
              a * (m + b),
              `This shifts before multiplying; the values are multiplied by $${a}$ first.`,
              `这里先平移再乘；题目是先乘以 $${a}$。`,
            ],
            [m + b, `This forgets to multiply by $${a}$.`, `这里忘了乘以 $${a}$。`],
            [a * m, `This forgets to ${shiftEn} after multiplying.`, `这里乘完后忘了${shiftZh}。`],
          ],
        );
      },
    ),
    kp(
      "spread-under-a-transformation",
      t("Spread under a transformation", "变换后的离散程度"),
      t(
        "Adding a constant to every value shifts the data without spreading it, so the standard deviation and range do not change. Multiplying every value by $a$ multiplies every distance between values by $|a|$, so the standard deviation becomes $|a|$ times as large.\n\n> **Watch out.** Never add the constant to the standard deviation: a shift moves every value but keeps the distances between them. And a multiplier scales the standard deviation by $|a|$, not by $a^2$.",
        "每个值都加上一个常数只会平移数据，不会改变分散程度，所以标准差和极差不变。每个值都乘以 $a$ 会把值之间的每个距离乘以 $|a|$，所以标准差变为原来的 $|a|$ 倍。\n\n> **注意。** 绝不要把常数加到标准差上：平移移动了每个值，但值之间的距离不变。乘数使标准差变为 $|a|$ 倍，不是 $a^2$ 倍。",
      ),
      (rng) => {
        const a = rng.int(2, 6);
        const b = rng.nonZero(-20, 20);
        const s = Q.of(rng.int(2, 60), rng.pick([1, 10]));
        const kind = rng.pick(["both", "add", "multiply"] as const);
        const value = kind === "add" ? s : s.mul(Q.of(a));
        const desc =
          kind === "add"
            ? [`${b > 0 ? `increased by $${b}$` : `decreased by $${-b}$`}`, `${b > 0 ? `加上 $${b}$` : `减去 $${-b}$`}`]
            : kind === "multiply"
              ? [`multiplied by $${a}$`, `乘以 $${a}$`]
              : [
                  `multiplied by $${a}$ and then ${b > 0 ? `increased by $${b}$` : `decreased by $${-b}$`}`,
                  `乘以 $${a}$，再${b > 0 ? `加上 $${b}$` : `减去 $${-b}$`}`,
                ];
        const [shiftEn, shiftZh] = b > 0 ? [`adds $${b}$ to`, `加上了 $${b}$`] : [`subtracts $${-b}$ from`, `减去了 $${-b}$`];
        const shiftStep: Walk = [
          ["Ignore the shift", "平移不影响"],
          [
            "Adding the same number to every value moves the data without spreading it, so the standard deviation does not change.",
            "每个值都加上同一个数只会移动数据，不会使它更分散，所以标准差不变。",
          ],
        ];
        const scaleStep: Walk = [
          ["Scale the spread", "按倍数放大离散程度"],
          [
            `Multiplying by $${a}$ makes every distance between values $${a}$ times as long, so the standard deviation is multiplied by $${a}$:`,
            `乘以 $${a}$ 使值之间的每个距离都变为 $${a}$ 倍，所以标准差也乘以 $${a}$：`,
          ],
          [`${a} \\times ${dec(s)} = ${dec(value)}`],
        ];
        const whys: Why[] =
          kind === "add"
            ? [
                [
                  s.mul(Q.of(a)).add(Q.of(b)),
                  "This changes the standard deviation, but shifting every value by the same amount leaves the spread as it was.",
                  "这里改变了标准差，但每个值平移同样的量，离散程度保持原样。",
                ],
                [
                  s.add(Q.of(b)),
                  `This ${shiftEn} the standard deviation; a shift does not change the spread.`,
                  `这里给标准差${shiftZh}；平移不改变离散程度。`,
                ],
                [
                  s.mul(Q.of(a * a)),
                  "This scales the standard deviation, but no value was multiplied; the values were only shifted.",
                  "这里把标准差放大了，但没有值被乘过；数据只是平移了。",
                ],
              ]
            : [
                [
                  s.mul(Q.of(a)).add(Q.of(b)),
                  kind === "both"
                    ? `This also ${shiftEn} the standard deviation; the shift does not change the spread.`
                    : "This adds a constant to the standard deviation; the values were only multiplied.",
                  kind === "both" ? `这里还给标准差${shiftZh}；平移不改变离散程度。` : "这里给标准差加了一个常数；数据只是乘了一个数。",
                ],
                [
                  s.add(Q.of(b)),
                  `This shifts the standard deviation instead of multiplying it by $${a}$.`,
                  `这里平移了标准差，而不是把它乘以 $${a}$。`,
                ],
                [
                  s.mul(Q.of(a * a)),
                  `This multiplies by $${a}^2 = ${a * a}$; distances grow by $${a}$, so the standard deviation does too.`,
                  `这里乘了 $${a}^2 = ${a * a}$；距离变为 $${a}$ 倍，标准差也只变为 $${a}$ 倍。`,
                ],
                [
                  s,
                  `This leaves the standard deviation unchanged; multiplying by $${a}$ spreads the values $${a}$ times as far apart.`,
                  `这里标准差没变；乘以 $${a}$ 会使值之间的距离变为 $${a}$ 倍。`,
                ],
              ];
        return worked(
          [
            `A data set has a standard deviation of $${dec(s)}$. Each value is ${desc[0]}. What is the standard deviation of the new data set?`,
            `一组数据的标准差为 $${dec(s)}$。把每个值都${desc[1]}。新数据的标准差是多少？`,
          ],
          value,
          kind === "add" ? [shiftStep] : kind === "multiply" ? [scaleStep] : [scaleStep, shiftStep],
          kind === "add"
            ? [
                `For example, $1$ and $3$ are $2$ apart, and so are $1 ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ and $3 ${b < 0 ? "-" : "+"} ${Math.abs(b)}$.`,
                `例如 $1$ 和 $3$ 相距 $2$，$1 ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ 和 $3 ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ 也相距 $2$。`,
              ]
            : [
                `For example, $1$ and $3$ are $2$ apart, and $${a}$ and $${3 * a}$ are $${2 * a}$ apart, $${a}$ times as far.`,
                `例如 $1$ 和 $3$ 相距 $2$，而 $${a}$ 和 $${3 * a}$ 相距 $${2 * a}$，是 $${a}$ 倍。`,
              ],
          whys.filter(([w]) => asQ(w).sign() > 0),
          { form: "decimal" },
        );
      },
    ),
  ],
  [
    [
      "Every player on a team scores $2, 4$ and $6$ points, and then the league doubles all scores and adds a $5$-point bonus. Each score becomes $2x + 5$: $9, 13$ and $17$.",
      "一个队的得分是 $2$、$4$ 和 $6$，联盟把所有得分翻倍，再加 $5$ 分奖励。每个得分变成 $2x + 5$：$9$、$13$ 和 $17$。",
    ],
    [
      "The mean goes from $4$ to $2 \\times 4 + 5 = 13$, but the gaps go from $2$ to $4$: the bonus moved the data without spreading it.",
      "平均数从 $4$ 变为 $2 \\times 4 + 5 = 13$，而间距从 $2$ 变为 $4$：奖励分只是移动了数据，没有让它更分散。",
    ],
    [
      "find the new mean or median after every value is transformed, and see how the standard deviation and the range respond.",
      "求每个值都变换后的平均数或中位数，并看标准差和极差怎样变化。",
    ],
  ],
);

/** comparingDataPointsToLinesOfBestFit compares observed values with the values a line of best fit predicts. */
export const comparingDataPointsToLinesOfBestFit = topic(
  "comparing-data-points-to-lines-of-best-fit",
  t("Comparing Data Points to Lines of Best Fit", "比较数据点与最佳拟合直线"),
  t(
    "Compare an observed data point with the value predicted by a line of best fit: whether it lies above or below the line, and by how much.",
    "比较观测数据点与最佳拟合直线的预测值：它在直线上方还是下方，以及相差多少。",
  ),
  ["predictions-with-trend-lines"],
  ["HSS.ID.B.6.B", "8.SP.A.3"],
  [
    kp(
      "observed-minus-predicted",
      t("Observed minus predicted", "观测值减预测值"),
      t(
        "The line of best fit predicts $\\hat{y} = mx + b$ at each $x$. The difference between the observed value and the prediction, $y - \\hat{y}$, is the residual: positive when the point lies above the line and negative when it lies below.\n\n> **Watch out.** Subtract in the order observed minus predicted, and find the prediction first by putting the point's $x$ into the line. Subtracting only the intercept is not the prediction.",
        "最佳拟合直线在每个 $x$ 处给出预测值 $\\hat{y} = mx + b$。观测值与预测值之差 $y - \\hat{y}$ 叫作残差：点在直线上方时为正，在下方时为负。\n\n> **注意。** 要按“观测值减预测值”的顺序相减，并且先把点的 $x$ 代入直线求出预测值。只减去截距并不是预测值。",
      ),
      (rng) => {
        const m = Q.of(rng.nonZero(-30, 30), rng.pick([1, 2, 10]));
        const b = rng.int(-20, 80);
        const x = rng.int(1, 20);
        const yhat = m.mul(Q.of(x)).add(Q.of(b));
        const r = Q.of(rng.nonZero(-40, 40), rng.pick([1, 2, 10]));
        const y = yhat.add(r);
        const mx = m.sign() < 0 ? `(${dec(m)})` : dec(m);
        const yh = yhat.sign() < 0 ? `(${dec(yhat)})` : dec(yhat);
        return worked(
          [
            `The line of best fit for a data set is $\\hat{y} = ${linear(m, b)}$. One data point is $(${x}, ${dec(y)})$. What is the observed value minus the value predicted by the line?`,
            `一组数据的最佳拟合直线为 $\\hat{y} = ${linear(m, b)}$。其中一个数据点是 $(${x}, ${dec(y)})$。观测值减去直线的预测值等于多少？`,
          ],
          r,
          [
            [
              ["Find the prediction", "求预测值"],
              [`Put $x = ${x}$ into the line:`, `把 $x = ${x}$ 代入直线：`],
              [`\\hat{y} = ${mx} \\times ${x} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${dec(yhat)}`],
            ],
            [
              ["Subtract", "相减"],
              [`The observed value is $${dec(y)}$, so observed minus predicted is:`, `观测值是 $${dec(y)}$，所以观测值减预测值为：`],
              [`${dec(y)} - ${yh} = ${dec(r)}`],
            ],
          ],
          [
            `The result is ${r.sign() > 0 ? "positive, and the point is above the line" : "negative, and the point is below the line"}: $${dec(y)}$ is ${r.sign() > 0 ? "more" : "less"} than $${dec(yhat)}$.`,
            `结果为${r.sign() > 0 ? "正，点在直线上方" : "负，点在直线下方"}：$${dec(y)}$ ${r.sign() > 0 ? "大于" : "小于"} $${dec(yhat)}$。`,
          ],
          [
            [r.neg(), "This is predicted minus observed; subtract the other way.", "这是预测值减观测值；应该反过来减。"],
            [yhat, "This is the predicted value itself; subtract it from the observed value.", "这是预测值本身；还要用观测值减去它。"],
            [
              y.sub(Q.of(b)),
              `This subtracts only the intercept $${b}$; the prediction at $x = ${x}$ is $${dec(yhat)}$.`,
              `这里只减去了截距 $${b}$；$x = ${x}$ 处的预测值是 $${dec(yhat)}$。`,
            ],
          ],
          { form: "decimal" },
        );
      },
    ),
    kp(
      "above-or-below-the-line",
      t("Above or below the line", "在直线上方还是下方"),
      t(
        "A data point lies above the line of best fit when its observed value is greater than the value the line predicts at the same input, and below when it is less. So the line overestimates points below it and underestimates points above it.\n\n> **Watch out.** Compare the observed value with the prediction at the same $x$, not with the intercept or with the $x$ value itself.",
        "当数据点的观测值大于直线在同一输入处的预测值时，点在最佳拟合直线上方；小于时在下方。所以直线高估了它下方的点，低估了它上方的点。\n\n> **注意。** 要把观测值与同一个 $x$ 处的预测值比较，不是与截距或 $x$ 本身比较。",
      ),
      (rng) => {
        const m = rng.nonZero(-12, 12);
        const b = rng.int(-30, 60);
        const x = rng.int(1, 15);
        const yhat = m * x + b;
        const d = rng.pick([1, -1, 0]) * rng.int(1, 25);
        const y = yhat + d;
        const label = (s: number) =>
          t(s > 0 ? "Above the line" : s < 0 ? "Below the line" : "On the line", s > 0 ? "在直线上方" : s < 0 ? "在直线下方" : "在直线上");
        const s = Math.sign(d);
        const rel = s > 0 ? ["greater than", "大于"] : s < 0 ? ["less than", "小于"] : ["equal to", "等于"];
        const why = (v: number): Reason => [
          label(v).en,
          `A point is ${v > 0 ? "above" : v < 0 ? "below" : "on"} the line only when its value is ${v > 0 ? "greater than" : v < 0 ? "less than" : "equal to"} the prediction, but $${y}$ is ${rel[0]} $${yhat}$.`,
          `只有观测值${v > 0 ? "大于" : v < 0 ? "小于" : "等于"}预测值时，点才${v > 0 ? "在直线上方" : v < 0 ? "在直线下方" : "在直线上"}，而 $${y}$ ${rel[1]} $${yhat}$。`,
        ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `A line of best fit is $\\hat{y} = ${linear(m, b)}$. Where does the data point $(${x}, ${y})$ lie relative to the line?`,
              `最佳拟合直线为 $\\hat{y} = ${linear(m, b)}$。数据点 $(${x}, ${y})$ 相对于直线在什么位置？`,
            ),
            label(s),
            [1, -1, 0].filter((v) => v !== s).map(label),
            walkThrough(
              [
                [
                  ["Find the prediction", "求预测值"],
                  [`At $x = ${x}$ the line predicts:`, `在 $x = ${x}$ 处，直线的预测值为：`],
                  [`\\hat{y} = ${m < 0 ? `(${m})` : m} \\times ${x} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${yhat}`],
                ],
                [
                  ["Compare", "比较"],
                  [
                    `The observed value $${y}$ is ${rel[0]} $${yhat}$, so the point is ${s > 0 ? "above" : s < 0 ? "below" : "on"} the line.`,
                    `观测值 $${y}$ ${rel[1]} $${yhat}$，所以点${s > 0 ? "在直线上方" : s < 0 ? "在直线下方" : "在直线上"}。`,
                  ],
                ],
              ],
              [
                `Observed minus predicted is $${y} - ${yhat < 0 ? `(${yhat})` : yhat} = ${d}$, which is ${s > 0 ? "positive" : s < 0 ? "negative" : "zero"}.`,
                `观测值减预测值为 $${y} - ${yhat < 0 ? `(${yhat})` : yhat} = ${d}$，${s > 0 ? "是正数" : s < 0 ? "是负数" : "等于零"}。`,
              ],
            ),
          ),
          [1, -1, 0].filter((v) => v !== s).map(why),
        );
      },
    ),
  ],
  [
    [
      "A line of best fit for study time and test scores is $\\hat{y} = 5x + 50$. A student who studied $6$ hours scored $85$, and the line gives a score to compare with.",
      "学习时间与测验成绩的最佳拟合直线为 $\\hat{y} = 5x + 50$。一个学习了 $6$ 小时的学生得了 $85$ 分，直线给出了一个可以比较的分数。",
    ],
    [
      "The line predicts $5 \\times 6 + 50 = 80$, so the student scored $85 - 80 = 5$ points above it.",
      "直线预测 $5 \\times 6 + 50 = 80$，所以这个学生比它高 $85 - 80 = 5$ 分。",
    ],
    [
      "find observed minus predicted for a data point, decide whether it lies above or below the line, and find the point farthest from it.",
      "求数据点的观测值减预测值，判断它在直线上方还是下方，并找出离直线最远的点。",
    ],
  ],
);

/** satFundamentalsDataTopics are the problem-solving and data topics written for SAT Math Fundamentals. */
export const satFundamentalsDataTopics: readonly TopicDef[] = [
  manipulatingRatiosInVariousContexts,
  unitConversionsUsingBaseUnitsOfMass,
  unitConversionsUsingBaseUnitsOfLength,
  unitConversionsUsingUnitsOfTime,
  convertingUnitsOfAreaToLargerUnits,
  convertingBetweenMixedUnitsContainingSquares,
  density,
  interpretingDescriptionsOfPhysicalPhenomena,
  interpretingRatesOfChangeOfPhysicalPhenomena,
  combiningMeans,
  determiningUnknownObservationsGivenStatisticalMetrics,
  boundingStatisticsForGroupedData,
  effectsOfDataChangeOnTheMean,
  comparingEffectsOfDataChangeOnMeasuresOfCentrality,
  statisticalEffectsOfDataTransformations,
  comparingDataPointsToLinesOfBestFit,
];

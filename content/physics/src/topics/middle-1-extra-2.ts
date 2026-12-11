import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** G is the gravitational field strength in N/kg that Chinese middle school problems take. */
const G = 10;
/** gNote tells learners which value of g to take. */
const gNote = t(" Take $g = 10\\ \\mathrm{N/kg}$.", "$g$ 取 $10\\ \\mathrm{N/kg}$。");
/** RHO_W is the density of water in kg/m³. */
const RHO_W = 1000;
/** P0 is the standard air pressure in Pa that middle school problems take. */
const P0 = 1e5;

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
/** withG adds the note on g to a prompt in both locales. */
const withG = (en: string, zh: string): Text => t(`${en}${gNote.en}`, `${zh}${gNote["zh-CN"]}`);

/** fig makes a figure from its drawing and its description in both locales. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** r2 rounds a coordinate to two decimals. */
const r2 = (x: number) => Math.round(x * 100) / 100;
/** svg wraps a drawing in an SVG element of the given size. */
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
/** label writes a symbol at a point. */
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
/** arrow draws a straight arrow from one point to another with a filled head, in the class given. */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = "action") => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (da: number) => `${r2(x2 - 9 * Math.cos(a + da))} ${r2(y2 - 9 * Math.sin(a + da))}`;
  return `<g class="${cls}"><path d="M${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)}"/><path d="M${r2(x2)} ${r2(y2)} L${h(0.4)} L${h(-0.4)} Z" fill="currentColor"/></g>`;
};
/** ground draws a level surface with hatching below it. */
const ground = (x1: number, x2: number, y: number) => {
  let hatch = "";
  for (let x = x1 + 6; x <= x2; x += 12) hatch += `M${r2(x)} ${r2(y)} l-6 7 `;
  return `<path d="M${r2(x1)} ${r2(y)} H${r2(x2)}"/><path d="${hatch}" stroke-width="1"/>`;
};
// Stroboscopic photographs

const strobeIdea = t(
  `A **stroboscopic photograph** is taken in the dark while a lamp flashes at a steady rate: each flash records the moving body once, so the photo shows it at equal intervals of time. If the lamp flashes $f$ times a second, the time between two neighbouring images is
$$T = \\frac{1}{f}.$$
Between the first and the last of $n$ images there are $n - 1$ intervals, so the time is $(n - 1)T$. Equal spacing means uniform motion; growing spacing means the body is speeding up.`,
  `**频闪照片**是在暗处用频闪灯按固定频率闪光拍摄的：每闪一次记录一次物体的位置，所以照片上相邻两个像之间的时间相等。频闪灯每秒闪光 $f$ 次，相邻两像之间的时间为
$$T = \\frac{1}{f}$$
$n$ 个像中从第一个到最后一个共有 $n - 1$ 个间隔，经历的时间为 $(n - 1)T$。间距相等说明物体做匀速直线运动；间距越来越大说明物体在加速。`,
);

/** StrobeCase is a lamp flashing f times a second, n images, and the real distance from the first image to the last in cm. */
interface StrobeCase {
  readonly f: number;
  readonly n: number;
  readonly d: number;
}

const strobeCases: readonly StrobeCase[] = [
  { f: 10, n: 6, d: 60 },
  { f: 20, n: 9, d: 48 },
  { f: 5, n: 4, d: 90 },
  { f: 10, n: 11, d: 150 },
  { f: 25, n: 6, d: 36 },
  { f: 50, n: 5, d: 12 },
  { f: 10, n: 8, d: 84 },
  { f: 20, n: 11, d: 45 },
  { f: 30, n: 10, d: 54 },
  { f: 40, n: 9, d: 30 },
  { f: 5, n: 8, d: 210 },
  { f: 100, n: 7, d: 9 },
];

const strobeAverage = quantityKP(
  "average-speed-from-a-strobe-photo-middle",
  t("Average speed from a stroboscopic photo", "由频闪照片求平均速度"),
  both(
    strobeIdea,
    `For the average speed, divide the distance from the first image to the last by the time between them:
$$v = \\frac{s}{(n - 1)T}.$$

> **Watch out.** Count the **intervals**, not the images: six images are five intervals of time.`,
    `平均速度等于第一个像到最后一个像的路程除以所用的时间：
$$v = \\frac{s}{(n - 1)T}$$

> **注意。** 要数**间隔数**而不是像的个数：6 个像只有 5 个时间间隔。`,
  ),
  strobeCases,
  (c) => {
    const T = 1 / c.f;
    const time = (c.n - 1) * T;
    const v = c.d / 100 / time;
    return {
      prompt: t(
        `A stroboscopic lamp flashes $${c.f}$ times a second while a ball rolls across a table. The photo shows $${c.n}$ images of the ball, and the first and last are $${c.d}\\ \\mathrm{cm}$ apart on the table. What is the ball's average speed between them?`,
        `小球在桌面上滚动时，频闪灯每秒闪光 $${c.f}$ 次。照片上共有小球的 $${c.n}$ 个像，第一个像与最后一个像在桌面上相距 $${c.d}\\ \\mathrm{cm}$。小球在这段路程中的平均速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          c.d / 100 / (c.n * T),
          "Count the intervals between images, one fewer than the images.",
          "要数像之间的间隔数，比像的个数少 1。",
        ),
        miss(c.d / time, "Turn centimetres into metres before dividing.", "相除前先把厘米化成米。"),
      ],
      reason: t(
        `$T = \\frac{1}{${c.f}}\\ \\mathrm{s}$, and $${c.n}$ images make $${c.n - 1}$ intervals: $t = ${c.n - 1} \\times \\frac{1}{${c.f}} = ${qv(time, "s")}$.\n\n$v = \\frac{s}{t} = \\frac{${sh(c.d / 100)}}{${sh(time)}} = ${qv(v, "m/s")}$.`,
        `$T = \\frac{1}{${c.f}}\\ \\mathrm{s}$，$${c.n}$ 个像有 $${c.n - 1}$ 个间隔：$t = ${c.n - 1} \\times \\frac{1}{${c.f}} = ${qv(time, "s")}$。\n\n$v = \\frac{s}{t} = \\frac{${sh(c.d / 100)}}{${sh(time)}} = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `At $${sh(v)}\\ \\mathrm{m/s}$ the ball covers $${sh((v * 100) / c.f)}\\ \\mathrm{cm}$ per flash on average, and $${c.n - 1}$ of those make $${c.d}\\ \\mathrm{cm}$. ✓`,
        `以 $${sh(v)}\\ \\mathrm{m/s}$ 运动，小球每次闪光之间平均前进 $${sh((v * 100) / c.f)}\\ \\mathrm{cm}$，$${c.n - 1}$ 段共 $${c.d}\\ \\mathrm{cm}$。✓`,
      ),
    };
  },
);

/** StageCase is a lamp flashing f times a second and the positions of the images on a ruler in cm, the last ones equally spaced. */
interface StageCase {
  readonly f: number;
  readonly xs: readonly number[];
}

const stageCases: readonly StageCase[] = [
  { f: 10, xs: [0, 1, 3, 6, 10, 14, 18] },
  { f: 20, xs: [0, 0.5, 1.5, 3, 4.5, 6, 7.5] },
  { f: 10, xs: [0, 2, 5, 9, 14, 19, 24] },
  { f: 5, xs: [0, 1, 4, 9, 15, 21, 27] },
  { f: 25, xs: [0, 0.4, 1.2, 2.4, 3.6, 4.8, 6] },
  { f: 10, xs: [0, 1.5, 4, 7, 10, 13, 16] },
  { f: 20, xs: [0, 1, 2.5, 4.5, 7, 9.5, 12] },
  { f: 50, xs: [0, 0.2, 0.6, 1.2, 1.8, 2.4, 3] },
  { f: 5, xs: [0, 2, 6, 12, 20, 28, 36] },
  { f: 10, xs: [0, 0.5, 1.5, 3.5, 5.5, 7.5, 9.5] },
  { f: 20, xs: [0, 0.8, 2, 3.5, 5, 6.5, 8] },
  { f: 40, xs: [0, 0.5, 1.25, 2.25, 3.25, 4.25, 5.25] },
];

/** strobeFigure draws the images of a ball on a ruler, at positions in cm, with the ruler's ends marked. */
const strobeFigure = (xs: readonly number[]) => {
  const last = xs[xs.length - 1] ?? 1;
  const s = 300 / last;
  const x0 = 30;
  const dots = xs
    .map((x) => `<circle class="accent" cx="${r2(x0 + x * s)}" cy="40" r="6" fill="currentColor" fill-opacity="0.35"/>`)
    .join("");
  let ticks = "";
  for (const x of xs) ticks += `M${r2(x0 + x * s)} 60 v8 `;
  const body = [
    `<path d="M${x0 - 10} 60 H${x0 + 310}"/>`,
    `<path d="${ticks}" stroke-width="1"/>`,
    dots,
    ...xs.map((x) => label(x0 + x * s, 84, String(x))),
    label(x0 + 320, 84, "cm", "start"),
  ].join("");
  return fig(
    svg(370, 95, body),
    `A stroboscopic photo of a ball moving to the right above a ruler. The images are at ${xs.join(", ")} cm.`,
    `小球向右运动的频闪照片，下方是刻度尺。各像的位置依次为 ${xs.join("、")} cm。`,
  );
};

const strobeStage = quantityKP(
  "speed-in-the-steady-stage-of-a-strobe-photo-middle",
  t("Speed in the steady stage of a strobe photo", "频闪照片中匀速阶段的速度"),
  both(
    strobeIdea,
    `To find the speed in a stage, read the positions of the images on the ruler. Where the spacing stops growing and stays the same, the body moves uniformly, and its speed is one spacing divided by one interval:
$$v = \\frac{\\Delta s}{T} = \\Delta s \\cdot f.$$

> **Watch out.** Use only the stage of equal spacing; averaging from the first image takes in the slower start and gives too small a speed.`,
    `求某一阶段的速度，先读出各像在刻度尺上的位置。间距不再增大、保持相等的那一段，物体做匀速直线运动，速度等于一个间距除以一个时间间隔：
$$v = \\frac{\\Delta s}{T} = \\Delta s \\cdot f$$

> **注意。** 只用间距相等的那一段；从第一个像开始求平均会把较慢的起始阶段算进去，得到的速度偏小。`,
  ),
  stageCases,
  (c) => {
    const n = c.xs.length;
    const last = c.xs[n - 1] ?? 0;
    const step = last - (c.xs[n - 2] ?? 0);
    const v = (step / 100) * c.f;
    const avg = (last / 100) * (c.f / (n - 1));
    const list = c.xs.join(",\\ ");
    const listZh = list;
    return {
      prompt: t(
        `A lamp flashing $${c.f}$ times a second photographs a toy car starting off along a ruler. Its images are at $${list}\\ \\mathrm{cm}$. At the end its spacing stops changing. What is its speed in that steady stage?`,
        `频闪灯每秒闪光 $${c.f}$ 次，拍下玩具车沿刻度尺起动的过程，各像的位置依次为 $${listZh}\\ \\mathrm{cm}$。最后几段间距不再变化。玩具车在这一匀速阶段的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          avg,
          "That is the average over the whole photo, slow start included; use only the steady stage.",
          "那是整张照片的平均速度，包括了较慢的起始阶段；只用匀速阶段。",
        ),
        miss(
          step / 100 / c.f,
          "Divide the spacing by the time between flashes, $\\frac{1}{f}$, which is multiplying by $f$.",
          "间距要除以闪光间隔 $\\frac{1}{f}$，也就是乘以 $f$。",
        ),
      ],
      figure: strobeFigure(c.xs),
      reason: t(
        `The last spacings are all $${sh(step)}\\ \\mathrm{cm}$, and each takes $T = \\frac{1}{${c.f}}\\ \\mathrm{s}$.\n\n$v = \\frac{${sh(step / 100)}\\ \\mathrm{m}}{${sh(1 / c.f)}\\ \\mathrm{s}} = ${qv(v, "m/s")}$.`,
        `最后几段间距都是 $${sh(step)}\\ \\mathrm{cm}$，每段用时 $T = \\frac{1}{${c.f}}\\ \\mathrm{s}$。\n\n$v = \\frac{${sh(step / 100)}\\ \\mathrm{m}}{${sh(1 / c.f)}\\ \\mathrm{s}} = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `The steady speed is more than the average over the whole photo, $${sh(avg)}\\ \\mathrm{m/s}$, as it must be for a car that started slowly. ✓`,
        `匀速阶段的速度大于整张照片的平均速度 $${sh(avg)}\\ \\mathrm{m/s}$，对起步较慢的车理应如此。✓`,
      ),
    };
  },
);

/** ScaleCase is a photo reduced 1 : k, the spacing of images on the photo in mm, and the flashes per second. */
interface ScaleCase {
  readonly k: number;
  readonly mm: number;
  readonly f: number;
}

const scaleCases: readonly ScaleCase[] = [
  { k: 10, mm: 4, f: 10 },
  { k: 20, mm: 5, f: 5 },
  { k: 50, mm: 3, f: 10 },
  { k: 100, mm: 6, f: 2 },
  { k: 10, mm: 7, f: 20 },
  { k: 25, mm: 8, f: 5 },
  { k: 40, mm: 2.5, f: 10 },
  { k: 200, mm: 4.5, f: 2 },
  { k: 30, mm: 6, f: 4 },
  { k: 15, mm: 9, f: 10 },
  { k: 60, mm: 3.5, f: 5 },
  { k: 80, mm: 1.5, f: 25 },
];

const strobeScale = quantityKP(
  "real-speed-from-a-reduced-strobe-photo-middle",
  t("Real speed from a reduced strobe photo", "由缩小的频闪照片求实际速度"),
  both(
    strobeIdea,
    `A photo is usually smaller than life. If it is reduced in the ratio $1 : k$, a spacing $d$ on the photo is $kd$ in reality, so the real speed is
$$v = \\frac{kd}{T} = kdf.$$

> **Watch out.** Scale the photo's length up to the real one **before** dividing by the time, and turn millimetres into metres.`,
    `照片一般比实物小。若照片与实物之比为 $1 : k$，照片上的间距 $d$ 对应实际距离 $kd$，所以实际速度为
$$v = \\frac{kd}{T} = kdf$$

> **注意。** 先把照片上的长度按比例**放大**成实际长度，再除以时间，并把毫米化成米。`,
  ),
  scaleCases,
  (c) => {
    const real = (c.k * c.mm) / 1000;
    const v = real * c.f;
    return {
      prompt: t(
        `A photo of a runner, taken with a lamp flashing $${c.f}$ times a second, is reduced to $1 : ${c.k}$ of real life. On the photo, neighbouring images of the runner are $${c.mm}\\ \\mathrm{mm}$ apart. What is the runner's real speed?`,
        `用每秒闪光 $${c.f}$ 次的频闪灯拍摄跑步的人，照片与实际的比例为 $1 : ${c.k}$。照片上人的相邻两个像相距 $${c.mm}\\ \\mathrm{mm}$。人跑步的实际速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          (c.mm / 1000) * c.f,
          "That is the speed on the photo; scale the distance up by $k$.",
          "那是照片上的速度；要把距离按 $k$ 放大。",
        ),
        miss(
          real / c.f,
          "The time between images is $\\frac{1}{f}$: multiply by $f$, do not divide.",
          "两像间的时间是 $\\frac{1}{f}$：应乘以 $f$，不是除以。",
        ),
      ],
      reason: t(
        `Real spacing: $${c.k} \\times ${c.mm}\\ \\mathrm{mm} = ${sh(c.k * c.mm)}\\ \\mathrm{mm} = ${qv(real, "m")}$; time between images $\\frac{1}{${c.f}}\\ \\mathrm{s}$.\n\n$v = ${sh(real)} \\times ${c.f} = ${qv(v, "m/s")}$.`,
        `实际间距：$${c.k} \\times ${c.mm}\\ \\mathrm{mm} = ${sh(c.k * c.mm)}\\ \\mathrm{mm} = ${qv(real, "m")}$；两像间时间 $\\frac{1}{${c.f}}\\ \\mathrm{s}$。\n\n$v = ${sh(real)} \\times ${c.f} = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `In one second the runner covers $${c.f}$ spacings, $${sh(v)}\\ \\mathrm{m}$, a sensible speed for a person on foot. ✓`,
        `每秒跑过 $${c.f}$ 个间距，即 $${sh(v)}\\ \\mathrm{m}$，对跑步的人是合理的速度。✓`,
      ),
    };
  },
);

/** stroboscopicPhotographsMiddle is the topic of reading times, distances and speeds from stroboscopic photographs. */
export const stroboscopicPhotographsMiddle: TopicDef = {
  id: "stroboscopic-photographs-middle",
  title: t("Stroboscopic Photographs", "频闪照片"),
  summary: t(
    "Read a stroboscopic photo: the average speed between images, the speed in a steady stage, and the real speed from a reduced photo.",
    "读频闪照片：两像之间的平均速度、匀速阶段的速度，以及由缩小的照片求实际速度。",
  ),
  strand: "mechanics",
  prerequisites: ["measuring-average-speed"],
  encompasses: [],
  intro: t(
    "A flashing lamp in a dark room records a moving ball again and again at equal intervals of time, all on one photo. The spacing of the images shows at a glance whether the ball moves steadily or speeds up, and with a ruler and the flash rate it gives the speed itself.",
    "暗室里一闪一闪的灯，在同一张照片上按相等的时间间隔一次次记录下运动的小球。像的间距一眼就能看出小球是匀速还是在加速；再借助刻度尺和闪光频率，就能求出它的速度。",
  ),
  knowledgePoints: [strobeAverage, strobeStage, strobeScale],
};

// Speed checks on roads

const sectionIdea = t(
  `On a motorway, **section speed checks** photograph each car as it enters and as it leaves a stretch of known length $s$. The car's **average speed** over the stretch is
$$v = \\frac{s}{t},$$
where $t$ is the time between the two photos. If $v$ is over the limit, the car was speeding somewhere in the stretch, even if it slowed down at both cameras. Since $1\\ \\mathrm{h} = 60\\ \\mathrm{min}$, a time in minutes is divided by $60$ to give hours.`,
  `高速公路上的**区间测速**在车辆驶入和驶出一段已知长度 $s$ 的路段时各拍一次照片，车辆在这一路段的**平均速度**为
$$v = \\frac{s}{t}$$
$t$ 是两次拍照的时间间隔。如果 $v$ 超过限速，说明车辆在路段中某处超速了，即使它经过两个摄像头时都减了速。因为 $1\\ \\mathrm{h} = 60\\ \\mathrm{min}$，以分钟计的时间要除以 $60$ 化成小时。`,
);

/** SectionCase is a section of s km driven in t minutes. */
interface SectionCase {
  readonly s: number;
  readonly t: number;
}

const sectionCases: readonly SectionCase[] = [
  { s: 20, t: 10 },
  { s: 15, t: 9 },
  { s: 30, t: 16 },
  { s: 12, t: 8 },
  { s: 25, t: 12 },
  { s: 18, t: 10 },
  { s: 40, t: 24 },
  { s: 9, t: 5 },
  { s: 22, t: 12 },
  { s: 35, t: 20 },
  { s: 16, t: 7.5 },
  { s: 27, t: 15 },
];

const sectionAverage = quantityKP(
  "average-speed-in-a-checked-section-middle",
  t("Average speed in a checked section", "区间测速中的平均速度"),
  both(
    sectionIdea,
    `Turn the time into hours first: $t = \\frac{\\text{minutes}}{60}\\ \\mathrm{h}$, then $v = \\frac{s}{t}$ in $\\mathrm{km/h}$.

> **Watch out.** Kilometres divided by minutes gives km/min, not km/h: multiply by $60$.`,
    `先把时间化成小时：$t = \\frac{\\text{分钟数}}{60}\\ \\mathrm{h}$，再求 $v = \\frac{s}{t}$，单位是 $\\mathrm{km/h}$。

> **注意。** 千米除以分钟得到的是 km/min，不是 km/h：要再乘以 $60$。`,
  ),
  sectionCases,
  (c) => {
    const v = (c.s / c.t) * 60;
    return {
      prompt: t(
        `A section-speed check covers $${c.s}\\ \\mathrm{km}$ of motorway. A car is photographed entering it and, $${c.t}\\ \\mathrm{min}$ later, leaving it. What was its average speed over the section?`,
        `某高速公路的区间测速路段长 $${c.s}\\ \\mathrm{km}$。一辆汽车驶入时被拍照，$${c.t}\\ \\mathrm{min}$ 后驶出时再次被拍照。它在该路段的平均速度是多少？`,
      ),
      answer: v,
      unit: "km/h",
      mistakes: [
        miss(c.s / c.t, "That is km per minute; there are $60$ minutes in an hour.", "那是每分钟的千米数；1 小时有 60 分钟。"),
        miss(v / 3.6, "That is the speed in m/s; the question wants km/h.", "那是以 m/s 为单位的速度；题目要求 km/h。"),
      ],
      reason: t(
        `$t = \\frac{${c.t}}{60}\\ \\mathrm{h} = ${qv(c.t / 60, "h")}$.\n\n$v = \\frac{s}{t} = \\frac{${c.s}}{${sh(c.t / 60)}} = ${qv(v, "km/h")}$.`,
        `$t = \\frac{${c.t}}{60}\\ \\mathrm{h} = ${qv(c.t / 60, "h")}$。\n\n$v = \\frac{s}{t} = \\frac{${c.s}}{${sh(c.t / 60)}} = ${qv(v, "km/h")}$。`,
      ),
      check: t(
        `In one minute the car averaged $${sh(c.s / c.t)}\\ \\mathrm{km}$, and $60$ such minutes make $${sh(v)}\\ \\mathrm{km}$. ✓`,
        `汽车平均每分钟行驶 $${sh(c.s / c.t)}\\ \\mathrm{km}$，$60$ 分钟共 $${sh(v)}\\ \\mathrm{km}$。✓`,
      ),
    };
  },
);

/** LimitCase is a section of s km with a speed limit of v km/h. */
interface LimitCase {
  readonly s: number;
  readonly v: number;
}

const limitCases: readonly LimitCase[] = [
  { s: 20, v: 100 },
  { s: 30, v: 120 },
  { s: 15, v: 80 },
  { s: 24, v: 120 },
  { s: 12, v: 60 },
  { s: 18, v: 90 },
  { s: 40, v: 100 },
  { s: 9, v: 60 },
  { s: 35, v: 100 },
  { s: 22, v: 110 },
  { s: 16, v: 80 },
  { s: 50, v: 120 },
];

const sectionLimit = quantityKP(
  "least-time-through-a-checked-section-middle",
  t("Least legal time through a checked section", "通过区间测速路段的最短时间"),
  both(
    sectionIdea,
    `A car keeps to the limit $v_{\\max}$ over the section only if its average speed is no more than $v_{\\max}$, that is, if it takes at least
$$t_{\\min} = \\frac{s}{v_{\\max}}.$$

> **Watch out.** $\\frac{s}{v}$ with $s$ in km and $v$ in km/h gives **hours**; multiply by $60$ for minutes.`,
    `汽车在该路段不超速，平均速度就不能超过 $v_{\\max}$，也就是所用时间至少为
$$t_{\\min} = \\frac{s}{v_{\\max}}$$

> **注意。** $s$ 以 km、$v$ 以 km/h 为单位时，$\\frac{s}{v}$ 得到的是**小时**；乘以 $60$ 化成分钟。`,
  ),
  limitCases,
  (c) => {
    const h = c.s / c.v;
    const min = h * 60;
    return {
      prompt: t(
        `A section-speed check on a $${c.s}\\ \\mathrm{km}$ stretch of motorway has a limit of $${c.v}\\ \\mathrm{km/h}$. What is the least time, in minutes, a car may take through it without being fined?`,
        `某高速公路区间测速路段长 $${c.s}\\ \\mathrm{km}$，限速 $${c.v}\\ \\mathrm{km/h}$。汽车通过该路段至少要用多少分钟才不会被处罚？`,
      ),
      answer: min,
      unit: "min",
      mistakes: [
        miss(h, "That is the time in hours; multiply by $60$.", "那是以小时为单位的时间；要乘以 $60$。"),
        miss(
          (c.v / c.s) * 60,
          "Time is distance divided by speed, not speed divided by distance.",
          "时间等于路程除以速度，不是速度除以路程。",
        ),
      ],
      reason: t(
        `$t_{\\min} = \\frac{s}{v_{\\max}} = \\frac{${c.s}}{${c.v}}\\ \\mathrm{h} = ${qv(h, "h")}$.\n\n$${sh(h)}\\ \\mathrm{h} = ${sh(h)} \\times 60\\ \\mathrm{min} = ${qv(min, "min")}$.`,
        `$t_{\\min} = \\frac{s}{v_{\\max}} = \\frac{${c.s}}{${c.v}}\\ \\mathrm{h} = ${qv(h, "h")}$。\n\n$${sh(h)}\\ \\mathrm{h} = ${sh(h)} \\times 60\\ \\mathrm{min} = ${qv(min, "min")}$。`,
      ),
      check: t(
        `Taking exactly $${sh(min)}\\ \\mathrm{min}$ gives an average of $\\frac{${c.s}}{${sh(min)}/60} = ${c.v}\\ \\mathrm{km/h}$, just at the limit. ✓`,
        `恰好用 $${sh(min)}\\ \\mathrm{min}$ 时，平均速度为 $\\frac{${c.s}}{${sh(min)}/60} = ${c.v}\\ \\mathrm{km/h}$，正好等于限速。✓`,
      ),
    };
  },
);

/** RestCase is a section of s km with a limit of v km/h, the first s1 km of which a car drove at v1 km/h. */
interface RestCase {
  readonly s: number;
  readonly v: number;
  readonly s1: number;
  readonly v1: number;
}

const restCases: readonly RestCase[] = [
  { s: 20, v: 100, s1: 10, v1: 120 },
  { s: 30, v: 120, s1: 12, v1: 144 },
  { s: 15, v: 80, s1: 6, v1: 90 },
  { s: 24, v: 120, s1: 9, v1: 135 },
  { s: 12, v: 60, s1: 4, v1: 80 },
  { s: 18, v: 90, s1: 10, v1: 100 },
  { s: 40, v: 100, s1: 15, v1: 125 },
  { s: 10, v: 60, s1: 3, v1: 90 },
  { s: 36, v: 120, s1: 20, v1: 150 },
  { s: 21, v: 105, s1: 7, v1: 140 },
  { s: 16, v: 80, s1: 8, v1: 96 },
  { s: 50, v: 120, s1: 30, v1: 135 },
];

const sectionRest = quantityKP(
  "highest-speed-for-the-rest-of-a-checked-section-middle",
  t("Highest speed for the rest of a checked section", "区间测速路段剩余部分的最高速度"),
  both(
    sectionIdea,
    `If a car drove the first part $s_1$ too fast, it has used less time than allowed, but the whole section must still take at least $t = \\frac{s}{v_{\\max}}$. The rest, $s - s_1$, must take the time left:
$$v_2 = \\frac{s - s_1}{\\frac{s}{v_{\\max}} - \\frac{s_1}{v_1}}.$$

> **Watch out.** Averages do not combine as numbers: the rest is **not** driven at $2v_{\\max} - v_1$. Work with times.`,
    `如果汽车前一段 $s_1$ 开得太快，它用的时间比允许的少，但通过整个路段仍至少要用 $t = \\frac{s}{v_{\\max}}$。剩下的 $s - s_1$ 只能用剩下的时间：
$$v_2 = \\frac{s - s_1}{\\frac{s}{v_{\\max}} - \\frac{s_1}{v_1}}$$

> **注意。** 平均速度不能直接加减：剩余路程的速度**不是** $2v_{\\max} - v_1$。要用时间来算。`,
  ),
  restCases,
  (c) => {
    const tAll = c.s / c.v;
    const t1 = c.s1 / c.v1;
    const v2 = (c.s - c.s1) / (tAll - t1);
    return {
      prompt: t(
        `A section-speed check covers $${c.s}\\ \\mathrm{km}$ with a limit of $${c.v}\\ \\mathrm{km/h}$. A driver covers the first $${c.s1}\\ \\mathrm{km}$ at $${c.v1}\\ \\mathrm{km/h}$. At what steady speed, at most, must the rest be driven to avoid a fine?`,
        `某区间测速路段长 $${c.s}\\ \\mathrm{km}$，限速 $${c.v}\\ \\mathrm{km/h}$。司机以 $${c.v1}\\ \\mathrm{km/h}$ 开完了前 $${c.s1}\\ \\mathrm{km}$。剩余路程最多以多大的速度匀速行驶才不会被处罚？`,
      ),
      answer: v2,
      unit: "km/h",
      mistakes: [
        miss(2 * c.v - c.v1, "Averages do not combine as numbers; work with the times.", "平均速度不能直接加减；要用时间来算。"),
        miss(c.v, "The first part was too fast, so the rest must be slower than the limit.", "前一段开得太快，剩余部分必须比限速更慢。"),
      ],
      reason: t(
        `Least time for the section: $\\frac{${c.s}}{${c.v}} = ${sh(tAll)}\\ \\mathrm{h}$. Time used: $\\frac{${c.s1}}{${c.v1}} = ${sh(t1)}\\ \\mathrm{h}$. Time left: $${sh(tAll - t1)}\\ \\mathrm{h}$.\n\n$v_2 = \\frac{${c.s - c.s1}}{${sh(tAll - t1)}} = ${qv(v2, "km/h")}$.`,
        `通过路段的最短时间：$\\frac{${c.s}}{${c.v}} = ${sh(tAll)}\\ \\mathrm{h}$。已用时间：$\\frac{${c.s1}}{${c.v1}} = ${sh(t1)}\\ \\mathrm{h}$。剩余时间：$${sh(tAll - t1)}\\ \\mathrm{h}$。\n\n$v_2 = \\frac{${c.s - c.s1}}{${sh(tAll - t1)}} = ${qv(v2, "km/h")}$。`,
      ),
      check: t(
        `The whole section then takes $${sh(t1)} + ${sh((c.s - c.s1) / v2)} = ${sh(tAll)}\\ \\mathrm{h}$, an average of exactly $${c.v}\\ \\mathrm{km/h}$. ✓`,
        `这样整个路段用时 $${sh(t1)} + ${sh((c.s - c.s1) / v2)} = ${sh(tAll)}\\ \\mathrm{h}$，平均速度恰好为 $${c.v}\\ \\mathrm{km/h}$。✓`,
      ),
    };
  },
);

/** speedChecksOnRoadsMiddle is the topic of section speed checks: average speed, least time and the speed allowed for the rest. */
export const speedChecksOnRoadsMiddle: TopicDef = {
  id: "speed-checks-on-roads-middle",
  title: t("Section Speed Checks", "区间测速"),
  summary: t(
    "Use average speed for section speed checks: a car's average over the section, the least legal time, and the highest speed left for the rest after driving too fast.",
    "用平均速度分析区间测速：汽车在路段内的平均速度、不超速的最短时间，以及前段超速后剩余路程允许的最高速度。",
  ),
  strand: "mechanics",
  prerequisites: ["measuring-average-speed"],
  encompasses: [],
  intro: t(
    "Motorways in China time cars between two cameras kilometres apart. A driver who slows down only at the cameras is still caught, because the check uses the average speed over the whole stretch. Average speed is distance over time, and this topic puts it to work on the road.",
    "我国高速公路用相距几千米的两个摄像头给车辆计时。只在摄像头前减速的司机照样会被抓到，因为区间测速看的是整个路段的平均速度。平均速度等于路程除以时间，本主题把它用到公路上。",
  ),
  knowledgePoints: [sectionAverage, sectionLimit, sectionRest],
};

// Measuring long and curved lengths

const lengthIdea = t(
  `Some lengths are too long or too curved for a ruler. Then measure something that **stands for** the length and scale up:
- a **measuring wheel** rolls along the path; each turn covers one circumference, $\\pi D$;
- a **thread** laid along a curve on a map is straightened and measured, then multiplied by the map's scale;
- **pacing**: find the length of one step over a known distance, then count steps.

Middle school problems take $\\pi = 3.14$.`,
  `有些长度太长或太弯，无法直接用刻度尺测量。这时可以测量一个能**代表**它的量，再按比例放大：
- **滚轮法**：让测量轮沿路滚动，每转一圈前进一个周长 $\\pi D$；
- **化曲为直**：用细线沿地图上的曲线放好，拉直后量出长度，再乘以地图的比例尺；
- **步测法**：先在已知距离上求出一步的长度，再数步数。

初中题目中 $\\pi$ 取 $3.14$。`,
);

/** WheelCase is a measuring wheel of diameter D cm turned n times. */
interface WheelCase {
  readonly D: number;
  readonly n: number;
}

const wheelCases: readonly WheelCase[] = [
  { D: 50, n: 40 },
  { D: 30, n: 100 },
  { D: 40, n: 25 },
  { D: 60, n: 150 },
  { D: 20, n: 80 },
  { D: 50, n: 64 },
  { D: 35, n: 200 },
  { D: 45, n: 120 },
  { D: 25, n: 36 },
  { D: 32, n: 250 },
  { D: 64, n: 75 },
  { D: 40, n: 330 },
];

const lengthWheel = quantityKP(
  "distance-by-a-measuring-wheel-middle",
  t("Distance by a measuring wheel", "用滚轮测距离"),
  both(
    lengthIdea,
    `A wheel of diameter $D$ rolled $n$ turns without slipping covers
$$s = n \\pi D.$$

> **Watch out.** One turn covers the **circumference**, $\\pi D$, not the diameter; and turn centimetres into metres at the end.`,
    `直径为 $D$ 的轮子不打滑地滚动 $n$ 圈，前进的距离为
$$s = n \\pi D$$

> **注意。** 每转一圈前进一个**周长** $\\pi D$，而不是一个直径；最后把厘米化成米。`,
  ),
  wheelCases,
  (c) => {
    const s = (c.n * 3.14 * c.D) / 100;
    return {
      prompt: t(
        `A measuring wheel of diameter $${c.D}\\ \\mathrm{cm}$ is rolled along a running track and turns $${c.n}$ times. How long is the stretch of track? Take $\\pi = 3.14$.`,
        `用直径为 $${c.D}\\ \\mathrm{cm}$ 的测量轮沿跑道滚动，轮子转了 $${c.n}$ 圈。这段跑道有多长？$\\pi$ 取 $3.14$。`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        miss(
          (c.n * c.D) / 100,
          "Each turn covers the circumference, $\\pi D$, not the diameter.",
          "每转一圈前进一个周长 $\\pi D$，不是一个直径。",
        ),
        miss(
          (c.n * 3.14 * c.D) / 200,
          "$D$ is the diameter; the circumference is $\\pi D$, not $\\pi \\frac{D}{2}$.",
          "$D$ 是直径；周长是 $\\pi D$，不是 $\\pi \\frac{D}{2}$。",
        ),
      ],
      reason: t(
        `One turn: $\\pi D = 3.14 \\times ${c.D} = ${sh(3.14 * c.D, 4)}\\ \\mathrm{cm}$.\n\n$s = ${c.n} \\times ${sh(3.14 * c.D, 4)}\\ \\mathrm{cm} = ${sh(c.n * 3.14 * c.D, 5)}\\ \\mathrm{cm} = ${qv(s, "m", 4)}$.`,
        `转一圈：$\\pi D = 3.14 \\times ${c.D} = ${sh(3.14 * c.D, 4)}\\ \\mathrm{cm}$。\n\n$s = ${c.n} \\times ${sh(3.14 * c.D, 4)}\\ \\mathrm{cm} = ${sh(c.n * 3.14 * c.D, 5)}\\ \\mathrm{cm} = ${qv(s, "m", 4)}$。`,
      ),
      check: t(
        `Each turn covers a little over three diameters, $${sh((3.14 * c.D) / 100, 4)}\\ \\mathrm{m}$, and $\\frac{${sh(s, 4)}}{${sh((3.14 * c.D) / 100, 4)}} = ${c.n}$ turns. ✓`,
        `每圈前进略多于三个直径，即 $${sh((3.14 * c.D) / 100, 4)}\\ \\mathrm{m}$，$\\frac{${sh(s, 4)}}{${sh((3.14 * c.D) / 100, 4)}} = ${c.n}$ 圈。✓`,
      ),
    };
  },
);

/** MapCase is a thread of l cm laid along a route on a map of scale 1 : k. */
interface MapCase {
  readonly l: number;
  readonly k: number;
}

const mapCases: readonly MapCase[] = [
  { l: 12.5, k: 1000000 },
  { l: 8.4, k: 500000 },
  { l: 23, k: 2000000 },
  { l: 6.5, k: 100000 },
  { l: 15.2, k: 250000 },
  { l: 31, k: 5000000 },
  { l: 9.6, k: 50000 },
  { l: 18, k: 3000000 },
  { l: 4.5, k: 200000 },
  { l: 27.5, k: 4000000 },
  { l: 11, k: 1500000 },
  { l: 7.2, k: 10000000 },
];

const lengthMap = quantityKP(
  "length-of-a-curve-on-a-map-middle",
  t("Length of a curve on a map", "用细线测地图上曲线的长度"),
  both(
    lengthIdea,
    `A map of scale $1 : k$ shows every real length $k$ times smaller. A thread laid along a winding road on the map and then straightened measures $l$, so the real road is
$$L = kl.$$
With $l$ in centimetres, divide by $100\\,000$ to get kilometres.

> **Watch out.** $1\\ \\mathrm{km} = 1000\\ \\mathrm{m} = 100\\,000\\ \\mathrm{cm}$: dividing by $1000$ gives metres, not kilometres.`,
    `比例尺为 $1 : k$ 的地图把实际长度缩小为 $\\frac{1}{k}$。用细线沿地图上弯曲的道路放好，拉直后量得长度 $l$，实际道路长
$$L = kl$$
$l$ 以厘米为单位时，除以 $100\\,000$ 得到千米。

> **注意。** $1\\ \\mathrm{km} = 1000\\ \\mathrm{m} = 100\\,000\\ \\mathrm{cm}$：除以 $1000$ 得到的是米，不是千米。`,
  ),
  mapCases,
  (c) => {
    const L = (c.l * c.k) / 100000;
    return {
      prompt: t(
        `On a map of scale $1 : ${c.k}$, a thread laid along a winding railway and then straightened measures $${c.l}\\ \\mathrm{cm}$. How long is the railway?`,
        `在比例尺为 $1 : ${c.k}$ 的地图上，用细线沿一段弯曲的铁路放好，拉直后量得长 $${c.l}\\ \\mathrm{cm}$。这段铁路实际有多长？`,
      ),
      answer: L,
      unit: "km",
      mistakes: [
        miss(
          (c.l * c.k) / 1000,
          "Dividing centimetres by $1000$ does not give kilometres; $1\\ \\mathrm{km} = 100\\,000\\ \\mathrm{cm}$.",
          "厘米除以 1000 得不到千米；$1\\ \\mathrm{km} = 100\\,000\\ \\mathrm{cm}$。",
        ),
        miss(c.l / c.k, "The real length is $k$ times the map's, not $k$ times smaller.", "实际长度是图上的 $k$ 倍，不是 $\\frac{1}{k}$。"),
      ],
      reason: t(
        `$L = kl = ${c.k} \\times ${c.l}\\ \\mathrm{cm} = ${sh(c.k * c.l, 4)}\\ \\mathrm{cm}$.\n\n$${sh(c.k * c.l, 4)}\\ \\mathrm{cm} = \\frac{${sh(c.k * c.l, 4)}}{100\\,000}\\ \\mathrm{km} = ${qv(L, "km")}$.`,
        `$L = kl = ${c.k} \\times ${c.l}\\ \\mathrm{cm} = ${sh(c.k * c.l, 4)}\\ \\mathrm{cm}$。\n\n$${sh(c.k * c.l, 4)}\\ \\mathrm{cm} = \\frac{${sh(c.k * c.l, 4)}}{100\\,000}\\ \\mathrm{km} = ${qv(L, "km")}$。`,
      ),
      check: t(
        `On this map $1\\ \\mathrm{cm}$ stands for $${sh(c.k / 100000)}\\ \\mathrm{km}$, and $${c.l}$ such centimetres make $${sh(L)}\\ \\mathrm{km}$. ✓`,
        `这张地图上 $1\\ \\mathrm{cm}$ 代表 $${sh(c.k / 100000)}\\ \\mathrm{km}$，$${c.l}\\ \\mathrm{cm}$ 代表 $${sh(L)}\\ \\mathrm{km}$。✓`,
      ),
    };
  },
);

/** PaceCase is a known distance of d m walked in n1 steps, and a path that takes n2 steps. */
interface PaceCase {
  readonly d: number;
  readonly n1: number;
  readonly n2: number;
}

const paceCases: readonly PaceCase[] = [
  { d: 20, n1: 32, n2: 240 },
  { d: 50, n1: 80, n2: 360 },
  { d: 30, n1: 50, n2: 425 },
  { d: 25, n1: 40, n2: 168 },
  { d: 100, n1: 160, n2: 900 },
  { d: 40, n1: 64, n2: 520 },
  { d: 20, n1: 25, n2: 310 },
  { d: 60, n1: 100, n2: 750 },
  { d: 15, n1: 24, n2: 136 },
  { d: 50, n1: 75, n2: 612 },
  { d: 10, n1: 16, n2: 1000 },
  { d: 80, n1: 125, n2: 450 },
];

const lengthPace = quantityKP(
  "distance-by-pacing-middle",
  t("Distance by pacing", "用步测法测距离"),
  both(
    lengthIdea,
    `Walk a known distance $d$ in your usual stride and count the steps $n_1$: one step is $\\frac{d}{n_1}$. A path that takes $n_2$ steps is then
$$s = \\frac{d}{n_1} \\, n_2.$$

> **Watch out.** First find the length of **one** step, $\\frac{d}{n_1}$; dividing the other way gives steps per metre.`,
    `先用平常的步伐走一段已知距离 $d$，数出步数 $n_1$，一步长 $\\frac{d}{n_1}$。走完一条路用了 $n_2$ 步，路长为
$$s = \\frac{d}{n_1} \\, n_2$$

> **注意。** 先求出**一步**的长度 $\\frac{d}{n_1}$；反过来相除得到的是每米的步数。`,
  ),
  paceCases,
  (c) => {
    const step = c.d / c.n1;
    const s = step * c.n2;
    return {
      prompt: t(
        `A student walks a measured $${c.d}\\ \\mathrm{m}$ in $${c.n1}$ steps. Walking the same way round the school's sports field takes $${c.n2}$ steps. How long is the way round the field?`,
        `一名同学走一段测量好的 $${c.d}\\ \\mathrm{m}$ 的距离用了 $${c.n1}$ 步。用同样的步伐绕学校操场走一圈用了 $${c.n2}$ 步。绕操场一圈有多长？`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        miss(
          (c.n1 / c.d) * c.n2,
          "$\\frac{n_1}{d}$ is steps per metre; one step is $\\frac{d}{n_1}$.",
          "$\\frac{n_1}{d}$ 是每米的步数；一步长是 $\\frac{d}{n_1}$。",
        ),
        miss(
          c.n2 * 0.5,
          "Use this student's own step length, found from the measured distance.",
          "要用这名同学自己的步长，由测量好的距离求出。",
        ),
      ],
      reason: t(
        `One step: $\\frac{${c.d}}{${c.n1}} = ${qv(step, "m")}$.\n\n$s = ${sh(step)} \\times ${c.n2} = ${qv(s, "m")}$.`,
        `一步长：$\\frac{${c.d}}{${c.n1}} = ${qv(step, "m")}$。\n\n$s = ${sh(step)} \\times ${c.n2} = ${qv(s, "m")}$。`,
      ),
      check: t(
        `The field took $\\frac{${c.n2}}{${c.n1}} = ${sh(c.n2 / c.n1)}$ times as many steps as the measured stretch, and $${sh(c.n2 / c.n1)} \\times ${c.d} = ${sh(s)}\\ \\mathrm{m}$. ✓`,
        `绕操场的步数是测量距离步数的 $\\frac{${c.n2}}{${c.n1}} = ${sh(c.n2 / c.n1)}$ 倍，$${sh(c.n2 / c.n1)} \\times ${c.d} = ${sh(s)}\\ \\mathrm{m}$。✓`,
      ),
    };
  },
);

/** measuringLongAndCurvedLengthsMiddle is the topic of measuring lengths with a wheel, a thread on a map and by pacing. */
export const measuringLongAndCurvedLengthsMiddle: TopicDef = {
  id: "measuring-long-and-curved-lengths-middle",
  title: t("Measuring Long and Curved Lengths", "长度的特殊测量"),
  summary: t(
    "Measure lengths a ruler cannot reach: with a measuring wheel, with a thread on a map, and by pacing.",
    "测量刻度尺量不了的长度：用滚轮、用细线在地图上化曲为直，以及用步测法。",
  ),
  strand: "mechanics",
  prerequisites: ["measuring-length-and-time"],
  encompasses: [],
  intro: t(
    "How long is a running track, a winding railway, the way round the school? A ruler cannot follow them, but a rolling wheel, a piece of thread on a map or a count of steps can. Each measures something that stands for the length, then scales it up.",
    "跑道有多长？弯弯曲曲的铁路有多长？绕学校一圈有多远？刻度尺无法沿着它们量，但滚动的轮子、地图上的一根细线或者数出的步数可以。每种方法都先测量一个代表长度的量，再按比例放大。",
  ),
  knowledgePoints: [lengthWheel, lengthMap, lengthPace],
};

// Calculations with gravity

const weightIdea = t(
  `A body's **weight** is proportional to its mass:
$$G = mg, \\qquad g = 10\\ \\mathrm{N/kg} \\text{ on the Earth}.$$
Mass is the amount of matter and does not change from place to place; weight depends on where the body is. On the Moon $g$ is about $\\frac{1}{6}$ of its value on the Earth. Ropes, hooks and bridges are rated by the largest force, or the largest mass, they can safely carry.`,
  `物体所受的**重力**与它的质量成正比：
$$G = mg, \\qquad \\text{地球上 } g = 10\\ \\mathrm{N/kg}$$
质量是物体所含物质的多少，不随位置改变；重力则与物体所在的位置有关。月球上的 $g$ 约为地球上的 $\\frac{1}{6}$。绳子、挂钩、桥梁都标明了能安全承受的最大拉力或最大质量。`,
);

const moonMasses = [60, 72, 90, 12, 30, 48, 3, 150, 1.2, 84, 18, 6] as const;

const gravityMoon = quantityKP(
  "weight-on-the-moon-middle",
  t("Weight on the Moon", "物体在月球上的重力"),
  both(
    weightIdea,
    `On the Moon a body keeps its mass $m$, but its weight is only
$$G_{\\text{Moon}} = \\frac{1}{6}mg.$$

> **Watch out.** Divide the **weight**, not the mass, by $6$: a $60\\ \\mathrm{kg}$ astronaut is still $60\\ \\mathrm{kg}$ on the Moon.`,
    `物体到了月球上质量 $m$ 不变，但所受重力只有
$$G_{\\text{月}} = \\frac{1}{6}mg$$

> **注意。** 变成 $\\frac{1}{6}$ 的是**重力**，不是质量：$60\\ \\mathrm{kg}$ 的宇航员到了月球上仍是 $60\\ \\mathrm{kg}$。`,
  ),
  moonMasses,
  (m) => {
    const GE = m * G;
    const GM = GE / 6;
    return {
      prompt: withG(
        `A piece of equipment has a mass of $${m}\\ \\mathrm{kg}$ on the Earth. What does it weigh on the Moon, where $g$ is $\\frac{1}{6}$ of its value on the Earth?`,
        `某件设备在地球上的质量为 $${m}\\ \\mathrm{kg}$。月球上的 $g$ 是地球上的 $\\frac{1}{6}$，它在月球上受到的重力是多少？`,
      ),
      answer: GM,
      unit: "N",
      mistakes: [
        miss(
          GE,
          "That is its weight on the Earth; on the Moon it is $\\frac{1}{6}$ as much.",
          "那是它在地球上的重力；在月球上只有 $\\frac{1}{6}$。",
        ),
        miss(
          m / 6,
          "Mass does not change on the Moon; find the weight $mg$ first, then take a sixth.",
          "到月球上质量不变；先求重力 $mg$，再取 $\\frac{1}{6}$。",
        ),
      ],
      reason: t(
        `On the Earth: $G = mg = ${m} \\times 10 = ${qv(GE, "N")}$.\n\nOn the Moon: $\\frac{1}{6} \\times ${sh(GE)} = ${qv(GM, "N")}$.`,
        `在地球上：$G = mg = ${m} \\times 10 = ${qv(GE, "N")}$。\n\n在月球上：$\\frac{1}{6} \\times ${sh(GE)} = ${qv(GM, "N")}$。`,
      ),
      check: t(
        `$${sh(GM)}\\ \\mathrm{N}$ is what a mass of $${sh(GM / G)}\\ \\mathrm{kg}$ weighs on the Earth, a sixth of $${m}\\ \\mathrm{kg}$; the mass itself is still $${m}\\ \\mathrm{kg}$. ✓`,
        `$${sh(GM)}\\ \\mathrm{N}$ 相当于地球上 $${sh(GM / G)}\\ \\mathrm{kg}$ 物体的重力，是 $${m}\\ \\mathrm{kg}$ 的 $\\frac{1}{6}$；而质量仍是 $${m}\\ \\mathrm{kg}$。✓`,
      ),
    };
  },
);

/** RopeCase is a rope that holds at most F newtons and a basket of m0 kg hung on it. */
interface RopeCase {
  readonly F: number;
  readonly m0: number;
}

const ropeCases: readonly RopeCase[] = [
  { F: 500, m0: 5 },
  { F: 800, m0: 10 },
  { F: 300, m0: 2 },
  { F: 1200, m0: 20 },
  { F: 600, m0: 4 },
  { F: 250, m0: 1 },
  { F: 1000, m0: 15 },
  { F: 450, m0: 3 },
  { F: 2000, m0: 25 },
  { F: 350, m0: 0.5 },
  { F: 700, m0: 6 },
  { F: 1500, m0: 12 },
];

const gravityRope = quantityKP(
  "heaviest-load-a-rope-can-lift-middle",
  t("The heaviest load a rope can lift", "绳子最多能提起的物体质量"),
  both(
    weightIdea,
    `A rope that holds at most $F$ can hang a total mass of at most
$$m_{\\max} = \\frac{F}{g}.$$
If a basket or hook hangs on it too, the load may only be what is left after the basket.

> **Watch out.** The rope carries the basket as well as the load: subtract the basket's mass.`,
    `最多能承受拉力 $F$ 的绳子，能吊起的总质量最多为
$$m_{\\max} = \\frac{F}{g}$$
如果绳上还挂着篮子或挂钩，能装的物体只有扣除篮子后剩下的部分。

> **注意。** 绳子既拉物体也拉篮子：要减去篮子的质量。`,
  ),
  ropeCases,
  (c) => {
    const total = c.F / G;
    const m = total - c.m0;
    return {
      prompt: withG(
        `A rope can hold at most $${c.F}\\ \\mathrm{N}$. A basket of mass $${c.m0}\\ \\mathrm{kg}$ hangs on it. What is the largest mass of goods the basket can hold when lifted slowly?`,
        `一根绳子最多能承受 $${c.F}\\ \\mathrm{N}$ 的拉力，绳上挂着一个质量为 $${c.m0}\\ \\mathrm{kg}$ 的篮子。缓慢提起时，篮子里最多能装多少千克的货物？`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        miss(total, "The rope carries the basket too; subtract its mass.", "绳子还要提起篮子；要减去篮子的质量。"),
        miss(c.F - c.m0, "Turn the force in newtons into a mass first: divide by $g$.", "先把以牛为单位的力化成质量：除以 $g$。"),
      ],
      reason: t(
        `Most the rope can hold: $m_{\\max} = \\frac{F}{g} = \\frac{${c.F}}{10} = ${qv(total, "kg")}$ in all.\n\nGoods: $${sh(total)} - ${c.m0} = ${qv(m, "kg")}$.`,
        `绳子最多能吊起的总质量：$m_{\\max} = \\frac{F}{g} = \\frac{${c.F}}{10} = ${qv(total, "kg")}$。\n\n货物：$${sh(total)} - ${c.m0} = ${qv(m, "kg")}$。`,
      ),
      check: t(
        `Basket and goods weigh $(${c.m0} + ${sh(m)}) \\times 10 = ${c.F}\\ \\mathrm{N}$, just what the rope can hold. ✓`,
        `篮子和货物共重 $(${c.m0} + ${sh(m)}) \\times 10 = ${c.F}\\ \\mathrm{N}$，恰好等于绳子能承受的拉力。✓`,
      ),
    };
  },
);

/** BridgeCase is a bridge rated for M tonnes, an empty lorry weighing W newtons, and sand of density rho kg/m³. */
interface BridgeCase {
  readonly M: number;
  readonly W: number;
  readonly rho: number;
}

const bridgeCases: readonly BridgeCase[] = [
  { M: 20, W: 5e4, rho: 2500 },
  { M: 15, W: 4e4, rho: 2500 },
  { M: 30, W: 1e5, rho: 2500 },
  { M: 25, W: 6e4, rho: 2000 },
  { M: 10, W: 3e4, rho: 2500 },
  { M: 40, W: 1.2e5, rho: 2500 },
  { M: 18, W: 5e4, rho: 2000 },
  { M: 12, W: 4.5e4, rho: 2500 },
  { M: 35, W: 8e4, rho: 2000 },
  { M: 22, W: 6e4, rho: 2500 },
  { M: 16, W: 3.5e4, rho: 2000 },
  { M: 28, W: 9e4, rho: 2500 },
];

const gravityBridge = quantityKP(
  "sand-a-lorry-may-carry-over-a-bridge-middle",
  t("Sand a lorry may carry over a bridge", "汽车过桥最多能装多少沙子"),
  both(
    weightIdea,
    `A sign "$20\\ \\mathrm{t}$" at a bridge means the lorry and its load together may have a mass of at most $20\\ \\mathrm{t} = 2 \\times 10^{4}\\ \\mathrm{kg}$. Find the lorry's own mass from its weight, $m = \\frac{G}{g}$, subtract it, and turn the mass of sand left into a volume with $V = \\frac{m}{\\rho}$.

> **Watch out.** The limit is for the lorry **and** the load; and the lorry's weight in newtons must be turned into kilograms before subtracting.`,
    `桥头的"$20\\ \\mathrm{t}$"标志表示车和货物的总质量不能超过 $20\\ \\mathrm{t} = 2 \\times 10^{4}\\ \\mathrm{kg}$。先由车重求出车的质量 $m = \\frac{G}{g}$，从限载中减去，再用 $V = \\frac{m}{\\rho}$ 把剩下的沙子质量化成体积。

> **注意。** 限载包括车**和**货物；车重以牛为单位，相减前要先化成千克。`,
  ),
  bridgeCases,
  (c) => {
    const limit = c.M * 1000;
    const truck = c.W / G;
    const sand = limit - truck;
    const V = sand / c.rho;
    return {
      prompt: withG(
        `A bridge carries the sign "$${c.M}\\ \\mathrm{t}$". An empty lorry weighs $${sh(c.W)}\\ \\mathrm{N}$. How many cubic metres of sand of density $${sh(c.rho)}\\ \\mathrm{kg/m^3}$ can it carry at most and still cross the bridge?`,
        `某桥头立着"$${c.M}\\ \\mathrm{t}$"的限重标志。一辆空载汽车重 $${sh(c.W)}\\ \\mathrm{N}$。它最多能装多少立方米密度为 $${sh(c.rho)}\\ \\mathrm{kg/m^3}$ 的沙子并安全过桥？`,
      ),
      answer: V,
      unit: "m^3",
      mistakes: [
        miss(
          limit / c.rho,
          "The limit is for the lorry and the sand together; subtract the lorry.",
          "限重是车和沙子的总质量；要减去车的质量。",
        ),
        miss(
          (limit - c.W) / c.rho,
          "Turn the lorry's weight into a mass, $\\frac{G}{g}$, before subtracting it.",
          "相减前先把车重化成质量 $\\frac{G}{g}$。",
        ),
      ],
      reason: t(
        `Limit: $${c.M}\\ \\mathrm{t} = ${qv(limit, "kg")}$. Lorry: $m = \\frac{${sh(c.W)}}{10} = ${qv(truck, "kg")}$. Sand: $${sh(limit)} - ${sh(truck)} = ${qv(sand, "kg")}$.\n\n$V = \\frac{m}{\\rho} = \\frac{${sh(sand)}}{${sh(c.rho)}} = ${qv(V, "m^3")}$.`,
        `限重：$${c.M}\\ \\mathrm{t} = ${qv(limit, "kg")}$。汽车：$m = \\frac{${sh(c.W)}}{10} = ${qv(truck, "kg")}$。沙子：$${sh(limit)} - ${sh(truck)} = ${qv(sand, "kg")}$。\n\n$V = \\frac{m}{\\rho} = \\frac{${sh(sand)}}{${sh(c.rho)}} = ${qv(V, "m^3")}$。`,
      ),
      check: t(
        `$${sh(V)}\\ \\mathrm{m^3}$ of sand is $${sh(sand)}\\ \\mathrm{kg}$; with the lorry's $${sh(truck)}\\ \\mathrm{kg}$ that is $${sh(limit)}\\ \\mathrm{kg}$, exactly the limit. ✓`,
        `$${sh(V)}\\ \\mathrm{m^3}$ 沙子的质量为 $${sh(sand)}\\ \\mathrm{kg}$，加上车的 $${sh(truck)}\\ \\mathrm{kg}$ 共 $${sh(limit)}\\ \\mathrm{kg}$，恰好等于限重。✓`,
      ),
    };
  },
);

/** gravityCalculationsMiddle is the topic of calculations with weight and mass: on the Moon, on ropes and over bridges. */
export const gravityCalculationsMiddle: TopicDef = {
  id: "gravity-calculations-middle",
  title: t("Calculations with Gravity", "重力的计算"),
  summary: t(
    "Use $G = mg$: weight on the Moon, the heaviest load a rope can lift, and the sand a lorry may carry over a bridge.",
    "运用 $G = mg$：物体在月球上的重力、绳子最多能提起的质量，以及汽车过桥最多能装的沙子。",
  ),
  strand: "mechanics",
  prerequisites: ["gravity-middle", "density"],
  encompasses: [],
  intro: t(
    "Weight and mass are easy to mix up, and the mix-ups matter: a bridge sign gives a mass in tonnes, a rope's rating is a force in newtons, and an astronaut on the Moon weighs less but is no lighter in mass. $G = mg$ links the two, and these problems use it both ways.",
    "重力和质量很容易混淆，而混淆会出问题：桥头的限重标志给的是以吨为单位的质量，绳子能承受的是以牛为单位的力，宇航员在月球上重力变小了，质量却没有变。$G = mg$ 把二者联系起来，这些题目要正反两用。",
  ),
  knowledgePoints: [gravityMoon, gravityRope, gravityBridge],
};

// Calculations with a spring balance

const balanceIdea = t(
  `Within its limit, a spring stretches in **proportion** to the force on it:
$$\\Delta L = L - L_0 \\propto F,$$
where $L_0$ is its length with no force. A spring balance turns that stretch into a reading. Before use, its pointer must be set to zero; otherwise every reading is out by the same amount.`,
  `在弹性限度内，弹簧的伸长量与所受的拉力成**正比**：
$$\\Delta L = L - L_0 \\propto F$$
$L_0$ 是弹簧不受力时的长度（原长）。弹簧测力计把伸长量转换成读数。使用前要把指针调到零刻度，否则每个读数都会差同样的数值。`,
);

/** NaturalCase is a spring of natural length L0 cm that stretches k cm per newton, read at forces F1 and F2 newtons. */
interface NaturalCase {
  readonly L0: number;
  readonly k: number;
  readonly F1: number;
  readonly F2: number;
}

const naturalCases: readonly NaturalCase[] = [
  { L0: 10, k: 0.5, F1: 2, F2: 6 },
  { L0: 12, k: 1, F1: 3, F2: 5 },
  { L0: 8, k: 2, F1: 1, F2: 4 },
  { L0: 15, k: 0.4, F1: 5, F2: 10 },
  { L0: 6, k: 1.5, F1: 2, F2: 4 },
  { L0: 20, k: 0.2, F1: 10, F2: 25 },
  { L0: 9, k: 0.8, F1: 5, F2: 8 },
  { L0: 14, k: 0.5, F1: 4, F2: 12 },
  { L0: 5, k: 2.5, F1: 0.8, F2: 2 },
  { L0: 11, k: 0.6, F1: 5, F2: 15 },
  { L0: 7, k: 1.2, F1: 2.5, F2: 5 },
  { L0: 16, k: 0.25, F1: 8, F2: 20 },
];

const balanceNatural = quantityKP(
  "natural-length-from-two-readings-middle",
  t("Natural length from two readings", "由两次测量求弹簧原长"),
  both(
    balanceIdea,
    `Two pulls $F_1$ and $F_2$ give lengths $L_1$ and $L_2$. The extra pull $F_2 - F_1$ adds $L_2 - L_1$, so each newton stretches the spring by
$$k = \\frac{L_2 - L_1}{F_2 - F_1},$$
and the length with no pull is $L_0 = L_1 - kF_1$.

> **Watch out.** $L_1$ is not the natural length: the spring was already stretched by $F_1$. And the length is not proportional to the force; only the **stretch** is.`,
    `用 $F_1$ 和 $F_2$ 拉时弹簧长 $L_1$ 和 $L_2$。多出的拉力 $F_2 - F_1$ 使弹簧多伸长 $L_2 - L_1$，所以每牛使弹簧伸长
$$k = \\frac{L_2 - L_1}{F_2 - F_1}$$
不受力时的长度 $L_0 = L_1 - kF_1$。

> **注意。** $L_1$ 不是原长：弹簧已被 $F_1$ 拉长了。弹簧的长度与拉力并不成正比，成正比的是**伸长量**。`,
  ),
  naturalCases,
  (c) => {
    const L1 = c.L0 + c.k * c.F1;
    const L2 = c.L0 + c.k * c.F2;
    return {
      prompt: t(
        `A spring is $${sh(L1)}\\ \\mathrm{cm}$ long when pulled with $${c.F1}\\ \\mathrm{N}$ and $${sh(L2)}\\ \\mathrm{cm}$ long when pulled with $${c.F2}\\ \\mathrm{N}$, both within its limit. How long is it with no force on it?`,
        `一根弹簧受 $${c.F1}\\ \\mathrm{N}$ 拉力时长 $${sh(L1)}\\ \\mathrm{cm}$，受 $${c.F2}\\ \\mathrm{N}$ 拉力时长 $${sh(L2)}\\ \\mathrm{cm}$，均在弹性限度内。它不受力时长多少？`,
      ),
      answer: c.L0,
      unit: "cm",
      mistakes: [
        miss(L1, "The spring was already stretched by the first pull.", "弹簧在第一次拉力下已经伸长了。"),
        miss(
          L1 - (L2 - L1),
          "Take off the stretch for $F_1$, which is $kF_1$, not the stretch between the two readings.",
          "要减去 $F_1$ 产生的伸长量 $kF_1$，而不是两次读数之间的伸长量。",
        ),
        miss(
          L1 - (L1 * c.F1) / c.F2,
          "The length is not proportional to the force; only the stretch is.",
          "弹簧长度与拉力不成正比，成正比的是伸长量。",
        ),
      ],
      reason: t(
        `$k = \\frac{${sh(L2)} - ${sh(L1)}}{${c.F2} - ${c.F1}} = ${sh(c.k)}\\ \\mathrm{cm}$ per newton.\n\n$L_0 = L_1 - kF_1 = ${sh(L1)} - ${sh(c.k)} \\times ${c.F1} = ${qv(c.L0, "cm")}$.`,
        `$k = \\frac{${sh(L2)} - ${sh(L1)}}{${c.F2} - ${c.F1}} = ${sh(c.k)}\\ \\mathrm{cm/N}$。\n\n$L_0 = L_1 - kF_1 = ${sh(L1)} - ${sh(c.k)} \\times ${c.F1} = ${qv(c.L0, "cm")}$。`,
      ),
      check: t(
        `With $F_2$: $${c.L0} + ${sh(c.k)} \\times ${c.F2} = ${sh(L2)}\\ \\mathrm{cm}$, the second reading. ✓`,
        `受 $F_2$ 时：$${c.L0} + ${sh(c.k)} \\times ${c.F2} = ${sh(L2)}\\ \\mathrm{cm}$，与第二次读数相同。✓`,
      ),
    };
  },
);

/** UpsideCase is the reading R newtons of a balance hung upside down, whose case weighs w newtons. */
interface UpsideCase {
  readonly R: number;
  readonly w: number;
}

const upsideCases: readonly UpsideCase[] = [
  { R: 5, w: 0.4 },
  { R: 3.6, w: 0.5 },
  { R: 4.2, w: 0.3 },
  { R: 2.8, w: 0.6 },
  { R: 4.9, w: 0.2 },
  { R: 3, w: 0.5 },
  { R: 1.8, w: 0.4 },
  { R: 4.5, w: 0.5 },
  { R: 2.4, w: 0.3 },
  { R: 3.3, w: 0.4 },
  { R: 1.5, w: 0.2 },
  { R: 3.8, w: 0.6 },
];

const balanceUpside = quantityKP(
  "spring-balance-used-upside-down-middle",
  t("A spring balance used upside down", "倒挂的弹簧测力计"),
  both(
    balanceIdea,
    `The spring is pulled by whatever hangs **below** it. Hung the right way, that is only the load on the hook. Turned upside down, held by its hook with the load on its ring, the spring also carries the balance's own case, so it reads
$$R = G_{\\text{load}} + G_{\\text{case}}.$$

> **Watch out.** An upside-down balance reads **more** than the load: subtract the case's weight.`,
    `弹簧受到的拉力来自挂在它**下方**的东西。正着用时只有挂钩上的物体；倒过来用，手提挂钩、物体挂在吊环上，弹簧还要拉住测力计的外壳，读数为
$$R = G_{\\text{物}} + G_{\\text{壳}}$$

> **注意。** 倒挂的测力计读数**大于**物重：要减去外壳的重力。`,
  ),
  upsideCases,
  (c) => {
    const load = c.R - c.w;
    return {
      prompt: t(
        `A spring balance whose case weighs $${c.w}\\ \\mathrm{N}$ is turned upside down: it is held by its hook, and a stone hangs from its ring. It was set to zero the right way up, and now reads $${c.R}\\ \\mathrm{N}$. What does the stone weigh?`,
        `一个外壳重 $${c.w}\\ \\mathrm{N}$ 的弹簧测力计被倒过来使用：手提它的挂钩，石块挂在吊环上。它是在正放时调零的，现在读数为 $${c.R}\\ \\mathrm{N}$。石块重多少？`,
      ),
      answer: load,
      unit: "N",
      mistakes: [
        miss(c.R, "Upside down, the spring also carries the balance's case.", "倒过来后，弹簧还要拉住测力计的外壳。"),
        miss(c.R + c.w, "The case adds to the reading, so subtract it, do not add.", "外壳使读数变大，所以要减去，不是加上。"),
      ],
      reason: t(
        `The spring carries the stone and the case: $R = G_{\\text{stone}} + G_{\\text{case}}$.\n\n$G_{\\text{stone}} = ${c.R} - ${c.w} = ${qv(load, "N")}$.`,
        `弹簧拉住的是石块和外壳：$R = G_{\\text{石}} + G_{\\text{壳}}$。\n\n$G_{\\text{石}} = ${c.R} - ${c.w} = ${qv(load, "N")}$。`,
      ),
      check: t(
        `Hung the right way up, the same balance would read only the stone, $${sh(load)}\\ \\mathrm{N}$, which is less than $${c.R}\\ \\mathrm{N}$. ✓`,
        `同一个测力计正着挂时只读出石块重 $${sh(load)}\\ \\mathrm{N}$，小于 $${c.R}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** ZeroCase is a balance whose pointer shows z newtons with nothing on it, reading R newtons with a load. */
interface ZeroCase {
  readonly z: number;
  readonly R: number;
}

const zeroCases: readonly ZeroCase[] = [
  { z: 0.2, R: 3.4 },
  { z: 0.4, R: 2.6 },
  { z: 0.1, R: 1.9 },
  { z: 0.3, R: 4.5 },
  { z: 0.2, R: 2.7 },
  { z: 0.5, R: 3.9 },
  { z: 0.1, R: 0.8 },
  { z: 0.4, R: 4.8 },
  { z: 0.3, R: 1.5 },
  { z: 0.2, R: 3.8 },
  { z: 0.6, R: 2.9 },
  { z: 0.1, R: 4 },
];

const balanceZero = quantityKP(
  "mass-from-a-balance-not-set-to-zero-middle",
  t("Mass from a balance not set to zero", "未调零的测力计测质量"),
  both(
    balanceIdea,
    `If the pointer shows $z$ with nothing on the hook, every reading is too large by $z$. The true weight is
$$G = R - z,$$
and the mass is $m = \\frac{G}{g}$.

> **Watch out.** Subtract the zero error **before** dividing by $g$, and subtract it, since the pointer already read $z$ with nothing on it.`,
    `挂钩上不挂物体时指针指在 $z$ 处，每个读数都偏大 $z$。物体实际的重力为
$$G = R - z$$
质量 $m = \\frac{G}{g}$。

> **注意。** 先减去零点误差**再**除以 $g$；不挂物体时指针已指在 $z$，读数偏大，所以要减去而不是加上。`,
  ),
  zeroCases,
  (c) => {
    const Gt = c.R - c.z;
    const m = Gt / G;
    return {
      prompt: withG(
        `Before use, the pointer of a spring balance already shows $${c.z}\\ \\mathrm{N}$ with nothing on it, and a student forgets to reset it. With a bag of rice on the hook it reads $${c.R}\\ \\mathrm{N}$. What is the rice's mass?`,
        `使用前弹簧测力计不挂物体时指针已指在 $${c.z}\\ \\mathrm{N}$ 处，某同学忘了调零。挂上一袋米后读数为 $${c.R}\\ \\mathrm{N}$。这袋米的质量是多少？`,
      ),
      answer: m,
      unit: "kg",
      mistakes: [
        miss(c.R / G, "The reading includes the zero error; subtract it first.", "读数中包含零点误差；要先减去。"),
        miss(
          (c.R + c.z) / G,
          "The pointer already read $z$ with nothing on it, so the reading is too large: subtract the error.",
          "指针起点已有读数，读数偏大：要减去误差。",
        ),
      ],
      reason: t(
        `True weight: $G = ${c.R} - ${c.z} = ${qv(Gt, "N")}$.\n\n$m = \\frac{G}{g} = \\frac{${sh(Gt)}}{10} = ${qv(m, "kg")}$.`,
        `实际重力：$G = ${c.R} - ${c.z} = ${qv(Gt, "N")}$。\n\n$m = \\frac{G}{g} = \\frac{${sh(Gt)}}{10} = ${qv(m, "kg")}$。`,
      ),
      check: t(
        `$${sh(m)}\\ \\mathrm{kg}$ weighs $${sh(Gt)}\\ \\mathrm{N}$, and adding the $${c.z}\\ \\mathrm{N}$ the pointer showed at the start gives the reading $${c.R}\\ \\mathrm{N}$. ✓`,
        `$${sh(m)}\\ \\mathrm{kg}$ 的米重 $${sh(Gt)}\\ \\mathrm{N}$，加上指针起点的 $${c.z}\\ \\mathrm{N}$，正是读数 $${c.R}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** springBalanceCalculationsMiddle is the topic of calculations with springs and spring balances. */
export const springBalanceCalculationsMiddle: TopicDef = {
  id: "spring-balance-calculations-middle",
  title: t("Calculations with Springs and Spring Balances", "弹簧与弹簧测力计的计算"),
  summary: t(
    "Use the proportional stretch of a spring: its natural length from two readings, a balance used upside down, and a balance not set to zero.",
    "运用弹簧伸长量与拉力成正比：由两次测量求原长、倒挂的测力计，以及未调零的测力计。",
  ),
  strand: "mechanics",
  prerequisites: ["gravity-middle"],
  encompasses: [],
  intro: t(
    "A spring balance is honest only if it is used as designed: set to zero, hung the right way up, within its limit. These problems show what a spring really measures, its stretch, and how to recover the true force when the balance is used the wrong way.",
    "弹簧测力计只有按规定使用才准确：先调零、正着挂、不超过量程。这些题目说明弹簧真正测量的是什么，即它的伸长量，以及测力计用法不当时怎样求出真实的力。",
  ),
  knowledgePoints: [balanceNatural, balanceUpside, balanceZero],
};

// Calculations with friction

const frictionIdea = t(
  `Friction acts along the surfaces in contact, against the sliding or the tendency to slide. Its size follows from the other forces when the body is **at rest or moving steadily**, since then the forces balance:
- a body **at rest** under a push has **static** friction equal to the push, whatever the push, up to a largest value;
- a body **sliding** has **sliding** friction, fixed by the pressing force and the surfaces, whatever its speed;
- a steady slide shows the sliding friction: it equals the pull.`,
  `摩擦力沿接触面，阻碍物体的相对运动或相对运动趋势。物体**静止或匀速直线运动**时受力平衡，摩擦力的大小可由其他力求出：
- 受推力而**静止**的物体受**静摩擦力**，大小等于推力，推力多大它就多大（不超过某个最大值）；
- **滑动**的物体受**滑动摩擦力**，大小由压力和接触面决定，与速度无关；
- 匀速滑动时，滑动摩擦力等于拉力。`,
);

/** WallCase is a block of m kg pressed against a wall by a level push of F newtons, at rest or sliding down steadily. */
interface WallCase {
  readonly m: number;
  readonly F: number;
  readonly slides: boolean;
}

const wallCases: readonly WallCase[] = [
  { m: 0.5, F: 20, slides: false },
  { m: 1.2, F: 30, slides: true },
  { m: 2, F: 50, slides: false },
  { m: 0.8, F: 15, slides: true },
  { m: 1.5, F: 40, slides: false },
  { m: 3, F: 60, slides: true },
  { m: 0.3, F: 10, slides: false },
  { m: 2.5, F: 45, slides: true },
  { m: 0.6, F: 25, slides: false },
  { m: 1.8, F: 35, slides: true },
  { m: 4, F: 80, slides: false },
  { m: 0.9, F: 12, slides: true },
];

const frictionWall = quantityKP(
  "friction-on-a-block-pressed-to-a-wall-middle",
  t("Friction on a block pressed to a wall", "压在墙上的木块所受的摩擦力"),
  both(
    frictionIdea,
    `A block pressed against a wall by a level push $F$ feels two pairs of forces. Across: the push and the wall's push back. Along the wall: its weight down and friction up. At rest or sliding down steadily, the vertical pair balances:
$$f = G = mg.$$

> **Watch out.** The level push does not set the friction here: it is at right angles to it. Pressing harder does not change the friction on a block at rest; it stays equal to the weight.`,
    `用水平力 $F$ 把木块压在竖直墙上，木块受两对力：水平方向，压力 $F$ 与墙的支持力；竖直方向，重力向下、摩擦力向上。静止或匀速下滑时，竖直方向二力平衡：
$$f = G = mg$$

> **注意。** 这里的摩擦力不由水平压力决定：二者互相垂直。对静止的木块，压得再紧，摩擦力仍等于重力。`,
  ),
  wallCases,
  (c) => {
    const f = c.m * G;
    const state = c.slides ? t("slides down the wall at a steady speed", "沿墙匀速下滑") : t("stays at rest", "保持静止");
    return {
      prompt: withG(
        `A block of mass $${c.m}\\ \\mathrm{kg}$ is pressed against a vertical wall by a level push of $${c.F}\\ \\mathrm{N}$ and ${state.en}. What is the friction on it?`,
        `用 $${c.F}\\ \\mathrm{N}$ 的水平力把质量为 $${c.m}\\ \\mathrm{kg}$ 的木块压在竖直墙上，木块${state["zh-CN"]}。它受到的摩擦力是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss(
          c.F,
          "The level push is at right angles to the friction; the friction balances the weight.",
          "水平压力与摩擦力互相垂直；与摩擦力平衡的是重力。",
        ),
        miss(c.m, "Turn the mass into a weight: $G = mg$.", "要把质量化成重力：$G = mg$。"),
      ],
      reason: t(
        `The block is at rest or moving steadily, so the forces along the wall balance: friction up equals weight down.\n\n$f = G = mg = ${c.m} \\times 10 = ${qv(f, "N")}$, upwards.`,
        `木块静止或匀速运动，沿墙方向的力平衡：向上的摩擦力等于向下的重力。\n\n$f = G = mg = ${c.m} \\times 10 = ${qv(f, "N")}$，方向竖直向上。`,
      ),
      check: t(
        `The push of $${c.F}\\ \\mathrm{N}$ is balanced by the wall's push back, not by friction; up and down, $${sh(f)}\\ \\mathrm{N}$ balances $${sh(f)}\\ \\mathrm{N}$. ✓`,
        `$${c.F}\\ \\mathrm{N}$ 的压力由墙的支持力平衡，而不是由摩擦力平衡；竖直方向 $${sh(f)}\\ \\mathrm{N}$ 与 $${sh(f)}\\ \\mathrm{N}$ 平衡。✓`,
      ),
    };
  },
);

/** PushCase is a box that slides steadily under a pull of Fs newtons, pushed with P newtons; it moves only if P is more than Fs. */
interface PushCase {
  readonly Fs: number;
  readonly P: number;
}

const pushCases: readonly PushCase[] = [
  { Fs: 50, P: 30 },
  { Fs: 40, P: 60 },
  { Fs: 80, P: 45 },
  { Fs: 25, P: 35 },
  { Fs: 60, P: 20 },
  { Fs: 100, P: 150 },
  { Fs: 35, P: 15 },
  { Fs: 70, P: 90 },
  { Fs: 120, P: 55 },
  { Fs: 32, P: 48 },
  { Fs: 90, P: 65 },
  { Fs: 48, P: 75 },
];

const frictionPush = quantityKP(
  "static-or-sliding-friction-on-a-pushed-box-middle",
  t("Static or sliding friction on a pushed box", "推箱子时的静摩擦力与滑动摩擦力"),
  both(
    frictionIdea,
    `First decide whether the box moves.
- If it **stays at rest**, the friction is static and balances the push: $f = F_{\\text{push}}$.
- If it **slides**, the friction is sliding friction, the same as when it slid steadily, however hard the push.

> **Watch out.** A box that does not move under a push of $30\\ \\mathrm{N}$ has a friction of $30\\ \\mathrm{N}$ on it, not "the sliding friction" and not zero.`,
    `先判断箱子动不动。
- 如果箱子**保持静止**，受静摩擦力，与推力平衡：$f = F_{\\text{推}}$。
- 如果箱子**滑动**，受滑动摩擦力，与它匀速滑动时相同，不管推力多大。

> **注意。** 用 $30\\ \\mathrm{N}$ 的力没有推动箱子，箱子受到的摩擦力就是 $30\\ \\mathrm{N}$，既不是滑动摩擦力，也不是零。`,
  ),
  pushCases,
  (c) => {
    const moves = c.P > c.Fs;
    const f = moves ? c.Fs : c.P;
    const what = moves ? t("it starts to slide and speeds up", "箱子开始滑动并越来越快") : t("it does not move", "箱子没有被推动");
    return {
      prompt: t(
        `A box slides along a level floor at a steady speed when pulled with $${c.Fs}\\ \\mathrm{N}$. Later, standing still, it is pushed level with $${c.P}\\ \\mathrm{N}$, and ${what.en}. What is the friction on it now?`,
        `用 $${c.Fs}\\ \\mathrm{N}$ 的水平拉力拉箱子，箱子在水平地面上匀速滑动。后来箱子静止时，用 $${c.P}\\ \\mathrm{N}$ 的水平力推它，${what["zh-CN"]}。此时箱子受到的摩擦力是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: moves
        ? [
            miss(
              c.P,
              "A sliding box has sliding friction, fixed by the floor and its weight, not by the push.",
              "滑动的箱子受滑动摩擦力，由地面和箱重决定，与推力无关。",
            ),
          ]
        : [
            miss(
              c.Fs,
              "The box is not sliding, so its friction is static and balances the push.",
              "箱子没有滑动，受的是静摩擦力，与推力平衡。",
            ),
            miss(0, "The box tends to slide, so friction acts; it balances the push.", "箱子有滑动的趋势，所以受摩擦力；它与推力平衡。"),
          ],
      reason: moves
        ? t(
            `The push $${c.P}\\ \\mathrm{N}$ is more than the sliding friction found from the steady pull, so the box slides.\n\nSliding friction does not depend on the push: $f = ${qv(c.Fs, "N")}$.`,
            `推力 $${c.P}\\ \\mathrm{N}$ 大于由匀速拉动测出的滑动摩擦力，箱子滑动起来。\n\n滑动摩擦力与推力无关：$f = ${qv(c.Fs, "N")}$。`,
          )
        : t(
            `The box stays at rest, so the forces along the floor balance and the friction is static.\n\n$f = F_{\\text{push}} = ${qv(c.P, "N")}$.`,
            `箱子保持静止，水平方向受力平衡，受静摩擦力。\n\n$f = F_{\\text{推}} = ${qv(c.P, "N")}$。`,
          ),
      check: moves
        ? t(
            `The resultant is $${c.P} - ${c.Fs} = ${c.P - c.Fs}\\ \\mathrm{N}$ forwards, which is why the box speeds up. ✓`,
            `合力为 $${c.P} - ${c.Fs} = ${c.P - c.Fs}\\ \\mathrm{N}$，方向向前，所以箱子越来越快。✓`,
          )
        : t(
            `$${c.P}\\ \\mathrm{N}$ is less than the $${c.Fs}\\ \\mathrm{N}$ needed to keep it sliding, so not moving is reasonable, and the resultant is zero. ✓`,
            `$${c.P}\\ \\mathrm{N}$ 小于使它滑动所需的 $${c.Fs}\\ \\mathrm{N}$，推不动是合理的，合力为零。✓`,
          ),
    };
  },
);

/** ClampCase is a block of m kg clamped between two upright boards, drawn up at a steady speed by a pull of Fu newtons. */
interface ClampCase {
  readonly m: number;
  readonly Fu: number;
}

const clampCases: readonly ClampCase[] = [
  { m: 0.5, Fu: 18 },
  { m: 1, Fu: 30 },
  { m: 0.8, Fu: 25 },
  { m: 2, Fu: 60 },
  { m: 1.5, Fu: 36 },
  { m: 0.4, Fu: 15 },
  { m: 1.2, Fu: 40 },
  { m: 3, Fu: 75 },
  { m: 0.6, Fu: 23 },
  { m: 2.5, Fu: 80 },
  { m: 0.3, Fu: 9 },
  { m: 1.8, Fu: 50 },
];

/** clampFigure draws a block held between two upright boards pressed towards each other. */
const clampFigure = fig(
  svg(
    220,
    150,
    [
      `<rect x="60" y="15" width="20" height="120"/>`,
      `<rect x="140" y="15" width="20" height="120"/>`,
      `<rect class="accent" x="80" y="55" width="60" height="40" fill="currentColor" fill-opacity="0.2"/>`,
      arrow(20, 75, 58, 75),
      arrow(200, 75, 162, 75),
      `<path d="M110 55 V20" stroke-dasharray="4 3" stroke-width="1"/>`,
      `<path d="M110 95 V130" stroke-dasharray="4 3" stroke-width="1"/>`,
    ].join(""),
  ),
  "A block held between two upright boards, which are pressed towards each other from both sides. Dashed lines above and below the block show the two ways it can be drawn out.",
  "木块夹在两块竖直木板之间，两侧用力把木板压紧。木块上下的虚线表示可以向上或向下把它拉出。",
);

const frictionClamp = quantityKP(
  "pull-to-draw-a-clamped-block-down-middle",
  t("Drawing a clamped block up or down", "把夹住的木块向上或向下拉出"),
  both(
    frictionIdea,
    `A block clamped between two boards has the same sliding friction $f$ (from both boards together) whichever way it slides, because the pressing force and the surfaces are the same. But friction always opposes the motion, and the weight is always down:
- drawn **up** steadily: $F_{\\text{up}} = G + f$;
- drawn **down** steadily: $F_{\\text{down}} + G = f$, so $F_{\\text{down}} = f - G$.

> **Watch out.** Friction turns round with the motion; the weight does not. Going down, the weight helps, so the pull needed is less than the friction.`,
    `夹在两块木板之间的木块，无论向哪个方向滑动，所受的滑动摩擦力 $f$（两块木板的合计）都相同，因为压力和接触面都不变。但摩擦力总是阻碍运动，重力总是向下：
- 匀速向**上**拉出：$F_{\\text{上}} = G + f$；
- 匀速向**下**拉出：$F_{\\text{下}} + G = f$，所以 $F_{\\text{下}} = f - G$。

> **注意。** 摩擦力的方向随运动方向改变，重力的方向不变。向下拉时重力帮忙，所需拉力小于摩擦力。`,
  ),
  clampCases,
  (c) => {
    const W = c.m * G;
    const f = c.Fu - W;
    const Fd = f - W;
    return {
      prompt: withG(
        `As in the figure, a block of mass $${c.m}\\ \\mathrm{kg}$ is clamped between two upright boards. A pull of $${c.Fu}\\ \\mathrm{N}$ draws it straight up at a steady speed. With the boards pressed just as hard, what downward pull draws it straight down at a steady speed?`,
        `如图，质量为 $${c.m}\\ \\mathrm{kg}$ 的木块被夹在两块竖直木板之间。用 $${c.Fu}\\ \\mathrm{N}$ 的拉力可以把它竖直向上匀速拉出。木板压紧的程度不变，要把它竖直向下匀速拉出，需要多大的向下拉力？`,
      ),
      answer: Fd,
      unit: "N",
      mistakes: [
        miss(c.Fu, "Going down, the weight helps instead of hindering.", "向下拉时，重力是帮忙而不是阻碍。"),
        miss(
          f,
          "That is the friction; going down, the weight supplies part of the force against it.",
          "那是摩擦力；向下拉时，重力提供了克服它的一部分力。",
        ),
        miss(c.Fu + W, "Friction turns round with the motion, but it does not grow.", "摩擦力的方向随运动改变，但大小不变。"),
      ],
      figure: clampFigure,
      reason: t(
        `Up: $F_{\\text{up}} = G + f$, so $f = ${c.Fu} - ${sh(W)} = ${qv(f, "N")}$, with $G = ${c.m} \\times 10 = ${sh(W)}\\ \\mathrm{N}$.\n\nDown: friction now acts up, so $F_{\\text{down}} + G = f$ and $F_{\\text{down}} = ${sh(f)} - ${sh(W)} = ${qv(Fd, "N")}$.`,
        `向上：$F_{\\text{上}} = G + f$，其中 $G = ${c.m} \\times 10 = ${sh(W)}\\ \\mathrm{N}$，所以 $f = ${c.Fu} - ${sh(W)} = ${qv(f, "N")}$。\n\n向下：摩擦力向上，$F_{\\text{下}} + G = f$，$F_{\\text{下}} = ${sh(f)} - ${sh(W)} = ${qv(Fd, "N")}$。`,
      ),
      check: t(
        `The two pulls differ by twice the weight: $${c.Fu} - ${sh(Fd)} = ${sh(2 * W)}\\ \\mathrm{N} = 2G$, since the weight hinders one way and helps the other. ✓`,
        `两个拉力相差两倍重力：$${c.Fu} - ${sh(Fd)} = ${sh(2 * W)}\\ \\mathrm{N} = 2G$，因为重力一次阻碍、一次帮忙。✓`,
      ),
    };
  },
);

/** frictionCalculationsMiddle is the topic of finding friction from balanced forces: on a wall, under a push and under a board. */
export const frictionCalculationsMiddle: TopicDef = {
  id: "friction-calculations-middle",
  title: t("Calculations with Friction", "摩擦力的计算"),
  summary: t(
    "Find friction from balanced forces: on a block pressed to a wall, on a box that is or is not moved by a push, and on a block drawn up or down between two boards.",
    "由二力平衡求摩擦力：压在墙上的木块、推动或推不动的箱子，以及夹在两板间被向上或向下拉出的木块。",
  ),
  strand: "mechanics",
  prerequisites: ["balanced-forces-middle"],
  encompasses: [],
  intro: t(
    "Friction has no formula of its own in middle school: its size comes from the forces it balances. That makes it easy to get wrong, by taking the push for the friction or the friction for zero. Deciding first whether the body is at rest, sliding steadily or speeding up settles each case.",
    "初中没有计算摩擦力的公式：摩擦力的大小要由与它平衡的力求出。这很容易出错，比如把推力当成摩擦力，或者以为没推动就没有摩擦力。先判断物体是静止、匀速滑动还是加速，每种情况就都清楚了。",
  ),
  knowledgePoints: [frictionWall, frictionPush, frictionClamp],
};

// Balanced forces in numbers

const balanceForcesIdea = t(
  `A body **at rest** or moving in a **straight line at a steady speed** is in balance: the forces on it cancel. Along a line,
$$\\text{forces one way} = \\text{forces the other way}.$$
So a steady motion tells us an unknown force: the drag on a falling parachutist, the driving force of a car, or how much ballast a balloon must drop.`,
  `**静止**或做**匀速直线运动**的物体受力平衡：作用在它上面的力互相抵消。在同一直线上，
$$\\text{一个方向的力} = \\text{相反方向的力}$$
所以由匀速运动可以求出未知的力：跳伞者受的空气阻力、汽车的牵引力，或者气球要抛掉多少压舱物。`,
);

/** ChuteCase is a parachutist of m1 kg with equipment of m2 kg falling at a steady speed. */
interface ChuteCase {
  readonly m1: number;
  readonly m2: number;
}

const chuteCases: readonly ChuteCase[] = [
  { m1: 60, m2: 15 },
  { m1: 70, m2: 12 },
  { m1: 55, m2: 10 },
  { m1: 80, m2: 18 },
  { m1: 65, m2: 14 },
  { m1: 50, m2: 12 },
  { m1: 75, m2: 20 },
  { m1: 58, m2: 11 },
  { m1: 68, m2: 16 },
  { m1: 62, m2: 15 },
  { m1: 72, m2: 14 },
  { m1: 85, m2: 15 },
];

const balanceChute = quantityKP(
  "drag-on-a-parachutist-falling-steadily-middle",
  t("Drag on a parachutist falling steadily", "匀速下落的跳伞者受的阻力"),
  both(
    balanceForcesIdea,
    `A parachutist falling at a steady speed is in balance: the air's drag up equals the total weight down,
$$f = (m_1 + m_2)g,$$
where $m_2$ is the parachute and equipment.

> **Watch out.** Steady speed means balance even though the body is moving fast: the drag is not larger than the weight. And count everything that falls together.`,
    `匀速下落的跳伞者受力平衡：向上的空气阻力等于向下的总重力，
$$f = (m_1 + m_2)g$$
$m_2$ 是伞和装备的质量。

> **注意。** 即使下落得很快，只要速度不变就是平衡：阻力并不大于重力。还要把一起下落的东西都算上。`,
  ),
  chuteCases,
  (c) => {
    const f = (c.m1 + c.m2) * G;
    return {
      prompt: withG(
        `A parachutist of mass $${c.m1}\\ \\mathrm{kg}$, with a parachute and equipment of $${c.m2}\\ \\mathrm{kg}$, falls at a steady speed after the parachute opens. What is the air's drag on the parachutist and parachute together?`,
        `质量为 $${c.m1}\\ \\mathrm{kg}$ 的跳伞运动员，伞和装备的质量为 $${c.m2}\\ \\mathrm{kg}$，开伞后匀速下落。人和伞受到的空气阻力共多大？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss(c.m1 * G, "The parachute and equipment fall too; include their weight.", "伞和装备也在下落；要算上它们的重力。"),
        miss(c.m1 + c.m2, "Turn the mass into a weight: multiply by $g$.", "要把质量化成重力：乘以 $g$。"),
      ],
      reason: t(
        `Steady fall: the drag balances the total weight.\n\n$f = (m_1 + m_2)g = (${c.m1} + ${c.m2}) \\times 10 = ${qv(f, "N")}$, upwards.`,
        `匀速下落：阻力与总重力平衡。\n\n$f = (m_1 + m_2)g = (${c.m1} + ${c.m2}) \\times 10 = ${qv(f, "N")}$，方向竖直向上。`,
      ),
      check: t(
        `Up $${sh(f)}\\ \\mathrm{N}$, down $${sh(f)}\\ \\mathrm{N}$: the resultant is zero, as it must be for a steady speed. ✓`,
        `向上 $${sh(f)}\\ \\mathrm{N}$，向下 $${sh(f)}\\ \\mathrm{N}$：合力为零，匀速运动理应如此。✓`,
      ),
    };
  },
);

/** CarCase is a vehicle of m kg whose resistance is the fraction p of its weight. */
interface CarCase {
  readonly m: number;
  readonly p: number;
}

const carCases: readonly CarCase[] = [
  { m: 1500, p: 0.05 },
  { m: 1200, p: 0.1 },
  { m: 2000, p: 0.08 },
  { m: 1000, p: 0.05 },
  { m: 1800, p: 0.1 },
  { m: 5000, p: 0.04 },
  { m: 1600, p: 0.06 },
  { m: 8000, p: 0.05 },
  { m: 1400, p: 0.08 },
  { m: 2500, p: 0.1 },
  { m: 3000, p: 0.03 },
  { m: 1300, p: 0.05 },
];

const balanceCar = quantityKP(
  "driving-force-of-a-car-at-a-steady-speed-middle",
  t("Driving force of a car at a steady speed", "匀速行驶的汽车的牵引力"),
  both(
    balanceForcesIdea,
    `A car driving at a steady speed on a level road is in balance along the road: the driving force equals the resistance. Problems often give the resistance as a fraction of the weight:
$$F = f = p \\cdot mg.$$

> **Watch out.** The driving force balances the **resistance**, not the weight; the weight is balanced by the road pushing up.`,
    `在水平路面上匀速行驶的汽车，沿路面方向受力平衡：牵引力等于阻力。题目常给出阻力是车重的几分之几：
$$F = f = p \\cdot mg$$

> **注意。** 与牵引力平衡的是**阻力**，不是重力；重力由路面的支持力平衡。`,
  ),
  carCases,
  (c) => {
    const W = c.m * G;
    const F = c.p * W;
    return {
      prompt: withG(
        `A vehicle of mass $${sh(c.m)}\\ \\mathrm{kg}$ drives at a steady speed along a level road. The resistance on it is $${sh(c.p)}$ times its weight. What is its driving force?`,
        `质量为 $${sh(c.m)}\\ \\mathrm{kg}$ 的汽车在水平路面上匀速行驶，所受阻力是车重的 $${sh(c.p)}$ 倍。汽车的牵引力是多少？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(W, "The driving force balances the resistance, not the weight.", "与牵引力平衡的是阻力，不是重力。"),
        miss(c.p * c.m, "Find the weight $mg$ first, then take the fraction.", "先求重力 $mg$，再乘以倍数。"),
      ],
      reason: t(
        `Weight: $G = mg = ${sh(c.m)} \\times 10 = ${qv(W, "N")}$; resistance $f = ${sh(c.p)} \\times ${sh(W)} = ${qv(F, "N")}$.\n\nSteady speed, so the driving force balances it: $F = ${qv(F, "N")}$.`,
        `重力：$G = mg = ${sh(c.m)} \\times 10 = ${qv(W, "N")}$；阻力 $f = ${sh(c.p)} \\times ${sh(W)} = ${qv(F, "N")}$。\n\n匀速行驶，牵引力与阻力平衡：$F = ${qv(F, "N")}$。`,
      ),
      check: t(
        `The driving force is a small part of the weight, $\\frac{${sh(F)}}{${sh(W)}} = ${sh(c.p)}$, as for any car on a level road. ✓`,
        `牵引力只是车重的一小部分，$\\frac{${sh(F)}}{${sh(W)}} = ${sh(c.p)}$，水平路面上的汽车都是如此。✓`,
      ),
    };
  },
);

/** BalloonCase is a balloon of total weight W newtons with a steady buoyant force of B newtons. */
interface BalloonCase {
  readonly W: number;
  readonly B: number;
}

const balloonCases: readonly BalloonCase[] = [
  { W: 2000, B: 1900 },
  { W: 1500, B: 1450 },
  { W: 3000, B: 2850 },
  { W: 2500, B: 2375 },
  { W: 1800, B: 1760 },
  { W: 4000, B: 3800 },
  { W: 1200, B: 1170 },
  { W: 3500, B: 3320 },
  { W: 2200, B: 2140 },
  { W: 5000, B: 4750 },
  { W: 1600, B: 1580 },
  { W: 2800, B: 2710 },
];

const balanceBalloon = quantityKP(
  "ballast-to-turn-a-balloon-around-middle",
  t("Ballast to turn a balloon around", "气球由匀速下降变为匀速上升要抛的物体"),
  both(
    balanceForcesIdea,
    `A balloon with buoyant force $F_{\\text{b}}$ and weight $G$ meets an air resistance $f$ **against its motion**, the same size going up or down at the same speed.
- Falling steadily: resistance up, $G = F_{\\text{b}} + f$.
- Rising steadily after dropping ballast $\\Delta G$: resistance down, $G - \\Delta G + f = F_{\\text{b}}$.

Subtracting, $\\Delta G = 2f = 2(G - F_{\\text{b}})$.

> **Watch out.** The resistance turns round with the motion. Dropping only $G - F_{\\text{b}}$ makes the balloon hang still, not rise steadily.`,
    `气球受浮力 $F_{\\text{浮}}$、重力 $G$，还受与**运动方向相反**的空气阻力 $f$，以相同速度上升或下降时阻力大小相同。
- 匀速下降：阻力向上，$G = F_{\\text{浮}} + f$。
- 抛掉重 $\\Delta G$ 的物体后匀速上升：阻力向下，$G - \\Delta G + f = F_{\\text{浮}}$。

两式相减得 $\\Delta G = 2f = 2(G - F_{\\text{浮}})$。

> **注意。** 阻力方向随运动方向改变。只抛掉 $G - F_{\\text{浮}}$，气球只会悬停，不会匀速上升。`,
  ),
  balloonCases,
  (c) => {
    const f = c.W - c.B;
    const dG = 2 * f;
    return {
      prompt: t(
        `A hot-air balloon of total weight $${c.W}\\ \\mathrm{N}$ falls at a steady speed; the buoyant force on it is $${c.B}\\ \\mathrm{N}$. How much weight of ballast must it drop to rise at the same steady speed, if the buoyant force and the size of the air resistance stay the same?`,
        `总重 $${c.W}\\ \\mathrm{N}$ 的热气球匀速下降，所受浮力为 $${c.B}\\ \\mathrm{N}$。若浮力和空气阻力的大小不变，要使它以同样的速度匀速上升，需要抛掉多重的压舱物？`,
      ),
      answer: dG,
      unit: "N",
      mistakes: [
        miss(
          f,
          "That only cancels the resistance; going up, the resistance turns round and also acts down.",
          "那只抵消了阻力；上升时阻力反向，也向下作用。",
        ),
        miss(
          c.W - c.B / 2,
          "Write the balance for each motion, with the resistance against the motion.",
          "对两种运动分别列平衡方程，阻力与运动方向相反。",
        ),
      ],
      reason: t(
        `Falling steadily: $f = G - F_{\\text{b}} = ${c.W} - ${c.B} = ${qv(f, "N")}$.\n\nRising steadily: $G - \\Delta G + f = F_{\\text{b}}$, so $\\Delta G = G + f - F_{\\text{b}} = ${c.W} + ${f} - ${c.B} = ${qv(dG, "N")}$.`,
        `匀速下降：$f = G - F_{\\text{浮}} = ${c.W} - ${c.B} = ${qv(f, "N")}$。\n\n匀速上升：$G - \\Delta G + f = F_{\\text{浮}}$，所以 $\\Delta G = G + f - F_{\\text{浮}} = ${c.W} + ${f} - ${c.B} = ${qv(dG, "N")}$。`,
      ),
      check: t(
        `Rising: weight $${c.W - dG}\\ \\mathrm{N}$ plus resistance $${f}\\ \\mathrm{N}$ down equals $${c.B}\\ \\mathrm{N}$ up. ✓`,
        `上升时：向下的重力 $${c.W - dG}\\ \\mathrm{N}$ 加阻力 $${f}\\ \\mathrm{N}$ 等于向上的 $${c.B}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** balancedForcesInNumbersMiddle is the topic of finding unknown forces from steady motion. */
export const balancedForcesInNumbersMiddle: TopicDef = {
  id: "balanced-forces-in-numbers-middle",
  title: t("Balanced Forces in Numbers", "二力平衡的计算"),
  summary: t(
    "Use balance in steady motion to find a force: the drag on a parachutist, the driving force of a car, and the ballast a balloon must drop to turn around.",
    "利用匀速运动时的二力平衡求力：跳伞者受的阻力、汽车的牵引力，以及气球掉头要抛掉的压舱物。",
  ),
  strand: "mechanics",
  prerequisites: ["balanced-forces-middle"],
  encompasses: [],
  intro: t(
    "A parachutist drifting down, a car cruising on the motorway and a balloon sinking slowly all move steadily, so the forces on each cancel. That one fact turns a known weight into an unknown drag, a known resistance into a driving force, and lets a balloonist work out how much sand to throw out.",
    "缓缓下降的跳伞者、在高速路上匀速行驶的汽车、慢慢下沉的气球都在做匀速运动，所以各自受的力互相抵消。这一点能把已知的重力变成未知的阻力，把已知的阻力变成牵引力，还能让驾驶气球的人算出要抛掉多少沙子。",
  ),
  knowledgePoints: [balanceChute, balanceCar, balanceBalloon],
};

// Force–time and speed–time graphs

/** GraphCase is a box pushed with F1 newtons for 0–2 s (at rest), F2 for 2–4 s (speeding up) and F3 for 4–6 s (steady at v m/s). */
interface GraphCase {
  readonly F1: number;
  readonly F2: number;
  readonly F3: number;
  readonly v: number;
}

const graphCases: readonly GraphCase[] = [
  { F1: 2, F2: 6, F3: 4, v: 2 },
  { F1: 3, F2: 8, F3: 5, v: 4 },
  { F1: 1, F2: 4, F3: 3, v: 1 },
  { F1: 4, F2: 10, F3: 6, v: 3 },
  { F1: 5, F2: 10.5, F3: 8, v: 2 },
  { F1: 6, F2: 15, F3: 10, v: 5 },
  { F1: 1.5, F2: 4, F3: 2.5, v: 1.5 },
  { F1: 8, F2: 18, F3: 12, v: 4 },
  { F1: 10, F2: 18.5, F3: 15, v: 2 },
  { F1: 2.5, F2: 11.5, F3: 7, v: 3 },
  { F1: 12, F2: 28, F3: 20, v: 6 },
  { F1: 7, F2: 9.5, F3: 9, v: 1 },
];

/** graphsFigure draws the push–time graph and the speed–time graph of a box, the push drawn to scale. */
const graphsFigure = (c: GraphCase) => {
  const top = Math.max(c.F1, c.F2, c.F3);
  const y = (F: number) => r2(110 - (F / top) * 80);
  const axes = (x0: number, yl: string) =>
    `${arrow(x0, 110, x0 + 140, 110, "")}${arrow(x0, 110, x0, 14, "")}${label(x0 + 140, 126, "t")}${label(x0 - 6, 18, yl, "end")}${[1, 2, 3].map((i) => `<path d="M${x0 + i * 40} 110 v4" stroke-width="1"/>${label(x0 + i * 40, 126, String(2 * i))}`).join("")}`;
  const fPath = `M30 ${y(c.F1)} H70 M70 ${y(c.F2)} H110 M110 ${y(c.F3)} H150`;
  const fDash = `M70 ${y(c.F1)} V${y(c.F2)} M110 ${y(c.F2)} V${y(c.F3)}`;
  const vPath = "M200 110 H240 L280 50 H320";
  const body = [
    axes(30, "F"),
    `<path class="accent" d="${fPath}" stroke-width="2.5"/>`,
    `<path d="${fDash}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(52, Number(y(c.F1)) - 6, "F₁"),
    label(90, Number(y(c.F2)) - 6, "F₂"),
    label(130, Number(y(c.F3)) - 6, "F₃"),
    axes(200, "v"),
    `<path class="accent" d="${vPath}" stroke-width="2.5"/>`,
    `<path d="M200 50 H280" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(194, 54, "v₀", "end"),
  ].join("");
  return fig(
    svg(350, 135, body),
    "Two graphs against time t in seconds, marked at 2, 4 and 6. Left: the push F is F₁ from 0 to 2, F₂ from 2 to 4 and F₃ from 4 to 6. Right: the speed v is zero from 0 to 2, rises steadily from 2 to 4, and stays at v₀ from 4 to 6.",
    "两幅以时间 t（秒）为横轴的图像，横轴上标有 2、4、6。左图：推力 F 在 0～2 为 F₁，2～4 为 F₂，4～6 为 F₃。右图：速度 v 在 0～2 为零，2～4 均匀增大，4～6 保持 v₀ 不变。",
  );
};

const graphIdea = t(
  `A box on a level floor is pushed with a force that changes in steps, and its speed is recorded. Read the two graphs **stage by stage**:
- where $v = 0$, the box is at rest: static friction balances the push;
- where $v$ is steady, the box slides at a steady speed: **sliding friction** equals the push;
- where $v$ grows, the box speeds up: the push is more than the friction.

Sliding friction depends only on the pressing force and the surfaces, so it is the **same** whenever the box slides, whether steadily or speeding up.`,
  `用大小分段变化的水平推力推水平地面上的箱子，同时记录它的速度。要把两幅图像**分段**对照着看：
- $v = 0$ 的阶段，箱子静止：静摩擦力与推力平衡；
- $v$ 不变的阶段，箱子匀速滑动：**滑动摩擦力**等于推力；
- $v$ 增大的阶段，箱子加速：推力大于摩擦力。

滑动摩擦力只与压力和接触面有关，所以箱子只要在滑动，无论匀速还是加速，滑动摩擦力都**相同**。`,
);

/** graphPrompt describes the pushes and the motion of a graph case and asks the question given. */
const graphPrompt = (c: GraphCase, en: string, zh: string): Text =>
  t(
    `A box on a level floor is pushed level, as the graphs show: for $0$ to $2\\ \\mathrm{s}$ the push is $${c.F1}\\ \\mathrm{N}$ and the box stays still; for $2$ to $4\\ \\mathrm{s}$ it is $${c.F2}\\ \\mathrm{N}$ and the box speeds up; for $4$ to $6\\ \\mathrm{s}$ it is $${c.F3}\\ \\mathrm{N}$ and the box moves steadily at $${c.v}\\ \\mathrm{m/s}$. ${en}`,
    `如图，用水平推力推水平地面上的箱子：$0$～$2\\ \\mathrm{s}$ 推力为 $${c.F1}\\ \\mathrm{N}$，箱子静止；$2$～$4\\ \\mathrm{s}$ 推力为 $${c.F2}\\ \\mathrm{N}$，箱子加速；$4$～$6\\ \\mathrm{s}$ 推力为 $${c.F3}\\ \\mathrm{N}$，箱子以 $${c.v}\\ \\mathrm{m/s}$ 匀速运动。${zh}`,
  );

const graphRest = quantityKP(
  "friction-while-the-box-is-at-rest-middle",
  t("Friction while the box is at rest", "箱子静止时的摩擦力"),
  both(
    graphIdea,
    `In the first stage the box does not move, so the friction on it is static and equals that stage's push.

> **Watch out.** The box is pushed but does not move: the friction is not zero, and it is not the sliding friction of the later stages.`,
    `第一阶段箱子没有动，受静摩擦力，大小等于这一阶段的推力。

> **注意。** 箱子受推力却没有动：摩擦力不为零，也不等于后面阶段的滑动摩擦力。`,
  ),
  graphCases,
  (c) => ({
    prompt: graphPrompt(c, "What is the friction on the box at $1\\ \\mathrm{s}$?", "第 $1\\ \\mathrm{s}$ 时箱子受到的摩擦力是多少？"),
    answer: c.F1,
    unit: "N",
    mistakes: [
      miss(
        c.F3,
        "At $1\\ \\mathrm{s}$ the box is not sliding; its friction is static and balances the push then.",
        "第 $1\\ \\mathrm{s}$ 时箱子没有滑动，受静摩擦力，与当时的推力平衡。",
      ),
      miss(0, "The box tends to slide, so static friction acts.", "箱子有滑动趋势，所以受静摩擦力。"),
    ],
    figure: graphsFigure(c),
    reason: t(
      `From $0$ to $2\\ \\mathrm{s}$, $v = 0$: the box is at rest and the forces along the floor balance.\n\nStatic friction equals the push: $f = ${qv(c.F1, "N")}$.`,
      `$0$～$2\\ \\mathrm{s}$ 内 $v = 0$：箱子静止，水平方向受力平衡。\n\n静摩擦力等于推力：$f = ${qv(c.F1, "N")}$。`,
    ),
    check: t(
      `$${c.F1}\\ \\mathrm{N}$ is less than the sliding friction $${c.F3}\\ \\mathrm{N}$ shown by the steady stage, so the box could indeed stay still. ✓`,
      `$${c.F1}\\ \\mathrm{N}$ 小于匀速阶段显示的滑动摩擦力 $${c.F3}\\ \\mathrm{N}$，箱子确实可能推不动。✓`,
    ),
  }),
);

const graphSpeeding = quantityKP(
  "friction-while-the-box-speeds-up-middle",
  t("Friction while the box speeds up", "箱子加速时的摩擦力"),
  both(
    graphIdea,
    `While the box speeds up, the push and friction do not balance, so the push does not tell the friction. But the box is sliding, and its sliding friction is the same as in the steady stage, where it equals the push.

> **Watch out.** Do not take the push of the speeding-up stage for the friction: the box speeds up precisely because the push is larger.`,
    `箱子加速时推力与摩擦力不平衡，不能由推力得出摩擦力。但箱子在滑动，滑动摩擦力与匀速阶段相同，而匀速阶段的滑动摩擦力等于推力。

> **注意。** 不要把加速阶段的推力当作摩擦力：箱子加速正是因为推力更大。`,
  ),
  graphCases,
  (c) => ({
    prompt: graphPrompt(c, "What is the friction on the box at $3\\ \\mathrm{s}$?", "第 $3\\ \\mathrm{s}$ 时箱子受到的摩擦力是多少？"),
    answer: c.F3,
    unit: "N",
    mistakes: [
      miss(
        c.F2,
        "The box is speeding up at $3\\ \\mathrm{s}$, so the push is more than the friction.",
        "第 $3\\ \\mathrm{s}$ 时箱子在加速，推力大于摩擦力。",
      ),
      miss(c.F1, "That was static friction while the box stood still; now it slides.", "那是箱子静止时的静摩擦力；现在箱子在滑动。"),
    ],
    figure: graphsFigure(c),
    reason: t(
      `From $4$ to $6\\ \\mathrm{s}$ the box slides steadily, so the sliding friction equals the push then: $f = ${c.F3}\\ \\mathrm{N}$.\n\nAt $3\\ \\mathrm{s}$ the box slides on the same floor with the same weight, so the sliding friction is the same: $f = ${qv(c.F3, "N")}$.`,
      `$4$～$6\\ \\mathrm{s}$ 箱子匀速滑动，滑动摩擦力等于此时的推力：$f = ${c.F3}\\ \\mathrm{N}$。\n\n第 $3\\ \\mathrm{s}$ 时箱子在同一地面上滑动，压力相同，滑动摩擦力也相同：$f = ${qv(c.F3, "N")}$。`,
    ),
    check: t(
      `At $3\\ \\mathrm{s}$ the push $${c.F2}\\ \\mathrm{N}$ is more than $${c.F3}\\ \\mathrm{N}$, which agrees with the box speeding up. ✓`,
      `第 $3\\ \\mathrm{s}$ 时推力 $${c.F2}\\ \\mathrm{N}$ 大于 $${c.F3}\\ \\mathrm{N}$，与箱子加速相符。✓`,
    ),
  }),
);

const graphResultant = quantityKP(
  "resultant-force-while-the-box-speeds-up-middle",
  t("Resultant force while the box speeds up", "箱子加速时受到的合力"),
  both(
    graphIdea,
    `While the box speeds up, the push forwards and the sliding friction backwards lie along one line, so the resultant is their difference:
$$F_{\\text{net}} = F_{\\text{push}} - f,$$
with $f$ the sliding friction read from the steady stage.

> **Watch out.** The friction to subtract is the **sliding** friction, from the steady stage, not the static friction of the first stage.`,
    `箱子加速时，向前的推力与向后的滑动摩擦力在同一直线上，合力等于二者之差：
$$F_{\\text{合}} = F_{\\text{推}} - f$$
$f$ 是由匀速阶段读出的滑动摩擦力。

> **注意。** 要减去的是匀速阶段得出的**滑动**摩擦力，不是第一阶段的静摩擦力。`,
  ),
  graphCases,
  (c) => {
    const net = c.F2 - c.F3;
    return {
      prompt: graphPrompt(
        c,
        "What is the resultant force on the box at $3\\ \\mathrm{s}$?",
        "第 $3\\ \\mathrm{s}$ 时箱子受到的合力是多少？",
      ),
      answer: net,
      unit: "N",
      mistakes: [
        miss(c.F2, "Friction acts backwards while the box slides; subtract it.", "箱子滑动时受向后的摩擦力；要减去它。"),
        miss(
          c.F2 - c.F1,
          "Subtract the sliding friction of the steady stage, not the static friction of the first.",
          "要减去匀速阶段的滑动摩擦力，不是第一阶段的静摩擦力。",
        ),
        miss(0, "The box is speeding up, so the forces do not balance.", "箱子在加速，受力不平衡。"),
      ],
      figure: graphsFigure(c),
      reason: t(
        `Sliding friction, from the steady stage: $f = ${c.F3}\\ \\mathrm{N}$, the same at $3\\ \\mathrm{s}$.\n\n$F_{\\text{net}} = ${c.F2} - ${c.F3} = ${qv(net, "N")}$, forwards.`,
        `由匀速阶段得滑动摩擦力 $f = ${c.F3}\\ \\mathrm{N}$，第 $3\\ \\mathrm{s}$ 时相同。\n\n$F_{\\text{合}} = ${c.F2} - ${c.F3} = ${qv(net, "N")}$，方向向前。`,
      ),
      check: t(
        `The resultant points forwards, the way the box is speeding up; in the steady stage it is $${c.F3} - ${c.F3} = 0$. ✓`,
        `合力方向向前，与箱子加速的方向一致；匀速阶段合力为 $${c.F3} - ${c.F3} = 0$。✓`,
      ),
    };
  },
);

/** forceAndSpeedGraphsMiddle is the topic of reading friction and resultant force from push–time and speed–time graphs. */
export const forceAndSpeedGraphsMiddle: TopicDef = {
  id: "force-and-speed-graphs-middle",
  title: t("Force–Time and Speed–Time Graphs", "F–t 图像与 v–t 图像"),
  summary: t(
    "Read a push–time graph against a speed–time graph: the friction at rest, the friction while speeding up, and the resultant force.",
    "对照推力–时间图像与速度–时间图像：静止时的摩擦力、加速时的摩擦力，以及合力。",
  ),
  strand: "mechanics",
  prerequisites: ["forces-and-changes-of-motion-middle", "comparing-s-t-and-v-t-graphs-middle"],
  encompasses: [],
  intro: t(
    "Push a heavy box harder and harder: at first it will not budge, then it lurches forward, then it slides along steadily. Two graphs, of the push and of the speed, record all three stages, and reading them side by side shows what friction does in each.",
    "越来越用力地推一只重箱子：起初推不动，接着它向前加速，然后匀速滑行。推力和速度的两幅图像记录了这三个阶段，把两幅图对照着读，就能看出每个阶段摩擦力的情况。",
  ),
  knowledgePoints: [graphRest, graphSpeeding, graphResultant],
};

// Pressure of columns and stacks

const solidPressureIdea = t(
  `The pressure a solid exerts on what it stands on is the pressing force over the area of contact:
$$p = \\frac{F}{S}.$$
On a level surface with nothing else pushing, the pressing force is the weight of everything resting on that area. Areas in $\\mathrm{cm^2}$ must become $\\mathrm{m^2}$: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.`,
  `固体对支承面的压强等于压力除以受力面积：
$$p = \\frac{F}{S}$$
放在水平面上、不受其他推压的物体，压力等于压在这块面积上的所有物体的总重力。以 $\\mathrm{cm^2}$ 为单位的面积要化成 $\\mathrm{m^2}$：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。`,
);

/** ColumnCase is an upright uniform column of a material of density rho kg/m³ and height h cm. */
interface ColumnCase {
  readonly name: Text;
  readonly rho: number;
  readonly h: number;
}

const columnCases: readonly ColumnCase[] = [
  { name: t("aluminium", "铝"), rho: 2700, h: 20 },
  { name: t("iron", "铁"), rho: 7900, h: 10 },
  { name: t("copper", "铜"), rho: 8900, h: 5 },
  { name: t("marble", "大理石"), rho: 2600, h: 50 },
  { name: t("concrete", "混凝土"), rho: 2400, h: 80 },
  { name: t("granite", "花岗岩"), rho: 2800, h: 150 },
  { name: t("wood", "木"), rho: 600, h: 40 },
  { name: t("lead", "铅"), rho: 11300, h: 4 },
  { name: t("glass", "玻璃"), rho: 2500, h: 12 },
  { name: t("ice", "冰"), rho: 900, h: 30 },
  { name: t("brick", "砖"), rho: 1800, h: 60 },
  { name: t("steel", "钢"), rho: 7800, h: 25 },
];

const pressureColumn = quantityKP(
  "pressure-of-an-upright-column-middle",
  t("Pressure of an upright uniform column", "竖直放置的柱体的压强"),
  both(
    solidPressureIdea,
    `For a uniform upright column (a cylinder, a cuboid or a prism) of height $h$ and base $S$, the weight is $G = \\rho g S h$, so
$$p = \\frac{\\rho g S h}{S} = \\rho g h.$$
The base area cancels: a thick column and a thin one of the same material and height press equally hard.

> **Watch out.** $p = \\rho g h$ holds only for **uniform upright columns** on a level surface; and $h$ must be in metres.`,
    `对于竖直放置的均匀柱体（圆柱体、长方体、棱柱），高为 $h$、底面积为 $S$，重力 $G = \\rho g S h$，所以
$$p = \\frac{\\rho g S h}{S} = \\rho g h$$
底面积约去了：同种材料、同样高的柱体，粗细不同，压强相同。

> **注意。** $p = \\rho g h$ 只适用于放在水平面上的**均匀柱体**；$h$ 要以米为单位。`,
  ),
  columnCases,
  (c) => {
    const p = c.rho * G * (c.h / 100);
    return {
      prompt: withG(
        `A uniform ${c.name.en} cylinder $${c.h}\\ \\mathrm{cm}$ tall stands upright on a level table. The density of ${c.name.en} is $${sh(c.rho)}\\ \\mathrm{kg/m^3}$. What pressure does it exert on the table?`,
        `一个高 $${c.h}\\ \\mathrm{cm}$ 的均匀${c.name["zh-CN"]}质圆柱体竖直放在水平桌面上，${c.name["zh-CN"]}的密度为 $${sh(c.rho)}\\ \\mathrm{kg/m^3}$。它对桌面的压强是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        miss(c.rho * G * c.h, "Turn the height into metres first.", "先把高度化成米。"),
        miss((c.rho * c.h) / 100, "Pressure is $\\rho g h$: multiply by $g$ too.", "压强是 $\\rho g h$：还要乘以 $g$。"),
      ],
      reason: t(
        `The column is uniform and upright, so $p = \\rho g h$, with $h = ${c.h}\\ \\mathrm{cm} = ${sh(c.h / 100)}\\ \\mathrm{m}$.\n\n$p = ${sh(c.rho)} \\times 10 \\times ${sh(c.h / 100)} = ${qv(p, "Pa")}$.`,
        `柱体均匀且竖直放置，$p = \\rho g h$，$h = ${c.h}\\ \\mathrm{cm} = ${sh(c.h / 100)}\\ \\mathrm{m}$。\n\n$p = ${sh(c.rho)} \\times 10 \\times ${sh(c.h / 100)} = ${qv(p, "Pa")}$。`,
      ),
      check: t(
        `With a base of $1\\ \\mathrm{m^2}$ it would weigh $${sh(c.rho)} \\times ${sh(c.h / 100)} \\times 10 = ${sh(p)}\\ \\mathrm{N}$, spread over $1\\ \\mathrm{m^2}$: the same pressure. ✓`,
        `若底面积为 $1\\ \\mathrm{m^2}$，重 $${sh(c.rho)} \\times ${sh(c.h / 100)} \\times 10 = ${sh(p)}\\ \\mathrm{N}$，压在 $1\\ \\mathrm{m^2}$ 上，压强相同。✓`,
      ),
    };
  },
);

/** StackCase is cube A of side a cm and mass mA kg resting on cube B of side b cm and mass mB kg. */
interface StackCase {
  readonly a: number;
  readonly mA: number;
  readonly b: number;
  readonly mB: number;
}

const stackCases: readonly StackCase[] = [
  { a: 10, mA: 2, b: 20, mB: 6 },
  { a: 5, mA: 0.5, b: 10, mB: 2.5 },
  { a: 10, mA: 3, b: 30, mB: 15 },
  { a: 20, mA: 8, b: 40, mB: 24 },
  { a: 10, mA: 1.5, b: 25, mB: 11 },
  { a: 5, mA: 1, b: 20, mB: 7 },
  { a: 15, mA: 4, b: 30, mB: 14 },
  { a: 10, mA: 2.5, b: 50, mB: 47.5 },
  { a: 8, mA: 1.2, b: 20, mB: 6.8 },
  { a: 20, mA: 6, b: 25, mB: 9 },
  { a: 10, mA: 5, b: 40, mB: 27 },
  { a: 12, mA: 3.6, b: 30, mB: 14.4 },
];

/** stackFigure draws a small cube A on a larger cube B on the floor, to scale. */
const stackFigure = (c: StackCase) => {
  const s = Math.min(110 / c.b, 135 / (c.a + c.b));
  const B = c.b * s;
  const A = c.a * s;
  const x0 = 60;
  const y0 = 155;
  const body = [
    `<rect class="accent" x="${r2(x0)}" y="${r2(y0 - B)}" width="${r2(B)}" height="${r2(B)}"/>`,
    `<rect class="accent" x="${r2(x0 + (B - A) / 2)}" y="${r2(y0 - B - A)}" width="${r2(A)}" height="${r2(A)}" fill="currentColor" fill-opacity="0.2"/>`,
    label(x0 + B / 2, y0 - B / 2 + 5, "B"),
    label(x0 + B / 2 + A / 2 + 10, y0 - B - A / 2 + 5, "A", "start"),
    ground(30, 220, y0),
  ].join("");
  return fig(
    svg(240, 172, body),
    `A cube A of side ${c.a} cm sits in the middle of the top of a larger cube B of side ${c.b} cm, which stands on the level floor.`,
    `棱长 ${c.a} cm 的正方体 A 放在棱长 ${c.b} cm 的正方体 B 上面正中，B 放在水平地面上。`,
  );
};

const pressureStack = quantityKP(
  "pressure-under-a-stack-of-two-blocks-middle",
  t("Pressure under a stack of two blocks", "叠放的两个物块对地面的压强"),
  both(
    solidPressureIdea,
    `When block A rests on block B, which stands on the floor:
- A presses on B with A's weight, over the area where they touch;
- B presses on the floor with the weight of **both**, over B's base:
$$p = \\frac{(m_A + m_B)g}{S_B}.$$

> **Watch out.** The pressing force on the floor is the total weight, but the area is only B's base: the area of contact with the floor.`,
    `物块 A 放在物块 B 上，B 放在地面上：
- A 对 B 的压力等于 A 的重力，受力面积是二者的接触面积；
- B 对地面的压力等于**两者**的总重力，受力面积是 B 的底面积：
$$p = \\frac{(m_A + m_B)g}{S_B}$$

> **注意。** 对地面的压力是总重力，但受力面积只是 B 的底面积，即与地面的接触面积。`,
  ),
  stackCases,
  (c) => {
    const S = (c.b / 100) ** 2;
    const F = (c.mA + c.mB) * G;
    const p = F / S;
    return {
      prompt: withG(
        `As in the figure, a cube A of side $${c.a}\\ \\mathrm{cm}$ and mass $${c.mA}\\ \\mathrm{kg}$ rests on a cube B of side $${c.b}\\ \\mathrm{cm}$ and mass $${c.mB}\\ \\mathrm{kg}$, which stands on level ground. What pressure does B exert on the ground?`,
        `如图，棱长 $${c.a}\\ \\mathrm{cm}$、质量 $${c.mA}\\ \\mathrm{kg}$ 的正方体 A 放在棱长 $${c.b}\\ \\mathrm{cm}$、质量 $${c.mB}\\ \\mathrm{kg}$ 的正方体 B 上，B 放在水平地面上。B 对地面的压强是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        miss((c.mB * G) / S, "A rests on B, so the ground carries A's weight too.", "A 压在 B 上，地面也承受 A 的重力。"),
        miss(F / (c.a / 100) ** 2, "The area is where B touches the ground, B's base.", "受力面积是 B 与地面的接触面积，即 B 的底面积。"),
      ],
      figure: stackFigure(c),
      reason: t(
        `Pressing force on the ground: $F = (m_A + m_B)g = (${c.mA} + ${c.mB}) \\times 10 = ${qv(F, "N")}$. Area: $S_B = (${sh(c.b / 100)}\\ \\mathrm{m})^2 = ${qv(S, "m^2")}$.\n\n$p = \\frac{F}{S_B} = \\frac{${sh(F)}}{${sh(S)}} = ${qv(p, "Pa")}$.`,
        `对地面的压力：$F = (m_A + m_B)g = (${c.mA} + ${c.mB}) \\times 10 = ${qv(F, "N")}$。受力面积：$S_B = (${sh(c.b / 100)}\\ \\mathrm{m})^2 = ${qv(S, "m^2")}$。\n\n$p = \\frac{F}{S_B} = \\frac{${sh(F)}}{${sh(S)}} = ${qv(p, "Pa")}$。`,
      ),
      check: t(
        `Without A, B alone would give $${sh((c.mB * G) / S)}\\ \\mathrm{Pa}$; adding A raises it, as it should. ✓`,
        `去掉 A，B 单独产生的压强为 $${sh((c.mB * G) / S)}\\ \\mathrm{Pa}$；放上 A 后压强变大，理应如此。✓`,
      ),
    };
  },
);

/** CutCase is a uniform block of m kg standing on a face of S cm², a fraction k of which is cut away horizontally or vertically. */
interface CutCase {
  readonly m: number;
  readonly S: number;
  readonly k: number;
  readonly across: boolean;
}

const cutCases: readonly CutCase[] = [
  { m: 6, S: 200, k: 0.5, across: true },
  { m: 6, S: 200, k: 0.5, across: false },
  { m: 12, S: 400, k: 0.25, across: true },
  { m: 9, S: 150, k: 0.4, across: false },
  { m: 4, S: 100, k: 0.75, across: true },
  { m: 15, S: 600, k: 0.2, across: false },
  { m: 8, S: 250, k: 0.6, across: true },
  { m: 10, S: 500, k: 0.3, across: false },
  { m: 5, S: 125, k: 0.2, across: true },
  { m: 18, S: 300, k: 0.5, across: false },
  { m: 2.4, S: 80, k: 0.25, across: true },
  { m: 7, S: 350, k: 0.75, across: false },
];

const pressureCut = quantityKP(
  "pressure-after-cutting-a-block-middle",
  t("Pressure after cutting a block", "切去一部分后物块的压强"),
  both(
    solidPressureIdea,
    `Cut a uniform block standing on the floor and remove a fraction $k$ of it:
- **cut horizontally**, taking off the top: the base is the same but the weight falls to $(1 - k)G$, so $p' = (1 - k)p$;
- **cut vertically**, taking off a side: weight and base area both fall to $(1 - k)$ of what they were, so $p' = p$; the height is unchanged, and $p = \\rho g h$.

> **Watch out.** A vertical cut does not lower the pressure: the smaller weight sits on a smaller base.`,
    `把放在地面上的均匀物块切去一部分（占 $k$）并拿走：
- **水平切**，拿走上面部分：底面积不变，重力变为 $(1 - k)G$，所以 $p' = (1 - k)p$；
- **竖直切**，拿走一侧：重力和底面积都变为原来的 $(1 - k)$，所以 $p' = p$；高度不变，而 $p = \\rho g h$。

> **注意。** 竖直切不会使压强变小：重力变小了，底面积也同样变小了。`,
  ),
  cutCases,
  (c) => {
    const S = c.S * 1e-4;
    const p = (c.m * G) / S;
    const pNew = c.across ? (1 - c.k) * p : p;
    const how = c.across
      ? t("horizontally, and the top part is lifted away", "水平切开，拿走上面部分")
      : t("vertically, and one side is taken away", "竖直切开，拿走一侧");
    const pct = sh(c.k * 100);
    return {
      prompt: withG(
        `A uniform rectangular block of mass $${c.m}\\ \\mathrm{kg}$ stands on a level floor on a face of area $${c.S}\\ \\mathrm{cm^2}$. It is cut ${how.en}, $${pct}\\%$ of the block in all. What pressure does the rest exert on the floor?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的均匀长方体放在水平地面上，与地面的接触面积为 $${c.S}\\ \\mathrm{cm^2}$。把它${how["zh-CN"]}，拿走的部分占整个物块的 $${pct}\\%$。剩余部分对地面的压强是多少？`,
      ),
      answer: pNew,
      unit: "Pa",
      mistakes: c.across
        ? [
            miss(p, "The base is the same but the weight is less.", "底面积不变，但重力变小了。"),
            miss(c.k * p, "Keep the part that is left, $1 - k$, not the part removed.", "要用剩下的部分 $1 - k$，不是拿走的部分。"),
          ]
        : [
            miss(
              (1 - c.k) * p,
              "A vertical cut makes the base smaller in the same ratio as the weight.",
              "竖直切时，底面积与重力按同样的比例减小。",
            ),
            miss(
              (1 - c.k) * p * (1 - c.k),
              "The pressure is the weight over the area; both fall by the same fraction.",
              "压强等于重力除以面积，二者按同样的比例减小。",
            ),
          ],
      reason: c.across
        ? t(
            `Before: $p = \\frac{mg}{S} = \\frac{${sh(c.m * G)}}{${sh(S)}} = ${qv(p, "Pa")}$.\n\nThe horizontal cut keeps the base but leaves $1 - ${sh(c.k)}$ of the weight: $p' = ${sh(1 - c.k)} \\times ${sh(p)} = ${qv(pNew, "Pa")}$.`,
            `切前：$p = \\frac{mg}{S} = \\frac{${sh(c.m * G)}}{${sh(S)}} = ${qv(p, "Pa")}$。\n\n水平切后底面积不变，重力剩下 $1 - ${sh(c.k)}$：$p' = ${sh(1 - c.k)} \\times ${sh(p)} = ${qv(pNew, "Pa")}$。`,
          )
        : t(
            `Before: $p = \\frac{mg}{S} = \\frac{${sh(c.m * G)}}{${sh(S)}} = ${qv(p, "Pa")}$.\n\nThe vertical cut leaves $${sh(1 - c.k)}$ of the weight on $${sh(1 - c.k)}$ of the base, so $p' = \\frac{${sh(1 - c.k)}mg}{${sh(1 - c.k)}S} = ${qv(pNew, "Pa")}$.`,
            `切前：$p = \\frac{mg}{S} = \\frac{${sh(c.m * G)}}{${sh(S)}} = ${qv(p, "Pa")}$。\n\n竖直切后剩下 $${sh(1 - c.k)}$ 的重力压在 $${sh(1 - c.k)}$ 的底面上，$p' = \\frac{${sh(1 - c.k)}mg}{${sh(1 - c.k)}S} = ${qv(pNew, "Pa")}$。`,
          ),
      check: c.across
        ? t(
            `The height falls to $${sh(1 - c.k)}$ of what it was, and $p = \\rho g h$ falls with it. ✓`,
            `高度变为原来的 $${sh(1 - c.k)}$，由 $p = \\rho g h$，压强也随之变小。✓`,
          )
        : t(`The height is unchanged, so by $p = \\rho g h$ the pressure is unchanged. ✓`, `高度不变，由 $p = \\rho g h$，压强不变。✓`),
    };
  },
);

/** pressureOfColumnsAndStacksMiddle is the topic of the pressure of upright columns, stacked blocks and cut blocks. */
export const pressureOfColumnsAndStacksMiddle: TopicDef = {
  id: "pressure-of-columns-and-stacks-middle",
  title: t("Pressure of Columns and Stacks", "柱体与叠放物体的压强"),
  summary: t(
    "Find the pressure of solids in common set-ups: an upright uniform column by $p = \\rho g h$, a stack of two blocks, and a block cut horizontally or vertically.",
    "求常见情形下固体的压强：用 $p = \\rho g h$ 求均匀柱体的压强、叠放的两个物块，以及水平或竖直切开的物块。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure-of-solids", "density"],
  encompasses: [],
  intro: t(
    "A tall marble pillar presses harder on its base than a short one, however thick it is; a box stacked on another adds its weight but not its footprint; a slice taken off the side of a brick leaves the pressure unchanged. All three follow from $p = \\frac{F}{S}$, once the force and the area are chosen with care.",
    "高的大理石柱比矮的对底座压强更大，与粗细无关；一个箱子叠在另一个上面，增加了重力却没有增加接触面积；从砖的侧面切下一片，压强不变。只要仔细找准压力和受力面积，这三者都可以由 $p = \\frac{F}{S}$ 得出。",
  ),
  knowledgePoints: [pressureColumn, pressureStack, pressureCut],
};

// Measuring and using air pressure

const airIdea = t(
  `The air presses on every surface with a pressure of about $p_0 = 1.0 \\times 10^{5}\\ \\mathrm{Pa}$ at sea level. To measure it, find a force the air exerts on a known area and use
$$p = \\frac{F}{S}.$$
Areas in $\\mathrm{cm^2}$ become $\\mathrm{m^2}$ by $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$, and in $\\mathrm{mm^2}$ by $1\\ \\mathrm{mm^2} = 10^{-6}\\ \\mathrm{m^2}$.`,
  `大气向各个方向对物体表面都有压强，海平面附近约为 $p_0 = 1.0 \\times 10^{5}\\ \\mathrm{Pa}$。要测量它，就设法求出大气作用在已知面积上的压力，再用
$$p = \\frac{F}{S}$$
面积单位换算：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$，$1\\ \\mathrm{mm^2} = 10^{-6}\\ \\mathrm{m^2}$。`,
);

/** SyringeCase is a syringe of V mL whose scale is L cm long, needing F newtons to start the sealed piston sliding. */
interface SyringeCase {
  readonly V: number;
  readonly L: number;
  readonly F: number;
}

const syringeCases: readonly SyringeCase[] = [
  { V: 2, L: 4, F: 5 },
  { V: 5, L: 8, F: 6 },
  { V: 10, L: 5, F: 19 },
  { V: 2.5, L: 5, F: 4.8 },
  { V: 20, L: 10, F: 19.6 },
  { V: 1, L: 5, F: 1.9 },
  { V: 4.5, L: 6, F: 7.2 },
  { V: 5, L: 10, F: 4.6 },
  { V: 10, L: 8, F: 12 },
  { V: 3, L: 6, F: 4.9 },
  { V: 6, L: 8, F: 7.05 },
  { V: 2, L: 5, F: 3.92 },
];

const airSyringe = quantityKP(
  "air-pressure-with-a-syringe-middle",
  t("Measuring air pressure with a syringe", "用注射器估测大气压"),
  both(
    airIdea,
    `Push the piston of a syringe to the end, seal the nozzle, and pull the barrel with a spring balance until the piston **just starts to slide**: the pull then balances the air's push on the piston, $F = p_0 S$. The piston's area comes from the syringe's marks: a volume $V$ spread along a scale of length $L$ has
$$S = \\frac{V}{L}.$$

> **Watch out.** With $V$ in $\\mathrm{mL} = \\mathrm{cm^3}$ and $L$ in $\\mathrm{cm}$, $S$ is in $\\mathrm{cm^2}$; turn it into $\\mathrm{m^2}$ before dividing.`,
    `把注射器的活塞推到底，堵住注射器小孔，用弹簧测力计拉针筒，直到活塞**刚开始滑动**：这时拉力与大气对活塞的压力平衡，$F = p_0 S$。活塞面积由注射器的刻度求出：容积 $V$ 对应刻度部分长 $L$，则
$$S = \\frac{V}{L}$$

> **注意。** $V$ 以 $\\mathrm{mL} = \\mathrm{cm^3}$、$L$ 以 $\\mathrm{cm}$ 为单位时，$S$ 的单位是 $\\mathrm{cm^2}$；相除前要化成 $\\mathrm{m^2}$。`,
  ),
  syringeCases,
  (c) => {
    const Scm = c.V / c.L;
    const S = Scm * 1e-4;
    const p = c.F / S;
    return {
      prompt: t(
        `A syringe is marked up to $${c.V}\\ \\mathrm{mL}$, and its marked scale is $${c.L}\\ \\mathrm{cm}$ long. With the piston pushed in and the nozzle sealed, the piston starts to slide when the pull reaches $${c.F}\\ \\mathrm{N}$. What air pressure does this give?`,
        `一支注射器的容积为 $${c.V}\\ \\mathrm{mL}$，有刻度部分长 $${c.L}\\ \\mathrm{cm}$。把活塞推到底并堵住小孔，当拉力达到 $${c.F}\\ \\mathrm{N}$ 时活塞刚开始滑动。由此测得的大气压是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        miss(c.F / Scm, "Turn the area into square metres first.", "先把面积化成平方米。"),
        miss(
          c.F / ((c.L / c.V) * 1e-4),
          "The area is the volume over the length, $\\frac{V}{L}$.",
          "面积等于容积除以长度，$\\frac{V}{L}$。",
        ),
      ],
      reason: t(
        `Area: $S = \\frac{V}{L} = \\frac{${c.V}\\ \\mathrm{cm^3}}{${c.L}\\ \\mathrm{cm}} = ${sh(Scm)}\\ \\mathrm{cm^2} = ${sh(S)}\\ \\mathrm{m^2}$.\n\n$p = \\frac{F}{S} = \\frac{${c.F}}{${sh(S)}} = ${qv(p, "Pa")}$.`,
        `面积：$S = \\frac{V}{L} = \\frac{${c.V}\\ \\mathrm{cm^3}}{${c.L}\\ \\mathrm{cm}} = ${sh(Scm)}\\ \\mathrm{cm^2} = ${sh(S)}\\ \\mathrm{m^2}$。\n\n$p = \\frac{F}{S} = \\frac{${c.F}}{${sh(S)}} = ${qv(p, "Pa")}$。`,
      ),
      check: t(
        `The result is close to $1.0 \\times 10^{5}\\ \\mathrm{Pa}$, as a measurement of air pressure should be. ✓`,
        `结果接近 $1.0 \\times 10^{5}\\ \\mathrm{Pa}$，作为大气压的测量值是合理的。✓`,
      ),
    };
  },
);

/** CupCase is a suction cup of area S cm² that comes off when the bucket of sand hung on it reaches m kg. */
interface CupCase {
  readonly S: number;
  readonly m: number;
}

const cupCases: readonly CupCase[] = [
  { S: 10, m: 9.5 },
  { S: 8, m: 7.6 },
  { S: 12, m: 11.4 },
  { S: 5, m: 4.9 },
  { S: 15, m: 14.1 },
  { S: 6, m: 5.4 },
  { S: 20, m: 18 },
  { S: 4, m: 3.92 },
  { S: 9, m: 8.82 },
  { S: 7.5, m: 6.9 },
  { S: 16, m: 15.2 },
  { S: 3, m: 2.85 },
];

/** cupFigure draws a suction cup pressed on the underside of a level glass plate with a bucket hung from it. */
const cupFigure = fig(
  svg(
    200,
    170,
    [
      `<path d="M30 30 H170" stroke-width="4"/>`,
      `<path class="accent" d="M75 32 Q100 50 125 32" fill="currentColor" fill-opacity="0.2"/>`,
      `<path d="M100 42 V95"/>`,
      `<path d="M80 95 Q100 82 120 95"/>`,
      `<path class="accent" d="M78 100 L84 150 H116 L122 100 Z"/>`,
      `<path d="M80 115 H120" stroke-dasharray="3 3" stroke-width="1"/>`,
      label(140, 135, "m", "start"),
    ].join(""),
  ),
  "A suction cup pressed to the underside of a level glass plate, with a small bucket of sand of mass m hanging from it.",
  "吸盘压在水平玻璃板的下表面，下面挂着装有沙子的小桶，桶和沙的总质量为 m。",
);

const airCup = quantityKP(
  "air-pressure-with-a-suction-cup-middle",
  t("Measuring air pressure with a suction cup", "用吸盘估测大气压"),
  both(
    airIdea,
    `Press a suction cup onto the underside of a smooth level plate so that no air is left inside, hang a small bucket from it, and pour in sand until the cup **just comes off**. Then the weight of bucket and sand equals the air's push on the cup:
$$p_0 S = mg, \\qquad p_0 = \\frac{mg}{S}.$$

> **Watch out.** The area is the cup's area in $\\mathrm{m^2}$, and the force is the weight $mg$, not the mass.`,
    `把吸盘压在光滑水平板的下表面，挤出里面的空气，下面挂一个小桶，向桶里加沙子，直到吸盘**刚好脱落**。这时桶和沙的总重力等于大气对吸盘的压力：
$$p_0 S = mg, \\qquad p_0 = \\frac{mg}{S}$$

> **注意。** 面积要用以 $\\mathrm{m^2}$ 为单位的吸盘面积，压力是重力 $mg$，不是质量。`,
  ),
  cupCases,
  (c) => {
    const S = c.S * 1e-4;
    const p = (c.m * G) / S;
    return {
      prompt: withG(
        `As in the figure, a suction cup of area $${c.S}\\ \\mathrm{cm^2}$, with the air squeezed out, holds to the underside of a level glass plate. Sand is poured into a bucket hanging from it, and the cup comes off when bucket and sand reach $${c.m}\\ \\mathrm{kg}$. What air pressure does this give? Ignore the cup's own weight.`,
        `如图，挤出空气后面积为 $${c.S}\\ \\mathrm{cm^2}$ 的吸盘吸在水平玻璃板的下表面。向挂在吸盘下的小桶中加沙，桶和沙的总质量达到 $${c.m}\\ \\mathrm{kg}$ 时吸盘脱落。由此测得的大气压是多少？不计吸盘自重。`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        miss((c.m * G) / c.S, "Turn the area into square metres first.", "先把面积化成平方米。"),
        miss(c.m / S, "The force is the weight $mg$: multiply by $g$.", "压力是重力 $mg$：要乘以 $g$。"),
      ],
      figure: cupFigure,
      reason: t(
        `When the cup just comes off, $p_0 S = mg = ${c.m} \\times 10 = ${qv(c.m * G, "N")}$, with $S = ${c.S}\\ \\mathrm{cm^2} = ${sh(S)}\\ \\mathrm{m^2}$.\n\n$p_0 = \\frac{${sh(c.m * G)}}{${sh(S)}} = ${qv(p, "Pa")}$.`,
        `吸盘刚好脱落时，$p_0 S = mg = ${c.m} \\times 10 = ${qv(c.m * G, "N")}$，$S = ${c.S}\\ \\mathrm{cm^2} = ${sh(S)}\\ \\mathrm{m^2}$。\n\n$p_0 = \\frac{${sh(c.m * G)}}{${sh(S)}} = ${qv(p, "Pa")}$。`,
      ),
      check: t(
        `The result is a little under $1.0 \\times 10^{5}\\ \\mathrm{Pa}$, as expected when a little air stays in the cup. ✓`,
        `结果略小于 $1.0 \\times 10^{5}\\ \\mathrm{Pa}$，吸盘内残留少量空气时正是如此。✓`,
      ),
    };
  },
);

/** CookerCase is a pressure cooker whose valve has mass m g and sits on a vent of area A mm². */
interface CookerCase {
  readonly m: number;
  readonly A: number;
}

const cookerCases: readonly CookerCase[] = [
  { m: 80, A: 10 },
  { m: 100, A: 12.5 },
  { m: 70, A: 10 },
  { m: 60, A: 8 },
  { m: 90, A: 15 },
  { m: 72, A: 12 },
  { m: 84, A: 10.5 },
  { m: 50, A: 10 },
  { m: 96, A: 12 },
  { m: 64, A: 16 },
  { m: 110, A: 20 },
  { m: 75, A: 12.5 },
];

const airCooker = quantityKP(
  "pressure-inside-a-pressure-cooker-middle",
  t("Pressure inside a pressure cooker", "高压锅内的最大气压"),
  both(
    airIdea,
    `A pressure cooker's valve is a small weight sitting on a vent. The steam inside lifts it when its push balances the valve's weight **plus** the air's push from outside:
$$pS = mg + p_0 S, \\qquad p = p_0 + \\frac{mg}{S}.$$
The higher pressure raises the boiling point, so food cooks faster.

> **Watch out.** $\\frac{mg}{S}$ is only the **extra** pressure the valve adds; the air outside presses on the valve too. The vent's area is usually in $\\mathrm{mm^2}$.`,
    `高压锅的限压阀是压在出气孔上的一个小重物。锅内蒸汽向上的压力等于阀的重力**加上**外面大气向下的压力时，阀被顶起：
$$pS = mg + p_0 S, \\qquad p = p_0 + \\frac{mg}{S}$$
锅内气压高，水的沸点就高，食物熟得快。

> **注意。** $\\frac{mg}{S}$ 只是限压阀**增加**的压强；外面的大气也压在阀上。出气孔的面积通常以 $\\mathrm{mm^2}$ 为单位。`,
  ),
  cookerCases,
  (c) => {
    const S = c.A * 1e-6;
    const W = (c.m / 1000) * G;
    const extra = W / S;
    const p = P0 + extra;
    return {
      prompt: withG(
        `The valve of a pressure cooker has a mass of $${c.m}\\ \\mathrm{g}$ and sits on a vent of area $${c.A}\\ \\mathrm{mm^2}$. The air pressure outside is $1.0 \\times 10^{5}\\ \\mathrm{Pa}$. What is the greatest pressure the gas inside can reach?`,
        `某高压锅限压阀的质量为 $${c.m}\\ \\mathrm{g}$，出气孔的面积为 $${c.A}\\ \\mathrm{mm^2}$，外界大气压为 $1.0 \\times 10^{5}\\ \\mathrm{Pa}$。锅内气体能达到的最大压强是多少？`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        miss(extra, "The air outside also presses on the valve; add $p_0$.", "外界大气也压在阀上；要加上 $p_0$。"),
        miss(
          P0 + W / (c.A * 1e-4),
          "$1\\ \\mathrm{mm^2} = 10^{-6}\\ \\mathrm{m^2}$, not $10^{-4}$.",
          "$1\\ \\mathrm{mm^2} = 10^{-6}\\ \\mathrm{m^2}$，不是 $10^{-4}$。",
        ),
      ],
      reason: t(
        `Valve: $G = mg = ${sh(c.m / 1000)} \\times 10 = ${qv(W, "N")}$; vent $S = ${c.A}\\ \\mathrm{mm^2} = ${sh(S)}\\ \\mathrm{m^2}$; extra pressure $\\frac{G}{S} = ${qv(extra, "Pa")}$.\n\n$p = p_0 + \\frac{G}{S} = 1.0 \\times 10^{5} + ${sh(extra)} = ${qv(p, "Pa")}$.`,
        `限压阀：$G = mg = ${sh(c.m / 1000)} \\times 10 = ${qv(W, "N")}$；出气孔 $S = ${c.A}\\ \\mathrm{mm^2} = ${sh(S)}\\ \\mathrm{m^2}$；阀产生的压强 $\\frac{G}{S} = ${qv(extra, "Pa")}$。\n\n$p = p_0 + \\frac{G}{S} = 1.0 \\times 10^{5} + ${sh(extra)} = ${qv(p, "Pa")}$。`,
      ),
      check: t(
        `On the vent: steam pushes up $${sh(p)} \\times ${sh(S)} = ${sh(p * S)}\\ \\mathrm{N}$, and air and valve push down $${sh(P0 * S)} + ${sh(W)} = ${sh(P0 * S + W)}\\ \\mathrm{N}$. ✓`,
        `出气孔处：蒸汽向上的压力 $${sh(p)} \\times ${sh(S)} = ${sh(p * S)}\\ \\mathrm{N}$，大气和阀向下的压力 $${sh(P0 * S)} + ${sh(W)} = ${sh(P0 * S + W)}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** measuringAndUsingAirPressureMiddle is the topic of measuring air pressure with a syringe and a suction cup, and the pressure in a pressure cooker. */
export const measuringAndUsingAirPressureMiddle: TopicDef = {
  id: "measuring-and-using-air-pressure-middle",
  title: t("Measuring and Using Air Pressure", "大气压的估测与应用"),
  summary: t(
    "Estimate air pressure from a force on a known area, with a syringe and with a suction cup, and find the greatest pressure in a pressure cooker.",
    "由已知面积上的压力估测大气压：用注射器和吸盘，并求高压锅内的最大气压。",
  ),
  strand: "mechanics",
  prerequisites: ["atmospheric-pressure-middle", "balanced-forces-middle"],
  encompasses: [],
  intro: t(
    "Torricelli measured the air's pressure with a tube of mercury, but a syringe, a spring balance and a ruler will do. The idea is always the same: find a force the air exerts on a known area. The same balance of forces explains why a small weight on a pressure cooker lets the steam inside reach nearly twice the pressure of the air.",
    "托里拆利用水银管测出了大气压，但用一支注射器、一个弹簧测力计和一把刻度尺也能估测。思路总是一样的：求出大气作用在已知面积上的压力。同样的受力平衡，也能说明高压锅上一个小小的限压阀为什么能让锅内蒸汽的压强接近大气压的两倍。",
  ),
  knowledgePoints: [airSyringe, airCup, airCooker],
};

// Floating bodies in containers

const containerIdea = t(
  `A body floating in a container of water is in balance: the buoyant force equals its weight, $F_{\\text{b}} = G$. By Archimedes' principle the displaced water also weighs $G$, so the body pushes aside a volume
$$V_{\\text{displaced}} = \\frac{m}{\\rho_{\\text{water}}},$$
which makes the water rise in the container. Water's density is $1.0\\ \\mathrm{g/cm^3} = 1.0 \\times 10^{3}\\ \\mathrm{kg/m^3}$, so in water each gram of floating body displaces $1\\ \\mathrm{cm^3}$.`,
  `漂浮在容器水中的物体受力平衡：浮力等于重力，$F_{\\text{浮}} = G$。由阿基米德原理，排开的水重也等于 $G$，所以物体排开水的体积为
$$V_{\\text{排}} = \\frac{m}{\\rho_{\\text{水}}}$$
这使容器中的水面升高。水的密度为 $1.0\\ \\mathrm{g/cm^3} = 1.0 \\times 10^{3}\\ \\mathrm{kg/m^3}$，所以漂浮物体每克的质量在水中排开 $1\\ \\mathrm{cm^3}$ 的水。`,
);

/** RiseCase is a block of m grams and volume V cm³ floating in water in an upright cylindrical container of base S cm². */
interface RiseCase {
  readonly m: number;
  readonly V: number;
  readonly S: number;
}

const riseCases: readonly RiseCase[] = [
  { m: 300, V: 500, S: 100 },
  { m: 120, V: 200, S: 60 },
  { m: 450, V: 750, S: 150 },
  { m: 240, V: 400, S: 80 },
  { m: 600, V: 1000, S: 200 },
  { m: 180, V: 250, S: 40 },
  { m: 500, V: 800, S: 250 },
  { m: 90, V: 150, S: 50 },
  { m: 360, V: 450, S: 120 },
  { m: 270, V: 300, S: 90 },
  { m: 800, V: 1600, S: 320 },
  { m: 150, V: 300, S: 25 },
];

const containerRise = quantityKP(
  "rise-of-water-when-a-body-floats-middle",
  t("Rise of the water when a body floats", "物体漂浮时水面上升的高度"),
  both(
    containerIdea,
    `In an upright cylindrical container of base $S$, the displaced volume raises the level by
$$\\Delta h = \\frac{V_{\\text{displaced}}}{S} = \\frac{m}{\\rho_{\\text{water}} S}.$$

> **Watch out.** A floating body displaces only the water that weighs as much as it does, **not** its whole volume: use its mass, not its size.`,
    `在底面积为 $S$ 的竖直圆柱形容器中，排开的水使水面升高
$$\\Delta h = \\frac{V_{\\text{排}}}{S} = \\frac{m}{\\rho_{\\text{水}} S}$$

> **注意。** 漂浮的物体只排开与自身等重的水，**不是**排开与自身体积相等的水：要用它的质量，不是它的体积。`,
  ),
  riseCases,
  (c) => {
    const dh = c.m / c.S;
    return {
      prompt: t(
        `A wooden block of mass $${c.m}\\ \\mathrm{g}$ and volume $${c.V}\\ \\mathrm{cm^3}$ is put into water in an upright cylindrical container with a base of $${c.S}\\ \\mathrm{cm^2}$; it floats, and no water spills. By how much does the water level rise?`,
        `把质量为 $${c.m}\\ \\mathrm{g}$、体积为 $${c.V}\\ \\mathrm{cm^3}$ 的木块放入底面积为 $${c.S}\\ \\mathrm{cm^2}$ 的竖直圆柱形容器的水中，木块漂浮，水没有溢出。水面升高了多少？`,
      ),
      answer: dh,
      unit: "cm",
      mistakes: [
        miss(
          c.V / c.S,
          "The block floats, so it displaces only its own weight of water, not its whole volume.",
          "木块漂浮，只排开与自身等重的水，不是排开与自身体积相等的水。",
        ),
        miss(
          (c.V - c.m) / c.S,
          "That is the part above the surface; the water rises by the part below.",
          "那是露出水面的部分；使水面升高的是浸入水中的部分。",
        ),
      ],
      reason: t(
        `Floating: $F_{\\text{b}} = G$, so the displaced water has the block's mass, $${c.m}\\ \\mathrm{g}$, and volume $V = \\frac{${c.m}\\ \\mathrm{g}}{1.0\\ \\mathrm{g/cm^3}} = ${c.m}\\ \\mathrm{cm^3}$.\n\n$\\Delta h = \\frac{V}{S} = \\frac{${c.m}}{${c.S}} = ${qv(dh, "cm")}$.`,
        `漂浮：$F_{\\text{浮}} = G$，排开的水与木块质量相等，为 $${c.m}\\ \\mathrm{g}$，体积 $V = \\frac{${c.m}\\ \\mathrm{g}}{1.0\\ \\mathrm{g/cm^3}} = ${c.m}\\ \\mathrm{cm^3}$。\n\n$\\Delta h = \\frac{V}{S} = \\frac{${c.m}}{${c.S}} = ${qv(dh, "cm")}$。`,
      ),
      check: t(
        `The displaced $${c.m}\\ \\mathrm{cm^3}$ is less than the block's $${c.V}\\ \\mathrm{cm^3}$, so part of the block is above the water, as a floating block should be. ✓`,
        `排开的 $${c.m}\\ \\mathrm{cm^3}$ 小于木块的体积 $${c.V}\\ \\mathrm{cm^3}$，木块有一部分露出水面，漂浮时正是如此。✓`,
      ),
    };
  },
);

/** BaseCase is a body of m grams floating in water in an upright container of base S cm². */
interface BaseCase {
  readonly name: Text;
  readonly m: number;
  readonly S: number;
}

const baseCases: readonly BaseCase[] = [
  { name: t("an apple", "一个苹果"), m: 200, S: 100 },
  { name: t("a toy boat", "一只玩具船"), m: 150, S: 300 },
  { name: t("a wooden block", "一块木块"), m: 400, S: 200 },
  { name: t("a plastic ball", "一个塑料球"), m: 60, S: 50 },
  { name: t("a candle", "一支蜡烛"), m: 90, S: 75 },
  { name: t("an orange", "一个橙子"), m: 250, S: 125 },
  { name: t("a foam board", "一块泡沫板"), m: 30, S: 40 },
  { name: t("a wooden ruler", "一把木尺"), m: 45, S: 150 },
  { name: t("a bottle cap boat", "一只瓶盖小船"), m: 12, S: 20 },
  { name: t("a cork", "一个软木塞"), m: 18, S: 30 },
  { name: t("a duckling toy", "一个小鸭玩具"), m: 80, S: 160 },
  { name: t("an ice cube", "一块冰"), m: 270, S: 180 },
];

const containerBase = quantityKP(
  "extra-pressure-on-the-base-from-a-floating-body-middle",
  t("Extra pressure on the base from a floating body", "漂浮物体使容器底部压强的增加"),
  both(
    containerIdea,
    `In an upright cylindrical container, the water's push on the base equals the weight of everything the water holds up. A floating body adds its own weight, so the water's pressure on the base rises by
$$\\Delta p = \\frac{mg}{S}.$$
The same follows from the rise: $\\Delta p = \\rho_{\\text{water}} g \\Delta h$.

> **Watch out.** Turn the mass into kilograms and the base into $\\mathrm{m^2}$; and use the body's weight, not its whole volume of water.`,
    `在竖直的圆柱形容器中，水对底部的压力等于水所托起的所有物体的重力。漂浮的物体增加了它自身的重力，所以水对容器底的压强增加
$$\\Delta p = \\frac{mg}{S}$$
由水面升高也可以得出同样的结果：$\\Delta p = \\rho_{\\text{水}} g \\Delta h$。

> **注意。** 质量要化成千克、底面积要化成 $\\mathrm{m^2}$；要用物体的重力，而不是与它整个体积相等的水的重力。`,
  ),
  baseCases,
  (c) => {
    const W = (c.m / 1000) * G;
    const S = c.S * 1e-4;
    const dp = W / S;
    return {
      prompt: withG(
        `${c.name.en[0]?.toUpperCase()}${c.name.en.slice(1)} of mass $${c.m}\\ \\mathrm{g}$ is put into water in an upright cylindrical container with a base of $${c.S}\\ \\mathrm{cm^2}$; it floats, and no water spills. By how much does the water's pressure on the base increase?`,
        `把质量为 $${c.m}\\ \\mathrm{g}$ 的${c.name["zh-CN"].slice(1)}放入底面积为 $${c.S}\\ \\mathrm{cm^2}$ 的竖直圆柱形容器的水中，它漂浮在水面上，水没有溢出。水对容器底的压强增加了多少？`,
      ),
      answer: dp,
      unit: "Pa",
      mistakes: [
        miss((c.m * G) / S, "Turn grams into kilograms first.", "先把克化成千克。"),
        miss(W / c.S, "Turn the base into square metres first.", "先把底面积化成平方米。"),
      ],
      reason: t(
        `The water now also holds up the floating body: the push on the base grows by its weight, $G = mg = ${sh(c.m / 1000)} \\times 10 = ${qv(W, "N")}$.\n\n$\\Delta p = \\frac{G}{S} = \\frac{${sh(W)}}{${sh(S)}} = ${qv(dp, "Pa")}$.`,
        `水现在还要托起漂浮的物体：水对容器底的压力增加了它的重力 $G = mg = ${sh(c.m / 1000)} \\times 10 = ${qv(W, "N")}$。\n\n$\\Delta p = \\frac{G}{S} = \\frac{${sh(W)}}{${sh(S)}} = ${qv(dp, "Pa")}$。`,
      ),
      check: t(
        `The water rises $\\frac{${c.m}}{${c.S}} = ${sh(c.m / c.S)}\\ \\mathrm{cm}$, and $\\rho g \\Delta h = 1000 \\times 10 \\times ${sh(c.m / c.S / 100)} = ${sh(dp)}\\ \\mathrm{Pa}$. ✓`,
        `水面升高 $\\frac{${c.m}}{${c.S}} = ${sh(c.m / c.S)}\\ \\mathrm{cm}$，$\\rho g \\Delta h = 1000 \\times 10 \\times ${sh(c.m / c.S / 100)} = ${sh(dp)}\\ \\mathrm{Pa}$。✓`,
      ),
    };
  },
);

/** TieCase is a block of V cm³ and density rho g/cm³ held under water by a string tied to the container's base. */
interface TieCase {
  readonly V: number;
  readonly rho: number;
}

const tieCases: readonly TieCase[] = [
  { V: 500, rho: 0.6 },
  { V: 1000, rho: 0.8 },
  { V: 200, rho: 0.5 },
  { V: 400, rho: 0.75 },
  { V: 800, rho: 0.4 },
  { V: 250, rho: 0.6 },
  { V: 1500, rho: 0.7 },
  { V: 300, rho: 0.9 },
  { V: 600, rho: 0.25 },
  { V: 2000, rho: 0.65 },
  { V: 120, rho: 0.5 },
  { V: 750, rho: 0.84 },
];

/** tieFigure draws a block held under water by a string tied to the bottom of a container. */
const tieFigure = fig(
  svg(
    200,
    170,
    [
      `<path d="M30 20 V150 H170 V20"/>`,
      `<path d="M30 40 H170" stroke-width="1"/>`,
      `<path d="M40 46 h14 M70 46 h14 M100 46 h14 M130 46 h14" stroke-width="1"/>`,
      `<rect class="accent" x="80" y="60" width="40" height="40" fill="currentColor" fill-opacity="0.2"/>`,
      `<path d="M100 100 V150"/>`,
    ].join(""),
  ),
  "A container of water. A block is held completely under the water by a string tied from its bottom to the bottom of the container.",
  "盛水的容器中，木块被一根系在容器底部的细线拉住，完全浸没在水中。",
);

const containerTie = quantityKP(
  "tension-in-a-string-holding-a-block-under-water-middle",
  t("Tension in a string holding a block under water", "拉住水中木块的细线的拉力"),
  both(
    containerIdea,
    `A light block held **wholly under** the water by a string to the bottom is no longer floating freely. It is in balance under three forces: the buoyant force up, its weight and the string's pull down:
$$F_{\\text{b}} = G + T, \\qquad T = \\rho_{\\text{water}} g V - \\rho g V.$$

> **Watch out.** Under the water the block displaces its **whole** volume, so the buoyant force is more than its weight; the string takes the difference.`,
    `用细线系在容器底部、使轻木块**完全浸没**在水中时，木块不再自由漂浮。它在三个力作用下平衡：向上的浮力，向下的重力和细线的拉力：
$$F_{\\text{浮}} = G + T, \\qquad T = \\rho_{\\text{水}} g V - \\rho g V$$

> **注意。** 浸没时木块排开与它**整个**体积相等的水，浮力大于重力；多出的部分由细线承担。`,
  ),
  tieCases,
  (c) => {
    const V = c.V * 1e-6;
    const Fb = RHO_W * G * V;
    const W = c.rho * 1000 * G * V;
    const T = Fb - W;
    return {
      prompt: withG(
        `As in the figure, a block of volume $${c.V}\\ \\mathrm{cm^3}$ and density $${c.rho}\\ \\mathrm{g/cm^3}$ is held wholly under water by a string tied to the bottom of the container. What is the tension in the string?`,
        `如图，体积为 $${c.V}\\ \\mathrm{cm^3}$、密度为 $${c.rho}\\ \\mathrm{g/cm^3}$ 的木块被系在容器底部的细线拉住，完全浸没在水中。细线的拉力是多少？`,
      ),
      answer: T,
      unit: "N",
      mistakes: [
        miss(
          Fb,
          "The buoyant force also holds up the block's weight; the string takes only what is left.",
          "浮力还要托起木块的重力；细线只承担剩下的部分。",
        ),
        miss(
          W,
          "That is the block's weight; the string's pull is the buoyant force minus the weight.",
          "那是木块的重力；细线的拉力等于浮力减去重力。",
        ),
      ],
      figure: tieFigure,
      reason: t(
        `Wholly under water: $F_{\\text{b}} = \\rho_{\\text{water}} g V = 1000 \\times 10 \\times ${sh(V)} = ${qv(Fb, "N")}$. Weight: $G = \\rho g V = ${sh(c.rho * 1000)} \\times 10 \\times ${sh(V)} = ${qv(W, "N")}$.\n\nBalance: $T = F_{\\text{b}} - G = ${sh(Fb)} - ${sh(W)} = ${qv(T, "N")}$.`,
        `完全浸没：$F_{\\text{浮}} = \\rho_{\\text{水}} g V = 1000 \\times 10 \\times ${sh(V)} = ${qv(Fb, "N")}$。重力：$G = \\rho g V = ${sh(c.rho * 1000)} \\times 10 \\times ${sh(V)} = ${qv(W, "N")}$。\n\n平衡：$T = F_{\\text{浮}} - G = ${sh(Fb)} - ${sh(W)} = ${qv(T, "N")}$。`,
      ),
      check: t(
        `Up $${sh(Fb)}\\ \\mathrm{N}$; down $${sh(W)} + ${sh(T)} = ${sh(W + T)}\\ \\mathrm{N}$. If the string were cut, the block would rise and float. ✓`,
        `向上 $${sh(Fb)}\\ \\mathrm{N}$；向下 $${sh(W)} + ${sh(T)} = ${sh(W + T)}\\ \\mathrm{N}$。剪断细线，木块会上浮直到漂浮。✓`,
      ),
    };
  },
);

/** floatingBodiesInContainersMiddle is the topic of floating and held-down bodies in containers of water. */
export const floatingBodiesInContainersMiddle: TopicDef = {
  id: "floating-bodies-in-containers-middle",
  title: t("Floating Bodies in Containers", "容器中的漂浮物体"),
  summary: t(
    "Follow a floating body in a container: how far the water rises, how much the pressure on the base grows, and the string's pull when the body is held under.",
    "研究容器中的漂浮物体：水面升高多少、容器底受到的压强增加多少，以及把物体拉入水中时细线的拉力。",
  ),
  strand: "mechanics",
  prerequisites: ["floating-and-sinking-middle"],
  encompasses: [],
  intro: t(
    "Drop a wooden block into a glass of water and the level climbs, the water presses harder on the bottom, and if you tie the block down below the surface the string pulls tight. Each of these follows from one fact: a floating body displaces its own weight of water.",
    "把一块木块放进一杯水中，水面上升，水对杯底的压强变大；如果把木块系在水下，细线会被拉紧。这些都来自一个事实：漂浮的物体排开与自身等重的水。",
  ),
  knowledgePoints: [containerRise, containerBase, containerTie],
};

// Floating fraction and density

const fractionIdea = t(
  `A body floating in a liquid has $F_{\\text{b}} = G$, that is $\\rho_{\\text{liquid}} g V_{\\text{under}} = \\rho g V$, so the fraction under the surface is the ratio of the densities:
$$\\frac{V_{\\text{under}}}{V} = \\frac{\\rho}{\\rho_{\\text{liquid}}}.$$
The denser the body compared with the liquid, the deeper it floats. Water is $1.0 \\times 10^{3}\\ \\mathrm{kg/m^3}$; middle school problems take oil and alcohol as $0.8 \\times 10^{3}\\ \\mathrm{kg/m^3}$ and salt water as $1.1 \\times 10^{3}$ or $1.2 \\times 10^{3}\\ \\mathrm{kg/m^3}$.`,
  `漂浮在液体中的物体 $F_{\\text{浮}} = G$，即 $\\rho_{\\text{液}} g V_{\\text{排}} = \\rho g V$，所以浸入液体部分占整体的比例等于密度之比：
$$\\frac{V_{\\text{排}}}{V} = \\frac{\\rho}{\\rho_{\\text{液}}}$$
物体密度与液体相比越大，浸入得越深。水的密度为 $1.0 \\times 10^{3}\\ \\mathrm{kg/m^3}$；初中题目中油和酒精取 $0.8 \\times 10^{3}\\ \\mathrm{kg/m^3}$，盐水取 $1.1 \\times 10^{3}$ 或 $1.2 \\times 10^{3}\\ \\mathrm{kg/m^3}$。`,
);

/** FracCase is a body of density rho kg/m³ floating in a liquid of density rhoL kg/m³. */
interface FracCase {
  readonly body: Text;
  readonly rho: number;
  readonly liquid: Text;
  readonly rhoL: number;
}

/** liquids names the liquids of the floating problems. */
const liquids = {
  water: t("water", "水"),
  oil: t("oil", "油"),
  salt: t("salt water", "盐水"),
} as const;

const fracCases: readonly FracCase[] = [
  { body: t("a block of pine", "一块松木"), rho: 500, liquid: liquids.water, rhoL: 1000 },
  { body: t("an iceberg", "一座冰山"), rho: 900, liquid: liquids.salt, rhoL: 1100 },
  { body: t("a block of oak", "一块橡木"), rho: 700, liquid: liquids.water, rhoL: 1000 },
  { body: t("a candle", "一支蜡烛"), rho: 900, liquid: liquids.water, rhoL: 1000 },
  { body: t("a block of wood", "一块木块"), rho: 520, liquid: liquids.oil, rhoL: 800 },
  { body: t("a plastic ball", "一个塑料球"), rho: 360, liquid: liquids.oil, rhoL: 800 },
  { body: t("an ice cube", "一块冰"), rho: 900, liquid: liquids.salt, rhoL: 1200 },
  { body: t("a cork", "一个软木塞"), rho: 250, liquid: liquids.water, rhoL: 1000 },
  { body: t("a block of wood", "一块木块"), rho: 660, liquid: liquids.salt, rhoL: 1100 },
  { body: t("a foam block", "一块泡沫"), rho: 100, liquid: liquids.oil, rhoL: 800 },
  { body: t("a block of bamboo", "一块竹子"), rho: 640, liquid: liquids.water, rhoL: 1000 },
  { body: t("a block of paraffin wax", "一块石蜡"), rho: 960, liquid: liquids.salt, rhoL: 1200 },
];

const fractionUnder = quantityKP(
  "fraction-under-the-surface-middle",
  t("Fraction under the surface", "漂浮物体浸入液体的比例"),
  both(
    fractionIdea,
    `To find what part of a floating body is under the surface, divide its density by the liquid's.

> **Watch out.** $\\frac{\\rho}{\\rho_{\\text{liquid}}}$ is the part **under** the surface; the part above is what is left, $1 - \\frac{\\rho}{\\rho_{\\text{liquid}}}$.`,
    `求漂浮物体浸入液体部分占整体的比例，用它的密度除以液体的密度。

> **注意。** $\\frac{\\rho}{\\rho_{\\text{液}}}$ 是**浸入**液体的部分；露出的部分是剩下的 $1 - \\frac{\\rho}{\\rho_{\\text{液}}}$。`,
  ),
  fracCases,
  (c) => {
    const f = c.rho / c.rhoL;
    const pct = f * 100;
    return {
      prompt: t(
        `${c.body.en[0]?.toUpperCase()}${c.body.en.slice(1)} of density $${sh(c.rho)}\\ \\mathrm{kg/m^3}$ floats in ${c.liquid.en} of density $${sh(c.rhoL)}\\ \\mathrm{kg/m^3}$. What percentage of its volume is under the surface?`,
        `密度为 $${sh(c.rho)}\\ \\mathrm{kg/m^3}$ 的${c.body["zh-CN"].slice(1)}漂浮在密度为 $${sh(c.rhoL)}\\ \\mathrm{kg/m^3}$ 的${c.liquid["zh-CN"]}中。它浸入液体中的体积占总体积的百分之几？`,
      ),
      answer: pct,
      unit: "%",
      mistakes: [
        miss(100 - pct, "That is the part above the surface.", "那是露出液面的部分。"),
        miss(
          (c.rhoL / c.rho) * 100,
          "Divide the body's density by the liquid's, not the other way round.",
          "要用物体的密度除以液体的密度，不能反过来。",
        ),
      ],
      reason: t(
        `Floating: $\\rho_{\\text{liquid}} g V_{\\text{under}} = \\rho g V$, so $\\frac{V_{\\text{under}}}{V} = \\frac{\\rho}{\\rho_{\\text{liquid}}}$.\n\n$\\frac{${sh(c.rho)}}{${sh(c.rhoL)}} = ${sh(f)} = ${qv(pct, "%")}$.`,
        `漂浮：$\\rho_{\\text{液}} g V_{\\text{排}} = \\rho g V$，所以 $\\frac{V_{\\text{排}}}{V} = \\frac{\\rho}{\\rho_{\\text{液}}}$。\n\n$\\frac{${sh(c.rho)}}{${sh(c.rhoL)}} = ${sh(f)} = ${qv(pct, "%")}$。`,
      ),
      check: t(
        `The body is less dense than the ${c.liquid.en}, so less than all of it is under, and the denser it is, the more: $${sh(pct)}\\%$ is reasonable. ✓`,
        `物体密度小于${c.liquid["zh-CN"]}的密度，所以不会全部浸入；物体越密，浸入越多：$${sh(pct)}\\%$ 是合理的。✓`,
      ),
    };
  },
);

/** AboveCase is an upright block H cm tall floating with h cm above the surface of a liquid of density rhoL kg/m³. */
interface AboveCase {
  readonly H: number;
  readonly h: number;
  readonly liquid: Text;
  readonly rhoL: number;
}

const aboveCases: readonly AboveCase[] = [
  { H: 10, h: 4, liquid: liquids.water, rhoL: 1000 },
  { H: 20, h: 5, liquid: liquids.water, rhoL: 1000 },
  { H: 12, h: 4, liquid: liquids.oil, rhoL: 800 },
  { H: 15, h: 6, liquid: liquids.salt, rhoL: 1100 },
  { H: 8, h: 3, liquid: liquids.water, rhoL: 1000 },
  { H: 25, h: 15, liquid: liquids.water, rhoL: 1000 },
  { H: 10, h: 3, liquid: liquids.oil, rhoL: 800 },
  { H: 20, h: 9, liquid: liquids.salt, rhoL: 1100 },
  { H: 16, h: 4, liquid: liquids.salt, rhoL: 1200 },
  { H: 30, h: 9, liquid: liquids.water, rhoL: 1000 },
  { H: 5, h: 1, liquid: liquids.oil, rhoL: 800 },
  { H: 18, h: 3, liquid: liquids.salt, rhoL: 1200 },
];

/** aboveFigure draws an upright block floating with part of its height above a liquid's surface, to scale. */
const aboveFigure = (c: AboveCase) => {
  const s = 110 / c.H;
  const top = 25;
  const surface = top + c.h * s;
  const bottom = top + c.H * s;
  const body = [
    `<path d="M20 ${r2(surface)} H85 M135 ${r2(surface)} H180" stroke-width="1"/>`,
    `<path d="M20 ${r2(bottom + 20)} H180" stroke-width="1"/>`,
    `<rect class="accent" x="85" y="${top}" width="50" height="${r2(c.H * s)}" fill="currentColor" fill-opacity="0.2"/>`,
    `<path d="M150 ${top} V${r2(surface)} M146 ${top} h8 M146 ${r2(surface)} h8" stroke-width="1"/>`,
    label(160, (top + surface) / 2 + 5, "h", "start"),
    `<path d="M65 ${top} V${r2(bottom)} M61 ${top} h8 M61 ${r2(bottom)} h8" stroke-width="1"/>`,
    label(55, (top + bottom) / 2 + 5, "H", "end"),
  ].join("");
  return fig(
    svg(200, r2(bottom + 30), body),
    "An upright block of height H floats in a liquid with a height h above the surface.",
    "高为 H 的柱形木块竖直漂浮在液体中，露出液面的高度为 h。",
  );
};

const fractionAbove = quantityKP(
  "density-from-the-part-above-the-surface-middle",
  t("Density from the part above the surface", "由露出液面的部分求密度"),
  both(
    fractionIdea,
    `For an upright block of uniform cross-section, volumes go as heights. If a block of height $H$ floats with $h$ above the surface, the part under is $H - h$, so
$$\\rho = \\frac{H - h}{H} \\, \\rho_{\\text{liquid}}.$$

> **Watch out.** Use the height **under** the surface, $H - h$, not the height above.`,
    `对于横截面均匀、竖直漂浮的柱形物体，体积之比等于高度之比。高为 $H$ 的木块漂浮时露出液面 $h$，浸入部分高 $H - h$，所以
$$\\rho = \\frac{H - h}{H} \\, \\rho_{\\text{液}}$$

> **注意。** 要用**浸入**液体的高度 $H - h$，不是露出的高度。`,
  ),
  aboveCases,
  (c) => {
    const rho = ((c.H - c.h) / c.H) * c.rhoL;
    return {
      prompt: t(
        `As in the figure, an upright block of uniform cross-section and height $${c.H}\\ \\mathrm{cm}$ floats in ${c.liquid.en} of density $${sh(c.rhoL)}\\ \\mathrm{kg/m^3}$, with $${c.h}\\ \\mathrm{cm}$ above the surface. What is the block's density?`,
        `如图，高 $${c.H}\\ \\mathrm{cm}$、横截面均匀的柱形木块竖直漂浮在密度为 $${sh(c.rhoL)}\\ \\mathrm{kg/m^3}$ 的${c.liquid["zh-CN"]}中，露出液面 $${c.h}\\ \\mathrm{cm}$。木块的密度是多少？`,
      ),
      answer: rho,
      unit: "kg/m^3",
      mistakes: [
        miss((c.h / c.H) * c.rhoL, "Use the height under the surface, $H - h$.", "要用浸入液体的高度 $H - h$。"),
        miss(
          (c.H / (c.H - c.h)) * c.rhoL,
          "A floating body is less dense than the liquid: the fraction under is $\\frac{\\rho}{\\rho_{\\text{liquid}}}$.",
          "漂浮物体的密度小于液体：浸入比例是 $\\frac{\\rho}{\\rho_{\\text{液}}}$。",
        ),
      ],
      figure: aboveFigure(c),
      reason: t(
        `Under the surface: $H - h = ${c.H} - ${c.h} = ${c.H - c.h}\\ \\mathrm{cm}$, a fraction $\\frac{${c.H - c.h}}{${c.H}}$ of the block.\n\n$\\rho = \\frac{${c.H - c.h}}{${c.H}} \\times ${sh(c.rhoL)} = ${qv(rho, "kg/m^3")}$.`,
        `浸入部分：$H - h = ${c.H} - ${c.h} = ${c.H - c.h}\\ \\mathrm{cm}$，占木块的 $\\frac{${c.H - c.h}}{${c.H}}$。\n\n$\\rho = \\frac{${c.H - c.h}}{${c.H}} \\times ${sh(c.rhoL)} = ${qv(rho, "kg/m^3")}$。`,
      ),
      check: t(
        `$${sh(rho)}\\ \\mathrm{kg/m^3}$ is less than the liquid's $${sh(c.rhoL)}\\ \\mathrm{kg/m^3}$, as it must be for a floating block. ✓`,
        `$${sh(rho)}\\ \\mathrm{kg/m^3}$ 小于液体的 $${sh(c.rhoL)}\\ \\mathrm{kg/m^3}$，漂浮的木块理应如此。✓`,
      ),
    };
  },
);

/** LoadCase is a block of V cm³ and density rho g/cm³ floating in water with a load of m grams put on top. */
interface LoadCase {
  readonly V: number;
  readonly rho: number;
  readonly m: number;
}

const loadCases: readonly LoadCase[] = [
  { V: 1000, rho: 0.6, m: 200 },
  { V: 500, rho: 0.5, m: 100 },
  { V: 800, rho: 0.4, m: 160 },
  { V: 2000, rho: 0.6, m: 600 },
  { V: 400, rho: 0.75, m: 40 },
  { V: 1000, rho: 0.5, m: 250 },
  { V: 600, rho: 0.3, m: 210 },
  { V: 1200, rho: 0.45, m: 336 },
  { V: 250, rho: 0.6, m: 30 },
  { V: 1500, rho: 0.4, m: 330 },
  { V: 300, rho: 0.7, m: 63 },
  { V: 900, rho: 0.5, m: 297 },
];

const fractionLoad = quantityKP(
  "fraction-under-after-adding-a-load-middle",
  t("Fraction under after adding a load", "放上重物后浸入水中的比例"),
  both(
    fractionIdea,
    `Put a load of mass $m'$ on a floating block and it sinks deeper, until the extra water it displaces weighs as much as the load. Still floating, the buoyant force equals the weight of block **and** load:
$$\\rho_{\\text{water}} g V_{\\text{under}} = (\\rho V + m')g, \\qquad \\frac{V_{\\text{under}}}{V} = \\frac{\\rho V + m'}{\\rho_{\\text{water}} V}.$$

> **Watch out.** The fraction under is no longer the density ratio: the load adds weight but no volume under the water.`,
    `在漂浮的木块上放一个质量为 $m'$ 的重物，木块会下沉一些，直到多排开的水的重力等于重物的重力。仍然漂浮时，浮力等于木块**和**重物的总重力：
$$\\rho_{\\text{水}} g V_{\\text{排}} = (\\rho V + m')g, \\qquad \\frac{V_{\\text{排}}}{V} = \\frac{\\rho V + m'}{\\rho_{\\text{水}} V}$$

> **注意。** 这时浸入的比例不再等于密度之比：重物增加了重力，却没有在水中占据体积。`,
  ),
  loadCases,
  (c) => {
    const mb = c.rho * c.V;
    const Vu = mb + c.m;
    const pct = (Vu / c.V) * 100;
    return {
      prompt: t(
        `A block of volume $${c.V}\\ \\mathrm{cm^3}$ and density $${c.rho}\\ \\mathrm{g/cm^3}$ floats in water. A weight of $${c.m}\\ \\mathrm{g}$ is put on top of it, and it still floats with the weight clear of the water. What percentage of the block's volume is now under water?`,
        `体积为 $${c.V}\\ \\mathrm{cm^3}$、密度为 $${c.rho}\\ \\mathrm{g/cm^3}$ 的木块漂浮在水中。在它上面放一个 $${c.m}\\ \\mathrm{g}$ 的砝码，木块仍漂浮，砝码不沾水。这时木块浸入水中的体积占总体积的百分之几？`,
      ),
      answer: pct,
      unit: "%",
      mistakes: [
        miss(c.rho * 100, "That was the fraction before the weight was added.", "那是放砝码之前的比例。"),
        miss(
          (c.m / c.V) * 100,
          "The block's own weight is still held up by the water; add it to the load.",
          "木块自身的重力仍由水托起；要与砝码的质量相加。",
        ),
      ],
      reason: t(
        `Block: $m = \\rho V = ${c.rho} \\times ${c.V} = ${sh(mb)}\\ \\mathrm{g}$. Block and weight: $${sh(mb)} + ${c.m} = ${sh(Vu)}\\ \\mathrm{g}$, so the water displaced is $${sh(Vu)}\\ \\mathrm{cm^3}$.\n\n$\\frac{V_{\\text{under}}}{V} = \\frac{${sh(Vu)}}{${c.V}} = ${qv(pct, "%")}$.`,
        `木块：$m = \\rho V = ${c.rho} \\times ${c.V} = ${sh(mb)}\\ \\mathrm{g}$。木块和砝码共 $${sh(mb)} + ${c.m} = ${sh(Vu)}\\ \\mathrm{g}$，排开水的体积为 $${sh(Vu)}\\ \\mathrm{cm^3}$。\n\n$\\frac{V_{\\text{排}}}{V} = \\frac{${sh(Vu)}}{${c.V}} = ${qv(pct, "%")}$。`,
      ),
      check: t(
        `$${sh(pct)}\\%$ is more than the $${sh(c.rho * 100)}\\%$ before, and below $100\\%$, so the block still floats. ✓`,
        `$${sh(pct)}\\%$ 大于放砝码前的 $${sh(c.rho * 100)}\\%$，又小于 $100\\%$，木块仍能漂浮。✓`,
      ),
    };
  },
);

/** floatingFractionAndDensityMiddle is the topic of the fraction of a floating body under the surface and what it tells of densities. */
export const floatingFractionAndDensityMiddle: TopicDef = {
  id: "floating-fraction-and-density-middle",
  title: t("How Deep a Body Floats", "漂浮物体浸入的深浅与密度"),
  summary: t(
    "Relate how deep a body floats to densities: the fraction under the surface, a density from the part above, and the fraction under after a load is added.",
    "把漂浮的深浅与密度联系起来：浸入液体的比例、由露出部分求密度，以及放上重物后浸入的比例。",
  ),
  strand: "mechanics",
  prerequisites: ["floating-and-sinking-middle"],
  encompasses: [],
  intro: t(
    "Only the tip of an iceberg shows, while a cork rides high in the water. How deep a body floats is set by one ratio, its density over the liquid's. Read the other way, the part above the surface tells you the body's density without a balance.",
    "冰山只露出一角，软木塞却高高浮在水面上。物体漂浮的深浅只由一个比值决定：它的密度与液体密度之比。反过来，看露出液面的部分，不用天平也能知道物体的密度。",
  ),
  knowledgePoints: [fractionUnder, fractionAbove, fractionLoad],
};

// Work and power of vehicles

const vehicleIdea = t(
  `A vehicle driving at a **steady speed** on a level road is in balance: its driving force equals the resistance, $F = f$. The driving force does work
$$W = Fs,$$
and the engine's power is
$$P = \\frac{W}{t} = Fv.$$
Keep to SI units: $s$ in m, $t$ in s, $v$ in m/s, $P$ in W. Remember $1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$, $1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$, $1\\ \\mathrm{min} = 60\\ \\mathrm{s}$ and $1\\ \\mathrm{MJ} = 10^{6}\\ \\mathrm{J}$.`,
  `在水平路面上**匀速**行驶的车辆受力平衡：牵引力等于阻力，$F = f$。牵引力做的功为
$$W = Fs$$
发动机的功率为
$$P = \\frac{W}{t} = Fv$$
要统一使用国际单位：$s$ 用 m，$t$ 用 s，$v$ 用 m/s，$P$ 用 W。注意 $1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$，$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$，$1\\ \\mathrm{min} = 60\\ \\mathrm{s}$，$1\\ \\mathrm{MJ} = 10^{6}\\ \\mathrm{J}$。`,
);

/** TripCase is a vehicle of m kg, with resistance p times its weight, driven s km at a steady speed. */
interface TripCase {
  readonly m: number;
  readonly p: number;
  readonly s: number;
}

const tripCases: readonly TripCase[] = [
  { m: 1500, p: 0.05, s: 10 },
  { m: 1200, p: 0.1, s: 5 },
  { m: 2000, p: 0.04, s: 20 },
  { m: 1000, p: 0.06, s: 12 },
  { m: 8000, p: 0.05, s: 3 },
  { m: 1600, p: 0.08, s: 2.5 },
  { m: 5000, p: 0.02, s: 40 },
  { m: 1800, p: 0.05, s: 6 },
  { m: 900, p: 0.1, s: 15 },
  { m: 2500, p: 0.03, s: 8 },
  { m: 10000, p: 0.04, s: 1.5 },
  { m: 1400, p: 0.05, s: 30 },
];

const vehicleTrip = quantityKP(
  "work-of-the-driving-force-on-a-trip-middle",
  t("Work of the driving force on a trip", "汽车匀速行驶时牵引力做的功"),
  both(
    vehicleIdea,
    `On a trip at steady speed, find the driving force from the resistance, $F = f = p \\, mg$, then the work $W = Fs$ with $s$ in metres.

> **Watch out.** The work is done by the driving force along the road, which balances the **resistance**, not the weight: the weight does no work on a level road.`,
    `求匀速行驶时牵引力做的功，先由阻力求出牵引力 $F = f = p \\, mg$，再用 $W = Fs$，$s$ 以米为单位。

> **注意。** 做功的是沿路面方向的牵引力，它与**阻力**平衡，而不是与重力平衡：在水平路面上重力不做功。`,
  ),
  tripCases,
  (c) => {
    const F = c.p * c.m * G;
    const W = F * c.s * 1000;
    const MJ = W / 1e6;
    return {
      prompt: withG(
        `A vehicle of mass $${sh(c.m)}\\ \\mathrm{kg}$ drives $${c.s}\\ \\mathrm{km}$ at a steady speed along a level road. The resistance on it is $${c.p}$ times its weight. How much work does the driving force do, in megajoules?`,
        `质量为 $${sh(c.m)}\\ \\mathrm{kg}$ 的汽车在水平路面上匀速行驶了 $${c.s}\\ \\mathrm{km}$，所受阻力是车重的 $${c.p}$ 倍。牵引力做了多少兆焦的功？`,
      ),
      answer: MJ,
      unit: "MJ",
      mistakes: [
        miss(
          (c.m * G * c.s * 1000) / 1e6,
          "The driving force balances the resistance, not the weight.",
          "牵引力与阻力平衡，不是与重力平衡。",
        ),
        miss((F * c.s) / 1e6, "Turn the distance into metres first.", "先把路程化成米。"),
      ],
      reason: t(
        `Driving force: $F = f = ${c.p} \\times ${sh(c.m)} \\times 10 = ${qv(F, "N")}$; distance $s = ${c.s}\\ \\mathrm{km} = ${sh(c.s * 1000)}\\ \\mathrm{m}$.\n\n$W = Fs = ${sh(F)} \\times ${sh(c.s * 1000)} = ${sh(W)}\\ \\mathrm{J} = ${qv(MJ, "MJ")}$.`,
        `牵引力：$F = f = ${c.p} \\times ${sh(c.m)} \\times 10 = ${qv(F, "N")}$；路程 $s = ${c.s}\\ \\mathrm{km} = ${sh(c.s * 1000)}\\ \\mathrm{m}$。\n\n$W = Fs = ${sh(F)} \\times ${sh(c.s * 1000)} = ${sh(W)}\\ \\mathrm{J} = ${qv(MJ, "MJ")}$。`,
      ),
      check: t(
        `Each kilometre takes $${sh(F)} \\times 1000 = ${sh(F * 1000)}\\ \\mathrm{J}$, and $${c.s}$ kilometres take $${sh(MJ)}\\ \\mathrm{MJ}$. ✓`,
        `每千米做功 $${sh(F)} \\times 1000 = ${sh(F * 1000)}\\ \\mathrm{J}$，$${c.s}$ 千米共 $${sh(MJ)}\\ \\mathrm{MJ}$。✓`,
      ),
    };
  },
);

/** TopCase is a vehicle of m kg, with resistance p times its weight, whose engine gives at most P kW. */
interface TopCase {
  readonly m: number;
  readonly p: number;
  readonly P: number;
}

const topCases: readonly TopCase[] = [
  { m: 1500, p: 0.1, P: 45 },
  { m: 1200, p: 0.05, P: 24 },
  { m: 2000, p: 0.1, P: 60 },
  { m: 1000, p: 0.08, P: 20 },
  { m: 5000, p: 0.04, P: 50 },
  { m: 1600, p: 0.05, P: 32 },
  { m: 8000, p: 0.05, P: 100 },
  { m: 100, p: 0.04, P: 0.3 },
  { m: 1800, p: 0.1, P: 54 },
  { m: 2500, p: 0.06, P: 45 },
  { m: 80, p: 0.05, P: 0.24 },
  { m: 12000, p: 0.02, P: 72 },
];

const vehicleTop = quantityKP(
  "greatest-steady-speed-at-full-power-middle",
  t("Greatest steady speed at full power", "汽车以最大功率行驶时的最大速度"),
  both(
    vehicleIdea,
    `At its greatest steady speed the engine gives its full power $P$ while the driving force just balances the resistance. From $P = Fv$,
$$v_{\\max} = \\frac{P}{f}.$$

> **Watch out.** Turn kilowatts into watts before dividing, so that the speed comes out in m/s.`,
    `以最大速度匀速行驶时，发动机输出最大功率 $P$，牵引力恰好与阻力平衡。由 $P = Fv$ 得
$$v_{\\max} = \\frac{P}{f}$$

> **注意。** 相除前先把千瓦化成瓦，这样速度的单位才是 m/s。`,
  ),
  topCases,
  (c) => {
    const f = c.p * c.m * G;
    const v = (c.P * 1000) / f;
    return {
      prompt: withG(
        `A vehicle of mass $${sh(c.m)}\\ \\mathrm{kg}$ has a greatest power of $${c.P}\\ \\mathrm{kW}$. On a level road the resistance on it is $${c.p}$ times its weight. What is its greatest steady speed?`,
        `质量为 $${sh(c.m)}\\ \\mathrm{kg}$ 的车辆最大功率为 $${c.P}\\ \\mathrm{kW}$，在水平路面上所受阻力是车重的 $${c.p}$ 倍。它匀速行驶的最大速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(c.P / f, "Turn the power into watts first.", "先把功率化成瓦。"),
        miss(
          (c.P * 1000) / (c.m * G),
          "At a steady speed the driving force balances the resistance, not the weight.",
          "匀速行驶时牵引力与阻力平衡，不是与重力平衡。",
        ),
      ],
      reason: t(
        `At the greatest steady speed, $F = f = ${c.p} \\times ${sh(c.m)} \\times 10 = ${qv(f, "N")}$, and $P = ${c.P}\\ \\mathrm{kW} = ${sh(c.P * 1000)}\\ \\mathrm{W}$.\n\n$v_{\\max} = \\frac{P}{F} = \\frac{${sh(c.P * 1000)}}{${sh(f)}} = ${qv(v, "m/s")}$.`,
        `以最大速度匀速行驶时，$F = f = ${c.p} \\times ${sh(c.m)} \\times 10 = ${qv(f, "N")}$，$P = ${c.P}\\ \\mathrm{kW} = ${sh(c.P * 1000)}\\ \\mathrm{W}$。\n\n$v_{\\max} = \\frac{P}{F} = \\frac{${sh(c.P * 1000)}}{${sh(f)}} = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `$Fv = ${sh(f)} \\times ${sh(v)} = ${sh(c.P * 1000)}\\ \\mathrm{W}$, the full power; that is $${sh(v * 3.6)}\\ \\mathrm{km/h}$. ✓`,
        `$Fv = ${sh(f)} \\times ${sh(v)} = ${sh(c.P * 1000)}\\ \\mathrm{W}$，正是最大功率；相当于 $${sh(v * 3.6)}\\ \\mathrm{km/h}$。✓`,
      ),
    };
  },
);

/** RunCase is an engine working at P kW for t minutes. */
interface RunCase {
  readonly what: Text;
  readonly P: number;
  readonly t: number;
}

const runCases: readonly RunCase[] = [
  { what: t("a car", "一辆汽车"), P: 60, t: 10 },
  { what: t("a lorry", "一辆货车"), P: 150, t: 20 },
  { what: t("a tractor", "一台拖拉机"), P: 25, t: 30 },
  { what: t("a motorbike", "一辆摩托车"), P: 12, t: 15 },
  { what: t("a bus", "一辆公交车"), P: 90, t: 6 },
  { what: t("an electric bicycle", "一辆电动自行车"), P: 0.4, t: 25 },
  { what: t("a car", "一辆汽车"), P: 45, t: 4 },
  { what: t("a lorry", "一辆货车"), P: 200, t: 12 },
  { what: t("a tractor", "一台拖拉机"), P: 36, t: 50 },
  { what: t("a motorbike", "一辆摩托车"), P: 8, t: 45 },
  { what: t("a bus", "一辆公交车"), P: 120, t: 8 },
  { what: t("an electric bicycle", "一辆电动自行车"), P: 0.25, t: 40 },
];

const vehicleRun = quantityKP(
  "work-of-an-engine-at-a-steady-power-middle",
  t("Work of an engine at a steady power", "发动机以恒定功率工作时做的功"),
  both(
    vehicleIdea,
    `An engine working at a steady power $P$ for a time $t$ does work
$$W = Pt.$$

> **Watch out.** With $P$ in kW and $t$ in minutes the product is neither joules nor megajoules: turn kW into W and minutes into seconds first.`,
    `发动机以恒定功率 $P$ 工作时间 $t$，做的功为
$$W = Pt$$

> **注意。** $P$ 以 kW、$t$ 以分钟为单位时，乘积既不是焦也不是兆焦：要先把 kW 化成 W，把分钟化成秒。`,
  ),
  runCases,
  (c) => {
    const W = c.P * 1000 * c.t * 60;
    const MJ = W / 1e6;
    return {
      prompt: t(
        `The engine of ${c.what.en} works at a steady $${c.P}\\ \\mathrm{kW}$ for $${c.t}\\ \\mathrm{min}$. How much work does it do, in megajoules?`,
        `${c.what["zh-CN"]}的发动机以 $${c.P}\\ \\mathrm{kW}$ 的恒定功率工作了 $${c.t}\\ \\mathrm{min}$。它做了多少兆焦的功？`,
      ),
      answer: MJ,
      unit: "MJ",
      mistakes: [
        miss((c.P * 1000 * c.t) / 1e6, "Turn the minutes into seconds: multiply by $60$.", "把分钟化成秒：乘以 $60$。"),
        miss((c.P * c.t * 60) / 1e6, "Turn the kilowatts into watts: multiply by $1000$.", "把千瓦化成瓦：乘以 $1000$。"),
      ],
      reason: t(
        `$P = ${c.P}\\ \\mathrm{kW} = ${sh(c.P * 1000)}\\ \\mathrm{W}$, $t = ${c.t}\\ \\mathrm{min} = ${sh(c.t * 60)}\\ \\mathrm{s}$.\n\n$W = Pt = ${sh(c.P * 1000)} \\times ${sh(c.t * 60)} = ${sh(W)}\\ \\mathrm{J} = ${qv(MJ, "MJ")}$.`,
        `$P = ${c.P}\\ \\mathrm{kW} = ${sh(c.P * 1000)}\\ \\mathrm{W}$，$t = ${c.t}\\ \\mathrm{min} = ${sh(c.t * 60)}\\ \\mathrm{s}$。\n\n$W = Pt = ${sh(c.P * 1000)} \\times ${sh(c.t * 60)} = ${sh(W)}\\ \\mathrm{J} = ${qv(MJ, "MJ")}$。`,
      ),
      check: t(
        `Each minute the engine does $${sh(c.P * 1000)} \\times 60 = ${sh(c.P * 60000)}\\ \\mathrm{J}$, and $${c.t}$ minutes give $${sh(MJ)}\\ \\mathrm{MJ}$. ✓`,
        `发动机每分钟做功 $${sh(c.P * 1000)} \\times 60 = ${sh(c.P * 60000)}\\ \\mathrm{J}$，$${c.t}$ 分钟共 $${sh(MJ)}\\ \\mathrm{MJ}$。✓`,
      ),
    };
  },
);

/** workAndPowerOfVehiclesMiddle is the topic of the work and power of vehicles moving at a steady speed. */
export const workAndPowerOfVehiclesMiddle: TopicDef = {
  id: "work-and-power-of-vehicles-middle",
  title: t("Work and Power of Vehicles", "车辆的功和功率"),
  summary: t(
    "Apply work and power to vehicles: the work of the driving force on a trip, the greatest steady speed at full power, and the work of an engine at a steady power.",
    "把功和功率用于车辆：一段路程中牵引力做的功、以最大功率行驶时的最大速度，以及发动机以恒定功率工作时做的功。",
  ),
  strand: "mechanics",
  prerequisites: ["power-middle"],
  encompasses: [],
  intro: t(
    "A car's engine works hardest not to carry its weight but to beat the resistance of the road and the air. At a steady speed the driving force equals that resistance, and from there $W = Fs$ and $P = Fv$ give the work on a trip and the top speed the engine allows.",
    "汽车发动机最费力的不是承受车重，而是克服路面和空气的阻力。匀速行驶时牵引力等于阻力，由此用 $W = Fs$ 和 $P = Fv$ 就能求出一段路程中做的功，以及发动机所允许的最大速度。",
  ),
  knowledgePoints: [vehicleTrip, vehicleTop, vehicleRun],
};

// Calculations with levers

const leverIdea = t(
  `A lever in balance obeys the **law of the lever**:
$$F_1 l_1 = F_2 l_2,$$
where each arm is the distance from the pivot to the line of the force. The weight of a uniform rod acts at its **middle**; that of a non-uniform one acts at its centre of gravity.`,
  `杠杆平衡时满足**杠杆平衡条件**：
$$F_1 l_1 = F_2 l_2$$
力臂是支点到力的作用线的距离。均匀杆的重力作用在它的**中点**；不均匀物体的重力作用在它的重心上。`,
);

/** LogCase is a log of m kg and length L m, its centre of gravity d m from the thick end, lifted at the thin or thick end. */
interface LogCase {
  readonly m: number;
  readonly L: number;
  readonly d: number;
  readonly thin: boolean;
}

const logCases: readonly LogCase[] = [
  { m: 60, L: 3, d: 1, thin: true },
  { m: 60, L: 3, d: 1, thin: false },
  { m: 80, L: 4, d: 1.5, thin: true },
  { m: 50, L: 2.5, d: 1, thin: false },
  { m: 120, L: 5, d: 2, thin: true },
  { m: 90, L: 3, d: 1.2, thin: false },
  { m: 40, L: 2, d: 0.8, thin: true },
  { m: 100, L: 4, d: 1.6, thin: false },
  { m: 75, L: 3, d: 1.4, thin: true },
  { m: 150, L: 6, d: 2.5, thin: false },
  { m: 72, L: 2.4, d: 0.9, thin: true },
  { m: 110, L: 5.5, d: 2.2, thin: false },
];

const leverLog = quantityKP(
  "force-to-lift-one-end-of-a-log-middle",
  t("Force to lift one end of a log", "抬起木头一端所需的力"),
  both(
    leverIdea,
    `Lift one end of a log lying on the ground, pulling straight up: the log turns about the **other end**, which stays on the ground. Its weight acts at its centre of gravity, a distance $d$ from the thick end. Lifting the thin end, with the pivot at the thick end,
$$F \\cdot L = G \\cdot d, \\qquad F = \\frac{Gd}{L};$$
lifting the thick end, with the pivot at the thin end, the weight's arm is $L - d$.

> **Watch out.** A log is thicker at one end, so its centre of gravity is nearer that end: lifting the thick end takes **more** force than lifting the thin one.`,
    `竖直向上抬起平放在地上的木头的一端，木头绕**另一端**转动，那一端仍着地。重力作用在重心上，重心离粗端 $d$。抬细端时支点在粗端：
$$F \\cdot L = G \\cdot d, \\qquad F = \\frac{Gd}{L}$$
抬粗端时支点在细端，重力的力臂为 $L - d$。

> **注意。** 木头一端粗，重心离粗端较近：抬起粗端比抬起细端**更**费力。`,
  ),
  logCases,
  (c) => {
    const W = c.m * G;
    const arm = c.thin ? c.d : c.L - c.d;
    const F = (W * arm) / c.L;
    const other = c.thin ? c.L - c.d : c.d;
    const end = c.thin ? t("thin", "细") : t("thick", "粗");
    return {
      prompt: withG(
        `A log of mass $${c.m}\\ \\mathrm{kg}$ and length $${c.L}\\ \\mathrm{m}$ lies on level ground. Its centre of gravity is $${c.d}\\ \\mathrm{m}$ from the thick end. What least force, straight up, just lifts the ${end.en} end off the ground?`,
        `一根质量为 $${c.m}\\ \\mathrm{kg}$、长 $${c.L}\\ \\mathrm{m}$ 的木头平放在水平地面上，它的重心离粗端 $${c.d}\\ \\mathrm{m}$。竖直向上至少要用多大的力才能刚好抬起它的${end["zh-CN"]}端？`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          W / 2,
          "The log is not uniform: its weight acts at its centre of gravity, not its middle.",
          "木头不均匀：重力作用在重心上，不在中点。",
        ),
        miss(
          (W * other) / c.L,
          "The pivot is the end left on the ground; measure the weight's arm from there.",
          "支点是着地的那一端；重力的力臂要从那里量起。",
        ),
        miss(W, "The ground holds up part of the weight; you lift only one end.", "地面承担了一部分重力；你只抬起一端。"),
      ],
      reason: t(
        `The log turns about the end on the ground. The lifting force has arm $L = ${c.L}\\ \\mathrm{m}$; the weight, $G = ${c.m} \\times 10 = ${sh(W)}\\ \\mathrm{N}$, has arm $${sh(arm)}\\ \\mathrm{m}$.\n\n$F = \\frac{G \\times ${sh(arm)}}{${c.L}} = \\frac{${sh(W)} \\times ${sh(arm)}}{${c.L}} = ${qv(F, "N")}$.`,
        `木头绕着地的一端转动。抬力的力臂为 $L = ${c.L}\\ \\mathrm{m}$；重力 $G = ${c.m} \\times 10 = ${sh(W)}\\ \\mathrm{N}$，力臂为 $${sh(arm)}\\ \\mathrm{m}$。\n\n$F = \\frac{G \\times ${sh(arm)}}{${c.L}} = \\frac{${sh(W)} \\times ${sh(arm)}}{${c.L}} = ${qv(F, "N")}$。`,
      ),
      check: t(
        `Lifting the other end would take $${sh((W * other) / c.L)}\\ \\mathrm{N}$, and the two together make $${sh(W)}\\ \\mathrm{N}$, the whole weight. ✓`,
        `抬起另一端需要 $${sh((W * other) / c.L)}\\ \\mathrm{N}$，两者之和为 $${sh(W)}\\ \\mathrm{N}$，正是木头的重力。✓`,
      ),
    };
  },
);

/** PoleCase is a carrying pole of L m with a front load of G1 newtons and a back load of G2 newtons. */
interface PoleCase {
  readonly L: number;
  readonly G1: number;
  readonly G2: number;
}

const poleCases: readonly PoleCase[] = [
  { L: 1.5, G1: 200, G2: 300 },
  { L: 1.8, G1: 400, G2: 200 },
  { L: 1.2, G1: 150, G2: 250 },
  { L: 2, G1: 300, G2: 500 },
  { L: 1.6, G1: 360, G2: 240 },
  { L: 1.4, G1: 250, G2: 450 },
  { L: 1.5, G1: 320, G2: 180 },
  { L: 1.8, G1: 100, G2: 350 },
  { L: 2, G1: 420, G2: 280 },
  { L: 1.2, G1: 270, G2: 130 },
  { L: 1.6, G1: 175, G2: 225 },
  { L: 1.5, G1: 140, G2: 160 },
];

/** poleFigure draws a carrying pole with a basket hanging from each end. */
const poleFigure = fig(
  svg(
    320,
    130,
    [
      `<path d="M20 30 H300" stroke-width="3"/>`,
      `<path d="M30 30 L20 80 M30 30 L40 80 M290 30 L280 80 M290 30 L300 80" stroke-width="1"/>`,
      `<path class="accent" d="M12 80 H48 L42 112 H18 Z" fill="currentColor" fill-opacity="0.2"/>`,
      `<path class="accent" d="M272 80 H308 L302 112 H278 Z" fill="currentColor" fill-opacity="0.2"/>`,
      label(30, 126, "G₁"),
      label(290, 126, "G₂"),
      label(30, 22, "A"),
      label(290, 22, "B"),
    ].join(""),
  ),
  "A carrying pole AB with basket G₁ hanging from the front end A and basket G₂ from the back end B.",
  "扁担 AB，前端 A 挂重为 G₁ 的筐，后端 B 挂重为 G₂ 的筐。",
);

const leverPole = quantityKP(
  "where-to-put-the-shoulder-under-a-carrying-pole-middle",
  t("Where to put the shoulder under a carrying pole", "扁担上肩膀的位置"),
  both(
    leverIdea,
    `A carrying pole balances on the shoulder, which is the pivot. With loads $G_1$ and $G_2$ at the ends of a pole of length $L$ (pole's own weight ignored), the shoulder a distance $x$ from the front end needs
$$G_1 x = G_2 (L - x), \\qquad x = \\frac{G_2}{G_1 + G_2} L.$$

> **Watch out.** The shoulder goes **nearer the heavier** load: the heavier load needs the shorter arm.`,
    `扁担以肩膀为支点保持平衡。长 $L$ 的扁担两端挂 $G_1$ 和 $G_2$（不计扁担重），肩膀离前端 $x$ 时
$$G_1 x = G_2 (L - x), \\qquad x = \\frac{G_2}{G_1 + G_2} L$$

> **注意。** 肩膀要**靠近较重**的一端：较重的物体需要较短的力臂。`,
  ),
  poleCases,
  (c) => {
    const x = (c.G2 / (c.G1 + c.G2)) * c.L;
    return {
      prompt: t(
        `As in the figure, a carrying pole AB is $${c.L}\\ \\mathrm{m}$ long. A basket of $${c.G1}\\ \\mathrm{N}$ hangs from the front end A and one of $${c.G2}\\ \\mathrm{N}$ from the back end B. How far from A must the shoulder be for the pole to stay level? Ignore the pole's weight.`,
        `如图，扁担 AB 长 $${c.L}\\ \\mathrm{m}$，前端 A 挂 $${c.G1}\\ \\mathrm{N}$ 的筐，后端 B 挂 $${c.G2}\\ \\mathrm{N}$ 的筐。肩膀离 A 端多远，扁担才能保持水平？不计扁担的重力。`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        miss(c.L - x, "That is the distance from B; the shoulder is nearer the heavier load.", "那是离 B 端的距离；肩膀要靠近较重的一端。"),
        miss(c.L / 2, "The loads differ, so the middle is not the balance point.", "两端的重力不同，中点不是平衡点。"),
      ],
      figure: poleFigure,
      reason: t(
        `Pivot at the shoulder, a distance $x$ from A: $G_1 x = G_2 (L - x)$, so $x = \\frac{G_2}{G_1 + G_2} L$.\n\n$x = \\frac{${c.G2}}{${c.G1} + ${c.G2}} \\times ${c.L} = ${qv(x, "m")}$.`,
        `以肩膀为支点，离 A 端 $x$：$G_1 x = G_2 (L - x)$，所以 $x = \\frac{G_2}{G_1 + G_2} L$。\n\n$x = \\frac{${c.G2}}{${c.G1} + ${c.G2}} \\times ${c.L} = ${qv(x, "m")}$。`,
      ),
      check: t(
        `$${c.G1} \\times ${sh(x)} = ${sh(c.G1 * x)}$ and $${c.G2} \\times ${sh(c.L - x)} = ${sh(c.G2 * (c.L - x))}$, equal moments. ✓`,
        `$${c.G1} \\times ${sh(x)} = ${sh(c.G1 * x)}$，$${c.G2} \\times ${sh(c.L - x)} = ${sh(c.G2 * (c.L - x))}$，两边相等。✓`,
      ),
    };
  },
);

/** RodCase is a uniform rod of length L cm on a pivot a cm from its left end, balanced by a weight of W newtons hung from that end. */
interface RodCase {
  readonly L: number;
  readonly a: number;
  readonly W: number;
}

const rodCases: readonly RodCase[] = [
  { L: 100, a: 20, W: 6 },
  { L: 80, a: 20, W: 4 },
  { L: 120, a: 40, W: 3 },
  { L: 100, a: 25, W: 8 },
  { L: 60, a: 10, W: 5 },
  { L: 150, a: 50, W: 2 },
  { L: 90, a: 30, W: 4.5 },
  { L: 100, a: 40, W: 2.5 },
  { L: 120, a: 20, W: 10 },
  { L: 80, a: 30, W: 1.5 },
  { L: 200, a: 50, W: 12 },
  { L: 60, a: 15, W: 7 },
];

/** rodFigure draws a uniform rod on a pivot with a weight hung from its left end, to scale. */
const rodFigure = (c: RodCase) => {
  const s = 280 / c.L;
  const x0 = 20;
  const xp = x0 + c.a * s;
  const y = 50;
  const body = [
    `<rect class="accent" x="${x0}" y="${y - 4}" width="${r2(c.L * s)}" height="8"/>`,
    `<path d="M${r2(xp)} ${y + 4} L${r2(xp - 10)} ${y + 24} H${r2(xp + 10)} Z"/>`,
    ground(r2(xp - 30), r2(xp + 30), y + 24),
    `<path d="M${x0 + 2} ${y + 4} V${y + 40}"/>`,
    `<rect x="${x0 - 10}" y="${y + 40}" width="24" height="22" fill="currentColor" fill-opacity="0.2"/>`,
    label(x0 + 2, y + 78, "W"),
    label(r2(xp), y - 12, "O"),
  ].join("");
  return fig(
    svg(320, 140, body),
    `A uniform rod ${c.L} cm long rests level on a pivot O, ${c.a} cm from its left end. A weight W hangs from the left end.`,
    `长 ${c.L} cm 的均匀杆水平放在支点 O 上，O 离杆左端 ${c.a} cm，左端挂着重物 W。`,
  );
};

const leverRod = quantityKP(
  "weight-of-a-uniform-rod-from-its-balance-middle",
  t("Weight of a uniform rod from its balance", "由平衡求均匀杆的重力"),
  both(
    leverIdea,
    `A uniform rod resting on a pivot that is **not** at its middle can still balance if a weight hangs from the short side. The rod's own weight acts at its middle, a distance $\\frac{L}{2} - a$ beyond the pivot, so
$$W a = G_{\\text{rod}} \\left(\\frac{L}{2} - a\\right).$$

> **Watch out.** The rod's weight acts at its **middle**, not at its far end: its arm is $\\frac{L}{2} - a$, not $L - a$.`,
    `均匀杆放在**不在**中点的支点上，若在短的一侧挂重物，也能保持平衡。杆自身的重力作用在中点，在支点另一侧，力臂为 $\\frac{L}{2} - a$，所以
$$W a = G_{\\text{杆}} \\left(\\frac{L}{2} - a\\right)$$

> **注意。** 杆的重力作用在**中点**，不在另一端：力臂是 $\\frac{L}{2} - a$，不是 $L - a$。`,
  ),
  rodCases,
  (c) => {
    const arm = c.L / 2 - c.a;
    const Gr = (c.W * c.a) / arm;
    return {
      prompt: t(
        `As in the figure, a uniform rod $${c.L}\\ \\mathrm{cm}$ long rests on a pivot $${c.a}\\ \\mathrm{cm}$ from its left end. A weight of $${c.W}\\ \\mathrm{N}$ hung from the left end keeps it level. What does the rod weigh?`,
        `如图，长 $${c.L}\\ \\mathrm{cm}$ 的均匀杆放在离左端 $${c.a}\\ \\mathrm{cm}$ 的支点上，在左端挂 $${c.W}\\ \\mathrm{N}$ 的重物时杆恰好水平平衡。杆重多少？`,
      ),
      answer: Gr,
      unit: "N",
      mistakes: [
        miss((c.W * c.a) / (c.L - c.a), "The rod's weight acts at its middle, not its far end.", "杆的重力作用在中点，不在另一端。"),
        miss(c.W, "The arms differ, so the weights differ.", "两边力臂不同，所以两个力不相等。"),
      ],
      figure: rodFigure(c),
      reason: t(
        `The rod's weight acts at its middle, $\\frac{${c.L}}{2} = ${c.L / 2}\\ \\mathrm{cm}$ from the left end, so its arm is $${c.L / 2} - ${c.a} = ${sh(arm)}\\ \\mathrm{cm}$; the weight W has arm $${c.a}\\ \\mathrm{cm}$.\n\n$G_{\\text{rod}} = \\frac{W a}{\\frac{L}{2} - a} = \\frac{${c.W} \\times ${c.a}}{${sh(arm)}} = ${qv(Gr, "N")}$.`,
        `杆的重力作用在中点，离左端 $\\frac{${c.L}}{2} = ${c.L / 2}\\ \\mathrm{cm}$，力臂为 $${c.L / 2} - ${c.a} = ${sh(arm)}\\ \\mathrm{cm}$；重物 W 的力臂为 $${c.a}\\ \\mathrm{cm}$。\n\n$G_{\\text{杆}} = \\frac{W a}{\\frac{L}{2} - a} = \\frac{${c.W} \\times ${c.a}}{${sh(arm)}} = ${qv(Gr, "N")}$。`,
      ),
      check: t(
        `Moments: $${c.W} \\times ${c.a} = ${sh(c.W * c.a)}$ and $${sh(Gr)} \\times ${sh(arm)} = ${sh(Gr * arm)}$, equal. ✓`,
        `力矩：$${c.W} \\times ${c.a} = ${sh(c.W * c.a)}$，$${sh(Gr)} \\times ${sh(arm)} = ${sh(Gr * arm)}$，相等。✓`,
      ),
    };
  },
);

/** leverCalculationsMiddle is the topic of applying the law of the lever to logs, carrying poles and rods with weight. */
export const leverCalculationsMiddle: TopicDef = {
  id: "lever-calculations-middle",
  title: t("Calculations with Levers", "杠杆的计算"),
  summary: t(
    "Apply the law of the lever where the pivot or the weight must be found: lifting one end of a log, balancing a carrying pole, and the weight of a uniform rod.",
    "在需要找出支点或重力作用点的情形中运用杠杆平衡条件：抬起木头的一端、挑扁担，以及求均匀杆的重力。",
  ),
  strand: "mechanics",
  prerequisites: ["levers-middle"],
  encompasses: [],
  intro: t(
    "Not every lever comes with a marked pivot. When you lift one end of a log, the other end on the ground is the pivot; on a carrying pole, your shoulder is; and a rod's own weight pulls at its middle. Finding the pivot and the arms is most of the work; then $F_1 l_1 = F_2 l_2$ does the rest.",
    "并不是每根杠杆都标好了支点。抬起木头一端时，着地的另一端是支点；挑扁担时，肩膀是支点；杆自身的重力作用在它的中点。找准支点和力臂就完成了大半，剩下的交给 $F_1 l_1 = F_2 l_2$。",
  ),
  knowledgePoints: [leverLog, leverPole, leverRod],
};

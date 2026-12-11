import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { decimal, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string): Q => {
  const [m = "", e] = String(x).split("e");
  return e === undefined ? Q.parse(m) : Q.parse(m).mul(Q.of(10).pow(Number(e)));
};
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const seg = (x1: number, y1: number, x2: number, y2: number, extra = "") =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}"${extra}/>`;
/** arrowTo draws an arrow from (x1, y1) with its head at (x2, y2). */
const arrowTo = (x1: number, y1: number, x2: number, y2: number, cls = "accent") => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const [dx, dy] = [(x2 - x1) / len, (y2 - y1) / len];
  const [bx, by] = [x2 - dx * 9, y2 - dy * 9];
  return `<g class="${cls}" stroke-width="2">${seg(x1, y1, bx, by)}<polygon points="${r2(x2)},${r2(y2)} ${r2(bx - dy * 4)},${r2(by + dx * 4)} ${r2(bx + dy * 4)},${r2(by - dx * 4)}" fill="currentColor" stroke="none"/></g>`;
};

/** bankKP makes a knowledge point that asks the situations of a bank. */
const bankKP = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

/** sortKP makes a knowledge point that sorts cases into categories. */
const sortKP = <K extends string>(
  id: string,
  title: Text,
  explanation: Text,
  categories: Record<K, Category>,
  cases: readonly Case<K>[],
  check: Text,
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => classify(rng, categories, cases, check),
});
/** sci writes m × 10^e as LaTeX, or 10^e when m is 1. */
const sci = (m: number, e: number) => (m === 1 ? `10^{${e}}` : `${m} \\times 10^{${e}}`);

// Sound intensity level in decibels

const I0 = n("1e-12");
const log10Q = (q: Q) => Math.log10(q.toNumber());

const levelCases: readonly { readonly m: number; readonly e: number; readonly ask: "beta" | "I" }[] = [
  { m: 1, e: -5, ask: "beta" },
  { m: 2, e: -6, ask: "beta" },
  { m: 1, e: -3, ask: "I" },
  { m: 3.2, e: -4, ask: "beta" },
  { m: 1, e: -8, ask: "I" },
  { m: 5, e: -7, ask: "beta" },
  { m: 1, e: -2, ask: "I" },
  { m: 4, e: -9, ask: "beta" },
  { m: 1, e: -6, ask: "I" },
  { m: 2.5, e: -3, ask: "beta" },
  { m: 1, e: 0, ask: "I" },
  { m: 6.3, e: -5, ask: "beta" },
];

const levelKP: KnowledgePointDef = {
  id: "sound-level-from-intensity",
  title: t("Sound level from intensity", "由声强求声强级"),
  explanation: t(
    `The ear responds to intensities from about $10^{-12}$ to $1\\ \\mathrm{W/m^2}$, so loudness is measured on a logarithmic scale, the **sound intensity level**
$$\\beta = 10\\log_{10}\\frac{I}{I_0}\\ \\text{dB},\\qquad I_0 = 10^{-12}\\ \\mathrm{W/m^2}.$$
Each factor of 10 in intensity adds $10\\ \\mathrm{dB}$. Back from a level: $I = I_0 \\times 10^{\\beta/10}$. A sound of $10^{-5}\\ \\mathrm{W/m^2}$ is $10\\log_{10}10^{7} = 70\\ \\mathrm{dB}$.

> **Watch out.** Divide by $I_0$ before taking the logarithm: $10\\log_{10}I$ alone gives a negative number for every sound you can hear.`,
    `人耳能感受的声强约从 $10^{-12}$ 到 $1\\ \\mathrm{W/m^2}$，所以响度用对数标度来量度，即**声强级**
$$\\beta = 10\\lg\\frac{I}{I_0}\\ \\text{dB},\\qquad I_0 = 10^{-12}\\ \\mathrm{W/m^2}$$
声强每增大到 10 倍，声强级增加 $10\\ \\mathrm{dB}$。由声强级求声强：$I = I_0 \\times 10^{\\beta/10}$。$10^{-5}\\ \\mathrm{W/m^2}$ 的声音为 $10\\lg 10^{7} = 70\\ \\mathrm{dB}$。

> **注意。** 取对数前要先除以 $I_0$：只算 $10\\lg I$，听得见的声音都会得到负数。`,
  ),
  generate(rng) {
    const c = rng.cycle(levelCases);
    const I = n(c.m).mul(n(`1e${c.e}`));
    const beta = 10 * (log10Q(I) + 12);
    if (c.ask === "beta") {
      const ans = decimal(beta);
      return quantityProblem({
        prompt: t(
          `A sound has intensity $${sci(c.m, c.e)}\\ \\mathrm{W/m^2}$. Taking $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$, what is its sound intensity level, in decibels?`,
          `某声音的声强为 $${sci(c.m, c.e)}\\ \\mathrm{W/m^2}$。取 $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$，它的声强级是多少分贝？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          { value: decimal(10 * log10Q(I)), why: t("Divide by $I_0$ before taking the logarithm.", "取对数前要先除以 $I_0$。") },
          {
            value: decimal(20 * (log10Q(I) + 12)),
            why: t("Intensity levels use $10\\log$; $20\\log$ is for amplitudes.", "声强级用 $10\\lg$；$20\\lg$ 用于振幅。"),
          },
          { value: decimal(log10Q(I) + 12), why: t("Multiply the logarithm by 10 to get decibels.", "对数要乘以 10 才是分贝。") },
        ],
        solution: withCheck(
          t(
            `$\\beta = 10\\log_{10}\\dfrac{${sci(c.m, c.e)}}{10^{-12}} = 10 \\times ${show(decimal(log10Q(I) + 12))} = ${show(ans)}\\ \\mathrm{dB}$.`,
            `$\\beta = 10\\lg\\dfrac{${sci(c.m, c.e)}}{10^{-12}} = 10 \\times ${show(decimal(log10Q(I) + 12))} = ${show(ans)}\\ \\mathrm{dB}$。`,
          ),
          t(
            `$10^{-12} \\times 10^{${show(decimal(beta / 10))}} \\approx ${show(I, 2)}\\ \\mathrm{W/m^2}$, the given intensity. ✓`,
            `$10^{-12} \\times 10^{${show(decimal(beta / 10))}} \\approx ${show(I, 2)}\\ \\mathrm{W/m^2}$，等于所给声强。✓`,
          ),
        ),
      });
    }
    const b = Math.round(beta);
    return quantityProblem({
      prompt: t(
        `A sound has an intensity level of $${b}\\ \\mathrm{dB}$. Taking $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$, what is its intensity?`,
        `某声音的声强级为 $${b}\\ \\mathrm{dB}$。取 $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$，它的声强是多少？`,
      ),
      answer: I,
      unit: "W/m^2",
      mistakes: [
        {
          value: I0.mul(n(b)),
          why: t("The level is a logarithm: raise 10 to the power $\\beta/10$.", "声强级是对数：要求 $10^{\\beta/10}$。"),
        },
        { value: I.mul(I).div(I0), why: t("Use $\\beta/10$ as the power, not $\\beta/5$.", "指数是 $\\beta/10$，不是 $\\beta/5$。") },
        {
          value: n(`1e${b / 10}`),
          why: t("Multiply by $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$.", "要乘以 $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$。"),
        },
      ],
      solution: withCheck(
        t(
          `$I = I_0 \\times 10^{\\beta/10} = 10^{-12} \\times 10^{${b / 10}} = ${qty(I, "W/m^2")}$.`,
          `$I = I_0 \\times 10^{\\beta/10} = 10^{-12} \\times 10^{${b / 10}} = ${qty(I, "W/m^2")}$。`,
        ),
        t(`$10\\log_{10}(${show(I)}/10^{-12}) = ${b}\\ \\mathrm{dB}$. ✓`, `$10\\lg(${show(I)}/10^{-12}) = ${b}\\ \\mathrm{dB}$。✓`),
      ),
    });
  },
};

const changeCases: readonly { readonly ask: "sources" | "ratio" | "factor"; readonly a: number; readonly b: number }[] = [
  { ask: "sources", a: 60, b: 2 },
  { ask: "ratio", a: 20, b: 0 },
  { ask: "factor", a: 50, b: 100 },
  { ask: "sources", a: 70, b: 10 },
  { ask: "ratio", a: 30, b: 0 },
  { ask: "factor", a: 80, b: 4 },
  { ask: "sources", a: 85, b: 5 },
  { ask: "ratio", a: 3, b: 0 },
  { ask: "factor", a: 65, b: 1000 },
  { ask: "sources", a: 55, b: 100 },
  { ask: "ratio", a: 15, b: 0 },
  { ask: "factor", a: 90, b: 8 },
];

const changeKP: KnowledgePointDef = {
  id: "adding-sources-and-changing-levels",
  title: t("Adding sources and changing levels", "声源叠加与声强级的变化"),
  explanation: t(
    `Intensities add; decibels do not. Changing the intensity by a factor $k$ changes the level by
$$\\Delta\\beta = 10\\log_{10}k\\ \\text{dB}.$$
Doubling the intensity, as with two identical machines instead of one, adds $10\\log_{10}2 \\approx 3\\ \\mathrm{dB}$; ten machines add $10\\ \\mathrm{dB}$. Conversely a rise of $\\Delta\\beta$ means the intensity was multiplied by $10^{\\Delta\\beta/10}$.

> **Watch out.** Two $60\\ \\mathrm{dB}$ machines together make about $63\\ \\mathrm{dB}$, not $120\\ \\mathrm{dB}$.`,
    `声强可以相加，分贝数不能相加。声强变为原来的 $k$ 倍，声强级改变
$$\\Delta\\beta = 10\\lg k\\ \\text{dB}$$
声强加倍（例如两台相同的机器代替一台）增加 $10\\lg 2 \\approx 3\\ \\mathrm{dB}$；十台增加 $10\\ \\mathrm{dB}$。反过来，声强级升高 $\\Delta\\beta$，声强变为原来的 $10^{\\Delta\\beta/10}$ 倍。

> **注意。** 两台 $60\\ \\mathrm{dB}$ 的机器同时工作约为 $63\\ \\mathrm{dB}$，不是 $120\\ \\mathrm{dB}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(changeCases);
    if (c.ask === "sources") {
      const ans = decimal(c.a + 10 * Math.log10(c.b));
      return quantityProblem({
        prompt: t(
          `One machine alone gives a sound level of $${c.a}\\ \\mathrm{dB}$ at a point. What is the level there when ${c.b} identical machines run together, in decibels?`,
          `一台机器单独工作时，某处的声强级为 $${c.a}\\ \\mathrm{dB}$。${c.b} 台相同的机器同时工作时，该处的声强级是多少分贝？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          { value: n(c.a * c.b), why: t("Intensities add, not decibels.", "相加的是声强，不是分贝数。") },
          { value: n(c.a + c.b), why: t("Add $10\\log_{10}$ of the number of machines.", "要加上机器台数的 $10\\lg$。") },
          { value: decimal(c.a + 20 * Math.log10(c.b)), why: t("Intensity levels use $10\\log$.", "声强级用 $10\\lg$。") },
        ],
        solution: withCheck(
          t(
            `The intensity is ${c.b} times larger, so $\\beta = ${c.a} + 10\\log_{10}${c.b} = ${show(ans)}\\ \\mathrm{dB}$.`,
            `声强变为 ${c.b} 倍，$\\beta = ${c.a} + 10\\lg ${c.b} = ${show(ans)}\\ \\mathrm{dB}$。`,
          ),
          t(
            `$10^{(${show(ans)} - ${c.a})/10} \\approx ${c.b}$, the number of machines. ✓`,
            `$10^{(${show(ans)} - ${c.a})/10} \\approx ${c.b}$，等于机器台数。✓`,
          ),
        ),
      });
    }
    if (c.ask === "ratio") {
      const ans = decimal(10 ** (c.a / 10));
      return quantityProblem({
        prompt: t(
          `A sound level rises by $${c.a}\\ \\mathrm{dB}$. By what factor has the intensity increased?`,
          `声强级升高了 $${c.a}\\ \\mathrm{dB}$。声强变为原来的多少倍？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          {
            value: n(c.a / 10),
            why: t("The level is logarithmic: the factor is $10^{\\Delta\\beta/10}$.", "声强级是对数：倍数为 $10^{\\Delta\\beta/10}$。"),
          },
          {
            value: decimal(10 ** (c.a / 20)),
            why: t("That is the factor for amplitude; intensity uses $\\Delta\\beta/10$.", "那是振幅的倍数；声强用 $\\Delta\\beta/10$。"),
          },
          { value: n(c.a), why: t("Decibels are not a multiple of the intensity.", "分贝数不是声强的倍数。") },
        ],
        solution: withCheck(
          t(
            `$\\dfrac{I_2}{I_1} = 10^{\\Delta\\beta/10} = 10^{${show(n(c.a / 10))}} ${c.a % 10 === 0 ? "=" : "\\approx"} ${show(ans)}$.`,
            `$\\dfrac{I_2}{I_1} = 10^{\\Delta\\beta/10} = 10^{${show(n(c.a / 10))}} ${c.a % 10 === 0 ? "=" : "\\approx"} ${show(ans)}$。`,
          ),
          t(`$10\\log_{10}${show(ans)} \\approx ${c.a}\\ \\mathrm{dB}$. ✓`, `$10\\lg ${show(ans)} \\approx ${c.a}\\ \\mathrm{dB}$。✓`),
        ),
      });
    }
    const ans = decimal(c.a + 10 * Math.log10(c.b));
    return quantityProblem({
      prompt: t(
        `A sound of level $${c.a}\\ \\mathrm{dB}$ becomes ${c.b} times as intense. What is its new level, in decibels?`,
        `声强级为 $${c.a}\\ \\mathrm{dB}$ 的声音，声强变为原来的 ${c.b} 倍。新的声强级是多少分贝？`,
      ),
      answer: ans,
      unit: "",
      mistakes: [
        {
          value: n(c.a * c.b),
          why: t("Multiplying the intensity adds to the level; it does not multiply it.", "声强成倍增大，声强级是增加，不是成倍增大。"),
        },
        { value: decimal(c.a + 20 * Math.log10(c.b)), why: t("Intensity levels use $10\\log$.", "声强级用 $10\\lg$。") },
        { value: n(c.a + c.b), why: t("Add $10\\log_{10}$ of the factor, not the factor.", "要加上倍数的 $10\\lg$，不是倍数本身。") },
      ],
      solution: withCheck(
        t(
          `$\\beta = ${c.a} + 10\\log_{10}${c.b} = ${show(ans)}\\ \\mathrm{dB}$.`,
          `$\\beta = ${c.a} + 10\\lg ${c.b} = ${show(ans)}\\ \\mathrm{dB}$。`,
        ),
        t(
          `The rise $${show(ans.sub(n(c.a)))}\\ \\mathrm{dB}$ corresponds to a factor $10^{${show(ans.sub(n(c.a)).div(n(10)))}} \\approx ${c.b}$. ✓`,
          `升高的 $${show(ans.sub(n(c.a)))}\\ \\mathrm{dB}$ 对应倍数 $10^{${show(ans.sub(n(c.a)).div(n(10)))}} \\approx ${c.b}$。✓`,
        ),
      ),
    });
  },
};

const distanceCases: readonly { readonly P: string; readonly r: number; readonly r2: number; readonly ask: "beta" | "drop" }[] = [
  { P: "0.5", r: 10, r2: 0, ask: "beta" },
  { P: "2", r: 4, r2: 40, ask: "drop" },
  { P: "0.01", r: 2, r2: 0, ask: "beta" },
  { P: "5", r: 20, r2: 60, ask: "drop" },
  { P: "1", r: 50, r2: 0, ask: "beta" },
  { P: "0.2", r: 3, r2: 12, ask: "drop" },
  { P: "10", r: 100, r2: 0, ask: "beta" },
  { P: "0.05", r: 1, r2: 5, ask: "drop" },
  { P: "0.002", r: 5, r2: 0, ask: "beta" },
  { P: "1", r: 10, r2: 20, ask: "drop" },
  { P: "30", r: 15, r2: 0, ask: "beta" },
  { P: "0.3", r: 2, r2: 50, ask: "drop" },
];

const distanceKP: KnowledgePointDef = {
  id: "sound-level-at-a-distance-from-a-source",
  title: t("Sound level at a distance from a source", "离声源一定距离处的声强级"),
  explanation: t(
    `A small source of acoustic power $P$ spreads its sound over spheres, so at distance $r$
$$I = \\frac{P}{4\\pi r^{2}},\\qquad \\beta = 10\\log_{10}\\frac{I}{I_0}.$$
Moving from $r_1$ to $r_2$ multiplies the intensity by $(r_1/r_2)^2$, so the level falls by $20\\log_{10}(r_2/r_1)$: about $6\\ \\mathrm{dB}$ for each doubling of distance.

> **Watch out.** The intensity falls with the **square** of the distance, which is why the level changes by $20\\log$ of the distance ratio, not $10\\log$.`,
    `功率为 $P$ 的小声源，声音向四周球面传播，距离 $r$ 处
$$I = \\frac{P}{4\\pi r^{2}},\\qquad \\beta = 10\\lg\\frac{I}{I_0}$$
从 $r_1$ 移到 $r_2$，声强变为原来的 $(r_1/r_2)^2$，声强级降低 $20\\lg(r_2/r_1)$：距离每加倍约降低 $6\\ \\mathrm{dB}$。

> **注意。** 声强与距离的**平方**成反比，所以声强级变化是距离比的 $20\\lg$，不是 $10\\lg$。`,
  ),
  generate(rng) {
    const c = rng.cycle(distanceCases);
    const P = n(c.P);
    if (c.ask === "beta") {
      const I = P.toNumber() / (4 * Math.PI * c.r * c.r);
      const ans = decimal(10 * Math.log10(I / 1e-12));
      return quantityProblem({
        prompt: t(
          `A small loudspeaker sends out $${c.P}\\ \\mathrm{W}$ of sound evenly in all directions. Taking $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$, what is the sound level $${c.r}\\ \\mathrm{m}$ away, in decibels?`,
          `一个小扬声器向各个方向均匀发出 $${c.P}\\ \\mathrm{W}$ 的声功率。取 $I_0 = 10^{-12}\\ \\mathrm{W/m^2}$，距它 $${c.r}\\ \\mathrm{m}$ 处的声强级是多少分贝？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          {
            value: decimal(10 * Math.log10(P.toNumber() / (4 * Math.PI * c.r) / 1e-12)),
            why: t("The area of the sphere is $4\\pi r^2$.", "球面面积是 $4\\pi r^2$。"),
          },
          {
            value: decimal(10 * Math.log10(P.toNumber() / 1e-12)),
            why: t("Spread the power over the sphere first: $I = P/4\\pi r^2$.", "先把功率分布到球面上：$I = P/4\\pi r^2$。"),
          },
          {
            value: decimal(10 * Math.log10(P.toNumber() / (c.r * c.r) / 1e-12)),
            why: t("Include the $4\\pi$ in the area.", "面积中要有 $4\\pi$。"),
          },
        ],
        solution: withCheck(
          t(
            `$I = \\dfrac{P}{4\\pi r^2} = \\dfrac{${c.P}}{4\\pi \\times ${c.r}^2} = ${show(decimal(I))}\\ \\mathrm{W/m^2}$, so $\\beta = 10\\log_{10}\\dfrac{I}{10^{-12}} = ${show(ans)}\\ \\mathrm{dB}$.`,
            `$I = \\dfrac{P}{4\\pi r^2} = \\dfrac{${c.P}}{4\\pi \\times ${c.r}^2} = ${show(decimal(I))}\\ \\mathrm{W/m^2}$，所以 $\\beta = 10\\lg\\dfrac{I}{10^{-12}} = ${show(ans)}\\ \\mathrm{dB}$。`,
          ),
          t(
            `$10^{-12} \\times 10^{${show(ans.div(n(10)))}} \\approx ${show(decimal(I), 3)}\\ \\mathrm{W/m^2}$, the intensity found. ✓`,
            `$10^{-12} \\times 10^{${show(ans.div(n(10)))}} \\approx ${show(decimal(I), 3)}\\ \\mathrm{W/m^2}$，与求得的声强一致。✓`,
          ),
        ),
      });
    }
    const ans = decimal(20 * Math.log10(c.r2 / c.r));
    return quantityProblem({
      prompt: t(
        `You stand $${c.r}\\ \\mathrm{m}$ from a small source that sends sound equally in all directions, then walk away to $${c.r2}\\ \\mathrm{m}$. By how many decibels does the sound level fall?`,
        `你站在离一个向各方向均匀发声的小声源 $${c.r}\\ \\mathrm{m}$ 处，然后走到 $${c.r2}\\ \\mathrm{m}$ 处。声强级降低了多少分贝？`,
      ),
      answer: ans,
      unit: "",
      mistakes: [
        {
          value: decimal(10 * Math.log10(c.r2 / c.r)),
          why: t(
            "The intensity falls as $1/r^2$, so use $20\\log$ of the distance ratio.",
            "声强与 $1/r^2$ 成正比，所以用距离比的 $20\\lg$。",
          ),
        },
        { value: n(c.r2 / c.r), why: t("Convert the change in intensity into decibels.", "要把声强的变化换算成分贝。") },
        {
          value: n((c.r2 / c.r) ** 2),
          why: t("That is the factor in intensity; take $10\\log_{10}$ of it.", "那是声强的倍数，还要取 $10\\lg$。"),
        },
      ],
      solution: withCheck(
        t(
          `The intensity falls by the factor $(${c.r2}/${c.r})^2 = ${show(n((c.r2 / c.r) ** 2))}$, so $\\Delta\\beta = 20\\log_{10}\\dfrac{${c.r2}}{${c.r}} = ${show(ans)}\\ \\mathrm{dB}$.`,
          `声强变为原来的 $1/(${c.r2}/${c.r})^2 = 1/${show(n((c.r2 / c.r) ** 2))}$，$\\Delta\\beta = 20\\lg\\dfrac{${c.r2}}{${c.r}} = ${show(ans)}\\ \\mathrm{dB}$。`,
        ),
        t(
          `$10\\log_{10}${show(n((c.r2 / c.r) ** 2))} = ${show(ans)}\\ \\mathrm{dB}$, the same fall. ✓`,
          `$10\\lg ${show(n((c.r2 / c.r) ** 2))} = ${show(ans)}\\ \\mathrm{dB}$，结果相同。✓`,
        ),
      ),
    });
  },
};

/** soundIntensityLevel is the topic of the decibel scale of sound intensity. */
export const soundIntensityLevel: TopicDef = {
  id: "sound-intensity-level",
  title: t("Sound Intensity Level", "声强级"),
  summary: t(
    "Turn intensities into decibels and back, combine sources and changes of intensity, and find the level at a distance from a source.",
    "在声强和分贝之间换算，处理声源叠加和声强的变化，求离声源一定距离处的声强级。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["intensity-of-a-wave"],
  encompasses: [],
  intro: t(
    `The loudest sound you can bear without pain is a trillion times more intense than the faintest you can hear. To fit that range on a usable scale, sound is measured in decibels, a logarithmic unit in which each factor of ten in intensity adds ten.

The logarithm changes the arithmetic: two machines are only three decibels louder than one, and walking twice as far away takes off about six.`,
    `人能忍受的最响的声音，声强是刚能听到的最弱声音的一万亿倍。为了把这么大的范围放在一个好用的标度上，声音用分贝来量度，这是一种对数单位：声强每增大到 10 倍，增加 10 分贝。

对数改变了计算的方式：两台机器只比一台响 3 分贝，走到两倍远处约降低 6 分贝。`,
  ),
  knowledgePoints: [levelKP, changeKP, distanceKP],
};

// Speed of sound in gases

type Gas = { readonly en: string; readonly zh: string; readonly g: string; readonly gLatex: string; readonly M: string };
const gases: Record<string, Gas> = {
  air: { en: "air", zh: "空气", g: "1.4", gLatex: "1.40", M: "0.029" },
  he: { en: "helium", zh: "氦气", g: "1.67", gLatex: "1.67", M: "0.004" },
  co2: { en: "carbon dioxide", zh: "二氧化碳", g: "1.3", gLatex: "1.30", M: "0.044" },
  h2: { en: "hydrogen", zh: "氢气", g: "1.4", gLatex: "1.40", M: "0.002" },
  ar: { en: "argon", zh: "氩气", g: "1.67", gLatex: "1.67", M: "0.04" },
  n2: { en: "nitrogen", zh: "氮气", g: "1.4", gLatex: "1.40", M: "0.028" },
};
const Rgas = 8.31;
const soundSpeed = (gas: Gas, T: number) => Math.sqrt((Number(gas.g) * Rgas * T) / Number(gas.M));

const gasCases: readonly { readonly gas: keyof typeof gases; readonly tc: number }[] = [
  { gas: "air", tc: 20 },
  { gas: "he", tc: 0 },
  { gas: "co2", tc: 27 },
  { gas: "h2", tc: 20 },
  { gas: "ar", tc: 100 },
  { gas: "n2", tc: -23 },
  { gas: "air", tc: 0 },
  { gas: "he", tc: 37 },
  { gas: "co2", tc: 0 },
  { gas: "air", tc: 40 },
  { gas: "ar", tc: 20 },
  { gas: "n2", tc: 127 },
];

const gasKP: KnowledgePointDef = {
  id: "speed-of-sound-from-temperature-and-molar-mass",
  title: t("The speed of sound from temperature and molar mass", "由温度和摩尔质量求声速"),
  explanation: t(
    `Sound in a gas is a train of quick compressions with no time for heat to flow, so the gas is squeezed **adiabatically**. Its speed is
$$v = \\sqrt{\\frac{\\gamma RT}{M}},$$
with $\\gamma$ the ratio of heat capacities ($1.40$ for air and other diatomic gases, $1.67$ for monatomic ones), $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$, $T$ in **kelvin** and $M$ the molar mass in $\\mathrm{kg/mol}$. For air at $20\\ ^{\\circ}\\mathrm{C}$: $\\sqrt{1.40 \\times 8.31 \\times 293/0.029} \\approx 343\\ \\mathrm{m/s}$.

> **Watch out.** Use $T$ in kelvin and $M$ in kilograms per mole: $29\\ \\mathrm{g/mol}$ is $0.029\\ \\mathrm{kg/mol}$.`,
    `气体中的声音是一连串迅速的压缩，来不及传热，所以气体被**绝热**压缩。声速为
$$v = \\sqrt{\\frac{\\gamma RT}{M}}$$
其中 $\\gamma$ 为比热容之比（空气等双原子气体为 $1.40$，单原子气体为 $1.67$），$R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$，$T$ 用**开尔文**，$M$ 为摩尔质量，单位 $\\mathrm{kg/mol}$。$20\\ ^{\\circ}\\mathrm{C}$ 的空气：$\\sqrt{1.40 \\times 8.31 \\times 293/0.029} \\approx 343\\ \\mathrm{m/s}$。

> **注意。** $T$ 用开尔文，$M$ 用千克每摩尔：$29\\ \\mathrm{g/mol}$ 是 $0.029\\ \\mathrm{kg/mol}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(gasCases);
    const gas = gases[c.gas] as Gas;
    const T = c.tc + 273;
    const ans = decimal(soundSpeed(gas, T));
    const mg = Number(gas.M) * 1000;
    return quantityProblem({
      prompt: t(
        `Taking $\\gamma = ${gas.gLatex}$, a molar mass of $${mg}\\ \\mathrm{g/mol}$ and $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$, what is the speed of sound in ${gas.en} at $${c.tc}\\ ^{\\circ}\\mathrm{C}$?`,
        `取 $\\gamma = ${gas.gLatex}$，摩尔质量 $${mg}\\ \\mathrm{g/mol}$，$R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$。$${c.tc}\\ ^{\\circ}\\mathrm{C}$ 的${gas.zh}中声速是多少？`,
      ),
      answer: ans,
      unit: "m/s",
      mistakes: [
        ...(c.tc > 0 ? [{ value: decimal(soundSpeed(gas, c.tc)), why: t("Use the temperature in kelvin.", "温度要用开尔文。") }] : []),
        { value: decimal(soundSpeed(gas, T) / Math.sqrt(1000)), why: t("Put the molar mass in kg/mol.", "摩尔质量要用 kg/mol。") },
        {
          value: decimal(soundSpeed(gas, T) / Math.sqrt(Number(gas.g))),
          why: t("Sound is adiabatic: include $\\gamma$.", "声音的传播是绝热的，要乘 $\\gamma$。"),
        },
      ],
      solution: withCheck(
        t(
          `$T = ${c.tc} + 273 = ${T}\\ \\mathrm{K}$, so $v = \\sqrt{\\dfrac{${gas.gLatex} \\times 8.31 \\times ${T}}{${gas.M}}} = ${qty(ans, "m/s", 3)}$.`,
          `$T = ${c.tc} + 273 = ${T}\\ \\mathrm{K}$，所以 $v = \\sqrt{\\dfrac{${gas.gLatex} \\times 8.31 \\times ${T}}{${gas.M}}} = ${qty(ans, "m/s", 3)}$。`,
        ),
        t(
          `$v^2 M/(\\gamma R) = ${show(decimal((ans.toNumber() ** 2 * Number(gas.M)) / (Number(gas.g) * Rgas)), 3)}\\ \\mathrm{K}$, the temperature used. ✓`,
          `$v^2 M/(\\gamma R) = ${show(decimal((ans.toNumber() ** 2 * Number(gas.M)) / (Number(gas.g) * Rgas)), 3)}\\ \\mathrm{K}$，等于所用温度。✓`,
        ),
      ),
    });
  },
};

const tempCases: readonly { readonly v1: number; readonly t1: number; readonly t2: number; readonly ask: "v" | "t" }[] = [
  { v1: 331, t1: 0, t2: 30, ask: "v" },
  { v1: 343, t1: 20, t2: -20, ask: "v" },
  { v1: 331, t1: 0, t2: 0, ask: "t" },
  { v1: 340, t1: 15, t2: 100, ask: "v" },
  { v1: 343, t1: 20, t2: 0, ask: "t" },
  { v1: 331, t1: 0, t2: 227, ask: "v" },
  { v1: 340, t1: 15, t2: 0, ask: "t" },
  { v1: 343, t1: 20, t2: 40, ask: "v" },
  { v1: 331, t1: 0, t2: 0, ask: "t" },
  { v1: 343, t1: 20, t2: -50, ask: "v" },
  { v1: 340, t1: 15, t2: 0, ask: "t" },
  { v1: 331, t1: 0, t2: 819, ask: "v" },
];
const targetSpeeds = [0, 0, 360, 0, 355, 0, 350, 0, 400, 0, 365, 0];
const tempCasesFull = tempCases.map((c, i) => ({ ...c, vt: targetSpeeds[i] ?? 0 }));

const tempKP: KnowledgePointDef = {
  id: "speed-of-sound-and-temperature",
  title: t("The speed of sound and temperature", "声速与温度"),
  explanation: t(
    `For one gas, $\\gamma$, $R$ and $M$ are fixed, so $v \\propto \\sqrt{T}$:
$$\\frac{v_2}{v_1} = \\sqrt{\\frac{T_2}{T_1}},\\qquad T_2 = T_1\\left(\\frac{v_2}{v_1}\\right)^{2},$$
with both temperatures in kelvin. Air at $0\\ ^{\\circ}\\mathrm{C}$ carries sound at $331\\ \\mathrm{m/s}$; at $273\\ ^{\\circ}\\mathrm{C}$, twice the kelvin temperature, the speed is $331\\sqrt2 \\approx 468\\ \\mathrm{m/s}$. The speed does not depend on the pressure.

> **Watch out.** The speed goes as the square root of the **kelvin** temperature: doubling the Celsius temperature does not double anything.`,
    `对同一种气体，$\\gamma$、$R$、$M$ 都不变，所以 $v \\propto \\sqrt{T}$：
$$\\frac{v_2}{v_1} = \\sqrt{\\frac{T_2}{T_1}},\\qquad T_2 = T_1\\left(\\frac{v_2}{v_1}\\right)^{2}$$
两个温度都用开尔文。$0\\ ^{\\circ}\\mathrm{C}$ 空气中声速为 $331\\ \\mathrm{m/s}$；$273\\ ^{\\circ}\\mathrm{C}$ 时热力学温度加倍，声速为 $331\\sqrt2 \\approx 468\\ \\mathrm{m/s}$。声速与压强无关。

> **注意。** 声速与**热力学**温度的平方根成正比：摄氏温度加倍，什么都不会加倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(tempCasesFull);
    const T1 = c.t1 + 273;
    if (c.ask === "v") {
      const T2 = c.t2 + 273;
      const ans = decimal(c.v1 * Math.sqrt(T2 / T1));
      return quantityProblem({
        prompt: t(
          `The speed of sound in air is $${c.v1}\\ \\mathrm{m/s}$ at $${c.t1}\\ ^{\\circ}\\mathrm{C}$. What is it at $${c.t2}\\ ^{\\circ}\\mathrm{C}$?`,
          `$${c.t1}\\ ^{\\circ}\\mathrm{C}$ 时空气中的声速为 $${c.v1}\\ \\mathrm{m/s}$。$${c.t2}\\ ^{\\circ}\\mathrm{C}$ 时声速是多少？`,
        ),
        answer: ans,
        unit: "m/s",
        mistakes: [
          {
            value: n(c.v1 * (T2 / T1)),
            why: t("The speed goes as $\\sqrt{T}$, not $T$.", "声速与 $\\sqrt{T}$ 成正比，不是与 $T$ 成正比。"),
          },
          ...(c.t1 > 0 && c.t2 > 0
            ? [{ value: decimal(c.v1 * Math.sqrt(c.t2 / c.t1)), why: t("Use kelvin temperatures in the ratio.", "比值中要用热力学温度。") }]
            : []),
        ],
        solution: withCheck(
          t(
            `$v_2 = v_1\\sqrt{\\dfrac{T_2}{T_1}} = ${c.v1}\\sqrt{\\dfrac{${T2}}{${T1}}} = ${qty(ans, "m/s", 3)}$.`,
            `$v_2 = v_1\\sqrt{\\dfrac{T_2}{T_1}} = ${c.v1}\\sqrt{\\dfrac{${T2}}{${T1}}} = ${qty(ans, "m/s", 3)}$。`,
          ),
          t(
            `${T2 > T1 ? "Warmer" : "Colder"} air gives a ${T2 > T1 ? "faster" : "slower"} speed, as found. ✓`,
            `空气${T2 > T1 ? "更热，声速更大" : "更冷，声速更小"}，与结果一致。✓`,
          ),
        ),
      });
    }
    const T2 = T1 * (c.vt / c.v1) ** 2;
    const ans = decimal(T2 - 273);
    return quantityProblem({
      prompt: t(
        `The speed of sound in air is $${c.v1}\\ \\mathrm{m/s}$ at $${c.t1}\\ ^{\\circ}\\mathrm{C}$. At what temperature is it $${c.vt}\\ \\mathrm{m/s}$?`,
        `$${c.t1}\\ ^{\\circ}\\mathrm{C}$ 时空气中的声速为 $${c.v1}\\ \\mathrm{m/s}$。声速为 $${c.vt}\\ \\mathrm{m/s}$ 时温度是多少？`,
      ),
      answer: ans,
      unit: "°C",
      mistakes: [
        { value: decimal(T2), why: t("That is the kelvin temperature; subtract 273.", "那是热力学温度，要减去 273。") },
        {
          value: decimal(T1 * (c.vt / c.v1) - 273),
          why: t("Square the ratio of speeds: $T \\propto v^2$.", "声速之比要平方：$T \\propto v^2$。"),
        },
      ],
      solution: withCheck(
        t(
          `$T_2 = T_1\\left(\\dfrac{v_2}{v_1}\\right)^2 = ${T1} \\times \\left(\\dfrac{${c.vt}}{${c.v1}}\\right)^2 = ${show(decimal(T2), 4)}\\ \\mathrm{K}$, which is $${qty(ans, "°C", 3)}$.`,
          `$T_2 = T_1\\left(\\dfrac{v_2}{v_1}\\right)^2 = ${T1} \\times \\left(\\dfrac{${c.vt}}{${c.v1}}\\right)^2 = ${show(decimal(T2), 4)}\\ \\mathrm{K}$，即 $${qty(ans, "°C", 3)}$。`,
        ),
        t(
          `$${c.v1}\\sqrt{${show(decimal(T2), 4)}/${T1}} \\approx ${c.vt}\\ \\mathrm{m/s}$. ✓`,
          `$${c.v1}\\sqrt{${show(decimal(T2), 4)}/${T1}} \\approx ${c.vt}\\ \\mathrm{m/s}$。✓`,
        ),
      ),
    });
  },
};

const pipeCases: readonly { readonly a: keyof typeof gases; readonly b: keyof typeof gases; readonly f: number }[] = [
  { a: "air", b: "he", f: 440 },
  { a: "air", b: "co2", f: 262 },
  { a: "n2", b: "h2", f: 200 },
  { a: "air", b: "ar", f: 330 },
  { a: "he", b: "air", f: 1200 },
  { a: "air", b: "h2", f: 150 },
  { a: "co2", b: "air", f: 500 },
  { a: "ar", b: "he", f: 300 },
  { a: "air", b: "he", f: 256 },
  { a: "n2", b: "co2", f: 600 },
  { a: "air", b: "ar", f: 880 },
  { a: "h2", b: "n2", f: 1500 },
];

const pipeKP: KnowledgePointDef = {
  id: "pitch-of-a-pipe-in-another-gas",
  title: t("The pitch of a pipe in another gas", "管中换成另一种气体后的音调"),
  explanation: t(
    `A pipe's resonant wavelengths are fixed by its length, so its frequencies $f = v/\\lambda$ are proportional to the speed of sound in the gas inside. At one temperature,
$$\\frac{f_2}{f_1} = \\frac{v_2}{v_1} = \\sqrt{\\frac{\\gamma_2 M_1}{\\gamma_1 M_2}}.$$
Light helium carries sound almost three times as fast as air, which is why a voice from helium-filled lungs sounds so high: the vocal tract's resonances move up.

> **Watch out.** The wavelength stays the same and the frequency changes; a lighter gas gives a **higher** pitch, since $v \\propto 1/\\sqrt M$.`,
    `管的共振波长由管长决定，所以它的频率 $f = v/\\lambda$ 与管内气体中的声速成正比。同一温度下
$$\\frac{f_2}{f_1} = \\frac{v_2}{v_1} = \\sqrt{\\frac{\\gamma_2 M_1}{\\gamma_1 M_2}}$$
氦气很轻，声速几乎是空气中的三倍，所以吸入氦气后说话声音很尖：声道的共振频率升高了。

> **注意。** 波长不变，频率改变；气体越轻音调越**高**，因为 $v \\propto 1/\\sqrt M$。`,
  ),
  generate(rng) {
    const c = rng.cycle(pipeCases);
    const [A, B] = [gases[c.a] as Gas, gases[c.b] as Gas];
    const ratio = Math.sqrt((Number(B.g) * Number(A.M)) / (Number(A.g) * Number(B.M)));
    const ans = decimal(c.f * ratio);
    return quantityProblem({
      prompt: t(
        `An organ pipe filled with ${A.en} ($\\gamma = ${A.gLatex}$, $M = ${Number(A.M) * 1000}\\ \\mathrm{g/mol}$) sounds its fundamental at $${c.f}\\ \\mathrm{Hz}$. It is filled instead with ${B.en} ($\\gamma = ${B.gLatex}$, $M = ${Number(B.M) * 1000}\\ \\mathrm{g/mol}$) at the same temperature. What is its fundamental now?`,
        `充有${A.zh}（$\\gamma = ${A.gLatex}$，$M = ${Number(A.M) * 1000}\\ \\mathrm{g/mol}$）的风琴管基频为 $${c.f}\\ \\mathrm{Hz}$。在同一温度下改充${B.zh}（$\\gamma = ${B.gLatex}$，$M = ${Number(B.M) * 1000}\\ \\mathrm{g/mol}$），基频变为多少？`,
      ),
      answer: ans,
      unit: "Hz",
      mistakes: [
        { value: decimal(c.f / ratio), why: t("A lighter gas raises the speed and the pitch.", "气体越轻，声速越大，音调越高。") },
        {
          value: decimal(c.f * ratio * ratio),
          why: t("The speed goes as the square root of $\\gamma/M$.", "声速与 $\\gamma/M$ 的平方根成正比。"),
        },
        {
          value: decimal(c.f * Math.sqrt(Number(A.M) / Number(B.M))),
          why: t("Include the change in $\\gamma$ too.", "还要考虑 $\\gamma$ 的变化。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\dfrac{f_2}{f_1} = \\sqrt{\\dfrac{\\gamma_2 M_1}{\\gamma_1 M_2}} = \\sqrt{\\dfrac{${B.gLatex} \\times ${Number(A.M) * 1000}}{${A.gLatex} \\times ${Number(B.M) * 1000}}} = ${show(decimal(ratio), 4)}$, so $f_2 = ${qty(ans, "Hz", 3)}$.`,
          `$\\dfrac{f_2}{f_1} = \\sqrt{\\dfrac{\\gamma_2 M_1}{\\gamma_1 M_2}} = \\sqrt{\\dfrac{${B.gLatex} \\times ${Number(A.M) * 1000}}{${A.gLatex} \\times ${Number(B.M) * 1000}}} = ${show(decimal(ratio), 4)}$，所以 $f_2 = ${qty(ans, "Hz", 3)}$。`,
        ),
        t(
          `${Number(B.M) < Number(A.M) ? "The lighter gas gives the higher note" : "The heavier gas gives the lower note"}, as found. ✓`,
          `${Number(B.M) < Number(A.M) ? "气体更轻，音调更高" : "气体更重，音调更低"}，与结果一致。✓`,
        ),
      ),
    });
  },
};

/** speedOfSoundInGases is the topic of the speed of sound in an ideal gas. */
export const speedOfSoundInGases: TopicDef = {
  id: "speed-of-sound-in-gases",
  title: t("The Speed of Sound in Gases", "气体中的声速"),
  summary: t(
    "Find the speed of sound in a gas from its temperature, heat capacity ratio and molar mass, scale it with temperature, and find the pitch of a pipe in another gas.",
    "由温度、比热容之比和摩尔质量求气体中的声速，求声速随温度的变化，求管中换成另一种气体后的音调。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["adiabatic-processes", "standing-waves-in-pipes"],
  encompasses: [],
  intro: t(
    `Why does sound travel at about $340\\ \\mathrm{m/s}$ in air? A sound wave squeezes the gas faster than heat can flow, so its speed is set by the gas's adiabatic stiffness and its density, and both come down to the temperature and the mass of the molecules.

The result explains why sound is faster on a warm day, why it races through hydrogen and helium, and why a pipe's note changes when the gas inside does.`,
    `为什么空气中的声速约为 $340\\ \\mathrm{m/s}$？声波压缩气体的速度比热量传递快得多，所以声速由气体的绝热“刚度”和密度决定，而二者都归结为温度和分子的质量。

这个结果说明了为什么热天声音传得更快，为什么声音在氢气和氦气中跑得飞快，以及为什么管中气体换了，音调也跟着变。`,
  ),
  knowledgePoints: [gasKP, tempKP, pipeKP],
};

// Shock waves and sonic booms

/** machFigure draws the wavefronts a source at Mach number mach left behind it, to scale, with their cone. */
const machFigure = (mach: number): Figure => {
  const L = Math.min((355 * mach) / (mach + 1), 100 * mach);
  const tip = 360;
  const y = 110;
  const fronts = [1, 0.75, 0.5, 0.25].map((f) => {
    const back = L * f;
    const r = back / mach;
    return `<circle cx="${r2(tip - back)}" cy="${y}" r="${r2(r)}" stroke-width="1"/>`;
  });
  const half = Math.asin(1 / mach);
  const reach = L / Math.cos(half);
  const [dx, dy] = [reach * Math.cos(half), reach * Math.sin(half)];
  return fig(
    svg(
      400,
      220,
      [
        ...fronts,
        seg(tip, y, tip - dx, y - dy, ' stroke-dasharray="5 3"'),
        seg(tip, y, tip - dx, y + dy, ' stroke-dasharray="5 3"'),
        `<circle cx="${tip}" cy="${y}" r="4" fill="currentColor" stroke="none"/>`,
        arrowTo(tip + 4, y, tip + 34, y),
        label(tip + 18, y - 8, "v"),
      ].join(""),
    ),
    `Wavefronts left by a source moving faster than sound, drawn to scale, with the cone that touches them; the source is at the tip, moving right.`,
    `比声速快的波源留下的波面（按比例画出）以及与它们相切的锥面；波源在锥顶，向右运动。`,
  );
};

const machCases: readonly { readonly ask: "angle" | "mach" | "speed"; readonly M: number; readonly vs: number }[] = [
  { ask: "angle", M: 2, vs: 340 },
  { ask: "mach", M: 1.5, vs: 340 },
  { ask: "speed", M: 2.5, vs: 300 },
  { ask: "angle", M: 1.25, vs: 340 },
  { ask: "mach", M: 3, vs: 295 },
  { ask: "speed", M: 1.6, vs: 340 },
  { ask: "angle", M: 4, vs: 300 },
  { ask: "mach", M: 1.2, vs: 343 },
  { ask: "speed", M: 2, vs: 320 },
  { ask: "angle", M: 1.8, vs: 340 },
  { ask: "mach", M: 2.4, vs: 300 },
  { ask: "speed", M: 1.4, vs: 343 },
];

const machKP: KnowledgePointDef = {
  id: "the-mach-cone",
  title: t("The Mach cone", "马赫锥"),
  explanation: t(
    `A source moving at $v$ faster than the wave speed $v_s$ outruns its own wavefronts. In time $t$ it moves $vt$ while the wavefront it left spreads to radius $v_s t$; the fronts pile up on a cone, a **shock wave**, with half-angle $\\theta$:
$$\\sin\\theta = \\frac{v_s}{v} = \\frac{1}{M},\\qquad M = \\frac{v}{v_s}\\ \\text{(the Mach number)}.$$
At Mach 2 the cone's half-angle is $30^{\\circ}$; the faster the source, the narrower the cone.

> **Watch out.** $\\sin\\theta$ is the wave speed over the **source** speed, always less than 1; a source slower than the waves makes no cone.`,
    `波源速度 $v$ 大于波速 $v_s$ 时，波源跑到自己发出的波面前面。在时间 $t$ 内，波源前进 $vt$，而它留下的波面扩展到半径 $v_s t$；波面叠在一个锥面上，形成**激波**，半顶角 $\\theta$ 满足
$$\\sin\\theta = \\frac{v_s}{v} = \\frac{1}{M},\\qquad M = \\frac{v}{v_s}\\ \\text{（马赫数）}$$
马赫数为 2 时半顶角为 $30^{\\circ}$；波源越快，锥越窄。

> **注意。** $\\sin\\theta$ 是波速与**波源**速度之比，总小于 1；波源比波慢时不形成锥面。`,
  ),
  generate(rng) {
    const c = rng.cycle(machCases);
    const v = c.M * c.vs;
    const theta = (Math.asin(1 / c.M) * 180) / Math.PI;
    const figure = machFigure(c.M);
    if (c.ask === "angle") {
      const ans = decimal(theta);
      return {
        ...quantityProblem({
          prompt: t(
            `A jet flies at Mach ${c.M}. What is the half-angle of the cone of its shock wave?`,
            `一架喷气式飞机以 ${c.M} 马赫飞行。它的激波锥的半顶角是多少？`,
          ),
          answer: ans,
          unit: "°",
          mistakes: [
            { value: decimal(90 - theta), why: t("$\\theta$ is measured from the line of flight.", "$\\theta$ 是相对飞行方向量的。") },
            {
              value: decimal((Math.atan(1 / c.M) * 180) / Math.PI),
              why: t("Use $\\sin\\theta = 1/M$, not $\\tan$.", "用 $\\sin\\theta = 1/M$，不是 $\\tan$。"),
            },
          ],
          solution: withCheck(
            t(
              `$\\sin\\theta = \\dfrac{1}{M} = \\dfrac{1}{${c.M}}$, so $\\theta = ${qty(ans, "°", 3)}$.`,
              `$\\sin\\theta = \\dfrac{1}{M} = \\dfrac{1}{${c.M}}$，所以 $\\theta = ${qty(ans, "°", 3)}$。`,
            ),
            t(
              `$${c.M} \\times \\sin ${show(ans, 3)}^{\\circ} \\approx 1$. ✓`,
              `$${c.M} \\times \\sin ${show(ans, 3)}^{\\circ} \\approx 1$。✓`,
            ),
          ),
        }),
        figure,
      };
    }
    if (c.ask === "mach") {
      const ans = n(c.M);
      return {
        ...quantityProblem({
          prompt: t(
            `The shock wave of a bullet is photographed as a cone of half-angle $${show(decimal(theta), 3)}^{\\circ}$. What is the bullet's Mach number?`,
            `子弹的激波被拍成半顶角为 $${show(decimal(theta), 3)}^{\\circ}$ 的锥面。子弹的马赫数是多少？`,
          ),
          answer: ans,
          unit: "",
          mistakes: [
            {
              value: decimal(Math.sin(Math.asin(1 / c.M))),
              why: t("That is $\\sin\\theta$; the Mach number is its reciprocal.", "那是 $\\sin\\theta$，马赫数是它的倒数。"),
            },
            {
              value: decimal(1 / Math.tan(Math.asin(1 / c.M))),
              why: t("Use $\\sin\\theta = 1/M$, not $\\tan$.", "用 $\\sin\\theta = 1/M$，不是 $\\tan$。"),
            },
          ],
          solution: withCheck(
            t(
              `$M = \\dfrac{1}{\\sin\\theta} = \\dfrac{1}{\\sin ${show(decimal(theta), 3)}^{\\circ}} = ${show(ans, 3)}$.`,
              `$M = \\dfrac{1}{\\sin\\theta} = \\dfrac{1}{\\sin ${show(decimal(theta), 3)}^{\\circ}} = ${show(ans, 3)}$。`,
            ),
            t(`$M > 1$, as a shock wave needs. ✓`, `$M > 1$，符合形成激波的条件。✓`),
          ),
        }),
        figure,
      };
    }
    const ans = n(v);
    return {
      ...quantityProblem({
        prompt: t(
          `A plane's shock wave has a half-angle of $${show(decimal(theta), 3)}^{\\circ}$ where the speed of sound is $${c.vs}\\ \\mathrm{m/s}$. How fast is the plane flying?`,
          `飞机的激波锥半顶角为 $${show(decimal(theta), 3)}^{\\circ}$，当地声速为 $${c.vs}\\ \\mathrm{m/s}$。飞机的速度多大？`,
        ),
        answer: ans,
        unit: "m/s",
        mistakes: [
          {
            value: decimal(c.vs / c.M),
            why: t(
              "Divide the speed of sound by $\\sin\\theta$: the plane is faster than sound.",
              "要用声速除以 $\\sin\\theta$：飞机比声音快。",
            ),
          },
          {
            value: decimal(c.vs / Math.tan(Math.asin(1 / c.M))),
            why: t("Use $\\sin\\theta = v_s/v$, not $\\tan$.", "用 $\\sin\\theta = v_s/v$，不是 $\\tan$。"),
          },
        ],
        solution: withCheck(
          t(
            `$v = \\dfrac{v_s}{\\sin\\theta} = \\dfrac{${c.vs}}{\\sin ${show(decimal(theta), 3)}^{\\circ}} = ${qty(ans, "m/s", 3)}$.`,
            `$v = \\dfrac{v_s}{\\sin\\theta} = \\dfrac{${c.vs}}{\\sin ${show(decimal(theta), 3)}^{\\circ}} = ${qty(ans, "m/s", 3)}$。`,
          ),
          t(`It is Mach $${show(ans.div(n(c.vs)), 3)}$, faster than sound. ✓`, `马赫数为 $${show(ans.div(n(c.vs)), 3)}$，比声音快。✓`),
        ),
      }),
      figure,
    };
  },
};

const boomCases: readonly { readonly M: number; readonly h: number; readonly ask: "time" | "distance" }[] = [
  { M: 2, h: 10000, ask: "time" },
  { M: 1.5, h: 9000, ask: "distance" },
  { M: 2.5, h: 15000, ask: "time" },
  { M: 1.25, h: 6000, ask: "distance" },
  { M: 3, h: 20000, ask: "time" },
  { M: 1.6, h: 8000, ask: "distance" },
  { M: 1.2, h: 5000, ask: "time" },
  { M: 2, h: 12000, ask: "distance" },
  { M: 1.8, h: 11000, ask: "time" },
  { M: 4, h: 25000, ask: "distance" },
  { M: 1.4, h: 7000, ask: "time" },
  { M: 2.2, h: 18000, ask: "distance" },
];

const boomKP: KnowledgePointDef = {
  id: "when-the-sonic-boom-arrives",
  title: t("When the sonic boom arrives", "何时听到声爆"),
  explanation: t(
    `A supersonic plane flying level at height $h$ drags its cone behind it. A listener on the ground hears the **sonic boom** when the cone's edge sweeps over, after the plane has passed overhead by a horizontal distance
$$x = \\frac{h}{\\tan\\theta},\\qquad \\sin\\theta = \\frac{1}{M},$$
that is, a time $x/v$ after it was directly overhead. The boom is heard by everyone along the path, not only where the plane broke the sound barrier.

> **Watch out.** The listener hears nothing while the plane is overhead: the plane's own sound has not arrived yet.`,
    `超声速飞机在高度 $h$ 水平飞行，激波锥拖在后面。地面上的人在锥面扫过时听到**声爆**，此时飞机已越过头顶，水平距离为
$$x = \\frac{h}{\\tan\\theta},\\qquad \\sin\\theta = \\frac{1}{M}$$
即飞机经过头顶后 $x/v$ 的时间。沿航线的人都会听到声爆，不只是飞机突破声障的地方。

> **注意。** 飞机在头顶时，人什么也听不到：飞机发出的声音还没传到。`,
  ),
  generate(rng) {
    const c = rng.cycle(boomCases);
    const vs = 300;
    const v = c.M * vs;
    const th = Math.asin(1 / c.M);
    const x = c.h / Math.tan(th);
    const base = t(
      `A plane flies level at Mach ${c.M} at a height of $${c.h / 1000}\\ \\mathrm{km}$, where sound travels at $${vs}\\ \\mathrm{m/s}$.`,
      `飞机在 $${c.h / 1000}\\ \\mathrm{km}$ 高处以 ${c.M} 马赫水平飞行，该处声速为 $${vs}\\ \\mathrm{m/s}$。`,
    );
    if (c.ask === "time") {
      const ans = decimal(x / v);
      return quantityProblem({
        prompt: t(
          `${base.en} How long after it passes directly over you do you hear its boom? Treat the speed of sound as the same all the way down.`,
          `${base["zh-CN"]}飞机经过你的正上方后多久你听到声爆？设声速上下处处相同。`,
        ),
        answer: ans,
        unit: "s",
        mistakes: [
          {
            value: decimal(c.h / vs),
            why: t(
              "The boom does not travel straight down from the overhead point; the cone sweeps over you.",
              "声爆不是从头顶竖直传下来的，而是锥面扫过你。",
            ),
          },
          {
            value: decimal((c.h * Math.tan(th)) / v),
            why: t("$x = h/\\tan\\theta$: the cone is narrow, so it trails far behind.", "$x = h/\\tan\\theta$：锥很窄，拖得很远。"),
          },
        ],
        solution: withCheck(
          t(
            `$\\sin\\theta = 1/${c.M}$ gives $\\theta = ${show(decimal((th * 180) / Math.PI), 3)}^{\\circ}$. Then $x = h/\\tan\\theta = ${show(decimal(x), 4)}\\ \\mathrm{m}$ and $t = x/v = ${show(decimal(x), 4)}/${show(n(v))} = ${qty(ans, "s", 3)}$.`,
            `由 $\\sin\\theta = 1/${c.M}$ 得 $\\theta = ${show(decimal((th * 180) / Math.PI), 3)}^{\\circ}$。$x = h/\\tan\\theta = ${show(decimal(x), 4)}\\ \\mathrm{m}$，$t = x/v = ${show(decimal(x), 4)}/${show(n(v))} = ${qty(ans, "s", 3)}$。`,
          ),
          t(
            `The plane is then $${show(decimal(Math.hypot(x, c.h)), 4)}\\ \\mathrm{m}$ away, and its distance makes the angle $\\theta$ with its path: $\\sin\\theta = h/${show(decimal(Math.hypot(x, c.h)), 4)} = ${show(decimal(1 / c.M), 3)}$. ✓`,
            `此时飞机相距 $${show(decimal(Math.hypot(x, c.h)), 4)}\\ \\mathrm{m}$，连线与航线的夹角为 $\\theta$：$\\sin\\theta = h/${show(decimal(Math.hypot(x, c.h)), 4)} = ${show(decimal(1 / c.M), 3)}$。✓`,
          ),
        ),
      });
    }
    const ans = decimal(x);
    return quantityProblem({
      prompt: t(
        `${base.en} How far has it flown past you, horizontally, when you hear its boom?`,
        `${base["zh-CN"]}你听到声爆时，飞机已越过你多远的水平距离？`,
      ),
      answer: ans,
      unit: "m",
      mistakes: [
        {
          value: decimal(c.h * Math.tan(th)),
          why: t("$x = h/\\tan\\theta$, not $h\\tan\\theta$.", "$x = h/\\tan\\theta$，不是 $h\\tan\\theta$。"),
        },
        {
          value: decimal(c.h * c.M),
          why: t(
            "Use the cone's angle: $x = h/\\tan\\theta$ with $\\sin\\theta = 1/M$.",
            "要用锥角：$x = h/\\tan\\theta$，$\\sin\\theta = 1/M$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\sin\\theta = 1/${c.M}$ gives $\\theta = ${show(decimal((th * 180) / Math.PI), 3)}^{\\circ}$, so $x = \\dfrac{h}{\\tan\\theta} = \\dfrac{${c.h}}{\\tan ${show(decimal((th * 180) / Math.PI), 3)}^{\\circ}} = ${qty(ans, "m", 3)}$.`,
          `由 $\\sin\\theta = 1/${c.M}$ 得 $\\theta = ${show(decimal((th * 180) / Math.PI), 3)}^{\\circ}$，所以 $x = \\dfrac{h}{\\tan\\theta} = \\dfrac{${c.h}}{\\tan ${show(decimal((th * 180) / Math.PI), 3)}^{\\circ}} = ${qty(ans, "m", 3)}$。`,
        ),
        t(
          `Equivalently $x = h\\sqrt{M^2 - 1} = ${c.h}\\sqrt{${show(n(c.M * c.M))} - 1} = ${show(ans, 3)}\\ \\mathrm{m}$. ✓`,
          `也可用 $x = h\\sqrt{M^2 - 1} = ${c.h}\\sqrt{${show(n(c.M * c.M))} - 1} = ${show(ans, 3)}\\ \\mathrm{m}$。✓`,
        ),
      ),
    });
  },
};

const shockBank: readonly Situation[] = [
  {
    q: t("When does a moving source make a shock wave?", "运动的波源什么时候产生激波？"),
    a: t("When it moves faster than the waves it makes", "当它比自己产生的波运动得快时"),
    wrong: [
      {
        text: t("Whenever it moves", "只要它运动"),
        why: t("A slower source only gives a Doppler shift.", "比波慢的波源只产生多普勒效应。"),
      },
      {
        text: t("Only when it is very loud", "只有声音很响时"),
        why: t("It depends on speed, not loudness.", "取决于速度，不取决于响度。"),
      },
    ],
    reason: t(
      "Only a source **faster than the waves** outruns its wavefronts and piles them into a cone.",
      "只有**比波快**的波源才能跑到波面前面，使波面叠成锥面。",
    ),
  },
  {
    q: t(
      "Is a supersonic plane's boom heard only at the moment it breaks the sound barrier?",
      "超声速飞机的声爆只在它突破声障的瞬间才听到吗？",
    ),
    a: t("No: it drags the cone along its whole supersonic path", "不是，它在超声速飞行的全程都拖着激波锥"),
    wrong: [
      { text: t("Yes, only at that moment", "是，只在那一瞬间"), why: t("The cone travels with the plane.", "激波锥随飞机一起移动。") },
      { text: t("Only by people in front of the plane", "只有飞机前方的人能听到"), why: t("The cone trails behind.", "激波锥拖在后面。") },
    ],
    reason: t(
      "Everyone the cone sweeps over hears a boom: a **carpet** along the flight path.",
      "激波锥扫过的每个人都会听到声爆，沿航线形成一条“声爆带”。",
    ),
  },
  {
    q: t("What is the V-shaped wake behind a fast boat?", "快艇后面的 V 形尾迹是什么？"),
    a: t("A bow wave: the boat moves faster than the water waves", "艏波：船比水波跑得快"),
    wrong: [
      { text: t("Splashing from the propeller", "螺旋桨溅起的水"), why: t("It starts at the bow.", "它从船头开始。") },
      { text: t("A sound wave in the water", "水中的声波"), why: t("It is made of surface water waves.", "它由水面波组成。") },
    ],
    reason: t("It is the water-wave **analogue of a shock wave**: wavefronts piled on a V.", "它是**水波中的激波**：波面叠成 V 形。"),
  },
  {
    q: t("A whip cracks. What makes the crack?", "甩鞭子时发出啪的一声。这声音是怎么产生的？"),
    a: t("The tip moves faster than sound and makes a small sonic boom", "鞭梢超过声速，产生小小的声爆"),
    wrong: [
      { text: t("The leather tearing", "皮革撕裂"), why: t("The whip is unharmed.", "鞭子并没有损坏。") },
      { text: t("Air trapped in the whip escaping", "鞭子里的空气逸出"), why: t("The tip's speed is the cause.", "原因在于鞭梢的速度。") },
    ],
    reason: t("A taper concentrates the motion so the tip passes **Mach 1**.", "鞭子渐细，运动集中到鞭梢，使其超过 **1 马赫**。"),
  },
  {
    q: t("What happens to the half-angle of the Mach cone as a plane speeds up?", "飞机加速时，马赫锥的半顶角怎样变化？"),
    a: t("It narrows", "变小"),
    wrong: [
      { text: t("It widens", "变大"), why: t("$\\sin\\theta = 1/M$ falls as $M$ grows.", "$M$ 增大，$\\sin\\theta = 1/M$ 减小。") },
      { text: t("It stays the same", "不变"), why: t("It depends on the Mach number.", "它取决于马赫数。") },
    ],
    reason: t("$\\sin\\theta = 1/M$: a faster source leaves a **narrower** cone.", "$\\sin\\theta = 1/M$：波源越快，锥**越窄**。"),
  },
  {
    q: t("What is the half-angle of the cone at exactly Mach 1?", "恰好 1 马赫时锥的半顶角是多少？"),
    a: t("$90^{\\circ}$: the fronts pile up in a wall in front of the source", "$90^{\\circ}$：波面在波源前叠成一堵“墙”"),
    wrong: [
      {
        text: t("$0^{\\circ}$", "$0^{\\circ}$"),
        why: t("$\\sin\\theta = 1$ gives $90^{\\circ}$.", "$\\sin\\theta = 1$ 得 $90^{\\circ}$。"),
      },
      { text: t("$45^{\\circ}$", "$45^{\\circ}$"), why: t("$\\sin 45^{\\circ} \\ne 1$.", "$\\sin 45^{\\circ} \\ne 1$。") },
    ],
    reason: t("At Mach 1 the wavefronts all touch at the source: the **sound barrier**.", "1 马赫时所有波面在波源处相切，这就是**声障**。"),
  },
  {
    q: t(
      "Can the Doppler formula $f' = f\\,v_s/(v_s - v)$ be used for a source moving at Mach 2 towards you?",
      "波源以 2 马赫向你运动，能用多普勒公式 $f' = f\\,v_s/(v_s - v)$ 吗？",
    ),
    a: t("No: the source arrives before its sound and the formula gives a negative frequency", "不能：波源比声音先到，公式给出负频率"),
    wrong: [
      {
        text: t("Yes, it gives a very high pitch", "能，得到很高的音调"),
        why: t("$v_s - v < 0$ makes it meaningless.", "$v_s - v < 0$，公式失去意义。"),
      },
      {
        text: t("Yes, with $v$ and $v_s$ swapped", "能，把 $v$ 和 $v_s$ 交换即可"),
        why: t("The wave picture itself changes.", "波的图景本身变了。"),
      },
    ],
    reason: t(
      "Faster than the waves, there is no steady approaching sound, only the **shock** when the cone arrives.",
      "比波快时，没有持续传来的声音，只有锥面到达时的**激波**。",
    ),
  },
  {
    q: t("What is Cherenkov radiation?", "什么是切伦科夫辐射？"),
    a: t("Light from a charged particle moving faster than light does in that material", "带电粒子在介质中比光在该介质中跑得快时发出的光"),
    wrong: [
      {
        text: t("Light from a particle faster than light in a vacuum", "比真空中光速还快的粒子发出的光"),
        why: t("Nothing outruns light in a vacuum; light is slower in matter.", "没有东西比真空中的光快；光在介质中较慢。"),
      },
      { text: t("The glow of a hot reactor core", "反应堆芯的热光"), why: t("It is not thermal glow.", "它不是热辐射。") },
    ],
    reason: t(
      "In water light travels at $c/n$; a fast particle outruns it and makes an **optical shock wave**, the blue glow of a reactor pool.",
      "光在水中的速度为 $c/n$；快速粒子超过它，产生**光的激波**，即反应堆水池的蓝光。",
    ),
  },
  {
    q: t(
      "What does a listener on the ground hear from a supersonic plane passing high overhead?",
      "超声速飞机从高空飞过，地面上的人听到什么？",
    ),
    a: t("Nothing, then a sudden double bang as the cone passes", "先什么也听不到，锥面扫过时突然听到两声巨响"),
    wrong: [
      {
        text: t("A rising whine as it approaches", "飞机接近时声音越来越尖"),
        why: t("Its sound cannot reach you before the cone.", "锥面到达前，飞机的声音传不到你这里。"),
      },
      {
        text: t("A steady roar from the moment it is overhead", "从飞机到头顶开始持续的轰鸣"),
        why: t("The cone arrives after it has passed.", "锥面在飞机过去之后才到达。"),
      },
    ],
    reason: t(
      "The nose and tail each make a shock, so the boom is often **double**; the engine noise follows afterwards.",
      "机头和机尾各产生一道激波，所以声爆常是**两声**；发动机的声音随后才到。",
    ),
  },
  {
    q: t("Why do supersonic airliners fly supersonically only over the sea?", "为什么超声速客机只在海上超声速飞行？"),
    a: t("Their sonic boom would disturb everyone along the route over land", "陆地上沿航线的人都会受到声爆的干扰"),
    wrong: [
      {
        text: t("Air over the sea has a lower speed of sound", "海上空气的声速较小"),
        why: t("The reason is the boom on the ground.", "原因在于地面上的声爆。"),
      },
      { text: t("They need the sea's lift", "它们需要海面的升力"), why: t("Lift has nothing to do with it.", "与升力无关。") },
    ],
    reason: t("The boom is not a single event but a **carpet** the whole way.", "声爆不是一次事件，而是全程的**声爆带**。"),
  },
  {
    q: t(
      "A pressure gauge on the ground records a sonic boom. What does the record look like?",
      "地面上的压强计记录到声爆。记录曲线是什么样的？",
    ),
    a: t(
      "A sudden jump in pressure, a fall below normal, then a sudden return: an N shape",
      "压强突然升高，再降到正常值以下，又突然恢复：N 形",
    ),
    wrong: [
      { text: t("A smooth sine wave", "平滑的正弦波"), why: t("A shock is an abrupt change.", "激波是突变。") },
      { text: t("A slow steady rise", "缓慢持续地升高"), why: t("The jumps are sudden.", "跳变是突然的。") },
    ],
    reason: t("The **N-wave** has two abrupt jumps, from the nose and tail shocks.", "**N 形波**有两个突变，分别来自机头和机尾的激波。"),
  },
  {
    q: t(
      "Does a shock wave carry more energy per unit area than ordinary sound from the same plane?",
      "同一架飞机，激波单位面积携带的能量比普通声波多吗？",
    ),
    a: t("Yes: energy from a long stretch of flight is concentrated on the cone", "是，飞行中很长一段的能量集中在锥面上"),
    wrong: [
      { text: t("No, it is just as quiet", "不，一样小"), why: t("The fronts add up on the cone.", "波面在锥面上叠加。") },
      { text: t("No, a shock carries no energy", "不，激波不携带能量"), why: t("It can break windows.", "它能震碎窗户。") },
    ],
    reason: t(
      "Overlapping fronts **add up**, which is why a boom can rattle and break windows.",
      "重叠的波面**叠加**，所以声爆能使窗户震动甚至破碎。",
    ),
  },
];

const shockKP = bankKP(
  "shock-waves-in-everyday-life",
  t("Shock waves in everyday life", "生活中的激波"),
  t(
    `Whenever a source outruns its waves, the wavefronts pile up on a cone:
- **sonic booms** of supersonic planes and the crack of a whip;
- the V-shaped **bow wave** of a fast boat on water;
- **Cherenkov radiation**, the light of a charged particle moving faster than light does in water or glass.
The cone sweeps along with the source, so the boom is heard all along its path, and the Doppler formula no longer applies.

> **Watch out.** Nothing outruns light in a vacuum; Cherenkov light needs a material in which light is slower, $c/n$.`,
    `只要波源比自己的波快，波面就会叠在锥面上：
- 超声速飞机的**声爆**和甩鞭子的啪声；
- 快艇在水面上形成的 V 形**艏波**；
- **切伦科夫辐射**：带电粒子在水或玻璃中比那里的光还快时发出的光。
锥面随波源移动，所以沿途都会听到声爆，多普勒公式也不再适用。

> **注意。** 没有东西能比真空中的光快；切伦科夫辐射要在光速较小（$c/n$）的介质中才会出现。`,
  ),
  shockBank,
  t("Ask whether the source is faster than its waves, and where the cone is.", "想一想波源是否比波快，锥面在哪里。"),
);

/** shockWavesAndSonicBooms is the topic of shock waves from sources faster than their waves. */
export const shockWavesAndSonicBooms: TopicDef = {
  id: "shock-waves-and-sonic-booms",
  title: t("Shock Waves and Sonic Booms", "激波与声爆"),
  summary: t(
    "Relate the half-angle of a Mach cone to the Mach number, find when and where a sonic boom is heard, and recognise shock waves of sound, water and light.",
    "由马赫数求马赫锥的半顶角，求何时何地听到声爆，认识声音、水波和光的激波。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["doppler-effect"],
  encompasses: [],
  intro: t(
    `As a source of sound speeds up towards the speed of sound, the waves in front crowd closer and closer. Past it, the source outruns its own sound, and the wavefronts pile up on a cone that drags behind it: a shock wave.

The cone's angle tells the speed, its sweep across the ground is the sonic boom, and the same geometry draws the wake of a speedboat and the blue glow of a nuclear reactor.`,
    `声源加速接近声速时，前方的波越挤越密。超过声速后，声源跑到自己的声音前面，波面叠在拖在后面的锥面上：这就是激波。

锥的角度告诉我们速度，锥面扫过地面就是声爆；同样的几何还画出了快艇的尾迹和核反应堆的蓝光。`,
  ),
  knowledgePoints: [machKP, boomKP, shockKP],
};

// Gyroscopic precession

const g98 = 9.8;
const gyroCases: readonly {
  readonly m: number;
  readonly R: number;
  readonly r: number;
  readonly rps: number;
  readonly ask: "rate" | "period";
}[] = [
  { m: 0.2, R: 4, r: 5, rps: 30, ask: "rate" },
  { m: 0.5, R: 6, r: 8, rps: 20, ask: "period" },
  { m: 1, R: 10, r: 12, rps: 15, ask: "rate" },
  { m: 0.3, R: 5, r: 6, rps: 40, ask: "period" },
  { m: 2, R: 15, r: 20, rps: 10, ask: "rate" },
  { m: 0.15, R: 3, r: 4, rps: 50, ask: "period" },
  { m: 0.8, R: 8, r: 10, rps: 25, ask: "rate" },
  { m: 1.5, R: 12, r: 15, rps: 12, ask: "period" },
  { m: 0.4, R: 5, r: 7, rps: 35, ask: "rate" },
  { m: 3, R: 20, r: 25, rps: 8, ask: "period" },
  { m: 0.6, R: 7, r: 9, rps: 18, ask: "rate" },
  { m: 0.25, R: 4, r: 6, rps: 45, ask: "period" },
];

/** gyroFigure draws a spinning disc on an axle whose end rests on a pivot, with the lever arm r. */
const gyroFigure = (R: number, r: number): Figure => {
  const s = Math.min(220 / r, 95 / R, 9);
  const [px, py] = [60, 120];
  const cx = px + r * s;
  const h = R * s;
  return fig(
    svg(
      360,
      260,
      [
        seg(px - 20, py + 110, px + 20, py + 110),
        `<polygon points="${px},${py} ${px - 12},${py + 110} ${px + 12},${py + 110}" fill="currentColor" fill-opacity="0.1"/>`,
        seg(px, py, cx + 30, py, ' stroke-width="3"'),
        `<ellipse cx="${r2(cx)}" cy="${py}" rx="10" ry="${r2(h)}" fill="currentColor" fill-opacity="0.08"/>`,
        seg(px, py + 18, cx, py + 18, ' stroke-width="1"'),
        seg(px, py + 13, px, py + 23, ' stroke-width="1"'),
        seg(cx, py + 13, cx, py + 23, ' stroke-width="1"'),
        label((px + cx) / 2, py + 34, "r"),
        arrowTo(cx + 14, py, cx + 14, py + 60, "action"),
        label(cx + 22, py + 60, "mg", "start"),
      ].join(""),
    ),
    `A spinning disc on a light horizontal axle; one end of the axle rests on a pivot, the disc's centre a distance r from it, with its weight mg acting downward at the disc.`,
    `轻质水平轴上的转动圆盘；轴的一端支在支点上，圆盘中心离支点 r，重力 mg 作用在圆盘上竖直向下。`,
  );
};

const gyroKP: KnowledgePointDef = {
  id: "precession-rate-of-a-gyroscope",
  title: t("The precession rate of a gyroscope", "陀螺仪的进动角速度"),
  explanation: t(
    `A disc spinning fast with angular momentum $L = I\\omega$, its axle resting on a pivot, does not fall. Gravity's torque $\\tau = mgr$ about the pivot is horizontal and perpendicular to $\\vec L$, so it turns $\\vec L$ round instead of shrinking it. In time $dt$ the axle swings through $d\\phi = \\tau\\,dt/L$:
$$\\Omega = \\frac{d\\phi}{dt} = \\frac{mgr}{I\\omega},\\qquad T = \\frac{2\\pi}{\\Omega}.$$
For a uniform disc of radius $R$, $I = \\tfrac12 mR^2$. Convert revolutions per second to rad/s with $\\omega = 2\\pi f$.

> **Watch out.** The faster the spin, the **slower** the precession: $\\Omega \\propto 1/\\omega$.`,
    `高速转动的圆盘，角动量 $L = I\\omega$，轴的一端支在支点上，它不会倒下。重力对支点的力矩 $\\tau = mgr$ 沿水平方向且垂直于 $\\vec L$，所以它使 $\\vec L$ 转向而不使它变小。在 $dt$ 时间内轴转过 $d\\phi = \\tau\\,dt/L$：
$$\\Omega = \\frac{d\\phi}{dt} = \\frac{mgr}{I\\omega},\\qquad T = \\frac{2\\pi}{\\Omega}$$
半径为 $R$ 的均匀圆盘 $I = \\tfrac12 mR^2$。转速换算成角速度：$\\omega = 2\\pi f$。

> **注意。** 自转越快，进动越**慢**：$\\Omega \\propto 1/\\omega$。`,
  ),
  generate(rng) {
    const c = rng.cycle(gyroCases);
    const [R, r] = [c.R / 100, c.r / 100];
    const I = 0.5 * c.m * R * R;
    const w = 2 * Math.PI * c.rps;
    const Om = (c.m * g98 * r) / (I * w);
    const base = t(
      `A uniform disc of mass $${c.m}\\ \\mathrm{kg}$ and radius $${c.R}\\ \\mathrm{cm}$ spins at $${c.rps}$ revolutions per second on a light horizontal axle. One end of the axle rests on a pivot $${c.r}\\ \\mathrm{cm}$ from the disc's centre. Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
      `质量 $${c.m}\\ \\mathrm{kg}$、半径 $${c.R}\\ \\mathrm{cm}$ 的均匀圆盘装在轻质水平轴上，每秒转 $${c.rps}$ 圈。轴的一端支在离圆盘中心 $${c.r}\\ \\mathrm{cm}$ 的支点上。取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
    );
    const figure = gyroFigure(c.R, c.r);
    const sol1 = t(
      `$I = \\tfrac12 mR^2 = ${show(decimal(I), 4)}\\ \\mathrm{kg \\cdot m^2}$, $\\omega = 2\\pi \\times ${c.rps} = ${show(decimal(w), 4)}\\ \\mathrm{rad/s}$, so $\\Omega = \\dfrac{mgr}{I\\omega} = \\dfrac{${c.m} \\times 9.8 \\times ${show(n(r))}}{${show(decimal(I), 4)} \\times ${show(decimal(w), 4)}} = ${show(decimal(Om), 3)}\\ \\mathrm{rad/s}$`,
      `$I = \\tfrac12 mR^2 = ${show(decimal(I), 4)}\\ \\mathrm{kg \\cdot m^2}$，$\\omega = 2\\pi \\times ${c.rps} = ${show(decimal(w), 4)}\\ \\mathrm{rad/s}$，所以 $\\Omega = \\dfrac{mgr}{I\\omega} = \\dfrac{${c.m} \\times 9.8 \\times ${show(n(r))}}{${show(decimal(I), 4)} \\times ${show(decimal(w), 4)}} = ${show(decimal(Om), 3)}\\ \\mathrm{rad/s}$`,
    );
    const check = t(
      `$\\Omega \\ll \\omega$ (${show(decimal(Om), 3)} against ${show(decimal(w), 4)} rad/s), as the slow-precession formula assumes. ✓`,
      `$\\Omega \\ll \\omega$（${show(decimal(Om), 3)} 对 ${show(decimal(w), 4)} rad/s），符合慢进动公式的前提。✓`,
    );
    if (c.ask === "rate") {
      const ans = decimal(Om);
      return {
        ...quantityProblem({
          prompt: t(`${base.en} What is its angular velocity of precession?`, `${base["zh-CN"]}它的进动角速度是多少？`),
          answer: ans,
          unit: "rad/s",
          mistakes: [
            {
              value: decimal((c.m * g98 * r) / (I * c.rps)),
              why: t("Convert the spin to rad/s: $\\omega = 2\\pi f$.", "转速要换算成角速度：$\\omega = 2\\pi f$。"),
            },
            {
              value: decimal((c.m * g98 * r) / (c.m * R * R * w)),
              why: t("A uniform disc has $I = \\tfrac12 mR^2$.", "均匀圆盘的 $I = \\tfrac12 mR^2$。"),
            },
            {
              value: decimal((c.m * g98 * R) / (I * w)),
              why: t("The lever arm is the distance from the pivot to the disc's centre.", "力臂是支点到圆盘中心的距离。"),
            },
          ],
          solution: withCheck(t(`${sol1.en}.`, `${sol1["zh-CN"]}。`), check),
        }),
        figure,
      };
    }
    const T = (2 * Math.PI) / Om;
    const ans = decimal(T);
    return {
      ...quantityProblem({
        prompt: t(`${base.en} How long does the axle take to swing once round the pivot?`, `${base["zh-CN"]}轴绕支点转一圈要多长时间？`),
        answer: ans,
        unit: "s",
        mistakes: [
          {
            value: decimal(Om),
            why: t("That is $\\Omega$ in rad/s; the period is $2\\pi/\\Omega$.", "那是 $\\Omega$（rad/s），周期是 $2\\pi/\\Omega$。"),
          },
          {
            value: decimal((2 * Math.PI * I * c.rps) / (c.m * g98 * r)),
            why: t("Convert the spin to rad/s: $\\omega = 2\\pi f$.", "转速要换算成角速度：$\\omega = 2\\pi f$。"),
          },
          {
            value: decimal((2 * Math.PI * c.m * R * R * w) / (c.m * g98 * r)),
            why: t("A uniform disc has $I = \\tfrac12 mR^2$.", "均匀圆盘的 $I = \\tfrac12 mR^2$。"),
          },
        ],
        solution: withCheck(
          t(`${sol1.en}, and $T = 2\\pi/\\Omega = ${qty(ans, "s", 3)}$.`, `${sol1["zh-CN"]}，$T = 2\\pi/\\Omega = ${qty(ans, "s", 3)}$。`),
          check,
        ),
      }),
      figure,
    };
  },
};

const precessBank: readonly Situation[] = [
  {
    q: t("Why does a fast-spinning gyroscope supported at one end of its axle not fall?", "一端支起的高速转动陀螺仪为什么不倒？"),
    a: t(
      "Gravity's torque turns the direction of its angular momentum sideways instead of tipping it down",
      "重力矩使角动量的方向侧向转动，而不是使它向下倒",
    ),
    wrong: [
      {
        text: t("Spinning cancels its weight", "转动抵消了重力"),
        why: t("The pivot still holds up its full weight.", "支点仍承受全部重力。"),
      },
      { text: t("Air pressure under the disc holds it up", "盘下的气压托住了它"), why: t("It works in a vacuum too.", "在真空中也一样。") },
    ],
    reason: t(
      "$d\\vec L = \\vec\\tau\\,dt$ is **horizontal**, perpendicular to $\\vec L$: the axle swings round, it does not drop.",
      "$d\\vec L = \\vec\\tau\\,dt$ 沿**水平**方向，垂直于 $\\vec L$：轴在水平面内转动，而不下落。",
    ),
  },
  {
    q: t("A gyroscope's spin is doubled. What happens to its precession rate?", "陀螺仪的自转角速度加倍。进动角速度怎样变化？"),
    a: t("It halves", "减半"),
    wrong: [
      {
        text: t("It doubles", "加倍"),
        why: t("$\\Omega = mgr/I\\omega$ falls as $\\omega$ grows.", "$\\Omega = mgr/I\\omega$ 随 $\\omega$ 增大而减小。"),
      },
      { text: t("It is unchanged", "不变"), why: t("A larger $L$ turns more slowly.", "角动量越大，转向越慢。") },
    ],
    reason: t("The same torque turns a **larger** $\\vec L$ through a smaller angle.", "同样的力矩使**更大**的 $\\vec L$ 转过更小的角度。"),
  },
  {
    q: t(
      "The disc is moved farther from the pivot along the axle. What happens to the precession rate?",
      "把圆盘沿轴移到离支点更远处。进动角速度怎样变化？",
    ),
    a: t("It increases", "增大"),
    wrong: [
      { text: t("It decreases", "减小"), why: t("The torque $mgr$ grows with $r$.", "力矩 $mgr$ 随 $r$ 增大。") },
      { text: t("It is unchanged", "不变"), why: t("The lever arm changed.", "力臂变了。") },
    ],
    reason: t(
      "$\\Omega = mgr/I\\omega$: a longer lever arm, a larger torque, **faster** precession.",
      "$\\Omega = mgr/I\\omega$：力臂越长，力矩越大，进动**越快**。",
    ),
  },
  {
    q: t("What happens as the gyroscope slows down through friction?", "陀螺仪因摩擦逐渐变慢，会发生什么？"),
    a: t("It precesses faster and faster, and finally tips over", "进动越来越快，最后倒下"),
    wrong: [
      {
        text: t("It precesses more slowly", "进动越来越慢"),
        why: t("A smaller $\\omega$ means a faster $\\Omega$.", "$\\omega$ 减小，$\\Omega$ 增大。"),
      },
      {
        text: t("Nothing changes until it stops", "直到停转前没有变化"),
        why: t("$\\Omega$ depends on the spin.", "$\\Omega$ 取决于自转。"),
      },
    ],
    reason: t(
      "As $L$ shrinks, the slow-precession picture fails and gravity **wins**.",
      "$L$ 变小后，慢进动的图景不再成立，重力最终**占了上风**。",
    ),
  },
  {
    q: t("In which direction does the axle swing?", "轴向哪个方向转动？"),
    a: t("In the direction of the torque $\\vec r \\times m\\vec g$", "沿力矩 $\\vec r \\times m\\vec g$ 的方向"),
    wrong: [
      {
        text: t("Straight down, the way gravity pulls", "竖直向下，沿重力方向"),
        why: t("$\\vec L$ changes along $\\vec\\tau$, not along the force.", "$\\vec L$ 沿 $\\vec\\tau$ 方向变化，不沿力的方向。"),
      },
      { text: t("Opposite to the torque", "与力矩方向相反"), why: t("$d\\vec L = \\vec\\tau\\,dt$.", "$d\\vec L = \\vec\\tau\\,dt$。") },
    ],
    reason: t(
      "The tip of $\\vec L$ moves along $\\vec\\tau$, which is **horizontal**.",
      "$\\vec L$ 的末端沿 $\\vec\\tau$ 移动，$\\vec\\tau$ 沿**水平**方向。",
    ),
  },
  {
    q: t("If the disc's spin is reversed, what happens to the precession?", "圆盘反向自转，进动怎样变化？"),
    a: t("It goes round the other way at the same rate", "以同样的角速度反向进动"),
    wrong: [
      { text: t("It stops", "停止"), why: t("The torque still turns $\\vec L$.", "力矩仍使 $\\vec L$ 转向。") },
      {
        text: t("It goes the same way", "方向不变"),
        why: t("$\\vec L$ now points the other way along the axle.", "$\\vec L$ 现在沿轴指向另一边。"),
      },
    ],
    reason: t(
      "$\\vec\\tau$ is the same, but $\\vec L$ is reversed, so the axle swings the **other way** round.",
      "$\\vec\\tau$ 不变，$\\vec L$ 反向，所以轴**反向**转动。",
    ),
  },
  {
    q: t("Why does the Earth's axis precess once every 26 000 years?", "为什么地轴每 26000 年进动一周？"),
    a: t(
      "The Sun and Moon pull on its equatorial bulge, giving a torque on the spinning Earth",
      "太阳和月球对赤道隆起部分的引力，对自转的地球产生力矩",
    ),
    wrong: [
      {
        text: t("The Earth's orbit is an ellipse", "地球轨道是椭圆"),
        why: t("The cause is a torque on the bulge.", "原因是作用在隆起部分的力矩。"),
      },
      { text: t("The Earth is slowing down", "地球自转在变慢"), why: t("Precession needs a torque.", "进动需要力矩。") },
    ],
    reason: t(
      "A torque on a spinning body makes it **precess**; the huge $L$ of the Earth makes it slow.",
      "力矩作用在转动物体上使它**进动**；地球的角动量很大，所以进动很慢。",
    ),
  },
  {
    q: t("Why is a moving bicycle easier to keep upright than a still one?", "为什么行驶的自行车比静止的更容易保持直立？"),
    a: t(
      "Among other effects, the spinning wheels' angular momentum makes a tilt turn the front wheel, steering under the fall",
      "原因之一是转动的车轮有角动量，车身倾斜会使前轮转向，把车扶正",
    ),
    wrong: [
      { text: t("The wheels become lighter", "车轮变轻了"), why: t("Their weight is unchanged.", "车轮重力不变。") },
      { text: t("Air holds the bicycle up", "空气把车托住"), why: t("Air resistance does not hold it up.", "空气阻力不会托住它。") },
    ],
    reason: t("Gyroscopic **precession** of the front wheel helps steer it into the lean.", "前轮的陀螺**进动**帮助它向倾斜的一侧转向。"),
  },
  {
    q: t("What does a torque do to a non-spinning disc on the same pivot?", "同样支起的不转动圆盘，力矩对它产生什么效果？"),
    a: t("It simply falls", "它直接倒下"),
    wrong: [
      {
        text: t("It precesses slowly", "缓慢进动"),
        why: t("With no spin there is no $\\vec L$ to turn.", "没有自转，就没有可以转向的 $\\vec L$。"),
      },
      { text: t("It stays level", "保持水平"), why: t("Nothing balances the torque.", "没有东西平衡这个力矩。") },
    ],
    reason: t(
      "Starting from $L = 0$, $d\\vec L = \\vec\\tau\\,dt$ builds a rotation that **tips** it.",
      "从 $L = 0$ 开始，$d\\vec L = \\vec\\tau\\,dt$ 形成使它**倾倒**的转动。",
    ),
  },
  {
    q: t(
      "Why do spacecraft use spinning wheels or gyroscopes to point their instruments?",
      "为什么航天器用转动的飞轮或陀螺仪来使仪器保持指向？",
    ),
    a: t("A fast-spinning wheel keeps its axis fixed unless a torque acts", "高速转动的飞轮在没有力矩时保持轴的方向不变"),
    wrong: [
      { text: t("They make the craft heavier", "使航天器更重"), why: t("Mass is not the point.", "关键不在质量。") },
      { text: t("They push against the air", "推动空气"), why: t("There is no air in space.", "太空中没有空气。") },
    ],
    reason: t(
      "With no torque, $\\vec L$ is **conserved**, in direction as well as size.",
      "没有力矩时，$\\vec L$ 的大小和方向都**守恒**。",
    ),
  },
  {
    q: t("A gyroscope's axle is supported at its centre of mass. What does it do?", "陀螺仪的轴在质心处支起。它会怎样？"),
    a: t("It keeps its axis fixed and does not precess", "轴的方向保持不变，不进动"),
    wrong: [
      { text: t("It precesses quickly", "快速进动"), why: t("Gravity has no torque about the centre of mass.", "重力对质心没有力矩。") },
      { text: t("It falls", "倒下"), why: t("It is balanced.", "它是平衡的。") },
    ],
    reason: t(
      "With $r = 0$ the torque is zero and $\\vec L$ stays **constant**, the principle of a gyrocompass.",
      "$r = 0$ 时力矩为零，$\\vec L$ 保持**不变**，这是陀螺罗盘的原理。",
    ),
  },
  {
    q: t("Does the precession rate depend on the angle the axle makes with the horizontal?", "进动角速度与轴和水平面的夹角有关吗？"),
    a: t(
      "No: tilting changes the torque and the horizontal part of $L$ by the same factor",
      "无关：倾斜时力矩和 $L$ 的水平分量按同样的比例变化",
    ),
    wrong: [
      {
        text: t("Yes, it is fastest when the axle is horizontal", "有关，轴水平时最快"),
        why: t("Both change by $\\cos$ of the tilt.", "二者都乘以倾角的余弦。"),
      },
      { text: t("Yes, it stops when tilted up", "有关，向上倾斜时停止"), why: t("It still precesses.", "它仍然进动。") },
    ],
    reason: t(
      "$\\tau = mgr\\sin\\alpha$ and $L_\\perp = L\\sin\\alpha$, so $\\Omega = mgr/I\\omega$ for **any** tilt.",
      "$\\tau = mgr\\sin\\alpha$，$L_\\perp = L\\sin\\alpha$，所以对**任何**倾角 $\\Omega = mgr/I\\omega$。",
    ),
  },
];

const precessKP = bankKP(
  "why-a-gyroscope-precesses",
  t("Why a gyroscope precesses", "陀螺仪为什么进动"),
  t(
    `Torque changes angular momentum as force changes momentum: $d\\vec L = \\vec\\tau\\,dt$. When $\\vec\\tau$ is perpendicular to $\\vec L$, it changes the **direction** of $\\vec L$, not its size, just as a centripetal force turns a velocity. So a spinning top or gyroscope swings round, **precesses**, instead of falling, at $\\Omega = \\tau/L$.
- More spin, slower precession; more torque, faster precession.
- With no torque, $\\vec L$ keeps its direction: gyroscopes hold spacecraft and compasses steady.

> **Watch out.** The axle moves in the direction of the **torque**, sideways, not in the direction of the force of gravity.`,
    `力矩改变角动量，就像力改变动量：$d\\vec L = \\vec\\tau\\,dt$。当 $\\vec\\tau$ 垂直于 $\\vec L$ 时，它改变的是 $\\vec L$ 的**方向**而不是大小，就像向心力使速度转向一样。所以转动的陀螺或陀螺仪不会倒下，而是以 $\\Omega = \\tau/L$ 绕竖直轴转动，即**进动**。
- 自转越快，进动越慢；力矩越大，进动越快。
- 没有力矩时，$\\vec L$ 保持方向不变：陀螺仪使航天器和罗盘保持稳定。

> **注意。** 轴沿**力矩**的方向移动，即侧向，而不是沿重力的方向。`,
  ),
  precessBank,
  t("Ask which way the torque points and how large the angular momentum is.", "想一想力矩指向哪里，角动量有多大。"),
);

const spinCases: readonly { readonly m: number; readonly r: number; readonly I: string; readonly T: number }[] = [
  { m: 0.5, r: 10, I: "0.002", T: 4 },
  { m: 1, r: 15, I: "0.005", T: 6 },
  { m: 0.2, r: 6, I: "0.0004", T: 3 },
  { m: 2, r: 20, I: "0.02", T: 5 },
  { m: 0.3, r: 8, I: "0.0006", T: 2.5 },
  { m: 1.5, r: 12, I: "0.009", T: 8 },
  { m: 0.8, r: 10, I: "0.003", T: 5 },
  { m: 0.4, r: 5, I: "0.0008", T: 4.5 },
  { m: 2.5, r: 25, I: "0.04", T: 10 },
  { m: 0.6, r: 9, I: "0.0015", T: 3.5 },
  { m: 1.2, r: 14, I: "0.006", T: 7 },
  { m: 0.25, r: 7, I: "0.0005", T: 2 },
];

const spinKP: KnowledgePointDef = {
  id: "spin-for-a-given-precession",
  title: t("The spin for a given precession", "给定进动所需的自转"),
  explanation: t(
    `Turning $\\Omega = \\dfrac{mgr}{I\\omega}$ round gives the spin a gyroscope needs to precess with period $T$:
$$\\omega = \\frac{mgr}{I\\Omega} = \\frac{mgrT}{2\\pi I}.$$
For example $m = 0.5\\ \\mathrm{kg}$, $r = 0.1\\ \\mathrm{m}$, $I = 0.002\\ \\mathrm{kg \\cdot m^2}$ and $T = 4\\ \\mathrm{s}$ need $\\omega = 0.5 \\times 9.8 \\times 0.1 \\times 4/(2\\pi \\times 0.002) \\approx 156\\ \\mathrm{rad/s}$, about 25 revolutions per second.

> **Watch out.** A **longer** precession period needs a **faster** spin: $\\omega \\propto T$.`,
    `把 $\\Omega = \\dfrac{mgr}{I\\omega}$ 变形，得到陀螺仪以周期 $T$ 进动所需的自转角速度：
$$\\omega = \\frac{mgr}{I\\Omega} = \\frac{mgrT}{2\\pi I}$$
例如 $m = 0.5\\ \\mathrm{kg}$，$r = 0.1\\ \\mathrm{m}$，$I = 0.002\\ \\mathrm{kg \\cdot m^2}$，$T = 4\\ \\mathrm{s}$，需要 $\\omega = 0.5 \\times 9.8 \\times 0.1 \\times 4/(2\\pi \\times 0.002) \\approx 156\\ \\mathrm{rad/s}$，约每秒 25 圈。

> **注意。** 进动周期**越长**，需要的自转**越快**：$\\omega \\propto T$。`,
  ),
  generate(rng) {
    const c = rng.cycle(spinCases);
    const r = c.r / 100;
    const I = Number(c.I);
    const w = (c.m * g98 * r * c.T) / (2 * Math.PI * I);
    const ans = decimal(w);
    return quantityProblem({
      prompt: t(
        `A gyroscope of mass $${c.m}\\ \\mathrm{kg}$ and moment of inertia $${c.I}\\ \\mathrm{kg \\cdot m^2}$ about its axle rests on a pivot $${c.r}\\ \\mathrm{cm}$ from its centre of mass, its axle horizontal. At what angular velocity must it spin to precess once every $${c.T}\\ \\mathrm{s}$? Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
        `质量 $${c.m}\\ \\mathrm{kg}$、对轴的转动惯量 $${c.I}\\ \\mathrm{kg \\cdot m^2}$ 的陀螺仪支在离质心 $${c.r}\\ \\mathrm{cm}$ 的支点上，轴水平。要使它每 $${c.T}\\ \\mathrm{s}$ 进动一周，自转角速度应为多少？取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
      ),
      answer: ans,
      unit: "rad/s",
      mistakes: [
        {
          value: decimal((c.m * g98 * r) / (I * c.T)),
          why: t("$\\Omega = 2\\pi/T$, and $\\omega$ grows with $T$.", "$\\Omega = 2\\pi/T$，$\\omega$ 随 $T$ 增大。"),
        },
        {
          value: decimal((c.m * g98 * r * c.T) / I),
          why: t("$\\Omega = 2\\pi/T$: include the $2\\pi$.", "$\\Omega = 2\\pi/T$：要有 $2\\pi$。"),
        },
        { value: decimal((c.m * g98 * c.r * c.T) / (2 * Math.PI * I)), why: t("Put the lever arm in metres.", "力臂要用米。") },
      ],
      solution: withCheck(
        t(
          `$\\Omega = 2\\pi/${c.T} = ${show(decimal((2 * Math.PI) / c.T), 4)}\\ \\mathrm{rad/s}$, so $\\omega = \\dfrac{mgr}{I\\Omega} = \\dfrac{${c.m} \\times 9.8 \\times ${show(n(r))}}{${c.I} \\times ${show(decimal((2 * Math.PI) / c.T), 4)}} = ${qty(ans, "rad/s", 3)}$.`,
          `$\\Omega = 2\\pi/${c.T} = ${show(decimal((2 * Math.PI) / c.T), 4)}\\ \\mathrm{rad/s}$，所以 $\\omega = \\dfrac{mgr}{I\\Omega} = \\dfrac{${c.m} \\times 9.8 \\times ${show(n(r))}}{${c.I} \\times ${show(decimal((2 * Math.PI) / c.T), 4)}} = ${qty(ans, "rad/s", 3)}$。`,
        ),
        t(
          `$\\omega \\gg \\Omega$, as the slow-precession formula needs; it is about $${show(decimal(w / (2 * Math.PI)), 3)}$ revolutions per second. ✓`,
          `$\\omega \\gg \\Omega$，符合慢进动公式的前提；约每秒 $${show(decimal(w / (2 * Math.PI)), 3)}$ 圈。✓`,
        ),
      ),
    });
  },
};

/** gyroscopicPrecession is the topic of the precession of a spinning gyroscope under gravity's torque. */
export const gyroscopicPrecession: TopicDef = {
  id: "gyroscopic-precession",
  title: t("Gyroscopic Precession", "陀螺仪的进动"),
  summary: t(
    "Explain precession as torque turning angular momentum, find a gyroscope's precession rate and period, and the spin a given precession needs.",
    "把进动解释为力矩使角动量转向，求陀螺仪的进动角速度和周期，以及给定进动所需的自转。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-momentum-as-a-vector"],
  encompasses: [],
  intro: t(
    `Rest one end of a spinning bicycle wheel's axle on a string and let go: instead of dropping, the wheel stays level and swings slowly round. It looks like a trick, but it is just $d\\vec L = \\vec\\tau\\,dt$ with the torque at right angles to the angular momentum.

The same rule turns tops and gyroscopes, keeps spacecraft pointing, and makes the Earth's axis trace a circle in the sky over 26 000 years.`,
    `把转动的自行车轮的轴一端搭在绳上，然后松手：车轮不会掉下，而是保持水平，慢慢绕着转。看上去像魔术，其实只是 $d\\vec L = \\vec\\tau\\,dt$，而力矩与角动量垂直。

同样的规律使陀螺和陀螺仪转动，使航天器保持指向，也使地轴在 26000 年里在天空中画出一个圆。`,
  ),
  knowledgePoints: [gyroKP, precessKP, spinKP],
};

// Tides and tidal forces

const Gc = n("6.67e-11");

const stretchCases: readonly {
  readonly body: "moon" | "sun" | "earth" | "ns" | "bh" | "jupiter";
  readonly d: string;
  readonly who: "earth" | "person" | "moonlet";
}[] = [
  { body: "moon", d: "1.28e7", who: "earth" },
  { body: "sun", d: "1.28e7", who: "earth" },
  { body: "ns", d: "2", who: "person" },
  { body: "jupiter", d: "3e3", who: "moonlet" },
  { body: "bh", d: "2", who: "person" },
  { body: "earth", d: "2", who: "person" },
  { body: "moon", d: "2", who: "person" },
  { body: "jupiter", d: "5e3", who: "moonlet" },
  { body: "ns", d: "1.8", who: "person" },
  { body: "earth", d: "1.8", who: "person" },
  { body: "bh", d: "1.6", who: "person" },
  { body: "sun", d: "2", who: "person" },
];
const bodies = {
  moon: { en: "the Moon", zh: "月球", M: "7.35e22", r: "3.84e8", rEn: "the Moon–Earth distance", rZh: "月地距离" },
  sun: { en: "the Sun", zh: "太阳", M: "1.99e30", r: "1.5e11", rEn: "the Sun–Earth distance", rZh: "日地距离" },
  ns: { en: "a neutron star", zh: "中子星", M: "2.8e30", r: "1e6", rEn: "a distance", rZh: "距离" },
  jupiter: { en: "Jupiter", zh: "木星", M: "1.9e27", r: "1.5e8", rEn: "a distance", rZh: "距离" },
  bh: { en: "a black hole", zh: "黑洞", M: "2e31", r: "5e5", rEn: "a distance", rZh: "距离" },
  earth: { en: "the Earth", zh: "地球", M: "5.97e24", r: "6.4e6", rEn: "its surface, a distance", rZh: "地面处，距离" },
} as const;
const sciQ = (s: string) => {
  const [m, e] = s.split("e");
  return e === undefined ? (m ?? s) : sci(Number(m), Number(e));
};

const stretchKP: KnowledgePointDef = {
  id: "tidal-stretch-across-a-body",
  title: t("The tidal stretch across a body", "物体两端的潮汐加速度差"),
  explanation: t(
    `Gravity falls off with distance, so a mass $M$ pulls the near side of a body harder than the far side. Across a length $d$ along the line to $M$, at distance $r \\gg d$, the difference in gravitational acceleration is
$$\\Delta a \\approx \\left|\\frac{d}{dr}\\frac{GM}{r^2}\\right| d = \\frac{2GMd}{r^{3}}.$$
This **tidal** acceleration stretches the body along the line. Across the Earth's diameter it is about $2 \\times 10^{-6}\\ \\mathrm{m/s^2}$ from the Moon, enough to raise the oceans; near a neutron star it would tear a person apart.

> **Watch out.** The tidal effect falls as $1/r^3$, one power faster than gravity itself.`,
    `引力随距离减小，所以质量为 $M$ 的天体对物体近侧的吸引大于远侧。在离 $M$ 距离 $r$（$r \\gg d$）处，沿连线方向长度为 $d$ 的物体两端引力加速度之差为
$$\\Delta a \\approx \\left|\\frac{d}{dr}\\frac{GM}{r^2}\\right| d = \\frac{2GMd}{r^{3}}$$
这个**潮汐**加速度沿连线方向拉伸物体。月球在地球直径两端产生的约为 $2 \\times 10^{-6}\\ \\mathrm{m/s^2}$，足以掀起海潮；在中子星附近，它能把人撕裂。

> **注意。** 潮汐效应按 $1/r^3$ 减小，比引力本身多一个幂次。`,
  ),
  generate(rng) {
    const c = rng.cycle(stretchCases);
    const B = bodies[c.body];
    const [M, r, d] = [n(B.M), n(B.r), n(c.d)];
    const ans = n(2).mul(Gc).mul(M).mul(d).div(r.pow(3));
    const who =
      c.who === "earth"
        ? t("across the Earth's diameter", "地球直径两端")
        : c.who === "person"
          ? t(
              `between the head and feet of a person $${c.d}\\ \\mathrm{m}$ tall, lying along the line to it`,
              `沿连线方向躺着的身高 $${c.d}\\ \\mathrm{m}$ 的人的头和脚之间`,
            )
          : t(
              `across a small moon $${Number(c.d) / 1000}\\ \\mathrm{km}$ across`,
              `直径 $${Number(c.d) / 1000}\\ \\mathrm{km}$ 的小卫星两端`,
            );
    const dTxt = c.who === "earth" ? t(` (diameter $${sciQ(c.d)}\\ \\mathrm{m}$)`, `（直径 $${sciQ(c.d)}\\ \\mathrm{m}$）`) : t("", "");
    return quantityProblem({
      prompt: t(
        `${B.en[0]?.toUpperCase()}${B.en.slice(1)} has mass $${sciQ(B.M)}\\ \\mathrm{kg}$. At ${B.rEn} $${sciQ(B.r)}\\ \\mathrm{m}$ from its centre, what is the difference in its gravitational acceleration ${who.en}${dTxt.en}? Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.`,
        `${B.zh}的质量为 $${sciQ(B.M)}\\ \\mathrm{kg}$。在${B.rZh} $${sciQ(B.r)}\\ \\mathrm{m}$ 处，它对${who["zh-CN"]}${dTxt["zh-CN"]}产生的引力加速度之差是多少？取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。`,
      ),
      answer: ans,
      unit: "m/s^2",
      mistakes: [
        {
          value: ans.div(n(2)),
          why: t("Differentiating $1/r^2$ gives a factor 2: $\\Delta a = 2GMd/r^3$.", "对 $1/r^2$ 求导得因子 2：$\\Delta a = 2GMd/r^3$。"),
        },
        {
          value: Gc.mul(M).div(r.pow(2)),
          why: t(
            "That is the gravitational acceleration itself, not the difference across the body.",
            "那是引力加速度本身，不是两端之差。",
          ),
        },
        {
          value: n(2).mul(Gc).mul(M).mul(d).div(r.pow(2)),
          why: t("The tidal acceleration goes as $1/r^3$.", "潮汐加速度与 $1/r^3$ 成正比。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\Delta a = \\dfrac{2GMd}{r^3} = \\dfrac{2 \\times 6.67 \\times 10^{-11} \\times ${sciQ(B.M)} \\times ${sciQ(c.d)}}{(${sciQ(B.r)})^3} = ${qty(ans, "m/s^2", 3)}$.`,
          `$\\Delta a = \\dfrac{2GMd}{r^3} = \\dfrac{2 \\times 6.67 \\times 10^{-11} \\times ${sciQ(B.M)} \\times ${sciQ(c.d)}}{(${sciQ(B.r)})^3} = ${qty(ans, "m/s^2", 3)}$。`,
        ),
        t(
          `It is $2d/r = ${show(n(2).mul(d).div(r), 3)}$ of the acceleration $GM/r^2 = ${show(Gc.mul(M).div(r.pow(2)), 3)}\\ \\mathrm{m/s^2}$, small since $d \\ll r$. ✓`,
          `它是引力加速度 $GM/r^2 = ${show(Gc.mul(M).div(r.pow(2)), 3)}\\ \\mathrm{m/s^2}$ 的 $2d/r = ${show(n(2).mul(d).div(r), 3)}$ 倍，因为 $d \\ll r$ 所以很小。✓`,
        ),
      ),
    });
  },
};

const compareCases: readonly { readonly ask: "moonsun" | "closer" | "gravity"; readonly k: number }[] = [
  { ask: "moonsun", k: 0 },
  { ask: "closer", k: 2 },
  { ask: "gravity", k: 0 },
  { ask: "closer", k: 0.5 },
  { ask: "moonsun", k: 1 },
  { ask: "closer", k: 3 },
  { ask: "gravity", k: 1 },
  { ask: "closer", k: 1.5 },
  { ask: "moonsun", k: 2 },
  { ask: "closer", k: 0.8 },
  { ask: "gravity", k: 2 },
  { ask: "closer", k: 4 },
];
const msData = [
  { Mm: "7.35e22", rm: "3.84e8", Ms: "1.99e30", rs: "1.5e11" },
  { Mm: "7.35e22", rm: "3.6e8", Ms: "1.99e30", rs: "1.47e11" },
  { Mm: "7.35e22", rm: "4.05e8", Ms: "1.99e30", rs: "1.52e11" },
];

const compareKP: KnowledgePointDef = {
  id: "tides-from-the-moon-and-the-sun",
  title: t("Tides from the Moon and the Sun", "月球和太阳引起的潮汐"),
  explanation: t(
    `Since the tidal acceleration is $2GMd/r^3$, two sources compare by $M/r^3$:
$$\\frac{\\Delta a_{\\text{Moon}}}{\\Delta a_{\\text{Sun}}} = \\frac{M_{\\text{Moon}}}{M_{\\text{Sun}}}\\left(\\frac{r_{\\text{Sun}}}{r_{\\text{Moon}}}\\right)^{3} \\approx 2.2.$$
The Sun pulls on the Earth about 180 times harder than the Moon, yet the Moon raises the larger tides, because it is so much **closer**. Bringing a source $k$ times closer multiplies its tidal effect by $k^3$.

> **Watch out.** Compare tides with $M/r^3$, not with the gravitational pull $M/r^2$.`,
    `潮汐加速度为 $2GMd/r^3$，所以比较两个天体要比较 $M/r^3$：
$$\\frac{\\Delta a_{\\text{月}}}{\\Delta a_{\\text{日}}} = \\frac{M_{\\text{月}}}{M_{\\text{日}}}\\left(\\frac{r_{\\text{日}}}{r_{\\text{月}}}\\right)^{3} \\approx 2.2$$
太阳对地球的引力约为月球的 180 倍，但引起的潮汐却比月球小，因为月球**近**得多。天体距离缩小为原来的 $1/k$，潮汐效应变为 $k^3$ 倍。

> **注意。** 比较潮汐要用 $M/r^3$，不是引力的 $M/r^2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(compareCases);
    if (c.ask === "closer") {
      const ans = decimal(c.k ** 3);
      const kTxt =
        c.k >= 1
          ? t(`${c.k} times closer`, `距离变为原来的 $1/${c.k}$`)
          : t(`$${1 / c.k}$ times farther away`, `距离变为原来的 $${1 / c.k}$ 倍`);
      return quantityProblem({
        prompt: t(
          `A moon is moved ${kTxt.en} to its planet. By what factor does the tidal acceleration it produces across the planet change?`,
          `一颗卫星到行星的${kTxt["zh-CN"]}。它在行星两端产生的潮汐加速度变为原来的多少倍？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          {
            value: decimal(c.k ** 2),
            why: t("That is the factor for gravity itself; tides go as $1/r^3$.", "那是引力本身的倍数；潮汐与 $1/r^3$ 成正比。"),
          },
          { value: decimal(c.k), why: t("The tidal acceleration goes as the cube of $1/r$.", "潮汐加速度与 $1/r$ 的立方成正比。") },
        ],
        solution: withCheck(
          t(
            `$\\Delta a \\propto 1/r^3$, so the factor is $${c.k}^3 = ${show(ans)}$.`,
            `$\\Delta a \\propto 1/r^3$，所以倍数为 $${c.k}^3 = ${show(ans)}$。`,
          ),
          t(
            `${c.k > 1 ? "Closer gives stronger tides" : "Farther gives weaker tides"}, as found. ✓`,
            `${c.k > 1 ? "距离越近潮汐越强" : "距离越远潮汐越弱"}，与结果一致。✓`,
          ),
        ),
      });
    }
    const d = msData[c.k] ?? msData[0];
    if (!d) throw new Error("no data");
    const [Mm, rm, Ms, rs] = [n(d.Mm), n(d.rm), n(d.Ms), n(d.rs)];
    const data = t(
      `The Moon has mass $${sciQ(d.Mm)}\\ \\mathrm{kg}$ at $${sciQ(d.rm)}\\ \\mathrm{m}$ from the Earth; the Sun has mass $${sciQ(d.Ms)}\\ \\mathrm{kg}$ at $${sciQ(d.rs)}\\ \\mathrm{m}$.`,
      `月球质量 $${sciQ(d.Mm)}\\ \\mathrm{kg}$，距地球 $${sciQ(d.rm)}\\ \\mathrm{m}$；太阳质量 $${sciQ(d.Ms)}\\ \\mathrm{kg}$，距地球 $${sciQ(d.rs)}\\ \\mathrm{m}$。`,
    );
    const tidal = Mm.div(Ms).mul(rs.div(rm).pow(3));
    const pull = Ms.div(Mm).mul(rm.div(rs).pow(2));
    if (c.ask === "moonsun") {
      return quantityProblem({
        prompt: t(
          `${data.en} What is the ratio of the Moon's tidal acceleration on the Earth to the Sun's?`,
          `${data["zh-CN"]}月球对地球的潮汐加速度与太阳的之比是多少？`,
        ),
        answer: tidal,
        unit: "",
        mistakes: [
          {
            value: Mm.div(Ms).mul(rs.div(rm).pow(2)),
            why: t("Tides go as $M/r^3$, not $M/r^2$.", "潮汐与 $M/r^3$ 成正比，不是 $M/r^2$。"),
          },
          { value: n(1).div(tidal), why: t("That is the Sun's over the Moon's.", "那是太阳与月球之比。") },
        ],
        solution: withCheck(
          t(
            `$\\dfrac{M_{\\text{Moon}}}{M_{\\text{Sun}}}\\left(\\dfrac{r_{\\text{Sun}}}{r_{\\text{Moon}}}\\right)^3 = ${show(Mm.div(Ms), 3)} \\times ${show(rs.div(rm), 4)}^3 = ${show(tidal, 3)}$.`,
            `$\\dfrac{M_{\\text{月}}}{M_{\\text{日}}}\\left(\\dfrac{r_{\\text{日}}}{r_{\\text{月}}}\\right)^3 = ${show(Mm.div(Ms), 3)} \\times ${show(rs.div(rm), 4)}^3 = ${show(tidal, 3)}$。`,
          ),
          t(
            `The Moon's tides are larger, though the Sun's pull is $${show(pull, 3)}$ times the Moon's. ✓`,
            `月球的潮汐更大，尽管太阳的引力是月球的 $${show(pull, 3)}$ 倍。✓`,
          ),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `${data.en} How many times larger is the Sun's gravitational pull on the Earth than the Moon's?`,
        `${data["zh-CN"]}太阳对地球的引力是月球对地球引力的多少倍？`,
      ),
      answer: pull,
      unit: "",
      mistakes: [
        {
          value: n(1).div(tidal),
          why: t("That compares tides, $M/r^3$; the pull goes as $M/r^2$.", "那是比较潮汐（$M/r^3$）；引力与 $M/r^2$ 成正比。"),
        },
        { value: Ms.div(Mm), why: t("Include the distances: the pull goes as $M/r^2$.", "要考虑距离：引力与 $M/r^2$ 成正比。") },
      ],
      solution: withCheck(
        t(
          `$\\dfrac{M_{\\text{Sun}}}{M_{\\text{Moon}}}\\left(\\dfrac{r_{\\text{Moon}}}{r_{\\text{Sun}}}\\right)^2 = ${show(Ms.div(Mm), 4)} \\times ${show(rm.div(rs), 3)}^2 = ${show(pull, 3)}$.`,
          `$\\dfrac{M_{\\text{日}}}{M_{\\text{月}}}\\left(\\dfrac{r_{\\text{月}}}{r_{\\text{日}}}\\right)^2 = ${show(Ms.div(Mm), 4)} \\times ${show(rm.div(rs), 3)}^2 = ${show(pull, 3)}$。`,
        ),
        t(
          `Yet the tides compare the other way, $${show(tidal, 3)}$ to 1 for the Moon, because of the extra $1/r$. ✓`,
          `但潮汐反过来，月球是太阳的 $${show(tidal, 3)}$ 倍，因为多了一个 $1/r$。✓`,
        ),
      ),
    });
  },
};

const tideBank: readonly Situation[] = [
  {
    q: t("Why are there two high tides a day, not one?", "为什么一天有两次涨潮，而不是一次？"),
    a: t("The ocean bulges both towards the Moon and on the far side, away from it", "海水在朝向月球的一侧和背向月球的一侧都隆起"),
    wrong: [
      {
        text: t("The Sun makes one and the Moon the other", "太阳引起一次，月球引起另一次"),
        why: t("The Moon alone gives two bulges.", "仅月球就产生两个隆起。"),
      },
      { text: t("The Earth wobbles twice a day", "地球每天摆动两次"), why: t("The cause is the tidal stretch.", "原因是潮汐拉伸。") },
    ],
    reason: t(
      "The near side is pulled **more** than the Earth's centre, the far side **less**: both bulge outwards.",
      "近侧受到的吸引比地心**大**，远侧比地心**小**：两侧都向外隆起。",
    ),
  },
  {
    q: t("Why are high tides about 12 h 25 min apart, not exactly 12 h?", "为什么两次涨潮相隔约 12 小时 25 分，而不是正好 12 小时？"),
    a: t(
      "The Moon moves along its orbit, so the Earth takes 24 h 50 min to face it again",
      "月球在轨道上移动，地球要 24 小时 50 分才再次正对月球",
    ),
    wrong: [
      {
        text: t("The oceans are slow to move", "海水移动得慢"),
        why: t("That causes a lag, not this period.", "那会造成延迟，而不是这个周期。"),
      },
      { text: t("The Sun's tide adds 25 minutes", "太阳潮增加了 25 分钟"), why: t("The period follows the Moon.", "周期跟随月球。") },
    ],
    reason: t("Two bulges in one **lunar day** of about 24 h 50 min.", "一个约 24 小时 50 分的**太阴日**中有两个隆起经过。"),
  },
  {
    q: t("When are spring tides, the largest tides, found?", "大潮（潮差最大的潮汐）出现在什么时候？"),
    a: t("At new and full moon, when the Sun and Moon line up with the Earth", "在新月和满月时，日、月、地在一条直线上"),
    wrong: [
      { text: t("Only in spring", "只在春季"), why: t("The name has nothing to do with the season.", "名称与季节无关。") },
      {
        text: t("At first and last quarter", "在上弦月和下弦月时"),
        why: t("Then the bulges are at right angles and partly cancel.", "那时两个隆起互相垂直，部分抵消。"),
      },
    ],
    reason: t("Aligned, the solar and lunar bulges **add**.", "日、月在一条直线上时，两个隆起**叠加**。"),
  },
  {
    q: t("When are neap tides, the smallest tides, found?", "小潮出现在什么时候？"),
    a: t(
      "At first and last quarter, when the Sun and Moon are at right angles as seen from the Earth",
      "在上弦月和下弦月时，从地球看日、月方向互相垂直",
    ),
    wrong: [
      { text: t("At full moon", "满月时"), why: t("Then they line up and add.", "那时二者共线而叠加。") },
      {
        text: t("When the Moon is farthest away", "月球最远时"),
        why: t("That changes tides less than the phase does.", "它对潮汐的影响比月相小。"),
      },
    ],
    reason: t(
      "At right angles the Sun's bulge partly **fills in** the Moon's low water.",
      "垂直时太阳的隆起部分**填补**了月球造成的低潮。",
    ),
  },
  {
    q: t("Why does the Moon always show the same face to the Earth?", "为什么月球总是以同一面朝向地球？"),
    a: t("Tidal friction slowed its spin until it turned once per orbit", "潮汐摩擦使它的自转变慢，直到每公转一周自转一周"),
    wrong: [
      { text: t("It does not spin at all", "它根本不自转"), why: t("It spins once per orbit.", "它每公转一周自转一周。") },
      { text: t("Its far side is too dark to see", "背面太暗看不见"), why: t("The far side is lit at new moon.", "新月时背面是亮的。") },
    ],
    reason: t(
      "The Earth's tidal pull on the Moon's bulge **locked** its rotation to its orbit.",
      "地球对月球隆起的潮汐作用使它的自转与公转**锁定**。",
    ),
  },
  {
    q: t("What happens to a moon that comes too close to a big planet?", "卫星离大行星太近会怎样？"),
    a: t("The tidal stretch can exceed its own gravity and pull it apart into a ring", "潮汐拉伸可能超过它自身的引力，把它撕碎成环"),
    wrong: [
      { text: t("It is pulled in whole", "整个被吸进去"), why: t("Tides act first, stretching it.", "潮汐先起作用，把它拉开。") },
      { text: t("It is pushed away", "被推开"), why: t("Tides do not push it away.", "潮汐不会把它推开。") },
    ],
    reason: t(
      "Inside the **Roche limit**, tidal forces beat self-gravity; Saturn's rings may have formed so.",
      "在**洛希极限**以内，潮汐力胜过自身引力；土星环可能就是这样形成的。",
    ),
  },
  {
    q: t("Why do tides in a cup of tea not show?", "为什么一杯茶里看不到潮汐？"),
    a: t("Tidal acceleration grows with size; across a cup it is far too small", "潮汐加速度随尺度增大；一杯茶太小，潮汐微乎其微"),
    wrong: [
      { text: t("The cup shields the tea", "杯子挡住了引力"), why: t("Gravity is not shielded.", "引力不会被挡住。") },
      { text: t("Tea is too thick", "茶太稠"), why: t("Size, not thickness, matters.", "关键是尺度。") },
    ],
    reason: t(
      "$\\Delta a = 2GMd/r^3$ is proportional to $d$; oceans thousands of km wide are needed.",
      "$\\Delta a = 2GMd/r^3$ 与 $d$ 成正比；要有几千千米宽的海洋才明显。",
    ),
  },
  {
    q: t("Why is the Earth's day getting slowly longer?", "为什么地球的一天在慢慢变长？"),
    a: t("Tidal friction transfers the Earth's spin angular momentum to the Moon's orbit", "潮汐摩擦把地球自转的角动量转移给月球的公转"),
    wrong: [
      { text: t("The Sun is pulling it back", "太阳把它往回拉"), why: t("The main cause is the Moon's tides.", "主要原因是月球的潮汐。") },
      { text: t("The Earth is getting heavier", "地球变重了"), why: t("Its mass is nearly constant.", "地球质量几乎不变。") },
    ],
    reason: t(
      "The tidal bulge is dragged ahead of the Moon; their pull **slows** the Earth and moves the Moon outwards.",
      "潮汐隆起被带到月球前方，它们之间的引力使地球自转**变慢**，月球外移。",
    ),
  },
  {
    q: t(
      "An astronaut falls feet first towards a small black hole. What does she feel first?",
      "宇航员脚朝下落向一个小黑洞。她首先感到什么？",
    ),
    a: t("A stretch from head to feet, growing as she falls", "从头到脚的拉伸，越落越强"),
    wrong: [
      { text: t("Her weight pressing her down", "体重压着她"), why: t("In free fall she is weightless.", "自由下落时她是失重的。") },
      {
        text: t("Nothing at all", "什么也感觉不到"),
        why: t("The difference in pull across her body grows as $1/r^3$.", "身体两端的引力差按 $1/r^3$ 增大。"),
      },
    ],
    reason: t("Free fall cancels the average pull; only the **tidal** difference remains.", "自由下落抵消了平均引力，只剩下**潮汐**差。"),
  },
  {
    q: t("Are the Sun's tides on the Earth smaller or larger than the Moon's?", "太阳在地球上引起的潮汐比月球的大还是小？"),
    a: t("Smaller, about half", "小，约为一半"),
    wrong: [
      {
        text: t("Larger, because the Sun's pull is far stronger", "大，因为太阳的引力强得多"),
        why: t("Tides go as $M/r^3$; the Sun's distance wins.", "潮汐与 $M/r^3$ 成正比，太阳的距离起了决定作用。"),
      },
      { text: t("Exactly equal", "完全相等"), why: t("They differ by about a factor of 2.", "相差约 2 倍。") },
    ],
    reason: t(
      "The extra factor of $1/r$ makes the near Moon the main **tide-raiser**.",
      "多出的 $1/r$ 使近处的月球成为**主要的引潮天体**。",
    ),
  },
  {
    q: t("Why does Jupiter's moon Io have active volcanoes?", "为什么木卫一有活火山？"),
    a: t("Changing tidal stretching by Jupiter flexes and heats its interior", "木星不断变化的潮汐拉伸使它的内部弯曲变形而发热"),
    wrong: [
      { text: t("It is close to the Sun", "它离太阳近"), why: t("It is far from the Sun.", "它离太阳很远。") },
      { text: t("It is made of radioactive rock", "它由放射性岩石组成"), why: t("The main heat is tidal.", "主要热源是潮汐。") },
    ],
    reason: t(
      "**Tidal heating**: the stretch varies around its slightly elliptical orbit.",
      "**潮汐加热**：在稍扁的轨道上，拉伸程度不断变化。",
    ),
  },
  {
    q: t(
      "In a satellite orbiting the Earth, does a loose object stay exactly beside you?",
      "在绕地球运行的卫星里，松开的物体会一直待在你身旁吗？",
    ),
    a: t("Not quite: tidal effects slowly separate objects at different heights", "不完全：潮汐效应会使不同高度的物体慢慢分开"),
    wrong: [
      {
        text: t("Yes, exactly, since everything falls alike", "会，因为一切都同样下落"),
        why: t("Gravity differs slightly across the cabin.", "舱内各处引力略有不同。"),
      },
      { text: t("No, it falls to the floor", "不会，它落到地板上"), why: t("The cabin falls with it.", "舱也在一起下落。") },
    ],
    reason: t(
      "Free fall cancels gravity only at one point; across the cabin a small **tidal** acceleration remains.",
      "自由下落只在一点上抵消引力；在舱内各处仍有微小的**潮汐**加速度。",
    ),
  },
];

const tideKP = bankKP(
  "spring-tides-neap-tides-and-tidal-locking",
  t("Spring tides, neap tides and tidal locking", "大潮、小潮与潮汐锁定"),
  t(
    `The tidal stretch explains much more than the oceans:
- **two bulges**, towards and away from the Moon, give two high tides every 24 h 50 min;
- the Sun's tides are about half the Moon's; they add at new and full moon (**spring tides**) and partly cancel at the quarters (**neap tides**);
- tidal friction has **locked** the Moon's spin to its orbit and slowly lengthens the Earth's day;
- inside the Roche limit tides tear a moon apart; changing tides heat moons such as Io.

> **Watch out.** The far-side bulge is not pushed away; the Earth's centre is pulled towards the Moon **more** than the far ocean is.`,
    `潮汐拉伸能说明的远不止海潮：
- 朝向和背向月球的**两个隆起**，使每 24 小时 50 分出现两次涨潮；
- 太阳潮约为月球潮的一半；新月和满月时二者叠加（**大潮**），上、下弦月时部分抵消（**小潮**）；
- 潮汐摩擦使月球的自转与公转**锁定**，并使地球的一天慢慢变长；
- 在洛希极限以内，潮汐会把卫星撕碎；变化的潮汐使木卫一等卫星发热。

> **注意。** 远侧的隆起不是被推出去的，而是地心受到月球的吸引**比**远侧海水大。`,
  ),
  tideBank,
  t("Ask how the pull differs from one side of the body to the other.", "想一想物体两侧受到的吸引有什么差别。"),
);

/** tidesAndTidalForces is the topic of tidal accelerations and the tides they raise. */
export const tidesAndTidalForces: TopicDef = {
  id: "tides-and-tidal-forces",
  title: t("Tides and Tidal Forces", "潮汐与潮汐力"),
  summary: t(
    "Find the tidal acceleration across a body, compare the tides of the Moon and the Sun, and explain spring and neap tides, tidal locking and the Roche limit.",
    "求物体两端的潮汐加速度，比较月球和太阳的潮汐，解释大潮小潮、潮汐锁定和洛希极限。",
  ),
  strand: "mechanics",
  prerequisites: ["gravitation-with-calculus"],
  encompasses: [],
  intro: t(
    `The Earth falls freely towards the Moon, so on average the Moon's pull is cancelled. What remains is the difference: the near side is pulled a little more than the centre, the far side a little less, and the oceans bulge both ways.

That small difference, falling as the cube of the distance, raises the tides, has locked the Moon's face towards us, and can tear apart a moon that strays too close to its planet.`,
    `地球在向月球自由下落，所以平均来说月球的吸引被抵消了。剩下的是差别：近侧比地心受到的吸引稍大，远侧稍小，海水向两侧隆起。

这个按距离立方减小的微小差别掀起了潮汐，使月球总以同一面朝向我们，还能把离行星太近的卫星撕碎。`,
  ),
  knowledgePoints: [stretchKP, compareKP, tideKP],
};

// Einstein's theory of gravity

const cLight = n("3e8");

const grBank: readonly Situation[] = [
  {
    q: t("What does the principle of equivalence say?", "等效原理说的是什么？"),
    a: t(
      "No experiment in a small closed lab can tell uniform gravity from uniform acceleration",
      "在小的封闭实验室里，任何实验都无法区分均匀引力场和匀加速运动",
    ),
    wrong: [
      {
        text: t("Gravity and electric force are the same thing", "引力和电力是同一种力"),
        why: t("It concerns gravity and acceleration.", "它说的是引力与加速度。"),
      },
      {
        text: t("All objects have equal mass", "所有物体质量相等"),
        why: t("It says they fall alike, whatever their mass.", "它说的是物体不论质量都同样下落。"),
      },
    ],
    reason: t(
      "Because all bodies fall alike, being at rest in gravity is **equivalent** to accelerating upwards in empty space.",
      "因为一切物体同样下落，静止在引力场中与在无引力空间中向上加速是**等效**的。",
    ),
  },
  {
    q: t("In general relativity, why does a planet orbit the Sun?", "在广义相对论中，行星为什么绕太阳运行？"),
    a: t(
      "The Sun curves spacetime, and the planet moves along the straightest path in curved spacetime",
      "太阳使时空弯曲，行星沿弯曲时空中最“直”的路径运动",
    ),
    wrong: [
      {
        text: t("An invisible string holds it", "一根看不见的绳拉着它"),
        why: t("No force acts across space in this picture.", "在这一图景中没有超距作用的力。"),
      },
      { text: t("The Sun's light pushes it round", "太阳光推着它转"), why: t("Light pressure is tiny and outwards.", "光压很小且向外。") },
    ],
    reason: t(
      "Gravity is **geometry**: mass tells spacetime how to curve, spacetime tells mass how to move.",
      "引力是**几何**：物质告诉时空如何弯曲，时空告诉物质如何运动。",
    ),
  },
  {
    q: t("Starlight passing close to the Sun is seen during an eclipse. What is observed?", "日食时观测经过太阳附近的星光。观测到什么？"),
    a: t("The stars appear slightly shifted outwards: light is bent by the Sun", "恒星的位置看上去稍向外偏移：光被太阳弯折"),
    wrong: [
      { text: t("The stars disappear", "恒星消失"), why: t("The light still reaches us, bent.", "光仍然到达我们，只是被弯折。") },
      {
        text: t("Nothing: light has no mass, so gravity cannot affect it", "什么也没有：光没有质量，引力不能影响它"),
        why: t("Light follows curved spacetime too.", "光也沿弯曲的时空传播。"),
      },
    ],
    reason: t(
      "The 1919 eclipse measured the **bending of light**, $1.75''$ at the Sun's edge, as Einstein predicted.",
      "1919 年日食测得**光线偏折**，在太阳边缘为 $1.75''$，与爱因斯坦的预言一致。",
    ),
  },
  {
    q: t("Does a clock at sea level run faster or slower than one on a mountain?", "海平面上的钟比山顶上的钟走得快还是慢？"),
    a: t("Slower: clocks deeper in a gravitational field run slow", "慢：在引力场中位置越低，钟走得越慢"),
    wrong: [
      { text: t("Faster", "快"), why: t("Lower potential means slower time.", "引力势越低，时间越慢。") },
      { text: t("The same", "一样"), why: t("Precise atomic clocks measure the difference.", "精密原子钟能测出差别。") },
    ],
    reason: t(
      "**Gravitational time dilation**, $\\Delta t/t \\approx gh/c^2$, has been measured over a height of 33 cm.",
      "**引力时间延缓**，$\\Delta t/t \\approx gh/c^2$，已在 33 cm 的高度差上测出。",
    ),
  },
  {
    q: t("Why must GPS satellites correct their clocks for general relativity?", "为什么 GPS 卫星的时钟要做广义相对论修正？"),
    a: t(
      "High above the Earth their clocks run fast by about 45 μs a day, which would ruin positions within minutes",
      "在高空，它们的钟每天快约 45 μs，几分钟内就会使定位出错",
    ),
    wrong: [
      { text: t("Because they move faster than light", "因为它们比光快"), why: t("They move at about 4 km/s.", "它们的速度约 4 km/s。") },
      {
        text: t("They need no correction", "不需要修正"),
        why: t("Without it, errors grow by kilometres a day.", "不修正，误差每天增大几千米。"),
      },
    ],
    reason: t(
      "Light travels 300 m in a microsecond, so tiny **time** errors are large **distance** errors.",
      "光在一微秒内传播 300 m，所以微小的**时间**误差就是很大的**距离**误差。",
    ),
  },
  {
    q: t("What is a black hole's event horizon?", "黑洞的事件视界是什么？"),
    a: t("The surface from inside which nothing, not even light, can escape", "从其内部任何东西，连光也逃不出来的界面"),
    wrong: [
      {
        text: t("The solid surface of the black hole", "黑洞的固体表面"),
        why: t("There is no surface there; it is a boundary in spacetime.", "那里没有表面，只是时空中的边界。"),
      },
      { text: t("The distance at which gravity stops", "引力消失的距离"), why: t("Gravity reaches far beyond it.", "引力远远超出它。") },
    ],
    reason: t(
      "For mass $M$ it lies at the **Schwarzschild radius** $R_s = 2GM/c^2$.",
      "质量为 $M$ 时，它位于**史瓦西半径** $R_s = 2GM/c^2$ 处。",
    ),
  },
  {
    q: t("What are gravitational waves?", "什么是引力波？"),
    a: t(
      "Ripples in spacetime that travel at the speed of light, made by accelerating masses",
      "由加速运动的质量产生、以光速传播的时空涟漪",
    ),
    wrong: [
      { text: t("Sound waves in space", "太空中的声波"), why: t("Sound needs a medium; these need none.", "声波需要介质，引力波不需要。") },
      {
        text: t("Ocean tides", "海洋潮汐"),
        why: t("Tides are a static stretch, not a travelling wave.", "潮汐是静态的拉伸，不是传播的波。"),
      },
    ],
    reason: t(
      "LIGO first detected them in 2015 from two **merging black holes**.",
      "2015 年 LIGO 首次探测到来自两个**并合黑洞**的引力波。",
    ),
  },
  {
    q: t(
      "Light climbing out of a star's gravity reaches us. What has happened to it?",
      "光从恒星的引力场中“爬”出来到达我们。它发生了什么变化？",
    ),
    a: t("It is shifted to longer wavelengths: the gravitational redshift", "波长变长：引力红移"),
    wrong: [
      { text: t("It is slowed below $c$", "速度降到 $c$ 以下"), why: t("Locally light always moves at $c$.", "在局部光速总是 $c$。") },
      { text: t("It becomes bluer", "变蓝"), why: t("Climbing out loses energy.", "向外爬升损失能量。") },
    ],
    reason: t(
      "Clocks deep in the well run slow, so the light's frequency is **lower** when it arrives.",
      "引力井深处的钟走得慢，所以光到达时频率**较低**。",
    ),
  },
  {
    q: t("Why did Newton's gravity fail to explain Mercury's orbit exactly?", "为什么牛顿引力理论不能精确解释水星的轨道？"),
    a: t(
      "Its ellipse turns 43 arcseconds a century more than Newton predicts, which general relativity explains",
      "它的椭圆轨道每世纪比牛顿理论的预言多转 43 角秒，广义相对论解释了这一点",
    ),
    wrong: [
      { text: t("Mercury is too small to see", "水星太小看不清"), why: t("Its orbit is measured precisely.", "它的轨道测得很精确。") },
      { text: t("Mercury's orbit is a perfect circle", "水星轨道是正圆"), why: t("It is clearly elliptical.", "它明显是椭圆。") },
    ],
    reason: t(
      "The extra **perihelion precession** was the first success of general relativity.",
      "多出的**近日点进动**是广义相对论的第一个成功。",
    ),
  },
  {
    q: t(
      "An astronaut in a closed rocket feels pressed to the floor. What can she conclude?",
      "封闭火箭里的宇航员感到被压向地板。她能得出什么结论？",
    ),
    a: t(
      "Only that she is either in a gravitational field or accelerating; she cannot tell which",
      "只能说她要么在引力场中，要么在加速，无法区分",
    ),
    wrong: [
      { text: t("That the rocket is on a planet", "火箭在行星上"), why: t("Acceleration would feel the same.", "加速运动的感觉相同。") },
      { text: t("That the rocket is accelerating", "火箭在加速"), why: t("Gravity would feel the same.", "引力的感觉相同。") },
    ],
    reason: t("That is the **equivalence principle**: locally the two are indistinguishable.", "这就是**等效原理**：在局部二者无法区分。"),
  },
  {
    q: t("What is gravitational lensing?", "什么是引力透镜？"),
    a: t(
      "A galaxy or cluster bends light from a more distant source, making arcs or several images",
      "星系或星系团弯折更远处光源的光，形成弧或多个像",
    ),
    wrong: [
      {
        text: t("A telescope lens made of heavy glass", "用重玻璃做的望远镜透镜"),
        why: t("It is a natural effect of mass.", "它是质量产生的自然效应。"),
      },
      { text: t("Light reflected from a planet", "行星反射的光"), why: t("The light is bent, not reflected.", "光是被弯折，不是被反射。") },
    ],
    reason: t(
      "Mass **bends light** like a lens, and astronomers use it to weigh dark matter.",
      "质量像透镜一样**弯折光线**，天文学家用它来“称量”暗物质。",
    ),
  },
  {
    q: t("When does Newton's law of gravity work well?", "牛顿引力定律在什么情况下很好用？"),
    a: t(
      "For weak fields and speeds much less than light, as in most of the solar system",
      "引力场弱、速度远小于光速时，如太阳系的大部分情况",
    ),
    wrong: [
      {
        text: t("Never; it has been replaced", "从来不行，已被取代"),
        why: t("It is an excellent approximation in its range.", "在适用范围内它是极好的近似。"),
      },
      { text: t("Only near black holes", "只在黑洞附近"), why: t("That is where it fails most.", "那正是它失效最严重的地方。") },
    ],
    reason: t(
      "General relativity **reduces to** Newton's law when $GM/rc^2 \\ll 1$.",
      "当 $GM/rc^2 \\ll 1$ 时，广义相对论**化为**牛顿定律。",
    ),
  },
];

const grKP = bankKP(
  "gravity-as-curved-spacetime",
  t("Gravity as curved spacetime", "引力即弯曲的时空"),
  t(
    `Einstein's **general relativity** starts from the **principle of equivalence**: since all bodies fall alike, a uniform gravitational field is locally indistinguishable from an acceleration. Gravity is then not a force but the **curvature of spacetime** caused by mass and energy; free bodies, and light, follow the straightest paths through it. Its predictions, all confirmed:
- light is bent by mass (eclipses, gravitational lensing);
- clocks run slower lower in a gravitational field (GPS, gravitational redshift);
- Mercury's orbit precesses $43''$ a century more than Newton gives;
- black holes, with event horizons at $R_s = 2GM/c^2$, and gravitational waves.

> **Watch out.** Light has no mass, yet it is bent: it follows the curvature of spacetime, not a Newtonian pull.`,
    `爱因斯坦的**广义相对论**从**等效原理**出发：既然一切物体同样下落，在局部均匀引力场就与加速运动无法区分。于是引力不再是一种力，而是质量和能量引起的**时空弯曲**；自由物体和光都沿其中最“直”的路径运动。它的预言都已被证实：
- 光被质量弯折（日食观测、引力透镜）；
- 在引力场中位置越低，钟走得越慢（GPS、引力红移）；
- 水星轨道每世纪比牛顿理论多进动 $43''$；
- 事件视界在 $R_s = 2GM/c^2$ 的黑洞，以及引力波。

> **注意。** 光没有质量，却会被弯折：它沿弯曲的时空传播，而不是受到牛顿式的吸引。`,
  ),
  grBank,
  t("Ask what the equivalence principle or curved spacetime predicts here.", "想一想等效原理或弯曲时空在这里预言了什么。"),
);

const rsCases: readonly { readonly what: "sun" | "earth" | "star" | "person" | "galaxy" | "R"; readonly k: string }[] = [
  { what: "sun", k: "1" },
  { what: "earth", k: "1" },
  { what: "star", k: "10" },
  { what: "R", k: "30000" },
  { what: "galaxy", k: "4e6" },
  { what: "star", k: "3" },
  { what: "R", k: "9" },
  { what: "person", k: "70" },
  { what: "star", k: "25" },
  { what: "R", k: "1.2e10" },
  { what: "galaxy", k: "6.5e9" },
  { what: "R", k: "0.0089" },
];
const Msun = n("2e30");

const rsKP: KnowledgePointDef = {
  id: "the-schwarzschild-radius",
  title: t("The Schwarzschild radius", "史瓦西半径"),
  explanation: t(
    `A mass $M$ squeezed inside its **Schwarzschild radius**
$$R_s = \\frac{2GM}{c^{2}}$$
becomes a black hole: from within that radius nothing escapes. (Setting the Newtonian escape speed $\\sqrt{2GM/R}$ equal to $c$ happens to give the same result.) For the Sun, $R_s = 2 \\times 6.67 \\times 10^{-11} \\times 2 \\times 10^{30}/(3 \\times 10^{8})^2 \\approx 3\\ \\mathrm{km}$; $R_s$ grows in proportion to the mass.

> **Watch out.** $c$ is squared: dividing by $3 \\times 10^{8}$ alone gives an answer $10^{8}$ times too large.`,
    `质量 $M$ 被压缩到它的**史瓦西半径**
$$R_s = \\frac{2GM}{c^{2}}$$
以内，就成为黑洞：从该半径以内任何东西都逃不出来。（令牛顿力学的逃逸速度 $\\sqrt{2GM/R}$ 等于 $c$，恰好得到同样的结果。）太阳的 $R_s = 2 \\times 6.67 \\times 10^{-11} \\times 2 \\times 10^{30}/(3 \\times 10^{8})^2 \\approx 3\\ \\mathrm{km}$；$R_s$ 与质量成正比。

> **注意。** $c$ 要平方：只除以 $3 \\times 10^{8}$，结果会大 $10^{8}$ 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(rsCases);
    const k = n(c.k);
    const G2 = n(2).mul(Gc);
    const c2 = cLight.mul(cLight);
    const consts = t(
      "Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$ and the Sun's mass as $2.0 \\times 10^{30}\\ \\mathrm{kg}$.",
      "取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$，太阳质量 $2.0 \\times 10^{30}\\ \\mathrm{kg}$。",
    );
    if (c.what === "R") {
      const R = k.mul(n(1000));
      const M = R.mul(c2).div(G2);
      const ans = M.div(Msun);
      return quantityProblem({
        prompt: t(
          `A black hole's event horizon has radius $${show(k)}\\ \\mathrm{km}$. ${consts.en} How many solar masses does it contain?`,
          `一个黑洞的事件视界半径为 $${show(k)}\\ \\mathrm{km}$。${consts["zh-CN"]}它的质量是太阳质量的多少倍？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          { value: ans.mul(n(2)), why: t("$R_s = 2GM/c^2$: divide by $2G$, not $G$.", "$R_s = 2GM/c^2$：要除以 $2G$，不是 $G$。") },
          { value: ans.div(n(1000)), why: t("Put the radius in metres.", "半径要用米。") },
          { value: M, why: t("That is the mass in kilograms; divide by the Sun's mass.", "那是以千克为单位的质量，要除以太阳质量。") },
        ],
        solution: withCheck(
          t(
            `$M = \\dfrac{R_s c^2}{2G} = \\dfrac{${show(R)} \\times (3.0 \\times 10^{8})^2}{2 \\times 6.67 \\times 10^{-11}} = ${show(M, 3)}\\ \\mathrm{kg}$, which is $${show(ans, 3)}$ solar masses.`,
            `$M = \\dfrac{R_s c^2}{2G} = \\dfrac{${show(R)} \\times (3.0 \\times 10^{8})^2}{2 \\times 6.67 \\times 10^{-11}} = ${show(M, 3)}\\ \\mathrm{kg}$，即太阳质量的 $${show(ans, 3)}$ 倍。`,
          ),
          t(
            `The Sun's $R_s$ is about $3\\ \\mathrm{km}$, and $${show(k)}/${show(G2.mul(Msun).div(c2).div(n(1000)), 3)} \\approx ${show(ans, 3)}$. ✓`,
            `太阳的 $R_s$ 约为 $3\\ \\mathrm{km}$，$${show(k)}/${show(G2.mul(Msun).div(c2).div(n(1000)), 3)} \\approx ${show(ans, 3)}$。✓`,
          ),
        ),
      });
    }
    const M = c.what === "earth" ? n("5.97e24") : c.what === "person" ? k : k.mul(Msun);
    const what = {
      sun: t("the Sun", "太阳"),
      earth: t("the Earth (mass $5.97 \\times 10^{24}\\ \\mathrm{kg}$)", "地球（质量 $5.97 \\times 10^{24}\\ \\mathrm{kg}$）"),
      star: t(`a star of ${c.k} solar masses`, `质量为太阳 ${c.k} 倍的恒星`),
      person: t(`a person of mass $${c.k}\\ \\mathrm{kg}$`, `质量为 $${c.k}\\ \\mathrm{kg}$ 的人`),
      galaxy: t(`the black hole at a galaxy's centre, of $${show(k, 3)}$ solar masses`, `星系中心质量为太阳 $${show(k, 3)}$ 倍的黑洞`),
    }[c.what];
    const ans = G2.mul(M).div(c2);
    return quantityProblem({
      prompt: t(`${consts.en} What is the Schwarzschild radius of ${what.en}?`, `${consts["zh-CN"]}${what["zh-CN"]}的史瓦西半径是多少？`),
      answer: ans,
      unit: "m",
      mistakes: [
        { value: ans.div(n(2)), why: t("$R_s = 2GM/c^2$: include the 2.", "$R_s = 2GM/c^2$：不要漏掉 2。") },
        { value: ans.mul(cLight), why: t("Divide by $c^2$, not $c$.", "要除以 $c^2$，不是 $c$。") },
      ],
      solution: withCheck(
        t(
          `$R_s = \\dfrac{2GM}{c^2} = \\dfrac{2 \\times 6.67 \\times 10^{-11} \\times ${show(M, 3)}}{(3.0 \\times 10^{8})^2} = ${qty(ans, "m", 3)}$.`,
          `$R_s = \\dfrac{2GM}{c^2} = \\dfrac{2 \\times 6.67 \\times 10^{-11} \\times ${show(M, 3)}}{(3.0 \\times 10^{8})^2} = ${qty(ans, "m", 3)}$。`,
        ),
        t(
          `It is $${show(M.div(Msun), 3)}$ times the Sun's $${show(G2.mul(Msun).div(c2), 3)}\\ \\mathrm{m}$, in proportion to the mass. ✓`,
          `它是太阳的 $${show(G2.mul(Msun).div(c2), 3)}\\ \\mathrm{m}$ 的 $${show(M.div(Msun), 3)}$ 倍，与质量成正比。✓`,
        ),
      ),
    });
  },
};

const dilationCases: readonly { readonly ask: "frac" | "gain"; readonly h: number; readonly days: number }[] = [
  { ask: "frac", h: 100, days: 0 },
  { ask: "gain", h: 830, days: 365 },
  { ask: "frac", h: 8848, days: 0 },
  { ask: "gain", h: 450, days: 365 },
  { ask: "frac", h: 33, days: 0 },
  { ask: "gain", h: 2000, days: 30 },
  { ask: "frac", h: 1000, days: 0 },
  { ask: "gain", h: 10000, days: 1 },
  { ask: "frac", h: 22.5, days: 0 },
  { ask: "gain", h: 4000, days: 100 },
  { ask: "frac", h: 600, days: 0 },
  { ask: "gain", h: 300, days: 3650 },
];

const dilationKP: KnowledgePointDef = {
  id: "clocks-at-different-heights",
  title: t("Clocks at different heights", "不同高度处的钟"),
  explanation: t(
    `Near the Earth's surface, a clock a height $h$ above another runs fast by the fraction
$$\\frac{\\Delta t}{t} \\approx \\frac{gh}{c^{2}},$$
the difference in gravitational potential divided by $c^2$. Over a time $t$ the higher clock gains $\\Delta t = ght/c^2$. For $h = 100\\ \\mathrm{m}$, $gh/c^2 = 9.8 \\times 100/(9 \\times 10^{16}) \\approx 1.1 \\times 10^{-14}$.

> **Watch out.** The **higher** clock runs **faster**; time runs slower deeper in the gravitational field.`,
    `在地面附近，比另一只钟高 $h$ 的钟走得快，快的比例为
$$\\frac{\\Delta t}{t} \\approx \\frac{gh}{c^{2}}$$
即引力势之差除以 $c^2$。经过时间 $t$，高处的钟多走 $\\Delta t = ght/c^2$。$h = 100\\ \\mathrm{m}$ 时，$gh/c^2 = 9.8 \\times 100/(9 \\times 10^{16}) \\approx 1.1 \\times 10^{-14}$。

> **注意。** **高处**的钟走得**快**；在引力场中越深，时间越慢。`,
  ),
  generate(rng) {
    const c = rng.cycle(dilationCases);
    const frac = n("9.8").mul(n(c.h)).div(cLight.mul(cLight));
    const g = t(
      "Take $g = 9.8\\ \\mathrm{m/s^2}$ and $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.",
      "取 $g = 9.8\\ \\mathrm{m/s^2}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。",
    );
    if (c.ask === "frac") {
      return quantityProblem({
        prompt: t(
          `One atomic clock sits $${c.h}\\ \\mathrm{m}$ higher than another. ${g.en} By what fraction does the higher clock run fast?`,
          `一只原子钟比另一只高 $${c.h}\\ \\mathrm{m}$。${g["zh-CN"]}高处的钟走得快的比例是多少？`,
        ),
        answer: frac,
        unit: "",
        mistakes: [
          { value: frac.mul(cLight), why: t("Divide by $c^2$, not $c$.", "要除以 $c^2$，不是 $c$。") },
          { value: frac.div(n("9.8")), why: t("Multiply by $g$: the potential difference is $gh$.", "要乘以 $g$：引力势差为 $gh$。") },
        ],
        solution: withCheck(
          t(
            `$\\dfrac{\\Delta t}{t} = \\dfrac{gh}{c^2} = \\dfrac{9.8 \\times ${c.h}}{(3.0 \\times 10^{8})^2} = ${show(frac, 3)}$.`,
            `$\\dfrac{\\Delta t}{t} = \\dfrac{gh}{c^2} = \\dfrac{9.8 \\times ${c.h}}{(3.0 \\times 10^{8})^2} = ${show(frac, 3)}$。`,
          ),
          t(
            `It is tiny, as only atomic clocks can show, and positive: the higher clock gains. ✓`,
            `它极小，只有原子钟才能测出，且为正：高处的钟走得快。✓`,
          ),
        ),
      });
    }
    const secs = n(c.days * 86400);
    const ans = frac.mul(secs);
    const when =
      c.days === 1 ? t("a day", "一天") : c.days === 365 ? t("a year of 365 days", "一年（365 天）") : t(`${c.days} days`, `${c.days} 天`);
    return quantityProblem({
      prompt: t(
        `A clock is kept at the top of a tower $${c.h}\\ \\mathrm{m}$ high and an identical one at its foot. ${g.en} How much time does the top clock gain in ${when.en}?`,
        `一只钟放在高 $${c.h}\\ \\mathrm{m}$ 的塔顶，另一只相同的钟放在塔底。${g["zh-CN"]}在${when["zh-CN"]}内塔顶的钟多走多少时间？`,
      ),
      answer: ans,
      unit: "s",
      mistakes: [
        { value: frac, why: t("That is the fraction; multiply by the elapsed time in seconds.", "那是比例，还要乘以经过的时间（秒）。") },
        { value: frac.mul(n(c.days)), why: t("Turn the time into seconds.", "时间要化成秒。") },
        { value: ans.mul(cLight), why: t("Divide by $c^2$, not $c$.", "要除以 $c^2$，不是 $c$。") },
      ],
      solution: withCheck(
        t(
          `$t = ${c.days} \\times 86\\,400 = ${show(secs)}\\ \\mathrm{s}$, so $\\Delta t = \\dfrac{ght}{c^2} = \\dfrac{9.8 \\times ${c.h} \\times ${show(secs)}}{(3.0 \\times 10^{8})^2} = ${qty(ans, "s", 3)}$.`,
          `$t = ${c.days} \\times 86\\,400 = ${show(secs)}\\ \\mathrm{s}$，所以 $\\Delta t = \\dfrac{ght}{c^2} = \\dfrac{9.8 \\times ${c.h} \\times ${show(secs)}}{(3.0 \\times 10^{8})^2} = ${qty(ans, "s", 3)}$。`,
        ),
        t(`$\\Delta t/t = ${show(frac, 3)} = gh/c^2$. ✓`, `$\\Delta t/t = ${show(frac, 3)} = gh/c^2$。✓`),
      ),
    });
  },
};

/** einsteinsTheoryOfGravity is the topic of general relativity at the level of a first university course. */
export const einsteinsTheoryOfGravity: TopicDef = {
  id: "einsteins-theory-of-gravity",
  title: t("Einstein's Theory of Gravity", "爱因斯坦的引力理论"),
  summary: t(
    "Explain the equivalence principle and gravity as curved spacetime, find Schwarzschild radii, and the rates of clocks at different heights.",
    "解释等效原理和作为时空弯曲的引力，求史瓦西半径和不同高度处钟的快慢。",
  ),
  strand: "mechanics",
  prerequisites: ["gravitation-with-calculus"],
  encompasses: [],
  intro: t(
    `Newton's law of gravity works so well that it guides spacecraft to other planets, yet it cannot say what gravity is or how it reaches across space. Einstein's answer was that gravity is not a force at all: mass curves spacetime, and bodies follow the straightest paths through it.

The theory predicts bent starlight, clocks that run at different rates at different heights, and black holes; the GPS in your phone corrects for it every day.`,
    `牛顿引力定律好用到能把航天器送到其他行星，却不能说明引力是什么、怎样跨越空间起作用。爱因斯坦的回答是：引力根本不是一种力，质量使时空弯曲，物体沿其中最“直”的路径运动。

这一理论预言了星光弯折、不同高度处钟的快慢不同以及黑洞；你手机里的 GPS 每天都要为它做修正。`,
  ),
  knowledgePoints: [grKP, rsKP, dilationKP],
};

// Bulk and shear moduli

const shearCases: readonly {
  readonly what: string;
  readonly whatZh: string;
  readonly S: string;
  readonly side: number;
  readonly L: number;
  readonly F: number;
  readonly ask: "dx" | "F" | "S";
}[] = [
  { what: "steel", whatZh: "钢", S: "8e10", side: 10, L: 10, F: 40000, ask: "dx" },
  { what: "aluminium", whatZh: "铝", S: "2.5e10", side: 5, L: 20, F: 5000, ask: "dx" },
  { what: "rubber", whatZh: "橡胶", S: "1e6", side: 20, L: 5, F: 2000, ask: "dx" },
  { what: "copper", whatZh: "铜", S: "4e10", side: 4, L: 8, F: 32000, ask: "F" },
  { what: "brass", whatZh: "黄铜", S: "3.5e10", side: 6, L: 12, F: 0, ask: "S" },
  { what: "gelatine", whatZh: "明胶", S: "5000", side: 10, L: 4, F: 2, ask: "dx" },
  { what: "steel", whatZh: "钢", S: "8e10", side: 2, L: 5, F: 0, ask: "F" },
  { what: "rubber", whatZh: "橡胶", S: "1e6", side: 10, L: 2, F: 0, ask: "S" },
  { what: "aluminium", whatZh: "铝", S: "2.5e10", side: 8, L: 16, F: 64000, ask: "dx" },
  { what: "glass", whatZh: "玻璃", S: "2.6e10", side: 3, L: 6, F: 0, ask: "F" },
  { what: "copper", whatZh: "铜", S: "4e10", side: 5, L: 10, F: 0, ask: "S" },
  { what: "lead", whatZh: "铅", S: "5.6e9", side: 5, L: 5, F: 14000, ask: "dx" },
];
const shearDx = ["", "", "", "2e-6", "3e-6", "", "5e-6", "4e-3", "", "1e-6", "2.5e-6", ""];
const shearFull = shearCases.map((c, i) => ({ ...c, dxGiven: shearDx[i] ?? "" }));

const shearKP: KnowledgePointDef = {
  id: "shear-strain-under-a-sideways-force",
  title: t("Shear strain under a sideways force", "切向力作用下的切应变"),
  explanation: t(
    `A force $F$ parallel to a face of area $A$, with the opposite face held, slides the face sideways by $\\Delta x$ over the thickness $L$. **Shear stress** $F/A$ is proportional to **shear strain** $\\Delta x/L$:
$$\\frac{F}{A} = S\\,\\frac{\\Delta x}{L},$$
with $S$ the **shear modulus**, about $8 \\times 10^{10}\\ \\mathrm{Pa}$ for steel and $10^{6}\\ \\mathrm{Pa}$ for rubber. A $40\\ \\mathrm{kN}$ force on a $10\\ \\mathrm{cm}$ steel cube gives $\\Delta x = FL/(SA) = 40\\,000 \\times 0.1/(8 \\times 10^{10} \\times 0.01) = 5 \\times 10^{-6}\\ \\mathrm{m}$.

> **Watch out.** $A$ is the area the force lies **along**, and $L$ is the distance between the two faces, perpendicular to the force.`,
    `力 $F$ 平行于面积为 $A$ 的面作用，对面被固定，这个面相对对面侧移 $\\Delta x$，两面间距为 $L$。**切应力** $F/A$ 与**切应变** $\\Delta x/L$ 成正比：
$$\\frac{F}{A} = S\\,\\frac{\\Delta x}{L}$$
$S$ 为**切变模量**，钢约为 $8 \\times 10^{10}\\ \\mathrm{Pa}$，橡胶约为 $10^{6}\\ \\mathrm{Pa}$。$40\\ \\mathrm{kN}$ 的力作用在边长 $10\\ \\mathrm{cm}$ 的钢立方体上，$\\Delta x = FL/(SA) = 40\\,000 \\times 0.1/(8 \\times 10^{10} \\times 0.01) = 5 \\times 10^{-6}\\ \\mathrm{m}$。

> **注意。** $A$ 是力**所沿**的那个面的面积，$L$ 是两个面之间垂直于力的距离。`,
  ),
  generate(rng) {
    const c = rng.cycle(shearFull);
    const A = n(c.side * c.side).div(n(10000));
    const L = n(c.L).div(n(100));
    const S = n(c.S);
    const sTxt = sciQ(c.S);
    const block = t(
      `A block of ${c.what} has a square top face of side $${c.side}\\ \\mathrm{cm}$ and is $${c.L}\\ \\mathrm{cm}$ thick. Its bottom face is fixed, and a force parallel to the top face pushes it sideways.`,
      `一块${c.whatZh}的顶面是边长 $${c.side}\\ \\mathrm{cm}$ 的正方形，厚 $${c.L}\\ \\mathrm{cm}$。底面固定，平行于顶面的力推动顶面侧移。`,
    );
    if (c.ask === "dx") {
      const F = n(c.F);
      const ans = F.mul(L).div(S.mul(A));
      return quantityProblem({
        prompt: t(
          `${block.en} The shear modulus is $${sTxt}\\ \\mathrm{Pa}$ and the force is $${c.F}\\ \\mathrm{N}$. How far does the top face move?`,
          `${block["zh-CN"]}切变模量为 $${sTxt}\\ \\mathrm{Pa}$，推力为 $${c.F}\\ \\mathrm{N}$。顶面侧移多少？`,
        ),
        answer: ans,
        unit: "m",
        mistakes: [
          { value: F.div(S.mul(A)), why: t("That is the strain; multiply by the thickness $L$.", "那是切应变，还要乘以厚度 $L$。") },
          { value: F.mul(L).div(S.mul(n(c.side * c.side))), why: t("Put the area in square metres.", "面积要用平方米。") },
          { value: F.mul(A).div(S.mul(L)), why: t("$\\Delta x = FL/(SA)$.", "$\\Delta x = FL/(SA)$。") },
        ],
        solution: withCheck(
          t(
            `$\\Delta x = \\dfrac{FL}{SA} = \\dfrac{${c.F} \\times ${show(L)}}{${sTxt} \\times ${show(A)}} = ${qty(ans, "m", 3)}$.`,
            `$\\Delta x = \\dfrac{FL}{SA} = \\dfrac{${c.F} \\times ${show(L)}}{${sTxt} \\times ${show(A)}} = ${qty(ans, "m", 3)}$。`,
          ),
          t(
            `$S\\,\\Delta x/L = ${show(S.mul(ans).div(L), 3)}\\ \\mathrm{Pa} = F/A$. ✓`,
            `$S\\,\\Delta x/L = ${show(S.mul(ans).div(L), 3)}\\ \\mathrm{Pa} = F/A$。✓`,
          ),
        ),
      });
    }
    const dx = n(c.dxGiven);
    if (c.ask === "F") {
      const ans = S.mul(A).mul(dx).div(L);
      return quantityProblem({
        prompt: t(
          `${block.en} The shear modulus is $${sTxt}\\ \\mathrm{Pa}$. What force moves the top face by $${show(dx)}\\ \\mathrm{m}$?`,
          `${block["zh-CN"]}切变模量为 $${sTxt}\\ \\mathrm{Pa}$。要使顶面侧移 $${show(dx)}\\ \\mathrm{m}$，需要多大的力？`,
        ),
        answer: ans,
        unit: "N",
        mistakes: [
          { value: S.mul(dx).div(L), why: t("That is the stress; multiply by the area.", "那是切应力，还要乘以面积。") },
          { value: S.mul(A).mul(dx), why: t("Divide the displacement by the thickness to get the strain.", "侧移要除以厚度才是切应变。") },
        ],
        solution: withCheck(
          t(
            `$F = SA\\,\\dfrac{\\Delta x}{L} = ${sTxt} \\times ${show(A)} \\times \\dfrac{${show(dx)}}{${show(L)}} = ${qty(ans, "N", 3)}$.`,
            `$F = SA\\,\\dfrac{\\Delta x}{L} = ${sTxt} \\times ${show(A)} \\times \\dfrac{${show(dx)}}{${show(L)}} = ${qty(ans, "N", 3)}$。`,
          ),
          t(
            `$FL/(SA) = ${show(ans.mul(L).div(S.mul(A)))}\\ \\mathrm{m}$, the given displacement. ✓`,
            `$FL/(SA) = ${show(ans.mul(L).div(S.mul(A)))}\\ \\mathrm{m}$，等于所给侧移。✓`,
          ),
        ),
      });
    }
    const F = S.mul(A).mul(dx).div(L);
    return quantityProblem({
      prompt: t(
        `${block.en} A force of $${show(F, 4)}\\ \\mathrm{N}$ moves the top face by $${show(dx)}\\ \\mathrm{m}$. What is the shear modulus?`,
        `${block["zh-CN"]}$${show(F, 4)}\\ \\mathrm{N}$ 的力使顶面侧移 $${show(dx)}\\ \\mathrm{m}$。切变模量是多少？`,
      ),
      answer: S,
      unit: "Pa",
      mistakes: [
        { value: F.div(A), why: t("That is the stress; divide it by the strain.", "那是切应力，还要除以切应变。") },
        { value: F.mul(L).div(dx), why: t("Divide by the area too.", "还要除以面积。") },
      ],
      solution: withCheck(
        t(
          `$S = \\dfrac{F/A}{\\Delta x/L} = \\dfrac{${show(F, 4)}/${show(A)}}{${show(dx)}/${show(L)}} = ${qty(S, "Pa", 3)}$.`,
          `$S = \\dfrac{F/A}{\\Delta x/L} = \\dfrac{${show(F, 4)}/${show(A)}}{${show(dx)}/${show(L)}} = ${qty(S, "Pa", 3)}$。`,
        ),
        t(`That is a typical value for ${c.what}. ✓`, `这是${c.whatZh}的典型值。✓`),
      ),
    });
  },
};

const bulkCases: readonly {
  readonly what: string;
  readonly whatZh: string;
  readonly B: string;
  readonly V: string;
  readonly dp: string;
  readonly ask: "dV" | "dp" | "frac";
}[] = [
  { what: "water", whatZh: "水", B: "2.2e9", V: "1", dp: "1e7", ask: "dV" },
  { what: "a steel ball", whatZh: "钢球", B: "1.6e11", V: "0.001", dp: "1e8", ask: "dV" },
  { what: "water", whatZh: "水", B: "2.2e9", V: "1", dp: "", ask: "dp" },
  { what: "oil", whatZh: "油", B: "1.7e9", V: "0.02", dp: "5e6", ask: "frac" },
  { what: "mercury", whatZh: "水银", B: "2.8e10", V: "0.0005", dp: "2e8", ask: "dV" },
  { what: "glass", whatZh: "玻璃", B: "5e10", V: "0.002", dp: "", ask: "dp" },
  { what: "water", whatZh: "水", B: "2.2e9", V: "0.5", dp: "1.1e8", ask: "frac" },
  { what: "copper", whatZh: "铜", B: "1.4e11", V: "0.003", dp: "7e7", ask: "dV" },
  { what: "ethanol", whatZh: "酒精", B: "9e8", V: "0.01", dp: "", ask: "dp" },
  { what: "aluminium", whatZh: "铝", B: "7e10", V: "0.004", dp: "3.5e8", ask: "frac" },
  { what: "water", whatZh: "水", B: "2.2e9", V: "2", dp: "4.4e7", ask: "dV" },
  { what: "lead", whatZh: "铅", B: "4e10", V: "0.001", dp: "", ask: "dp" },
];
const bulkFracs = ["", "", "0.005", "", "", "0.0002", "", "", "0.01", "", "", "0.0005"];
const bulkFull = bulkCases.map((c, i) => ({ ...c, f: bulkFracs[i] ?? "" }));

const bulkKP: KnowledgePointDef = {
  id: "compression-by-pressure",
  title: t("Compression by pressure", "压强引起的体积压缩"),
  explanation: t(
    `Pressure acting all round squeezes a body's volume. An increase $\\Delta p$ in pressure gives a fractional change in volume
$$\\frac{\\Delta V}{V} = -\\frac{\\Delta p}{B},$$
with $B$ the **bulk modulus**: $2.2 \\times 10^{9}\\ \\mathrm{Pa}$ for water, $1.6 \\times 10^{11}\\ \\mathrm{Pa}$ for steel. Even $10^{7}\\ \\mathrm{Pa}$, the pressure a kilometre down in the sea, shrinks water by only $0.45\\%$.

> **Watch out.** $\\Delta V$ is negative for a rise in pressure; give the **decrease** in volume as a positive amount when asked how much it shrinks.`,
    `四面八方的压强使物体体积缩小。压强增加 $\\Delta p$，体积的相对变化为
$$\\frac{\\Delta V}{V} = -\\frac{\\Delta p}{B}$$
$B$ 为**体积模量**：水为 $2.2 \\times 10^{9}\\ \\mathrm{Pa}$，钢为 $1.6 \\times 10^{11}\\ \\mathrm{Pa}$。即使是海面下一千米处的 $10^{7}\\ \\mathrm{Pa}$，也只使水缩小 $0.45\\%$。

> **注意。** 压强增大时 $\\Delta V$ 为负；问体积缩小多少时，答缩小量的正值。`,
  ),
  generate(rng) {
    const c = rng.cycle(bulkFull);
    const B = n(c.B);
    const V = n(c.V);
    const bTxt = sciQ(c.B);
    if (c.ask === "dV") {
      const dp = n(c.dp);
      const ans = V.mul(dp).div(B);
      return quantityProblem({
        prompt: t(
          `${c.what[0]?.toUpperCase()}${c.what.slice(1)} of volume $${show(V)}\\ \\mathrm{m^3}$ (bulk modulus $${bTxt}\\ \\mathrm{Pa}$) is put under an extra pressure of $${sciQ(c.dp)}\\ \\mathrm{Pa}$. By how much does its volume decrease?`,
          `体积 $${show(V)}\\ \\mathrm{m^3}$ 的${c.whatZh}（体积模量 $${bTxt}\\ \\mathrm{Pa}$）受到增加 $${sciQ(c.dp)}\\ \\mathrm{Pa}$ 的压强。它的体积减小多少？`,
        ),
        answer: ans,
        unit: "m^3",
        mistakes: [
          { value: dp.div(B), why: t("That is the fraction; multiply by the volume.", "那是相对变化，还要乘以体积。") },
          { value: V.mul(B).div(dp), why: t("$\\Delta V = V\\Delta p/B$.", "$\\Delta V = V\\Delta p/B$。") },
        ],
        solution: withCheck(
          t(
            `$|\\Delta V| = \\dfrac{V\\Delta p}{B} = \\dfrac{${show(V)} \\times ${sciQ(c.dp)}}{${bTxt}} = ${qty(ans, "m^3", 3)}$.`,
            `$|\\Delta V| = \\dfrac{V\\Delta p}{B} = \\dfrac{${show(V)} \\times ${sciQ(c.dp)}}{${bTxt}} = ${qty(ans, "m^3", 3)}$。`,
          ),
          t(
            `The fraction $${show(ans.div(V), 3)}$ is small, as expected for a solid or liquid. ✓`,
            `相对变化 $${show(ans.div(V), 3)}$ 很小，符合固体或液体的情况。✓`,
          ),
        ),
      });
    }
    if (c.ask === "frac") {
      const dp = n(c.dp);
      const ans = dp.div(B).mul(n(100));
      return quantityProblem({
        prompt: t(
          `${c.what[0]?.toUpperCase()}${c.what.slice(1)} (bulk modulus $${bTxt}\\ \\mathrm{Pa}$) is put under an extra pressure of $${sciQ(c.dp)}\\ \\mathrm{Pa}$. By what percentage does its volume decrease?`,
          `${c.whatZh}（体积模量 $${bTxt}\\ \\mathrm{Pa}$）受到增加 $${sciQ(c.dp)}\\ \\mathrm{Pa}$ 的压强。它的体积减小百分之几？`,
        ),
        answer: ans,
        unit: "%",
        mistakes: [
          { value: B.div(dp), why: t("The fraction is $\\Delta p/B$.", "相对变化为 $\\Delta p/B$。") },
          { value: dp.div(B).mul(n(100)).mul(V), why: t("The percentage does not depend on the amount.", "百分比与体积多少无关。") },
        ],
        solution: withCheck(
          t(
            `$\\dfrac{|\\Delta V|}{V} = \\dfrac{\\Delta p}{B} = \\dfrac{${sciQ(c.dp)}}{${bTxt}} = ${show(dp.div(B), 3)} = ${qty(ans, "%", 3)}$.`,
            `$\\dfrac{|\\Delta V|}{V} = \\dfrac{\\Delta p}{B} = \\dfrac{${sciQ(c.dp)}}{${bTxt}} = ${show(dp.div(B), 3)} = ${qty(ans, "%", 3)}$。`,
          ),
          t(
            `$B \\times ${show(dp.div(B), 3)} = ${show(dp, 3)}\\ \\mathrm{Pa}$, the pressure given. ✓`,
            `$B \\times ${show(dp.div(B), 3)} = ${show(dp, 3)}\\ \\mathrm{Pa}$，等于所给压强。✓`,
          ),
        ),
      });
    }
    const f = n(c.f);
    const ans = B.mul(f);
    return quantityProblem({
      prompt: t(
        `What extra pressure would shrink ${c.what} (bulk modulus $${bTxt}\\ \\mathrm{Pa}$) by $${show(f.mul(n(100)))}\\%$ of its volume?`,
        `要使${c.whatZh}（体积模量 $${bTxt}\\ \\mathrm{Pa}$）的体积减小 $${show(f.mul(n(100)))}\\%$，需要增加多大的压强？`,
      ),
      answer: ans,
      unit: "Pa",
      mistakes: [
        { value: B.mul(f).mul(n(100)), why: t("Turn the percentage into a fraction first.", "要先把百分数化成小数。") },
        { value: B.div(f), why: t("$\\Delta p = B\\,|\\Delta V|/V$.", "$\\Delta p = B\\,|\\Delta V|/V$。") },
      ],
      solution: withCheck(
        t(
          `$\\Delta p = B\\,\\dfrac{|\\Delta V|}{V} = ${bTxt} \\times ${show(f)} = ${qty(ans, "Pa", 3)}$.`,
          `$\\Delta p = B\\,\\dfrac{|\\Delta V|}{V} = ${bTxt} \\times ${show(f)} = ${qty(ans, "Pa", 3)}$。`,
        ),
        t(
          `That is about $${show(ans.div(n("101325")), 3)}$ atmospheres: liquids and solids are hard to compress. ✓`,
          `约为 $${show(ans.div(n("101325")), 3)}$ 个大气压：液体和固体很难压缩。✓`,
        ),
      ),
    });
  },
};

type Modulus = "young" | "shear" | "bulk";
const modulusCategories: Record<Modulus, Category> = {
  young: {
    name: t("Young's modulus", "杨氏模量"),
    not: t("Nothing here is stretched or squeezed along one direction alone.", "这里不是沿单一方向的拉伸或压缩。"),
  },
  shear: {
    name: t("Shear modulus", "切变模量"),
    not: t("No layers slide sideways past each other here.", "这里没有层与层之间的侧向错动。"),
  },
  bulk: {
    name: t("Bulk modulus", "体积模量"),
    not: t("The body is not squeezed equally from all sides here.", "这里物体不是受到四面八方均匀的压力。"),
  },
};
const mc = (en: string, zh: string, k: Modulus, ren: string, rzh: string): Case<Modulus> => ({ q: t(en, zh), k, reason: t(ren, rzh) });
const modulusCases: readonly Case<Modulus>[] = [
  mc(
    "A lift cable stretches under the load it carries.",
    "电梯钢缆在载荷下伸长。",
    "young",
    "Tension along its length stretches it.",
    "沿长度方向的拉力使它伸长。",
  ),
  mc(
    "A submarine's hull volume shrinks slightly deep in the sea.",
    "潜艇在深海中外壳的体积略微缩小。",
    "bulk",
    "Water pressure acts all round.",
    "水压从四面八方作用。",
  ),
  mc(
    "A book's pages slide sideways when you push the top cover parallel to the table.",
    "平行于桌面推书的封面，书页侧向错开。",
    "shear",
    "Layers slide past each other.",
    "层与层之间相互错动。",
  ),
  mc(
    "A concrete pillar shortens under the floor it supports.",
    "混凝土柱在所支撑楼板的压力下变短。",
    "young",
    "It is compressed along its length.",
    "它沿长度方向被压缩。",
  ),
  mc(
    "A bolt joining two plates is cut by forces pulling the plates opposite ways.",
    "连接两块板的螺栓被两板反向拉动的力剪断。",
    "shear",
    "Equal and opposite forces act across its section.",
    "大小相等、方向相反的力横跨截面作用。",
  ),
  mc(
    "Oil in a hydraulic press shrinks by a tiny fraction under pressure.",
    "液压机中的油在压强下体积缩小了极小的比例。",
    "bulk",
    "A fluid is squeezed equally from all sides.",
    "流体受到各方向均匀的压力。",
  ),
  mc("A guitar string stretches as it is tuned up.", "吉他弦在调音时被拉长。", "young", "Tension acts along the string.", "拉力沿弦作用。"),
  mc(
    "A rubber block glued between a building and its foundation lets the building sway in an earthquake.",
    "粘在建筑与地基之间的橡胶块使建筑在地震中能左右摆动。",
    "shear",
    "Its top moves sideways relative to its bottom.",
    "它的顶面相对底面侧移。",
  ),
  mc(
    "Sound travels through a liquid as compressions.",
    "声音以压缩的形式在液体中传播。",
    "bulk",
    "A liquid resists only changes of volume.",
    "液体只抵抗体积的变化。",
  ),
  mc(
    "A steel wire hung with a weight grows longer.",
    "挂上重物的钢丝变长。",
    "young",
    "Tension along its length stretches it.",
    "沿长度方向的拉力使它伸长。",
  ),
  mc(
    "Jelly on a plate wobbles when the plate is shaken sideways.",
    "盘子左右晃动时，盘中的果冻摇摆。",
    "shear",
    "Its top lags behind its base, sliding sideways.",
    "它的顶部落后于底部，发生侧向错动。",
  ),
  mc(
    "A diamond anvil squeezes a crystal from all directions to study it.",
    "金刚石压砧从各个方向挤压晶体来研究它。",
    "bulk",
    "The pressure is the same on every side.",
    "各方向的压强相同。",
  ),
];

const modulusKP = sortKP(
  "youngs-shear-or-bulk-modulus",
  t("Young's, shear or bulk modulus", "杨氏模量、切变模量还是体积模量"),
  t(
    `Each kind of deformation has its own modulus, stress over strain:
- **Young's modulus** $Y$: tension or compression along one direction, $F/A = Y\\,\\Delta L/L$;
- **shear modulus** $S$: forces parallel to opposite faces slide layers sideways, $F/A = S\\,\\Delta x/L$;
- **bulk modulus** $B$: pressure all round changes the volume, $\\Delta p = -B\\,\\Delta V/V$.
Fluids have a bulk modulus but no shear modulus: they cannot keep their shape.

> **Watch out.** Squeezing a pillar from its two ends is compression along one direction, Young's modulus, not the bulk modulus, which needs pressure from all sides.`,
    `每种形变都有自己的模量，即应力与应变之比：
- **杨氏模量** $Y$：沿一个方向的拉伸或压缩，$F/A = Y\\,\\Delta L/L$；
- **切变模量** $S$：平行于两对面的力使层与层侧向错动，$F/A = S\\,\\Delta x/L$；
- **体积模量** $B$：四面八方的压强改变体积，$\\Delta p = -B\\,\\Delta V/V$。
流体有体积模量，没有切变模量：它不能保持形状。

> **注意。** 从两端压柱子是沿单一方向的压缩，用杨氏模量；体积模量要求四面八方都受压。`,
  ),
  modulusCategories,
  modulusCases,
  t("Ask how the forces act: along one line, sliding sideways, or all round.", "看力怎样作用：沿一条直线、侧向错动，还是四面八方。"),
);

/** bulkAndShearModuli is the topic of shear and volume deformations and their moduli. */
export const bulkAndShearModuli: TopicDef = {
  id: "bulk-and-shear-moduli",
  title: t("Bulk and Shear Moduli", "体积模量与切变模量"),
  summary: t(
    "Find shear deformations from the shear modulus, volume changes under pressure from the bulk modulus, and tell which modulus a deformation needs.",
    "由切变模量求切向形变，由体积模量求压强引起的体积变化，判断一种形变要用哪个模量。",
  ),
  strand: "mechanics",
  prerequisites: ["stress-strain-and-youngs-modulus"],
  encompasses: [],
  intro: t(
    `Young's modulus describes stretching a wire, but solids can be deformed in other ways too. Push the top of a block sideways and its layers slide; squeeze it from every side and it shrinks a little in volume.

Each deformation has its own modulus. Together they say how stiff a material is, why fluids flow, and how fast sound and earthquakes travel through rock.`,
    `杨氏模量描述拉伸金属丝，但固体还能以别的方式变形。侧推一块物体的顶面，它的层与层会错动；从四面八方挤压它，它的体积会略微缩小。

每种形变都有自己的模量。它们共同说明材料有多硬、流体为什么会流动，以及声音和地震波在岩石中传得多快。`,
  ),
  knowledgePoints: [shearKP, bulkKP, modulusKP],
};

// Conservative and nonconservative forces

type ForceKind = "conservative" | "nonconservative";
const forceCategories: Record<ForceKind, Category> = {
  conservative: {
    name: t("Conservative", "保守力"),
    not: t("Its work round a closed path is not zero: it depends on the path.", "它沿闭合路径做的功不为零：与路径有关。"),
  },
  nonconservative: {
    name: t("Nonconservative", "非保守力"),
    not: t("Its work depends only on the end points, so it has a potential energy.", "它做的功只与始末位置有关，因而有势能。"),
  },
};
const fk = (en: string, zh: string, k: ForceKind, ren: string, rzh: string): Case<ForceKind> => ({ q: t(en, zh), k, reason: t(ren, rzh) });
const forceCases: readonly Case<ForceKind>[] = [
  fk(
    "The gravity of the Earth on a ball thrown up and caught again",
    "地球对上抛后又接住的球的重力",
    "conservative",
    "Its work depends only on the change in height.",
    "它做的功只与高度变化有关。",
  ),
  fk(
    "The kinetic friction on a box pushed across a floor and back",
    "箱子在地面上被推过去又推回来时受到的滑动摩擦力",
    "nonconservative",
    "It opposes the motion both ways, so its work round the trip is negative.",
    "往返都阻碍运动，所以往返一趟做的功为负。",
  ),
  fk(
    "The force of an ideal spring on a mass oscillating on it",
    "理想弹簧对振动物体的弹力",
    "conservative",
    "Its work depends only on the start and end stretch, giving $\\tfrac12 kx^2$.",
    "它做的功只与始末形变有关，对应势能 $\\tfrac12 kx^2$。",
  ),
  fk(
    "The air drag on a skydiver",
    "空气对跳伞者的阻力",
    "nonconservative",
    "Drag always opposes the motion, turning energy into heat.",
    "阻力总是阻碍运动，把能量转化为内能。",
  ),
  fk(
    "The electrostatic force of a fixed charge on a moving charge",
    "固定电荷对运动电荷的静电力",
    "conservative",
    "It has the potential energy $kq_1q_2/r$.",
    "它有势能 $kq_1q_2/r$。",
  ),
  fk(
    "The push of your hand sliding a book along a shelf",
    "你的手推书在书架上滑动的推力",
    "nonconservative",
    "The work depends on the path you push it along; no potential energy describes it.",
    "它做的功与推动的路径有关，没有对应的势能。",
  ),
  fk(
    "The Sun's gravity on a comet in its elliptical orbit",
    "太阳对沿椭圆轨道运行的彗星的引力",
    "conservative",
    "It has the potential energy $-GMm/r$; the comet's energy stays the same each orbit.",
    "它有势能 $-GMm/r$；彗星每圈的机械能保持不变。",
  ),
  fk(
    "The drag of water on a swimmer",
    "水对游泳者的阻力",
    "nonconservative",
    "It opposes the motion whichever way she swims.",
    "无论朝哪个方向游，它都阻碍运动。",
  ),
  fk(
    "The force of a stretched rubber band, if it returns all the energy put in",
    "被拉伸的橡皮筋的力（若能完全归还储存的能量）",
    "conservative",
    "Returning all the work makes it like an ideal spring.",
    "能完全归还所做的功，就像理想弹簧。",
  ),
  fk(
    "The braking force of a car's brakes",
    "汽车刹车的制动力",
    "nonconservative",
    "It turns kinetic energy into heat in the brakes.",
    "它把动能转化为刹车片的内能。",
  ),
  fk(
    "The weight of a pendulum bob",
    "单摆摆球受到的重力",
    "conservative",
    "Its work depends only on the change in height of the bob.",
    "它做的功只与摆球高度的变化有关。",
  ),
  fk(
    "The rolling resistance on a bicycle wheel",
    "自行车轮受到的滚动阻力",
    "nonconservative",
    "It takes energy away whichever way the bicycle rolls.",
    "无论自行车向哪个方向滚动，它都消耗能量。",
  ),
];

const forceKP = sortKP(
  "conservative-or-nonconservative-force",
  t("Conservative or nonconservative force", "保守力还是非保守力"),
  t(
    `A force is **conservative** if the work it does on a body moving between two points is the same along every path. Then its work round any closed path is zero, and it has a potential energy $U$ with $W = -\\Delta U$. Gravity, ideal springs and electrostatic forces are conservative.

A force is **nonconservative** if its work depends on the path: kinetic friction, drag and pushes or pulls by people. Friction and drag always oppose the motion, so round a closed path their work is negative and mechanical energy turns into heat.

> **Watch out.** A force that does no work round one closed path is not thereby conservative; its work must be zero round **every** closed path.`,
    `如果一个力对物体从一点移到另一点所做的功沿任何路径都相同，它就是**保守力**。这时它沿任何闭合路径做的功都为零，并且有势能 $U$，$W = -\\Delta U$。重力、理想弹簧的弹力和静电力都是保守力。

如果一个力做的功与路径有关，它就是**非保守力**：滑动摩擦力、阻力、人的推力或拉力。摩擦力和阻力总是阻碍运动，所以沿闭合路径做负功，机械能转化为内能。

> **注意。** 一个力沿某一条闭合路径做功为零，并不说明它就是保守力；它沿**每条**闭合路径做的功都必须为零。`,
  ),
  forceCategories,
  forceCases,
  t("Ask whether the work round a closed path could be anything but zero.", "想一想它沿闭合路径做的功能否不为零。"),
);

const pathCases: readonly {
  readonly ask: "gravity" | "friction" | "round";
  readonly m: number;
  readonly h: number;
  readonly L1: number;
  readonly L2: number;
  readonly mu: string;
}[] = [
  { ask: "gravity", m: 2, h: 3, L1: 5, L2: 9, mu: "0.2" },
  { ask: "friction", m: 4, h: 0, L1: 6, L2: 10, mu: "0.25" },
  { ask: "round", m: 5, h: 0, L1: 8, L2: 0, mu: "0.3" },
  { ask: "gravity", m: 10, h: 2, L1: 4, L2: 12, mu: "0.1" },
  { ask: "friction", m: 3, h: 0, L1: 5, L2: 13, mu: "0.4" },
  { ask: "round", m: 20, h: 0, L1: 2.5, L2: 0, mu: "0.5" },
  { ask: "gravity", m: 0.5, h: 12, L1: 20, L2: 35, mu: "0.2" },
  { ask: "friction", m: 8, h: 0, L1: 3, L2: 5, mu: "0.35" },
  { ask: "round", m: 12, h: 0, L1: 6, L2: 0, mu: "0.15" },
  { ask: "gravity", m: 60, h: 25, L1: 40, L2: 70, mu: "0.1" },
  { ask: "friction", m: 15, h: 0, L1: 12, L2: 20, mu: "0.2" },
  { ask: "round", m: 2.5, h: 0, L1: 40, L2: 0, mu: "0.6" },
];

const pathKP: KnowledgePointDef = {
  id: "work-along-different-paths",
  title: t("Work along different paths", "沿不同路径做的功"),
  explanation: t(
    `Compare two paths between the same points.
- **Gravity**: whatever the path, a body of mass $m$ that drops a height $h$ has work $mgh$ done on it by gravity; the length of the path does not matter.
- **Kinetic friction** on a level floor has size $\\mu mg$ and opposes the motion all the way, so its work is $-\\mu mg L$, with $L$ the **length of the path**. A longer path loses more energy.
Round a closed path, gravity does no work, while friction does $-\\mu mg L_{\\text{total}}$.

> **Watch out.** For friction use the distance actually travelled, there and back, not the displacement, which is zero round a closed path.`,
    `比较同样两点之间的两条路径。
- **重力**：无论走哪条路径，质量为 $m$ 的物体下降高度 $h$，重力对它做功 $mgh$；路径的长度无关紧要。
- 水平地面上的**滑动摩擦力**大小为 $\\mu mg$，一路阻碍运动，所以它做的功为 $-\\mu mg L$，$L$ 是**路径的长度**。路径越长，损失的能量越多。
沿闭合路径，重力不做功，而摩擦力做功 $-\\mu mg L_{\\text{总}}$。

> **注意。** 计算摩擦力的功要用实际走过的路程（往返都算），不是位移；沿闭合路径位移为零。`,
  ),
  generate(rng) {
    const c = rng.cycle(pathCases);
    const g = n("9.8");
    const m = n(c.m);
    const mu = n(c.mu);
    const gTxt = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
    if (c.ask === "gravity") {
      const ans = m.mul(g).mul(n(c.h));
      return quantityProblem({
        prompt: t(
          `A ${c.m} kg box goes from a shelf down to the floor, $${c.h}\\ \\mathrm{m}$ lower. One route is a straight ramp $${c.L1}\\ \\mathrm{m}$ long; another is a winding chute $${c.L2}\\ \\mathrm{m}$ long. ${gTxt.en} How much work does gravity do on the box along the winding chute?`,
          `一只 ${c.m} kg 的箱子从货架下到低 $${c.h}\\ \\mathrm{m}$ 的地面。一条路线是长 $${c.L1}\\ \\mathrm{m}$ 的直斜坡，另一条是长 $${c.L2}\\ \\mathrm{m}$ 的弯曲滑道。${gTxt["zh-CN"]}沿弯曲滑道下滑时，重力对箱子做多少功？`,
        ),
        answer: ans,
        unit: "J",
        mistakes: [
          {
            value: m.mul(g).mul(n(c.L2)),
            why: t("Gravity's work depends on the drop in height, not the path length.", "重力做的功取决于下降的高度，不是路径长度。"),
          },
          { value: m.mul(g).mul(n(c.L1)), why: t("Use the height, not a length along a path.", "要用高度，不是沿路径的长度。") },
          { value: m.mul(n(c.h)), why: t("Multiply by $g$: the weight is $mg$.", "要乘以 $g$：重力是 $mg$。") },
        ],
        solution: withCheck(
          t(
            `Gravity is conservative: $W = mgh = ${c.m} \\times 9.8 \\times ${c.h} = ${qty(ans, "J")}$ along either route.`,
            `重力是保守力：沿哪条路线都是 $W = mgh = ${c.m} \\times 9.8 \\times ${c.h} = ${qty(ans, "J")}$。`,
          ),
          t(`The straight ramp gives the same, since only the end points count. ✓`, `直斜坡也得出同样结果，因为只与始末位置有关。✓`),
        ),
      });
    }
    if (c.ask === "friction") {
      const extra = m
        .mul(g)
        .mul(mu)
        .mul(n(c.L2 - c.L1));
      return quantityProblem({
        prompt: t(
          `A ${c.m} kg crate is dragged across a level floor between two doors, once along a straight path of $${c.L1}\\ \\mathrm{m}$ and once round an obstacle, a path of $${c.L2}\\ \\mathrm{m}$. The coefficient of kinetic friction is ${c.mu}. ${gTxt.en} How much more energy is lost to friction along the longer path?`,
          `一只 ${c.m} kg 的木箱在水平地面上从一扇门拖到另一扇门，一次沿 $${c.L1}\\ \\mathrm{m}$ 的直线，一次绕过障碍物走 $${c.L2}\\ \\mathrm{m}$。动摩擦因数为 ${c.mu}。${gTxt["zh-CN"]}沿较长路径因摩擦多损失多少能量？`,
        ),
        answer: extra,
        unit: "J",
        mistakes: [
          {
            value: m.mul(g).mul(mu).mul(n(c.L2)),
            why: t("That is the loss on the longer path alone; subtract the shorter path's.", "那只是长路径的损失，要减去短路径的。"),
          },
          { value: m.mul(mu).mul(n(c.L2 - c.L1)), why: t("Friction is $\\mu mg$: multiply by $g$.", "摩擦力为 $\\mu mg$：要乘以 $g$。") },
          { value: n(0), why: t("Friction is not conservative: its work depends on the path.", "摩擦力不是保守力：做功与路径有关。") },
        ],
        solution: withCheck(
          t(
            `Friction $\\mu mg = ${c.mu} \\times ${c.m} \\times 9.8 = ${qty(mu.mul(m).mul(g), "N")}$ acts over $${c.L2} - ${c.L1} = ${c.L2 - c.L1}\\ \\mathrm{m}$ more, losing $${qty(extra, "J")}$ more.`,
            `摩擦力 $\\mu mg = ${c.mu} \\times ${c.m} \\times 9.8 = ${qty(mu.mul(m).mul(g), "N")}$，多作用 $${c.L2} - ${c.L1} = ${c.L2 - c.L1}\\ \\mathrm{m}$，多损失 $${qty(extra, "J")}$。`,
          ),
          t(
            `$${show(m.mul(g).mul(mu).mul(n(c.L2)))} - ${show(m.mul(g).mul(mu).mul(n(c.L1)))} = ${show(extra)}\\ \\mathrm{J}$. ✓`,
            `$${show(m.mul(g).mul(mu).mul(n(c.L2)))} - ${show(m.mul(g).mul(mu).mul(n(c.L1)))} = ${show(extra)}\\ \\mathrm{J}$。✓`,
          ),
        ),
      });
    }
    const ans = m
      .mul(g)
      .mul(mu)
      .mul(n(2 * c.L1));
    return quantityProblem({
      prompt: t(
        `A ${c.m} kg box is pushed $${c.L1}\\ \\mathrm{m}$ across a level floor and then pushed back to where it started. The coefficient of kinetic friction is ${c.mu}. ${gTxt.en} How much energy does friction turn into heat over the round trip?`,
        `一只 ${c.m} kg 的箱子在水平地面上被推出 $${c.L1}\\ \\mathrm{m}$，再推回原处。动摩擦因数为 ${c.mu}。${gTxt["zh-CN"]}往返一趟，摩擦力把多少能量转化为内能？`,
      ),
      answer: ans,
      unit: "J",
      mistakes: [
        {
          value: n(0),
          why: t("The displacement is zero, but friction opposes the motion both ways.", "位移为零，但往返摩擦力都阻碍运动。"),
        },
        { value: ans.div(n(2)), why: t("Count both legs of the trip.", "往返两段都要算。") },
        { value: m.mul(mu).mul(n(2 * c.L1)), why: t("Friction is $\\mu mg$: multiply by $g$.", "摩擦力为 $\\mu mg$：要乘以 $g$。") },
      ],
      solution: withCheck(
        t(
          `The path is $2 \\times ${c.L1} = ${2 * c.L1}\\ \\mathrm{m}$, so the heat is $\\mu mg L = ${c.mu} \\times ${c.m} \\times 9.8 \\times ${2 * c.L1} = ${qty(ans, "J")}$.`,
          `路程为 $2 \\times ${c.L1} = ${2 * c.L1}\\ \\mathrm{m}$，所以产生的内能为 $\\mu mg L = ${c.mu} \\times ${c.m} \\times 9.8 \\times ${2 * c.L1} = ${qty(ans, "J")}$。`,
        ),
        t(
          `Each leg loses $${show(ans.div(n(2)))}\\ \\mathrm{J}$, and friction's work round the closed path is not zero: it is nonconservative. ✓`,
          `每段损失 $${show(ans.div(n(2)))}\\ \\mathrm{J}$，摩擦力沿闭合路径做功不为零：它是非保守力。✓`,
        ),
      ),
    });
  },
};

const lossCases: readonly {
  readonly ask: "lost" | "speed" | "force";
  readonly m: number;
  readonly h: number;
  readonly v: number;
  readonly L: number;
  readonly f: number;
}[] = [
  { ask: "lost", m: 30, h: 5, v: 8, L: 10, f: 0 },
  { ask: "speed", m: 2, h: 5, v: 0, L: 10, f: 4 },
  { ask: "force", m: 40, h: 4, v: 6, L: 8, f: 0 },
  { ask: "lost", m: 25, h: 2.5, v: 5, L: 6, f: 0 },
  { ask: "speed", m: 50, h: 10, v: 0, L: 20, f: 120 },
  { ask: "force", m: 5, h: 3, v: 7, L: 7, f: 0 },
  { ask: "lost", m: 60, h: 20, v: 15, L: 50, f: 0 },
  { ask: "speed", m: 1, h: 2, v: 0, L: 4, f: 1.5 },
  { ask: "force", m: 70, h: 12, v: 14, L: 28, f: 0 },
  { ask: "lost", m: 0.2, h: 1.5, v: 4, L: 3, f: 0 },
  { ask: "speed", m: 10, h: 8, v: 0, L: 16, f: 25 },
  { ask: "force", m: 20, h: 6, v: 10, L: 16, f: 0 },
];

const lossKP: KnowledgePointDef = {
  id: "energy-with-friction-on-a-slope",
  title: t("Energy with friction on a slope", "有摩擦时斜面上的能量"),
  explanation: t(
    `With nonconservative forces, mechanical energy is not conserved; their work changes it:
$$K_1 + U_1 + W_{\\text{nc}} = K_2 + U_2.$$
For a body sliding from rest down a slope of height $h$ and length $L$ against a friction force $f$, $W_{\\text{nc}} = -fL$, so
$$\\tfrac12 mv^2 = mgh - fL.$$
The energy lost to friction is $mgh - \\tfrac12 mv^2 = fL$.

> **Watch out.** Friction acts along the whole slope, so its work uses the slope's length $L$, while gravity's uses the height $h$.`,
    `有非保守力时，机械能不守恒；非保守力做的功改变机械能：
$$K_1 + U_1 + W_{\\text{非保守}} = K_2 + U_2$$
物体从静止沿高 $h$、长 $L$ 的斜面下滑，受摩擦力 $f$，$W_{\\text{非保守}} = -fL$，所以
$$\\tfrac12 mv^2 = mgh - fL$$
因摩擦损失的能量为 $mgh - \\tfrac12 mv^2 = fL$。

> **注意。** 摩擦力沿整个斜面作用，它的功用斜面长 $L$ 计算；重力的功用高度 $h$ 计算。`,
  ),
  generate(rng) {
    const c = rng.cycle(lossCases);
    const g = n("9.8");
    const m = n(c.m);
    const mgh = m.mul(g).mul(n(c.h));
    const gTxt = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
    const slope = t(
      `A ${c.m} kg ${c.m >= 20 ? "sledge with its rider" : "block"} slides from rest down a slope $${c.h}\\ \\mathrm{m}$ high and $${c.L}\\ \\mathrm{m}$ long.`,
      `一个 ${c.m} kg 的${c.m >= 20 ? "雪橇（连同乘者）" : "物块"}从静止开始沿高 $${c.h}\\ \\mathrm{m}$、长 $${c.L}\\ \\mathrm{m}$ 的斜坡滑下。`,
    );
    if (c.ask === "speed") {
      const K = mgh.sub(n(c.f).mul(n(c.L)));
      const v2 = K.mul(n(2)).div(m);
      const ans = decimal(Math.sqrt(v2.toNumber()));
      return quantityProblem({
        prompt: t(
          `${slope.en} A friction force of $${c.f}\\ \\mathrm{N}$ acts along the slope. ${gTxt.en} How fast is it moving at the bottom?`,
          `${slope["zh-CN"]}沿斜面的摩擦力为 $${c.f}\\ \\mathrm{N}$。${gTxt["zh-CN"]}它到达坡底时的速度是多少？`,
        ),
        answer: ans,
        unit: "m/s",
        mistakes: [
          { value: decimal(Math.sqrt(2 * 9.8 * c.h)), why: t("Subtract the work done against friction.", "要减去克服摩擦力做的功。") },
          {
            value: decimal(Math.sqrt((2 * (mgh.toNumber() - c.f * c.h)) / c.m)),
            why: t("Friction acts along the slope's length $L$, not its height.", "摩擦力沿斜面长度 $L$ 作用，不是高度。"),
          },
          { value: decimal(v2.toNumber()), why: t("That is $v^2$; take the square root.", "那是 $v^2$，要开平方。") },
        ],
        solution: withCheck(
          t(
            `$\\tfrac12 mv^2 = mgh - fL = ${show(mgh)} - ${c.f} \\times ${c.L} = ${show(K)}\\ \\mathrm{J}$, so $v = \\sqrt{2 \\times ${show(K)}/${c.m}} = ${qty(ans, "m/s", 3)}$.`,
            `$\\tfrac12 mv^2 = mgh - fL = ${show(mgh)} - ${c.f} \\times ${c.L} = ${show(K)}\\ \\mathrm{J}$，所以 $v = \\sqrt{2 \\times ${show(K)}/${c.m}} = ${qty(ans, "m/s", 3)}$。`,
          ),
          t(
            `It is less than the frictionless $\\sqrt{2gh} = ${show(decimal(Math.sqrt(2 * 9.8 * c.h)), 3)}\\ \\mathrm{m/s}$. ✓`,
            `它小于无摩擦时的 $\\sqrt{2gh} = ${show(decimal(Math.sqrt(2 * 9.8 * c.h)), 3)}\\ \\mathrm{m/s}$。✓`,
          ),
        ),
      });
    }
    const K = n(c.m * c.v * c.v).div(n(2));
    const lost = mgh.sub(K);
    if (c.ask === "lost") {
      return quantityProblem({
        prompt: t(
          `${slope.en} It reaches the bottom at $${c.v}\\ \\mathrm{m/s}$. ${gTxt.en} How much mechanical energy is lost to friction?`,
          `${slope["zh-CN"]}它到达坡底时的速度为 $${c.v}\\ \\mathrm{m/s}$。${gTxt["zh-CN"]}因摩擦损失了多少机械能？`,
        ),
        answer: lost,
        unit: "J",
        mistakes: [
          { value: K, why: t("That is the kinetic energy at the bottom; subtract it from $mgh$.", "那是坡底的动能，要用 $mgh$ 减去它。") },
          { value: mgh.sub(n(c.m * c.v)), why: t("Kinetic energy is $\\tfrac12 mv^2$.", "动能是 $\\tfrac12 mv^2$。") },
          {
            value: mgh,
            why: t("That is the potential energy at the top; part of it became kinetic energy.", "那是坡顶的势能，其中一部分变成了动能。"),
          },
        ],
        solution: withCheck(
          t(
            `$mgh = ${c.m} \\times 9.8 \\times ${c.h} = ${show(mgh)}\\ \\mathrm{J}$ and $\\tfrac12 mv^2 = ${show(K)}\\ \\mathrm{J}$, so $${show(lost)}\\ \\mathrm{J}$ is lost.`,
            `$mgh = ${c.m} \\times 9.8 \\times ${c.h} = ${show(mgh)}\\ \\mathrm{J}$，$\\tfrac12 mv^2 = ${show(K)}\\ \\mathrm{J}$，所以损失 $${show(lost)}\\ \\mathrm{J}$。`,
          ),
          t(`$${show(K)} + ${show(lost)} = ${show(mgh)}\\ \\mathrm{J}$. ✓`, `$${show(K)} + ${show(lost)} = ${show(mgh)}\\ \\mathrm{J}$。✓`),
        ),
      });
    }
    const f = lost.div(n(c.L));
    return quantityProblem({
      prompt: t(
        `${slope.en} It reaches the bottom at $${c.v}\\ \\mathrm{m/s}$. ${gTxt.en} What is the average friction force along the slope?`,
        `${slope["zh-CN"]}它到达坡底时的速度为 $${c.v}\\ \\mathrm{m/s}$。${gTxt["zh-CN"]}沿斜面的平均摩擦力是多少？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        {
          value: lost.div(n(c.h)),
          why: t("Friction acts along the slope: divide by its length $L$.", "摩擦力沿斜面作用：要除以斜面长 $L$。"),
        },
        { value: lost, why: t("That is the energy lost; divide by the distance.", "那是损失的能量，还要除以距离。") },
      ],
      solution: withCheck(
        t(
          `Energy lost: $mgh - \\tfrac12 mv^2 = ${show(mgh)} - ${show(K)} = ${show(lost)}\\ \\mathrm{J} = fL$, so $f = ${show(lost)}/${c.L} = ${qty(f, "N", 4)}$.`,
          `损失的能量：$mgh - \\tfrac12 mv^2 = ${show(mgh)} - ${show(K)} = ${show(lost)}\\ \\mathrm{J} = fL$，所以 $f = ${show(lost)}/${c.L} = ${qty(f, "N", 4)}$。`,
        ),
        t(
          `$mgh - fL = ${show(mgh.sub(f.mul(n(c.L))))}\\ \\mathrm{J} = \\tfrac12 mv^2$. ✓`,
          `$mgh - fL = ${show(mgh.sub(f.mul(n(c.L))))}\\ \\mathrm{J} = \\tfrac12 mv^2$。✓`,
        ),
      ),
    });
  },
};

/** conservativeAndNonconservativeForces is the topic of path-independent work and the energy lost to friction. */
export const conservativeAndNonconservativeForces: TopicDef = {
  id: "conservative-and-nonconservative-forces",
  title: t("Conservative and Nonconservative Forces", "保守力与非保守力"),
  summary: t(
    "Tell conservative forces from nonconservative ones, compare work along different paths, and use energy with friction.",
    "区分保守力与非保守力，比较沿不同路径做的功，在有摩擦时运用能量关系。",
  ),
  strand: "mechanics",
  prerequisites: ["potential-energy-and-force", "friction"],
  encompasses: [],
  intro: t(
    `Lift a book onto a shelf and the work you did is stored: let the book fall and it comes back as kinetic energy, whatever route the book took. Drag the book across a table and back, and the work is gone, turned into heat.

The difference is between conservative forces, whose work depends only on where a body starts and ends, and nonconservative ones, whose work depends on the path. Only the first kind has a potential energy.`,
    `把书举上书架，你做的功被储存起来：让书落下，它又变回动能，无论书走的是哪条路线。把书在桌上拖过去再拖回来，功就没了，变成了内能。

区别在于保守力做的功只与物体的始末位置有关，而非保守力做的功与路径有关。只有前一种力才有势能。`,
  ),
  knowledgePoints: [forceKP, pathKP, lossKP],
};

// Huygens' principle

const huygensBank: readonly Situation[] = [
  {
    q: t("What does Huygens' principle say?", "惠更斯原理说的是什么？"),
    a: t(
      "Every point on a wavefront is a source of wavelets, and the new wavefront is the surface touching them all",
      "波面上的每一点都是子波的波源，新的波面是与所有子波相切的面",
    ),
    wrong: [
      {
        text: t("Light travels as particles in straight lines", "光以粒子形式沿直线传播"),
        why: t("It is a construction for waves.", "它是关于波的作图方法。"),
      },
      {
        text: t("Waves always travel at the speed of light", "波总以光速传播"),
        why: t("Each wave has its own speed.", "每种波有自己的速度。"),
      },
    ],
    reason: t("The **envelope** of the secondary wavelets gives the wavefront a moment later.", "子波的**包络面**就是稍后时刻的波面。"),
  },
  {
    q: t("A wave meets a boundary where it slows down. Why does it bend towards the normal?", "波遇到使它变慢的界面。为什么它向法线偏折？"),
    a: t(
      "The part of the wavefront that enters first moves more slowly, so the wavefront swings round",
      "先进入的那部分波面走得慢，于是波面转了方向",
    ),
    wrong: [
      {
        text: t("The boundary attracts the wave", "界面吸引波"),
        why: t("Nothing attracts it; only the speed changes.", "没有什么吸引它，只是速度变了。"),
      },
      { text: t("Its frequency drops", "它的频率降低"), why: t("The frequency stays the same.", "频率不变。") },
    ],
    reason: t(
      "Wavelets in the slow medium are **smaller**, so the new wavefront tilts: that is refraction.",
      "慢介质中的子波**较小**，新的波面倾斜：这就是折射。",
    ),
  },
  {
    q: t("Why does a plane wavefront in a uniform medium stay plane?", "为什么均匀介质中的平面波面保持为平面？"),
    a: t(
      "All its wavelets grow at the same speed, so the surface touching them is a parallel plane",
      "所有子波以相同速度扩展，与它们相切的面是一个平行的平面",
    ),
    wrong: [
      { text: t("The wavelets cancel everywhere", "子波处处抵消"), why: t("They add up along the new wavefront.", "它们在新波面上叠加。") },
      { text: t("Only the centre wavelet counts", "只有中心的子波起作用"), why: t("Every point is a source.", "每一点都是波源。") },
    ],
    reason: t("Equal radii $vt$ give a parallel **envelope** a distance $vt$ ahead.", "半径都是 $vt$，包络面就是向前移动 $vt$ 的平行面。"),
  },
  {
    q: t("Why does a wave spread out after passing through a narrow gap?", "为什么波通过窄缝后会散开？"),
    a: t("Only a few wavelets pass, and alone they spread as circles", "只有少数子波通过，单独的子波以圆形散开"),
    wrong: [
      {
        text: t("The edges of the gap push it sideways", "缝的边缘把它推向两旁"),
        why: t("The edges only block the rest of the wavefront.", "边缘只是挡住了其余波面。"),
      },
      { text: t("The wave speeds up in the gap", "波在缝中加速"), why: t("Its speed does not change.", "它的速度不变。") },
    ],
    reason: t(
      "With the neighbouring wavelets cut off, there is nothing to cancel the sideways spread: **diffraction**.",
      "相邻的子波被挡住，就没有什么能抵消向两旁的扩展：这就是**衍射**。",
    ),
  },
  {
    q: t("How does Huygens' construction explain the law of reflection?", "惠更斯作图如何解释反射定律？"),
    a: t(
      "Wavelets from the mirror grow at the same speed as the incoming wave, so the reflected wavefront makes the same angle",
      "镜面上的子波以与入射波相同的速度扩展，所以反射波面与镜面所成的角相同",
    ),
    wrong: [
      {
        text: t("The mirror reverses the speed", "镜子使速度反向"),
        why: t("The construction uses wavelets, not a reversed speed.", "作图用的是子波，不是速度反向。"),
      },
      {
        text: t("The wavelets are larger after reflection", "反射后子波更大"),
        why: t("Same medium, same speed, same size.", "同种介质，速度相同，大小相同。"),
      },
    ],
    reason: t(
      "Equal speeds make two **congruent** triangles, so the angle of reflection equals the angle of incidence.",
      "速度相同使两个三角形**全等**，所以反射角等于入射角。",
    ),
  },
  {
    q: t("In Huygens' construction for refraction, what fixes the angle of refraction?", "在惠更斯折射作图中，什么决定折射角？"),
    a: t("The ratio of the wave speeds in the two media", "两种介质中波速之比"),
    wrong: [
      { text: t("The frequency of the wave", "波的频率"), why: t("The frequency is the same on both sides.", "两侧频率相同。") },
      { text: t("The brightness of the light", "光的亮度"), why: t("Brightness does not change the geometry.", "亮度不改变几何关系。") },
    ],
    reason: t(
      "The construction gives $\\sin\\theta_1/\\sin\\theta_2 = v_1/v_2$, **Snell's law**.",
      "作图得 $\\sin\\theta_1/\\sin\\theta_2 = v_1/v_2$，即**斯涅耳定律**。",
    ),
  },
  {
    q: t(
      "Ocean waves approach a beach at an angle. Why do the crests line up with the shore?",
      "海浪斜着涌向海滩。为什么浪峰逐渐与海岸平行？",
    ),
    a: t(
      "Waves slow in shallow water, so the part nearer the shore lags and the crests turn",
      "浪在浅水中变慢，靠近岸的部分落后，浪峰随之转向",
    ),
    wrong: [
      { text: t("The wind turns them", "风把它们吹转"), why: t("They turn even with no wind.", "无风时它们也会转向。") },
      {
        text: t("The waves reflect from the sand", "浪从沙滩上反射"),
        why: t("This happens before they reach the beach.", "这在它们到达海滩前就发生了。"),
      },
    ],
    reason: t("Shallow water gives **smaller wavelets**: refraction of water waves.", "浅水中**子波较小**：这是水波的折射。"),
  },
  {
    q: t(
      "Sound is heard round the corner of a building, but light is not seen round it. Why?",
      "在楼房拐角处能听到声音却看不到光。为什么？",
    ),
    a: t(
      "Sound's wavelength is comparable to the corner's size, so its wavelets spread round; light's is far too short",
      "声波的波长与拐角的尺度相当，子波能绕过去；光的波长太短",
    ),
    wrong: [
      { text: t("Sound is faster than light", "声音比光快"), why: t("Light is far faster.", "光快得多。") },
      { text: t("Walls reflect only sound", "墙只反射声音"), why: t("Walls reflect light too.", "墙也反射光。") },
    ],
    reason: t(
      "Wavelets spread noticeably round obstacles comparable to the **wavelength**.",
      "障碍物尺度与**波长**相当时，子波的绕行才明显。",
    ),
  },
  {
    q: t("Where does Huygens' simple construction fall short?", "惠更斯的简单作图有什么不足？"),
    a: t(
      "It does not explain why no wave travels backwards, or give the brightness of the new wavefront",
      "它不能解释为什么没有向后传播的波，也不能给出新波面的强度",
    ),
    wrong: [
      {
        text: t("It gives the wrong law of refraction", "它得出错误的折射定律"),
        why: t("It gives Snell's law correctly.", "它正确地得出了斯涅耳定律。"),
      },
      { text: t("It works only for sound", "它只适用于声波"), why: t("It works for all waves.", "它适用于一切波。") },
    ],
    reason: t(
      "Fresnel added **interference** of the wavelets, which removes the backward wave and gives intensities.",
      "菲涅耳加入了子波的**干涉**，消去了向后的波，并给出强度。",
    ),
  },
  {
    q: t("A point source sends waves into a uniform medium. What shape is the wavefront?", "点波源在均匀介质中发出波。波面是什么形状？"),
    a: t("A sphere centred on the source, growing at the wave speed", "以波源为中心、以波速扩大的球面"),
    wrong: [
      { text: t("A plane", "平面"), why: t("Only far from the source does a small part look flat.", "只有在远处，一小块才看起来是平的。") },
      { text: t("A cone", "锥面"), why: t("A cone needs a source moving faster than the wave.", "锥面要求波源比波还快。") },
    ],
    reason: t(
      "Wavelets from a **spherical** wavefront give a larger sphere; far away a small piece is nearly plane.",
      "**球面**波面上的子波给出更大的球面；在远处，其中一小块近似平面。",
    ),
  },
  {
    q: t("Light passes from glass into air. What happens to its wavelets in the air?", "光从玻璃射入空气。空气中的子波有什么变化？"),
    a: t(
      "They are larger, since light is faster in air, so the ray bends away from the normal",
      "子波更大，因为光在空气中更快，所以光线偏离法线",
    ),
    wrong: [
      { text: t("They are smaller", "子波更小"), why: t("Light is faster in air.", "光在空气中更快。") },
      { text: t("They stay the same size", "大小不变"), why: t("The speed changes, so the size changes.", "速度变了，大小也变了。") },
    ],
    reason: t("Faster medium, **bigger** wavelets, bending away from the normal.", "介质越快，子波越**大**，光线偏离法线。"),
  },
  {
    q: t("Why does a wave's frequency not change when it enters a new medium?", "为什么波进入新的介质时频率不变？"),
    a: t(
      "Each point on the boundary is driven by the incoming wave and sends out wavelets at the same rate",
      "界面上的每一点被入射波驱动，以相同的节奏发出子波",
    ),
    wrong: [
      { text: t("Because its speed does not change", "因为速度不变"), why: t("The speed does change.", "速度是会变的。") },
      {
        text: t("Because its wavelength does not change", "因为波长不变"),
        why: t("The wavelength changes with the speed.", "波长随速度改变。"),
      },
    ],
    reason: t(
      "The boundary oscillates in step with the wave, so only the **wavelength** $v/f$ changes.",
      "界面与入射波同步振动，所以只有**波长** $v/f$ 改变。",
    ),
  },
];

const huygensKP = bankKP(
  "wavelets-and-wavefronts",
  t("Wavelets and wavefronts", "子波与波面"),
  t(
    `**Huygens' principle**: every point on a wavefront acts as a source of secondary **wavelets** that spread at the wave's speed $v$; after a time $t$ the new wavefront is the surface touching all the wavelets of radius $vt$, their **envelope**. The construction explains:
- straight-line travel of plane waves and the growth of spherical ones;
- reflection, since the wavelets grow at the same speed;
- refraction, since wavelets in a slower medium are smaller;
- diffraction, since wavelets spread round the edges of a gap.

> **Watch out.** Only the speed and wavelength change at a boundary; the frequency stays the same.`,
    `**惠更斯原理**：波面上的每一点都是次级**子波**的波源，子波以波速 $v$ 扩展；经过时间 $t$，新的波面是与所有半径为 $vt$ 的子波相切的面，即它们的**包络面**。这一作图可以解释：
- 平面波沿直线传播，球面波不断扩大；
- 反射，因为子波扩展的速度相同；
- 折射，因为慢介质中的子波较小；
- 衍射，因为子波会绕过缝的边缘。

> **注意。** 在界面处只有波速和波长改变，频率不变。`,
  ),
  huygensBank,
  t("Picture the wavelets of radius $vt$ and the surface touching them.", "想象半径为 $vt$ 的子波和与它们相切的面。"),
);

const refractCases: readonly {
  readonly wave: "light" | "water" | "sound" | "seismic";
  readonly m1: Text;
  readonly m2: Text;
  readonly v1: string;
  readonly v2: string;
  readonly unit: string;
  readonly th: number;
}[] = [
  { wave: "light", m1: t("air", "空气"), m2: t("water", "水"), v1: "3.0", v2: "2.25", unit: "10^8", th: 40 },
  { wave: "water", m1: t("deep water", "深水区"), m2: t("shallow water", "浅水区"), v1: "0.8", v2: "0.5", unit: "1", th: 30 },
  { wave: "sound", m1: t("air", "空气"), m2: t("water", "水"), v1: "340", v2: "1500", unit: "1", th: 10 },
  { wave: "light", m1: t("glass", "玻璃"), m2: t("air", "空气"), v1: "2.0", v2: "3.0", unit: "10^8", th: 30 },
  { wave: "water", m1: t("shallow water", "浅水区"), m2: t("deep water", "深水区"), v1: "0.4", v2: "0.6", unit: "1", th: 35 },
  { wave: "light", m1: t("air", "空气"), m2: t("glass", "玻璃"), v1: "3.0", v2: "2.0", unit: "10^8", th: 60 },
  { wave: "sound", m1: t("warm air", "暖空气"), m2: t("cold air", "冷空气"), v1: "350", v2: "330", unit: "1", th: 50 },
  { wave: "light", m1: t("air", "空气"), m2: t("diamond", "金刚石"), v1: "3.0", v2: "1.24", unit: "10^8", th: 45 },
  { wave: "seismic", m1: t("one rock layer", "一层岩石"), m2: t("a deeper layer", "更深的岩层"), v1: "5", v2: "7", unit: "1000", th: 25 },
  { wave: "water", m1: t("deep water", "深水区"), m2: t("shallower water", "较浅的水区"), v1: "1.2", v2: "0.9", unit: "1", th: 50 },
  { wave: "light", m1: t("water", "水"), m2: t("air", "空气"), v1: "2.25", v2: "3.0", unit: "10^8", th: 45 },
  { wave: "sound", m1: t("water", "水"), m2: t("steel", "钢"), v1: "1500", v2: "5000", unit: "1", th: 12 },
];
const waveName = {
  light: t("Light", "光"),
  water: t("A water wave", "水波"),
  sound: t("Sound", "声波"),
  seismic: t("A seismic wave", "地震波"),
};
const speedTxt = (v: string, unit: string) =>
  unit === "10^8" ? `${v} \\times 10^{8}\\ \\mathrm{m/s}` : unit === "1000" ? `${v}\\ \\mathrm{km/s}` : `${v}\\ \\mathrm{m/s}`;

/** refractionFigure draws an incident and a refracted ray at their true angles. */
const refractionFigure = (th1: number, th2: number, v1: string, v2: string) => {
  const [ox, oy, L] = [180, 115, 95];
  const rad = Math.PI / 180;
  const [ix, iy] = [ox - L * Math.sin(th1 * rad), oy - L * Math.cos(th1 * rad)];
  const [rx, ry] = [ox + L * Math.sin(th2 * rad), oy + L * Math.cos(th2 * rad)];
  const arc = (a: number, sx: number, sy: number) =>
    `<path d="M ${ox} ${r2(oy + sy * 32)} A 32 32 0 0 ${sx * sy > 0 ? 0 : 1} ${r2(ox + sx * 32 * Math.sin(a * rad))} ${r2(oy + sy * 32 * Math.cos(a * rad))}" stroke-width="1"/>`;
  const arcs = arc(th1, -1, -1) + arc(th2, 1, 1);
  const place = (a: number, sx: number, sy: number, s: string) =>
    a >= 25
      ? label(ox + sx * 50 * Math.sin((a / 2) * rad), oy + sy * 50 * Math.cos((a / 2) * rad) + 5, s)
      : label(ox - sx * 8, oy + sy * 45 + 5, s, sx > 0 ? "end" : "start");
  const [l1, l2] = [place(th1, -1, -1, "θ₁"), place(th2, 1, 1, "θ₂")];
  return svg(
    360,
    230,
    `<rect x="20" y="${oy}" width="320" height="105" fill="currentColor" fill-opacity="0.08" stroke="none"/>${seg(20, oy, 340, oy)}${seg(ox, 10, ox, 220, ' stroke-dasharray="4 4"')}${arrowTo(ix, iy, ox - (ox - ix) * 0.45, oy - (oy - iy) * 0.45)}${seg(ox - (ox - ix) * 0.45, oy - (oy - iy) * 0.45, ox, oy, ' class="accent" stroke-width="2"')}${arrowTo(ox, oy, rx, ry)}${arcs}${l1}${l2}${label(300, 40, `v₁ = ${v1}`)}${label(300, 200, `v₂ = ${v2}`)}`,
  );
};

const refractKP: KnowledgePointDef = {
  id: "refraction-by-huygens-construction",
  title: t("Refraction by Huygens' construction", "用惠更斯作图求折射角"),
  explanation: t(
    `Let a plane wavefront meet a boundary at the angle of incidence $\\theta_1$. While one end of the wavefront still travels a distance $v_1 t$ to the boundary, the wavelet from the other end grows to radius $v_2 t$ in the second medium. Both distances lie across the same stretch $D$ of boundary, so $v_1 t = D\\sin\\theta_1$ and $v_2 t = D\\sin\\theta_2$:
$$\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2}.$$
This is Snell's law for any wave. Light from air ($3.0 \\times 10^{8}\\ \\mathrm{m/s}$) into glass ($2.0 \\times 10^{8}\\ \\mathrm{m/s}$) at $30^\\circ$ gives $\\sin\\theta_2 = \\tfrac{2}{3}\\sin 30^\\circ$, $\\theta_2 = 19.5^\\circ$.

> **Watch out.** The wave bends **towards** the normal when it slows and **away** from it when it speeds up.`,
    `设平面波面以入射角 $\\theta_1$ 射到界面上。波面一端还要走 $v_1 t$ 才到达界面，在这段时间里另一端发出的子波在第二种介质中扩展到半径 $v_2 t$。两段距离对应界面上同一段长度 $D$，所以 $v_1 t = D\\sin\\theta_1$，$v_2 t = D\\sin\\theta_2$：
$$\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2}$$
这就是对任何波都成立的斯涅耳定律。光从空气（$3.0 \\times 10^{8}\\ \\mathrm{m/s}$）以 $30^\\circ$ 射入玻璃（$2.0 \\times 10^{8}\\ \\mathrm{m/s}$），$\\sin\\theta_2 = \\tfrac{2}{3}\\sin 30^\\circ$，$\\theta_2 = 19.5^\\circ$。

> **注意。** 波变慢时向法线**靠拢**，变快时**偏离**法线。`,
  ),
  generate(rng) {
    const c = rng.cycle(refractCases);
    const rad = Math.PI / 180;
    const ratio = Number(c.v2) / Number(c.v1);
    const s2 = ratio * Math.sin(c.th * rad);
    const th2 = Math.asin(s2) / rad;
    const ans = decimal(th2);
    const [s1, s2t] = [speedTxt(c.v1, c.unit), speedTxt(c.v2, c.unit)];
    const unitPlain = c.unit === "10^8" ? " × 10⁸ m/s" : c.unit === "1000" ? " km/s" : " m/s";
    const mistakes = [
      {
        value: decimal(Math.asin(Math.min(1, Math.sin(c.th * rad) / ratio)) / rad),
        why: t("Invert the ratio: $\\sin\\theta_2 = (v_2/v_1)\\sin\\theta_1$.", "比值颠倒了：$\\sin\\theta_2 = (v_2/v_1)\\sin\\theta_1$。"),
      },
      { value: decimal(c.th * ratio), why: t("Snell's law relates the sines, not the angles.", "斯涅耳定律联系的是正弦，不是角度本身。") },
      { value: decimal(90 - th2), why: t("Measure the angle from the normal, not from the boundary.", "角度从法线量起，不是从界面量起。") },
    ];
    return {
      ...quantityProblem({
        prompt: t(
          `${waveName[c.wave].en} travels at $${s1}$ in ${c.m1.en} and $${s2t}$ in ${c.m2.en}. It meets the boundary at an angle of incidence of $${c.th}^\\circ$. What is the angle of refraction?`,
          `${waveName[c.wave]["zh-CN"]}在${c.m1["zh-CN"]}中的速度为 $${s1}$，在${c.m2["zh-CN"]}中为 $${s2t}$。它以 $${c.th}^\\circ$ 的入射角射到界面上。折射角是多少？`,
        ),
        answer: ans,
        unit: "°",
        mistakes,
        solution: withCheck(
          t(
            `$\\sin\\theta_2 = \\dfrac{v_2}{v_1}\\sin\\theta_1 = \\dfrac{${c.v2}}{${c.v1}} \\times \\sin ${c.th}^\\circ = ${show(decimal(s2), 4)}$, so $\\theta_2 = ${show(ans, 3)}^\\circ$.`,
            `$\\sin\\theta_2 = \\dfrac{v_2}{v_1}\\sin\\theta_1 = \\dfrac{${c.v2}}{${c.v1}} \\times \\sin ${c.th}^\\circ = ${show(decimal(s2), 4)}$，所以 $\\theta_2 = ${show(ans, 3)}^\\circ$。`,
          ),
          t(
            `The wave ${ratio < 1 ? "slows, so it bends towards the normal" : "speeds up, so it bends away from the normal"}: $${show(ans, 3)}^\\circ$ is ${ratio < 1 ? "less" : "more"} than $${c.th}^\\circ$. ✓`,
            `波${ratio < 1 ? "变慢，向法线靠拢" : "变快，偏离法线"}：$${show(ans, 3)}^\\circ$ ${ratio < 1 ? "小于" : "大于"} $${c.th}^\\circ$。✓`,
          ),
        ),
      }),
      figure: fig(
        refractionFigure(c.th, th2, `${c.v1}${unitPlain}`, `${c.v2}${unitPlain}`),
        `A ray meets a horizontal boundary at ${c.th}° to the dashed normal and continues into the shaded medium at the angle of refraction.`,
        `光线与虚线法线成 ${c.th}° 射到水平界面上，以折射角进入阴影所示的介质。`,
      ),
    };
  },
};

const waveletCases: readonly { readonly ask: "radius" | "lambda"; readonly v1: number; readonly v2: number; readonly x: string }[] = [
  { ask: "radius", v1: 340, v2: 0, x: "0.005" },
  { ask: "lambda", v1: 0.8, v2: 0.5, x: "0.4" },
  { ask: "radius", v1: 1500, v2: 0, x: "0.002" },
  { ask: "lambda", v1: 340, v2: 1500, x: "0.68" },
  { ask: "radius", v1: 0.6, v2: 0, x: "2.5" },
  { ask: "lambda", v1: 3, v2: 2, x: "6e-7" },
  { ask: "radius", v1: 5000, v2: 0, x: "0.0004" },
  { ask: "lambda", v1: 1.2, v2: 0.9, x: "2" },
  { ask: "radius", v1: 0.25, v2: 0, x: "1.2" },
  { ask: "lambda", v1: 3, v2: 2.25, x: "4.8e-7" },
  { ask: "radius", v1: 330, v2: 0, x: "0.02" },
  { ask: "lambda", v1: 5000, v2: 1500, x: "0.5" },
];

const waveletKP: KnowledgePointDef = {
  id: "wavelet-radius-and-wavelength-in-a-new-medium",
  title: t("Wavelet radius and wavelength in a new medium", "子波半径与新介质中的波长"),
  explanation: t(
    `In Huygens' construction, a wavelet grows to radius $r = vt$ in a time $t$, so the wavefront moves forward by $vt$. At a boundary the frequency stays the same, set by the incoming wave, so the wavelength scales with the speed:
$$\\lambda_2 = \\lambda_1\\,\\frac{v_2}{v_1}.$$
A water wave of wavelength $0.4\\ \\mathrm{m}$ moving from water where it travels at $0.8\\ \\mathrm{m/s}$ into water where it travels at $0.5\\ \\mathrm{m/s}$ gets the wavelength $0.25\\ \\mathrm{m}$.

> **Watch out.** A slower medium gives a **shorter** wavelength; check that the ratio $v_2/v_1$ is the right way up.`,
    `在惠更斯作图中，子波经过时间 $t$ 扩展到半径 $r = vt$，所以波面向前移动 $vt$。在界面处频率不变（由入射波决定），所以波长与波速成正比：
$$\\lambda_2 = \\lambda_1\\,\\frac{v_2}{v_1}$$
波长 $0.4\\ \\mathrm{m}$ 的水波从波速 $0.8\\ \\mathrm{m/s}$ 的水区进入波速 $0.5\\ \\mathrm{m/s}$ 的水区，波长变为 $0.25\\ \\mathrm{m}$。

> **注意。** 介质越慢，波长越**短**；要检查比值 $v_2/v_1$ 是否放对了。`,
  ),
  generate(rng) {
    const c = rng.cycle(waveletCases);
    const x = n(c.x);
    if (c.ask === "radius") {
      const ans = n(c.v1).mul(x);
      return quantityProblem({
        prompt: t(
          `A wave travels at $${c.v1}\\ \\mathrm{m/s}$. Using Huygens' construction, what radius do the wavelets from a wavefront reach after $${show(x)}\\ \\mathrm{s}$?`,
          `一列波的速度为 $${c.v1}\\ \\mathrm{m/s}$。用惠更斯作图，波面上的子波经过 $${show(x)}\\ \\mathrm{s}$ 扩展到多大半径？`,
        ),
        answer: ans,
        unit: "m",
        mistakes: [
          { value: n(c.v1).div(x), why: t("The radius is $vt$, not $v/t$.", "半径是 $vt$，不是 $v/t$。") },
          { value: ans.mul(n(2)), why: t("The radius is $vt$; $2vt$ is the diameter.", "半径为 $vt$；$2vt$ 是直径。") },
        ],
        solution: withCheck(
          t(`$r = vt = ${c.v1} \\times ${show(x)} = ${qty(ans, "m")}$.`, `$r = vt = ${c.v1} \\times ${show(x)} = ${qty(ans, "m")}$。`),
          t(
            `The new wavefront lies $${show(ans)}\\ \\mathrm{m}$ ahead, and $${show(ans)}/${show(x)} = ${c.v1}\\ \\mathrm{m/s}$. ✓`,
            `新波面在前方 $${show(ans)}\\ \\mathrm{m}$ 处，$${show(ans)}/${show(x)} = ${c.v1}\\ \\mathrm{m/s}$。✓`,
          ),
        ),
      });
    }
    const isLight = c.x.includes("e-7");
    const v1 = isLight ? `${c.v1}.0 \\times 10^{8}` : `${c.v1}`;
    const v2 = isLight ? `${c.v2 === 2 ? "2.0" : c.v2} \\times 10^{8}` : `${c.v2}`;
    const ans = x.mul(n(c.v2)).div(n(c.v1));
    return quantityProblem({
      prompt: t(
        `A wave of wavelength $${show(x)}\\ \\mathrm{m}$ travels at $${v1}\\ \\mathrm{m/s}$ and crosses into a medium where its speed is $${v2}\\ \\mathrm{m/s}$. What is its wavelength there?`,
        `波长为 $${show(x)}\\ \\mathrm{m}$、速度为 $${v1}\\ \\mathrm{m/s}$ 的波进入速度为 $${v2}\\ \\mathrm{m/s}$ 的介质。它在那里的波长是多少？`,
      ),
      answer: ans,
      unit: "m",
      mistakes: [
        {
          value: x.mul(n(c.v1)).div(n(c.v2)),
          why: t("The wavelength is proportional to the speed: multiply by $v_2/v_1$.", "波长与波速成正比：乘以 $v_2/v_1$。"),
        },
        { value: x, why: t("The frequency stays the same, so the wavelength changes with the speed.", "频率不变，所以波长随波速改变。") },
      ],
      solution: withCheck(
        t(
          `$\\lambda_2 = \\lambda_1\\,\\dfrac{v_2}{v_1} = ${show(x)} \\times \\dfrac{${c.v2}}{${c.v1}} = ${qty(ans, "m", 4)}$.`,
          `$\\lambda_2 = \\lambda_1\\,\\dfrac{v_2}{v_1} = ${show(x)} \\times \\dfrac{${c.v2}}{${c.v1}} = ${qty(ans, "m", 4)}$。`,
        ),
        t(
          `The frequency $v/\\lambda$ is the same on both sides: $${show(n(c.v1).div(x), 4)}$ and $${show(n(c.v2).div(ans), 4)}$ in the same units. ✓`,
          `两侧的频率 $v/\\lambda$ 相同：在相同单位下为 $${show(n(c.v1).div(x), 4)}$ 和 $${show(n(c.v2).div(ans), 4)}$。✓`,
        ),
      ),
    });
  },
};

/** huygensPrinciple is the topic of wavelets and the wavefronts they build. */
export const huygensPrinciple: TopicDef = {
  id: "huygens-principle",
  title: t("Huygens' Principle", "惠更斯原理"),
  summary: t(
    "Build wavefronts from wavelets, derive Snell's law from Huygens' construction, and find wavelet radii and wavelengths in a new medium.",
    "用子波作出波面，由惠更斯作图推出斯涅耳定律，求子波半径和新介质中的波长。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["refractive-index-and-speed"],
  encompasses: [],
  intro: t(
    `How does a wave know where to go next? Christiaan Huygens answered in 1678: treat every point of a wavefront as a tiny source, let each send out a wavelet, and the new wavefront is the surface that touches them all.

This simple construction explains why light travels in straight lines, why it reflects at equal angles, why it bends where it slows down, and why waves spread through a gap.`,
    `波怎么“知道”下一步往哪里走？1678 年惠更斯给出了答案：把波面上的每一点看作一个小波源，各自发出子波，新的波面就是与所有子波相切的面。

这个简单的作图说明了光为什么沿直线传播、为什么以相等的角度反射、为什么在变慢处偏折，以及波为什么能穿过缝隙散开。`,
  ),
  knowledgePoints: [huygensKP, refractKP, waveletKP],
};

// The electromagnetic spectrum

const originBank: readonly Situation[] = [
  {
    q: t("What produces the radio waves sent out by a broadcast antenna?", "广播天线发出的无线电波是怎样产生的？"),
    a: t("Electrons driven back and forth along the antenna by an oscillating current", "振荡电流驱动电子沿天线来回运动"),
    wrong: [
      {
        text: t("Electrons jumping between atomic energy levels", "电子在原子能级间跃迁"),
        why: t("Those give visible and ultraviolet light.", "那产生可见光和紫外线。"),
      },
      { text: t("Nuclei decaying", "原子核衰变"), why: t("That gives gamma rays.", "那产生 γ 射线。") },
    ],
    reason: t(
      "**Accelerated charges** radiate; an oscillating current radiates at its own frequency.",
      "**加速运动的电荷**会辐射；振荡电流以自身频率辐射。",
    ),
  },
  {
    q: t("Why does a microwave oven heat water but not dry glass much?", "为什么微波炉能加热水而几乎不加热干燥的玻璃？"),
    a: t("Microwaves set polar water molecules rotating, and the motion becomes heat", "微波使极性的水分子转动，这种运动变成热"),
    wrong: [
      { text: t("Microwaves ionise water", "微波使水电离"), why: t("Their photons have far too little energy.", "它们的光子能量太小了。") },
      { text: t("Glass reflects all microwaves", "玻璃反射全部微波"), why: t("Glass lets them through.", "玻璃让微波通过。") },
    ],
    reason: t("Microwave frequencies match the **rotation** of molecules such as water.", "微波的频率与水等分子的**转动**相匹配。"),
  },
  {
    q: t("Everything around you gives off infrared radiation. What produces it?", "你周围的一切都发出红外辐射。它是怎样产生的？"),
    a: t("The thermal vibration of atoms and molecules at room temperature", "室温下原子和分子的热振动"),
    wrong: [
      {
        text: t("Light from the Sun reflected by everything", "一切物体反射的太阳光"),
        why: t("Objects glow in infrared even in the dark.", "即使在黑暗中，物体也发出红外线。"),
      },
      { text: t("Radioactive decay in all matter", "一切物质中的放射性衰变"), why: t("That is far too rare.", "那太少见了。") },
    ],
    reason: t(
      "At about 300 K, **thermal** radiation peaks near $10\\ \\mu\\mathrm{m}$, in the infrared.",
      "约 300 K 时，**热**辐射的峰值在 $10\\ \\mu\\mathrm{m}$ 附近，属于红外波段。",
    ),
  },
  {
    q: t("What produces the light of a neon sign?", "霓虹灯的光是怎样产生的？"),
    a: t("Outer electrons of excited atoms dropping to lower energy levels", "受激原子的外层电子跃迁到较低能级"),
    wrong: [
      { text: t("Electrons stopped suddenly in metal", "电子在金属中突然停止"), why: t("That gives X-rays.", "那产生 X 射线。") },
      { text: t("Rotation of gas molecules", "气体分子的转动"), why: t("That gives microwaves.", "那产生微波。") },
    ],
    reason: t(
      "Transitions of **outer electrons** release a few electronvolts: visible and ultraviolet light.",
      "**外层电子**跃迁释放几电子伏的能量：可见光和紫外线。",
    ),
  },
  {
    q: t("How does an X-ray tube produce X-rays?", "X 射线管怎样产生 X 射线？"),
    a: t(
      "Fast electrons hit a metal target, are braked sharply and knock out inner electrons",
      "高速电子撞击金属靶，被急剧减速并打出内层电子",
    ),
    wrong: [
      {
        text: t("A hot filament glows very brightly", "灯丝非常亮地发光"),
        why: t("A filament glows in visible and infrared light.", "灯丝发出的是可见光和红外线。"),
      },
      {
        text: t("An antenna oscillates very fast", "天线振荡得非常快"),
        why: t("No antenna can oscillate that fast.", "没有天线能振荡得那么快。"),
      },
    ],
    reason: t(
      "**Braking** radiation and **inner-shell** transitions give photons of thousands of electronvolts.",
      "**轫致辐射**和**内层电子**跃迁产生几千电子伏的光子。",
    ),
  },
  {
    q: t("Where do gamma rays come from?", "γ 射线从哪里来？"),
    a: t(
      "Nuclei changing from a higher to a lower energy state, and other nuclear and particle processes",
      "原子核从高能态跃迁到低能态，以及其他核过程和粒子过程",
    ),
    wrong: [
      {
        text: t("Hot objects", "高温物体"),
        why: t("Even the Sun's surface radiates mostly visible light.", "即使是太阳表面，主要辐射的也是可见光。"),
      },
      { text: t("Outer electrons of atoms", "原子的外层电子"), why: t("Their transitions are far too weak.", "它们的跃迁能量太小。") },
    ],
    reason: t(
      "**Nuclear** energy levels are millions of times farther apart than electron levels.",
      "**原子核**能级的间隔是电子能级的百万倍。",
    ),
  },
  {
    q: t(
      "Why can radio telescopes observe through clouds, but ultraviolet telescopes must be in space?",
      "为什么射电望远镜能透过云层观测，而紫外望远镜必须放在太空？",
    ),
    a: t("The atmosphere is transparent to radio waves but absorbs most ultraviolet", "大气对无线电波透明，却吸收大部分紫外线"),
    wrong: [
      {
        text: t("Radio waves are faster", "无线电波更快"),
        why: t("All electromagnetic waves travel at $c$.", "一切电磁波都以 $c$ 传播。"),
      },
      {
        text: t("Ultraviolet is blocked by light pollution", "紫外线被光污染挡住"),
        why: t("Absorption by ozone and oxygen blocks it.", "臭氧和氧气的吸收挡住了它。"),
      },
    ],
    reason: t(
      "The atmosphere has **windows** in the visible and radio; ozone absorbs ultraviolet.",
      "大气在可见光和无线电波段有**窗口**；臭氧吸收紫外线。",
    ),
  },
  {
    q: t(
      "Why are ultraviolet, X-rays and gamma rays called ionising, but radio waves are not?",
      "为什么紫外线、X 射线和 γ 射线被称为电离辐射，而无线电波不是？",
    ),
    a: t("Each of their photons carries enough energy to knock an electron off an atom", "它们的每个光子都有足够的能量把电子从原子中打出"),
    wrong: [
      {
        text: t("They are much more intense", "它们强得多"),
        why: t("Even very intense radio waves do not ionise.", "即使是很强的无线电波也不会电离。"),
      },
      { text: t("They carry electric charge", "它们带电"), why: t("No electromagnetic wave carries charge.", "电磁波都不带电。") },
    ],
    reason: t("What matters is the **photon energy** $hf$, which grows with frequency.", "关键在于**光子能量** $hf$，它随频率增大。"),
  },
  {
    q: t("What is the same for radio waves, light and gamma rays in empty space?", "在真空中，无线电波、光和 γ 射线有什么相同？"),
    a: t("Their speed, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$", "它们的速度，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$"),
    wrong: [
      {
        text: t("Their wavelength", "波长"),
        why: t("Wavelengths range from kilometres to below $10^{-12}\\ \\mathrm{m}$.", "波长从几千米到 $10^{-12}\\ \\mathrm{m}$ 以下。"),
      },
      { text: t("Their photon energy", "光子能量"), why: t("It grows with frequency.", "它随频率增大。") },
    ],
    reason: t(
      "They are all solutions of **Maxwell's equations**, travelling at $1/\\sqrt{\\mu_0\\varepsilon_0}$.",
      "它们都是**麦克斯韦方程组**的解，速度都是 $1/\\sqrt{\\mu_0\\varepsilon_0}$。",
    ),
  },
  {
    q: t("Why does a thermal camera see people in the dark?", "为什么热像仪能在黑暗中看到人？"),
    a: t("Warm skin gives off more infrared than cooler surroundings", "温暖的皮肤比较冷的周围环境发出更多红外线"),
    wrong: [
      { text: t("It sends out X-rays", "它发出 X 射线"), why: t("It only detects radiation.", "它只探测辐射。") },
      {
        text: t("People reflect visible light in the dark", "人在黑暗中反射可见光"),
        why: t("There is little visible light to reflect.", "没有多少可见光可供反射。"),
      },
    ],
    reason: t(
      "A body at 310 K **emits** strongly near $10\\ \\mu\\mathrm{m}$.",
      "310 K 的人体在 $10\\ \\mu\\mathrm{m}$ 附近**辐射**较强。",
    ),
  },
  {
    q: t("The cosmic microwave background fills the sky. What is it?", "宇宙微波背景辐射充满整个天空。它是什么？"),
    a: t("Thermal radiation left from the early universe, now cooled to about 2.7 K", "早期宇宙留下的热辐射，现已冷却到约 2.7 K"),
    wrong: [
      {
        text: t("Signals from mobile phone masts", "手机基站的信号"),
        why: t("It comes equally from every direction in space.", "它从太空各个方向均匀地传来。"),
      },
      {
        text: t("Gamma rays from the Sun", "来自太阳的 γ 射线"),
        why: t("It is microwaves, from all directions.", "它是来自各个方向的微波。"),
      },
    ],
    reason: t(
      "Cooling stretched its peak from visible light to **millimetre** wavelengths.",
      "宇宙冷却使它的峰值从可见光移到了**毫米**波长。",
    ),
  },
  {
    q: t("Why does glass block most ultraviolet but let visible light through?", "为什么玻璃挡住大部分紫外线，却让可见光通过？"),
    a: t(
      "Electrons in glass absorb photons with the energy of ultraviolet, but not those of visible light",
      "玻璃中的电子吸收紫外线能量的光子，而不吸收可见光的光子",
    ),
    wrong: [
      {
        text: t("Ultraviolet waves are too large to fit through", "紫外线的波太大，穿不过去"),
        why: t("Ultraviolet has the shorter wavelength.", "紫外线的波长更短。"),
      },
      {
        text: t("Glass reflects ultraviolet like a mirror", "玻璃像镜子一样反射紫外线"),
        why: t("It mostly absorbs it.", "它主要是吸收。"),
      },
    ],
    reason: t(
      "Absorption depends on **matching** photon energies to energy levels in the material.",
      "吸收取决于光子能量与材料中能级的**匹配**。",
    ),
  },
];

const originKP = bankKP(
  "how-each-band-is-made-and-absorbed",
  t("How each band is made and absorbed", "各波段怎样产生和被吸收"),
  t(
    `All electromagnetic waves are the same kind of wave, travelling at $c$, but they come from different processes, ordered by their energy:
- **radio**: oscillating currents in antennas;
- **microwaves**: oscillators such as magnetrons, and the rotation of molecules;
- **infrared**: the thermal vibration of atoms and molecules;
- **visible and ultraviolet**: transitions of outer electrons in atoms;
- **X-rays**: fast electrons braked in matter and transitions of inner electrons;
- **gamma rays**: transitions in nuclei.
Matter absorbs a band when its energy levels match the photons, which is why the atmosphere passes visible light and radio but stops ultraviolet and X-rays.

> **Watch out.** Whether radiation ionises depends on the energy of each photon, $hf$, not on the intensity.`,
    `一切电磁波都是同一种波，以 $c$ 传播，但它们来自不同的过程，按能量排序：
- **无线电波**：天线中的振荡电流；
- **微波**：磁控管等振荡器，以及分子的转动；
- **红外线**：原子和分子的热振动；
- **可见光和紫外线**：原子外层电子的跃迁；
- **X 射线**：高速电子在物质中被制动，以及内层电子的跃迁；
- **γ 射线**：原子核的跃迁。
物质的能级与光子能量匹配时就吸收该波段，所以大气让可见光和无线电波通过，却挡住紫外线和 X 射线。

> **注意。** 辐射能否电离取决于每个光子的能量 $hf$，而不是强度。`,
  ),
  originBank,
  t(
    "Ask what energy each photon carries and what in matter has energy levels that far apart.",
    "想一想每个光子的能量多大，物质中什么的能级间隔与之相当。",
  ),
);

const antennaCases: readonly { readonly ask: "half" | "quarter" | "freq"; readonly f: string; readonly what: Text }[] = [
  { ask: "half", f: "1e8", what: t("an FM radio station", "调频广播电台") },
  { ask: "quarter", f: "9e8", what: t("a mobile phone", "手机") },
  { ask: "freq", f: "1.5e7", what: t("a shortwave radio", "短波电台") },
  { ask: "half", f: "6e8", what: t("a television channel", "电视频道") },
  { ask: "quarter", f: "2.4e9", what: t("a Wi-Fi router", "Wi-Fi 路由器") },
  { ask: "freq", f: "1.2e9", what: t("a GPS receiver", "GPS 接收机") },
  { ask: "half", f: "1.5e8", what: t("a marine VHF radio", "船用甚高频电台") },
  { ask: "quarter", f: "4.5e8", what: t("a walkie-talkie", "对讲机") },
  { ask: "freq", f: "2.5e6", what: t("a time-signal transmitter", "授时发射台") },
  { ask: "half", f: "3e9", what: t("a weather radar", "气象雷达") },
  { ask: "quarter", f: "7.5e7", what: t("an aircraft marker beacon", "飞机信标") },
  { ask: "freq", f: "5e9", what: t("a 5 GHz Wi-Fi band", "5 GHz Wi-Fi 频段") },
];

const antennaKP: KnowledgePointDef = {
  id: "antenna-length-and-frequency",
  title: t("Antenna length and frequency", "天线长度与频率"),
  explanation: t(
    `An antenna sends and receives best when its length matches the wavelength $\\lambda = c/f$. A **half-wave dipole** is $\\lambda/2$ long; a **quarter-wave** antenna standing over a conducting ground is $\\lambda/4$ long. An FM station at $100\\ \\mathrm{MHz}$ has $\\lambda = 3.0 \\times 10^{8}/10^{8} = 3\\ \\mathrm{m}$, so its half-wave dipole is $1.5\\ \\mathrm{m}$. Higher frequencies need shorter antennas, which is why a phone can hide its antennas inside its case.

> **Watch out.** Convert MHz and GHz to hertz before dividing: $1\\ \\mathrm{MHz} = 10^{6}\\ \\mathrm{Hz}$, $1\\ \\mathrm{GHz} = 10^{9}\\ \\mathrm{Hz}$.`,
    `天线的长度与波长 $\\lambda = c/f$ 相匹配时，发射和接收效果最好。**半波偶极天线**长 $\\lambda/2$；立在导电地面上的**四分之一波长**天线长 $\\lambda/4$。$100\\ \\mathrm{MHz}$ 的调频电台，$\\lambda = 3.0 \\times 10^{8}/10^{8} = 3\\ \\mathrm{m}$，所以它的半波偶极天线长 $1.5\\ \\mathrm{m}$。频率越高，天线越短，所以手机能把天线藏在机壳里。

> **注意。** 先把 MHz、GHz 化成赫兹再相除：$1\\ \\mathrm{MHz} = 10^{6}\\ \\mathrm{Hz}$，$1\\ \\mathrm{GHz} = 10^{9}\\ \\mathrm{Hz}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(antennaCases);
    const f = n(c.f);
    const lam = cLight.div(f);
    const fTxt = f.toNumber() >= 1e9 ? `${show(f.div(n("1e9")))}\\ \\mathrm{GHz}` : `${show(f.div(n("1e6")))}\\ \\mathrm{MHz}`;
    const cTxt = t("Take $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.", "取 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。");
    if (c.ask === "freq") {
      const L = lam.div(n(2));
      return quantityProblem({
        prompt: t(
          `A half-wave dipole antenna for ${c.what.en} is $${show(L)}\\ \\mathrm{m}$ long. ${cTxt.en} What frequency is it built for?`,
          `${c.what["zh-CN"]}的半波偶极天线长 $${show(L)}\\ \\mathrm{m}$。${cTxt["zh-CN"]}它是为什么频率设计的？`,
        ),
        answer: f,
        unit: "Hz",
        mistakes: [
          { value: cLight.div(L), why: t("The wavelength is twice the antenna's length.", "波长是天线长度的两倍。") },
          {
            value: cLight.div(L.mul(n(4))),
            why: t("A half-wave dipole is $\\lambda/2$ long, so $\\lambda = 2L$.", "半波偶极天线长 $\\lambda/2$，所以 $\\lambda = 2L$。"),
          },
        ],
        solution: withCheck(
          t(
            `$\\lambda = 2L = ${show(lam)}\\ \\mathrm{m}$, so $f = c/\\lambda = 3.0 \\times 10^{8}/${show(lam)} = ${qty(f, "Hz")}$, that is $${fTxt}$.`,
            `$\\lambda = 2L = ${show(lam)}\\ \\mathrm{m}$，所以 $f = c/\\lambda = 3.0 \\times 10^{8}/${show(lam)} = ${qty(f, "Hz")}$，即 $${fTxt}$。`,
          ),
          t(`$f\\lambda = ${show(f.mul(lam))}\\ \\mathrm{m/s} = c$. ✓`, `$f\\lambda = ${show(f.mul(lam))}\\ \\mathrm{m/s} = c$。✓`),
        ),
      });
    }
    const k = c.ask === "half" ? 2 : 4;
    const ans = lam.div(n(k));
    const kind = c.ask === "half" ? t("half-wave dipole", "半波偶极") : t("quarter-wave", "四分之一波长");
    return quantityProblem({
      prompt: t(
        `${c.what.en[0]?.toUpperCase()}${c.what.en.slice(1)} works at $${fTxt}$. ${cTxt.en} How long is a ${kind.en} antenna for it?`,
        `${c.what["zh-CN"]}的工作频率为 $${fTxt}$。${cTxt["zh-CN"]}它的${kind["zh-CN"]}天线有多长？`,
      ),
      answer: ans,
      unit: "m",
      mistakes: [
        { value: lam, why: t(`That is the wavelength; the antenna is $\\lambda/${k}$.`, `那是波长，天线长 $\\lambda/${k}$。`) },
        { value: lam.div(n(6 - k)), why: t(`A ${kind.en} antenna is $\\lambda/${k}$ long.`, `${kind["zh-CN"]}天线长 $\\lambda/${k}$。`) },
        { value: ans.mul(f.toNumber() >= 1e9 ? n("1e9") : n("1e6")), why: t("Convert the frequency to hertz.", "频率要化成赫兹。") },
      ],
      solution: withCheck(
        t(
          `$\\lambda = c/f = 3.0 \\times 10^{8}/${show(f)} = ${show(lam)}\\ \\mathrm{m}$, so the antenna is $\\lambda/${k} = ${qty(ans, "m")}$.`,
          `$\\lambda = c/f = 3.0 \\times 10^{8}/${show(f)} = ${show(lam)}\\ \\mathrm{m}$，所以天线长 $\\lambda/${k} = ${qty(ans, "m")}$。`,
        ),
        t(
          `$${k} \\times ${show(ans)} = ${show(lam)}\\ \\mathrm{m} = \\lambda$. ✓`,
          `$${k} \\times ${show(ans)} = ${show(lam)}\\ \\mathrm{m} = \\lambda$。✓`,
        ),
      ),
    });
  },
};

const waveEqCases: readonly { readonly ask: "lambda" | "f" | "B"; readonly k: string; readonly E0: number }[] = [
  { ask: "lambda", k: "1.2e7", E0: 300 },
  { ask: "f", k: "2.1", E0: 60 },
  { ask: "B", k: "40", E0: 150 },
  { ask: "lambda", k: "0.5", E0: 9 },
  { ask: "f", k: "1.5e7", E0: 450 },
  { ask: "B", k: "1e10", E0: 6000 },
  { ask: "lambda", k: "200", E0: 24 },
  { ask: "f", k: "6e-3", E0: 3 },
  { ask: "B", k: "8e6", E0: 1200 },
  { ask: "lambda", k: "6e10", E0: 15 },
  { ask: "f", k: "30", E0: 90 },
  { ask: "B", k: "0.02", E0: 0.6 },
];
const bandOf = (lam: number) =>
  lam > 1
    ? t("radio waves", "无线电波")
    : lam > 1e-3
      ? t("microwaves", "微波")
      : lam > 7.6e-7
        ? t("infrared", "红外线")
        : lam > 4e-7
          ? t("visible light", "可见光")
          : lam > 1e-8
            ? t("ultraviolet", "紫外线")
            : t("X-rays or gamma rays", "X 射线或 γ 射线");

const waveEqKP: KnowledgePointDef = {
  id: "reading-a-plane-electromagnetic-wave",
  title: t("Reading a plane electromagnetic wave", "读懂平面电磁波的表达式"),
  explanation: t(
    `A plane wave travelling along $x$ has
$$E_y = E_0\\sin(kx - \\omega t), \\qquad B_z = B_0\\sin(kx - \\omega t),$$
with wave number $k = 2\\pi/\\lambda$, angular frequency $\\omega = 2\\pi f = ck$ and amplitudes related by $B_0 = E_0/c$. The wavelength $\\lambda = 2\\pi/k$ places the wave in the spectrum: $k = 1.2 \\times 10^{7}\\ \\mathrm{rad/m}$ gives $\\lambda = 524\\ \\mathrm{nm}$, green light.

> **Watch out.** $k$ and $\\omega$ are in radians: divide by $2\\pi$ to get $1/\\lambda$ and $f$.`,
    `沿 $x$ 方向传播的平面波为
$$E_y = E_0\\sin(kx - \\omega t),\\qquad B_z = B_0\\sin(kx - \\omega t)$$
波数 $k = 2\\pi/\\lambda$，角频率 $\\omega = 2\\pi f = ck$，振幅关系为 $B_0 = E_0/c$。由波长 $\\lambda = 2\\pi/k$ 可以确定它在电磁波谱中的位置：$k = 1.2 \\times 10^{7}\\ \\mathrm{rad/m}$ 给出 $\\lambda = 524\\ \\mathrm{nm}$，是绿光。

> **注意。** $k$ 和 $\\omega$ 以弧度为单位：除以 $2\\pi$ 才得到 $1/\\lambda$ 和 $f$。`,
  ),
  generate(rng) {
    const c = rng.cycle(waveEqCases);
    const kN = n(c.k).toNumber();
    const lam = (2 * Math.PI) / kN;
    const band = bandOf(lam);
    const field = t(
      `The electric field of a plane electromagnetic wave in vacuum is $E_y = ${c.E0}\\sin(${show(n(c.k))}\\,x - \\omega t)\\ \\mathrm{V/m}$, with $x$ in metres. Take $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.`,
      `真空中一列平面电磁波的电场为 $E_y = ${c.E0}\\sin(${show(n(c.k))}\\,x - \\omega t)\\ \\mathrm{V/m}$，$x$ 以米为单位。取 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。`,
    );
    if (c.ask === "lambda") {
      const ans = decimal(lam);
      return quantityProblem({
        prompt: t(`${field.en} What is its wavelength?`, `${field["zh-CN"]}它的波长是多少？`),
        answer: ans,
        unit: "m",
        mistakes: [
          { value: decimal(1 / kN), why: t("$\\lambda = 2\\pi/k$: include the $2\\pi$.", "$\\lambda = 2\\pi/k$：不要漏掉 $2\\pi$。") },
          { value: decimal(kN / (2 * Math.PI)), why: t("That is $1/\\lambda$.", "那是 $1/\\lambda$。") },
        ],
        solution: withCheck(
          t(
            `$\\lambda = \\dfrac{2\\pi}{k} = \\dfrac{2\\pi}{${show(n(c.k))}} = ${qty(ans, "m", 3)}$, which is ${band.en}.`,
            `$\\lambda = \\dfrac{2\\pi}{k} = \\dfrac{2\\pi}{${show(n(c.k))}} = ${qty(ans, "m", 3)}$，属于${band["zh-CN"]}。`,
          ),
          t(
            `$k\\lambda = ${show(n(c.k))} \\times ${show(ans, 4)} = ${show(decimal(kN * lam), 4)} = 2\\pi$. ✓`,
            `$k\\lambda = ${show(n(c.k))} \\times ${show(ans, 4)} = ${show(decimal(kN * lam), 4)} = 2\\pi$。✓`,
          ),
        ),
      });
    }
    if (c.ask === "f") {
      const fq = (3e8 * kN) / (2 * Math.PI);
      const ans = decimal(fq);
      return quantityProblem({
        prompt: t(`${field.en} What is its frequency?`, `${field["zh-CN"]}它的频率是多少？`),
        answer: ans,
        unit: "Hz",
        mistakes: [
          {
            value: decimal(3e8 * kN),
            why: t("That is $\\omega = ck$; divide by $2\\pi$ for $f$.", "那是 $\\omega = ck$，除以 $2\\pi$ 才是 $f$。"),
          },
          { value: decimal(3e8 / kN), why: t("$\\omega = ck$, so $f = ck/2\\pi$.", "$\\omega = ck$，所以 $f = ck/2\\pi$。") },
        ],
        solution: withCheck(
          t(
            `$\\omega = ck = ${show(decimal(3e8 * kN), 4)}\\ \\mathrm{rad/s}$, so $f = \\omega/2\\pi = ${qty(ans, "Hz", 3)}$, which is ${band.en}.`,
            `$\\omega = ck = ${show(decimal(3e8 * kN), 4)}\\ \\mathrm{rad/s}$，所以 $f = \\omega/2\\pi = ${qty(ans, "Hz", 3)}$，属于${band["zh-CN"]}。`,
          ),
          t(
            `$f\\lambda = ${show(ans, 4)} \\times ${show(decimal(lam), 4)} = ${show(decimal(fq * lam), 4)}\\ \\mathrm{m/s} = c$. ✓`,
            `$f\\lambda = ${show(ans, 4)} \\times ${show(decimal(lam), 4)} = ${show(decimal(fq * lam), 4)}\\ \\mathrm{m/s} = c$。✓`,
          ),
        ),
      });
    }
    const B0 = n(c.E0).div(cLight);
    return quantityProblem({
      prompt: t(`${field.en} What is the amplitude of its magnetic field?`, `${field["zh-CN"]}它的磁场振幅是多少？`),
      answer: B0,
      unit: "T",
      mistakes: [
        { value: n(c.E0).mul(cLight), why: t("$B_0 = E_0/c$: divide by $c$.", "$B_0 = E_0/c$：要除以 $c$。") },
        {
          value: n(c.E0).div(n(c.k)),
          why: t("The wave number does not set the amplitude; $B_0 = E_0/c$.", "波数不决定振幅；$B_0 = E_0/c$。"),
        },
      ],
      solution: withCheck(
        t(
          `$B_0 = \\dfrac{E_0}{c} = \\dfrac{${c.E0}}{3.0 \\times 10^{8}} = ${qty(B0, "T", 3)}$.`,
          `$B_0 = \\dfrac{E_0}{c} = \\dfrac{${c.E0}}{3.0 \\times 10^{8}} = ${qty(B0, "T", 3)}$。`,
        ),
        t(
          `$cB_0 = ${show(cLight.mul(B0))}\\ \\mathrm{V/m} = E_0$, whatever the wavelength (here ${band.en}). ✓`,
          `$cB_0 = ${show(cLight.mul(B0))}\\ \\mathrm{V/m} = E_0$，与波长无关（这里是${band["zh-CN"]}）。✓`,
        ),
      ),
    });
  },
};

/** theElectromagneticSpectrum is the topic of the bands of electromagnetic waves, their sources, antennas and plane-wave fields. */
export const theElectromagneticSpectrum: TopicDef = {
  id: "the-electromagnetic-spectrum",
  title: t("The Electromagnetic Spectrum", "电磁波谱"),
  summary: t(
    "Explain how each band of the spectrum is produced and absorbed, size antennas to frequencies, and read the wavelength, frequency and fields of a plane wave.",
    "说明电磁波谱各波段怎样产生和被吸收，按频率确定天线长度，读出平面波的波长、频率和场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["energy-and-momentum-of-em-waves"],
  encompasses: [],
  intro: t(
    `Maxwell's equations allow electromagnetic waves of any wavelength, all travelling at the same speed. Nature uses the whole range: kilometre-long radio waves from oscillating currents, infrared from warm bodies, light from atoms, gamma rays from nuclei.

What tells the bands apart is how they are made and what absorbs them, and that in turn is set by the energy each photon carries.`,
    `麦克斯韦方程组允许任何波长的电磁波存在，它们的速度都相同。自然界用到了整个范围：振荡电流产生长达千米的无线电波，温暖的物体发出红外线，原子发光，原子核发出 γ 射线。

区分各波段的是它们怎样产生、被什么吸收，而这又由每个光子携带的能量决定。`,
  ),
  knowledgePoints: [originKP, antennaKP, waveEqKP],
};

// X-ray diffraction by crystals

/** braggFigure draws crystal planes a distance d apart, to scale, and two rays reflected at the glancing angle θ. */
const braggFigure = (dNm: number, th: number, dLabel: string, thLabel: string) => {
  const ds = dNm * 120;
  const y1 = 105;
  const y2 = y1 + ds;
  const x0 = 180;
  const rad = (th * Math.PI) / 180;
  const L = 95;
  const [cx, sy] = [Math.cos(rad), Math.sin(rad)];
  const planes = [0, 1, 2]
    .map((i) => {
      const y = y1 + i * ds;
      const dots = Array.from(
        { length: 11 },
        (_, j) => `<circle cx="${40 + j * 28}" cy="${r2(y)}" r="2.5" fill="currentColor" stroke="none"/>`,
      ).join("");
      return `${seg(30, y, 330, y, ' stroke-opacity="0.5"')}${dots}`;
    })
    .join("");
  const ray = (y: number, x: number) =>
    `${arrowTo(x - L * cx, y - L * sy, x - L * 0.35 * cx, y - L * 0.35 * sy)}${seg(x - L * 0.35 * cx, y - L * 0.35 * sy, x, y, ' class="accent" stroke-width="2"')}${arrowTo(x, y, x + L * cx, y - L * sy)}`;
  const bx = 306;
  const R0 = Math.max(40, 18 / Math.tan(rad));
  const lowLo = R0 * Math.tan(rad) - ds;
  const lowHi = (R0 + 26) * Math.tan(rad) - ds;
  const R = lowHi < 2 || lowLo > 20 ? R0 : L * cx + 8;
  const arc = `<path d="M ${x0 + 26} ${y1} A 26 26 0 0 0 ${r2(x0 + 26 * cx)} ${r2(y1 - 26 * sy)}" stroke-width="1"/>`;
  return svg(
    400,
    Math.round(y1 + 2 * ds + 20),
    `${planes}${ray(y1, x0)}${ray(y2, x0)}${arc}${seg(bx, y1, bx, y2, ' stroke-width="1"')}${seg(bx - 6, y1, bx + 6, y1)}${seg(bx - 6, y2, bx + 6, y2)}${label(bx + 10, (y1 + y2) / 2 + 5, dLabel, "start")}${label(x0 + R, y1 - 5, thLabel, "start")}`,
  );
};

const angleCases: readonly { readonly d: number; readonly lam: number; readonly m: number; readonly what: Text }[] = [
  { d: 0.282, lam: 0.154, m: 1, what: t("rock salt", "岩盐") },
  { d: 0.282, lam: 0.154, m: 2, what: t("rock salt", "岩盐") },
  { d: 0.201, lam: 0.154, m: 1, what: t("a nickel crystal", "镍晶体") },
  { d: 0.314, lam: 0.071, m: 1, what: t("silicon", "硅") },
  { d: 0.314, lam: 0.071, m: 3, what: t("silicon", "硅") },
  { d: 0.234, lam: 0.154, m: 1, what: t("aluminium", "铝") },
  { d: 0.4, lam: 0.1, m: 2, what: t("a crystal", "某晶体") },
  { d: 0.25, lam: 0.15, m: 1, what: t("a crystal", "某晶体") },
  { d: 0.3, lam: 0.12, m: 2, what: t("a mineral", "某矿物") },
  { d: 0.205, lam: 0.179, m: 1, what: t("iron", "铁") },
  { d: 0.35, lam: 0.154, m: 2, what: t("a salt crystal", "某盐晶体") },
  { d: 0.18, lam: 0.071, m: 2, what: t("a metal", "某金属") },
];
const ordinal = (m: number) => t(["first", "second", "third"][m - 1] ?? `${m}th`, ["一", "二", "三"][m - 1] ?? `${m}`);

const angleKP: KnowledgePointDef = {
  id: "bragg-angle-for-crystal-planes",
  title: t("The Bragg angle for crystal planes", "晶面的布拉格角"),
  explanation: t(
    `A crystal is a regular stack of atomic planes a distance $d$ apart, about $0.1$–$0.5\\ \\mathrm{nm}$, comparable to X-ray wavelengths. X-rays striking the planes at a **glancing angle** $\\theta$ (measured from the planes) are scattered by every plane; the ray from the next plane down travels an extra $2d\\sin\\theta$. The reflections add strongly when this is a whole number of wavelengths, **Bragg's law**:
$$2d\\sin\\theta = m\\lambda, \\qquad m = 1, 2, 3, \\ldots$$
For rock salt, $d = 0.282\\ \\mathrm{nm}$, and X-rays of $0.154\\ \\mathrm{nm}$, the first order is at $\\sin\\theta = 0.154/0.564$, $\\theta = 15.8^\\circ$.

> **Watch out.** $\\theta$ is measured from the **planes**, not from the normal as in refraction; the beam is turned through $2\\theta$.`,
    `晶体是一层层规则排列的原子平面，间距 $d$ 约为 $0.1$～$0.5\\ \\mathrm{nm}$，与 X 射线的波长相当。X 射线以**掠射角** $\\theta$（从晶面量起）射到晶面上，被每一层晶面散射；下一层晶面反射的射线多走 $2d\\sin\\theta$。当它等于波长的整数倍时，反射强烈叠加，这就是**布拉格定律**：
$$2d\\sin\\theta = m\\lambda,\\qquad m = 1, 2, 3, \\ldots$$
岩盐的 $d = 0.282\\ \\mathrm{nm}$，用 $0.154\\ \\mathrm{nm}$ 的 X 射线，一级反射在 $\\sin\\theta = 0.154/0.564$ 处，$\\theta = 15.8^\\circ$。

> **注意。** $\\theta$ 从**晶面**量起，不像折射那样从法线量起；射线共偏转 $2\\theta$。`,
  ),
  generate(rng) {
    const c = rng.cycle(angleCases);
    const rad = Math.PI / 180;
    const s = (c.m * c.lam) / (2 * c.d);
    const th = Math.asin(s) / rad;
    const ans = decimal(th);
    return quantityProblem({
      prompt: t(
        `X-rays of wavelength $${c.lam}\\ \\mathrm{nm}$ fall on ${c.what.en}, whose atomic planes are $${c.d}\\ \\mathrm{nm}$ apart. At what glancing angle to the planes is the ${ordinal(c.m).en}-order Bragg reflection found?`,
        `波长 $${c.lam}\\ \\mathrm{nm}$ 的 X 射线射到${c.what["zh-CN"]}上，其原子晶面间距为 $${c.d}\\ \\mathrm{nm}$。第${ordinal(c.m)["zh-CN"]}级布拉格反射出现在与晶面成多大掠射角处？`,
      ),
      answer: ans,
      unit: "°",
      mistakes: [
        {
          value: decimal(Math.asin(Math.min(1, (c.m * c.lam) / c.d)) / rad),
          why: t("The path difference is $2d\\sin\\theta$: include the 2.", "程差为 $2d\\sin\\theta$：不要漏掉 2。"),
        },
        {
          value: decimal(90 - th),
          why: t("That is measured from the normal; the Bragg angle is from the planes.", "那是从法线量起的；布拉格角从晶面量起。"),
        },
        { value: decimal(2 * th), why: t("That is the angle the beam turns through, $2\\theta$.", "那是射线偏转的角度 $2\\theta$。") },
      ],
      solution: withCheck(
        t(
          `$\\sin\\theta = \\dfrac{m\\lambda}{2d} = \\dfrac{${c.m} \\times ${c.lam}}{2 \\times ${c.d}} = ${show(decimal(s), 4)}$, so $\\theta = ${show(ans, 3)}^\\circ$.`,
          `$\\sin\\theta = \\dfrac{m\\lambda}{2d} = \\dfrac{${c.m} \\times ${c.lam}}{2 \\times ${c.d}} = ${show(decimal(s), 4)}$，所以 $\\theta = ${show(ans, 3)}^\\circ$。`,
        ),
        t(
          `$2d\\sin\\theta = ${show(decimal(2 * c.d * s), 4)}\\ \\mathrm{nm} = ${c.m}\\lambda$. ✓`,
          `$2d\\sin\\theta = ${show(decimal(2 * c.d * s), 4)}\\ \\mathrm{nm} = ${c.m}\\lambda$。✓`,
        ),
      ),
    });
  },
};

const spacingCases: readonly { readonly ask: "d" | "lam"; readonly th: number; readonly x: number; readonly m: number }[] = [
  { ask: "d", th: 20, x: 0.154, m: 1 },
  { ask: "lam", th: 15, x: 0.3, m: 1 },
  { ask: "d", th: 12, x: 0.071, m: 1 },
  { ask: "d", th: 35, x: 0.154, m: 2 },
  { ask: "lam", th: 22, x: 0.25, m: 1 },
  { ask: "d", th: 26, x: 0.179, m: 1 },
  { ask: "d", th: 18, x: 0.1, m: 2 },
  { ask: "lam", th: 30, x: 0.2, m: 2 },
  { ask: "d", th: 40, x: 0.154, m: 3 },
  { ask: "d", th: 9, x: 0.071, m: 1 },
  { ask: "lam", th: 28, x: 0.35, m: 2 },
  { ask: "d", th: 24, x: 0.12, m: 1 },
];

const spacingKP: KnowledgePointDef = {
  id: "crystal-plane-spacing-and-x-ray-wavelength",
  title: t("Plane spacing and X-ray wavelength from a reflection", "由反射求晶面间距和 X 射线波长"),
  explanation: t(
    `Bragg's law $2d\\sin\\theta = m\\lambda$ works both ways. With X-rays of known wavelength, the angle of a reflection gives the spacing of the planes,
$$d = \\frac{m\\lambda}{2\\sin\\theta};$$
with a crystal of known spacing, it gives the wavelength, $\\lambda = 2d\\sin\\theta/m$, which is how X-ray spectrometers measure wavelengths. A first-order reflection of $0.154\\ \\mathrm{nm}$ X-rays at $20^\\circ$ gives $d = 0.154/(2\\sin 20^\\circ) = 0.225\\ \\mathrm{nm}$.

> **Watch out.** Use the order $m$ given: a second-order reflection at the same angle means planes twice as far apart.`,
    `布拉格定律 $2d\\sin\\theta = m\\lambda$ 可以双向使用。用已知波长的 X 射线，由反射角求晶面间距：
$$d = \\frac{m\\lambda}{2\\sin\\theta}$$
用已知间距的晶体，可以求波长 $\\lambda = 2d\\sin\\theta/m$，X 射线谱仪就是这样测波长的。$0.154\\ \\mathrm{nm}$ 的 X 射线在 $20^\\circ$ 处的一级反射给出 $d = 0.154/(2\\sin 20^\\circ) = 0.225\\ \\mathrm{nm}$。

> **注意。** 要用所给的级次 $m$：同样角度的二级反射意味着晶面间距大一倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(spacingCases);
    const rad = Math.PI / 180;
    const sn = Math.sin(c.th * rad);
    const order = ordinal(c.m);
    if (c.ask === "d") {
      const d = (c.m * c.x) / (2 * sn);
      const ans = decimal(d);
      return {
        ...quantityProblem({
          prompt: t(
            `X-rays of wavelength $${c.x}\\ \\mathrm{nm}$ give a ${order.en}-order Bragg reflection at a glancing angle of $${c.th}^\\circ$, as in the figure. What is the spacing of the atomic planes, in nanometres?`,
            `如图，波长 $${c.x}\\ \\mathrm{nm}$ 的 X 射线在掠射角 $${c.th}^\\circ$ 处产生第${order["zh-CN"]}级布拉格反射。原子晶面间距是多少纳米？`,
          ),
          answer: ans,
          unit: "",
          mistakes: [
            {
              value: decimal((c.m * c.x) / sn),
              why: t("$d = m\\lambda/(2\\sin\\theta)$: divide by 2 as well.", "$d = m\\lambda/(2\\sin\\theta)$：还要除以 2。"),
            },
            {
              value: decimal((c.m * c.x) / (2 * Math.cos(c.th * rad))),
              why: t("The glancing angle is from the planes, so use $\\sin\\theta$.", "掠射角从晶面量起，所以用 $\\sin\\theta$。"),
            },
            ...(c.m > 1
              ? [
                  {
                    value: decimal(c.x / (2 * sn)),
                    why: t(`This is order ${c.m}: multiply by $m = ${c.m}$.`, `这是第 ${c.m} 级：要乘以 $m = ${c.m}$。`),
                  },
                ]
              : []),
          ],
          solution: withCheck(
            t(
              `$d = \\dfrac{m\\lambda}{2\\sin\\theta} = \\dfrac{${c.m} \\times ${c.x}}{2\\sin ${c.th}^\\circ} = ${show(ans, 3)}\\ \\mathrm{nm}$.`,
              `$d = \\dfrac{m\\lambda}{2\\sin\\theta} = \\dfrac{${c.m} \\times ${c.x}}{2\\sin ${c.th}^\\circ} = ${show(ans, 3)}\\ \\mathrm{nm}$。`,
            ),
            t(
              `$2d\\sin\\theta = ${show(decimal(2 * d * sn), 4)}\\ \\mathrm{nm} = ${c.m}\\lambda$, a spacing typical of crystals. ✓`,
              `$2d\\sin\\theta = ${show(decimal(2 * d * sn), 4)}\\ \\mathrm{nm} = ${c.m}\\lambda$，是晶体典型的间距。✓`,
            ),
          ),
        }),
        figure: fig(
          braggFigure(d, c.th, "d = ?", `${c.th}°`),
          `Three rows of atoms in parallel planes; two X-ray beams strike the top two planes at ${c.th}° and reflect at the same angle. The spacing d is marked.`,
          `三排原子位于平行晶面上；两束 X 射线以 ${c.th}° 射到上面两层晶面并以同样角度反射。图中标出了间距 d。`,
        ),
      };
    }
    const lam = (2 * c.x * sn) / c.m;
    const ans = decimal(lam);
    return {
      ...quantityProblem({
        prompt: t(
          `A crystal with planes $${c.x}\\ \\mathrm{nm}$ apart gives a ${order.en}-order Bragg reflection at a glancing angle of $${c.th}^\\circ$, as in the figure. What is the X-ray wavelength, in nanometres?`,
          `如图，晶面间距 $${c.x}\\ \\mathrm{nm}$ 的晶体在掠射角 $${c.th}^\\circ$ 处产生第${order["zh-CN"]}级布拉格反射。X 射线的波长是多少纳米？`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          {
            value: decimal((c.x * sn) / c.m),
            why: t("The path difference is $2d\\sin\\theta$: include the 2.", "程差为 $2d\\sin\\theta$：不要漏掉 2。"),
          },
          {
            value: decimal((2 * c.x * Math.cos(c.th * rad)) / c.m),
            why: t("The glancing angle is from the planes, so use $\\sin\\theta$.", "掠射角从晶面量起，所以用 $\\sin\\theta$。"),
          },
          ...(c.m > 1 ? [{ value: decimal(2 * c.x * sn), why: t(`Divide by the order $m = ${c.m}$.`, `要除以级次 $m = ${c.m}$。`) }] : []),
        ],
        solution: withCheck(
          t(
            `$\\lambda = \\dfrac{2d\\sin\\theta}{m} = \\dfrac{2 \\times ${c.x} \\times \\sin ${c.th}^\\circ}{${c.m}} = ${show(ans, 3)}\\ \\mathrm{nm}$.`,
            `$\\lambda = \\dfrac{2d\\sin\\theta}{m} = \\dfrac{2 \\times ${c.x} \\times \\sin ${c.th}^\\circ}{${c.m}} = ${show(ans, 3)}\\ \\mathrm{nm}$。`,
          ),
          t(
            `It is in the X-ray range, about $0.01$–$1\\ \\mathrm{nm}$, and $${c.m}\\lambda = ${show(decimal(c.m * lam), 4)}\\ \\mathrm{nm} = 2d\\sin\\theta$. ✓`,
            `它在 X 射线范围（约 $0.01$～$1\\ \\mathrm{nm}$）内，且 $${c.m}\\lambda = ${show(decimal(c.m * lam), 4)}\\ \\mathrm{nm} = 2d\\sin\\theta$。✓`,
          ),
        ),
      }),
      figure: fig(
        braggFigure(c.x, c.th, `d = ${c.x} nm`, `${c.th}°`),
        `Three rows of atoms in parallel planes ${c.x} nm apart; two X-ray beams strike the top two planes at ${c.th}° and reflect at the same angle.`,
        `三排原子位于间距 ${c.x} nm 的平行晶面上；两束 X 射线以 ${c.th}° 射到上面两层晶面并以同样角度反射。`,
      ),
    };
  },
};

const crystalBank: readonly Situation[] = [
  {
    q: t(
      "Why are X-rays, not visible light, used to study the arrangement of atoms in crystals?",
      "为什么研究晶体中原子的排列要用 X 射线而不用可见光？",
    ),
    a: t(
      "Their wavelengths are comparable to the spacing of atoms; light's are thousands of times longer",
      "X 射线的波长与原子间距相当；可见光的波长长几千倍",
    ),
    wrong: [
      { text: t("X-rays are brighter", "X 射线更亮"), why: t("Brightness does not matter; wavelength does.", "关键是波长，不是亮度。") },
      { text: t("Light cannot enter crystals", "光不能进入晶体"), why: t("Many crystals are transparent.", "许多晶体是透明的。") },
    ],
    reason: t(
      "Bragg's law needs $m\\lambda = 2d\\sin\\theta \\le 2d$: the **wavelength** must not exceed $2d$.",
      "布拉格定律要求 $m\\lambda = 2d\\sin\\theta \\le 2d$：**波长**不能超过 $2d$。",
    ),
  },
  {
    q: t("How is a crystal like a diffraction grating?", "晶体和衍射光栅有什么相似之处？"),
    a: t(
      "Its regularly spaced planes scatter waves that interfere strongly only in certain directions",
      "它规则排列的晶面散射的波只在某些方向强烈干涉加强",
    ),
    wrong: [
      { text: t("Both are made of glass", "两者都是玻璃做的"), why: t("The likeness is the regular spacing.", "相似之处在于规则的间距。") },
      {
        text: t("Both absorb all X-rays", "两者都吸收全部 X 射线"),
        why: t("Both send waves in chosen directions.", "两者都把波送到特定方向。"),
      },
    ],
    reason: t(
      "A crystal is a **three-dimensional grating** with spacings near $0.1\\ \\mathrm{nm}$.",
      "晶体是间距约 $0.1\\ \\mathrm{nm}$ 的**三维光栅**。",
    ),
  },
  {
    q: t("What was learned from X-ray diffraction pictures of DNA in 1952?", "1952 年的 DNA X 射线衍射照片揭示了什么？"),
    a: t("That DNA is a helix, which led to its double-helix structure", "DNA 是螺旋结构，进而得出它的双螺旋结构"),
    wrong: [
      { text: t("That DNA is a single atom", "DNA 是一个原子"), why: t("It is a huge molecule.", "它是巨大的分子。") },
      {
        text: t("That DNA emits X-rays", "DNA 发出 X 射线"),
        why: t("It scattered X-rays shone on it.", "它散射了照射到它上面的 X 射线。"),
      },
    ],
    reason: t("The cross-shaped **diffraction pattern** of Photo 51 revealed a helix.", "“51 号照片”的十字形**衍射图样**揭示了螺旋结构。"),
  },
  {
    q: t("Why does Bragg's law use $2d\\sin\\theta$?", "为什么布拉格定律里是 $2d\\sin\\theta$？"),
    a: t(
      "The ray from the next plane travels an extra $d\\sin\\theta$ going in and again coming out",
      "下一层晶面反射的射线，进去和出来各多走 $d\\sin\\theta$",
    ),
    wrong: [
      {
        text: t("Each plane reflects twice", "每层晶面反射两次"),
        why: t("Each reflects once; the extra path is on both legs.", "每层只反射一次；多出的路程在去和回两段上。"),
      },
      { text: t("There are always two planes", "总是只有两层晶面"), why: t("Many planes contribute.", "许多层晶面都有贡献。") },
    ],
    reason: t("The **path difference** between neighbouring planes is $2d\\sin\\theta$.", "相邻晶面之间的**程差**为 $2d\\sin\\theta$。"),
  },
  {
    q: t(
      "A beam is Bragg reflected at glancing angle $\\theta$. Through what angle has it been turned?",
      "一束射线以掠射角 $\\theta$ 发生布拉格反射。它偏转了多大角度？",
    ),
    a: t("$2\\theta$", "$2\\theta$"),
    wrong: [
      {
        text: t("$\\theta$", "$\\theta$"),
        why: t("It comes in at $\\theta$ and leaves at $\\theta$ the other side.", "它以 $\\theta$ 入射，又以 $\\theta$ 从另一侧射出。"),
      },
      { text: t("$90^\\circ - \\theta$", "$90^\\circ - \\theta$"), why: t("That is the angle to the normal.", "那是与法线的夹角。") },
    ],
    reason: t("Diffractometers scan the detector angle **$2\\theta$**.", "衍射仪扫描的是探测器角度 **$2\\theta$**。"),
  },
  {
    q: t(
      "Why does a powder of tiny crystals give rings of X-rays instead of spots?",
      "为什么微小晶粒组成的粉末给出 X 射线的环，而不是斑点？",
    ),
    a: t(
      "The crystals point every way, so each spacing reflects at its Bragg angle around a cone",
      "晶粒朝向各个方向，每种间距都在自己的布拉格角处沿锥面反射",
    ),
    wrong: [
      {
        text: t("Powder absorbs the centre of the beam", "粉末吸收了射线中心"),
        why: t("Rings come from orientations, not absorption.", "环来自取向，而不是吸收。"),
      },
      { text: t("Powder has no planes", "粉末没有晶面"), why: t("Each grain is a crystal with planes.", "每个晶粒都是有晶面的晶体。") },
    ],
    reason: t(
      "Random **orientations** spread each Bragg reflection round a cone of half-angle $2\\theta$.",
      "随机的**取向**使每个布拉格反射分布在半顶角为 $2\\theta$ 的锥面上。",
    ),
  },
  {
    q: t(
      "Two materials give X-ray patterns with rings at exactly the same angles. What does that suggest?",
      "两种材料的 X 射线图样中环的角度完全相同。这说明什么？",
    ),
    a: t(
      "They have the same crystal structure and spacings, so probably the same substance",
      "它们的晶体结构和间距相同，很可能是同一种物质",
    ),
    wrong: [
      { text: t("They have the same colour", "它们颜色相同"), why: t("Colour does not set Bragg angles.", "颜色不决定布拉格角。") },
      {
        text: t("They have the same mass", "它们质量相同"),
        why: t("The pattern depends on the spacings, not the mass.", "图样取决于间距，而不是质量。"),
      },
    ],
    reason: t(
      "A powder pattern is a **fingerprint** of a crystal; laboratories identify minerals and drugs this way.",
      "粉末图样是晶体的**指纹**；实验室用它鉴定矿物和药物。",
    ),
  },
  {
    q: t("In Bragg's law, what is $\\theta$ measured from?", "布拉格定律中的 $\\theta$ 从哪里量起？"),
    a: t("From the atomic planes", "从原子晶面量起"),
    wrong: [
      {
        text: t("From the normal to the planes", "从晶面的法线量起"),
        why: t("That is the convention for refraction, not Bragg reflection.", "那是折射的约定，不是布拉格反射的。"),
      },
      {
        text: t("From the detector", "从探测器量起"),
        why: t("It is the angle between the beam and the planes.", "它是射线与晶面的夹角。"),
      },
    ],
    reason: t("$\\theta$ is the **glancing angle** between the beam and the planes.", "$\\theta$ 是射线与晶面之间的**掠射角**。"),
  },
  {
    q: t("Why do electrons also give Bragg reflections from crystals?", "为什么电子也能从晶体上产生布拉格反射？"),
    a: t("Electrons have a de Broglie wavelength that can match the spacing of atoms", "电子有德布罗意波长，可以与原子间距相当"),
    wrong: [
      {
        text: t("Electrons are X-rays", "电子就是 X 射线"),
        why: t("They are particles with mass and charge.", "它们是有质量、带电的粒子。"),
      },
      {
        text: t("Electrons are attracted to planes", "电子被晶面吸引"),
        why: t("The reflections come from interference of waves.", "反射来自波的干涉。"),
      },
    ],
    reason: t(
      "Davisson and Germer's electron diffraction in 1927 confirmed **matter waves**.",
      "1927 年戴维森和革末的电子衍射证实了**物质波**。",
    ),
  },
  {
    q: t("What sets which angles give strong X-ray reflections from a crystal?", "什么决定晶体在哪些角度给出强的 X 射线反射？"),
    a: t("The spacings of its sets of planes and the X-ray wavelength", "它各组晶面的间距和 X 射线的波长"),
    wrong: [
      {
        text: t("The size of the crystal", "晶体的大小"),
        why: t("Size changes the sharpness, not the angles.", "大小影响清晰程度，不影响角度。"),
      },
      { text: t("The intensity of the beam", "射线的强度"), why: t("Intensity does not change the angles.", "强度不改变角度。") },
    ],
    reason: t("Bragg's law links the angles to **$d$ and $\\lambda$** only.", "布拉格定律只把角度与 **$d$ 和 $\\lambda$** 联系起来。"),
  },
  {
    q: t("Why does each crystal give reflections from several sets of planes?", "为什么每种晶体会给出几组晶面的反射？"),
    a: t(
      "Atoms in a lattice line up in planes in many directions, each set with its own spacing",
      "晶格中的原子在许多方向上排成晶面，每组晶面有自己的间距",
    ),
    wrong: [
      {
        text: t("The X-ray beam splits in the crystal", "X 射线在晶体中分裂"),
        why: t("Different planes reflect the same beam.", "不同的晶面反射同一束射线。"),
      },
      {
        text: t("Crystals contain several kinds of X-rays", "晶体中有几种 X 射线"),
        why: t("The X-rays come from the source.", "X 射线来自光源。"),
      },
    ],
    reason: t("The many **plane spacings** together reveal the lattice.", "许多组**晶面间距**一起揭示了晶格。"),
  },
  {
    q: t(
      "For a fixed crystal and order, what happens to the Bragg angle if the X-ray wavelength is made shorter?",
      "晶体和级次不变，X 射线波长变短时，布拉格角怎样变化？",
    ),
    a: t("It becomes smaller", "变小"),
    wrong: [
      {
        text: t("It becomes larger", "变大"),
        why: t("$\\sin\\theta = m\\lambda/2d$ falls with $\\lambda$.", "$\\sin\\theta = m\\lambda/2d$ 随 $\\lambda$ 减小。"),
      },
      { text: t("It stays the same", "不变"), why: t("It depends on $\\lambda$.", "它与 $\\lambda$ 有关。") },
    ],
    reason: t("Shorter waves reach the same path difference at a **smaller** angle.", "波越短，在越**小**的角度就达到同样的程差。"),
  },
];

const crystalKP = bankKP(
  "what-x-ray-crystallography-reveals",
  t("What X-ray crystallography reveals", "X 射线晶体学揭示了什么"),
  t(
    `A crystal acts as a three-dimensional diffraction grating for X-rays. Each set of parallel planes reflects strongly where $2d\\sin\\theta = m\\lambda$, so the angles of the reflections give the spacings, and their pattern gives the arrangement of atoms:
- a single crystal gives spots; a powder of grains pointing every way gives rings, a fingerprint of the substance;
- the method found the structures of salt, metals, proteins and DNA;
- electrons and neutrons, with de Broglie wavelengths near $0.1\\ \\mathrm{nm}$, diffract the same way.

> **Watch out.** Only wavelengths no longer than $2d$ can be Bragg reflected, which is why visible light shows nothing of the atoms.`,
    `晶体对 X 射线来说是三维衍射光栅。每组平行晶面在 $2d\\sin\\theta = m\\lambda$ 处强烈反射，所以由反射角可以得出间距，由反射图样可以得出原子的排列：
- 单晶给出斑点；晶粒朝向各方的粉末给出环，是物质的“指纹”；
- 用这种方法测出了食盐、金属、蛋白质和 DNA 的结构；
- 德布罗意波长约 $0.1\\ \\mathrm{nm}$ 的电子和中子也同样会衍射。

> **注意。** 只有波长不超过 $2d$ 的波才能发生布拉格反射，所以可见光看不出原子。`,
  ),
  crystalBank,
  t("Ask what Bragg's law $2d\\sin\\theta = m\\lambda$ says here.", "想一想布拉格定律 $2d\\sin\\theta = m\\lambda$ 在这里说明了什么。"),
);

/** xRayDiffractionByCrystals is the topic of Bragg reflection of X-rays by crystal planes. */
export const xRayDiffractionByCrystals: TopicDef = {
  id: "x-ray-diffraction-by-crystals",
  title: t("X-Ray Diffraction by Crystals", "晶体的 X 射线衍射"),
  summary: t(
    "Use Bragg's law to find reflection angles, plane spacings and X-ray wavelengths, and explain what X-ray crystallography reveals.",
    "用布拉格定律求反射角、晶面间距和 X 射线波长，说明 X 射线晶体学揭示了什么。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["diffraction-gratings"],
  encompasses: [],
  intro: t(
    `A diffraction grating needs lines spaced about as far apart as the wavelength. For X-rays, a tenth of a nanometre long, no ruled grating will do, but nature supplies one: the regular rows of atoms in a crystal.

In 1913 William and Lawrence Bragg showed how the planes of atoms reflect X-rays at sharp angles. Their law turned X-rays into a microscope for atoms, which later revealed the structure of DNA.`,
    `衍射光栅的刻线间距要与波长相当。X 射线波长只有十分之一纳米，任何刻制的光栅都不行，但自然界提供了一个：晶体中规则排列的原子。

1913 年，布拉格父子说明了原子晶面怎样在确定的角度反射 X 射线。他们的定律使 X 射线成为观察原子的“显微镜”，后来揭示了 DNA 的结构。`,
  ),
  knowledgePoints: [angleKP, spacingKP, crystalKP],
};

// Heat transfer, middle school

type Way = "conduction" | "convection" | "radiation";
const wayCategories: Record<Way, Category> = {
  conduction: {
    name: t("Conduction", "热传导"),
    not: t(
      "Here heat is not passed along through a still solid or from one touching thing to another.",
      "这里热量不是在静止的固体中或通过接触传递的。",
    ),
  },
  convection: {
    name: t("Convection", "对流"),
    not: t("Here no liquid or gas flows to carry the heat.", "这里没有流动的液体或气体携带热量。"),
  },
  radiation: {
    name: t("Radiation", "热辐射"),
    not: t("Here the heat is carried by matter, touching or flowing.", "这里热量是靠物质（接触或流动）传递的。"),
  },
};
const wc = (en: string, zh: string, k: Way, ren: string, rzh: string): Case<Way> => ({ q: t(en, zh), k, reason: t(ren, rzh) });
const wayCases: readonly Case<Way>[] = [
  wc(
    "You hold a cup of hot tea and your hands warm up.",
    "手捧一杯热茶，手变暖了。",
    "conduction",
    "Heat passes through the cup wall into your touching hands.",
    "热量通过杯壁传到接触它的手上。",
  ),
  wc(
    "Warm air from a heater in one corner spreads through the whole room.",
    "房间一角的取暖器使整个房间都暖起来。",
    "convection",
    "Warm air rises and moves round the room, carrying heat.",
    "热空气上升并在房间里流动，带走热量。",
  ),
  wc(
    "You feel the warmth of an electric heater's red glow from across the room.",
    "隔着房间就能感到电暖器红光的温暖。",
    "radiation",
    "The glowing heater sends heat out as rays.",
    "发红的电暖器以射线的形式向外传热。",
  ),
  wc(
    "The end of an iron poker left in a fire becomes too hot to hold.",
    "铁火钳的一端放在火中，另一端烫得拿不住。",
    "conduction",
    "Heat travels along the solid iron.",
    "热量沿固体铁传递。",
  ),
  wc(
    "Warm water from a hot spring rises to the top of a pool.",
    "温泉的热水上升到水池的上层。",
    "convection",
    "Warm water is lighter and rises, carrying heat.",
    "热水较轻，上升并带走热量。",
  ),
  wc(
    "Sunshine through a window warms the cat lying on the floor.",
    "阳光透过窗户晒暖了躺在地上的猫。",
    "radiation",
    "Heat from the Sun travels as rays, even through glass and empty space.",
    "太阳的热以射线形式传来，甚至穿过玻璃和真空。",
  ),
  wc(
    "An ice cube placed in your hand melts.",
    "冰块放在手心里化了。",
    "conduction",
    "Heat flows from your warm hand into the touching ice.",
    "热量从温暖的手传入与之接触的冰。",
  ),
  wc(
    "Tea leaves in a pot of heating water swirl up in the middle and down at the sides.",
    "加热的水壶中，茶叶在中间往上翻、在边上往下沉。",
    "convection",
    "The flowing water carries the leaves and the heat.",
    "流动的水带着茶叶，也带着热量。",
  ),
  wc(
    "A road in summer feels hot on your face before you touch it.",
    "夏天还没碰到路面，脸上就感到它的热气。",
    "radiation",
    "The hot surface gives off heat rays.",
    "热的路面向外发出热射线。",
  ),
  wc(
    "A hot-water bottle warms your cold feet in bed.",
    "热水袋使床上冰冷的脚暖和起来。",
    "conduction",
    "Heat passes from the bottle to your feet where they touch.",
    "热量在接触处从热水袋传到脚上。",
  ),
  wc(
    "Cool air from an air conditioner sinks and fills the room from the floor up.",
    "空调吹出的冷空气下沉，从地面开始充满房间。",
    "convection",
    "Cool air is heavier and sinks, so the air circulates.",
    "冷空气较重而下沉，空气于是循环流动。",
  ),
  wc(
    "A sunbather's skin warms on a cold, windless mountain top.",
    "在寒冷无风的山顶上晒太阳，皮肤变暖了。",
    "radiation",
    "Rays from the Sun warm the skin even though the air is cold.",
    "即使空气寒冷，太阳的射线也能晒暖皮肤。",
  ),
];

const wayKP = sortKP(
  "three-ways-heat-travels",
  t("Three ways heat travels", "热传递的三种方式"),
  t(
    `Heat always flows from a hotter body to a colder one, in three ways:
- **conduction**: heat passes along a solid, or between things that touch, from particle to particle, while the material stays where it is;
- **convection**: a liquid or gas that is heated becomes lighter and rises, cooler fluid sinks, and the flow carries the heat;
- **radiation**: hot things send out heat as rays, which need no matter and can cross empty space, as from the Sun.

> **Watch out.** Convection happens only in liquids and gases, which can flow; solids pass heat on by conduction.`,
    `热量总是从温度高的物体传到温度低的物体，方式有三种：
- **热传导**：热量沿固体或在相互接触的物体之间，由一个粒子传给下一个粒子，物质本身不移动；
- **对流**：液体或气体受热后变轻上升，较冷的部分下沉，流动带走热量；
- **热辐射**：高温物体以射线的形式向外传热，不需要物质，可以穿过真空，就像太阳那样。

> **注意。** 对流只发生在能流动的液体和气体中；固体靠热传导传热。`,
  ),
  wayCategories,
  wayCases,
  t("Ask whether matter touches, matter flows, or nothing is needed at all.", "想一想是靠物质接触、物质流动，还是根本不需要物质。"),
);

const conductorBank: readonly Situation[] = [
  {
    q: t("Why are cooking pots made of metal but their handles of plastic or wood?", "为什么锅用金属做，而锅柄用塑料或木头做？"),
    a: t(
      "Metal conducts heat well to the food; plastic and wood conduct poorly and stay cool to hold",
      "金属导热好，把热传给食物；塑料和木头导热差，握着不烫",
    ),
    wrong: [
      {
        text: t("Plastic handles are only for decoration", "塑料柄只是装饰"),
        why: t("They protect your hand from the heat.", "它们保护手不被烫伤。"),
      },
      {
        text: t("Metal handles would melt", "金属柄会熔化"),
        why: t("A metal handle would conduct heat and burn your hand.", "金属柄会传热烫手。"),
      },
    ],
    reason: t(
      "Metals are good **conductors** of heat; plastic and wood are poor ones, **insulators**.",
      "金属是热的**良导体**；塑料和木头是热的不良导体，即**隔热材料**。",
    ),
  },
  {
    q: t(
      "On a cold morning a metal railing feels colder than a wooden bench beside it. Which is really colder?",
      "寒冷的早晨，金属栏杆摸起来比旁边的木长椅凉。哪个温度更低？",
    ),
    a: t(
      "Neither: they are at the same temperature, but metal draws heat from your hand faster",
      "都不是：二者温度相同，但金属从手上导走热量更快",
    ),
    wrong: [
      { text: t("The metal railing", "金属栏杆"), why: t("Both have sat in the same air all night.", "二者整夜都在同样的空气中。") },
      { text: t("The wooden bench", "木长椅"), why: t("Both are at the air's temperature.", "二者都与空气温度相同。") },
    ],
    reason: t(
      "How cold a thing feels depends on how fast it **conducts** heat away from you.",
      "摸起来多凉取决于它从手上**导走**热量有多快。",
    ),
  },
  {
    q: t("Which of these is a good conductor of heat?", "下列哪种是热的良导体？"),
    a: t("Copper", "铜"),
    wrong: [
      { text: t("Air", "空气"), why: t("Still air is a very poor conductor.", "静止的空气导热很差。") },
      { text: t("Wool", "羊毛"), why: t("Wool traps air and conducts poorly.", "羊毛中夹有空气，导热很差。") },
    ],
    reason: t("Metals such as copper, aluminium and iron are the best **conductors**.", "铜、铝、铁等金属是最好的**导热体**。"),
  },
  {
    q: t("Why does a down jacket keep you warm?", "为什么羽绒服能保暖？"),
    a: t("Down traps a thick layer of still air, a poor conductor of heat", "羽绒夹住一层厚厚的静止空气，空气是热的不良导体"),
    wrong: [
      {
        text: t("Down makes heat", "羽绒能产生热量"),
        why: t("It makes none; it keeps your body's heat in.", "它不产生热量，只是把身体的热量留住。"),
      },
      {
        text: t("Down conducts heat into you from the air", "羽绒把空气中的热量导给你"),
        why: t("The air is colder than you.", "空气比你冷。"),
      },
    ],
    reason: t("Still **trapped air** is an excellent insulator.", "被夹住的**静止空气**是极好的隔热材料。"),
  },
  {
    q: t("Why is the bottom of a good frying pan often made of copper or thick aluminium?", "为什么好的煎锅底常用铜或厚铝做？"),
    a: t("They conduct heat well and spread it evenly across the pan", "它们导热好，能把热量均匀地传到整个锅底"),
    wrong: [
      {
        text: t("They are lighter than all other materials", "它们比其他材料都轻"),
        why: t("Copper is heavy; the reason is conduction.", "铜很重，原因在于导热。"),
      },
      { text: t("They do not get hot", "它们不会变热"), why: t("They must get hot to cook.", "它们要变热才能做饭。") },
    ],
    reason: t("A good **conductor** avoids hot spots and cooks food evenly.", "良好的**导热体**避免局部过热，使食物受热均匀。"),
  },
  {
    q: t("Why do Arctic animals such as polar bears have thick fur and fat?", "为什么北极熊等北极动物有厚厚的毛和脂肪？"),
    a: t("Fur traps air and fat conducts poorly, so little body heat is lost", "毛中夹着空气，脂肪导热差，所以体热散失很少"),
    wrong: [
      {
        text: t("To absorb cold from the ice", "为了吸收冰的“冷”"),
        why: t("Cold is not absorbed; heat is lost.", "“冷”不会被吸收，散失的是热量。"),
      },
      { text: t("To float better", "为了浮得更好"), why: t("The main use is keeping warm.", "主要用途是保暖。") },
    ],
    reason: t("Fur and fat are **insulators** that slow the flow of heat out.", "毛和脂肪是**隔热层**，减慢热量向外流失。"),
  },
  {
    q: t("Snow lies on a field. Why can plants under it survive a very cold night?", "田野上覆盖着雪。为什么雪下的植物能熬过极冷的夜晚？"),
    a: t("Snow holds much trapped air and conducts heat poorly, like a blanket", "雪中有大量空气，导热很差，像一条毯子"),
    wrong: [
      { text: t("Snow is warm", "雪是暖的"), why: t("Snow is at or below 0 °C.", "雪的温度在 0 °C 或以下。") },
      {
        text: t("Snow gives off heat to the plants", "雪向植物放热"),
        why: t("It slows the loss of the ground's heat.", "它减慢了地面热量的散失。"),
      },
    ],
    reason: t(
      "Fresh snow is a good **insulator**, so the ground stays warmer than the air above.",
      "新雪是很好的**隔热层**，所以地面比上方的空气暖。",
    ),
  },
  {
    q: t(
      "A metal spoon and a plastic spoon stand in the same hot drink. Which handle gets hot first?",
      "金属勺和塑料勺放在同一杯热饮里。哪个勺柄先变烫？",
    ),
    a: t("The metal spoon's", "金属勺的"),
    wrong: [
      { text: t("The plastic spoon's", "塑料勺的"), why: t("Plastic conducts heat poorly.", "塑料导热差。") },
      { text: t("Both at the same time", "同时变烫"), why: t("The materials conduct differently.", "两种材料导热能力不同。") },
    ],
    reason: t("Heat is **conducted** along metal much faster than along plastic.", "热量沿金属的**传导**比沿塑料快得多。"),
  },
  {
    q: t("Why do some saucepans have a layer of copper on the bottom but steel inside?", "为什么有的锅底外层是铜而里面是钢？"),
    a: t("Copper spreads the heat quickly; steel is strong and easy to clean", "铜能迅速传开热量；钢结实、容易清洗"),
    wrong: [
      { text: t("Copper keeps the pan cool", "铜使锅保持凉爽"), why: t("It conducts the heat in.", "它把热量导进去。") },
      { text: t("Steel conducts better than copper", "钢比铜导热好"), why: t("Copper conducts far better.", "铜导热好得多。") },
    ],
    reason: t("Copper is one of the best **conductors** of heat.", "铜是导热最好的材料之一。"),
  },
  {
    q: t("Why does a wooden spoon not burn your hand when you stir hot soup?", "为什么用木勺搅热汤不会烫手？"),
    a: t("Wood is a poor conductor, so little heat reaches your hand", "木头导热差，传到手上的热量很少"),
    wrong: [
      { text: t("Wood is always cold", "木头总是凉的"), why: t("The end in the soup gets hot.", "放在汤里的一端会变热。") },
      { text: t("Wood reflects heat", "木头反射热量"), why: t("It conducts heat poorly.", "它导热差。") },
    ],
    reason: t("Wood is an **insulator**: heat creeps along it only slowly.", "木头是**隔热材料**：热量沿它传得很慢。"),
  },
  {
    q: t("Which is the best way to keep a drink cold on a hot day?", "炎热的天气，用哪种方法最能使饮料保持凉？"),
    a: t("Wrap it in a thick layer of foam", "用厚厚的泡沫塑料包住"),
    wrong: [
      { text: t("Wrap it in aluminium sheet", "用铝板包住"), why: t("Aluminium conducts heat in quickly.", "铝会迅速把热量导进去。") },
      {
        text: t("Put it on a metal tray in the sun", "放在阳光下的金属盘上"),
        why: t("Sun and metal would both warm it.", "阳光和金属都会使它变热。"),
      },
    ],
    reason: t(
      "Foam is full of trapped air, a poor **conductor**, so it slows heat getting **in**.",
      "泡沫中满是空气，是热的不良**导体**，能减慢热量**进入**。",
    ),
  },
  {
    q: t("Why are radiators and car radiators made of metal?", "为什么暖气片和汽车散热器用金属做？"),
    a: t("Metal conducts heat quickly between the hot water inside and the air outside", "金属能迅速在内部的热水和外面的空气之间传热"),
    wrong: [
      { text: t("Metal stores no heat", "金属不储存热量"), why: t("The reason is how fast it conducts.", "原因在于它导热快。") },
      { text: t("Metal is a good insulator", "金属是很好的隔热材料"), why: t("Metal is a good conductor.", "金属是热的良导体。") },
    ],
    reason: t("Good **conductors** pass heat through their walls quickly.", "热的良**导体**能使热量迅速穿过它的壁。"),
  },
];

const conductorKP = bankKP(
  "conductors-and-insulators-of-heat",
  t("Conductors and insulators of heat", "热的良导体和不良导体"),
  t(
    `Some materials pass heat on quickly, others slowly.
- Good **conductors** of heat: metals such as copper, aluminium and iron. Pots, pan bases and radiators are made of them.
- Poor conductors, or **insulators**: wood, plastic, glass, cloth, foam, and above all still air. Handles, clothes and lagging are made of them. Many insulators work by trapping still air: wool, down, foam, snow.
At the same temperature a good conductor feels colder to touch, because it draws heat from your hand faster.

> **Watch out.** Insulation does not make heat or cold; it slows the flow of heat, keeping hot things hot and cold things cold.`,
    `有的材料传热快，有的传热慢。
- 热的**良导体**：铜、铝、铁等金属。锅、锅底和暖气片用它们制造。
- 热的不良导体，即**隔热材料**：木头、塑料、玻璃、布、泡沫塑料，尤其是静止的空气。锅柄、衣服和保温层用它们制造。许多隔热材料靠夹住静止的空气起作用：羊毛、羽绒、泡沫塑料、雪。
温度相同时，良导体摸起来更凉，因为它从手上导走热量更快。

> **注意。** 隔热不会产生热或冷，只是减慢热量的传递，使热的保持热、冷的保持冷。`,
  ),
  conductorBank,
  t(
    "Ask whether the material passes heat on quickly or slowly, and which way the heat flows.",
    "想一想这种材料传热快还是慢，热量朝哪个方向流动。",
  ),
);

const keepBank: readonly Situation[] = [
  {
    q: t(
      "Why do many houses have two panes of glass in their windows with a gap between?",
      "为什么很多房屋的窗户装两层玻璃，中间留有空隙？",
    ),
    a: t("The gas in the gap conducts heat poorly, so less heat escapes", "空隙中的气体导热差，散失的热量较少"),
    wrong: [
      {
        text: t("To make the window stronger against wind", "为了使窗户更抗风"),
        why: t("The main use is keeping heat in.", "主要用途是保温。"),
      },
      { text: t("To let more sunlight in", "为了让更多阳光进来"), why: t("Two panes let in slightly less.", "两层玻璃透光略少。") },
    ],
    reason: t(
      "A thin, still layer of gas cuts **conduction**; it is too thin for much convection.",
      "薄薄一层静止气体减少了**热传导**；它太薄，对流也很弱。",
    ),
  },
  {
    q: t("Why is a lid put on a pan of water that is being heated?", "为什么烧水时要盖上锅盖？"),
    a: t("It stops warm, moist air carrying heat away from the surface", "它阻止热而湿的空气从水面带走热量"),
    wrong: [
      { text: t("It makes the flame hotter", "它使火焰更热"), why: t("The flame is the same.", "火焰没有变。") },
      { text: t("It makes the water heavier", "它使水变重"), why: t("It saves heat, not mass.", "它节省的是热量，不是质量。") },
    ],
    reason: t("A lid stops heat lost by **convection** and evaporation.", "锅盖阻止了**对流**和蒸发带走的热量。"),
  },
  {
    q: t("Why are marathon runners wrapped in shiny foil blankets after a race?", "为什么马拉松运动员赛后要披上闪亮的铝箔毯？"),
    a: t("The shiny surface reflects their body's heat rays back towards them", "闪亮的表面把身体发出的热射线反射回来"),
    wrong: [
      {
        text: t("Foil heats them up by itself", "铝箔自己发热"),
        why: t("It makes no heat; it keeps theirs in.", "它不产生热量，只是留住身体的热量。"),
      },
      {
        text: t("Foil is a good conductor and warms them", "铝箔是良导体，使他们变暖"),
        why: t("Its shine, which reflects radiation, is what helps.", "起作用的是它反射辐射的亮面。"),
      },
    ],
    reason: t("Shiny surfaces **reflect** radiation and give off little of their own.", "亮面**反射**热辐射，自身辐射也少。"),
  },
  {
    q: t("Why are the walls of many houses built with a gap filled with foam?", "为什么很多房屋的墙中间留有空隙并填上泡沫？"),
    a: t("Foam traps air in tiny pockets, cutting both conduction and convection", "泡沫把空气封在小孔里，同时减少热传导和对流"),
    wrong: [
      { text: t("To make the walls lighter", "为了使墙更轻"), why: t("The main use is insulation.", "主要用途是隔热。") },
      { text: t("Foam absorbs sunlight", "泡沫吸收阳光"), why: t("It is inside the wall, out of the Sun.", "它在墙内，晒不到太阳。") },
    ],
    reason: t(
      "Air in a gap could circulate; trapped in foam it cannot, so **convection** stops too.",
      "空隙中的空气会循环流动；封在泡沫里就不能，**对流**也被阻止了。",
    ),
  },
  {
    q: t(
      "A vacuum flask has a silvered double wall with a vacuum between. Which way of losing heat does the vacuum stop?",
      "保温瓶有镀银的双层壁，夹层中是真空。真空阻止了哪种散热方式？",
    ),
    a: t("Conduction and convection, which need matter", "热传导和对流，因为它们需要物质"),
    wrong: [
      {
        text: t("Radiation", "热辐射"),
        why: t("Radiation crosses a vacuum; the silvering stops it.", "热辐射能穿过真空；是镀银层阻止它。"),
      },
      { text: t("None of them", "一种也不能"), why: t("A vacuum has no particles to pass heat on.", "真空中没有粒子传热。") },
    ],
    reason: t(
      "No particles, so no **conduction** or **convection**; the shiny walls reflect radiation.",
      "没有粒子，就没有**热传导**和**对流**；亮的壁反射热辐射。",
    ),
  },
  {
    q: t(
      "Why do roofs in snowy places sometimes have a thick layer of insulation in the loft?",
      "为什么多雪地区的房屋常在阁楼铺厚厚的保温层？",
    ),
    a: t("Warm air rises to the roof, so heat would escape there most", "热空气上升到屋顶，热量最容易从那里散失"),
    wrong: [
      { text: t("To hold up the snow", "为了托住积雪"), why: t("The roof structure does that.", "那是屋顶结构的作用。") },
      { text: t("Because cold air rises", "因为冷空气上升"), why: t("Warm air rises.", "上升的是热空气。") },
    ],
    reason: t(
      "**Convection** carries warm air up, so the roof needs the most insulation.",
      "**对流**把热空气带到上方，所以屋顶最需要保温。",
    ),
  },
  {
    q: t("In a hot desert, why do people often wear loose white robes?", "在炎热的沙漠中，为什么人们常穿宽松的白袍？"),
    a: t("White reflects sunlight, and air moving under the loose robe carries heat away", "白色反射阳光，宽松袍子下流动的空气带走热量"),
    wrong: [
      { text: t("White absorbs more heat", "白色吸收更多热量"), why: t("White absorbs less.", "白色吸收得少。") },
      {
        text: t("Loose robes trap heat in", "宽松的袍子把热量捂在里面"),
        why: t("Air can flow and carry heat out.", "空气能流动，把热量带走。"),
      },
    ],
    reason: t(
      "Light colours **reflect** radiation; flowing air helps by **convection**.",
      "浅色**反射**热辐射；流动的空气通过**对流**散热。",
    ),
  },
  {
    q: t("Why do solar water heaters have black panels behind glass?", "为什么太阳能热水器的集热板是黑色的，外面还罩着玻璃？"),
    a: t(
      "Black absorbs the Sun's rays well, and the glass keeps warm air from carrying heat away",
      "黑色善于吸收太阳的射线，玻璃防止热空气把热量带走",
    ),
    wrong: [
      {
        text: t("Black reflects the sunlight onto the water", "黑色把阳光反射到水上"),
        why: t("Black absorbs; it does not reflect much.", "黑色吸收，反射很少。"),
      },
      {
        text: t("The glass makes the sunlight hotter", "玻璃使阳光更热"),
        why: t("The glass only stops heat being carried off.", "玻璃只是防止热量被带走。"),
      },
    ],
    reason: t(
      "Dark surfaces **absorb** radiation; the cover stops **convection** losses.",
      "深色表面**吸收**热辐射；玻璃罩阻止**对流**散热。",
    ),
  },
  {
    q: t("Why do pipes carrying hot water in winter get wrapped in foam sleeves?", "为什么冬天输送热水的管道要包上泡沫套？"),
    a: t("To slow the flow of heat from the hot water out to the cold air", "为了减慢热量从热水传到冷空气中"),
    wrong: [
      {
        text: t("To keep the cold in", "为了把冷留在里面"),
        why: t("Heat flows out; insulation slows it.", "热量向外流失，保温层使它变慢。"),
      },
      { text: t("To make the water flow faster", "为了使水流得更快"), why: t("It does not change the flow.", "它不改变水流。") },
    ],
    reason: t("Heat flows from **hot to cold**; insulation slows it down.", "热量从**高温传向低温**；保温层使它变慢。"),
  },
  {
    q: t("Why does an ice cream wrapped in newspaper melt more slowly?", "为什么用报纸包着的冰淇淋化得慢？"),
    a: t("The paper and trapped air slow heat flowing in from the warm air", "报纸和夹住的空气减慢了热量从暖空气中传入"),
    wrong: [
      { text: t("Newspaper is cold", "报纸是凉的"), why: t("It soon reaches the air's temperature.", "它很快就和空气一样温度了。") },
      {
        text: t("Newspaper gives off cold", "报纸放出“冷”"),
        why: t("There is no flow of cold, only of heat.", "没有“冷”的传递，只有热量的传递。"),
      },
    ],
    reason: t("Insulation slows heat flowing **in** as well as out.", "隔热层既减慢热量传出，也减慢热量**传入**。"),
  },
  {
    q: t("Why does a knitted cover keep a teapot hot for longer?", "为什么套上毛线套的茶壶能保温更久？"),
    a: t(
      "The wool and the air trapped in it conduct heat poorly and stop air flowing past the pot",
      "羊毛和夹在其中的空气导热差，又阻止空气从壶边流过",
    ),
    wrong: [
      { text: t("Wool gives off heat", "羊毛会放热"), why: t("It makes no heat; it slows the loss.", "它不产生热量，只是减慢散热。") },
      {
        text: t("Wool reflects all the heat back", "羊毛把热量全部反射回来"),
        why: t("It works mainly by trapping air.", "它主要靠夹住空气起作用。"),
      },
    ],
    reason: t(
      "Trapped air slows **conduction**, and the cover stops **convection** round the pot.",
      "夹住的空气减慢**热传导**，毛线套又阻止了壶周围的**对流**。",
    ),
  },
  {
    q: t("Why do birds fluff up their feathers on a cold day?", "为什么鸟在冷天把羽毛蓬松起来？"),
    a: t("To trap more still air, which slows the loss of body heat", "为了夹住更多静止的空气，减慢体热散失"),
    wrong: [
      {
        text: t("To look bigger to enemies", "为了在敌人面前显得更大"),
        why: t("On a cold day the reason is warmth.", "冷天的原因是保暖。"),
      },
      { text: t("To let cold air out", "为了放出冷空气"), why: t("They trap air, not let it out.", "它们是夹住空气，不是放出空气。") },
    ],
    reason: t("A thicker layer of **trapped air** is a better insulator.", "更厚的**静止空气层**是更好的隔热层。"),
  },
];

const keepKP = bankKP(
  "keeping-heat-in-and-out",
  t("Keeping heat in and out", "保温与隔热"),
  t(
    `To keep something hot, or cold, slow all three kinds of heat transfer:
- against **conduction**: poor conductors and trapped still air (foam, wool, double glazing);
- against **convection**: stop air moving (lids, foam in wall gaps, glass covers), remembering that warm air rises;
- against **radiation**: shiny or white surfaces reflect heat rays; black surfaces absorb them best.
A vacuum flask does all three: the vacuum stops conduction and convection, and silvered walls reflect radiation.

> **Watch out.** Heat flows from hot to cold; there is no flow of "cold". Insulating an ice cream slows the heat getting in.`,
    `要使物体保持热（或保持冷），就要减慢三种热传递：
- 减少**热传导**：用不良导体和静止的空气（泡沫塑料、羊毛、双层玻璃）；
- 减少**对流**：阻止空气流动（锅盖、墙中填泡沫、玻璃罩），并记住热空气上升；
- 减少**热辐射**：亮面或白色表面反射热射线；黑色表面最善于吸收。
保温瓶三者都做到了：真空阻止热传导和对流，镀银的壁反射热辐射。

> **注意。** 热量从高温物体传向低温物体，没有“冷”的传递。包住冰淇淋，是减慢热量传入。`,
  ),
  keepBank,
  t("Ask which way the heat flows and which kind of transfer is being slowed.", "想一想热量朝哪个方向流动，减慢的是哪种热传递。"),
);

/** heatTransferMiddle is the middle-school topic of conduction, convection and radiation. */
export const heatTransferMiddle: TopicDef = {
  id: "heat-transfer-middle",
  title: t("Conduction, Convection and Radiation", "热传导、对流和热辐射"),
  summary: t(
    "Tell conduction, convection and radiation apart, sort materials into conductors and insulators of heat, and explain how heat is kept in or out.",
    "区分热传导、对流和热辐射，判断材料是热的良导体还是不良导体，说明怎样保温和隔热。",
  ),
  strand: "thermal",
  prerequisites: ["internal-energy-middle"],
  encompasses: [],
  intro: t(
    `Heat moves from hot things to cold ones whenever it can: from soup to the spoon, from a heater round the room, from the Sun across empty space to the Earth.

There are three ways it travels: through matter that stays still, carried by flowing liquids and gases, or as rays that need no matter at all. Knowing them tells you why pans have plastic handles, why heaters sit low, and how a flask keeps tea hot all day.`,
    `只要有可能，热量就从高温物体传向低温物体：从汤传到勺子，从取暖器传遍房间，从太阳穿过真空传到地球。

热传递有三种方式：通过静止的物质传递，由流动的液体和气体携带，或以射线形式传播而根本不需要物质。了解它们，就知道锅柄为什么用塑料、取暖器为什么放得低、保温瓶怎样使茶整天保持热。`,
  ),
  knowledgePoints: [wayKP, conductorKP, keepKP],
};

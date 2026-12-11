import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Point } from "@ga/subject-math";
import { Q } from "@ga/subject-math";
import { qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const arrowHead = (x: number, y: number, dx: number, dy: number) => {
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  const back: Point = [x - ux * 8, y - uy * 8];
  return `<polygon points="${r2(x)},${r2(y)} ${r2(back[0] - uy * 3.5)},${r2(back[1] + ux * 3.5)} ${r2(back[0] + uy * 3.5)},${r2(back[1] - ux * 3.5)}" fill="currentColor" stroke="none"/>`;
};

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sci writes a mantissa and a power of ten as LaTeX, such as "2.5 \times 10^{-6}". */
const sci = (m: number, e: number) => (e === 0 ? `${m}` : `${m} \\times 10^{${e}}`);

/** deg turns degrees into radians. */
const deg = (x: number) => (x * Math.PI) / 180;
/** todeg turns radians into degrees. */
const todeg = (x: number) => (x * 180) / Math.PI;

/** maybe gives a mistake for the value x, or none when x is infinite or zero, as when a wrong formula divides by zero or two terms cancel. */
const maybe = (x: number, why: Text) => (Number.isFinite(x) && Math.abs(x) > 1e-9 ? [{ value: fq(x), why }] : []);

/** sinD is the sine of an angle in degrees, rounded so that sin 180° is exactly zero. */
const sinD = (x: number) => Math.round(Math.sin(deg(x)) * 1e12) / 1e12;
/** cosD is the cosine of an angle in degrees, rounded so that cos 90° is exactly zero. */
const cosD = (x: number) => Math.round(Math.cos(deg(x)) * 1e12) / 1e12;

// Electric dipoles in uniform fields

/** dipoleFigure draws a dipole, −q and +q on a rod of length d, at the angle θ to a uniform field E pointing right. */
const dipoleFigure = (th: number) => {
  const [cx, cy, h] = [150, 95, 55];
  const [ux, uy] = [Math.cos(deg(th)), -Math.sin(deg(th))];
  const plus: Point = [cx + h * ux, cy + h * uy];
  const minus: Point = [cx - h * ux, cy - h * uy];
  const lines = [30, 95, 160].map((y) => `<path d="M20 ${y} H280" stroke-width="1" opacity="0.5"/>${arrowHead(280, y, 1, 0)}`).join("");
  const arcR = 28;
  const body = [
    lines,
    label(292, 34, "E", "start"),
    `<path d="M${r2(minus[0])} ${r2(minus[1])} L${r2(plus[0])} ${r2(plus[1])}" stroke-width="2"/>`,
    `<circle cx="${r2(plus[0])}" cy="${r2(plus[1])}" r="9" fill="white" stroke-width="1.5"/>`,
    label(plus[0], plus[1] + 4.5, "+"),
    `<circle cx="${r2(minus[0])}" cy="${r2(minus[1])}" r="9" fill="white" stroke-width="1.5"/>`,
    label(minus[0], minus[1] + 4.5, "−"),
    `<path d="M${cx + arcR} ${cy} A${arcR} ${arcR} 0 ${th > 180 ? 1 : 0} 0 ${r2(cx + arcR * ux)} ${r2(cy + arcR * uy)}" stroke-width="1"/>`,
    label(cx + (arcR + 12) * Math.cos(deg(th / 2)), cy - (arcR + 12) * Math.sin(deg(th / 2)) + 4, "θ"),
    label(r2((cx + minus[0]) / 2 + 13 * uy), r2((cy + minus[1]) / 2 - 13 * ux + 4), "d"),
  ].join("");
  return fig(
    svg(310, 190, body),
    `An electric dipole, charges −q and +q a distance d apart, at ${th}° to a uniform field E.`,
    `电偶极子：相距 d 的电荷 −q 和 +q，与匀强电场 E 成 ${th}°。`,
  );
};

const torqueCases: readonly { readonly q: number; readonly d: number; readonly E: number; readonly th: number }[] = [
  { q: 5, d: 10, E: 20, th: 30 },
  { q: 2, d: 4, E: 50, th: 90 },
  { q: 8, d: 5, E: 10, th: 60 },
  { q: 3, d: 12, E: 25, th: 45 },
  { q: 10, d: 2, E: 40, th: 150 },
  { q: 4, d: 8, E: 15, th: 120 },
  { q: 6, d: 6, E: 30, th: 20 },
  { q: 1, d: 20, E: 80, th: 75 },
  { q: 7, d: 3, E: 60, th: 135 },
  { q: 9, d: 5, E: 12, th: 40 },
  { q: 2.5, d: 16, E: 20, th: 110 },
  { q: 12, d: 1.5, E: 50, th: 60 },
];

const dipoleData = (q: number, d: number, E: number) =>
  t(
    `An electric dipole is made of charges $\\pm${q}\\ \\mathrm{nC}$ held $${d}\\ \\mathrm{mm}$ apart in a uniform field of $${sci(E, 4)}\\ \\mathrm{N/C}$.`,
    `电偶极子由相距 $${d}\\ \\mathrm{mm}$ 的电荷 $\\pm${q}\\ \\mathrm{nC}$ 组成，处在 $${sci(E, 4)}\\ \\mathrm{N/C}$ 的匀强电场中。`,
  );

const dipoleTorque: KnowledgePointDef = {
  id: "torque-on-an-electric-dipole",
  title: t("The torque on an electric dipole", "电偶极子受到的力矩"),
  explanation: t(
    `Two charges $\\pm q$ a distance $d$ apart form an **electric dipole** with dipole moment $p = qd$, pointing from $-q$ to $+q$. In a uniform field the forces $\\pm qE$ are equal and opposite, so the net force is zero, but they turn the dipole. Each acts at $\\frac{d}{2}$ from the centre, so
$$\\tau = 2 \\cdot qE\\frac{d}{2}\\sin\\theta = pE\\sin\\theta, \\qquad \\vec{\\tau} = \\vec{p} \\times \\vec{E},$$
where $\\theta$ is the angle between $\\vec{p}$ and $\\vec{E}$. The torque turns $\\vec{p}$ towards $\\vec{E}$, and vanishes when they are parallel or antiparallel.

> **Watch out.** It is $\\sin\\theta$, with $\\theta$ measured from the field: a dipole lined up with the field feels no torque, one at right angles feels the most.`,
    `相距 $d$ 的两个电荷 $\\pm q$ 组成**电偶极子**，电偶极矩 $p = qd$，方向从 $-q$ 指向 $+q$。在匀强电场中两个力 $\\pm qE$ 大小相等、方向相反，合力为零，但会使偶极子转动。每个力作用在距中心 $\\frac{d}{2}$ 处，所以
$$\\tau = 2 \\cdot qE\\frac{d}{2}\\sin\\theta = pE\\sin\\theta，\\qquad \\vec{\\tau} = \\vec{p} \\times \\vec{E}，$$
其中 $\\theta$ 是 $\\vec{p}$ 与 $\\vec{E}$ 的夹角。力矩使 $\\vec{p}$ 转向 $\\vec{E}$；两者平行或反平行时力矩为零。

> **注意。** 是 $\\sin\\theta$，$\\theta$ 从电场方向量起：与电场方向一致的偶极子不受力矩，与电场垂直时力矩最大。`,
  ),
  generate(rng) {
    const c = rng.cycle(torqueCases);
    const pE = c.q * 1e-9 * c.d * 1e-3 * c.E * 1e4 * 1e6;
    const tau = fq(pE * sinD(c.th));
    const data = dipoleData(c.q, c.d, c.E);
    return {
      ...quantityProblem({
        prompt: t(
          `${data.en} Its dipole moment makes an angle of $${c.th}^\\circ$ with the field. Find the size of the torque on it, in micronewton-metres.`,
          `${data["zh-CN"]}其电偶极矩与电场成 $${c.th}^\\circ$。求它受到的力矩大小（以微牛·米为单位）。`,
        ),
        answer: tau,
        unit: "µN·m",
        mistakes: [
          ...maybe(
            pE * Math.abs(cosD(c.th)),
            t(
              "The torque goes with $\\sin\\theta$: it is zero when the dipole lies along the field.",
              "力矩与 $\\sin\\theta$ 成正比：偶极子沿电场方向时力矩为零。",
            ),
          ),
          ...maybe(
            pE * deg(c.th),
            t(
              "$\\sin\\theta \\approx \\theta$ only for small angles: take the sine of the angle.",
              "只有小角度时才有 $\\sin\\theta \\approx \\theta$：要取角的正弦。",
            ),
          ),
          {
            value: fq(pE),
            why: t(
              "$pE$ is the largest torque, at $90^\\circ$; multiply by $\\sin\\theta$.",
              "$pE$ 是 $90^\\circ$ 时的最大力矩；要乘以 $\\sin\\theta$。",
            ),
          },
          {
            value: fq((pE * sinD(c.th)) / 2),
            why: t(
              "Both charges' forces turn the dipole the same way: their torques add.",
              "两个电荷受的力使偶极子向同一方向转动：力矩相加。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$p = qd = ${c.q} \\times 10^{-9} \\times ${c.d} \\times 10^{-3} = ${show(fq(c.q * c.d))} \\times 10^{-12}\\ \\mathrm{C \\cdot m}$.\n\n$\\tau = pE\\sin\\theta = ${show(fq(c.q * c.d))} \\times 10^{-12} \\times ${sci(c.E, 4)} \\times \\sin ${c.th}^\\circ \\approx ${qty(tau, "µN·m")}$.`,
            `$p = qd = ${c.q} \\times 10^{-9} \\times ${c.d} \\times 10^{-3} = ${show(fq(c.q * c.d))} \\times 10^{-12}\\ \\mathrm{C \\cdot m}$。\n\n$\\tau = pE\\sin\\theta = ${show(fq(c.q * c.d))} \\times 10^{-12} \\times ${sci(c.E, 4)} \\times \\sin ${c.th}^\\circ \\approx ${qty(tau, "µN·m")}$。`,
          ),
          t(
            `Each charge feels $qE = ${show(fq(c.q * c.E * 10))}\\ \\mu\\mathrm{N}$ with a lever arm $\\frac{d}{2}\\sin\\theta$; two such torques give $qEd\\sin\\theta$, the same. ✓`,
            `每个电荷受力 $qE = ${show(fq(c.q * c.E * 10))}\\ \\mu\\mathrm{N}$，力臂 $\\frac{d}{2}\\sin\\theta$；两个力矩之和为 $qEd\\sin\\theta$，结果相同。✓`,
          ),
        ),
      }),
      figure: dipoleFigure(c.th),
    };
  },
};

const turnCases: readonly { readonly q: number; readonly d: number; readonly E: number; readonly a: number; readonly b: number }[] = [
  { q: 5, d: 10, E: 20, a: 0, b: 90 },
  { q: 2, d: 4, E: 50, a: 0, b: 180 },
  { q: 8, d: 5, E: 10, a: 30, b: 90 },
  { q: 3, d: 12, E: 25, a: 60, b: 180 },
  { q: 10, d: 2, E: 40, a: 0, b: 60 },
  { q: 4, d: 8, E: 15, a: 90, b: 180 },
  { q: 6, d: 6, E: 30, a: 45, b: 135 },
  { q: 1, d: 20, E: 80, a: 30, b: 150 },
  { q: 7, d: 3, E: 60, a: 0, b: 120 },
  { q: 9, d: 5, E: 12, a: 60, b: 120 },
  { q: 2.5, d: 16, E: 20, a: 90, b: 150 },
  { q: 12, d: 1.5, E: 50, a: 0, b: 30 },
];

const dipoleWork: KnowledgePointDef = {
  id: "work-to-turn-an-electric-dipole",
  title: t("The work to turn an electric dipole", "转动电偶极子所做的功"),
  explanation: t(
    `Turning a dipole against the torque $pE\\sin\\theta$ takes work, stored as potential energy. Integrating, and choosing $U = 0$ at $\\theta = 90^\\circ$,
$$U(\\theta) = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}.$$
The energy is least, $-pE$, when the dipole lines up with the field, and greatest, $+pE$, when it points against it. Turning it slowly from $\\theta_1$ to $\\theta_2$ takes
$$W = U(\\theta_2) - U(\\theta_1) = pE(\\cos\\theta_1 - \\cos\\theta_2).$$

> **Watch out.** The energy goes with $\\cos\\theta$, not $\\sin\\theta$; and turning from $0^\\circ$ to $180^\\circ$ takes $2pE$, not $pE$.`,
    `克服力矩 $pE\\sin\\theta$ 转动偶极子需要做功，这些功储存为势能。积分并取 $\\theta = 90^\\circ$ 时 $U = 0$，得
$$U(\\theta) = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}。$$
偶极子与电场同向时能量最低，为 $-pE$；反向时最高，为 $+pE$。把它从 $\\theta_1$ 缓慢转到 $\\theta_2$ 需要做功
$$W = U(\\theta_2) - U(\\theta_1) = pE(\\cos\\theta_1 - \\cos\\theta_2)。$$

> **注意。** 能量与 $\\cos\\theta$ 有关，而不是 $\\sin\\theta$；从 $0^\\circ$ 转到 $180^\\circ$ 需要 $2pE$，而不是 $pE$。`,
  ),
  generate(rng) {
    const c = rng.cycle(turnCases);
    const pE = c.q * 1e-9 * c.d * 1e-3 * c.E * 1e4 * 1e6;
    const [ca, cb] = [cosD(c.a), cosD(c.b)];
    const W = fq(pE * (ca - cb));
    const data = dipoleData(c.q, c.d, c.E);
    return {
      ...quantityProblem({
        prompt: t(
          `${data.en} How much work, in microjoules, must be done to turn it slowly from $${c.a}^\\circ$ to $${c.b}^\\circ$ with the field?`,
          `${data["zh-CN"]}把它从与电场成 $${c.a}^\\circ$ 缓慢转到 $${c.b}^\\circ$，需要做多少功（以微焦为单位）？`,
        ),
        answer: W,
        unit: "µJ",
        mistakes: [
          ...maybe(
            pE * Math.abs(sinD(c.b) - sinD(c.a)),
            t(
              "The torque goes with $\\sin\\theta$, but the energy with $\\cos\\theta$: $U = -pE\\cos\\theta$.",
              "力矩与 $\\sin\\theta$ 有关，能量却与 $\\cos\\theta$ 有关：$U = -pE\\cos\\theta$。",
            ),
          ),
          ...maybe(
            ((pE * (sinD(c.a) + sinD(c.b))) / 2) * deg(c.b - c.a),
            t(
              "The torque changes as the dipole turns, so it cannot be treated as constant: use the energy $U = -pE\\cos\\theta$.",
              "偶极子转动时力矩在变化，不能当作恒量：要用能量 $U = -pE\\cos\\theta$。",
            ),
          ),
          ...maybe(
            -pE * cb,
            t("That is the final energy alone; subtract the energy at the start.", "这只是末态的能量；还要减去初态的能量。"),
          ),
        ],
        solution: withCheck(
          t(
            `$pE = ${show(fq(c.q * c.d))} \\times 10^{-12} \\times ${sci(c.E, 4)} = ${show(fq(pE))}\\ \\mu\\mathrm{J}$.\n\n$W = pE(\\cos ${c.a}^\\circ - \\cos ${c.b}^\\circ) = ${show(fq(pE))} \\times (${show(fq(ca))} - (${show(fq(cb))})) \\approx ${qty(W, "µJ")}$.`,
            `$pE = ${show(fq(c.q * c.d))} \\times 10^{-12} \\times ${sci(c.E, 4)} = ${show(fq(pE))}\\ \\mu\\mathrm{J}$。\n\n$W = pE(\\cos ${c.a}^\\circ - \\cos ${c.b}^\\circ) = ${show(fq(pE))} \\times (${show(fq(ca))} - (${show(fq(cb))})) \\approx ${qty(W, "µJ")}$。`,
          ),
          t(
            `The dipole is turned away from the field, towards higher energy, so the work is positive and at most $2pE = ${show(fq(2 * pE))}\\ \\mu\\mathrm{J}$. ✓`,
            `偶极子被转离电场方向、能量升高，所以功为正，且不超过 $2pE = ${show(fq(2 * pE))}\\ \\mu\\mathrm{J}$。✓`,
          ),
        ),
      }),
      figure: dipoleFigure(c.a === 0 ? c.b : c.a),
    };
  },
};

const wobbleCases: readonly { readonly m: number; readonly d: number; readonly q: number; readonly E: number }[] = [
  { m: 1, d: 10, q: 1, E: 10 },
  { m: 2, d: 8, q: 0.5, E: 20 },
  { m: 0.5, d: 12, q: 2, E: 5 },
  { m: 3, d: 6, q: 1.5, E: 8 },
  { m: 1.5, d: 20, q: 1, E: 4 },
  { m: 4, d: 10, q: 2, E: 25 },
  { m: 0.8, d: 5, q: 0.4, E: 30 },
  { m: 2.5, d: 15, q: 3, E: 6 },
  { m: 1.2, d: 8, q: 0.8, E: 12 },
  { m: 5, d: 20, q: 2, E: 10 },
  { m: 0.6, d: 4, q: 0.2, E: 50 },
  { m: 2, d: 12, q: 1.2, E: 15 },
];

const dipoleWobble: KnowledgePointDef = {
  id: "oscillation-of-an-electric-dipole",
  title: t("Small oscillations of a dipole in a field", "电偶极子在电场中的微小振动"),
  explanation: t(
    `A dipole turned a little from the field direction is pulled back by $\\tau = -pE\\sin\\theta \\approx -pE\\theta$. With moment of inertia $I$, $I\\ddot{\\theta} = -pE\\theta$: simple harmonic motion with
$$\\omega = \\sqrt{\\frac{pE}{I}}, \\qquad T = 2\\pi\\sqrt{\\frac{I}{pE}}.$$
For two small balls of mass $m$ on a light rod of length $d$, turning about its centre, $I = 2m\\left(\\frac{d}{2}\\right)^2 = \\frac{md^2}{2}$.

> **Watch out.** Each ball is $\\frac{d}{2}$ from the axis, not $d$; and it is the torque constant $pE$ over $I$ under the root, like $\\frac{k}{m}$ for a spring.`,
    `偶极子稍微偏离电场方向时，受到回复力矩 $\\tau = -pE\\sin\\theta \\approx -pE\\theta$。设转动惯量为 $I$，则 $I\\ddot{\\theta} = -pE\\theta$：这是简谐运动，
$$\\omega = \\sqrt{\\frac{pE}{I}}，\\qquad T = 2\\pi\\sqrt{\\frac{I}{pE}}。$$
对于长 $d$ 的轻杆两端各有一个质量 $m$ 的小球、绕中心转动的情形，$I = 2m\\left(\\frac{d}{2}\\right)^2 = \\frac{md^2}{2}$。

> **注意。** 每个小球到转轴的距离是 $\\frac{d}{2}$，不是 $d$；根号下是力矩常量 $pE$ 与 $I$ 之比，就像弹簧的 $\\frac{k}{m}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(wobbleCases);
    const [m, d, q, E] = [c.m * 1e-3, c.d * 1e-2, c.q * 1e-6, c.E * 1e3];
    const I = (m * d * d) / 2;
    const T = fq(2 * Math.PI * Math.sqrt(I / (q * d * E)));
    return quantityProblem({
      prompt: t(
        `Two small balls, each of mass $${c.m}\\ \\mathrm{g}$, carry charges $+${c.q}\\ \\mu\\mathrm{C}$ and $-${c.q}\\ \\mu\\mathrm{C}$ and are joined by a light insulating rod $${c.d}\\ \\mathrm{cm}$ long, free to turn about its centre in a uniform field of $${c.E}\\ \\mathrm{kN/C}$. Ignore gravity. Find the period of small oscillations about the field direction.`,
        `两个质量各为 $${c.m}\\ \\mathrm{g}$ 的小球分别带电 $+${c.q}\\ \\mu\\mathrm{C}$ 和 $-${c.q}\\ \\mu\\mathrm{C}$，由长 $${c.d}\\ \\mathrm{cm}$ 的绝缘轻杆相连，可绕杆的中心在 $${c.E}\\ \\mathrm{kN/C}$ 的匀强电场中转动。不计重力。求它在电场方向附近做微小振动的周期。`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        {
          value: fq(2 * Math.PI * Math.sqrt((m * d * d) / (q * d * E))),
          why: t(
            "Each ball is $\\frac{d}{2}$ from the centre: $I = 2m\\left(\\frac{d}{2}\\right)^2 = \\frac{md^2}{2}$.",
            "每个小球距中心 $\\frac{d}{2}$：$I = 2m\\left(\\frac{d}{2}\\right)^2 = \\frac{md^2}{2}$。",
          ),
        },
        {
          value: fq(Math.sqrt(I / (q * d * E))),
          why: t(
            "That is $\\frac{1}{\\omega}$; the period is $\\frac{2\\pi}{\\omega}$.",
            "这是 $\\frac{1}{\\omega}$；周期是 $\\frac{2\\pi}{\\omega}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$p = qd = ${show(fq(q * d * 1e9))} \\times 10^{-9}\\ \\mathrm{C \\cdot m}$ and $I = \\frac{md^2}{2} = ${show(fq(I * 1e6))} \\times 10^{-6}\\ \\mathrm{kg \\cdot m^2}$.\n\n$T = 2\\pi\\sqrt{\\frac{I}{pE}} = 2\\pi\\sqrt{\\frac{${show(fq(I * 1e6))} \\times 10^{-6}}{${show(fq(q * d * E * 1e3))} \\times 10^{-3}}} \\approx ${qty(T, "s")}$.`,
          `$p = qd = ${show(fq(q * d * 1e9))} \\times 10^{-9}\\ \\mathrm{C \\cdot m}$，$I = \\frac{md^2}{2} = ${show(fq(I * 1e6))} \\times 10^{-6}\\ \\mathrm{kg \\cdot m^2}$。\n\n$T = 2\\pi\\sqrt{\\frac{I}{pE}} = 2\\pi\\sqrt{\\frac{${show(fq(I * 1e6))} \\times 10^{-6}}{${show(fq(q * d * E * 1e3))} \\times 10^{-3}}} \\approx ${qty(T, "s")}$。`,
        ),
        t(
          `The rod length cancels: $\\frac{I}{pE} = \\frac{md}{2qE} = ${show(fq(I / (q * d * E)))}\\ \\mathrm{s^2}$, a longer rod has more inertia but more torque. ✓`,
          `杆长会约去：$\\frac{I}{pE} = \\frac{md}{2qE} = ${show(fq(I / (q * d * E)))}\\ \\mathrm{s^2}$，杆越长，转动惯量越大，但力矩也越大。✓`,
        ),
      ),
    });
  },
};

/** electricDipolesInUniformFields is the topic of the torque, energy and oscillation of an electric dipole in a uniform field. */
export const electricDipolesInUniformFields: TopicDef = {
  id: "electric-dipoles-in-uniform-fields",
  title: t("Electric Dipoles in Uniform Fields", "匀强电场中的电偶极子"),
  summary: t(
    "Find the torque $pE\\sin\\theta$ on an electric dipole, the work to turn it from $U = -pE\\cos\\theta$, and the period of its small oscillations.",
    "求电偶极子受到的力矩 $pE\\sin\\theta$，由 $U = -pE\\cos\\theta$ 求转动它所做的功，以及它微小振动的周期。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-strength", "torque"],
  encompasses: [],
  intro: t(
    `A pair of equal and opposite charges, a molecule of water for instance, feels no net force in a uniform field, but it does feel a torque that lines it up with the field. That torque, and the energy that goes with it, are what make polar molecules turn in a microwave oven.`,
    `一对等量异号电荷（例如一个水分子）在匀强电场中不受合力，却受到使它转向电场方向的力矩。正是这个力矩及相应的能量，让极性分子在微波炉中转动。`,
  ),
  knowledgePoints: [dipoleTorque, dipoleWork, dipoleWobble],
};

// Reactance of capacitors and inductors

const capCases: readonly { readonly V: number; readonly f: number; readonly C: number }[] = [
  { V: 12, f: 50, C: 10 },
  { V: 230, f: 50, C: 2 },
  { V: 5, f: 1000, C: 1 },
  { V: 10, f: 60, C: 22 },
  { V: 24, f: 400, C: 4.7 },
  { V: 6, f: 200, C: 47 },
  { V: 120, f: 60, C: 5 },
  { V: 9, f: 5000, C: 0.1 },
  { V: 15, f: 100, C: 33 },
  { V: 3, f: 10000, C: 0.47 },
  { V: 50, f: 250, C: 1.5 },
  { V: 20, f: 800, C: 2.2 },
];

const capReactance: KnowledgePointDef = {
  id: "current-through-a-capacitor-in-an-ac-circuit",
  title: t("The current through a capacitor on AC", "交流电路中通过电容器的电流"),
  explanation: t(
    `A capacitor on an alternating voltage $v = V_0\\sin\\omega t$ charges and discharges every cycle, so a current $i = C\\frac{dv}{dt} = \\omega CV_0\\cos\\omega t$ flows. Its peak, and likewise its rms value, is the voltage divided by the **capacitive reactance**
$$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}, \\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C}.$$
The current **leads** the voltage by $90^\\circ$: it is greatest when the voltage is changing fastest. The higher the frequency, the smaller $X_C$ and the larger the current.

> **Watch out.** Use $\\omega = 2\\pi f$, not $f$; and rms voltage gives rms current, not the peak.`,
    `电容器接在交变电压 $v = V_0\\sin\\omega t$ 上时，每个周期都在充电和放电，所以有电流 $i = C\\frac{dv}{dt} = \\omega CV_0\\cos\\omega t$。它的峰值（以及有效值）等于电压除以**容抗**
$$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi fC}，\\qquad I_{\\text{有效}} = \\frac{V_{\\text{有效}}}{X_C}。$$
电流比电压**超前** $90^\\circ$：电压变化最快时电流最大。频率越高，$X_C$ 越小，电流越大。

> **注意。** 要用 $\\omega = 2\\pi f$，而不是 $f$；有效值电压得到的是有效值电流，不是峰值。`,
  ),
  generate(rng) {
    const c = rng.cycle(capCases);
    const XC = 1 / (2 * Math.PI * c.f * c.C * 1e-6);
    const I = fq((c.V / XC) * 1000);
    return quantityProblem({
      prompt: t(
        `A $${c.C}\\ \\mu\\mathrm{F}$ capacitor is connected across an AC supply of $${c.V}\\ \\mathrm{V}$ rms at $${c.f}\\ \\mathrm{Hz}$. Find the rms current, in milliamperes.`,
        `把 $${c.C}\\ \\mu\\mathrm{F}$ 的电容器接在有效值为 $${c.V}\\ \\mathrm{V}$、频率为 $${c.f}\\ \\mathrm{Hz}$ 的交流电源上。求电流的有效值（以毫安为单位）。`,
      ),
      answer: I,
      unit: "mA",
      mistakes: [
        {
          value: fq(c.V * c.f * c.C * 1e-3),
          why: t(
            "The reactance is $\\frac{1}{2\\pi fC}$: use $\\omega = 2\\pi f$.",
            "容抗为 $\\frac{1}{2\\pi fC}$：要用 $\\omega = 2\\pi f$。",
          ),
        },
        {
          value: fq((c.V * Math.SQRT2 * 1000) / XC),
          why: t("That is the peak current; the rms voltage gives the rms current.", "这是电流的峰值；有效值电压得到有效值电流。"),
        },
      ],
      solution: withCheck(
        t(
          `$X_C = \\frac{1}{2\\pi fC} = \\frac{1}{2\\pi \\times ${c.f} \\times ${c.C} \\times 10^{-6}} \\approx ${show(fq(XC))}\\ \\Omega$.\n\n$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C} = \\frac{${c.V}}{${show(fq(XC))}} \\approx ${qty(I, "mA")}$.`,
          `$X_C = \\frac{1}{2\\pi fC} = \\frac{1}{2\\pi \\times ${c.f} \\times ${c.C} \\times 10^{-6}} \\approx ${show(fq(XC))}\\ \\Omega$。\n\n$I_{\\text{有效}} = \\frac{V_{\\text{有效}}}{X_C} = \\frac{${c.V}}{${show(fq(XC))}} \\approx ${qty(I, "mA")}$。`,
        ),
        t(
          `Directly, $I = V\\omega C = ${c.V} \\times 2\\pi \\times ${c.f} \\times ${c.C} \\times 10^{-6}\\ \\mathrm{A}$, the same. ✓`,
          `也可直接算 $I = V\\omega C = ${c.V} \\times 2\\pi \\times ${c.f} \\times ${c.C} \\times 10^{-6}\\ \\mathrm{A}$，结果相同。✓`,
        ),
      ),
    });
  },
};

const indCases: readonly { readonly V: number; readonly f: number; readonly L: number }[] = [
  { V: 12, f: 50, L: 100 },
  { V: 230, f: 50, L: 500 },
  { V: 5, f: 1000, L: 10 },
  { V: 10, f: 60, L: 250 },
  { V: 24, f: 400, L: 20 },
  { V: 6, f: 200, L: 50 },
  { V: 120, f: 60, L: 800 },
  { V: 9, f: 5000, L: 2 },
  { V: 15, f: 100, L: 150 },
  { V: 3, f: 10000, L: 1 },
  { V: 50, f: 250, L: 40 },
  { V: 20, f: 800, L: 5 },
];

const indReactance: KnowledgePointDef = {
  id: "current-through-an-inductor-in-an-ac-circuit",
  title: t("The current through an inductor on AC", "交流电路中通过电感器的电流"),
  explanation: t(
    `An ideal inductor on an alternating voltage must have $v = L\\frac{di}{dt}$, so the current is the integral of the voltage: $i = -\\frac{V_0}{\\omega L}\\cos\\omega t$. Its size is set by the **inductive reactance**
$$X_L = \\omega L = 2\\pi fL, \\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L}.$$
The current **lags** the voltage by $90^\\circ$. The higher the frequency, the larger $X_L$ and the smaller the current, the opposite of a capacitor.

> **Watch out.** $X_L$ grows with frequency while $X_C$ shrinks; and $X_L = 2\\pi fL$ needs $L$ in henries.`,
    `理想电感器接在交变电压上时必须满足 $v = L\\frac{di}{dt}$，所以电流是电压的积分：$i = -\\frac{V_0}{\\omega L}\\cos\\omega t$。电流大小由**感抗**决定
$$X_L = \\omega L = 2\\pi fL，\\qquad I_{\\text{有效}} = \\frac{V_{\\text{有效}}}{X_L}。$$
电流比电压**滞后** $90^\\circ$。频率越高，$X_L$ 越大，电流越小，与电容器相反。

> **注意。** $X_L$ 随频率增大，$X_C$ 随频率减小；$X_L = 2\\pi fL$ 中 $L$ 要用亨。`,
  ),
  generate(rng) {
    const c = rng.cycle(indCases);
    const XL = 2 * Math.PI * c.f * c.L * 1e-3;
    const I = fq((c.V / XL) * 1000);
    return quantityProblem({
      prompt: t(
        `An ideal $${c.L}\\ \\mathrm{mH}$ inductor is connected across an AC supply of $${c.V}\\ \\mathrm{V}$ rms at $${c.f}\\ \\mathrm{Hz}$. Find the rms current, in milliamperes.`,
        `把 $${c.L}\\ \\mathrm{mH}$ 的理想电感器接在有效值为 $${c.V}\\ \\mathrm{V}$、频率为 $${c.f}\\ \\mathrm{Hz}$ 的交流电源上。求电流的有效值（以毫安为单位）。`,
      ),
      answer: I,
      unit: "mA",
      mistakes: [
        {
          value: fq((c.V / (c.f * c.L * 1e-3)) * 1000),
          why: t("The reactance is $2\\pi fL$: use $\\omega = 2\\pi f$.", "感抗为 $2\\pi fL$：要用 $\\omega = 2\\pi f$。"),
        },
        {
          value: fq((c.V * Math.SQRT2 * 1000) / XL),
          why: t("That is the peak current; the rms voltage gives the rms current.", "这是电流的峰值；有效值电压得到有效值电流。"),
        },
      ],
      solution: withCheck(
        t(
          `$X_L = 2\\pi fL = 2\\pi \\times ${c.f} \\times ${show(fq(c.L / 1000))} \\approx ${show(fq(XL))}\\ \\Omega$.\n\n$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{${c.V}}{${show(fq(XL))}} \\approx ${qty(I, "mA")}$.`,
          `$X_L = 2\\pi fL = 2\\pi \\times ${c.f} \\times ${show(fq(c.L / 1000))} \\approx ${show(fq(XL))}\\ \\Omega$。\n\n$I_{\\text{有效}} = \\frac{V_{\\text{有效}}}{X_L} = \\frac{${c.V}}{${show(fq(XL))}} \\approx ${qty(I, "mA")}$。`,
        ),
        t(
          `At twice the frequency the reactance would double and the current halve, to $${show(fq(I.toNumber() / 2))}\\ \\mathrm{mA}$, as an inductor should. ✓`,
          `频率加倍时感抗加倍、电流减半，变为 $${show(fq(I.toNumber() / 2))}\\ \\mathrm{mA}$，符合电感器的特点。✓`,
        ),
      ),
    });
  },
};

const shiftCases: readonly { readonly kind: "C" | "L"; readonly X: number; readonly f1: number; readonly f2: number }[] = [
  { kind: "C", X: 80, f1: 50, f2: 200 },
  { kind: "L", X: 30, f1: 50, f2: 150 },
  { kind: "C", X: 500, f1: 100, f2: 1000 },
  { kind: "L", X: 12, f1: 60, f2: 300 },
  { kind: "C", X: 40, f1: 1000, f2: 250 },
  { kind: "L", X: 200, f1: 400, f2: 100 },
  { kind: "C", X: 1200, f1: 50, f2: 60 },
  { kind: "L", X: 45, f1: 1500, f2: 500 },
  { kind: "C", X: 25, f1: 2000, f2: 500 },
  { kind: "L", X: 8, f1: 50, f2: 400 },
  { kind: "C", X: 300, f1: 60, f2: 180 },
  { kind: "L", X: 150, f1: 250, f2: 1000 },
];

const reactanceShift: KnowledgePointDef = {
  id: "reactance-at-another-frequency",
  title: t("Reactance at another frequency", "另一频率下的电抗"),
  explanation: t(
    `Reactances change with frequency in opposite ways:
- $X_L = 2\\pi fL$ is **proportional** to $f$: an inductor blocks high frequencies and passes low ones and DC.
- $X_C = \\frac{1}{2\\pi fC}$ is **inversely proportional** to $f$: a capacitor blocks DC and low frequencies and passes high ones.

So at a new frequency $f_2$, $X_{L2} = X_{L1}\\frac{f_2}{f_1}$ and $X_{C2} = X_{C1}\\frac{f_1}{f_2}$. This is how filters and loudspeaker crossovers sort signals by frequency.

> **Watch out.** Do not scale both the same way: tripling the frequency triples an inductor's reactance but divides a capacitor's by three.`,
    `电抗随频率的变化方向相反：
- $X_L = 2\\pi fL$ 与 $f$ **成正比**：电感器阻碍高频，让低频和直流通过。
- $X_C = \\frac{1}{2\\pi fC}$ 与 $f$ **成反比**：电容器阻碍直流和低频，让高频通过。

所以在新频率 $f_2$ 下，$X_{L2} = X_{L1}\\frac{f_2}{f_1}$，$X_{C2} = X_{C1}\\frac{f_1}{f_2}$。滤波器和音箱分频器就是这样按频率分离信号的。

> **注意。** 两者不能按同一方式换算：频率变为三倍时，电感器的电抗变为三倍，电容器的电抗却变为三分之一。`,
  ),
  generate(rng) {
    const c = rng.cycle(shiftCases);
    const cap = c.kind === "C";
    const X2 = fq(cap ? (c.X * c.f1) / c.f2 : (c.X * c.f2) / c.f1);
    const what = cap ? t("a capacitor", "电容器") : t("an inductor", "电感器");
    return quantityProblem({
      prompt: t(
        `At $${c.f1}\\ \\mathrm{Hz}$ the reactance of ${what.en} is $${c.X}\\ \\Omega$. What is its reactance at $${c.f2}\\ \\mathrm{Hz}$?`,
        `${what["zh-CN"]}在 $${c.f1}\\ \\mathrm{Hz}$ 时的电抗为 $${c.X}\\ \\Omega$。它在 $${c.f2}\\ \\mathrm{Hz}$ 时的电抗是多少？`,
      ),
      answer: X2,
      unit: "Ω",
      mistakes: [
        {
          value: fq(cap ? (c.X * c.f2) / c.f1 : (c.X * c.f1) / c.f2),
          why: cap
            ? t(
                "A capacitor's reactance $\\frac{1}{2\\pi fC}$ falls as the frequency rises.",
                "电容器的电抗 $\\frac{1}{2\\pi fC}$ 随频率升高而减小。",
              )
            : t("An inductor's reactance $2\\pi fL$ rises with the frequency.", "电感器的电抗 $2\\pi fL$ 随频率升高而增大。"),
        },
        { value: c.X, why: t("Reactance, unlike resistance, depends on the frequency.", "与电阻不同，电抗随频率变化。") },
      ],
      solution: withCheck(
        cap
          ? t(
              `$X_C \\propto \\frac{1}{f}$, so $X_{C2} = ${c.X} \\times \\frac{${c.f1}}{${c.f2}} = ${qty(X2, "Ω")}$.`,
              `$X_C \\propto \\frac{1}{f}$，所以 $X_{C2} = ${c.X} \\times \\frac{${c.f1}}{${c.f2}} = ${qty(X2, "Ω")}$。`,
            )
          : t(
              `$X_L \\propto f$, so $X_{L2} = ${c.X} \\times \\frac{${c.f2}}{${c.f1}} = ${qty(X2, "Ω")}$.`,
              `$X_L \\propto f$，所以 $X_{L2} = ${c.X} \\times \\frac{${c.f2}}{${c.f1}} = ${qty(X2, "Ω")}$。`,
            ),
        cap
          ? t(
              `From the first reading $C = \\frac{1}{2\\pi \\times ${c.f1} \\times ${c.X}} \\approx ${show(fq(1e6 / (2 * Math.PI * c.f1 * c.X)))}\\ \\mu\\mathrm{F}$, and $\\frac{1}{2\\pi \\times ${c.f2} C}$ gives the same. ✓`,
              `由第一个数据得 $C = \\frac{1}{2\\pi \\times ${c.f1} \\times ${c.X}} \\approx ${show(fq(1e6 / (2 * Math.PI * c.f1 * c.X)))}\\ \\mu\\mathrm{F}$，再算 $\\frac{1}{2\\pi \\times ${c.f2} C}$ 得到同样结果。✓`,
            )
          : t(
              `From the first reading $L = \\frac{${c.X}}{2\\pi \\times ${c.f1}} \\approx ${show(fq((c.X * 1000) / (2 * Math.PI * c.f1)))}\\ \\mathrm{mH}$, and $2\\pi \\times ${c.f2} L$ gives the same. ✓`,
              `由第一个数据得 $L = \\frac{${c.X}}{2\\pi \\times ${c.f1}} \\approx ${show(fq((c.X * 1000) / (2 * Math.PI * c.f1)))}\\ \\mathrm{mH}$，再算 $2\\pi \\times ${c.f2} L$ 得到同样结果。✓`,
            ),
      ),
    });
  },
};

/** reactanceOfCapacitorsAndInductors is the topic of capacitive and inductive reactance and how they change with frequency. */
export const reactanceOfCapacitorsAndInductors: TopicDef = {
  id: "reactance-of-capacitors-and-inductors",
  title: t("Reactance of Capacitors and Inductors", "电容器和电感器的电抗"),
  summary: t(
    "Find the AC current through a capacitor or an inductor from its reactance, and how the reactance changes with frequency.",
    "由容抗或感抗求通过电容器或电感器的交流电流，以及电抗随频率的变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["describing-alternating-current", "inductance-and-rl-circuits"],
  encompasses: [],
  intro: t(
    `On alternating current a capacitor and an inductor each limit the current, not by turning energy into heat as a resistor does, but by storing it and giving it back every cycle. Their opposition, the reactance, depends on the frequency in opposite ways.`,
    `在交流电路中，电容器和电感器都会限制电流，但不像电阻那样把能量变为热，而是每个周期储存能量再放回。它们的阻碍作用称为电抗，随频率的变化方向相反。`,
  ),
  knowledgePoints: [capReactance, indReactance, reactanceShift],
};

// Phasors in series RLC circuits

const phaseCases: readonly { readonly R: number; readonly w: number; readonly L: number; readonly C: number }[] = [
  { R: 40, w: 1000, L: 100, C: 20 },
  { R: 30, w: 500, L: 80, C: 100 },
  { R: 100, w: 2000, L: 100, C: 10 },
  { R: 50, w: 1000, L: 20, C: 10 },
  { R: 60, w: 400, L: 50, C: 100 },
  { R: 20, w: 1000, L: 60, C: 25 },
  { R: 80, w: 5000, L: 10, C: 2 },
  { R: 25, w: 100, L: 500, C: 500 },
  { R: 120, w: 2000, L: 100, C: 5 },
  { R: 10, w: 500, L: 10, C: 100 },
  { R: 75, w: 300, L: 500, C: 20 },
  { R: 45, w: 1500, L: 40, C: 10 },
];

const phaseAngle: KnowledgePointDef = {
  id: "phase-angle-of-a-series-rlc-circuit",
  title: t("The phase angle of a series RLC circuit", "RLC 串联电路的相位角"),
  explanation: t(
    `In a series circuit the same current flows through $R$, $L$ and $C$. Draw it as a **phasor** along the horizontal. Then the voltage phasors are:
- $V_R = IR$ along the current;
- $V_L = IX_L$ a quarter turn **ahead** of it;
- $V_C = IX_C$ a quarter turn **behind** it.

$V_L$ and $V_C$ point opposite ways, so the supply voltage is the vector sum, with
$$V = IZ, \\qquad Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad \\tan\\varphi = \\frac{X_L - X_C}{R}.$$
$\\varphi$ is the angle by which the voltage leads the current: positive when $X_L > X_C$ (the circuit acts inductively), negative when $X_C > X_L$, zero at resonance.

> **Watch out.** It is the difference $X_L - X_C$ over $R$, and the sign matters: a capacitive circuit has the voltage lagging.`,
    `串联电路中通过 $R$、$L$、$C$ 的电流相同。把电流画成水平方向的**相量**，各电压相量为：
- $V_R = IR$ 与电流同向；
- $V_L = IX_L$ **超前**电流四分之一周；
- $V_C = IX_C$ **滞后**电流四分之一周。

$V_L$ 与 $V_C$ 方向相反，电源电压是它们的矢量和：
$$V = IZ，\\qquad Z = \\sqrt{R^2 + (X_L - X_C)^2}，\\qquad \\tan\\varphi = \\frac{X_L - X_C}{R}。$$
$\\varphi$ 是电压超前电流的角度：$X_L > X_C$ 时为正（电路呈感性），$X_C > X_L$ 时为负，谐振时为零。

> **注意。** 是差 $X_L - X_C$ 除以 $R$，而且符号有意义：容性电路中电压滞后于电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(phaseCases);
    const XL = (c.w * c.L) / 1000;
    const XC = 1e6 / (c.w * c.C);
    const phi = fq(todeg(Math.atan((XL - XC) / c.R)));
    return quantityProblem({
      prompt: t(
        `A series circuit of a $${c.R}\\ \\Omega$ resistor, a $${c.L}\\ \\mathrm{mH}$ inductor and a $${c.C}\\ \\mu\\mathrm{F}$ capacitor is driven at $\\omega = ${c.w}\\ \\mathrm{rad/s}$. Find the phase angle $\\varphi$ by which the supply voltage leads the current, in degrees (negative if it lags).`,
        `由 $${c.R}\\ \\Omega$ 的电阻、$${c.L}\\ \\mathrm{mH}$ 的电感器和 $${c.C}\\ \\mu\\mathrm{F}$ 的电容器组成的串联电路，由角频率 $\\omega = ${c.w}\\ \\mathrm{rad/s}$ 的电源驱动。求电源电压超前电流的相位角 $\\varphi$（以度为单位，滞后则为负）。`,
      ),
      answer: phi,
      unit: "°",
      mistakes: [
        {
          value: fq(todeg(Math.atan((XL + XC) / c.R))),
          why: t("$V_L$ and $V_C$ point opposite ways: use $X_L - X_C$.", "$V_L$ 与 $V_C$ 方向相反：要用 $X_L - X_C$。"),
        },
        {
          value: fq(todeg(Math.atan(c.R / (XL - XC)))),
          why: t(
            "$\\tan\\varphi$ is the reactance over the resistance, not the other way round.",
            "$\\tan\\varphi$ 是电抗与电阻之比，不是反过来。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$X_L = \\omega L = ${show(fq(XL))}\\ \\Omega$ and $X_C = \\frac{1}{\\omega C} = ${show(fq(XC))}\\ \\Omega$.\n\n$\\tan\\varphi = \\frac{X_L - X_C}{R} = \\frac{${show(fq(XL - XC))}}{${c.R}}$, so $\\varphi \\approx ${qty(phi, "°")}$.`,
          `$X_L = \\omega L = ${show(fq(XL))}\\ \\Omega$，$X_C = \\frac{1}{\\omega C} = ${show(fq(XC))}\\ \\Omega$。\n\n$\\tan\\varphi = \\frac{X_L - X_C}{R} = \\frac{${show(fq(XL - XC))}}{${c.R}}$，所以 $\\varphi \\approx ${qty(phi, "°")}$。`,
        ),
        XL > XC
          ? t(
              `$X_L > X_C$: the circuit is inductive and the voltage leads, so $\\varphi > 0$. ✓`,
              `$X_L > X_C$：电路呈感性，电压超前，所以 $\\varphi > 0$。✓`,
            )
          : t(
              `$X_C > X_L$: the circuit is capacitive and the voltage lags, so $\\varphi < 0$. ✓`,
              `$X_C > X_L$：电路呈容性，电压滞后，所以 $\\varphi < 0$。✓`,
            ),
      ),
    });
  },
};

const partCases: readonly {
  readonly V: number;
  readonly R: number;
  readonly XL: number;
  readonly XC: number;
  readonly which: "R" | "L" | "C";
}[] = [
  { V: 100, R: 30, XL: 90, XC: 50, which: "L" },
  { V: 50, R: 40, XL: 20, XC: 50, which: "C" },
  { V: 120, R: 60, XL: 100, XC: 20, which: "R" },
  { V: 26, R: 5, XL: 20, XC: 8, which: "L" },
  { V: 200, R: 80, XL: 40, XC: 100, which: "C" },
  { V: 65, R: 12, XL: 30, XC: 25, which: "R" },
  { V: 10, R: 8, XL: 6, XC: 12, which: "L" },
  { V: 150, R: 90, XL: 200, XC: 80, which: "C" },
  { V: 34, R: 16, XL: 50, XC: 20, which: "R" },
  { V: 60, R: 20, XL: 15, XC: 30, which: "C" },
  { V: 85, R: 15, XL: 40, XC: 48, which: "L" },
  { V: 45, R: 27, XL: 60, XC: 24, which: "R" },
];

const partVoltage: KnowledgePointDef = {
  id: "voltage-across-each-part-of-a-series-rlc-circuit",
  title: t("The voltage across each part of a series RLC circuit", "RLC 串联电路中各元件两端的电压"),
  explanation: t(
    `To find the voltage across one element of a series RLC circuit, first find the common current from the impedance, then multiply by that element's resistance or reactance:
$$I = \\frac{V}{Z} = \\frac{V}{\\sqrt{R^2 + (X_L - X_C)^2}}, \\qquad V_R = IR,\\quad V_L = IX_L,\\quad V_C = IX_C.$$
Near resonance $V_L$ and $V_C$ can each be **larger than the supply voltage**: they are out of step and largely cancel.

> **Watch out.** Do not share out the supply voltage in proportion to $R$, $X_L$ and $X_C$ as for resistors in series: the voltages add as phasors, not as numbers.`,
    `求 RLC 串联电路中某个元件两端的电压，先由阻抗求出共同的电流，再乘以该元件的电阻或电抗：
$$I = \\frac{V}{Z} = \\frac{V}{\\sqrt{R^2 + (X_L - X_C)^2}}，\\qquad V_R = IR，\\quad V_L = IX_L，\\quad V_C = IX_C。$$
在谐振附近，$V_L$ 和 $V_C$ 各自都可能**大于电源电压**：它们步调相反，大部分互相抵消。

> **注意。** 不能像串联电阻那样按 $R$、$X_L$、$X_C$ 的比例分配电源电压：各电压按相量相加，而不是按数值相加。`,
  ),
  generate(rng) {
    const c = rng.cycle(partCases);
    const Z = Math.hypot(c.R, c.XL - c.XC);
    const I = c.V / Z;
    const X = c.which === "R" ? c.R : c.which === "L" ? c.XL : c.XC;
    const Vx = fq(I * X);
    const name = c.which === "R" ? t("the resistor", "电阻") : c.which === "L" ? t("the inductor", "电感器") : t("the capacitor", "电容器");
    const sym = c.which === "R" ? "V_R = IR" : c.which === "L" ? "V_L = IX_L" : "V_C = IX_C";
    return quantityProblem({
      prompt: t(
        `A series RLC circuit is connected to a $${c.V}\\ \\mathrm{V}$ rms supply. At the supply frequency $R = ${c.R}\\ \\Omega$, $X_L = ${c.XL}\\ \\Omega$ and $X_C = ${c.XC}\\ \\Omega$. Find the rms voltage across ${name.en}.`,
        `RLC 串联电路接在有效值为 $${c.V}\\ \\mathrm{V}$ 的电源上。在电源频率下 $R = ${c.R}\\ \\Omega$，$X_L = ${c.XL}\\ \\Omega$，$X_C = ${c.XC}\\ \\Omega$。求${name["zh-CN"]}两端电压的有效值。`,
      ),
      answer: Vx,
      unit: "V",
      mistakes: [
        {
          value: fq((c.V * X) / (c.R + c.XL + c.XC)),
          why: t(
            "The voltages add as phasors, not as numbers: find $I = \\frac{V}{Z}$ first.",
            "各电压按相量相加，不是按数值相加：先求 $I = \\frac{V}{Z}$。",
          ),
        },
        {
          value: fq((c.V * X) / Math.hypot(c.R, c.XL + c.XC)),
          why: t(
            "$X_L$ and $X_C$ act against each other: $Z = \\sqrt{R^2 + (X_L - X_C)^2}$.",
            "$X_L$ 与 $X_C$ 作用相反：$Z = \\sqrt{R^2 + (X_L - X_C)^2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$Z = \\sqrt{${c.R}^2 + (${c.XL} - ${c.XC})^2} = ${show(fq(Z))}\\ \\Omega$, so $I = \\frac{${c.V}}{${show(fq(Z))}} = ${show(fq(I))}\\ \\mathrm{A}$.\n\n$${sym} = ${show(fq(I))} \\times ${X} = ${qty(Vx, "V")}$.`,
          `$Z = \\sqrt{${c.R}^2 + (${c.XL} - ${c.XC})^2} = ${show(fq(Z))}\\ \\Omega$，所以 $I = \\frac{${c.V}}{${show(fq(Z))}} = ${show(fq(I))}\\ \\mathrm{A}$。\n\n$${sym} = ${show(fq(I))} \\times ${X} = ${qty(Vx, "V")}$。`,
        ),
        t(
          `$V_R = ${show(fq(I * c.R))}$, $V_L = ${show(fq(I * c.XL))}$, $V_C = ${show(fq(I * c.XC))}$, and $\\sqrt{V_R^2 + (V_L - V_C)^2} = ${c.V}\\ \\mathrm{V}$, the supply. ✓`,
          `$V_R = ${show(fq(I * c.R))}$，$V_L = ${show(fq(I * c.XL))}$，$V_C = ${show(fq(I * c.XC))}$，$\\sqrt{V_R^2 + (V_L - V_C)^2} = ${c.V}\\ \\mathrm{V}$，正是电源电压。✓`,
        ),
      ),
    });
  },
};

const meterCases: readonly { readonly R: number; readonly L: number; readonly C: number }[] = [
  { R: 30, L: 70, C: 30 },
  { R: 12, L: 20, C: 25 },
  { R: 60, L: 100, C: 20 },
  { R: 8, L: 10, C: 4 },
  { R: 24, L: 5, C: 12 },
  { R: 40, L: 30, C: 60 },
  { R: 9, L: 40, C: 52 },
  { R: 15, L: 48, C: 40 },
  { R: 20, L: 10, C: 31 },
  { R: 36, L: 80, C: 65 },
  { R: 7, L: 30, C: 6 },
  { R: 5, L: 3, C: 15 },
];

const meterSum: KnowledgePointDef = {
  id: "supply-voltage-from-the-voltages-of-the-parts",
  title: t("The supply voltage from the parts' voltages", "由各元件电压求电源电压"),
  explanation: t(
    `AC voltmeters across $R$, $L$ and $C$ in series read rms values that **do not add up** to the supply's. $V_R$ is in step with the current, and $V_L$ and $V_C$ are a quarter cycle ahead and behind, so as phasors
$$V = \\sqrt{V_R^2 + (V_L - V_C)^2}.$$
A circuit can show $100\\ \\mathrm{V}$ across a coil and $80\\ \\mathrm{V}$ across a capacitor on a $30\\ \\mathrm{V}$ supply.

> **Watch out.** Neither the plain sum nor the root of the sum of all three squares: $V_L$ and $V_C$ are opposite, so subtract them first.`,
    `接在串联的 $R$、$L$、$C$ 两端的交流电压表读数（有效值）**加起来并不等于**电源电压。$V_R$ 与电流同步，$V_L$ 和 $V_C$ 分别超前和滞后四分之一周期，所以按相量相加
$$V = \\sqrt{V_R^2 + (V_L - V_C)^2}。$$
电源只有 $30\\ \\mathrm{V}$ 时，线圈两端可能有 $100\\ \\mathrm{V}$，电容器两端有 $80\\ \\mathrm{V}$。

> **注意。** 既不是直接相加，也不是三者平方和开方：$V_L$ 与 $V_C$ 方向相反，要先相减。`,
  ),
  generate(rng) {
    const c = rng.cycle(meterCases);
    const V = fq(Math.hypot(c.R, c.L - c.C));
    return quantityProblem({
      prompt: t(
        `In a series RLC circuit on an AC supply, voltmeters read $${c.R}\\ \\mathrm{V}$ across the resistor, $${c.L}\\ \\mathrm{V}$ across the inductor and $${c.C}\\ \\mathrm{V}$ across the capacitor (rms). What is the rms voltage of the supply?`,
        `接在交流电源上的 RLC 串联电路中，电压表测得电阻两端 $${c.R}\\ \\mathrm{V}$，电感器两端 $${c.L}\\ \\mathrm{V}$，电容器两端 $${c.C}\\ \\mathrm{V}$（有效值）。电源电压的有效值是多少？`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        {
          value: c.R + c.L + c.C,
          why: t(
            "The three voltages are out of step: they add as phasors, not as numbers.",
            "三个电压步调不同：按相量相加，不是按数值相加。",
          ),
        },
        {
          value: fq(Math.hypot(c.R, c.L, c.C)),
          why: t("$V_L$ and $V_C$ point opposite ways: subtract them before squaring.", "$V_L$ 与 $V_C$ 方向相反：先相减再平方。"),
        },
        {
          value: Math.abs(c.R + c.L - c.C),
          why: t("$V_R$ is at right angles to $V_L - V_C$: combine them with Pythagoras.", "$V_R$ 与 $V_L - V_C$ 垂直：要用勾股定理合成。"),
        },
      ],
      solution: withCheck(
        t(
          `$V = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{${c.R}^2 + (${c.L} - ${c.C})^2} = ${qty(V, "V")}$.`,
          `$V = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{${c.R}^2 + (${c.L} - ${c.C})^2} = ${qty(V, "V")}$。`,
        ),
        t(
          `The supply voltage is at least $V_R = ${c.R}\\ \\mathrm{V}$, reached only at resonance, and here $${show(V)} \\ge ${c.R}$. ✓`,
          `电源电压至少为 $V_R = ${c.R}\\ \\mathrm{V}$（只在谐振时相等），这里 $${show(V)} \\ge ${c.R}$。✓`,
        ),
      ),
    });
  },
};

/** phasorsInSeriesRlcCircuits is the topic of phasors in a series RLC circuit: the phase angle and the voltages of the parts. */
export const phasorsInSeriesRlcCircuits: TopicDef = {
  id: "phasors-in-series-rlc-circuits",
  title: t("Phasors in Series RLC Circuits", "RLC 串联电路的相量"),
  summary: t(
    "Use phasors to find the phase angle of a series RLC circuit, the voltage across each part, and the supply voltage from the parts' voltages.",
    "用相量求 RLC 串联电路的相位角、各元件两端的电压，以及由各元件电压求电源电压。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["reactance-of-capacitors-and-inductors", "lc-and-rlc-circuits"],
  encompasses: [],
  intro: t(
    `In an AC circuit, voltages that are out of step add like vectors. Drawing each as a rotating arrow, a phasor, turns the algebra of sines and cosines into right-angled triangles.`,
    `在交流电路中，步调不同的电压像矢量一样相加。把每个电压画成旋转的箭头即相量，正弦和余弦的运算就变成了直角三角形。`,
  ),
  knowledgePoints: [phaseAngle, partVoltage, meterSum],
};

// Power in AC circuits

const pfCases: readonly { readonly R: number; readonly XL: number; readonly XC: number }[] = [
  { R: 30, XL: 90, XC: 50 },
  { R: 40, XL: 20, XC: 50 },
  { R: 5, XL: 20, XC: 8 },
  { R: 12, XL: 30, XC: 25 },
  { R: 16, XL: 50, XC: 20 },
  { R: 24, XL: 90, XC: 83 },
  { R: 7, XL: 30, XC: 6 },
  { R: 20, XL: 10, XC: 31 },
  { R: 21, XL: 40, XC: 60 },
  { R: 33, XL: 100, XC: 44 },
  { R: 28, XL: 110, XC: 65 },
  { R: 11, XL: 90, XC: 30 },
];

const powerFactor: KnowledgePointDef = {
  id: "power-factor-of-a-series-rlc-circuit",
  title: t("The power factor", "功率因数"),
  explanation: t(
    `In an AC circuit only the resistance takes energy for good; the inductor and capacitor store it and return it each cycle. The average power is
$$P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\varphi,$$
and the factor $\\cos\\varphi$ is the **power factor**. From the impedance triangle,
$$\\cos\\varphi = \\frac{R}{Z} = \\frac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}.$$
It is $1$ for a pure resistance or at resonance, and $0$ for a pure reactance. Power companies want it close to $1$, so that the current, and the heat in the lines, is no larger than needed.

> **Watch out.** $\\cos\\varphi$ is $R$ over $Z$, not over the sum $R + X_L + X_C$; and it is never more than $1$.`,
    `交流电路中只有电阻真正消耗能量；电感器和电容器每个周期储存能量再放回。平均功率为
$$P = V_{\\text{有效}}I_{\\text{有效}}\\cos\\varphi，$$
因子 $\\cos\\varphi$ 称为**功率因数**。由阻抗三角形
$$\\cos\\varphi = \\frac{R}{Z} = \\frac{R}{\\sqrt{R^2 + (X_L - X_C)^2}}。$$
纯电阻或谐振时它为 $1$，纯电抗时为 $0$。电力公司希望它接近 $1$，这样电流以及输电线上的发热都不会超过需要。

> **注意。** $\\cos\\varphi$ 是 $R$ 与 $Z$ 之比，不是与 $R + X_L + X_C$ 之比；它永远不超过 $1$。`,
  ),
  generate(rng) {
    const c = rng.cycle(pfCases);
    const Z = Math.hypot(c.R, c.XL - c.XC);
    const pf = fq(c.R / Z);
    return quantityProblem({
      prompt: t(
        `At the supply frequency, a series circuit has $R = ${c.R}\\ \\Omega$, $X_L = ${c.XL}\\ \\Omega$ and $X_C = ${c.XC}\\ \\Omega$. Find its power factor.`,
        `在电源频率下，某串联电路的 $R = ${c.R}\\ \\Omega$，$X_L = ${c.XL}\\ \\Omega$，$X_C = ${c.XC}\\ \\Omega$。求它的功率因数。`,
      ),
      answer: pf,
      unit: "",
      mistakes: [
        {
          value: fq(c.R / (c.R + c.XL + c.XC)),
          why: t(
            "Resistance and reactances add as phasors: $Z = \\sqrt{R^2 + (X_L - X_C)^2}$.",
            "电阻与电抗按相量相加：$Z = \\sqrt{R^2 + (X_L - X_C)^2}$。",
          ),
        },
        {
          value: fq(Math.abs(c.XL - c.XC) / Z),
          why: t(
            "That is $\\sin\\varphi$; the power factor is $\\cos\\varphi = \\frac{R}{Z}$.",
            "这是 $\\sin\\varphi$；功率因数是 $\\cos\\varphi = \\frac{R}{Z}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$Z = \\sqrt{${c.R}^2 + (${c.XL} - ${c.XC})^2} = ${show(fq(Z))}\\ \\Omega$, so $\\cos\\varphi = \\frac{R}{Z} = \\frac{${c.R}}{${show(fq(Z))}} \\approx ${show(pf)}$.`,
          `$Z = \\sqrt{${c.R}^2 + (${c.XL} - ${c.XC})^2} = ${show(fq(Z))}\\ \\Omega$，所以 $\\cos\\varphi = \\frac{R}{Z} = \\frac{${c.R}}{${show(fq(Z))}} \\approx ${show(pf)}$。`,
        ),
        t(
          `$\\varphi = \\arctan\\frac{${c.XL - c.XC}}{${c.R}} \\approx ${show(fq(todeg(Math.atan((c.XL - c.XC) / c.R))))}^\\circ$, whose cosine is the same, and it lies between $0$ and $1$. ✓`,
          `$\\varphi = \\arctan\\frac{${c.XL - c.XC}}{${c.R}} \\approx ${show(fq(todeg(Math.atan((c.XL - c.XC) / c.R))))}^\\circ$，其余弦相同，且介于 $0$ 与 $1$ 之间。✓`,
        ),
      ),
    });
  },
};

const powerCases: readonly { readonly V: number; readonly R: number; readonly XL: number; readonly XC: number }[] = [
  { V: 100, R: 30, XL: 90, XC: 50 },
  { V: 50, R: 40, XL: 20, XC: 50 },
  { V: 120, R: 60, XL: 100, XC: 20 },
  { V: 26, R: 5, XL: 20, XC: 8 },
  { V: 200, R: 80, XL: 40, XC: 100 },
  { V: 65, R: 12, XL: 30, XC: 25 },
  { V: 10, R: 8, XL: 6, XC: 12 },
  { V: 150, R: 90, XL: 200, XC: 80 },
  { V: 34, R: 16, XL: 50, XC: 20 },
  { V: 60, R: 20, XL: 15, XC: 30 },
  { V: 85, R: 15, XL: 40, XC: 48 },
  { V: 45, R: 27, XL: 60, XC: 24 },
];

const averagePower: KnowledgePointDef = {
  id: "average-power-in-a-series-rlc-circuit",
  title: t("Average power in a series RLC circuit", "RLC 串联电路的平均功率"),
  explanation: t(
    `All the average power goes into the resistor, so
$$P = I_{\\text{rms}}^2R = \\frac{V_{\\text{rms}}^2R}{Z^2} = V_{\\text{rms}}I_{\\text{rms}}\\cos\\varphi.$$
The product $V_{\\text{rms}}I_{\\text{rms}}$ alone is the **apparent power**, in volt-amperes; it overstates the power whenever $\\cos\\varphi < 1$.

> **Watch out.** $\\frac{V^2}{R}$ would be right only at resonance, and $\\frac{V^2}{Z}$ is the apparent power; use $I^2R$ with $I = \\frac{V}{Z}$.`,
    `平均功率全部消耗在电阻上，所以
$$P = I_{\\text{有效}}^2R = \\frac{V_{\\text{有效}}^2R}{Z^2} = V_{\\text{有效}}I_{\\text{有效}}\\cos\\varphi。$$
单独的乘积 $V_{\\text{有效}}I_{\\text{有效}}$ 是**视在功率**，单位为伏安；只要 $\\cos\\varphi < 1$，它就大于实际功率。

> **注意。** $\\frac{V^2}{R}$ 只在谐振时才对，$\\frac{V^2}{Z}$ 是视在功率；要用 $I^2R$，其中 $I = \\frac{V}{Z}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(powerCases);
    const Z = Math.hypot(c.R, c.XL - c.XC);
    const I = c.V / Z;
    const P = fq(I * I * c.R);
    return quantityProblem({
      prompt: t(
        `A series RLC circuit with $R = ${c.R}\\ \\Omega$, $X_L = ${c.XL}\\ \\Omega$ and $X_C = ${c.XC}\\ \\Omega$ at the supply frequency is connected to a $${c.V}\\ \\mathrm{V}$ rms supply. Find the average power it takes.`,
        `在电源频率下 $R = ${c.R}\\ \\Omega$、$X_L = ${c.XL}\\ \\Omega$、$X_C = ${c.XC}\\ \\Omega$ 的 RLC 串联电路接在有效值为 $${c.V}\\ \\mathrm{V}$ 的电源上。求它消耗的平均功率。`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        {
          value: fq((c.V * c.V) / Z),
          why: t(
            "$V_{\\text{rms}}I_{\\text{rms}}$ is the apparent power; multiply by the power factor $\\frac{R}{Z}$.",
            "$V_{\\text{有效}}I_{\\text{有效}}$ 是视在功率；要乘以功率因数 $\\frac{R}{Z}$。",
          ),
        },
        {
          value: fq((c.V * c.V) / c.R),
          why: t(
            "The resistor does not have the whole supply voltage across it, except at resonance.",
            "除谐振外，电阻两端并不是全部电源电压。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$Z = ${show(fq(Z))}\\ \\Omega$ and $I = \\frac{${c.V}}{${show(fq(Z))}} = ${show(fq(I))}\\ \\mathrm{A}$.\n\n$P = I^2R = ${show(fq(I))}^2 \\times ${c.R} = ${qty(P, "W")}$.`,
          `$Z = ${show(fq(Z))}\\ \\Omega$，$I = \\frac{${c.V}}{${show(fq(Z))}} = ${show(fq(I))}\\ \\mathrm{A}$。\n\n$P = I^2R = ${show(fq(I))}^2 \\times ${c.R} = ${qty(P, "W")}$。`,
        ),
        t(
          `$VI\\cos\\varphi = ${c.V} \\times ${show(fq(I))} \\times \\frac{${c.R}}{${show(fq(Z))}} = ${show(P)}\\ \\mathrm{W}$, the same, less than the apparent power $${show(fq(c.V * I))}\\ \\mathrm{V \\cdot A}$. ✓`,
          `$VI\\cos\\varphi = ${c.V} \\times ${show(fq(I))} \\times \\frac{${c.R}}{${show(fq(Z))}} = ${show(P)}\\ \\mathrm{W}$，结果相同，且小于视在功率 $${show(fq(c.V * I))}\\ \\mathrm{V \\cdot A}$。✓`,
        ),
      ),
    });
  },
};

const qCases: readonly { readonly R: number; readonly L: number; readonly C: number }[] = [
  { R: 10, L: 100, C: 10 },
  { R: 5, L: 80, C: 20 },
  { R: 20, L: 150, C: 1 },
  { R: 2, L: 10, C: 100 },
  { R: 50, L: 400, C: 0.5 },
  { R: 1, L: 20, C: 50 },
  { R: 8, L: 30, C: 4 },
  { R: 15, L: 250, C: 2 },
  { R: 4, L: 90, C: 25 },
  { R: 25, L: 100, C: 0.1 },
  { R: 3, L: 5, C: 10 },
  { R: 12, L: 160, C: 0.8 },
];

const bandwidth: KnowledgePointDef = {
  id: "bandwidth-of-a-resonance",
  title: t("The bandwidth and Q of a resonance", "谐振的带宽与品质因数"),
  explanation: t(
    `The average power of a series RLC circuit peaks at the resonant frequency $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$. It falls to half its peak where $|X_L - X_C| = R$. The width between these two half-power frequencies is
$$\\Delta\\omega = \\frac{R}{L}, \\qquad \\Delta f = \\frac{R}{2\\pi L},$$
and the **quality factor** $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0L}{R} = \\frac{f_0}{\\Delta f}$ measures how sharp the peak is. A radio tuner needs a high $Q$ to pick out one station.

> **Watch out.** $\\frac{R}{L}$ is the width in **angular** frequency (rad/s); divide by $2\\pi$ for hertz. The capacitance sets $f_0$ but not the width.`,
    `RLC 串联电路的平均功率在谐振频率 $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ 处达到峰值。在 $|X_L - X_C| = R$ 处，功率降为峰值的一半。这两个半功率频率之间的宽度为
$$\\Delta\\omega = \\frac{R}{L}，\\qquad \\Delta f = \\frac{R}{2\\pi L}，$$
**品质因数** $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0L}{R} = \\frac{f_0}{\\Delta f}$ 衡量峰的尖锐程度。收音机的调谐电路需要很高的 $Q$ 才能选出一个电台。

> **注意。** $\\frac{R}{L}$ 是**角**频率的宽度（rad/s）；求赫兹要除以 $2\\pi$。电容决定 $f_0$，但不影响宽度。`,
  ),
  generate(rng) {
    const c = rng.cycle(qCases);
    const L = c.L / 1000;
    const df = fq(c.R / (2 * Math.PI * L));
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * c.C * 1e-6));
    return quantityProblem({
      prompt: t(
        `A series circuit has $R = ${c.R}\\ \\Omega$, $L = ${c.L}\\ \\mathrm{mH}$ and $C = ${c.C}\\ \\mu\\mathrm{F}$. Find the bandwidth $\\Delta f$ of its resonance: the difference between the two frequencies at which the average power is half its peak.`,
        `某串联电路 $R = ${c.R}\\ \\Omega$，$L = ${c.L}\\ \\mathrm{mH}$，$C = ${c.C}\\ \\mu\\mathrm{F}$。求其谐振的带宽 $\\Delta f$，即平均功率为峰值一半的两个频率之差。`,
      ),
      answer: df,
      unit: "Hz",
      mistakes: [
        {
          value: fq(c.R / L),
          why: t(
            "$\\frac{R}{L}$ is the width in rad/s; divide by $2\\pi$ for hertz.",
            "$\\frac{R}{L}$ 是以 rad/s 为单位的宽度；求赫兹要除以 $2\\pi$。",
          ),
        },
        {
          value: fq(f0),
          why: t("That is the resonant frequency, the centre of the peak, not its width.", "这是谐振频率，即峰的中心，而不是宽度。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\Delta f = \\frac{R}{2\\pi L} = \\frac{${c.R}}{2\\pi \\times ${show(fq(L))}} \\approx ${qty(df, "Hz")}$.`,
          `$\\Delta f = \\frac{R}{2\\pi L} = \\frac{${c.R}}{2\\pi \\times ${show(fq(L))}} \\approx ${qty(df, "Hz")}$。`,
        ),
        t(
          `$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} \\approx ${show(fq(f0))}\\ \\mathrm{Hz}$ and $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} \\approx ${show(fq(Math.sqrt(L / (c.C * 1e-6)) / c.R))}$, and $\\frac{f_0}{Q}$ gives the same width. ✓`,
          `$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} \\approx ${show(fq(f0))}\\ \\mathrm{Hz}$，$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} \\approx ${show(fq(Math.sqrt(L / (c.C * 1e-6)) / c.R))}$，$\\frac{f_0}{Q}$ 得到同样的宽度。✓`,
        ),
      ),
    });
  },
};

/** powerInAcCircuits is the topic of the power factor, the average power and the bandwidth of a series RLC circuit. */
export const powerInAcCircuits: TopicDef = {
  id: "power-in-ac-circuits",
  title: t("Power in AC Circuits", "交流电路中的功率"),
  summary: t(
    "Find the power factor and average power of a series RLC circuit, and the bandwidth and Q of its resonance.",
    "求 RLC 串联电路的功率因数和平均功率，以及其谐振的带宽和品质因数。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["phasors-in-series-rlc-circuits"],
  encompasses: [],
  intro: t(
    `An AC current and voltage that are out of step deliver less power than their rms values suggest. The power factor says how much less, and near resonance it shapes the peak that lets a circuit pick one frequency out of many.`,
    `步调不一致的交流电流和电压所输送的功率，比它们的有效值看上去要小。功率因数说明小多少；在谐振附近，它决定了让电路从众多频率中选出一个的那个峰。`,
  ),
  knowledgePoints: [powerFactor, averagePower, bandwidth],
};

// Refraction at spherical surfaces and the lensmaker's equation

/** surfaceFigure draws an object in front of a spherical surface between two media, convex or concave towards the object. */
const surfaceFigure = (n1: number, n2: number, convex: boolean) => {
  const [vx, cy, r] = [170, 95, 110];
  const half = 70;
  const dx = r - Math.sqrt(r * r - half * half);
  const edge = convex ? vx + dx : vx - dx;
  const sweep = convex ? 0 : 1;
  const ox = convex ? 60 : 28;
  const body = [
    `<path d="M15 ${cy} H315" stroke-width="1" stroke-dasharray="5 4"/>`,
    `<path d="M${r2(edge)} ${cy - half} A${r} ${r} 0 0 ${sweep} ${r2(edge)} ${cy + half}" stroke-width="2"/>`,
    `<path d="M${ox} ${cy} V${cy - 38}" stroke-width="2"/>`,
    arrowHead(ox, cy - 40, 0, -1),
    label(ox, cy + 18, "O"),
    `<circle cx="${convex ? vx + r : vx - r}" cy="${cy}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(convex ? vx + r : vx - r, cy + 18, "C"),
    label(95, 40, `n₁ = ${n1}`),
    label(250, 40, `n₂ = ${n2}`),
  ].join("");
  return fig(
    svg(330, 180, body),
    `An object O in a medium of index ${n1} in front of a spherical surface ${convex ? "convex" : "concave"} towards it, with a medium of index ${n2} beyond; C is the centre of curvature.`,
    `折射率为 ${n1} 的介质中的物体 O 位于一个${convex ? "凸" : "凹"}面朝向它的球面前方，球面另一侧介质的折射率为 ${n2}；C 为曲率中心。`,
  );
};

const surfaceCases: readonly { readonly n1: number; readonly n2: number; readonly R: number; readonly s: number }[] = [
  { n1: 1, n2: 1.5, R: 2, s: 10 },
  { n1: 1, n2: 1.5, R: 5, s: 20 },
  { n1: 1, n2: 1.33, R: 4, s: 30 },
  { n1: 1, n2: 1.5, R: 3, s: 4 },
  { n1: 1.33, n2: 1, R: -15, s: 10 },
  { n1: 1, n2: 1.6, R: 2.5, s: 15 },
  { n1: 1.5, n2: 1, R: -6, s: 8 },
  { n1: 1, n2: 1.5, R: 10, s: 40 },
  { n1: 1, n2: 1.33, R: -20, s: 25 },
  { n1: 1.33, n2: 1, R: -10, s: 30 },
  { n1: 1, n2: 1.5, R: 4, s: 24 },
  { n1: 1, n2: 1.4, R: 1.5, s: 6 },
];

const curvedSurface: KnowledgePointDef = {
  id: "image-formed-by-a-refracting-surface",
  title: t("The image formed by a curved refracting surface", "球面折射成像"),
  explanation: t(
    `Light from an object in a medium of index $n_1$ meets a spherical surface of radius $R$ into a medium of index $n_2$. For rays close to the axis, Snell's law with small angles gives
$$\\frac{n_1}{s} + \\frac{n_2}{s'} = \\frac{n_2 - n_1}{R}.$$
The signs:
- $s$ is positive for a real object, in front of the surface.
- $s'$ is positive for a real image, beyond the surface; negative for a virtual image on the object's side.
- $R$ is positive when the centre of curvature is beyond the surface, so that the surface is **convex** towards the object, and negative when it is concave.

A thin lens is two such surfaces close together.

> **Watch out.** The indices multiply the distances: solve for $\\frac{n_2}{s'}$ first, then $s' = \\frac{n_2}{(\\ldots)}$, not $\\frac{1}{(\\ldots)}$.`,
    `物体位于折射率为 $n_1$ 的介质中，光射到半径为 $R$ 的球面，进入折射率为 $n_2$ 的介质。对靠近光轴的光线，用小角度下的折射定律可得
$$\\frac{n_1}{s} + \\frac{n_2}{s'} = \\frac{n_2 - n_1}{R}。$$
符号规定：
- 实物在球面前方，$s$ 为正。
- 实像在球面后方，$s'$ 为正；虚像在物体一侧，$s'$ 为负。
- 曲率中心在球面后方（球面**凸**向物体）时 $R$ 为正，凹向物体时为负。

薄透镜就是靠得很近的两个这样的球面。

> **注意。** 折射率与距离相乘：先求出 $\\frac{n_2}{s'}$，再得 $s' = \\frac{n_2}{(\\ldots)}$，而不是 $\\frac{1}{(\\ldots)}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(surfaceCases);
    const rhs = (c.n2 - c.n1) / c.R - c.n1 / c.s;
    const sp = fq(c.n2 / rhs);
    const shape = c.R > 0 ? t("convex", "凸") : t("concave", "凹");
    return {
      ...quantityProblem({
        prompt: t(
          `An object sits in a medium of index $${c.n1}$, $${c.s}\\ \\mathrm{cm}$ in front of a spherical surface of radius $${Math.abs(c.R)}\\ \\mathrm{cm}$ that is ${shape.en} towards it, beyond which the index is $${c.n2}$. Find the image distance $s'$ from the surface, in centimetres (negative for a virtual image on the object's side).`,
          `物体位于折射率为 $${c.n1}$ 的介质中，在一个半径为 $${Math.abs(c.R)}\\ \\mathrm{cm}$、${shape["zh-CN"]}向物体的球面前方 $${c.s}\\ \\mathrm{cm}$ 处，球面另一侧的折射率为 $${c.n2}$。求像到球面的距离 $s'$（以厘米为单位，物体一侧的虚像取负值）。`,
        ),
        answer: sp,
        unit: "cm",
        mistakes: [
          {
            value: fq(1 / rhs),
            why: t(
              "The image side carries the index $n_2$: $s' = \\frac{n_2}{(n_2 - n_1)/R - n_1/s}$.",
              "像方要乘折射率 $n_2$：$s' = \\frac{n_2}{(n_2 - n_1)/R - n_1/s}$。",
            ),
          },
          {
            value: fq(c.n2 / (-(c.n2 - c.n1) / c.R - c.n1 / c.s)),
            why: t(
              "Check the sign of $R$: it is positive when the surface is convex towards the object.",
              "检查 $R$ 的符号：球面凸向物体时为正。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `With $R = ${c.R}\\ \\mathrm{cm}$: $\\frac{${c.n2}}{s'} = \\frac{${c.n2} - ${c.n1}}{${c.R}} - \\frac{${c.n1}}{${c.s}} = ${show(fq(rhs))}\\ \\mathrm{cm^{-1}}$, so $s' = \\frac{${c.n2}}{${show(fq(rhs))}} \\approx ${qty(sp, "cm")}$.`,
            `取 $R = ${c.R}\\ \\mathrm{cm}$：$\\frac{${c.n2}}{s'} = \\frac{${c.n2} - ${c.n1}}{${c.R}} - \\frac{${c.n1}}{${c.s}} = ${show(fq(rhs))}\\ \\mathrm{cm^{-1}}$，所以 $s' = \\frac{${c.n2}}{${show(fq(rhs))}} \\approx ${qty(sp, "cm")}$。`,
          ),
          t(
            `$\\frac{${c.n1}}{${c.s}} + \\frac{${c.n2}}{${show(sp)}} = ${show(fq((c.n2 - c.n1) / c.R))} = \\frac{n_2 - n_1}{R}$; the image is ${rhs > 0 ? "real, beyond the surface" : "virtual, on the object's side"}. ✓`,
            `$\\frac{${c.n1}}{${c.s}} + \\frac{${c.n2}}{${show(sp)}} = ${show(fq((c.n2 - c.n1) / c.R))} = \\frac{n_2 - n_1}{R}$；像是${rhs > 0 ? "实像，在球面后方" : "虚像，在物体一侧"}。✓`,
          ),
        ),
      }),
      figure: surfaceFigure(c.n1, c.n2, c.R > 0),
    };
  },
};

const lensmakerCases: readonly { readonly n: number; readonly R1: number; readonly R2: number }[] = [
  { n: 1.5, R1: 20, R2: -20 },
  { n: 1.5, R1: 15, R2: Number.POSITIVE_INFINITY },
  { n: 1.6, R1: 12, R2: -24 },
  { n: 1.5, R1: -10, R2: 10 },
  { n: 1.52, R1: 30, R2: 60 },
  { n: 1.5, R1: Number.POSITIVE_INFINITY, R2: -8 },
  { n: 1.65, R1: 25, R2: -40 },
  { n: 1.5, R1: -20, R2: Number.POSITIVE_INFINITY },
  { n: 1.7, R1: 18, R2: -18 },
  { n: 1.5, R1: 40, R2: 20 },
  { n: 1.55, R1: -15, R2: -30 },
  { n: 1.45, R1: 9, R2: -27 },
];

const rText = (R: number) => (Number.isFinite(R) ? `${R}\\ \\mathrm{cm}` : "\\infty");
const inv = (R: number) => (Number.isFinite(R) ? 1 / R : 0);

const lensmaker: KnowledgePointDef = {
  id: "lensmakers-equation",
  title: t("The lensmaker's equation", "透镜制造者公式"),
  explanation: t(
    `Applying the refracting-surface equation to both faces of a thin lens of index $n$ in air gives the **lensmaker's equation**
$$\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right),$$
where $R_1$ is the radius of the face the light meets first and $R_2$ of the second. Each radius is positive when its centre of curvature lies on the side the light goes on to, and a flat face has $R = \\infty$. So a biconvex lens has $R_1 > 0$ and $R_2 < 0$, and both terms add. A positive $f$ means a converging lens, a negative one a diverging lens.

> **Watch out.** Keep the signs of the radii: for a biconvex lens $\\frac{1}{R_1} - \\frac{1}{R_2}$ is a sum of two positive terms, for a meniscus it is a difference.`,
    `对折射率为 $n$、置于空气中的薄透镜的两个面分别应用球面折射公式，得到**透镜制造者公式**
$$\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)，$$
其中 $R_1$ 是光先到达的那个面的半径，$R_2$ 是第二个面的半径。曲率中心在光射出的一侧时半径为正；平面的 $R = \\infty$。所以双凸透镜 $R_1 > 0$、$R_2 < 0$，两项相加。$f$ 为正是会聚透镜，为负是发散透镜。

> **注意。** 要保留半径的符号：双凸透镜的 $\\frac{1}{R_1} - \\frac{1}{R_2}$ 是两个正项之和，弯月形透镜则是两项之差。`,
  ),
  generate(rng) {
    const c = rng.cycle(lensmakerCases);
    const P = (c.n - 1) * (inv(c.R1) - inv(c.R2));
    const f = fq(1 / P);
    return quantityProblem({
      prompt: t(
        `A thin lens of glass with index $${c.n}$ is in air. Taking each radius as positive when its centre of curvature is on the side the light goes on to, its faces have $R_1 = ${rText(c.R1)}$ (the face the light meets first) and $R_2 = ${rText(c.R2)}$. Find its focal length, in centimetres (negative for a diverging lens).`,
        `折射率为 $${c.n}$ 的玻璃薄透镜置于空气中。规定曲率中心在光射出一侧时半径为正，它两个面的半径为 $R_1 = ${rText(c.R1)}$（光先到达的面）和 $R_2 = ${rText(c.R2)}$。求它的焦距（以厘米为单位，发散透镜为负）。`,
      ),
      answer: f,
      unit: "cm",
      mistakes: [
        ...maybe(
          1 / ((c.n - 1) * (inv(c.R1) + inv(c.R2))),
          t("It is $\\frac{1}{R_1} - \\frac{1}{R_2}$, with the signed radii.", "是 $\\frac{1}{R_1} - \\frac{1}{R_2}$，半径带符号。"),
        ),
        {
          value: fq(1 / (c.n * (inv(c.R1) - inv(c.R2)))),
          why: t(
            "The factor is $n - 1$: a lens with the index of the air around it would not bend light at all.",
            "因子是 $n - 1$：折射率与周围空气相同的透镜根本不会使光偏折。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{1}{f} = (${c.n} - 1)\\left(${show(fq(inv(c.R1)))} - (${show(fq(inv(c.R2)))})\\right) = ${show(fq(P))}\\ \\mathrm{cm^{-1}}$, so $f \\approx ${qty(f, "cm")}$.`,
          `$\\frac{1}{f} = (${c.n} - 1)\\left(${show(fq(inv(c.R1)))} - (${show(fq(inv(c.R2)))})\\right) = ${show(fq(P))}\\ \\mathrm{cm^{-1}}$，所以 $f \\approx ${qty(f, "cm")}$。`,
        ),
        P > 0
          ? t(
              `The lens is thicker in the middle than at the edge, so it converges and $f > 0$. ✓`,
              `透镜中间比边缘厚，是会聚透镜，$f > 0$。✓`,
            )
          : t(
              `The lens is thinner in the middle than at the edge, so it diverges and $f < 0$. ✓`,
              `透镜中间比边缘薄，是发散透镜，$f < 0$。✓`,
            ),
      ),
    });
  },
};

const waterCases: readonly { readonly n: number; readonly f: number; readonly m: number }[] = [
  { n: 1.5, f: 20, m: 1.33 },
  { n: 1.6, f: 15, m: 1.33 },
  { n: 1.52, f: 25, m: 1.33 },
  { n: 1.5, f: -30, m: 1.33 },
  { n: 1.7, f: 12, m: 1.33 },
  { n: 1.65, f: 40, m: 1.33 },
  { n: 1.5, f: 8, m: 1.47 },
  { n: 1.6, f: -20, m: 1.33 },
  { n: 1.55, f: 18, m: 1.36 },
  { n: 1.8, f: 10, m: 1.33 },
  { n: 1.5, f: 50, m: 1.25 },
  { n: 1.62, f: 30, m: 1.47 },
];

const lensInLiquid: KnowledgePointDef = {
  id: "a-lens-in-a-liquid",
  title: t("A lens in a liquid", "液体中的透镜"),
  explanation: t(
    `In a medium of index $n_m$ the lensmaker's equation becomes
$$\\frac{1}{f'} = \\left(\\frac{n}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right).$$
The shape factor is the same as in air, so dividing the two equations gives
$$f' = f\\,\\frac{n - 1}{\\frac{n}{n_m} - 1}.$$
In water a glass lens bends light much less, and its focal length grows several times; that is why we see blurred under water, where the cornea loses most of its power.

> **Watch out.** The factor is $\\frac{n}{n_m} - 1$, not $n - n_m$: the bending depends on the ratio of the indices.`,
    `在折射率为 $n_m$ 的介质中，透镜制造者公式变为
$$\\frac{1}{f'} = \\left(\\frac{n}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)。$$
形状因子与在空气中相同，两式相除得
$$f' = f\\,\\frac{n - 1}{\\frac{n}{n_m} - 1}。$$
在水中，玻璃透镜对光的偏折大大减弱，焦距变为原来的几倍；这也是我们在水下看东西模糊的原因：角膜失去了大部分光焦度。

> **注意。** 因子是 $\\frac{n}{n_m} - 1$，不是 $n - n_m$：偏折取决于两个折射率之比。`,
  ),
  generate(rng) {
    const c = rng.cycle(waterCases);
    const ratio = (c.n - 1) / (c.n / c.m - 1);
    const f2 = fq(c.f * ratio);
    return quantityProblem({
      prompt: t(
        `A thin glass lens of index $${c.n}$ has a focal length of $${c.f}\\ \\mathrm{cm}$ in air. What is its focal length when it is immersed in a liquid of index $${c.m}$?`,
        `折射率为 $${c.n}$ 的玻璃薄透镜在空气中的焦距为 $${c.f}\\ \\mathrm{cm}$。把它浸入折射率为 $${c.m}$ 的液体中，焦距是多少？`,
      ),
      answer: f2,
      unit: "cm",
      mistakes: [
        {
          value: c.f,
          why: t(
            "The focal length depends on the medium: the lens bends light less in a liquid.",
            "焦距与周围介质有关：透镜在液体中对光的偏折较弱。",
          ),
        },
        {
          value: fq((c.f * (c.n - 1)) / (c.n - c.m)),
          why: t("The bending depends on $\\frac{n}{n_m} - 1$, not $n - n_m$.", "偏折取决于 $\\frac{n}{n_m} - 1$，不是 $n - n_m$。"),
        },
      ],
      solution: withCheck(
        t(
          `$f' = f\\,\\frac{n - 1}{n/n_m - 1} = ${c.f} \\times \\frac{${show(fq(c.n - 1))}}{${show(fq(c.n / c.m - 1))}} \\approx ${qty(f2, "cm")}$.`,
          `$f' = f\\,\\frac{n - 1}{n/n_m - 1} = ${c.f} \\times \\frac{${show(fq(c.n - 1))}}{${show(fq(c.n / c.m - 1))}} \\approx ${qty(f2, "cm")}$。`,
        ),
        t(
          `The focal length keeps its sign and grows about $${show(fq(ratio))}$ times, since $n_m$ is closer to $n$ than air is. ✓`,
          `焦距符号不变，变为约 $${show(fq(ratio))}$ 倍，因为 $n_m$ 比空气的折射率更接近 $n$。✓`,
        ),
      ),
    });
  },
};

/** refractionAtSphericalSurfaces is the topic of images by a curved refracting surface and the lensmaker's equation. */
export const refractionAtSphericalSurfaces: TopicDef = {
  id: "refraction-at-spherical-surfaces",
  title: t("Refraction at Spherical Surfaces", "球面折射"),
  summary: t(
    "Locate the image formed by one curved refracting surface, find a lens's focal length from its radii, and how it changes in a liquid.",
    "求单个球面折射所成的像，由半径求透镜焦距，以及透镜在液体中焦距的变化。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-lens-equation", "snells-law"],
  encompasses: [],
  intro: t(
    `A lens is two curved surfaces of glass. Working out what one surface does, and then the other, explains where the focal length of a lens comes from, and why a lens grown for air loses most of its power under water.`,
    `透镜就是两个弯曲的玻璃表面。先弄清一个面的作用，再看另一个面，就能明白透镜焦距从何而来，以及为什么为空气设计的透镜到了水下会失去大部分光焦度。`,
  ),
  knowledgePoints: [curvedSurface, lensmaker, lensInLiquid],
};

// Combinations of thin lenses

const contactCases: readonly { readonly f1: number; readonly f2: number }[] = [
  { f1: 10, f2: 20 },
  { f1: 15, f2: -30 },
  { f1: 20, f2: -10 },
  { f1: 25, f2: 25 },
  { f1: 12, f2: -18 },
  { f1: 8, f2: 24 },
  { f1: 40, f2: -60 },
  { f1: -15, f2: -30 },
  { f1: 30, f2: 60 },
  { f1: 50, f2: -25 },
  { f1: 6, f2: 9 },
  { f1: 18, f2: -9 },
];

const inContact: KnowledgePointDef = {
  id: "thin-lenses-in-contact",
  title: t("Thin lenses in contact", "紧贴的薄透镜"),
  explanation: t(
    `Two thin lenses pressed together act as one lens. The image of the first is the object of the second, at the same place, and adding the two lens equations gives
$$\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}, \\qquad P = P_1 + P_2,$$
where the **power** $P = \\frac{1}{f}$ is measured in dioptres when $f$ is in metres. Powers add; focal lengths do not. An achromatic doublet pairs a converging and a diverging lens this way.

> **Watch out.** Add the reciprocals, keeping the sign of a diverging lens's negative focal length: $f_1 + f_2$ is not the focal length of the pair.`,
    `两个紧贴的薄透镜相当于一个透镜。第一个透镜的像就是第二个透镜的物，位置相同，把两个透镜公式相加得
$$\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}，\\qquad P = P_1 + P_2，$$
其中**光焦度** $P = \\frac{1}{f}$，$f$ 以米为单位时光焦度的单位是屈光度。光焦度相加，焦距不相加。消色差双合透镜就是这样把一个会聚透镜和一个发散透镜组合起来的。

> **注意。** 要把倒数相加，并保留发散透镜焦距的负号：$f_1 + f_2$ 不是组合的焦距。`,
  ),
  generate(rng) {
    const c = rng.cycle(contactCases);
    const P = 1 / c.f1 + 1 / c.f2;
    const f = fq(1 / P);
    return quantityProblem({
      prompt: t(
        `A thin lens of focal length $${c.f1}\\ \\mathrm{cm}$ is placed in contact with a thin lens of focal length $${c.f2}\\ \\mathrm{cm}$ (a negative focal length means a diverging lens). Find the focal length of the pair.`,
        `焦距为 $${c.f1}\\ \\mathrm{cm}$ 的薄透镜与焦距为 $${c.f2}\\ \\mathrm{cm}$ 的薄透镜紧贴在一起（焦距为负表示发散透镜）。求这一组合的焦距。`,
      ),
      answer: f,
      unit: "cm",
      mistakes: [
        {
          value: c.f1 + c.f2,
          why: t(
            "Powers add, not focal lengths: $\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$.",
            "光焦度相加，焦距不相加：$\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$。",
          ),
        },
        ...maybe(
          1 / (1 / c.f1 - 1 / c.f2),
          t("Keep each focal length's own sign and add the reciprocals.", "保留每个焦距本身的符号，把倒数相加。"),
        ),
      ],
      solution: withCheck(
        t(
          `$\\frac{1}{f} = \\frac{1}{${c.f1}} + \\frac{1}{${c.f2}} = ${show(fq(P))}\\ \\mathrm{cm^{-1}}$, so $f \\approx ${qty(f, "cm")}$.`,
          `$\\frac{1}{f} = \\frac{1}{${c.f1}} + \\frac{1}{${c.f2}} = ${show(fq(P))}\\ \\mathrm{cm^{-1}}$，所以 $f \\approx ${qty(f, "cm")}$。`,
        ),
        t(
          `In dioptres, $${show(fq(100 / c.f1))} + (${show(fq(100 / c.f2))}) = ${show(fq(100 * P))}\\ \\mathrm{D}$, and $\\frac{100}{${show(fq(100 * P))}}\\ \\mathrm{cm}$ is the same focal length. ✓`,
          `用屈光度表示：$${show(fq(100 / c.f1))} + (${show(fq(100 / c.f2))}) = ${show(fq(100 * P))}\\ \\mathrm{D}$，$\\frac{100}{${show(fq(100 * P))}}\\ \\mathrm{cm}$ 是同样的焦距。✓`,
        ),
      ),
    });
  },
};

const pairCases: readonly { readonly f1: number; readonly f2: number; readonly d: number; readonly s1: number }[] = [
  { f1: 10, f2: 15, d: 50, s1: 15 },
  { f1: 20, f2: 10, d: 45, s1: 60 },
  { f1: 10, f2: -20, d: 25, s1: 20 },
  { f1: 15, f2: 15, d: 20, s1: 45 },
  { f1: 8, f2: 12, d: 40, s1: 12 },
  { f1: -10, f2: 20, d: 10, s1: 10 },
  { f1: 25, f2: 5, d: 30, s1: 50 },
  { f1: 12, f2: -8, d: 20, s1: 36 },
  { f1: 20, f2: 20, d: 70, s1: 30 },
  { f1: 6, f2: 10, d: 26, s1: 9 },
  { f1: 30, f2: -15, d: 10, s1: 60 },
  { f1: 10, f2: 30, d: 15, s1: 5 },
];

const image = (f: number, s: number) => 1 / (1 / f - 1 / s);

const trace = (c: (typeof pairCases)[number]) => {
  const v1 = image(c.f1, c.s1);
  const s2 = c.d - v1;
  const v2 = image(c.f2, s2);
  return { v1, s2, v2, m1: -v1 / c.s1, m2: -v2 / s2 };
};

/** twoLensFigure draws an object, two thin lenses on an axis and the distances between them. */
const twoLensFigure = (c: (typeof pairCases)[number]) => {
  const span = c.s1 + c.d;
  const k = 250 / span;
  const [x0, cy] = [30, 102];
  const [x1, x2] = [x0 + c.s1 * k, x0 + span * k];
  const close = x2 - x1 < 90;
  const lens = (x: number, f: number, name: string, high: boolean) => {
    const conv = f > 0;
    return [
      `<path d="M${r2(x)} ${cy - 55} V${cy + 55}" stroke-width="2"/>`,
      conv ? arrowHead(x, cy - 57, 0, -1) + arrowHead(x, cy + 57, 0, 1) : arrowHead(x, cy - 47, 0, 1) + arrowHead(x, cy + 47, 0, -1),
      label(x, high ? cy - 86 : cy - 66, `${name} = ${String(f).replace("-", "−")} cm`),
    ].join("");
  };
  const body = [
    `<path d="M10 ${cy} H${r2(x2 + 30)}" stroke-width="1" stroke-dasharray="5 4"/>`,
    `<path d="M${x0} ${cy} V${cy - 30}" stroke-width="2"/>`,
    arrowHead(x0, cy - 32, 0, -1),
    lens(x1, c.f1, "f₁", false),
    lens(x2, c.f2, "f₂", close),
    `<path d="M${x0} ${cy + 72} H${r2(x1)} M${r2(x1)} ${cy + 72} H${r2(x2)}" stroke-width="1"/>`,
    `<path d="M${x0} ${cy + 66} V${cy + 78} M${r2(x1)} ${cy + 66} V${cy + 78} M${r2(x2)} ${cy + 66} V${cy + 78}" stroke-width="1"/>`,
    label((x0 + x1) / 2, cy + 90, `${c.s1} cm`),
    label((x1 + x2) / 2, cy + 90, `${c.d} cm`),
  ].join("");
  return fig(
    svg(r2(x2 + 45), 207, body),
    `An object ${c.s1} cm in front of a lens of focal length ${c.f1} cm, with a second lens of focal length ${c.f2} cm ${c.d} cm beyond it.`,
    `物体位于焦距 ${c.f1} cm 的透镜前 ${c.s1} cm，其后 ${c.d} cm 处是焦距 ${c.f2} cm 的第二个透镜。`,
  );
};

const pairData = (c: (typeof pairCases)[number]) =>
  t(
    `An object stands $${c.s1}\\ \\mathrm{cm}$ in front of a thin lens of focal length $${c.f1}\\ \\mathrm{cm}$. A second thin lens, of focal length $${c.f2}\\ \\mathrm{cm}$, is $${c.d}\\ \\mathrm{cm}$ beyond the first (negative focal lengths are diverging lenses).`,
    `物体位于焦距为 $${c.f1}\\ \\mathrm{cm}$ 的薄透镜前方 $${c.s1}\\ \\mathrm{cm}$ 处。第一个透镜后方 $${c.d}\\ \\mathrm{cm}$ 处有焦距为 $${c.f2}\\ \\mathrm{cm}$ 的第二个薄透镜（焦距为负的是发散透镜）。`,
  );

const firstStep = (c: (typeof pairCases)[number], r: ReturnType<typeof trace>) =>
  t(
    `First lens: $\\frac{1}{s_1'} = \\frac{1}{${c.f1}} - \\frac{1}{${c.s1}}$, so $s_1' = ${show(fq(r.v1))}\\ \\mathrm{cm}$. This image is the object of the second lens: $s_2 = d - s_1' = ${c.d} - (${show(fq(r.v1))}) = ${show(fq(r.s2))}\\ \\mathrm{cm}$${r.s2 < 0 ? ", a virtual object beyond the second lens" : ""}.`,
    `第一个透镜：$\\frac{1}{s_1'} = \\frac{1}{${c.f1}} - \\frac{1}{${c.s1}}$，所以 $s_1' = ${show(fq(r.v1))}\\ \\mathrm{cm}$。这个像是第二个透镜的物：$s_2 = d - s_1' = ${c.d} - (${show(fq(r.v1))}) = ${show(fq(r.s2))}\\ \\mathrm{cm}$${r.s2 < 0 ? "，是位于第二个透镜后方的虚物" : ""}。`,
  );

const finalImage: KnowledgePointDef = {
  id: "final-image-of-two-lenses",
  title: t("The final image of two separated lenses", "两个分开的透镜所成的最终像"),
  explanation: t(
    `For two lenses a distance $d$ apart, take them one at a time:
1. Find the image of the first lens, $s_1'$, from $\\frac{1}{s_1} + \\frac{1}{s_1'} = \\frac{1}{f_1}$.
2. That image is the object of the second lens, at $s_2 = d - s_1'$.
3. Find the final image from $\\frac{1}{s_2} + \\frac{1}{s_2'} = \\frac{1}{f_2}$.

If the first image falls beyond the second lens, $s_2$ is negative: light is already converging towards it when it reaches the second lens, a **virtual object**. This step-by-step method is how every microscope and telescope is worked out.

> **Watch out.** The object distance for the second lens is measured from the second lens, $d - s_1'$, not $s_1'$.`,
    `对相距 $d$ 的两个透镜，逐个处理：
1. 由 $\\frac{1}{s_1} + \\frac{1}{s_1'} = \\frac{1}{f_1}$ 求第一个透镜的像 $s_1'$。
2. 这个像是第二个透镜的物，物距 $s_2 = d - s_1'$。
3. 由 $\\frac{1}{s_2} + \\frac{1}{s_2'} = \\frac{1}{f_2}$ 求最终的像。

如果第一个像落在第二个透镜之后，$s_2$ 为负：光到达第二个透镜时已经在向它会聚，这是**虚物**。所有显微镜和望远镜都是这样逐步计算的。

> **注意。** 第二个透镜的物距要从第二个透镜量起，是 $d - s_1'$，不是 $s_1'$。`,
  ),
  generate(rng) {
    const c = rng.cycle(pairCases);
    const r = trace(c);
    const v2 = fq(r.v2);
    const data = pairData(c);
    return {
      ...quantityProblem({
        prompt: t(
          `${data.en} Where is the final image? Give its distance from the second lens in centimetres, positive beyond it and negative in front of it.`,
          `${data["zh-CN"]}最终的像在哪里？求它到第二个透镜的距离（以厘米为单位，在第二个透镜后方为正，前方为负）。`,
        ),
        answer: v2,
        unit: "cm",
        mistakes: [
          ...maybe(
            image(c.f2, r.v1),
            t(
              "Measure the second object distance from the second lens: $s_2 = d - s_1'$.",
              "第二个物距要从第二个透镜量起：$s_2 = d - s_1'$。",
            ),
          ),
          ...maybe(
            image(c.f2, r.v1 - c.d),
            t(
              "The second object distance is $d - s_1'$, positive when the first image is in front of the second lens.",
              "第二个物距是 $d - s_1'$，第一个像在第二个透镜前方时为正。",
            ),
          ),
        ],
        solution: withCheck(
          t(
            `${firstStep(c, r).en}\n\nSecond lens: $\\frac{1}{s_2'} = \\frac{1}{${c.f2}} - \\frac{1}{${show(fq(r.s2))}}$, so $s_2' \\approx ${qty(v2, "cm")}$.`,
            `${firstStep(c, r)["zh-CN"]}\n\n第二个透镜：$\\frac{1}{s_2'} = \\frac{1}{${c.f2}} - \\frac{1}{${show(fq(r.s2))}}$，所以 $s_2' \\approx ${qty(v2, "cm")}$。`,
          ),
          t(
            `$\\frac{1}{${show(fq(r.s2))}} + \\frac{1}{${show(v2)}} = ${show(fq(1 / c.f2))} = \\frac{1}{f_2}$. ✓`,
            `$\\frac{1}{${show(fq(r.s2))}} + \\frac{1}{${show(v2)}} = ${show(fq(1 / c.f2))} = \\frac{1}{f_2}$。✓`,
          ),
        ),
      }),
      figure: twoLensFigure(c),
    };
  },
};

const pairMagnification: KnowledgePointDef = {
  id: "overall-magnification-of-two-lenses",
  title: t("The overall magnification of two lenses", "两个透镜的总放大率"),
  explanation: t(
    `Each lens magnifies the image the previous one made, so the magnifications **multiply**:
$$m = m_1 m_2, \\qquad m_1 = -\\frac{s_1'}{s_1}, \\quad m_2 = -\\frac{s_2'}{s_2}.$$
A negative $m$ means the final image is inverted relative to the object; $|m| > 1$ means it is larger. Two inversions make an upright image.

> **Watch out.** Multiply the magnifications, do not add them, and keep their signs: each sign records an inversion.`,
    `每个透镜都把前一个透镜所成的像放大，所以放大率**相乘**：
$$m = m_1 m_2，\\qquad m_1 = -\\frac{s_1'}{s_1}，\\quad m_2 = -\\frac{s_2'}{s_2}。$$
$m$ 为负表示最终的像相对物体是倒立的；$|m| > 1$ 表示像比物大。两次倒立得到正立的像。

> **注意。** 放大率要相乘而不是相加，并保留符号：每个符号记录了一次倒立。`,
  ),
  generate(rng) {
    const c = rng.cycle(pairCases);
    const r = trace(c);
    const m = fq(r.m1 * r.m2);
    const data = pairData(c);
    return {
      ...quantityProblem({
        prompt: t(
          `${data.en} Find the overall magnification of the final image (negative if it is inverted).`,
          `${data["zh-CN"]}求最终的像的总放大率（倒立时为负）。`,
        ),
        answer: m,
        unit: "",
        mistakes: [
          ...maybe(
            r.m1 + r.m2,
            t(
              "Each lens magnifies what the last one made: multiply the magnifications.",
              "每个透镜都放大前一个透镜所成的像：放大率要相乘。",
            ),
          ),
          {
            value: fq(r.m2),
            why: t(
              "That is the second lens alone; multiply by the first lens's $m_1$ too.",
              "这只是第二个透镜的放大率；还要乘以第一个透镜的 $m_1$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `${firstStep(c, r).en} Then $s_2' = ${show(fq(r.v2))}\\ \\mathrm{cm}$.\n\n$m_1 = -\\frac{${show(fq(r.v1))}}{${c.s1}} = ${show(fq(r.m1))}$ and $m_2 = -\\frac{${show(fq(r.v2))}}{${show(fq(r.s2))}} = ${show(fq(r.m2))}$, so $m = m_1 m_2 \\approx ${show(m)}$.`,
            `${firstStep(c, r)["zh-CN"]}于是 $s_2' = ${show(fq(r.v2))}\\ \\mathrm{cm}$。\n\n$m_1 = -\\frac{${show(fq(r.v1))}}{${c.s1}} = ${show(fq(r.m1))}$，$m_2 = -\\frac{${show(fq(r.v2))}}{${show(fq(r.s2))}} = ${show(fq(r.m2))}$，所以 $m = m_1 m_2 \\approx ${show(m)}$。`,
          ),
          r.m1 * r.m2 < 0
            ? t(
                `One of the two magnifications is negative: one inversion, so the final image is inverted. ✓`,
                `两个放大率中有一个为负：倒立一次，所以最终的像是倒立的。✓`,
              )
            : t(
                `The two magnifications have the same sign: an even number of inversions, so the final image is upright. ✓`,
                `两个放大率符号相同：倒立偶数次，所以最终的像是正立的。✓`,
              ),
        ),
      }),
      figure: twoLensFigure(c),
    };
  },
};

/** combinationsOfThinLenses is the topic of lenses in contact and of the image and magnification of two separated lenses. */
export const combinationsOfThinLenses: TopicDef = {
  id: "combinations-of-thin-lenses",
  title: t("Combinations of Thin Lenses", "薄透镜组合"),
  summary: t(
    "Find the focal length of lenses in contact, and the final image and overall magnification of two separated lenses.",
    "求紧贴透镜的焦距，以及两个分开的透镜所成最终像的位置和总放大率。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-lens-equation"],
  encompasses: [],
  intro: t(
    `Cameras, microscopes and telescopes all use more than one lens. Taking the lenses one at a time, with each image becoming the next object, finds where the final image is and how large.`,
    `照相机、显微镜和望远镜都使用不止一个透镜。逐个处理各透镜，让每个像成为下一个透镜的物，就能求出最终的像在哪里、有多大。`,
  ),
  knowledgePoints: [inContact, finalImage, pairMagnification],
};

// Magnifiers and microscopes

const magCases: readonly { readonly f: number; readonly near: boolean }[] = [
  { f: 5, near: false },
  { f: 5, near: true },
  { f: 10, near: false },
  { f: 4, near: true },
  { f: 2.5, near: false },
  { f: 8, near: true },
  { f: 3, near: false },
  { f: 6, near: true },
  { f: 12.5, near: false },
  { f: 2, near: true },
  { f: 20, near: true },
  { f: 7.5, near: false },
];

const magnifier: KnowledgePointDef = {
  id: "angular-magnification-of-a-magnifier",
  title: t("The angular magnification of a magnifying glass", "放大镜的角放大率"),
  explanation: t(
    `How big a small thing looks depends on the angle it covers at the eye. Without help, the best we can do is hold it at the near point, $25\\ \\mathrm{cm}$ away. A converging lens of focal length $f$ held close to the eye lets the object come nearer, and its **angular magnification** compares the two angles:
- with the image at infinity, the object at the focal point and the eye relaxed: $M = \\frac{25\\ \\mathrm{cm}}{f}$;
- with the image at the near point, the largest it can be: $M = 1 + \\frac{25\\ \\mathrm{cm}}{f}$.

> **Watch out.** These formulas take $25\\ \\mathrm{cm}$, the near point, as the reference; and the extra $1$ belongs only to the image at the near point.`,
    `小物体看起来多大取决于它对眼睛所张的角。不借助仪器，最好的办法是把它放在近点，即距眼睛 $25\\ \\mathrm{cm}$ 处。把焦距为 $f$ 的会聚透镜贴近眼睛，物体就可以靠得更近，**角放大率**比较的就是这两个角：
- 像在无穷远，物体在焦点上，眼睛放松：$M = \\frac{25\\ \\mathrm{cm}}{f}$；
- 像在近点，这时放大率最大：$M = 1 + \\frac{25\\ \\mathrm{cm}}{f}$。

> **注意。** 这些公式以近点 $25\\ \\mathrm{cm}$ 为基准；多出来的 $1$ 只属于像在近点的情形。`,
  ),
  generate(rng) {
    const c = rng.cycle(magCases);
    const base = 25 / c.f;
    const M = fq(c.near ? 1 + base : base);
    return quantityProblem({
      prompt: c.near
        ? t(
            `A magnifying glass has a focal length of $${c.f}\\ \\mathrm{cm}$. Find its angular magnification when the image is formed at the near point, $25\\ \\mathrm{cm}$ from the eye.`,
            `放大镜的焦距为 $${c.f}\\ \\mathrm{cm}$。像成在距眼睛 $25\\ \\mathrm{cm}$ 的近点时，求它的角放大率。`,
          )
        : t(
            `A magnifying glass has a focal length of $${c.f}\\ \\mathrm{cm}$. Find its angular magnification when it is used with the eye relaxed, the image at infinity. Take the near point as $25\\ \\mathrm{cm}$.`,
            `放大镜的焦距为 $${c.f}\\ \\mathrm{cm}$。眼睛放松、像在无穷远时，求它的角放大率。近点取 $25\\ \\mathrm{cm}$。`,
          ),
      answer: M,
      unit: "",
      mistakes: [
        {
          value: fq(c.near ? base : 1 + base),
          why: c.near
            ? t("With the image at the near point the magnification is $1 + \\frac{25}{f}$.", "像在近点时放大率为 $1 + \\frac{25}{f}$。")
            : t(
                "With the image at infinity it is $\\frac{25}{f}$; the extra $1$ is for an image at the near point.",
                "像在无穷远时为 $\\frac{25}{f}$；多出的 $1$ 属于像在近点的情形。",
              ),
        },
        {
          value: fq(c.f / 25),
          why: t(
            "A shorter focal length magnifies more: it is $25\\ \\mathrm{cm}$ over $f$.",
            "焦距越短放大率越大：是 $25\\ \\mathrm{cm}$ 除以 $f$。",
          ),
        },
      ],
      solution: withCheck(
        c.near
          ? t(
              `$M = 1 + \\frac{25}{f} = 1 + \\frac{25}{${c.f}} = ${show(M)}$.`,
              `$M = 1 + \\frac{25}{f} = 1 + \\frac{25}{${c.f}} = ${show(M)}$。`,
            )
          : t(`$M = \\frac{25}{f} = \\frac{25}{${c.f}} = ${show(M)}$.`, `$M = \\frac{25}{f} = \\frac{25}{${c.f}} = ${show(M)}$。`),
        t(
          `The two settings give $${show(fq(base))}$ and $${show(fq(1 + base))}$; they differ by $1$, and the near point gives the larger. ✓`,
          `两种用法分别得 $${show(fq(base))}$ 和 $${show(fq(1 + base))}$，相差 $1$，像在近点时较大。✓`,
        ),
      ),
    });
  },
};

const scopeCases: readonly { readonly fo: number; readonly fe: number; readonly L: number }[] = [
  { fo: 4, fe: 2.5, L: 16 },
  { fo: 5, fe: 2, L: 15 },
  { fo: 2, fe: 2.5, L: 18 },
  { fo: 8, fe: 5, L: 16 },
  { fo: 10, fe: 2.5, L: 20 },
  { fo: 3, fe: 1.25, L: 15 },
  { fo: 16, fe: 4, L: 16 },
  { fo: 6, fe: 2, L: 12 },
  { fo: 1.8, fe: 2.5, L: 16 },
  { fo: 12, fe: 5, L: 18 },
  { fo: 4, fe: 3, L: 17 },
  { fo: 2.5, fe: 1.6, L: 18 },
];

const microscope: KnowledgePointDef = {
  id: "magnification-of-a-compound-microscope",
  title: t("The magnification of a compound microscope", "复式显微镜的放大率"),
  explanation: t(
    `A compound microscope has two converging lenses:
- The **objective**, of short focal length $f_o$, makes a real, enlarged, inverted image inside the tube. With the tube length $L$ the distance from its focal point to that image, its magnification is about $m_o = -\\frac{L}{f_o}$.
- The **eyepiece**, of focal length $f_e$, is a magnifier for that image, with $M_e = \\frac{25\\ \\mathrm{cm}}{f_e}$ when the final image is at infinity.

So the overall angular magnification is
$$M = m_o M_e = -\\frac{L}{f_o}\\cdot\\frac{25\\ \\mathrm{cm}}{f_e}.$$

> **Watch out.** Multiply the two magnifications, and keep the units consistent: objective focal lengths are often given in millimetres.`,
    `复式显微镜有两个会聚透镜：
- **物镜**焦距 $f_o$ 很短，在镜筒内成放大、倒立的实像。设镜筒长 $L$ 为物镜焦点到该像的距离，物镜的放大率约为 $m_o = -\\frac{L}{f_o}$。
- **目镜**焦距为 $f_e$，相当于观察这个像的放大镜；最终的像在无穷远时 $M_e = \\frac{25\\ \\mathrm{cm}}{f_e}$。

所以总的角放大率为
$$M = m_o M_e = -\\frac{L}{f_o}\\cdot\\frac{25\\ \\mathrm{cm}}{f_e}。$$

> **注意。** 两个放大率要相乘，并统一单位：物镜焦距常以毫米给出。`,
  ),
  generate(rng) {
    const c = rng.cycle(scopeCases);
    const mo = (c.L * 10) / c.fo;
    const me = 25 / c.fe;
    const M = fq(mo * me);
    return quantityProblem({
      prompt: t(
        `A compound microscope has an objective of focal length $${c.fo}\\ \\mathrm{mm}$ and an eyepiece of focal length $${c.fe}\\ \\mathrm{cm}$, with a tube length of $${c.L}\\ \\mathrm{cm}$. Find the size of its overall angular magnification, with the final image at infinity and the near point $25\\ \\mathrm{cm}$.`,
        `复式显微镜物镜焦距为 $${c.fo}\\ \\mathrm{mm}$，目镜焦距为 $${c.fe}\\ \\mathrm{cm}$，镜筒长 $${c.L}\\ \\mathrm{cm}$。最终的像在无穷远、近点取 $25\\ \\mathrm{cm}$，求它总的角放大率的大小。`,
      ),
      answer: M,
      unit: "",
      mistakes: [
        {
          value: fq(mo + me),
          why: t("The eyepiece magnifies the objective's image: multiply, do not add.", "目镜放大的是物镜所成的像：要相乘，不是相加。"),
        },
        {
          value: fq((c.L / c.fo) * me),
          why: t("Put $L$ and $f_o$ in the same units before dividing.", "相除之前要把 $L$ 和 $f_o$ 化为相同单位。"),
        },
        {
          value: fq(mo),
          why: t(
            "That is the objective alone; the eyepiece magnifies again by $\\frac{25}{f_e}$.",
            "这只是物镜的放大率；目镜还要再放大 $\\frac{25}{f_e}$ 倍。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$|m_o| = \\frac{L}{f_o} = \\frac{${c.L * 10}\\ \\mathrm{mm}}{${c.fo}\\ \\mathrm{mm}} = ${show(fq(mo))}$ and $M_e = \\frac{25}{${c.fe}} = ${show(fq(me))}$.\n\n$|M| = ${show(fq(mo))} \\times ${show(fq(me))} \\approx ${show(M)}$.`,
          `$|m_o| = \\frac{L}{f_o} = \\frac{${c.L * 10}\\ \\mathrm{mm}}{${c.fo}\\ \\mathrm{mm}} = ${show(fq(mo))}$，$M_e = \\frac{25}{${c.fe}} = ${show(fq(me))}$。\n\n$|M| = ${show(fq(mo))} \\times ${show(fq(me))} \\approx ${show(M)}$。`,
        ),
        t(
          `In one go, $\\frac{L \\times 25\\ \\mathrm{cm}}{f_of_e} = \\frac{${c.L} \\times 25}{${show(fq(c.fo / 10))} \\times ${c.fe}}$ with everything in centimetres, the same. ✓`,
          `一步算：各量都用厘米，$\\frac{L \\times 25\\ \\mathrm{cm}}{f_of_e} = \\frac{${c.L} \\times 25}{${show(fq(c.fo / 10))} \\times ${c.fe}}$，结果相同。✓`,
        ),
      ),
    });
  },
};

const specimenCases: readonly { readonly fo: number; readonly L: number }[] = [
  { fo: 4, L: 160 },
  { fo: 16, L: 160 },
  { fo: 10, L: 150 },
  { fo: 8, L: 200 },
  { fo: 20, L: 160 },
  { fo: 5, L: 180 },
  { fo: 12, L: 180 },
  { fo: 25, L: 200 },
  { fo: 6, L: 120 },
  { fo: 32, L: 160 },
  { fo: 15, L: 150 },
  { fo: 40, L: 200 },
];

const specimen: KnowledgePointDef = {
  id: "placing-the-specimen-under-a-microscope",
  title: t("Where to place the specimen", "标本应放在哪里"),
  explanation: t(
    `The objective must form its image at the far end of the tube, a distance $f_o + L$ behind it. The lens equation then fixes where the specimen goes:
$$\\frac{1}{s} = \\frac{1}{f_o} - \\frac{1}{f_o + L}, \\qquad s = \\frac{f_o(f_o + L)}{L} = f_o + \\frac{f_o^2}{L}.$$
The specimen sits **just outside** the focal point, by $\\frac{f_o^2}{L}$. That is why focusing a microscope needs such fine movements, a fraction of a millimetre.

> **Watch out.** The image distance is $f_o + L$, counted from the lens, not $L$; and the specimen is outside the focal point, not on it.`,
    `物镜必须在镜筒远端成像，即在它后方 $f_o + L$ 处。由透镜公式可定出标本的位置：
$$\\frac{1}{s} = \\frac{1}{f_o} - \\frac{1}{f_o + L}，\\qquad s = \\frac{f_o(f_o + L)}{L} = f_o + \\frac{f_o^2}{L}。$$
标本位于焦点**稍外侧**，超出 $\\frac{f_o^2}{L}$。所以调焦时显微镜只需移动很小的距离，不到一毫米。

> **注意。** 像距是从透镜量起的 $f_o + L$，不是 $L$；标本在焦点外侧，而不是在焦点上。`,
  ),
  generate(rng) {
    const c = rng.cycle(specimenCases);
    const s = fq(c.fo + (c.fo * c.fo) / c.L);
    return quantityProblem({
      prompt: t(
        `A microscope objective has a focal length of $${c.fo}\\ \\mathrm{mm}$ and forms its image $${c.L}\\ \\mathrm{mm}$ beyond its focal point, at the end of the tube. How far from the objective must the specimen be placed, in millimetres?`,
        `显微镜物镜焦距为 $${c.fo}\\ \\mathrm{mm}$，在其焦点后方 $${c.L}\\ \\mathrm{mm}$ 处（镜筒末端）成像。标本应放在距物镜多远处（以毫米为单位）？`,
      ),
      answer: s,
      unit: "mm",
      mistakes: [
        {
          value: fq((c.fo * c.L) / (c.L - c.fo)),
          why: t(
            "The image is $f_o + L$ from the lens: $L$ is counted from the focal point.",
            "像到透镜的距离是 $f_o + L$：$L$ 是从焦点量起的。",
          ),
        },
        {
          value: fq((c.fo * (c.fo + c.L)) / (2 * c.fo + c.L)),
          why: t(
            "Subtract: $\\frac{1}{s} = \\frac{1}{f_o} - \\frac{1}{s'}$, so the object is outside the focal point.",
            "要相减：$\\frac{1}{s} = \\frac{1}{f_o} - \\frac{1}{s'}$，所以物体在焦点外侧。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The image is $s' = f_o + L = ${c.fo + c.L}\\ \\mathrm{mm}$ from the lens. $\\frac{1}{s} = \\frac{1}{${c.fo}} - \\frac{1}{${c.fo + c.L}}$, so $s = \\frac{${c.fo} \\times ${c.fo + c.L}}{${c.L}} \\approx ${qty(s, "mm")}$.`,
          `像距 $s' = f_o + L = ${c.fo + c.L}\\ \\mathrm{mm}$。$\\frac{1}{s} = \\frac{1}{${c.fo}} - \\frac{1}{${c.fo + c.L}}$，所以 $s = \\frac{${c.fo} \\times ${c.fo + c.L}}{${c.L}} \\approx ${qty(s, "mm")}$。`,
        ),
        t(
          `The specimen is $\\frac{f_o^2}{L} = ${show(fq((c.fo * c.fo) / c.L))}\\ \\mathrm{mm}$ beyond the focal point, and the magnification $\\frac{s'}{s} = ${show(fq(c.L / c.fo))} = \\frac{L}{f_o}$. ✓`,
          `标本在焦点外侧 $\\frac{f_o^2}{L} = ${show(fq((c.fo * c.fo) / c.L))}\\ \\mathrm{mm}$ 处，放大率 $\\frac{s'}{s} = ${show(fq(c.L / c.fo))} = \\frac{L}{f_o}$。✓`,
        ),
      ),
    });
  },
};

/** magnifiersAndMicroscopes is the topic of the angular magnification of a magnifier and of a compound microscope. */
export const magnifiersAndMicroscopes: TopicDef = {
  id: "magnifiers-and-microscopes",
  title: t("Magnifiers and Microscopes", "放大镜和显微镜"),
  summary: t(
    "Find the angular magnification of a magnifying glass and of a compound microscope, and where the specimen must sit.",
    "求放大镜和复式显微镜的角放大率，以及标本应放的位置。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["combinations-of-thin-lenses", "the-eye-and-correcting-sight"],
  encompasses: [],
  intro: t(
    `The eye cannot focus on anything closer than about $25\\ \\mathrm{cm}$, which limits how large a small thing can look. A magnifying glass lets it come closer; a microscope first makes an enlarged image and then magnifies that.`,
    `眼睛无法看清比约 $25\\ \\mathrm{cm}$ 更近的东西，这限制了小物体看起来能有多大。放大镜让物体可以靠得更近；显微镜则先成一个放大的像，再把这个像放大。`,
  ),
  knowledgePoints: [magnifier, microscope, specimen],
};

// Telescopes

const telCases: readonly { readonly mirror: boolean; readonly fo: number; readonly fe: number }[] = [
  { mirror: false, fo: 100, fe: 25 },
  { mirror: false, fo: 120, fe: 10 },
  { mirror: true, fo: 2.4, fe: 20 },
  { mirror: false, fo: 90, fe: 18 },
  { mirror: true, fo: 3.0, fe: 6 },
  { mirror: false, fo: 60, fe: 4 },
  { mirror: true, fo: 1.6, fe: 32 },
  { mirror: false, fo: 150, fe: 20 },
  { mirror: true, fo: 4.8, fe: 15 },
  { mirror: false, fo: 40, fe: 5 },
  { mirror: true, fo: 2.0, fe: 9 },
  { mirror: false, fo: 200, fe: 32 },
];

const telescopeMag: KnowledgePointDef = {
  id: "angular-magnification-of-a-telescope",
  title: t("The angular magnification of a telescope", "望远镜的角放大率"),
  explanation: t(
    `A telescope looks at distant objects, whose light arrives in parallel rays. The objective, a lens or a concave mirror, forms an image at its focal point; the eyepiece, a magnifier, views it. With both focused at infinity the angular magnification is
$$M = -\\frac{f_o}{f_e}.$$
The minus sign says the image is inverted. For a reflecting telescope the objective is a mirror of radius of curvature $R$, so $f_o = \\frac{R}{2}$. A long objective and a short eyepiece make a powerful telescope.

> **Watch out.** Use the same units for both focal lengths, and halve a mirror's radius of curvature to get its focal length.`,
    `望远镜观察远处的物体，其光以平行光到达。物镜（透镜或凹面镜）在焦点处成像，目镜作为放大镜观察这个像。两者都对无穷远调焦时，角放大率为
$$M = -\\frac{f_o}{f_e}。$$
负号表示像是倒立的。反射望远镜的物镜是曲率半径为 $R$ 的反射镜，$f_o = \\frac{R}{2}$。物镜焦距长、目镜焦距短，望远镜的放大率就大。

> **注意。** 两个焦距要用相同的单位；反射镜的曲率半径要减半才是焦距。`,
  ),
  generate(rng) {
    const c = rng.cycle(telCases);
    const foMm = c.mirror ? (c.fo * 1000) / 2 : c.fo * 10;
    const M = fq(foMm / c.fe);
    return quantityProblem({
      prompt: c.mirror
        ? t(
            `A reflecting telescope has a concave mirror with a radius of curvature of $${c.fo}\\ \\mathrm{m}$ and an eyepiece of focal length $${c.fe}\\ \\mathrm{mm}$. Find the size of its angular magnification.`,
            `反射望远镜的凹面镜曲率半径为 $${c.fo}\\ \\mathrm{m}$，目镜焦距为 $${c.fe}\\ \\mathrm{mm}$。求它角放大率的大小。`,
          )
        : t(
            `A refracting telescope has an objective of focal length $${c.fo}\\ \\mathrm{cm}$ and an eyepiece of focal length $${c.fe}\\ \\mathrm{mm}$. Find the size of its angular magnification.`,
            `折射望远镜的物镜焦距为 $${c.fo}\\ \\mathrm{cm}$，目镜焦距为 $${c.fe}\\ \\mathrm{mm}$。求它角放大率的大小。`,
          ),
      answer: M,
      unit: "",
      mistakes: c.mirror
        ? [
            {
              value: fq((c.fo * 1000) / c.fe),
              why: t("The focal length of a mirror is half its radius of curvature.", "反射镜的焦距是曲率半径的一半。"),
            },
            { value: fq(c.fe / foMm), why: t("It is the objective's focal length over the eyepiece's.", "是物镜焦距除以目镜焦距。") },
          ]
        : [
            { value: fq(c.fo / c.fe), why: t("Put both focal lengths in the same units first.", "先把两个焦距化为相同单位。") },
            { value: fq(c.fe / foMm), why: t("It is the objective's focal length over the eyepiece's.", "是物镜焦距除以目镜焦距。") },
          ],
      solution: withCheck(
        c.mirror
          ? t(
              `$f_o = \\frac{R}{2} = ${show(fq(foMm))}\\ \\mathrm{mm}$, so $|M| = \\frac{f_o}{f_e} = \\frac{${show(fq(foMm))}}{${c.fe}} \\approx ${show(M)}$.`,
              `$f_o = \\frac{R}{2} = ${show(fq(foMm))}\\ \\mathrm{mm}$，所以 $|M| = \\frac{f_o}{f_e} = \\frac{${show(fq(foMm))}}{${c.fe}} \\approx ${show(M)}$。`,
            )
          : t(
              `$f_o = ${c.fo}\\ \\mathrm{cm} = ${show(fq(foMm))}\\ \\mathrm{mm}$, so $|M| = \\frac{f_o}{f_e} = \\frac{${show(fq(foMm))}}{${c.fe}} \\approx ${show(M)}$.`,
              `$f_o = ${c.fo}\\ \\mathrm{cm} = ${show(fq(foMm))}\\ \\mathrm{mm}$，所以 $|M| = \\frac{f_o}{f_e} = \\frac{${show(fq(foMm))}}{${c.fe}} \\approx ${show(M)}$。`,
            ),
        t(
          `The objective's focal length is much longer than the eyepiece's, so $|M| > 1$, and the objective and eyepiece are $f_o + f_e \\approx ${show(fq((foMm + c.fe) / 10))}\\ \\mathrm{cm}$ apart. ✓`,
          `物镜焦距远大于目镜焦距，所以 $|M| > 1$，物镜与目镜相距约 $f_o + f_e \\approx ${show(fq((foMm + c.fe) / 10))}\\ \\mathrm{cm}$。✓`,
        ),
      ),
    });
  },
};

const tubeCases: readonly { readonly L: number; readonly M: number }[] = [
  { L: 102, M: 50 },
  { L: 84, M: 20 },
  { L: 126, M: 125 },
  { L: 65, M: 12 },
  { L: 150, M: 49 },
  { L: 91, M: 6 },
  { L: 77, M: 10 },
  { L: 52, M: 7 },
  { L: 99, M: 10 },
  { L: 36, M: 5 },
  { L: 128, M: 15 },
  { L: 105, M: 6 },
];

const tubeLength: KnowledgePointDef = {
  id: "focal-lengths-from-the-length-of-a-telescope",
  title: t("Focal lengths from a telescope's length", "由望远镜长度求焦距"),
  explanation: t(
    `In a telescope focused at infinity the image made by the objective sits at the focal points of both lenses, so the lenses are a distance
$$L = f_o + f_e$$
apart. With $M = \\frac{f_o}{f_e}$ as well, $f_o = Mf_e$ and $L = (M + 1)f_e$, so
$$f_e = \\frac{L}{M + 1}, \\qquad f_o = \\frac{ML}{M + 1}.$$

> **Watch out.** The length is the **sum** of the focal lengths: dividing $L$ by $M$ alone gives too large an eyepiece.`,
    `对无穷远调焦的望远镜，物镜所成的像同时位于两个透镜的焦点上，所以两个透镜相距
$$L = f_o + f_e。$$
又有 $M = \\frac{f_o}{f_e}$，于是 $f_o = Mf_e$，$L = (M + 1)f_e$，所以
$$f_e = \\frac{L}{M + 1}，\\qquad f_o = \\frac{ML}{M + 1}。$$

> **注意。** 镜身长度是两个焦距的**和**：只用 $L$ 除以 $M$ 会得到偏大的目镜焦距。`,
  ),
  generate(rng) {
    const c = rng.cycle(tubeCases);
    const fe = fq((c.L * 10) / (c.M + 1));
    return quantityProblem({
      prompt: t(
        `A refracting telescope focused on a distant object has its two lenses $${c.L}\\ \\mathrm{cm}$ apart and an angular magnification of $${c.M}$. Find the focal length of its eyepiece, in millimetres.`,
        `对远处物体调焦的折射望远镜，两个透镜相距 $${c.L}\\ \\mathrm{cm}$，角放大率为 $${c.M}$。求目镜的焦距（以毫米为单位）。`,
      ),
      answer: fe,
      unit: "mm",
      mistakes: [
        {
          value: fq((c.L * 10) / c.M),
          why: t("The length is $f_o + f_e = (M + 1)f_e$, not $Mf_e$.", "长度是 $f_o + f_e = (M + 1)f_e$，不是 $Mf_e$。"),
        },
        {
          value: fq((c.L * 10) / (c.M - 1)),
          why: t("The lenses are $f_o + f_e$ apart, not $f_o - f_e$.", "两透镜相距 $f_o + f_e$，不是 $f_o - f_e$。"),
        },
      ],
      solution: withCheck(
        t(
          `$L = f_o + f_e = (M + 1)f_e$, so $f_e = \\frac{${c.L * 10}\\ \\mathrm{mm}}{${c.M + 1}} \\approx ${qty(fe, "mm")}$.`,
          `$L = f_o + f_e = (M + 1)f_e$，所以 $f_e = \\frac{${c.L * 10}\\ \\mathrm{mm}}{${c.M + 1}} \\approx ${qty(fe, "mm")}$。`,
        ),
        t(
          `Then $f_o = ${c.M} \\times ${show(fe)} = ${show(fq((c.L * 10 * c.M) / (c.M + 1)))}\\ \\mathrm{mm}$, and $f_o + f_e = ${c.L * 10}\\ \\mathrm{mm}$. ✓`,
          `于是 $f_o = ${c.M} \\times ${show(fe)} = ${show(fq((c.L * 10 * c.M) / (c.M + 1)))}\\ \\mathrm{mm}$，$f_o + f_e = ${c.L * 10}\\ \\mathrm{mm}$。✓`,
        ),
      ),
    });
  },
};

const moonCases: readonly { readonly sun: boolean; readonly th: number; readonly fo: number }[] = [
  { sun: false, th: 0.52, fo: 1.0 },
  { sun: false, th: 0.52, fo: 2.5 },
  { sun: true, th: 0.53, fo: 0.8 },
  { sun: false, th: 0.5, fo: 1.2 },
  { sun: false, th: 0.52, fo: 0.6 },
  { sun: true, th: 0.53, fo: 3.0 },
  { sun: false, th: 0.5, fo: 1.5 },
  { sun: false, th: 0.52, fo: 4.0 },
  { sun: true, th: 0.53, fo: 0.4 },
  { sun: false, th: 0.5, fo: 2.0 },
  { sun: false, th: 0.52, fo: 1.8 },
  { sun: true, th: 0.53, fo: 1.25 },
];

const moonImage: KnowledgePointDef = {
  id: "size-of-the-image-made-by-an-objective",
  title: t("The size of the image made by an objective", "物镜所成像的大小"),
  explanation: t(
    `Light from the top and the bottom of a distant object arrives at angles differing by $\\theta$, the object's angular size. Rays through the centre of the objective go straight on, so in the focal plane the image has height
$$h = f_o\\,\\theta,$$
with $\\theta$ in **radians**. This is the image a camera sensor records at the focus of a telescope; a longer focal length gives a larger image.

> **Watch out.** Convert the angle to radians first: $1^\\circ = \\frac{\\pi}{180}\\ \\mathrm{rad} \\approx 0.01745\\ \\mathrm{rad}$.`,
    `来自远处物体顶部和底部的光到达时方向相差 $\\theta$，即物体的视角。通过物镜中心的光线方向不变，所以在焦平面上像高为
$$h = f_o\\,\\theta，$$
其中 $\\theta$ 以**弧度**为单位。这就是放在望远镜焦点处的相机传感器记录的像；焦距越长，像越大。

> **注意。** 先把角度化为弧度：$1^\\circ = \\frac{\\pi}{180}\\ \\mathrm{rad} \\approx 0.01745\\ \\mathrm{rad}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(moonCases);
    const h = fq(c.fo * deg(c.th) * 1000);
    const body = c.sun ? t("the Sun", "太阳") : t("the Moon", "月球");
    return quantityProblem({
      prompt: t(
        `${c.sun ? "Through a safe solar filter, a" : "A"} telescope objective of focal length $${c.fo}\\ \\mathrm{m}$ forms an image of ${body.en}, whose angular diameter is $${c.th}^\\circ$. Find the diameter of the image in its focal plane, in millimetres.`,
        `焦距为 $${c.fo}\\ \\mathrm{m}$ 的望远镜物镜${c.sun ? "通过安全的滤光片" : ""}对${body["zh-CN"]}成像，${body["zh-CN"]}的视直径为 $${c.th}^\\circ$。求焦平面上像的直径（以毫米为单位）。`,
      ),
      answer: h,
      unit: "mm",
      mistakes: [
        {
          value: fq(c.fo * c.th * 1000),
          why: t("Use the angle in radians: $h = f_o\\theta$ holds only for radians.", "角度要用弧度：$h = f_o\\theta$ 只对弧度成立。"),
        },
        {
          value: fq((c.fo * deg(c.th) * 1000) / 2),
          why: t(
            "$\\theta$ is the whole angular diameter, so $f_o\\theta$ is the whole diameter of the image.",
            "$\\theta$ 是整个视直径，所以 $f_o\\theta$ 就是像的整个直径。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\theta = ${c.th}^\\circ \\times \\frac{\\pi}{180} = ${show(fq(deg(c.th)))}\\ \\mathrm{rad}$, so $h = f_o\\theta = ${c.fo} \\times ${show(fq(deg(c.th)))}\\ \\mathrm{m} \\approx ${qty(h, "mm")}$.`,
          `$\\theta = ${c.th}^\\circ \\times \\frac{\\pi}{180} = ${show(fq(deg(c.th)))}\\ \\mathrm{rad}$，所以 $h = f_o\\theta = ${c.fo} \\times ${show(fq(deg(c.th)))}\\ \\mathrm{m} \\approx ${qty(h, "mm")}$。`,
        ),
        t(
          `About $${show(fq(deg(c.th) * 1000))}\\ \\mathrm{mm}$ of image per metre of focal length, roughly a hundredth of the focal length, as for any object half a degree across. ✓`,
          `每米焦距约得 $${show(fq(deg(c.th) * 1000))}\\ \\mathrm{mm}$ 的像，约为焦距的百分之一，视角约半度的物体都是如此。✓`,
        ),
      ),
    });
  },
};

/** telescopes is the topic of the angular magnification and the lengths of telescopes and the image their objectives make. */
export const telescopes: TopicDef = {
  id: "telescopes",
  title: t("Telescopes", "望远镜"),
  summary: t(
    "Find the angular magnification of refracting and reflecting telescopes, their focal lengths from their length, and the size of the image the objective makes.",
    "求折射和反射望远镜的角放大率，由镜身长度求焦距，以及物镜所成像的大小。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["combinations-of-thin-lenses", "spherical-mirrors"],
  encompasses: [],
  intro: t(
    `A telescope cannot bring a distant planet closer, but it can make the angle it covers larger. An objective of long focal length forms a real image, and an eyepiece of short focal length magnifies it.`,
    `望远镜不能把远处的行星拉近，却能增大它所张的角。长焦距的物镜成一个实像，短焦距的目镜把它放大。`,
  ),
  knowledgePoints: [telescopeMag, tubeLength, moonImage],
};

// Dispersion in prisms

/** prismFigure draws an isosceles prism of apex angle A with a ray through it at minimum deviation D, or a red and a violet ray fanning out. */
const prismFigure = (A: number, D: number, spread: boolean) => {
  const [ax, ay, h] = [165, 22, 150];
  const half = Math.tan(deg(A / 2));
  const w = h * half;
  const y = ay + h * 0.6;
  const ex = ax - (y - ay) * half;
  const xx = ax + (y - ay) * half;
  const L = spread ? 85 : 110;
  const d2 = deg(D / 2);
  const inStart: Point = [ex - L * Math.cos(d2), y + L * Math.sin(d2)];
  const out = (dd: number): Point => [xx + L * Math.cos(dd), y + L * Math.sin(dd)];
  const parts = [
    `<path d="M${ax} ${ay} L${r2(ax - w)} ${ay + h} L${r2(ax + w)} ${ay + h} Z" stroke-width="2"/>`,
    label(ax, ay - 6, "A"),
    `<path d="M${r2(inStart[0])} ${r2(inStart[1])} L${r2(ex)} ${y} L${r2(xx)} ${y}" stroke-width="1.5"/>`,
    arrowHead((inStart[0] + ex) / 2, (inStart[1] + y) / 2, Math.cos(d2), -Math.sin(d2)),
  ];
  if (spread) {
    const [red, violet] = [out(deg(D / 2 - 3)), out(deg(D / 2 + 3))];
    parts.push(
      `<path d="M${r2(xx)} ${y} L${r2(red[0])} ${r2(red[1])}" stroke-width="1.5"/>`,
      `<path d="M${r2(xx)} ${y} L${r2(violet[0])} ${r2(violet[1])}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
      label(red[0] + 4, red[1] - 4, "red", "start"),
      violet[0] > 290 ? label(violet[0] - 4, violet[1] + 14, "violet", "end") : label(violet[0] + 4, violet[1] + 12, "violet", "start"),
    );
  } else {
    const o = out(d2);
    // D is marked where the ray leaves: between the emergent ray and a dashed line along the incident direction.
    const [c, sn] = [Math.cos(d2), Math.sin(d2)];
    const ext: Point = [xx + 0.7 * L * c, y - 0.7 * L * sn];
    const r = 34;
    parts.push(
      `<path d="M${r2(xx)} ${y} L${r2(o[0])} ${r2(o[1])}" stroke-width="1.5"/>`,
      arrowHead(o[0], o[1], c, sn),
      `<path d="M${r2(xx)} ${y} L${r2(ext[0])} ${r2(ext[1])}" stroke-width="1" stroke-dasharray="4 3"/>`,
      `<path d="M${r2(xx + r * c)} ${r2(y - r * sn)} A${r} ${r} 0 0 1 ${r2(xx + r * c)} ${r2(y + r * sn)}" stroke-width="1"/>`,
      label(xx + r + 5, y + 4, "D", "start"),
    );
  }
  return fig(
    svg(340, 190, parts.join("")),
    spread
      ? `A ray of white light through a prism of apex angle A, spreading into red and violet.`
      : `A ray through a prism of apex angle A at minimum deviation, passing parallel to the base and turned through the angle D.`,
    spread
      ? `一束白光通过顶角为 A 的棱镜，散开为红光和紫光。`
      : `一条光线以最小偏向角通过顶角为 A 的棱镜，在棱镜内平行于底边，偏转角为 D。`,
  );
};

const minDevCases: readonly { readonly A: number; readonly D: number }[] = [
  { A: 60, D: 37.2 },
  { A: 60, D: 48 },
  { A: 60, D: 40 },
  { A: 45, D: 30 },
  { A: 30, D: 20 },
  { A: 60, D: 51.3 },
  { A: 50, D: 35 },
  { A: 60, D: 44 },
  { A: 40, D: 25 },
  { A: 55, D: 38 },
  { A: 60, D: 46.4 },
  { A: 35, D: 22 },
];

const indexFromDeviation: KnowledgePointDef = {
  id: "index-from-the-angle-of-minimum-deviation",
  title: t("The index from the angle of minimum deviation", "由最小偏向角求折射率"),
  explanation: t(
    `As a prism is turned, the angle $D$ through which it bends a ray passes through a minimum. At **minimum deviation** the path is symmetric: the ray crosses the prism parallel to its base, refracting at $\\frac{A}{2}$ inside both faces and entering and leaving at $\\frac{A + D}{2}$. Snell's law at either face gives
$$n = \\frac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}}.$$
Measuring $D$ with a spectrometer is the most precise way to find the index of a glass.

> **Watch out.** Both angles are halved: it is $\\sin\\frac{A + D}{2}$ over $\\sin\\frac{A}{2}$, not $\\sin(A + D)$ over $\\sin A$.`,
    `转动棱镜时，光线的偏向角 $D$ 会经过一个最小值。在**最小偏向**时光路对称：光线在棱镜内平行于底边，在两个面内侧的折射角都是 $\\frac{A}{2}$，入射角和出射角都是 $\\frac{A + D}{2}$。在任一面应用折射定律得
$$n = \\frac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}}。$$
用分光计测量 $D$ 是测定玻璃折射率最精确的方法。

> **注意。** 两个角都要减半：是 $\\sin\\frac{A + D}{2}$ 除以 $\\sin\\frac{A}{2}$，不是 $\\sin(A + D)$ 除以 $\\sin A$。`,
  ),
  generate(rng) {
    const c = rng.cycle(minDevCases);
    const n = fq(Math.sin(deg((c.A + c.D) / 2)) / Math.sin(deg(c.A / 2)));
    return {
      ...quantityProblem({
        prompt: t(
          `A prism has an apex angle of $${c.A}^\\circ$. Its angle of minimum deviation for a certain light is $${c.D}^\\circ$. Find the refractive index of the glass for that light.`,
          `棱镜的顶角为 $${c.A}^\\circ$，对某种光的最小偏向角为 $${c.D}^\\circ$。求玻璃对这种光的折射率。`,
        ),
        answer: n,
        unit: "",
        mistakes: [
          {
            value: fq(Math.sin(deg(c.A + c.D)) / Math.sin(deg(c.A))),
            why: t(
              "Inside the prism the ray meets each face at $\\frac{A}{2}$: halve both angles.",
              "棱镜内光线与两个面的夹角都对应 $\\frac{A}{2}$：两个角都要减半。",
            ),
          },
          {
            value: fq((c.A + c.D) / c.A),
            why: t(
              "Take the sines of the angles; the ratio of the angles holds only for very thin prisms.",
              "要取角的正弦；角度之比只对很薄的棱镜近似成立。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$n = \\frac{\\sin\\frac{${c.A} + ${c.D}}{2}}{\\sin\\frac{${c.A}}{2}} = \\frac{\\sin ${show(fq((c.A + c.D) / 2))}^\\circ}{\\sin ${c.A / 2}^\\circ} \\approx ${show(n)}$.`,
            `$n = \\frac{\\sin\\frac{${c.A} + ${c.D}}{2}}{\\sin\\frac{${c.A}}{2}} = \\frac{\\sin ${show(fq((c.A + c.D) / 2))}^\\circ}{\\sin ${c.A / 2}^\\circ} \\approx ${show(n)}$。`,
          ),
          t(
            `At the first face, $\\sin ${show(fq((c.A + c.D) / 2))}^\\circ = ${show(n)} \\times \\sin ${c.A / 2}^\\circ$: the ray enters at $\\frac{A + D}{2}$ and is refracted to $\\frac{A}{2}$, parallel to the base. ✓`,
            `在第一个面上 $\\sin ${show(fq((c.A + c.D) / 2))}^\\circ = ${show(n)} \\times \\sin ${c.A / 2}^\\circ$：光线以 $\\frac{A + D}{2}$ 入射，折射角为 $\\frac{A}{2}$，平行于底边。✓`,
          ),
        ),
      }),
      figure: prismFigure(c.A, c.D, false),
    };
  },
};

const devCases: readonly { readonly A: number; readonly n: number }[] = [
  { A: 60, n: 1.5 },
  { A: 60, n: 1.6 },
  { A: 60, n: 1.33 },
  { A: 45, n: 1.5 },
  { A: 30, n: 1.52 },
  { A: 60, n: 1.7 },
  { A: 50, n: 1.55 },
  { A: 40, n: 1.65 },
  { A: 60, n: 1.45 },
  { A: 55, n: 1.6 },
  { A: 35, n: 1.5 },
  { A: 60, n: 1.8 },
];

const deviationFromIndex: KnowledgePointDef = {
  id: "angle-of-minimum-deviation-from-the-index",
  title: t("The angle of minimum deviation from the index", "由折射率求最小偏向角"),
  explanation: t(
    `Turned around, the same relation gives the deviation a prism produces:
$$\\sin\\frac{A + D}{2} = n\\sin\\frac{A}{2}, \\qquad D = 2\\arcsin\\left(n\\sin\\frac{A}{2}\\right) - A.$$
A larger index or a larger apex angle bends light more. For a thin prism, with small angles, this reduces to $D \\approx (n - 1)A$.

> **Watch out.** After the arcsine and doubling, subtract $A$: $2\\arcsin(\\ldots)$ is $A + D$, not $D$.`,
    `反过来，同一关系给出棱镜产生的偏向角：
$$\\sin\\frac{A + D}{2} = n\\sin\\frac{A}{2}，\\qquad D = 2\\arcsin\\left(n\\sin\\frac{A}{2}\\right) - A。$$
折射率越大或顶角越大，光偏折越多。对于薄棱镜，各角都很小，此式化为 $D \\approx (n - 1)A$。

> **注意。** 取反正弦并加倍之后要减去 $A$：$2\\arcsin(\\ldots)$ 是 $A + D$，不是 $D$。`,
  ),
  generate(rng) {
    const c = rng.cycle(devCases);
    const inner = 2 * todeg(Math.asin(c.n * Math.sin(deg(c.A / 2))));
    const D = fq(inner - c.A);
    return {
      ...quantityProblem({
        prompt: t(
          `A prism of apex angle $${c.A}^\\circ$ is made of a material of refractive index $${c.n}$. Find its angle of minimum deviation.`,
          `顶角为 $${c.A}^\\circ$ 的棱镜由折射率为 $${c.n}$ 的材料制成。求它的最小偏向角。`,
        ),
        answer: D,
        unit: "°",
        mistakes: [
          {
            value: fq(inner),
            why: t(
              "$2\\arcsin\\left(n\\sin\\frac{A}{2}\\right)$ is $A + D$: subtract the apex angle.",
              "$2\\arcsin\\left(n\\sin\\frac{A}{2}\\right)$ 是 $A + D$：要减去顶角。",
            ),
          },
          {
            value: fq((c.n - 1) * c.A),
            why: t(
              "$(n - 1)A$ holds only for thin prisms; at this apex angle use the exact relation.",
              "$(n - 1)A$ 只适用于薄棱镜；这个顶角下要用精确关系。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$\\sin\\frac{A + D}{2} = ${c.n} \\times \\sin ${c.A / 2}^\\circ = ${show(fq(c.n * Math.sin(deg(c.A / 2))))}$, so $\\frac{A + D}{2} = ${show(fq(inner / 2))}^\\circ$ and $D = ${show(fq(inner))}^\\circ - ${c.A}^\\circ \\approx ${qty(D, "°")}$.`,
            `$\\sin\\frac{A + D}{2} = ${c.n} \\times \\sin ${c.A / 2}^\\circ = ${show(fq(c.n * Math.sin(deg(c.A / 2))))}$，所以 $\\frac{A + D}{2} = ${show(fq(inner / 2))}^\\circ$，$D = ${show(fq(inner))}^\\circ - ${c.A}^\\circ \\approx ${qty(D, "°")}$。`,
          ),
          t(
            `The thin-prism estimate $(n - 1)A = ${show(fq((c.n - 1) * c.A))}^\\circ$ is a little smaller, as it should be for a prism this wide. ✓`,
            `薄棱镜估计 $(n - 1)A = ${show(fq((c.n - 1) * c.A))}^\\circ$ 略小一些，对这么宽的棱镜正应如此。✓`,
          ),
        ),
      }),
      figure: prismFigure(c.A, D.toNumber(), false),
    };
  },
};

const spreadCases: readonly { readonly A: number; readonly nr: number; readonly nv: number }[] = [
  { A: 10, nr: 1.514, nv: 1.532 },
  { A: 8, nr: 1.613, nv: 1.65 },
  { A: 5, nr: 1.51, nv: 1.53 },
  { A: 12, nr: 1.62, nv: 1.66 },
  { A: 6, nr: 1.52, nv: 1.54 },
  { A: 15, nr: 1.514, nv: 1.528 },
  { A: 4, nr: 1.75, nv: 1.8 },
  { A: 9, nr: 1.5, nv: 1.52 },
  { A: 7, nr: 1.64, nv: 1.68 },
  { A: 20, nr: 1.509, nv: 1.521 },
  { A: 3, nr: 1.6, nv: 1.7 },
  { A: 11, nr: 1.53, nv: 1.555 },
];

const colourSpread: KnowledgePointDef = {
  id: "spread-of-colours-through-a-thin-prism",
  title: t("The spread of colours through a thin prism", "薄棱镜的色散角"),
  explanation: t(
    `The index of glass depends on the wavelength: it is larger for violet light than for red. This is **dispersion**, and it makes a prism spread white light into a spectrum. A thin prism of apex angle $A$ deviates each colour by about $(n - 1)A$, so the angle between the red and the violet rays is
$$\\Delta\\delta = \\delta_v - \\delta_r = (n_v - n_r)A.$$
Violet is bent the most. A rainbow spreads the colours the same way, by dispersion in drops of water.

> **Watch out.** The spread depends on the **difference** of the indices, not on either index minus one: $(n_v - 1)A$ is the deviation of the violet ray alone.`,
    `玻璃的折射率与波长有关：紫光的折射率比红光大。这就是**色散**，它使棱镜把白光分散成光谱。顶角为 $A$ 的薄棱镜使每种色光偏折约 $(n - 1)A$，所以红光与紫光之间的夹角为
$$\\Delta\\delta = \\delta_v - \\delta_r = (n_v - n_r)A。$$
紫光偏折最多。彩虹也是这样，由水滴中的色散把颜色分开。

> **注意。** 色散角取决于两个折射率之**差**，而不是某个折射率减一：$(n_v - 1)A$ 只是紫光的偏向角。`,
  ),
  generate(rng) {
    const c = rng.cycle(spreadCases);
    const dd = fq((c.nv - c.nr) * c.A);
    return {
      ...quantityProblem({
        prompt: t(
          `A thin prism has an apex angle of $${c.A}^\\circ$. Its glass has an index of $${c.nr}$ for red light and $${c.nv}$ for violet light. Find the angle between the red and the violet rays that leave it.`,
          `薄棱镜的顶角为 $${c.A}^\\circ$，玻璃对红光的折射率为 $${c.nr}$，对紫光的折射率为 $${c.nv}$。求射出的红光与紫光之间的夹角。`,
        ),
        answer: dd,
        unit: "°",
        mistakes: [
          {
            value: fq((c.nv - 1) * c.A),
            why: t(
              "That is the deviation of the violet ray; the spread is the difference of the two deviations.",
              "这是紫光的偏向角；色散角是两个偏向角之差。",
            ),
          },
          {
            value: fq(((c.nv + c.nr) / 2 - 1) * c.A),
            why: t(
              "That is the mean deviation of the light; the spread is $(n_v - n_r)A$.",
              "这是光的平均偏向角；色散角是 $(n_v - n_r)A$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$\\Delta\\delta = (n_v - n_r)A = (${c.nv} - ${c.nr}) \\times ${c.A}^\\circ \\approx ${qty(dd, "°")}$.`,
            `$\\Delta\\delta = (n_v - n_r)A = (${c.nv} - ${c.nr}) \\times ${c.A}^\\circ \\approx ${qty(dd, "°")}$。`,
          ),
          t(
            `Red is deviated $${show(fq((c.nr - 1) * c.A))}^\\circ$ and violet $${show(fq((c.nv - 1) * c.A))}^\\circ$; the difference is the spread. ✓`,
            `红光偏折 $${show(fq((c.nr - 1) * c.A))}^\\circ$，紫光偏折 $${show(fq((c.nv - 1) * c.A))}^\\circ$，两者之差就是色散角。✓`,
          ),
        ),
      }),
      figure: prismFigure(Math.max(c.A * 3, 40), 30, true),
    };
  },
};

/** dispersionInPrisms is the topic of the angle of minimum deviation of a prism and the spread of colours by dispersion. */
export const dispersionInPrisms: TopicDef = {
  id: "dispersion-in-prisms",
  title: t("Minimum Deviation and Dispersion in Prisms", "棱镜的最小偏向与色散"),
  summary: t(
    "Relate a prism's index to its angle of minimum deviation, and find the angle between colours spread by a thin prism.",
    "由最小偏向角求棱镜的折射率或反之，并求薄棱镜分开的色光之间的夹角。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["rays-in-blocks-and-prisms"],
  encompasses: [],
  intro: t(
    `A prism bends light by an angle that depends on how it is turned, and is least when the ray passes through symmetrically. Because glass bends violet more than red, the same prism also spreads white light into colours.`,
    `棱镜使光偏折的角度与棱镜的转向有关，光线对称通过时最小。由于玻璃对紫光的偏折比红光大，同一个棱镜还会把白光分散成各种颜色。`,
  ),
  knowledgePoints: [indexFromDeviation, deviationFromIndex, colourSpread],
};

// The Michelson interferometer

/** michelsonFigure draws a Michelson interferometer: source, beam splitter, a fixed and a movable mirror, and the detector. */
const michelsonFigure = (gas: boolean) => {
  const [bx, by] = [150, 110];
  const body = [
    `<rect x="12" y="${by - 12}" width="30" height="24" rx="3" stroke-width="1.5"/>`,
    label(27, by + 30, "S"),
    `<path d="M42 ${by} H${bx + 115} M${bx} 28 V${by + 70}" stroke-width="1"/>`,
    arrowHead(95, by, 1, 0),
    `<path d="M${bx - 16} ${by + 16} L${bx + 16} ${by - 16}" stroke-width="3"/>`,
    `<path d="M${bx - 24} 24 H${bx + 24}" stroke-width="3"/>`,
    label(bx + 40, 28, "M₁", "start"),
    `<path d="M${bx + 118} ${by - 24} V${by + 24}" stroke-width="3"/>`,
    label(bx + 118, by - 32, "M₂"),
    `<path d="M${bx + 100} ${by + 38} H${bx + 136}" stroke-width="1"/>`,
    arrowHead(bx + 100, by + 38, -1, 0),
    arrowHead(bx + 136, by + 38, 1, 0),
    label(bx + 118, by + 54, "d"),
    `<rect x="${bx - 14}" y="${by + 70}" width="28" height="14" stroke-width="1.5"/>`,
    label(bx + 26, by + 82, "detector", "start"),
    gas
      ? `<rect x="${bx + 30}" y="${by - 12}" width="50" height="24" stroke-width="1" stroke-dasharray="4 3"/>${label(bx + 55, by - 18, "gas cell")}`
      : "",
  ].join("");
  return fig(
    svg(310, 200, body),
    gas
      ? "A Michelson interferometer: light from S is split by a half-silvered mirror to mirrors M₁ and M₂, with a gas cell in the arm to M₂; the beams recombine at the detector."
      : "A Michelson interferometer: light from S is split by a half-silvered mirror to mirrors M₁ and M₂, and M₂ moves a distance d; the beams recombine at the detector.",
    gas
      ? "迈克耳孙干涉仪：来自 S 的光被半透半反镜分到反射镜 M₁ 和 M₂，通向 M₂ 的光路中有气室；两束光在探测器处重新会合。"
      : "迈克耳孙干涉仪：来自 S 的光被半透半反镜分到反射镜 M₁ 和 M₂，M₂ 移动距离 d；两束光在探测器处重新会合。",
  );
};

const countCases: readonly { readonly d: number; readonly N: number }[] = [
  { d: 50, N: 170 },
  { d: 25, N: 79 },
  { d: 100, N: 366 },
  { d: 12.5, N: 46 },
  { d: 40, N: 148 },
  { d: 80, N: 365 },
  { d: 60, N: 224 },
  { d: 20, N: 98 },
  { d: 150, N: 460 },
  { d: 35, N: 110 },
  { d: 75, N: 260 },
  { d: 45, N: 190 },
];

const michelsonExplain = t(
  `A **Michelson interferometer** splits a beam with a half-silvered mirror, sends the halves to two mirrors and recombines them. Moving one mirror a distance $d$ changes that beam's path by $2d$, since the light goes there and back. Each change of one wavelength moves the pattern by one fringe, so counting $N$ fringes gives
$$2d = N\\lambda.$$
It measures lengths in wavelengths of light; its descendants detect gravitational waves.`,
  `**迈克耳孙干涉仪**用半透半反镜把一束光分开，分别射向两个反射镜，再让它们重新会合。把一个反射镜移动距离 $d$，这束光的光程改变 $2d$，因为光要往返一次。光程每改变一个波长，条纹就移动一条，所以数出 $N$ 条条纹，有
$$2d = N\\lambda。$$
它以光的波长为尺子测量长度；它的后代可以探测引力波。`,
);

const fringeWavelength: KnowledgePointDef = {
  id: "wavelength-from-counted-fringes",
  title: t("A wavelength from counted fringes", "由条纹数求波长"),
  explanation: t(
    `${michelsonExplain.en}

To find a wavelength, move the mirror a measured distance and count the fringes: $\\lambda = \\frac{2d}{N}$.

> **Watch out.** The path changes by **twice** the mirror's movement: $\\lambda = \\frac{2d}{N}$, not $\\frac{d}{N}$.`,
    `${michelsonExplain["zh-CN"]}

求波长时，把反射镜移动一段测得的距离并数条纹：$\\lambda = \\frac{2d}{N}$。

> **注意。** 光程改变量是反射镜移动距离的**两倍**：$\\lambda = \\frac{2d}{N}$，不是 $\\frac{d}{N}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(countCases);
    const lam = fq(((2 * c.d) / c.N) * 1000);
    return {
      ...quantityProblem({
        prompt: t(
          `In a Michelson interferometer, one mirror is moved $${c.d}\\ \\mu\\mathrm{m}$ and $${c.N}$ bright fringes pass the detector. Find the wavelength of the light, in nanometres.`,
          `在迈克耳孙干涉仪中，把一个反射镜移动 $${c.d}\\ \\mu\\mathrm{m}$，有 $${c.N}$ 条亮条纹经过探测器。求光的波长（以纳米为单位）。`,
        ),
        answer: lam,
        unit: "nm",
        mistakes: [
          {
            value: fq((c.d / c.N) * 1000),
            why: t("The light goes to the mirror and back: the path changes by $2d$.", "光到反射镜要往返：光程改变 $2d$。"),
          },
          {
            value: fq(((4 * c.d) / c.N) * 1000),
            why: t(
              "Only one beam's path changes, by $2d$; each fringe is one wavelength of that.",
              "只有一束光的光程改变，改变量为 $2d$；每条条纹对应其中一个波长。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$\\lambda = \\frac{2d}{N} = \\frac{2 \\times ${c.d}\\ \\mu\\mathrm{m}}{${c.N}} \\approx ${qty(lam, "nm")}$.`,
            `$\\lambda = \\frac{2d}{N} = \\frac{2 \\times ${c.d}\\ \\mu\\mathrm{m}}{${c.N}} \\approx ${qty(lam, "nm")}$。`,
          ),
          t(
            `$${c.N} \\times ${show(lam)}\\ \\mathrm{nm} = ${show(fq(2 * c.d))}\\ \\mu\\mathrm{m} = 2d$, and the wavelength lies in the visible range. ✓`,
            `$${c.N} \\times ${show(lam)}\\ \\mathrm{nm} = ${show(fq(2 * c.d))}\\ \\mu\\mathrm{m} = 2d$，波长在可见光范围内。✓`,
          ),
        ),
      }),
      figure: michelsonFigure(false),
    };
  },
};

const moveCases: readonly { readonly lam: number; readonly N: number }[] = [
  { lam: 632.8, N: 500 },
  { lam: 589.3, N: 1000 },
  { lam: 546.1, N: 250 },
  { lam: 632.8, N: 120 },
  { lam: 488, N: 800 },
  { lam: 532, N: 300 },
  { lam: 650, N: 64 },
  { lam: 405, N: 2000 },
  { lam: 589.3, N: 48 },
  { lam: 694.3, N: 150 },
  { lam: 543.5, N: 420 },
  { lam: 1064, N: 90 },
];

const mirrorMove: KnowledgePointDef = {
  id: "mirror-displacement-from-fringes",
  title: t("A mirror's displacement from counted fringes", "由条纹数求反射镜的位移"),
  explanation: t(
    `${michelsonExplain.en}

With a known wavelength the instrument becomes a ruler: $d = \\frac{N\\lambda}{2}$. Each fringe is half a wavelength of movement, a few hundred nanometres.

> **Watch out.** Halve: one fringe means the mirror moved $\\frac{\\lambda}{2}$, not $\\lambda$.`,
    `${michelsonExplain["zh-CN"]}

已知波长时，这台仪器就成了尺子：$d = \\frac{N\\lambda}{2}$。每条条纹对应半个波长的移动，即几百纳米。

> **注意。** 要减半：一条条纹表示反射镜移动了 $\\frac{\\lambda}{2}$，不是 $\\lambda$。`,
  ),
  generate(rng) {
    const c = rng.cycle(moveCases);
    const d = fq((c.N * c.lam) / 2 / 1000);
    return {
      ...quantityProblem({
        prompt: t(
          `A Michelson interferometer is lit with light of wavelength $${c.lam}\\ \\mathrm{nm}$. As one mirror moves, $${c.N}$ fringes pass the detector. How far did the mirror move, in micrometres?`,
          `迈克耳孙干涉仪用波长为 $${c.lam}\\ \\mathrm{nm}$ 的光照明。移动一个反射镜时，有 $${c.N}$ 条条纹经过探测器。反射镜移动了多远（以微米为单位）？`,
        ),
        answer: d,
        unit: "µm",
        mistakes: [
          {
            value: fq((c.N * c.lam) / 1000),
            why: t(
              "The path changes by twice the movement: $d = \\frac{N\\lambda}{2}$.",
              "光程改变量是移动距离的两倍：$d = \\frac{N\\lambda}{2}$。",
            ),
          },
          {
            value: fq((c.N * c.lam) / 4 / 1000),
            why: t(
              "Each fringe is one wavelength of path, which is half a wavelength of movement.",
              "每条条纹对应一个波长的光程，即半个波长的移动。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$d = \\frac{N\\lambda}{2} = \\frac{${c.N} \\times ${c.lam}\\ \\mathrm{nm}}{2} \\approx ${qty(d, "µm")}$.`,
            `$d = \\frac{N\\lambda}{2} = \\frac{${c.N} \\times ${c.lam}\\ \\mathrm{nm}}{2} \\approx ${qty(d, "µm")}$。`,
          ),
          t(
            `The path change $2d = ${show(fq((c.N * c.lam) / 1000))}\\ \\mu\\mathrm{m}$ holds exactly $${c.N}$ wavelengths. ✓`,
            `光程改变 $2d = ${show(fq((c.N * c.lam) / 1000))}\\ \\mu\\mathrm{m}$，正好包含 $${c.N}$ 个波长。✓`,
          ),
        ),
      }),
      figure: michelsonFigure(false),
    };
  },
};

const gasCases: readonly { readonly lam: number; readonly L: number; readonly N: number }[] = [
  { lam: 632.8, L: 5, N: 46 },
  { lam: 589.3, L: 4, N: 40 },
  { lam: 632.8, L: 10, N: 142 },
  { lam: 543.5, L: 8, N: 10 },
  { lam: 632.8, L: 6, N: 57 },
  { lam: 589.3, L: 10, N: 95 },
  { lam: 532, L: 5, N: 83 },
  { lam: 632.8, L: 12, N: 13 },
  { lam: 488, L: 4, N: 48 },
  { lam: 632.8, L: 2, N: 18 },
  { lam: 546.1, L: 5, N: 80 },
  { lam: 594, L: 15, N: 138 },
];

const gasIndex: KnowledgePointDef = {
  id: "index-of-a-gas-from-fringes",
  title: t("The index of a gas from counted fringes", "由条纹数求气体的折射率"),
  explanation: t(
    `Put an evacuated cell of length $L$ in one arm and let gas flow in. The light crosses the cell twice, so its optical path grows by $2(n - 1)L$, and counting $N$ fringes gives
$$2(n - 1)L = N\\lambda, \\qquad n - 1 = \\frac{N\\lambda}{2L}.$$
Gases have indices very close to $1$, such as $n - 1 \\approx 2.9 \\times 10^{-4}$ for air; only an interferometer measures such small differences directly.

> **Watch out.** The path difference comes from $n - 1$, not $n$; and the light crosses the cell twice.`,
    `在一条光路中放一个长 $L$ 的真空气室，再让气体流入。光两次穿过气室，光程增加 $2(n - 1)L$，数出 $N$ 条条纹，有
$$2(n - 1)L = N\\lambda，\\qquad n - 1 = \\frac{N\\lambda}{2L}。$$
气体的折射率非常接近 $1$，例如空气的 $n - 1 \\approx 2.9 \\times 10^{-4}$；只有干涉仪能直接测出这么小的差别。

> **注意。** 光程差来自 $n - 1$，而不是 $n$；光要两次穿过气室。`,
  ),
  generate(rng) {
    const c = rng.cycle(gasCases);
    const x = (c.N * c.lam * 1e-9) / (2 * c.L * 1e-2);
    const ans = fq(x);
    return {
      ...quantityProblem({
        prompt: t(
          `An evacuated cell $${c.L}\\ \\mathrm{cm}$ long sits in one arm of a Michelson interferometer lit at $${c.lam}\\ \\mathrm{nm}$. As a gas slowly fills the cell, $${c.N}$ fringes pass the detector. Find $n - 1$ for the gas.`,
          `迈克耳孙干涉仪用 $${c.lam}\\ \\mathrm{nm}$ 的光照明，其一条光路中有一个长 $${c.L}\\ \\mathrm{cm}$ 的真空气室。气体缓慢充满气室时，有 $${c.N}$ 条条纹经过探测器。求该气体的 $n - 1$。`,
        ),
        answer: ans,
        unit: "",
        mistakes: [
          {
            value: fq(2 * x),
            why: t("The light crosses the cell twice: the path grows by $2(n - 1)L$.", "光两次穿过气室：光程增加 $2(n - 1)L$。"),
          },
          {
            value: fq(x / 2),
            why: t(
              "$N$ fringes is $N$ wavelengths of path, which equals $2(n - 1)L$.",
              "$N$ 条条纹对应 $N$ 个波长的光程，它等于 $2(n - 1)L$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$n - 1 = \\frac{N\\lambda}{2L} = \\frac{${c.N} \\times ${c.lam} \\times 10^{-9}}{2 \\times ${show(fq(c.L / 100))}} \\approx ${show(ans)}$.`,
            `$n - 1 = \\frac{N\\lambda}{2L} = \\frac{${c.N} \\times ${c.lam} \\times 10^{-9}}{2 \\times ${show(fq(c.L / 100))}} \\approx ${show(ans)}$。`,
          ),
          t(
            `So $n \\approx 1 + ${show(ans)}$, very close to $1$, as for any gas at ordinary pressure. ✓`,
            `所以 $n \\approx 1 + ${show(ans)}$，非常接近 $1$，常压下的气体都是如此。✓`,
          ),
        ),
      }),
      figure: michelsonFigure(true),
    };
  },
};

/** michelsonInterferometer is the topic of measuring wavelengths, lengths and indices of gases with a Michelson interferometer. */
export const michelsonInterferometer: TopicDef = {
  id: "michelson-interferometer",
  title: t("The Michelson Interferometer", "迈克耳孙干涉仪"),
  summary: t(
    "Use counted fringes in a Michelson interferometer to find a wavelength, a mirror's displacement and the index of a gas.",
    "用迈克耳孙干涉仪中数出的条纹求波长、反射镜的位移和气体的折射率。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-film-interference"],
  encompasses: [],
  intro: t(
    `Split a beam of light in two, send the halves along different paths and bring them back together: the fringes they make shift by one whenever one path changes by a wavelength. Counting them measures distances far smaller than any ruler can.`,
    `把一束光分成两半，让它们走不同的路径再会合：其中一条路径每改变一个波长，它们形成的条纹就移动一条。数这些条纹，可以测出比任何尺子都小得多的距离。`,
  ),
  knowledgePoints: [fringeWavelength, mirrorMove, gasIndex],
};

// Newton's rings

/** ringsFigure draws a plano-convex lens resting on a flat plate, with the air gap t at a distance r from the point of contact. */
const ringsFigure = () => {
  const [cx, top, R] = [160, 112, 420];
  const half = 140;
  const sag = R - Math.sqrt(R * R - half * half);
  const rx = cx + 80;
  const gap = R - Math.sqrt(R * R - 80 * 80);
  const body = [
    `<rect x="10" y="${top}" width="300" height="22" stroke-width="1.5"/>`,
    `<path d="M${cx - half} ${r2(top - sag)} A${R} ${R} 0 0 0 ${cx + half} ${r2(top - sag)} L${cx + half} ${r2(top - sag - 22)} L${cx - half} ${r2(top - sag - 22)} Z" stroke-width="2"/>`,
    `<path d="M${cx} ${top} V${top - 90}" stroke-width="1" stroke-dasharray="4 3"/>`,
    label(cx - 8, top - 72, "R", "end"),
    `<path d="M${cx} ${top + 34} H${rx}" stroke-width="1"/>`,
    arrowHead(cx, top + 34, -1, 0),
    arrowHead(rx, top + 34, 1, 0),
    label((cx + rx) / 2, top + 50, "r"),
    `<path d="M${rx} ${r2(top - gap)} V${top}" stroke-width="1"/>`,
    label(rx + 6, r2(top - gap / 2 + 4), "t", "start"),
    label(40, top + 15, "glass plate", "start"),
  ].join("");
  return fig(
    svg(320, 175, body),
    "A plano-convex lens of radius R resting on a flat glass plate; at a distance r from the point of contact the air gap has thickness t.",
    "曲率半径为 R 的平凸透镜放在平板玻璃上；在距接触点 r 处，空气层厚度为 t。",
  );
};

const ringCases: readonly { readonly lam: number; readonly R: number; readonly m: number }[] = [
  { lam: 589, R: 1, m: 5 },
  { lam: 632.8, R: 2, m: 10 },
  { lam: 546, R: 0.5, m: 8 },
  { lam: 500, R: 1.5, m: 4 },
  { lam: 450, R: 3, m: 6 },
  { lam: 600, R: 0.8, m: 12 },
  { lam: 589, R: 5, m: 3 },
  { lam: 650, R: 1.2, m: 9 },
  { lam: 480, R: 2.5, m: 7 },
  { lam: 550, R: 4, m: 2 },
  { lam: 520, R: 0.6, m: 15 },
  { lam: 700, R: 1.8, m: 5 },
];

const ringRadius: KnowledgePointDef = {
  id: "radius-of-a-dark-newtons-ring",
  title: t("The radius of a dark ring", "暗环的半径"),
  explanation: t(
    `A convex lens of radius $R$ resting on a flat plate traps a wedge of air that thickens away from the centre. At a distance $r$ from the contact point its thickness is $t \\approx \\frac{r^2}{2R}$. Seen by reflection, the light reflected at the plate has an extra half-wavelength shift, so dark rings appear where $2t = m\\lambda$:
$$r_m = \\sqrt{m\\lambda R}, \\qquad m = 0, 1, 2, \\ldots$$
The centre, $m = 0$, is dark, and the rings crowd together outwards because $r$ grows as $\\sqrt{m}$.

> **Watch out.** Dark rings in reflection are at $\\sqrt{m\\lambda R}$; bright ones are between them, at $\\sqrt{(m + \\frac{1}{2})\\lambda R}$.`,
    `把曲率半径为 $R$ 的凸透镜放在平板上，二者之间形成一层由中心向外逐渐变厚的空气。在距接触点 $r$ 处，空气层厚 $t \\approx \\frac{r^2}{2R}$。从反射方向看，平板反射的光多了半个波长的相位突变，所以在 $2t = m\\lambda$ 处出现暗环：
$$r_m = \\sqrt{m\\lambda R}，\\qquad m = 0, 1, 2, \\ldots$$
中心 $m = 0$ 是暗的；因为 $r$ 与 $\\sqrt{m}$ 成正比，越往外环越密。

> **注意。** 反射光中暗环在 $\\sqrt{m\\lambda R}$ 处；亮环在它们之间，位于 $\\sqrt{(m + \\frac{1}{2})\\lambda R}$ 处。`,
  ),
  generate(rng) {
    const c = rng.cycle(ringCases);
    const lam = c.lam * 1e-9;
    const r = fq(Math.sqrt(c.m * lam * c.R) * 1000);
    return {
      ...quantityProblem({
        prompt: t(
          `A plano-convex lens with a curved face of radius $${c.R}\\ \\mathrm{m}$ rests on a flat glass plate and is lit from above with light of wavelength $${c.lam}\\ \\mathrm{nm}$. Seen by reflection, the centre is dark. Find the radius of the ${c.m === 2 ? "2nd" : c.m === 3 ? "3rd" : `${c.m}th`} dark ring out from the centre, in millimetres.`,
          `曲面半径为 $${c.R}\\ \\mathrm{m}$ 的平凸透镜放在平板玻璃上，从上方用波长为 $${c.lam}\\ \\mathrm{nm}$ 的光照明。从反射方向看，中心是暗的。求从中心向外第 $${c.m}$ 个暗环的半径（以毫米为单位）。`,
        ),
        answer: r,
        unit: "mm",
        mistakes: [
          {
            value: fq(Math.sqrt((c.m + 0.5) * lam * c.R) * 1000),
            why: t(
              "$\\sqrt{(m + \\frac{1}{2})\\lambda R}$ gives a bright ring; dark rings are at $\\sqrt{m\\lambda R}$.",
              "$\\sqrt{(m + \\frac{1}{2})\\lambda R}$ 是亮环；暗环在 $\\sqrt{m\\lambda R}$ 处。",
            ),
          },
          {
            value: fq(Math.sqrt(2 * c.m * lam * c.R) * 1000),
            why: t(
              "The gap is $t = \\frac{r^2}{2R}$ and the condition is $2t = m\\lambda$, so $r^2 = m\\lambda R$.",
              "空气层厚 $t = \\frac{r^2}{2R}$，条件是 $2t = m\\lambda$，所以 $r^2 = m\\lambda R$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$r_{${c.m}} = \\sqrt{m\\lambda R} = \\sqrt{${c.m} \\times ${c.lam} \\times 10^{-9} \\times ${c.R}}\\ \\mathrm{m} \\approx ${qty(r, "mm")}$.`,
            `$r_{${c.m}} = \\sqrt{m\\lambda R} = \\sqrt{${c.m} \\times ${c.lam} \\times 10^{-9} \\times ${c.R}}\\ \\mathrm{m} \\approx ${qty(r, "mm")}$。`,
          ),
          t(
            `There the gap is $t = \\frac{r^2}{2R} = ${show(fq((c.m * c.lam) / 2))}\\ \\mathrm{nm} = \\frac{${c.m}\\lambda}{2}$, so $2t$ is a whole number of wavelengths. ✓`,
            `该处空气层厚 $t = \\frac{r^2}{2R} = ${show(fq((c.m * c.lam) / 2))}\\ \\mathrm{nm} = \\frac{${c.m}\\lambda}{2}$，所以 $2t$ 是整数个波长。✓`,
          ),
        ),
      }),
      figure: ringsFigure(),
    };
  },
};

const curveCases: readonly { readonly lam: number; readonly R: number; readonly m: number; readonly k: number }[] = [
  { lam: 589, R: 1, m: 4, k: 6 },
  { lam: 632.8, R: 2, m: 5, k: 10 },
  { lam: 546, R: 0.8, m: 3, k: 5 },
  { lam: 500, R: 1.5, m: 10, k: 10 },
  { lam: 450, R: 3, m: 2, k: 8 },
  { lam: 600, R: 1.2, m: 6, k: 4 },
  { lam: 589, R: 0.5, m: 5, k: 15 },
  { lam: 650, R: 2.5, m: 1, k: 9 },
  { lam: 480, R: 1.8, m: 7, k: 5 },
  { lam: 550, R: 4, m: 3, k: 3 },
  { lam: 520, R: 0.6, m: 8, k: 12 },
  { lam: 700, R: 1, m: 4, k: 10 },
];

const ringR = (lam: number, R: number, m: number) => Math.round(Math.sqrt(m * lam * 1e-9 * R) * 1e6) / 1000;

const radiusFromRings: KnowledgePointDef = {
  id: "radius-of-curvature-from-newtons-rings",
  title: t("A radius of curvature from the rings", "由牛顿环求曲率半径"),
  explanation: t(
    `Newton's rings measure the curvature of a lens. The point of contact is never perfect, and dust can lift the lens a little, so rather than use one ring, compare two: the $m$th and the $(m + k)$th dark rings give $r_{m+k}^2 - r_m^2 = k\\lambda R$, so
$$R = \\frac{r_{m+k}^2 - r_m^2}{k\\lambda}.$$
Any constant extra gap cancels in the difference. Lens makers check their surfaces this way against a test glass.

> **Watch out.** Subtract the **squares** of the radii, not the radii, and divide by the number of rings between them, $k$.`,
    `牛顿环可以用来测量透镜的曲率。接触点从来不是理想的，灰尘也可能把透镜稍微垫高，所以不用单个环，而是比较两个环：第 $m$ 个和第 $m + k$ 个暗环满足 $r_{m+k}^2 - r_m^2 = k\\lambda R$，所以
$$R = \\frac{r_{m+k}^2 - r_m^2}{k\\lambda}。$$
任何恒定的附加空隙都在相减时消去。透镜工匠就是这样用样板检验镜面的。

> **注意。** 要相减的是半径的**平方**，不是半径本身；还要除以两环之间的环数 $k$。`,
  ),
  generate(rng) {
    const c = rng.cycle(curveCases);
    const [r1, r2v] = [ringR(c.lam, c.R, c.m), ringR(c.lam, c.R, c.m + c.k)];
    const lam = c.lam * 1e-9;
    const diff = (r2v * r2v - r1 * r1) * 1e-6;
    const R = fq(diff / (c.k * lam));
    return {
      ...quantityProblem({
        prompt: t(
          `Newton's rings are seen by reflection in light of wavelength $${c.lam}\\ \\mathrm{nm}$. The radius of the ${c.m === 1 ? "1st" : c.m === 2 ? "2nd" : c.m === 3 ? "3rd" : `${c.m}th`} dark ring is $${r1}\\ \\mathrm{mm}$ and that of the ${`${c.m + c.k}th`} dark ring is $${r2v}\\ \\mathrm{mm}$. Find the radius of curvature of the lens.`,
          `用波长为 $${c.lam}\\ \\mathrm{nm}$ 的光从反射方向观察牛顿环。第 $${c.m}$ 个暗环的半径为 $${r1}\\ \\mathrm{mm}$，第 $${c.m + c.k}$ 个暗环的半径为 $${r2v}\\ \\mathrm{mm}$。求透镜的曲率半径。`,
        ),
        answer: R,
        unit: "m",
        mistakes: [
          {
            value: fq(diff / lam),
            why: t(
              "$r_{m+k}^2 - r_m^2 = k\\lambda R$: divide by the number of rings between them too.",
              "$r_{m+k}^2 - r_m^2 = k\\lambda R$：还要除以两环之间的环数。",
            ),
          },
          {
            value: fq(((r2v - r1) * 1e-3) ** 2 / (c.k * lam)),
            why: t("Subtract the squares of the radii, not the radii.", "要相减的是半径的平方，不是半径。"),
          },
        ],
        solution: withCheck(
          t(
            `$k = ${c.m + c.k} - ${c.m} = ${c.k}$ and $r_{${c.m + c.k}}^2 - r_{${c.m}}^2 = ${r2v}^2 - ${r1}^2 = ${show(fq(diff * 1e6))}\\ \\mathrm{mm^2}$.\n\n$R = \\frac{${show(fq(diff * 1e6))} \\times 10^{-6}}{${c.k} \\times ${c.lam} \\times 10^{-9}} \\approx ${qty(R, "m")}$.`,
            `$k = ${c.m + c.k} - ${c.m} = ${c.k}$，$r_{${c.m + c.k}}^2 - r_{${c.m}}^2 = ${r2v}^2 - ${r1}^2 = ${show(fq(diff * 1e6))}\\ \\mathrm{mm^2}$。\n\n$R = \\frac{${show(fq(diff * 1e6))} \\times 10^{-6}}{${c.k} \\times ${c.lam} \\times 10^{-9}} \\approx ${qty(R, "m")}$。`,
          ),
          t(
            `With this $R$, $\\sqrt{${c.m}\\lambda R} \\approx ${show(fq(Math.sqrt(c.m * lam * R.toNumber()) * 1000))}\\ \\mathrm{mm}$, matching the ${c.m === 1 ? "first" : "smaller"} ring. ✓`,
            `用这个 $R$，$\\sqrt{${c.m}\\lambda R} \\approx ${show(fq(Math.sqrt(c.m * lam * R.toNumber()) * 1000))}\\ \\mathrm{mm}$，与较小的那个环相符。✓`,
          ),
        ),
      }),
      figure: ringsFigure(),
    };
  },
};

const liquidCases: readonly { readonly r: number; readonly n: number }[] = [
  { r: 2.0, n: 1.33 },
  { r: 1.5, n: 1.47 },
  { r: 3.2, n: 1.33 },
  { r: 2.4, n: 1.6 },
  { r: 1.8, n: 1.25 },
  { r: 2.8, n: 1.4 },
  { r: 1.2, n: 1.33 },
  { r: 2.6, n: 1.5 },
  { r: 3.0, n: 1.36 },
  { r: 1.6, n: 1.62 },
  { r: 2.2, n: 1.45 },
  { r: 4.0, n: 1.33 },
];

const ringsInLiquid: KnowledgePointDef = {
  id: "newtons-rings-with-a-liquid",
  title: t("Newton's rings with a liquid in the gap", "空隙中充满液体时的牛顿环"),
  explanation: t(
    `Fill the gap with a liquid of index $n$, less than that of the glass, and the wavelength in the gap becomes $\\frac{\\lambda}{n}$. The same reflection shifts apply, so the dark rings are at $2nt = m\\lambda$:
$$r_m = \\sqrt{\\frac{m\\lambda R}{n}}, \\qquad r_{\\text{liquid}} = \\frac{r_{\\text{air}}}{\\sqrt{n}}.$$
Every ring shrinks by the factor $\\sqrt{n}$, which is one way to measure the index of a few drops of liquid.

> **Watch out.** The radius goes as $\\frac{1}{\\sqrt{n}}$, not $\\frac{1}{n}$: it is $r^2$ that is inversely proportional to $n$.`,
    `在空隙中充满折射率为 $n$（小于玻璃）的液体，空隙中的波长变为 $\\frac{\\lambda}{n}$。反射时的相位突变不变，所以暗环在 $2nt = m\\lambda$ 处：
$$r_m = \\sqrt{\\frac{m\\lambda R}{n}}，\\qquad r_{\\text{液}} = \\frac{r_{\\text{空气}}}{\\sqrt{n}}。$$
每个环都缩小为原来的 $\\frac{1}{\\sqrt{n}}$；这是测量几滴液体折射率的一种方法。

> **注意。** 半径与 $\\frac{1}{\\sqrt{n}}$ 成正比，而不是 $\\frac{1}{n}$：与 $n$ 成反比的是 $r^2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(liquidCases);
    const r = fq(c.r / Math.sqrt(c.n));
    return {
      ...quantityProblem({
        prompt: t(
          `In air, a certain dark Newton's ring has a radius of $${c.r}\\ \\mathrm{mm}$. The gap between the lens and the plate is then filled with a liquid of refractive index $${c.n}$. What is the radius of the same ring now?`,
          `在空气中，某个牛顿暗环的半径为 $${c.r}\\ \\mathrm{mm}$。然后在透镜与平板之间的空隙中充满折射率为 $${c.n}$ 的液体。同一个暗环现在的半径是多少？`,
        ),
        answer: r,
        unit: "mm",
        mistakes: [
          {
            value: fq(c.r / c.n),
            why: t(
              "$r^2$ is inversely proportional to $n$, so $r$ goes as $\\frac{1}{\\sqrt{n}}$.",
              "$r^2$ 与 $n$ 成反比，所以 $r$ 与 $\\frac{1}{\\sqrt{n}}$ 成正比。",
            ),
          },
          {
            value: fq(c.r * Math.sqrt(c.n)),
            why: t("The wavelength in the liquid is shorter, so the rings shrink.", "液体中的波长较短，所以环变小。"),
          },
        ],
        solution: withCheck(
          t(
            `$r_{\\text{liquid}} = \\frac{r_{\\text{air}}}{\\sqrt{n}} = \\frac{${c.r}}{\\sqrt{${c.n}}} \\approx ${qty(r, "mm")}$.`,
            `$r_{\\text{液}} = \\frac{r_{\\text{空气}}}{\\sqrt{n}} = \\frac{${c.r}}{\\sqrt{${c.n}}} \\approx ${qty(r, "mm")}$。`,
          ),
          t(
            `$\\left(\\frac{${c.r}}{${show(r)}}\\right)^2 \\approx ${show(fq((c.r / r.toNumber()) ** 2))} = n$: the ring's area shrinks by the factor $n$. ✓`,
            `$\\left(\\frac{${c.r}}{${show(r)}}\\right)^2 \\approx ${show(fq((c.r / r.toNumber()) ** 2))} = n$：环所围面积缩小为 $\\frac{1}{n}$。✓`,
          ),
        ),
      }),
      figure: ringsFigure(),
    };
  },
};

/** newtonsRings is the topic of Newton's rings: their radii, the radius of curvature they measure, and rings in a liquid. */
export const newtonsRings: TopicDef = {
  id: "newtons-rings",
  title: t("Newton's Rings", "牛顿环"),
  summary: t(
    "Find the radii of Newton's dark rings, a lens's radius of curvature from two rings, and the rings with a liquid in the gap.",
    "求牛顿暗环的半径，由两个环求透镜的曲率半径，以及空隙中充满液体时的环。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-film-interference"],
  encompasses: [],
  intro: t(
    `Lay a curved lens on a flat sheet of glass and look down in the light of a lamp: a set of dark and bright rings appears around the point of contact. They are interference in the thin wedge of air, and they measure the curve of the lens to a fraction of a wavelength.`,
    `把一块凸透镜放在平板玻璃上，在灯光下俯视，接触点周围会出现一组明暗相间的圆环。它们是薄空气层中的干涉，能以不到一个波长的精度测出透镜的弯曲程度。`,
  ),
  knowledgePoints: [ringRadius, radiusFromRings, ringsInLiquid],
};

// Single-slit diffraction minima

const darkCases: readonly { readonly lam: number; readonly a: number; readonly m: number }[] = [
  { lam: 600, a: 5, m: 1 },
  { lam: 500, a: 2, m: 2 },
  { lam: 633, a: 10, m: 3 },
  { lam: 450, a: 3, m: 1 },
  { lam: 550, a: 4, m: 2 },
  { lam: 700, a: 6, m: 1 },
  { lam: 480, a: 1.5, m: 1 },
  { lam: 589, a: 8, m: 4 },
  { lam: 650, a: 2.6, m: 1 },
  { lam: 400, a: 1.2, m: 2 },
  { lam: 520, a: 20, m: 5 },
  { lam: 633, a: 3, m: 4 },
];

const ordinal = (m: number) => (m === 1 ? "first" : m === 2 ? "second" : m === 3 ? "third" : m === 4 ? "fourth" : "fifth");

const darkFringe: KnowledgePointDef = {
  id: "angle-of-a-dark-fringe-of-a-single-slit",
  title: t("The angle of a dark fringe of a single slit", "单缝暗纹的角位置"),
  explanation: t(
    `Light through a slit of width $a$ spreads into a broad central maximum with weaker side fringes. Divide the slit into two halves: at the angle where light from the top of each half is half a wavelength behind light from the bottom, the halves cancel pair by pair. The dark fringes are at
$$a\\sin\\theta = m\\lambda, \\qquad m = \\pm 1, \\pm 2, \\ldots$$
A narrower slit spreads the light more.

> **Watch out.** This is the condition for **dark** fringes, and $m = 0$ is not one: the centre is bright. It looks like the double-slit bright-fringe rule, but $a$ is the width of one slit.`,
    `光通过宽 $a$ 的单缝后，展开为一条很宽的中央亮纹和较弱的两侧条纹。把单缝分成上下两半：在某个角度上，每半顶部的光比底部落后半个波长，两半的光逐对抵消。暗纹位于
$$a\\sin\\theta = m\\lambda，\\qquad m = \\pm 1, \\pm 2, \\ldots$$
缝越窄，光展开得越宽。

> **注意。** 这是**暗**纹的条件，$m = 0$ 不在其中：中心是亮的。它看起来像双缝的亮纹公式，但这里的 $a$ 是单缝的宽度。`,
  ),
  generate(rng) {
    const c = rng.cycle(darkCases);
    const s = (c.m * c.lam * 1e-3) / c.a;
    const th = fq(todeg(Math.asin(s)));
    const half = ((c.m + 0.5) * c.lam * 1e-3) / c.a;
    return quantityProblem({
      prompt: t(
        `Light of wavelength $${c.lam}\\ \\mathrm{nm}$ passes through a single slit $${c.a}\\ \\mu\\mathrm{m}$ wide. At what angle from the centre is the ${ordinal(c.m)} dark fringe?`,
        `波长为 $${c.lam}\\ \\mathrm{nm}$ 的光通过宽 $${c.a}\\ \\mu\\mathrm{m}$ 的单缝。第 $${c.m}$ 级暗纹偏离中心的角度是多少？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        ...(half < 1
          ? [
              {
                value: fq(todeg(Math.asin(half))),
                why: t(
                  "$a\\sin\\theta = m\\lambda$ gives the dark fringes; $(m + \\frac{1}{2})\\lambda$ is roughly where the side maxima are.",
                  "$a\\sin\\theta = m\\lambda$ 给出暗纹；$(m + \\frac{1}{2})\\lambda$ 大致是两侧亮纹的位置。",
                ),
              },
            ]
          : []),
        {
          value: fq(todeg(Math.asin(s / 2))),
          why: t(
            "The halves of the slit cancel when the edges differ by $m\\lambda$: $a\\sin\\theta = m\\lambda$.",
            "单缝两边缘的光程差为 $m\\lambda$ 时两半抵消：$a\\sin\\theta = m\\lambda$。",
          ),
        },
        {
          value: fq(s),
          why: t(
            "$\\frac{m\\lambda}{a}$ is $\\sin\\theta$; take the arcsine to get the angle in degrees.",
            "$\\frac{m\\lambda}{a}$ 是 $\\sin\\theta$；取反正弦才得到以度为单位的角。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\sin\\theta = \\frac{m\\lambda}{a} = \\frac{${c.m} \\times ${c.lam} \\times 10^{-9}}{${c.a} \\times 10^{-6}} = ${show(fq(s))}$, so $\\theta \\approx ${qty(th, "°")}$.`,
          `$\\sin\\theta = \\frac{m\\lambda}{a} = \\frac{${c.m} \\times ${c.lam} \\times 10^{-9}}{${c.a} \\times 10^{-6}} = ${show(fq(s))}$，所以 $\\theta \\approx ${qty(th, "°")}$。`,
        ),
        t(
          `At this angle the two edges of the slit differ in path by $a\\sin\\theta = ${show(fq(c.m * c.lam))}\\ \\mathrm{nm} = ${c.m}\\lambda$. ✓`,
          `在这个角度上，单缝两边缘的光程差为 $a\\sin\\theta = ${show(fq(c.m * c.lam))}\\ \\mathrm{nm} = ${c.m}\\lambda$。✓`,
        ),
      ),
    });
  },
};

const widthCases: readonly { readonly lam: number; readonly a: number; readonly L: number }[] = [
  { lam: 633, a: 0.1, L: 2 },
  { lam: 500, a: 0.2, L: 1.5 },
  { lam: 589, a: 0.05, L: 1 },
  { lam: 450, a: 0.15, L: 3 },
  { lam: 700, a: 0.08, L: 1.2 },
  { lam: 550, a: 0.25, L: 2.5 },
  { lam: 480, a: 0.12, L: 2 },
  { lam: 650, a: 0.04, L: 0.8 },
  { lam: 530, a: 0.3, L: 4 },
  { lam: 600, a: 0.06, L: 1.5 },
  { lam: 405, a: 0.1, L: 2.2 },
  { lam: 633, a: 0.5, L: 5 },
];

const centralWidth: KnowledgePointDef = {
  id: "width-of-the-central-maximum",
  title: t("The width of the central maximum", "中央亮纹的宽度"),
  explanation: t(
    `On a screen a distance $L$ away, the first dark fringes on either side are at $y = \\pm L\\tan\\theta \\approx \\pm\\frac{L\\lambda}{a}$ for small angles. The central maximum fills the space between them, so its width is
$$w = \\frac{2L\\lambda}{a},$$
twice the width of each side fringe. Halving the slit doubles the width of the central maximum.

> **Watch out.** The central maximum runs from the first minimum on one side to the first on the other: $2\\frac{L\\lambda}{a}$, not $\\frac{L\\lambda}{a}$.`,
    `在距离为 $L$ 的屏上，两侧第一条暗纹位于 $y = \\pm L\\tan\\theta \\approx \\pm\\frac{L\\lambda}{a}$（小角度）。中央亮纹占据两者之间，宽度为
$$w = \\frac{2L\\lambda}{a}，$$
是每条侧亮纹宽度的两倍。缝宽减半，中央亮纹宽度加倍。

> **注意。** 中央亮纹从一侧的第一条暗纹延伸到另一侧的第一条暗纹：宽度是 $2\\frac{L\\lambda}{a}$，不是 $\\frac{L\\lambda}{a}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(widthCases);
    const one = (c.L * c.lam * 1e-9) / (c.a * 1e-3);
    const w = fq(2 * one * 1000);
    return quantityProblem({
      prompt: t(
        `Light of wavelength $${c.lam}\\ \\mathrm{nm}$ passes through a slit $${c.a}\\ \\mathrm{mm}$ wide onto a screen $${c.L}\\ \\mathrm{m}$ away. Find the width of the central bright maximum on the screen, in millimetres.`,
        `波长为 $${c.lam}\\ \\mathrm{nm}$ 的光通过宽 $${c.a}\\ \\mathrm{mm}$ 的单缝，照到 $${c.L}\\ \\mathrm{m}$ 外的屏上。求屏上中央亮纹的宽度（以毫米为单位）。`,
      ),
      answer: w,
      unit: "mm",
      mistakes: [
        {
          value: fq(one * 1000),
          why: t(
            "That is the distance from the centre to the first dark fringe; the maximum spreads to both sides.",
            "这是中心到第一条暗纹的距离；亮纹向两侧展开。",
          ),
        },
        {
          value: fq(4 * one * 1000),
          why: t(
            "The central maximum ends at the first dark fringe on each side, not the second.",
            "中央亮纹两端是两侧的第一条暗纹，不是第二条。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The first minima are at $y = \\frac{L\\lambda}{a} = \\frac{${c.L} \\times ${c.lam} \\times 10^{-9}}{${c.a} \\times 10^{-3}} = ${show(fq(one * 1000))}\\ \\mathrm{mm}$ either side, so $w = 2y \\approx ${qty(w, "mm")}$.`,
          `第一级暗纹在两侧 $y = \\frac{L\\lambda}{a} = \\frac{${c.L} \\times ${c.lam} \\times 10^{-9}}{${c.a} \\times 10^{-3}} = ${show(fq(one * 1000))}\\ \\mathrm{mm}$ 处，所以 $w = 2y \\approx ${qty(w, "mm")}$。`,
        ),
        t(
          `$\\frac{\\lambda}{a} = ${show(fq((c.lam * 1e-6) / c.a))}$ rad is small, so $\\tan\\theta \\approx \\sin\\theta$ holds. ✓`,
          `$\\frac{\\lambda}{a} = ${show(fq((c.lam * 1e-6) / c.a))}$ rad 很小，所以 $\\tan\\theta \\approx \\sin\\theta$ 成立。✓`,
        ),
      ),
    });
  },
};

const missingCases: readonly { readonly d: number; readonly a: number }[] = [
  { d: 40, a: 10 },
  { d: 36, a: 12 },
  { d: 50, a: 10 },
  { d: 16, a: 8 },
  { d: 30, a: 5 },
  { d: 25, a: 10 },
  { d: 35, a: 10 },
  { d: 18, a: 4 },
  { d: 70, a: 10 },
  { d: 12, a: 8 },
  { d: 40, a: 5 },
  { d: 22, a: 4 },
];

const fringesInside: KnowledgePointDef = {
  id: "interference-fringes-inside-the-central-maximum",
  title: t("Double-slit fringes inside the central maximum", "中央衍射亮纹内的双缝条纹"),
  explanation: t(
    `Real double slits have width. The pattern is the two-slit fringes, at $d\\sin\\theta = m\\lambda$, inside the single-slit envelope, whose first minimum is at $a\\sin\\theta = \\lambda$. So the central maximum holds the fringes with $|m| < \\frac{d}{a}$.

If $\\frac{d}{a}$ is a whole number, the fringe $m = \\frac{d}{a}$ falls exactly on the diffraction minimum and is **missing**. So the count is:
- $2\\frac{d}{a} - 1$ fringes when $\\frac{d}{a}$ is a whole number;
- $2\\lfloor\\frac{d}{a}\\rfloor + 1$ otherwise.

> **Watch out.** Count both sides and the centre, and do not count a fringe that lands on the diffraction minimum.`,
    `实际的双缝有宽度。图样是位于 $d\\sin\\theta = m\\lambda$ 的双缝干涉条纹，外面套着单缝衍射的包络，包络的第一级暗纹在 $a\\sin\\theta = \\lambda$ 处。所以中央亮纹内包含 $|m| < \\frac{d}{a}$ 的条纹。

如果 $\\frac{d}{a}$ 是整数，第 $m = \\frac{d}{a}$ 级条纹恰好落在衍射暗纹上而**缺级**。所以条纹数为：
- $\\frac{d}{a}$ 为整数时，$2\\frac{d}{a} - 1$ 条；
- 否则为 $2\\lfloor\\frac{d}{a}\\rfloor + 1$ 条。

> **注意。** 要数两侧和中央，并且不要数落在衍射暗纹上的那一级。`,
  ),
  generate(rng) {
    const c = rng.cycle(missingCases);
    const r = c.d / c.a;
    const whole = Number.isInteger(r);
    const fl = Math.floor(r);
    const n = whole ? 2 * r - 1 : 2 * fl + 1;
    return quantityProblem({
      prompt: t(
        `Two slits, each $${c.a}\\ \\mu\\mathrm{m}$ wide, have their centres $${c.d}\\ \\mu\\mathrm{m}$ apart. How many bright interference fringes lie within the central maximum of the diffraction pattern?`,
        `两条缝各宽 $${c.a}\\ \\mu\\mathrm{m}$，缝中心相距 $${c.d}\\ \\mu\\mathrm{m}$。衍射图样的中央亮纹内有多少条干涉亮纹？`,
      ),
      answer: Q.of(n),
      unit: "",
      mistakes: whole
        ? [
            {
              value: Q.of(2 * r + 1),
              why: t(
                `The fringe $m = ${r}$ falls on the first diffraction minimum and is missing.`,
                `第 $m = ${r}$ 级条纹落在第一级衍射暗纹上，缺级。`,
              ),
            },
            {
              value: Q.of(r - 1),
              why: t("Count the fringes on both sides of the centre, and the central one.", "要数中心两侧的条纹以及中央条纹。"),
            },
          ]
        : [
            {
              value: Q.of(2 * fl - 1),
              why: t(
                `Only a whole-number $\\frac{d}{a}$ makes a fringe vanish; here $m = \\pm${fl}$ is still inside.`,
                `只有 $\\frac{d}{a}$ 为整数时才缺级；这里 $m = \\pm${fl}$ 仍在中央亮纹内。`,
              ),
            },
            {
              value: Q.of(fl),
              why: t("Count the fringes on both sides of the centre, and the central one.", "要数中心两侧的条纹以及中央条纹。"),
            },
          ],
      solution: withCheck(
        whole
          ? t(
              `$\\frac{d}{a} = \\frac{${c.d}}{${c.a}} = ${r}$, a whole number, so $m = \\pm${r}$ is missing and the central maximum holds $m = 0, \\pm 1, \\ldots, \\pm ${r - 1}$: $${n}$ fringes.`,
              `$\\frac{d}{a} = \\frac{${c.d}}{${c.a}} = ${r}$，是整数，所以 $m = \\pm${r}$ 缺级，中央亮纹内有 $m = 0, \\pm 1, \\ldots, \\pm ${r - 1}$：共 $${n}$ 条。`,
            )
          : t(
              `$\\frac{d}{a} = \\frac{${c.d}}{${c.a}} = ${r}$, so the fringes with $|m| \\le ${fl}$ lie inside: $2 \\times ${fl} + 1 = ${n}$.`,
              `$\\frac{d}{a} = \\frac{${c.d}}{${c.a}} = ${r}$，所以 $|m| \\le ${fl}$ 的条纹在内：$2 \\times ${fl} + 1 = ${n}$ 条。`,
            ),
        t(
          `The last fringe counted, $m = ${whole ? r - 1 : fl}$, is at $\\sin\\theta = ${show(fq((whole ? r - 1 : fl) / c.d))}\\lambda/\\mu\\mathrm{m}$, inside the first minimum at $${show(fq(1 / c.a))}\\lambda/\\mu\\mathrm{m}$. ✓`,
          `数到的最后一级 $m = ${whole ? r - 1 : fl}$ 位于 $\\sin\\theta = ${show(fq((whole ? r - 1 : fl) / c.d))}\\lambda/\\mu\\mathrm{m}$，在第一级暗纹 $${show(fq(1 / c.a))}\\lambda/\\mu\\mathrm{m}$ 之内。✓`,
        ),
      ),
    });
  },
};

/** singleSlitDiffractionMinima is the topic of the dark fringes of a single slit and the double-slit fringes inside its central maximum. */
export const singleSlitDiffractionMinima: TopicDef = {
  id: "single-slit-diffraction-minima",
  title: t("Single-Slit Diffraction", "单缝衍射"),
  summary: t(
    "Find the angles of a single slit's dark fringes, the width of its central maximum, and how many double-slit fringes fit inside it.",
    "求单缝暗纹的角位置、中央亮纹的宽度，以及其中容纳的双缝干涉条纹数。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["diffraction-of-light"],
  encompasses: [],
  intro: t(
    `Light through one narrow slit does not make a sharp line on a screen but a broad bright band with fainter fringes beside it. Treating the slit as many sources side by side shows where the light cancels.`,
    `光通过一条窄缝后，屏上不是一条清晰的细线，而是一条宽亮带，两侧还有较暗的条纹。把单缝看作许多并排的光源，就能找出光互相抵消的位置。`,
  ),
  knowledgePoints: [darkFringe, centralWidth, fringesInside],
};

// Interference from many slits

const countSlitCases: readonly { readonly N: number; readonly minima: boolean }[] = [
  { N: 3, minima: true },
  { N: 4, minima: false },
  { N: 5, minima: true },
  { N: 6, minima: false },
  { N: 8, minima: true },
  { N: 10, minima: false },
  { N: 4, minima: true },
  { N: 7, minima: false },
  { N: 12, minima: true },
  { N: 5, minima: false },
  { N: 9, minima: true },
  { N: 20, minima: false },
];

const slitsExplain = t(
  `With $N$ equally spaced slits, the **principal maxima** are where all the waves are in step, $d\\sin\\theta = m\\lambda$, as for two slits. Between two principal maxima the $N$ phasors close into polygons $N - 1$ times, giving $N - 1$ **minima**, and between those minima lie $N - 2$ weak **secondary maxima**. More slits make the principal maxima taller and narrower: that is why a grating gives sharp lines.`,
  `对 $N$ 条等间距的缝，**主极大**在所有波同相处，即 $d\\sin\\theta = m\\lambda$，与双缝相同。在两个主极大之间，$N$ 个相量有 $N - 1$ 次首尾相接成闭合多边形，给出 $N - 1$ 个**极小**；这些极小之间有 $N - 2$ 个较弱的**次极大**。缝越多，主极大越高越窄：这就是光栅给出锐利谱线的原因。`,
);

const slitCounts: KnowledgePointDef = {
  id: "minima-and-secondary-maxima-of-many-slits",
  title: t("Minima and secondary maxima between principal maxima", "主极大之间的极小和次极大"),
  explanation: t(
    `${slitsExplain.en}

> **Watch out.** $N - 1$ minima but $N - 2$ secondary maxima: two slits have one minimum and no secondary maximum between their bright fringes.`,
    `${slitsExplain["zh-CN"]}

> **注意。** 极小有 $N - 1$ 个，次极大有 $N - 2$ 个：双缝在相邻亮纹之间有一个极小，没有次极大。`,
  ),
  generate(rng) {
    const c = rng.cycle(countSlitCases);
    const n = c.minima ? c.N - 1 : c.N - 2;
    return quantityProblem({
      prompt: c.minima
        ? t(
            `Light falls on $${c.N}$ equally spaced narrow slits. How many minima of zero intensity lie between two neighbouring principal maxima?`,
            `光照射到 $${c.N}$ 条等间距的窄缝上。相邻两个主极大之间有多少个强度为零的极小？`,
          )
        : t(
            `Light falls on $${c.N}$ equally spaced narrow slits. How many secondary maxima lie between two neighbouring principal maxima?`,
            `光照射到 $${c.N}$ 条等间距的窄缝上。相邻两个主极大之间有多少个次极大？`,
          ),
      answer: Q.of(n),
      unit: "",
      mistakes: [
        {
          value: Q.of(c.minima ? c.N - 2 : c.N - 1),
          why: c.minima
            ? t(
                "$N - 2$ is the number of secondary maxima; there is one more minimum than that.",
                "$N - 2$ 是次极大的个数；极小比它多一个。",
              )
            : t(
                "$N - 1$ is the number of minima; the secondary maxima lie between them, one fewer.",
                "$N - 1$ 是极小的个数；次极大在它们之间，少一个。",
              ),
        },
        {
          value: Q.of(c.N),
          why: t(
            "Between two principal maxima the phasors close $N - 1$ times, not $N$.",
            "两个主极大之间相量闭合 $N - 1$ 次，不是 $N$ 次。",
          ),
        },
      ],
      solution: withCheck(
        c.minima
          ? t(
              `With $N = ${c.N}$ slits there are $N - 1 = ${n}$ minima between neighbouring principal maxima.`,
              `$N = ${c.N}$ 条缝时，相邻主极大之间有 $N - 1 = ${n}$ 个极小。`,
            )
          : t(
              `With $N = ${c.N}$ slits there are $N - 2 = ${n}$ secondary maxima between neighbouring principal maxima.`,
              `$N = ${c.N}$ 条缝时，相邻主极大之间有 $N - 2 = ${n}$ 个次极大。`,
            ),
        t(
          `${c.N - 1} minima leave ${c.N - 2} gaps between them, each holding one secondary maximum. ✓`,
          `${c.N - 1} 个极小之间有 ${c.N - 2} 个间隔，每个间隔中有一个次极大。✓`,
        ),
      ),
    });
  },
};

const peakCases: readonly { readonly I1: number; readonly N: number }[] = [
  { I1: 0.5, N: 2 },
  { I1: 0.2, N: 3 },
  { I1: 1.5, N: 4 },
  { I1: 0.08, N: 10 },
  { I1: 0.3, N: 5 },
  { I1: 2, N: 3 },
  { I1: 0.05, N: 20 },
  { I1: 0.12, N: 6 },
  { I1: 1, N: 8 },
  { I1: 0.4, N: 7 },
  { I1: 0.025, N: 40 },
  { I1: 0.6, N: 4 },
];

const peakIntensity: KnowledgePointDef = {
  id: "intensity-of-a-principal-maximum",
  title: t("The intensity of a principal maximum", "主极大的强度"),
  explanation: t(
    `${slitsExplain.en}

At a principal maximum the $N$ waves arrive in step, so their **amplitudes** add: $NE_1$. Intensity goes as amplitude squared, so
$$I_{\\max} = N^2 I_1,$$
where $I_1$ is the intensity one slit alone gives there. The energy is not created: it is taken from the dark regions between.

> **Watch out.** Add amplitudes, then square: $N$ slits in step give $N^2$ times the intensity of one, not $N$ times.`,
    `${slitsExplain["zh-CN"]}

在主极大处 $N$ 列波同相到达，所以**振幅**相加：$NE_1$。强度与振幅的平方成正比，所以
$$I_{\\max} = N^2 I_1，$$
其中 $I_1$ 是单缝单独在该处产生的强度。能量并非凭空产生：它是从其间的暗区转移来的。

> **注意。** 先把振幅相加再平方：$N$ 条同相的缝产生单缝强度的 $N^2$ 倍，而不是 $N$ 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(peakCases);
    const I = fq(c.N * c.N * c.I1);
    return quantityProblem({
      prompt: t(
        `With only one slit open, the light reaching a point on a distant screen has an intensity of $${c.I1}\\ \\mathrm{mW/m^2}$. With all $${c.N}$ equally spaced slits open, the point is at a principal maximum. What is the intensity there now?`,
        `只打开一条缝时，到达远处屏上某点的光强为 $${c.I1}\\ \\mathrm{mW/m^2}$。打开全部 $${c.N}$ 条等间距的缝时，该点是主极大。此时该点的光强是多少？`,
      ),
      answer: I,
      unit: "mW/m^2",
      mistakes: [
        {
          value: fq(c.N * c.I1),
          why: t(
            "In step, the amplitudes add, and intensity goes as amplitude squared: $N^2I_1$.",
            "同相时振幅相加，强度与振幅平方成正比：$N^2I_1$。",
          ),
        },
        {
          value: fq(c.I1),
          why: t("The waves from all the slits arrive in step and reinforce each other.", "各缝的光同相到达，互相加强。"),
        },
      ],
      solution: withCheck(
        t(
          `$I = N^2 I_1 = ${c.N}^2 \\times ${c.I1} = ${qty(I, "mW/m^2")}$.`,
          `$I = N^2 I_1 = ${c.N}^2 \\times ${c.I1} = ${qty(I, "mW/m^2")}$。`,
        ),
        t(
          `The amplitude is $${c.N}$ times one slit's, and $${c.N}^2 = ${c.N * c.N}$; the average over the screen is only $N$ times larger, since the maxima are narrower. ✓`,
          `振幅是单缝的 $${c.N}$ 倍，$${c.N}^2 = ${c.N * c.N}$；而整个屏上的平均强度只增大 $N$ 倍，因为主极大变窄了。✓`,
        ),
      ),
    });
  },
};

const sharpCases: readonly { readonly lam: number; readonly d: number; readonly N: number }[] = [
  { lam: 600, d: 2, N: 500 },
  { lam: 500, d: 5, N: 100 },
  { lam: 633, d: 10, N: 4 },
  { lam: 450, d: 1.5, N: 300 },
  { lam: 550, d: 20, N: 6 },
  { lam: 700, d: 3, N: 200 },
  { lam: 480, d: 4, N: 50 },
  { lam: 589, d: 1.6, N: 1000 },
  { lam: 650, d: 25, N: 8 },
  { lam: 400, d: 2.5, N: 80 },
  { lam: 520, d: 8, N: 25 },
  { lam: 633, d: 50, N: 5 },
];

const peakWidth: KnowledgePointDef = {
  id: "angular-width-of-a-principal-maximum",
  title: t("The angular width of a principal maximum", "主极大的角宽度"),
  explanation: t(
    `${slitsExplain.en}

The first minimum beside the central principal maximum comes where the path difference between the first and the last of the $N$ slits is one wavelength: $Nd\\sin\\theta = \\lambda$. So the angle from the centre of the maximum to that minimum, its **half-width**, is
$$\\Delta\\theta \\approx \\frac{\\lambda}{Nd}.$$
Doubling the number of slits halves the width of every principal maximum, though they stay where they were.

> **Watch out.** It is $\\frac{\\lambda}{Nd}$, not $\\frac{\\lambda}{d}$: the spacing $d$ sets where the maxima are, the whole width $Nd$ sets how sharp they are.`,
    `${slitsExplain["zh-CN"]}

中央主极大旁的第一个极小出现在第一条缝与第 $N$ 条缝的光程差为一个波长处：$Nd\\sin\\theta = \\lambda$。所以从主极大中心到该极小的角度，即**半角宽度**，为
$$\\Delta\\theta \\approx \\frac{\\lambda}{Nd}。$$
缝数加倍，每个主极大的宽度减半，而它们的位置不变。

> **注意。** 是 $\\frac{\\lambda}{Nd}$，不是 $\\frac{\\lambda}{d}$：间距 $d$ 决定主极大的位置，总宽度 $Nd$ 决定它们的锐利程度。`,
  ),
  generate(rng) {
    const c = rng.cycle(sharpCases);
    const w = fq((c.lam * 1e-3) / (c.N * c.d));
    return quantityProblem({
      prompt: t(
        `Light of wavelength $${c.lam}\\ \\mathrm{nm}$ falls on $${c.N}$ slits with spacing $${c.d}\\ \\mu\\mathrm{m}$. Find the angle from the centre of the central principal maximum to the first minimum beside it, in radians.`,
        `波长为 $${c.lam}\\ \\mathrm{nm}$ 的光照射到间距为 $${c.d}\\ \\mu\\mathrm{m}$ 的 $${c.N}$ 条缝上。求中央主极大中心到其旁第一个极小的角度（以弧度为单位）。`,
      ),
      answer: w,
      unit: "rad",
      mistakes: [
        {
          value: fq((c.lam * 1e-3) / c.d),
          why: t(
            "$\\frac{\\lambda}{d}$ is the spacing of the principal maxima; their width is $\\frac{\\lambda}{Nd}$.",
            "$\\frac{\\lambda}{d}$ 是主极大的间隔；它们的宽度是 $\\frac{\\lambda}{Nd}$。",
          ),
        },
        {
          value: fq((2 * c.lam * 1e-3) / (c.N * c.d)),
          why: t(
            "$\\frac{2\\lambda}{Nd}$ is the full width, from minimum to minimum; the question asks from the centre.",
            "$\\frac{2\\lambda}{Nd}$ 是两个极小之间的全宽度；题目问的是从中心量起。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\Delta\\theta = \\frac{\\lambda}{Nd} = \\frac{${c.lam} \\times 10^{-9}}{${c.N} \\times ${c.d} \\times 10^{-6}}\\ \\mathrm{rad} \\approx ${qty(w, "rad")}$.`,
          `$\\Delta\\theta = \\frac{\\lambda}{Nd} = \\frac{${c.lam} \\times 10^{-9}}{${c.N} \\times ${c.d} \\times 10^{-6}}\\ \\mathrm{rad} \\approx ${qty(w, "rad")}$。`,
        ),
        t(
          `The next principal maximum is at about $\\frac{\\lambda}{d} = ${show(fq((c.lam * 1e-3) / c.d))}\\ \\mathrm{rad}$, $${c.N}$ times farther: the ${c.N - 1} minima fit between. ✓`,
          `下一个主极大约在 $\\frac{\\lambda}{d} = ${show(fq((c.lam * 1e-3) / c.d))}\\ \\mathrm{rad}$ 处，远 $${c.N}$ 倍：其间正好容纳 ${c.N - 1} 个极小。✓`,
        ),
      ),
    });
  },
};

/** multipleSlitInterference is the topic of the pattern of N slits: its minima and secondary maxima, and the height and width of its principal maxima. */
export const multipleSlitInterference: TopicDef = {
  id: "multiple-slit-interference",
  title: t("Interference from Many Slits", "多缝干涉"),
  summary: t(
    "Count the minima and secondary maxima of N slits, and find the intensity and the angular width of a principal maximum.",
    "求 N 缝干涉主极大之间的极小和次极大个数，以及主极大的强度和角宽度。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["double-slit-interference"],
  encompasses: [],
  intro: t(
    `Add a third slit, a fourth, a thousandth, and the bright fringes stay where two slits put them but grow taller and narrower, with faint fringes between. This is how a diffraction grating sorts colours so sharply.`,
    `加上第三条、第四条乃至第一千条缝，亮纹的位置仍与双缝相同，但变得更高更窄，其间出现微弱的条纹。衍射光栅正是这样把颜色分得如此清晰。`,
  ),
  knowledgePoints: [slitCounts, peakIntensity, peakWidth],
};

// Resolution and the Rayleigh criterion

const angleCases: readonly { readonly lam: number; readonly lamT: string; readonly D: number; readonly DT: string }[] = [
  { lam: 550e-9, lamT: "550\\ \\mathrm{nm}", D: 3e-3, DT: "3\\ \\mathrm{mm}" },
  { lam: 550e-9, lamT: "550\\ \\mathrm{nm}", D: 2.4, DT: "2.4\\ \\mathrm{m}" },
  { lam: 500e-9, lamT: "500\\ \\mathrm{nm}", D: 0.1, DT: "10\\ \\mathrm{cm}" },
  { lam: 633e-9, lamT: "633\\ \\mathrm{nm}", D: 2e-3, DT: "2\\ \\mathrm{mm}" },
  { lam: 0.21, lamT: "21\\ \\mathrm{cm}", D: 100, DT: "100\\ \\mathrm{m}" },
  { lam: 450e-9, lamT: "450\\ \\mathrm{nm}", D: 8e-3, DT: "8\\ \\mathrm{mm}" },
  { lam: 600e-9, lamT: "600\\ \\mathrm{nm}", D: 0.2, DT: "20\\ \\mathrm{cm}" },
  { lam: 1e-3, lamT: "1\\ \\mathrm{mm}", D: 12, DT: "12\\ \\mathrm{m}" },
  { lam: 700e-9, lamT: "700\\ \\mathrm{nm}", D: 5e-3, DT: "5\\ \\mathrm{mm}" },
  { lam: 500e-9, lamT: "500\\ \\mathrm{nm}", D: 10, DT: "10\\ \\mathrm{m}" },
  { lam: 0.03, lamT: "3\\ \\mathrm{cm}", D: 70, DT: "70\\ \\mathrm{m}" },
  { lam: 589e-9, lamT: "589\\ \\mathrm{nm}", D: 25e-3, DT: "25\\ \\mathrm{mm}" },
];

const rayleighExplain = t(
  `A circular aperture of diameter $D$, the pupil of an eye or the objective of a telescope, turns each point of light into a small diffraction disc, whose first dark ring is at
$$\\theta = 1.22\\frac{\\lambda}{D}.$$
By the **Rayleigh criterion**, two points are just resolved when the centre of one disc falls on the first dark ring of the other: their angular separation is $\\theta_{\\min} = 1.22\\frac{\\lambda}{D}$, in radians. A larger aperture or a shorter wavelength sees finer detail.`,
  `直径为 $D$ 的圆孔（眼睛的瞳孔或望远镜的物镜）把每个光点变成一个小衍射斑，其第一暗环位于
$$\\theta = 1.22\\frac{\\lambda}{D}。$$
按**瑞利判据**，一个斑的中心恰好落在另一个斑的第一暗环上时，两点恰好能分辨：它们的角距离为 $\\theta_{\\min} = 1.22\\frac{\\lambda}{D}$（弧度）。孔径越大或波长越短，能看清的细节越精细。`,
);

const rayleighWatch = t(
  `> **Watch out.** The factor $1.22$ belongs to a **circular** aperture (a slit has $1$), and the angle comes out in radians.`,
  `> **注意。** 因子 $1.22$ 属于**圆形**孔径（单缝为 $1$），算出的角以弧度为单位。`,
);

const smallestAngle: KnowledgePointDef = {
  id: "smallest-angle-resolved-by-an-aperture",
  title: t("The smallest angle an aperture resolves", "圆孔的最小分辨角"),
  explanation: t(`${rayleighExplain.en}\n\n${rayleighWatch.en}`, `${rayleighExplain["zh-CN"]}\n\n${rayleighWatch["zh-CN"]}`),
  generate(rng) {
    const c = rng.cycle(angleCases);
    const th = 1.22 * (c.lam / c.D);
    const ans = fq(th);
    return quantityProblem({
      prompt: t(
        `By the Rayleigh criterion, what is the smallest angular separation that a circular aperture of diameter $${c.DT}$ can resolve at a wavelength of $${c.lamT}$? Give it in radians.`,
        `按瑞利判据，直径为 $${c.DT}$ 的圆孔在波长 $${c.lamT}$ 下能分辨的最小角距离是多少？以弧度为单位。`,
      ),
      answer: ans,
      unit: "rad",
      mistakes: [
        {
          value: fq(c.lam / c.D),
          why: t(
            "A circular aperture has the factor $1.22$: $\\theta = 1.22\\frac{\\lambda}{D}$.",
            "圆孔要乘因子 $1.22$：$\\theta = 1.22\\frac{\\lambda}{D}$。",
          ),
        },
        {
          value: fq(2 * th),
          why: t(
            "The images are resolved when one centre falls on the other's first dark ring, $1.22\\frac{\\lambda}{D}$ away, not the full width of the disc.",
            "一个中心落在另一个斑的第一暗环上（相距 $1.22\\frac{\\lambda}{D}$）即可分辨，不是整个斑的宽度。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\theta_{\\min} = 1.22\\frac{\\lambda}{D} = 1.22 \\times \\frac{${show(fq(c.lam))}\\ \\mathrm{m}}{${show(fq(c.D))}\\ \\mathrm{m}} \\approx ${qty(ans, "rad")}$.`,
          `$\\theta_{\\min} = 1.22\\frac{\\lambda}{D} = 1.22 \\times \\frac{${show(fq(c.lam))}\\ \\mathrm{m}}{${show(fq(c.D))}\\ \\mathrm{m}} \\approx ${qty(ans, "rad")}$。`,
        ),
        t(
          `In arcseconds that is $${show(fq(th * 206265))}''$ (one radian is $206\\,265''$); the eye's pupil gives about a minute of arc, $60''$. ✓`,
          `化为角秒为 $${show(fq(th * 206265))}''$（1 弧度为 $206\\,265''$）；人眼瞳孔约为一角分，即 $60''$。✓`,
        ),
      ),
    });
  },
};

const sepCases: readonly { readonly lam: number; readonly D: number; readonly DT: string; readonly Lkm: number }[] = [
  { lam: 550, D: 0.003, DT: "3\\ \\mathrm{mm}", Lkm: 10 },
  { lam: 550, D: 2.4, DT: "2.4\\ \\mathrm{m}", Lkm: 384000 },
  { lam: 500, D: 0.005, DT: "5\\ \\mathrm{mm}", Lkm: 1 },
  { lam: 600, D: 0.1, DT: "10\\ \\mathrm{cm}", Lkm: 384000 },
  { lam: 550, D: 0.004, DT: "4\\ \\mathrm{mm}", Lkm: 5 },
  { lam: 700, D: 0.2, DT: "20\\ \\mathrm{cm}", Lkm: 100 },
  { lam: 450, D: 1, DT: "1\\ \\mathrm{m}", Lkm: 384000 },
  { lam: 550, D: 0.0025, DT: "2.5\\ \\mathrm{mm}", Lkm: 2 },
  { lam: 633, D: 0.05, DT: "5\\ \\mathrm{cm}", Lkm: 10 },
  { lam: 500, D: 0.3, DT: "30\\ \\mathrm{cm}", Lkm: 400 },
  { lam: 589, D: 0.006, DT: "6\\ \\mathrm{mm}", Lkm: 0.8 },
  { lam: 550, D: 0.007, DT: "7\\ \\mathrm{mm}", Lkm: 20 },
];

const smallestSeparation: KnowledgePointDef = {
  id: "smallest-separation-resolved-at-a-distance",
  title: t("The smallest separation resolved at a distance", "一定距离处的最小分辨间距"),
  explanation: t(
    `${rayleighExplain.en}

Two points a distance $L$ away and $s$ apart subtend an angle $\\frac{s}{L}$. They are just resolved when this equals $\\theta_{\\min}$, so
$$s = L\\theta_{\\min} = 1.22\\frac{\\lambda L}{D}.$$

> **Watch out.** Put every length in metres, and use $1.22$ for a circular aperture: the result is a length, $L$ times the angle in radians.`,
    `${rayleighExplain["zh-CN"]}

距离为 $L$、相距 $s$ 的两点所张的角为 $\\frac{s}{L}$。当它等于 $\\theta_{\\min}$ 时两点恰好能分辨，所以
$$s = L\\theta_{\\min} = 1.22\\frac{\\lambda L}{D}。$$

> **注意。** 所有长度都用米，圆孔要用 $1.22$：结果是长度，等于 $L$ 乘以以弧度表示的角。`,
  ),
  generate(rng) {
    const c = rng.cycle(sepCases);
    const th = (1.22 * c.lam * 1e-9) / c.D;
    const s = fq(th * c.Lkm * 1000);
    return quantityProblem({
      prompt: t(
        `An instrument with a circular aperture of diameter $${c.DT}$ views two points of light $${c.Lkm}\\ \\mathrm{km}$ away at a wavelength of $${c.lam}\\ \\mathrm{nm}$. By the Rayleigh criterion, how far apart must they be to be resolved, in metres?`,
        `圆形孔径直径为 $${c.DT}$ 的仪器以波长 $${c.lam}\\ \\mathrm{nm}$ 观察 $${c.Lkm}\\ \\mathrm{km}$ 外的两个光点。按瑞利判据，它们至少要相距多远才能分辨（以米为单位）？`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        { value: fq((th / 1.22) * c.Lkm * 1000), why: t("A circular aperture has the factor $1.22$.", "圆孔要乘因子 $1.22$。") },
        {
          value: fq(th * c.Lkm),
          why: t(
            "Convert the distance to metres: $1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$.",
            "距离要化为米：$1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\theta_{\\min} = 1.22\\frac{\\lambda}{D} = ${show(fq(th))}\\ \\mathrm{rad}$, so $s = L\\theta_{\\min} = ${show(fq(c.Lkm * 1000))}\\ \\mathrm{m} \\times ${show(fq(th))} \\approx ${qty(s, "m")}$.`,
          `$\\theta_{\\min} = 1.22\\frac{\\lambda}{D} = ${show(fq(th))}\\ \\mathrm{rad}$，所以 $s = L\\theta_{\\min} = ${show(fq(c.Lkm * 1000))}\\ \\mathrm{m} \\times ${show(fq(th))} \\approx ${qty(s, "m")}$。`,
        ),
        t(
          `$\\frac{s}{L} = \\frac{${show(s)}}{${show(fq(c.Lkm * 1000))}}$ gives back $\\theta_{\\min}$; doubling the aperture would halve $s$. ✓`,
          `$\\frac{s}{L} = \\frac{${show(s)}}{${show(fq(c.Lkm * 1000))}}$ 又回到 $\\theta_{\\min}$；孔径加倍，$s$ 减半。✓`,
        ),
      ),
    });
  },
};

const apertureCases: readonly { readonly lam: number; readonly Lkm: number; readonly s: number }[] = [
  { lam: 550, Lkm: 1, s: 0.1 },
  { lam: 550, Lkm: 384000, s: 100 },
  { lam: 500, Lkm: 10, s: 1 },
  { lam: 600, Lkm: 100, s: 5 },
  { lam: 633, Lkm: 2, s: 0.05 },
  { lam: 450, Lkm: 384000, s: 50 },
  { lam: 550, Lkm: 500, s: 10 },
  { lam: 700, Lkm: 20, s: 0.5 },
  { lam: 500, Lkm: 36000, s: 10 },
  { lam: 589, Lkm: 5, s: 0.2 },
  { lam: 550, Lkm: 800, s: 2 },
  { lam: 480, Lkm: 50, s: 0.3 },
];

const apertureNeeded: KnowledgePointDef = {
  id: "aperture-needed-to-resolve-detail",
  title: t("The aperture needed to resolve a detail", "分辨细节所需的孔径"),
  explanation: t(
    `${rayleighExplain.en}

To see details $s$ apart from a distance $L$, the aperture must make $\\theta_{\\min} \\le \\frac{s}{L}$:
$$D \\ge 1.22\\frac{\\lambda L}{s}.$$
This is why spy satellites and large telescopes need wide mirrors: no magnification can show what the aperture cannot resolve.

> **Watch out.** $D$ grows with $L$ and shrinks with $s$; keep $\\lambda$, $L$ and $s$ all in metres before dividing.`,
    `${rayleighExplain["zh-CN"]}

要从距离 $L$ 处看清相距 $s$ 的细节，孔径必须使 $\\theta_{\\min} \\le \\frac{s}{L}$：
$$D \\ge 1.22\\frac{\\lambda L}{s}。$$
这就是侦察卫星和大型望远镜需要大口径反射镜的原因：孔径分辨不了的东西，放大多少倍也看不出来。

> **注意。** $D$ 随 $L$ 增大、随 $s$ 减小；相除之前要把 $\\lambda$、$L$、$s$ 都化为米。`,
  ),
  generate(rng) {
    const c = rng.cycle(apertureCases);
    const D = (1.22 * c.lam * 1e-9 * c.Lkm * 1000) / c.s;
    const ans = fq(D * 100);
    return quantityProblem({
      prompt: t(
        `What is the smallest diameter of a circular aperture that can resolve two points $${c.s}\\ \\mathrm{m}$ apart from $${c.Lkm}\\ \\mathrm{km}$ away, at a wavelength of $${c.lam}\\ \\mathrm{nm}$? Give it in centimetres.`,
        `要在 $${c.Lkm}\\ \\mathrm{km}$ 外以波长 $${c.lam}\\ \\mathrm{nm}$ 分辨相距 $${c.s}\\ \\mathrm{m}$ 的两点，圆形孔径的直径至少为多少？以厘米为单位。`,
      ),
      answer: ans,
      unit: "cm",
      mistakes: [
        { value: fq((D / 1.22) * 100), why: t("A circular aperture has the factor $1.22$.", "圆孔要乘因子 $1.22$。") },
        {
          value: fq(D * 0.1),
          why: t(
            "Convert the distance to metres: $1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$.",
            "距离要化为米：$1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The angle needed is $\\frac{s}{L} = \\frac{${c.s}}{${show(fq(c.Lkm * 1000))}} = ${show(fq(c.s / (c.Lkm * 1000)))}\\ \\mathrm{rad}$.\n\n$D = 1.22\\frac{\\lambda L}{s} = \\frac{1.22 \\times ${c.lam} \\times 10^{-9}}{${show(fq(c.s / (c.Lkm * 1000)))}}\\ \\mathrm{m} \\approx ${qty(ans, "cm")}$.`,
          `所需的角为 $\\frac{s}{L} = \\frac{${c.s}}{${show(fq(c.Lkm * 1000))}} = ${show(fq(c.s / (c.Lkm * 1000)))}\\ \\mathrm{rad}$。\n\n$D = 1.22\\frac{\\lambda L}{s} = \\frac{1.22 \\times ${c.lam} \\times 10^{-9}}{${show(fq(c.s / (c.Lkm * 1000)))}}\\ \\mathrm{m} \\approx ${qty(ans, "cm")}$。`,
        ),
        t(
          `With $D = ${show(ans)}\\ \\mathrm{cm}$, $1.22\\frac{\\lambda}{D}$ gives back $${show(fq(c.s / (c.Lkm * 1000)))}\\ \\mathrm{rad}$. ✓`,
          `取 $D = ${show(ans)}\\ \\mathrm{cm}$，$1.22\\frac{\\lambda}{D}$ 又回到 $${show(fq(c.s / (c.Lkm * 1000)))}\\ \\mathrm{rad}$。✓`,
        ),
      ),
    });
  },
};

/** resolutionAndTheRayleighCriterion is the topic of the resolving power of circular apertures by the Rayleigh criterion. */
export const resolutionAndTheRayleighCriterion: TopicDef = {
  id: "resolution-and-the-rayleigh-criterion",
  title: t("Resolution and the Rayleigh Criterion", "分辨本领与瑞利判据"),
  summary: t(
    "Use the Rayleigh criterion to find the smallest angle a circular aperture resolves, the smallest separation it resolves at a distance, and the aperture a detail needs.",
    "用瑞利判据求圆孔的最小分辨角、一定距离处的最小分辨间距，以及分辨某一细节所需的孔径。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["single-slit-diffraction-minima"],
  encompasses: [],
  intro: t(
    `However good its lenses, an eye or a telescope blurs every point of light into a tiny disc, because its aperture diffracts the light. When two discs overlap too much they merge into one, and that sets the finest detail any instrument can show.`,
    `无论透镜多好，眼睛或望远镜都会把每个光点模糊成一个小圆斑，因为孔径会使光衍射。两个圆斑重叠得太多就合成一个，这决定了任何仪器能显示的最精细的细节。`,
  ),
  knowledgePoints: [smallestAngle, smallestSeparation, apertureNeeded],
};

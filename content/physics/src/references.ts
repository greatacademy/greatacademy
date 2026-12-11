import type { ReferenceDef, Text } from "@ga/content";
import { t } from "@ga/content";

/**
 * Line is one line of a sheet: its name in English and in Chinese, and its formula in TeX, the same in both locales
 * unless a Chinese formula is given, as where Chinese textbooks write their subscripts in characters.
 */
type Line = readonly [en: string, zh: string, tex: string, texZh?: string];

/** Section is a heading of a sheet and its lines. */
interface Section {
  readonly en: string;
  readonly zh: string;
  readonly lines: readonly Line[];
}

/** Head names the two columns of a sheet's tables in English and in Chinese. */
interface Head {
  readonly en: readonly [string, string];
  readonly zh: readonly [string, string];
}

/** sheet writes the sections of a page as Markdown tables, one under each heading, after a line that says how to use it. */
function sheet(note: Text, head: Head, sections: readonly Section[]): Text {
  const write = (zh: boolean) =>
    [
      zh ? note["zh-CN"] : note.en,
      ...sections.map((s) =>
        [
          `### ${zh ? s.zh : s.en}`,
          "",
          `| ${(zh ? head.zh : head.en).join(" | ")} |`,
          "| :--- | :--- |",
          ...s.lines.map(([en, name, tex, texZh]) => `| ${zh ? name : en} | $${zh ? (texZh ?? tex) : tex}$ |`),
        ].join("\n"),
      ),
    ].join("\n\n");
  return t(write(false), write(true));
}

const constantsNote = t(
  "Use the value a problem gives, if it gives one; otherwise these, rounded to three significant figures.",
  "题目给出数值时用题目给的；否则用下表的值，已取三位有效数字。",
);

/** constants are the physical constants and data that problems of physics use, with their units. */
const constants: ReferenceDef = {
  id: "physical-constants",
  title: t("Physical constants", "物理常量"),
  body: sheet(constantsNote, { en: ["Constant", "Value"], zh: ["常量", "数值"] }, [
    {
      en: "Mechanics and gravitation",
      zh: "力学与引力",
      lines: [
        ["Acceleration due to gravity near Earth", "地面附近的重力加速度", String.raw`g = 9.8\ \mathrm{m/s^2} = 9.8\ \mathrm{N/kg}`],
        ["Gravitational constant", "引力常量", String.raw`G = 6.67 \times 10^{-11}\ \mathrm{N \cdot m^2/kg^2}`],
        ["Mass of Earth", "地球质量", String.raw`M_{\mathrm{E}} = 5.97 \times 10^{24}\ \mathrm{kg}`],
        ["Radius of Earth", "地球半径", String.raw`R_{\mathrm{E}} = 6.37 \times 10^{6}\ \mathrm{m}`],
        ["Mass of the Sun", "太阳质量", String.raw`M_{\mathrm{S}} = 1.99 \times 10^{30}\ \mathrm{kg}`],
        ["Mean distance from Earth to the Sun", "日地平均距离", String.raw`1.50 \times 10^{11}\ \mathrm{m}`],
        ["Standard atmospheric pressure", "标准大气压", String.raw`p_0 = 1.01 \times 10^{5}\ \mathrm{Pa}`],
        ["Density of water", "水的密度", String.raw`\rho = 1.0 \times 10^{3}\ \mathrm{kg/m^3}`],
        ["Speed of sound in air at 15 °C", "15 °C 空气中的声速", String.raw`v = 340\ \mathrm{m/s}`],
      ],
    },
    {
      en: "Heat and matter",
      zh: "热学与物质",
      lines: [
        ["Specific heat capacity of water", "水的比热容", String.raw`c = 4.2 \times 10^{3}\ \mathrm{J/(kg \cdot {}^{\circ}C)}`],
        ["Avogadro constant", "阿伏加德罗常数", String.raw`N_{\mathrm{A}} = 6.02 \times 10^{23}\ \mathrm{mol^{-1}}`],
        ["Molar gas constant", "摩尔气体常量", String.raw`R = 8.31\ \mathrm{J/(mol \cdot K)}`],
        ["Boltzmann constant", "玻尔兹曼常量", String.raw`k_{\mathrm{B}} = 1.38 \times 10^{-23}\ \mathrm{J/K}`],
        ["Stefan–Boltzmann constant", "斯特藩–玻尔兹曼常量", String.raw`\sigma = 5.67 \times 10^{-8}\ \mathrm{W/(m^2 \cdot K^4)}`],
        ["Wien's displacement constant", "维恩位移常量", String.raw`b = 2.90 \times 10^{-3}\ \mathrm{m \cdot K}`],
        ["Absolute zero", "绝对零度", String.raw`0\ \mathrm{K} = -273.15\ {}^{\circ}\mathrm{C}`],
      ],
    },
    {
      en: "Electricity and magnetism",
      zh: "电磁学",
      lines: [
        ["Elementary charge", "元电荷", String.raw`e = 1.60 \times 10^{-19}\ \mathrm{C}`],
        ["Coulomb constant", "静电力常量", String.raw`k = \dfrac{1}{4\pi\varepsilon_0} = 8.99 \times 10^{9}\ \mathrm{N \cdot m^2/C^2}`],
        ["Vacuum permittivity", "真空介电常量", String.raw`\varepsilon_0 = 8.85 \times 10^{-12}\ \mathrm{C^2/(N \cdot m^2)}`],
        ["Vacuum permeability", "真空磁导率", String.raw`\mu_0 = 4\pi \times 10^{-7}\ \mathrm{T \cdot m/A}`],
        ["Speed of light in vacuum", "真空中的光速", String.raw`c = 3.00 \times 10^{8}\ \mathrm{m/s}`],
      ],
    },
    {
      en: "Atoms and quanta",
      zh: "原子与量子",
      lines: [
        ["Planck constant", "普朗克常量", String.raw`h = 6.63 \times 10^{-34}\ \mathrm{J \cdot s}`],
        ["Reduced Planck constant", "约化普朗克常量", String.raw`\hbar = \dfrac{h}{2\pi} = 1.05 \times 10^{-34}\ \mathrm{J \cdot s}`],
        [
          "Product of Planck constant and speed of light",
          "普朗克常量与光速之积",
          String.raw`hc = 1.99 \times 10^{-25}\ \mathrm{J \cdot m} = 1240\ \mathrm{eV \cdot nm}`,
        ],
        ["Electron mass", "电子质量", String.raw`m_{\mathrm{e}} = 9.11 \times 10^{-31}\ \mathrm{kg}`],
        ["Proton mass", "质子质量", String.raw`m_{\mathrm{p}} = 1.67 \times 10^{-27}\ \mathrm{kg}`],
        ["Neutron mass", "中子质量", String.raw`m_{\mathrm{n}} = 1.67 \times 10^{-27}\ \mathrm{kg}`],
        ["Atomic mass unit", "原子质量单位", String.raw`1\ \mathrm{u} = 1.66 \times 10^{-27}\ \mathrm{kg} = 931.5\ \mathrm{MeV}/c^2`],
        ["Electronvolt", "电子伏特", String.raw`1\ \mathrm{eV} = 1.60 \times 10^{-19}\ \mathrm{J}`],
        ["Rydberg constant", "里德伯常量", String.raw`R_{\infty} = 1.10 \times 10^{7}\ \mathrm{m^{-1}}`],
        ["Bohr radius", "玻尔半径", String.raw`a_0 = 5.29 \times 10^{-11}\ \mathrm{m}`],
        ["Ground-state energy of hydrogen", "氢原子基态能量", String.raw`E_1 = -13.6\ \mathrm{eV}`],
      ],
    },
  ]),
};

const equationsNote = t(
  "The relations of the stage, each with the symbols its textbooks use. A problem says which quantities it gives.",
  "本阶段的公式，符号与教材一致。题目会说明给出了哪些量。",
);
const equationHead: Head = { en: ["Relation", "Equation"], zh: ["名称", "公式"] };

/** middleSchool is the equation sheet of middle school physics, in the symbols of Chinese textbooks. */
const middleSchool: ReferenceDef = {
  id: "equations-middle-school",
  title: t("Equations: middle school", "公式：初中"),
  body: sheet(equationsNote, equationHead, [
    {
      en: "Motion, mass and force",
      zh: "运动、质量与力",
      lines: [
        ["Speed", "速度", String.raw`v = \dfrac{s}{t}`],
        ["Density", "密度", String.raw`\rho = \dfrac{m}{V}`],
        ["Weight", "重力", "G = mg"],
        ["Lever balance", "杠杆平衡条件", "F_1 l_1 = F_2 l_2"],
      ],
    },
    {
      en: "Pressure and buoyancy",
      zh: "压强与浮力",
      lines: [
        ["Pressure", "压强", String.raw`p = \dfrac{F}{S}`],
        ["Pressure in a liquid", "液体压强", String.raw`p = \rho g h`],
        [
          "Buoyant force (Archimedes' principle)",
          "浮力（阿基米德原理）",
          String.raw`F_{\text{buoyant}} = G_{\text{displaced}} = \rho_{\text{liquid}} g V_{\text{displaced}}`,
          String.raw`F_{\text{浮}} = G_{\text{排}} = \rho_{\text{液}} g V_{\text{排}}`,
        ],
      ],
    },
    {
      en: "Work, power and machines",
      zh: "功、功率与机械",
      lines: [
        ["Work", "功", "W = Fs"],
        ["Power", "功率", String.raw`P = \dfrac{W}{t} = Fv`],
        [
          "Efficiency",
          "机械效率",
          String.raw`\eta = \dfrac{W_{\text{useful}}}{W_{\text{total}}} \times 100\%`,
          String.raw`\eta = \dfrac{W_{\text{有}}}{W_{\text{总}}} \times 100\%`,
        ],
      ],
    },
    {
      en: "Heat",
      zh: "热学",
      lines: [
        ["Heat absorbed or given out", "吸收或放出的热量", String.raw`Q = cm\Delta t`],
        ["Heat of complete combustion", "燃料完全燃烧放出的热量", "Q = mq"],
      ],
    },
    {
      en: "Electricity",
      zh: "电学",
      lines: [
        ["Ohm's law", "欧姆定律", String.raw`I = \dfrac{U}{R}`],
        ["Series circuit", "串联电路", String.raw`I = I_1 = I_2,\quad U = U_1 + U_2,\quad R = R_1 + R_2`],
        [
          "Parallel circuit",
          "并联电路",
          String.raw`I = I_1 + I_2,\quad U = U_1 = U_2,\quad \dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}`,
        ],
        ["Electrical energy", "电功", "W = UIt"],
        ["Electric power", "电功率", String.raw`P = \dfrac{W}{t} = UI = I^2 R = \dfrac{U^2}{R}`],
        ["Joule's law", "焦耳定律", "Q = I^2 R t"],
        ["Electromagnetic waves", "电磁波", String.raw`c = \lambda f`],
      ],
    },
  ]),
};

/** highSchool is the equation sheet of senior high school physics, as the Chinese standard and the Gaokao use it. */
const highSchool: ReferenceDef = {
  id: "equations-high-school",
  title: t("Equations: high school", "公式：高中"),
  body: sheet(equationsNote, equationHead, [
    {
      en: "Motion",
      zh: "运动",
      lines: [
        ["Velocity under uniform acceleration", "匀变速直线运动的速度", "v = v_0 + at"],
        ["Displacement under uniform acceleration", "匀变速直线运动的位移", String.raw`x = v_0 t + \tfrac{1}{2}at^2`],
        ["Velocity and displacement", "速度与位移的关系", "v^2 - v_0^2 = 2ax"],
        ["Projectile launched horizontally", "平抛运动", String.raw`x = v_0 t,\quad y = \tfrac{1}{2}gt^2`],
        ["Uniform circular motion", "匀速圆周运动", String.raw`v = \omega r = \dfrac{2\pi r}{T},\quad a = \dfrac{v^2}{r} = \omega^2 r`],
      ],
    },
    {
      en: "Force, gravitation and energy",
      zh: "力、万有引力与能量",
      lines: [
        ["Newton's second law", "牛顿第二定律", "F = ma"],
        ["Sliding friction", "滑动摩擦力", String.raw`F_{\mathrm{f}} = \mu F_{\mathrm{N}}`],
        ["Hooke's law", "胡克定律", "F = kx"],
        ["Universal gravitation", "万有引力定律", String.raw`F = G\dfrac{m_1 m_2}{r^2}`],
        ["Circular orbit", "圆轨道", String.raw`G\dfrac{Mm}{r^2} = m\dfrac{v^2}{r} = m\dfrac{4\pi^2}{T^2}r`],
        ["Work", "功", String.raw`W = Fl\cos\alpha`],
        ["Power", "功率", String.raw`P = \dfrac{W}{t} = Fv`],
        [
          "Kinetic and gravitational potential energy",
          "动能与重力势能",
          String.raw`E_{\mathrm{k}} = \tfrac{1}{2}mv^2,\quad E_{\mathrm{p}} = mgh`,
        ],
        [
          "Work–energy theorem",
          "动能定理",
          String.raw`W_{\text{net}} = E_{\mathrm{k}2} - E_{\mathrm{k}1}`,
          String.raw`W_{\text{合}} = E_{\mathrm{k}2} - E_{\mathrm{k}1}`,
        ],
        ["Momentum and impulse", "动量与冲量", String.raw`p = mv,\quad I = Ft = \Delta p`],
      ],
    },
    {
      en: "Oscillations and waves",
      zh: "振动与波",
      lines: [
        ["Simple pendulum", "单摆", String.raw`T = 2\pi\sqrt{\dfrac{l}{g}}`],
        ["Wave speed", "波速", String.raw`v = \dfrac{\lambda}{T} = \lambda f`],
        ["Refractive index", "折射率", String.raw`n = \dfrac{\sin\theta_1}{\sin\theta_2} = \dfrac{c}{v}`],
        ["Critical angle", "临界角", String.raw`\sin C = \dfrac{1}{n}`],
        ["Double-slit fringe spacing", "双缝干涉条纹间距", String.raw`\Delta x = \dfrac{l}{d}\lambda`],
      ],
    },
    {
      en: "Electricity and magnetism",
      zh: "电磁学",
      lines: [
        ["Coulomb's law", "库仑定律", String.raw`F = k\dfrac{q_1 q_2}{r^2}`],
        ["Electric field", "电场强度", String.raw`E = \dfrac{F}{q},\quad E = k\dfrac{Q}{r^2},\quad E = \dfrac{U}{d}`],
        ["Work of the electric force", "静电力做功", "W_{AB} = qU_{AB}"],
        ["Capacitance", "电容", String.raw`C = \dfrac{Q}{U},\quad C = \dfrac{\varepsilon_{\mathrm{r}} S}{4\pi k d}`],
        ["Resistance", "电阻定律", String.raw`R = \rho\dfrac{l}{S}`],
        ["Closed circuit", "闭合电路欧姆定律", String.raw`I = \dfrac{E}{R + r}`],
        ["Force on a current", "安培力", "F = IlB"],
        ["Force on a moving charge", "洛伦兹力", "F = qvB"],
        [
          "Charge in a uniform magnetic field",
          "带电粒子在匀强磁场中的圆周运动",
          String.raw`r = \dfrac{mv}{qB},\quad T = \dfrac{2\pi m}{qB}`,
        ],
        ["Faraday's law", "法拉第电磁感应定律", String.raw`E = n\dfrac{\Delta\Phi}{\Delta t},\quad E = Blv`],
        ["Sinusoidal current", "正弦式交变电流", String.raw`E_{\mathrm{m}} = nBS\omega,\quad U = \dfrac{U_{\mathrm{m}}}{\sqrt{2}}`],
        ["Ideal transformer", "理想变压器", String.raw`\dfrac{U_1}{U_2} = \dfrac{n_1}{n_2},\quad \dfrac{I_1}{I_2} = \dfrac{n_2}{n_1}`],
      ],
    },
    {
      en: "Heat, atoms and nuclei",
      zh: "热学、原子与原子核",
      lines: [
        ["Ideal gas", "理想气体状态方程", String.raw`\dfrac{pV}{T} = C`],
        ["First law of thermodynamics", "热力学第一定律", String.raw`\Delta U = W + Q`],
        ["Energy of a photon", "光子能量", String.raw`\varepsilon = h\nu`],
        ["Photoelectric effect", "光电效应方程", String.raw`E_{\mathrm{k}} = h\nu - W_0`],
        ["Matter waves", "物质波", String.raw`\lambda = \dfrac{h}{p}`],
        ["Transition between levels", "能级跃迁", String.raw`h\nu = E_m - E_n`],
        ["Radioactive decay", "放射性衰变", String.raw`m = m_0\left(\tfrac{1}{2}\right)^{t/T_{1/2}}`],
        ["Mass and energy", "质能方程", String.raw`E = mc^2,\quad \Delta E = \Delta m c^2`],
      ],
    },
  ]),
};

/** ap is the equation sheet of the AP Physics courses, in the symbols their exams use, with the calculus of Physics C last. */
const ap: ReferenceDef = {
  id: "equations-ap",
  title: t("Equations: AP Physics", "公式：AP 物理"),
  body: sheet(equationsNote, equationHead, [
    {
      en: "Mechanics",
      zh: "力学",
      lines: [
        [
          "Kinematics",
          "运动学",
          String.raw`v_x = v_{x0} + a_x t,\quad x = x_0 + v_{x0}t + \tfrac{1}{2}a_x t^2,\quad v_x^2 = v_{x0}^2 + 2a_x(x - x_0)`,
        ],
        ["Newton's second law", "牛顿第二定律", String.raw`\vec{a} = \dfrac{\sum \vec{F}}{m} = \dfrac{\vec{F}_{\text{net}}}{m}`],
        ["Friction", "摩擦力", String.raw`\lvert\vec{F}_f\rvert \le \mu\lvert\vec{F}_n\rvert`],
        ["Spring force", "弹簧弹力", String.raw`\vec{F}_s = -k\Delta\vec{x}`],
        ["Centripetal acceleration", "向心加速度", String.raw`a_c = \dfrac{v^2}{r}`],
        ["Centre of mass", "质心", String.raw`x_{\text{cm}} = \dfrac{\sum m_i x_i}{\sum m_i}`],
        ["Momentum and impulse", "动量与冲量", String.raw`\vec{p} = m\vec{v},\quad \vec{J} = \vec{F}_{\text{avg}}\Delta t = \Delta\vec{p}`],
        [
          "Work and power",
          "功与功率",
          String.raw`W = F_\parallel d = Fd\cos\theta,\quad P_{\text{avg}} = \dfrac{W}{\Delta t},\quad P = \vec{F}\cdot\vec{v}`,
        ],
        ["Energy", "能量", String.raw`K = \tfrac{1}{2}mv^2,\quad \Delta U_g = mg\Delta y,\quad U_s = \tfrac{1}{2}k(\Delta x)^2`],
        ["Gravitation", "万有引力", String.raw`\lvert\vec{F}_g\rvert = G\dfrac{m_1 m_2}{r^2},\quad U_G = -\dfrac{Gm_1 m_2}{r}`],
      ],
    },
    {
      en: "Rotation and oscillation",
      zh: "转动与振动",
      lines: [
        [
          "Rotational kinematics",
          "转动运动学",
          String.raw`\omega = \omega_0 + \alpha t,\quad \theta = \theta_0 + \omega_0 t + \tfrac{1}{2}\alpha t^2,\quad \omega^2 = \omega_0^2 + 2\alpha(\theta - \theta_0)`,
        ],
        ["Arc relations", "线量与角量", String.raw`v = r\omega,\quad a_T = r\alpha`],
        ["Torque", "力矩", String.raw`\tau = r_\perp F = rF\sin\theta,\quad \alpha = \dfrac{\sum\tau}{I}`],
        ["Rotational inertia", "转动惯量", String.raw`I = \sum m_i r_i^2,\quad I' = I_{\text{cm}} + Md^2`],
        [
          "Angular momentum and rotational energy",
          "角动量与转动动能",
          String.raw`L = I\omega,\quad \Delta L = \tau\Delta t,\quad K = \tfrac{1}{2}I\omega^2`,
        ],
        ["Simple harmonic motion", "简谐运动", String.raw`x = A\cos(2\pi ft),\quad T = \dfrac{1}{f}`],
        [
          "Periods of a spring and a pendulum",
          "弹簧振子与单摆的周期",
          String.raw`T_s = 2\pi\sqrt{\dfrac{m}{k}},\quad T_p = 2\pi\sqrt{\dfrac{\ell}{g}}`,
        ],
      ],
    },
    {
      en: "Fluids and thermodynamics",
      zh: "流体与热力学",
      lines: [
        ["Density and pressure", "密度与压强", String.raw`\rho = \dfrac{m}{V},\quad P = \dfrac{F_\perp}{A},\quad P = P_0 + \rho gh`],
        ["Buoyancy", "浮力", String.raw`F_b = \rho Vg`],
        [
          "Continuity and Bernoulli's equation",
          "连续性方程与伯努利方程",
          String.raw`A_1 v_1 = A_2 v_2,\quad P_1 + \rho g y_1 + \tfrac{1}{2}\rho v_1^2 = P_2 + \rho g y_2 + \tfrac{1}{2}\rho v_2^2`,
        ],
        ["Ideal gas", "理想气体", String.raw`PV = nRT = Nk_BT,\quad K_{\text{avg}} = \tfrac{3}{2}k_BT`],
        ["First law (work done on the gas)", "热力学第一定律（外界对气体做功）", String.raw`\Delta U = Q + W,\quad W = -P\Delta V`],
        ["Heat conduction", "热传导", String.raw`\dfrac{Q}{\Delta t} = \dfrac{kA\Delta T}{L}`],
      ],
    },
    {
      en: "Electricity and magnetism",
      zh: "电磁学",
      lines: [
        [
          "Coulomb's law and field",
          "库仑定律与电场",
          String.raw`\lvert\vec{F}_E\rvert = \dfrac{1}{4\pi\varepsilon_0}\dfrac{\lvert q_1 q_2\rvert}{r^2},\quad \vec{E} = \dfrac{\vec{F}_E}{q}`,
        ],
        [
          "Potential",
          "电势",
          String.raw`V = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r},\quad \Delta U_E = q\Delta V,\quad E_x = -\dfrac{\Delta V}{\Delta x}`,
        ],
        [
          "Capacitors",
          "电容器",
          String.raw`C = \dfrac{Q}{\Delta V},\quad C = \dfrac{\kappa\varepsilon_0 A}{d},\quad U_C = \tfrac{1}{2}Q\Delta V = \tfrac{1}{2}C(\Delta V)^2`,
        ],
        [
          "Current and resistance",
          "电流与电阻",
          String.raw`I = \dfrac{\Delta q}{\Delta t},\quad R = \dfrac{\rho\ell}{A},\quad I = \dfrac{\Delta V}{R},\quad P = I\Delta V`,
        ],
        ["Resistors", "电阻的连接", String.raw`R_s = \sum R_i,\quad \dfrac{1}{R_p} = \sum\dfrac{1}{R_i}`],
        ["Capacitors combined", "电容的连接", String.raw`C_p = \sum C_i,\quad \dfrac{1}{C_s} = \sum\dfrac{1}{C_i}`],
        ["Magnetic forces", "磁场力", String.raw`\vec{F}_M = q\vec{v}\times\vec{B},\quad \vec{F}_M = I\vec{\ell}\times\vec{B}`],
        ["Field of a long straight wire", "长直导线的磁场", String.raw`B = \dfrac{\mu_0 I}{2\pi r}`],
        [
          "Flux and induction",
          "磁通量与电磁感应",
          String.raw`\Phi_B = \vec{B}\cdot\vec{A},\quad \mathcal{E} = -\dfrac{\Delta\Phi_B}{\Delta t},\quad \mathcal{E} = B\ell v`,
        ],
      ],
    },
    {
      en: "Waves, optics and modern physics",
      zh: "波、光学与近代物理",
      lines: [
        ["Waves", "波", String.raw`v = f\lambda,\quad f = \dfrac{1}{T}`],
        ["Refraction", "折射", String.raw`n = \dfrac{c}{v},\quad n_1\sin\theta_1 = n_2\sin\theta_2`],
        [
          "Thin lenses and mirrors",
          "薄透镜与球面镜",
          String.raw`\dfrac{1}{s_i} + \dfrac{1}{s_o} = \dfrac{1}{f},\quad M = \dfrac{h_i}{h_o} = -\dfrac{s_i}{s_o}`,
        ],
        ["Interference", "干涉", String.raw`\Delta L = m\lambda,\quad d\sin\theta = m\lambda`],
        ["Photons and matter waves", "光子与物质波", String.raw`E = hf,\quad K_{\max} = hf - \phi,\quad \lambda = \dfrac{h}{p}`],
        ["Mass and energy", "质能关系", "E = mc^2"],
      ],
    },
    {
      en: "Physics C: with calculus",
      zh: "物理 C：微积分形式",
      lines: [
        ["Velocity and acceleration", "速度与加速度", String.raw`v = \dfrac{dx}{dt},\quad a = \dfrac{dv}{dt}`],
        ["Force and potential energy", "力与势能", String.raw`F_x = -\dfrac{dU}{dx},\quad W = \int \vec{F}\cdot d\vec{r}`],
        ["Rotational inertia", "转动惯量", String.raw`I = \int r^2\,dm`],
        ["Gauss's law", "高斯定理", String.raw`\oint \vec{E}\cdot d\vec{A} = \dfrac{q_{\text{enc}}}{\varepsilon_0}`],
        ["Potential from the field", "由电场求电势", String.raw`\Delta V = -\int \vec{E}\cdot d\vec{r}`],
        ["Biot–Savart law", "毕奥–萨伐尔定律", String.raw`d\vec{B} = \dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec{\ell}\times\hat{r}}{r^2}`],
        ["Ampère's law", "安培环路定理", String.raw`\oint \vec{B}\cdot d\vec{\ell} = \mu_0 I_{\text{enc}}`],
        ["Faraday's law", "法拉第电磁感应定律", String.raw`\mathcal{E} = -\dfrac{d\Phi_B}{dt}`],
        ["Inductors", "电感器", String.raw`\mathcal{E}_L = -L\dfrac{dI}{dt},\quad U_L = \tfrac{1}{2}LI^2`],
        ["Time constants", "时间常数", String.raw`\tau_{RC} = RC,\quad \tau_{RL} = \dfrac{L}{R}`],
      ],
    },
  ]),
};

/** university is the equation sheet of the university courses: mechanics, fields, waves, heat and statistics, relativity and quanta. */
const university: ReferenceDef = {
  id: "equations-university",
  title: t("Equations: university", "公式：大学"),
  body: sheet(equationsNote, equationHead, [
    {
      en: "Mechanics",
      zh: "力学",
      lines: [
        ["Newton's second law", "牛顿第二定律", String.raw`\vec{F} = \dfrac{d\vec{p}}{dt}`],
        ["Work–energy theorem", "动能定理", String.raw`W = \int_{\vec{r}_1}^{\vec{r}_2}\vec{F}\cdot d\vec{r} = \Delta K`],
        ["Conservative force", "保守力", String.raw`\vec{F} = -\nabla U`],
        ["Angular momentum and torque", "角动量与力矩", String.raw`\vec{L} = \vec{r}\times\vec{p},\quad \vec{\tau} = \dfrac{d\vec{L}}{dt}`],
        [
          "Lagrange's equations",
          "拉格朗日方程",
          String.raw`L = T - V,\quad \dfrac{d}{dt}\dfrac{\partial L}{\partial\dot{q}_i} - \dfrac{\partial L}{\partial q_i} = 0`,
        ],
        [
          "Hamilton's equations",
          "哈密顿方程",
          String.raw`H = \sum_i p_i\dot{q}_i - L,\quad \dot{q}_i = \dfrac{\partial H}{\partial p_i},\quad \dot{p}_i = -\dfrac{\partial H}{\partial q_i}`,
        ],
        [
          "Damped driven oscillator",
          "受迫阻尼振动",
          String.raw`m\ddot{x} + b\dot{x} + kx = F_0\cos\omega t,\quad \omega_0 = \sqrt{\dfrac{k}{m}}`,
        ],
      ],
    },
    {
      en: "Electromagnetism",
      zh: "电磁学",
      lines: [
        ["Gauss's law", "高斯定律", String.raw`\nabla\cdot\vec{E} = \dfrac{\rho}{\varepsilon_0}`],
        ["No magnetic monopoles", "磁场无源", String.raw`\nabla\cdot\vec{B} = 0`],
        ["Faraday's law", "法拉第定律", String.raw`\nabla\times\vec{E} = -\dfrac{\partial\vec{B}}{\partial t}`],
        [
          "Ampère–Maxwell law",
          "安培–麦克斯韦定律",
          String.raw`\nabla\times\vec{B} = \mu_0\vec{J} + \mu_0\varepsilon_0\dfrac{\partial\vec{E}}{\partial t}`,
        ],
        ["Lorentz force", "洛伦兹力", String.raw`\vec{F} = q(\vec{E} + \vec{v}\times\vec{B})`],
        ["Potentials", "势", String.raw`\vec{E} = -\nabla V - \dfrac{\partial\vec{A}}{\partial t},\quad \vec{B} = \nabla\times\vec{A}`],
        [
          "Energy density and Poynting vector",
          "能量密度与坡印廷矢量",
          String.raw`u = \tfrac{1}{2}\left(\varepsilon_0 E^2 + \dfrac{B^2}{\mu_0}\right),\quad \vec{S} = \dfrac{1}{\mu_0}\vec{E}\times\vec{B}`,
        ],
        ["Speed of light", "光速", String.raw`c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}}`],
      ],
    },
    {
      en: "Waves",
      zh: "波",
      lines: [
        ["Wave equation", "波动方程", String.raw`\dfrac{\partial^2 y}{\partial x^2} = \dfrac{1}{v^2}\dfrac{\partial^2 y}{\partial t^2}`],
        ["Harmonic wave", "简谐波", String.raw`y = A\sin(kx - \omega t),\quad k = \dfrac{2\pi}{\lambda},\quad v = \dfrac{\omega}{k}`],
        ["Wave on a string", "弦上的波", String.raw`v = \sqrt{\dfrac{T}{\mu}}`],
        ["Single slit minima and grating maxima", "单缝暗纹与光栅主极大", String.raw`a\sin\theta = m\lambda,\quad d\sin\theta = m\lambda`],
      ],
    },
    {
      en: "Thermal and statistical physics",
      zh: "热学与统计物理",
      lines: [
        ["First law", "热力学第一定律", String.raw`dU = \delta Q - P\,dV`],
        ["Entropy", "熵", String.raw`dS = \dfrac{\delta Q_{\text{rev}}}{T},\quad S = k_B\ln\Omega`],
        ["Carnot efficiency", "卡诺效率", String.raw`\eta = 1 - \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}}}`],
        ["Free energies", "自由能", String.raw`F = U - TS,\quad G = U + PV - TS`],
        [
          "Partition function",
          "配分函数",
          String.raw`Z = \sum_i e^{-E_i/k_BT},\quad F = -k_BT\ln Z,\quad \langle E\rangle = -\dfrac{\partial\ln Z}{\partial\beta}`,
        ],
        [
          "Equipartition",
          "能量均分",
          String.raw`\langle E\rangle = \tfrac{1}{2}k_BT \text{ per quadratic term}`,
          String.raw`\langle E\rangle = \tfrac{1}{2}k_BT \text{（每个平方项）}`,
        ],
        [
          "Fermi–Dirac and Bose–Einstein",
          "费米–狄拉克与玻色–爱因斯坦分布",
          String.raw`\bar{n} = \dfrac{1}{e^{(\varepsilon - \mu)/k_BT} \pm 1}`,
        ],
      ],
    },
    {
      en: "Relativity",
      zh: "相对论",
      lines: [
        ["Lorentz factor", "洛伦兹因子", String.raw`\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}`],
        ["Lorentz transformation", "洛伦兹变换", String.raw`x' = \gamma(x - vt),\quad t' = \gamma\left(t - \dfrac{vx}{c^2}\right)`],
        [
          "Time dilation and length contraction",
          "时间延缓与长度收缩",
          String.raw`\Delta t = \gamma\Delta t_0,\quad L = \dfrac{L_0}{\gamma}`,
        ],
        ["Energy and momentum", "能量与动量", String.raw`E = \gamma mc^2,\quad p = \gamma mv,\quad E^2 = (pc)^2 + (mc^2)^2`],
      ],
    },
    {
      en: "Quantum mechanics",
      zh: "量子力学",
      lines: [
        [
          "Schrödinger equation",
          "薛定谔方程",
          String.raw`i\hbar\dfrac{\partial\Psi}{\partial t} = -\dfrac{\hbar^2}{2m}\dfrac{\partial^2\Psi}{\partial x^2} + V\Psi`,
        ],
        [
          "Normalization and expectation",
          "归一化与期望值",
          String.raw`\int_{-\infty}^{\infty}\lvert\Psi\rvert^2 dx = 1,\quad \langle Q\rangle = \int\Psi^*\hat{Q}\Psi\,dx`,
        ],
        [
          "Momentum operator and commutator",
          "动量算符与对易关系",
          String.raw`\hat{p} = -i\hbar\dfrac{\partial}{\partial x},\quad [\hat{x}, \hat{p}] = i\hbar`,
        ],
        ["Uncertainty principle", "不确定关系", String.raw`\sigma_x\sigma_p \ge \dfrac{\hbar}{2}`],
        ["Infinite square well", "无限深方势阱", String.raw`E_n = \dfrac{n^2\pi^2\hbar^2}{2mL^2}`],
        ["Harmonic oscillator", "谐振子", String.raw`E_n = \left(n + \tfrac{1}{2}\right)\hbar\omega`],
        [
          "Hydrogen atom",
          "氢原子",
          String.raw`E_n = -\dfrac{13.6\ \mathrm{eV}}{n^2},\quad \lambda^{-1} = R_\infty\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)`,
        ],
        ["Angular momentum", "角动量", String.raw`L^2 = \ell(\ell + 1)\hbar^2,\quad L_z = m_\ell\hbar`],
      ],
    },
  ]),
};

/** physicsReferences are the pages physics courses may offer beside a problem: the constants, and an equation sheet for each stage. */
export const physicsReferences: readonly ReferenceDef[] = [constants, middleSchool, highSchool, ap, university];

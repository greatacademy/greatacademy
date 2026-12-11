import type { CourseDef } from "@ga/content";
import { t } from "@ga/content";

const middleSchool = t("Middle school", "初中");
const highSchool = t("High school", "高中");

/** physicsCourses are the courses of physics, in the order of the course map (docs/physics-curriculum.md §7). */
export const physicsCourses: readonly CourseDef[] = [
  {
    id: "physics-middle-1",
    title: t("Middle School Physics I", "初中物理（一）"),
    description: t(
      "The first year of middle school physics, grade 8: motion, sound, changes of state, light, mass and density, force, pressure, buoyancy, and work and simple machines.",
      "初中物理第一年（八年级）：机械运动、声现象、物态变化、光现象、质量与密度、力、压强、浮力、功和简单机械。",
    ),
    group: middleSchool,
    references: ["physical-constants", "equations-middle-school"],
    requires: [{ subject: "math", course: "6th-grade-math" }],
    units: [
      {
        title: t("Mechanical Motion", "机械运动"),
        modules: [
          {
            title: t("Measuring and describing motion", "测量与运动的描述"),
            topics: [
              "si-units-and-prefixes",
              "measuring-length-and-time",
              "measuring-long-and-curved-lengths-middle",
              "motion-and-reference-objects",
              "errors-and-estimates-in-measuring-middle",
            ],
          },
          {
            title: t("Speed", "运动的快慢"),
            topics: [
              "speed-and-uniform-motion",
              "graphs-of-uniform-motion",
              "measuring-average-speed",
              "speed-checks-on-roads-middle",
              "stroboscopic-photographs-middle",
              "relative-motion-middle",
              "average-speed-over-stages-middle",
              "meeting-and-catching-up-middle",
              "comparing-s-t-and-v-t-graphs-middle",
            ],
          },
        ],
      },
      {
        title: t("Sound", "声现象"),
        modules: [
          {
            title: t("How sound is made and travels", "声音的产生与传播"),
            topics: ["how-sound-is-produced", "how-sound-travels", "echoes"],
          },
          {
            title: t("Characteristics of sound", "声音的特性"),
            topics: ["pitch-and-frequency", "loudness-and-amplitude", "timbre", "hearing-range-ultrasound-and-infrasound"],
          },
          { title: t("Noise and uses of sound", "噪声与声的利用"), topics: ["noise-and-its-control", "uses-of-sound"] },
        ],
      },
      {
        title: t("Changes of State", "物态变化"),
        modules: [
          {
            title: t("Temperature, melting and boiling", "温度、熔化与沸腾"),
            topics: [
              "temperature-and-thermometers",
              "melting-and-solidifying",
              "evaporation-and-boiling",
              "inaccurate-thermometers-middle",
              "melting-experiment-middle",
              "observing-water-boil-middle",
            ],
          },
          {
            title: t("Condensation and sublimation", "液化与升华"),
            topics: ["condensation", "sublimation-and-deposition", "changes-of-state-in-daily-life", "liquefying-gases-middle"],
          },
        ],
      },
      {
        title: t("Light", "光现象"),
        modules: [
          {
            title: t("Light and reflection", "光的传播与反射"),
            topics: [
              "straight-line-propagation",
              "speed-of-light",
              "law-of-reflection",
              "specular-and-diffuse-reflection",
              "plane-mirror-images",
              "reflection-and-mirror-experiments-middle",
              "shadows-and-eclipses-middle",
              "plane-mirror-problems-middle",
              "steering-light-with-mirrors-middle",
            ],
          },
          {
            title: t("Refraction and colour", "光的折射与色散"),
            topics: ["refraction", "dispersion-and-colour", "invisible-light"],
          },
          {
            title: t("Lenses and their uses", "透镜及其应用"),
            topics: [
              "convex-and-concave-lenses",
              "images-by-a-convex-lens",
              "convex-lens-experiment-middle",
              "cameras-projectors-and-magnifiers",
              "the-eye-and-correcting-sight",
              "microscopes-and-telescopes-middle",
            ],
          },
        ],
      },
      {
        title: t("Mass and Density", "质量与密度"),
        modules: [
          {
            title: t("Mass and volume", "质量与体积"),
            topics: ["mass-and-the-balance", "measuring-volume"],
          },
          {
            title: t("Density", "密度"),
            topics: [
              "density",
              "measuring-density",
              "uses-of-density",
              "density-of-mixtures-middle",
              "density-from-graphs-middle",
              "density-and-temperature-middle",
              "density-by-equal-volumes-middle",
            ],
          },
        ],
      },
      {
        title: t("Force", "力"),
        modules: [
          {
            title: t("Force, elasticity and gravity", "力、弹力与重力"),
            topics: [
              "force-and-its-effects",
              "spring-balance-and-elastic-force",
              "gravity-middle",
              "spring-balance-calculations-middle",
              "gravity-calculations-middle",
              "friction-middle",
            ],
          },
        ],
      },
      {
        title: t("Motion and Force", "运动和力"),
        modules: [
          {
            title: t("Inertia and balanced forces", "惯性与二力平衡"),
            topics: [
              "newtons-first-law-middle",
              "balanced-forces-middle",
              "balanced-forces-in-numbers-middle",
              "friction-calculations-middle",
              "analysing-forces-on-a-body-middle",
              "the-sliding-friction-experiment-middle",
              "resultant-of-forces-on-a-line-middle",
              "inertia-in-daily-life-middle",
              "forces-and-changes-of-motion-middle",
              "force-and-speed-graphs-middle",
            ],
          },
        ],
      },
      {
        title: t("Pressure", "压强"),
        modules: [
          {
            title: t("Pressure of solids and liquids", "固体和液体的压强"),
            topics: [
              "pressure-of-solids",
              "pressure-of-columns-and-stacks-middle",
              "liquid-pressure-middle",
              "pressure-experiments-middle",
              "liquid-pressure-in-containers-middle",
              "ship-locks-and-connected-vessels-middle",
            ],
          },
          {
            title: t("Air pressure and flow", "大气压强与流体压强"),
            topics: [
              "atmospheric-pressure-middle",
              "measuring-and-using-air-pressure-middle",
              "pressure-and-flow-speed",
              "air-pressure-and-altitude-middle",
            ],
          },
        ],
      },
      {
        title: t("Buoyancy", "浮力"),
        modules: [
          {
            title: t("Buoyancy and floating", "浮力与物体的浮沉"),
            topics: [
              "buoyancy-by-weighing",
              "buoyancy-experiment-middle",
              "archimedes-principle-middle",
              "floating-and-sinking-middle",
              "floating-fraction-and-density-middle",
              "floating-bodies-in-containers-middle",
              "density-by-weighing-in-liquids-middle",
              "the-hydrometer-middle",
              "ships-and-balloons-by-numbers-middle",
            ],
          },
        ],
      },
      {
        title: t("Work, Energy and Simple Machines", "功和机械能、简单机械"),
        modules: [
          {
            title: t("Work and mechanical energy", "功和机械能"),
            topics: [
              "work-middle",
              "power-middle",
              "work-and-power-of-vehicles-middle",
              "kinetic-and-potential-energy-middle",
              "mechanical-energy-middle",
              "power-of-people-and-machines-middle",
            ],
          },
          {
            title: t("Simple machines", "简单机械"),
            topics: [
              "levers-middle",
              "lever-calculations-middle",
              "lever-experiment-middle",
              "pulleys-middle",
              "mechanical-efficiency-middle",
              "inclined-planes-middle",
              "wheel-and-axle-middle",
              "horizontal-pulley-blocks-middle",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "physics-middle-2",
    title: t("Middle School Physics II", "初中物理（二）"),
    description: t(
      "The second year of middle school physics, grade 9: internal energy and heat engines, current and circuits, Ohm's law, electric power, electricity and magnetism, information and energy sources.",
      "初中物理第二年（九年级）：内能与热机、电流和电路、欧姆定律、电功率、电与磁、信息的传递与能源。",
    ),
    group: middleSchool,
    references: ["physical-constants", "equations-middle-school"],
    requires: [{ subject: "math", course: "7th-grade-math" }],
    units: [
      {
        title: t("Internal Energy and Its Uses", "内能及其利用"),
        modules: [
          {
            title: t("Internal energy", "内能"),
            topics: [
              "molecular-motion-middle",
              "internal-energy-middle",
              "heat-transfer-middle",
              "specific-heat-middle",
              "work-turned-into-internal-energy-middle",
              "heat-exchange-middle",
              "specific-heat-experiment-middle",
            ],
          },
          {
            title: t("Heat engines and energy", "热机与能量"),
            topics: [
              "heat-engines-middle",
              "heat-value-middle",
              "engine-efficiency-middle",
              "conservation-of-energy-middle",
              "engine-power-middle",
              "fuel-value-experiment-middle",
            ],
          },
        ],
      },
      {
        title: t("Current and Circuits", "电流和电路"),
        modules: [
          {
            title: t("Charge and circuits", "电荷与电路"),
            topics: ["electric-charge-middle", "atoms-and-the-universe-middle", "electric-circuits-middle", "circuit-design-middle"],
          },
          {
            title: t("Current and voltage", "电流与电压"),
            topics: [
              "current-and-ammeter-middle",
              "voltage-middle",
              "series-and-parallel-experiment-middle",
              "resistance-middle",
              "resistance-boxes-middle",
              "properties-of-materials-middle",
              "reading-circuit-diagrams-middle",
              "overlapping-meters-middle",
              "circuit-faults-middle",
              "resistance-experiment-middle",
              "meter-ranges-middle",
            ],
          },
        ],
      },
      {
        title: t("Ohm's Law", "欧姆定律"),
        modules: [
          {
            title: t("Ohm's law and its uses", "欧姆定律及其应用"),
            topics: [
              "ohms-law-middle",
              "ohms-law-in-circuits-middle",
              "measuring-resistance-middle",
              "ratios-in-series-and-parallel-middle",
              "sensor-circuits-middle",
              "switches-in-circuits-middle",
              "rheostat-range-middle",
              "current-voltage-resistance-experiment-middle",
              "special-resistance-measurements-middle",
              "supply-voltage-from-two-states-middle",
              "locating-a-short-circuit-middle",
              "resistors-with-ratings-middle",
              "changes-of-voltage-and-current-middle",
            ],
          },
        ],
      },
      {
        title: t("Electric Power", "电功率"),
        modules: [
          {
            title: t("Electrical energy and power", "电能与电功率"),
            topics: [
              "electrical-energy-middle",
              "electrical-power-middle",
              "measuring-lamp-power-middle",
              "joules-law-middle",
              "actual-power-middle",
              "voltage-drop-on-long-leads-middle",
              "kettle-efficiency-middle",
              "heating-times-with-two-coils-middle",
              "heater-calculations-middle",
              "three-setting-heaters-middle",
              "joules-law-experiment-middle",
              "electricity-costs-middle",
              "i-u-graphs-in-circuits-middle",
              "power-range-of-a-circuit-middle",
              "lamp-with-a-series-resistor-middle",
              "special-lamp-power-measurements-middle",
            ],
          },
          {
            title: t("Electricity at home", "生活用电"),
            topics: [
              "household-electricity-middle",
              "fuses-and-overload-middle",
              "household-faults-middle",
              "current-through-the-body-middle",
              "peak-and-off-peak-electricity-middle",
            ],
          },
        ],
      },
      {
        title: t("Electricity and Magnetism", "电与磁"),
        modules: [
          {
            title: t("Magnetism and electromagnetism", "磁现象与电生磁"),
            topics: [
              "magnets-middle",
              "current-and-magnetism-middle",
              "solenoid-field-experiment-middle",
              "electric-motors-middle",
              "motors-lifting-loads-middle",
              "electromagnetic-induction-middle",
              "generators-and-their-efficiency-middle",
              "electromagnet-strength-middle",
              "relay-circuits-middle",
              "electromagnet-and-spring-middle",
              "induction-experiment-middle",
              "electric-vehicles-middle",
            ],
          },
        ],
      },
      {
        title: t("Information and Energy", "信息的传递与能源"),
        modules: [
          {
            title: t("Electromagnetic waves and energy sources", "电磁波与能源"),
            topics: [
              "electromagnetic-waves-middle",
              "energy-sources-middle",
              "signal-timing-middle",
              "solar-energy-middle",
              "saving-energy-in-numbers-middle",
              "power-from-water-and-wind-middle",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "physics",
    title: t("Physics", "物理"),
    description: t(
      "The American high school year of physics, algebra-based: motion, forces, energy, waves, electricity and modern physics.",
      "美国高中一年的物理课，以代数为基础：运动、力、能量、波、电学和近代物理。",
    ),
    group: highSchool,
    references: ["physical-constants", "equations-high-school"],
    requires: [{ subject: "math", course: "algebra-i" }],
    units: [
      {
        title: t("Units and Measurement", "单位与测量"),
        modules: [
          { title: t("Units", "单位"), topics: ["si-units-and-prefixes", "converting-speed-units"] },
          {
            title: t("Measurement", "测量"),
            topics: ["significant-figures", "measurement-and-uncertainty", "errors-in-measurement"],
          },
        ],
      },
      {
        title: t("Motion in One Dimension", "直线运动"),
        modules: [
          {
            title: t("Position and speed", "位置与速率"),
            topics: ["particles-and-frames-of-reference", "distance-and-displacement", "average-speed"],
          },
          { title: t("Velocity and acceleration", "速度与加速度"), topics: ["average-velocity", "acceleration"] },
          {
            title: t("Uniform acceleration", "匀变速直线运动"),
            topics: [
              "equations-of-uniform-acceleration",
              "ratios-in-uniform-acceleration",
              "free-fall",
              "stopping-distance",
              "thrown-upwards",
              "chasing-and-meeting",
            ],
          },
          { title: t("Motion graphs", "运动图像"), topics: ["position-time-graphs", "velocity-time-graphs", "acceleration-time-graphs"] },
        ],
      },
      {
        title: t("Vectors and Motion in Two Dimensions", "矢量与平面运动"),
        modules: [
          { title: t("Vectors", "矢量"), topics: ["scalars-and-vectors", "vector-components", "relative-velocity"] },
          { title: t("Projectiles", "抛体运动"), topics: ["horizontal-launch", "angled-launch"] },
        ],
      },
      {
        title: t("Forces and Newton's Laws", "力与牛顿运动定律"),
        modules: [
          {
            title: t("Forces", "力"),
            topics: ["weight-and-mass", "hookes-law", "resultant-force", "composition-and-resolution-of-forces"],
          },
          {
            title: t("Newton's laws", "牛顿运动定律"),
            topics: ["newtons-first-law", "newtons-second-law", "newtons-third-law", "apparent-weight"],
          },
          { title: t("Friction and equilibrium", "摩擦力与共点力平衡"), topics: ["friction", "equilibrium-of-forces"] },
          {
            title: t("Applying Newton's laws", "牛顿运动定律的应用"),
            topics: ["forces-on-a-slope", "slopes-with-friction", "free-body-diagrams", "connected-bodies"],
          },
        ],
      },
      {
        title: t("Circular Motion and Gravitation", "圆周运动与万有引力"),
        modules: [
          {
            title: t("Circular motion", "圆周运动"),
            topics: [
              "angular-velocity",
              "centripetal-acceleration",
              "centripetal-force",
              "vertical-circles",
              "banked-curves",
              "conical-pendulum",
            ],
          },
          { title: t("Gravitation", "万有引力"), topics: ["universal-gravitation", "gravity-at-a-height"] },
          {
            title: t("Satellites and orbits", "卫星与轨道"),
            topics: ["satellite-orbits", "mass-of-a-planet", "comparing-orbits", "cosmic-velocities", "keplers-laws"],
          },
        ],
      },
      {
        title: t("Work and Energy", "功和能"),
        modules: [
          {
            title: t("Work and energy", "功和能量"),
            topics: ["work-done-by-a-force", "kinetic-energy", "gravitational-potential-energy", "elastic-potential-energy"],
          },
          {
            title: t("Conservation of energy", "能量守恒"),
            topics: ["work-energy-theorem", "conservation-of-mechanical-energy"],
          },
          { title: t("Power and efficiency", "功率与效率"), topics: ["power", "efficiency"] },
        ],
      },
      {
        title: t("Momentum", "动量"),
        modules: [
          { title: t("Momentum and impulse", "动量与冲量"), topics: ["momentum", "impulse"] },
          {
            title: t("Conservation of momentum", "动量守恒"),
            topics: ["conservation-of-momentum", "elastic-and-inelastic-collisions", "explosions-and-recoil"],
          },
        ],
      },
      {
        title: t("Rotation", "转动"),
        modules: [
          { title: t("Torque and equilibrium", "力矩与平衡"), topics: ["torque", "rotational-equilibrium", "centre-of-mass"] },
          {
            title: t("Rotational dynamics", "转动动力学"),
            topics: ["moment-of-inertia", "rotational-kinematics", "newtons-second-law-for-rotation"],
          },
          { title: t("Energy and angular momentum", "转动动能与角动量"), topics: ["rotational-kinetic-energy", "angular-momentum"] },
        ],
      },
      {
        title: t("Oscillations", "振动"),
        modules: [
          { title: t("Simple harmonic motion", "简谐运动"), topics: ["simple-harmonic-motion", "mass-on-a-spring", "simple-pendulum"] },
          {
            title: t("Energy, graphs and resonance", "能量、图像与共振"),
            topics: ["energy-in-shm", "displacement-time-graphs-of-shm", "damping-and-resonance"],
          },
        ],
      },
      {
        title: t("Waves", "机械波"),
        modules: [
          {
            title: t("Describing waves", "波的描述"),
            topics: ["wave-properties", "the-wave-equation", "wave-graphs", "wave-speed-on-a-string"],
          },
          {
            title: t("Superposition and standing waves", "波的叠加与驻波"),
            topics: ["superposition-and-interference", "standing-waves", "standing-waves-in-pipes"],
          },
          {
            title: t("Wave behaviour", "波的现象"),
            topics: ["reflection-refraction-and-diffraction-of-waves", "doppler-effect", "intensity-of-a-wave"],
          },
        ],
      },
      {
        title: t("Light", "光"),
        modules: [
          {
            title: t("Refraction", "光的折射"),
            topics: ["snells-law", "refractive-index-and-speed", "total-internal-reflection", "rays-in-blocks-and-prisms"],
          },
          {
            title: t("Lenses and mirrors", "透镜与球面镜"),
            topics: ["thin-lens-equation", "spherical-mirrors"],
          },
          {
            title: t("Wave optics", "光的波动性"),
            topics: [
              "double-slit-interference",
              "measuring-the-wavelength-of-light",
              "thin-film-interference",
              "diffraction-of-light",
              "polarization-and-lasers",
            ],
          },
        ],
      },
      {
        title: t("Fluids", "流体"),
        modules: [
          { title: t("Density and pressure", "密度与压强"), topics: ["density", "pressure", "pressure-in-a-liquid", "hydraulic-systems"] },
          { title: t("Buoyancy", "浮力"), topics: ["buoyancy", "floating-and-sinking"] },
          { title: t("Fluids in motion", "流体的运动"), topics: ["continuity-equation", "bernoullis-equation"] },
        ],
      },
      {
        title: t("Thermal Physics", "热学"),
        modules: [
          {
            title: t("Molecules and temperature", "分子动理论与温度"),
            topics: [
              "molecular-kinetic-theory",
              "brownian-motion-and-molecular-forces",
              "temperature-and-internal-energy",
              "gas-pressure-from-molecules",
            ],
          },
          {
            title: t("Gas laws", "气体实验定律"),
            topics: ["boyles-law", "charles-and-gay-lussacs-laws", "ideal-gas-law", "gas-columns-and-pistons"],
          },
          {
            title: t("Solids and liquids", "固体和液体"),
            topics: ["solids-and-liquids"],
          },
          {
            title: t("Laws of thermodynamics", "热力学定律"),
            topics: ["first-law-of-thermodynamics", "thermodynamic-processes", "second-law-and-heat-engines"],
          },
        ],
      },
      {
        title: t("Electric Fields", "静电场"),
        modules: [
          {
            title: t("Charges and forces", "电荷与库仑定律"),
            topics: ["electric-charge", "coulombs-law", "forces-from-several-charges"],
          },
          {
            title: t("The electric field", "电场"),
            topics: ["electric-field-strength", "electric-field-lines"],
          },
          {
            title: t("Potential and potential difference", "电势与电势差"),
            topics: ["electric-potential", "uniform-field-and-potential-difference", "equipotential-surfaces"],
          },
          {
            title: t("Capacitors and charged particles", "电容器与带电粒子的运动"),
            topics: ["capacitors", "motion-of-charged-particles"],
          },
        ],
      },
      {
        title: t("Electric Circuits", "电路"),
        modules: [
          {
            title: t("Current and resistance", "电流与电阻"),
            topics: ["electric-current", "resistance-and-ohms-law", "resistivity"],
          },
          {
            title: t("Series and parallel circuits", "串联和并联电路"),
            topics: ["series-circuits", "parallel-circuits", "combinations-of-resistors", "ammeters-and-voltmeters"],
          },
          {
            title: t("Electrical energy and power", "电能与电功率"),
            topics: ["electrical-power", "heating-effect-and-motors"],
          },
          {
            title: t("Closed circuits", "闭合电路"),
            topics: ["emf-and-internal-resistance", "measuring-emf-and-internal-resistance", "dynamic-circuit-analysis"],
          },
        ],
      },
      {
        title: t("Magnetic Fields", "磁场"),
        modules: [
          {
            title: t("Magnetic fields", "磁场"),
            topics: ["magnetic-fields-and-field-lines", "magnetic-flux-density-and-flux"],
          },
          {
            title: t("Forces on currents", "安培力"),
            topics: ["force-on-a-current-carrying-wire", "forces-between-parallel-currents", "the-motor-effect"],
          },
          {
            title: t("Forces on moving charges", "洛伦兹力"),
            topics: ["lorentz-force", "circular-motion-in-a-magnetic-field", "particles-in-a-bounded-field"],
          },
          {
            title: t("Applications", "洛伦兹力的应用"),
            topics: ["velocity-selector", "mass-spectrometer", "cyclotron", "hall-effect"],
          },
        ],
      },
      {
        title: t("Electromagnetic Induction and Alternating Current", "电磁感应与交变电流"),
        modules: [
          {
            title: t("Induction", "电磁感应"),
            topics: ["faradays-law", "lenzs-law", "motional-emf", "rods-on-rails"],
          },
          {
            title: t("Induction effects", "自感、互感与涡流"),
            topics: ["self-and-mutual-induction", "eddy-currents-and-damping"],
          },
          {
            title: t("Alternating current", "交变电流"),
            topics: ["generating-alternating-current", "describing-alternating-current", "transformers", "power-transmission"],
          },
          {
            title: t("Electromagnetic waves and sensors", "电磁波与传感器"),
            topics: ["lc-oscillation-and-electromagnetic-waves", "sensors"],
          },
        ],
      },
      {
        title: t("Modern Physics", "近代物理"),
        modules: [
          {
            title: t("Quanta and photons", "能量子与光子"),
            topics: [
              "blackbody-radiation-and-energy-quanta",
              "photoelectric-effect",
              "stopping-voltage-and-photoelectric-graphs",
              "photon-momentum",
              "matter-waves",
            ],
          },
          {
            title: t("Atoms", "原子结构"),
            topics: ["models-of-the-atom", "bohr-model"],
          },
          {
            title: t("Nuclei", "原子核"),
            topics: ["radioactivity", "nuclear-decay", "half-life", "nuclear-binding-energy", "fission-and-fusion"],
          },
        ],
      },
    ],
  },
  {
    id: "physics-hs-required",
    title: t("Senior Required Physics", "高中物理必修"),
    description: t(
      "The required modules of Chinese senior high school physics: describing motion, the laws of motion, curvilinear motion and gravitation, mechanical energy, relativity, the electrostatic field, circuits, an introduction to magnetic fields, and energy and sustainable development.",
      "中国普通高中物理的必修模块：运动的描述、牛顿运动定律、曲线运动与万有引力、机械能、相对论时空观、静电场、电路及其应用、磁场初步、能源与可持续发展。",
    ),
    group: highSchool,
    references: ["physical-constants", "equations-high-school"],
    requires: [
      { subject: "math", course: "8th-grade-math" },
      { subject: "math", course: "precalculus", alongside: true },
    ],
    units: [
      {
        title: t("Describing Motion and Physical Models", "运动的描述与物理模型"),
        modules: [
          {
            title: t("Quantities and units", "物理量与单位"),
            topics: [
              "si-units-and-prefixes",
              "converting-speed-units",
              "significant-figures",
              "measurement-and-uncertainty",
              "errors-in-measurement",
              "vernier-callipers-and-micrometers",
            ],
          },
          {
            title: t("Describing motion", "运动的描述"),
            topics: ["particles-and-frames-of-reference", "distance-and-displacement", "average-speed", "average-velocity", "acceleration"],
          },
          {
            title: t("Uniformly accelerated motion", "匀变速直线运动的研究"),
            topics: [
              "equations-of-uniform-acceleration",
              "position-time-graphs",
              "velocity-time-graphs",
              "acceleration-time-graphs",
              "ratios-in-uniform-acceleration",
              "gaokao-lab-ticker-tape",
              "gaokao-lab-photogates",
              "free-fall",
              "thrown-upwards",
              "gaokao-thrown-up-from-a-height",
              "stopping-distance",
              "chasing-and-meeting",
              "interpreting-motion-graphs",
              "measuring-free-fall",
            ],
          },
        ],
      },
      {
        title: t("Interaction and the Laws of Motion", "相互作用与运动定律"),
        modules: [
          {
            title: t("Interaction", "相互作用"),
            topics: [
              "scalars-and-vectors",
              "vector-components",
              "displacement-on-a-plane",
              "weight-and-mass",
              "hookes-law",
              "resultant-force",
              "composition-and-resolution-of-forces",
              "gaokao-lab-spring-constant",
              "gaokao-lab-parallelogram-of-forces",
            ],
          },
          {
            title: t("Newton's laws of motion", "牛顿运动定律"),
            topics: [
              "newtons-first-law",
              "newtons-second-law",
              "newtons-third-law",
              "friction",
              "gaokao-force-then-removed",
              "friction-as-the-pull-grows",
              "units-in-mechanics",
              "gaokao-lab-newtons-second-law",
            ],
          },
          {
            title: t("Applying the laws of motion", "牛顿运动定律的应用"),
            topics: [
              "equilibrium-of-forces",
              "forces-on-a-slope",
              "apparent-weight",
              "gaokao-overweight-and-weightlessness",
              "slopes-with-friction",
              "gaokao-lab-coefficient-of-friction",
              "gaokao-block-on-a-rough-incline",
              "gaokao-up-and-back-down-a-slope",
              "free-body-diagrams",
              "connected-bodies",
              "stacked-blocks-with-friction",
              "dynamic-equilibrium",
              "instantaneous-acceleration",
            ],
          },
        ],
      },
      {
        title: t("Curvilinear Motion and Universal Gravitation", "曲线运动与万有引力"),
        modules: [
          {
            title: t("Projectile motion", "抛体运动"),
            topics: [
              "relative-velocity",
              "gaokao-crossing-a-river",
              "horizontal-launch",
              "angled-launch",
              "velocities-at-the-ends-of-a-rope",
              "projectiles-onto-a-slope",
              "conditions-for-curvilinear-motion",
              "gaokao-lab-projectile-motion",
            ],
          },
          {
            title: t("Circular motion", "圆周运动"),
            topics: [
              "angular-velocity",
              "centripetal-acceleration",
              "centripetal-force",
              "vertical-circles",
              "gaokao-car-over-a-bridge",
              "banked-curves",
              "conical-pendulum",
              "belts-and-gears",
              "centrifugal-motion",
              "gaokao-lab-centripetal-force",
            ],
          },
          {
            title: t("Universal gravitation", "万有引力定律"),
            topics: [
              "universal-gravitation",
              "gravity-at-a-height",
              "satellite-orbits",
              "gaokao-binary-stars",
              "keplers-laws",
              "gaokao-satellite-changing-orbit",
              "mass-of-a-planet",
            ],
          },
          { title: t("Space flight", "宇宙航行"), topics: ["comparing-orbits", "satellites-lining-up-again", "cosmic-velocities"] },
        ],
      },
      {
        title: t("Mechanical Energy and Its Conservation", "机械能及其守恒定律"),
        modules: [
          {
            title: t("Work and energy", "功和能"),
            topics: [
              "work-done-by-a-force",
              "work-by-a-varying-force",
              "kinetic-energy",
              "gaokao-conveyor-belts",
              "gravitational-potential-energy",
              "elastic-potential-energy",
              "work-energy-theorem",
              "work-energy-theorem-over-a-whole-journey",
            ],
          },
          {
            title: t("Conservation of mechanical energy", "机械能守恒定律"),
            topics: [
              "conservation-of-mechanical-energy",
              "energy-of-circular-orbits",
              "gaokao-balls-on-a-light-rod",
              "gaokao-vertical-loop",
              "work-and-changes-of-energy",
              "energy-of-connected-bodies",
              "gaokao-lab-mechanical-energy",
            ],
          },
          {
            title: t("Power and efficiency", "功率与效率"),
            topics: ["power", "average-and-instantaneous-power", "efficiency", "starting-a-vehicle"],
          },
        ],
      },
      {
        title: t("Relativity and the Limits of Newtonian Mechanics", "相对论时空观与牛顿力学的局限性"),
        modules: [
          {
            title: t("Special relativity", "狭义相对论初步"),
            topics: ["postulates-of-special-relativity", "time-dilation", "length-contraction", "limits-of-newtonian-mechanics"],
          },
        ],
      },
      {
        title: t("Electrostatic Field", "静电场"),
        modules: [
          {
            title: t("Charges and forces", "电荷与库仑定律"),
            topics: ["electric-charge", "coulombs-law", "gaokao-three-charges-in-balance", "forces-from-several-charges"],
          },
          {
            title: t("The electric field", "电场"),
            topics: [
              "electric-field-strength",
              "gaokao-ball-on-a-string-in-a-field",
              "gaokao-field-of-two-point-charges",
              "electric-field-lines",
              "electrostatic-induction-and-shielding",
            ],
          },
          {
            title: t("Potential and potential difference", "电势与电势差"),
            topics: [
              "electric-potential",
              "gaokao-potential-along-an-axis",
              "uniform-field-and-potential-difference",
              "gaokao-oil-drop",
              "gaokao-work-and-potential",
              "equipotential-surfaces",
              "field-and-potential-graphs",
              "potentials-in-a-uniform-field",
            ],
          },
          {
            title: t("Capacitors and charged particles", "电容器与带电粒子的运动"),
            topics: [
              "capacitors",
              "gaokao-capacitor-in-a-circuit",
              "gaokao-capacitor-plates-moved",
              "breakdown-of-air-and-insulators",
              "motion-of-charged-particles",
              "particles-in-alternating-electric-fields",
              "gaokao-accelerate-then-deflect",
              "energy-of-a-charge-in-a-field",
              "charged-bodies-under-gravity-and-a-field",
              "gaokao-lab-capacitor-discharge",
            ],
          },
        ],
      },
      {
        title: t("Circuits and Their Applications", "电路及其应用"),
        modules: [
          {
            title: t("Current and resistance", "电流与电阻"),
            topics: ["electric-current", "resistance-and-ohms-law", "gaokao-lab-bridge", "gaokao-lab-lamp-characteristic", "resistivity"],
          },
          {
            title: t("Series and parallel circuits", "串联和并联电路"),
            topics: [
              "series-circuits",
              "parallel-circuits",
              "combinations-of-resistors",
              "ammeters-and-voltmeters",
              "gaokao-lab-half-deflection",
              "gaokao-lab-ammeter-inside-or-outside",
              "gaokao-lab-converting-a-galvanometer",
              "gaokao-lab-resistivity",
              "rheostat-as-limiter-or-divider",
            ],
          },
          {
            title: t("Electrical energy and power", "电能与电功率"),
            topics: ["electrical-power", "brightness-of-bulbs", "heating-effect-and-motors", "gaokao-motor-in-a-circuit"],
          },
          {
            title: t("Closed circuits", "闭合电路"),
            topics: [
              "emf-and-internal-resistance",
              "gaokao-lab-ohmmeter",
              "potentials-in-a-circuit",
              "batteries-of-cells",
              "measuring-emf-and-internal-resistance",
              "dynamic-circuit-analysis",
              "gaokao-rheostat-and-greatest-power",
              "gaokao-power-in-a-circuit",
              "efficiency-of-a-source",
              "the-multimeter",
            ],
          },
        ],
      },
      {
        title: t("Electromagnetism and Electromagnetic Waves", "电磁感应与电磁波初步"),
        modules: [
          {
            title: t("Magnetic fields and flux", "磁场与磁通量"),
            topics: [
              "magnetic-fields-and-field-lines",
              "magnetic-flux-density-and-flux",
              "components-of-the-earths-field",
              "adding-magnetic-fields",
              "electromagnetic-waves-and-the-spectrum",
              "electromagnetic-induction-middle",
              "blackbody-radiation-and-energy-quanta",
            ],
          },
        ],
      },
      {
        title: t("Energy and Sustainable Development", "能源与可持续发展"),
        modules: [
          {
            title: t("Energy, its quality and its sources", "能量的转化、耗散与能源"),
            topics: [
              "energy-conversion-efficiency",
              "energy-dissipation-and-direction",
              "energy-sources-and-sustainability",
              "power-stations-and-stored-energy",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "physics-hs-selective",
    title: t("Senior Selective Physics", "高中物理选择性必修"),
    description: t(
      "The selective required modules of Chinese senior high school physics: momentum, oscillations and waves, light, magnetic fields and induction, alternating current and electromagnetic waves, thermal physics, and atoms and nuclei.",
      "中国普通高中物理的选择性必修模块：动量、机械振动与机械波、光、磁场与电磁感应、交变电流与电磁波、热学、原子与原子核。",
    ),
    group: highSchool,
    references: ["physical-constants", "equations-high-school"],
    requires: [{ subject: "math", course: "precalculus" }],
    units: [
      {
        title: t("Momentum and Its Conservation", "动量守恒定律"),
        modules: [
          {
            title: t("Momentum and impulse", "动量与动量定理"),
            topics: ["momentum", "impulse", "applying-the-momentum-theorem"],
          },
          {
            title: t("Conservation of momentum", "动量守恒定律及其应用"),
            topics: [
              "conservation-of-momentum",
              "elastic-and-inelastic-collisions",
              "explosions-and-recoil",
              "rocket-propulsion",
              "person-and-boat",
              "judging-collisions",
              "gaokao-lab-momentum-conservation",
            ],
          },
        ],
      },
      {
        title: t("Mechanical Oscillations", "机械振动"),
        modules: [
          {
            title: t("Simple harmonic motion", "简谐运动"),
            topics: [
              "simple-harmonic-motion",
              "mass-on-a-spring",
              "simple-pendulum",
              "vertical-spring-oscillator",
              "pendulums-in-other-conditions",
              "gaokao-lab-pendulum",
            ],
          },
          {
            title: t("Energy, graphs and resonance", "能量、图像与共振"),
            topics: ["energy-in-shm", "displacement-time-graphs-of-shm", "damping-and-resonance", "equation-of-simple-harmonic-motion"],
          },
        ],
      },
      {
        title: t("Mechanical Waves", "机械波"),
        modules: [
          {
            title: t("Describing waves", "波的描述"),
            topics: ["wave-properties", "the-wave-equation", "wave-graphs", "wave-speed-on-a-string", "multiple-solutions-of-waves"],
          },
          {
            title: t("Superposition and wave behaviour", "波的叠加与波的现象"),
            topics: [
              "superposition-and-interference",
              "standing-waves",
              "reflection-refraction-and-diffraction-of-waves",
              "doppler-effect",
            ],
          },
        ],
      },
      {
        title: t("Light", "光"),
        modules: [
          {
            title: t("Refraction and total internal reflection", "光的折射与全反射"),
            topics: [
              "snells-law",
              "refractive-index-and-speed",
              "light-through-a-parallel-sided-block",
              "total-internal-reflection",
              "light-in-optical-fibres",
              "rays-in-blocks-and-prisms",
              "gaokao-lab-refractive-index-of-glass",
            ],
          },
          {
            title: t("Interference, diffraction and polarization", "光的干涉、衍射和偏振"),
            topics: [
              "double-slit-interference",
              "measuring-the-wavelength-of-light",
              "thin-film-interference",
              "diffraction-of-light",
              "polarization-and-lasers",
              "colour-and-refractive-index",
            ],
          },
        ],
      },
      {
        title: t("Magnetic Fields and Their Forces", "安培力与洛伦兹力"),
        modules: [
          {
            title: t("Forces on currents", "安培力"),
            topics: [
              "force-on-a-current-carrying-wire",
              "forces-between-parallel-currents",
              "the-motor-effect",
              "ampere-force-in-practice",
              "electromagnetic-rail-launcher",
            ],
          },
          {
            title: t("Forces on moving charges", "洛伦兹力"),
            topics: [
              "lorentz-force",
              "circular-motion-in-a-magnetic-field",
              "particles-in-a-bounded-field",
              "particles-from-a-point-source",
            ],
          },
          {
            title: t("Applications", "洛伦兹力的应用"),
            topics: ["velocity-selector", "mass-spectrometer", "cyclotron", "hall-effect", "magnetohydrodynamic-generator"],
          },
        ],
      },
      {
        title: t("Electromagnetic Induction and Its Applications", "电磁感应及其应用"),
        modules: [
          {
            title: t("Induction", "电磁感应"),
            topics: [
              "faradays-law",
              "induced-electric-fields-and-the-betatron",
              "lenzs-law",
              "induced-current-direction-experiment",
              "motional-emf",
              "rods-on-rails",
              "rotating-rod-emf",
              "voltages-in-induction-circuits",
            ],
          },
          {
            title: t("Induction effects", "自感、互感与涡流"),
            topics: ["self-and-mutual-induction", "eddy-currents-and-damping"],
          },
        ],
      },
      {
        title: t("Alternating Current, Electromagnetic Waves and Sensors", "交变电流、电磁波与传感器"),
        modules: [
          {
            title: t("Alternating current", "交变电流"),
            topics: [
              "generating-alternating-current",
              "describing-alternating-current",
              "average-and-effective-values-of-ac",
              "transformers",
              "power-transmission",
              "transformers-with-several-coils",
              "transformer-with-a-load-in-the-primary",
              "gaokao-lab-transformer",
            ],
          },
          {
            title: t("Electromagnetic waves and sensors", "电磁振荡、电磁波与传感器"),
            topics: [
              "lc-oscillation-and-electromagnetic-waves",
              "sensors",
              "sending-and-receiving-radio-waves",
              "gaokao-lab-thermistor-alarm",
            ],
          },
        ],
      },
      {
        title: t("Solids, Liquids and Gases", "固体、液体和气体"),
        modules: [
          {
            title: t("Molecular kinetic theory", "分子动理论"),
            topics: [
              "molecular-kinetic-theory",
              "brownian-motion-and-molecular-forces",
              "temperature-and-internal-energy",
              "gas-pressure-from-molecules",
              "gaokao-lab-oil-film",
            ],
          },
          {
            title: t("Gas laws", "气体实验定律"),
            topics: [
              "boyles-law",
              "charles-and-gay-lussacs-laws",
              "ideal-gas-law",
              "gas-columns-and-pistons",
              "gases-of-changing-mass",
              "gaokao-lab-boyles-law",
            ],
          },
          {
            title: t("Solids and liquids", "固体和液体"),
            topics: ["solids-and-liquids", "saturated-vapour-and-humidity"],
          },
        ],
      },
      {
        title: t("The Laws of Thermodynamics", "热力学定律"),
        modules: [
          {
            title: t("The first and second laws", "热力学第一定律和第二定律"),
            topics: [
              "work-heat-and-internal-energy",
              "first-law-of-thermodynamics",
              "thermodynamic-processes",
              "first-law-with-the-gas-laws",
              "second-law-and-heat-engines",
              "refrigerators-and-air-conditioners",
            ],
          },
        ],
      },
      {
        title: t("Wave-Particle Duality", "波粒二象性"),
        modules: [
          {
            title: t("Quanta and photons", "能量子与光子"),
            topics: [
              "blackbody-radiation-and-energy-quanta",
              "photoelectric-effect",
              "stopping-voltage-and-photoelectric-graphs",
              "photocells-and-saturation-current",
              "photon-momentum",
              "matter-waves",
              "heisenberg-uncertainty-principle",
            ],
          },
        ],
      },
      {
        title: t("Atoms and Nuclei", "原子与原子核"),
        modules: [
          {
            title: t("Atoms", "原子结构"),
            topics: ["models-of-the-atom", "bohr-model", "hydrogen-spectrum-and-the-balmer-series", "excitation-and-ionization"],
          },
          {
            title: t("Nuclei", "原子核"),
            topics: [
              "radioactivity",
              "nuclear-decay",
              "half-life",
              "attenuation-of-gamma-rays",
              "nuclear-binding-energy",
              "artificial-transmutation-and-the-neutron",
              "fission-and-fusion",
              "detecting-and-using-radiation",
              "quarks-and-the-standard-model",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "gaokao-physics",
    title: t("Gaokao Physics", "高考物理"),
    description: t(
      "Exam questions in the style of the Gaokao papers on the senior standard: mechanics, electricity and magnetism, thermal physics, optics and modern physics, and experiments.",
      "按普通高中物理课程标准、仿高考试卷风格的考试题：力学、电磁学、热学、光学与近代物理，以及实验。",
    ),
    group: t("Exams", "考试"),
    references: ["physical-constants"],
    requires: [{ subject: "math", course: "precalculus" }],
    units: [
      {
        title: t("Mechanics", "力学"),
        modules: [
          {
            title: t("Motion and force", "运动与力"),
            topics: ["gaokao-force-then-removed", "gaokao-projectile-onto-a-slope", "gaokao-conveyor-belts"],
          },
          {
            title: t("Circular motion and gravitation", "圆周运动与万有引力"),
            topics: ["gaokao-vertical-loop", "gaokao-gravitation-and-orbits", "satellites-lining-up-again"],
          },
          {
            title: t("Momentum and energy", "动量与能量"),
            topics: ["gaokao-block-on-a-board", "gaokao-collisions-with-a-spring"],
          },
          {
            title: t("More exam models of mechanics and waves", "更多力学与波的高考模型"),
            topics: [
              "gaokao-connected-bodies",
              "gaokao-up-and-back-down-a-slope",
              "gaokao-chasing-and-meeting",
              "gaokao-power-of-a-vehicle",
              "gaokao-bullet-into-a-block",
              "gaokao-wave-graphs",
              "gaokao-spring-oscillator",
              "gaokao-two-source-interference",
              "gaokao-crossing-a-river",
              "gaokao-load-on-a-rope",
              "gaokao-car-on-a-banked-bend",
              "gaokao-satellite-changing-orbit",
              "gaokao-ball-bouncing-off-the-floor",
              "gaokao-block-on-a-movable-arc",
              "gaokao-simple-pendulum",
              "gaokao-overweight-and-weightlessness",
              "gaokao-block-on-a-rough-incline",
              "gaokao-thrown-up-from-a-height",
              "gaokao-conical-pendulum",
              "gaokao-car-over-a-bridge",
              "gaokao-explosions",
              "gaokao-binary-stars",
              "gaokao-force-of-a-jet",
              "gaokao-balls-on-a-light-rod",
            ],
          },
        ],
      },
      {
        title: t("Electricity and Magnetism", "电磁学"),
        modules: [
          {
            title: t("Circuits", "电路"),
            topics: ["gaokao-power-in-a-circuit"],
          },
          {
            title: t("Charged particles in fields", "带电粒子在场中的运动"),
            topics: [
              "gaokao-accelerate-then-deflect",
              "gaokao-particles-in-magnetic-fields",
              "gaokao-selector-and-spectrometer",
              "particles-in-alternating-electric-fields",
            ],
          },
          {
            title: t("Electromagnetic induction and alternating current", "电磁感应与交变电流"),
            topics: ["gaokao-rods-on-rails", "gaokao-power-transmission", "two-rods-on-rails"],
          },
          {
            title: t("More exam models of fields and induction", "更多电场与电磁感应的高考模型"),
            topics: [
              "gaokao-work-and-potential",
              "gaokao-ball-on-a-string-in-a-field",
              "gaokao-coil-entering-a-field",
              "gaokao-rod-falling-on-rails",
              "gaokao-ac-generator",
              "gaokao-ideal-transformer",
              "gaokao-capacitor-plates-moved",
              "gaokao-motor-in-a-circuit",
              "gaokao-rheostat-and-greatest-power",
              "gaokao-cyclotron",
              "gaokao-circular-field-region",
              "gaokao-hall-effect",
              "gaokao-three-charges-in-balance",
              "gaokao-field-of-two-point-charges",
              "gaokao-rod-on-an-incline",
              "gaokao-particle-crossing-a-field-strip",
              "gaokao-charge-through-a-coil",
              "gaokao-effective-value-of-a-current",
              "gaokao-potential-along-an-axis",
              "gaokao-oil-drop",
              "gaokao-capacitor-in-a-circuit",
              "gaokao-coil-in-a-changing-field",
              "gaokao-rotating-rod-and-disc",
              "gaokao-lc-oscillation",
              "gaokao-self-induction",
              "charged-particles-in-combined-fields",
            ],
          },
        ],
      },
      {
        title: t("Thermal Physics, Optics and Modern Physics", "热学、光学与近代物理"),
        modules: [
          {
            title: t("Gases and the first law", "气体与热力学第一定律"),
            topics: [
              "gaokao-gas-in-a-cylinder",
              "gaokao-mercury-in-a-tube",
              "gaokao-first-law-with-a-gas",
              "gaokao-inflating-and-pumping-out",
              "gaokao-gas-at-constant-pressure-or-volume",
              "gaokao-estimates-of-molecules",
              "gaokao-gas-in-two-chambers",
            ],
          },
          {
            title: t("Geometric optics", "几何光学"),
            topics: ["gaokao-refraction-and-total-reflection", "gaokao-light-in-a-semicircular-block"],
          },
          {
            title: t("Atoms and nuclei", "原子与原子核"),
            topics: [
              "gaokao-photoelectric-effect",
              "gaokao-energy-levels-and-nuclei",
              "gaokao-decay-in-a-magnetic-field",
              "gaokao-hydrogen-lines-and-metals",
              "gaokao-half-life",
              "gaokao-matter-waves",
              "gaokao-nuclear-energy",
            ],
          },
        ],
      },
      {
        title: t("Experiments", "实验"),
        modules: [
          {
            title: t("Experiments of mechanics", "力学实验"),
            topics: [
              "gaokao-lab-ticker-tape",
              "gaokao-lab-newtons-second-law",
              "gaokao-lab-spring-constant",
              "gaokao-lab-mechanical-energy",
              "gaokao-lab-pendulum",
              "gaokao-lab-projectile-motion",
              "gaokao-lab-momentum-conservation",
              "gaokao-lab-parallelogram-of-forces",
              "gaokao-lab-centripetal-force",
              "gaokao-lab-photogates",
              "gaokao-lab-coefficient-of-friction",
            ],
          },
          {
            title: t("Experiments of electricity", "电学实验"),
            topics: [
              "gaokao-lab-resistivity",
              "gaokao-lab-emf-and-internal-resistance",
              "gaokao-lab-converting-a-galvanometer",
              "gaokao-lab-ohmmeter",
              "gaokao-lab-ammeter-inside-or-outside",
              "gaokao-lab-capacitor-discharge",
              "gaokao-lab-transformer",
              "gaokao-lab-half-deflection",
              "gaokao-lab-bridge",
              "gaokao-lab-lamp-characteristic",
              "gaokao-lab-thermistor-alarm",
            ],
          },
          {
            title: t("Experiments of heat", "热学实验"),
            topics: ["gaokao-lab-oil-film", "gaokao-lab-boyles-law"],
          },
          {
            title: t("Experiments of optics", "光学实验"),
            topics: ["gaokao-lab-double-slit", "gaokao-lab-refractive-index-of-glass"],
          },
        ],
      },
    ],
  },
  {
    id: "ap-physics-1",
    title: t("AP Physics 1", "AP 物理 1"),
    description: t(
      "The algebra-based AP course in the order of its course and exam description: kinematics, dynamics, energy, momentum, rotation, oscillations and fluids.",
      "以代数为基础的 AP 课程，按其课程与考试说明的顺序：运动学、动力学、能量、动量、转动、振动和流体。",
    ),
    group: t("AP", "AP"),
    references: ["physical-constants", "equations-ap"],
    requires: [
      { subject: "math", course: "geometry" },
      { subject: "math", course: "algebra-ii", alongside: true },
    ],
    units: [
      {
        title: t("Kinematics", "运动学"),
        modules: [
          {
            title: t("Units and measurement", "单位与测量"),
            topics: [
              "si-units-and-prefixes",
              "converting-speed-units",
              "significant-figures",
              "measurement-and-uncertainty",
              "errors-in-measurement",
            ],
          },
          {
            title: t("Motion in one dimension", "直线运动"),
            topics: [
              "distance-and-displacement",
              "average-speed",
              "average-velocity",
              "acceleration",
              "equations-of-uniform-acceleration",
              "free-fall",
              "thrown-upwards",
              "ratios-in-uniform-acceleration",
              "stopping-distance",
              "chasing-and-meeting",
            ],
          },
          {
            title: t("Representing motion", "运动的表示"),
            topics: ["position-time-graphs", "velocity-time-graphs", "interpreting-motion-graphs", "acceleration-time-graphs"],
          },
          {
            title: t("Motion in two dimensions", "平面运动"),
            topics: [
              "scalars-and-vectors",
              "vector-components",
              "relative-velocity",
              "horizontal-launch",
              "angled-launch",
              "projectiles-launched-from-a-height",
            ],
          },
        ],
      },
      {
        title: t("Force and Translational Dynamics", "力与平动动力学"),
        modules: [
          {
            title: t("Forces and Newton's laws", "力与牛顿定律"),
            topics: ["weight-and-mass", "resultant-force", "newtons-first-law", "newtons-second-law", "newtons-third-law"],
          },
          {
            title: t("Kinds of force", "各种力"),
            topics: [
              "composition-and-resolution-of-forces",
              "hookes-law",
              "friction",
              "friction-as-the-pull-grows",
              "apparent-weight",
              "equilibrium-of-forces",
              "dynamic-equilibrium",
              "forces-on-a-slope",
              "slopes-with-friction",
              "free-body-diagrams",
              "connected-bodies",
              "bodies-linked-across-a-slope",
              "stacked-blocks-with-friction",
            ],
          },
          {
            title: t("Circular motion", "圆周运动"),
            topics: [
              "angular-velocity",
              "centripetal-acceleration",
              "centripetal-force",
              "vertical-circles",
              "banked-curves",
              "conical-pendulum",
            ],
          },
          {
            title: t("Gravitation", "万有引力"),
            topics: ["universal-gravitation", "gravitational-forces-of-two-bodies", "gravity-at-a-height", "satellite-orbits"],
          },
        ],
      },
      {
        title: t("Work, Energy and Power", "功、能与功率"),
        modules: [
          {
            title: t("Work and energy", "功和能"),
            topics: [
              "work-done-by-a-force",
              "kinetic-energy",
              "work-energy-theorem",
              "gravitational-potential-energy",
              "elastic-potential-energy",
              "conservative-and-nonconservative-forces",
            ],
          },
          {
            title: t("Conservation of energy and power", "能量守恒与功率"),
            topics: [
              "conservation-of-mechanical-energy",
              "energy-of-connected-bodies",
              "energy-in-vertical-loops",
              "work-by-external-forces-on-a-system",
              "power",
              "starting-a-vehicle",
              "efficiency",
            ],
          },
        ],
      },
      {
        title: t("Linear Momentum", "动量"),
        modules: [
          { title: t("Momentum and impulse", "动量与冲量"), topics: ["momentum", "impulse"] },
          {
            title: t("Conservation of momentum", "动量守恒"),
            topics: [
              "conservation-of-momentum",
              "elastic-and-inelastic-collisions",
              "judging-collisions",
              "collisions-through-a-spring",
              "ballistic-pendulum",
              "explosions-and-recoil",
            ],
          },
        ],
      },
      {
        title: t("Torque and Rotational Dynamics", "力矩与转动动力学"),
        modules: [
          { title: t("Rotational kinematics", "转动运动学"), topics: ["rotational-kinematics"] },
          {
            title: t("Torque and equilibrium", "力矩与平衡"),
            topics: [
              "torque",
              "rotational-equilibrium",
              "centre-of-mass",
              "person-and-boat",
              "motion-of-the-centre-of-mass",
              "static-equilibrium-of-extended-bodies",
              "tangential-and-centripetal-acceleration",
            ],
          },
          { title: t("Rotational dynamics", "转动动力学"), topics: ["moment-of-inertia", "newtons-second-law-for-rotation"] },
        ],
      },
      {
        title: t("Energy and Momentum of Rotating Systems", "转动系统的能量与动量"),
        modules: [
          {
            title: t("Rotational energy and angular momentum", "转动动能与角动量"),
            topics: [
              "rotational-kinetic-energy",
              "work-and-power-of-a-torque",
              "pulleys-with-mass",
              "rods-swinging-on-a-pivot",
              "angular-momentum",
              "angular-impulse",
              "energy-when-angular-momentum-is-conserved",
              "rolling-without-slipping",
              "rolling-with-slipping",
              "energy-of-circular-orbits",
            ],
          },
          { title: t("Orbits", "轨道运动"), topics: ["comparing-orbits", "keplers-laws", "mass-of-a-planet"] },
        ],
      },
      {
        title: t("Oscillations", "振动"),
        modules: [
          {
            title: t("Simple harmonic motion", "简谐运动"),
            topics: [
              "simple-harmonic-motion",
              "mass-on-a-spring",
              "vertical-spring-oscillator",
              "springs-in-series-and-parallel",
              "simple-pendulum",
              "linearizing-experimental-data",
            ],
          },
          {
            title: t("Energy, graphs and resonance", "能量、图像与共振"),
            topics: ["energy-in-shm", "displacement-time-graphs-of-shm", "equation-of-simple-harmonic-motion", "damping-and-resonance"],
          },
        ],
      },
      {
        title: t("Fluids", "流体"),
        modules: [
          {
            title: t("Density and pressure", "密度与压强"),
            topics: ["density", "pressure", "pressure-in-a-liquid", "gauge-pressure-and-manometers", "hydraulic-systems"],
          },
          { title: t("Buoyancy", "浮力"), topics: ["buoyancy", "forces-on-submerged-bodies", "floating-and-sinking"] },
          { title: t("Fluids in motion", "流体的运动"), topics: ["continuity-equation", "bernoullis-equation", "jets-from-a-tank"] },
        ],
      },
    ],
  },
  {
    id: "ap-physics-2",
    title: t("AP Physics 2", "AP 物理 2"),
    description: t(
      "The second algebra-based AP course in the order of its course and exam description: thermodynamics, electric force, field and potential, circuits, magnetism and electromagnetism, geometric optics, waves and physical optics, and modern physics.",
      "以代数为基础的第二门 AP 课程，按其课程与考试说明的顺序：热力学，电力、电场与电势，电路，磁与电磁学，几何光学，波、声与物理光学，近代物理。",
    ),
    group: t("AP", "AP"),
    references: ["physical-constants", "equations-ap"],
    requires: [
      { subject: "math", course: "algebra-ii" },
      { subject: "math", course: "precalculus", alongside: true },
    ],
    units: [
      {
        title: t("Thermodynamics", "热力学"),
        modules: [
          {
            title: t("Kinetic theory and gases", "分子动理论与气体"),
            topics: [
              "molecular-kinetic-theory",
              "temperature-and-internal-energy",
              "gas-pressure-from-molecules",
              "boyles-law",
              "charles-and-gay-lussacs-laws",
              "ideal-gas-law",
              "gases-joined-by-a-valve",
              "heat-conduction",
              "convection-and-radiation",
              "specific-heat-middle",
              "work-heat-and-internal-energy",
              "heat-exchange-middle",
            ],
          },
          {
            title: t("Laws of thermodynamics", "热力学定律"),
            topics: [
              "first-law-of-thermodynamics",
              "first-law-with-the-gas-laws",
              "kinetic-theory-and-equipartition",
              "internal-energy-of-a-monatomic-gas",
              "thermodynamic-processes",
              "second-law-and-heat-engines",
              "entropy-changes",
              "refrigerators-and-air-conditioners",
              "gas-cycles-on-p-v-graphs",
            ],
          },
        ],
      },
      {
        title: t("Electric Force, Field and Potential", "电力、电场与电势"),
        modules: [
          {
            title: t("Charges and forces", "电荷与库仑定律"),
            topics: ["electric-charge", "coulombs-law", "gaokao-three-charges-in-balance", "forces-from-several-charges"],
          },
          {
            title: t("The electric field", "电场"),
            topics: [
              "electric-field-strength",
              "charged-balls-on-threads",
              "electric-dipoles-in-uniform-fields",
              "gaokao-field-of-two-point-charges",
              "electrostatic-induction-and-shielding",
              "electric-field-lines",
            ],
          },
          {
            title: t("Potential", "电势"),
            topics: [
              "electric-potential",
              "gaokao-potential-along-an-axis",
              "uniform-field-and-potential-difference",
              "gaokao-oil-drop",
              "gaokao-work-and-potential",
              "equipotential-surfaces",
              "potentials-in-a-uniform-field",
              "potential-of-point-charges",
              "potential-energy-of-systems-of-charges",
              "where-the-potential-is-zero",
              "field-and-potential-graphs",
            ],
          },
          {
            title: t("Capacitors and charged particles", "电容器与带电粒子的运动"),
            topics: [
              "capacitors",
              "gaokao-capacitor-plates-moved",
              "inserting-a-dielectric",
              "motion-of-charged-particles",
              "particles-in-alternating-electric-fields",
              "charged-bodies-under-gravity-and-a-field",
              "energy-of-a-charge-in-a-field",
              "gaokao-accelerate-then-deflect",
            ],
          },
        ],
      },
      {
        title: t("Electric Circuits", "电路"),
        modules: [
          {
            title: t("Current and resistance", "电流与电阻"),
            topics: ["electric-current", "resistance-and-ohms-law", "resistivity"],
          },
          {
            title: t("Series and parallel circuits", "串联和并联电路"),
            topics: ["series-circuits", "parallel-circuits", "combinations-of-resistors", "ammeters-and-voltmeters"],
          },
          {
            title: t("Power and real batteries", "电功率与实际电源"),
            topics: [
              "electrical-power",
              "emf-and-internal-resistance",
              "measuring-emf-and-internal-resistance",
              "dynamic-circuit-analysis",
              "brightness-of-bulbs",
              "kirchhoffs-rules",
              "combinations-of-capacitors",
              "joining-charged-capacitors",
              "rc-circuits",
              "capacitors-in-dc-circuits",
            ],
          },
        ],
      },
      {
        title: t("Magnetism and Electromagnetism", "磁与电磁学"),
        modules: [
          {
            title: t("Magnetic fields", "磁场"),
            topics: [
              "magnetic-fields-and-field-lines",
              "magnetic-flux-density-and-flux",
              "field-of-long-straight-wires",
              "magnetic-fields-of-several-wires",
              "magnetic-materials",
            ],
          },
          {
            title: t("Magnetic forces", "磁场力"),
            topics: [
              "force-on-a-current-carrying-wire",
              "forces-between-parallel-currents",
              "lorentz-force",
              "hall-effect",
              "charges-moving-beside-a-current",
              "circular-motion-in-a-magnetic-field",
              "mass-spectrometer",
              "the-motor-effect",
              "velocity-selector",
            ],
          },
          {
            title: t("Induction", "电磁感应"),
            topics: ["faradays-law", "lenzs-law", "motional-emf", "rods-on-rails", "induction-graphs"],
          },
        ],
      },
      {
        title: t("Geometric Optics", "几何光学"),
        modules: [
          {
            title: t("Refraction", "折射"),
            topics: [
              "snells-law",
              "total-internal-reflection",
              "light-in-optical-fibres",
              "light-escaping-from-under-water",
              "rays-in-blocks-and-prisms",
              "dispersion-in-prisms",
              "refraction-experiments-and-graphs",
            ],
          },
          {
            title: t("Lenses and mirrors", "透镜与面镜"),
            topics: [
              "thin-lens-equation",
              "refraction-at-spherical-surfaces",
              "combinations-of-thin-lenses",
              "magnifiers-and-microscopes",
              "lens-between-object-and-screen",
              "moving-an-object-near-a-lens",
              "spherical-mirrors",
              "telescopes",
              "magnification-by-curved-mirrors",
              "lens-data-and-graphs",
              "plane-mirror-images",
              "rotating-and-angled-mirrors",
            ],
          },
        ],
      },
      {
        title: t("Waves, Sound and Physical Optics", "波、声与物理光学"),
        modules: [
          {
            title: t("Waves and sound", "波与声"),
            topics: [
              "wave-properties",
              "the-wave-equation",
              "wave-graphs",
              "wave-speed-on-a-string",
              "superposition-and-interference",
              "standing-waves",
              "standing-waves-in-pipes",
              "doppler-effect",
              "intensity-of-a-wave",
              "beats",
              "wave-experiments-and-graphs",
            ],
          },
          {
            title: t("Physical optics", "物理光学"),
            topics: [
              "refractive-index-and-speed",
              "light-through-a-parallel-sided-block",
              "double-slit-interference",
              "colour-and-refractive-index",
              "thin-film-interference",
              "diffraction-of-light",
              "measuring-the-wavelength-of-light",
              "diffraction-gratings",
              "electromagnetic-waves-and-the-spectrum",
              "polarization-and-lasers",
            ],
          },
        ],
      },
      {
        title: t("Modern Physics", "近代物理"),
        modules: [
          {
            title: t("Quanta and photons", "能量子与光子"),
            topics: [
              "blackbody-radiation-and-energy-quanta",
              "photoelectric-effect",
              "stopping-voltage-and-photoelectric-graphs",
              "photocells-and-saturation-current",
              "photon-momentum",
              "pair-production-and-annihilation",
              "matter-waves",
              "heisenberg-uncertainty-principle",
              "photons-and-electrons-of-the-same-wavelength",
            ],
          },
          {
            title: t("Atoms", "原子"),
            topics: ["models-of-the-atom", "bohr-model", "energy-level-diagrams"],
          },
          {
            title: t("Nuclei", "原子核"),
            topics: [
              "radioactivity",
              "nuclear-decay",
              "half-life",
              "detecting-and-using-radiation",
              "nuclear-binding-energy",
              "fission-and-fusion",
              "radioactive-decay-law",
              "mass-energy-in-reactions-and-decays",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ap-physics-c-mechanics",
    title: t("AP Physics C: Mechanics", "AP 物理 C：力学"),
    description: t(
      "The calculus-based AP course of mechanics in the order of its course and exam description: kinematics, dynamics, energy, momentum, rotation and oscillations.",
      "以微积分为基础的 AP 力学课程，按其课程与考试说明的顺序：运动学、动力学、能量、动量、转动和振动。",
    ),
    group: t("AP", "AP"),
    references: ["physical-constants", "equations-ap"],
    requires: [{ subject: "math", course: "ap-calculus-ab", alongside: true }],
    units: [
      {
        title: t("Kinematics", "运动学"),
        modules: [
          {
            title: t("Motion in one dimension", "直线运动"),
            topics: [
              "distance-and-displacement",
              "average-velocity",
              "acceleration",
              "equations-of-uniform-acceleration",
              "chasing-and-meeting",
              "free-fall",
            ],
          },
          {
            title: t("Graphs and calculus", "图像与微积分"),
            topics: [
              "position-time-graphs",
              "velocity-time-graphs",
              "acceleration-time-graphs",
              "calculus-kinematics",
              "distance-when-velocity-changes-sign",
              "acceleration-depending-on-position-or-speed",
            ],
          },
          {
            title: t("Motion in two dimensions", "平面运动"),
            topics: [
              "vector-components",
              "relative-velocity",
              "horizontal-launch",
              "angled-launch",
              "projectiles-launched-from-a-height",
              "motion-in-a-plane-with-calculus",
            ],
          },
        ],
      },
      {
        title: t("Force and Translational Dynamics", "力与平动动力学"),
        modules: [
          {
            title: t("Newton's laws", "牛顿运动定律"),
            topics: ["newtons-first-law", "newtons-second-law", "newtons-third-law"],
          },
          {
            title: t("Kinds of force", "各种力"),
            topics: [
              "hookes-law",
              "friction",
              "forces-that-vary-with-time",
              "friction-as-the-pull-grows",
              "equilibrium-of-forces",
              "forces-on-a-slope",
              "projectiles-on-an-incline",
              "slopes-with-friction",
              "free-body-diagrams",
              "connected-bodies",
              "movable-pulleys",
              "bodies-linked-across-a-slope",
              "stacked-blocks-with-friction",
              "apparent-weight",
            ],
          },
          {
            title: t("Resistive forces", "阻力"),
            topics: ["motion-with-drag", "linear-and-quadratic-drag"],
          },
          {
            title: t("Circular motion", "圆周运动"),
            topics: [
              "angular-velocity",
              "centripetal-acceleration",
              "centripetal-force",
              "circular-motion-with-walls-and-friction",
              "vertical-circles",
              "banked-curves",
              "conical-pendulum",
              "tangential-and-centripetal-acceleration",
            ],
          },
        ],
      },
      {
        title: t("Work, Energy and Power", "功、能与功率"),
        modules: [
          {
            title: t("Work and energy", "功和能"),
            topics: [
              "work-done-by-a-force",
              "kinetic-energy",
              "work-energy-theorem",
              "gravitational-potential-energy",
              "elastic-potential-energy",
            ],
          },
          {
            title: t("Variable forces and potential energy", "变力与势能"),
            topics: [
              "work-by-a-variable-force",
              "work-to-lift-ropes-and-pump-water",
              "potential-energy-and-force",
              "potential-energy-from-a-force",
              "conservative-and-nonconservative-forces",
            ],
          },
          {
            title: t("Conservation of energy and power", "能量守恒与功率"),
            topics: [
              "conservation-of-mechanical-energy",
              "energy-of-connected-bodies",
              "work-by-external-forces-on-a-system",
              "energy-in-vertical-loops",
              "power",
              "motion-at-constant-power",
              "starting-a-vehicle",
              "efficiency",
            ],
          },
        ],
      },
      {
        title: t("Linear Momentum", "动量"),
        modules: [
          {
            title: t("Momentum and impulse", "动量与冲量"),
            topics: ["momentum", "impulse", "impulse-by-integration", "forces-of-jets-and-falling-chains"],
          },
          {
            title: t("Conservation of momentum", "动量守恒"),
            topics: [
              "conservation-of-momentum",
              "elastic-and-inelastic-collisions",
              "collisions-followed-by-sliding",
              "judging-collisions",
              "collisions-in-two-dimensions",
              "collisions-through-a-spring",
              "ballistic-pendulum",
              "explosions-and-recoil",
              "systems-with-mass-flow",
              "rockets-and-variable-mass",
            ],
          },
        ],
      },
      {
        title: t("Torque and Rotational Dynamics", "力矩与转动动力学"),
        modules: [
          {
            title: t("Rotational kinematics", "转动运动学"),
            topics: ["rotational-kinematics", "rotation-with-varying-angular-acceleration"],
          },
          {
            title: t("Torque and centre of mass", "力矩与质心"),
            topics: [
              "torque",
              "dot-and-cross-products",
              "rotational-equilibrium",
              "centre-of-mass",
              "person-and-boat",
              "centre-of-mass-by-integration",
              "static-equilibrium-of-extended-bodies",
              "tipping-or-sliding",
              "motion-of-the-centre-of-mass",
            ],
          },
          {
            title: t("Rotational dynamics", "转动动力学"),
            topics: [
              "moment-of-inertia",
              "moment-of-inertia-by-integration",
              "moments-of-inertia-of-composite-bodies",
              "newtons-second-law-for-rotation",
            ],
          },
        ],
      },
      {
        title: t("Energy and Momentum of Rotating Systems", "转动系统的能量与动量"),
        modules: [
          {
            title: t("Rotational energy and rolling", "转动动能与滚动"),
            topics: [
              "rotational-kinetic-energy",
              "rods-swinging-on-a-pivot",
              "pivot-forces-on-swinging-rods",
              "rolling-without-slipping",
              "work-and-power-of-a-torque",
              "pulleys-with-mass",
              "yo-yos-and-spools",
            ],
          },
          {
            title: t("Angular momentum", "角动量"),
            topics: [
              "angular-momentum",
              "energy-when-angular-momentum-is-conserved",
              "angular-momentum-as-a-vector",
              "rolling-with-slipping",
              "angular-impulse",
            ],
          },
          {
            title: t("Orbits", "轨道运动"),
            topics: [
              "universal-gravitation",
              "gravitational-forces-of-two-bodies",
              "satellite-orbits",
              "mass-of-a-planet",
              "energy-of-circular-orbits",
              "keplers-laws",
              "gravitation-with-calculus",
              "gravity-at-a-height",
              "energy-of-elliptical-orbits",
            ],
          },
        ],
      },
      {
        title: t("Oscillations", "振动"),
        modules: [
          {
            title: t("Simple harmonic motion", "简谐运动"),
            topics: [
              "simple-harmonic-motion",
              "mass-on-a-spring",
              "springs-in-series-and-parallel",
              "simple-pendulum",
              "linearizing-experimental-data",
              "energy-in-shm",
              "vertical-spring-oscillator",
            ],
          },
          {
            title: t("Oscillators with calculus", "用微积分描述振动"),
            topics: [
              "shm-from-the-differential-equation",
              "oscillations-of-floating-bodies-and-liquid-columns",
              "timing-in-simple-harmonic-motion",
              "oscillators-with-rotating-parts",
              "collisions-in-the-centre-of-mass-frame",
              "physical-and-torsion-pendulums",
              "centre-of-percussion",
              "damping-and-resonance",
              "damped-and-driven-oscillations",
              "regimes-of-damping",
              "energy-decay-and-the-q-factor",
              "oscillations-from-potential-energy",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ap-physics-c-em",
    title: t("AP Physics C: Electricity and Magnetism", "AP 物理 C：电磁学"),
    description: t(
      "The calculus-based AP course of electricity and magnetism in the order of its course and exam description: charges, fields and Gauss's law, potential, conductors and capacitors, circuits, magnetic fields and induction.",
      "以微积分为基础的 AP 电磁学课程，按其课程与考试说明的顺序：电荷、电场与高斯定理，电势，导体与电容器，电路，磁场，电磁感应。",
    ),
    group: t("AP", "AP"),
    references: ["physical-constants", "equations-ap"],
    requires: [
      { subject: "math", course: "ap-calculus-ab" },
      { subject: "math", course: "ap-calculus-bc", alongside: true },
    ],
    units: [
      {
        title: t("Electric Charges, Fields and Gauss's Law", "电荷、电场与高斯定理"),
        modules: [
          {
            title: t("Charges and forces", "电荷与库仑定律"),
            topics: ["electric-charge", "coulombs-law", "forces-from-several-charges"],
          },
          {
            title: t("Electric fields", "电场"),
            topics: [
              "electric-field-strength",
              "electric-dipoles-in-uniform-fields",
              "electric-field-lines",
              "electric-field-of-continuous-charge-distributions",
              "fields-of-arcs-and-nonuniform-rods",
            ],
          },
          {
            title: t("Gauss's law", "高斯定理"),
            topics: [
              "gausss-law",
              "fields-of-thick-shells-and-coaxial-cylinders",
              "fields-of-charged-sheets-and-plates",
              "flux-through-flat-and-curved-surfaces",
              "gausss-law-with-nonuniform-density",
              "fields-of-charged-slabs",
              "flux-of-nonuniform-fields",
            ],
          },
        ],
      },
      {
        title: t("Electric Potential", "电势"),
        modules: [
          {
            title: t("Potential", "电势与电势差"),
            topics: [
              "electric-potential",
              "potential-of-point-charges",
              "electric-fields-of-dipoles",
              "uniform-field-and-potential-difference",
              "equipotential-surfaces",
              "field-and-potential-graphs",
            ],
          },
          {
            title: t("Potential with calculus", "用积分求电势"),
            topics: [
              "potential-by-integration",
              "field-components-from-a-potential",
              "potentials-of-charged-spheres-and-shells",
              "motion-of-charged-particles",
              "electrostatic-energy-of-charges",
              "energy-conservation-with-point-charges",
              "potential-of-continuous-distributions",
            ],
          },
        ],
      },
      {
        title: t("Conductors and Capacitors", "导体与电容器"),
        modules: [
          {
            title: t("Conductors", "静电平衡的导体"),
            topics: [
              "conductors-in-electrostatic-equilibrium",
              "connected-conducting-spheres",
              "electrostatic-induction-and-shielding",
              "grounded-conductors",
            ],
          },
          {
            title: t("Capacitors", "电容器"),
            topics: [
              "capacitors",
              "capacitance-of-capacitors",
              "forces-on-capacitor-plates",
              "dielectrics",
              "dielectric-strength-and-breakdown",
              "fields-and-bound-charge-in-dielectrics",
            ],
          },
        ],
      },
      {
        title: t("Electric Circuits", "电路"),
        modules: [
          {
            title: t("Current and resistance", "电流与电阻"),
            topics: [
              "electric-current",
              "resistance-and-ohms-law",
              "resistivity",
              "temperature-dependence-of-resistance",
              "current-density-and-the-field-in-a-wire",
              "resistance-by-integration",
            ],
          },
          {
            title: t("Resistor networks", "电阻网络"),
            topics: ["series-circuits", "parallel-circuits", "combinations-of-resistors", "ammeters-and-voltmeters"],
          },
          {
            title: t("Power, batteries and RC circuits", "电功率、电源与 RC 电路"),
            topics: [
              "electrical-power",
              "emf-and-internal-resistance",
              "kirchhoffs-rules",
              "potentials-around-a-circuit",
              "combinations-of-capacitors",
              "joining-charged-capacitors",
              "capacitors-with-changing-voltage",
              "rc-circuits",
              "capacitors-in-dc-circuits",
              "measuring-emf-and-internal-resistance",
              "dynamic-circuit-analysis",
              "energy-in-rc-circuits",
              "rc-circuits-with-several-resistors",
            ],
          },
        ],
      },
      {
        title: t("Magnetic Fields and Electromagnetism", "磁场与电磁学"),
        modules: [
          {
            title: t("Magnetic forces", "磁场力"),
            topics: [
              "magnetic-fields-and-field-lines",
              "magnetic-flux-density-and-flux",
              "field-of-long-straight-wires",
              "force-on-a-current-carrying-wire",
              "the-motor-effect",
              "magnetic-moment-and-torque-on-a-coil",
              "forces-between-parallel-currents",
              "lorentz-force",
              "hall-effect",
              "velocity-selector",
              "circular-motion-in-a-magnetic-field",
              "particles-in-a-bounded-field",
              "helical-motion-in-a-magnetic-field",
              "mass-spectrometer",
              "forces-on-curved-wires-and-in-nonuniform-fields",
            ],
          },
          {
            title: t("Sources of magnetic field", "磁场的来源"),
            topics: [
              "biot-savart-law",
              "helmholtz-coils",
              "magnetic-field-of-a-moving-charge",
              "amperes-law",
              "field-of-a-finite-solenoid",
              "magnetic-fields-of-composite-wires",
              "amperes-law-with-nonuniform-current",
            ],
          },
        ],
      },
      {
        title: t("Electromagnetic Induction", "电磁感应"),
        modules: [
          {
            title: t("Faraday's and Lenz's laws", "法拉第定律与楞次定律"),
            topics: [
              "faradays-law",
              "lenzs-law",
              "eddy-currents-and-damping",
              "motional-emf",
              "rotating-rod-emf",
              "induction-graphs",
              "generators-and-back-emf",
              "faradays-law-with-calculus",
              "flux-from-a-long-wire-and-induction",
              "rod-on-rails-with-calculus",
              "rods-driven-by-a-force-or-a-battery",
            ],
          },
          {
            title: t("Inductance", "电感"),
            topics: [
              "self-and-mutual-induction",
              "inductance-and-rl-circuits",
              "inductance-of-toroids-and-coaxial-cables",
              "lc-and-rlc-circuits",
              "lc-circuits-in-time",
              "mutual-inductance-of-coils",
              "inductors-just-after-switching",
              "rl-circuits-in-time",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "university-physics-1",
    title: t("University Physics I", "大学物理 I"),
    description: t(
      "The first calculus-based university course: mechanics, gravitation, fluids, oscillations and waves, and heat and thermodynamics.",
      "以微积分为基础的第一门大学物理课程：力学、万有引力、流体、振动和波、热学与热力学。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [{ subject: "math", course: "calculus-i" }],
    units: [
      {
        title: t("Vectors and Kinematics", "矢量与运动学"),
        modules: [
          {
            title: t("Motion in one dimension", "直线运动"),
            topics: ["distance-and-displacement", "average-velocity", "acceleration", "equations-of-uniform-acceleration", "free-fall"],
          },
          {
            title: t("Graphs and calculus", "图像与微积分"),
            topics: [
              "position-time-graphs",
              "velocity-time-graphs",
              "acceleration-time-graphs",
              "calculus-kinematics",
              "acceleration-depending-on-position-or-speed",
            ],
          },
          {
            title: t("Motion in two dimensions", "平面运动"),
            topics: ["vector-components", "motion-in-a-plane-with-calculus", "relative-velocity", "horizontal-launch", "angled-launch"],
          },
        ],
      },
      {
        title: t("Force and Translational Dynamics", "力与平动动力学"),
        modules: [
          {
            title: t("Newton's laws", "牛顿运动定律"),
            topics: ["newtons-first-law", "newtons-second-law", "apparent-weight", "dimensional-analysis", "newtons-third-law"],
          },
          {
            title: t("Kinds of force", "各种力"),
            topics: [
              "hookes-law",
              "friction",
              "equilibrium-of-forces",
              "forces-on-a-slope",
              "slopes-with-friction",
              "free-body-diagrams",
              "connected-bodies",
              "stacked-blocks-with-friction",
            ],
          },
          {
            title: t("Resistive forces", "阻力"),
            topics: ["motion-with-drag", "linear-and-quadratic-drag"],
          },
          {
            title: t("Circular motion", "圆周运动"),
            topics: [
              "angular-velocity",
              "centripetal-acceleration",
              "tangential-and-centripetal-acceleration",
              "centripetal-force",
              "conical-pendulum",
              "vertical-circles",
              "banked-curves",
            ],
          },
        ],
      },
      {
        title: t("Work, Energy and Power", "功、能与功率"),
        modules: [
          {
            title: t("Work and energy", "功和能"),
            topics: [
              "work-done-by-a-force",
              "kinetic-energy",
              "work-energy-theorem",
              "gravitational-potential-energy",
              "elastic-potential-energy",
            ],
          },
          {
            title: t("Variable forces and potential energy", "变力与势能"),
            topics: ["work-by-a-variable-force", "potential-energy-and-force", "conservative-and-nonconservative-forces"],
          },
          {
            title: t("Conservation of energy and power", "能量守恒与功率"),
            topics: ["conservation-of-mechanical-energy", "work-by-external-forces-on-a-system", "energy-in-vertical-loops", "power"],
          },
        ],
      },
      {
        title: t("Linear Momentum", "动量"),
        modules: [
          {
            title: t("Momentum and impulse", "动量与冲量"),
            topics: ["momentum", "impulse", "impulse-by-integration", "rockets-and-variable-mass"],
          },
          {
            title: t("Conservation of momentum", "动量守恒"),
            topics: [
              "conservation-of-momentum",
              "systems-with-mass-flow",
              "elastic-and-inelastic-collisions",
              "collisions-through-a-spring",
              "ballistic-pendulum",
              "collisions-in-two-dimensions",
              "explosions-and-recoil",
            ],
          },
        ],
      },
      {
        title: t("Rotation and Angular Momentum", "转动与角动量"),
        modules: [
          {
            title: t("Rotational kinematics", "转动运动学"),
            topics: ["rotational-kinematics", "rotation-with-varying-angular-acceleration"],
          },
          {
            title: t("Torque and centre of mass", "力矩与质心"),
            topics: [
              "torque",
              "dot-and-cross-products",
              "rotational-equilibrium",
              "centre-of-mass",
              "motion-of-the-centre-of-mass",
              "centre-of-mass-by-integration",
            ],
          },
          {
            title: t("Rotational dynamics", "转动动力学"),
            topics: ["moment-of-inertia", "moment-of-inertia-by-integration", "newtons-second-law-for-rotation"],
          },
          {
            title: t("Rotational energy and rolling", "转动动能与滚动"),
            topics: [
              "rotational-kinetic-energy",
              "rods-swinging-on-a-pivot",
              "work-and-power-of-a-torque",
              "pulleys-with-mass",
              "rolling-without-slipping",
            ],
          },
          {
            title: t("Angular momentum", "角动量"),
            topics: [
              "angular-momentum",
              "angular-impulse",
              "rolling-with-slipping",
              "angular-momentum-as-a-vector",
              "gyroscopic-precession",
            ],
          },
        ],
      },
      {
        title: t("Equilibrium and Elasticity", "平衡与弹性"),
        modules: [
          {
            title: t("Static equilibrium", "静力平衡"),
            topics: ["static-equilibrium-of-extended-bodies", "equilibrium-in-the-body-and-at-hinges", "tipping-or-sliding"],
          },
          {
            title: t("Elasticity", "弹性"),
            topics: ["stress-strain-and-youngs-modulus", "elastic-energy-and-self-weight", "bulk-and-shear-moduli"],
          },
        ],
      },
      {
        title: t("Gravitation", "万有引力"),
        modules: [
          {
            title: t("Gravitation and orbits", "万有引力与轨道"),
            topics: [
              "universal-gravitation",
              "gravity-at-a-height",
              "satellite-orbits",
              "mass-of-a-planet",
              "energy-of-circular-orbits",
              "keplers-laws",
              "gravitation-with-calculus",
              "energy-of-elliptical-orbits",
              "tides-and-tidal-forces",
              "einsteins-theory-of-gravity",
            ],
          },
        ],
      },
      {
        title: t("Fluid Mechanics", "流体力学"),
        modules: [
          {
            title: t("Fluid statics", "流体静力学"),
            topics: [
              "density",
              "pressure",
              "pressure-in-a-liquid",
              "gauge-pressure-and-manometers",
              "hydraulic-systems",
              "forces-on-dams-by-integration",
              "buoyancy",
              "forces-on-submerged-bodies",
              "floating-and-sinking",
            ],
          },
          {
            title: t("Fluid dynamics", "流体动力学"),
            topics: ["continuity-equation", "viscosity-and-poiseuilles-law", "bernoullis-equation", "jets-from-a-tank"],
          },
        ],
      },
      {
        title: t("Oscillations", "振动"),
        modules: [
          {
            title: t("Simple harmonic motion", "简谐运动"),
            topics: ["simple-harmonic-motion", "mass-on-a-spring", "springs-in-series-and-parallel", "simple-pendulum", "energy-in-shm"],
          },
          {
            title: t("Oscillators with calculus", "用微积分描述振动"),
            topics: [
              "shm-from-the-differential-equation",
              "collisions-in-the-centre-of-mass-frame",
              "oscillations-from-potential-energy",
              "oscillations-of-floating-bodies-and-liquid-columns",
              "timing-in-simple-harmonic-motion",
              "physical-and-torsion-pendulums",
              "damping-and-resonance",
              "damped-and-driven-oscillations",
              "regimes-of-damping",
              "energy-decay-and-the-q-factor",
            ],
          },
        ],
      },
      {
        title: t("Waves and Sound", "波与声"),
        modules: [
          {
            title: t("Waves on strings", "弦上的波"),
            topics: [
              "wave-properties",
              "the-wave-equation",
              "wave-graphs",
              "travelling-wave-functions",
              "wave-speed-on-a-string",
              "energy-and-power-of-a-wave-on-a-string",
            ],
          },
          {
            title: t("Superposition and sound", "叠加与声波"),
            topics: [
              "superposition-and-interference",
              "standing-waves",
              "beats",
              "standing-waves-in-pipes",
              "doppler-effect",
              "shock-waves-and-sonic-booms",
              "intensity-of-a-wave",
              "sound-intensity-level",
              "pressure-and-displacement-in-sound-waves",
            ],
          },
        ],
      },
      {
        title: t("Temperature, Heat and Kinetic Theory", "温度、热量与分子动理论"),
        modules: [
          {
            title: t("Temperature and heat", "温度与热量"),
            topics: [
              "molecular-kinetic-theory",
              "brownian-motion-and-molecular-forces",
              "temperature-and-internal-energy",
              "thermal-expansion",
              "thermal-stress",
              "heat-conduction",
              "conduction-through-pipes-and-shells",
              "latent-heat-and-calorimetry",
              "convection-and-radiation",
              "newtons-law-of-cooling",
            ],
          },
          {
            title: t("Ideal gases", "理想气体"),
            topics: ["gas-pressure-from-molecules", "ideal-gas-law"],
          },
        ],
      },
      {
        title: t("Thermodynamics", "热力学"),
        modules: [
          {
            title: t("The first law", "热力学第一定律"),
            topics: [
              "first-law-of-thermodynamics",
              "first-law-with-the-gas-laws",
              "thermodynamic-processes",
              "work-in-quasi-static-processes",
              "kinetic-theory-and-equipartition",
              "van-der-waals-gas",
              "heat-capacities-and-degrees-of-freedom",
              "adiabatic-processes",
              "speed-of-sound-in-gases",
            ],
          },
          {
            title: t("The second law", "热力学第二定律"),
            topics: [
              "second-law-and-heat-engines",
              "gas-cycles-on-p-v-graphs",
              "entropy-changes",
              "maxwell-speed-distribution",
              "mean-free-path",
              "entropy-generated-in-irreversible-processes",
              "carnot-cycles-and-refrigerators",
              "otto-and-diesel-cycles",
              "cycles-with-an-isothermal-stage",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "university-physics-2",
    title: t("University Physics II", "大学物理 II"),
    description: t(
      "The second calculus-based university course: electricity and magnetism, circuits, induction, Maxwell's equations and electromagnetic waves, and optics.",
      "以微积分为基础的第二门大学物理课程：电磁学、电路、电磁感应、麦克斯韦方程组与电磁波，以及光学。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [
      { subject: "math", course: "calculus-ii" },
      { subject: "math", course: "multivariable-calculus", alongside: true },
    ],
    units: [
      {
        title: t("Electric Charge and Field", "电荷与电场"),
        modules: [
          {
            title: t("Charges and forces", "电荷与库仑力"),
            topics: ["electric-charge", "coulombs-law", "forces-from-several-charges"],
          },
          {
            title: t("Electric fields", "电场"),
            topics: [
              "electric-field-strength",
              "electric-field-lines",
              "electric-field-of-continuous-charge-distributions",
              "electric-dipoles-in-uniform-fields",
            ],
          },
        ],
      },
      {
        title: t("Gauss's Law", "高斯定理"),
        modules: [
          {
            title: t("Flux and Gauss's law", "电通量与高斯定理"),
            topics: [
              "gausss-law",
              "gausss-law-with-nonuniform-density",
              "flux-of-nonuniform-fields",
              "flux-through-flat-and-curved-surfaces",
              "fields-of-charged-sheets-and-plates",
              "fields-of-thick-shells-and-coaxial-cylinders",
              "conductors-in-electrostatic-equilibrium",
            ],
          },
        ],
      },
      {
        title: t("Electric Potential", "电势"),
        modules: [
          {
            title: t("Potential", "电势"),
            topics: [
              "electric-potential",
              "potential-of-point-charges",
              "uniform-field-and-potential-difference",
              "equipotential-surfaces",
              "field-and-potential-graphs",
            ],
          },
          {
            title: t("Potential with calculus", "用微积分求电势"),
            topics: [
              "potential-by-integration",
              "electrostatic-energy-of-charges",
              "potential-of-continuous-distributions",
              "potentials-of-charged-spheres-and-shells",
              "field-components-from-a-potential",
              "connected-conducting-spheres",
              "motion-of-charged-particles",
            ],
          },
        ],
      },
      {
        title: t("Capacitance and Dielectrics", "电容与电介质"),
        modules: [
          {
            title: t("Capacitors", "电容器"),
            topics: [
              "capacitors",
              "capacitance-of-capacitors",
              "energy-stored-in-a-region-of-field",
              "dielectrics",
              "dielectric-strength-and-breakdown",
              "forces-on-capacitor-plates",
            ],
          },
        ],
      },
      {
        title: t("Current and Circuits", "电流与电路"),
        modules: [
          {
            title: t("Current and resistance", "电流与电阻"),
            topics: ["electric-current", "resistance-and-ohms-law", "resistivity", "temperature-dependence-of-resistance"],
          },
          {
            title: t("Resistor networks", "电阻网络"),
            topics: ["series-circuits", "parallel-circuits", "combinations-of-resistors", "ammeters-and-voltmeters"],
          },
          {
            title: t("Power, sources and RC circuits", "功率、电源与 RC 电路"),
            topics: [
              "electrical-power",
              "emf-and-internal-resistance",
              "dynamic-circuit-analysis",
              "kirchhoffs-rules",
              "combinations-of-capacitors",
              "rc-circuits",
              "energy-in-rc-circuits",
              "capacitors-in-dc-circuits",
            ],
          },
        ],
      },
      {
        title: t("Magnetic Fields and Forces", "磁场与磁场力"),
        modules: [
          {
            title: t("Forces on currents and charges", "电流和电荷所受的力"),
            topics: [
              "magnetic-fields-and-field-lines",
              "magnetic-flux-density-and-flux",
              "force-on-a-current-carrying-wire",
              "the-motor-effect",
              "lorentz-force",
              "magnetic-dipoles-in-fields",
              "circular-motion-in-a-magnetic-field",
              "helical-motion-in-a-magnetic-field",
            ],
          },
          {
            title: t("Instruments of charged particles", "带电粒子的仪器"),
            topics: ["velocity-selector", "mass-spectrometer", "cyclotron", "hall-effect"],
          },
        ],
      },
      {
        title: t("Sources of Magnetic Field", "磁场的来源"),
        modules: [
          {
            title: t("Fields of currents", "电流的磁场"),
            topics: [
              "biot-savart-law",
              "helmholtz-coils",
              "magnetic-field-of-a-moving-charge",
              "amperes-law",
              "amperes-law-with-nonuniform-current",
              "field-of-a-finite-solenoid",
              "forces-between-parallel-currents",
              "magnetic-materials",
            ],
          },
        ],
      },
      {
        title: t("Electromagnetic Induction", "电磁感应"),
        modules: [
          {
            title: t("Faraday's and Lenz's laws", "法拉第定律与楞次定律"),
            topics: ["faradays-law", "lenzs-law", "motional-emf", "eddy-currents-and-damping"],
          },
          {
            title: t("Alternating current", "交变电流"),
            topics: ["generating-alternating-current", "generators-and-back-emf", "describing-alternating-current"],
          },
        ],
      },
      {
        title: t("Inductance and AC Circuits", "电感与交流电路"),
        modules: [
          {
            title: t("Induction with calculus", "用微积分表述电磁感应"),
            topics: ["faradays-law-with-calculus", "self-and-mutual-induction", "inductance-and-rl-circuits", "transformers"],
          },
          {
            title: t("Oscillating circuits", "振荡电路"),
            topics: ["lc-oscillation-and-electromagnetic-waves", "lc-and-rlc-circuits"],
          },
          {
            title: t("AC circuits", "交流电路"),
            topics: ["reactance-of-capacitors-and-inductors", "phasors-in-series-rlc-circuits", "power-in-ac-circuits"],
          },
        ],
      },
      {
        title: t("Maxwell's Equations and Electromagnetic Waves", "麦克斯韦方程组与电磁波"),
        modules: [
          {
            title: t("Electromagnetic waves", "电磁波"),
            topics: ["maxwells-equations", "plane-waves-in-vacuum", "energy-and-momentum-of-em-waves", "the-electromagnetic-spectrum"],
          },
        ],
      },
      {
        title: t("Geometric Optics", "几何光学"),
        modules: [
          {
            title: t("Reflection and refraction", "反射与折射"),
            topics: [
              "snells-law",
              "refractive-index-and-speed",
              "electromagnetic-waves-in-matter",
              "standing-electromagnetic-waves",
              "huygens-principle",
              "total-internal-reflection",
              "rays-in-blocks-and-prisms",
              "dispersion-in-prisms",
            ],
          },
          {
            title: t("Mirrors and lenses", "面镜与透镜"),
            topics: ["thin-lens-equation", "spherical-mirrors", "refraction-at-spherical-surfaces", "combinations-of-thin-lenses"],
          },
          { title: t("Optical instruments", "光学仪器"), topics: ["magnifiers-and-microscopes", "telescopes"] },
        ],
      },
      {
        title: t("Interference and Diffraction", "干涉与衍射"),
        modules: [
          {
            title: t("Interference", "干涉"),
            topics: [
              "double-slit-interference",
              "measuring-the-wavelength-of-light",
              "thin-film-interference",
              "michelson-interferometer",
              "newtons-rings",
            ],
          },
          {
            title: t("Diffraction and polarization", "衍射与偏振"),
            topics: [
              "diffraction-of-light",
              "polarization-and-lasers",
              "polarization-of-electromagnetic-waves",
              "single-slit-diffraction-minima",
              "multiple-slit-interference",
              "diffraction-gratings",
              "x-ray-diffraction-by-crystals",
              "resolution-and-the-rayleigh-criterion",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "modern-physics",
    title: t("Modern Physics", "近代物理"),
    description: t(
      "The physics of the twentieth century at university: special relativity, photons and matter waves, the Schrödinger equation, atoms, molecules and solids, nuclei, particles and cosmology.",
      "大学的二十世纪物理：狭义相对论、光子与物质波、薛定谔方程、原子、分子与固体、原子核、粒子与宇宙学。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [{ subject: "math", course: "calculus-ii" }],
    units: [
      {
        title: t("Special Relativity", "狭义相对论"),
        modules: [
          {
            title: t("Postulates, time and length", "基本假设、时间与长度"),
            topics: [
              "postulates-of-special-relativity",
              "the-michelson-morley-experiment",
              "time-dilation",
              "length-contraction",
              "limits-of-newtonian-mechanics",
            ],
          },
          {
            title: t("Spacetime", "时空"),
            topics: [
              "lorentz-transformations",
              "the-pole-and-barn-paradox",
              "relativistic-velocity-addition",
              "relativistic-aberration-and-the-headlight-effect",
              "spacetime-interval-and-proper-time",
              "relativistic-doppler-effect",
              "twin-paradox",
            ],
          },
          {
            title: t("Relativistic dynamics", "相对论动力学"),
            topics: ["relativistic-momentum-and-energy", "relativistic-collisions-and-decays"],
          },
        ],
      },
      {
        title: t("Photons and Matter Waves", "光子与物质波"),
        modules: [
          {
            title: t("Light as particles", "光的粒子性"),
            topics: [
              "blackbody-radiation-and-energy-quanta",
              "photoelectric-effect",
              "stopping-voltage-and-photoelectric-graphs",
              "photon-momentum",
              "compton-scattering",
              "pair-production-and-annihilation",
            ],
          },
          {
            title: t("Matter as waves", "实物粒子的波动性"),
            topics: [
              "matter-waves",
              "interference-one-particle-at-a-time",
              "heisenberg-uncertainty-principle",
              "widths-of-spectral-lines",
              "wave-packets-and-group-velocity",
              "models-of-the-atom",
              "bohr-model",
              "franck-hertz-experiment",
              "hydrogen-like-ions",
              "electron-diffraction",
            ],
          },
        ],
      },
      {
        title: t("The Schrödinger Equation in One Dimension", "一维薛定谔方程"),
        modules: [
          {
            title: t("Wave functions and wells", "波函数与势阱"),
            topics: [
              "wave-function-and-probability",
              "particle-in-an-infinite-well",
              "uncertainties-in-an-infinite-well",
              "finite-well-and-tunnelling",
              "reflection-at-potential-steps",
              "quantum-harmonic-oscillator",
            ],
          },
        ],
      },
      {
        title: t("Atoms", "原子"),
        modules: [
          {
            title: t("Hydrogen and many electrons", "氢原子与多电子原子"),
            topics: [
              "hydrogen-quantum-numbers",
              "schrodinger-hydrogen-atom",
              "spin-and-the-zeeman-effect",
              "atomic-magnets-and-the-stern-gerlach-experiment",
              "spin-orbit-coupling-and-doublets",
              "pauli-principle-and-x-ray-spectra",
              "effective-nuclear-charge-and-ionization-energies",
              "lasers-and-stimulated-emission",
              "coherence-of-laser-light",
              "x-ray-diffraction",
              "crystal-structures-and-densities",
            ],
          },
        ],
      },
      {
        title: t("Molecules and Solids", "分子与固体"),
        modules: [
          {
            title: t("Molecules", "分子"),
            topics: ["molecular-bonds-and-rotational-spectra", "ionic-bonding-and-lattice-energy", "molecular-vibrations"],
          },
          {
            title: t("Solids", "固体"),
            topics: [
              "classical-and-quantum-distributions",
              "populations-of-rotational-levels",
              "electrical-conduction-in-metals",
              "heat-capacity-of-solids",
              "band-theory-of-solids",
              "box-models-of-dyes-and-quantum-dots",
              "doped-semiconductors-and-the-p-n-junction",
              "superconductivity",
            ],
          },
        ],
      },
      {
        title: t("Nuclear Physics", "原子核物理"),
        modules: [
          {
            title: t("Nuclei and decay", "原子核与衰变"),
            topics: [
              "radioactivity",
              "nuclear-decay",
              "half-life",
              "detecting-and-using-radiation",
              "nuclear-binding-energy",
              "nuclear-radius-and-density",
              "radioactive-decay-law",
              "decay-chains-and-radioactive-equilibrium",
              "attenuation-of-gamma-rays",
            ],
          },
          {
            title: t("Nuclear energy", "核能"),
            topics: [
              "binding-energy-and-the-liquid-drop-model",
              "nuclear-shell-model-and-nuclear-spin",
              "mass-energy-in-reactions-and-decays",
              "nuclear-reactions-and-q-values",
              "nuclear-cross-sections-and-neutron-activation",
              "fission-and-fusion",
              "energetics-of-fission-and-fusion",
              "chain-reactions-and-reactors",
              "fusion-in-the-sun",
            ],
          },
        ],
      },
      {
        title: t("Particles and Cosmology", "粒子与宇宙学"),
        modules: [
          {
            title: t("Particles", "粒子"),
            topics: ["particles-and-conservation-laws", "quarks-and-the-standard-model", "particle-tracks"],
          },
          {
            title: t("Cosmology", "宇宙学"),
            topics: [
              "gravitational-redshift-and-black-holes",
              "hubbles-law-and-the-expanding-universe",
              "critical-density-and-the-fate-of-the-universe",
              "dark-matter-and-galaxy-rotation",
              "cosmic-microwave-background",
              "the-early-universe-and-nucleosynthesis",
              "stars-as-black-bodies",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "classical-mechanics",
    title: t("Classical Mechanics", "理论力学"),
    description: t(
      "The upper-division course in mechanics: drag and variable mass, damped and driven oscillations, the calculus of variations, Lagrangian and Hamiltonian mechanics, orbits, rotating frames, rigid bodies and normal modes.",
      "大学高年级的力学课程：阻力与变质量、阻尼与受迫振动、变分法、拉格朗日力学与哈密顿力学、轨道、转动参考系、刚体和简正模式。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [
      { subject: "math", course: "multivariable-calculus" },
      { subject: "math", course: "differential-equations" },
      { subject: "math", course: "linear-algebra", alongside: true },
    ],
    units: [
      {
        title: t("Newtonian Mechanics Revisited", "再论牛顿力学"),
        modules: [
          {
            title: t("Drag and variable mass", "阻力与变质量"),
            topics: [
              "calculus-kinematics",
              "newtons-second-law-in-polar-coordinates",
              "work-by-a-variable-force",
              "potential-energy-and-force",
              "moment-of-inertia-by-integration",
              "angular-momentum-as-a-vector",
              "motion-with-drag",
              "linear-and-quadratic-drag",
              "impulse-by-integration",
              "rockets-and-variable-mass",
            ],
          },
        ],
      },
      {
        title: t("Damped and Driven Oscillations", "阻尼振动与受迫振动"),
        modules: [
          {
            title: t("Damping and resonance", "阻尼与共振"),
            topics: [
              "shm-from-the-differential-equation",
              "physical-and-torsion-pendulums",
              "damped-and-driven-oscillations",
              "two-dimensional-oscillators",
              "regimes-of-damping",
              "energy-decay-and-the-q-factor",
              "driven-oscillations",
              "fourier-series-and-periodic-driving",
            ],
          },
        ],
      },
      {
        title: t("The Calculus of Variations", "变分法"),
        modules: [
          {
            title: t("Functionals and the Euler–Lagrange equation", "泛函与欧拉–拉格朗日方程"),
            topics: ["calculus-of-variations", "the-hanging-chain", "soap-film-between-two-rings", "isoperimetric-problems"],
          },
        ],
      },
      {
        title: t("Lagrangian Mechanics", "拉格朗日力学"),
        modules: [
          {
            title: t("Lagrangians", "拉格朗日量"),
            topics: [
              "generalized-coordinates",
              "writing-lagrangians",
              "lagrangian-equations-of-motion",
              "rolling-in-a-curved-trough",
              "lagrange-multipliers-and-constraint-forces",
            ],
          },
          {
            title: t("Symmetry and conservation", "对称性与守恒量"),
            topics: [
              "cyclic-coordinates-and-conserved-momenta",
              "pendulum-on-a-sliding-support",
              "the-spherical-pendulum",
              "noethers-theorem",
              "lagrangian-of-a-charged-particle",
            ],
          },
        ],
      },
      {
        title: t("Central Forces and Orbits", "有心力与轨道"),
        modules: [
          {
            title: t("Orbits", "轨道"),
            topics: [
              "gravitation-with-calculus",
              "oscillations-from-potential-energy",
              "effective-potential",
              "stability-of-circular-orbits",
              "kepler-orbits",
              "hyperbolic-orbits-and-flybys",
              "virial-theorem",
              "hohmann-transfers",
            ],
          },
        ],
      },
      {
        title: t("Non-inertial Frames", "非惯性系"),
        modules: [
          {
            title: t("Rotating frames", "转动参考系"),
            topics: [
              "centrifugal-and-coriolis-forces",
              "inertial-oscillations-and-geostrophic-wind",
              "rotating-fluids-and-the-shape-of-the-earth",
              "foucault-pendulum-and-falling-bodies",
            ],
          },
        ],
      },
      {
        title: t("Rigid Bodies", "刚体"),
        modules: [
          {
            title: t("Rotation in three dimensions", "三维转动"),
            topics: [
              "the-inertia-tensor",
              "moments-of-inertia-about-any-axis",
              "dynamic-balance-and-bearing-torques",
              "centre-of-percussion",
              "eulers-equations",
              "free-symmetric-top",
              "heavy-symmetric-top",
            ],
          },
        ],
      },
      {
        title: t("Coupled Oscillations and Normal Modes", "耦合振动与简正模式"),
        modules: [
          {
            title: t("Normal modes", "简正模式"),
            topics: [
              "coupled-oscillators",
              "normal-modes-and-beats",
              "normal-modes-of-a-linear-triatomic-molecule",
              "small-oscillations-about-equilibrium",
              "the-double-pendulum",
              "chain-of-masses",
              "normal-modes-of-a-plucked-string",
            ],
          },
        ],
      },
      {
        title: t("Hamiltonian Mechanics", "哈密顿力学"),
        modules: [
          {
            title: t("Hamilton's formulation", "哈密顿表述"),
            topics: [
              "legendre-transform-and-the-hamiltonian",
              "hamiltons-equations",
              "poisson-brackets",
              "canonical-transformations",
              "the-hamilton-jacobi-equation",
              "phase-space-and-liouvilles-theorem",
              "adiabatic-invariants",
              "action-angle-variables",
            ],
          },
        ],
      },
      {
        title: t("Two Bodies, Collisions and Scattering", "二体问题、碰撞与散射"),
        modules: [
          {
            title: t("Two bodies and collisions", "二体问题与碰撞"),
            topics: [
              "two-body-problem-and-reduced-mass",
              "tidal-forces",
              "hill-sphere-and-lagrange-points",
              "collisions-in-the-centre-of-mass-frame",
            ],
          },
          {
            title: t("Scattering", "散射"),
            topics: ["scattering-cross-sections", "rutherford-scattering"],
          },
        ],
      },
      {
        title: t("Nonlinear Dynamics and Chaos", "非线性动力学与混沌"),
        modules: [
          {
            title: t("The road to chaos", "通向混沌之路"),
            topics: [
              "driven-damped-pendulum",
              "the-logistic-map",
              "period-doubling-and-bifurcation-diagrams",
              "sensitivity-and-lyapunov-exponents",
            ],
          },
          {
            title: t("Fixed points and phase portraits", "不动点与相图"),
            topics: ["fixed-points-and-linear-stability", "phase-portraits-and-poincare-sections"],
          },
        ],
      },
      {
        title: t("Relativity and Continuous Media", "相对论与连续介质"),
        modules: [
          {
            title: t("Four-vectors", "四维矢量"),
            topics: ["four-vectors-and-invariant-mass", "relativistic-force-and-hyperbolic-motion"],
          },
          {
            title: t("Stress and elastic waves", "应力与弹性波"),
            topics: ["the-stress-tensor", "elastic-moduli-and-seismic-waves"],
          },
        ],
      },
    ],
  },
  {
    id: "electromagnetism",
    title: t("Electromagnetism", "电动力学"),
    description: t(
      "The upper-division course in electricity and magnetism: vector calculus for fields, boundary-value problems, fields in matter, Maxwell's equations, conservation laws, electromagnetic waves, radiation and relativistic electrodynamics.",
      "大学高年级的电磁学课程：场的矢量分析、边值问题、物质中的场、麦克斯韦方程组、守恒定律、电磁波、辐射和相对论电动力学。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [
      { subject: "math", course: "multivariable-calculus" },
      { subject: "math", course: "differential-equations" },
    ],
    units: [
      {
        title: t("Vector Calculus for Fields", "场的矢量分析"),
        modules: [
          {
            title: t("The integral laws of electrostatics", "积分形式的静电学定律"),
            topics: [
              "forces-from-several-charges",
              "electric-field-of-continuous-charge-distributions",
              "gausss-law",
              "potential-by-integration",
              "conductors-in-electrostatic-equilibrium",
              "capacitance-of-capacitors",
            ],
          },
          {
            title: t("Divergence and curl", "散度与旋度"),
            topics: [
              "vector-calculus-for-fields",
              "line-integrals-and-the-curl-of-e",
              "divergence-and-curl-in-curvilinear-coordinates",
              "the-dirac-delta-function",
            ],
          },
        ],
      },
      {
        title: t("Electrostatics", "静电学"),
        modules: [
          {
            title: t("Gauss's law in differential form", "微分形式的高斯定理"),
            topics: [
              "gausss-law-in-differential-form",
              "surface-charge-and-the-field-jump",
              "electrostatic-energy-of-charges",
              "energy-stored-in-a-region-of-field",
              "forces-on-conductor-surfaces",
            ],
          },
        ],
      },
      {
        title: t("Potentials and Boundary-Value Problems", "电势与边值问题"),
        modules: [
          {
            title: t("Poisson's equation and its solutions", "泊松方程及其解法"),
            topics: [
              "poissons-and-laplaces-equations",
              "method-of-images",
              "image-charges-near-spheres-and-corners",
              "separation-of-variables",
              "laplaces-equation-in-spherical-coordinates",
              "multipole-expansion",
              "quadrupoles",
              "electric-dipoles-in-nonuniform-fields",
              "conducting-sphere-in-a-uniform-field",
              "separation-of-variables-in-cylindrical-coordinates",
            ],
          },
        ],
      },
      {
        title: t("Fields in Matter", "物质中的电场"),
        modules: [
          {
            title: t("Dielectrics", "电介质"),
            topics: [
              "polarization-and-bound-charges",
              "displacement-field-and-linear-dielectrics",
              "field-lines-at-a-dielectric-boundary",
              "dielectric-sphere-in-a-uniform-field",
              "clausius-mossotti-equation",
              "energy-and-forces-in-dielectrics",
            ],
          },
        ],
      },
      {
        title: t("Magnetostatics", "静磁学"),
        modules: [
          {
            title: t("Currents and their fields", "电流及其磁场"),
            topics: [
              "lorentz-force",
              "relativistic-particles-in-magnetic-fields",
              "biot-savart-law",
              "amperes-law",
              "forces-between-parallel-currents",
              "lorentz-force-and-current-density",
              "amperes-law-in-differential-form",
              "vector-potential",
              "magnetic-dipoles-in-fields",
              "magnetic-moment-of-spinning-charges",
            ],
          },
        ],
      },
      {
        title: t("Magnetic Fields in Matter", "物质中的磁场"),
        modules: [
          {
            title: t("Magnetization", "磁化"),
            topics: [
              "magnetization-and-bound-currents",
              "h-field-and-linear-magnetic-materials",
              "magnetic-circuits-and-iron-boundaries",
              "uniformly-magnetized-sphere",
              "ferromagnetism-and-hysteresis",
            ],
          },
        ],
      },
      {
        title: t("Electrodynamics and Maxwell's Equations", "电动力学与麦克斯韦方程组"),
        modules: [
          {
            title: t("Induction and the displacement current", "感应与位移电流"),
            topics: [
              "ohms-law-and-charge-relaxation",
              "faradays-law-with-calculus",
              "self-and-mutual-induction",
              "inductance-and-rl-circuits",
              "faradays-law-in-differential-form",
              "displacement-current-and-maxwells-equations",
              "boundary-conditions-in-electrodynamics",
            ],
          },
        ],
      },
      {
        title: t("Conservation Laws", "守恒定律"),
        modules: [
          {
            title: t("Energy and momentum in fields", "场的能量与动量"),
            topics: [
              "energy-in-electromagnetic-fields",
              "poynting-theorem-and-energy-flow",
              "momentum-in-fields-and-radiation-pressure",
              "momentum-and-angular-momentum-in-fields",
              "maxwell-stress-tensor",
            ],
          },
        ],
      },
      {
        title: t("Electromagnetic Waves", "电磁波"),
        modules: [
          {
            title: t("Waves in vacuum and in matter", "真空与介质中的波"),
            topics: [
              "plane-waves-in-vacuum",
              "polarization-of-electromagnetic-waves",
              "waves-in-linear-media-and-normal-incidence",
              "fresnel-equations-and-brewsters-angle",
            ],
          },
          {
            title: t("Conductors, dispersion and guides", "导体、色散与波导"),
            topics: [
              "waves-in-conductors-and-skin-depth",
              "dispersion-in-dielectrics",
              "dispersion-and-the-plasma-frequency",
              "rectangular-waveguides",
              "coaxial-transmission-lines",
            ],
          },
        ],
      },
      {
        title: t("Potentials, Fields and Radiation", "势、场与辐射"),
        modules: [
          {
            title: t("Retarded potentials and radiation", "推迟势与辐射"),
            topics: [
              "potentials-and-gauges",
              "retarded-potentials",
              "electric-dipole-radiation",
              "scattering-of-radiation-by-charges",
              "radiation-from-relativistic-charges",
              "antennas-and-magnetic-dipole-radiation",
              "radiation-reaction",
            ],
          },
        ],
      },
      {
        title: t("Relativistic Electrodynamics", "相对论电动力学"),
        modules: [
          {
            title: t("Transforming the fields", "场的变换"),
            topics: [
              "relativistic-transformation-of-fields",
              "drift-in-crossed-electric-and-magnetic-fields",
              "field-of-a-uniformly-moving-charge",
              "the-field-tensor-and-the-four-current",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "quantum-mechanics",
    title: t("Quantum Mechanics", "量子力学"),
    description: t(
      "The upper-division course in quantum mechanics: the wave function, potentials in one dimension, Hilbert space, angular momentum, spin and hydrogen, identical particles, perturbation theory, the variational principle and WKB, transitions, scattering and entanglement.",
      "大学高年级的量子力学课程：波函数、一维势、希尔伯特空间、角动量、自旋与氢原子、全同粒子、微扰论、变分原理与 WKB 近似、跃迁、散射和纠缠。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [
      { subject: "math", course: "linear-algebra" },
      { subject: "math", course: "differential-equations" },
    ],
    units: [
      {
        title: t("The Wave Function", "波函数"),
        modules: [
          {
            title: t("The Schrödinger equation and its statistics", "薛定谔方程及其统计诠释"),
            topics: [
              "wave-function-and-probability",
              "particle-in-an-infinite-well",
              "time-dependent-schrodinger-equation",
              "normalization-and-expectation-values",
              "operators-and-commutators",
            ],
          },
        ],
      },
      {
        title: t("Potentials in One Dimension", "一维势"),
        modules: [
          {
            title: t("Free particles, wells and steps", "自由粒子、势阱与势阶"),
            topics: [
              "finite-well-and-tunnelling",
              "bound-states-of-a-finite-square-well",
              "free-particle-and-wave-packets",
              "probability-current-and-continuity",
              "delta-function-well",
              "scattering-at-a-step",
              "rectangular-barrier",
            ],
          },
          {
            title: t("The algebraic oscillator", "代数方法解谐振子"),
            topics: ["quantum-harmonic-oscillator", "ladder-operators", "oscillator-wave-functions", "landau-levels", "coherent-states"],
          },
        ],
      },
      {
        title: t("Formalism", "形式理论"),
        modules: [
          {
            title: t("Hilbert space and measurement", "希尔伯特空间与测量"),
            topics: [
              "dirac-notation-and-hilbert-space",
              "quantum-measurement-and-generalized-uncertainty",
              "operators-as-matrices",
              "change-of-basis-and-unitary-transformations",
              "commuting-observables-and-degenerate-measurements",
              "tensor-products-and-composite-systems",
              "momentum-space-wave-functions",
              "the-time-evolution-operator",
              "the-heisenberg-picture",
              "squeezed-states",
              "path-integrals",
            ],
          },
        ],
      },
      {
        title: t("Quantum Mechanics in Three Dimensions", "三维量子力学"),
        modules: [
          {
            title: t("Angular momentum and hydrogen", "角动量与氢原子"),
            topics: [
              "schrodinger-hydrogen-atom",
              "schrodinger-equation-in-three-dimensions",
              "finite-spherical-well-and-the-deuteron",
              "orbital-angular-momentum",
              "spherical-harmonics-and-angular-distributions",
              "rigid-rotors-and-particles-on-a-ring",
              "hydrogen-radial-wave-functions",
              "radial-equation-and-effective-potential",
              "moments-of-the-hydrogen-radius",
              "rydberg-atoms",
              "positronium-and-exotic-atoms",
              "three-dimensional-oscillator",
              "charged-particle-in-a-magnetic-field",
            ],
          },
          {
            title: t("Spin", "自旋"),
            topics: [
              "spin-one-half-and-pauli-matrices",
              "sequential-stern-gerlach-experiments",
              "spin-precession-in-a-magnetic-field",
              "translation-and-rotation-operators",
              "spin-one-and-higher-spins",
              "rotations-of-angular-momentum-states",
              "addition-of-angular-momenta",
              "clebsch-gordan-coefficients",
            ],
          },
        ],
      },
      {
        title: t("Identical Particles", "全同粒子"),
        modules: [
          {
            title: t("Exchange and the electron gas", "交换与电子气"),
            topics: [
              "pauli-principle-and-x-ray-spectra",
              "quantum-defects-of-alkali-atoms",
              "identical-particles-and-exchange",
              "hunds-rules-and-the-periodic-table",
              "free-electron-gas-and-fermi-energy",
              "symmetries-and-conservation-laws-in-quantum-mechanics",
              "periodic-potentials-and-energy-bands",
            ],
          },
        ],
      },
      {
        title: t("Time-Independent Perturbation Theory", "定态微扰论"),
        modules: [
          {
            title: t("Perturbation theory", "微扰论"),
            topics: [
              "nondegenerate-perturbation-theory",
              "hellmann-feynman-and-virial-theorems",
              "degenerate-perturbation-theory",
              "quadratic-stark-effect",
            ],
          },
          {
            title: t("Fine structure and the Zeeman effect", "精细结构与塞曼效应"),
            topics: ["fine-structure-of-hydrogen", "zeeman-effect-in-hydrogen", "hyperfine-structure-and-the-21-cm-line"],
          },
        ],
      },
      {
        title: t("Approximation Methods", "近似方法"),
        modules: [
          {
            title: t("The variational principle", "变分原理"),
            topics: [
              "variational-principle",
              "variational-estimates-with-simple-trials",
              "helium-and-two-electron-atoms",
              "hydrogen-molecule-ion",
            ],
          },
          {
            title: t("The WKB approximation", "WKB 近似"),
            topics: ["wkb-approximation", "gamow-theory-of-alpha-decay"],
          },
        ],
      },
      {
        title: t("Quantum Dynamics", "量子动力学"),
        modules: [
          {
            title: t("Two-level systems and transitions", "二能级系统与跃迁"),
            topics: [
              "lasers-and-stimulated-emission",
              "two-level-systems-and-rabi-oscillations",
              "neutrino-oscillations",
              "quantum-zeno-effect",
              "time-dependent-perturbation-theory",
              "emission-absorption-and-selection-rules",
            ],
          },
          {
            title: t("Slow changes", "缓慢的变化"),
            topics: ["adiabatic-approximation-and-berrys-phase", "sudden-approximation", "aharonov-bohm-effect"],
          },
        ],
      },
      {
        title: t("Scattering", "散射"),
        modules: [
          {
            title: t("Partial waves and the Born approximation", "分波法与玻恩近似"),
            topics: [
              "partial-waves-and-the-born-approximation",
              "born-approximation-for-central-potentials",
              "low-energy-scattering-and-resonances",
            ],
          },
        ],
      },
      {
        title: t("Entanglement", "纠缠"),
        modules: [
          {
            title: t("Bell's inequality", "贝尔不等式"),
            topics: ["density-matrices-and-mixed-states", "entanglement-and-bells-inequality", "no-cloning-and-quantum-teleportation"],
          },
        ],
      },
    ],
  },
  {
    id: "thermal-and-statistical-physics",
    title: t("Thermal and Statistical Physics", "热学与统计物理"),
    description: t(
      "The upper-division course in thermal physics: heat engines, entropy and the second law from counting states, Boltzmann statistics, free energy and phase transitions, chemical equilibrium, quantum statistics, the Ising model and transport.",
      "大学高年级的热学与统计物理课程：热机、由计数微观状态得到的熵与热力学第二定律、玻尔兹曼统计、自由能与相变、化学平衡、量子统计、伊辛模型和输运过程。",
    ),
    group: t("University", "大学"),
    references: ["physical-constants", "equations-university"],
    requires: [
      { subject: "math", course: "multivariable-calculus" },
      { subject: "math", course: "probability-and-statistics" },
    ],
    units: [
      {
        title: t("Energy and Heat Engines", "能量与热机"),
        modules: [
          {
            title: t("Heat capacities", "热容"),
            topics: [
              "ideal-gas-law",
              "first-law-of-thermodynamics",
              "thermodynamic-processes",
              "kinetic-theory-and-equipartition",
              "adiabatic-processes",
              "heat-capacities-and-degrees-of-freedom",
            ],
          },
          {
            title: t("Engines and refrigerators", "热机与制冷机"),
            topics: [
              "second-law-and-heat-engines",
              "entropy-changes",
              "carnot-cycles-and-refrigerators",
              "stirling-cycle",
              "otto-and-diesel-cycles",
              "brayton-cycle-and-gas-turbines",
              "rankine-cycle-and-steam-engines",
              "refrigeration-cycles",
            ],
          },
        ],
      },
      {
        title: t("The Second Law", "热力学第二定律"),
        modules: [
          {
            title: t("Multiplicity", "微观状态数"),
            topics: ["two-state-systems-and-multiplicity", "einstein-solid", "interacting-systems-and-equilibrium"],
          },
          {
            title: t("Entropy", "熵"),
            topics: ["entropy-as-k-ln-omega", "the-third-law-and-residual-entropy", "entropy-information-and-the-arrow-of-time"],
          },
        ],
      },
      {
        title: t("Interactions and Implications", "相互作用及其推论"),
        modules: [
          {
            title: t("Temperature and pressure from entropy", "由熵得到温度和压强"),
            topics: ["temperature-from-entropy", "entropy-of-an-ideal-gas", "pressure-and-chemical-potential"],
          },
          {
            title: t("Paramagnetism", "顺磁性"),
            topics: ["paramagnetism-from-statistics", "negative-temperature"],
          },
        ],
      },
      {
        title: t("Boltzmann Statistics", "玻尔兹曼统计"),
        modules: [
          {
            title: t("The partition function", "配分函数"),
            topics: [
              "boltzmann-factor-and-partition-function",
              "arrhenius-rates-and-activation-energy",
              "average-energy-and-equipartition",
              "the-schottky-anomaly",
              "thermal-fluctuations",
              "johnson-nyquist-noise",
              "exponential-atmosphere",
              "sedimentation-and-centrifuges",
              "heat-capacity-of-diatomic-gases",
            ],
          },
          {
            title: t("Speeds of molecules", "分子的速率"),
            topics: ["maxwell-speed-distribution"],
          },
        ],
      },
      {
        title: t("Free Energy and Chemical Thermodynamics", "自由能与化学热力学"),
        modules: [
          {
            title: t("Free energy and phases", "自由能与相"),
            topics: [
              "helmholtz-and-gibbs-free-energies",
              "phase-stability-and-free-energy",
              "clausius-clapeyron-and-phase-diagrams",
              "nucleation-and-supercooling",
              "maxwell-relations",
            ],
          },
          {
            title: t("Real gases", "实际气体"),
            topics: ["van-der-waals-gas", "the-second-virial-coefficient", "maxwell-construction", "joule-thomson-effect"],
          },
          {
            title: t("Mixtures and reactions", "混合物与化学反应"),
            topics: [
              "phase-diagrams-of-mixtures",
              "dilute-solutions-and-osmotic-pressure",
              "chemical-equilibrium-and-equilibrium-constant",
              "fuel-cells-and-batteries",
              "saha-equation",
            ],
          },
        ],
      },
      {
        title: t("Quantum Statistics", "量子统计"),
        modules: [
          {
            title: t("Bosons and fermions", "玻色子与费米子"),
            topics: [
              "gibbs-factor-and-adsorption",
              "quantum-statistics",
              "degenerate-fermi-gas",
              "density-of-states",
              "thermionic-emission",
              "white-dwarfs-and-the-chandrasekhar-limit",
              "intrinsic-semiconductors",
              "bose-einstein-condensation",
              "bose-condensates-in-traps",
              "bose-gas-below-the-condensation-temperature",
            ],
          },
          {
            title: t("Photons and phonons", "光子与声子"),
            topics: [
              "blackbody-radiation-from-statistics",
              "radiative-equilibrium-of-planets",
              "photon-gas-pressure-and-entropy",
              "debye-theory-of-solids",
              "electronic-heat-capacity-of-metals",
            ],
          },
        ],
      },
      {
        title: t("Interacting Particles", "相互作用的粒子"),
        modules: [
          {
            title: t("The Ising model", "伊辛模型"),
            topics: [
              "ising-model-mean-field",
              "ising-model-in-two-dimensions",
              "ising-chain-exact-solution",
              "monte-carlo-and-the-metropolis-algorithm",
              "critical-exponents",
              "landau-theory-of-phase-transitions",
            ],
          },
        ],
      },
      {
        title: t("Transport", "输运过程"),
        modules: [
          {
            title: t("Collisions and transport", "碰撞与输运"),
            topics: [
              "heat-conduction",
              "mean-free-path",
              "effusion-and-molecular-beams",
              "viscosity-and-thermal-conductivity",
              "diffusion-and-random-walks",
              "brownian-motion-and-the-einstein-relation",
            ],
          },
        ],
      },
    ],
  },
];

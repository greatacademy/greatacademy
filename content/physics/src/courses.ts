import type { CourseDef } from "@ga/content";
import { t } from "@ga/content";

const highSchool = t("High school", "高中");

/** physicsCourses are the courses of physics, in the order of the course map (docs/physics-curriculum.md §7). */
export const physicsCourses: readonly CourseDef[] = [
  {
    id: "physics",
    title: t("Physics", "物理"),
    description: t(
      "The American high school year of physics, algebra-based: motion, forces, energy, waves, electricity and modern physics.",
      "美国高中一年的物理课，以代数为基础：运动、力、能量、波、电学和近代物理。",
    ),
    group: highSchool,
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
          { title: t("Position and speed", "位置与速率"), topics: ["distance-and-displacement", "average-speed"] },
          { title: t("Velocity and acceleration", "速度与加速度"), topics: ["average-velocity", "acceleration"] },
          {
            title: t("Uniform acceleration", "匀变速直线运动"),
            topics: ["equations-of-uniform-acceleration", "free-fall", "stopping-distance", "thrown-upwards"],
          },
          { title: t("Motion graphs", "运动图像"), topics: ["position-time-graphs", "velocity-time-graphs"] },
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
          { title: t("Forces", "力"), topics: ["weight-and-mass", "hookes-law", "resultant-force"] },
          {
            title: t("Newton's laws", "牛顿运动定律"),
            topics: ["newtons-first-law", "newtons-second-law", "newtons-third-law", "apparent-weight"],
          },
          { title: t("Friction and equilibrium", "摩擦力与共点力平衡"), topics: ["friction", "equilibrium-of-forces"] },
          {
            title: t("Applying Newton's laws", "牛顿运动定律的应用"),
            topics: ["forces-on-a-slope", "slopes-with-friction", "connected-bodies"],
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
        title: t("Fluids", "流体"),
        modules: [
          { title: t("Density and pressure", "密度与压强"), topics: ["density", "pressure", "pressure-in-a-liquid", "hydraulic-systems"] },
          { title: t("Buoyancy", "浮力"), topics: ["buoyancy", "floating-and-sinking"] },
          { title: t("Fluids in motion", "流体的运动"), topics: ["continuity-equation", "bernoullis-equation"] },
        ],
      },
    ],
  },
];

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
    ],
  },
];

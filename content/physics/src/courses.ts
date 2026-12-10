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
        title: t("Units, Measurement and Vectors", "单位、测量与矢量"),
        modules: [{ title: t("Units", "单位"), topics: ["si-units-and-prefixes", "converting-speed-units"] }],
      },
      {
        title: t("Motion in One Dimension", "直线运动"),
        modules: [
          { title: t("Position and speed", "位置与速率"), topics: ["distance-and-displacement", "average-speed"] },
          { title: t("Velocity and acceleration", "速度与加速度"), topics: ["average-velocity", "acceleration"] },
        ],
      },
    ],
  },
];

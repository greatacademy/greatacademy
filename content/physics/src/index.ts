import type { SubjectDef } from "@ga/content";
import { compileSubject, t } from "@ga/content";
import { physicsCheckers } from "@ga/subject-physics";

import { physicsCourses } from "./courses.ts";
import { PRICES } from "./prices.ts";
import {
  angularVelocityTopic,
  centripetalAcceleration,
  centripetalForce,
  satelliteOrbits,
  universalGravitation,
  verticalCircles,
} from "./topics/circular.ts";
import {
  bankedCurves,
  comparingOrbits,
  conicalPendulum,
  cosmicVelocitiesTopic,
  gravityAtAHeight,
  keplersLaws,
  massOfAPlanet,
} from "./topics/circular-2.ts";
import {
  conservationOfMechanicalEnergy,
  efficiency,
  elasticPotentialEnergy,
  gravitationalPotentialEnergy,
  kineticEnergy,
  power,
  workDoneByAForce,
  workEnergyTheorem,
} from "./topics/energy.ts";
import {
  bernoullisEquation,
  buoyancy,
  continuityEquation,
  density,
  floatingAndSinking,
  hydraulicSystems,
  pressure,
  pressureInALiquid,
} from "./topics/fluids.ts";
import { hookesLaw, newtonsFirstLaw, newtonsSecondLaw, resultantForce, weightAndMass } from "./topics/forces.ts";
import {
  apparentWeight,
  connectedBodies,
  equilibriumOfForces,
  forcesOnASlope,
  friction,
  newtonsThirdLaw,
  slopesWithFriction,
} from "./topics/forces-2.ts";
import { significantFigures } from "./topics/measurement.ts";
import { conservationOfMomentum, elasticAndInelasticCollisions, explosionsAndRecoil, impulse, momentum } from "./topics/momentum.ts";
import { acceleration, averageSpeed, averageVelocity, distanceAndDisplacement } from "./topics/motion-1d.ts";
import { angledLaunch, horizontalLaunch, relativeVelocity } from "./topics/motion-2d.ts";
import { positionTimeGraphs, velocityTimeGraphs } from "./topics/motion-graphs.ts";
import {
  dampingAndResonance,
  displacementTimeGraphsOfShm,
  energyInShm,
  massOnASpring,
  simpleHarmonicMotion,
  simplePendulum,
} from "./topics/oscillations.ts";
import {
  angularMomentum,
  centreOfMass,
  momentOfInertia,
  newtonsSecondLawForRotation,
  rotationalEquilibrium,
  rotationalKinematics,
  rotationalKineticEnergy,
  torque,
} from "./topics/rotation.ts";
import { errorsInMeasurement, measurementAndUncertainty } from "./topics/uncertainty.ts";
import { equationsOfUniformAcceleration, freeFall, stoppingDistance, thrownUpwards } from "./topics/uniform-acceleration.ts";
import { convertingSpeedUnits, siUnitsAndPrefixes } from "./topics/units.ts";
import { scalarsAndVectors, vectorComponents } from "./topics/vectors.ts";

/** physics is the definition of the physics subject (docs/physics-curriculum.md). */
export const physics: SubjectDef = {
  prices: PRICES,
  id: "physics",
  title: t("Physics", "物理"),
  mark: "Φ",
  hue: 285,
  topics: [
    siUnitsAndPrefixes,
    convertingSpeedUnits,
    significantFigures,
    measurementAndUncertainty,
    errorsInMeasurement,
    distanceAndDisplacement,
    scalarsAndVectors,
    vectorComponents,
    relativeVelocity,
    horizontalLaunch,
    angledLaunch,
    averageSpeed,
    averageVelocity,
    acceleration,
    equationsOfUniformAcceleration,
    freeFall,
    stoppingDistance,
    thrownUpwards,
    positionTimeGraphs,
    velocityTimeGraphs,
    weightAndMass,
    resultantForce,
    newtonsFirstLaw,
    hookesLaw,
    newtonsSecondLaw,
    newtonsThirdLaw,
    friction,
    apparentWeight,
    equilibriumOfForces,
    forcesOnASlope,
    slopesWithFriction,
    connectedBodies,
    angularVelocityTopic,
    centripetalAcceleration,
    centripetalForce,
    verticalCircles,
    bankedCurves,
    conicalPendulum,
    universalGravitation,
    gravityAtAHeight,
    satelliteOrbits,
    massOfAPlanet,
    comparingOrbits,
    cosmicVelocitiesTopic,
    keplersLaws,
    workDoneByAForce,
    kineticEnergy,
    gravitationalPotentialEnergy,
    workEnergyTheorem,
    conservationOfMechanicalEnergy,
    power,
    efficiency,
    elasticPotentialEnergy,
    momentum,
    impulse,
    conservationOfMomentum,
    elasticAndInelasticCollisions,
    explosionsAndRecoil,
    torque,
    rotationalEquilibrium,
    centreOfMass,
    momentOfInertia,
    rotationalKinematics,
    newtonsSecondLawForRotation,
    rotationalKineticEnergy,
    angularMomentum,
    simpleHarmonicMotion,
    massOnASpring,
    simplePendulum,
    energyInShm,
    displacementTimeGraphsOfShm,
    dampingAndResonance,
    density,
    pressure,
    pressureInALiquid,
    hydraulicSystems,
    buoyancy,
    floatingAndSinking,
    continuityEquation,
    bernoullisEquation,
  ],
  courses: physicsCourses,
  checkers: physicsCheckers,
  strands: [
    { id: "methods", title: t("Methods", "方法") },
    { id: "mechanics", title: t("Mechanics", "力学") },
    { id: "thermal", title: t("Thermal physics", "热学") },
    { id: "waves-and-optics", title: t("Waves and optics", "波与光学") },
    { id: "electricity-and-magnetism", title: t("Electricity and magnetism", "电磁学") },
    { id: "modern", title: t("Modern physics", "近代物理") },
    { id: "experiment", title: t("Experiment", "实验") },
  ],
};

/** compilePhysics compiles the physics subject. */
export const compilePhysics = () => compileSubject(physics);

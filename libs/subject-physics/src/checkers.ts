import type { Checker } from "@ga/content";
import { mathCheckers, quantityChecker } from "@ga/subject-math";

import { forcesChecker } from "./free-body.ts";
import { vectorChecker } from "./vector.ts";

/**
 * physicsCheckers are the checkers of physics: those of mathematics, for formulas and plain numbers, quantities with
 * units, vectors, and free-body diagrams.
 */
export const physicsCheckers: readonly Checker[] = [...mathCheckers, quantityChecker, vectorChecker, forcesChecker];

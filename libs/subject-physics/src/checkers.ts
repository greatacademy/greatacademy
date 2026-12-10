import type { Checker } from "@ga/content";
import { mathCheckers, quantityChecker } from "@ga/subject-math";

/** physicsCheckers are the checkers of physics: those of mathematics, for formulas and plain numbers, and quantities with units. */
export const physicsCheckers: readonly Checker[] = [...mathCheckers, quantityChecker];

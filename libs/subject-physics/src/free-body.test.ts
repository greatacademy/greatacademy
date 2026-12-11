import { t } from "@ga/content";
import { describe, expect, it } from "vitest";

import { forces, forcesChecker } from "./free-body.ts";

// A block pushed to the right along a rough level table: weight W down, normal force N up, push P right, friction f left;
// "F" is the "force of motion" learners add.
const labels = [
  { symbol: "W", name: t("weight", "重力") },
  { symbol: "N", name: t("normal force", "支持力") },
  { symbol: "P", name: t("push", "推力") },
  { symbol: "f", name: t("friction", "摩擦力") },
  { symbol: "F", name: t("force of motion", "运动力") },
];
const table = forces({
  labels,
  forces: [
    { label: 0, angle: 270 },
    { label: 1, angle: 90 },
    { label: 2, angle: 0 },
    { label: 3, angle: 180 },
  ],
  equal: [[1, 0]],
  longer: [[2, 3]],
  wrong: [{ label: 4, why: t("Nothing pushes a body along just because it moves.", "物体运动并不需要一个“运动力”推着它。") }],
});
const check = (response: string) => forcesChecker.check(table, response);

describe("forces", () => {
  it("accepts the right diagram in any order, each direction within 10 degrees", () => {
    expect(check("0,0,270,60;1,0,90,60;2,0,0,70;3,0,180,40").correct).toBe(true);
    expect(check("3,0,188,40;2,0,355,70;1,0,98,55;0,0,262,60").correct).toBe(true);
  });

  it("names a missing normal force", () => {
    const v = check("0,0,270,60;2,0,0,70;3,0,180,40");
    expect(v.correct).toBe(false);
    expect(v.feedback?.en).toBe("A force is missing: the normal force **N**.");
    expect(v.feedback?.["zh-CN"]).toBe("少画了一个力：支持力 **N**。");
  });

  it("says why a force of motion is not a force", () => {
    const v = check("0,0,270,60;1,0,90,60;2,0,0,70;3,0,180,40;4,0,0,50");
    expect(v.feedback?.en).toBe("Nothing pushes a body along just because it moves.");
    const plain = forcesChecker.check(forces({ labels, forces: [{ label: 0, angle: 270 }] }), "0,0,270,60;4,0,0,50");
    expect(plain.feedback?.en).toBe("Force of motion **F** does not act on this body.");
  });

  it("finds friction drawn backwards and a force in another direction", () => {
    expect(check("0,0,270,60;1,0,90,60;2,0,0,70;3,0,0,40").feedback?.en).toBe("Friction **f** points the opposite way.");
    expect(check("0,0,270,60;1,0,120,60;2,0,0,70;3,0,180,40").feedback?.en).toBe("Normal force **N** is not in the right direction.");
    expect(check("0,1,270,60;1,0,90,60;2,0,0,70;3,0,180,40").feedback?.en).toBe("Weight **W** must be drawn from the body it acts on.");
  });

  it("gives every reason at once", () => {
    const v = check("0,0,270,60;2,0,0,70;3,0,0,40;4,0,0,50");
    expect(v.feedback?.en).toBe(
      "Nothing pushes a body along just because it moves. A force is missing: the normal force **N**. Friction **f** points the opposite way.",
    );
  });

  it("checks the lengths once the forces are right", () => {
    expect(check("0,0,270,60;1,0,90,30;2,0,0,70;3,0,180,40").feedback?.en).toBe(
      "Normal force **N** and the weight **W** are equal here: draw their arrows the same length.",
    );
    expect(check("0,0,270,60;1,0,90,60;2,0,0,40;3,0,180,40").feedback?.en).toBe(
      "Push **P** is larger than the friction **f** here: draw its arrow longer.",
    );
    expect(check("0,0,270,60;1,0,90,52;2,0,0,70;3,0,180,40").correct).toBe(true);
  });

  it("rejects what is not a diagram", () => {
    expect(check("").feedback?.en).toMatch(/Draw the forces/);
    expect(check("0,0,270,60;0,0,90,60").feedback?.en).toMatch(/Draw the forces/);
  });

  it("tells diagrams that make the same mistake", () => {
    expect(forcesChecker.same?.(table, "0,0,268,60;2,0,0,70;3,0,180,40", "2,0,3,50;3,0,180,40;0,0,270,60")).toBe(true);
    expect(forcesChecker.same?.(table, "0,0,268,60;2,0,0,70;3,0,180,40", "0,0,270,60;2,0,0,70;3,0,0,40")).toBe(false);
  });
});

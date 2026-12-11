import { describe, expect, it } from "vitest";

import { vector, vectorChecker } from "./vector.ts";

const force = vector({ x: "3", y: "4", unit: "N" });
const ok = (response: string, e = force) => vectorChecker.check(e, response).correct;
const why = (response: string, e = force) => vectorChecker.check(e, response).feedback?.en ?? "";

describe("vector", () => {
  it("accepts components in every form", () => {
    for (const r of [
      "\\left\\langle3,4\\right\\rangle\\mathrm{N}",
      "\\langle 3, 4\\rangle\\ \\mathrm{N}",
      "\\left(3,4\\right)\\mathrm{N}",
      "(3\\ \\mathrm{N}, 4\\ \\mathrm{N})",
      "\\langle 3\\mathrm{N}, 4\\rangle",
      "3\\mathbf{i}+4\\mathbf{j}\\ \\mathrm{N}",
      "\\left(3\\hat{i}+4\\hat{j}\\right)\\mathrm{N}",
      "3\\ \\mathrm{N}\\ \\hat{\\imath}+4\\ \\mathrm{N}\\ \\hat{\\jmath}",
      "4\\mathbf{j}+3\\mathbf{i}\\ \\mathrm{N}",
      "\\langle 3000, 4000\\rangle\\ \\mathrm{mN}",
      "\\langle 3.02, 3.98\\rangle\\ \\mathrm{N}",
    ])
      expect(ok(r), r).toBe(true);
    expect(ok("\\langle 3.1, 4\\rangle\\ \\mathrm{N}")).toBe(false);
  });

  it("reads a missing or negative unit vector term", () => {
    const e = vector({ x: "-2", y: "0", unit: "m/s" });
    expect(ok("-2\\mathbf{i}\\ \\mathrm{m/s}", e)).toBe(true);
    expect(ok("(-2\\hat{i}+0\\hat{j})\\mathrm{m/s}", e)).toBe(true);
    expect(ok("\\langle -2, 0.1\\rangle\\ \\mathrm{m/s}", e)).toBe(false);
    const f = vector({ x: "-1", y: "-1", unit: "" });
    expect(ok("-\\mathbf{i}-\\mathbf{j}", f)).toBe(true);
    expect(ok("\\left\\langle-1,-1\\right\\rangle", f)).toBe(true);
  });

  it("accepts a magnitude and a direction from the x axis", () => {
    for (const r of [
      "5\\ \\mathrm{N}\\ \\angle 53.13^{\\circ}",
      "5\\mathrm{N},53.1^\\circ",
      "5\\ \\mathrm{N}\\ \\text{at}\\ 53^{\\circ}",
      "5000\\ \\mathrm{mN}\\angle53\\degree",
    ])
      expect(ok(r), r).toBe(true);
    const e = vector({ x: "0", y: "-2", unit: "N" });
    expect(ok("2\\ \\mathrm{N}\\angle 270^{\\circ}", e)).toBe(true);
    expect(ok("2\\ \\mathrm{N}\\angle -90^{\\circ}", e)).toBe(true);
    const loose = vector({ x: "3", y: "4", unit: "N", degrees: 2 });
    expect(ok("5\\ \\mathrm{N}\\angle 52^{\\circ}")).toBe(false);
    expect(ok("5\\ \\mathrm{N}\\angle 52^{\\circ}", loose)).toBe(true);
  });

  it("accepts compass directions when the problem allows them", () => {
    const walk = vector({ x: "3", y: "3", unit: "km", compass: true, degrees: 2 });
    for (const r of [
      "4.24\\ \\mathrm{km}\\ \\text{NE}",
      "4.24\\ \\mathrm{km}\\ \\text{N}45^{\\circ}\\text{E}",
      "4.24\\mathrm{km}\\ \\text{northeast}",
      "4.24\\ \\mathrm{km}\\ \\text{北偏东}45^{\\circ}",
      "4.24\\ \\mathrm{km}\\ 东北",
      "4.24\\ \\mathrm{km}\\angle 45^{\\circ}",
    ])
      expect(ok(r, walk), r).toBe(true);
    const bearing = vector({ x: "1", y: "1.7320508", unit: "km", compass: true });
    expect(ok("2\\ \\mathrm{km}\\ \\text{N}30^{\\circ}\\text{E}", bearing)).toBe(true);
    expect(ok("2\\ \\mathrm{km}\\ 北偏东30^{\\circ}", bearing)).toBe(true);
    expect(ok("2\\ \\mathrm{km}\\ \\text{E}30^{\\circ}\\text{N}", bearing)).toBe(false);
    expect(ok("2\\ \\mathrm{km}\\ \\text{E}60^{\\circ}\\text{N}", bearing)).toBe(false);
    const west = vector({ x: "-5", y: "0", unit: "m", compass: true });
    expect(ok("5\\ \\mathrm{m}\\ \\text{west}", west)).toBe(true);
    expect(ok("5\\ \\mathrm{m}\\ \\text{W}", west)).toBe(true);
    expect(ok("5\\ \\mathrm{m}\\ \\text{W}")).toBe(false);
    // Without `compass`, N after a number is a newton.
    expect(why("5\\ \\mathrm{m}\\ \\text{west}")).toMatch(/Write the vector/);
  });

  it("asks for the form the problem wants", () => {
    const parts = vector({ x: "3", y: "4", unit: "N", form: "components" });
    const polar = vector({ x: "3", y: "4", unit: "N", form: "polar" });
    expect(why("5\\ \\mathrm{N}\\angle 53.13^{\\circ}", parts)).toMatch(/components/);
    expect(why("\\langle 3, 4\\rangle\\ \\mathrm{N}", polar)).toMatch(/magnitude and its direction/);
    expect(ok("\\langle 3, 4\\rangle\\ \\mathrm{N}", parts)).toBe(true);
  });

  it("names typical mistakes", () => {
    expect(why("\\langle 4, 3\\rangle\\ \\mathrm{N}")).toMatch(/swapped/);
    expect(why("\\langle -3, 4\\rangle\\ \\mathrm{N}")).toMatch(/signs/);
    expect(why("\\langle 3, 4\\rangle")).toMatch(/unit/);
    expect(why("\\langle 3, 4\\rangle\\ \\mathrm{kg}")).toMatch(/does not measure/);
    expect(why("\\langle 3\\ \\mathrm{N}, 4\\ \\mathrm{m}\\rangle")).toMatch(/does not measure/);
    expect(why("\\langle 3, 4\\rangle\\ \\mathrm{Nq}")).toMatch(/could not be read/);
    expect(why("5\\ \\mathrm{N}\\angle 36.87^{\\circ}")).toMatch(/other axis/);
    expect(why("5\\ \\mathrm{N}\\angle 120^{\\circ}")).toMatch(/magnitude is right/);
    expect(why("6\\ \\mathrm{N}\\angle 53.13^{\\circ}")).toMatch(/direction is right/);
    expect(why("five newtons")).toMatch(/Write the vector/);
    expect(why("5\\ \\mathrm{N}")).toMatch(/Write the vector/);
  });

  it("tells responses that mean the same vector", () => {
    expect(vectorChecker.same?.(force, "\\langle 4, 3\\rangle\\ \\mathrm{N}", "(4, 3)\\ \\mathrm{N}")).toBe(true);
    expect(vectorChecker.same?.(force, "\\langle 4, 3\\rangle\\ \\mathrm{N}", "(4, 3.5)\\ \\mathrm{N}")).toBe(false);
  });
});

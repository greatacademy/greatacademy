import { describe, expect, it } from "vitest";

import {
  parseUnit,
  quantity,
  quantityChecker,
  quantityLatex,
  readQuantity,
  roundSignificant,
  sameDimension,
  unitLatex,
} from "./quantity.ts";
import { Q } from "./rational.ts";

const check = (e: Parameters<typeof quantity>[0], r: string) => quantityChecker.check(quantity(e), r);

describe("parseUnit", () => {
  it("reads derived units, prefixes, powers and quotients", () => {
    expect(parseUnit("km").factor.eq(Q.of(1000))).toBe(true);
    expect(sameDimension(parseUnit("N"), parseUnit("kg·m/s^2"))).toBe(true);
    expect(sameDimension(parseUnit("J"), parseUnit("N·m"))).toBe(true);
    expect(sameDimension(parseUnit("J/(kg·°C)"), parseUnit("J/kg·K"))).toBe(true);
    expect(parseUnit("g/cm^3").factor.eq(Q.of(1000))).toBe(true);
    expect(parseUnit("km/h").factor.eq(Q.of(5, 18))).toBe(true);
    expect(parseUnit("kW·h").factor.eq(Q.of(3_600_000))).toBe(true);
    expect(parseUnit("µF").factor.eq(Q.of(10).pow(-6))).toBe(true);
    expect(parseUnit("mA").factor.eq(Q.of(1, 1000))).toBe(true);
  });
  it("reads LaTeX as the math field writes it", () => {
    expect(sameDimension(parseUnit("\\mathrm{m}/\\mathrm{s}^2"), parseUnit("m/s^2"))).toBe(true);
    expect(sameDimension(parseUnit("\\frac{\\text{m}}{\\text{s}^{2}}"), parseUnit("m/s^2"))).toBe(true);
    expect(sameDimension(parseUnit("\\mathrm{kg}\\cdot\\mathrm{m}^{-3}"), parseUnit("kg/m^3"))).toBe(true);
    expect(sameDimension(parseUnit("\\Omega"), parseUnit("V/A"))).toBe(true);
    expect(sameDimension(parseUnit("{}^{\\circ}\\mathrm{C}"), parseUnit("K"))).toBe(true);
  });
  it("rejects unknown units", () => {
    expect(() => parseUnit("furlong")).toThrow();
    expect(() => parseUnit("hm")).toThrow();
  });
});

describe("readQuantity", () => {
  it("reads decimals, scientific notation and fractions", () => {
    expect(readQuantity("12.5 m")?.value.eq(Q.parse("12.5"))).toBe(true);
    expect(readQuantity("3\\times10^{8}\\,\\mathrm{m/s}")?.value.eq(Q.of(300_000_000))).toBe(true);
    expect(readQuantity("-1.6\\times 10^{-19}\\text{ C}")?.value.eq(Q.parse("-1.6").mul(Q.of(10).pow(-19)))).toBe(true);
    expect(readQuantity("\\frac{1}{2}")?.value.eq(Q.of(1, 2))).toBe(true);
    expect(readQuantity("m/s")).toBeUndefined();
  });
  it("counts significant figures", () => {
    expect(readQuantity("0.0450 m")).toMatchObject({ digits: 3, least: 3 });
    expect(readQuantity("1200 m")).toMatchObject({ digits: 4, least: 2 });
    expect(readQuantity("1.20\\times10^{3} m")).toMatchObject({ digits: 3, least: 3 });
  });
});

describe("quantityChecker", () => {
  const e = { value: "12.5", unit: "m/s^2" };
  it("accepts the value in any unit of the quantity", () => {
    expect(check(e, "12.5\\ \\mathrm{m/s^{2}}").correct).toBe(true);
    expect(check(e, "12.5 m/s^2").correct).toBe(true);
    expect(check(e, "1250 cm/s^2").correct).toBe(true);
    expect(check(e, "12.6 m/s^2").correct).toBe(true);
    expect(check(e, "12.7 m/s^2").correct).toBe(false);
  });
  it("names the slips it sees", () => {
    expect(check(e, "12.5").feedback).toBeDefined();
    expect(check(e, "12.5 m/s").feedback?.en).toMatch(/does not measure/);
    expect(check(e, "-12.5 m/s^2").feedback?.en).toMatch(/sign/);
    expect(check(e, "1.25 m/s^2").feedback?.en).toMatch(/power of ten/);
    expect(check(e, "12.5 furlongs").feedback?.en).toMatch(/could not be read/);
    expect(check(e, "fast").feedback?.en).toMatch(/number followed/);
  });
  it("keeps to the unit when strict, and to significant figures when asked", () => {
    expect(check({ value: "2", unit: "km", strict: true }, "2000 m").feedback?.en).toMatch(/Give the answer in/);
    expect(check({ value: "2", unit: "km", strict: true }, "2 km").correct).toBe(true);
    const sf = { value: "9.81", unit: "m/s^2", sigFigs: 2 };
    expect(check(sf, "9.8 m/s^2").correct).toBe(true);
    expect(check(sf, "9.81 m/s^2").feedback?.en).toMatch(/significant/);
    expect(check({ value: "1234", unit: "m", sigFigs: 2 }, "1200 m").correct).toBe(true);
  });
  it("takes the number alone when the input shows the unit", () => {
    expect(check({ value: "3", unit: "N", shown: true }, "3").correct).toBe(true);
    expect(check({ value: "3", unit: "N", shown: true }, "3 N").correct).toBe(true);
  });
  it("handles pure numbers", () => {
    expect(check({ value: "0.25", unit: "" }, "0.25").correct).toBe(true);
    expect(check({ value: "0.25", unit: "" }, "0.25 m").feedback?.en).toMatch(/no unit/);
  });
  it("compares mistakes by value", () => {
    expect(quantityChecker.same?.(quantity(e), "1250 cm/s^2", "12.5 m/s^2")).toBe(true);
    expect(quantityChecker.same?.(quantity(e), "12 m/s^2", "12.5 m/s^2")).toBe(false);
  });
});

describe("formatting", () => {
  it("writes units and quantities as LaTeX the checker reads back", () => {
    expect(unitLatex("m/s^2")).toBe("\\mathrm{m/s^{2}}");
    for (const u of ["m/s^2", "J/(kg·°C)", "kg/m^3", "Ω", "µF", "°C", "N·m", "°"]) {
      expect(check({ value: "4.2", unit: u }, quantityLatex("4.2", u)).correct, u).toBe(true);
    }
  });
  it("reads angles in degrees and converts them to radians", () => {
    expect(check({ value: "37", unit: "°" }, "37^{\\circ}").correct).toBe(true);
    expect(check({ value: "37", unit: "°" }, "37°").correct).toBe(true);
    expect(check({ value: "2.5", unit: "%" }, "2.5\\%").correct).toBe(true);
    expect(check({ value: "2.5", unit: "%" }, "2.5%").correct).toBe(true);
    expect(check({ value: "2.5", unit: "%" }, "25%").correct).toBe(false);
    expect(check({ value: "180", unit: "°" }, "3.1416\\ \\mathrm{rad}").correct).toBe(true);
    expect(check({ value: "37", unit: "°" }, "53^{\\circ}").correct).toBe(false);
  });
  it("rounds to significant figures exactly", () => {
    expect(roundSignificant(Q.parse("9.81"), 2).eq(Q.parse("9.8"))).toBe(true);
    expect(roundSignificant(Q.parse("0.04449"), 2).eq(Q.parse("0.044"))).toBe(true);
    expect(roundSignificant(Q.parse("1250"), 2).eq(Q.of(1300))).toBe(true);
  });
});

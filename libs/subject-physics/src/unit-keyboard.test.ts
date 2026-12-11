import { UNIT_KEYBOARD_LAYER } from "@ga/design";
import { parseUnit, quantity, quantityChecker } from "@ga/subject-math";
import { describe, expect, it } from "vitest";

// The units physics problems ask for, gathered from every knowledge point of content/physics: each must be typed on
// the unit layer and read by `quantity` as the unit itself.
// biome-ignore format: a list of short units reads better filled than one to a line
const UNITS = [
  "%", "A", "A/m", "A/m^2", "A/m^3", "A/mm^2", "A/s", "A·m^2", "C", "C/kg", "C/m", "C/m^2", "C·m", "F", "GHz", "GJ",
  "GPa", "GeV", "Gm", "H", "Hz", "J", "J/(kg·K)", "J/(kg·°C)", "J/(mol·K)", "J/K", "J/kg", "J/m^3", "J·s", "K", "L",
  "L/mol", "MHz", "MJ", "MPa", "MPa/K", "MW", "MeV", "MΩ", "N", "N/C", "N/m", "N·m", "N·m/rad", "N·m^2/C", "N·s",
  "Pa", "Pa·m^6/mol^2", "Pa·s", "T", "THz", "T·m", "V", "V/m", "V/m^2", "V/s", "V·m", "W", "W/m^2", "Wb", "atm",
  "cm", "cm/s", "cm^2", "cm^2/s", "cm^3", "cm^3/mol", "eV", "fW", "fm", "fs", "g", "g/cm^3", "g/m", "h", "kA/m",
  "kA/m^2", "kHz", "kJ", "kJ/mol", "kPa", "kPa/K", "kV", "kV/m", "kW", "kWh", "kW·h", "keV", "kg", "kg/m^3", "kg/s",
  "kg·m/s", "kg·m^2", "kg·m^2/s", "km", "km/h", "km/s", "kΩ", "m", "m/s", "m/s^2", "mA", "mH", "mJ", "mL", "mN",
  "mN·m", "mT", "mV", "mV/m", "mW", "mW/(m·K)", "mW/m^2", "m^-3", "m^2", "m^2/s", "m^3", "m^3/s", "meV", "mg",
  "min", "mm", "mm/s", "mm/s^2", "mol", "mol/(m^2·s)", "ms", "nC", "nC/m^2", "nC/m^3", "nC·m", "nF", "nK", "nN·s",
  "nT", "nm", "nm^2", "ns", "pC", "pF", "pT", "pm", "ps", "rad", "rad/s", "rad/s^2", "s", "s^-1", "°", "°C", "µA",
  "µC", "µC/m", "µC/m^2", "µC/m^3", "µF", "µH", "µJ", "µJ/m^3", "µK", "µN", "µN·m", "µPa", "µPa·s", "µT", "µT·m",
  "µV", "µW", "µWb", "µeV", "µm", "µs", "Ω", "Ω*m",
];

type Key = { readonly label?: string; readonly latex?: string; readonly insert?: string; readonly class?: string };
const top = UNIT_KEYBOARD_LAYER.rows.flat() as readonly (string | (Key & { readonly variants?: readonly Key[] }))[];
const pressable = top.flatMap((k) => (typeof k === "string" ? [] : [k, ...(k.variants ?? [])]));
const named = new Set(top.filter((k) => typeof k === "string"));
const byInsert = new Map(pressable.map((k) => [k.insert ?? "", k]));
const isPrefix = (k: Key | string) => typeof k !== "string" && k.class?.includes("ga-prefix") === true;
const prefixKeys = top.flatMap((k) => (typeof k !== "string" && isPrefix(k) ? [k, ...(k.variants ?? [])] : []));
const unitKeys = top.flatMap((k) => (typeof k !== "string" && !isPrefix(k) ? [k, ...(k.variants ?? [])] : []));
const units = new Map(unitKeys.filter((k) => k.insert?.startsWith("\\mathrm") || k.insert === "\\%").map((k) => [k.label, k]));
const prefixes = new Map(prefixKeys.map((k) => [k.label, k]));

/** press finds the key that writes `insert`, or fails the test if the layer has none. */
function press(insert: string): Key {
  const key = byInsert.get(insert);
  if (!key) throw new Error(`no key writes ${insert}`);
  return key;
}

/** keysFor lists the keys a learner presses to type a unit such as "J/(kg·°C)", or throws if one is missing. */
function keysFor(unit: string): (Key | string)[] {
  const keys: (Key | string)[] = [];
  let rest = unit.replace("μ", "µ");
  while (rest !== "") {
    const power = /^\^(-?\d+)/.exec(rest);
    if (power) {
      const n = power[1] ?? "";
      const own = byInsert.get(`^{${n}}`);
      keys.push(...(own ? [own] : [press("^{#?}"), ...[...n].map((d) => (d === "-" ? press("-") : `[${d}]`)), "[right]"]));
      rest = rest.slice(power[0].length);
      continue;
    }
    const c = rest[0] ?? "";
    if ("/·*()".includes(c)) {
      keys.push(c === "/" || c === "(" || c === ")" ? press(c) : press("\\cdot"));
      rest = rest.slice(1);
      continue;
    }
    const symbol = /^(?:°C|%|°|[A-Za-zΩµ]+)/.exec(rest)?.[0];
    if (!symbol) throw new Error(`cannot type ${rest}`);
    const whole = units.get(symbol);
    const prefixed = [...prefixes].find(([p]) => p !== undefined && symbol.startsWith(p) && units.has(symbol.slice(p.length)));
    if (whole) keys.push(whole);
    else if (prefixed) keys.push(prefixed[1], units.get(symbol.slice(prefixed[0]?.length)) as Key);
    else throw new Error(`no keys for ${symbol}`);
    rest = rest.slice(symbol.length);
  }
  return keys;
}

/**
 * typed is the LaTeX the keys write, as MathLive's insert does: a key with a placeholder takes what is typed until the
 * right arrow moves out of it; a key such as [7] or [(] writes its character.
 */
function typed(keys: readonly (Key | string)[]): string {
  let out = "";
  let hole: string | undefined;
  for (const k of keys) {
    if (typeof k === "string") {
      expect(named.has(k)).toBe(true);
      if (k === "[right]") {
        out = out.replace("#?", hole ?? "");
        hole = undefined;
      } else if (hole !== undefined) hole += k.slice(1, -1);
      else out += k.slice(1, -1);
      continue;
    }
    const insert = k.insert ?? "";
    if (hole !== undefined) hole += insert;
    else out += insert;
    if (insert.includes("#?")) hole = "";
  }
  return out;
}

const same = (a: string, b: string) => {
  const [x, y] = [parseUnit(a), parseUnit(b)];
  return x.factor.eq(y.factor) && x.dim.every((d, i) => d === y.dim[i]);
};

describe("the unit layer of the math keyboard", () => {
  it.each(UNITS)("types %s as quantity reads it", (unit) => {
    const latex = typed(["[3]", "[.]", "[5]", ...keysFor(unit)]);
    expect(same(latex.slice(3), unit)).toBe(true);
    expect(quantityChecker.check(quantity({ value: "3.5", unit }), latex)).toEqual({ correct: true });
  });

  it("writes what the keys say", () => {
    expect(typed(["[9]", "[.]", "[8]", ...keysFor("m/s^2")])).toBe("9.8\\mathrm{m}/\\mathrm{s}^{2}");
    expect(typed(["[4]", ...keysFor("J/(kg·°C)")])).toBe("4\\mathrm{J}/(\\mathrm{kg}\\cdot\\mathrm{°C})");
    expect(typed(["[2]", ...keysFor("Pa·m^6/mol^2")])).toBe("2\\mathrm{Pa}\\cdot\\mathrm{m}^{6}/\\mathrm{mol}^{2}");
  });

  it("types a power of ten with its key", () => {
    const latex = typed(["[3]", press("\\times10^{#?}"), "[8]", "[right]", ...keysFor("m/s")]);
    expect(latex).toBe("3\\times10^{8}\\mathrm{m}/\\mathrm{s}");
    expect(quantityChecker.check(quantity({ value: "300000000", unit: "m/s" }), latex)).toEqual({ correct: true });
  });

  // What MathLive 0.111 writes in a browser as these keys are pressed: it joins a prefix and its unit in one
  // \mathrm{}, writes ° as \degree and Ω as \Omega, and drops the braces of a one-digit power.
  it.each([
    ["12\\mathrm{km}/\\mathrm{h}", "12", "km/h"],
    ["9.8\\mathrm{m}/\\mathrm{s}^2", "9.8", "m/s^2"],
    ["4\\mathrm{N}\\cdot\\mathrm{m}", "4", "N·m"],
    ["25\\mathrm{\\degree C}", "25", "°C"],
    ["5\\mathrm{µF}", "5", "µF"],
    ["2\\mathrm{k\\Omega}", "2", "kΩ"],
    ["4.18\\mathrm{kJ}/(\\mathrm{kg}\\cdot\\mathrm{\\degree C})", "4.18", "kJ/(kg·°C)"],
    ["30\\mathrm{\\degree}", "30", "°"],
    ["2\\mathrm{m}^{-1}", "2", "m^-1"],
    ["3\\times10^8\\mathrm{m}/\\mathrm{s}", "300000000", "m/s"],
    ["12\\%", "12", "%"],
    ["7\\mathrm{Pa}\\cdot\\mathrm{m}^6/\\mathrm{mol}^2", "7", "Pa·m^6/mol^2"],
    ["1\\mathrm{kW}\\cdot\\mathrm{h}", "1", "kW·h"],
    ["1\\mathrm{kWh}", "1", "kWh"],
    ["6.6\\times10^{-34}\\mathrm{J}\\cdot\\mathrm{s}", "0.00000000000000000000000000000000066", "J·s"],
    ["3\\mathrm{g}/\\mathrm{cm}^3", "3", "g/cm^3"],
    ["0.5\\mathrm{mL}", "0.5", "mL"],
    ["2\\mathrm{MeV}", "2", "MeV"],
    ["8.31\\mathrm{J}/(\\mathrm{mol}\\cdot\\mathrm{K})", "8.31", "J/(mol·K)"],
    ["1\\mathrm{atm}", "1", "atm"],
  ])("reads %s as MathLive writes it", (latex, value, unit) => {
    expect(quantityChecker.check(quantity({ value, unit }), latex)).toEqual({ correct: true });
  });
});

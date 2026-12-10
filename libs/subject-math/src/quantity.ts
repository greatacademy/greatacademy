import type { Checker, Json, Text, Verdict } from "@ga/content";
import { t } from "@ga/content";

import { Q } from "./rational.ts";

/** Dimension is the exponents of the seven SI base units: metre, kilogram, second, ampere, kelvin, mole, candela. */
export type Dimension = readonly [number, number, number, number, number, number, number];

/** Unit is a unit reduced to SI: the factor that turns a value in it into SI base units, and its dimension. */
export interface Unit {
  readonly factor: Q;
  readonly dim: Dimension;
}

const D = (m = 0, kg = 0, s = 0, A = 0, K = 0, mol = 0, cd = 0): Dimension => [m, kg, s, A, K, mol, cd];
const none = D();
const dec = (s: string): Q => {
  const m = /^(-?\d+(?:\.\d+)?)e(-?\d+)$/.exec(s);
  if (!m) return Q.parse(s);
  return Q.parse(m[1] ?? "0").mul(Q.of(10).pow(Number(m[2])));
};

/** symbols are the units a response may use, by symbol; `prefixable` units also take an SI prefix. */
const symbols: Readonly<Record<string, { readonly factor: Q; readonly dim: Dimension; readonly prefixable: boolean }>> = (() => {
  const u = (factor: Q | string | number, dim: Dimension, prefixable = true) => ({
    factor: factor instanceof Q ? factor : typeof factor === "number" ? Q.of(factor) : dec(factor),
    dim,
    prefixable,
  });
  const N = D(1, 1, -2);
  const J = D(2, 1, -2);
  const W = D(2, 1, -3);
  const C = D(0, 0, 1, 1);
  const V = D(2, 1, -3, -1);
  return {
    m: u(1, D(1)),
    g: u("0.001", D(0, 1)),
    s: u(1, D(0, 0, 1)),
    A: u(1, D(0, 0, 0, 1)),
    K: u(1, D(0, 0, 0, 0, 1)),
    mol: u(1, D(0, 0, 0, 0, 0, 1)),
    cd: u(1, D(0, 0, 0, 0, 0, 0, 1), false),
    N: u(1, N),
    J: u(1, J),
    W: u(1, W),
    Pa: u(1, D(-1, 1, -2)),
    Hz: u(1, D(0, 0, -1)),
    C: u(1, C),
    V: u(1, V),
    Ω: u(1, D(2, 1, -3, -2)),
    F: u(1, D(-2, -1, 4, 2)),
    T: u(1, D(0, 1, -2, -1)),
    Wb: u(1, D(2, 1, -2, -1)),
    H: u(1, D(2, 1, -2, -2)),
    eV: u("1.602176634e-19", J),
    L: u("0.001", D(3)),
    t: u(1000, D(0, 1), false),
    min: u(60, D(0, 0, 1), false),
    h: u(3600, D(0, 0, 1), false),
    kWh: u(3_600_000, J, false),
    "°C": u(1, D(0, 0, 0, 0, 1), false),
    atm: u(101_325, D(-1, 1, -2), false),
    bar: u(100_000, D(-1, 1, -2), true),
    cal: u("4.184", J, true),
    rad: u(1, none, false),
    "°": u("0.017453292519943295", none, false),
    sr: u(1, none, false),
    "%": u("0.01", none, false),
  };
})();

/** prefixes are the SI prefixes a prefixable unit takes; hecto is left out, so that h is always the hour. */
const prefixes: Readonly<Record<string, Q>> = {
  T: Q.of(10).pow(12),
  G: Q.of(10).pow(9),
  M: Q.of(10).pow(6),
  k: Q.of(1000),
  d: Q.of(1, 10),
  c: Q.of(1, 100),
  m: Q.of(1, 1000),
  µ: Q.of(10).pow(-6),
  u: Q.of(10).pow(-6),
  n: Q.of(10).pow(-9),
  p: Q.of(10).pow(-12),
  f: Q.of(10).pow(-15),
};

/** symbol reads one unit symbol, possibly prefixed, such as "km" or "µF", or undefined if it is not one. */
function symbol(name: string): Unit | undefined {
  const exact = symbols[name];
  if (exact) return exact;
  for (const [p, f] of Object.entries(prefixes)) {
    if (!name.startsWith(p)) continue;
    const base = symbols[name.slice(p.length)];
    if (base?.prefixable) return { factor: f.mul(base.factor), dim: base.dim };
  }
  return undefined;
}

const times = (a: Unit, b: Unit): Unit => ({
  factor: a.factor.mul(b.factor),
  dim: a.dim.map((x, i) => x + (b.dim[i] ?? 0)) as unknown as Dimension,
});
const power = (a: Unit, e: number): Unit => ({ factor: a.factor.pow(e), dim: a.dim.map((x) => x * e) as unknown as Dimension });
const one: Unit = { factor: Q.one, dim: none };

/** normalizeUnitText turns the LaTeX or plain text of a unit into plain symbols joined by ·, / and ^. */
export function normalizeUnitText(text: string): string {
  let s = text
    .replace(/\{\}/g, "")
    .replace(/\^\s*\{([^{}]*)\}/g, "^$1")
    .replace(/\^\s*\{?\\circ\}?/g, "°");
  for (let i = 0; i < 4; i++)
    s = s
      .replace(/\\(?:text|mathrm|operatorname|textrm|mathit|rm)\s*\{([^{}]*)\}/g, "$1")
      .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "($1)/($2)")
      .replace(/\^\s*\{([^{}]*)\}/g, "^$1");
  s = s
    .replace(/\{\}\^\{?\\circ\}?|\^\{?\\circ\}?|\\degree|\\textdegree/g, "°")
    .replace(/\\%/g, "%")
    .replace(/\\Omega|Ω/g, "Ω")
    .replace(/\\mu\s*|μ/g, "µ")
    .replace(/\\(?:cdot|times|bullet|centerdot)|[·⋅×*•]/g, "·")
    .replace(/\\left|\\right/g, "")
    .replace(/\\[,;:! ]|~|\\quad|\\qquad/g, " ")
    .replace(/[−–]/g, "-")
    .replace(/\^\{([^{}]*)\}/g, "^$1")
    .replace(/[{}]/g, "")
    .replace(/°\s*C/g, "°C")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

/** UnitParseError is thrown for a unit that cannot be read. */
export class UnitParseError extends Error {}

/** parseUnit reads a unit such as "m/s^2", "kg·m^{-3}", "J/(kg·°C)" or "\mathrm{N}\cdot\mathrm{m}" into SI. */
export function parseUnit(text: string): Unit {
  const s = normalizeUnitText(text);
  if (s === "") return one;
  let i = 0;
  const peek = () => s[i];
  const skip = () => {
    while (s[i] === " ") i++;
  };
  const atom = (): Unit => {
    skip();
    if (peek() === "(") {
      i++;
      const u = product();
      skip();
      if (peek() !== ")") throw new UnitParseError("missing )");
      i++;
      return u;
    }
    const m = /^(?:°C|%|[A-Za-zΩµ°]+)/.exec(s.slice(i));
    if (!m) throw new UnitParseError(`unexpected ${s.slice(i)}`);
    i += m[0].length;
    const u = symbol(m[0]);
    if (!u) throw new UnitParseError(`unknown unit ${m[0]}`);
    return u;
  };
  const factor = (): Unit => {
    const a = atom();
    skip();
    if (peek() !== "^") return a;
    i++;
    const m = /^\s*(?:\(\s*(-?\d+)\s*\)|(-?\d+))/.exec(s.slice(i));
    if (!m) throw new UnitParseError("bad exponent");
    i += m[0].length;
    return power(a, Number(m[1] ?? m[2]));
  };
  // A product, with everything after its first "/" in the denominator: "J/kg·°C" is J/(kg·°C), as it is usually meant.
  function product(): Unit {
    let u = factor();
    let below = false;
    for (;;) {
      skip();
      const c = peek();
      if (c === undefined || c === ")") return u;
      if (c === "/") {
        i++;
        below = true;
        continue;
      }
      if (c === "·") i++;
      const f = factor();
      u = times(u, below ? power(f, -1) : f);
    }
  }
  const u = product();
  skip();
  if (i < s.length) throw new UnitParseError(`unexpected ${s.slice(i)}`);
  return u;
}

/** sameDimension tells whether two units measure the same kind of quantity. */
export const sameDimension = (a: Unit, b: Unit): boolean => a.dim.every((x, i) => x === b.dim[i]);

/** ReadQuantity is a response read as a number and the text of its unit. */
export interface ReadQuantity {
  readonly value: Q;
  /** digits are the most significant figures the number may have been written with, least the fewest: they differ for an integer that ends in zeros, such as 1200. */
  readonly digits: number;
  readonly least: number;
  readonly unit: string;
}

const NUMBER =
  /^\s*([+-]?)\s*(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d*)?|\.\d+)(?:\s*(?:\\times|\\cdot|×|·|\*)\s*10\s*\^\s*\{?\s*([+-]?\d+)\s*\}?)?/;
const POWER_ONLY = /^\s*([+-]?)\s*10\s*\^\s*\{?\s*([+-]?\d+)\s*\}?/;
const FRACTION = /^\s*([+-]?)\s*\\[dt]?frac\s*\{\s*(\d+)\s*\}\s*\{\s*(\d+)\s*\}/;

/** significant counts the significant figures of a mantissa such as "0.0450" or "1200". */
function significant(mantissa: string): { digits: number; least: number } {
  const m = mantissa.replaceAll(",", "");
  const all = m.replace(".", "").replace(/^0+/, "");
  if (all === "") return { digits: 1, least: 1 };
  if (m.includes(".")) return { digits: all.length, least: all.length };
  return { digits: all.length, least: Math.max(1, all.replace(/0+$/, "").length) };
}

/** readQuantity reads a response such as "12.5 \text{m/s}^2" or "3\times10^{8}\,\mathrm{m/s}", or undefined if it starts with no number. */
export function readQuantity(response: string): ReadQuantity | undefined {
  const s = response.replace(/[−–]/g, "-").replace(/\\left|\\right/g, "");
  const f = FRACTION.exec(s);
  if (f) {
    const value = Q.of(BigInt(f[2] ?? "0"), BigInt(f[3] ?? "1"));
    return { value: f[1] === "-" ? value.neg() : value, digits: Number.POSITIVE_INFINITY, least: 0, unit: s.slice(f[0].length) };
  }
  const n = NUMBER.exec(s);
  if (n) {
    const mantissa = n[2] ?? "0";
    let value = Q.parse(mantissa.replaceAll(",", "").replace(/\.$/, ""));
    if (n[3] !== undefined) value = value.mul(Q.of(10).pow(Number(n[3])));
    if (n[1] === "-") value = value.neg();
    return { value, ...significant(mantissa), unit: s.slice(n[0].length) };
  }
  const p = POWER_ONLY.exec(s);
  if (p) {
    const value = Q.of(10).pow(Number(p[2]));
    return { value: p[1] === "-" ? value.neg() : value, digits: 1, least: 1, unit: s.slice(p[0].length) };
  }
  return undefined;
}

/** roundSignificant rounds v to n significant figures, exactly. */
export function roundSignificant(v: Q, n: number): Q {
  if (v.isZero()) return v;
  const a = v.abs();
  let e = 0;
  const ten = Q.of(10);
  while (a.cmp(ten.pow(e + 1)) >= 0) e++;
  while (a.cmp(ten.pow(e)) < 0) e--;
  const scale = ten.pow(n - 1 - e);
  const scaled = a.mul(scale);
  const floor = scaled.n / scaled.d;
  const rest = scaled.sub(Q.of(floor));
  const rounded = rest.cmp(Q.of(1, 2)) >= 0 ? floor + 1n : floor;
  const r = Q.of(rounded).div(scale);
  return v.sign() < 0 ? r.neg() : r;
}

const feedback = {
  unreadable: t(
    "Write a number followed by its unit, such as $12.5\\ \\mathrm{m/s^{2}}$.",
    "请写出一个数和它的单位，例如 $12.5\\ \\mathrm{m/s^{2}}$。",
  ),
  unknownUnit: t(
    "This unit could not be read: write it with its symbol, such as km, m/s or kg/m^3.",
    "无法识别这个单位：请用单位符号书写，例如 km、m/s 或 kg/m^3。",
  ),
  missingUnit: t("Give the unit as well as the number.", "除了数值，还要写出单位。"),
  noUnit: t("This quantity has no unit: write the number alone.", "这个量没有单位：只写数值。"),
  wrongUnit: t(
    "Your unit does not measure this quantity: check what the question asks for.",
    "你的单位不是这个量的单位：检查题目问的是什么量。",
  ),
  wrongSign: t("Your answer has the right size but the wrong sign: check the direction.", "你的答案大小对了，但符号错了：检查方向。"),
  powerOfTen: t(
    "Your answer differs from the correct value by a power of ten: check the prefixes and the conversion of units.",
    "你的答案与正确值相差 $10$ 的整数次幂：检查单位的词头和换算。",
  ),
} satisfies Record<string, Text>;

const inUnit = (unit: string): Text => t(`Give the answer in $${unitLatex(unit)}$.`, `请用 $${unitLatex(unit)}$ 作单位。`);
const figures = (n: number): Text => t(`Round the answer to ${n} significant figures.`, `请把答案保留 ${n} 位有效数字。`);

/** unitLatex writes a unit such as "m/s^2" or "J/(kg·°C)" as LaTeX for display. */
export function unitLatex(unit: string): string {
  if (unit === "°C") return "{}^{\\circ}\\mathrm{C}";
  if (unit === "°") return "^{\\circ}";
  if (unit === "%") return "\\%";
  const body = unit
    .replace(/\^(-?\d+)/g, "^{$1}")
    .replace(/·/g, "\\cdot ")
    .replace(/°C/g, "{}^{\\circ}C")
    .replace(/Ω/g, "\\Omega ")
    .replace(/µ/g, "\\mu ");
  return `\\mathrm{${body.trim()}}`;
}

/** formatDecimal writes v as a plain decimal with the given number of decimal places, or as it is when it ends sooner. */
export function formatDecimal(v: Q, places: number): string {
  const scale = 10n ** BigInt(places);
  const neg = v.sign() < 0;
  const a = v.abs();
  const scaled = (a.n * scale * 2n + a.d) / (a.d * 2n);
  let s = scaled.toString().padStart(places + 1, "0");
  if (places > 0) s = `${s.slice(0, -places)}.${s.slice(-places)}`.replace(/\.?0+$/, "");
  return `${neg && s !== "0" ? "-" : ""}${s}`;
}

/** quantityLatex writes a value and its unit as LaTeX, such as "12.5\ \mathrm{m/s^{2}}", the way a learner may type it. */
export function quantityLatex(value: string, unit: string): string {
  return unit === "" ? value : unit === "°" ? `${value}^{\\circ}` : unit === "%" ? `${value}\\%` : `${value}\\ ${unitLatex(unit)}`;
}

function obj(expected: Json): Record<string, Json> {
  if (typeof expected !== "object" || expected === null || Array.isArray(expected)) throw new TypeError("expected must be an object");
  return expected as Record<string, Json>;
}

/** QuantityExpected is the `expected` of the quantity checker. */
export interface QuantityExpected {
  /** value is the exact value in `unit`, as Q.parse reads it ("12.5", "-3/4"). */
  readonly value: string;
  /** unit is the unit the value is given in, such as "m/s^2", or "" for a pure number. */
  readonly unit: string;
  /** tolerance is the relative tolerance, as Q.parse reads it; "0.01" (1%) by default. */
  readonly tolerance?: string;
  /** sigFigs, when given, is the number of significant figures the answer must be written with. */
  readonly sigFigs?: number;
  /** strict requires the answer in `unit` itself, not another unit of the same quantity. */
  readonly strict?: boolean;
  /** shown marks a unit the input shows after the field, so that the learner types only the number. */
  readonly shown?: boolean;
}

/** quantity builds the `expected` of the quantity checker. */
export const quantity = (e: QuantityExpected): Json => ({ ...e }) as unknown as Json;

/** ReadResponse is a response reduced to SI, or the verdict that rejects it unread. */
type ReadResponse = { readonly si: Q; readonly unit: Unit; readonly read: ReadQuantity } | Verdict;

function readResponse(e: Record<string, Json>, response: string): ReadResponse {
  const unitText = typeof e.unit === "string" ? e.unit : "";
  const read = readQuantity(response);
  if (!read) return { correct: false, feedback: feedback.unreadable };
  let typed = read.unit.trim();
  if (e.shown === true && typed === "") typed = unitText;
  if (typed === "" && unitText !== "") {
    const expectedUnit = parseUnit(unitText);
    if (!expectedUnit.dim.every((x) => x === 0)) return { correct: false, feedback: feedback.missingUnit };
  }
  let unit: Unit;
  try {
    unit = parseUnit(typed);
  } catch (err) {
    if (err instanceof UnitParseError) return { correct: false, feedback: feedback.unknownUnit };
    throw err;
  }
  return { si: read.value.mul(unit.factor), unit, read };
}

/** within tells whether a is within the relative tolerance of b (exactly equal when b is zero). */
const within = (a: Q, b: Q, tol: Q): boolean => (b.isZero() ? a.isZero() : a.sub(b).abs().cmp(b.abs().mul(tol)) <= 0);

/**
 * quantityChecker accepts a number with its unit (QuantityExpected): any unit of the same dimension, converted, unless
 * `strict`; the value within `tolerance` of the expected one; and, with `sigFigs`, that many significant figures. Its
 * feedback names a missing unit, a unit of the wrong quantity, a wrong sign and a value off by a power of ten.
 */
export const quantityChecker: Checker = {
  id: "quantity",
  check(expected, response) {
    const e = obj(expected);
    const unitText = typeof e.unit === "string" ? e.unit : "";
    const target = parseUnit(unitText);
    const value = Q.parse(String(e.value));
    const tol = Q.parse(typeof e.tolerance === "string" ? e.tolerance : "0.01");
    const r = readResponse(e, response);
    if ("correct" in r) return r;
    if (!sameDimension(r.unit, target)) {
      const dimensionless = target.dim.every((x) => x === 0);
      return { correct: false, feedback: dimensionless ? feedback.noUnit : feedback.wrongUnit };
    }
    // With significant figures asked, the value to reach is the expected one rounded to them.
    const si = (typeof e.sigFigs === "number" ? roundSignificant(value, e.sigFigs) : value).mul(target.factor);
    if (!within(r.si, si, tol)) {
      if (!si.isZero() && within(r.si.neg(), si, tol)) return { correct: false, feedback: feedback.wrongSign };
      if (!si.isZero() && !r.si.isZero() && r.si.sign() === si.sign()) {
        const ratio = r.si.div(si).toNumber();
        const e10 = Math.round(Math.log10(Math.abs(ratio)));
        if (e10 !== 0 && within(r.si, si.mul(Q.of(10).pow(e10)), tol)) return { correct: false, feedback: feedback.powerOfTen };
      }
      return { correct: false };
    }
    if (e.strict === true && unitText !== "" && !r.unit.factor.eq(target.factor)) return { correct: false, feedback: inUnit(unitText) };
    if (typeof e.sigFigs === "number") {
      const n = e.sigFigs;
      const rounded = roundSignificant(value.mul(target.factor).div(r.unit.factor), n);
      if (n < r.read.least || n > r.read.digits || !r.read.value.eq(rounded)) return { correct: false, feedback: figures(n) };
    }
    return { correct: true };
  },
  same(expected, response, mistake) {
    const e = obj(expected);
    const a = readResponse(e, response);
    const b = readResponse(e, mistake);
    if ("correct" in a || "correct" in b) return false;
    return sameDimension(a.unit, b.unit) && within(a.si, b.si, Q.parse("0.000001"));
  },
};

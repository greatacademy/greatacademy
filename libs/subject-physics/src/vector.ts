import type { Checker, Json, Text, Verdict } from "@ga/content";
import { t } from "@ga/content";
import { parseUnit, Q, readQuantity, sameDimension, type Unit, UnitParseError, unitLatex } from "@ga/subject-math";

/** VectorExpected is the `expected` of the vector checker. */
export interface VectorExpected {
  /** x and y are the exact components in `unit`, as Q.parse reads them; with `compass`, x points east and y north. */
  readonly x: string;
  readonly y: string;
  /** unit is the unit of the vector, such as "N", or "" for a pure number. */
  readonly unit: string;
  /** tolerance is the relative tolerance of the magnitude and of each component, as Q.parse reads it; "0.01" by default. */
  readonly tolerance?: string;
  /** degrees is how far the direction may be from the right one; 1 by default. */
  readonly degrees?: number;
  /** form, when given, is the form the answer must be written in: its components, or its magnitude and direction. */
  readonly form?: "components" | "polar";
  /** compass lets the direction be a compass direction, such as N30°E, NE or 北偏东30°, the x axis pointing east. */
  readonly compass?: boolean;
}

/** vector builds the `expected` of the vector checker. */
export const vector = (e: VectorExpected): Json => ({ ...e }) as unknown as Json;

/** ReadVector is a response read as a vector in SI: its components, the unit typed, and the form it was written in. */
interface ReadVector {
  readonly x: number;
  readonly y: number;
  readonly unit: Unit;
  readonly form: "components" | "polar";
  /** angle is the direction as written, in degrees counterclockwise from the x axis, for a vector written by its direction. */
  readonly angle?: number;
}

const feedback = {
  unreadable: t(
    "Write the vector by its components, such as $\\langle 3, 4\\rangle\\ \\mathrm{N}$ or $(3\\mathbf{i} + 4\\mathbf{j})\\ \\mathrm{N}$, or by its magnitude and direction, such as $5\\ \\mathrm{N}\\ \\angle 53^{\\circ}$.",
    "请用分量写出矢量，例如 $\\langle 3, 4\\rangle\\ \\mathrm{N}$ 或 $(3\\mathbf{i} + 4\\mathbf{j})\\ \\mathrm{N}$，或写出大小和方向，例如 $5\\ \\mathrm{N}\\ \\angle 53^{\\circ}$。",
  ),
  unknownUnit: t(
    "This unit could not be read: write it with its symbol, such as N, m/s or km.",
    "无法识别这个单位：请用单位符号书写，例如 N、m/s 或 km。",
  ),
  missingUnit: t("Give the unit as well as the numbers.", "除了数值，还要写出单位。"),
  wrongUnit: t(
    "Your unit does not measure this quantity: check what the question asks for.",
    "你的单位不是这个量的单位：检查题目问的是什么量。",
  ),
  components: t("Give the vector by its components.", "请用分量表示这个矢量。"),
  polar: t("Give the vector by its magnitude and its direction.", "请写出这个矢量的大小和方向。"),
  swapped: t(
    "Your components are swapped: the first is the component along $x$, the second along $y$.",
    "你的两个分量写反了：第一个是沿 $x$ 方向的分量，第二个是沿 $y$ 方向的分量。",
  ),
  signs: t(
    "The sizes of your components are right, but not their signs: check which way the vector points along each axis.",
    "分量的大小对了，但符号不对：检查矢量沿每个坐标轴指向哪一边。",
  ),
  direction: t("The magnitude is right, but the direction is not.", "大小对了，但方向不对。"),
  otherAxis: t(
    "Your angle is measured from the other axis: give the angle from the positive $x$ axis, counterclockwise.",
    "你的角是从另一条坐标轴量起的：请给出从 $x$ 轴正方向逆时针量起的角。",
  ),
  magnitude: t("The direction is right, but the magnitude is not.", "方向对了，但大小不对。"),
} satisfies Record<string, Text>;

const rad = (a: number) => (a * Math.PI) / 180;
const deg = (a: number) => (a * 180) / Math.PI;
const between = (a: number, b: number) => {
  const d = (((a - b) % 360) + 360) % 360;
  return d > 180 ? 360 - d : d;
};

/** normalize writes the LaTeX of a response plainly: unit vectors as î and ĵ, degrees as °, angle brackets as ⟨⟩, no spacing. */
function normalize(response: string): string {
  let s = response.replace(/\\left|\\right/g, "").replace(/[−–]/g, "-");
  const unitVector = (letter: "i" | "j") =>
    new RegExp(
      `\\\\(?:mathbf|boldsymbol|bm|vec|hat|widehat|mathit|mathrm)\\s*\\{\\s*(?:\\\\(?:hat|mathbf|boldsymbol)\\s*\\{\\s*)?(?:\\\\${letter === "i" ? "imath" : "jmath"}|${letter})\\s*\\}?\\s*\\}|\\\\(?:hat|vec)\\s*(?:\\\\${letter === "i" ? "imath" : "jmath"}|${letter})(?![A-Za-z])`,
      "g",
    );
  s = s.replace(unitVector("i"), "î").replace(unitVector("j"), "ĵ");
  s = s
    .replace(/\^\s*\{\s*\\circ\s*\}|\^\s*\\circ|\\degree|\\textdegree|\^\s*\{\s*°\s*\}/g, "°")
    .replace(/\\langle/g, "⟨")
    .replace(/\\rangle/g, "⟩")
    .replace(/\\angle/g, "∠")
    .replace(
      /\\(?:text|mathrm|textrm|operatorname)\s*\{\s*(at|北偏东|北偏西|南偏东|南偏西|东偏北|东偏南|西偏北|西偏南|[NSEW]{1,2}|(?:north|south)(?:east|west)?|east|west|[东南西北]{1,2}|正[东南西北])\s*\}/gi,
      "$1",
    )
    .replace(/\\[,;:! ]|~|\\quad|\\qquad/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

/** Read is a number read with an optional unit: its value as written, and in SI when it has a unit. */
type Read = { readonly value: number; readonly unit?: Unit; readonly si?: number };

/** quantityOf reads a number with an optional unit, such as "3\mathrm{N}". */
function quantityOf(text: string): Read | "unreadable" | "unit" {
  const read = readQuantity(text);
  if (!read) return "unreadable";
  const typed = read.unit.trim();
  if (typed === "") return { value: read.value.toNumber() };
  try {
    const unit = parseUnit(typed);
    return { value: read.value.toNumber(), unit, si: read.value.mul(unit.factor).toNumber() };
  } catch (err) {
    if (err instanceof UnitParseError) return "unit";
    throw err;
  }
}

/** splitTop splits text at a separator outside brackets and braces. */
function splitTop(text: string, at: (c: string, i: number) => boolean): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i] as string;
    if ("({[⟨".includes(c)) depth++;
    else if (")}]⟩".includes(c)) depth--;
    else if (depth === 0 && at(c, i)) {
      parts.push(text.slice(start, i));
      start = i;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

/** Parsed is a vector read from a response, before its unit is checked: its components as numbers and the unit text. */
type Parsed =
  | { readonly form: "components"; readonly parts: readonly [string, string]; readonly unit: string }
  | { readonly form: "polar"; readonly magnitude: string; readonly angle: number };

/** bearing reads a compass direction at the end of a text, as an angle counterclockwise from east, with the text before it. */
function bearing(s: string): { angle: number; rest: string } | undefined {
  const toward: Record<string, number> = { E: 0, N: 90, W: 180, S: 270, 东: 0, 北: 90, 西: 180, 南: 270 };
  const words: Record<string, number> = {
    east: 0,
    north: 90,
    west: 180,
    south: 270,
    northeast: 45,
    northwest: 135,
    southwest: 225,
    southeast: 315,
    NE: 45,
    NW: 135,
    SW: 225,
    SE: 315,
    东北: 45,
    西北: 135,
    西南: 225,
    东南: 315,
    正东: 0,
    正北: 90,
    正西: 180,
    正南: 270,
  };
  // N30°E: 30° from north towards east; 北偏东30° the same.
  const m = /([NS])\s*(\d+(?:\.\d+)?)\s*°\s*([EW])\s*$/.exec(s) ?? /([东南西北])偏([东南西北])\s*(\d+(?:\.\d+)?)\s*°\s*$/.exec(s);
  if (m) {
    const latin = /^[NS]$/.test(m[1] as string);
    const [from, by, to] = latin ? [m[1], Number(m[2]), m[3]] : [m[1], Number(m[3]), m[2]];
    const a = toward[from as string] as number;
    const b = toward[to as string] as number;
    if (between(a, b) !== 90) return undefined;
    const turn = (((b - a + 540) % 360) - 180) / 90;
    return { angle: (((a + turn * by) % 360) + 360) % 360, rest: s.slice(0, m.index) };
  }
  const w = /(northeast|northwest|southeast|southwest|north|south|east|west|NE|NW|SE|SW|[NSEW]|东北|西北|西南|东南|正[东南西北])\s*$/i.exec(
    s,
  );
  if (!w) return undefined;
  const key =
    (w[1] as string).length <= 2 && /^[a-z]+$/i.test(w[1] as string) ? (w[1] as string).toUpperCase() : (w[1] as string).toLowerCase();
  const angle = words[key] ?? toward[key];
  return angle === undefined ? undefined : { angle, rest: s.slice(0, w.index) };
}

/** parse reads the forms of a vector from a normalized response, or undefined. */
function parse(s: string, compass: boolean): Parsed | undefined {
  // ⟨a, b⟩ unit or (a, b) unit.
  const bracket = /^([⟨(])(.*)([⟩)])(.*)$/.exec(s);
  if (bracket && !/[îĵ]/.test(s)) {
    const parts = splitTop(bracket[2] as string, (c) => c === ",").map((p) => p.replace(/^,/, "").trim());
    if (parts.length === 2 && parts.every((p) => p !== "") && (bracket[1] === "⟨") === (bracket[3] === "⟩"))
      return { form: "components", parts: parts as [string, string], unit: (bracket[4] as string).trim() };
  }
  // a î + b ĵ, the unit after each coefficient, or after them all, with or without parentheses around them.
  if (/[îĵ]/.test(s)) {
    let inner = s;
    let unit = "";
    const wrapped = /^\((.*)\)([^îĵ]*)$/.exec(s);
    if (wrapped) [inner, unit] = [wrapped[1] as string, (wrapped[2] as string).trim()];
    else {
      const last = Math.max(s.lastIndexOf("î"), s.lastIndexOf("ĵ"));
      [inner, unit] = [s.slice(0, last + 1), s.slice(last + 1).trim()];
    }
    const terms = splitTop(inner, (c, i) => (c === "+" || c === "-") && i > 0 && !/[\^{eE(]\s*$/.test(inner.slice(0, i)))
      .map((p) => p.trim())
      .filter((p) => p !== "");
    const found: Partial<Record<"x" | "y", string>> = {};
    for (const term of terms) {
      const m = /^([+-]?)(.*?)\s*([îĵ])\s*(.*)$/.exec(term);
      if (!m || found[m[3] === "î" ? "x" : "y"] !== undefined) return undefined;
      const coefficient = `${m[2] as string}${m[4] as string}`.replace(/^\s*\\cdot|\\cdot\s*$/g, "").trim();
      const value = coefficient === "" ? "1" : /^\\(?:mathrm|text)/.test(coefficient) ? `1${coefficient}` : coefficient;
      found[m[3] === "î" ? "x" : "y"] = `${m[1] === "-" ? "-" : ""}${value}`;
    }
    return { form: "components", parts: [found.x ?? "0", found.y ?? "0"], unit };
  }
  // A magnitude and a direction: "5 N ∠ 53°", "5 N, 53°", "5 N at 53°", or with a compass, "5 km N30°E".
  const angled = /^(.*?)(?:∠|,|\bat\b)\s*([+-]?\d+(?:\.\d+)?)\s*°$/.exec(s);
  if (angled && (angled[1] as string).trim() !== "")
    return { form: "polar", magnitude: (angled[1] as string).trim(), angle: Number(angled[2]) };
  if (compass) {
    const b = bearing(s);
    if (b && b.rest.trim().replace(/,$/, "") !== "")
      return { form: "polar", magnitude: b.rest.trim().replace(/,$/, "").trim(), angle: b.angle };
  }
  return undefined;
}

/** obj reads the expected data as an object. */
function obj(expected: Json): Record<string, Json> {
  if (typeof expected !== "object" || expected === null || Array.isArray(expected)) throw new TypeError("expected must be an object");
  return expected as Record<string, Json>;
}

/**
 * resolve gives numbers read with their units in SI: a unit written after them all applies to each, a number written
 * without a unit beside one written with it takes that unit, and a vector of a quantity with a unit needs one.
 */
function resolve(
  reads: readonly (Read | "unreadable" | "unit")[],
  shared: string,
  target: Unit,
): { values: number[]; unit: Unit } | Verdict {
  let common: Unit | undefined;
  if (shared !== "") {
    try {
      common = parseUnit(shared);
    } catch (err) {
      if (err instanceof UnitParseError) return { correct: false, feedback: feedback.unknownUnit };
      throw err;
    }
  }
  const read: Read[] = [];
  for (const r of reads) {
    if (r === "unreadable") return { correct: false, feedback: feedback.unreadable };
    if (r === "unit") return { correct: false, feedback: feedback.unknownUnit };
    read.push(r);
  }
  const typed = read.flatMap((r) => (r.unit ? [r.unit] : []));
  if (common && typed.length > 0) return { correct: false, feedback: feedback.unreadable };
  if (typed.some((u) => !sameDimension(u, typed[0] as Unit))) return { correct: false, feedback: feedback.wrongUnit };
  const unit = common ?? typed[0];
  if (!unit) {
    if (!target.dim.every((x) => x === 0)) return { correct: false, feedback: feedback.missingUnit };
    return { values: read.map((r) => r.value), unit: parseUnit("") };
  }
  if (!sameDimension(unit, target)) return { correct: false, feedback: feedback.wrongUnit };
  return { values: read.map((r) => r.si ?? r.value * unit.factor.toNumber()), unit };
}

/** readVector reads a response as a vector in SI, or the verdict that rejects it unread. */
function readVector(e: Record<string, Json>, response: string): ReadVector | Verdict {
  const target = parseUnit(typeof e.unit === "string" ? e.unit : "");
  const parsed = parse(normalize(response), e.compass === true);
  if (!parsed) return { correct: false, feedback: feedback.unreadable };
  if (parsed.form === "components") {
    const r = resolve(parsed.parts.map(quantityOf), parsed.unit, target);
    if ("correct" in r) return r;
    return { x: r.values[0] as number, y: r.values[1] as number, unit: r.unit, form: "components" };
  }
  const r = resolve([quantityOf(parsed.magnitude)], "", target);
  if ("correct" in r) return r;
  const magnitude = r.values[0] as number;
  return {
    x: magnitude * Math.cos(rad(parsed.angle)),
    y: magnitude * Math.sin(rad(parsed.angle)),
    unit: r.unit,
    form: "polar",
    angle: parsed.angle,
  };
}

/**
 * vectorChecker accepts a vector (VectorExpected) written by its components, as ⟨a, b⟩, (a, b) or a i + b j, or by its
 * magnitude and direction, as "5 N ∠ 53°", "5 N, 53°" or "5 N at 53°", the angle counterclockwise from the positive x
 * axis, or with `compass` as a compass direction such as N30°E, NE or 北偏东30°: with a unit of the same quantity, each
 * component and the magnitude within `tolerance`, and the direction within `degrees`. Its feedback names a missing or
 * wrong unit, swapped components, wrong signs, an angle measured from the other axis, and a right magnitude or direction
 * with the other wrong.
 */
export const vectorChecker: Checker = {
  id: "vector",
  check(expected, response) {
    const e = obj(expected);
    const target = parseUnit(typeof e.unit === "string" ? e.unit : "");
    const [ex, ey] = [Q.parse(String(e.x)).mul(target.factor).toNumber(), Q.parse(String(e.y)).mul(target.factor).toNumber()];
    const tol = Q.parse(typeof e.tolerance === "string" ? e.tolerance : "0.01").toNumber();
    const degrees = typeof e.degrees === "number" ? e.degrees : 1;
    const r = readVector(e, response);
    if ("correct" in r) return r;
    if (e.form === "components" && r.form !== "components") return { correct: false, feedback: feedback.components };
    if (e.form === "polar" && r.form !== "polar") return { correct: false, feedback: feedback.polar };
    const size = Math.hypot(ex, ey);
    const near = (a: number, b: number, scale: number) => Math.abs(a - b) <= tol * scale + 1e-12;
    const sizeRight = near(Math.hypot(r.x, r.y), size, size);
    const angleOf = (x: number, y: number) => deg(Math.atan2(y, x));
    const directionRight = size === 0 || between(angleOf(r.x, r.y), angleOf(ex, ey)) <= degrees;
    if (r.form === "components") {
      // Each component within the tolerance of itself, or of a tenth of the magnitude when it is small.
      const each = (a: number, b: number) => near(a, b, Math.max(Math.abs(b), size / 10));
      if (each(r.x, ex) && each(r.y, ey)) return { correct: true };
      if (Math.abs(ex) !== Math.abs(ey) && each(r.x, ey) && each(r.y, ex)) return { correct: false, feedback: feedback.swapped };
      if (each(Math.abs(r.x), Math.abs(ex)) && each(Math.abs(r.y), Math.abs(ey))) return { correct: false, feedback: feedback.signs };
      return { correct: false };
    }
    if (sizeRight && directionRight) return { correct: true };
    if (sizeRight && r.angle !== undefined) {
      // The same angle measured from the y axis towards the x axis.
      const fromOther = 90 - r.angle;
      const other = between(angleOf(ex, ey), fromOther) <= degrees || between(angleOf(ex, ey), 180 - fromOther) <= degrees;
      if (other && e.compass !== true) return { correct: false, feedback: feedback.otherAxis };
      return { correct: false, feedback: feedback.direction };
    }
    if (directionRight) return { correct: false, feedback: feedback.magnitude };
    return { correct: false };
  },
  same(expected, response, mistake) {
    const e = obj(expected);
    const a = readVector(e, response);
    const b = readVector(e, mistake);
    if ("correct" in a || "correct" in b) return false;
    const size = Math.max(Math.hypot(a.x, a.y), Math.hypot(b.x, b.y));
    return a.form === b.form && Math.abs(a.x - b.x) <= size * 1e-6 && Math.abs(a.y - b.y) <= size * 1e-6;
  },
};

/** vectorLatex writes a vector's components with its unit as LaTeX, such as "\langle 3, 4\rangle\ \mathrm{N}". */
export const vectorLatex = (x: string, y: string, unit: string): string =>
  `\\langle ${x}, ${y}\\rangle${unit === "" ? "" : `\\ ${unitLatex(unit)}`}`;

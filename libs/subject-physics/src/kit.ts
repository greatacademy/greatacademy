import type { Problem, Rng, Text } from "@ga/content";
import { t } from "@ga/content";
import { Q, quantity, quantityChecker, quantityLatex, roundSignificant, unitLatex } from "@ga/subject-math";

/** Num is a number as a generator writes it: an exact Q, an integer, or a decimal string such as "2.5". */
export type Num = Q | number | string;

/** toQ reads a Num as an exact Q, a number or string in scientific notation such as 1.6e-19 included. */
export const toQ = (v: Num): Q => (v instanceof Q ? v : parseDecimal(String(v)));

/** parseDecimal reads a decimal or fraction, with an optional exponent such as "1.6e-19". */
function parseDecimal(s: string): Q {
  const m = /^([^eE]+)[eE]([+-]?\d+)$/.exec(s);
  return m ? Q.parse(m[1] as string).mul(Q.of(10).pow(Number(m[2]))) : Q.parse(s);
}

/**
 * show writes a value as LaTeX for a prompt or a solution: a decimal, exact when it ends within six places and has at most
 * `digits` significant figures, otherwise rounded to `digits` (four by default); a value of a million or more, or below
 * a thousandth, in scientific notation, such as "4.8\times 10^{-6}".
 */
export function show(v: Num, digits = 4): string {
  const q = toQ(v);
  if (q.isZero()) return "0";
  const e = exponentOf(q);
  if (e >= 6 || e <= -4) {
    const rounded = roundSignificant(q, digits);
    const e2 = exponentOf(rounded);
    const mantissa = decimalOf(rounded.div(Q.of(10).pow(e2)), 12) ?? "";
    return `${mantissa}\\times 10^{${e2}}`;
  }
  const exact = decimalOf(q, 6);
  const sig = exact?.replace("-", "").replace(".", "").replace(/^0+/, "").length ?? Number.POSITIVE_INFINITY;
  return exact !== undefined && sig <= Math.max(digits, integerDigits(q)) ? exact : (decimalOf(roundSignificant(q, digits), 12) ?? "");
}

/** exponentOf is the power of ten of the leading digit of a nonzero q. */
function exponentOf(q: Q): number {
  const a = q.abs();
  const ten = Q.of(10);
  let e = 0;
  while (a.cmp(ten.pow(e + 1)) >= 0) e++;
  while (a.cmp(ten.pow(e)) < 0) e--;
  return e;
}

const integerDigits = (q: Q): number => String(q.abs().n / q.abs().d).replace(/^0$/, "").length;

/** decimalOf writes q as a decimal when it ends within `places` places, or undefined. */
function decimalOf(q: Q, places: number): string | undefined {
  const scale = 10n ** BigInt(places);
  const a = q.abs();
  if ((a.n * scale) % a.d !== 0n) return undefined;
  let s = ((a.n * scale) / a.d).toString().padStart(places + 1, "0");
  s = `${s.slice(0, -places)}.${s.slice(-places)}`.replace(/\.?0+$/, "");
  return q.sign() < 0 ? `-${s}` : s;
}

/** approx is "=" when show writes v exactly and "\\approx" when it rounds it, for the last step of a calculation. */
export const approx = (v: Num, digits = 4): string => {
  const q = toQ(v);
  return q.isZero() || roundSignificant(q, digits).eq(q) ? "=" : "\\approx";
};

/** decimal reads a floating-point result, such as a square root or a sine, as an exact Q to eight decimal places. */
export const decimal = (x: number): Q => Q.parse(x.toFixed(8));

/** paren writes a value for a formula, in parentheses when it is negative, so that "5 - (-3)" reads right. */
export const paren = (v: Num, digits = 4): string => (toQ(v).sign() < 0 ? `(${show(v, digits)})` : show(v, digits));

/** qty writes a value with its unit as LaTeX for a prompt or a solution, such as "12.5\ \mathrm{m/s}". */
export const qty = (v: Num, unit: string, digits = 4): string => quantityLatex(show(v, digits), unit);

/** u writes a unit alone as LaTeX. */
export const u = (unit: string): string => unitLatex(unit);

/** QuantityMistake is a wrong value a typical mistake leads to, in the problem's unit unless it gives its own, with why. */
export interface QuantityMistake {
  readonly value: Num;
  readonly unit?: string;
  /** figures writes the mistake with this many significant figures instead of the problem's, for a mistake in rounding. */
  readonly figures?: number;
  readonly why: Text;
}

/** QuantityProblem describes a problem whose answer is a number with a unit, checked by `quantity`. */
export interface QuantityProblem {
  readonly prompt: Text;
  readonly answer: Num;
  /** unit is the unit the answer is given in, such as "m/s"; "" for a pure number. */
  readonly unit: string;
  /** shown puts the unit after the field, so that the learner types only the number; the topic then is not about units. */
  readonly shown?: boolean;
  /** strict requires the answer in `unit` itself, for a problem that asks for a conversion into it. */
  readonly strict?: boolean;
  /** tolerance is the relative tolerance, "0.01" by default. */
  readonly tolerance?: string;
  readonly sigFigs?: number;
  readonly mistakes?: readonly QuantityMistake[];
  readonly solution: Text;
}

/**
 * quantityProblem builds a problem checked by `quantity`. Its canonical response is the answer written with its unit
 * (only the number when the unit is shown); mistakes the checker would accept, being too near the answer, are dropped.
 */
export function quantityProblem(p: QuantityProblem): Problem {
  const value = toQ(p.answer);
  const expected = quantity({
    value: value.toString(),
    unit: p.unit,
    ...(p.tolerance && { tolerance: p.tolerance }),
    ...(p.sigFigs !== undefined && { sigFigs: p.sigFigs }),
    ...(p.strict && { strict: true }),
    ...(p.shown && { shown: true }),
  });
  const digits = p.sigFigs ?? 4;
  const write = (v: Q, unit: string, figures = p.sigFigs) => {
    const n = figures !== undefined ? fixed(roundSignificant(v, figures), figures) : show(v, digits);
    return p.shown && unit === p.unit ? n : quantityLatex(n, unit);
  };
  const canonical = write(value, p.unit);
  const seen = new Set<string>();
  const mistakes = (p.mistakes ?? []).flatMap((m) => {
    const response = write(toQ(m.value), m.unit ?? p.unit, m.figures ?? p.sigFigs);
    if (seen.has(response) || quantityChecker.check(expected, response).correct) return [];
    seen.add(response);
    return [{ response, feedback: m.why }];
  });
  return {
    prompt: p.prompt,
    answer: {
      checker: "quantity",
      expected,
      input: {
        kind: "math",
        ...(p.shown && p.unit !== "" && { suffix: unitLatex(p.unit) }),
        ...(!p.shown && p.unit !== "" && { keyboard: "units" }),
      },
    },
    solution: p.solution,
    canonical,
    wrong: mistakes.map((m) => m.response),
    ...(mistakes.length > 0 && { mistakes }),
  };
}

/** fixed writes v with exactly n significant figures, keeping trailing zeros: 9.80 for three. */
export function fixed(v: Q, n: number): string {
  if (v.isZero()) return n > 1 ? `0.${"0".repeat(n - 1)}` : "0";
  let e = 0;
  const a = v.abs();
  const ten = Q.of(10);
  while (a.cmp(ten.pow(e + 1)) >= 0) e++;
  while (a.cmp(ten.pow(e)) < 0) e--;
  const places = Math.max(0, n - 1 - e);
  const scale = 10n ** BigInt(places);
  const scaled = (a.n * scale * 2n + a.d) / (a.d * 2n);
  let s = scaled.toString();
  if (places > 0) s = `${s.slice(0, -places) || "0"}.${s.slice(-places).padStart(places, "0")}`;
  return v.sign() < 0 ? `-${s}` : s;
}

/** ChoiceOption is an option of a choice, with what choosing it shows the learner missed when it is wrong. */
export interface ChoiceOption {
  readonly text: Text;
  readonly why?: Text;
}

/** ChoiceProblem describes a choice among options of which one is right, shown in a random order. */
export interface ChoiceProblem {
  readonly prompt: Text;
  readonly correct: Text;
  readonly wrong: readonly ChoiceOption[];
  readonly solution: Text;
  /** order, when given, is every option in the order to show them, for options with an order of their own such as "greater, equal, less"; otherwise they are shuffled. */
  readonly order?: readonly Text[];
}

/** choiceProblem builds a problem checked by `choice`; a wrong option that repeats another is dropped. */
export function choiceProblem(rng: Rng, p: ChoiceProblem): Problem {
  const seen = new Set([p.correct.en]);
  const wrong = p.wrong.filter((w) => {
    if (seen.has(w.text.en)) return false;
    seen.add(w.text.en);
    return true;
  });
  const all: ChoiceOption[] = [{ text: p.correct }, ...wrong];
  const options = p.order ? p.order.flatMap((text) => all.filter((o) => o.text === text)) : rng.shuffle(all);
  const correct = options.findIndex((o) => o.text === p.correct);
  const mistakes = options.flatMap((o, i) => (o.why && i !== correct ? [{ response: String(i), feedback: o.why }] : []));
  return {
    prompt: p.prompt,
    answer: { checker: "choice", expected: correct, input: { kind: "choice", options: options.map((o) => o.text) } },
    solution: p.solution,
    canonical: String(correct),
    wrong: options.map((_, i) => String(i)).filter((i) => i !== String(correct)),
    ...(mistakes.length > 0 && { mistakes }),
  };
}

/** both writes a text whose two locales share one formula, such as a displayed equation. */
export const both = (s: string): Text => t(s, s);

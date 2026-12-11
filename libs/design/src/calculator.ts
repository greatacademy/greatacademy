/**
 * The scientific calculator a course may offer beside its problems (SubjectDef.calculator): a small parser and evaluator
 * of what is typed into it, and the keys of its pad, shared by the web and the apps. It never calls eval.
 *
 * What it reads:
 * - numbers such as 12, .5 and 6.02ᴇ23, the exponent of ten written with ᴇ (the EE key), E, or e when a digit or a
 *   signed digit follows it, as in 1.6e-19;
 * - + − × ÷ (or - * · /), ^ for a power, postfix ², ³ and ⁻¹, and parentheses, those left open at the end closed;
 * - π (pi), e, and Ans, the last result;
 * - sin cos tan, their inverses sin⁻¹ (asin, arcsin) and so on, log (base ten), ln, √ (sqrt), ∛ (cbrt) and abs;
 * - a product without its sign, such as 2π, 3(4 + 1) or 2sin(30).
 *
 * Powers come first, right to left (2^3^2 is 2^9), then the sign before them (−2² is −4), then products and quotients,
 * then sums, left to right. A function followed by a parenthesis takes what is in it, so sin(30)² squares the sine;
 * without one it takes what follows up to the next product, so √2π is √2 times π, and sin 30² is the sine of 900.
 */

/** AngleUnit is how the calculator reads and gives angles: degrees or radians. */
export type AngleUnit = "deg" | "rad";

/**
 * CalculatorError says why an expression has no value: it cannot be read (syntax), divides by zero, leaves a
 * function's domain, such as √−1, log 0, sin⁻¹ 2 or tan 90°, or is too large for a number (overflow).
 */
export type CalculatorError = "syntax" | "divide-by-zero" | "domain" | "overflow";

/** Evaluation is the value of an expression, or why it has none; a syntax error says where, as an index into it. */
export type Evaluation =
  | { readonly ok: true; readonly value: number }
  | { readonly ok: false; readonly error: CalculatorError; readonly at?: number };

/** CalculatorOptions are the angle unit and the last result, which Ans stands for (0 before any). */
export interface CalculatorOptions {
  readonly angle: AngleUnit;
  readonly ans?: number;
}

class Failure extends Error {
  readonly code: CalculatorError;
  readonly at: number | undefined;
  constructor(code: CalculatorError, at?: number) {
    super(code);
    this.code = code;
    this.at = at;
  }
}

type Fn = "sin" | "cos" | "tan" | "asin" | "acos" | "atan" | "log" | "ln" | "sqrt" | "cbrt" | "abs";

type Token =
  | { readonly kind: "number"; readonly value: number; readonly at: number }
  | { readonly kind: "constant"; readonly name: "pi" | "e" | "ans"; readonly at: number }
  | { readonly kind: "fn"; readonly name: Fn; readonly at: number }
  | { readonly kind: "op"; readonly op: "+" | "-" | "*" | "/" | "^" | "(" | ")" | "²" | "³" | "⁻¹"; readonly at: number };

// Words, longest first so that asin is not read as a then sin; ⁻¹ after a trigonometric word makes it the inverse.
const WORDS: readonly (readonly [string, Token["kind"], string])[] = [
  ["arcsin", "fn", "asin"],
  ["arccos", "fn", "acos"],
  ["arctan", "fn", "atan"],
  ["asin", "fn", "asin"],
  ["acos", "fn", "acos"],
  ["atan", "fn", "atan"],
  ["sqrt", "fn", "sqrt"],
  ["cbrt", "fn", "cbrt"],
  ["sin", "fn", "sin"],
  ["cos", "fn", "cos"],
  ["tan", "fn", "tan"],
  ["log", "fn", "log"],
  ["abs", "fn", "abs"],
  ["ans", "constant", "ans"],
  ["ln", "fn", "ln"],
  ["pi", "constant", "pi"],
  ["e", "constant", "e"],
];

const SYMBOLS: Readonly<Record<string, Token>> = {
  "+": { kind: "op", op: "+", at: 0 },
  "-": { kind: "op", op: "-", at: 0 },
  "−": { kind: "op", op: "-", at: 0 },
  "–": { kind: "op", op: "-", at: 0 },
  "*": { kind: "op", op: "*", at: 0 },
  "×": { kind: "op", op: "*", at: 0 },
  "·": { kind: "op", op: "*", at: 0 },
  "/": { kind: "op", op: "/", at: 0 },
  "÷": { kind: "op", op: "/", at: 0 },
  "^": { kind: "op", op: "^", at: 0 },
  "(": { kind: "op", op: "(", at: 0 },
  ")": { kind: "op", op: ")", at: 0 },
  "²": { kind: "op", op: "²", at: 0 },
  "³": { kind: "op", op: "³", at: 0 },
  π: { kind: "constant", name: "pi", at: 0 },
  "√": { kind: "fn", name: "sqrt", at: 0 },
  "∛": { kind: "fn", name: "cbrt", at: 0 },
};

const INVERSE = "⁻¹";
const MINUS = /[-−–]/;

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < source.length) {
    const c = source[i]!;
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    const at = i;
    if (/[0-9.]/.test(c)) {
      const digits = /^(\d+\.?\d*|\.\d+)/.exec(source.slice(i));
      if (!digits) throw new Failure("syntax", at);
      i += digits[0].length;
      let text = digits[0];
      // An exponent of ten: ᴇ or E always, e only when a digit follows it, so that 2e stays 2 times e.
      const exp = /^([ᴇE]|e(?=[-−–+]?\d))([-−–+]?)(\d*)/.exec(source.slice(i));
      if (exp) {
        if (!exp[3]) throw new Failure("syntax", i);
        text += `e${MINUS.test(exp[2]!) ? "-" : ""}${exp[3]}`;
        i += exp[0].length;
      }
      tokens.push({ kind: "number", value: Number(text), at });
      continue;
    }
    if (source.startsWith(INVERSE, i)) {
      tokens.push({ kind: "op", op: "⁻¹", at });
      i += INVERSE.length;
      continue;
    }
    const symbol = SYMBOLS[c];
    if (symbol) {
      tokens.push({ ...symbol, at });
      i++;
      continue;
    }
    const lower = source.slice(i).toLowerCase();
    const word = WORDS.find(([w]) => lower.startsWith(w));
    if (!word) throw new Failure("syntax", at);
    i += word[0].length;
    if (word[1] === "fn") {
      let name = word[2] as Fn;
      if ((name === "sin" || name === "cos" || name === "tan") && source.startsWith(INVERSE, i)) {
        name = `a${name}`;
        i += INVERSE.length;
      }
      tokens.push({ kind: "fn", name, at });
    } else tokens.push({ kind: "constant", name: word[2] as "pi" | "e" | "ans", at });
  }
  return tokens;
}

// near is whether x lies within a rounding error of a whole number.
const near = (x: number) => Math.abs(x - Math.round(x)) < 1e-12;

function checked(value: number): number {
  if (Number.isNaN(value)) throw new Failure("domain");
  if (!Number.isFinite(value)) throw new Failure("overflow");
  return value;
}

// sinDegrees gives the sine of an angle in degrees, exactly at multiples of 30°.
function sinDegrees(x: number): number {
  const r = ((x % 360) + 360) % 360;
  if (r % 30 === 0)
    return [0, 0.5, Math.sqrt(3) / 2, 1, Math.sqrt(3) / 2, 0.5, 0, -0.5, -Math.sqrt(3) / 2, -1, -Math.sqrt(3) / 2, -0.5][r / 30]!;
  return Math.sin((r * Math.PI) / 180);
}

function trig(name: "sin" | "cos" | "tan", x: number, angle: AngleUnit): number {
  if (angle === "deg") {
    if (name === "sin") return sinDegrees(x);
    if (name === "cos") return sinDegrees(x + 90);
    const r = ((x % 180) + 180) % 180;
    if (r === 90) throw new Failure("domain");
    if (r === 0) return 0;
    if (r === 45) return 1;
    if (r === 135) return -1;
    return Math.tan((x * Math.PI) / 180);
  }
  const k = x / Math.PI;
  // Whole and half turns of π give exact zeros, and tan of a half turn has no value.
  if (name === "sin") return Math.round(k) !== 0 && near(k) ? 0 : Math.sin(x);
  if (name === "cos") return near(k - 0.5) ? 0 : Math.cos(x);
  if (near(k - 0.5)) throw new Failure("domain");
  return Math.round(k) !== 0 && near(k) ? 0 : Math.tan(x);
}

function apply(name: Fn, x: number, angle: AngleUnit): number {
  switch (name) {
    case "sin":
    case "cos":
    case "tan":
      return trig(name, x, angle);
    case "asin":
    case "acos":
    case "atan": {
      if (name !== "atan" && Math.abs(x) > 1) throw new Failure("domain");
      const r = name === "asin" ? Math.asin(x) : name === "acos" ? Math.acos(x) : Math.atan(x);
      if (angle === "rad") return r;
      const d = (r * 180) / Math.PI;
      // An angle in degrees a rounding error from a whole number is that number: sin⁻¹ 0.5 is 30°.
      return Math.abs(d - Math.round(d)) < 1e-9 ? Math.round(d) : d;
    }
    case "log":
    case "ln":
      if (x <= 0) throw new Failure("domain");
      return name === "log" ? Math.log10(x) : Math.log(x);
    case "sqrt":
      if (x < 0) throw new Failure("domain");
      return Math.sqrt(x);
    case "cbrt":
      return Math.cbrt(x);
    case "abs":
      return Math.abs(x);
  }
}

function power(base: number, exponent: number): number {
  if (base === 0 && exponent < 0) throw new Failure("divide-by-zero");
  if (base < 0 && !Number.isInteger(exponent)) throw new Failure("domain");
  return checked(base ** exponent);
}

class Parser {
  private i = 0;
  private readonly tokens: readonly Token[];
  private readonly options: CalculatorOptions;
  private readonly length: number;
  constructor(tokens: readonly Token[], options: CalculatorOptions, length: number) {
    this.tokens = tokens;
    this.options = options;
    this.length = length;
  }

  run(): number {
    if (this.tokens.length === 0) throw new Failure("syntax", 0);
    const value = this.sum();
    const extra = this.tokens[this.i];
    if (extra) throw new Failure("syntax", extra.at);
    return value;
  }

  private peek(): Token | undefined {
    return this.tokens[this.i];
  }

  private isOp(op: string): boolean {
    const t = this.peek();
    return t?.kind === "op" && t.op === op;
  }

  // startsOperand is whether the next token can begin a factor, so that two factors side by side multiply.
  private startsOperand(): boolean {
    const t = this.peek();
    if (!t || (t.kind === "op" && t.op !== "(")) return false;
    // Two numbers side by side are a mistyped number, not a product.
    if (t.kind === "number" && this.tokens[this.i - 1]?.kind === "number") throw new Failure("syntax", t.at);
    return true;
  }

  private sum(): number {
    let value = this.product();
    while (this.isOp("+") || this.isOp("-")) {
      const op = this.tokens[this.i++] as Token & { kind: "op" };
      const right = this.product();
      value = checked(op.op === "+" ? value + right : value - right);
    }
    return value;
  }

  private product(): number {
    let value = this.signed();
    for (;;) {
      if (this.isOp("*") || this.isOp("/")) {
        const op = this.tokens[this.i++] as Token & { kind: "op" };
        const right = this.signed();
        if (op.op === "/" && right === 0) throw new Failure("divide-by-zero");
        value = checked(op.op === "*" ? value * right : value / right);
      } else if (this.startsOperand()) value = checked(value * this.signed());
      else return value;
    }
  }

  private signed(): number {
    if (this.isOp("-")) {
      this.i++;
      return -this.signed();
    }
    if (this.isOp("+")) {
      this.i++;
      return this.signed();
    }
    return this.power();
  }

  private power(): number {
    const base = this.postfix();
    if (!this.isOp("^")) return base;
    this.i++;
    return power(base, this.signed());
  }

  private postfix(): number {
    let value = this.primary();
    for (;;) {
      if (this.isOp("²")) value = power(value, 2);
      else if (this.isOp("³")) value = power(value, 3);
      else if (this.isOp("⁻¹")) {
        if (value === 0) throw new Failure("divide-by-zero");
        value = checked(1 / value);
      } else return value;
      this.i++;
    }
  }

  private group(): number {
    this.i++;
    const value = this.sum();
    if (this.isOp(")")) this.i++;
    else if (this.peek()) throw new Failure("syntax", this.peek()!.at);
    return value;
  }

  private primary(): number {
    const t = this.peek();
    if (!t) throw new Failure("syntax", this.length);
    switch (t.kind) {
      case "number":
        this.i++;
        return checked(t.value);
      case "constant":
        this.i++;
        return t.name === "pi" ? Math.PI : t.name === "e" ? Math.E : (this.options.ans ?? 0);
      case "fn": {
        this.i++;
        const argument = this.isOp("(") ? this.group() : this.signed();
        return checked(apply(t.name, argument, this.options.angle));
      }
      case "op":
        if (t.op === "(") return this.group();
        throw new Failure("syntax", t.at);
    }
  }
}

/** evaluate gives the value of what was typed into the calculator, or why it has none. */
export function evaluate(expression: string, options: CalculatorOptions): Evaluation {
  try {
    const value = new Parser(tokenize(expression), options, expression.length).run();
    return { ok: true, value: Object.is(value, -0) ? 0 : value };
  } catch (e) {
    if (e instanceof Failure) return { ok: false, error: e.code, ...(e.at !== undefined && { at: e.at }) };
    throw e;
  }
}

/** FormattedNumber is a result as the calculator shows it: a mantissa, times ten to the exponent when there is one. */
export interface FormattedNumber {
  readonly mantissa: string;
  readonly exponent?: number;
}

/**
 * formatNumber shows a result to ten significant figures, with a true minus sign: plainly from 10⁻⁴ to 10¹⁰, and
 * beyond them as a mantissa times a power of ten.
 */
export function formatNumber(value: number, digits = 10): FormattedNumber {
  const minus = (s: string) => s.replace("-", "−");
  if (value === 0) return { mantissa: "0" };
  const rounded = Number(value.toPrecision(digits));
  if (Math.abs(rounded) >= 1e-4 && Math.abs(rounded) < 1e10) return { mantissa: minus(String(rounded)) };
  const [m, e] = value.toExponential(digits - 1).split("e");
  const mantissa = m!.includes(".") ? m!.replace(/\.?0+$/, "") : m!;
  return { mantissa: minus(mantissa), exponent: Number(e) };
}

/** numberEntry writes a result back as calculator input, its power of ten after ᴇ, so that it reads as one number. */
export function numberEntry(value: number): string {
  const { mantissa, exponent } = formatNumber(value);
  return exponent === undefined ? mantissa : `${mantissa}ᴇ${String(exponent).replace("-", "−")}`;
}

/**
 * CalculatorKey is a key of the calculator's pad: what it shows, what it types (`insert`), or what it does (`action`):
 * clear all, delete the character before the caret, evaluate, or switch the angle unit. `wide` keys span two columns;
 * `kind` sets their color.
 */
export interface CalculatorKey {
  readonly label: string;
  readonly insert?: string;
  readonly action?: "clear" | "delete" | "equals" | "angle";
  readonly kind: "digit" | "operator" | "function" | "action";
  readonly wide?: boolean;
}

/**
 * CALCULATOR_KEYS are the rows of the calculator's pad, five keys wide, web and native alike: the functions above, the
 * digits and operators below them. A function key types its name and an opening parenthesis.
 */
export const CALCULATOR_KEYS: readonly (readonly CalculatorKey[])[] = [
  [
    { label: "DEG", action: "angle", kind: "action" },
    { label: "sin", insert: "sin(", kind: "function" },
    { label: "cos", insert: "cos(", kind: "function" },
    { label: "tan", insert: "tan(", kind: "function" },
    { label: "π", insert: "π", kind: "function" },
  ],
  [
    { label: "ln", insert: "ln(", kind: "function" },
    { label: "sin⁻¹", insert: "sin⁻¹(", kind: "function" },
    { label: "cos⁻¹", insert: "cos⁻¹(", kind: "function" },
    { label: "tan⁻¹", insert: "tan⁻¹(", kind: "function" },
    { label: "e", insert: "e", kind: "function" },
  ],
  [
    { label: "log", insert: "log(", kind: "function" },
    { label: "x²", insert: "²", kind: "function" },
    { label: "xʸ", insert: "^", kind: "function" },
    { label: "√", insert: "√(", kind: "function" },
    { label: "∛", insert: "∛(", kind: "function" },
  ],
  [
    { label: "x⁻¹", insert: "⁻¹", kind: "function" },
    { label: "(", insert: "(", kind: "operator" },
    { label: ")", insert: ")", kind: "operator" },
    { label: "⌫", action: "delete", kind: "action" },
    { label: "AC", action: "clear", kind: "action" },
  ],
  [
    { label: "7", insert: "7", kind: "digit" },
    { label: "8", insert: "8", kind: "digit" },
    { label: "9", insert: "9", kind: "digit" },
    { label: "÷", insert: "÷", kind: "operator" },
    { label: "×10ⁿ", insert: "ᴇ", kind: "operator" },
  ],
  [
    { label: "4", insert: "4", kind: "digit" },
    { label: "5", insert: "5", kind: "digit" },
    { label: "6", insert: "6", kind: "digit" },
    { label: "×", insert: "×", kind: "operator" },
    { label: "Ans", insert: "Ans", kind: "operator" },
  ],
  [
    { label: "1", insert: "1", kind: "digit" },
    { label: "2", insert: "2", kind: "digit" },
    { label: "3", insert: "3", kind: "digit" },
    { label: "−", insert: "−", kind: "operator" },
    { label: "+", insert: "+", kind: "operator" },
  ],
  [
    { label: "0", insert: "0", kind: "digit", wide: true },
    { label: ".", insert: ".", kind: "digit" },
    { label: "=", action: "equals", kind: "action", wide: true },
  ],
];

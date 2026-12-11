/**
 * MATH_MODE_SPACE is what the space bar types in a math field: a thick space, which the math parser skips. MathLive
 * types nothing by default, so "2 1/4" became 21/4, since / takes every digit before it as the numerator; with the
 * space, the 2 stays outside the fraction and the answer reads as the mixed number 2¼.
 */
export const MATH_MODE_SPACE = "\\;";

/**
 * MATH_KEYBOARD_LAYOUTS are the layers of the on-screen math keyboard, web and native alike: MathLive's own, with its
 * numeric layer changed. Its integral and ∀ keys, which the symbols layer also has, make room for a fraction key that
 * leaves what comes before it alone, so that 2 then the fraction key starts the mixed number 2#?/#? (÷ takes the 2 as
 * its numerator), and for a space key, which keeps a whole number apart from what follows it. The layers are plain
 * data, so that the native keyboard's page can be given them as JSON.
 */
export const MATH_KEYBOARD_LAYOUTS = [
  {
    label: "123",
    labelClass: "MLK__tex-math",
    tooltip: "keyboard.tooltip.numeric",
    rows: [
      [
        {
          latex: "x",
          shift: "y",
          variants: [
            "y",
            "z",
            "t",
            "r",
            "x^2",
            "x^n",
            "x^{#?}",
            "x_n",
            "x_i",
            "x_{#?}",
            { latex: "f(#?)", class: "small" },
            { latex: "g(#?)", class: "small" },
          ],
        },
        { latex: "n", shift: "a", variants: ["i", "j", "p", "k", "a", "u"] },
        "[separator-5]",
        "[7]",
        "[8]",
        "[9]",
        "[/]",
        "[separator-5]",
        {
          latex: "\\exponentialE",
          shift: "\\ln",
          variants: ["\\exp", "\\times 10^{#?}", "\\ln", "\\log_{10}", "\\log", "\\lg", "\\operatorname{lb}"],
        },
        { latex: "\\imaginaryI", variants: ["\\Re", "\\Im", "\\imaginaryJ", "\\Vert #0 \\Vert"] },
        {
          latex: "\\pi",
          shift: "\\sin",
          variants: [
            "\\prod",
            { latex: "\\theta", aside: "theta" },
            { latex: "\\rho", aside: "rho" },
            { latex: "\\tau", aside: "tau" },
            "\\sin",
            "\\cos",
            "\\tan",
          ],
        },
      ],
      [
        { label: "<", latex: "<", class: "hide-shift", shift: { latex: "\\le", label: "≤" } },
        { label: ">", latex: ">", class: "hide-shift", shift: { latex: "\\ge", label: "≥" } },
        "[separator-5]",
        "[4]",
        "[5]",
        "[6]",
        "[*]",
        "[separator-5]",
        { class: "hide-shift", latex: "#@^2}", shift: "#@^{\\prime}}" },
        { latex: "#@^{#0}}", class: "hide-shift", shift: "#@_{#?}" },
        { class: "hide-shift", latex: "\\sqrt{#0}", shift: { latex: "\\sqrt[#0]{#?}}" } },
      ],
      [
        "[(]",
        "[)]",
        "[separator-5]",
        "[1]",
        "[2]",
        "[3]",
        "[-]",
        "[separator-5]",
        { class: "small hide-shift", latex: "\\frac{#?}{#?}", insert: "\\frac{#0}{#?}" },
        { class: "hide-shift", label: '<span style="font-size:150%">␣</span>', insert: MATH_MODE_SPACE },
        { label: "[backspace]", width: 1 },
      ],
      [
        { label: "[shift]", width: 2 },
        "[separator-5]",
        "[0]",
        "[.]",
        "[=]",
        "[+]",
        "[separator-5]",
        "[left]",
        "[right]",
        { label: "[action]", width: 1 },
      ],
    ],
  },
  "symbols",
  "alphabetic",
  "greek",
] as const;

/** MathKeyboard names the keyboards of a math field: the math layers alone, or the unit layer before them. */
export type MathKeyboard = "math" | "units";

/**
 * unitLatex is how a unit key writes its symbol: upright, as \mathrm{kg}, the way the content writes units, and % as
 * \%. \mathrm keeps the field in math mode, so that a parenthesis after a unit closes the one before it; \text would
 * take it into the unit's text.
 */
const unitLatex = (symbol: string) => (symbol === "%" ? "\\%" : `\\mathrm{${symbol}}`);

/** unitKey is the key of a unit or prefix, with the less common units it stands for as its variants. */
const unitKey = (symbol: string, variants: readonly string[] = []) => ({
  label: symbol,
  insert: unitLatex(symbol),
  class: "hide-shift",
  ...(variants.length > 0 && { variants: variants.map((v) => ({ label: v, insert: unitLatex(v) })) }),
});

/** prefixKey is the key of an SI prefix; the prefixes have the top row to themselves. */
const prefixKey = (symbol: string, variants: readonly string[] = []) => ({ ...unitKey(symbol, variants), class: "hide-shift ga-prefix" });

/**
 * UNIT_KEYBOARD_LAYER is the layer for a number with its unit: digits, the SI prefixes on the top row, the units school
 * science uses, and what joins them: / for a quotient, · for a product, powers and parentheses. A prefix key and a unit
 * key typed one after the other make one unit, k then m being km; two units are joined with · or /, as N·m and m/s.
 * Each unit is written as \mathrm{N}, and the whole as the plain text the `quantity` checker reads, such as
 * 9.8\mathrm{m}/\mathrm{s}^{2}. Less common units are the variants of a key, shown when it is held: g and t of kg,
 * kWh and cal of J, atm and bar of Pa, Wb of T, T of G and f of p.
 */
export const UNIT_KEYBOARD_LAYER = {
  label: "m/s²",
  rows: [
    [
      { label: "−", insert: "-", class: "hide-shift" },
      { label: "(", insert: "(", class: "hide-shift" },
      { label: ")", insert: ")", class: "hide-shift" },
      "[separator-5]",
      prefixKey("G", ["T"]),
      prefixKey("M"),
      prefixKey("k"),
      prefixKey("c"),
      prefixKey("m"),
      prefixKey("µ"),
      "[separator-5]",
      prefixKey("n"),
      prefixKey("p", ["f"]),
    ],
    [
      "[7]",
      "[8]",
      "[9]",
      "[separator-5]",
      unitKey("m"),
      unitKey("kg", ["g", "t"]),
      unitKey("s"),
      unitKey("N"),
      unitKey("J", ["kWh", "cal"]),
      unitKey("W"),
      "[separator-5]",
      { label: "/", insert: "/", class: "hide-shift" },
      { label: '<span style="font-size:150%">·</span>', insert: "\\cdot", class: "hide-shift" },
    ],
    [
      "[4]",
      "[5]",
      "[6]",
      "[separator-5]",
      unitKey("Pa", ["atm", "bar"]),
      unitKey("Hz"),
      unitKey("C"),
      unitKey("V"),
      unitKey("Ω"),
      unitKey("A"),
      "[separator-5]",
      { latex: "#?^2", insert: "^{2}", class: "hide-shift", variants: [{ latex: "#?^3", insert: "^{3}" }] },
      {
        latex: "#?^{-1}",
        insert: "^{-1}",
        class: "hide-shift",
        variants: [
          { latex: "#?^{-2}", insert: "^{-2}" },
          { latex: "#?^{-3}", insert: "^{-3}" },
          { latex: "#?^{n}", insert: "^{#?}" },
        ],
      },
    ],
    [
      "[1]",
      "[2]",
      "[3]",
      "[separator-5]",
      unitKey("K"),
      unitKey("°C"),
      unitKey("mol"),
      unitKey("T", ["Wb"]),
      unitKey("F"),
      unitKey("H"),
      "[separator-5]",
      { latex: "\\times10^{n}", insert: "\\times10^{#?}", class: "small hide-shift" },
      unitKey("%"),
    ],
    [
      "[0]",
      "[.]",
      "[left]",
      "[separator-5]",
      unitKey("h"),
      unitKey("min"),
      unitKey("L"),
      unitKey("eV"),
      unitKey("rad"),
      unitKey("°"),
      "[separator-5]",
      "[right]",
      { label: "[backspace]", width: 1 },
    ],
  ],
} as const;

/** MATH_KEYBOARD_LAYERS are the layers of each keyboard of a math field, the one it opens on first. */
export const MATH_KEYBOARD_LAYERS = {
  math: MATH_KEYBOARD_LAYOUTS,
  units: [UNIT_KEYBOARD_LAYER, ...MATH_KEYBOARD_LAYOUTS],
} as const satisfies Record<MathKeyboard, readonly unknown[]>;

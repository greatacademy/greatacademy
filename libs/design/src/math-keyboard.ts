/**
 * MATH_MODE_SPACE is what the space bar types in a math field: a thick space, which the math parser skips. MathLive
 * types nothing by default, so "2 1/4" became 21/4, since / takes every digit before it as the numerator; with the
 * space, the 2 stays outside the fraction and the answer reads as the mixed number 2¼.
 */
export const MATH_MODE_SPACE = "\\;";

/**
 * MATH_KEYBOARD_LAYOUTS are the layers of the on-screen math keyboard, web and native alike: MathLive's own, with its
 * numeric layer changed. Its integral and ∀ keys, which the symbols layer also has, make room for a fraction key that
 * leaves what comes before it alone, so that 2 then the fraction key starts the mixed number 2▢/▢ (÷ takes the 2 as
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

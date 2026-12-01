import { isText, locales, type Text } from "./text.ts";

/**
 * plottedPoints reads a response to a plot: points written "(x, y)", joined by ";". It returns undefined when the response
 * is not of that form.
 */
export function plottedPoints(response: string): readonly (readonly [number, number])[] | undefined {
  const parts = response.split(";");
  const points: (readonly [number, number])[] = [];
  for (const part of parts) {
    const m = /^\s*\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)\s*$/.exec(part);
    if (!m) return undefined;
    points.push([Number(m[1]), Number(m[2])]);
  }
  return points;
}

/**
 * Figure is a static drawing shown with a problem or an explanation. svg is
 * a self-contained SVG document drawn in `currentColor`, so that it follows
 * the client's text color in light and dark themes. Three classes mark the
 * parts a client draws in color: "accent" the subject of the figure, "action"
 * what is done to it, such as the arc of a rotation, and "result" what comes
 * out, such as the image or the answer. Text inside the drawing is
 * language-neutral (numbers, letters, units, mathematical symbols); alt
 * describes the figure in every locale for screen readers, and is the caption
 * of the figure of a knowledge point.
 */
export interface Figure {
  readonly svg: string;
  readonly alt: Text;
  /**
   * picture is a color illustration that shows the same thing, by its path from the site's root without an extension,
   * such as "illustrations/english/word-cat": a client shows the square file <picture>.webp in place of the drawing,
   * and the drawing where the picture cannot load.
   */
  readonly picture?: string;
}

const elements = new Set([
  "svg",
  "g",
  "line",
  "polyline",
  "polygon",
  "path",
  "circle",
  "ellipse",
  "rect",
  "text",
  "tspan",
  "title",
  "defs",
  "marker",
]);
const forbiddenAttribute = /^(on|href$|xlink:|style$)/i;

/** ExplanationPart is a stretch of an explanation: its text, or the index of a figure placed there. */
export type ExplanationPart = string | number;

/**
 * explanationParts splits an explanation at its `{{figure N}}` lines, so that a
 * client can show words and drawings in turn.
 */
export function explanationParts(explanation: string): readonly ExplanationPart[] {
  return explanation
    .split(/\{\{figure (\d+)\}\}/)
    .map((part, i): ExplanationPart => (i % 2 === 1 ? Number(part) : part.trim()))
    .filter((part) => part !== "");
}

/**
 * figureIssue tells what is wrong with a figure, or undefined. Clients
 * inline figures, so the SVG is held to a small vocabulary of drawing
 * elements with a viewBox and no scripts, event handlers, styles or links.
 */
export function figureIssue(f: Figure): string | undefined {
  if (!isText(f.alt)) return "figure alt must be non-empty in every locale";
  const svg = f.svg.trim();
  if (!/^<svg\s[^>]*\bviewBox="[\d.\s-]+"/.test(svg) || !svg.endsWith("</svg>")) return "figure must be one <svg> element with a viewBox";
  for (const [, name = "", attributes = ""] of svg.matchAll(/<\/?([a-zA-Z][\w:-]*)([^>]*)>/g)) {
    if (!elements.has(name)) return `figure element <${name}> is not allowed`;
    for (const [, attribute = ""] of attributes.matchAll(/([\w:-]+)\s*=/g)) {
      if (forbiddenAttribute.test(attribute)) return `figure attribute ${attribute} is not allowed`;
    }
  }
  if (/url\(|<!|<\?/.test(svg)) return "figure must not contain url(), comments, CDATA or processing instructions";
  if (f.picture !== undefined && !/^illustrations\/[a-z][a-z0-9-]*\/[a-z0-9-]+$/u.test(f.picture))
    return `figure picture must be an illustration's path: ${f.picture}`;
  return undefined;
}

/** placementIssue tells whether a text places each of its figures once by a line `{{figure N}}` in every locale, or undefined. */
export function placementIssue(name: string, text: Text, figures: readonly Figure[]): string | undefined {
  const expected = JSON.stringify(figures.map((_, i) => i));
  for (const locale of locales) {
    const placed = explanationParts(text[locale] ?? "").filter((part) => typeof part === "number");
    if (JSON.stringify([...placed].sort((x, y) => x - y)) !== expected)
      return `${name} must place each of its ${figures.length} figures once in ${locale}`;
  }
  return undefined;
}

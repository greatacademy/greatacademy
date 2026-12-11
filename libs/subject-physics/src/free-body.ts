import type { ArrowLabel, Checker, Json, Text } from "@ga/content";
import { angleBetween, parseArrows, t } from "@ga/content";

/** ExpectedForce is a force of a free-body diagram: the index of its label, its direction in degrees counterclockwise from the right, and the origin it is drawn from. */
export interface ExpectedForce {
  readonly label: number;
  readonly angle: number;
  /** origin is the index of the body it acts on; 0 by default. */
  readonly origin?: number;
}

/** WrongForce is a label that names no force on the body, with why, such as a "force of motion". */
export interface WrongForce {
  readonly label: number;
  readonly why: Text;
}

/** ForcesExpected is the `expected` of the forces checker. */
export interface ForcesExpected {
  /** labels are the labels of the input, for naming forces in feedback. */
  readonly labels: readonly ArrowLabel[];
  readonly forces: readonly ExpectedForce[];
  /** degrees is how far each force may be from its direction; 10 by default. */
  readonly degrees?: number;
  /** equal lists pairs of labels whose arrows must be about as long as each other, such as N and W on a level table. */
  readonly equal?: readonly (readonly [number, number])[];
  /** longer lists pairs of labels the first of which must be drawn longer than the second. */
  readonly longer?: readonly (readonly [number, number])[];
  /** wrong says why a label names no force on the body, for the forces learners often add. */
  readonly wrong?: readonly WrongForce[];
}

/** forces builds the `expected` of the forces checker. */
export const forces = (e: ForcesExpected): Json => e as unknown as Json;

/** EQUAL_LENGTHS is how far apart, as a fraction of the longer, two arrows of equal forces may be. */
const EQUAL_LENGTHS = 0.2;

/** LONGER is how much longer, as a fraction, the arrow of a larger force must be. */
const LONGER = 0.05;

const feedback = {
  unreadable: t("Draw the forces as arrows from the body, and name each.", "请从物体画出各个力的箭头，并给每个力命名。"),
  twice: t("Draw each force once.", "每个力只画一次。"),
} satisfies Record<string, Text>;

/** named writes a label for feedback: its name and its symbol. */
const named = (l: ArrowLabel | undefined, capital = false): Text => {
  if (!l) return t("a force", "一个力");
  const en = `${l.name.en} **${l.symbol}**`;
  return t(capital ? en.charAt(0).toUpperCase() + en.slice(1) : `the ${en}`, `${l.name["zh-CN"]} **${l.symbol}**`);
};

/** join joins sentences of feedback. */
const join = (texts: readonly Text[]): Text => t(texts.map((x) => x.en).join(" "), texts.map((x) => x["zh-CN"]).join(""));

/** read reads the expected data. */
function read(expected: Json): ForcesExpected {
  if (typeof expected !== "object" || expected === null || Array.isArray(expected)) throw new TypeError("expected must be an object");
  return expected as unknown as ForcesExpected;
}

/**
 * forcesChecker judges a free-body diagram drawn with the `arrows` input (ForcesExpected) as a set: every force by its
 * label, drawn from its body, its direction within `degrees`, and the lengths of its arrows in the order `equal` and
 * `longer` give. Its feedback names the forces missing and those that do not act on the body, forces drawn the opposite
 * way or in another direction, and lengths out of order; a diagram the learner has not drawn is rejected unread.
 */
export const forcesChecker: Checker = {
  id: "forces",
  check(expected, response) {
    const e = read(expected);
    const drawn = parseArrows(response);
    if (!drawn) return { correct: false, feedback: feedback.unreadable };
    const degrees = e.degrees ?? 10;
    const label = (i: number) => e.labels[i];
    const reasons: Text[] = [];
    const wanted = new Map(e.forces.map((f) => [f.label, f]));
    for (const d of drawn) {
      if (wanted.has(d.label)) continue;
      const why = e.wrong?.find((w) => w.label === d.label)?.why;
      const l = named(label(d.label), true);
      reasons.push(why ?? t(`${l.en} does not act on this body.`, `${l["zh-CN"]}并不作用在这个物体上。`));
    }
    const missing = e.forces.filter((f) => !drawn.some((d) => d.label === f.label));
    for (const f of missing) {
      const l = named(label(f.label));
      reasons.push(t(`A force is missing: ${l.en}.`, `少画了一个力：${l["zh-CN"]}。`));
    }
    for (const d of drawn) {
      const f = wanted.get(d.label);
      if (!f) continue;
      const l = named(label(d.label), true);
      const off = angleBetween(d.angle, f.angle);
      if (d.origin !== (f.origin ?? 0))
        reasons.push(t(`${l.en} must be drawn from the body it acts on.`, `${l["zh-CN"]}要从它所作用的物体画起。`));
      else if (off >= 180 - degrees) reasons.push(t(`${l.en} points the opposite way.`, `${l["zh-CN"]}的方向画反了。`));
      else if (off > degrees) reasons.push(t(`${l.en} is not in the right direction.`, `${l["zh-CN"]}的方向不对。`));
    }
    if (reasons.length > 0) return { correct: false, feedback: join(reasons) };
    const length = (i: number) => drawn.find((d) => d.label === i)?.length ?? 0;
    for (const [a, b] of e.equal ?? []) {
      const [la, lb] = [length(a), length(b)];
      if (Math.abs(la - lb) > EQUAL_LENGTHS * Math.max(la, lb)) {
        const [na, nb] = [named(label(a), true), named(label(b))];
        reasons.push(
          t(
            `${na.en} and ${nb.en} are equal here: draw their arrows the same length.`,
            `这里${na["zh-CN"]}和${nb["zh-CN"]}大小相等：它们的箭头应画得一样长。`,
          ),
        );
      }
    }
    for (const [a, b] of e.longer ?? []) {
      if (length(a) <= length(b) * (1 + LONGER)) {
        const [na, nb] = [named(label(a), true), named(label(b))];
        reasons.push(
          t(`${na.en} is larger than ${nb.en} here: draw its arrow longer.`, `这里${na["zh-CN"]}比${nb["zh-CN"]}大：它的箭头应画得更长。`),
        );
      }
    }
    return reasons.length > 0 ? { correct: false, feedback: join(reasons) } : { correct: true };
  },
  same(expected, response, mistake) {
    const e = read(expected);
    const [a, b] = [parseArrows(response), parseArrows(mistake)];
    if (!a || !b || a.length !== b.length) return false;
    const degrees = e.degrees ?? 10;
    return a.every((x) => {
      const y = b.find((d) => d.label === x.label);
      return y !== undefined && y.origin === x.origin && angleBetween(x.angle, y.angle) <= degrees;
    });
  },
};

/** MIN_TEXTS is how many items rated by two people a checker needs before it can pass against them (*starting*). */
export const MIN_TEXTS = 100;

/** MAX_KAPPA_GAP is how far below the raters' agreement with each other a route's agreement with them may fall and still pass (*starting*). */
export const MAX_KAPPA_GAP = 0.05;

/**
 * cohensKappa is the agreement of two raters on yes-or-no labels beyond what
 * chance gives. When chance alone predicts full agreement, it is 1 if they
 * agree throughout and 0 otherwise.
 */
export function cohensKappa(a: readonly boolean[], b: readonly boolean[]): number {
  if (a.length !== b.length || a.length === 0) throw new Error("kappa needs two label lists of the same nonzero length");
  const n = a.length;
  const agree = a.filter((x, i) => x === b[i]).length / n;
  const yesA = a.filter(Boolean).length / n;
  const yesB = b.filter(Boolean).length / n;
  const chance = yesA * yesB + (1 - yesA) * (1 - yesB);
  if (chance === 1) return agree === 1 ? 1 : 0;
  return (agree - chance) / (1 - chance);
}

/** Agreement is how a checker's labels compare with two people's, as for pronunciation rated by people. */
export interface Agreement {
  readonly texts: number;
  /** kappa is the mean of the route's kappa with each rater. */
  readonly kappa: number;
  /** humanKappa is the raters' kappa with each other; the name is the stored column's. */
  readonly humanKappa: number;
  readonly passed: boolean;
  /** disagreements are the ids of texts on which the route differs from both raters. */
  readonly disagreements: readonly string[];
}

/**
 * agreement compares a route's labels with two raters': it passes when enough
 * texts were scored and the route's kappa is within MAX_KAPPA_GAP of the
 * raters'. A text the route failed to judge has no label and counts against it,
 * as a label opposite to the first rater's.
 */
export function agreement(
  ids: readonly string[],
  raters: readonly (readonly [boolean, boolean])[],
  route: readonly (boolean | undefined)[],
  minTexts = MIN_TEXTS,
): Agreement {
  const first = raters.map((p) => p[0]);
  const second = raters.map((p) => p[1]);
  const labels = route.map((r, i) => r ?? !first[i]);
  const kappa = (cohensKappa(labels, first) + cohensKappa(labels, second)) / 2;
  const humanKappa = cohensKappa(first, second);
  return {
    texts: ids.length,
    kappa,
    humanKappa,
    passed: ids.length >= minTexts && kappa >= humanKappa - MAX_KAPPA_GAP,
    disagreements: ids.filter((_, i) => labels[i] !== first[i] && labels[i] !== second[i]),
  };
}

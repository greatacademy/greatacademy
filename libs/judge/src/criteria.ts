import type { CriterionSpec } from "@ga/content";

/** CriterionDef is a criterion as content defines it: one yes-or-no question about a learner's text. */
export type CriterionDef = CriterionSpec;

/** criterionKey is the name a judgment and a calibration report give a criterion: its id and version. */
export function criterionKey(c: Pick<CriterionSpec, "id" | "version">): string {
  return `${c.id}@${c.version}`;
}

/**
 * familyOf is the family of a prompt version: its name without the trailing number, such as writing for writing-1. A
 * judgment route serves a judge and a conversation route a tutor, each a family, with one of the family's versions.
 */
export function familyOf(promptVersion: string): string {
  return promptVersion.replace(/-\d+$/, "");
}

/**
 * HEARD_JUDGES are the judges whose texts are always heard by speech recognition, never typed: a route of one serves
 * only once it has also passed the spoken calibration, spokenCriterion, in which talks said by synthetic voices are
 * heard and judged again.
 */
export const HEARD_JUDGES: ReadonlySet<string> = new Set(["talk"]);

/** spokenCriterion is the calibration a route of a heard judge needs: the same verdicts on what was heard as on what was written. */
export function spokenCriterion(judge: string): string {
  return `spoken:${judge}`;
}

/** versionsOf lists the versions of each family among some prompts, in the order the prompts name them. */
export function versionsOf(prompts: Readonly<Record<string, unknown>>): Map<string, string[]> {
  const families = new Map<string, string[]>();
  for (const version of Object.keys(prompts)) {
    const family = familyOf(version);
    families.set(family, [...(families.get(family) ?? []), version]);
  }
  return families;
}

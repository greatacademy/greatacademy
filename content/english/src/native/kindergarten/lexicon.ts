// Kindergarten: the words the passages of the course use that no other lexicon lists.

import type { LexiconEntry } from "@ga/content";

const words = `
helmets splish sprays woo
`;

/** lexiconK lists the words of the kindergarten passages that no other lexicon lists. */
export const lexiconK: readonly LexiconEntry[] = words
  .split(/\s+/)
  .filter((word) => word !== "")
  .map((word) => ({ word }));

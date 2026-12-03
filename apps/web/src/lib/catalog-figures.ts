// Written by `pnpm nx run audit:figures` from the compiled subjects; run it again after content changes enough to move
// them, such as new courses or a batch of topics.

/** catalogFigures are the figures of the catalog the landing page shows, fixed so that the page shows them at once. */
export const catalogFigures = {
  subjects: 3,
  courses: 102,
  topics: 9993,
  knowledgePoints: 28906,
} as const;

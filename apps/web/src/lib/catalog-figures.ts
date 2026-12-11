// Written by `pnpm nx run audit:figures` from the compiled subjects; run it again after content changes enough to move
// them, such as new courses or a batch of topics, and always after a subject is added.

/** catalogFigures are the figures of the catalog the landing page shows, fixed so that the page shows them at once. */
export const catalogFigures = {
  subjects: 4,
  courses: 131,
  topics: 11368,
  knowledgePoints: 32865,
} as const;

/** subjectIds are the ids of the subjects served: a path of a subject with any other id is not found. */
export const subjectIds: readonly string[] = ["math", "english", "chinese", "physics"];

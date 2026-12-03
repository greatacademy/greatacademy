import type { CompiledSubject } from "@ga/content";

/** CatalogFigures are the figures of the catalog the landing page shows. */
export interface CatalogFigures {
  readonly subjects: number;
  /** courses counts the courses offered to new learners. */
  readonly courses: number;
  /** topics counts each subject's topics, each once however many courses hold it. */
  readonly topics: number;
  readonly knowledgePoints: number;
}

/** figuresPath is where the landing page's figures are written, from the root of the repository. */
export const figuresPath = "apps/web/src/lib/catalog-figures.ts";

/** catalogFigures counts the subjects, the courses offered, the topics and the knowledge points of the subjects served. */
export function catalogFigures(subjects: readonly CompiledSubject[]): CatalogFigures {
  let courses = 0;
  let topics = 0;
  let knowledgePoints = 0;
  for (const s of subjects) {
    courses += [...s.courses.values()].filter((c) => !c.def.retired).length;
    topics += s.graph.order.length;
    for (const id of s.graph.order) knowledgePoints += s.graph.topics.get(id)?.knowledgePoints.length ?? 0;
  }
  return { subjects: subjects.length, courses, topics, knowledgePoints };
}

/** renderFigures writes the figures as the source of the web app's module. */
export function renderFigures(f: CatalogFigures): string {
  return `// Written by \`pnpm nx run audit:figures\` from the compiled subjects; run it again after content changes enough to move
// them, such as new courses or a batch of topics.

/** catalogFigures are the figures of the catalog the landing page shows, fixed so that the page shows them at once. */
export const catalogFigures = {
  subjects: ${f.subjects},
  courses: ${f.courses},
  topics: ${f.topics},
  knowledgePoints: ${f.knowledgePoints},
} as const;
`;
}

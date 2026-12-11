import type { CompiledCourse, CompiledSubject, Graph, GraphPassage, GraphTopic, WeightedEdge } from "./compile.ts";
import type { Text } from "./text.ts";
import type {
  CalculatorKind,
  ConversationDef,
  CourseDef,
  CourseRequirement,
  CriterionSpec,
  ItemDef,
  ReferenceDef,
  SequenceDef,
} from "./types.ts";

/** ManifestTopic is what serving a subject needs of a topic without its generators. */
export interface ManifestTopic extends GraphTopic {
  readonly title: Text;
  readonly summary: Text;
  readonly practiceOnly?: boolean;
  /** criteria make the topic judged by a model, as in TopicDef. */
  readonly criteria?: readonly CriterionSpec[];
}

/** ManifestPassage is what serving a subject needs of a passage without its text. */
export interface ManifestPassage extends GraphPassage {
  readonly title: Text;
}

/** ManifestCourse is a compiled course as plain JSON. */
export interface ManifestCourse {
  readonly def: CourseDef;
  readonly topics: readonly string[];
  readonly masteryFloor: readonly string[];
  readonly foundations: readonly string[];
}

/**
 * SubjectManifest is a subject without its code: plain JSON, produced from the
 * compiled subject at build time and enough for catalogs and for the engine.
 * Its topics are in topological order.
 */
export interface SubjectManifest {
  readonly id: string;
  readonly title: Text;
  readonly mark: string;
  readonly hue: number;
  readonly topics: readonly ManifestTopic[];
  /** passages are in reading order. */
  readonly passages: readonly ManifestPassage[];
  readonly courses: readonly ManifestCourse[];
  /** conversations are the subject's spoken conversations, whole: small enough to keep whole. */
  readonly conversations?: readonly ConversationDef[];
  /** sequences are the routes through the subject's courses. */
  readonly sequences?: readonly SequenceDef[];
  /** items are the subject's items kept by heart, whole: they are plain data. */
  readonly items?: readonly ItemDef[];
  /** references are the pages its courses may offer beside a problem, whole. */
  readonly references?: readonly ReferenceDef[];
  /** calculator is the calculator its courses offer unless a course says otherwise. */
  readonly calculator?: CalculatorKind;
}

/** CourseListing is what a list of courses shows of a course. */
export interface CourseListing {
  readonly id: string;
  readonly title: Text;
  readonly description: Text;
  readonly group?: Text;
  /** buildsOn lists the courses this one follows on from, nearest first. */
  readonly buildsOn: readonly string[];
  /** retired marks a course no longer offered to new learners. */
  readonly retired?: boolean;
  /** requires lists the courses of other subjects the course assumes. */
  readonly requires: readonly CourseRequirement[];
  /** calculator is the calculator the course offers beside its problems, its own or its subject's; none when unset. */
  readonly calculator?: CalculatorKind;
  readonly topicCount: number;
  readonly xp: number;
}

/** SubjectListing is the small part of a manifest needed to list a subject's courses. */
export interface SubjectListing {
  readonly id: string;
  readonly title: Text;
  readonly mark: string;
  readonly hue: number;
  /** topicCount counts the subject's topics, each once however many courses hold it. */
  readonly topicCount: number;
  /** knowledgePointCount counts the knowledge points of the subject's topics. */
  readonly knowledgePointCount: number;
  /** itemCount counts the subject's items kept by heart. */
  readonly itemCount: number;
  readonly courses: readonly CourseListing[];
  /** criteria are the criteria the subject's judged topics and conversations are judged on, each once, so that the console can count a judge's. */
  readonly criteria: readonly CriterionSpec[];
  /** conversations name the subject's conversations and their tutors, so that the console can count a tutor's. */
  readonly conversations: readonly { readonly id: string; readonly title: Text; readonly tutor: string }[];
}

/** SubjectCatalog is a manifest read into the indexes the services and the engine use. */
export interface SubjectCatalog {
  readonly def: { readonly id: string; readonly title: Text; readonly mark: string; readonly hue: number };
  readonly graph: Graph;
  readonly topics: ReadonlyMap<string, ManifestTopic>;
  readonly passages: ReadonlyMap<string, ManifestPassage>;
  readonly courses: ReadonlyMap<string, CompiledCourse>;
  readonly conversations: ReadonlyMap<string, ConversationDef>;
  /** sequences are the routes through the subject's courses. */
  readonly sequences: readonly SequenceDef[];
  /** items are the subject's items kept by heart, by id in the order declared. */
  readonly items: ReadonlyMap<string, ItemDef>;
  /** references are the pages its courses may offer beside a problem, by id. */
  readonly references: ReadonlyMap<string, ReferenceDef>;
}

/** subjectManifest writes a compiled subject as a manifest. */
export function subjectManifest(subject: CompiledSubject): SubjectManifest {
  return {
    id: subject.def.id,
    title: subject.def.title,
    mark: subject.def.mark,
    hue: subject.def.hue,
    topics: subject.graph.order.map((id) => {
      const topic = subject.topics.get(id)!;
      return {
        ...subject.graph.topics.get(id)!,
        title: topic.title,
        summary: topic.summary,
        ...(topic.practiceOnly && { practiceOnly: true }),
        ...(topic.criteria && { criteria: topic.criteria }),
      };
    }),
    passages: (subject.def.reading ?? []).flatMap((unit) =>
      unit.passages.map((p) => ({ ...subject.graph.passages.get(p.id)!, title: p.title })),
    ),
    courses: [...subject.courses.values()].map((c) => ({
      def: c.def,
      topics: c.topics,
      masteryFloor: [...c.masteryFloor],
      foundations: c.foundations,
    })),
    ...(subject.def.conversations?.length && { conversations: subject.def.conversations }),
    ...(subject.def.sequences?.length && { sequences: subject.def.sequences }),
    ...(subject.items.size > 0 && { items: [...subject.items.values()] }),
    ...(subject.def.references?.length && { references: subject.def.references }),
    ...(subject.def.calculator && { calculator: subject.def.calculator }),
  };
}

// withCalculator is the calculator field of a course listing: none when the course offers none.
const withCalculator = (calculator: CalculatorKind | undefined) => (calculator ? { calculator } : {});

/** subjectListing takes the listing out of a manifest. */
export function subjectListing(manifest: SubjectManifest): SubjectListing {
  const xp = new Map(manifest.topics.map((t) => [t.id, t.xp]));
  return {
    id: manifest.id,
    title: manifest.title,
    mark: manifest.mark,
    hue: manifest.hue,
    topicCount: manifest.topics.length,
    knowledgePointCount: manifest.topics.reduce((sum, t) => sum + t.knowledgePoints.length, 0),
    itemCount: manifest.items?.length ?? 0,
    courses: manifest.courses.map((c) => ({
      id: c.def.id,
      title: c.def.title,
      description: c.def.description,
      ...(c.def.group && { group: c.def.group }),
      buildsOn: c.def.buildsOn ?? [],
      ...(c.def.retired && { retired: true }),
      requires: c.def.requires ?? [],
      ...withCalculator(c.def.calculator === false ? undefined : (c.def.calculator ?? manifest.calculator)),
      topicCount: c.topics.length,
      xp: c.topics.reduce((sum, id) => sum + xp.get(id)!, 0),
    })),
    criteria: [
      ...new Map(
        [...manifest.topics.flatMap((t) => t.criteria ?? []), ...(manifest.conversations ?? []).flatMap((c) => c.criteria ?? [])].map(
          (c) => [`${c.id}@${c.version}`, c],
        ),
      ).values(),
    ],
    conversations: (manifest.conversations ?? []).map((c) => ({ id: c.id, title: c.title, tutor: c.tutor })),
  };
}

/** readManifest rebuilds the graph and the indexes of a manifest. */
export function readManifest(manifest: SubjectManifest): SubjectCatalog {
  const order = manifest.topics.map((t) => t.id);
  const dependents = new Map<string, string[]>(order.map((id) => [id, []]));
  const encompassedBy = new Map<string, WeightedEdge[]>(order.map((id) => [id, []]));
  const ancestors = new Map<string, Set<string>>();
  for (const topic of manifest.topics) {
    const above = new Set<string>();
    for (const p of topic.prerequisites) {
      dependents.get(p)!.push(topic.id);
      above.add(p);
      for (const a of ancestors.get(p)!) above.add(a);
    }
    ancestors.set(topic.id, above);
    for (const e of topic.encompasses) encompassedBy.get(e.topic)!.push({ topic: topic.id, weight: e.weight });
  }
  const topics = new Map(manifest.topics.map((t) => [t.id, t]));
  const passages = new Map(manifest.passages.map((p) => [p.id, p]));
  return {
    def: { id: manifest.id, title: manifest.title, mark: manifest.mark, hue: manifest.hue },
    graph: { subject: manifest.id, topics, order, dependents, encompassedBy, ancestors, passages },
    topics,
    passages,
    courses: new Map(manifest.courses.map((c) => [c.def.id, { ...c, masteryFloor: new Set(c.masteryFloor) }])),
    conversations: new Map((manifest.conversations ?? []).map((c) => [c.id, c])),
    sequences: manifest.sequences ?? [],
    items: new Map((manifest.items ?? []).map((i) => [i.id, i])),
    references: new Map((manifest.references ?? []).map((r) => [r.id, r])),
  };
}

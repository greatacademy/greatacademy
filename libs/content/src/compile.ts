import { CheckerRegistry } from "./checkers.ts";
import { figureIssue, placementIssue } from "./figure.ts";
import { bodyWords, lexiconIndex } from "./passages.ts";
import { passageXp, pricingCourses, pricingOptions, standardXp } from "./pricing.ts";
import type { Text } from "./text.ts";
import { isText, locales, sayIssue } from "./text.ts";
import {
  CALCULATOR_KINDS,
  type CourseDef,
  type CriterionSpec,
  FACES,
  ITEM_KINDS,
  type ItemDef,
  type KnowledgePointDef,
  type SequenceDef,
  type SubjectDef,
  type TopicDef,
} from "./types.ts";

/** Issue is a problem the compiler found in a subject's content. */
export interface Issue {
  readonly severity: "error" | "warning";
  /** path locates the issue, such as "topic add-integers › kp same-sign". */
  readonly path: string;
  readonly message: string;
}

/** WeightedEdge is an encompassing edge in the compiled graph. */
export interface WeightedEdge {
  readonly topic: string;
  readonly weight: number;
}

/** GraphKnowledgePoint is what the engine needs of a knowledge point. */
export interface GraphKnowledgePoint {
  readonly id: string;
  readonly keyPrerequisites: readonly string[];
}

/** GraphTopic is what the engine needs of a topic. */
export interface GraphTopic {
  readonly id: string;
  readonly prerequisites: readonly string[];
  readonly encompasses: readonly WeightedEdge[];
  readonly xp: number;
  readonly knowledgePoints: readonly GraphKnowledgePoint[];
  /** diagnosticKp is the index of the knowledge point the diagnostic asks. */
  readonly diagnosticKp: number;
  /** judged tells that the topic is judged by a model (TopicDef.criteria): each knowledge point passes with one text. */
  readonly judged?: boolean;
  /** essay tells that the topic is an essay (TopicDef.essay). */
  readonly essay?: boolean;
  /** spoken is the language a spoken topic is answered in (TopicDef.spoken). */
  readonly spoken?: string;
  /** verbatim says a spoken topic is heard with its errors kept (TopicDef.verbatim). */
  readonly verbatim?: boolean;
}

/** GraphPassage is what the engine needs of a passage. */
export interface GraphPassage {
  readonly id: string;
  /** unit is the id of its reading unit. */
  readonly unit: string;
  /** previous is the passage before it in the unit, which is read first. */
  readonly previous?: string;
  /** topics are the topics a reader must know, with how much the passage practices each. */
  readonly topics: readonly WeightedEdge[];
  /** words counts its running words. */
  readonly words: number;
  /** wordsByTopic counts the running words each topic teaches; the other words are assumed or explained by the passage. */
  readonly wordsByTopic: Readonly<Record<string, number>>;
  readonly xp: number;
  readonly questions: number;
}

/** Graph is a subject's compiled knowledge graph: plain data, no functions. */
export interface Graph {
  readonly subject: string;
  readonly topics: ReadonlyMap<string, GraphTopic>;
  /** order lists every topic after its prerequisites (a topological order, stable by definition order). */
  readonly order: readonly string[];
  /** dependents are the direct post-requisites of each topic. */
  readonly dependents: ReadonlyMap<string, readonly string[]>;
  /** encompassedBy are the topics that encompass each topic, with their weights. */
  readonly encompassedBy: ReadonlyMap<string, readonly WeightedEdge[]>;
  /** ancestors are every topic reachable through prerequisites, excluding the topic itself. */
  readonly ancestors: ReadonlyMap<string, ReadonlySet<string>>;
  /** passages are the subject's passages, in reading order. */
  readonly passages: ReadonlyMap<string, GraphPassage>;
}

/** CompiledCourse is a course with its derived sets. */
export interface CompiledCourse {
  readonly def: CourseDef;
  /** topics are the course's topics in display order. */
  readonly topics: readonly string[];
  readonly masteryFloor: ReadonlySet<string>;
  /** foundations are the ancestors of course topics, and the topics its passages need with their ancestors, outside the course and its floor. */
  readonly foundations: readonly string[];
}

/** PricedTopic is a topic with its XP. */
export type PricedTopic = TopicDef & { readonly xp: number };

/** CompiledSubject is a subject whose content passed the compiler's checks. */
export interface CompiledSubject {
  readonly def: SubjectDef;
  readonly graph: Graph;
  /** topics are the subject's topics, each with its XP: the one given in tests, else its standard minutes. */
  readonly topics: ReadonlyMap<string, PricedTopic>;
  readonly courses: ReadonlyMap<string, CompiledCourse>;
  readonly checkers: CheckerRegistry;
  readonly warnings: readonly Issue[];
  /** items are the subject's items by id, in the order declared; itemsOf lists each topic's, those a face of which it teaches. */
  readonly items: ReadonlyMap<string, ItemDef>;
  readonly itemsOf: ReadonlyMap<string, readonly ItemDef[]>;
}

/** CompileError reports every error the compiler found. */
export class CompileError extends Error {
  readonly issues: readonly Issue[];

  constructor(issues: readonly Issue[]) {
    super(`content has ${issues.filter((i) => i.severity === "error").length} error(s):\n${issues.map(formatIssue).join("\n")}`);
    this.name = "CompileError";
    this.issues = issues;
  }
}

/** formatIssue renders an issue on one line. */
export function formatIssue(issue: Issue): string {
  return `${issue.severity}: ${issue.path}: ${issue.message}`;
}

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** MAX_CONVERSATION_MINUTES is the longest a conversation may be planned for, below the voice service's limit of a session. */
export const MAX_CONVERSATION_MINUTES = 15;

/**
 * compileSubject checks a subject's content and builds its graph. It throws a
 * CompileError when any error is found; warnings are kept on the result.
 */
export function compileSubject(def: SubjectDef): CompiledSubject {
  const issues: Issue[] = [];
  const error = (path: string, message: string) => issues.push({ severity: "error", path, message });
  const warn = (path: string, message: string) => issues.push({ severity: "warning", path, message });
  const text = (path: string, value: Text | undefined) => {
    if (!isText(value)) {
      error(path, "text must be non-empty in every locale");
      return;
    }
    const say = sayIssue(value);
    if (say) error(path, say);
  };

  if (!idPattern.test(def.id)) error(`subject ${def.id}`, "id must be kebab case");
  text(`subject ${def.id} › title`, def.title);
  if ([...def.mark].length < 1 || [...def.mark].length > 2) error(`subject ${def.id} › mark`, "mark must be one or two characters");
  if (!(def.hue >= 0 && def.hue < 360)) error(`subject ${def.id} › hue`, "hue must be at least 0 and below 360");

  let checkers: CheckerRegistry | undefined;
  try {
    checkers = new CheckerRegistry(def.checkers);
  } catch (e) {
    error(`subject ${def.id}`, (e as Error).message);
  }

  if (def.calculator && !(CALCULATOR_KINDS as readonly string[]).includes(def.calculator))
    error(`subject ${def.id}`, `unknown calculator ${def.calculator}`);

  // References.
  const referenceIds = new Set<string>();
  for (const ref of def.references ?? []) {
    const path = `reference ${ref.id}`;
    if (!idPattern.test(ref.id)) error(path, "id must be kebab case");
    if (referenceIds.has(ref.id)) error(path, "duplicate reference id");
    referenceIds.add(ref.id);
    text(`${path} › title`, ref.title);
    text(`${path} › body`, ref.body);
  }

  // Strands.
  const strands = new Set<string>();
  for (const strand of def.strands ?? []) {
    const path = `strand ${strand.id}`;
    if (!idPattern.test(strand.id)) error(path, "id must be kebab case");
    if (strands.has(strand.id)) error(path, "duplicate strand id");
    strands.add(strand.id);
    text(`${path} › title`, strand.title);
  }

  // Topics, their texts and knowledge points.
  const topics = new Map<string, TopicDef>();
  const criteria = new Map<string, CriterionSpec>();
  for (const topic of def.topics) {
    const path = `topic ${topic.id}`;
    if (!idPattern.test(topic.id)) error(path, "id must be kebab case");
    if (topics.has(topic.id)) error(path, "duplicate topic id");
    topics.set(topic.id, topic);
    text(`${path} › title`, topic.title);
    text(`${path} › summary`, topic.summary);
    if (def.strands === undefined) {
      if (topic.strand !== undefined) error(path, `strand ${topic.strand} is given but the subject declares no strands`);
    } else if (topic.strand === undefined) error(path, "a topic needs a strand");
    else if (!strands.has(topic.strand)) error(path, `strand ${topic.strand} does not exist`);
    if (topic.xp !== undefined && !(Number.isFinite(topic.xp) && topic.xp > 0)) error(path, `xp must be positive, got ${topic.xp}`);
    if (topic.knowledgePoints.length === 0) error(path, "a topic needs at least one knowledge point");
    if (topic.intro !== undefined) {
      text(`${path} › intro`, topic.intro);
      for (const drawn of topic.introFigures ?? []) {
        const issue = figureIssue(drawn);
        if (issue) error(path, issue);
      }
      const placed = placementIssue("intro", topic.intro, topic.introFigures ?? []);
      if (placed) error(path, placed);
    } else if (topic.introFigures !== undefined) error(path, "introFigures need an intro");
    const kpIds = new Set<string>();
    for (const kp of topic.knowledgePoints) {
      const kpPath = `${path} › kp ${kp.id}`;
      if (!idPattern.test(kp.id)) error(kpPath, "id must be kebab case");
      if (kpIds.has(kp.id)) error(kpPath, "duplicate knowledge point id");
      kpIds.add(kp.id);
      text(`${kpPath} › title`, kp.title);
      text(`${kpPath} › explanation`, kp.explanation);
      const figure = kp.figure && figureIssue(kp.figure);
      if (figure) error(kpPath, figure);
      for (const drawn of kp.figures ?? []) {
        const issue = figureIssue(drawn);
        if (issue) error(kpPath, issue);
      }
      const placed = placementIssue("explanation", kp.explanation, kp.figures ?? []);
      if (placed) error(kpPath, placed);
      if (typeof kp.generate !== "function") error(kpPath, "generate must be a function");
      if (kp.tiered !== undefined && typeof kp.tiered !== "boolean") error(kpPath, "tiered must be true or false");
    }
    if (topic.diagnostic !== undefined && !kpIds.has(topic.diagnostic))
      error(path, `diagnostic knowledge point ${topic.diagnostic} does not exist`);
    if (topic.spoken !== undefined && !/^[a-z]{2}(-[A-Z]{2})?$/.test(topic.spoken))
      error(path, "spoken must be a language tag such as en-US");
    if (topic.spoken && topic.essay) error(path, "an essay is written, not spoken");
    if (topic.verbatim && topic.criteria) error(path, "a talk is judged on what it says, not heard verbatim");
    if (topic.verbatim && !topic.spoken) error(path, "only a spoken topic is heard verbatim");
    if (topic.essay) {
      if (!topic.criteria) error(path, "an essay must be judged by a model");
      if (topic.knowledgePoints.length !== 1) error(path, "an essay has one knowledge point");
    }
    if (topic.criteria) {
      if (topic.criteria.length === 0) error(path, "a judged topic needs at least one criterion");
      const own = new Set<string>();
      for (const c of topic.criteria) {
        const cPath = `${path} › criterion ${c.id}`;
        if (!idPattern.test(c.id)) error(cPath, "id must be kebab case");
        if (own.has(c.id)) error(cPath, "duplicate criterion");
        own.add(c.id);
        if (!/^[a-z0-9.-]{1,16}$/.test(c.version)) error(cPath, "version must be a short token");
        if (!c.question.trim().endsWith("?")) error(cPath, "the question must be a yes-or-no question");
        if (!idPattern.test(c.judge)) error(cPath, "judge must be kebab case");
        const before = criteria.get(c.id);
        if (
          before &&
          (before.version !== c.version ||
            before.question !== c.question ||
            before.quoteWhenMet !== c.quoteWhenMet ||
            before.judge !== c.judge)
        )
          error(cPath, "a criterion shared by topics must be the same in each; change its id or version");
        criteria.set(c.id, c);
      }
    }
  }

  // Prerequisite edges.
  for (const topic of def.topics) {
    const path = `topic ${topic.id}`;
    const seen = new Set<string>();
    for (const p of topic.prerequisites) {
      if (p === topic.id) error(path, "a topic cannot be its own prerequisite");
      else if (!topics.has(p)) error(path, `prerequisite ${p} does not exist`);
      if (seen.has(p)) error(path, `duplicate prerequisite ${p}`);
      seen.add(p);
      if (!topic.criteria && topics.get(p)?.criteria)
        error(path, `prerequisite ${p} is judged by a model, so a topic that is not cannot depend on it`);
      if (!topic.spoken && topics.get(p)?.spoken) error(path, `prerequisite ${p} is spoken, so a topic that is not cannot depend on it`);
    }
  }

  const order = topologicalOrder(def.topics, topics, (t) => t.prerequisites);
  if (!order.ok) {
    error(`subject ${def.id}`, `prerequisite cycle: ${order.cycle.join(" → ")}`);
    throw new CompileError(issues);
  }

  const ancestors = new Map<string, Set<string>>();
  for (const id of order.order) {
    const set = new Set<string>();
    for (const p of topics.get(id)!.prerequisites) {
      set.add(p);
      for (const a of ancestors.get(p) ?? []) set.add(a);
    }
    ancestors.set(id, set);
  }

  // Encompassing edges and key prerequisites.
  for (const topic of def.topics) {
    const path = `topic ${topic.id}`;
    const anc = ancestors.get(topic.id) ?? new Set<string>();
    const seen = new Set<string>();
    for (const e of topic.encompasses) {
      if (e.topic === topic.id) error(path, "a topic cannot encompass itself");
      else if (!topics.has(e.topic)) error(path, `encompassed topic ${e.topic} does not exist`);
      else if (!e.nonAncestor && !anc.has(e.topic))
        error(path, `encompassed topic ${e.topic} is not an ancestor; mark it nonAncestor if intended`);
      if (!(Number.isFinite(e.weight) && e.weight > 0 && e.weight <= 1))
        error(path, `encompassing weight of ${e.topic} must be in (0, 1], got ${e.weight}`);
      if (seen.has(e.topic)) error(path, `duplicate encompassing of ${e.topic}`);
      seen.add(e.topic);
      if (!topic.criteria && topics.get(e.topic)?.criteria)
        error(path, `encompassed topic ${e.topic} is judged by a model, so a topic that is not cannot encompass it`);
      if (topics.get(e.topic)?.essay) error(path, `encompassed topic ${e.topic} is an essay, which is never repeated`);
      if (!topic.spoken && topics.get(e.topic)?.spoken)
        error(path, `encompassed topic ${e.topic} is spoken, so a topic that is not cannot encompass it`);
    }
    for (const kp of topic.knowledgePoints) {
      for (const k of kp.keyPrerequisites ?? []) {
        if (!topics.has(k)) error(`${path} › kp ${kp.id}`, `key prerequisite ${k} does not exist`);
        else if (!anc.has(k)) error(`${path} › kp ${kp.id}`, `key prerequisite ${k} is not an ancestor of the topic`);
      }
    }
    // A direct prerequisite already implied by another one adds nothing to the frontier.
    for (const p of topic.prerequisites) {
      if (topic.prerequisites.some((q) => q !== p && ancestors.get(q)?.has(p)))
        warn(path, `prerequisite ${p} is implied by another prerequisite`);
    }
  }
  const encompassingOrder = topologicalOrder(def.topics, topics, (t) => t.encompasses.map((e) => e.topic));
  if (!encompassingOrder.ok) error(`subject ${def.id}`, `encompassing cycle: ${encompassingOrder.cycle.join(" → ")}`);

  // The lexicon and the passages.
  const lexicon = lexiconIndex(def.lexicon ?? []);
  const spellings = new Set<string>();
  for (const entry of def.lexicon ?? []) {
    const path = `lexicon ${entry.word}`;
    if (entry.topic !== undefined && !topics.has(entry.topic)) error(path, `topic ${entry.topic} does not exist`);
    for (const form of [entry.word, ...(entry.forms ?? [])]) {
      const spelling = form.toLowerCase();
      if (spellings.has(spelling)) error(path, `the spelling ${spelling} appears twice in the lexicon`);
      spellings.add(spelling);
    }
  }
  const pricedBy = pricingCourses(def);
  const units = new Set<string>();
  const graphPassages = new Map<string, GraphPassage>();
  for (const unit of def.reading ?? []) {
    const unitPath = `reading unit ${unit.id}`;
    if (!idPattern.test(unit.id)) error(unitPath, "id must be kebab case");
    if (units.has(unit.id)) error(unitPath, "duplicate reading unit id");
    units.add(unit.id);
    text(`${unitPath} › title`, unit.title);
    if (unit.passages.length === 0) error(unitPath, "a reading unit needs at least one passage");
    unit.passages.forEach((passage, position) => {
      const path = `passage ${passage.id}`;
      if (!idPattern.test(passage.id)) error(path, "id must be kebab case");
      if (topics.has(passage.id) || graphPassages.has(passage.id)) error(path, "the id is already used by a topic or a passage");
      text(`${path} › title`, passage.title);
      if (passage.accent) text(`${path} › accent`, passage.accent);
      if (passage.xp !== undefined && !(Number.isFinite(passage.xp) && passage.xp > 0))
        error(path, `xp must be positive, got ${passage.xp}`);
      const known = [...(passage.names ?? []), ...(passage.glossed ?? [])];
      const words = def.words ? def.words(passage.body, known) : bodyWords(passage.body);
      if (words.length === 0) error(path, "a passage needs a body");
      const outside = new Set(known.map((w) => w.toLowerCase()));
      const wordsByTopic: Record<string, number> = {};
      const unlisted = new Set<string>();
      for (const running of words) {
        const word = running.toLowerCase();
        if (outside.has(word)) continue;
        const entry = lexicon.get(word);
        if (!entry) unlisted.add(word);
        else if (entry.topic !== undefined) wordsByTopic[entry.topic] = (wordsByTopic[entry.topic] ?? 0) + 1;
      }
      if (unlisted.size > 0) error(path, `words outside the lexicon: ${[...unlisted].join(", ")}`);
      for (const e of passage.topics) {
        if (!topics.has(e.topic)) error(path, `topic ${e.topic} does not exist`);
        if (!(Number.isFinite(e.weight) && e.weight > 0 && e.weight <= 1))
          error(path, `weight of ${e.topic} must be in (0, 1], got ${e.weight}`);
      }
      if (passage.questions.length === 0) error(path, "a passage needs at least one question");
      passage.questions.forEach((q, i) => {
        const qPath = `${path} › question ${i + 1}`;
        text(`${qPath} › prompt`, q.prompt);
        text(`${qPath} › right`, q.right);
        text(`${qPath} › solution`, q.solution);
        if (q.wrong.length === 0) error(qPath, "a question needs at least one wrong option");
        for (const wrong of q.wrong) text(`${qPath} › wrong`, wrong);
        if (q.why !== undefined && q.why.length !== q.wrong.length) error(qPath, "a question needs one reason for each wrong option");
        for (const why of q.why ?? []) text(`${qPath} › why`, why);
      });
      const previous = unit.passages[position - 1]?.id;
      graphPassages.set(passage.id, {
        id: passage.id,
        unit: unit.id,
        ...(previous !== undefined && { previous }),
        topics: passage.topics.map((e) => ({ topic: e.topic, weight: e.weight })),
        words: words.length,
        wordsByTopic,
        xp: passage.xp ?? def.prices?.[passage.id] ?? passageXp(passage, pricingOptions(pricedBy.get(passage.id))),
        questions: passage.questions.length,
      });
    });
  }

  // Conversations.
  const conversations = new Set<string>();
  for (const c of def.conversations ?? []) {
    const path = `conversation ${c.id}`;
    if (!idPattern.test(c.id)) error(path, "id must be kebab case");
    if (conversations.has(c.id)) error(path, "duplicate conversation id");
    if (c.spoken !== undefined && !/^[a-z]{2}(-[A-Z]{2})?$/.test(c.spoken)) error(path, "spoken must be a language tag such as en-US");
    conversations.add(c.id);
    if (!idPattern.test(c.tutor)) error(path, "tutor must be kebab case");
    text(`${path} › title`, c.title);
    text(`${path} › task`, c.task);
    if (c.scenario.trim() === "") error(path, "a conversation needs a scenario");
    if (c.opening.trim() === "") error(path, "a conversation needs an opening line");
    if (!(Number.isInteger(c.minutes) && c.minutes >= 1 && c.minutes <= MAX_CONVERSATION_MINUTES))
      error(path, `minutes must be a whole number from 1 to ${MAX_CONVERSATION_MINUTES}, got ${c.minutes}`);
    if (c.criteria) {
      if (c.criteria.length === 0) error(path, "a judged conversation needs at least one criterion");
      if (!c.goals?.length || c.goals.some((g) => g.trim() === "")) error(path, "a judged conversation needs its goals");
      const own = new Set<string>();
      for (const x of c.criteria) {
        const cPath = `${path} › criterion ${x.id}`;
        if (!idPattern.test(x.id)) error(cPath, "id must be kebab case");
        if (own.has(x.id)) error(cPath, "duplicate criterion");
        own.add(x.id);
        if (!/^[a-z0-9.-]{1,16}$/.test(x.version)) error(cPath, "version must be a short token");
        if (!x.question.trim().endsWith("?")) error(cPath, "the question must be a yes-or-no question");
        if (!idPattern.test(x.judge)) error(cPath, "judge must be kebab case");
        const before = criteria.get(x.id);
        if (
          before &&
          (before.version !== x.version ||
            before.question !== x.question ||
            before.quoteWhenMet !== x.quoteWhenMet ||
            before.judge !== x.judge)
        )
          error(cPath, "a criterion shared by topics or conversations must be the same in each; change its id or version");
        criteria.set(x.id, x);
      }
    }
    if (c.language && (c.language.length === 0 || c.language.some((w) => w.trim() === "")))
      error(path, "language lists the unit's words and patterns, none of them empty");
  }

  // Courses.
  const courses = new Map<string, CompiledCourse>();
  for (const course of def.courses) {
    const path = `course ${course.id}`;
    if (!idPattern.test(course.id)) error(path, "id must be kebab case");
    if (courses.has(course.id)) error(path, "duplicate course id");
    text(`${path} › title`, course.title);
    text(`${path} › description`, course.description);
    if (course.pace !== undefined && !(Number.isFinite(course.pace) && course.pace >= 1))
      error(path, `pace must be at least 1, got ${course.pace}`);
    const list: string[] = [];
    const position = new Map<string, number>();
    course.units.forEach((unit, u) => {
      text(`${path} › unit ${u + 1} › title`, unit.title);
      if (unit.modules.length === 0) error(`${path} › unit ${u + 1}`, "a unit needs at least one module");
      unit.modules.forEach((mod, m) => {
        text(`${path} › unit ${u + 1} › module ${m + 1} › title`, mod.title);
        if (mod.topics.length === 0) error(`${path} › unit ${u + 1} › module ${m + 1}`, "a module needs at least one topic");
        for (const id of mod.topics) {
          if (!topics.has(id)) error(path, `topic ${id} does not exist`);
          else if (position.has(id)) error(path, `topic ${id} appears twice`);
          else {
            position.set(id, list.length);
            list.push(id);
          }
        }
      });
    });
    for (const unit of course.reading ?? []) if (!units.has(unit)) error(path, `reading unit ${unit} does not exist`);
    const closing = new Set<string>();
    course.units.forEach((unit, u) => {
      for (const r of unit.reading ?? [])
        if (!(course.reading ?? []).includes(r)) error(`${path} › unit ${u + 1}`, `reading unit ${r} is not offered by the course`);
      if (unit.conversation !== undefined) {
        if (!(course.conversations ?? []).includes(unit.conversation))
          error(`${path} › unit ${u + 1}`, `conversation ${unit.conversation} is not offered by the course`);
        if (closing.has(unit.conversation)) error(`${path} › unit ${u + 1}`, `conversation ${unit.conversation} closes two units`);
        closing.add(unit.conversation);
      }
    });
    for (const id of course.conversations ?? []) if (!conversations.has(id)) error(path, `conversation ${id} does not exist`);
    if (new Set(course.conversations).size !== (course.conversations ?? []).length) error(path, "a conversation appears twice");
    const floor = new Set(course.masteryFloor ?? []);
    for (const f of floor) {
      if (!topics.has(f)) error(path, `mastery floor topic ${f} does not exist`);
      if (position.has(f)) error(path, `mastery floor topic ${f} is in the course`);
    }
    for (const id of list) {
      for (const p of topics.get(id)?.prerequisites ?? []) {
        const pp = position.get(p);
        if (pp !== undefined && pp > position.get(id)!) error(path, `topic ${id} comes before its prerequisite ${p}`);
      }
    }
    const foundations = new Set<string>();
    const found = (a: string) => {
      if (!position.has(a) && !floor.has(a) && ![...floor].some((f) => ancestors.get(f)?.has(a))) foundations.add(a);
    };
    for (const id of list) for (const a of ancestors.get(id) ?? []) found(a);
    // A passage is offered once its topics and the topics that teach its words are known, so they and their ancestors
    // are foundations too: a learner who starts with this course is placed on them or taught them.
    const reading = new Set(course.reading ?? []);
    for (const p of graphPassages.values()) {
      if (!reading.has(p.unit)) continue;
      for (const t of [...p.topics.map((e) => e.topic), ...Object.keys(p.wordsByTopic)])
        for (const a of [t, ...(ancestors.get(t) ?? [])]) found(a);
    }
    for (const r of course.requires ?? []) {
      if (r.subject === def.id) error(path, `requires ${r.course} of its own subject: use buildsOn`);
      else if (!idPattern.test(r.subject) || !idPattern.test(r.course)) error(path, `requires ${r.subject}/${r.course}, not kebab case`);
    }
    if (new Set((course.requires ?? []).map((r) => `${r.subject}/${r.course}`)).size !== (course.requires ?? []).length)
      error(path, "requires a course twice");
    for (const ref of course.references ?? []) if (!referenceIds.has(ref)) error(path, `unknown reference ${ref}`);
    if (new Set(course.references ?? []).size !== (course.references ?? []).length) error(path, "lists a reference twice");
    if (course.calculator && !(CALCULATOR_KINDS as readonly string[]).includes(course.calculator))
      error(path, `unknown calculator ${course.calculator}`);
    for (const before of course.buildsOn ?? []) {
      if (before === course.id) error(path, "a course cannot build on itself");
      else if (!def.courses.some((c) => c.id === before)) error(path, `builds on unknown course ${before}`);
    }
    courses.set(course.id, {
      def: course,
      topics: list,
      masteryFloor: floor,
      foundations: order.order.filter((id) => foundations.has(id)),
    });
  }

  const cycle = courseCycle(def.courses);
  if (cycle) error(`subject ${def.id}`, `courses build on each other: ${cycle.join(" → ")}`);

  const sequenceIds = new Set<string>();
  for (const sequence of def.sequences ?? []) {
    const path = `sequence ${sequence.id}`;
    if (!idPattern.test(sequence.id)) error(path, "id must be kebab case");
    if (sequenceIds.has(sequence.id)) error(path, "duplicate sequence id");
    sequenceIds.add(sequence.id);
    text(`${path} › title`, sequence.title);
    if (sequence.courses.length < 2) error(path, "a sequence has at least two courses");
    if (new Set(sequence.courses).size !== sequence.courses.length) error(path, "a sequence lists a course twice");
    const fallback = sequence.fallback;
    if (fallback !== undefined) {
      if (!sequence.fast) error(path, "a fallback needs a fast sequence");
      const other = (def.sequences ?? []).find((s) => s.id === fallback);
      if (!other || other.id === sequence.id) error(path, `unknown fallback ${fallback}`);
      else {
        // Fallbacks may chain, from the fastest sequence down, but never back to one passed on the way.
        const seen = [sequence.id];
        let at: SequenceDef | undefined = other;
        while (at) {
          if (seen.includes(at.id)) {
            error(path, `fallbacks go round: ${[...seen, at.id].join(" → ")}`);
            break;
          }
          seen.push(at.id);
          const below: string | undefined = at.fallback;
          at = (def.sequences ?? []).find((d) => d.id === below);
        }
      }
    }
    sequence.courses.forEach((id, i) => {
      const c = def.courses.find((d) => d.id === id);
      const before = sequence.courses[i - 1];
      if (!c) error(path, `unknown course ${id}`);
      else if (before !== undefined && !(c.buildsOn ?? []).includes(before)) error(path, `course ${id} does not build on ${before}`);
    });
  }

  // Items kept by heart: each face names a knowledge point, and its seeds lie within its period.
  const items = new Map<string, ItemDef>();
  const itemsOf = new Map<string, ItemDef[]>();
  for (const item of def.items?.() ?? []) {
    const path = `item ${item.id}`;
    if (!idPattern.test(item.id)) error(path, "id must be kebab case");
    if (items.has(item.id)) error(path, "duplicate item id");
    items.set(item.id, item);
    if (!ITEM_KINDS.includes(item.kind)) error(path, `unknown kind ${item.kind}`);
    if (item.card.text.trim() === "") error(path, "an item needs its text");
    if (item.card.gloss !== undefined) text(`${path} › gloss`, item.card.gloss);
    if (item.card.details !== undefined) text(`${path} › details`, item.card.details);
    if (item.faces.length === 0) error(path, "an item needs at least one face");
    const seen = new Set<string>();
    for (const f of item.faces) {
      const fPath = `${path} › ${f.face}`;
      if (!FACES.includes(f.face)) error(fPath, "unknown face");
      if (seen.has(`${f.face} ${f.topic}`)) error(fPath, "a topic gives an item at most one of each face");
      seen.add(`${f.face} ${f.topic}`);
      const topic = topics.get(f.topic);
      if (!topic) error(fPath, `topic ${f.topic} does not exist`);
      else if (!topic.knowledgePoints.some((k) => k.id === f.kp)) error(fPath, `topic ${f.topic} has no knowledge point ${f.kp}`);
      if (f.period !== undefined && f.seeds === undefined) error(fPath, "a period needs seeds");
      if (f.period !== undefined && !(Number.isInteger(f.period) && f.period > 0)) error(fPath, "period must be a positive integer");
      if (f.seeds !== undefined) {
        if (f.seeds.length === 0) error(fPath, "seeds must not be empty");
        if (f.seeds.some((s) => !Number.isInteger(s) || s < 0)) error(fPath, "every seed must be a non-negative integer");
        if (f.period !== undefined && f.seeds.some((s) => s >= f.period!)) error(fPath, "every seed must lie below the period");
      }
      if (f.questions !== undefined && !(Number.isInteger(f.questions) && f.questions > 0))
        error(fPath, "questions must be a positive integer");
      if (f.inOrder && (f.seeds === undefined || (f.questions ?? 1) > f.seeds.length)) error(fPath, "questions in order need a seed each");
      if (topic && !itemsOf.get(f.topic)?.includes(item)) itemsOf.set(f.topic, [...(itemsOf.get(f.topic) ?? []), item]);
    }
  }

  // Prices: the one given, which only tests give (handPriced), else the subject's prices, or else the standard minutes,
  // read in the locale and at the pace of the first course that has it.
  const priced = new Map<string, PricedTopic>();
  for (const topic of topics.values()) {
    if (topic.xp !== undefined) {
      priced.set(topic.id, { ...topic, xp: topic.xp });
      continue;
    }
    const kept = def.prices?.[topic.id];
    if (kept !== undefined) {
      priced.set(topic.id, { ...topic, xp: kept });
      continue;
    }
    const course = pricedBy.get(topic.id);
    try {
      priced.set(topic.id, { ...topic, xp: standardXp(topic, pricingOptions(course)) });
    } catch (e) {
      error(`topic ${topic.id}`, `pricing failed: ${(e as Error).message}`);
    }
  }

  if (issues.some((i) => i.severity === "error")) throw new CompileError(issues);

  const dependents = new Map<string, string[]>(order.order.map((id) => [id, []]));
  const encompassedBy = new Map<string, WeightedEdge[]>(order.order.map((id) => [id, []]));
  const graphTopics = new Map<string, GraphTopic>();
  for (const id of order.order) {
    const topic = priced.get(id)!;
    for (const p of topic.prerequisites) dependents.get(p)!.push(id);
    for (const e of topic.encompasses) encompassedBy.get(e.topic)!.push({ topic: id, weight: e.weight });
    graphTopics.set(id, {
      id,
      prerequisites: topic.prerequisites,
      encompasses: topic.encompasses.map((e) => ({ topic: e.topic, weight: e.weight })),
      xp: topic.xp,
      knowledgePoints: topic.knowledgePoints.map((kp: KnowledgePointDef) => ({ id: kp.id, keyPrerequisites: kp.keyPrerequisites ?? [] })),
      diagnosticKp:
        topic.diagnostic === undefined
          ? topic.knowledgePoints.length - 1
          : topic.knowledgePoints.findIndex((kp) => kp.id === topic.diagnostic),
      ...(topic.criteria && { judged: true }),
      ...(topic.essay && { essay: true }),
      ...(topic.spoken && { spoken: topic.spoken }),
      ...(topic.verbatim && { verbatim: true }),
    });
  }

  return {
    def,
    graph: { subject: def.id, topics: graphTopics, order: order.order, dependents, encompassedBy, ancestors, passages: graphPassages },
    topics: priced,
    courses,
    checkers: checkers!,
    warnings: issues.filter((i) => i.severity === "warning"),
    items,
    itemsOf,
  };
}

/**
 * requirementIssues checks that the courses of other subjects each course requires exist among the given subjects,
 * which are all the subjects served together; a course of one subject cannot be checked by compileSubject alone.
 */
export function requirementIssues(subjects: readonly CompiledSubject[]): Issue[] {
  const issues: Issue[] = [];
  const byId = new Map(subjects.map((s) => [s.def.id, s]));
  for (const subject of subjects)
    for (const course of subject.def.courses)
      for (const r of course.requires ?? []) {
        const other = byId.get(r.subject);
        if (!other)
          issues.push({ severity: "error", path: `course ${course.id}`, message: `requires a course of unknown subject ${r.subject}` });
        else if (!other.courses.has(r.course))
          issues.push({ severity: "error", path: `course ${course.id}`, message: `requires unknown course ${r.subject}/${r.course}` });
      }
  return issues;
}

/** courseCycle finds courses that build on each other in a circle, through buildsOn. */
function courseCycle(courses: readonly CourseDef[]): string[] | undefined {
  const byId = new Map(courses.map((c) => [c.id, c]));
  const state = new Map<string, "visiting" | "done">();
  const stack: string[] = [];
  const visit = (id: string): string[] | undefined => {
    if (state.get(id) === "done") return undefined;
    if (state.get(id) === "visiting") return [...stack.slice(stack.indexOf(id)), id];
    state.set(id, "visiting");
    stack.push(id);
    for (const before of byId.get(id)?.buildsOn ?? []) {
      if (before === id || !byId.has(before)) continue;
      const cycle = visit(before);
      if (cycle) return cycle;
    }
    stack.pop();
    state.set(id, "done");
    return undefined;
  };
  for (const c of courses) {
    const cycle = visit(c.id);
    if (cycle) return cycle;
  }
  return undefined;
}

type OrderResult = { ok: true; order: string[] } | { ok: false; cycle: string[] };

/** topologicalOrder orders topics after the topics edges points to, keeping definition order where free. */
function topologicalOrder(
  list: readonly TopicDef[],
  topics: ReadonlyMap<string, TopicDef>,
  edges: (t: TopicDef) => readonly string[],
): OrderResult {
  const state = new Map<string, "visiting" | "done">();
  const order: string[] = [];
  const stack: string[] = [];
  const visit = (id: string): string[] | undefined => {
    const s = state.get(id);
    if (s === "done") return undefined;
    if (s === "visiting") return [...stack.slice(stack.indexOf(id)), id];
    state.set(id, "visiting");
    stack.push(id);
    const topic = topics.get(id);
    for (const next of topic ? edges(topic) : []) {
      if (!topics.has(next)) continue;
      const cycle = visit(next);
      if (cycle) return cycle;
    }
    stack.pop();
    state.set(id, "done");
    order.push(id);
    return undefined;
  };
  for (const t of list) {
    const cycle = visit(t.id);
    if (cycle) return { ok: false, cycle };
  }
  return { ok: true, order };
}

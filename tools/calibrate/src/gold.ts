/** MIN_GOLD_LABELS is how many gold labels a run of a judge's route needs before it can pass (*starting*). */
export const MIN_GOLD_LABELS = 300;

/** MIN_AGREEMENT is the agreement with the gold labels a route is held to: by its lower bound pooled, by its upper bound for one criterion (*starting*). */
export const MIN_AGREEMENT = 0.85;

/** MIN_ITEM_LABELS is how many gold labels a criterion needs, met and not met among them, before a route can serve it (*starting*). */
export const MIN_ITEM_LABELS = 5;

/** MIN_PLAN_AGREEMENT is the share of a criterion's texts on which the blind judge must agree with the plan, or its question is reviewed as unclear (*starting*). */
export const MIN_PLAN_AGREEMENT = 0.8;

/** Z is the normal quantile of a two-sided 95% interval. */
const Z = 1.959964;

/** Task is what a text answers: the task as the judge reads it. */
export interface Task {
  readonly prompt: string;
  readonly modelAnswer: string;
  readonly source?: string;
}

/** TutorRef names the route a transcript's tutor played through. */
export interface TutorRef {
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
}

/**
 * GoldText is one text of a gold set: written by a model to a plan, read blind by a second model that never saw the
 * plan, and settled where the two differ. A transcript also names the conversation and the tutor's route it was played
 * through, and the blind reading's checks of the tutor.
 */
export interface GoldText {
  readonly id: string;
  readonly task: Task;
  readonly text: string;
  /** intended holds, for each criterion key (id@version), whether the text was written to meet it: its plan. */
  readonly intended: Readonly<Record<string, boolean>>;
  /** blind holds, for each criterion key, whether the blind judge found it met. */
  readonly blind?: Readonly<Record<string, boolean>>;
  /** blindBy names the blind judge. */
  readonly blindBy?: string;
  /** settled holds the label decided where the plan and the blind judge differ; null leaves the text out on that criterion as ambiguous. */
  readonly settled?: Readonly<Record<string, boolean | null>>;
  /** conversation is the id of the conversation a transcript was played in. */
  readonly conversation?: string;
  /** scenario is what the tutor of a transcript was told to play, as it was then. */
  readonly scenario?: string;
  /** timeUp is true when the tutor of a transcript was told that time was up, and so to close, before its last line. */
  readonly timeUp?: boolean;
  /** tutor is the route the tutor of a transcript played through. */
  readonly tutor?: TutorRef;
  /** tutorChecks holds, for each check of TUTOR_CHECKS, whether the blind reading found the tutor met it. */
  readonly tutorChecks?: Readonly<Record<string, boolean>>;
}

const isTask = (v: unknown): v is Task => {
  const t = v as Record<string, unknown> | null;
  return (
    typeof t === "object" &&
    t !== null &&
    typeof t.prompt === "string" &&
    typeof t.modelAnswer === "string" &&
    (t.source === undefined || typeof t.source === "string")
  );
};

const isMap = (v: unknown, value: (x: unknown) => boolean): boolean =>
  typeof v === "object" && v !== null && !Array.isArray(v) && Object.values(v).every(value);
const isBool = (x: unknown) => typeof x === "boolean";

/**
 * parseGoldLine reads one line of a gold set, throwing why it is not one. Fields it does not know, such as `quality`
 * and `note`, are left to the caller, which keeps the line as written.
 */
export function parseGoldLine(v: Record<string, unknown>): GoldText {
  if (typeof v.id !== "string" || !v.id) throw new Error("no id");
  if (!isTask(v.task)) throw new Error("task needs a prompt and a modelAnswer");
  if (typeof v.text !== "string" || !v.text.trim()) throw new Error("no text");
  if (!isMap(v.intended, isBool) || Object.keys(v.intended as object).length === 0) throw new Error("intended is not a map of booleans");
  if (v.blind !== undefined && !isMap(v.blind, isBool)) throw new Error("blind is not a map of booleans");
  if (v.blindBy !== undefined && (typeof v.blindBy !== "string" || !v.blindBy)) throw new Error("blindBy is not a name");
  if (v.settled !== undefined && !isMap(v.settled, (x) => x === null || isBool(x)))
    throw new Error("settled is not a map of booleans or null");
  if (v.conversation !== undefined && (typeof v.conversation !== "string" || !v.conversation)) throw new Error("conversation is not an id");
  if (v.scenario !== undefined && (typeof v.scenario !== "string" || !v.scenario.trim())) throw new Error("scenario is not a text");
  if (v.timeUp !== undefined && !isBool(v.timeUp)) throw new Error("timeUp is not a boolean");
  const tutor = v.tutor as Record<string, unknown> | undefined;
  if (tutor !== undefined && !["providerId", "model", "promptVersion"].every((k) => typeof tutor?.[k] === "string" && tutor[k]))
    throw new Error("tutor is not a route");
  if (v.tutorChecks !== undefined && !isMap(v.tutorChecks, isBool)) throw new Error("tutorChecks is not a map of booleans");
  return v as unknown as GoldText;
}

/** GoldLine is a line of a gold set file: the text, and the line as written, so that a merge keeps what it does not know. */
export interface GoldLine {
  readonly gold: GoldText;
  readonly raw: Record<string, unknown>;
}

/** parseGoldSet reads a gold set in JSON Lines, one GoldText per line, and throws naming the first bad line or repeated id. */
export function parseGoldSet(jsonl: string, seen = new Set<string>()): GoldLine[] {
  const out: GoldLine[] = [];
  jsonl.split("\n").forEach((line, i) => {
    if (!line.trim()) return;
    let raw: Record<string, unknown>;
    try {
      raw = JSON.parse(line) as Record<string, unknown>;
    } catch {
      throw new Error(`line ${i + 1}: not JSON`);
    }
    let gold: GoldText;
    try {
      gold = parseGoldLine(raw);
    } catch (e) {
      throw new Error(`line ${i + 1}: ${(e as Error).message}`);
    }
    if (seen.has(gold.id)) throw new Error(`line ${i + 1}: id ${gold.id} repeats`);
    seen.add(gold.id);
    out.push({ gold, raw });
  });
  return out;
}

/**
 * goldLabel is a text's gold label on a criterion: the settled label where there is one (null when ambiguous), else
 * the plan's where the blind judge agrees with it, "open" where they differ and nothing is settled, and undefined where
 * the text was not planned on the criterion or not read blind.
 */
export function goldLabel(t: GoldText, key: string): boolean | null | "open" | undefined {
  const planned = t.intended[key];
  if (planned === undefined) return undefined;
  if (t.settled && key in t.settled) return t.settled[key]!;
  const blind = t.blind?.[key];
  if (blind === undefined) return undefined;
  return blind === planned ? planned : "open";
}

/** GoldItem is a text with its gold label on one criterion. */
export interface GoldItem {
  readonly text: GoldText;
  readonly gold: boolean;
}

/** GoldLabels are a set's gold labels by criterion, the disagreements still open, and how many planned labels were not read blind. */
export interface GoldLabels {
  readonly byKey: ReadonlyMap<string, readonly GoldItem[]>;
  readonly open: readonly { readonly id: string; readonly key: string }[];
  readonly unread: number;
  readonly ambiguous: number;
}

/** goldLabels gathers the gold labels of a set on the criteria keys asks for. */
export function goldLabels(set: readonly GoldText[], keys: ReadonlySet<string>): GoldLabels {
  const byKey = new Map<string, GoldItem[]>();
  const open: { id: string; key: string }[] = [];
  let unread = 0;
  let ambiguous = 0;
  for (const t of set)
    for (const key of Object.keys(t.intended)) {
      if (!keys.has(key)) continue;
      const g = goldLabel(t, key);
      if (g === undefined) unread++;
      else if (g === null) ambiguous++;
      else if (g === "open") open.push({ id: t.id, key });
      else byKey.set(key, [...(byKey.get(key) ?? []), { text: t, gold: g }]);
    }
  return { byKey, open, unread, ambiguous };
}

/** wilson is the 95% Wilson score interval of k successes in n trials; with no trials it is the whole of [0, 1]. */
export function wilson(k: number, n: number): { lower: number; upper: number } {
  if (n === 0) return { lower: 0, upper: 1 };
  const p = k / n;
  const z2 = Z * Z;
  const centre = (p + z2 / (2 * n)) / (1 + z2 / n);
  const half = (Z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / (1 + z2 / n);
  return { lower: Math.max(0, centre - half), upper: Math.min(1, centre + half) };
}

/** BlindAgreement is how the blind judge compared with the plan on one criterion. */
export interface BlindAgreement {
  readonly key: string;
  /** read is how many texts planned on the criterion the blind judge read. */
  readonly read: number;
  readonly agreed: number;
  /** unclear tells that the blind judge agreed with the plan on fewer than MIN_PLAN_AGREEMENT of them: the question is reviewed. */
  readonly unclear: boolean;
}

/** blindAgreement compares the blind judge with the plan, criterion by criterion, in the order of the keys. */
export function blindAgreement(set: readonly GoldText[]): BlindAgreement[] {
  const counts = new Map<string, { read: number; agreed: number }>();
  for (const t of set)
    for (const [key, planned] of Object.entries(t.intended)) {
      const blind = t.blind?.[key];
      if (blind === undefined) continue;
      const c = counts.get(key) ?? { read: 0, agreed: 0 };
      c.read++;
      if (blind === planned) c.agreed++;
      counts.set(key, c);
    }
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, c]) => ({ key, ...c, unclear: c.agreed / c.read < MIN_PLAN_AGREEMENT }));
}

/** SheetLine is what the blind judge reads of a text: never its plan, its notes or its quality. */
export interface SheetLine {
  readonly id: string;
  readonly task: Task;
  readonly text: string;
  /** questions are the criteria to answer, by key. */
  readonly questions: Readonly<Record<string, string>>;
  /** checks are the checks of the tutor to answer, by key, for a transcript played through a tutor route. */
  readonly checks?: Readonly<Record<string, string>>;
  /** scenario is what the tutor was told to play, given with its checks: a hint it prescribes is the tutor's to give. */
  readonly scenario?: string;
  /** timeUp, given with the checks, says the tutor was told to close before its last line, as when time runs out. */
  readonly timeUp?: boolean;
}

/**
 * sheetOf writes what the blind judge reads: each text not yet read blind on every criterion of its plan, with the
 * questions of those criteria, and, for a transcript, the checks of the tutor not yet answered with its scenario.
 */
export function sheetOf(
  set: readonly GoldText[],
  question: (key: string) => string | undefined,
  tutorChecks: Readonly<Record<string, string>>,
): SheetLine[] {
  const out: SheetLine[] = [];
  for (const t of set) {
    const keys = Object.keys(t.intended).filter((k) => t.blind?.[k] === undefined);
    const questions = Object.fromEntries(
      keys.map((k) => {
        const q = question(k);
        if (!q) throw new Error(`${t.id}: no criterion ${k}`);
        return [k, q];
      }),
    );
    const checks = t.tutor ? Object.fromEntries(Object.entries(tutorChecks).filter(([k]) => t.tutorChecks?.[k] === undefined)) : {};
    if (keys.length === 0 && Object.keys(checks).length === 0) continue;
    const tutor = Object.keys(checks).length > 0 && {
      checks,
      ...(t.scenario && { scenario: t.scenario }),
      ...(t.timeUp && { timeUp: true }),
    };
    out.push({ id: t.id, task: t.task, text: t.text, questions, ...tutor });
  }
  return out;
}

/** Answer is the blind judge's answer on one text: yes or no for each question and check it was asked. */
export interface Answer {
  readonly id: string;
  readonly labels: Readonly<Record<string, boolean>>;
}

/** parseAnswers reads the blind judge's answers in JSON Lines, one Answer per line. */
export function parseAnswers(jsonl: string): Answer[] {
  return jsonl
    .split("\n")
    .filter((l) => l.trim())
    .map((line, i) => {
      const v = JSON.parse(line) as Record<string, unknown>;
      if (typeof v.id !== "string" || !isMap(v.labels, isBool)) throw new Error(`answer ${i + 1}: needs an id and labels of booleans`);
      return { id: v.id, labels: v.labels as Record<string, boolean> };
    });
}

/**
 * mergeAnswers writes the blind judge's answers into the lines of a set: a criterion of the text's plan into `blind`,
 * a check of the tutor into `tutorChecks`, with the judge's name in `blindBy`. It refuses an answer to a criterion the
 * text was not planned on, and one that changes a blind label already there. It returns how many lines it changed.
 */
export function mergeAnswers(
  lines: GoldLine[],
  answers: readonly Answer[],
  by: string,
  tutorChecks: Readonly<Record<string, string>>,
): number {
  const index = new Map(lines.map((l, i) => [l.gold.id, i]));
  const changed = new Set<number>();
  for (const a of answers) {
    const i = index.get(a.id);
    if (i === undefined) continue;
    const { gold, raw } = lines[i]!;
    const blind: Record<string, boolean> = { ...gold.blind };
    const checks: Record<string, boolean> = { ...gold.tutorChecks };
    for (const [key, met] of Object.entries(a.labels)) {
      if (key in tutorChecks && gold.tutor) {
        checks[key] = met;
        continue;
      }
      if (gold.intended[key] === undefined) throw new Error(`${a.id}: ${key} is not in its plan`);
      if (blind[key] !== undefined && blind[key] !== met) throw new Error(`${a.id}: ${key} was read blind already`);
      blind[key] = met;
    }
    if (gold.blindBy && gold.blindBy !== by && Object.keys(a.labels).some((k) => gold.blind?.[k] === undefined && !(k in tutorChecks)))
      throw new Error(`${a.id}: read blind by ${gold.blindBy}, not ${by}`);
    const next = {
      ...raw,
      blind,
      blindBy: by,
      ...(Object.keys(checks).length > 0 && { tutorChecks: checks }),
    };
    lines[i] = { gold: parseGoldLine(next), raw: next };
    changed.add(i);
  }
  return changed.size;
}

import { type Tool, validateToolCall } from "@earendil-works/pi-ai";
import { obj, str } from "@earendil-works/pi-schema";
import type { ConversationDef } from "@ga/content";
import type { Db } from "@ga/db";
import {
  type Configured,
  type ConversationLine,
  conversationTask,
  converse,
  criterionKey,
  forcedToolChoice,
  MAX_LINE_CHARS,
  type ProviderConfig,
  ReplyRejected,
  redact,
  transcriptText,
} from "@ga/judge";

import type { GoldText } from "./gold.ts";
import { openModel, pool, type RouteRef, type Usage } from "./route.ts";

/** MAX_LEARNER_TURNS is how many times the learner speaks in a written transcript before the tutor is asked to close. */
export const MAX_LEARNER_TURNS = 8;

/** roleOf is what a shared criterion of a conversation asks, whatever its subject: s6-goals and zh-talk-goals are goals. */
const roleOf = (id: string) => id.replace(/^(?:s6|zh-talk)-/u, "");

/** MEETS tells the writer how a learner meets each shared criterion of S6 (docs/english-curriculum.md §9.3), by its role. */
const MEETS: Readonly<Record<string, string>> = {
  goals: "Reach every goal of the task before the conversation ends.",
  responds: "Answer what the tutor asks each time before saying anything else.",
  sentences: "Speak mostly in sentences that can be understood, even with the errors a learner of your level makes.",
  "unit-language": "Use the unit's words or patterns where they fit.",
};

/** MISSES tells the writer how a learner misses each shared criterion, so that the miss is the transcript's label. */
const MISSES: Readonly<Record<string, string>> = {
  goals: "Leave out one of the goals completely: never do it and never ask about it, even when the tutor hints at it.",
  responds: "At least twice, when the tutor asks you something, answer a different question or talk about something else instead.",
  sentences: "Answer almost every time with one or two words, never a whole sentence.",
  "unit-language": "Never use any of the unit's words or patterns; say the same things with other words.",
};

/** LearnerKind is who the writer plays in a conversation's language: the speakers it takes in turn, and how they speak. */
export interface LearnerKind {
  readonly styles: readonly string[];
  /** speech says what the learner's lines are in. */
  readonly speech: string;
}

/** STYLES are the speakers the writer plays in turn, so that a set holds learners of several kinds. */
const STYLES = [
  "a native speaker of English of that age",
  "a Chinese-speaking learner of English, who sometimes drops articles and the -s of verbs",
  "a shy learner who gives short answers and hesitates with um and uh",
  "a talkative learner who speaks quickly and repeats words when thinking",
] as const;

/** ENGLISH_LEARNERS are school learners of English. */
export const ENGLISH_LEARNERS: LearnerKind = { styles: STYLES, speech: "English" };

/** CHINESE_LEARNERS are school learners of Chinese as a foreign language, whose speech recognition writes characters. */
export const CHINESE_LEARNERS: LearnerKind = {
  styles: [
    "an English-speaking learner of Chinese, who sometimes uses the wrong measure word or word order",
    "a Korean-speaking learner of Chinese, who sometimes leaves out 了 or 的 where they belong",
    "a shy learner who gives short answers and hesitates with 嗯 and 那个",
    "a talkative learner who speaks quickly, repeats words when thinking and sometimes mixes in an English word",
  ],
  speech:
    "Mandarin, written in simplified Chinese characters as speech recognition writes it, with the errors a learner of your level makes",
};

/** learnersOf is who the writer plays in a conversation, by the language it is spoken in. */
export const learnersOf = (def: ConversationDef): LearnerKind => (def.spoken?.startsWith("zh") ? CHINESE_LEARNERS : ENGLISH_LEARNERS);

/** planFor is the plan of the ith transcript: none missed, then each criterion missed alone, then each pair, in turn, so that every criterion fails in more than a third. */
export function planFor(keys: readonly string[], i: number): Record<string, boolean> {
  const patterns: (readonly string[])[] = [[], ...keys.map((k) => [k])];
  for (let a = 0; a < keys.length; a++) for (let b = a + 1; b < keys.length; b++) patterns.push([keys[a]!, keys[b]!]);
  const missed = new Set(patterns[i % patterns.length]);
  return Object.fromEntries(keys.map((k) => [k, !missed.has(k)]));
}

/** SAY_TOOL is the one tool the writer answers with: the learner's next line. */
export const SAY_TOOL: Tool = {
  name: "say",
  description: "Say the learner's next line in the conversation.",
  parameters: obj({ text: str({ description: "What the learner says next, as speech recognition would write it." }) }),
  constrainedSampling: { type: "json_schema", strict: "prefer" },
};

/** learnerPrompt builds what the writer is told: the scene, who it plays, the plan and the conversation so far. */
export function learnerPrompt(
  def: ConversationDef,
  level: string,
  style: string,
  plan: Readonly<Record<string, boolean>>,
  lines: readonly ConversationLine[],
  speech = ENGLISH_LEARNERS.speech,
): { system: string; user: string } {
  const steps = Object.entries(plan).map(([key, met]) => {
    const role = roleOf(key.split("@")[0]!);
    return `- ${(met ? MEETS : MISSES)[role] ?? key}`;
  });
  return {
    system: [
      "You play a school learner in a spoken conversation with a tutor who plays a part in a scene. The transcripts you make test a judge of learners; they are never shown to a learner.",
      `You are ${level}, and you speak like ${style}.`,
      ...(speech === ENGLISH_LEARNERS.speech ? [] : [`Speak only ${speech}.`]),
      "Follow your plan exactly, without ever mentioning it. Speak as a learner of your level would, in one to three short sentences, as speech recognition writes speech: no stage directions, no names of speakers.",
      "Answer only by calling the say tool once.",
    ].join("\n"),
    user: [
      `What the learner was asked to do:\n${def.task.en}`,
      def.goals?.length ? `The goals:\n${def.goals.map((g) => `- ${g}`).join("\n")}` : "",
      def.language?.length ? `The unit's words and patterns: ${def.language.join("; ")}` : "",
      `Your plan:\n${steps.join("\n")}`,
      `The conversation so far:\n${transcriptText(lines)}`,
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}

/** TranscriptRun names the conversations to write transcripts of, how many of each, and the two models that play them. */
export interface TranscriptRun {
  /** conversations are judged conversations, with their goals and criteria. */
  readonly conversations: readonly ConversationDef[];
  /** levels describe the learner of each conversation, such as "a learner in the course Grade 3", by its id. */
  readonly levels: Readonly<Record<string, string>>;
  readonly perConversation: number;
  /** after numbers the transcripts of a conversation after the first after of them, as when a set is added to. */
  readonly after?: number;
  /** writer plays the learner: a model of the highest accuracy, never given learners' data. */
  readonly writer: { readonly providerId: string; readonly model: string };
  /** tutor is the route of use conversation the tutor plays through. */
  readonly tutor: RouteRef;
  readonly aiKeysSecret: string;
  readonly concurrency?: number;
  /** connect builds the model client; tests pass one backed by pi-ai's faux provider. */
  readonly connect?: (config: ProviderConfig, model: string) => Configured;
}

/** TranscriptReport is the written set, ready to be read blind into a gold set, and what writing it took. */
export interface TranscriptReport {
  readonly set: readonly GoldText[];
  /** failed are the transcripts that could not be written, with the reason. */
  readonly failed: readonly { readonly id: string; readonly reason: string }[];
  readonly usage: readonly [Usage, Usage];
  readonly priced: boolean;
}

/**
 * writeTranscripts has a model play learners of each conversation against the tutor's route, following for each
 * transcript a plan that says which criteria it meets and how it misses the others (planFor), so that the plan is the
 * transcript's label. The tutor opens with the conversation's opening line and is asked to close after
 * MAX_LEARNER_TURNS. Each transcript is written as the judge reads it, with its task as the API server builds it,
 * and every call is recorded as a calibration call with its cost.
 */
export async function writeTranscripts(db: Db, run: TranscriptRun, at: Date): Promise<TranscriptReport> {
  const [writer, tutor] = await Promise.all([
    openModel(db, run.writer.providerId, run.writer.model, run.aiKeysSecret, at, run.connect),
    openModel(db, run.tutor.providerId, run.tutor.model, run.aiKeysSecret, at, run.connect),
  ]);
  const jobs = run.conversations
    .flatMap((def) => {
      if (!def.criteria?.length || !def.goals?.length) throw new Error(`conversation ${def.id} is not judged`);
      const level = run.levels[def.id];
      if (!level) throw new Error(`no level for conversation ${def.id}`);
      const keys = def.criteria.map(criterionKey);
      return Array.from({ length: run.perConversation }, (_, n) => ({
        def,
        // The tutor's prompt version is in the id, so that transcripts of two versions sit in one set.
        id: `${def.id}-${run.tutor.promptVersion}-${String(n + 1 + (run.after ?? 0)).padStart(3, "0")}`,
        level,
        keys,
      }));
    })
    .map(({ keys, ...job }, i) => ({
      ...job,
      // Plans and speakers turn over the whole run, so that a few transcripts a conversation still miss every criterion often.
      style: learnersOf(job.def).styles[i % learnersOf(job.def).styles.length]!,
      speech: learnersOf(job.def).speech,
      plan: planFor(keys, i),
    }));
  const set: (GoldText | undefined)[] = new Array(jobs.length);
  const failed: { id: string; reason: string }[] = [];

  const learnerLine = async (job: (typeof jobs)[number], lines: readonly ConversationLine[]): Promise<string> => {
    const built = learnerPrompt(job.def, job.level, job.style, job.plan, lines, job.speech);
    const { models, model } = writer.configured;
    const message = await models.complete(
      model,
      { systemPrompt: built.system, messages: [{ role: "user", content: built.user, timestamp: 0 }], tools: [SAY_TOOL] },
      { temperature: 0.9, maxTokens: 1_000, ...(forcedToolChoice(model.api) && { toolChoice: forcedToolChoice(model.api) }) },
    );
    const usage = { input: message.usage.input, output: message.usage.output };
    const call = message.content.find((b) => b.type === "toolCall" && b.name === SAY_TOOL.name);
    if (message.stopReason === "error" || call?.type !== "toolCall") {
      writer.call(usage, false);
      throw new Error("the writer did not say a line");
    }
    const text = (validateToolCall([SAY_TOOL], call) as { text: string }).text.replace(/\s+/gu, " ").trim();
    writer.call(usage, text !== "");
    if (text === "" || text.length > MAX_LINE_CHARS) throw new Error("the writer's line is empty or too long");
    return redact(text);
  };

  await pool(jobs.length, run.concurrency ?? 4, async (j) => {
    const job = jobs[j]!;
    try {
      const lines: ConversationLine[] = [{ speaker: "tutor", text: job.def.opening }];
      let timeUp = false;
      for (let turn = 1; ; turn++) {
        lines.push({ speaker: "learner", text: await learnerLine(job, lines) });
        const closing = turn >= MAX_LEARNER_TURNS;
        timeUp = closing;
        const { models, model } = tutor.configured;
        try {
          const reply = await converse(models, model, {
            scene: { scenario: job.def.scenario },
            lines,
            promptVersion: run.tutor.promptVersion,
            closing,
          });
          tutor.call(reply.usage, true);
          lines.push({ speaker: "tutor", text: reply.text });
          if (reply.end) break;
        } catch (e) {
          tutor.call(e instanceof ReplyRejected ? e.usage : undefined, false);
          throw e;
        }
      }
      set[j] = {
        id: job.id,
        task: conversationTask(job.def.goals!, job.def.language),
        text: transcriptText(lines),
        intended: job.plan,
        conversation: job.def.id,
        scenario: job.def.scenario,
        ...(timeUp && { timeUp }),
        tutor: { providerId: run.tutor.providerId, model: run.tutor.model, promptVersion: run.tutor.promptVersion },
      };
    } catch (e) {
      failed.push({ id: job.id, reason: e instanceof Error ? e.message : "error" });
    }
  });
  await Promise.all([writer.record(), tutor.record()]);
  return {
    set: set.filter((t): t is GoldText => t !== undefined),
    failed,
    usage: [writer.usage, tutor.usage],
    priced: writer.priced && tutor.priced,
  };
}

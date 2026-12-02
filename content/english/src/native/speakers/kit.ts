// Following and judging a speaker's argument by ear (CCSS SL.6.3, SL.7.3, SL.8.3, SL.9-10.3 and SL.11-12.3): the device reads a talk
// aloud without showing it, and each question asks about its claims, reasons, evidence and reasoning. The solution
// shows what was said, so that a learner can check what they heard against it.

import { type CourseDef, type Generator, type KnowledgePointDef, type Problem, type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import type { Pack } from "../../pack.ts";

/** Pair is a text in English and in Chinese. */
export type Pair = readonly [en: string, zh: string];

/** Wrong is a wrong option and what to tell a learner who chooses it, in English and in Chinese. */
export type Wrong = readonly [option: string, en: string, zh: string];

/** Question is one question on a talk: its right option, its wrong ones, and why the right one is right. */
export interface Question {
  /** ask replaces the knowledge point's question, as when it names a claim of this talk. */
  readonly ask?: Pair;
  readonly right: string;
  readonly wrong: readonly [Wrong, ...Wrong[]];
  readonly why: Pair;
}

/** Talk is a talk read aloud: who gives it, what they say, and the questions of each knowledge point on it. */
export interface Talk {
  /** who names the talk in a prompt, as "Maya's talk to the student council". */
  readonly who: Pair;
  /** text is what the speaker says, paragraphs apart by a blank line. */
  readonly text: string;
  readonly questions: readonly [readonly Question[], readonly Question[]];
}

/** Step is a knowledge point of a speaker topic: its id, title, explanation, and the question it asks by default. */
export interface Step {
  readonly id: string;
  readonly title: Pair;
  readonly explanation: Pair;
  readonly ask: Pair;
}

/** SpeakerSpec is a topic of listening to a speaker's argument, and where its course teaches it. */
export interface SpeakerSpec {
  readonly id: string;
  readonly title: Pair;
  readonly summary: Pair;
  readonly intro: Pair;
  /** prerequisites are topics of the grade's course; the first is also encompassed. */
  readonly prerequisites: readonly [string, ...string[]];
  /** anchor is the topic the course teaches this one right after, in the same module. */
  readonly anchor: string;
  readonly steps: readonly [Step, Step];
  readonly talks: readonly Talk[];
}

/** LANGUAGE is the language the device reads the talks in. */
const LANGUAGE = "en-US";

/** MIN_QUESTIONS is the fewest questions a knowledge point of a speaker topic may ask. */
const MIN_QUESTIONS = 10;

/** heard is a talk as the device reads it: in English in every locale, never shown before the solution. */
const heard = (text: string): Text => ({ en: text, "zh-CN": text, speak: { en: LANGUAGE, "zh-CN": LANGUAGE } });

/** quoted is a talk set out as a quotation, paragraph by paragraph. */
const quoted = (text: string) =>
  text
    .split(/\n\s*\n/u)
    .map((p) => `> ${p.trim()}`)
    .join("\n>\n");

/** speakerGenerator asks the questions of one knowledge point on the talks in turn, each talk heard and not seen. */
function speakerGenerator(step: Step, talks: readonly Talk[], k: 0 | 1): Generator {
  const asked = talks.flatMap((talk) => talk.questions[k].map((question) => ({ talk, question })));
  if (asked.length < MIN_QUESTIONS) throw new Error(`${step.id}: ${asked.length} questions, fewer than ${MIN_QUESTIONS}`);
  return (rng): Problem => {
    const { talk, question } = rng.cycle(asked);
    const [askEn, askZh] = question.ask ?? step.ask;
    const options = question.wrong.map(([option]) => option);
    const at = rng.int(0, options.length);
    options.splice(at, 0, question.right);
    return {
      prompt: t(`Listen to ${talk.who[0]}, then answer.\n\n**${askEn}**`, `听${talk.who[1]}，然后回答。\n\n**${askZh}**`),
      hear: heard(talk.text),
      solution: t(
        `**${question.right}**\n\n${question.why[0]}\n\n**What was said.**\n\n${quoted(talk.text)}\n\n**Check.** Find the sentences the answer rests on in what was said, and make sure each other choice is either not said or does something else in the talk.`,
        `**${question.right}**\n\n${question.why[1]}\n\n**讲话原文。**\n\n${quoted(talk.text)}\n\n**检验。** 在原文中找到答案所依据的句子，并确认其余每个选项要么讲话里没说，要么在讲话中起的是别的作用。`,
      ),
      answer: {
        checker: "choice",
        expected: at,
        input: { kind: "choice", options: options.map((o) => t(o, o)) },
      },
      canonical: String(at),
      wrong: options.map((_, i) => String(i)).filter((i) => i !== String(at)),
      mistakes: question.wrong.map(([option, en, zh]) => ({ response: String(options.indexOf(option)), feedback: t(en, zh) })),
    };
  };
}

/** speakerTopic builds the topic of listening to a speaker's argument. */
export function speakerTopic(spec: SpeakerSpec): TopicDef {
  const steps: KnowledgePointDef[] = spec.steps.map((step, k) =>
    point(step.id, t(...step.title), t(...step.explanation), speakerGenerator(step, spec.talks, k as 0 | 1)),
  );
  return {
    id: spec.id,
    title: t(...spec.title),
    summary: t(...spec.summary),
    intro: t(...spec.intro),
    prerequisites: [...spec.prerequisites],
    encompasses: [{ topic: spec.prerequisites[0], weight: 0.2 }],
    xp: 15,
    strand: "listening",
    knowledgePoints: steps,
  };
}

/** withSpeaker adds a speaker topic to its grade's pack, taught right after its anchor in the anchor's module. */
export function withSpeaker(pack: Pack, spec: SpeakerSpec): Pack {
  let found = false;
  const placed = (course: CourseDef): CourseDef => ({
    ...course,
    units: course.units.map((unit) => ({
      ...unit,
      modules: unit.modules.map((m) => {
        const at = m.topics.indexOf(spec.anchor);
        if (at < 0) return m;
        found = true;
        return { ...m, topics: [...m.topics.slice(0, at + 1), spec.id, ...m.topics.slice(at + 1)] };
      }),
    })),
  });
  const courses = pack.courses.map(placed);
  if (!found) throw new Error(`no course of the pack teaches ${spec.anchor}`);
  return { ...pack, topics: [...pack.topics, speakerTopic(spec)], courses };
}

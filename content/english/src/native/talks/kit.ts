// The talks of the native grades (CCSS SL.1.4 to SL.11-12.5): a learner says a whole text aloud, a short report, an
// account, an opinion or a speech, and a model judges what speech recognition heard, on what it says and how it is
// built. A talk is never typed: a learner who does not speak, or for whom no speech or judge route qualifies, goes on
// without it.

import { type CourseDef, type Text, type TopicDef, t } from "@ga/content";
import { point, type TalkLimits, type WritingItem, writingGenerator } from "@ga/subject-english";
import type { Pack } from "../../pack.ts";
import { checkedPiece, criterion } from "../grade-4/judged-kit.ts";

/** LANGUAGE is the language talks are said in. */
const LANGUAGE = "en-US";

/** talkLimits are the limits of a talk of at least minWords words, said in at most maxSeconds. */
export const talkLimits = (minWords: number, maxSeconds: number): TalkLimits => ({
  minWords,
  maxChars: 3000,
  spoken: LANGUAGE,
  maxSeconds,
});

/** TalkSpec is what a grade's talk gives: its topic but for what every talk shares, and the bank it draws on. */
export interface TalkSpec {
  readonly id: string;
  readonly title: Text;
  readonly summary: Text;
  readonly intro: Text;
  /** prerequisites are topics of the grade's course; the first is also encompassed. */
  readonly prerequisites: readonly [string, ...string[]];
  readonly criteria: readonly string[];
  readonly kp: { readonly id: string; readonly title: Text; readonly explanation: Text };
  readonly question: Text;
  readonly bank: readonly WritingItem[];
  readonly limits: TalkLimits;
  readonly check: readonly [en: string, zh: string];
  /** anchor is the topic whose unit the talk closes, in a module of its own. */
  readonly anchor: string;
}

/** talkTopic builds the topic of a talk. */
export function talkTopic(spec: TalkSpec): TopicDef {
  return {
    id: spec.id,
    title: spec.title,
    summary: spec.summary,
    intro: spec.intro,
    prerequisites: [...spec.prerequisites],
    encompasses: [{ topic: spec.prerequisites[0], weight: 0.2 }],
    xp: 16,
    strand: "speaking",
    spoken: LANGUAGE,
    criteria: spec.criteria.map(criterion),
    knowledgePoints: [
      point(
        spec.kp.id,
        spec.kp.title,
        spec.kp.explanation,
        writingGenerator(spec.question, spec.bank, spec.criteria, spec.limits, checkedPiece(...spec.check)),
      ),
    ],
  };
}

/** PRESENTING is the title of the module a talk is taught in. */
const PRESENTING = t("Presenting", "演讲");

/** withTalk adds a grade's talk to its pack: the topic, and a module of its own after the anchor's in its course. */
export function withTalk(pack: Pack, spec: TalkSpec): Pack {
  let found = false;
  const placed = (course: CourseDef): CourseDef => ({
    ...course,
    units: course.units.map((unit) => {
      const at = unit.modules.findIndex((m) => m.topics.includes(spec.anchor));
      if (at < 0) return unit;
      found = true;
      return {
        ...unit,
        modules: [...unit.modules.slice(0, at + 1), { title: PRESENTING, topics: [spec.id] }, ...unit.modules.slice(at + 1)],
      };
    }),
  });
  const courses = pack.courses.map(placed);
  if (!found) throw new Error(`no course of the pack teaches ${spec.anchor}`);
  return { ...pack, topics: [...pack.topics, talkTopic(spec)], courses };
}

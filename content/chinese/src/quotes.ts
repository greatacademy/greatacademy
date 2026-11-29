// Chinese sets quotation marks inside quotation marks as single ones. Many templates quote a sentence that has its own
// quotation marks, so the whole subject passes through one rule at the end instead of each template on its own.

import type { Problem, Text, TopicDef } from "@ga/content";
import { nestQuotes } from "@ga/subject-chinese";

/** nested sets the Chinese of a text with its inner quotation marks single. */
const nested = (text: Text): Text => {
  const zh = nestQuotes(text["zh-CN"]);
  return zh === text["zh-CN"] ? text : { ...text, "zh-CN": zh };
};

/** nestedProblem sets the inner quotation marks of a problem's question, solution and feedback single; answers stay. */
function nestedProblem(problem: Problem): Problem {
  const mistakes = (m: Problem["mistakes"]) => m?.map((x) => ({ ...x, feedback: nested(x.feedback) }));
  return {
    ...problem,
    prompt: nested(problem.prompt),
    solution: nested(problem.solution),
    ...(problem.mistakes && { mistakes: mistakes(problem.mistakes) }),
    ...(problem.parts && {
      parts: problem.parts.map((p) => ({
        ...p,
        prompt: nested(p.prompt),
        solution: nested(p.solution),
        ...(p.mistakes && { mistakes: mistakes(p.mistakes) }),
      })),
    }),
  };
}

/** withNestedQuotes sets the inner quotation marks of every topic's introduction, explanations and questions single. */
export function withNestedQuotes(topics: readonly TopicDef[]): readonly TopicDef[] {
  return topics.map((topic) => ({
    ...topic,
    ...(topic.intro && { intro: nested(topic.intro) }),
    knowledgePoints: topic.knowledgePoints.map((kp) => ({
      ...kp,
      explanation: nested(kp.explanation),
      generate: (rng, difficulty) => nestedProblem(kp.generate(rng, difficulty)),
    })),
  }));
}

// Kindergarten, grades 1 and 2 and phonics for a child who is learning to read (docs/english-development-plan.md E10.2): the
// introduction, explanations, questions and feedback are read aloud by the device's own voice, in the language each is
// shown in. A solution, longer, is for the adult beside the child and is not read. In a topic of decoding, the reading
// and reading-aloud topics of the phonics course, the question and its options are not read either: they hold the letters, words and
// sentences the child is asked to read, and hearing them would answer for the child.

import { type CourseDef, type Mistake, type Problem, spokenByDevice, type TopicDef } from "@ga/content";

/** CHILD_COURSES are the courses of a child learning to read. */
export const CHILD_COURSES: readonly string[] = ["english-kindergarten", "english-phonics", "english-grade-1", "english-grade-2"];

/** childTopicIds are the ids of the topics of the courses of a child learning to read. */
export const childTopicIds = (courses: readonly CourseDef[]): ReadonlySet<string> =>
  new Set(courses.filter((c) => CHILD_COURSES.includes(c.id)).flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.topics))));

/** decodingTopicIds are the ids of the topics of decoding: the reading and reading-aloud topics of the phonics course. */
export const decodingTopicIds = (topics: readonly TopicDef[], courses: readonly CourseDef[]): ReadonlySet<string> => {
  const phonics = new Set(
    courses.filter((c) => c.id === "english-phonics").flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.topics))),
  );
  return new Set(
    topics.filter((topic) => phonics.has(topic.id) && (topic.strand === "reading" || topic.strand === "speaking")).map((topic) => topic.id),
  );
};

/** spokenMistakes has the feedback on each wrong response read aloud. */
const spokenMistakes = (mistakes: readonly Mistake[] | undefined) => mistakes?.map((m) => ({ ...m, feedback: spokenByDevice(m.feedback) }));

/** spokenOptions has the options of a choice read aloud, each by its own button, unless they are pictures: a picture's
 * description could name what the child is asked to recognize. */
const spokenOptions = (answer: Problem["answer"]): Problem["answer"] =>
  answer.input.kind === "choice" && !answer.input.figures
    ? { ...answer, input: { ...answer.input, options: answer.input.options.map((o) => spokenByDevice(o)) } }
    : answer;

/** childProblem has a problem's prompt, its options, the questions of its parts and its feedback read aloud; in a topic of
 * decoding, only its feedback. */
function childProblem(problem: Problem, decoding: boolean): Problem {
  if (decoding) return { ...problem, ...(problem.mistakes && { mistakes: spokenMistakes(problem.mistakes) }) };
  return {
    ...problem,
    prompt: spokenByDevice(problem.prompt),
    answer: spokenOptions(problem.answer),
    ...(problem.mistakes && { mistakes: spokenMistakes(problem.mistakes) }),
    ...(problem.part?.ask && { part: { ...problem.part, ask: spokenByDevice(problem.part.ask) } }),
    ...(problem.parts && {
      parts: problem.parts.map((p) => ({
        ...p,
        prompt: spokenByDevice(p.prompt),
        ...(p.mistakes && { mistakes: spokenMistakes(p.mistakes) }),
      })),
    }),
  };
}

/** childTopic has a topic's introduction, explanations, questions and feedback read aloud. */
function childTopic(topic: TopicDef, decoding: boolean): TopicDef {
  return {
    ...topic,
    ...(topic.intro && { intro: spokenByDevice(topic.intro) }),
    knowledgePoints: topic.knowledgePoints.map((kp) => ({
      ...kp,
      explanation: spokenByDevice(kp.explanation),
      generate: (rng, difficulty) => childProblem(kp.generate(rng, difficulty), decoding),
    })),
  };
}

/** forChildren has the topics of a child learning to read read aloud; other topics stay as they are. */
export function forChildren(topics: readonly TopicDef[], courses: readonly CourseDef[]): readonly TopicDef[] {
  const ids = childTopicIds(courses);
  const decoding = decodingTopicIds(topics, courses);
  return topics.map((topic) => (ids.has(topic.id) ? childTopic(topic, decoding.has(topic.id)) : topic));
}

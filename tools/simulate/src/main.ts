import type { CompiledSubject } from "@ga/content";
import { compileChinese } from "@ga/content-chinese";
import { compileEnglish } from "@ga/content-english";
import { compileMath } from "@ga/content-math";
import { compilePhysics } from "@ga/content-physics";

import { simulate } from "./simulate.ts";

// The first argument names a course, `pnpm nx run simulate:simulate -- prealgebra`, or a subject, whose every course is
// simulated in turn: `pnpm nx run simulate:simulate -- physics`.
const arg = process.argv[2] ?? "algebra-foundations";
const compilers: Record<string, () => CompiledSubject> = {
  english: compileEnglish,
  chinese: compileChinese,
  physics: compilePhysics,
  math: compileMath,
};
/** subjectOf compiles the subject named, or the one holding the course: English compiles in a moment and mathematics takes seconds, so mathematics is tried last. */
function subjectOf(id: string): CompiledSubject {
  const named = compilers[id];
  if (named) return named();
  const order = id.startsWith("chinese-") ? ["chinese"] : ["english", "physics", "math"];
  for (const s of order) {
    const subject = (compilers[s] as () => CompiledSubject)();
    if (subject.courses.has(id) || s === "math") return subject;
  }
  throw new Error(`unknown course ${id}`);
}
const subject = subjectOf(arg);
const courseIds = arg in compilers ? [...subject.courses.keys()] : [arg];
for (const courseId of courseIds) run(courseId);

/** run simulates every student through a course and prints what they did and what they met. */
function run(courseId: string) {
  // A placed student starts with the course: they know its foundations, the topics of earlier courses it builds on, and
  // the diagnostic should find them. Students who start from nothing learn the foundations as lessons on the way.
  const foundations = subject.courses.get(courseId)?.foundations ?? [];
  const students = [
    { name: "strong", ability: 0.95, xpPerDay: 40 },
    { name: "typical", ability: 0.85, xpPerDay: 30 },
    { name: "struggling", ability: 0.7, xpPerDay: 20 },
    { name: "placed", ability: 0.85, xpPerDay: 30, knows: foundations },
    { name: "struggling, placed", ability: 0.7, xpPerDay: 20, knows: foundations },
    // Students as learners are (docs/engine-field-notes.md §4): weak at some steps whatever their prerequisites, careless
    // in the diagnostic, having it taken again, and away for two months.
    { name: "weak at some steps", ability: 0.85, xpPerDay: 30, weak: { share: 0.15, ability: 0.4, gain: 0.08 } },
    { name: "placed, careless", ability: 0.85, xpPerDay: 30, knows: foundations, diagnostic: { known: 0.8, unknown: 0.05 } },
    {
      name: "placed, careless, retaken",
      ability: 0.85,
      xpPerDay: 30,
      knows: foundations,
      diagnostic: { known: 0.8, unknown: 0.05 },
      retakeOn: 2,
    },
    { name: "away two months", ability: 0.85, xpPerDay: 30, absent: { from: 6, days: 60 } },
  ];
  const rows = students.map(({ name, ...student }) => {
    const runs = Array.from({ length: 20 }, (_, i) => simulate(subject, courseId, student, i + 1));
    const mean = (f: (r: (typeof runs)[number]) => number) => (runs.reduce((s, r) => s + f(r), 0) / runs.length).toFixed(2);
    return {
      student: name,
      finished: `${runs.filter((r) => r.finished).length}/${runs.length}`,
      days: mean((r) => r.days),
      lessons: mean((r) => r.lessons),
      failedLessons: mean((r) => r.failedLessons),
      reviews: mean((r) => r.reviews),
      reviewsPerTopic: mean((r) => r.reviewsPerTopic),
      quizzes: mean((r) => r.quizzes),
      passages: mean((r) => r.passages),
    };
  });
  // What a learner should never meet (Experience): the total over the runs of what is counted, the most of what is a most.
  const met = students.map(({ name, ...student }) => {
    const runs = Array.from({ length: 20 }, (_, i) => simulate(subject, courseId, student, i + 1));
    const total = (f: (r: (typeof runs)[number]) => number) => runs.reduce((s, r) => s + f(r), 0);
    const most = (f: (r: (typeof runs)[number]) => number) => Math.max(...runs.map(f));
    return {
      student: name,
      retaughtHeld: total((r) => r.experience.retaughtHeld),
      unfoundedFoundationLessons: most((r) => r.experience.unfoundedFoundationLessons),
      foundationsBeforeCourse: most((r) => r.foundationLessons),
      sameLessonInADay: most((r) => r.experience.sameLessonInADay),
      failuresAtOneStep: most((r) => r.experience.failuresAtOneStep),
      reviewsInARow: most((r) => r.experience.reviewsInARow),
    };
  });
  console.log(courseId);
  console.table(rows);
  console.table(met);
}

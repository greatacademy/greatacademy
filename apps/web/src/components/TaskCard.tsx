import { type Task, type TopicLink, TopicStatus } from "@ga/proto/learning/v1/learning_pb";
import {
  ArrowRight,
  ArrowsClockwise,
  Article,
  BookOpen,
  CaretRight,
  CheckCircle,
  Circle,
  Compass,
  Exam,
  Heart,
  type Icon,
  Microphone,
} from "@phosphor-icons/react";
import { type ReactNode, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { Markdown } from "./Markdown.tsx";
import { Button } from "./ui.tsx";

/** TaskKind is a kind of task, as the dashboard offers it and a session runs it. */
export type TaskKind = "diagnostic" | "lesson" | "review" | "reading" | "quiz" | "recall" | "conversation";

/** taskTone is the colors that mark a kind of task wherever it is named: its chip, its icon and its place on the path. */
export const taskTone: Record<TaskKind, string> = {
  diagnostic: "bg-subject-soft text-on-subject-soft",
  lesson: "bg-accent-soft text-accent",
  review: "bg-warn-soft text-warn",
  reading: "bg-accent-soft text-accent",
  quiz: "bg-good-soft text-good",
  recall: "bg-subject-soft text-on-subject-soft",
  conversation: "bg-good-soft text-good",
};

/** taskIcon is the icon of a kind of task. */
export const taskIcon: Record<TaskKind, Icon> = {
  diagnostic: Compass,
  lesson: BookOpen,
  review: ArrowsClockwise,
  reading: Article,
  quiz: Exam,
  recall: Heart,
  conversation: Microphone,
};

/** TaskKindChip names a kind of task in its colors, with its icon. */
export function TaskKindChip({ kind, label }: { kind: TaskKind; label: string }) {
  const Glyph = taskIcon[kind];
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${taskTone[kind]}`}>
      <Glyph size={13} weight="bold" /> {label}
    </span>
  );
}

/** sameTask is whether two tasks are the same task: of one kind, on one topic or passage. */
export function sameTask(a: Task, b: Task): boolean {
  if (a.kind.case !== b.kind.case) return false;
  switch (a.kind.case) {
    case "lesson":
    case "review":
      return a.kind.value.topicId === (b.kind.value as { topicId: string }).topicId;
    case "reading":
      return a.kind.value.passageId === (b.kind.value as { passageId: string }).passageId;
    case "conversation":
      return a.kind.value.conversationId === (b.kind.value as { conversationId: string }).conversationId;
    default:
      return true;
  }
}

/** knownStatus is whether a topic a lesson builds on is held: learned, due for review or assumed from a placement. */
const knownStatus = (status: TopicStatus) => status === TopicStatus.LEARNED || status === TopicStatus.DUE || status === TopicStatus.ASSUMED;

/** Prerequisites folds the topics a lesson builds on behind a line that counts the known ones, as Math Academy does. */
function Prerequisites({ builds }: { builds: readonly TopicLink[] }) {
  const { m, tx } = useI18n();
  const [open, setOpen] = useState(false);
  const known = builds.filter((b) => knownStatus(b.status)).length;
  return (
    <div className="text-xs text-muted">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="-mx-1 inline-flex items-center gap-1 rounded px-1 py-0.5 hover:text-ink focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:outline-none"
      >
        <CaretRight size={12} weight="bold" className={`transition-transform ${open ? "rotate-90" : ""}`} />
        <span className="font-medium">{m.buildsOn}</span>
        <span className="tabular-nums">· {m.buildsOnKnown(known, builds.length)}</span>
      </button>
      {open && (
        <ul className="mt-1.5 space-y-1 pl-4">
          {builds.map((b) => (
            <li key={b.topicId} className="flex min-w-0 items-center gap-1.5">
              {knownStatus(b.status) ? (
                <CheckCircle size={14} weight="fill" className="shrink-0 text-good" />
              ) : (
                <Circle size={14} className="shrink-0" />
              )}
              <Markdown source={tx(b.title)} inline />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * TaskCard shows a task offered on the dashboard, on its path: the one to do now large, with its own button, and the
 * others after it as quieter rows. The path's node beside it carries the task's icon. A task that cannot start yet, as
 * those after a task in progress, has no `onStart` and no button. A conversation is marked optional: it may be skipped.
 */
export function TaskCard({
  task,
  primary,
  action,
  onStart,
  busy,
  extra,
}: {
  task: Task;
  primary?: boolean;
  action?: string;
  onStart?(): void;
  busy?: boolean;
  extra?: ReactNode;
}) {
  const { m, tx } = useI18n();
  const k = task.kind;
  if (!k.case) return null;
  let label: string;
  let title: ReactNode;
  let detail: string;
  let xp = 0;
  let builds: readonly TopicLink[] = [];
  let optional = false;
  // A foundation names the earlier course it comes from.
  const from = k.case === "lesson" || k.case === "review" ? tx(k.value.fromCourse) : "";
  switch (k.case) {
    case "diagnostic":
      label = m.diagnostic;
      title = k.value.supplemental ? m.supplemental : m.diagnostic;
      detail = k.value.supplemental ? m.supplementalBody(k.value.topics, k.value.maxQuestions) : m.diagnosticBody(k.value.maxQuestions);
      break;
    case "lesson":
      label = k.value.again ? m.lessonAgain : m.lesson;
      title = <Markdown source={tx(k.value.title)} inline />;
      detail = k.value.again ? m.lessonAgainBody : m.kps(k.value.knowledgePoints);
      builds = k.value.prerequisites;
      xp = k.value.xp;
      break;
    case "review":
      label = m.review;
      title = <Markdown source={tx(k.value.title)} inline />;
      detail =
        k.value.covers.filter((c) => c !== k.value.topicId).length > 0
          ? m.reviewCovers(k.value.covers.filter((c) => c !== k.value.topicId).length)
          : "";
      xp = k.value.xp;
      break;
    case "reading":
      label = m.reading;
      title = <Markdown source={tx(k.value.title)} inline />;
      detail = m.readingBody(k.value.words, k.value.questions);
      xp = k.value.xp;
      break;
    case "quiz":
      label = m.quiz;
      title = k.value.retake ? m.quizRetake : m.quiz;
      detail = k.value.retake ? m.quizRetakeBody(k.value.questions) : m.quizBody(k.value.questions, k.value.minutes);
      xp = k.value.xp;
      break;
    case "recall":
      label = m.byHeart;
      title = m.byHeart;
      detail = m.byHeartBody(k.value.items);
      break;
    case "conversation":
      label = m.conversation;
      title = tx(k.value.title);
      detail = m.conversationTaskBody(k.value.minutes, k.value.criteria);
      xp = k.value.xp;
      optional = true;
      break;
  }
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-3 rounded-2xl border transition sm:flex-nowrap sm:gap-x-4 ${
        primary
          ? "border-accent/35 bg-linear-to-br from-subject-soft/70 via-surface to-surface p-5 shadow-card sm:p-6"
          : `border-line bg-surface p-4 ${onStart ? "hover:-translate-y-px hover:shadow-lift" : ""}`
      }`}
    >
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <TaskKindChip kind={k.case} label={label} />
          {optional && <span className="rounded-full bg-page px-2 py-0.5 font-medium text-muted">{m.byHeartOptional}</span>}
          {from && <span className="rounded-full bg-page px-2 py-0.5 text-muted">{from}</span>}
          {xp > 0 && <span className="font-semibold text-accent tabular-nums">{xp} XP</span>}
        </div>
        <div className={primary ? "text-xl font-semibold tracking-tight" : "font-semibold"}>{title}</div>
        {detail && <p className="text-sm text-muted">{detail}</p>}
        {builds.length > 0 && <Prerequisites builds={builds} />}
        {extra}
      </div>
      {onStart && (
        <Button
          variant={primary ? "primary" : "secondary"}
          onClick={onStart}
          disabled={busy}
          className={`shrink-0 ${primary ? "px-6 py-2.5 text-base max-sm:w-full" : ""}`}
        >
          {action}
          {primary && <ArrowRight size={18} />}
        </Button>
      )}
    </div>
  );
}

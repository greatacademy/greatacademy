import { type Task, type TopicLink, TopicStatus } from "@ga/proto/learning/v1/learning_pb";
import { ArrowRight, ArrowsClockwise, Article, BookOpen, CheckCircle, Circle, Compass, Exam, type Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { Markdown } from "./Markdown.tsx";
import { Button } from "./ui.tsx";

/** TaskKind is a kind of task, as the dashboard offers it and a session runs it. */
export type TaskKind = "diagnostic" | "lesson" | "review" | "reading" | "quiz";

/** taskTone is the colors that mark a kind of task wherever it is named: its chip, its icon and its place on the path. */
export const taskTone: Record<TaskKind, string> = {
  diagnostic: "bg-subject-soft text-on-subject-soft",
  lesson: "bg-accent-soft text-accent",
  review: "bg-warn-soft text-warn",
  reading: "bg-accent-soft text-accent",
  quiz: "bg-good-soft text-good",
};

/** taskIcon is the icon of a kind of task. */
export const taskIcon: Record<TaskKind, Icon> = {
  diagnostic: Compass,
  lesson: BookOpen,
  review: ArrowsClockwise,
  reading: Article,
  quiz: Exam,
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

/**
 * TaskCard shows a task offered on the dashboard, on its path: the one to do now large, with its own button, and the
 * others after it as quieter rows. The path's node beside it carries the task's icon.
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
  action: string;
  onStart(): void;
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
  }
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-3 rounded-2xl border transition sm:flex-nowrap sm:gap-x-4 ${
        primary
          ? "border-accent/35 bg-linear-to-br from-subject-soft/70 via-surface to-surface p-5 shadow-card sm:p-6"
          : "border-line bg-surface p-4 hover:-translate-y-px hover:shadow-lift"
      }`}
    >
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <TaskKindChip kind={k.case} label={label} />
          {from && <span className="rounded-full bg-page px-2 py-0.5 text-muted">{from}</span>}
          {xp > 0 && <span className="font-semibold text-accent tabular-nums">{xp} XP</span>}
        </div>
        <div className={primary ? "text-xl font-semibold tracking-tight" : "font-semibold"}>{title}</div>
        {detail && <p className="text-sm text-muted">{detail}</p>}
        {builds.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>{m.buildsOn}:</span>
            {builds.map((b) => {
              const known = b.status === TopicStatus.LEARNED || b.status === TopicStatus.DUE || b.status === TopicStatus.ASSUMED;
              return (
                <span key={b.topicId} className="inline-flex min-w-0 items-center gap-1">
                  {known ? (
                    <CheckCircle size={14} weight="fill" className="shrink-0 text-good" />
                  ) : (
                    <Circle size={14} className="shrink-0" />
                  )}
                  <Markdown source={tx(b.title)} inline />
                </span>
              );
            })}
          </div>
        )}
        {extra}
      </div>
      <Button
        variant={primary ? "primary" : "secondary"}
        onClick={onStart}
        disabled={busy}
        className={`shrink-0 ${primary ? "px-6 py-2.5 text-base max-sm:w-full" : ""}`}
      >
        {action}
        {primary && <ArrowRight size={18} />}
      </Button>
    </div>
  );
}

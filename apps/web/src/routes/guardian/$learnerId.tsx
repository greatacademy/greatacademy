import type { FinishedSession, Task } from "@ga/proto/learning/v1/learning_pb";
import { ArrowLeft, BookOpen, ChartLineUp, CheckCircle, PlayCircle, Warning, XCircle } from "@phosphor-icons/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { type ReactNode, useEffect, useState } from "react";

import { ChooseCourse } from "../../components/ChooseCourse.tsx";
import { CourseView } from "../../components/CourseView.tsx";
import { LearnDashboard, taskLabel } from "../../components/LearnDashboard.tsx";
import { LearnerPrivacy } from "../../components/LearnerPrivacy.tsx";
import { ActiveLine, signText } from "../../components/LearnerStatus.tsx";
import { LoadError } from "../../components/LoadError.tsx";
import { Markdown } from "../../components/Markdown.tsx";
import { ProgressView } from "../../components/ProgressView.tsx";
import { Button, buttonClass, Card, Spinner } from "../../components/ui.tsx";
import { useAccess } from "../../lib/access.ts";
import { useBillingText } from "../../lib/billing-text.ts";
import { historyKey, signsOf, stuckLessons } from "../../lib/guardian.ts";
import { useRequireSession } from "../../lib/hooks.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { account, learning, privacy, timeZone } from "../../lib/rpc.ts";
import { SubjectMark, useCatalog } from "../../lib/subject.tsx";

export const Route = createFileRoute("/guardian/$learnerId")({ component: GuardedLearner });

function TaskName({ task }: { task: Task | undefined }) {
  const { m, tx } = useI18n();
  const kind = task?.kind;
  if (kind?.case === "lesson" || kind?.case === "review" || kind?.case === "reading" || kind?.case === "conversation")
    return <Markdown source={tx(kind.value.title)} inline />;
  return taskLabel(m, kind?.case);
}

function useTaskLabel() {
  const { m } = useI18n();
  return (task: Task | undefined) => taskLabel(m, task?.kind.case);
}

/** daysOf groups sessions, listed newest first, by the local day they were finished. */
function daysOf(sessions: readonly FinishedSession[], locale: string) {
  const format = new Intl.DateTimeFormat(locale, { weekday: "short", month: "short", day: "numeric" });
  const days: { label: string; xp: number; sessions: FinishedSession[] }[] = [];
  for (const s of sessions) {
    const label = format.format(new Date(Number(s.completedAt)));
    let day = days.at(-1);
    if (day?.label !== label) {
      day = { label, xp: 0, sessions: [] };
      days.push(day);
    }
    day.xp += s.xp;
    day.sessions.push(s);
  }
  return days;
}

/** useGuardedHistory reads a followed learner's finished tasks in a course, newest first. */
function useGuardedHistory(learnerId: string, courseId: string) {
  return useQuery({
    queryKey: historyKey(courseId, learnerId),
    queryFn: () => learning.listSessions({ courseId, learnerId }),
    staleTime: 0,
  });
}

/** StuckNotes warn of the lessons the learner failed again and again, above their path. */
function StuckNotes({ learnerId, courseId }: { learnerId: string; courseId: string }) {
  const { m } = useI18n();
  const history = useGuardedHistory(learnerId, courseId);
  const stuck = stuckLessons(history.data?.sessions ?? []);
  if (stuck.length === 0) return null;
  return (
    <div className="space-y-3">
      {stuck.map((s) => (
        <Card key={s.session.id} className="flex gap-3 border-warn/40 bg-warn-soft p-4 text-sm">
          <Warning size={20} className="shrink-0 text-warn" />
          <div className="min-w-0">
            <div className="font-medium">
              {m.stuckTitle}: <TaskName task={s.session.task} />
            </div>
            <p className="text-muted">{m.stuckBody(s.times)}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

/**
 * GuardedHistory is what the learner did, day by day; each task opens its result, read-only, a diagnostic with its
 * questions listed. With `onShown`, it is called once the list is drawn.
 */
function GuardedHistory({ learnerId, courseId, onShown }: { learnerId: string; courseId: string; onShown?: () => void }) {
  const { m, locale } = useI18n();
  const label = useTaskLabel();
  const history = useGuardedHistory(learnerId, courseId);
  const drawn = !history.isPending;
  useEffect(() => {
    if (drawn) onShown?.();
  }, [drawn, onShown]);
  if (history.isPending) return <Spinner label={m.loading} />;
  if (history.isError) return <LoadError error={history.error} onRetry={() => history.refetch()} />;
  const time = new Intl.DateTimeFormat(locale, { timeStyle: "short" });
  const days = daysOf(history.data.sessions, locale);
  if (days.length === 0) return <p className="text-sm text-muted">{m.noActivity}</p>;
  return (
    <div className="space-y-6">
      {days.map((day) => (
        <section key={day.label} className="space-y-2">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <h3 className="font-medium">{day.label}</h3>
            <span className="text-muted">{day.xp} XP</span>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface text-sm">
            {day.sessions.map((s) => (
              <li
                key={s.byHeart && s.task?.kind.case === "review" ? `${s.id}-${s.task.kind.value.topicId}` : s.id}
                className="flex items-center gap-3 px-4 py-3"
              >
                {s.passed ? (
                  <CheckCircle size={20} weight="fill" className="shrink-0 text-good" />
                ) : (
                  <XCircle size={20} weight="fill" className="shrink-0 text-bad" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="truncate">
                    {/* A conversation's lines are the learner's own; its guardian sees how it went, not what was said. */}
                    {s.task?.kind.case === "conversation" ? (
                      <TaskName task={s.task} />
                    ) : (
                      <Link
                        to="/session/$sessionId"
                        params={{ sessionId: s.id }}
                        search={{ learner: learnerId }}
                        className="text-accent hover:underline"
                      >
                        <TaskName task={s.task} />
                      </Link>
                    )}
                  </div>
                  <div className="text-xs text-muted">
                    {label(s.task)} · {time.format(new Date(Number(s.completedAt)))}
                    {s.byHeart && <span> · {m.fromByHeart}</span>}
                    {s.blownOff && <span className="text-warn"> · {m.blownOffShort}</span>}
                  </div>
                </div>
                {s.task?.kind.case !== "diagnostic" && (
                  <span className={`shrink-0 ${s.xp < 0 ? "text-bad" : "text-muted"}`}>{m.earnedOf(s.xp, s.fullXp)}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** GuardedPage names the learner's pages of a subject, as the learner's own navigation does. */
type GuardedPage = "learn" | "progress" | "course";

/**
 * GuardedLearner is a followed learner's page (docs/experience.md §5): the same subject switcher as the learner's, and
 * their Learn, Progress and Course pages read-only, with the subject's decisions the guardian's to make. It opens on the
 * subject most recently worked in (§6).
 */
function GuardedLearner() {
  const { learnerId } = Route.useParams();
  const { m, tx } = useI18n();
  const access = useAccess();
  const bt = useBillingText();
  const session = useRequireSession();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const consents = useQuery({ queryKey: ["consents", learnerId], queryFn: () => privacy.listConsents({ learnerId }), enabled: !!session });
  const [picked, setPicked] = useState<string>();
  const [page, setPage] = useState<GuardedPage>("learn");
  // See all on the Learn page turns to Progress and scrolls to the history once it is drawn.
  const [seeking, setSeeking] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const detail = useQuery({
    queryKey: ["guarded", learnerId],
    queryFn: () => account.getGuardedLearner({ learnerId, timeZone: timeZone() }),
    enabled: !!session,
    staleTime: 0,
  });
  const list = useCatalog();
  const remove = useMutation({
    mutationFn: () => account.removeGuardedLearner({ learnerId }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["guarded"] });
      await navigate({ to: "/guardian" });
    },
  });

  if (!session || detail.isPending || list.isPending) return <Spinner label={m.loading} />;
  const billingOn = access?.billing === true;
  if (detail.isError) return <LoadError error={detail.error} onRetry={() => detail.refetch()} />;
  if (list.isError) return <LoadError error={list.error} onRetry={() => list.refetch()} />;
  const learner = detail.data.learner!;
  const subjects = list.data.subjects;
  // The page opens on the subject most recently worked in (docs/experience.md §6).
  const subject = subjects.find((s) => s.id === (picked ?? learner.enrollments[0]?.subjectId)) ?? subjects[0];
  const current = learner.enrollments.find((e) => e.subjectId === subject?.id);
  const courseId = current?.courseId;
  const signs = signsOf(learner, Date.now());
  const subjectTab = "-mb-px flex items-center gap-2 border-b-2 px-1 pb-2.5 text-sm font-medium transition";
  const pages: { id: GuardedPage; label: string; icon: ReactNode }[] = [
    { id: "learn", label: m.navLearn, icon: <PlayCircle size={18} weight={page === "learn" ? "fill" : "regular"} /> },
    { id: "progress", label: m.navProgress, icon: <ChartLineUp size={18} weight={page === "progress" ? "fill" : "regular"} /> },
    { id: "course", label: m.navCourse, icon: <BookOpen size={18} weight={page === "course" ? "fill" : "regular"} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link to="/guardian" className={buttonClass("ghost", "-ml-4")}>
          <ArrowLeft size={16} /> {m.guardedTitle}
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">{learner.name}</h1>
        <ActiveLine learner={learner} />
        {billingOn && (
          <Link to="/plans" search={{ learner: learner.learnerId }} className="inline-block text-sm font-medium text-accent">
            {bt.buyFor(learner.name)}
          </Link>
        )}
      </div>

      {signs.length > 0 && (
        <Card className="space-y-1 border-warn/40 bg-warn-soft p-4 text-sm">
          <div className="font-medium">{m.attention}</div>
          {signs.map((s) => (
            <p key={s.kind} className="flex gap-2 text-muted">
              <Warning size={18} className="shrink-0 text-warn" /> {signText(s, m)}
            </p>
          ))}
        </Card>
      )}

      {subjects.length > 1 && (
        <nav className="flex gap-6 overflow-x-auto border-b border-line [scrollbar-width:none]" aria-label={m.subjects}>
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              data-subject={s.id}
              aria-pressed={s.id === subject?.id}
              onClick={() => setPicked(s.id)}
              className={`${subjectTab} ${s.id === subject?.id ? "border-subject text-ink" : "border-transparent text-muted hover:text-ink"}`}
            >
              <SubjectMark subject={s} size={22} />
              {tx(s.title)}
            </button>
          ))}
        </nav>
      )}

      <div data-subject={subject?.id} className="space-y-6">
        {!courseId || !subject ? (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">{m.chooseForChild(learner.name)}</h2>
            <p className="text-sm text-muted">{m.chooseForChildBody}</p>
            <ChooseCourse learnerId={learnerId} subject={subject?.id} />
          </div>
        ) : (
          <>
            <nav className="flex gap-1" aria-label={tx(subject.title)}>
              {pages.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={page === p.id}
                  onClick={() => setPage(p.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${page === p.id ? "bg-subject-soft text-on-subject-soft" : "text-muted hover:text-ink"}`}
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </nav>
            {page === "learn" && (
              <LearnDashboard
                courseId={courseId}
                subjectId={subject.id}
                learnerId={learnerId}
                notes={<StuckNotes learnerId={learnerId} courseId={courseId} />}
                onSeeAll={() => {
                  // The learner's whole history is on their Progress page, under the map.
                  setPage("progress");
                  setSeeking(true);
                }}
              />
            )}
            {page === "progress" && (
              <ProgressView
                courseId={courseId}
                subjectId={subject.id}
                learnerId={learnerId}
                history={
                  <GuardedHistory
                    learnerId={learnerId}
                    courseId={courseId}
                    onShown={
                      seeking
                        ? () => {
                            setSeeking(false);
                            document.getElementById("history")?.scrollIntoView({ behavior: "smooth" });
                          }
                        : undefined
                    }
                  />
                }
              />
            )}
            {page === "course" && (
              <CourseView place={{ subject, enrollment: current }} learnerId={learnerId} onChosen={() => setPage("learn")} />
            )}
          </>
        )}
      </div>

      <div className="grid items-start gap-4 border-t border-line pt-6 sm:grid-cols-2">
        <LearnerPrivacy learnerId={learnerId} name={learner.name} />
        {consents.data?.managed ? null : confirming ? (
          <Card className="space-y-3 p-5 text-sm">
            <p>{m.stopFollowingConfirm(learner.name)}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => remove.mutate()} disabled={remove.isPending}>
                {m.stopFollowing}
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                {m.keepFollowing}
              </Button>
            </div>
          </Card>
        ) : (
          <Button variant="ghost" className="justify-self-start" onClick={() => setConfirming(true)}>
            {m.stopFollowing}
          </Button>
        )}
      </div>
    </div>
  );
}

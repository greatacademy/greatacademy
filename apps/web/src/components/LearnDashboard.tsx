import type { Essay, GetDashboardResponse, Task, XpSummary } from "@ga/proto/learning/v1/learning_pb";
import { Check, CheckCircle, Heart, HourglassMedium, Lightning, Play, Trophy, X, XCircle } from "@phosphor-icons/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";

import { dashboardKey, historyKey } from "../lib/guardian.ts";
import { useRequireSession } from "../lib/hooks.ts";
import { type Messages, useI18n } from "../lib/i18n.tsx";
import { account, catalog, learning, timeZone } from "../lib/rpc.ts";
import { dueWhen } from "./ByHeartItems.tsx";
import { CourseBar } from "./CourseBar.tsx";
import { FreePart } from "./FreePart.tsx";
import { LoadError } from "./LoadError.tsx";
import { Markdown } from "./Markdown.tsx";
import { CourseDone, PlacementReport, Promoted, StartEarlier, usePromotion } from "./PlacementReport.tsx";
import { FixedReports } from "./ReportProblem.tsx";
import { ForecastCard, GoalsCard } from "./SubjectDecisions.tsx";
import { sameTask, TaskCard } from "./TaskCard.tsx";
import { Button, buttonClass, Card, ErrorNote, Ring, Spinner } from "./ui.tsx";

const DAY = 86_400_000;

/** taskLabel names a kind of task, as a finished one is listed. */
export function taskLabel(m: Messages, kind: Task["kind"]["case"]): string {
  switch (kind) {
    case "lesson":
      return m.lesson;
    case "review":
      return m.review;
    case "quiz":
      return m.quiz;
    case "reading":
      return m.reading;
    case "conversation":
      return m.conversation;
    case "recall":
      return m.byHeart;
    default:
      return m.diagnostic;
  }
}

/** TodayRing is today's XP as a ring filling toward today's goal, green once it is met. */
function TodayRing({ xp, size = 64, stroke = 7 }: { xp: XpSummary; size?: number; stroke?: number }) {
  const { m } = useI18n();
  const goal = xp.goalToday;
  const met = goal > 0 && xp.today >= goal;
  const label = goal <= 0 ? m.xpToday(xp.today) : met ? m.goalMetToday : m.goalLeftToday(goal - xp.today);
  return (
    <Ring value={goal > 0 ? xp.today / goal : 0} size={size} stroke={stroke} label={label}>
      <Lightning size={size * 0.36} weight="fill" className={met ? "text-good" : "text-accent"} />
    </Ring>
  );
}

/** EarnedCard shows all the XP earned in the subject, and today's against today's goal. */
function EarnedCard({ xp }: { xp: XpSummary }) {
  const { m } = useI18n();
  return (
    <Card className="flex items-center gap-4 p-5">
      <TodayRing xp={xp} />
      <div className="min-w-0 space-y-0.5">
        <div className="text-sm text-muted">{m.totalEarned}</div>
        <div className="text-2xl font-semibold tabular-nums tracking-tight">{xp.total.toLocaleString()} XP</div>
        <div className="text-sm text-muted tabular-nums">
          {m.xpToday(xp.today)}
          {xp.goalToday > 0 && ` / ${xp.goalToday}`}
        </div>
      </div>
    </Card>
  );
}

/** LeagueSummary shows the learner's place in this week's league and the two learners next to them. */
function LeagueSummary() {
  const { m } = useI18n();
  const league = useQuery({ queryKey: ["league"], queryFn: () => account.getLeague({}), staleTime: 0 });
  const l = league.data;
  if (!l) return null;
  const mine = l.rows.findIndex((r) => r.me);
  const near = mine < 0 ? [] : l.rows.slice(Math.max(0, mine - 1), mine + 2);
  const days = Math.max(1, Math.ceil((Number(l.endsAt) - Date.now()) / DAY));
  return (
    <Card className="space-y-3 p-5">
      <div className="flex items-center justify-between gap-2 text-sm text-muted">
        <span className="flex items-center gap-2">
          <Trophy size={18} /> {l.enabled ? m.tiers[l.tier] : m.league}
        </span>
        {l.enabled && <span className="text-xs">{m.daysLeft(days)}</span>}
      </div>
      {!l.enabled ? (
        <p className="text-sm text-muted">{m.leagueInvite}</p>
      ) : near.length === 0 ? (
        <p className="text-sm text-muted">{m.leagueNoXp}</p>
      ) : (
        <ol className="space-y-1 text-sm">
          {near.map((r) => (
            <li key={r.username} className={`flex justify-between gap-3 rounded-lg px-2 py-1 ${r.me ? "bg-accent-soft font-medium" : ""}`}>
              <span className="min-w-0 truncate">
                <span className="mr-2 text-muted">{r.rank}</span>
                {r.username}
              </span>
              <span className="shrink-0">{r.xp} XP</span>
            </li>
          ))}
        </ol>
      )}
      <Link to="/league" className="block text-sm text-accent">
        {l.enabled ? m.leagueSeeAll : m.leagueLearnMore}
      </Link>
    </Card>
  );
}

/** EssaysCard lists the learner's essays still being judged and those judged in the last days, each linking to its verdict. */
function EssaysCard({ essays }: { essays: readonly Essay[] }) {
  const { m, tx } = useI18n();
  if (essays.length === 0) return null;
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-muted">{m.essays}</h2>
      <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
        {essays.map((e) => (
          <li key={e.sessionId}>
            <Link
              to="/session/$sessionId"
              params={{ sessionId: e.sessionId }}
              className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-page"
            >
              {!e.judged ? (
                <HourglassMedium size={20} weight="fill" className="shrink-0 text-muted" />
              ) : e.passed ? (
                <CheckCircle size={20} weight="fill" className="shrink-0 text-good" />
              ) : (
                <XCircle size={20} weight="fill" className="shrink-0 text-bad" />
              )}
              <span className="min-w-0 flex-1 truncate">
                <Markdown source={tx(e.title)} inline />
              </span>
              <span className="shrink-0 text-muted">{!e.judged ? m.essayJudging : e.passed ? m.essayPassed : m.essayNotPassed}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * PathNode is a task's mark on the path, which tells where the task stands and leaves its kind to the card's chip: a
 * check or a cross once finished, a lit play mark on the task to do now, and the place in line of one to come. It draws
 * its piece of the path's line too, up to the node before it; the line runs on by the same length past the first
 * row and the last, since what the page shows is a stretch of a much longer path.
 */
function PathNode({
  state,
  passed,
  step,
  first,
  last,
}: {
  state: "done" | "now" | "later";
  passed?: boolean;
  step?: number;
  first?: boolean;
  last?: boolean;
}) {
  const look =
    state === "done"
      ? `top-1/2 size-8 -translate-y-1/2 left-0.5 ${passed ? "bg-good-soft text-good" : "bg-bad-soft text-bad"}`
      : state === "now"
        ? "top-5 -left-1 size-11 bg-accent text-on-accent shadow-md motion-safe:animate-glow sm:top-6"
        : "top-1/2 left-0.5 size-8 -translate-y-1/2 border border-line bg-surface text-sm font-semibold text-muted tabular-nums";
  // Rows are space-y-3 apart; the line reaches 1.25rem beyond the first row and the last.
  const line = `${first ? "-top-5" : "-top-3"} ${last ? "-bottom-5" : "bottom-0"}`;
  return (
    <>
      <span aria-hidden className={`absolute left-[17px] w-0.5 rounded-full bg-line ${line}`} />
      <span aria-hidden className={`absolute z-10 flex items-center justify-center rounded-full ring-4 ring-page ${look}`}>
        {state === "done" ? (
          passed ? (
            <Check size={16} weight="bold" />
          ) : (
            <X size={16} weight="bold" />
          )
        ) : state === "now" ? (
          <Play size={20} weight="fill" className="translate-x-px" />
        ) : (
          step
        )}
      </span>
    </>
  );
}

/**
 * ByHeartSection is By Heart on Learn (docs/by-heart.md §7): a section of its own after the path, the learner's choice,
 * whenever the subject has items to keep. It goes on with the session in progress, begins one over what is due and new,
 * or says that everything is kept and when the next item falls due.
 */
function ByHeartSection({ d, subject }: { d: GetDashboardResponse; subject: string }) {
  const { m, locale } = useI18n();
  const navigate = useNavigate();
  const [now] = useState(() => Date.now());
  const open = (sessionId: string) => navigate({ to: "/session/$sessionId", params: { sessionId } });
  const start = useMutation({
    mutationFn: () => learning.startByHeart({ courseId: d.courseId, timeZone: timeZone() }),
    onSuccess: (res) => open(res.session!.id),
  });
  const b = d.byHeart;
  if (!b || b.open === 0) return null;
  const next = Number(b.nextDueAt);
  const [line, action] = b.activeSessionId
    ? [
        m.byHeartInProgress,
        <Button key="go" onClick={() => open(b.activeSessionId)}>
          {m.byHeartContinue}
        </Button>,
      ]
    : b.session > 0
      ? [
          m.byHeartCard(b.due, Math.max(0, b.session - b.due)),
          <Button key="go" onClick={() => start.mutate()} disabled={start.isPending}>
            {m.byHeartStart}
          </Button>,
        ]
      : [next > 0 ? `${m.byHeartAllKept}. ${m.byHeartAllKeptBody(dueWhen(m, locale, next, now))}` : m.byHeartNothingBody, null];
  return (
    <section className="space-y-3 pt-6">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h2 className="text-lg font-semibold">{m.byHeart}</h2>
        <span className="text-sm text-muted">{m.byHeartOptional}</span>
      </div>
      <Card className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <Heart size={24} weight="fill" className="shrink-0 text-accent" />
        <p className="min-w-0 flex-1 text-sm text-muted">{line}</p>
        {start.isError && <p className="w-full text-sm text-bad">{m.byHeartFailed}</p>}
        <div className="flex items-center gap-2">
          {action}
          <Link to="/$subject/by-heart" params={{ subject }} className={buttonClass("ghost", "px-3")}>
            {m.byHeartOpen}
          </Link>
        </div>
      </Card>
    </section>
  );
}

/** PathLabel heads a stretch of the path, such as what was done lately or what comes next. */
function PathLabel({ children }: { children: ReactNode }) {
  // Kept clear of the line, which reaches above the first row.
  return (
    <div className="flex items-baseline justify-between gap-3 pb-4 pl-12 text-xs font-semibold tracking-wide text-muted uppercase">
      {children}
    </div>
  );
}

/**
 * RecentSteps ends the path: the learner's last finished tasks in the course, the latest first, each opening its result.
 * A followed learner's open too, read-only, for their guardian, whose See all, `onSeeAll`, turns to the learner's whole
 * history on their Progress page.
 */
function RecentSteps({
  courseId,
  subject,
  learnerId = "",
  onSeeAll,
}: {
  courseId: string;
  subject: string;
  learnerId?: string;
  onSeeAll?: () => void;
}) {
  const { m, tx } = useI18n();
  const history = useQuery({
    queryKey: historyKey(courseId, learnerId),
    queryFn: () => learning.listSessions({ courseId, learnerId }),
    staleTime: 0,
  });
  const recent = history.data?.sessions.slice(0, 3) ?? [];
  if (recent.length === 0) return null;
  // A path of its own, apart from what comes next: the order runs back in time here. It ends the path's section, so it
  // keeps room for the line's tail below its last row, which would otherwise reach almost to whatever follows.
  return (
    <div className="space-y-3 pt-12 pb-5">
      <PathLabel>
        <span>{m.recentTasks}</span>
        {!learnerId ? (
          <Link to="/$subject/history" params={{ subject }} className="font-medium tracking-normal text-accent normal-case">
            {m.seeAll}
          </Link>
        ) : (
          onSeeAll && (
            <button type="button" onClick={onSeeAll} className="font-medium tracking-normal text-accent normal-case">
              {m.seeAll}
            </button>
          )
        )}
      </PathLabel>
      <ol className="space-y-3">
        {recent.map((s, i) => {
          const task = s.task?.kind;
          const label = taskLabel(m, task?.case);
          const row = (
            <>
              <span className="min-w-0 flex-1 truncate">
                {task?.case === "lesson" || task?.case === "review" || task?.case === "reading" || task?.case === "conversation" ? (
                  <Markdown source={tx(task.value.title)} inline />
                ) : (
                  label
                )}
              </span>
              {s.byHeart && <span className="shrink-0 rounded-full bg-page px-2 py-0.5 text-xs font-medium">{m.fromByHeart}</span>}
              {task?.case !== "diagnostic" && (
                <span className={`shrink-0 tabular-nums ${s.xp < 0 ? "text-bad" : ""}`}>
                  {s.fullXp > 0 ? m.earnedOf(s.xp, s.fullXp) : `${s.xp} XP`}
                </span>
              )}
            </>
          );
          const look = "flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted";
          const open = `${look} transition hover:bg-surface hover:text-ink hover:shadow-card`;
          return (
            <li
              key={s.byHeart && s.task?.kind.case === "review" ? `${s.id}-${s.task.kind.value.topicId}` : s.id}
              className="relative pl-12"
            >
              <PathNode state="done" passed={s.passed} first={i === 0} last={i === recent.length - 1} />
              {task?.case === "conversation" ? (
                // A conversation opens on its own page, and only for its learner: its lines are theirs.
                learnerId ? (
                  <div className={look}>{row}</div>
                ) : (
                  <Link
                    to="/$subject/talk/$conversationId"
                    params={{ subject, conversationId: task.value.conversationId }}
                    search={{ session: s.id }}
                    className={open}
                  >
                    {row}
                  </Link>
                )
              ) : (
                <Link
                  to="/session/$sessionId"
                  params={{ sessionId: s.id }}
                  search={learnerId ? { learner: learnerId } : {}}
                  className={open}
                >
                  {row}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * LearnDashboard is a subject's Learn page (docs/experience.md §3). The next task comes first, since it is what the
 * learner came for; the subject's XP, goals, forecast and the league sit beside it, the goals and the forecast as on the
 * Progress page. With learnerId it is a followed learner's, read-only as their guardian sees it (§5): no task starts,
 * nothing opens their answers, and the decisions are the guardian's; `notes` go above the path.
 */
export function LearnDashboard({
  courseId,
  subjectId,
  learnerId = "",
  notes,
  onSeeAll,
}: {
  courseId: string;
  subjectId: string;
  learnerId?: string;
  notes?: ReactNode;
  onSeeAll?: () => void;
}) {
  const { m, tx } = useI18n();
  const session = useRequireSession();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const guarded = !!learnerId;
  const course = useQuery({ queryKey: ["course", courseId], queryFn: () => catalog.getCourse({ courseId }) });
  const dash = useQuery({
    queryKey: dashboardKey(courseId, learnerId),
    queryFn: () => learning.getDashboard({ courseId, timeZone: timeZone(), learnerId }),
    enabled: !!session,
    staleTime: 0,
  });
  const start = useMutation({
    mutationFn: (task: Task) => learning.startTask({ courseId, task, timeZone: timeZone() }),
    onSuccess: (res) => navigate({ to: "/session/$sessionId", params: { sessionId: res.session!.id } }),
  });
  const skip = useMutation({
    mutationFn: () => learning.skipDiagnostic({ courseId }),
    onSuccess: () => qc.invalidateQueries({ queryKey: dashboardKey(courseId) }),
  });
  const skipTalk = useMutation({
    mutationFn: (conversationId: string) => learning.skipConversation({ courseId, conversationId }),
    onSuccess: () => qc.invalidateQueries({ queryKey: dashboardKey(courseId) }),
  });
  const moved = usePromotion(dash.data, courseId);

  if (!session || dash.isPending || moved) return <Spinner label={m.loading} />;
  if (dash.isError) return <LoadError error={dash.error} onRetry={() => dash.refetch()} />;
  const d = dash.data;
  const stats = d.stats!;
  const xp = d.xp!;
  // What comes next, in order: after a task in progress, the tasks offered besides it.
  const active = d.active?.task;
  const upcoming = active ? d.tasks.filter((t) => !sameTask(t, active)) : d.tasks;
  const goalNote = xp.goalToday <= 0 ? "" : xp.today >= xp.goalToday ? m.goalMetToday : m.goalLeftToday(xp.goalToday - xp.today);

  return (
    <div className="space-y-6">
      {/* Two rows: the title beside the ring, the bar beside the ring's caption, so the caption sits on the bar's line. */}
      <div className="grid grid-cols-[minmax(0,36rem)_auto] items-center justify-between gap-x-4 gap-y-1.5 lg:grid-cols-[minmax(0,36rem)]">
        {guarded ? (
          <h2 className="min-w-0 text-2xl font-semibold tracking-tight sm:text-3xl">{tx(course.data?.course?.title)}</h2>
        ) : (
          <Link
            to="/$subject/progress"
            params={{ subject: subjectId }}
            className="block min-w-0 text-2xl font-semibold tracking-tight hover:text-accent sm:text-3xl"
          >
            {tx(course.data?.course?.title)}
          </Link>
        )}
        <div className="justify-self-center lg:hidden">
          <TodayRing xp={xp} size={44} stroke={5} />
        </div>
        <CourseBar stats={stats} courseId={d.courseId} learnerId={learnerId} />
        <span className="justify-self-center text-xs text-muted tabular-nums lg:hidden">{m.xpToday(xp.today)}</span>
      </div>

      {/* On a phone the cards come under the path, as far below its line as the recent tasks are. */}
      <div className="grid items-start gap-x-6 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-6">
          {notes}
          {!guarded && <FixedReports />}
          <Promoted d={d} />
          <PlacementReport d={d} learnerId={learnerId || undefined} />
          <StartEarlier d={d} learnerId={learnerId || undefined} />
          <CourseDone d={d} />
          <FreePart d={d} learnerId={learnerId || undefined} />
          <section className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="text-lg font-semibold">{m.learningPath}</h2>
              {goalNote && <p className="text-sm text-muted">{goalNote}</p>}
            </div>
            {start.isError && <ErrorNote message={m.error} />}
            <PathLabel>{m.nextUp}</PathLabel>
            {/* Where the list ends the section, it keeps room for the line's tail below its last row. */}
            <ol className="space-y-3 last:pb-5">
              {d.active?.task && (
                <li className="relative pl-12">
                  <PathNode state="now" first last={upcoming.length === 0} />
                  <TaskCard
                    task={d.active.task}
                    primary
                    action={m.resume}
                    {...(!guarded && {
                      onStart: () => navigate({ to: "/session/$sessionId", params: { sessionId: d.active!.id } }),
                    })}
                  />
                </li>
              )}
              {upcoming.map((task, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: tasks have no id; the list is replaced as a whole
                <li key={i} className="relative pl-12">
                  <PathNode
                    state={!d.active && i === 0 ? "now" : "later"}
                    step={(d.active ? 1 : 0) + i + 1}
                    first={!d.active && i === 0}
                    last={i === upcoming.length - 1}
                  />
                  <TaskCard
                    task={task}
                    primary={!d.active && i === 0}
                    // After a task in progress, the next ones wait for it: starting one would resume it. A conversation
                    // is had on its own page, and is optional: it may be skipped, for good.
                    {...(!d.active &&
                      !guarded &&
                      (task.kind.case === "conversation"
                        ? {
                            action: m.talk,
                            onStart: () =>
                              navigate({
                                to: "/$subject/talk/$conversationId",
                                params: {
                                  subject: subjectId,
                                  conversationId: (task.kind.value as { conversationId: string }).conversationId,
                                },
                              }),
                          }
                        : { action: m.start, onStart: () => start.mutate(task) }))}
                    busy={start.isPending || skipTalk.isPending}
                    extra={
                      !d.active && !guarded && task.kind.case === "diagnostic" ? (
                        <Button variant="ghost" className="-ml-4 mt-1" onClick={() => skip.mutate()} disabled={skip.isPending}>
                          {task.kind.value.supplemental ? m.skipSupplemental : m.skipDiagnostic}
                        </Button>
                      ) : !d.active && !guarded && task.kind.case === "conversation" ? (
                        <Button
                          variant="ghost"
                          className="-ml-4 mt-1"
                          onClick={() => skipTalk.mutate((task.kind.value as { conversationId: string }).conversationId)}
                          disabled={skipTalk.isPending}
                        >
                          {m.skipConversation}
                        </Button>
                      ) : undefined
                    }
                  />
                </li>
              ))}
              {!d.active && d.tasks.length === 0 && (
                <li className="relative pl-12">
                  <Card className="text-muted">{m.nothingToDo}</Card>
                </li>
              )}
            </ol>
            <RecentSteps courseId={courseId} subject={subjectId} learnerId={learnerId} onSeeAll={onSeeAll} />
          </section>
          {!guarded && <ByHeartSection d={d} subject={subjectId} />}
          {/*
            A learner's essays open their answers, which stay theirs. They stand apart from the path, further from it than
            its own stretches (what comes next, what was done lately) are from each other.
          */}
          {!guarded && d.essays.length > 0 && (
            <div className="pt-10">
              <EssaysCard essays={d.essays} />
            </div>
          )}
        </div>

        <aside className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <EarnedCard xp={xp} />
          <GoalsCard d={d} learnerId={learnerId || undefined} />
          <ForecastCard d={d} learnerId={learnerId || undefined} />
          {!guarded && <LeagueSummary />}
        </aside>
      </div>
    </div>
  );
}

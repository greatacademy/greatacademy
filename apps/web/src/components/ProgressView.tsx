import { ClockCounterClockwise } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";

import { dashboardKey, progressKey } from "../lib/guardian.ts";
import { useI18n } from "../lib/i18n.tsx";
import { catalog, learning, timeZone } from "../lib/rpc.ts";
import { CourseSequence, useCourseSequence } from "./CourseSequence.tsx";
import { LoadError, NotFoundNote } from "./LoadError.tsx";
import { usePromotion } from "./PlacementReport.tsx";
import { ForecastCard, GoalsCard } from "./SubjectDecisions.tsx";
import { TopicGraphButton } from "./TopicGraph.tsx";
import { legendCounts, TopicLegend, TopicMap } from "./TopicMap.tsx";
import { buttonClass, Spinner } from "./ui.tsx";

/**
 * ProgressView is a subject's Progress page (docs/experience.md §3): how far the learner is in the current course, its
 * map, goals, forecast and end date, with the course sequence to look at the courses taken before and those that follow
 * on the same map. With learnerId it is a followed learner's, as their guardian sees it (§5): the topics open no page,
 * the decisions are the guardian's, and `history` takes the place of the link to the learner's own history.
 */
export function ProgressView({
  courseId,
  subjectId,
  learnerId = "",
  history,
}: {
  courseId: string;
  subjectId: string;
  learnerId?: string;
  history?: ReactNode;
}) {
  const { m, tx } = useI18n();
  const guarded = !!learnerId;
  // The map shows the current course, or another of the course sequence the learner picks.
  const [picked, setPicked] = useState<string>();
  const sequence = useCourseSequence(courseId, true, learnerId);
  const viewed = picked && sequence.data?.courses.some((c) => c.courseId === picked) ? picked : courseId;
  const course = useQuery({ queryKey: ["course", viewed], queryFn: () => catalog.getCourse({ courseId: viewed }), enabled: !!viewed });
  const progress = useQuery({
    queryKey: progressKey(viewed, learnerId),
    queryFn: () => learning.getCourseProgress({ courseId: viewed, learnerId }),
    enabled: !!viewed,
    staleTime: 0,
  });
  const dash = useQuery({
    queryKey: dashboardKey(courseId, learnerId),
    queryFn: () => learning.getDashboard({ courseId, timeZone: timeZone(), learnerId }),
    enabled: !!courseId,
    staleTime: 0,
  });
  const moved = usePromotion(dash.data, courseId);

  if (course.isPending || progress.isPending || dash.isPending || moved) return <Spinner label={m.loading} />;
  if (course.isError) return <LoadError error={course.error} onRetry={() => course.refetch()} />;
  if (progress.isError) return <LoadError error={progress.error} onRetry={() => progress.refetch()} />;
  if (dash.isError) return <LoadError error={dash.error} onRetry={() => dash.refetch()} />;
  if (!course.data.course) return <NotFoundNote />;
  const Title = guarded ? "h2" : "h1";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <Title className="text-2xl font-semibold tracking-tight">{tx(course.data.course.title)}</Title>
        {!guarded && (
          <Link to="/$subject/history" params={{ subject: subjectId }} className={buttonClass("ghost")}>
            <ClockCounterClockwise size={18} /> {m.history}
          </Link>
        )}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="min-w-0 space-y-3">
          {(sequence.data?.courses.length ?? 0) > 1 && (
            <section className="space-y-2 pb-3">
              <h2 className="text-sm text-muted" title={m.sequence.note}>
                {m.sequence.label}
              </h2>
              <CourseSequence courses={sequence.data?.courses ?? []} currentId={courseId} selected={viewed} onSelect={setPicked} />
            </section>
          )}
          <TopicLegend counts={legendCounts(progress.data.topics)} />
          <TopicGraphButton courseId={viewed} learnerId={learnerId} />
          {/* A topic's page speaks of the current course and of the one who opens it, so only theirs links to them. */}
          <TopicMap
            course={course.data.course}
            topics={progress.data.topics}
            subject={viewed === courseId && !guarded ? subjectId : undefined}
          />
          {history && (
            <section id="history" className="scroll-mt-4 space-y-4 pt-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <ClockCounterClockwise size={20} /> {m.history}
              </h2>
              {history}
            </section>
          )}
        </section>
        <aside className="grid gap-4 max-lg:order-first sm:grid-cols-2 lg:grid-cols-1">
          <GoalsCard d={dash.data} learnerId={learnerId || undefined} />
          <ForecastCard d={dash.data} learnerId={learnerId || undefined} />
        </aside>
      </div>
    </div>
  );
}

import { BookOpen, Swap } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { dashboardKey } from "../lib/guardian.ts";
import { useI18n } from "../lib/i18n.tsx";
import { learning, timeZone } from "../lib/rpc.ts";
import { SubjectMark, type SubjectPlace, useCatalog, useProfile } from "../lib/subject.tsx";
import { ChooseCourse } from "./ChooseCourse.tsx";
import { CourseBar } from "./CourseBar.tsx";
import { Markdown } from "./Markdown.tsx";
import { usePromotion } from "./PlacementReport.tsx";
import { DecidedBy, StartOverCard } from "./SubjectDecisions.tsx";
import { Button, buttonClass, Card } from "./ui.tsx";

/**
 * CourseView is a subject's Course page (docs/experience.md §3): the current course, and the decisions to change it or
 * to start the subject over. With learnerId it is a followed learner's, whose guardian makes those decisions (§5).
 */
export function CourseView({ place, learnerId = "", onChosen }: { place: SubjectPlace; learnerId?: string; onChosen?: () => void }) {
  const { m, tx } = useI18n();
  const list = useCatalog();
  const profile = useProfile();
  const [changing, setChanging] = useState(false);
  const enrollment = place.enrollment;
  const dash = useQuery({
    queryKey: dashboardKey(enrollment?.courseId ?? "", learnerId),
    queryFn: () => learning.getDashboard({ courseId: enrollment?.courseId ?? "", timeZone: timeZone(), learnerId }),
    enabled: !!enrollment,
    staleTime: 0,
  });
  usePromotion(dash.data, enrollment?.courseId ?? "");
  const course = list.data?.courses.find((c) => c.id === enrollment?.courseId);
  // A guardian decides for the learners they follow.
  const canDecide = learnerId ? true : (profile.data?.canDecide ?? false);
  const stats = enrollment?.stats;
  if (!enrollment || !course) return null;
  const Title = learnerId ? "h2" : "h1";

  return (
    <div className="space-y-6">
      <Card className="space-y-4 bg-linear-to-br from-subject-soft/70 via-surface to-surface sm:p-8">
        <div className="flex items-start gap-4">
          <SubjectMark subject={place.subject} size={48} />
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted">
              <BookOpen size={18} /> {m.currentCourse}
            </div>
            <Title className="text-2xl font-semibold tracking-tight sm:text-3xl">{tx(course.title)}</Title>
          </div>
        </div>
        <Markdown source={tx(course.description)} className="text-sm text-muted" />
        {stats && <CourseBar stats={stats} courseId={course.id} learnerId={learnerId} className="max-w-md" />}
        <div>
          <Link to="/courses/$courseId" params={{ courseId: course.id }} className={buttonClass("secondary")}>
            {m.courseOutline}
          </Link>
        </div>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Swap size={18} /> {m.changeCourse}
        </div>
        <p className="max-w-2xl text-sm text-muted">{m.changeCourseWhen}</p>
        {!canDecide ? (
          <DecidedBy />
        ) : changing ? (
          <div className="space-y-3">
            <Button variant="secondary" onClick={() => setChanging(false)}>
              {m.cancel}
            </Button>
            <ChooseCourse
              learnerId={learnerId || undefined}
              subject={place.subject.id}
              current={course.id}
              onChosen={() => {
                setChanging(false);
                onChosen?.();
              }}
            />
          </div>
        ) : (
          <Button variant="secondary" onClick={() => setChanging(true)}>
            {m.changeCourse}
          </Button>
        )}
      </Card>

      {!changing && dash.data && <StartOverCard d={dash.data} learnerId={learnerId || undefined} />}
    </div>
  );
}

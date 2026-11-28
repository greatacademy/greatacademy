import { BookOpen, Swap } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { ChooseCourse } from "../../components/ChooseCourse.tsx";
import { CourseBar } from "../../components/CourseBar.tsx";
import { Markdown } from "../../components/Markdown.tsx";
import { usePromotion } from "../../components/PlacementReport.tsx";
import { DecidedBy, StartOverCard } from "../../components/SubjectDecisions.tsx";
import { Button, buttonClass, Card } from "../../components/ui.tsx";
import { useI18n } from "../../lib/i18n.tsx";
import { learning, timeZone } from "../../lib/rpc.ts";
import { SubjectMark, useCatalog, useProfile, useSubjectPlace } from "../../lib/subject.tsx";

export const Route = createFileRoute("/$subject/course")({ component: CoursePage });

/**
 * CoursePage is what is being learned in the subject: the current course, and the decisions to change it or to start
 * the subject over.
 */
function CoursePage() {
  const { subject } = Route.useParams();
  const place = useSubjectPlace();
  const { m, tx } = useI18n();
  const navigate = useNavigate();
  const list = useCatalog();
  const profile = useProfile();
  const [changing, setChanging] = useState(false);
  const enrollment = place?.enrollment;
  const dash = useQuery({
    queryKey: ["dashboard", enrollment?.courseId],
    queryFn: () => learning.getDashboard({ courseId: enrollment?.courseId ?? "", timeZone: timeZone() }),
    enabled: !!enrollment,
    staleTime: 0,
  });
  usePromotion(dash.data, enrollment?.courseId ?? "");
  const course = list.data?.courses.find((c) => c.id === enrollment?.courseId);
  const canDecide = profile.data?.canDecide ?? false;
  const stats = enrollment?.stats;
  if (!enrollment || !course) return null;

  return (
    <div className="space-y-6">
      <Card className="space-y-4 bg-linear-to-br from-subject-soft/70 via-surface to-surface sm:p-8">
        <div className="flex items-start gap-4">
          {place && <SubjectMark subject={place.subject} size={48} />}
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted">
              <BookOpen size={18} /> {m.currentCourse}
            </div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{tx(course.title)}</h1>
          </div>
        </div>
        <Markdown source={tx(course.description)} className="text-sm text-muted" />
        {stats && <CourseBar stats={stats} courseId={course.id} className="max-w-md" />}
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
              subject={subject}
              current={course.id}
              onChosen={() => {
                setChanging(false);
                void navigate({ to: "/$subject", params: { subject } });
              }}
            />
          </div>
        ) : (
          <Button variant="secondary" onClick={() => setChanging(true)}>
            {m.changeCourse}
          </Button>
        )}
      </Card>

      {!changing && dash.data && <StartOverCard d={dash.data} />}
    </div>
  );
}

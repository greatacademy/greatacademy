import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { CourseView } from "../../components/CourseView.tsx";
import { useSubjectPlace } from "../../lib/subject.tsx";

export const Route = createFileRoute("/$subject/course")({ component: CoursePage });

/**
 * CoursePage is what is being learned in the subject: the current course, and the decisions to change it or to start
 * the subject over.
 */
function CoursePage() {
  const { subject } = Route.useParams();
  const place = useSubjectPlace();
  const navigate = useNavigate();
  if (!place) return null;
  return <CourseView place={place} onChosen={() => void navigate({ to: "/$subject", params: { subject } })} />;
}

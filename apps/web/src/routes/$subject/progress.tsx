import { createFileRoute } from "@tanstack/react-router";

import { ProgressView } from "../../components/ProgressView.tsx";
import { useSubjectPlace } from "../../lib/subject.tsx";

export const Route = createFileRoute("/$subject/progress")({ component: Progress });

/** Progress is how far the learner is in the subject's current course. */
function Progress() {
  const place = useSubjectPlace();
  return <ProgressView courseId={place?.enrollment?.courseId ?? ""} subjectId={place?.subject.id ?? ""} />;
}

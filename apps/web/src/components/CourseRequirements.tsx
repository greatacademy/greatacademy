import type { CourseRequirement } from "@ga/proto/catalog/v1/catalog_pb";
import { Link } from "@tanstack/react-router";

import { useI18n } from "../lib/i18n.tsx";
import { SubjectMark, useCatalog } from "../lib/subject.tsx";

/**
 * CourseRequirements lists the courses of other subjects a course assumes (docs/physics-curriculum.md §11), each with
 * its subject's mark and name and linked to its page; enrolling is never refused for them. In full it is a section of a
 * course's page; `compact`, a line of a course's card in a list, where `plain` leaves out the links when the card is
 * itself a link.
 */
export function CourseRequirements({
  requires,
  compact,
  plain,
}: {
  requires: readonly CourseRequirement[];
  compact?: boolean;
  plain?: boolean;
}) {
  const { m, tx } = useI18n();
  const subjects = useCatalog().data?.subjects;
  if (requires.length === 0) return null;
  // The mark is the subject's own, from the catalog; before it loads, the first letter of the subject's name.
  const mark = (r: CourseRequirement) => ({
    id: r.subjectId,
    mark: subjects?.find((s) => s.id === r.subjectId)?.mark ?? [...tx(r.subjectTitle)][0] ?? "",
  });
  const name = (r: CourseRequirement) => (
    <>
      <span className="font-medium text-ink">{tx(r.courseTitle)}</span>
      <span className="text-muted"> · {tx(r.subjectTitle)}</span>
      {r.alongside && <span className="text-muted">{m.requiresAlongside}</span>}
    </>
  );
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
        <span>{m.requiresShort}</span>
        {requires.map((r) => (
          <span key={r.courseId} className="inline-flex items-center gap-1.5">
            <SubjectMark subject={mark(r)} size={16} />
            {plain ? (
              <span>{name(r)}</span>
            ) : (
              <Link to="/courses/$courseId" params={{ courseId: r.courseId }} target="_blank" className="hover:underline">
                {name(r)}
              </Link>
            )}
          </span>
        ))}
      </div>
    );
  }
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold">{m.requiresTitle}</h2>
      <p className="text-sm text-muted">{m.requiresNote}</p>
      <ul className="flex flex-wrap gap-2">
        {requires.map((r) => (
          <li key={r.courseId}>
            <Link
              to="/courses/$courseId"
              params={{ courseId: r.courseId }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pr-3 pl-1 text-sm transition hover:border-accent/50"
            >
              <SubjectMark subject={mark(r)} size={22} />
              <span>{name(r)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

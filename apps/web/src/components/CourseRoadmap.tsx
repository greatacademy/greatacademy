import { layoutRoadmap, prerequisitesOf, ROADMAP_SIZE } from "@ga/design";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { useSession } from "../lib/auth.ts";
import { useI18n } from "../lib/i18n.tsx";
import { learning, timeZone } from "../lib/rpc.ts";
import { useCatalog } from "../lib/subject.tsx";

/**
 * CourseRoadmap draws a subject's courses as a map, the first ones at the bottom and each course above the courses it
 * builds on (docs/experience.md §4). Each box opens the course's page; pointing at one lights the way up to it, and
 * the learner's current courses are filled in. A finger cannot point, so on a touch screen the first tap on a box lights
 * its way and a second tap opens it, as in the apps.
 */
export function CourseRoadmap({ subject }: { subject: string }) {
  const { m, tx } = useI18n();
  const { data: session } = useSession();
  const courses = useCatalog();
  const profile = useQuery({
    queryKey: ["profile"],
    queryFn: () => learning.getProfile({ timeZone: timeZone() }),
    enabled: !!session,
  });
  const [lit, setLit] = useState<string>();
  // touched is the box a finger lit, which stays lit until another tap; finger is whether the last press was a finger's.
  const [touched, setTouched] = useState<string>();
  const finger = useRef(false);

  const list = useMemo(() => (courses.data?.courses ?? []).filter((c) => c.subjectId === subject && !c.retired), [courses.data, subject]);
  const map = useMemo(() => layoutRoadmap(list), [list]);
  const shown = lit ?? touched;
  const path = useMemo(() => (shown ? prerequisitesOf(list, shown) : undefined), [list, shown]);
  if (list.length < 2) return null;

  const mine = new Set(profile.data?.enrollments.map((e) => e.courseId));
  const byId = new Map(list.map((c) => [c.id, c]));
  const { boxWidth, boxHeight } = ROADMAP_SIZE;

  return (
    <section className="space-y-3" aria-labelledby="roadmap-title">
      <div className="space-y-1">
        <h2 id="roadmap-title" className="text-lg font-semibold">
          {m.roadmap}
        </h2>
        <p className="text-sm text-muted">{m.roadmapIntro}</p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface px-4 py-6 [scrollbar-width:thin]">
        {/* biome-ignore lint/a11y/noStaticElementInteractions: a tap beside the boxes only puts out the lit way. */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: the keyboard lights a way by focus, which leaving puts out. */}
        <div
          className="relative mx-auto"
          style={{ width: map.width, height: map.height }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setTouched(undefined);
          }}
        >
          {/* Each set of lines is one path, so that lines sharing their way to a junction do not darken it. */}
          <svg width={map.width} height={map.height} className="absolute inset-0 overflow-visible" aria-hidden="true">
            <path
              d={map.edges
                .filter((e) => !(path?.has(e.from) && path.has(e.to)))
                .map((e) => e.path)
                .join(" ")}
              fill="none"
              strokeWidth={1.25}
              className={`stroke-muted transition-opacity ${path ? "opacity-15" : "opacity-50"}`}
            />
            {path && (
              <path
                d={map.edges
                  .filter((e) => path.has(e.from) && path.has(e.to))
                  .map((e) => e.path)
                  .join(" ")}
                fill="none"
                strokeWidth={2}
                className="stroke-subject"
              />
            )}
          </svg>
          {map.boxes.map((b) => {
            const c = byId.get(b.id);
            if (!c) return null;
            const yours = mine.has(b.id);
            const dim = !!path && !path.has(b.id);
            return (
              <Link
                key={b.id}
                to="/courses/$courseId"
                params={{ courseId: b.id }}
                title={yours ? `${tx(c.title)} · ${m.roadmapYours}` : tx(c.title)}
                onPointerDown={(e) => {
                  finger.current = e.pointerType === "touch";
                }}
                onClick={(e) => {
                  if (!finger.current || touched === b.id) return;
                  e.preventDefault();
                  setTouched(b.id);
                }}
                onMouseEnter={() => setLit(b.id)}
                onMouseLeave={() => setLit(undefined)}
                onFocus={() => setLit(b.id)}
                onBlur={() => setLit(undefined)}
                style={{ left: b.x, top: b.y, width: boxWidth, height: boxHeight }}
                className={`absolute flex items-center justify-center rounded-xl border px-2 text-center text-xs leading-tight font-medium transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-subject ${
                  yours
                    ? "border-subject bg-subject text-on-subject"
                    : "border-subject/25 bg-subject-soft text-on-subject-soft hover:border-subject"
                } ${dim ? "opacity-40" : ""}`}
              >
                <span className="line-clamp-2">{tx(c.title)}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { fromJsonString } from "@bufbuild/protobuf";
import { GetCourseResponseSchema } from "@ga/proto/catalog/v1/catalog_pb";
import { ArrowRight } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { LoadError, NotFoundNote } from "../../components/LoadError.tsx";
import { Markdown } from "../../components/Markdown.tsx";
import { buttonClass, Card, Spinner } from "../../components/ui.tsx";
import { useSession } from "../../lib/auth.ts";
import { courseSeed } from "../../lib/catalog-seed.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { localizedPath, SITE } from "../../lib/locale-path.ts";
import { catalog, learning, timeZone } from "../../lib/rpc.ts";
import { SubjectChip, useSubjectOfCourse } from "../../lib/subject.tsx";

/** plain is a course's Markdown description as one line of text, for the page's description. */
const plain = (md: string) =>
  md
    .replace(/[*_`#>]/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

export const Route = createFileRoute("/courses/$courseId")({
  // The server renders the course with its outline in it; a course that does not exist is not found, with a 404.
  loader: async ({ params }) => {
    const seed = await courseSeed({ data: params.courseId });
    if (seed === "missing") throw notFound();
    return { seed };
  },
  head: ({ params, loaderData, matches }) => {
    const seed = loaderData?.seed;
    const course = seed === undefined ? undefined : fromJsonString(GetCourseResponseSchema, seed).course;
    if (!course) return {};
    const locale = (matches[0]?.loaderData as { locale?: string } | undefined)?.locale ?? "en";
    const zh = locale === "zh-CN";
    const pick = (t: { values: Record<string, string> } | undefined) => t?.values[locale] ?? t?.values.en ?? "";
    const title = `${pick(course.title)} · ${pick(course.subjectTitle)} · Great Academy`;
    const description = plain(pick(course.description)).slice(0, 300);
    const url = `${SITE}${localizedPath(`/courses/${params.courseId}`, zh ? "zh-CN" : "en")}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: pick(course.title),
            description,
            url,
            inLanguage: zh ? "zh-CN" : "en",
            about: pick(course.subjectTitle),
            provider: { "@type": "EducationalOrganization", name: "Great Academy", url: "https://greatacademy.dev/" },
          }),
        },
      ],
    };
  },
  component: CoursePage,
});

/** CoursePage introduces a course and names its subject. A course is chosen on its subject's Course page, not here. */
function CoursePage() {
  const { courseId } = Route.useParams();
  const { m, tx } = useI18n();
  const { data: session } = useSession();
  const { seed } = Route.useLoaderData();
  const course = useQuery({
    queryKey: ["course", courseId],
    queryFn: () => catalog.getCourse({ courseId }),
    initialData: seed === undefined ? undefined : () => fromJsonString(GetCourseResponseSchema, seed),
  });
  const profile = useQuery({
    queryKey: ["profile"],
    queryFn: () => learning.getProfile({ timeZone: timeZone() }),
    enabled: !!session,
  });
  const current = profile.data?.enrollments.some((e) => e.courseId === courseId);
  const subject = useSubjectOfCourse(courseId);

  if (course.isPending) return <Spinner label={m.loading} />;
  if (course.isError) return <LoadError error={course.error} onRetry={() => course.refetch()} />;
  if (!course.data.course) return <NotFoundNote />;
  const c = course.data.course;

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        {subject ? (
          <Link to="/courses" search={{ subject: subject.id }} className="inline-flex">
            <SubjectChip subject={subject} size={24} className="text-sm" />
          </Link>
        ) : (
          <div className="text-sm font-medium text-muted">{tx(c.subjectTitle)}</div>
        )}
        <h1 className="text-3xl font-semibold tracking-tight">{tx(c.title)}</h1>
        <Markdown source={tx(c.description)} className="max-w-2xl text-muted" />
        <div className="text-sm text-muted">
          {c.topicCount} {m.topics} · {c.xp} XP
        </div>
        <div className="pt-2">
          {!session ? (
            <div className="flex items-center gap-3">
              <Link to="/sign-in" search={{ next: `/courses/${courseId}` }} className={buttonClass("primary")}>
                {m.signIn}
              </Link>
              <span className="text-sm text-muted">{m.signInToLearn}</span>
            </div>
          ) : current ? (
            <Link to="/$subject" params={{ subject: c.subjectId }} className={buttonClass("primary")}>
              {m.continueLearning} <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to="/$subject/course" params={{ subject: c.subjectId }} className="text-sm text-accent">
              {m.changeCourse}
            </Link>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {c.units.map((u, ui) => (
          <Card key={tx(u.title)}>
            <h2 className="mb-4 text-lg font-semibold">
              <span className="mr-2 text-muted">{ui + 1}.</span>
              {tx(u.title)}
            </h2>
            <div className="space-y-5">
              {u.modules.map((mod) => (
                <div key={tx(mod.title)} className="space-y-2">
                  <h3 className="text-sm font-medium text-muted">{tx(mod.title)}</h3>
                  <ul className="divide-y divide-line rounded-xl border border-line">
                    {mod.topics.map((t) => (
                      <li key={t.id} className="flex items-start justify-between gap-4 px-4 py-3">
                        <div className="space-y-0.5">
                          <div className="font-medium">{tx(t.title)}</div>
                          <Markdown source={tx(t.summary)} className="text-sm text-muted" />
                        </div>
                        <span className="shrink-0 text-xs text-muted">{t.xp} XP</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { ArrowRight, Check, ShieldCheck } from "@phosphor-icons/react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { EndBand, HowSteps, inner, LandingFooter, pitchOf, Section, Shelves, StartLink, TryCard } from "../components/Landing.tsx";
import { NotFoundNote } from "../components/LoadError.tsx";
import { Spinner } from "../components/ui.tsx";
import { subjectIds } from "../lib/catalog-figures.ts";
import { useI18n } from "../lib/i18n.tsx";
import { landingText, useLandingText } from "../lib/landing-text.ts";
import { pageLocale } from "../lib/locale.ts";
import { SubjectMark, useCatalog } from "../lib/subject.tsx";

/** SHARE_PICTURES are the subjects with a share picture of their own in public/og; another shows the home page's. */
const SHARE_PICTURES = new Set(["math", "english", "chinese"]);

export const Route = createFileRoute("/subjects/$subject")({
  loader: async ({ params, location }) => {
    if (!subjectIds.includes(params.subject)) throw notFound();
    return { locale: await pageLocale(location) };
  },
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ params, loaderData }) => {
    const pitch = pitchOf(landingText(loaderData?.locale ?? "en").subjects, params.subject);
    if (!pitch) return {};
    const title = `${pitch.title} · Great Academy`;
    return {
      meta: [
        { title },
        { name: "description", content: pitch.description },
        { property: "og:title", content: title },
        { property: "og:description", content: pitch.description },
        {
          property: "og:image",
          content: `https://greatacademy.dev/og/${SHARE_PICTURES.has(params.subject) ? params.subject : "home"}${loaderData?.locale === "zh-CN" ? ".zh-CN" : ""}.png`,
        },
      ],
    };
  },
  component: SubjectPage,
});

/** SubjectPage introduces one subject to a visitor: what it teaches, a question to try, its courses and its price. */
function SubjectPage() {
  const { subject: id } = Route.useParams();
  const t = useLandingText();
  const { m, tx } = useI18n();
  const catalog = useCatalog();
  const subject = catalog.data?.subjects.find((s) => s.id === id);
  const pitch = pitchOf(t.subjects, id);
  if (catalog.isPending) return <Spinner label={m.loading} />;
  if (!subject || !pitch) return <NotFoundNote />;
  const name = tx(subject.title);
  const courses = catalog.data?.courses.filter((c) => c.subjectId === id && !c.retired).length ?? 0;
  return (
    <div data-subject={id}>
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-gradient-to-b from-subject-soft/70 to-transparent" />
        <div className={`${inner} grid items-center gap-12 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.1fr_1fr]`}>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <SubjectMark subject={subject} size={44} />
              <span className="text-lg font-semibold">{name}</span>
              {courses > 0 && <span className="text-sm text-muted">· {t.courseCount(courses)}</span>}
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{pitch.tagline}</h1>
            <p className="max-w-xl text-lg text-pretty text-muted">{pitch.body}</p>
            <ul className="space-y-2">
              {pitch.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-subject" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">
              <span className="font-medium text-ink">{t.subjectStandards}:</span> {pitch.standards}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <StartLink />
              <a href="#courses" className="inline-flex items-center gap-1.5 text-sm font-semibold text-subject">
                {t.subjectCourses(name)} <ArrowRight size={14} weight="bold" />
              </a>
            </div>
            <p className="flex items-start gap-2 text-sm text-muted">
              <ShieldCheck size={18} weight="duotone" className="mt-px shrink-0 text-accent" />
              {t.promise}
            </p>
          </div>
          <TryCard question={pitch.question} label={t.tryLabel} />
        </div>
      </section>

      <Section id="courses" tint title={t.subjectCourses(name)} intro={t.catalogIntro}>
        <div className="space-y-6">
          <Shelves subject={id} />
          <Link to="/courses" search={{ subject: id }} className="inline-flex items-center gap-1.5 text-sm font-semibold text-subject">
            {t.seeCourses} <ArrowRight size={14} weight="bold" />
          </Link>
        </div>
      </Section>

      <Section id="how" title={t.subjectHow} intro={t.howIntro}>
        <HowSteps />
      </Section>

      <EndBand />
      <LandingFooter />
    </div>
  );
}

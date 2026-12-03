import { CalendarCheck, Clock, Gauge, MagnifyingGlass, PersonSimpleRun, SkipForward, Target, Wrench } from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Faq, Section } from "../components/Landing.tsx";
import { Cards, PageEnd, PageHero, pageMeta } from "../components/Pages.tsx";
import { PathArt } from "../components/SiteArt.tsx";
import { pageLocale } from "../lib/locale.ts";
import { pagesText, usePagesText } from "../lib/pages-text.ts";
import { SubjectMark, useCatalog } from "../lib/subject.tsx";

export const Route = createFileRoute("/adults")({
  loader: async ({ location }) => ({ locale: await pageLocale(location) }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => pageMeta(pagesText(loaderData?.locale ?? "en").adults),
  component: AdultsPage,
});

const PATH_SUBJECTS = ["math", "english", "chinese"] as const;

/** AdultsPage is for adults coming back to a subject: why they learn quickly, where they start, and how it fits a week. */
function AdultsPage() {
  const t = usePagesText().adults;
  const subjects = useCatalog().data?.subjects ?? [];
  return (
    <>
      <PageHero head={t} art={<PathArt />} />

      <Section id="why" tint title={t.whyTitle}>
        <Cards items={t.why} icons={[SkipForward, MagnifyingGlass, Clock, PersonSimpleRun]} />
      </Section>

      <Section id="paths" title={t.pathsTitle} intro={t.pathsIntro}>
        <div className="grid gap-5 md:grid-cols-3">
          {t.paths.map((p, i) => {
            const id = PATH_SUBJECTS[i] ?? "math";
            const subject = subjects.find((s) => s.id === id);
            return (
              <Link
                key={p.title}
                to="/subjects/$subject"
                params={{ subject: id }}
                className="space-y-3 rounded-2xl border border-line bg-surface p-6 shadow-card transition hover:border-accent/50"
              >
                <div className="flex items-center gap-3">
                  {subject && <SubjectMark subject={subject} size={32} />}
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                </div>
                <p className="text-muted">{p.body}</p>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section id="week" tint title={t.weekTitle}>
        <Cards items={t.week} icons={[Target, CalendarCheck, Gauge]} columns={3} />
        <div className="flex max-w-3xl gap-4 rounded-2xl border border-line bg-page p-6">
          <Wrench size={26} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
          <div className="space-y-1.5">
            <h3 className="font-semibold">{t.honestTitle}</h3>
            <p className="text-muted">{t.honest}</p>
          </div>
        </div>
      </Section>

      <Faq title={t.faqTitle} items={t.faq} />

      <PageEnd />
    </>
  );
}

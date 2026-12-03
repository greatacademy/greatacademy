import { ArrowRight, BookOpen, Prohibit } from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Section } from "../components/Landing.tsx";
import { PageEnd, PageHero, pageMeta } from "../components/Pages.tsx";
import { IdeaArt } from "../components/SiteArt.tsx";
import { pageLocale } from "../lib/locale.ts";
import { pagesText, usePagesText } from "../lib/pages-text.ts";

export const Route = createFileRoute("/science")({
  loader: async ({ location }) => ({ locale: await pageLocale(location) }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => pageMeta(pagesText(loaderData?.locale ?? "en").science),
  component: SciencePage,
});

/** SciencePage sets out the research the courses are built on, what each course does with it, and where to read more. */
function SciencePage() {
  const t = usePagesText().science;
  const art = (
    <ul className="grid grid-cols-2 gap-4">
      {t.principles.slice(0, 4).map((p, i) => (
        <li key={p.title} className="space-y-2 rounded-2xl border border-line bg-surface p-4 shadow-card">
          <IdeaArt index={i} />
          <p className="text-center text-sm font-medium">{p.title}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <PageHero head={t} art={art} />

      <Section id="ideas" tint title={t.principlesTitle}>
        <ol className="grid gap-5 md:grid-cols-2">
          {t.principles.map((p, i) => (
            <li key={p.title} className="space-y-4 rounded-2xl border border-line bg-page p-6">
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold">{p.title}</h3>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">{t.researchLabel}</p>
                <p className="text-pretty">{p.research}</p>
              </div>
              <div className="space-y-1 border-l-2 border-accent pl-4">
                <p className="text-xs font-semibold tracking-wide text-accent uppercase">{t.practiceLabel}</p>
                <p className="text-pretty text-muted">{p.practice}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="avoid" title={t.avoidTitle} intro={t.avoidIntro}>
        <ul className="grid gap-5 md:grid-cols-3">
          {t.avoid.map((item) => (
            <li key={item.title} className="space-y-2 rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center gap-2">
                <Prohibit size={22} weight="duotone" className="shrink-0 text-muted" />
                <h3 className="font-semibold">{item.title}</h3>
              </div>
              <p className="text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="reading" tint title={t.readingTitle} intro={t.readingIntro}>
        <ul className="max-w-4xl space-y-4">
          {t.references.map((r) => (
            <li key={r.title} className="flex gap-3 text-sm">
              <BookOpen size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
              <span lang="en">
                {r.authors} ({r.year}). <span className="font-medium text-ink">{r.title}.</span>{" "}
                <span className="text-muted italic">{r.source}.</span>
              </span>
            </li>
          ))}
        </ul>
        <Link to="/how-it-works" className="inline-flex items-center gap-1.5 font-semibold text-accent">
          {t.howLink} <ArrowRight size={16} weight="bold" />
        </Link>
      </Section>

      <PageEnd />
    </>
  );
}

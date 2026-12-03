import { ArrowRight, CaretDown } from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { inner } from "../components/Landing.tsx";
import { PageEnd, pageMeta } from "../components/Pages.tsx";
import { pageLocale } from "../lib/locale.ts";
import { pagesText, usePagesText } from "../lib/pages-text.ts";

export const Route = createFileRoute("/faq")({
  loader: async ({ location }) => ({ locale: await pageLocale(location) }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => {
    const t = pagesText(loaderData?.locale ?? "en").faq;
    // The questions and answers for search engines, word for word as the page shows them.
    const faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.groups.flatMap((g) =>
        g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
      ),
    };
    return { ...pageMeta(t), scripts: [{ type: "application/ld+json", children: JSON.stringify(faq) }] };
  },
  component: FaqPage,
});

const slug = (i: number) => `group-${i + 1}`;

/** FaqPage answers common questions, grouped by topic, with the groups listed beside them to jump to. */
function FaqPage() {
  const t = usePagesText().faq;
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[24rem] bg-gradient-to-b from-accent-soft/60 to-transparent" />
        <div className={`${inner} max-w-3xl space-y-5 pt-12 pb-10 sm:pt-24`}>
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">{t.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{t.heading}</h1>
          <p className="text-lg text-pretty text-muted">
            {t.lead}{" "}
            <Link to="/docs/$" params={{ _splat: "" }} className="inline-flex items-center gap-1 font-semibold text-accent">
              {t.docsLink} <ArrowRight size={16} weight="bold" />
            </Link>
          </p>
        </div>
      </section>
      <div className={`${inner} grid gap-10 pb-20 lg:grid-cols-[14rem_1fr]`}>
        <nav aria-label={t.title} className="lg:sticky lg:top-20 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {t.groups.map((g, i) => (
              <li key={g.title}>
                <a
                  href={`#${slug(i)}`}
                  className="block rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-surface hover:text-ink max-lg:border max-lg:border-line"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl space-y-12">
          {t.groups.map((g, i) => (
            <section key={g.title} id={slug(i)} className="scroll-mt-20 space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight">{g.title}</h2>
              <div className="divide-y divide-line border-y border-line">
                {g.items.map((item) => (
                  <details key={item.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <CaretDown size={16} className="shrink-0 text-muted transition group-open:rotate-180" />
                    </summary>
                    <p className="mt-2 text-pretty text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <PageEnd />
    </>
  );
}

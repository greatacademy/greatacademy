import { createFileRoute, notFound } from "@tanstack/react-router";

import { EndBand, LandingFooter } from "../../components/Landing.tsx";
import { NotFoundNote } from "../../components/LoadError.tsx";
import { useI18n } from "../../lib/i18n.tsx";
import { LEGAL_PAGES, legalPage } from "../../lib/legal.ts";
import { pageLocale } from "../../lib/locale.ts";

export const Route = createFileRoute("/legal/$page")({
  loader: async ({ params, location }) => {
    if (!LEGAL_PAGES.some((p) => p === params.page)) throw notFound();
    return { locale: await pageLocale(location) };
  },
  head: ({ params, loaderData }) => {
    const content = legalPage(params.page, loaderData?.locale ?? "en");
    return {
      meta: content
        ? [{ title: `${content.title} · Great Academy` }, { name: "description", content: content.intro }]
        : [{ title: "Great Academy" }],
    };
  },
  component: Legal,
});

function Legal() {
  const { page } = Route.useParams();
  const { locale } = useI18n();
  const content = legalPage(page, locale);
  if (!content) return <NotFoundNote />;
  // A public page like the landing pages: their header and colors (routes/__root.tsx), and their call to begin and footer.
  return (
    <>
      <article className="mx-auto max-w-2xl space-y-6 px-4 pt-10 pb-20 sm:px-6 sm:pt-14">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">{content.title}</h1>
          <p className="text-sm text-muted">{content.intro}</p>
        </header>
        {content.sections.map((s) => (
          <section key={s.heading} className="space-y-2">
            <h2 className="text-lg font-semibold">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.items && (
              <ul className="list-disc space-y-1 pl-5">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
      <EndBand />
      <LandingFooter />
    </>
  );
}

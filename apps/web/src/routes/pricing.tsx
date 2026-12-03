import { createFileRoute } from "@tanstack/react-router";

import { EndBand, Faq, inner, LandingFooter, PricingPlans, StickyStart } from "../components/Landing.tsx";
import { getLocale } from "../lib/locale.ts";
import { siteText, useSiteText } from "../lib/site-text.ts";

export const Route = createFileRoute("/pricing")({
  loader: async () => ({ locale: await getLocale() }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => {
    const t = siteText(loaderData?.locale ?? "en").pricing;
    const title = `${t.title} · Great Academy`;
    return {
      meta: [
        { title },
        { name: "description", content: t.description },
        { property: "og:title", content: title },
        { property: "og:description", content: t.description },
      ],
      links: [{ rel: "canonical", href: "https://greatacademy.dev/pricing" }],
    };
  },
  component: PricingPage,
});

/** PricingPage states the plans and their prices, read from the server, with what they include and how refunds work. */
function PricingPage() {
  const t = useSiteText().pricing;
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[24rem] bg-gradient-to-b from-accent-soft/60 to-transparent" />
        <div className={`${inner} space-y-10 pt-12 pb-16 sm:pt-20 sm:pb-24`}>
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">{t.title}</p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{t.heading}</h1>
            <p className="text-lg text-pretty text-muted">{t.lead}</p>
          </div>
          <PricingPlans />
        </div>
      </section>
      <Faq title={t.faqTitle} items={t.faq} />
      <EndBand />
      <LandingFooter />
      <StickyStart />
    </>
  );
}

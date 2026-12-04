import { fromJsonString } from "@bufbuild/protobuf";
import { ListPlansResponseSchema } from "@ga/proto/billing/v1/billing_pb";
import { createFileRoute } from "@tanstack/react-router";

import { EndBand, Faq, inner, LandingFooter, PlanTable, PricingPlans } from "../components/Landing.tsx";
import { plansSeed } from "../lib/catalog-seed.ts";
import { type Locale, pageLocale } from "../lib/locale.ts";
import { localizedPath, SITE } from "../lib/locale-path.ts";
import { siteText, useSiteText } from "../lib/site-text.ts";

export const Route = createFileRoute("/pricing")({
  loader: async ({ location }) => {
    const [locale, plans] = await Promise.all([pageLocale(location), plansSeed()]);
    return { locale, plans };
  },
  staleTime: 60 * 60_000,
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? "en";
    const t = siteText(locale).pricing;
    const title = `${t.title} · Great Academy`;
    const offers = offersOf(loaderData?.plans, locale);
    return {
      meta: [
        { title },
        { name: "description", content: t.description },
        { property: "og:title", content: title },
        { property: "og:description", content: t.description },
      ],
      scripts: offers ? [{ type: "application/ld+json", children: JSON.stringify(offers) }] : [],
    };
  },
  component: PricingPage,
});

/** PricingPage states the plans and their prices, read from the server, with what they include and the free part to try first. */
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
          <PricingPlans seed={Route.useLoaderData().plans} />
          <PlanTable seed={Route.useLoaderData().plans} />
        </div>
      </section>
      <Faq title={t.faqTitle} items={t.faq} />
      <EndBand />
      <LandingFooter />
    </>
  );
}

/**
 * offersOf describes the plans for search engines as a product with an offer per plan and billing period, at the prices
 * the server states; without them there is nothing to describe.
 */
function offersOf(seed: string | undefined, locale: Locale) {
  if (seed === undefined) return undefined;
  const plans = fromJsonString(ListPlansResponseSchema, seed).plans;
  if (plans.length === 0) return undefined;
  const zh = locale === "zh-CN";
  const url = `${SITE}${localizedPath("/pricing", zh ? "zh-CN" : "en")}`;
  const offer = (name: string, cents: number, period: "P1M" | "P1Y") => ({
    "@type": "Offer",
    name,
    url,
    price: (cents / 100).toFixed(2),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: (cents / 100).toFixed(2),
      priceCurrency: "USD",
      billingDuration: period,
    },
  });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Great Academy",
    description: siteText(locale).pricing.description,
    url,
    brand: { "@type": "Brand", name: "Great Academy" },
    offers: [
      // The free part of every subject, which each account starts on (docs/billing.md §1).
      {
        "@type": "Offer",
        name: zh ? "免费部分" : "Free part",
        url,
        price: "0.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      ...plans.flatMap((p) => {
        const name = p.title?.values[locale] || p.title?.values.en || p.scope;
        return [offer(name, p.monthCents, "P1M"), offer(name, p.yearCents, "P1Y")];
      }),
    ],
  };
}

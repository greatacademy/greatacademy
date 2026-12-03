import {
  ArrowRight,
  BookOpenText,
  CalendarCheck,
  ChartLineUp,
  ClipboardText,
  CreditCard,
  Eye,
  HouseLine,
  ListChecks,
  ShieldCheck,
  Student,
  Target,
  UserPlus,
  UsersThree,
} from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Section } from "../components/Landing.tsx";
import { Cards, PageEnd, PageHero, pageMeta } from "../components/Pages.tsx";
import { FamilyArt } from "../components/SiteArt.tsx";
import { pageLocale } from "../lib/locale.ts";
import { pagesText, usePagesText } from "../lib/pages-text.ts";

export const Route = createFileRoute("/families")({
  loader: async ({ location }) => ({ locale: await pageLocale(location) }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => pageMeta(pagesText(loaderData?.locale ?? "en").families),
  component: FamiliesPage,
});

/** FamiliesPage is for guardians: children's accounts, what a guardian decides and sees, homeschooling and privacy. */
function FamiliesPage() {
  const t = usePagesText().families;
  return (
    <>
      <PageHero head={t} art={<FamilyArt />} />

      <Section id="accounts" tint title={t.accountsTitle}>
        <Cards items={t.accounts} icons={[UserPlus, Student, CreditCard]} columns={3} />
      </Section>

      <Section id="decide" title={t.decideTitle} intro={t.decideIntro}>
        <Cards items={t.decide} icons={[BookOpenText, Target, CalendarCheck, ListChecks]} />
      </Section>

      <Section id="see" tint title={t.seeTitle}>
        <Cards items={t.see} icons={[UsersThree, Eye, ClipboardText, ChartLineUp]} />
      </Section>

      <Section id="homeschool" title={t.homeTitle}>
        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-3xl space-y-5 text-lg text-pretty">
            {t.home.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="space-y-3 rounded-2xl border border-line bg-surface p-6 shadow-card">
            <HouseLine size={28} weight="duotone" className="text-accent" />
            <h3 className="text-lg font-semibold">{t.schoolTitle}</h3>
            <p className="text-muted">{t.school}</p>
          </div>
        </div>
      </Section>

      <Section id="privacy" tint title={t.privacyTitle}>
        <div className="flex max-w-3xl gap-4">
          <ShieldCheck size={28} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
          <div className="space-y-4">
            <p className="text-lg text-pretty">{t.privacy}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-accent">
              <Link to="/legal/$page" params={{ page: "privacy" }} className="inline-flex items-center gap-1.5">
                {t.privacyLink} <ArrowRight size={16} weight="bold" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center gap-1.5">
                {t.pricingLink} <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <PageEnd />
    </>
  );
}

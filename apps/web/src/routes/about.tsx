import {
  ArrowRight,
  Brain,
  Briefcase,
  ChalkboardTeacher,
  HandPalm,
  HouseLine,
  type Icon,
  MapTrifold,
  NotePencil,
  Path,
  Prohibit,
  Student,
} from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { EndBand, inner, LandingFooter, Section, StartLink, StickyStart } from "../components/Landing.tsx";
import { BeliefArt, FoundationArt, IdeaArt } from "../components/SiteArt.tsx";
import { useLandingText } from "../lib/landing-text.ts";
import { getLocale } from "../lib/locale.ts";
import { siteText, useSiteText } from "../lib/site-text.ts";

export const Route = createFileRoute("/about")({
  loader: async () => ({ locale: await getLocale() }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => {
    const t = siteText(loaderData?.locale ?? "en").about;
    const title = `${t.title} · Great Academy`;
    return {
      meta: [
        { title },
        { name: "description", content: t.description },
        { property: "og:title", content: title },
        { property: "og:description", content: t.description },
      ],
      links: [{ rel: "canonical", href: "https://greatacademy.dev/about" }],
    };
  },
  component: AboutPage,
});

/** AboutPage says why Great Academy exists, how it saves a learner's time, and the principles of its courses. */
function AboutPage() {
  const t = useSiteText().about;
  const lt = useLandingText();
  const nativeIcons: readonly Icon[] = [MapTrifold, Path, NotePencil, HandPalm];
  const audienceIcons: readonly Icon[] = [Student, Briefcase, HouseLine, ChalkboardTeacher];
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-gradient-to-b from-accent-soft/60 to-transparent" />
        <div className={`${inner} grid items-center gap-12 pt-12 pb-16 sm:pt-24 sm:pb-24 lg:grid-cols-[1.4fr_1fr]`}>
          <div className="max-w-3xl space-y-6">
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">{t.eyebrow}</p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{t.heading}</h1>
            <p className="text-lg text-pretty text-muted sm:text-xl">{t.lead}</p>
            <StartLink />
          </div>
          <div className="mx-auto w-full max-w-xs sm:max-w-sm">
            <FoundationArt />
          </div>
        </div>
      </section>

      <Section id="vision" tint title={t.visionTitle}>
        <div className="grid gap-8 md:grid-cols-3">
          {t.vision.map((p, i) => (
            <div key={p} className="space-y-4">
              <BeliefArt index={i} />
              <p className="text-lg text-pretty">{p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="ai" title={t.nativeTitle} intro={t.nativeIntro}>
        <div className="grid gap-5 md:grid-cols-2">
          {t.native.map((item, i) => {
            const NativeIcon = nativeIcons[i] ?? Brain;
            return (
              <div key={item.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <NativeIcon size={24} weight="duotone" />
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-muted">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="principles" tint title={t.principlesTitle} intro={t.principlesIntro}>
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.map((p, i) => (
            <li key={p.title} className="space-y-2 border-t-2 border-accent pt-4">
              <span className="text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="for" title={t.forTitle} intro={t.forIntro}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lt.audiences.map((a, i) => {
            const AudienceIcon = audienceIcons[i] ?? Student;
            return (
              <div key={a.title} className="space-y-3 rounded-2xl border border-line bg-surface p-6 shadow-card">
                <AudienceIcon size={28} weight="duotone" className="text-accent" />
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <p className="text-muted">{a.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="research" tint title={t.researchTitle}>
        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-3xl space-y-5 text-lg text-pretty">
            {t.research.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link to="/courses" className="inline-flex items-center gap-1.5 text-base font-semibold text-accent">
              {lt.seeCourses} <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
            {t.researchIdeas.map((idea, i) => (
              <li key={idea} className="space-y-2 rounded-2xl border border-line bg-page p-4">
                <IdeaArt index={i} />
                <p className="text-center text-sm font-medium">{idea}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="not" title={t.notTitle}>
        <ul className="grid max-w-4xl gap-4 sm:grid-cols-2">
          {t.not.map((line) => (
            <li key={line} className="flex gap-3 rounded-2xl border border-line bg-surface p-5">
              <Prohibit size={22} weight="duotone" className="mt-0.5 shrink-0 text-bad" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Section>

      <EndBand />
      <LandingFooter />
      <StickyStart />
    </>
  );
}

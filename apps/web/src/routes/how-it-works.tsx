import {
  ArrowRight,
  ArrowsClockwise,
  BookOpenText,
  CalendarCheck,
  ChartLineUp,
  Compass,
  Exam,
  Graph,
  Heart,
  Lightning,
  ListChecks,
  Path,
  Target,
  Timer,
  Trophy,
  UserFocus,
} from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Section } from "../components/Landing.tsx";
import { Cards, PageEnd, PageHero, pageMeta, Steps } from "../components/Pages.tsx";
import { CurveArt, GraphArt, LoopArt } from "../components/SiteArt.tsx";
import { pageLocale } from "../lib/locale.ts";
import { pagesText, usePagesText } from "../lib/pages-text.ts";

export const Route = createFileRoute("/how-it-works")({
  loader: async ({ location }) => ({ locale: await pageLocale(location) }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => pageMeta(pagesText(loaderData?.locale ?? "en").howItWorks),
  component: HowItWorksPage,
});

/** HowItWorksPage walks through a course from the diagnostic to lessons, reviews, quizzes and goals, and how it decides. */
function HowItWorksPage() {
  const t = usePagesText().howItWorks;
  return (
    <>
      <PageHero head={t} art={<LoopArt steps={t.steps} label={t.loopLabel} />} />

      <Section id="diagnostic" tint eyebrow={`01 · ${t.steps[0]}`} title={t.startTitle} intro={t.startIntro}>
        <Steps items={t.start} />
      </Section>

      <Section id="tasks" eyebrow="02" title={t.tasksTitle} intro={t.tasksIntro}>
        <Cards items={t.tasks} icons={[BookOpenText, ArrowsClockwise, Exam]} columns={3} />
      </Section>

      <Section id="lessons" tint eyebrow={`03 · ${t.steps[1]}`} title={t.lessonTitle} intro={t.lessonIntro}>
        <Steps items={t.lesson} />
        <div className="flex max-w-3xl gap-4 rounded-2xl border border-line bg-page p-6">
          <Path size={26} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
          <div className="space-y-1.5">
            <h3 className="font-semibold">{t.stuckTitle}</h3>
            <p className="text-muted">{t.stuck}</p>
          </div>
        </div>
      </Section>

      <Section id="reviews" eyebrow={`04 · ${t.steps[2]}`} title={t.reviewsTitle} intro={t.reviewsIntro}>
        <CurveArt text={t.curve} />
        <Cards items={t.reviews} icons={[CalendarCheck, ListChecks, Graph, Heart]} />
      </Section>

      <Section id="quizzes" tint eyebrow={`05 · ${t.steps[3]}`} title={t.quizzesTitle}>
        <Cards items={t.quizzes} icons={[Exam, Timer, ArrowsClockwise, Target]} />
      </Section>

      <Section id="progress" eyebrow="06" title={t.progressTitle}>
        <Cards items={t.progress} icons={[Lightning, Target, ChartLineUp, Trophy]} />
      </Section>

      <Section id="engine" tint title={t.engineTitle} intro={t.engineIntro}>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <GraphArt text={t.graph} />
          <div className="space-y-6">
            {t.engine.map((item, i) => {
              const EngineIcon = [Graph, UserFocus, Compass, ListChecks][i] ?? Graph;
              return (
                <div key={item.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <EngineIcon size={24} weight="duotone" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-muted">{item.body}</p>
                  </div>
                </div>
              );
            })}
            <Link to="/science" className="inline-flex items-center gap-1.5 font-semibold text-accent">
              {t.scienceLink} <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </div>
      </Section>

      <PageEnd />
    </>
  );
}

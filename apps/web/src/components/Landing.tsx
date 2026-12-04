import { fromJsonString } from "@bufbuild/protobuf";
import { ListPlansResponseSchema } from "@ga/proto/billing/v1/billing_pb";
import type { Subject } from "@ga/proto/catalog/v1/catalog_pb";
import {
  ArrowRight,
  Bell,
  Briefcase,
  CaretDown,
  ChalkboardTeacher,
  Check,
  CheckCircle,
  HouseLine,
  type Icon,
  LockKey,
  Plus,
  ShieldCheck,
  Student,
  Target,
  XCircle,
} from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { useSession } from "../lib/auth.ts";
import { dollars } from "../lib/billing-text.ts";
import { catalogFigures } from "../lib/catalog-figures.ts";
import { useI18n } from "../lib/i18n.tsx";
import { type SubjectPitch, type TryQuestion, useLandingText } from "../lib/landing-text.ts";
import { ADDRESS, OPERATOR_EN, PRIVACY, SUPPORT } from "../lib/legal.ts";
import { usePagesText } from "../lib/pages-text.ts";
import { billing } from "../lib/rpc.ts";
import { SubjectMark, useCatalog } from "../lib/subject.tsx";
import { GuardianPreview, PlacementArt, ProductPreview, QuizArt, ReviewArt, StepsArt } from "./LandingArt.tsx";
import { Logo } from "./Logo.tsx";
import { Markdown } from "./Markdown.tsx";
import { QuestionArt, TimeArt } from "./SiteArt.tsx";
import { Button, buttonClass } from "./ui.tsx";

/** inner is the width of a landing page's content. */
export const inner = "mx-auto max-w-6xl px-4 sm:px-6";
const large = "px-5 py-3 text-base";

/** Prices are the plans' prices in US cents, as the server states them. */
interface Prices {
  subjectMonth: number;
  subjectYear: number;
  allMonth: number;
  allYear: number;
}

/** usePrices reads the plans' prices from the server, which holds the only table of them (docs/billing.md §1), starting from the seed the page was rendered with. */
export function usePrices(seed?: string): Prices | undefined {
  const plans = useQuery({
    queryKey: ["plans", "public"],
    queryFn: () => billing.listPlans({}),
    staleTime: 60 * 60_000,
    initialData: seed === undefined ? undefined : () => fromJsonString(ListPlansResponseSchema, seed),
  });
  const list = plans.data?.plans ?? [];
  const one = list.find((p) => p.scope !== "all");
  const all = list.find((p) => p.scope === "all");
  if (!one || !all) return undefined;
  return { subjectMonth: one.monthCents, subjectYear: one.yearCents, allMonth: all.monthCents, allYear: all.yearCents };
}

/** pitchOf finds what the landing pages say about a subject; a subject they do not know yet gets none. */
export function pitchOf(subjects: Record<string, SubjectPitch>, id: string): SubjectPitch | undefined {
  return subjects[id];
}

/** StartLink is the main action of a landing page: creating an account, or going back to learning once signed in. */
export function StartLink({ className = "", variant = "primary" }: { className?: string; variant?: "primary" | "secondary" }) {
  const t = useLandingText();
  const { data: session } = useSession();
  return (
    <Link to={session ? "/" : "/sign-up"} className={buttonClass(variant, `${large} ${className}`)}>
      {session ? t.nav.goToLearning : t.nav.start} <ArrowRight size={18} weight="bold" />
    </Link>
  );
}

/** Section is a band of a landing page with its heading. */
export function Section({
  id,
  tint,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  tint?: boolean;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${tint ? "border-y border-line bg-surface" : ""}`}>
      <div className={`${inner} space-y-10`}>
        <div className="max-w-2xl space-y-3">
          {eyebrow && <p className="text-sm font-semibold tracking-wide text-accent uppercase">{eyebrow}</p>}
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          {intro && <p className="text-lg text-pretty text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** TryCard lets a visitor answer a real kind of question and see how a lesson responds to each answer. */
export function TryCard({ question, label, footer }: { question: TryQuestion; label: string; footer?: ReactNode }) {
  const t = useLandingText();
  const [picked, setPicked] = useState<number>();
  const [checked, setChecked] = useState(false);
  const correct = picked === question.correct;
  return (
    <div className="space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
      <div className="text-xs font-semibold tracking-wide text-accent uppercase">{label}</div>
      <Markdown source={question.prompt} className="text-lg font-medium" />
      <div role="radiogroup" aria-label={label} className="grid gap-2 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const tone = !checked
            ? picked === i
              ? "border-accent bg-accent-soft"
              : "border-line hover:border-accent/50"
            : i === question.correct
              ? "border-accent bg-accent-soft"
              : picked === i
                ? "border-muted bg-page"
                : "border-line opacity-70";
          return (
            // biome-ignore lint/a11y/useSemanticElements: a styled option card with radio semantics, as in the session player
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={picked === i}
              disabled={checked}
              onClick={() => setPicked(i)}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 text-left transition disabled:cursor-default ${tone}`}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-sm font-medium">
                {String.fromCharCode(65 + i)}
              </span>
              <Markdown source={option} inline />
            </button>
          );
        })}
      </div>
      {!checked ? (
        <Button onClick={() => setChecked(true)} disabled={picked === undefined} className="px-6">
          {t.check}
        </Button>
      ) : (
        <div className="space-y-3" aria-live="polite">
          <div className={`flex items-center gap-2 font-semibold ${correct ? "text-accent" : "text-muted"}`}>
            {correct ? <CheckCircle size={20} weight="fill" /> : <XCircle size={20} weight="fill" />}
            {correct ? t.right : t.wrong}
          </div>
          <Markdown source={question.why[picked ?? 0] ?? ""} className="text-sm" />
          <Markdown source={question.solution} className="rounded-xl bg-page px-4 py-3 text-sm" />
          <p className="text-sm text-muted">{correct ? t.nextRight : t.nextWrong}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                setPicked(undefined);
                setChecked(false);
              }}
            >
              {t.again}
            </Button>
            {footer}
          </div>
        </div>
      )}
    </div>
  );
}

/** SubjectTabs chooses one of the subjects on offer, as tabs over the panel that shows it. */
function SubjectTabs({
  subjects,
  value,
  onChange,
  label,
}: {
  subjects: readonly Subject[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  const { tx } = useI18n();
  return (
    <div role="tablist" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-page p-1">
      {subjects.map((s) => (
        <button
          key={s.id}
          type="button"
          role="tab"
          aria-selected={s.id === value}
          onClick={() => onChange(s.id)}
          className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition ${s.id === value ? "bg-surface text-ink shadow-card" : "text-muted hover:text-ink"}`}
        >
          <SubjectMark subject={s} size={22} />
          {tx(s.title)}
        </button>
      ))}
    </div>
  );
}

/** TrySection offers a question of each subject to answer. */
function TrySection({ subjects }: { subjects: readonly Subject[] }) {
  const t = useLandingText();
  const { tx } = useI18n();
  const offered = subjects.filter((s) => pitchOf(t.subjects, s.id));
  const [chosen, setChosen] = useState<string>();
  const id = chosen ?? offered[0]?.id ?? "math";
  const pitch = pitchOf(t.subjects, id) ?? t.subjects.math;
  return (
    <Section id="try" eyebrow={t.tryTitle} title={t.tryIntro}>
      <div className="max-w-3xl space-y-4">
        {offered.length > 1 && <SubjectTabs subjects={offered} value={id} onChange={setChosen} label={t.tryLabel} />}
        <div data-subject={id}>
          <TryCard
            key={id}
            question={pitch.question}
            label={tx(offered.find((s) => s.id === id)?.title) || t.tryLabel}
            footer={
              <Link to="/sign-up" className={buttonClass("primary")}>
                {t.tryCta} <ArrowRight size={16} weight="bold" />
              </Link>
            }
          />
        </div>
      </div>
    </Section>
  );
}

/** SubjectCards shows each subject on offer with what it teaches and how many courses it has. */
function SubjectCards({ subjects }: { subjects: readonly Subject[] }) {
  const t = useLandingText();
  const { tx } = useI18n();
  const courses = useCatalog().data?.courses ?? [];
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {subjects.map((s) => {
        const pitch = pitchOf(t.subjects, s.id);
        const count = courses.filter((c) => c.subjectId === s.id && !c.retired).length;
        return (
          <Link
            key={s.id}
            to="/subjects/$subject"
            params={{ subject: s.id }}
            data-subject={s.id}
            className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card transition hover:-translate-y-0.5 hover:border-subject/50 hover:shadow-lift"
          >
            <div className="flex items-center justify-between gap-3">
              <SubjectMark subject={s} size={44} />
              {count > 0 && <span className="text-sm text-muted">{t.courseCount(count)}</span>}
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-semibold">{tx(s.title)}</h3>
              {pitch && <p className="font-medium text-subject">{pitch.tagline}</p>}
            </div>
            {pitch && (
              <ul className="space-y-2 text-sm text-muted">
                {pitch.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-subject" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
            <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-subject">
              {t.explore(tx(s.title))} <ArrowRight size={14} weight="bold" className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        );
      })}
      <div className="flex items-start gap-3 rounded-2xl border border-dashed border-line px-6 py-4 text-sm text-muted md:col-span-3">
        <Plus size={18} weight="bold" className="mt-0.5 shrink-0 text-accent" />
        {t.moreSubjects}
      </div>
    </div>
  );
}

/** AudienceSection says how Great Academy saves a learner's time, and whom it serves, children and adults. */
function AudienceSection() {
  const t = useLandingText();
  const icons: readonly Icon[] = [Student, Briefcase, HouseLine, ChalkboardTeacher];
  return (
    <Section id="why" title={t.audienceTitle} intro={t.audienceIntro}>
      <div className="space-y-8">
        <TimeArt text={t.time} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.audiences.map((a, i) => {
            const AudienceIcon = icons[i] ?? Student;
            return (
              <div key={a.title} className="space-y-3 rounded-2xl border border-line bg-surface p-6 shadow-card">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <AudienceIcon size={24} weight="duotone" />
                </span>
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <p className="text-muted">{a.body}</p>
              </div>
            );
          })}
        </div>
        <Link to="/approach" className="inline-flex items-center gap-1.5 font-semibold text-accent">
          {t.readApproach} <ArrowRight size={16} weight="bold" />
        </Link>
      </div>
    </Section>
  );
}

/** HowSteps shows the four ways a course decides for each learner, each with its picture. */
export function HowSteps() {
  const t = useLandingText();
  const art = [PlacementArt, StepsArt, ReviewArt, QuizArt];
  return (
    <ol className="grid gap-6 md:grid-cols-2">
      {t.steps.map((step, i) => {
        const Art = art[i] ?? PlacementArt;
        return (
          <li key={step.title} className="flex flex-col gap-5 rounded-2xl border border-line bg-page p-6">
            <div className="flex h-40 items-center justify-center">
              <Art />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-accent-fill text-sm font-semibold text-on-accent-fill">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
              </div>
              <p className="text-muted">{step.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Shelves shows one subject's courses on their shelves, from the live catalog, so what it lists is always true. */
export function Shelves({ subject }: { subject: string }) {
  const t = useLandingText();
  const { m, tx } = useI18n();
  const courses = useCatalog().data?.courses ?? [];
  const shelves = new Map<string, { id: string; title: string }[]>();
  for (const c of courses) {
    if (c.retired || c.subjectId !== subject) continue;
    const title = tx(c.group) || m.otherCourses;
    shelves.set(title, [...(shelves.get(title) ?? []), { id: c.id, title: tx(c.title) }]);
  }
  return (
    <div className="grid min-h-40 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-subject={subject}>
      {[...shelves].map(([title, list]) => (
        <div key={title} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-semibold">{title}</h3>
            <span className="shrink-0 text-xs text-muted">{t.courseCount(list.length)}</span>
          </div>
          <ul className="flex flex-wrap gap-1.5">
            {list.map((c) => (
              <li key={c.id}>
                <Link
                  to="/courses/$courseId"
                  params={{ courseId: c.id }}
                  className="inline-block rounded-lg bg-page px-2 py-1 text-sm text-muted transition hover:bg-subject-soft hover:text-on-subject-soft"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** CatalogSection shows the courses of each subject, chosen by tabs. */
function CatalogSection({ subjects }: { subjects: readonly Subject[] }) {
  const t = useLandingText();
  const [chosen, setChosen] = useState<string>();
  const id = chosen ?? subjects[0]?.id ?? "math";
  return (
    <Section id="courses" tint title={t.catalogTitle} intro={t.catalogIntro}>
      <div className="space-y-6">
        {subjects.length > 1 && <SubjectTabs subjects={subjects} value={id} onChange={setChosen} label={t.nav.subjects} />}
        <Shelves subject={id} />
        <Link to="/courses" search={{ subject: id }} className={buttonClass("secondary")}>
          {t.seeCourses} <ArrowRight size={16} />
        </Link>
      </div>
    </Section>
  );
}

/** ParentsSection says what a guardian sees and decides, beside a learner's card as a guardian sees it. */
function ParentsSection({ subjects }: { subjects: readonly Subject[] }) {
  const t = useLandingText();
  const icons: readonly Icon[] = [Target, Bell, ShieldCheck, LockKey];
  return (
    <Section id="parents" tint eyebrow={t.nav.parents} title={t.parentsTitle} intro={t.parentsIntro}>
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-6 sm:grid-cols-2">
          {t.parentPoints.map((p, i) => {
            const PointIcon = icons[i] ?? Target;
            return (
              <div key={p.title} className="space-y-2">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <PointIcon size={22} weight="duotone" />
                </span>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-muted">{p.body}</p>
              </div>
            );
          })}
        </div>
        <div className="mx-auto w-full max-w-md">
          <GuardianPreview text={t.guardianPreview} subjects={subjects.map((s) => s.id)} />
        </div>
      </div>
    </Section>
  );
}

/** PricingPlans shows the plans' prices, monthly or yearly, with the free part to try first and the refund policy. */
export function PricingPlans({ seed }: { seed?: string }) {
  const t = useLandingText();
  const prices = usePrices(seed);
  const [yearly, setYearly] = useState(false);
  const price = (month: number, year: number) => (prices ? dollars(yearly ? year : month) : "—");
  const plans = [
    // The free part each account starts on (docs/billing.md §1): no price per period, and its own list.
    { title: t.free, body: t.freeBody, cents: t.freePrice, best: false, included: t.freeIncluded, free: true, note: t.freeNote },
    {
      title: t.oneSubject,
      body: t.oneSubjectBody,
      cents: price(prices?.subjectMonth ?? 0, prices?.subjectYear ?? 0),
      best: false,
      included: t.included,
      free: false,
    },
    {
      title: t.allSubjects,
      body: t.allSubjectsBody,
      cents: price(prices?.allMonth ?? 0, prices?.allYear ?? 0),
      best: true,
      included: t.included,
      free: false,
    },
  ];
  return (
    <div className="space-y-6">
      <fieldset className="inline-flex rounded-xl border border-line bg-page p-1">
        <legend className="sr-only">{t.nav.pricing}</legend>
        {[false, true].map((y) => (
          <label
            key={String(y)}
            className={`relative cursor-pointer rounded-lg px-4 py-1.5 text-sm font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${yearly === y ? "bg-surface text-ink shadow-card" : "text-muted hover:text-ink"}`}
          >
            <input type="radio" name="interval" className="sr-only" checked={yearly === y} onChange={() => setYearly(y)} />
            {y ? t.yearly : t.monthly}
            {y && <span className="ml-1.5 text-xs text-accent">{t.yearlySaving}</span>}
          </label>
        ))}
      </fieldset>
      <div className="grid max-w-5xl gap-5 md:grid-cols-3">
        {plans.map((p) => (
          // Each card spans four rows of the grid and shares them, so the titles, prices, lists and buttons line up across cards.
          <div
            key={p.title}
            className={`row-span-4 grid grid-rows-subgrid gap-5 rounded-2xl border bg-surface p-6 ${p.best ? "border-accent shadow-lift ring-1 ring-accent" : "border-line shadow-card"}`}
          >
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-muted">{p.body}</p>
            </div>
            <div className="text-4xl font-semibold tracking-tight">
              {p.cents} {!p.free && <span className="text-base font-normal text-muted">{yearly ? t.perYear : t.perMonth}</span>}
            </div>
            <div className="space-y-4">
              <ul className="space-y-2 text-sm">
                {p.included.map((line) => (
                  <li key={line} className="flex gap-2">
                    <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-accent" />
                    {line}
                  </li>
                ))}
              </ul>
              {"note" in p && <p className="text-sm text-muted">{p.note}</p>}
            </div>
            <StartLink variant={p.best ? "primary" : "secondary"} className="w-full self-end" />
          </div>
        ))}
      </div>
      <p className="flex max-w-3xl items-start gap-2 text-sm text-muted">
        <ShieldCheck size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
        <span>
          {t.refund}{" "}
          <Link to="/legal/$page" params={{ page: "refunds" }} className="font-medium text-accent underline-offset-2 hover:underline">
            {t.refundLink}
          </Link>
        </span>
      </p>
    </div>
  );
}

/**
 * PlanTable compares the free part and the two plans row by row, below the cards of the pricing page, at the prices the
 * server states (docs/billing.md §1, §3, §5).
 */
export function PlanTable({ seed }: { seed?: string }) {
  const t = useLandingText();
  const c = t.compare;
  const prices = usePrices(seed);
  const both = (month: number, year: number) => (prices ? c.perMonthYear(dollars(month), dollars(year)) : "—");
  const cell = (v: string | boolean) =>
    v === true ? (
      <>
        <Check size={18} weight="bold" className="text-accent" aria-hidden />
        <span className="sr-only">{c.yes}</span>
      </>
    ) : v === false ? (
      <>
        <span aria-hidden>—</span>
        <span className="sr-only">{c.no}</span>
      </>
    ) : (
      v
    );
  const rows: { label: string; free: string | boolean; one: string | boolean; all: string | boolean }[] = [
    {
      label: c.price,
      free: t.freePrice,
      one: both(prices?.subjectMonth ?? 0, prices?.subjectYear ?? 0),
      all: both(prices?.allMonth ?? 0, prices?.allYear ?? 0),
    },
    ...c.rows,
  ];
  return (
    <div className="max-w-5xl space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">{c.title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-1/4 px-4 py-3 font-medium text-muted">
                {c.feature}
              </th>
              {[t.free, t.oneSubject, t.allSubjects].map((name) => (
                <th key={name} scope="col" className="w-1/4 px-4 py-3 font-semibold">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line last:border-0">
                <th scope="row" className="px-4 py-3 align-top font-medium">
                  {r.label}
                </th>
                {[r.free, r.one, r.all].map((v, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: the three columns are fixed.
                  <td key={i} className="px-4 py-3 align-top text-muted">
                    {cell(v)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Faq lists questions and their answers, each opening in place, beside a picture on wide screens: the landing page's own unless given. */
export function Faq({ title, items }: { title?: string; items?: readonly { q: string; a: string }[] }) {
  const t = useLandingText();
  return (
    <Section id="faq" title={title ?? t.faqTitle}>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.8fr] lg:gap-12">
        <div className="hidden self-center md:block">
          <QuestionArt />
        </div>
        <div className="divide-y divide-line border-y border-line">
          {(items ?? t.faq).map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <CaretDown size={16} className="shrink-0 text-muted transition group-open:rotate-180" />
              </summary>
              <p className="mt-2 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** EndBand is the last call to begin, at the foot of a landing page, in the logo's own colors in either scheme. */
export function EndBand() {
  const t = useLandingText();
  const { data: session } = useSession();
  return (
    <section className="bg-[#8a1f3f] py-16 text-white sm:py-20">
      <div className={`${inner} flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between`}>
        <div className="max-w-xl space-y-2">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">{t.endTitle}</h2>
          <p className="text-white/85">{t.endBody}</p>
        </div>
        <Link
          to={session ? "/" : "/sign-up"}
          className={`${buttonClass("secondary", large)} shrink-0 !border-transparent !bg-white !text-[#8a1f3f] hover:!bg-white/90`}
        >
          {session ? t.nav.goToLearning : t.nav.start} <ArrowRight size={18} weight="bold" />
        </Link>
      </div>
    </section>
  );
}

/**
 * LandingFooter links the subjects, the catalog, the pages that explain Great Academy and the legal pages, and gives the
 * email addresses of customer support and of privacy questions, with the operator and its mailing address.
 */
export function LandingFooter() {
  const t = useLandingText();
  const { m, tx } = useI18n();
  const { data: session } = useSession();
  const subjects = useCatalog().data?.subjects ?? [];
  const pt = usePagesText().nav;
  const head = "mb-3 text-sm font-semibold text-ink";
  const link = "text-sm text-muted transition hover:text-ink";
  return (
    <footer className="border-t border-line">
      <div className={`${inner} grid grid-cols-2 gap-8 py-12 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1.2fr]`}>
        <div className="col-span-2 space-y-3 sm:col-span-3 lg:col-span-1">
          <span className="flex items-center gap-2 font-semibold text-ink">
            <Logo size={24} /> Great Academy
          </span>
          <p className="max-w-xs text-sm text-muted">{t.title}</p>
        </div>
        <nav aria-label={t.footer.subjects}>
          <div className={head}>{t.footer.subjects}</div>
          <ul className="space-y-2">
            {subjects.map((s) => (
              <li key={s.id}>
                <Link to="/subjects/$subject" params={{ subject: s.id }} className={link}>
                  {tx(s.title)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/courses" className={link}>
                {m.courses}
              </Link>
            </li>
            <li className="text-sm text-muted/80">{t.footer.moreSoon}</li>
          </ul>
        </nav>
        <nav aria-label={t.footer.product}>
          <div className={head}>{t.footer.product}</div>
          <ul className="space-y-2">
            <li>
              <Link to="/pricing" className={link}>
                {t.nav.pricing}
              </Link>
            </li>
            <li>
              <Link to="/blog" className={link}>
                {t.nav.blog}
              </Link>
            </li>
            <li>
              <Link to="/docs/$" params={{ _splat: "" }} className={link}>
                {t.nav.docs}
              </Link>
            </li>
            {!session && (
              <li>
                <Link to="/sign-in" className={link}>
                  {t.footer.signIn}
                </Link>
              </li>
            )}
          </ul>
        </nav>
        <nav aria-label={pt.learnMore}>
          <div className={head}>{pt.learnMore}</div>
          <ul className="space-y-2">
            {(
              [
                ["/how-it-works", pt.howItWorks],
                ["/science", pt.science],
                ["/approach", pt.approach],
                ["/adults", pt.adults],
                ["/families", pt.families],
                ["/faq", pt.faq],
              ] as const
            ).map(([to, label]) => (
              <li key={to}>
                <Link to={to} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.legal}>
          <div className={head}>{t.footer.legal}</div>
          <ul className="space-y-2">
            {(["terms", "refunds", "privacy"] as const).map((page) => (
              <li key={page}>
                <Link to="/legal/$page" params={{ page }} className={link}>
                  {t.footer[page]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 sm:col-span-1">
          <div className={head}>{t.footer.contact}</div>
          <ul className="space-y-2">
            <li>
              <div className="text-xs text-muted/80">{t.footer.support}</div>
              <a href={`mailto:${SUPPORT}`} className={link}>
                <Email address={SUPPORT} />
              </a>
            </li>
            <li>
              <div className="text-xs text-muted/80">{t.footer.privacyContact}</div>
              <a href={`mailto:${PRIVACY}`} className={link}>
                <Email address={PRIVACY} />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className={`${inner} flex flex-wrap gap-x-4 gap-y-1 border-t border-line py-6 text-xs text-muted`}>
        <span>© {OPERATOR_EN}</span>
        <span>{ADDRESS}</span>
        <a href={`mailto:${SUPPORT}`} className="transition hover:text-ink">
          {SUPPORT}
        </a>
      </div>
    </footer>
  );
}

/** Email shows an email address that, where it must wrap, wraps after its @ and not within a word. */
function Email({ address }: { address: string }) {
  const at = address.indexOf("@") + 1;
  return (
    <>
      {address.slice(0, at)}
      <wbr />
      {address.slice(at)}
    </>
  );
}

/** ContactLine gives the email address of customer support, on the pages without the footer: the documentation and signing in. */
export function ContactLine({ className = "" }: { className?: string }) {
  const t = useLandingText();
  return (
    <p className={`text-sm text-muted ${className}`}>
      {t.footer.contactLine}{" "}
      <a href={`mailto:${SUPPORT}`} className="font-medium text-accent hover:underline">
        {SUPPORT}
      </a>
    </p>
  );
}

/**
 * CountUp shows a number that counts up from zero to its value the first time it comes into view, easing as it nears it.
 * It shows the value at once where motion is reduced; screen readers and search engines read the value itself.
 */
function CountUp({ value }: { value: number }) {
  const { locale } = useI18n();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || done.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        done.current = true;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setShown(Math.round(value * (1 - (1 - p) ** 3)));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (!done.current) setShown(value);
    };
  }, [value]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value.toLocaleString(locale)}</span>
      <span aria-hidden="true">{shown.toLocaleString(locale)}</span>
    </span>
  );
}

/** Landing introduces Great Academy to someone who has not used it, and lets them try it before signing up. */
export function Landing() {
  const t = useLandingText();
  const catalog = useCatalog().data;
  const subjects = catalog?.subjects ?? [];
  const first = subjects[0];
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-gradient-to-b from-accent-soft/60 to-transparent" />
        <div className={`${inner} grid items-center gap-12 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.1fr_1fr]`}>
          <div className="space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-accent shadow-card">
              {subjects.map((s) => (
                <SubjectMark key={s.id} subject={s} size={18} />
              ))}
              <span className="text-pretty">{t.eyebrow}</span>
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{t.title}</h1>
            <p className="max-w-xl text-lg text-pretty text-muted sm:text-xl">{t.body}</p>
            <div className="flex flex-wrap items-center gap-3">
              <StartLink />
              <a href="#how" className={buttonClass("secondary", large)}>
                {t.seeHow}
              </a>
            </div>
            <div className="space-y-1.5 text-sm text-muted">
              <p className="flex items-start gap-2">
                <ShieldCheck size={18} weight="duotone" className="mt-px shrink-0 text-accent" />
                {t.promise}
              </p>
              <p className="pl-[26px]">{t.facts}</p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <ProductPreview text={t.preview} mark={first?.mark} subject={first?.id} />
          </div>
        </div>
      </section>

      <div className="border-y border-line bg-surface">
        <dl className={`${inner} grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 lg:grid-cols-4`}>
          {[catalogFigures.subjects, catalogFigures.courses, catalogFigures.topics, catalogFigures.knowledgePoints].map((value, i) => (
            <div key={t.stats[i]} className="flex flex-col gap-1">
              <dt className="order-2 text-sm text-pretty text-muted">{t.stats[i]}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-accent tabular-nums sm:text-5xl">
                <CountUp value={value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <AudienceSection />

      <Section id="subjects" tint title={t.subjectsTitle} intro={t.subjectsIntro}>
        <SubjectCards subjects={subjects} />
      </Section>

      <Section id="how" title={t.howTitle} intro={t.howIntro}>
        <HowSteps />
      </Section>

      <TrySection subjects={subjects} />

      <ParentsSection subjects={subjects} />

      <CatalogSection subjects={subjects} />

      <Faq />

      <EndBand />
      <LandingFooter />
    </>
  );
}

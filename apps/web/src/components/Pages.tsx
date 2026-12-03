import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import type { Card, PageHead } from "../lib/pages-text.ts";
import { EndBand, inner, LandingFooter, StartLink, StickyStart } from "./Landing.tsx";

/** pageMeta is the head of an explaining page: its title, description and canonical address. */
export function pageMeta(path: string, t: Pick<PageHead, "title" | "description">) {
  const title = `${t.title} · Great Academy`;
  return {
    meta: [
      { title },
      { name: "description", content: t.description },
      { property: "og:title", content: title },
      { property: "og:description", content: t.description },
    ],
    links: [{ rel: "canonical", href: `https://greatacademy.dev${path}` }],
  };
}

/** PageHero opens an explaining page: its eyebrow, heading and lead, with a picture beside them. */
export function PageHero({ head, art }: { head: PageHead; art: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-gradient-to-b from-accent-soft/60 to-transparent" />
      <div className={`${inner} grid items-center gap-12 pt-12 pb-16 sm:pt-24 sm:pb-24 lg:grid-cols-[1.4fr_1fr]`}>
        <div className="max-w-3xl space-y-6">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">{head.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{head.heading}</h1>
          <p className="text-lg text-pretty text-muted sm:text-xl">{head.lead}</p>
          <StartLink />
        </div>
        <div className="mx-auto w-full max-w-xs sm:max-w-sm">{art}</div>
      </div>
    </section>
  );
}

/** Cards sets titled paragraphs in a grid, each with an icon when given. */
export function Cards({ items, icons, columns = 2 }: { items: readonly Card[]; icons?: readonly Icon[]; columns?: 2 | 3 | 4 }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <div className={`grid gap-5 ${grid}`}>
      {items.map((item, i) => {
        const CardIcon = icons?.[i];
        return (
          <div key={item.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card">
            {CardIcon && (
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <CardIcon size={24} weight="duotone" />
              </span>
            )}
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-muted">{item.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Steps sets titled paragraphs as numbered steps, read in order. */
export function Steps({ items }: { items: readonly Card[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <li key={item.title} className="space-y-2 border-t-2 border-accent pt-4">
          <span className="text-sm font-semibold text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-sm text-muted">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** PageEnd closes an explaining page as the landing page closes: the call to begin and the footer. */
export function PageEnd() {
  return (
    <>
      <EndBand />
      <LandingFooter />
      <StickyStart />
    </>
  );
}

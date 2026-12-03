import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { PostByline, PostCard, PostCover } from "../../components/Blog.tsx";
import { EndBand, inner, LandingFooter, StickyStart } from "../../components/Landing.tsx";
import { postsIn, slugOf } from "../../lib/blog.ts";
import { BLOG_CATEGORIES } from "../../lib/docs.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { getLocale } from "../../lib/locale.ts";
import { siteText, useSiteText } from "../../lib/site-text.ts";

export const Route = createFileRoute("/blog/")({
  loader: async () => ({ locale: await getLocale() }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => {
    const t = siteText(loaderData?.locale ?? "en").blog;
    const title = `${t.title} · Great Academy`;
    return {
      meta: [
        { title },
        { name: "description", content: t.description },
        { property: "og:title", content: title },
        { property: "og:description", content: t.description },
      ],
      links: [{ rel: "canonical", href: "https://greatacademy.dev/blog" }],
    };
  },
  component: BlogPage,
});

/** BlogPage lists the blog's posts: the featured one, the next few, then all of them, filtered by category. */
function BlogPage() {
  const t = useSiteText().blog;
  const { locale } = useI18n();
  const posts = postsIn(locale);
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  const [category, setCategory] = useState<string>();
  const listed = category ? posts.filter((p) => p.category === category) : posts;
  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${active ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-muted hover:text-ink"}`;
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-accent-soft/60 to-transparent" />
        <div className={`${inner} space-y-4 pt-12 pb-12 sm:pt-20 sm:pb-16`}>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            {t.title}
            <span className="text-accent">_</span>
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted">{t.intro}</p>
        </div>
      </section>

      {featured && (
        <section className={`${inner} space-y-5 py-12 sm:py-16`}>
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">{t.featured}</p>
          <Link
            to="/blog/$slug"
            params={{ slug: slugOf(featured) }}
            className="group grid items-center gap-8 rounded-3xl border border-line bg-surface p-4 shadow-card transition hover:shadow-lift sm:p-6 lg:grid-cols-[1.3fr_1fr]"
          >
            <PostCover post={featured} large />
            <div className="space-y-4 lg:pr-4">
              <h2 className="text-3xl font-semibold tracking-tight text-balance group-hover:text-accent">{featured.title}</h2>
              {featured.description && <p className="text-lg text-pretty text-muted">{featured.description}</p>}
              <PostByline post={featured} />
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <section className={`${inner} space-y-6 pb-12 sm:pb-16`}>
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">{t.more}</p>
          <div className="grid gap-8 md:grid-cols-2">
            {rest.slice(0, 2).map((p) => (
              <PostCard key={slugOf(p)} post={p} />
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-line bg-surface py-12 sm:py-16">
        <div className={`${inner} space-y-8`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">{t.all}</h2>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={chip(!category)} onClick={() => setCategory(undefined)}>
                {t.allCategories}
              </button>
              {BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c)).map((c) => (
                <button key={c} type="button" className={chip(category === c)} onClick={() => setCategory(c)}>
                  {t.categories[c]}
                </button>
              ))}
            </div>
          </div>
          {listed.length === 0 ? (
            <p className="text-muted">{t.empty}</p>
          ) : (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {listed.map((p) => (
                <PostCard key={slugOf(p)} post={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <EndBand />
      <LandingFooter />
      <StickyStart />
    </>
  );
}

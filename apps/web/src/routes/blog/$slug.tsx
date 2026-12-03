import { ArrowLeft } from "@phosphor-icons/react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Suspense } from "react";

import { PostByline, PostCard, PostCover } from "../../components/Blog.tsx";
import { EndBand, LandingFooter, StickyStart } from "../../components/Landing.tsx";
import { postIn, postsIn, slugOf } from "../../lib/blog.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { getLocale } from "../../lib/locale.ts";
import { useSiteText } from "../../lib/site-text.ts";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const locale = await getLocale();
    const post = postIn(params.slug, locale);
    if (!post) throw notFound();
    await post.preload();
    return { locale, title: post.title, description: post.description ?? "", date: post.date };
  },
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ params, loaderData }) => {
    if (!loaderData) return {};
    const title = `${loaderData.title} · Great Academy`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:type", content: "article" },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "article:published_time", content: loaderData.date },
      ],
      links: [{ rel: "canonical", href: `https://greatacademy.dev/blog/${params.slug}` }],
    };
  },
  component: PostPage,
});

/** PostPage is one post of the blog, in the page's language, with the next posts below it. */
function PostPage() {
  const { slug } = Route.useParams();
  const t = useSiteText().blog;
  const { locale } = useI18n();
  const post = postIn(slug, locale);
  if (!post) return null;
  const MDX = post.body;
  const others = postsIn(locale)
    .filter((p) => slugOf(p) !== slug)
    .slice(0, 3);
  return (
    <>
      <article className="mx-auto max-w-3xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16">
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
          <ArrowLeft size={14} weight="bold" /> {t.back}
        </Link>
        <header className="mt-8 space-y-5">
          <p className="text-sm font-semibold text-accent">{t.categories[post.category]}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
          {post.description && <p className="text-xl text-pretty text-muted">{post.description}</p>}
          <PostByline post={post} />
        </header>
        <div className="my-10">
          <PostCover post={post} large />
        </div>
        <div className="prose max-w-none">
          {/* The body loads with the post, in the loader; Suspense covers a post reached before that finished. */}
          <Suspense>
            <MDX components={defaultMdxComponents} />
          </Suspense>
        </div>
      </article>
      {others.length > 0 && (
        <section className="border-t border-line bg-surface py-12 sm:py-16">
          <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight">{t.more}</h2>
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <PostCard key={slugOf(p)} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <EndBand />
      <LandingFooter />
      <StickyStart />
    </>
  );
}

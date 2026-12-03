import { Link } from "@tanstack/react-router";

import { type Post, slugOf } from "../lib/blog.ts";
import type { BLOG_CATEGORIES } from "../lib/docs.ts";
import { useI18n } from "../lib/i18n.tsx";
import { useSiteText } from "../lib/site-text.ts";
import { Logo } from "./Logo.tsx";

type Category = (typeof BLOG_CATEGORIES)[number];

/** tones are each category's colors for a cover: the logo's burgundy and its neighbors. */
const tones: Record<Category, string> = {
  announcements: "from-[#8a1f3f] via-[#a8325a] to-[#d0607e]",
  learning: "from-[#1f3f8a] via-[#3557a8] to-[#6f8fd0]",
  product: "from-[#1f6a5a] via-[#2f8a74] to-[#6cbfa6]",
  parents: "from-[#8a5a1f] via-[#a8763a] to-[#d4a66a]",
};

/** formatDate writes a post's date, a calendar day, in the page's language. */
export function useFormatDate() {
  const { locale } = useI18n();
  const format = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });
  return (date: string) => format.format(new Date(`${date}T00:00:00Z`));
}

/** PostCover is a post's cover: its category's colors behind the logo and its title. */
export function PostCover({ post, large }: { post: Post; large?: boolean }) {
  const t = useSiteText().blog;
  return (
    <div
      className={`relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-white ${tones[post.category]} ${large ? "sm:p-8" : ""}`}
    >
      <div className="absolute -right-10 -bottom-16 opacity-15" aria-hidden>
        <Logo size={large ? 320 : 220} />
      </div>
      <span className="relative w-fit rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium backdrop-blur">
        {t.categories[post.category]}
      </span>
      <span
        className={`relative max-w-[85%] font-semibold tracking-tight text-balance ${large ? "text-2xl sm:text-4xl" : "text-lg"}`}
        aria-hidden
      >
        {post.title}
      </span>
    </div>
  );
}

/** PostByline is a post's author, date and reading time. */
export function PostByline({ post }: { post: Post }) {
  const t = useSiteText().blog;
  const formatDate = useFormatDate();
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
      <span className="flex items-center gap-2 font-medium text-ink">
        <Logo size={20} /> {post.author}
      </span>
      <span aria-hidden>·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden>·</span>
      <span>{t.minutes(post.minutes)}</span>
    </div>
  );
}

/** PostCard is a post in the blog's lists: its cover, title, summary and byline, leading to the post. */
export function PostCard({ post }: { post: Post }) {
  return (
    <Link to="/blog/$slug" params={{ slug: slugOf(post) }} className="group flex flex-col gap-4">
      <div className="transition group-hover:-translate-y-0.5 group-hover:shadow-lift rounded-2xl">
        <PostCover post={post} />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-balance group-hover:text-accent">{post.title}</h3>
        {post.description && <p className="line-clamp-2 text-sm text-muted">{post.description}</p>}
      </div>
      <PostByline post={post} />
    </Link>
  );
}

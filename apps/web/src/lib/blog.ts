import { posts } from "./docs.ts";
import type { Locale } from "./locale.ts";

/** Post is a blog post's summary in one language, as the list and the post's head show it. */
export type Post = (typeof posts.entries)[number];

/** slugOf is a post's address under /blog: its file name, without the language or the extension. */
export const slugOf = (post: Post) => post.info.path.replace(/(\.zh-CN)?\.mdx$/, "");

/** localeOf is the language a post's file is written in. */
const localeOf = (post: Post): Locale => (post.info.path.endsWith(".zh-CN.mdx") ? "zh-CN" : "en");

/** postsIn lists the blog's posts in a language, newest first; a post not yet translated shows in English. */
export function postsIn(locale: Locale): Post[] {
  const bySlug = new Map<string, Post>();
  for (const post of posts.entries) {
    const slug = slugOf(post);
    const held = bySlug.get(slug);
    if (!held || (localeOf(post) === locale && localeOf(held) !== locale)) bySlug.set(slug, post);
  }
  return [...bySlug.values()].sort((a, b) => b.date.localeCompare(a.date));
}

/** postIn is one post in a language, or in English when it has no translation. */
export const postIn = (slug: string, locale: Locale): Post | undefined => postsIn(locale).find((p) => slugOf(p) === slug);

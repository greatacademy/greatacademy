// The documentation at /docs and the blog at /blog (docs/architecture.md): MDX pages compiled by fumadocs-mdx, a
// page's Chinese named <page>.zh-CN.mdx beside it. Their language is the request's, with none in the URL.
import { defineI18n } from "fumadocs-core/i18n";
import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { defineCollections, defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";

/** i18n is the documentation's languages, the site's locales. */
export const i18n = defineI18n({ defaultLanguage: "en", languages: ["en", "zh-CN"], hideLocale: "always" });

/** docs is the documentation's pages, in content/docs. */
export const docs = defineDocs({ dir: "content/docs", docs: { async: true } });

/** source is the documentation as fumadocs serves it, under /docs. */
export const source = loader({ source: docs.toFumadocsSource(), baseUrl: "/docs", i18n });

/** BLOG_CATEGORIES are the kinds of post, in the order the blog's filter lists them. */
export const BLOG_CATEGORIES = ["announcements", "learning", "product", "parents"] as const;

/** posts is the blog's posts, in content/blog: <slug>.mdx in English and <slug>.zh-CN.mdx in Chinese. */
export const posts = defineCollections({
  type: "doc",
  dir: "content/blog",
  async: true,
  schema: pageSchema.extend({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    author: z.string(),
    category: z.enum(BLOG_CATEGORIES),
    featured: z.boolean().optional(),
    minutes: z.number().int().positive(),
  }),
});

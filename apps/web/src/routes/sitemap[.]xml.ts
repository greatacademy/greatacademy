import { fromJsonString } from "@bufbuild/protobuf";
import { ListCoursesResponseSchema } from "@ga/proto/catalog/v1/catalog_pb";
import { createFileRoute } from "@tanstack/react-router";

import { postsIn, slugOf } from "../lib/blog.ts";
import { subjectIds } from "../lib/catalog-figures.ts";
import { catalogSeed } from "../lib/catalog-seed.ts";
import { source } from "../lib/docs.ts";
import { localizedPath, SITE } from "../lib/locale-path.ts";

/** PAGES are the public pages that are always there; the subjects, courses, posts and documents are listed as they are. */
const PAGES = ["/", "/approach", "/how-it-works", "/science", "/adults", "/families", "/faq", "/pricing", "/courses", "/blog"];

/** LEGAL are the legal pages search engines are pointed to; the forms are for guardians who are sent to them. */
const LEGAL = ["/legal/terms", "/legal/refunds", "/legal/privacy", "/legal/children", "/legal/retention"];

/** entry is a page in one language, naming its address in each language (docs/experience.md §2). */
function entry(path: string, locale: "en" | "zh-CN"): string {
  const en = `${SITE}${localizedPath(path, "en")}`;
  const zh = `${SITE}${localizedPath(path, "zh-CN")}`;
  return `<url><loc>${locale === "en" ? en : zh}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${zh}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`;
}

/** sitemap lists every public page in both languages: the fixed pages, the subjects, the courses on offer, the posts and the documents. */
async function sitemap(): Promise<string> {
  const seed = await catalogSeed();
  const courses = seed === undefined ? [] : fromJsonString(ListCoursesResponseSchema, seed).courses.filter((c) => !c.retired);
  const paths = [
    ...PAGES,
    ...subjectIds.map((id) => `/subjects/${id}`),
    ...courses.map((c) => `/courses/${c.id}`),
    ...postsIn("en").map((p) => `/blog/${slugOf(p)}`),
    ...source.getPages("en").map((p) => p.url),
    ...LEGAL,
  ];
  const urls = paths.flatMap((p) => [entry(p, "en"), entry(p, "zh-CN")]);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(await sitemap(), {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        }),
    },
  },
});

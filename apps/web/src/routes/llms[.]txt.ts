import { fromJsonString } from "@bufbuild/protobuf";
import { ListCoursesResponseSchema } from "@ga/proto/catalog/v1/catalog_pb";
import { createFileRoute } from "@tanstack/react-router";

import { postsIn, slugOf } from "../lib/blog.ts";
import { subjectIds } from "../lib/catalog-figures.ts";
import { catalogSeed } from "../lib/catalog-seed.ts";
import { source } from "../lib/docs.ts";
import { landingText } from "../lib/landing-text.ts";
import { legalPage } from "../lib/legal.ts";
import { SITE } from "../lib/locale-path.ts";
import { pagesText } from "../lib/pages-text.ts";
import { plainText, siteDescriptions } from "../lib/site-summary.ts";
import { siteText } from "../lib/site-text.ts";

/** link is a line of llms.txt: a page, and what it holds. */
const link = (title: string, path: string, note?: string) => `- [${title}](${SITE}${path})${note ? `: ${note}` : ""}`;

/** shorten keeps a description to its first sentence, or to 200 characters. */
function shorten(text: string): string {
  const first = text.match(/^.+?[.!?](?:\s|$)/)?.[0]?.trim() ?? text;
  return first.length > 200 ? `${first.slice(0, 199)}…` : first;
}

/**
 * llms writes llms.txt (llmstxt.org): what Great Academy is, and its public pages for language models to read, from the
 * pages' own texts, the catalog, the posts and the documents. Every page is also in Chinese under /zh.
 */
async function llms(): Promise<string> {
  const site = siteText("en");
  const pages = pagesText("en");
  const pitches = landingText("en").subjects;
  const seed = await catalogSeed();
  const catalog = seed === undefined ? undefined : fromJsonString(ListCoursesResponseSchema, seed);
  const lines = [
    "# Great Academy",
    "",
    `> ${siteDescriptions.en}`,
    "",
    "Every page below is also in Simplified Chinese, at the same address under /zh (for example /zh/pricing).",
    "",
    "## About",
    "",
    link(site.about.title, "/approach", site.about.description),
    link(pages.howItWorks.title, "/how-it-works", pages.howItWorks.description),
    link(pages.science.title, "/science", pages.science.description),
    link(pages.adults.title, "/adults", pages.adults.description),
    link(pages.families.title, "/families", pages.families.description),
    link(pages.faq.title, "/faq", pages.faq.description),
    link(site.pricing.title, "/pricing", site.pricing.description),
    link(site.courses.title, "/courses", site.courses.description),
    "",
    "## Subjects",
    "",
    ...subjectIds.flatMap((id) => {
      const p = (pitches as Record<string, { title: string; description: string } | undefined>)[id];
      return p ? [link(p.title, `/subjects/${id}`, p.description)] : [];
    }),
  ];
  if (catalog) {
    for (const subject of catalog.subjects) {
      const courses = catalog.courses.filter((c) => c.subjectId === subject.id && !c.retired);
      if (courses.length === 0) continue;
      lines.push("", `## Courses: ${subject.title?.values.en ?? subject.id}`, "");
      for (const c of courses) {
        const description = plainText(c.description?.values.en ?? "");
        lines.push(link(c.title?.values.en ?? c.id, `/courses/${c.id}`, description ? shorten(description) : undefined));
      }
    }
  }
  lines.push("", "## Documentation", "");
  for (const p of source.getPages("en")) lines.push(link(p.data.title, p.url, p.data.description));
  lines.push("", "## Blog", "");
  for (const p of postsIn("en")) lines.push(link(p.title, `/blog/${slugOf(p)}`, p.description));
  lines.push(
    "",
    "## Optional",
    "",
    ...(["terms", "privacy", "children", "refunds"] as const).map((name) => link(legalPage(name, "en")?.title ?? name, `/legal/${name}`)),
  );
  return `${lines.join("\n")}\n`;
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(await llms(), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } }),
    },
  },
});

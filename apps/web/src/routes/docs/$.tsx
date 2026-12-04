import { zhCN } from "@fumadocs/language/zh-cn";
import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import { i18nProvider, uiTranslations } from "fumadocs-ui/i18n";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { Suspense, use, useEffect } from "react";

import { ContactLine } from "../../components/Landing.tsx";
import { Logo } from "../../components/Logo.tsx";
import { docs, i18n, source } from "../../lib/docs.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { useLandingText } from "../../lib/landing-text.ts";
import { type Locale, pageLocale } from "../../lib/locale.ts";
import { usePagesText } from "../../lib/pages-text.ts";

export const Route = createFileRoute("/docs/$")({
  loader: async ({ params, location }) => {
    const lang = await pageLocale(location);
    const data = await page({ data: { slugs: params._splat?.split("/").filter(Boolean) ?? [], lang } });
    await docs.getPage(data.path)?.preload();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.title} · Great Academy` }, { name: "description", content: loaderData.description ?? "" }]
      : [{ title: "Great Academy" }],
  }),
  component: Docs,
});

/** page returns a page of the documentation in a language, and the tree of its pages. */
const page = createServerFn({ method: "GET" })
  .validator((params: { slugs: string[]; lang: Locale }) => params)
  .handler(async ({ data: { slugs, lang } }) => {
    const p = source.getPage(slugs, lang);
    if (!p) throw notFound();
    return {
      path: p.path,
      lang,
      title: p.data.title,
      description: p.data.description,
      pageTree: await source.serializePageTree(source.getPageTree(lang)),
    };
  });

/** translations are fumadocs' own strings, in the site's languages. */
const translations = i18n.translations().extend(uiTranslations()).preset("zh-CN", zhCN());

const localeNames = [
  { locale: "en", name: "English" },
  { locale: "zh-CN", name: "简体中文" },
];

/**
 * Docs is the documentation in fumadocs' layout: the logo and the site's links above the tree of pages, the search,
 * and the page with its contents. Its colors are the site's (styles.css), in the visitor's scheme.
 */
function Docs() {
  const { locale, setLocale } = useI18n();
  const t = useLandingText();
  const pt = usePagesText().nav;
  const router = useRouter();
  const loaded = Route.useLoaderData();
  const data = useFumadocsLoader(loaded);
  // The page and its tree are loaded in the address's language; should the two ever differ, loading
  // again gives them in the page's.
  useEffect(() => {
    if (loaded.lang !== locale) void router.invalidate();
  }, [loaded.lang, locale, router]);
  // fumadocs' language menu switches the site's language as the other public pages do, going to the other address.
  const i18nProps = {
    ...i18nProvider(translations, locale),
    locales: localeNames,
    onLocaleChange: (l: string) => setLocale(l as Locale),
  };
  return (
    <RootProvider theme={{ enabled: false }} i18n={i18nProps} search={{ options: { api: "/docs-search" } }}>
      <DocsLayout
        i18n
        tree={data.pageTree}
        nav={{
          title: (
            <span className="flex items-center gap-2 font-semibold tracking-tight">
              <Logo size={24} /> Great Academy
            </span>
          ),
          url: "/",
        }}
        links={[
          { text: pt.howItWorks, url: "/how-it-works" },
          { text: pt.science, url: "/science" },
          { text: t.nav.about, url: "/approach" },
          { text: pt.faq, url: "/faq" },
          { text: t.nav.pricing, url: "/pricing" },
          { text: t.nav.blog, url: "/blog" },
        ]}
        themeSwitch={{ enabled: false }}
      >
        <Suspense>
          <Content path={data.path} />
        </Suspense>
      </DocsLayout>
    </RootProvider>
  );
}

function Content({ path }: { path: string }) {
  const p = docs.getPage(path);
  if (!p) throw new Error(`unknown page: ${path}`);
  const { toc } = use(p.load());
  const MDX = p.body;
  return (
    <DocsPage toc={toc}>
      <DocsTitle>{p.title}</DocsTitle>
      <DocsDescription>{p.description}</DocsDescription>
      <DocsBody>
        <MDX components={defaultMdxComponents} />
      </DocsBody>
      <ContactLine className="mt-8 border-t border-fd-border pt-6" />
    </DocsPage>
  );
}

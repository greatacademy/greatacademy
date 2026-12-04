import { AccessStatus } from "@ga/proto/privacy/v1/privacy_pb";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute, HeadContent, Outlet, Scripts, useNavigate, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useEffect, useState } from "react";

import { Header } from "../components/Header.tsx";
import { ContactLine } from "../components/Landing.tsx";
import { NotFoundNote } from "../components/LoadError.tsx";
import { useAccess } from "../lib/access.ts";
import { keepAppearanceCurrent, publicAppearanceScript, showPublicPage } from "../lib/appearance.ts";
import { useSession } from "../lib/auth.ts";
import { catalogSeed } from "../lib/catalog-seed.ts";
import { I18nProvider } from "../lib/i18n.tsx";
import { pageLocale } from "../lib/locale.ts";
import { alternateLinks } from "../lib/locale-path.ts";
import { shouldRetry } from "../lib/rpc.ts";
import { sidebarScript } from "../lib/sidebar.ts";
import { homeTitles, siteDescriptions } from "../lib/site-summary.ts";
import { SubjectStyles } from "../lib/subject.tsx";
import css from "../styles.css?url";

const descriptions = siteDescriptions;

/** organization describes Great Academy to search engines, as structured data. */
const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Great Academy",
  url: "https://greatacademy.dev/",
  logo: "https://greatacademy.dev/apple-touch-icon.png",
});

/** MARKETING_ROUTES are the pages that introduce Great Academy: edge to edge, in the logo's colors, without a sidebar. */
const MARKETING_ROUTES = [
  "/landing",
  "/subjects/$subject",
  "/approach",
  "/how-it-works",
  "/science",
  "/adults",
  "/families",
  "/faq",
  "/pricing",
  "/blog/",
  "/blog/$slug",
  "/legal/$page",
];

/**
 * AUTH_ROUTES are the pages of signing up and in, which a visitor reaches from the landing pages: they keep the app's
 * layout but wear the landing pages' colors.
 */
const AUTH_ROUTES = ["/sign-in", "/sign-up", "/forgot-password", "/reset-password"];

/**
 * CATALOG_PAGES are the public pages that show the catalog: the server renders them with it, so that their courses
 * are in the page as it arrives.
 */
const CATALOG_PAGES = /^\/(?:|courses(?:\/[^/]+)?|subjects\/[^/]+|approach|adults|families|pricing|blog(?:\/[^/]+)?|legal\/[^/]+)$/;

export const Route = createRootRoute({
  loader: async ({ location }) => {
    const [locale, catalog] = await Promise.all([pageLocale(location), CATALOG_PAGES.test(location.pathname) ? catalogSeed() : undefined]);
    return { locale, catalog };
  },
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData, matches }) => {
    const zh = loaderData?.locale === "zh-CN";
    const path = matches.at(-1)?.pathname ?? "/";
    // The home page's title says what it teaches; every other page names itself, or is Great Academy.
    const title = path === "/" || path === "/landing" ? (zh ? homeTitles.zh : homeTitles.en) : "Great Academy";
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title },
        { name: "description", content: zh ? descriptions.zh : descriptions.en },
        { property: "og:title", content: title },
        { property: "og:description", content: zh ? descriptions.zh : descriptions.en },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Great Academy" },
        // The share picture is the home page's in the page's language; a subject's page shows its own.
        { property: "og:image", content: `https://greatacademy.dev/og/home${zh ? ".zh-CN" : ""}.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:locale", content: zh ? "zh_CN" : "en_US" },
        { name: "theme-color", content: "#8a1f3f" },
      ],
      links: [
        { rel: "stylesheet", href: css },
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        // A public page's canonical address and its address in each language.
        ...alternateLinks(path, loaderData?.locale ?? "en"),
      ],
      scripts: [
        { children: publicAppearanceScript() },
        { children: sidebarScript() },
        { type: "application/ld+json", children: organization },
      ],
    };
  },
  shellComponent: Shell,
  component: Root,
  notFoundComponent: NotFoundNote,
});

function Shell({ children }: { children: ReactNode }) {
  const { locale } = Route.useLoaderData();
  // A public page is marked before the head script runs, which then takes only light or dark from this browser's
  // appearance; / is public to a visitor without the session cookie. Root keeps the mark current as the visitor moves.
  const publicPage = useRouterState({
    select: (s) =>
      s.matches.some(
        (r) =>
          MARKETING_ROUTES.includes(r.routeId) ||
          AUTH_ROUTES.includes(r.routeId) ||
          r.routeId === "/docs/$" ||
          (r.routeId === "/" && r.loaderData !== true),
      ),
  });
  return (
    // The head script sets the appearance attributes before React hydrates.
    <html lang={locale} data-public={publicPage ? "" : undefined} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/** AccessGate sends an account that cannot study away from the study pages. The server refuses anyway; this only explains why. */
function AccessGate() {
  const access = useAccess();
  const navigate = useNavigate();
  // The study pages: home, every page of a subject, a task and the league.
  const study = useRouterState({
    select: (s) => s.matches.some((r) => ["/", "/$subject", "/session/$sessionId", "/league"].includes(r.routeId)),
  });
  const status = access?.status;
  // A learner without a plan studies the free part of each subject, so only the age and consent rules send one away.
  useEffect(() => {
    if (!study || status === undefined) return;
    if (status !== AccessStatus.OK) void navigate({ to: status === AccessStatus.NEEDS_AGE ? "/age" : "/access", replace: true });
  }, [study, status, navigate]);
  return null;
}

function Root() {
  const { locale } = Route.useLoaderData();
  const { data: session, isPending } = useSession();
  // The landing pages run edge to edge, and / lays out its own width since it may be the landing page.
  // Matches, not the location: the location changes before the next page is ready, and would move the page still shown.
  const bare = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/" || MARKETING_ROUTES.includes(r.routeId)) });
  const landing = useRouterState({ select: (s) => s.matches.some((r) => MARKETING_ROUTES.includes(r.routeId)) });
  // / is the landing page for a visitor known to be signed out: by the session, or on the server's first render by the
  // missing session cookie.
  const signedInHint = useRouterState({ select: (s) => s.matches.find((r) => r.routeId === "/")?.loaderData });
  const index = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/") });
  // The documentation has fumadocs' own layout, with its own bar (routes/docs/$.tsx), and the landing pages' colors.
  const docs = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/docs/$") });
  const marketing = landing || (index && !session && (!isPending || signedInHint !== true));
  const auth = useRouterState({ select: (s) => s.matches.some((r) => AUTH_ROUTES.includes(r.routeId)) });
  const brand = marketing || docs || auth;
  // A task fills the screen: no header and no sidebar, only its own bar with the way out (docs/experience.md §3).
  const task = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/session/$sessionId") });
  // The page leaves room for the sidebar only once it is drawn, which waits for the session: room left empty would push
  // the page, and its "Loading…", off center.
  const sidebar = !!session && !landing && !task && !docs;
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: shouldRetry, refetchOnWindowFocus: false } } }),
  );
  useEffect(keepAppearanceCurrent, []);
  useEffect(() => showPublicPage(brand), [brand]);
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider initial={locale}>
        <AccessGate />
        <SubjectStyles />
        {/* The wrapper only carries the landing pages' colors to the header and the page; it lays nothing out. */}
        <div className={brand ? "brand contents" : "contents"}>
          {!task && !docs && <Header sidebar={sidebar} marketing={marketing} />}
          <div className={sidebar ? "lg:pl-[var(--sidebar-width,200px)]" : ""}>
            <main
              className={
                task ? "mx-auto max-w-3xl px-4 pb-24" : bare || docs ? "" : `mx-auto max-w-5xl px-4 pt-8 pb-24 ${sidebar ? "lg:pt-14" : ""}`
              }
            >
              <Outlet />
              {/* Signing up and in has no footer, so customer support's address is given below the form. */}
              {auth && <ContactLine className="mt-10 text-center" />}
            </main>
          </div>
        </div>
      </I18nProvider>
    </QueryClientProvider>
  );
}

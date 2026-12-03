import { appearanceScript } from "@ga/design";
import { AccessStatus } from "@ga/proto/privacy/v1/privacy_pb";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute, HeadContent, Outlet, Scripts, useNavigate, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useEffect, useState } from "react";

import { Header } from "../components/Header.tsx";
import { NotFoundNote } from "../components/LoadError.tsx";
import { useAccess } from "../lib/access.ts";
import { keepAppearanceCurrent } from "../lib/appearance.ts";
import { useSession } from "../lib/auth.ts";
import { I18nProvider } from "../lib/i18n.tsx";
import { getLocale } from "../lib/locale.ts";
import { shouldRetry } from "../lib/rpc.ts";
import { sidebarScript } from "../lib/sidebar.ts";
import { SubjectStyles } from "../lib/subject.tsx";
import css from "../styles.css?url";

const descriptions = {
  en: "AI-native learning from first grade to university, for self-study, homeschooling and alongside school: mathematics, English and Chinese, with more subjects on the way. Master the fundamentals fast, starting where you are, and keep them, so there is time to explore beyond what AI can do.",
  zh: "从小学一年级到大学的 AI 原生学习，适合自学、在家上学，也能配合学校：数学、英语、语文，更多学科陆续加入。从真实水平开始，快速掌握基础知识并长久留住，腾出时间去探索 AI 之外的世界。",
};

/** organization describes Great Academy to search engines, as structured data. */
const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Great Academy",
  url: "https://greatacademy.dev/",
  logo: "https://greatacademy.dev/apple-touch-icon.png",
});

/** MARKETING_ROUTES are the pages that introduce Great Academy: edge to edge, in the logo's colors, without a sidebar. */
const MARKETING_ROUTES = ["/landing", "/subjects/$subject", "/about", "/pricing", "/blog/", "/blog/$slug", "/legal/$page"];

export const Route = createRootRoute({
  loader: async () => ({ locale: await getLocale() }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Great Academy" },
      { name: "description", content: loaderData?.locale === "zh-CN" ? descriptions.zh : descriptions.en },
      { property: "og:title", content: "Great Academy" },
      { property: "og:description", content: loaderData?.locale === "zh-CN" ? descriptions.zh : descriptions.en },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Great Academy" },
      { property: "og:image", content: "https://greatacademy.dev/apple-touch-icon.png" },
      { property: "og:locale", content: loaderData?.locale === "zh-CN" ? "zh_CN" : "en_US" },
      { name: "theme-color", content: "#8a1f3f" },
    ],
    links: [
      { rel: "stylesheet", href: css },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [{ children: appearanceScript() }, { children: sidebarScript() }, { type: "application/ld+json", children: organization }],
  }),
  shellComponent: Shell,
  component: Root,
  notFoundComponent: NotFoundNote,
});

function Shell({ children }: { children: ReactNode }) {
  const { locale } = Route.useLoaderData();
  return (
    // The head script sets the appearance attributes before React hydrates.
    <html lang={locale} suppressHydrationWarning>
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
  // With billing on, a learner with no plan at all is sent to choose one (docs/billing.md §6).
  const unpaid = access?.billing === true && access.covered.length === 0;
  useEffect(() => {
    if (!study || status === undefined) return;
    if (status !== AccessStatus.OK) void navigate({ to: status === AccessStatus.NEEDS_AGE ? "/age" : "/access", replace: true });
    else if (unpaid) void navigate({ to: "/plans", replace: true });
  }, [study, status, unpaid, navigate]);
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
  const brand = landing || (index && !session && (!isPending || signedInHint !== true));
  // A task fills the screen: no header and no sidebar, only its own bar with the way out (docs/experience.md §3).
  const task = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/session/$sessionId") });
  // The documentation has fumadocs' own layout, with its own bar (routes/docs/$.tsx).
  const docs = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/docs/$") });
  // The page leaves room for the sidebar only once it is drawn, which waits for the session: room left empty would push
  // the page, and its "Loading…", off center.
  const sidebar = !!session && !landing && !task && !docs;
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: shouldRetry, refetchOnWindowFocus: false } } }),
  );
  useEffect(keepAppearanceCurrent, []);
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider initial={locale}>
        <AccessGate />
        <SubjectStyles />
        {/* The wrapper only carries the landing pages' colors to the header and the page; it lays nothing out. */}
        <div className={brand ? "brand contents" : "contents"}>
          {!task && !docs && <Header sidebar={sidebar} marketing={brand} />}
          <div className={sidebar ? "lg:pl-[var(--sidebar-width,200px)]" : ""}>
            <main
              className={
                task ? "mx-auto max-w-3xl px-4 pb-24" : bare || docs ? "" : `mx-auto max-w-5xl px-4 pt-8 pb-24 ${sidebar ? "lg:pt-14" : ""}`
              }
            >
              <Outlet />
            </main>
          </div>
        </div>
      </I18nProvider>
    </QueryClientProvider>
  );
}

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
import { sessionHint } from "../lib/session-cookie.ts";
import { sidebarScript } from "../lib/sidebar.ts";
import { SubjectStyles } from "../lib/subject.tsx";
import css from "../styles.css?url";

const descriptions = {
  en: "Adaptive mathematics from first grade to university: start where you are, learn in small steps, and review just before you would forget.",
  zh: "从小学到大学的自适应数学课程：从你现在的水平开始，小步学习，在快要忘记之前复习。",
};

export const Route = createRootRoute({
  // The session cookie tells the server's first render whether the sidebar is there, so that the page does not shift.
  loader: async () => ({ locale: await getLocale(), signedIn: await sessionHint() }),
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Great Academy" },
      { name: "description", content: loaderData?.locale === "zh-CN" ? descriptions.zh : descriptions.en },
      { property: "og:title", content: "Great Academy" },
      { property: "og:description", content: loaderData?.locale === "zh-CN" ? descriptions.zh : descriptions.en },
    ],
    links: [
      { rel: "stylesheet", href: css },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [{ children: appearanceScript() }, { children: sidebarScript() }],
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
  const { locale, signedIn } = Route.useLoaderData();
  const { data: session, isPending } = useSession();
  // The landing page runs edge to edge, and / lays out its own width since it may be the landing page.
  // Matches, not the location: the location changes before the next page is ready, and would move the page still shown.
  const bare = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/" || r.routeId === "/landing") });
  const landing = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/landing") });
  // A task fills the screen: no header and no sidebar, only its own bar with the way out (docs/experience.md §3).
  const task = useRouterState({ select: (s) => s.matches.some((r) => r.routeId === "/session/$sessionId") });
  const sidebar = (isPending ? signedIn : !!session) && !landing && !task;
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: shouldRetry, refetchOnWindowFocus: false } } }),
  );
  useEffect(keepAppearanceCurrent, []);
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider initial={locale}>
        <AccessGate />
        <SubjectStyles />
        {!task && <Header sidebar={sidebar} />}
        <div className={sidebar ? "lg:pl-[var(--sidebar-width,200px)]" : ""}>
          <main
            className={task ? "mx-auto max-w-3xl px-4 pb-24" : bare ? "" : `mx-auto max-w-5xl px-4 pt-8 pb-24 ${sidebar ? "lg:pt-14" : ""}`}
          >
            <Outlet />
          </main>
        </div>
      </I18nProvider>
    </QueryClientProvider>
  );
}

import { CaretDown } from "@phosphor-icons/react";
import { createFileRoute, Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { type MouseEvent, type RefObject, useEffect, useRef, useState } from "react";

import { useSession } from "../../lib/auth.ts";
import { useBillingText } from "../../lib/billing-text.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { usePrivacyText } from "../../lib/privacy-text.ts";

export const Route = createFileRoute("/settings")({ component: SettingsLayout });

const tab = "border-b-2 px-1 pb-2.5 text-sm font-medium transition";

/** sectionIds are the account page's sections in their order, each reachable by its anchor, as `/settings#league`. */
const sectionIds = ["profile", "plan", "privacy", "speaking", "league", "guardian", "security"] as const;
type SectionId = (typeof sectionIds)[number];

/** present lists the sections the account page shows now: some are only for some accounts, as a plan or speaking. */
function present(root: HTMLElement | null): SectionId[] {
  if (!root) return [];
  return sectionIds.filter((id) => root.querySelector(`#${id}`));
}

/**
 * useCurrentSection follows the scroll: the current section is the last one whose top has reached the foot of the band
 * that holds the title, or of the header where there is none.
 */
function useCurrentSection(
  ids: readonly SectionId[],
  on: boolean,
  picked: RefObject<SectionId | undefined>,
  band: RefObject<HTMLElement | null>,
): SectionId | undefined {
  const [current, setCurrent] = useState<SectionId>();
  useEffect(() => {
    if (!on || ids.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Scrolled to the foot of the page, the last section counts, however short it is.
      const bottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const line = band.current && getComputedStyle(band.current).position === "sticky" ? band.current.getBoundingClientRect().bottom : 96;
      let found: SectionId | undefined = ids[0];
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line + 24) found = id;
      }
      const chosen = picked.current && document.getElementById(picked.current)?.getBoundingClientRect();
      const inView = chosen !== undefined && chosen.top >= line - 1 && chosen.top < window.innerHeight;
      setCurrent(bottom ? (inView ? picked.current : ids[ids.length - 1]) : found);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // Sections load one by one, and each moves the ones below it.
    const grow = new ResizeObserver(onScroll);
    grow.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      grow.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids, on, picked, band]);
  return on ? current : undefined;
}

function SettingsLayout() {
  const { m } = useI18n();
  const billing = useBillingText();
  const privacy = usePrivacyText();
  const { data: session } = useSession();
  const navigate = useNavigate();
  // The Account tab stays chosen on every page but Appearance.
  const appearance = useLocation({ select: (l) => l.pathname.startsWith("/settings/appearance") });
  const content = useRef<HTMLDivElement>(null);
  // Which sections the account page has is read from it as it renders, and kept for when Appearance is open.
  const [ids, setIds] = useState<readonly SectionId[]>(sectionIds);
  const [open, setOpen] = useState(!appearance);
  // A section picked from the list stays current when the page cannot scroll it to the top.
  const picked = useRef<SectionId>(undefined);
  useEffect(() => {
    if (appearance) return;
    setOpen(true);
    const root = content.current;
    if (!root) return;
    const read = () =>
      setIds((before) => {
        const now = present(root);
        return now.length === 0 || now.join() === before.join() ? before : now;
      });
    read();
    const watch = new MutationObserver(read);
    watch.observe(root, { childList: true, subtree: true });
    return () => watch.disconnect();
  }, [appearance]);
  const band = useRef<HTMLDivElement>(null);
  const current = useCurrentSection(ids, !appearance, picked, band);

  const labels: Record<SectionId, string> = {
    profile: m.profile,
    plan: billing.subscriptions,
    privacy: privacy.privacyTitle,
    speaking: m.speakingSetting,
    league: m.league,
    guardian: m.guardian,
    security: m.security,
  };

  /** jump scrolls to a section, which a repeated hash would not, or opens the account page at it from Appearance. */
  function jump(e: MouseEvent, id: SectionId) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    picked.current = id;
    const target = appearance ? null : document.getElementById(id);
    if (!target) {
      void navigate({ to: "/settings", hash: id });
      return;
    }
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    window.history.replaceState(window.history.state, "", `#${id}`);
  }

  const item = "block rounded-lg px-3 py-1.5 text-sm transition hover:bg-accent-soft hover:text-ink";
  return (
    <div className={`mx-auto ${session ? "max-w-2xl md:max-w-4xl" : "max-w-2xl"}`}>
      {/*
        Beside the navigation the title stays where it is as the sections scroll under it: the band reaches up over the
        page's top padding (2rem under the 57-pixel header, 3.5rem where the sidebar replaces it) and carries the page's
        own ground. The navigation sits just below it, so neither moves when a section is picked.
      */}
      <div
        ref={band}
        className={session ? "paper pb-6 md:sticky md:top-[57px] md:z-10 md:-mt-8 md:pt-8 lg:top-0 lg:-mt-14 lg:pt-14" : "pb-6"}
      >
        <h1 className="text-2xl font-semibold tracking-tight">{m.settings}</h1>
      </div>
      {/* Appearance belongs to the browser and needs no account, so a signed-out visitor has only that page. */}
      {session && (
        <nav className="mb-6 flex gap-5 border-b border-line md:hidden">
          <Link
            to="/settings"
            className={`${tab} -mb-px ${appearance ? "border-transparent text-muted hover:text-ink" : "border-accent text-ink"}`}
          >
            {m.settingsAccount}
          </Link>
          <Link
            to="/settings/appearance"
            className={`${tab} -mb-px`}
            activeProps={{ className: "border-accent text-ink" }}
            inactiveProps={{ className: "border-transparent text-muted hover:text-ink" }}
          >
            {m.appearance}
          </Link>
        </nav>
      )}
      <div className={session ? "md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:items-start md:gap-8" : ""}>
        {session && (
          <nav aria-label={m.settings} className="hidden space-y-1 md:sticky md:top-[145px] md:block lg:top-[112px]">
            {/* Its top is the band's foot: header, padding, title and the gap below it (57 + 32 + 32 + 24; 56 + 32 + 24). */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls="settings-sections"
              onClick={() => setOpen((o) => !o)}
              className={`${item} flex w-full items-center justify-between gap-2 text-left font-medium ${appearance ? "text-muted" : "text-ink"}`}
            >
              {m.settingsAccount}
              <CaretDown size={14} className={`shrink-0 transition-transform motion-reduce:transition-none ${open ? "" : "-rotate-90"}`} />
            </button>
            {open && (
              <ul id="settings-sections" className="ml-3 space-y-0.5 border-l border-line pl-2">
                {ids.map((id) => (
                  <li key={id}>
                    {/* A plain anchor: the router would mark every one of them as the current page. */}
                    <a
                      href={`/settings#${id}`}
                      onClick={(e) => jump(e, id)}
                      aria-current={current === id ? "location" : undefined}
                      className={`${item} ${current === id ? "bg-accent-soft font-medium text-ink" : "text-muted"}`}
                    >
                      {labels[id]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Link
              to="/settings/appearance"
              className={`${item} font-medium`}
              activeProps={{ className: "bg-accent-soft text-ink" }}
              inactiveProps={{ className: "text-muted" }}
            >
              {m.appearance}
            </Link>
          </nav>
        )}
        {/* A section reached by its anchor stops just below the header, or below the band where the title stays. */}
        <div ref={content} className="min-w-0 [&_[id]]:scroll-mt-20 md:[&_[id]]:scroll-mt-[145px] lg:[&_[id]]:scroll-mt-[112px]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

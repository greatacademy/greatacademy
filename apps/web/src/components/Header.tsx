import { Menu } from "@base-ui/react/menu";
import { Select } from "@base-ui/react/select";
import { THEMES, type Theme } from "@ga/design";
import type { Subject } from "@ga/proto/catalog/v1/catalog_pb";
import {
  BookOpen,
  Books,
  CaretDown,
  CaretUpDown,
  ChartLineUp,
  Check,
  Globe,
  Heart,
  type Icon,
  List,
  Monitor,
  Moon,
  PlayCircle,
  Sun,
  Trophy,
  UserCircle,
  UsersThree,
} from "@phosphor-icons/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { hasInbox, useAccess } from "../lib/access.ts";
import { setAppearance, useAppearance } from "../lib/appearance.ts";
import { authClient, useSession } from "../lib/auth.ts";
import { type Messages, useI18n } from "../lib/i18n.tsx";
import { useLandingText } from "../lib/landing-text.ts";
import { LOCALES, type Locale } from "../lib/locale.ts";
import { usePagesText } from "../lib/pages-text.ts";
import { account, timeZone } from "../lib/rpc.ts";
import { SIDEBAR_WIDTH, SIDEBAR_WIDTHS, setSidebarWidth, sidebarWidth } from "../lib/sidebar.ts";
import { SubjectChip, SubjectMark, useCatalog, useProfile, useShownSubject, useSubjects } from "../lib/subject.tsx";
import { Logo } from "./Logo.tsx";
import { buttonClass, menuItem, menuPopup } from "./ui.tsx";

const localeNames: Record<Locale, string> = { en: "English", "zh-CN": "简体中文" };
const themeIcons: Record<Theme, Icon> = { system: Monitor, light: Sun, dark: Moon };

/** The language, as a globe button that opens a list naming each language in that language, below itself. */
function LanguageSelect() {
  const { m, locale, setLocale } = useI18n();
  return (
    <Select.Root modal={false} items={localeNames} value={locale} onValueChange={(value) => setLocale(value as Locale)}>
      <Select.Trigger aria-label={m.language} title={m.language} className={buttonClass("ghost", "!p-2")}>
        <Globe size={18} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} side="bottom" align="end" sideOffset={4} className="z-30">
          <Select.Popup className={`${menuPopup} !min-w-28`}>
            {LOCALES.map((l) => (
              <Select.Item key={l} value={l} lang={l} className={menuItem}>
                <Select.ItemText>{localeNames[l]}</Select.ItemText>
                <Select.ItemIndicator className="flex text-accent">
                  <Check size={14} weight="bold" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

/** The theme as a group of icons, for the top of the account menu. It leaves the menu open, to show the result. */
function ThemeButtons() {
  const { m } = useI18n();
  const { theme } = useAppearance();
  const names: Record<Theme, string> = { system: m.themeSystem, light: m.themeLight, dark: m.themeDark };
  return (
    <Menu.RadioGroup
      aria-label={m.theme}
      value={theme}
      onValueChange={(value: Theme) => setAppearance({ theme: value })}
      className="flex shrink-0 rounded-lg border border-line bg-page p-0.5"
    >
      {THEMES.map((t) => {
        const Glyph = themeIcons[t];
        return (
          <Menu.RadioItem
            key={t}
            value={t}
            aria-label={names[t]}
            title={names[t]}
            className="cursor-default rounded-md p-1.5 text-muted outline-none transition select-none data-[checked]:bg-surface data-[checked]:text-ink data-[checked]:shadow-sm data-[highlighted]:text-ink data-[highlighted]:ring-2 data-[highlighted]:ring-accent/25"
          >
            <Glyph size={16} />
          </Menu.RadioItem>
        );
      })}
    </Menu.RadioGroup>
  );
}

/**
 * ThemeMenu is the theme beside the language, for everyone: a button showing the current theme that opens the three to
 * choose from. A signed-in learner also finds the same choice in the account menu.
 */
function ThemeMenu() {
  const { m } = useI18n();
  const { theme } = useAppearance();
  const names: Record<Theme, string> = { system: m.themeSystem, light: m.themeLight, dark: m.themeDark };
  const Current = themeIcons[theme];
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className={buttonClass("ghost", "!p-2")} aria-label={m.theme} title={m.theme}>
        <Current size={18} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={4} className="z-30">
          <Menu.Popup className={`${menuPopup} !min-w-36`}>
            <Menu.RadioGroup value={theme} onValueChange={(value: Theme) => setAppearance({ theme: value })}>
              {THEMES.map((t) => {
                const Glyph = themeIcons[t];
                return (
                  <Menu.RadioItem key={t} value={t} closeOnClick className={menuItem}>
                    <span className="flex items-center gap-2.5">
                      <Glyph size={16} className="text-muted" />
                      {names[t]}
                    </span>
                    <Menu.RadioItemIndicator className="ml-auto flex text-accent">
                      <Check size={14} weight="bold" />
                    </Menu.RadioItemIndicator>
                  </Menu.RadioItem>
                );
              })}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** SubjectSwitcher is the subject chip of the header, which opens the list of subjects (docs/experience.md §3). */
function SubjectSwitcher({ subject, wide }: { subject: Subject; wide?: boolean }) {
  const { m, tx } = useI18n();
  const navigate = useNavigate();
  const subjects = useSubjects();
  const list = useCatalog();
  const profile = useProfile();
  const enrolled = new Map(profile.data?.enrollments.map((e) => [e.subjectId, e]));
  const courseTitle = (id: string) => tx(list.data?.courses.find((c) => c.id === id)?.title);
  const started = subjects.filter((s) => enrolled.has(s.id));
  const fresh = subjects.filter((s) => !enrolled.has(s.id));
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`${m.subjects}: ${tx(subject.title)}`}
        className={
          wide
            ? "flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-line bg-surface px-2 py-1.5 text-left text-sm shadow-card outline-none transition hover:border-subject/50 focus-visible:ring-2 focus-visible:ring-accent/25"
            : "flex min-w-0 shrink-0 items-center gap-1.5 rounded-lg py-1 pr-1.5 pl-1 outline-none transition hover:bg-line/50 focus-visible:ring-2 focus-visible:ring-accent/25"
        }
      >
        <SubjectChip subject={subject} size={wide ? 24 : 28} className={wide ? "" : "[&>span:last-child]:max-sm:hidden"} />
        {wide ? (
          <CaretUpDown size={16} className="shrink-0 text-muted" />
        ) : (
          <CaretDown size={12} weight="bold" className="shrink-0 text-muted" />
        )}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={6} align="start" className="z-30">
          <Menu.Popup className={`${menuPopup} w-80 max-w-[calc(100vw-2rem)]`}>
            {started.map((s) => {
              const e = enrolled.get(s.id);
              return (
                <Menu.Item
                  key={s.id}
                  className={`${menuItem} !items-start`}
                  onClick={() => navigate({ to: "/$subject", params: { subject: s.id } })}
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <SubjectMark subject={s} size={32} />
                    <span className="min-w-0">
                      <span className="block font-medium">{tx(s.title)}</span>
                      <span className="block truncate text-xs text-muted">{e && courseTitle(e.courseId)}</span>
                      <span className="block text-xs text-muted">{m.subjectToday(e?.xp?.today ?? 0, e?.xp?.goalToday ?? 0)}</span>
                    </span>
                  </span>
                  {s.id === subject.id && <Check size={14} weight="bold" className="mt-1 shrink-0 text-accent" />}
                </Menu.Item>
              );
            })}
            {fresh.length > 0 && (
              <>
                <div className="mt-1 border-t border-line px-3 pt-2 pb-1 text-xs font-medium text-muted">{m.subjectNotStarted}</div>
                {fresh.map((s) => (
                  <Menu.Item key={s.id} className={menuItem} onClick={() => navigate({ to: "/$subject", params: { subject: s.id } })}>
                    <span className="flex items-center gap-3 font-medium">
                      <SubjectMark subject={s} size={24} />
                      {tx(s.title)}
                    </span>
                  </Menu.Item>
                ))}
              </>
            )}
            <div className="mt-1 border-t border-line pt-1">
              <Menu.Item className={menuItem} onClick={() => navigate({ to: "/courses", search: { subject: subject.id } })}>
                <CatalogLabel label={m.courses} />
              </Menu.Item>
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** CatalogLabel is the course catalog's row under the subjects of a menu: a plain mark where theirs stand, and a name of their weight. */
function CatalogLabel({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-3 font-medium">
      <span className="flex size-8 shrink-0 items-center justify-center text-muted">
        <Books size={20} />
      </span>
      {label}
    </span>
  );
}

/**
 * MarketingNav is the way around the pages that introduce Great Academy, for a visitor and on those pages for anyone:
 * the subjects, the method and who it is for in menus, then pricing, blog and docs. Below lg it folds into one menu.
 */
function MarketingNav() {
  const { m, tx } = useI18n();
  const lt = useLandingText();
  const pt = usePagesText().nav;
  const navigate = useNavigate();
  const subjects = useCatalog().data?.subjects ?? [];
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const groups = [
    {
      label: pt.method,
      pages: [
        { to: "/how-it-works", label: pt.howItWorks, note: pt.howItWorksNote },
        { to: "/science", label: pt.science, note: pt.scienceNote },
        { to: "/approach", label: pt.approach, note: pt.approachNote },
        { to: "/faq", label: pt.faq, note: pt.faqNote },
      ],
    },
    {
      label: pt.forWhom,
      pages: [
        { to: "/adults", label: pt.adults, note: pt.adultsNote },
        { to: "/families", label: pt.families, note: pt.familiesNote },
      ],
    },
  ] as const;
  const pages = [
    { to: "/pricing", label: lt.nav.pricing },
    { to: "/blog", label: lt.nav.blog },
  ] as const;
  const link = (active: boolean) =>
    `rounded-lg px-2.5 py-1.5 text-sm font-medium transition outline-none focus-visible:ring-2 focus-visible:ring-accent/25 ${active ? "text-ink" : "text-muted hover:text-ink"}`;
  const subjectItems = (
    <>
      {subjects.map((s) => (
        <Menu.Item key={s.id} className={menuItem} onClick={() => navigate({ to: "/subjects/$subject", params: { subject: s.id } })}>
          <span className="flex items-center gap-3">
            <SubjectMark subject={s} size={24} />
            {tx(s.title)}
          </span>
        </Menu.Item>
      ))}
      <div className="px-3 pt-1 pb-2 text-xs text-muted">{lt.footer.moreSoon}</div>
      <div className="border-t border-line pt-1">
        <Menu.Item className={menuItem} onClick={() => navigate({ to: "/courses" })}>
          <CatalogLabel label={m.courses} />
        </Menu.Item>
      </div>
    </>
  );
  return (
    <>
      <nav aria-label="Great Academy" className="ml-4 flex items-center gap-0.5 max-lg:hidden">
        <Menu.Root>
          <Menu.Trigger className={`${link(pathname.startsWith("/subjects"))} inline-flex items-center gap-1`}>
            {lt.nav.subjects} <CaretDown size={12} weight="bold" />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={6} align="start" className="z-30">
              <Menu.Popup className={`${menuPopup} w-60`}>{subjectItems}</Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
        {groups.map((g) => (
          <Menu.Root key={g.label}>
            <Menu.Trigger className={`${link(g.pages.some((p) => pathname.startsWith(p.to)))} inline-flex items-center gap-1`}>
              {g.label} <CaretDown size={12} weight="bold" />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner sideOffset={6} align="start" className="z-30">
                <Menu.Popup className={`${menuPopup} w-80`}>
                  {g.pages.map((p) => (
                    <Menu.Item key={p.to} className={menuItem} onClick={() => navigate({ to: p.to })}>
                      <span className="block space-y-0.5 py-0.5">
                        <span className={`block font-medium ${pathname.startsWith(p.to) ? "text-accent" : "text-ink"}`}>{p.label}</span>
                        <span className="block text-xs text-muted">{p.note}</span>
                      </span>
                    </Menu.Item>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        ))}
        {pages.map((p) => (
          <Link key={p.to} to={p.to} className={link(pathname.startsWith(p.to))}>
            {p.label}
          </Link>
        ))}
        <Link to="/docs/$" params={{ _splat: "" }} className={link(false)}>
          {lt.nav.docs}
        </Link>
      </nav>
      <Menu.Root>
        <Menu.Trigger className={buttonClass("ghost", "!p-2 lg:hidden")} aria-label={lt.nav.menu}>
          <List size={20} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={6} align="start" className="z-30">
            <Menu.Popup className={`${menuPopup} max-h-[calc(100dvh-5rem)] w-64 max-w-[calc(100vw-2rem)] overflow-y-auto`}>
              <div className="px-3 pt-1.5 pb-1 text-xs font-medium text-muted">{lt.nav.subjects}</div>
              {subjectItems}
              {groups.map((g) => (
                <div key={g.label} className="mt-1 border-t border-line pt-1">
                  <div className="px-3 pt-1.5 pb-1 text-xs font-medium text-muted">{g.label}</div>
                  {g.pages.map((p) => (
                    <Menu.Item key={p.to} className={menuItem} onClick={() => navigate({ to: p.to })}>
                      {p.label}
                    </Menu.Item>
                  ))}
                </div>
              ))}
              <div className="mt-1 border-t border-line pt-1">
                {pages.map((p) => (
                  <Menu.Item key={p.to} className={menuItem} onClick={() => navigate({ to: p.to })}>
                    {p.label}
                  </Menu.Item>
                ))}
                <Menu.Item className={menuItem} onClick={() => navigate({ to: "/docs/$", params: { _splat: "" } })}>
                  {lt.nav.docs}
                </Menu.Item>
              </div>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </>
  );
}

/** placeName names a page outside every subject, which the header shows in place of the subject chip. */
function placeName(pathname: string, m: Messages): string {
  if (pathname.startsWith("/courses")) return m.courses;
  if (pathname.startsWith("/settings")) return m.settings;
  if (pathname.startsWith("/league")) return m.league;
  if (pathname.startsWith("/guardian")) return m.navLearners;
  return "";
}

/**
 * AccountMenu is the account's menu under the trigger given: the name, the theme, the catalog, the learners followed
 * unless the header links to them, the settings, the console for administrators, the about page and signing out.
 */
function AccountMenu({ children, up, guards }: { children: ReactNode; up?: boolean; guards: boolean }) {
  const { m } = useI18n();
  const { data: session } = useSession();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const access = useAccess();
  if (!session) return null;
  return (
    <Menu.Root>
      {children}
      <Menu.Portal>
        <Menu.Positioner sideOffset={4} side={up ? "top" : "bottom"} align={up ? "start" : "end"} className="z-30">
          <Menu.Popup className={`${menuPopup} w-72 max-w-[calc(100vw-2rem)]`}>
            <div className="mb-1 flex items-center justify-between gap-3 border-b border-line px-3 pt-1.5 pb-2.5">
              <div className="min-w-0">
                <div className="truncate font-medium" title={session.user.name}>
                  {session.user.name}
                </div>
                {hasInbox(session.user.email) && (
                  <div className="truncate text-xs text-muted" title={session.user.email}>
                    {session.user.email}
                  </div>
                )}
              </div>
              <ThemeButtons />
            </div>
            <Menu.Item className={menuItem} onClick={() => navigate({ to: "/courses" })}>
              {m.courses}
            </Menu.Item>
            {/* With learners to follow, the header has a way to them of its own. */}
            {!guards && (
              <Menu.Item className={menuItem} onClick={() => navigate({ to: "/guardian" })}>
                {m.guardedTitle}
              </Menu.Item>
            )}
            <Menu.Item className={menuItem} onClick={() => navigate({ to: "/settings" })}>
              {m.settings}
            </Menu.Item>
            {access?.admin && (
              // A full load, not a client-side step: Cloudflare Access guards /admin at the edge and sets its cookie there,
              // which the admin pages' calls then carry (docs/admin.md §2).
              <Menu.Item className={menuItem} onClick={() => window.location.assign("/admin")}>
                {m.navAdmin}
              </Menu.Item>
            )}
            <Menu.Item className={menuItem} onClick={() => navigate({ to: "/landing" })}>
              {m.navAbout}
            </Menu.Item>
            <Menu.Item
              className={menuItem}
              onClick={async () => {
                // A refused sign-out leaves the session; saying so beats a page that only looks signed out.
                const { error } = await authClient.signOut();
                if (error) {
                  window.alert(m.signOutFailed);
                  return;
                }
                qc.clear();
                await navigate({ to: "/" });
              }}
            >
              {m.signOut}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/**
 * SidebarResizer is the sidebar's right edge, dragged or moved with the arrow keys to widen or narrow it within
 * SIDEBAR_WIDTHS, and double-clicked to return it to its first width. The width is remembered in this browser.
 */
function SidebarResizer() {
  const { m } = useI18n();
  const [dragging, setDragging] = useState(false);
  const [width, setWidth] = useState<number>();
  const resize = (next?: number) => {
    setSidebarWidth(next);
    setWidth(sidebarWidth());
  };
  return (
    // biome-ignore lint/a11y/useSemanticElements: a focusable, draggable splitter, which an <hr> cannot be
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={m.resizeSidebar}
      aria-valuemin={SIDEBAR_WIDTHS.min}
      aria-valuemax={SIDEBAR_WIDTHS.max}
      aria-valuenow={width}
      tabIndex={0}
      className={`absolute inset-y-0 -right-1 z-10 w-2 cursor-col-resize outline-none after:absolute after:inset-y-0 after:left-[3px] after:w-0.5 after:transition-colors hover:after:bg-accent focus-visible:after:bg-accent ${
        dragging ? "after:bg-accent" : ""
      }`}
      onFocus={() => setWidth(sidebarWidth())}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        const from = e.clientX - sidebarWidth();
        setDragging(true);
        const move = (p: PointerEvent) => resize(p.clientX - from);
        const up = () => {
          setDragging(false);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
      }}
      onDoubleClick={() => resize()}
      onKeyDown={(e) => {
        const step = e.key === "ArrowLeft" ? -10 : e.key === "ArrowRight" ? 10 : 0;
        if (step === 0) return;
        e.preventDefault();
        resize(sidebarWidth() + step);
      }}
    />
  );
}

/**
 * Sidebar is the site's navigation on a wide screen for a signed-in learner, as in the desktop apps (docs/experience.md
 * §4): the logo, the subject chip with its switcher and the subject's three pages, then the league and the learners
 * followed, and at the foot the account. Its right edge resizes it; the language sits at the page's top
 * right instead.
 */
function Sidebar({ guards }: { guards: boolean }) {
  const { m } = useI18n();
  const { data: session } = useSession();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const routeSubject = useRouterState({
    select: (s) => s.matches.find((r) => r.routeId === "/$subject")?.params as { subject?: string } | undefined,
  })?.subject;
  const shown = useShownSubject();
  const subjects = useSubjects();
  const profile = useProfile();
  // Outside a subject the sidebar keeps to the subject last shown, so its pages stay a click away.
  const subjectId = routeSubject ?? (shown || profile.data?.enrollments[0]?.subjectId);
  const subject = subjects.find((s) => s.id === subjectId);
  const base = subject ? `/${subject.id}` : "";
  const inSubject = !!routeSubject;
  const item = (active: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-subject-soft text-on-subject-soft" : "text-muted hover:bg-line/50 hover:text-ink"}`;
  const other = (active: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-accent-soft text-accent" : "text-muted hover:bg-line/50 hover:text-ink"}`;
  const onLearn = inSubject && pathname.replace(/\/$/, "") === base;
  const onProgress =
    inSubject &&
    (pathname.startsWith(`${base}/progress`) || pathname.startsWith(`${base}/history`) || pathname.startsWith(`${base}/topics`));
  const onCourse = inSubject && pathname.startsWith(`${base}/course`);
  const onByHeart = inSubject && pathname.startsWith(`${base}/by-heart`);
  const weight = (active: boolean) => (active ? "fill" : "regular");
  return (
    <aside
      className="fixed inset-y-0 left-0 z-20 flex flex-col gap-6 border-r border-line bg-surface/85 px-3 py-4 backdrop-blur @container max-lg:hidden"
      style={{ width: SIDEBAR_WIDTH }}
    >
      <Link to="/" className="flex items-center gap-2.5 px-2 font-semibold tracking-tight" aria-label="Great Academy">
        <Logo size={28} />
        {/* The name on one line; the narrowest sidebar leaves room for it, and only a wider font than Inter hides it. */}
        <span className="whitespace-nowrap @max-[166px]:hidden">Great Academy</span>
      </Link>
      {subject && (
        <div data-subject={subject.id} className="space-y-4">
          <SubjectSwitcher subject={subject} wide />
          <nav aria-label={m.subjects} className="space-y-0.5">
            <Link to="/$subject" params={{ subject: subject.id }} className={item(onLearn)}>
              <PlayCircle size={20} weight={weight(onLearn)} /> {m.navLearn}
            </Link>
            <Link to="/$subject/progress" params={{ subject: subject.id }} className={item(onProgress)}>
              <ChartLineUp size={20} weight={weight(onProgress)} /> {m.navProgress}
            </Link>
            <Link to="/$subject/course" params={{ subject: subject.id }} className={item(onCourse)}>
              <BookOpen size={20} weight={weight(onCourse)} /> {m.navCourse}
            </Link>
            {/* A subject with items kept by heart has a fourth page (docs/by-heart.md §7). */}
            {subject.itemCount > 0 && (
              <Link to="/$subject/by-heart" params={{ subject: subject.id }} className={item(onByHeart)}>
                <Heart size={20} weight={weight(onByHeart)} /> {m.navByHeart}
              </Link>
            )}
          </nav>
        </div>
      )}
      <nav className="space-y-0.5">
        <div className="px-3 pb-1 text-xs font-medium text-muted">{m.navMore}</div>
        <Link to="/league" className={other(pathname.startsWith("/league"))}>
          <Trophy size={20} weight={weight(pathname.startsWith("/league"))} /> {m.league}
        </Link>
        {guards && (
          <Link to="/guardian" className={other(pathname.startsWith("/guardian"))}>
            <UsersThree size={20} weight={weight(pathname.startsWith("/guardian"))} /> {m.navLearners}
          </Link>
        )}
      </nav>
      <div className="mt-auto border-t border-line pt-3">
        <AccountMenu up guards={guards}>
          <Menu.Trigger
            aria-label={m.settings}
            className="flex w-full min-w-0 items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm outline-none transition hover:bg-line/50 focus-visible:ring-2 focus-visible:ring-accent/25"
          >
            <UserCircle size={26} className="shrink-0 text-muted" />
            <span className="min-w-0 flex-1 truncate font-medium">{session?.user.name}</span>
            <CaretUpDown size={16} className="shrink-0 text-muted" />
          </Menu.Trigger>
        </AccountMenu>
      </div>
      <SidebarResizer />
    </aside>
  );
}

/**
 * Header is the bar atop every page: the logo, the subject chip and its pages, and the account (docs/experience.md §4).
 * With sidebar, a wide screen shows the Sidebar in its place.
 */
export function Header({ sidebar, marketing }: { sidebar?: boolean; marketing?: boolean }) {
  const { m } = useI18n();
  const lt = useLandingText();
  const { data: session } = useSession();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const routeSubject = useRouterState({
    select: (s) => s.matches.find((r) => r.routeId === "/$subject")?.params as { subject?: string } | undefined,
  })?.subject;
  const shownSubject = useShownSubject();
  const guarded = useQuery({
    queryKey: ["guarded"],
    queryFn: () => account.listGuardedLearners({ timeZone: timeZone() }),
    enabled: !!session,
  });
  const subjects = useSubjects();
  const guards = (guarded.data?.learners.length ?? 0) > 0;
  // A page of a subject, or a task, which belongs to the subject last shown.
  const subjectId = routeSubject ?? (pathname.startsWith("/session") ? shownSubject : undefined);
  // The pages that introduce Great Academy show their own way around, signed in or not.
  const visitor = !session || marketing;
  const subject = !visitor ? subjects.find((s) => s.id === subjectId) : undefined;
  const place = !visitor && !subject ? placeName(pathname, m) : "";
  const navLink = (active: boolean) =>
    `flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition ${active ? "bg-subject-soft text-on-subject-soft" : "text-muted hover:text-ink"}`;
  const base = subject ? `/${subject.id}` : "";
  const onLearn = pathname === base || pathname.startsWith("/session");
  const onProgress =
    pathname.startsWith(`${base}/progress`) || pathname.startsWith(`${base}/history`) || pathname.startsWith(`${base}/topics`);
  const onCourse = pathname.startsWith(`${base}/course`);
  const onByHeart = pathname.startsWith(`${base}/by-heart`);

  return (
    <>
      {sidebar && session && (
        <>
          <Sidebar guards={guards} />
          {/* The language and the theme, at the page's top right as in the header; the page leaves room for them. */}
          <div className="absolute top-3 right-4 z-10 flex items-center gap-1 max-lg:hidden">
            <LanguageSelect />
            <ThemeMenu />
          </div>
        </>
      )}
      <header className={`sticky top-0 z-20 border-b border-line bg-page/85 backdrop-blur ${sidebar && session ? "lg:hidden" : ""}`}>
        <div className={`mx-auto flex h-14 items-center justify-between gap-2 px-4 ${visitor ? "max-w-6xl sm:px-6" : "max-w-5xl"}`}>
          <div className="flex min-w-0 items-center gap-1 sm:gap-3">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 font-semibold tracking-tight whitespace-nowrap"
              aria-label="Great Academy"
            >
              <Logo size={26} />
              <span className={visitor ? "max-[380px]:hidden" : "hidden lg:inline"}>Great Academy</span>
            </Link>
            {subject && (
              <div data-subject={subject.id} className="flex min-w-0 items-center gap-1 sm:gap-2">
                <span className="h-5 w-px shrink-0 bg-line max-sm:hidden" aria-hidden />
                <SubjectSwitcher subject={subject} />
                <nav className="flex min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none]">
                  <Link to="/$subject" params={{ subject: subject.id }} className={navLink(onLearn)} aria-label={m.navLearn}>
                    <PlayCircle size={18} className="sm:hidden" />
                    <span className="max-sm:hidden">{m.navLearn}</span>
                  </Link>
                  <Link to="/$subject/progress" params={{ subject: subject.id }} className={navLink(onProgress)} aria-label={m.navProgress}>
                    <ChartLineUp size={18} className="sm:hidden" />
                    <span className="max-sm:hidden">{m.navProgress}</span>
                  </Link>
                  <Link to="/$subject/course" params={{ subject: subject.id }} className={navLink(onCourse)} aria-label={m.navCourse}>
                    <BookOpen size={18} className="sm:hidden" />
                    <span className="max-sm:hidden">{m.navCourse}</span>
                  </Link>
                  {subject.itemCount > 0 && (
                    <Link to="/$subject/by-heart" params={{ subject: subject.id }} className={navLink(onByHeart)} aria-label={m.navByHeart}>
                      <Heart size={18} className="sm:hidden" />
                      <span className="max-sm:hidden">{m.navByHeart}</span>
                    </Link>
                  )}
                </nav>
              </div>
            )}
            {place && (
              <>
                <span className="h-5 w-px shrink-0 bg-line" aria-hidden />
                <span className="truncate text-sm font-semibold">{place}</span>
              </>
            )}
            {visitor && <MarketingNav />}
          </div>
          <nav className="flex shrink-0 items-center gap-1">
            {!visitor && guards && (
              <Link to="/guardian" className={buttonClass("ghost", "!p-2")} aria-label={m.navLearners} title={m.navLearners}>
                <UsersThree size={20} />
              </Link>
            )}
            {!visitor && (
              <Link to="/league" className={buttonClass("ghost", "!p-2")} aria-label={m.league} title={m.league}>
                <Trophy size={20} />
              </Link>
            )}
            <span className={`flex items-center gap-1 ${session ? "max-md:hidden" : ""}`}>
              <LanguageSelect />
              <ThemeMenu />
            </span>
            {session && visitor ? (
              <Link to="/" className={buttonClass("primary", "max-sm:!px-3")}>
                {lt.nav.goToLearning}
              </Link>
            ) : session ? (
              <AccountMenu guards={guards}>
                <Menu.Trigger className={buttonClass("ghost", "!p-2")} aria-label={m.settings}>
                  <UserCircle size={20} />
                </Menu.Trigger>
              </AccountMenu>
            ) : (
              <>
                <Link to="/sign-in" className={buttonClass("ghost")}>
                  {m.signIn}
                </Link>
                <Link to="/sign-up" className={buttonClass("primary", "max-sm:hidden")}>
                  {lt.nav.start}
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}

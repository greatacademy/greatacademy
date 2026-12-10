import type { Appearance } from "@ga/design";
import { Image, type JSX, keymap, platform, safeAreaInsets, signal, Text, View } from "nsh";
import { NavPage, Popover } from "nsh/base";
import { TabBar } from "nsh/mobile";

import bookOpen from "../assets/icons/book-open.svg";
import bookOpenFill from "../assets/icons/book-open-fill.svg";
import caretUpDown from "../assets/icons/caret-up-down.svg";
import chartLineUp from "../assets/icons/chart-line-up.svg";
import chartLineUpFill from "../assets/icons/chart-line-up-fill.svg";
import heart from "../assets/icons/heart.svg";
import heartFill from "../assets/icons/heart-fill.svg";
import monitor from "../assets/icons/monitor.svg";
import moon from "../assets/icons/moon.svg";
import playCircle from "../assets/icons/play-circle.svg";
import playCircleFill from "../assets/icons/play-circle-fill.svg";
import sun from "../assets/icons/sun.svg";
import trophy from "../assets/icons/trophy.svg";
import trophyFill from "../assets/icons/trophy-fill.svg";
import userCircle from "../assets/icons/user-circle.svg";
import usersThree from "../assets/icons/users-three.svg";
import usersThreeFill from "../assets/icons/users-three-fill.svg";
import course from "../assets/tabs/courses.svg";
import learn from "../assets/tabs/learn.svg";
import me from "../assets/tabs/me.svg";
import progress from "../assets/tabs/progress.svg";
import gear from "../assets/tabs/settings.svg";
import { sessionUser } from "../lib/auth.ts";
import { HEADER_HEIGHT, sidebarShown, sidebarWidth } from "../lib/chrome.ts";
import { m } from "../lib/i18n.ts";
import { HOME, nav, openTab, type Route, TABS, type TabId, tab } from "../lib/nav.ts";
import { appearance, chooseAppearance, resizeSidebar, SIDEBAR_WIDTHS, sidebarSpan } from "../lib/prefs.ts";
import { p } from "../lib/privacy-text.ts";
import { query } from "../lib/query.ts";
import { account, timeZone } from "../lib/rpc.ts";
import { SubjectSwitcher, tint, usePlace } from "../lib/subject.tsx";
import { barStyle, colors, eased, glass, headerStyle, isDark, pressed, TopBar, tabSound } from "../lib/ui.tsx";
import { CourseTab } from "./CourseTab.tsx";
import { Header } from "./Header.tsx";
import { LearnTab } from "./LearnTab.tsx";
import { Progress } from "./Progress.tsx";
import { confirmSignOut, Me } from "./Settings.tsx";

/** tabTitle is a tab's name in the app's language; on a desktop the Me tab is the settings, opened from the sidebar's foot. */
export function tabTitle(id: TabId): string {
  const titles = {
    learn: m().tabLearn,
    progress: m().tabProgress,
    course: m().tabCourse,
    me: platform.desktop ? m().settingsTab : m().tabMe,
  };
  return titles[id];
}

const icons: Record<TabId, { ios: string; android: string }> = {
  learn: { ios: "graduationcap", android: "android:ic_menu_edit" },
  progress: { ios: "chart.bar", android: "android:ic_menu_sort_by_size" },
  course: { ios: "books.vertical", android: "android:ic_menu_agenda" },
  me: { ios: "person.crop.circle", android: "android:ic_menu_myplaces" },
};

/**
 * Home is the signed-in app's first page: the tab chosen in the tab bar or the sidebar. Learn, Progress and Course
 * are the pages of the subject shown, which a phone's top bar names and switches (docs/experience.md §4).
 */
export function Home() {
  const shown = (id: TabId) => () => tab() === id && nav.routes().at(-1)?.name === "home";
  const { place } = usePlace(() => !platform.desktop && nav.routes().at(-1)?.name === "home");
  return (
    <NavPage
      headerStyle={headerStyle()}
      title={tabTitle(tab())}
      // The phones draw their own head (`TopBar`); a desktop's header is the window's title bar, naming the tab.
      headerVisible={platform.desktop}
      header={<Header title={tabTitle(tab())} />}
      statusBar={{ foreground: isDark() ? "light" : "dark" }}
    >
      <View style={{ backgroundColor: colors().page, flex: 1 }}>
        <If when={tab() === "learn"}>
          <LearnTab visible={shown("learn")} />
        </If>
        <If when={tab() === "progress"}>
          <Progress visible={shown("progress")} />
        </If>
        <If when={tab() === "course"}>
          <CourseTab visible={shown("course")} />
        </If>
        <If when={tab() === "me"}>
          <Me />
        </If>
        {/* Beside the sidebar the title bar's row is the page's top, as on the web; it still drags the window. */}
        <If when={sidebarShown()}>
          <View desktop={{ windowDrag: true }} style={{ height: HEADER_HEIGHT, left: 0, position: "absolute", right: 0, top: 0 }} />
        </If>
        {/* The phones draw their own head, which the pages scroll under. */}
        <If when={!platform.desktop}>
          <TopBar title={tabTitle(tab())} lead={tab() === "me" ? undefined : <SubjectSwitcher place={place()} size={22} />} />
        </If>
      </View>
    </NavPage>
  );
}

/** drawn are the icons of the tab bar the app draws itself. */
const drawn: Record<TabId, typeof learn> = { learn, progress, course, me };

/**
 * PhoneTabs is the tab bar of a phone: on iOS the system's (Liquid Glass from iOS 26); on Android a pill of glass the
 * app draws, floating over the page, which Material's bar cannot be.
 */
export function PhoneTabs() {
  return (
    <View style={barStyle()}>
      {platform.os === "android" ? (
        <GlassTabs />
      ) : (
        <TabBar
          items={TABS.map((id) => ({ title: tabTitle(id), icon: platform.select(icons[id]) ?? null }))}
          selectedIndex={TABS.indexOf(tab())}
          onChange={({ index }) => {
            const id = TABS[index];
            if (id) openTab(id);
          }}
        />
      )}
    </View>
  );
}

/** GlassTabs is the tabs in a pill of glass over the bottom of the page, the chosen one on a lens of the accent. */
function GlassTabs() {
  const insets = safeAreaInsets();
  return (
    <View style={{ paddingBottom: insets().bottom + 8, paddingHorizontal: 16 }}>
      <View
        role="tablist"
        style={{
          ...glass(),
          borderColor: `${colors().line.slice(0, 7)}99`,
          borderRadius: 32,
          borderWidth: 1,
          // No shadow: Android draws it as an elevation's, which shows through the glass and hides the page under it.
          flexDirection: "row",
          height: 64,
          padding: 4,
        }}
      >
        <Each of={[...TABS]}>
          {(id) => {
            const chosen = () => tab() === id();
            return (
              <View
                role="tab"
                accessibilityLabel={tabTitle(id())}
                accessibilityState={{ selected: chosen() }}
                android={{ ripple: { borderless: false, color: `${colors().accent.slice(0, 7)}33` } }}
                onPress={() => {
                  if (!chosen()) tabSound();
                  openTab(id());
                }}
                style={{
                  alignItems: "center",
                  backgroundColor: chosen() ? `${colors()["accent-soft"].slice(0, 7)}cc` : "transparent",
                  borderRadius: 28,
                  flex: 1,
                  gap: 2,
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <Image src={drawn[id()]} style={{ height: 24, tintColor: chosen() ? colors().accent : colors().muted, width: 24 }} />
                <Text style={{ color: chosen() ? colors().accent : colors().muted, fontSize: 11, fontWeight: chosen() ? "600" : "500" }}>
                  {tabTitle(id())}
                </Text>
              </View>
            );
          }}
        </Each>
      </View>
    </View>
  );
}

/** SIDEBAR are the tabs in a desktop's sidebar; the settings (the Me tab) open from its foot instead. */
const SIDEBAR: readonly TabId[] = TABS.filter((id) => id !== "me");

/**
 * commandHeld tells whether the platform's command key (⌘ on macOS, Ctrl elsewhere) is held while the mouse is over
 * the window: the sidebar then shows every tab's key. The window hears it from the mouse's events, which carry the
 * modifiers and come when one changes, so it is false while the mouse is elsewhere.
 */
export const commandHeld = signal(false);

/** heldCommand reads whether the platform's command key is down from a mouse event's modifiers. */
export function heldCommand(modifiers: { platform: boolean; control: boolean }): boolean {
  return platform.os === "macos" ? modifiers.platform : modifiers.control;
}

/** Hint is a tab's key in the sidebar: in full (⌘1) while the mouse is over the tab, the key alone (1) while ⌘ is held. */
function Hint(props: { index: number; hovered: boolean }) {
  const key = String(props.index + 1);
  return (
    <If when={commandHeld() || props.hovered}>
      <Text style={{ color: colors().muted, fontSize: 12 }}>{commandHeld() ? key : keymap.label(`mod+${key}`)}</Text>
    </If>
  );
}

/**
 * SidebarResizer is the sidebar's edge, from the window's top to its foot, as on the web: dragging it
 * widens or narrows the sidebar within SIDEBAR_WIDTHS, a double click returns it to the narrowest, and the width is
 * kept on the device.
 */
export function SidebarResizer() {
  let from = 0;
  const hovered = signal(false);
  const dragging = signal(false);
  return (
    // biome-ignore lint/a11y/useValidAriaRole: nsh's role for a value moved up and down, as React Native's; it has no splitter
    <View
      role="adjustable"
      accessibilityLabel={m().resizeSidebar}
      accessibilityValue={{ min: SIDEBAR_WIDTHS.min, max: SIDEBAR_WIDTHS.max, now: sidebarSpan() }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={(e) => resizeSidebar(sidebarSpan() + (e.actionName === "increment" ? 10 : -10))}
      onStartShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => {
        from = e.nativeEvent.pageX - sidebarSpan();
      }}
      onPress={(e) => {
        if (e.clickCount === 2) resizeSidebar();
      }}
      onResponderStart={() => dragging.set(true)}
      onResponderMove={(e) => resizeSidebar(e.nativeEvent.pageX - from)}
      onResponderRelease={() => dragging.set(false)}
      onResponderTerminate={() => dragging.set(false)}
      onMouseEnter={() => hovered.set(true)}
      onMouseLeave={() => hovered.set(false)}
      style={{
        bottom: 0,
        cursor: "col-resize",
        left: sidebarWidth() - 4,
        position: "absolute",
        top: 0,
        width: 8,
      }}
    >
      {/* The line over the sidebar's edge, in the accent while the mouse is over it or it is dragged. */}
      <View
        style={{
          backgroundColor: hovered() || dragging() ? colors().accent : "transparent",
          bottom: 0,
          left: 3,
          position: "absolute",
          top: 0,
          width: 2,
        }}
      />
    </View>
  );
}

/** MenuItem is one line of the account menu; choosing it closes the menu first. */
function MenuItem(props: { label: string; onPress: () => void }) {
  return (
    <Text
      role="menuitem"
      onPress={props.onPress}
      {...pressed("plain")}
      hoverStyle={{ backgroundColor: colors().line }}
      style={{ ...eased, borderRadius: 8, color: colors().ink, fontSize: 14, paddingHorizontal: 12, paddingVertical: 8 }}
    >
      {props.label}
    </Text>
  );
}

/** Theme is a theme the account menu's switch chooses. */
type Theme = Appearance["theme"];

/** THEMES are the themes on the account menu's switch, in the web's order. */
const THEMES: readonly Theme[] = ["system", "light", "dark"];

/** THEME_ICONS are the icons of the themes on the account menu's switch, as on the web. */
const THEME_ICONS: Record<Theme, typeof sun> = { system: monitor, light: sun, dark: moon };

/** ThemeButtons switch the theme from the account menu's head, as on the web: the system's, light and dark. */
function ThemeButtons() {
  return (
    <View
      role="radiogroup"
      accessibilityLabel={m().theme}
      style={{
        backgroundColor: colors().page,
        borderColor: colors().line,
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: "row",
        flexShrink: 0,
        padding: 2,
      }}
    >
      <Each of={[...THEMES]}>
        {(theme) => {
          const chosen = () => appearance().theme === theme();
          return (
            <View
              role="radio"
              accessibilityLabel={m().themes[theme()]}
              accessibilityState={{ checked: chosen() }}
              tooltip={m().themes[theme()]}
              onPress={() => chooseAppearance({ ...appearance(), theme: theme() })}
              {...pressed("plain", { shrink: true })}
              style={{ ...eased, backgroundColor: chosen() ? colors().surface : "transparent", borderRadius: 6, padding: 6 }}
            >
              <Image src={THEME_ICONS[theme()]} style={{ height: 16, tintColor: chosen() ? colors().ink : colors().muted, width: 16 }} />
            </View>
          );
        }}
      </Each>
    </View>
  );
}

/**
 * AccountMenu is who is signed in at the sidebar's foot, a row across it as on the web, which opens the web's account
 * menu above it: the name and email beside the theme's switch, then the course catalog, the learners followed unless
 * the sidebar lists them, the settings and signing out.
 */
function AccountMenu(props: { name: string; guards: boolean }) {
  const shown = signal(false);
  const email = () => sessionUser()?.email ?? "";
  const go = (run: () => void) => () => {
    shown.set(false);
    run();
  };
  return (
    <Popover
      open={shown()}
      onOpenChange={({ open }) => shown.set(open)}
      placement="top"
      align="start"
      offset={4}
      margin={8}
      popupStyle={{
        backgroundColor: colors().surface,
        borderColor: colors().line,
        borderRadius: 12,
        borderWidth: 1,
        gap: 2,
        padding: 6,
        width: 288,
      }}
      trigger={
        <View
          role="button"
          accessibilityLabel={m().accountMenu(props.name)}
          hoverStyle={{ backgroundColor: colors().line }}
          style={{
            alignItems: "center",
            borderRadius: 8,
            flexDirection: "row",
            gap: 10,
            paddingHorizontal: 8,
            paddingVertical: 8,
            width: "100%",
          }}
        >
          <Image src={userCircle} style={{ height: 26, tintColor: colors().muted, width: 26 }} />
          <Text style={{ color: colors().ink, flex: 1, fontSize: 14, fontWeight: "500", minWidth: 0, numberOfLines: 1 }}>{props.name}</Text>
          <Image src={caretUpDown} style={{ height: 16, tintColor: colors().muted, width: 16 }} />
        </View>
      }
    >
      <View
        style={{
          alignItems: "center",
          borderBottomWidth: 1,
          borderColor: colors().line,
          flexDirection: "row",
          gap: 12,
          marginBottom: 4,
          paddingBottom: 10,
          paddingHorizontal: 12,
          paddingTop: 6,
        }}
      >
        <View style={{ flex: 1, gap: 2, minWidth: 0 }}>
          <Text style={{ color: colors().ink, fontSize: 14, fontWeight: "500", numberOfLines: 1 }}>{props.name}</Text>
          <If when={email() && !email().endsWith(".invalid")}>
            <Text style={{ color: colors().muted, fontSize: 12, numberOfLines: 1 }}>{email()}</Text>
          </If>
        </View>
        <ThemeButtons />
      </View>
      <MenuItem label={m().courses} onPress={go(() => openPage("courses"))} />
      {/* With learners to follow, the sidebar has a way to them of its own. */}
      <If when={!props.guards}>
        <MenuItem label={p().guardedTitle} onPress={go(() => openPage("learners"))} />
      </If>
      <MenuItem label={m().settingsTab} onPress={go(() => openTab("me"))} />
      <MenuItem label={m().signOut} onPress={go(() => void confirmSignOut())} />
    </Popover>
  );
}

/** openPage opens a page of the sidebar's More from wherever the window is, as the web's links do. */
function openPage(name: "standings" | "learners" | "courses"): void {
  nav.setRoutes([HOME, { name } as Route]);
}

/** SidebarItem is a line of the sidebar, as on the web: its icon, filled while it is the page shown, and its name. */
function SidebarItem(props: {
  label: string;
  icon: typeof sun;
  iconChosen: typeof sun;
  chosen: boolean;
  tone: { bg: string; fg: string };
  onPress: () => void;
  onHover?: (hovered: boolean) => void;
  role?: "tab" | "link";
  children?: JSX.Element;
}) {
  return (
    <View
      role={props.role ?? "link"}
      accessibilityLabel={props.label}
      accessibilityState={{ selected: props.chosen }}
      onPress={props.onPress}
      onMouseEnter={() => props.onHover?.(true)}
      onMouseLeave={() => props.onHover?.(false)}
      {...pressed("plain")}
      hoverStyle={{ backgroundColor: props.chosen ? props.tone.bg : colors().line }}
      style={{
        ...eased,
        alignItems: "center",
        backgroundColor: props.chosen ? props.tone.bg : "transparent",
        borderRadius: 8,
        flexDirection: "row",
        gap: 12,
        height: 36,
        paddingHorizontal: 12,
      }}
    >
      <Image
        src={props.chosen ? props.iconChosen : props.icon}
        style={{ height: 20, tintColor: props.chosen ? props.tone.fg : colors().muted, width: 20 }}
      />
      <Text style={{ color: props.chosen ? props.tone.fg : colors().muted, flex: 1, fontSize: 14, fontWeight: "500", numberOfLines: 1 }}>
        {props.label}
      </Text>
      {props.children}
    </View>
  );
}

/** SIDEBAR_ICONS are the subject's pages' icons in the sidebar, as on the web: regular, and filled while shown. */
const SIDEBAR_ICONS: Record<TabId, [typeof sun, typeof sun]> = {
  learn: [playCircle, playCircleFill],
  progress: [chartLineUp, chartLineUpFill],
  course: [bookOpen, bookOpenFill],
  me: [gear, gear],
};

/**
 * Sidebar is a desktop's navigation, laid out as the web's (docs/experience.md §4) without its logo, whose place the
 * title bar's row takes, with the window controls in it: the subject chip, which opens the switch to another, then the subject's three
 * pages and By Heart where the subject has items kept by heart, ⌘1 to ⌘4 (Ctrl on Windows and Linux) switching them, a page showing its key while the mouse is over it or ⌘
 * is held; then More: the league and the learners followed when there are any; at its foot who is
 * signed in, which opens the account menu, ⌘, opening the settings. It always shows in full, as wide as the learner
 * dragged its edge.
 */
export function Sidebar() {
  SIDEBAR.forEach((id, index) => {
    keymap.bind(`mod+${index + 1}`, () => openTab(id));
  });
  keymap.bind("mod+,", () => openTab("me"));
  // By Heart is the subject's fourth page where it has items (docs/by-heart.md §7), ⌘4 as the web's fourth link.
  keymap.bind(`mod+${SIDEBAR.length + 1}`, () => {
    const course = byHeartCourse();
    if (course) nav.setRoutes([HOME, { name: "by-heart", courseId: course }]);
  });
  const routes = () => nav.routes();
  const home = () => routes().length === 1;
  const top = () => routes().at(-1)?.name;
  const name = () => sessionUser()?.name ?? "";
  const hovered = signal<TabId | "by-heart" | null>(null);
  const { place } = usePlace(() => true);
  const followed = query(["learners"], ({ signal: abort }) => account.listGuardedLearners({ timeZone: timeZone() }, { signal: abort }));
  const guards = () => (followed()?.learners.length ?? 0) > 0;
  const subjectTone = () => {
    const c = tint(place()?.subject);
    return { bg: c.soft, fg: c.onSoft };
  };
  const otherTone = () => ({ bg: colors()["accent-soft"], fg: colors().accent });
  /** byHeartCourse is the course whose By Heart the sidebar opens: the current one, in a subject with items kept by heart. */
  const byHeartCourse = () => ((place()?.subject?.itemCount ?? 0) > 0 ? place()?.enrollment?.courseId : undefined) || undefined;
  return (
    <View
      role="navigation"
      style={{
        backgroundColor: colors().surface,
        gap: 24,
        overflow: "hidden",
        paddingBottom: 16,
        paddingHorizontal: 12,
        width: sidebarWidth(),
      }}
    >
      {/* The edge beside the pages, from the window's top to its foot, as on the web. */}
      <View style={{ backgroundColor: colors().line, bottom: 0, position: "absolute", right: 0, top: 0, width: 1 }} />
      {/* The title bar's row, which the traffic lights take in place of the web's logo: it drags the window. */}
      <View desktop={{ windowDrag: true }} style={{ height: HEADER_HEIGHT, marginBottom: -24, marginHorizontal: -12 }} />
      <View style={{ gap: 16 }}>
        <SubjectSwitcher place={place()} size={16} wide />
        <View role="tablist" style={{ gap: 2 }}>
          <Each of={[...SIDEBAR]}>
            {(id, index) => (
              <SidebarItem
                role="tab"
                label={tabTitle(id())}
                icon={SIDEBAR_ICONS[id()][0]}
                iconChosen={SIDEBAR_ICONS[id()][1]}
                chosen={tab() === id() && home()}
                tone={subjectTone()}
                onPress={() => openTab(id())}
                onHover={(on) => hovered.set(on ? id() : null)}
              >
                <Hint index={index()} hovered={hovered() === id()} />
              </SidebarItem>
            )}
          </Each>
          <If when={byHeartCourse()}>
            {(course) => (
              <SidebarItem
                label={m().byHeart}
                icon={heart}
                iconChosen={heartFill}
                chosen={top() === "by-heart"}
                tone={subjectTone()}
                onPress={() => nav.setRoutes([HOME, { name: "by-heart", courseId: course() }])}
                onHover={(on) => hovered.set(on ? "by-heart" : null)}
              >
                <Hint index={SIDEBAR.length} hovered={hovered() === "by-heart"} />
              </SidebarItem>
            )}
          </If>
        </View>
      </View>
      <View style={{ gap: 2 }}>
        <Text style={{ color: colors().muted, fontSize: 12, fontWeight: "500", paddingBottom: 4, paddingHorizontal: 12 }}>
          {m().navMore}
        </Text>
        <SidebarItem
          label={m().league}
          icon={trophy}
          iconChosen={trophyFill}
          chosen={top() === "standings" || top() === "league"}
          tone={otherTone()}
          onPress={() => openPage("standings")}
        />
        <If when={guards()}>
          <SidebarItem
            label={m().navLearners}
            icon={usersThree}
            iconChosen={usersThreeFill}
            chosen={top() === "learners" || top() === "learner"}
            tone={otherTone()}
            onPress={() => openPage("learners")}
          />
        </If>
      </View>
      <View style={{ flex: 1, marginTop: -24 }} />
      <View style={{ borderColor: colors().line, borderTopWidth: 1, paddingTop: 12 }}>
        <AccountMenu name={name()} guards={guards()} />
      </View>
    </View>
  );
}

import { AccessStatus } from "@ga/proto/privacy/v1/privacy_pb";
import { computed, effect, mount, platform, untracked, View } from "nsh";
import { NavPage, NavStack } from "nsh/base";

import { access } from "./lib/auth.ts";
import { bareHome, HEADER_HEIGHT, sidebarShown, sidebarWidth, windowControlsRight } from "./lib/chrome.ts";
import { ACCESS, AGE, afterSignUp, ENTRY, HOME, nav, OPEN, tab, WELCOME } from "./lib/nav.ts";
import { comeBack, watchForeground } from "./lib/net.ts";
import { restorePrefs } from "./lib/prefs.ts";
import { watchQueries } from "./lib/query.ts";
import { restoreToken, token } from "./lib/session.ts";
import { settleUnfinished } from "./lib/store.ts";
import { showTray } from "./lib/tray.ts";
import { barSpace, barsAway, colors, followPalette, OfflineNote, tabsShown } from "./lib/ui.tsx";
import { Access } from "./screens/Access.tsx";
import { Goals, League, Password, Profile } from "./screens/Account.tsx";
import { Age } from "./screens/Age.tsx";
import { ByHeart } from "./screens/ByHeart.tsx";
import { ChooseCourse } from "./screens/ChooseCourse.tsx";
import { CourseMap } from "./screens/CourseMap.tsx";
import { CourseOutline } from "./screens/CourseOutline.tsx";
import { Courses } from "./screens/Courses.tsx";
import { DeleteAccount } from "./screens/DeleteAccount.tsx";
import { ForgotPassword } from "./screens/ForgotPassword.tsx";
import { LanguageMenu } from "./screens/Header.tsx";
import { History } from "./screens/History.tsx";
import { commandHeld, Home, heldCommand, PhoneTabs, Sidebar, SidebarResizer } from "./screens/Home.tsx";
import { Launch, launchLeaving } from "./screens/Launch.tsx";
import { Learner } from "./screens/Learner.tsx";
import { Learners } from "./screens/Learners.tsx";
import { Plans } from "./screens/Plans.tsx";
import { Player } from "./screens/Player.tsx";
import { Privacy } from "./screens/Privacy.tsx";
import { SignIn } from "./screens/SignIn.tsx";
import { SignUp } from "./screens/SignUp.tsx";
import { Standings } from "./screens/Standings.tsx";
import { Talk } from "./screens/Talk.tsx";
import { TopicGraph } from "./screens/TopicGraph.tsx";
import { Welcome } from "./screens/Welcome.tsx";

void restorePrefs();
void restoreToken();
watchForeground();
watchQueries();
followPalette();

// What the account may do can change while the app is away, as when a guardian agrees.
effect(() => {
  if (comeBack() > 0) access.refetch();
});

// Keeps the stack on what the account may see: someone signed out starts at the welcome page, someone signed in at
// their learning, and the age question and the access page have no way past them.
effect(() => {
  const top = nav.routes().at(-1)?.name ?? "launch";
  const signedIn = token();
  if (signedIn === undefined) return;
  if (signedIn === null) {
    if (top === "launch" || !OPEN.has(top)) nav.setRoutes([WELCOME]);
    return;
  }
  if (access.loading() && !access()) return;
  const status = access()?.status;
  if (status === AccessStatus.NEEDS_AGE) {
    if (top !== "age") nav.setRoutes([AGE]);
  } else if (status === AccessStatus.MARKET_CLOSED || status === AccessStatus.NEEDS_GUARDIAN) {
    if (top !== "access") nav.setRoutes([ACCESS]);
  } else if (status === AccessStatus.OK && ENTRY.has(top)) {
    const then = untracked(afterSignUp);
    afterSignUp.set(null);
    nav.setRoutes(then ? [HOME, then] : [HOME]);
  }
});

// App Store purchases StoreKit still holds, as renewals, go to the server once someone is signed in and when the app
// comes back.
effect(() => {
  comeBack();
  if (token()) void settleUnfinished();
});

// The tabs show for an account that may study, everywhere but the pages that lead to an account.
const inTabs = computed(() => {
  const top = nav.routes().at(-1)?.name ?? "launch";
  return !!token() && access()?.status === AccessStatus.OK && !ENTRY.has(top);
});
/** FOCUSED are the pages that take the whole window, with no tab bar or sidebar: a task and a spoken conversation. */
const FOCUSED: ReadonlySet<string> = new Set(["session", "talk"]);
const focused = () => FOCUSED.has(nav.routes().at(-1)?.name ?? "");
/** BARLESS are the pages a phone shows with no tab bar: By Heart, a practice of its own that starts a task. */
const BARLESS: ReadonlySet<string> = new Set(["by-heart"]);
const barless = () => BARLESS.has(nav.routes().at(-1)?.name ?? "");
// The system tab bar would sit over the mark of the launch, so it comes as the mark leaves.
effect(() => tabsShown.set(!platform.desktop && launchLeaving() && inTabs() && !focused() && !barless()));
effect(() => showTray(inTabs()));
// A page or tab the learner opens starts with the tab bar in sight.
effect(() => {
  nav.routes();
  tab();
  barsAway.set(false);
});

function App() {
  const sidebar = () => platform.desktop && inTabs() && !focused();
  effect(() => sidebarShown.set(sidebar()));
  effect(() => bareHome.set(sidebar() && nav.routes().length === 1));
  return (
    <View
      style={{ backgroundColor: colors().page, flex: 1, flexDirection: "row" }}
      onMouseMove={(e) => commandHeld.set(heldCommand(e.modifiers))}
      onMouseLeave={() => commandHeld.set(false)}
    >
      <If when={sidebar()}>
        <Sidebar />
      </If>
      <NavStack state={nav} style={{ flex: 1 }}>
        {(route) => {
          switch (route.name) {
            case "launch":
              return (
                <NavPage headerVisible={false}>
                  <View style={{ backgroundColor: colors().page, flex: 1 }} />
                </NavPage>
              );
            case "welcome":
              return <Welcome />;
            case "home":
              return <Home />;
            case "courses":
              return <Courses />;
            case "course":
              return <CourseOutline courseId={route.courseId} />;
            case "choose":
              return (
                <ChooseCourse
                  subjectId={route.subjectId}
                  learnerId={route.learnerId}
                  learnerName={route.learnerName}
                  current={route.current}
                />
              );
            case "map":
              return <CourseMap courseId={route.courseId} learnerId={route.learnerId} />;
            case "graph":
              return <TopicGraph courseId={route.courseId} learnerId={route.learnerId} />;
            case "history":
              return <History courseId={route.courseId} learnerId={route.learnerId} />;
            case "by-heart":
              return <ByHeart courseId={route.courseId} />;
            case "session":
              return <Player sessionId={route.sessionId} learnerId={route.learnerId} />;
            case "talk":
              return <Talk courseId={route.courseId} conversationId={route.conversationId} sessionId={route.sessionId} />;
            case "sign-in":
              return <SignIn />;
            case "sign-up":
              return <SignUp />;
            case "forgot-password":
              return <ForgotPassword />;
            case "delete-account":
              return <DeleteAccount />;
            case "goals":
              return <Goals subjectId={route.subjectId} learnerId={route.learnerId} />;
            case "profile":
              return <Profile />;
            case "league":
              return <League />;
            case "standings":
              return <Standings />;
            case "password":
              return <Password />;
            case "privacy":
              return <Privacy />;
            case "learners":
              return <Learners />;
            case "plans":
              return <Plans />;
            case "learner":
              return <Learner learnerId={route.learnerId} />;
            case "age":
              return <Age />;
            case "access":
              return <Access />;
          }
        }}
      </NavStack>
      <If when={sidebar()}>
        <SidebarResizer />
      </If>
      <If when={sidebar()}>
        <View style={{ position: "absolute", right: 16 + windowControlsRight(), top: (HEADER_HEIGHT - 32) / 2 }}>
          <LanguageMenu />
        </View>
      </If>
      {/* Android's tab bar stays on screen while hidden, so it is only there while the tabs show. */}
      <If when={tabsShown()}>
        <PhoneTabs />
      </If>
      <OfflineNote bottom={24 + barSpace()} left={sidebar() ? sidebarWidth() : 0} />
      <Launch />
    </View>
  );
}

mount(App);

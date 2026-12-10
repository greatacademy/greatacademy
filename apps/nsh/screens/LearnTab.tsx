import type { ByHeart, Essay, FinishedSession, GetDashboardResponse, Task } from "@ga/proto/learning/v1/learning_pb";
import { computed, effect, Image, type JSX, platform, type Resource, signal, Text, View, windowSize } from "nsh";
import checkCircle from "../assets/icons/check-circle.svg";
import heartFill from "../assets/icons/heart-fill.svg";
import lightning from "../assets/icons/lightning.svg";
import play from "../assets/icons/play.svg";
import xCircle from "../assets/icons/x-circle.svg";
import { b } from "../lib/billing-text.ts";
import { dueText } from "../lib/dates.ts";
import { errorText, language, m, tx } from "../lib/i18n.ts";
import { nav, openTab } from "../lib/nav.ts";
import { markChanged, query } from "../lib/query.ts";
import { learning, timeZone } from "../lib/rpc.ts";
import { canBuy } from "../lib/store.ts";
import { courseTitle, type Place, type PlaceSource, usePlace } from "../lib/subject.tsx";
import { Action, colors, ErrorNote, eased, Icon, Loaded, Muted, PullScroll, pressed, Quiet, Ring, Skeleton } from "../lib/ui.tsx";
import { CourseBar } from "./CourseMap.tsx";
import { SubjectStart } from "./CourseTab.tsx";
import { openFinished, sessionKey } from "./History.tsx";
import { firstPageReady } from "./Launch.tsx";
import { AwaitingGuardian, CourseDone, PlacementReport, Promoted, StartEarlier } from "./PlacementReport.tsx";
import { FixedReports } from "./ReportProblem.tsx";
import { EarnedCard, ForecastCard, LeagueCard, useDashboard, WeeklyGoals } from "./SubjectCards.tsx";
import { describeTask, sameTask, TaskCard } from "./TaskCard.tsx";

/** ASIDE_FROM is the window width, in points, from which the cards sit in a column of ASIDE_WIDTH beside the tasks. */
const ASIDE_FROM = 1024;
const ASIDE_WIDTH = 320;

/** RING_COLUMN is the width of the column of today's ring and its caption beside the course, in points. */
const RING_COLUMN = 76;

/**
 * CourseHead heads the Learn tab, as on the web: the course, which opens the Progress tab (a followed learner's shows it
 * beside), how far it is and what is due.
 */
function CourseHead(props: { place: Place; dash: GetDashboardResponse; ring: boolean }) {
  const stats = () => props.dash.stats;
  const today = () => props.dash.xp?.today ?? 0;
  const goal = () => props.dash.xp?.goalToday ?? 0;
  // Two rows, as on the web: the title beside the ring, the bar beside the ring's caption, so the caption sits on the
  // bar's line. The ring's column is as wide in both rows, so the ring stays over its caption.
  const side = (child: JSX.Element) => (
    <If when={props.ring}>
      <View style={{ alignItems: "center", width: RING_COLUMN }}>{child}</View>
    </If>
  );
  return (
    <View style={{ gap: 6 }}>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 12, justifyContent: "space-between" }}>
        <Text
          role={props.place.learnerId ? undefined : "button"}
          onPress={props.place.learnerId ? undefined : () => openTab("progress")}
          {...(props.place.learnerId ? {} : pressed("link"))}
          style={{
            ...eased,
            color: colors().ink,
            flexShrink: 1,
            fontSize: platform.desktop ? 30 : 24,
            fontWeight: platform.desktop ? "600" : "700",
            maxWidth: 576,
          }}
        >
          {courseTitle(props.place.data.list, props.dash.courseId)}
        </Text>
        {/* Where the XP card is far below, today's XP against the day's goal stays in sight beside the course, as on the web. */}
        {side(
          <Ring
            share={goal() > 0 ? today() / goal() : today() > 0 ? 1 : 0}
            size={44}
            color={goal() > 0 && today() >= goal() ? colors().good : colors().accent}
          >
            <Icon src={lightning} size={18} color={colors().accent} />
          </Ring>,
        )}
      </View>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 12, justifyContent: "space-between" }}>
        <View style={{ flex: 1, maxWidth: 576 }}>
          <CourseBar stats={stats()} courseId={props.dash.courseId} learnerId={props.place.learnerId} />
        </View>
        {side(<Text style={{ color: colors().muted, fontSize: 12, numberOfLines: 1 }}>{m().xpToday(today())}</Text>)}
      </View>
    </View>
  );
}

/** NODE is the size of a place on the path, in points; the path's line runs through their middles. */
const NODE = 36;

/**
 * PathNode is a task's place on the Learn page's path, as on the web: it tells where the task stands and leaves its kind
 * to the card's chip, with a check or a cross once done, a lit play mark on the task to do now, and the place in line of
 * one to come.
 */
function PathNode(props: { state: "now" } | { state: "later"; step: number } | { state: "done"; passed: boolean }) {
  const look = () => {
    const c = colors();
    if (props.state === "done")
      return { bg: props.passed ? c["good-soft"] : c["bad-soft"], fg: props.passed ? c.good : c.bad, ring: c.page };
    if (props.state === "now") return { bg: c.accent, fg: c["on-accent"], ring: c.page };
    return { bg: c.surface, fg: c.muted, ring: c.line };
  };
  const mark = () => (props.state === "done" ? (props.passed ? "✓" : "✕") : props.state === "later" ? String(props.step) : "");
  return (
    <View
      accessibilityElementsHidden
      style={{
        alignItems: "center",
        backgroundColor: look().bg,
        borderColor: look().ring,
        borderRadius: NODE / 2,
        borderWidth: props.state === "later" ? 1 : 3,
        height: NODE,
        justifyContent: "center",
        width: NODE,
      }}
    >
      <If when={props.state !== "now"} else={<Icon src={play} size={16} color={look().fg} />}>
        <Text style={{ color: look().fg, fontSize: props.state === "later" ? 14 : 15, fontWeight: "700" }}>{mark()}</Text>
      </If>
    </View>
  );
}

/** PathLabel names a stretch of the path, beside it rather than on it. */
function PathLabel(props: { children: JSX.Element; action?: JSX.Element }) {
  return (
    <View style={{ alignItems: "baseline", flexDirection: "row", gap: 8, paddingLeft: NODE + 12 }}>
      <Text style={{ color: colors().muted, flex: 1, fontSize: 13, fontWeight: "500" }}>{props.children}</Text>
      {props.action}
    </View>
  );
}

/** PathRow is one place on the path: its node, and what it holds beside it. */
function PathRow(props: { node: JSX.Element; children: JSX.Element }) {
  return (
    <View style={{ alignItems: "center", flexDirection: "row", gap: 12 }}>
      {props.node}
      <View style={{ flex: 1, minWidth: 0 }}>{props.children}</View>
    </View>
  );
}

/**
 * Path is a stretch of the path: its label, then its places on one line through the middles of their nodes. The line runs
 * on by the same length past the first row and the last, as on the web, since the page shows a stretch of a much longer path.
 */
function Path(props: { label: JSX.Element; children: JSX.Element }) {
  return (
    // The label stands clear of the line, which reaches 20 points beyond the first row and the last.
    <View style={{ gap: 28 }}>
      {props.label}
      <View style={{ gap: 12 }}>
        <View
          style={{
            backgroundColor: colors().line,
            borderRadius: 1,
            bottom: -20,
            left: NODE / 2 - 1,
            position: "absolute",
            top: -20,
            width: 2,
          }}
        />
        {props.children}
      </View>
    </View>
  );
}

/**
 * RecentSteps ends the path with the learner's last three tasks in the course, the latest first, and opens the whole
 * history. A followed learner's, with learnerId, open read-only for their guardian.
 */
function RecentSteps(props: { courseId: string; learnerId: string; visible: () => boolean }) {
  const shown = computed(() => (props.visible() && props.courseId) || undefined);
  const rpc = query(
    shown,
    (courseId) => (props.learnerId ? ["sessions", courseId, props.learnerId] : ["sessions", courseId]),
    (courseId, { signal: abort }) => learning.listSessions({ courseId, learnerId: props.learnerId }, { signal: abort }),
  );
  const recent = () => rpc()?.sessions.slice(0, 3) ?? [];
  const open = (s: FinishedSession) => openFinished(props.courseId, s, props.learnerId);
  // A path of its own, apart from what comes next: the order runs back in time here.
  return (
    <If when={recent().length > 0}>
      {/* Set apart from the path above; with no recent tasks nothing holds the space. */}
      <View style={{ marginTop: 44 }}>
        <Path
          label={
            <PathLabel
              action={
                <Text
                  role="button"
                  onPress={() =>
                    nav.push({ name: "history", courseId: props.courseId, ...(props.learnerId && { learnerId: props.learnerId }) })
                  }
                  {...pressed("link")}
                  style={{ ...eased, color: colors().accent, fontSize: 13 }}
                >
                  {m().seeAll}
                </Text>
              }
            >
              {m().recentTasks}
            </PathLabel>
          }
        >
          <Each of={recent()} key={sessionKey}>
            {(session) => {
              const about = () => (session().task ? describeTask(session().task as Task) : undefined);
              return (
                <View
                  role={open(session()) ? "button" : undefined}
                  onPress={open(session())}
                  {...(open(session()) ? pressed("plain") : {})}
                  style={eased}
                >
                  <PathRow node={<PathNode state="done" passed={session().passed} />}>
                    <View style={{ alignItems: "center", flexDirection: "row", gap: 8, paddingHorizontal: 4 }}>
                      <Text style={{ color: colors().ink, flex: 1, fontSize: 14, numberOfLines: 1 }}>{about()?.title ?? ""}</Text>
                      <If when={session().byHeart}>
                        <FromByHeart />
                      </If>
                      <If when={session().task?.kind.case !== "diagnostic"}>
                        <Text style={{ color: session().xp < 0 ? colors().bad : colors().muted, fontSize: 13 }}>
                          {session().fullXp > 0 ? m().earnedOf(session().xp, session().fullXp) : `${session().xp} XP`}
                        </Text>
                      </If>
                    </View>
                  </PathRow>
                </View>
              );
            }}
          </Each>
        </Path>
      </View>
    </If>
  );
}

/** FromByHeart marks a review that By Heart made, in a list of finished tasks. */
function FromByHeart() {
  return (
    <View style={{ backgroundColor: colors().page, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 }}>
      <Text style={{ color: colors().muted, fontSize: 11, fontWeight: "600" }}>{m().fromByHeart}</Text>
    </View>
  );
}

/**
 * ByHeartSection is By Heart on the Learn tab, as on the web: going on with a session under way, beginning one, or when
 * the next item falls due once everything is kept, with the page to open beside.
 */
function ByHeartSection(props: { courseId: string; kept: ByHeart }) {
  const busy = signal(false);
  const error = signal("");
  const now = Date.now();
  const k = () => props.kept;
  const start = async () => {
    if (busy()) return;
    busy.set(true);
    error.set("");
    try {
      const res = await learning.startByHeart({ courseId: props.courseId, timeZone: timeZone() });
      if (res.session) nav.push({ name: "session", sessionId: res.session.id });
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const line = () => {
    if (k().activeSessionId) return m().byHeartInProgress;
    if (k().session > 0) return m().byHeartCard(k().due, Math.max(0, k().session - k().due));
    const next = Number(k().nextDueAt);
    return next > 0
      ? `${m().byHeartAllKept}. ${m().byHeartAllKeptBody(dueText(new Date(now), new Date(next), language()))}`
      : m().byHeartNothingBody;
  };
  return (
    <View style={{ gap: 12, marginTop: 48 }}>
      <View style={{ alignItems: "baseline", flexDirection: "row", gap: 8 }}>
        <Text style={{ color: colors().ink, fontSize: 18, fontWeight: "600" }}>{m().byHeart}</Text>
        <Muted>{m().byHeartOptional}</Muted>
      </View>
      <View
        style={{
          backgroundColor: colors().surface,
          borderColor: colors().line,
          borderRadius: 14,
          borderWidth: 1,
          gap: 12,
          padding: 14,
        }}
      >
        {/* The heart is By Heart's mark, as on the web's card and in the sidebar. */}
        <View style={{ alignItems: "center", flexDirection: "row", gap: 12 }}>
          <Image src={heartFill} style={{ flexShrink: 0, height: 24, tintColor: colors().accent, width: 24 }} />
          <Text style={{ color: colors().ink, flex: 1, fontSize: 15 }}>{line()}</Text>
        </View>
        <If when={error()}>
          <Text style={{ color: colors().bad, fontSize: 14 }}>{error()}</Text>
        </If>
        <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
          <If when={k().activeSessionId}>
            {(id) => <Action label={m().byHeartContinue} onPress={() => nav.push({ name: "session", sessionId: id() })} />}
          </If>
          <If when={!k().activeSessionId && k().session > 0}>
            <Action label={m().byHeartStart} disabled={busy()} onPress={() => void start()} />
          </If>
          <Quiet label={m().byHeartOpen} onPress={() => nav.push({ name: "by-heart", courseId: props.courseId })} />
        </View>
      </View>
    </View>
  );
}

/** upcoming is what comes next on the path, in order: after a task in progress, the tasks offered besides it. */
const upcoming = (d: GetDashboardResponse): readonly Task[] => {
  const active = d.active?.task;
  return active ? d.tasks.filter((t) => !sameTask(t, active)) : d.tasks;
};

/** EssayLine is one essay as on the web: being judged, passed or not; it opens the essay's page. */
function EssayLine(props: { essay: Essay; first: boolean }) {
  const e = () => props.essay;
  return (
    <View
      role="button"
      onPress={() => nav.push({ name: "session", sessionId: e().sessionId })}
      {...pressed("plain")}
      hoverStyle={{ backgroundColor: colors().page }}
      style={{
        ...eased,
        alignItems: "center",
        borderColor: colors().line,
        borderTopWidth: props.first ? 0 : 1,
        flexDirection: "row",
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}
    >
      <If when={e().judged} else={<Text style={{ color: colors().muted, fontSize: 16 }}>…</Text>}>
        <Icon src={e().passed ? checkCircle : xCircle} size={20} color={e().passed ? colors().good : colors().bad} />
      </If>
      <Text style={{ color: colors().ink, flex: 1, fontSize: 14, numberOfLines: 1 }}>{tx(e().title)}</Text>
      <Text style={{ color: colors().muted, fontSize: 14 }}>
        {!e().judged ? m().essayJudging : e().passed ? m().essayPassed : m().essayNotPassed}
      </Text>
    </View>
  );
}

/** Essays lists the learner's essays still being judged and those judged in the last days, as on the web. */
function Essays(props: { essays: readonly Essay[] }) {
  return (
    <If when={props.essays.length > 0}>
      <View style={{ gap: 8 }}>
        <Text style={{ color: colors().muted, fontSize: 14, fontWeight: "500" }}>{m().essays}</Text>
        <View style={{ backgroundColor: colors().surface, borderColor: colors().line, borderRadius: 12, borderWidth: 1 }}>
          <Each of={props.essays} key={(e) => e.sessionId}>
            {(e, index) => <EssayLine essay={e()} first={index() === 0} />}
          </Each>
        </View>
      </View>
    </If>
  );
}

/** Aside is the column of cards beside the tasks, as on the web: the subject's XP, its goals, the forecast and the league. */
function Aside(props: { place: Place; dash: GetDashboardResponse; visible: () => boolean; onChanged: () => void }) {
  return (
    <>
      <EarnedCard xp={props.dash.xp} />
      <WeeklyGoals dash={props.dash} place={props.place} />
      <ForecastCard place={props.place} dash={props.dash} onChanged={props.onChanged} />
      {/* The league is the learner's own, apart from what a guardian follows. */}
      <If when={!props.place.learnerId}>
        <LeagueCard visible={props.visible} />
      </If>
    </>
  );
}

/**
 * FreePart tells a learner without a plan for the subject how much of its free part is left (docs/billing.md §8): on
 * iOS it opens the plans page; on Android, which sells nothing, it shows no prices and no way to pay.
 */
function FreePart(props: { dash: GetDashboardResponse }) {
  return (
    <If when={props.dash.free}>
      {(free) => (
        <View style={{ gap: 8 }}>
          <Muted>{free().lessonsLeft > 0 ? m().freeLeft(free().lessonsLeft, free().lessons) : m().freeDone}</Muted>
          <If when={canBuy()}>
            <Quiet label={b().seePlans} onPress={() => nav.push({ name: "plans" })} />
          </If>
        </View>
      )}
    </If>
  );
}

/**
 * Today is the Learn tab of a subject with a course, laid out as the web's: the course, the diagnostic's report, the
 * task in progress or what is next, the recent tasks, and beside them the XP, goals and forecast.
 */
function Today(props: {
  place: Place;
  dash: Resource<GetDashboardResponse>;
  visible: () => boolean;
  onAnswered: () => void;
  onChanged: () => void;
}) {
  const busy = signal(false);
  const error = signal("");
  const act = async (run: () => Promise<void>) => {
    busy.set(true);
    error.set("");
    try {
      await run();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const start = (courseId: string, task: Task) =>
    act(async () => {
      const { session } = await learning.startTask({ courseId, task, timeZone: timeZone() });
      if (session) nav.push({ name: "session", sessionId: session.id });
    });
  const skip = (courseId: string) =>
    act(async () => {
      await learning.skipDiagnostic({ courseId });
      props.dash.refetch();
    });
  // A conversation is had on its own page, and may be skipped for good: it is optional.
  const skipTalk = (courseId: string, conversationId: string) =>
    act(async () => {
      await learning.skipConversation({ courseId, conversationId });
      props.dash.refetch();
    });
  const extra = (courseId: string, task: Task) => {
    const k = task.kind;
    if (k.case === "diagnostic") return () => void skip(courseId);
    if (k.case === "conversation") return () => void skipTalk(courseId, k.value.conversationId);
    return undefined;
  };
  const begin = (courseId: string, task: Task) => {
    const k = task.kind;
    if (k.case === "conversation") nav.push({ name: "talk", courseId, conversationId: k.value.conversationId });
    else void start(courseId, task);
  };
  // A wide window keeps the goals in a column beside the tasks, as the web's learn page does.
  const wide = () => windowSize().width >= ASIDE_FROM;
  // A followed learner's page shows their tasks without starting any: only the learner studies.
  const guarded = () => !!props.place.learnerId;
  return (
    <Loaded rpc={props.dash} skeleton={<Skeleton rows={3} />}>
      {(d) => (
        <PullScroll onRefresh={props.dash.refetch} refreshing={props.dash.state() === "refreshing"} underBar={!props.place.learnerId}>
          {/* The course heads the page across it, as on the web; the column of cards starts beside the path below it. */}
          <CourseHead place={props.place} dash={d()} ring={!wide()} />
          <View
            style={{
              alignItems: wide() ? "flex-start" : "stretch",
              flexDirection: wide() ? "row" : "column",
              gap: wide() ? 24 : 12,
              marginTop: wide() ? 12 : 0,
            }}
          >
            <View style={{ flexBasis: wide() ? 0 : "auto", flexGrow: 1, flexShrink: 1, gap: 12, minWidth: 0 }}>
              <Promoted dash={d()} />
              {/* The learner's own reports that were fixed; a guardian is not shown them. */}
              <If when={!guarded()}>
                <FixedReports visible={props.visible} />
              </If>
              <PlacementReport dash={d()} learnerId={props.place.learnerId} onAnswered={props.onAnswered} />
              <AwaitingGuardian dash={d()} learnerId={props.place.learnerId} />
              <StartEarlier dash={d()} learnerId={props.place.learnerId} onChosen={props.onAnswered} />
              <CourseDone dash={d()} />
              <FreePart dash={d()} />
              <View style={{ alignItems: "baseline", flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                <Text style={{ color: colors().ink, flex: 1, fontSize: 18, fontWeight: "600" }}>{m().learningPath}</Text>
                <If when={(d().xp?.goalToday ?? 0) > 0}>
                  <Muted>
                    {(d().xp?.today ?? 0) >= (d().xp?.goalToday ?? 0)
                      ? m().goalMetToday
                      : m().goalLeftToday((d().xp?.goalToday ?? 0) - (d().xp?.today ?? 0))}
                  </Muted>
                </If>
              </View>
              <If when={error()}>
                <ErrorNote message={error()} />
              </If>
              {/* The path, as on the web: the task to do now, lit, and those after it in order, then the last tasks done,
                  the latest first, on one line. */}
              <Path
                label={
                  <If when={d().active || d().tasks.length > 0 || !d().report}>
                    <PathLabel>{m().nextUp}</PathLabel>
                  </If>
                }
              >
                <If when={d().active?.task}>
                  {(task) => (
                    <PathRow node={<PathNode state="now" />}>
                      <TaskCard
                        task={task()}
                        action={m().resume}
                        primary
                        onStart={guarded() ? undefined : () => nav.push({ name: "session", sessionId: d().active?.id ?? "" })}
                      />
                    </PathRow>
                  )}
                </If>
                <Each of={upcoming(d())}>
                  {(task, index) => {
                    // After a task in progress, the next ones wait for it: starting one would resume it.
                    const first = () => !d().active && index() === 0;
                    return (
                      <PathRow
                        node={first() ? <PathNode state="now" /> : <PathNode state="later" step={(d().active ? 1 : 0) + index() + 1} />}
                      >
                        <TaskCard
                          task={task()}
                          action={task().kind.case === "conversation" ? m().talk : m().start}
                          busy={busy()}
                          primary={first()}
                          onStart={d().active || guarded() ? undefined : () => begin(d().courseId, task())}
                          extra={d().active || guarded() ? undefined : extra(d().courseId, task())}
                        />
                      </PathRow>
                    );
                  }}
                </Each>
                <If when={!d().active && d().tasks.length === 0 && !d().report}>
                  <View style={{ paddingLeft: NODE + 12 }}>
                    <Muted>{m().nothingToDo}</Muted>
                  </View>
                </If>
              </Path>
              <RecentSteps courseId={d().courseId} learnerId={props.place.learnerId} visible={props.visible} />
              {/* On a phone By Heart is a section of its own, the learner's choice beside the path, set well apart from
                  it under a heading of the path's size: a session under way, one to begin, or when the next item falls
                  due. A desktop opens it from the sidebar instead, as the web does from its menu. */}
              <If when={!platform.desktop && !guarded() && (d().byHeart?.open ?? 0) > 0 ? d().byHeart : undefined}>
                {(kept) => <ByHeartSection courseId={d().courseId} kept={kept()} />}
              </If>
              {/* Essays are the learner's own words, not opened to a guardian. */}
              <If when={!guarded()}>
                <Essays essays={d().essays} />
              </If>
              {/* Under the path, the cards keep as far from its line as the recent tasks do. */}
              <If when={!wide()}>
                <View style={{ gap: 12, marginTop: 32 }}>
                  <Aside place={props.place} dash={d()} visible={props.visible} onChanged={props.onChanged} />
                </View>
              </If>
            </View>
            <If when={wide()}>
              <View style={{ gap: 12, width: ASIDE_WIDTH }}>
                <Aside place={props.place} dash={d()} visible={props.visible} onChanged={props.onChanged} />
              </View>
            </If>
          </View>
        </PullScroll>
      )}
    </Loaded>
  );
}

/**
 * LearnTab is the first tab, the Learn page of the subject shown (docs/experience.md §3): the task in progress, the
 * course's next tasks and the subject's weekly goals; a subject with no course yet starts with choosing one.
 */
export function LearnTab(props: { visible: () => boolean; source?: PlaceSource }) {
  const { rpc, place } = props.source ?? usePlace(props.visible);
  const dash = useDashboard(props.visible, place);
  // The launch's mark leaves once this first page has its answer, or its error.
  effect(() => {
    if (rpc() !== undefined || rpc.error() !== undefined) firstPageReady.set(true);
  });
  // Keeping the course reads it again; taking another shows that one.
  const changed = () => {
    markChanged();
    dash.refetch();
  };
  const answered = () => {
    markChanged();
    rpc.refetch();
    dash.refetch();
  };
  return (
    <View style={{ backgroundColor: colors().page, flex: 1 }}>
      <Loaded rpc={rpc} skeleton={<Skeleton rows={3} />}>
        {() => (
          <If when={place()}>
            {(here) => (
              <If
                when={here().enrollment}
                else={<SubjectStart place={here()} onRefresh={rpc.refetch} refreshing={rpc.state() === "refreshing"} />}
              >
                <Today place={here()} dash={dash} visible={props.visible} onAnswered={answered} onChanged={changed} />
              </If>
            )}
          </If>
        )}
      </Loaded>
    </View>
  );
}

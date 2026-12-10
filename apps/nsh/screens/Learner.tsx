import { computed, signal, Text, View } from "nsh";
import { NavPage } from "nsh/base";
import { shareData } from "../lib/export.ts";
import { errorText, m, tx } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { dateOf, p } from "../lib/privacy-text.ts";
import { query } from "../lib/query.ts";
import { account, privacy, timeZone } from "../lib/rpc.ts";
import type { Place } from "../lib/subject.tsx";
import { SubjectMark, tint, useLearnerPlace } from "../lib/subject.tsx";
import {
  Card,
  ConfirmField,
  colors,
  ErrorNote,
  eased,
  Field,
  headerStyle,
  Loaded,
  Muted,
  PullScroll,
  pressed,
  Quiet,
  Row,
  Section,
  Segmented,
  Skeleton,
} from "../lib/ui.tsx";
import { CourseTab } from "./CourseTab.tsx";
import { Header } from "./Header.tsx";
import { LearnTab } from "./LearnTab.tsx";
import { bandName, confirm, ScopeRow } from "./Privacy.tsx";
import { Progress } from "./Progress.tsx";
import { openWeb } from "./Settings.tsx";

const LIMITS = ["0", "15", "30", "45", "60", "90"] as const;

/** LearnerPage is a page of a followed learner's: their Learn, Progress and Course pages, or what their guardian controls. */
type LearnerPage = "learn" | "progress" | "course" | "controls";

/** SubjectChips switch between the subjects of a followed learner's page, as the web's tabs of subjects do. */
function SubjectChips(props: { place: Place; onPick: (id: string) => void }) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      <Each of={[...props.place.subjects]} key={(subject) => subject.id}>
        {(subject) => {
          const on = () => subject().id === props.place.subject?.id;
          return (
            <View
              role="button"
              accessibilityState={{ selected: on() }}
              onPress={() => props.onPick(subject().id)}
              {...pressed("plain", { shrink: true })}
              style={{
                ...eased,
                alignItems: "center",
                backgroundColor: on() ? tint(subject()).soft : "transparent",
                borderColor: on() ? tint(subject()).strong : colors().line,
                borderRadius: 999,
                borderWidth: 1,
                flexDirection: "row",
                gap: 6,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <SubjectMark subject={subject()} size={20} />
              <Text style={{ color: colors().ink, fontSize: 14, fontWeight: on() ? "600" : "400" }}>{tx(subject().title)}</Text>
            </View>
          );
        }}
      </Each>
    </View>
  );
}

/**
 * Learner is a followed learner's page (docs/experience.md §5): the same switcher of subjects, opening on the one they
 * most recently worked in, and their Learn, Progress and Course pages, read-only but for the decisions the guardian's to
 * make; beside them what the guardian may agree to, limit and delete.
 */
export function Learner(props: { learnerId: string }) {
  const subject = signal("");
  const page = signal<LearnerPage>("learn");
  const source = useLearnerPlace(props.learnerId, subject);
  const shown = (which: LearnerPage) => () => page() === which;
  const name = computed(() => source.rpc()?.name ?? "");
  return (
    <NavPage headerStyle={headerStyle()} title={name()} header={<Header title={name()} />}>
      <View style={{ backgroundColor: colors().page, flex: 1 }}>
        <View style={{ alignSelf: "center", gap: 12, maxWidth: 1024, paddingHorizontal: 16, paddingTop: 12, width: "100%" }}>
          <If when={source.place()}>{(here) => <SubjectChips place={here()} onPick={(id) => subject.set(id)} />}</If>
          <Segmented
            label={name()}
            labelHidden
            items={[
              { value: "learn", title: m().tabLearn },
              { value: "progress", title: m().tabProgress },
              { value: "course", title: m().tabCourse },
              { value: "controls", title: p().guardianControls },
            ]}
            value={page()}
            onChange={(value) => page.set(value)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <If when={page() === "learn"}>
            <LearnTab visible={shown("learn")} source={source} />
          </If>
          <If when={page() === "progress"}>
            <Progress visible={shown("progress")} source={source} />
          </If>
          <If when={page() === "course"}>
            <CourseTab visible={shown("course")} source={source} />
          </If>
          <If when={page() === "controls"}>
            <Controls learnerId={props.learnerId} />
          </If>
        </View>
      </View>
    </NavPage>
  );
}

/** Controls are what a guardian may agree to, limit and delete for a followed learner, and the way to stop following. */
function Controls(props: { learnerId: string }) {
  const data = query(["learner", props.learnerId], async ({ signal: abort }) => {
    const [learner, consents] = await Promise.all([
      account.getGuardedLearner({ learnerId: props.learnerId, timeZone: timeZone() }, { signal: abort }),
      privacy.listConsents({ learnerId: props.learnerId }, { signal: abort }),
    ]);
    return { learner, consents };
  });
  const name = computed(() => data()?.learner.learner?.name ?? "");
  const busy = signal(false);
  const note = signal("");
  const error = signal("");
  const password = signal("");
  const again = signal("");
  const typed = signal("");
  const act = async (run: () => Promise<unknown>, done?: string) => {
    busy.set(true);
    error.set("");
    note.set("");
    try {
      await run();
      if (done) note.set(done);
      data.refetch();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const clearText = async () => {
    if (!(await confirm(p().confirmDeleteText, p().deleteTextBody, p().guardianDeleteText))) return;
    await act(async () => {
      const { deleted } = await privacy.deleteResponses({ learnerId: props.learnerId });
      note.set(p().deleted(deleted));
    });
  };
  const limitValue = (minutes: number): (typeof LIMITS)[number] => LIMITS.find((value) => Number(value) === minutes) ?? "0";
  const deleteChild = async () => {
    if (!(await confirm(p().deleteChild, p().deleteChildBody, p().deleteChild))) return;
    await act(async () => {
      await privacy.deleteChild({ learnerId: props.learnerId });
      nav.pop();
    });
  };
  const stopFollowing = async () => {
    if (!(await confirm(m().stopFollowing, m().stopFollowingConfirm(name()), m().stopFollowing))) return;
    await act(async () => {
      await account.removeGuardedLearner({ learnerId: props.learnerId });
      nav.pop();
    });
  };

  return (
    <Loaded rpc={data} skeleton={<Skeleton rows={4} />}>
      {(loaded) => {
        const learner = () => loaded().learner.learner;
        const consents = () => loaded().consents;
        const shown = () => consents().scopes.filter((s) => s.scope !== "research");
        return (
          <PullScroll onRefresh={data.refetch} refreshing={data.state() === "refreshing"}>
            <View style={{ gap: 20 }}>
              <Card>
                <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
                  <Text style={{ color: colors().ink, flex: 1, fontSize: 17, fontWeight: "600" }}>{bandName(consents().band)}</Text>
                  <If when={learner()?.studying}>
                    <Text style={{ color: colors().good, fontSize: 13 }}>{p().studyingNow}</Text>
                  </If>
                </View>
                <Muted>{`${m().xpToday(learner()?.xp?.today ?? 0)} · ${m().xpWeek(learner()?.xp?.week ?? 0)}`}</Muted>
                <Muted>
                  {(learner()?.lastActiveAt ?? 0n) > 0n ? p().lastActive(dateOf(learner()?.lastActiveAt ?? 0n)) : p().notStartedYet}
                </Muted>
                <If when={learner()?.recent}>
                  {(recent) => (
                    <Muted>
                      {[
                        `${p().recentWork}: ${p().recentLessons(recent().lessons, recent().failedLessons)}`,
                        recent().blownOff > 0 ? p().recentBlownOff(recent().blownOff) : "",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </Muted>
                  )}
                </If>
              </Card>
              <Card>
                <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{p().guardianControls}</Text>
                <If when={!shown().some((s) => s.canGrant || s.inForce)}>
                  <Muted>{p().needVerification}</Muted>
                </If>
                <Each of={shown()} key={(s) => s.scope}>
                  {(state) => (
                    <ScopeRow
                      state={state()}
                      consents={consents().consents}
                      busy={busy()}
                      onGrant={() => void act(() => privacy.grantConsent({ learnerId: props.learnerId, scope: state().scope }))}
                      onWithdraw={() => void act(() => privacy.withdrawConsent({ learnerId: props.learnerId, scope: state().scope }))}
                    />
                  )}
                </Each>
              </Card>
              <Section title={p().timeLimit}>
                <Segmented
                  label={p().timeLimit}
                  items={LIMITS.map((value) => ({ value, title: value === "0" ? p().noLimit : value }))}
                  value={limitValue(consents().dailyMinutes)}
                  onChange={(value) =>
                    void act(() => privacy.setTimeLimit({ learnerId: props.learnerId, minutes: Number(value) }), p().saved)
                  }
                />
                <Muted>{p().limitBody}</Muted>
              </Section>
              <Section title={p().yourData}>
                <Row title={p().guardianDeleteText} detail={p().deleteTextBody} tone="bad" onPress={() => void clearText()} />
                <Row
                  title={p().export}
                  onPress={() =>
                    void act(async () => {
                      if (!(await shareData(props.learnerId))) await openWeb(`/guardian/${props.learnerId}`);
                    })
                  }
                />
                <If when={consents().managed}>
                  <Field
                    label={p().resetPassword}
                    value={password()}
                    onChange={(v) => password.set(v)}
                    masked
                    autoComplete="new-password"
                  />
                  <ConfirmField value={again()} password={password()} onChange={(v) => again.set(v)} />
                  <Quiet
                    label={p().save}
                    disabled={busy() || password().length < 8 || again() !== password()}
                    onPress={() =>
                      void act(async () => {
                        await privacy.resetChildPassword({ learnerId: props.learnerId, password: password() });
                        password.set("");
                        again.set("");
                      }, p().saved)
                    }
                  />
                </If>
              </Section>
              {/* Only the guardian who made a child's account deletes it, after typing the child's name. */}
              <If when={consents().managed}>
                <Section title={p().deleteChild}>
                  <Muted>{p().deleteChildBody}</Muted>
                  <Field label={p().confirmName} value={typed()} onChange={(v) => typed.set(v)} autoComplete="off" />
                  <Quiet label={p().deleteChild} disabled={busy() || typed().trim() !== name()} onPress={() => void deleteChild()} />
                </Section>
              </If>
              {/* A managed account is the guardian's own, which they delete rather than stop following. */}
              <If when={!consents().managed}>
                <Row title={m().stopFollowing} tone="bad" onPress={() => void stopFollowing()} />
              </If>
              <If when={note()}>
                <Text android={{ accessibilityLiveRegion: "polite" }} style={{ color: colors().good, fontSize: 14 }}>
                  {note()}
                </Text>
              </If>
              <If when={error()}>
                <ErrorNote message={error()} />
              </If>
            </View>
          </PullScroll>
        );
      }}
    </Loaded>
  );
}

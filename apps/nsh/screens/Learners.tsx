import { Code, ConnectError } from "@connectrpc/connect";
import { signal, Text, View } from "nsh";
import { NavPage } from "nsh/base";
import { errorText, m } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { dateOf, p } from "../lib/privacy-text.ts";
import { query } from "../lib/query.ts";
import { account, catalog, timeZone } from "../lib/rpc.ts";
import { courseTitle, SubjectMark, subjectsOf, tint } from "../lib/subject.tsx";
import { Action, Card, colors, ErrorNote, eased, Field, headerStyle, Loaded, Muted, PullScroll, pressed, Skeleton } from "../lib/ui.tsx";
import { GuardianTools } from "./GuardianTools.tsx";
import { Header } from "./Header.tsx";
import { Bar } from "./SubjectCards.tsx";

/**
 * Learners lists the learners the account follows as a guardian, as the web does (docs/experience.md §5): each with
 * their subjects, how far they are in each course and the subject's XP today and this week against its goals; and
 * follows another with an invitation code.
 */
export function Learners() {
  // Its own key: Home and Plans keep the learners alone under ["learners"], without the catalog.
  const rpc = query(["learners", "catalog"], async ({ signal: abort }) => {
    const [guarded, list] = await Promise.all([
      account.listGuardedLearners({ timeZone: timeZone() }, { signal: abort }),
      catalog.listCourses({}, { signal: abort }),
    ]);
    return { learners: guarded.learners, list };
  });
  const code = signal("");
  const busy = signal(false);
  const error = signal("");
  const follow = async () => {
    busy.set(true);
    error.set("");
    try {
      const { learnerId } = await account.acceptGuardianInvite({ code: code().trim() });
      code.set("");
      rpc.refetch();
      nav.push({ name: "learner", learnerId });
    } catch (e) {
      const known = e instanceof ConnectError && (e.code === Code.NotFound || e.code === Code.InvalidArgument);
      error.set(known ? p().codeInvalid : errorText(e));
    } finally {
      busy.set(false);
    }
  };

  return (
    <NavPage headerStyle={headerStyle()} title={p().guardedTitle} header={<Header title={p().guardedTitle} />}>
      <View style={{ backgroundColor: colors().page, flex: 1 }}>
        <Loaded rpc={rpc} skeleton={<Skeleton rows={3} />}>
          {(data) => (
            <PullScroll onRefresh={rpc.refetch} refreshing={rpc.state() === "refreshing"}>
              <View style={{ gap: 12 }}>
                <If when={data().learners.length > 0} else={<Muted>{p().guardedNone}</Muted>}>
                  <Each of={data().learners} key={(learner) => learner.learnerId}>
                    {(learner) => (
                      <View
                        role="button"
                        onPress={() => nav.push({ name: "learner", learnerId: learner().learnerId })}
                        {...pressed("plain")}
                        style={{
                          ...eased,
                          backgroundColor: colors().surface,
                          borderColor: colors().line,
                          borderRadius: 12,
                          borderWidth: 1,
                          gap: 10,
                          padding: 16,
                        }}
                      >
                        <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
                          <Text style={{ color: colors().ink, flex: 1, fontSize: 17, fontWeight: "600" }}>{learner().name}</Text>
                          <If when={learner().studying}>
                            <Text style={{ color: colors().good, fontSize: 13 }}>{p().studyingNow}</Text>
                          </If>
                        </View>
                        <Muted>{learner().lastActiveAt > 0n ? p().lastActive(dateOf(learner().lastActiveAt)) : p().notStartedYet}</Muted>
                        <If when={learner().enrollments.length > 0} else={<Muted>{m().subjectNotStarted}</Muted>}>
                          <Each of={learner().enrollments} key={(e) => e.subjectId}>
                            {(e) => {
                              const subject = () => subjectsOf(data().list).find((s) => s.id === e().subjectId);
                              const share = () => (e().stats?.total ? (e().stats?.learned ?? 0) / (e().stats?.total ?? 1) : 0);
                              return (
                                <View style={{ flexDirection: "row", gap: 10 }}>
                                  <SubjectMark subject={subject()} size={28} />
                                  <View style={{ flex: 1, gap: 4, minWidth: 0 }}>
                                    <View style={{ flexDirection: "row", gap: 8 }}>
                                      <Text style={{ color: colors().ink, flex: 1, fontSize: 15, fontWeight: "500", numberOfLines: 1 }}>
                                        {courseTitle(data().list, e().courseId)}
                                      </Text>
                                      <Text style={{ color: colors().muted, fontSize: 14 }}>{`${Math.round(share() * 100)}%`}</Text>
                                    </View>
                                    <Bar share={share()} color={tint(subject()).strong} height={6} />
                                    <Muted>
                                      {`${m().subjectToday(e().xp?.today ?? 0, e().xp?.goalToday ?? 0)} · ${m().subjectWeek(e().xp?.week ?? 0, e().xp?.goalWeek ?? 0)}`}
                                    </Muted>
                                    <If when={e().awaitingDecision}>
                                      <Text style={{ color: colors().warn, fontSize: 14 }}>{m().awaitingDecision}</Text>
                                    </If>
                                  </View>
                                </View>
                              );
                            }}
                          </Each>
                        </If>
                      </View>
                    )}
                  </Each>
                </If>
                <GuardianTools onAdded={() => rpc.refetch()} />
                <Card>
                  <Muted>{p().guardedBody}</Muted>
                  <Field label={p().enterCode} value={code()} onChange={(v) => code.set(v)} autoComplete="off" />
                  <If when={error()}>
                    <ErrorNote message={error()} />
                  </If>
                  <Action label={p().accept} disabled={busy() || !code().trim()} onPress={() => void follow()} />
                </Card>
              </View>
            </PullScroll>
          )}
        </Loaded>
      </View>
    </NavPage>
  );
}

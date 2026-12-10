import type { GetDashboardResponse } from "@ga/proto/learning/v1/learning_pb";
import { signal, Text, View } from "nsh";
import { AlertDialog } from "nsh/base";
import arrowCounterClockwise from "../assets/icons/arrow-counter-clockwise.svg";
import bookOpen from "../assets/icons/book-open.svg";
import caretDown from "../assets/icons/caret-down.svg";
import caretRight from "../assets/icons/caret-right.svg";
import swap from "../assets/icons/swap.svg";
import { errorText, m, tx } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { markChanged } from "../lib/query.ts";
import { learning } from "../lib/rpc.ts";
import { courseTitle, type Place, type PlaceSource, SubjectMark, tint, usePlace } from "../lib/subject.tsx";
import { Action, Card, colors, ErrorNote, eased, Icon, Loaded, Muted, PullScroll, pressed, Quiet, Skeleton } from "../lib/ui.tsx";
import { CourseBar } from "./CourseMap.tsx";
import { CardTitle, useDashboard } from "./SubjectCards.tsx";

/** forLearner names a followed learner's place for choosing a course for them, and nothing for the learner's own. */
const forLearner = (place: Place) => (place.learnerId ? { learnerId: place.learnerId, learnerName: place.learnerName } : {});

/**
 * SubjectStart is a subject the learner has no course in yet: the way to choose one, or, for the learner of a
 * guardian, that the guardian chooses it.
 */
export function SubjectStart(props: { place: Place; onRefresh: () => void; refreshing: boolean }) {
  const subject = () => tx(props.place.subject?.title);
  return (
    <PullScroll onRefresh={props.onRefresh} refreshing={props.refreshing} underBar={!props.place.learnerId}>
      <Card>
        <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{m().chooseIn(subject())}</Text>
        <Muted>{props.place.canDecide ? m().chooseBody : m().guardianChoosesWait}</Muted>
        <If when={props.place.canDecide}>
          <Action
            label={m().chooseCourse}
            onPress={() => nav.push({ name: "choose", subjectId: props.place.subject?.id ?? "", ...forLearner(props.place) })}
          />
        </If>
      </Card>
    </PullScroll>
  );
}

/** CurrentCourse is the course the learner is on in the subject, with how far they are and the way to its outline. */
function CurrentCourse(props: { place: Place; courseId: string }) {
  const course = () => props.place.data.list.courses.find((c) => c.id === props.courseId);
  const stats = () => props.place.enrollment?.stats;
  // Tinted in the subject's color, with its mark, as on the web: the course is where the subject is now.
  return (
    <View
      style={{
        backgroundColor: tint(props.place.subject).soft,
        borderColor: colors().line,
        borderRadius: 16,
        borderWidth: 1,
        gap: 12,
        padding: 20,
      }}
    >
      <View style={{ alignItems: "center", flexDirection: "row", gap: 14 }}>
        <SubjectMark subject={props.place.subject} size={48} />
        <View style={{ flex: 1, gap: 2 }}>
          <CardTitle icon={bookOpen} title={m().currentCourse} />
          <Text style={{ color: colors().ink, fontSize: 24, fontWeight: "700" }}>{courseTitle(props.place.data.list, props.courseId)}</Text>
        </View>
      </View>
      <If when={tx(course()?.description)}>
        <Text style={{ color: colors().muted, fontSize: 14, lineHeight: 20 }}>{tx(course()?.description)}</Text>
      </If>
      <CourseBar stats={stats()} courseId={props.courseId} learnerId={props.place.learnerId} maxWidth={448} />
      <View style={{ alignSelf: "flex-start" }}>
        <Quiet label={m().courseOutline} onPress={() => nav.push({ name: "course", courseId: props.courseId })} />
      </View>
    </View>
  );
}

/** ChangeCourse says when to change course and, for whoever decides for the learner, opens the courses to choose from. */
function ChangeCourse(props: { place: Place; courseId: string }) {
  return (
    <Card>
      <CardTitle icon={swap} title={m().changeCourse} />
      <Muted>{m().changeCourseWhen}</Muted>
      <If when={props.place.canDecide} else={<Muted>{m().guardianDecides}</Muted>}>
        <View style={{ alignSelf: "flex-start" }}>
          <Quiet
            label={m().changeCourse}
            onPress={() =>
              nav.push({ name: "choose", subjectId: props.place.subject?.id ?? "", current: props.courseId, ...forLearner(props.place) })
            }
          />
        </View>
      </If>
    </Card>
  );
}

/**
 * StartOver lets whoever decides for the learner start the subject over (docs/experience.md §3): retake the course's
 * diagnostic, or reset the subject's knowledge profile. Each asks first; XP and history stay.
 */
function StartOver(props: { dash: GetDashboardResponse; learnerId: string; onDone: () => void }) {
  const busy = signal(false);
  const error = signal("");
  const run = async (what: "retake" | "reset") => {
    const { action } = await AlertDialog.show({
      title: what === "retake" ? m().retakeConfirmTitle : m().resetConfirmTitle,
      description: what === "retake" ? m().retakeConfirmBody : m().resetConfirmBody,
      actions: [
        { id: "cancel", label: m().cancel, role: "cancel" },
        { id: "go", label: what === "retake" ? m().retakeDiagnostic : m().resetKnowledge },
      ],
    });
    if (action !== "go") return;
    busy.set(true);
    error.set("");
    try {
      if (what === "retake") await learning.retakeDiagnostic({ courseId: props.dash.courseId, learnerId: props.learnerId });
      else await learning.resetKnowledge({ subjectId: props.dash.subjectId, learnerId: props.learnerId });
      props.onDone();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  // Folded away until opened, as on the web: these decisions are rare and undo much.
  const open = signal(false);
  return (
    <View
      style={{
        backgroundColor: open() ? colors().surface : "transparent",
        borderColor: colors().line,
        borderRadius: 12,
        borderStyle: open() ? "solid" : "dashed",
        borderWidth: 1,
        gap: 10,
        padding: 16,
      }}
    >
      <View
        role="button"
        accessibilityState={{ expanded: open() }}
        onPress={() => open.set(!open())}
        {...pressed("plain")}
        style={{ ...eased, alignItems: "center", flexDirection: "row", gap: 8 }}
      >
        <View style={{ flex: 1 }}>
          <CardTitle icon={arrowCounterClockwise} title={m().startOver} />
        </View>
        <Icon src={open() ? caretDown : caretRight} size={16} />
      </View>
      <If when={open()}>
        <If when={error()}>
          <ErrorNote message={error()} />
        </If>
        <If when={props.dash.diagnosed}>
          <View style={{ alignItems: "flex-start", gap: 8 }}>
            <Muted>{m().retakeBody}</Muted>
            <Quiet label={m().retakeDiagnostic} disabled={busy()} onPress={() => void run("retake")} />
          </View>
        </If>
        <View style={{ alignItems: "flex-start", gap: 8, marginTop: 4 }}>
          <Muted>{m().resetBody}</Muted>
          <Quiet label={m().resetKnowledge} disabled={busy()} onPress={() => void run("reset")} />
        </View>
      </If>
    </View>
  );
}

/**
 * CourseTab is the Course page of the subject shown (docs/experience.md §3): the current course and the decisions to
 * change it or start the subject over, which only whoever decides for the learner makes.
 */
export function CourseTab(props: { visible: () => boolean; source?: PlaceSource }) {
  const { rpc, place } = props.source ?? usePlace(props.visible);
  const dash = useDashboard(props.visible, place);
  const startedOver = () => {
    markChanged();
    rpc.refetch();
    dash.refetch();
  };
  return (
    <View style={{ backgroundColor: colors().page, flex: 1 }}>
      <Loaded rpc={rpc} skeleton={<Skeleton rows={2} />}>
        {() => (
          <If when={place()}>
            {(here) => (
              <If
                when={here().enrollment}
                else={<SubjectStart place={here()} onRefresh={rpc.refetch} refreshing={rpc.state() === "refreshing"} />}
              >
                {(enrollment) => (
                  <PullScroll onRefresh={rpc.refetch} refreshing={rpc.state() === "refreshing"} underBar={!here().learnerId}>
                    <View style={{ gap: 16 }}>
                      <CurrentCourse place={here()} courseId={enrollment().courseId} />
                      <ChangeCourse place={here()} courseId={enrollment().courseId} />
                      <If when={here().canDecide}>
                        <If when={dash()}>{(d) => <StartOver dash={d()} learnerId={here().learnerId} onDone={startedOver} />}</If>
                      </If>
                    </View>
                  </PullScroll>
                )}
              </If>
            )}
          </If>
        )}
      </Loaded>
    </View>
  );
}

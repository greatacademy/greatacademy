import { type Task, TopicStatus } from "@ga/proto/learning/v1/learning_pb";
import { type ImageAsset, signal, Text, View } from "nsh";

import arrowCounterClockwise from "../assets/icons/arrow-counter-clockwise.svg";
import bookOpen from "../assets/icons/book-open.svg";
import calendarCheck from "../assets/icons/calendar-check.svg";
import caretDown from "../assets/icons/caret-down.svg";
import caretRight from "../assets/icons/caret-right.svg";
import checkCircle from "../assets/icons/check-circle.svg";
import listBullets from "../assets/icons/list-bullets.svg";
import magnifyingGlass from "../assets/icons/magnifying-glass.svg";
import microphone from "../assets/icons/microphone.svg";
import { m, tx } from "../lib/i18n.ts";
import { Action, colors, eased, Icon, Muted, pressed, Quiet } from "../lib/ui.tsx";
import { Rich } from "./Rich.tsx";

/** TaskKind is the kind of a task, as its proto names it. */
export type TaskKind = "diagnostic" | "lesson" | "review" | "reading" | "quiz" | "recall" | "conversation";

/** taskIcon is the icon of a kind of task, on its chip and its place on the Learn page's path, as on the web. */
export function taskIcon(kind: TaskKind): ImageAsset {
  return {
    diagnostic: magnifyingGlass,
    lesson: bookOpen,
    review: arrowCounterClockwise,
    reading: listBullets,
    quiz: calendarCheck,
    recall: checkCircle,
    conversation: microphone,
  }[kind];
}

/** taskTone colors a kind of task, as on the web: a lesson the accent, a review amber, a quiz green, the diagnostic neutral. */
export function taskTone(kind: TaskKind): { fg: string; bg: string } {
  const c = colors();
  switch (kind) {
    case "review":
      return { fg: c.warn, bg: c["warn-soft"] };
    case "quiz":
    case "conversation":
      return { fg: c.good, bg: c["good-soft"] };
    case "diagnostic":
      return { fg: c.muted, bg: c.line };
    default:
      return { fg: c.accent, bg: c["accent-soft"] };
  }
}

/** TaskKindChip names a task's kind on a tinted chip with its icon. */
export function TaskKindChip(props: { task: Task; label: string }) {
  const kind = () => (props.task.kind.case ?? "diagnostic") as TaskKind;
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: taskTone(kind()).bg,
        borderRadius: 6,
        flexDirection: "row",
        gap: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
      }}
    >
      <Icon src={taskIcon(kind())} size={13} color={taskTone(kind()).fg} />
      <Text style={{ color: taskTone(kind()).fg, fontSize: 12, fontWeight: "600" }}>{props.label}</Text>
    </View>
  );
}

/** describeTask is what a task card says about a task, or nothing for a task the app does not know. */
export function describeTask(task: Task): { label: string; title: string; detail: string; xp: number; optional?: boolean } | undefined {
  const k = task.kind;
  switch (k.case) {
    case "diagnostic":
      return k.value.supplemental
        ? { label: m().diagnostic, title: m().supplemental, detail: m().supplementalBody(k.value.topics, k.value.maxQuestions), xp: 0 }
        : { label: m().diagnostic, title: m().diagnostic, detail: m().diagnosticBody(k.value.maxQuestions), xp: 0 };
    case "lesson":
      return {
        label: k.value.again ? m().lessonAgain : m().lesson,
        title: tx(k.value.title),
        detail: k.value.again ? m().lessonAgainBody : m().kps(k.value.knowledgePoints),
        xp: k.value.xp,
      };
    case "review": {
      const others = k.value.covers.filter((c) => c !== k.value.topicId).length;
      return { label: m().review, title: tx(k.value.title), detail: others > 0 ? m().reviewCovers(others) : "", xp: k.value.xp };
    }
    case "reading":
      return { label: m().reading, title: tx(k.value.title), detail: m().readingBody(k.value.words, k.value.questions), xp: k.value.xp };
    case "recall":
      return { label: m().byHeart, title: m().byHeart, detail: m().byHeartBody(k.value.items), xp: 0 };
    case "conversation":
      return {
        label: m().conversation,
        title: tx(k.value.title),
        detail: m().conversationTaskBody(k.value.minutes, k.value.criteria),
        xp: k.value.xp,
        optional: true,
      };
    case "quiz":
      return {
        label: m().quiz,
        title: k.value.retake ? m().quizRetake : m().quiz,
        detail: k.value.retake ? m().quizRetakeBody(k.value.questions) : m().quizBody(k.value.questions, k.value.minutes),
        xp: k.value.xp,
      };
    default:
      return undefined;
  }
}

/** sameTask is whether two tasks are the same task: of one kind, on one topic or passage. */
export function sameTask(a: Task, b: Task): boolean {
  if (a.kind.case !== b.kind.case) return false;
  switch (a.kind.case) {
    case "lesson":
    case "review":
      return a.kind.value.topicId === (b.kind.value as { topicId: string }).topicId;
    case "reading":
      return a.kind.value.passageId === (b.kind.value as { passageId: string }).passageId;
    case "conversation":
      return a.kind.value.conversationId === (b.kind.value as { conversationId: string }).conversationId;
    default:
      return true;
  }
}

/** knownStatus is whether a topic a lesson builds on is held: learned, due for review or assumed from a placement. */
const knownStatus = (s: TopicStatus) => s === TopicStatus.LEARNED || s === TopicStatus.DUE || s === TopicStatus.ASSUMED;

/** Prerequisites folds the topics a lesson builds on behind a line that counts the known ones, as on the web. */
function Prerequisites(props: { task: Task }) {
  const open = signal(false);
  const builds = () => (props.task.kind.case === "lesson" ? props.task.kind.value.prerequisites : []);
  const known = () => builds().filter((p) => knownStatus(p.status)).length;
  return (
    <If when={builds().length > 0}>
      <View style={{ gap: 6 }}>
        <View
          role="button"
          accessibilityState={{ expanded: open() }}
          onPress={() => open.set(!open())}
          {...pressed("link")}
          style={{ ...eased, alignItems: "center", alignSelf: "flex-start", flexDirection: "row", gap: 4, paddingVertical: 2 }}
        >
          <Icon src={open() ? caretDown : caretRight} size={12} color={colors().muted} />
          <Text style={{ color: colors().muted, fontSize: 13, fontWeight: "500" }}>{m().buildsOn}</Text>
          <Text style={{ color: colors().muted, fontSize: 13 }}>{`· ${m().buildsOnKnown(known(), builds().length)}`}</Text>
        </View>
        <If when={open()}>
          <View style={{ gap: 4, paddingLeft: 16 }}>
            <Each of={builds()} key={(p) => p.topicId}>
              {(p) => (
                <View style={{ alignItems: "center", flexDirection: "row", gap: 6 }}>
                  <If
                    when={knownStatus(p().status)}
                    else={<Text style={{ color: colors().muted, fontSize: 13, textAlign: "center", width: 14 }}>○</Text>}
                  >
                    <Icon src={checkCircle} size={14} color={colors().good} />
                  </If>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Rich source={tx(p().title)} inline fontSize={13} />
                  </View>
                </View>
              )}
            </Each>
          </View>
        </If>
      </View>
    </If>
  );
}

/** fromCourse names the earlier course a foundation task comes from, as Math Academy labels such tasks. */
export function fromCourse(task: Task): string {
  const k = task.kind;
  return k.case === "lesson" || k.case === "review" ? tx(k.value.fromCourse) : "";
}

/**
 * TaskCard offers a task: its kind on a chip, its course if a foundation, its XP, and a button to start it (and, for
 * the diagnostic, to skip it). The task to do now is `primary`, as on the web: framed in the accent, its title larger
 * and its button full; the later ones keep a small button beside them. A task that cannot start yet, as those after a
 * task in progress, has no `onStart` and no button.
 */
export function TaskCard(props: {
  task: Task;
  action?: string;
  busy?: boolean;
  onStart?: () => void;
  extra?: () => void;
  primary?: boolean;
}) {
  // The card follows its task: a page that keeps the card, as the Learn tab does across subjects, gives it another.
  const about = () => describeTask(props.task);
  return (
    <If when={about()}>
      {(a) => (
        <View
          style={{
            backgroundColor: props.primary ? colors()["accent-soft"] : colors().surface,
            borderColor: props.primary ? colors().accent : colors().line,
            borderRadius: 14,
            borderWidth: props.primary ? 1.5 : 1,
            gap: 10,
            padding: props.primary ? 18 : 14,
          }}
        >
          <View style={{ alignItems: "center", flexDirection: "row", gap: 12 }}>
            <View style={{ flex: 1, gap: 6 }}>
              <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                <TaskKindChip task={props.task} label={a().label} />
                <If when={a().optional}>
                  <Text style={{ color: colors().muted, fontSize: 12, fontWeight: "600" }}>{m().byHeartOptional}</Text>
                </If>
                <If when={[fromCourse(props.task), a().xp > 0 ? `${a().xp} XP` : ""].filter(Boolean).join(" · ")}>
                  {(line) => <Text style={{ color: colors().muted, fontSize: 12, fontWeight: "600" }}>{line()}</Text>}
                </If>
              </View>
              <Rich source={a().title} inline bold fontSize={props.primary ? 20 : 17} />
              <If when={a().detail}>
                <Muted>{a().detail}</Muted>
              </If>
              <Prerequisites task={props.task} />
            </View>
            <If when={props.primary ? undefined : props.onStart}>
              {(start) => <Quiet label={props.action ?? ""} disabled={props.busy} onPress={start()} />}
            </If>
          </View>
          <If when={props.primary ? props.onStart : undefined}>
            {(start) => <Action label={props.action ?? ""} disabled={props.busy} onPress={start()} />}
          </If>
          <If when={props.extra}>
            <Quiet
              label={
                props.task.kind.case === "conversation"
                  ? m().skipConversation
                  : props.task.kind.case === "diagnostic" && props.task.kind.value.supplemental
                    ? m().skipSupplemental
                    : m().skipDiagnostic
              }
              disabled={props.busy}
              onPress={() => props.extra?.()}
            />
          </If>
        </View>
      )}
    </If>
  );
}

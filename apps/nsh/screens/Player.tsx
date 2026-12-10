import { type Stage, type StepTarget, sameTarget, sessionSteps, stepTargets } from "@ga/design";
import type { Subject } from "@ga/proto/catalog/v1/catalog_pb";
import {
  type AnsweredPart,
  type AnsweredQuestion,
  type Feedback,
  ItemFace,
  type ItemView,
  type KnowledgePointIntro,
  type Passage,
  type ProblemView,
  type Question,
  type Result,
  type ResultItem,
  type Session,
  type Submitted,
  type TopicLink,
  TopicStatus,
} from "@ga/proto/learning/v1/learning_pb";
import {
  cleanup,
  computed,
  createMotion,
  effect,
  type JSX,
  keymap,
  List,
  type ListRef,
  platform,
  reduceMotion,
  resource,
  Scroll,
  type ScrollRef,
  signal,
  Text,
  untracked,
  View,
  type ViewRef,
} from "nsh";
import { AlertDialog, NavPage } from "nsh/base";
import arrowLeft from "../assets/icons/arrow-left.svg";
import arrowRight from "../assets/icons/arrow-right.svg";
import checkCircle from "../assets/icons/check-circle-fill.svg";
import clockIcon from "../assets/icons/clock.svg";
import lightbulb from "../assets/icons/lightbulb.svg";
import xCircle from "../assets/icons/x-circle-fill.svg";
import { HEADER_HEIGHT, headerInset, windowControlsRight } from "../lib/chrome.ts";
import { errorText, m, tx } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { isMovedOn, learning } from "../lib/rpc.ts";
import { SubjectMark, usePlace } from "../lib/subject.tsx";
import { Action, Card, colors, ErrorNote, eased, feel, headerStyle, Icon, Loaded, Muted, pressed, Quiet, Ring } from "../lib/ui.tsx";
import { AnswerInput, AnswerText, Prompt } from "./Answer.tsx";
import { RecallMissed, RecallNext, RecallReviews } from "./ByHeart.tsx";
import { Illustration } from "./Illustration.tsx";
import { ItemCard } from "./ItemCard.tsx";
import { Listen } from "./Listen.tsx";
import { blurMathField, MathKeyboard, mathKeyboardHeight } from "./MathKeyboard.tsx";
import { type ReportPlace, ReportProblem } from "./ReportProblem.tsx";
import { FigureView, Rich, webPages } from "./Rich.tsx";
import { ReadAloud, Sounds, spokenPassage } from "./Sounds.tsx";
import { SpeechFlow } from "./Speech.tsx";
import { StepArrow, StepsBar } from "./Steps.tsx";
import { describeTask, TaskKindChip } from "./TaskCard.tsx";
import { JudgedFeedback, WritingFlow } from "./Writing.tsx";

/** Answered is an answer judged at once, with its verdict and, in a By Heart session, the item its asking was about. */
type Answered = { feedback: Feedback; next: Session; response: string; item?: ItemView };
type OnAnswered = (feedback: Feedback | undefined, next: Session, response: string, item?: ItemView) => void;

function taskLabel(session: Session): string {
  switch (session.task?.kind.case) {
    case "lesson":
      return m().lesson;
    case "review":
      return m().review;
    case "reading":
      return m().reading;
    case "quiz":
      return session.task.kind.value.retake ? m().quizRetake : m().quiz;
    case "recall":
      return m().byHeart;
    case "diagnostic":
      return session.task.kind.value.supplemental ? m().supplemental : m().diagnostic;
    default:
      return m().diagnostic;
  }
}

/** clock formats a number of milliseconds as minutes and seconds. */
function clock(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * FocusBar is the player's only chrome: a way out, and the task's steps under it. On a desktop it is the window's
 * title bar's row too, as a page's header is: as tall, dragging the window, and clear of macOS's traffic lights, with
 * the way out at its right and a button as large as the sidebar's, which a pointer needs rather than a finger.
 */
function FocusBar(props: { label?: string; onClose: () => void; children?: JSX.Element }) {
  return (
    <View
      desktop={{ windowDrag: true }}
      style={{
        alignItems: "center",
        backgroundColor: colors().page,
        flexDirection: "row",
        gap: 8,
        paddingHorizontal: 12,
        ...(platform.desktop
          ? { height: HEADER_HEIGHT, paddingLeft: 12 + headerInset(), paddingRight: 12 + windowControlsRight() }
          : { paddingBottom: 6, paddingTop: "calc(env(safe-area-inset-top) + 6)" }),
      }}
    >
      <If when={!platform.desktop}>
        <CloseButton size={44} onPress={props.onClose} />
      </If>
      {/* On a desktop the steps and the words share the row, level with the traffic lights; on a phone the words go under. */}
      <View
        style={
          platform.desktop
            ? { alignItems: "center", alignSelf: "stretch", flex: 1, flexDirection: "row", gap: 12 }
            : { flex: 1, gap: 0, justifyContent: "center" }
        }
      >
        {/* Not flex 0 on a phone, which is a basis of 0 as in CSS: the steps would hang below the middle, under the way out. */}
        <View style={platform.desktop ? { flex: 1 } : {}}>{props.children}</View>
        <If when={props.label}>
          {(label) => (
            <Text style={{ color: colors().muted, fontSize: 12, textAlign: platform.desktop ? "right" : "center" }}>{label()}</Text>
          )}
        </If>
      </View>
      {/* A phone keeps the bar centered; a desktop's button is at the right, away from the window's own close button. */}
      <If when={platform.desktop} else={<View style={{ width: 8 }} />}>
        <CloseButton size={36} onPress={props.onClose} />
      </If>
    </View>
  );
}

/** CloseButton leaves the task: at the bar's left on a phone, at its right on a desktop, where the traffic lights are at the left. */
function CloseButton(props: { size: number; onPress: () => void }) {
  return (
    <View
      role="button"
      accessibilityLabel={m().close}
      onPress={props.onPress}
      {...pressed("plain", { shrink: true })}
      hoverStyle={{ backgroundColor: colors().line }}
      style={{ ...eased, alignItems: "center", borderRadius: 8, height: props.size, justifyContent: "center", width: props.size }}
    >
      <Text style={{ color: colors().muted, fontSize: 22 }}>✕</Text>
    </View>
  );
}

/** Actions holds a step's actions where its content ends, in the flow of the page, as on the web: never pinned to the screen's bottom. */
function Actions(props: { children: JSX.Element; end?: boolean }) {
  return (
    <View
      style={{
        alignItems: props.end ? "flex-end" : "flex-start",
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        justifyContent: props.end ? "flex-end" : "flex-start",
      }}
    >
      {props.children}
    </View>
  );
}

/** Entering plays a motion on its content as it first shows, unless the system asks for less motion. */
function Entering(props: { motion: "fadeInUp" | "popIn" | "headShake"; children: JSX.Element }) {
  const motion = createMotion({ enter: props.motion });
  return <View style={motion.style}>{props.children}</View>;
}

/**
 * stepAt says where in its task the question asked is, as the web's header does: the item and face of a By Heart
 * asking, the knowledge point of a lesson, or the question's number; nothing for a quiz's sheet.
 */
function stepAt(session: Session, q: Question): string | undefined {
  if (q.sheet) return undefined;
  if (q.recall) {
    const face = q.recall.again
      ? m().byHeartAgain
      : q.recall.face === ItemFace.RECOGNIZE
        ? m().faceRecognize
        : q.recall.face === ItemFace.PRODUCE
          ? m().faceProduce
          : m().faceRecall;
    return `${m().byHeartStep(q.recall.step + 1, q.recall.steps)} · ${face}`;
  }
  if (q.lesson) return m().step(q.lesson.knowledgePoint + 1, q.lesson.knowledgePoints);
  const task = session.task?.kind;
  return task?.case === "diagnostic" ? m().questionUpTo(q.index + 1, task.value.maxQuestions) : m().question(q.index + 1, q.total);
}

/** PlayerHeader heads a step under the bar, as on the web: the subject's mark, the kind of task, where in it the learner is, and its title. */
function PlayerHeader(props: { session: Session; subject: Subject | undefined; at?: string }) {
  const about = () => (props.session.task ? describeTask(props.session.task) : undefined);
  return (
    <View style={{ gap: 6 }}>
      <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        <If when={props.subject}>{(subject) => <SubjectMark subject={subject()} size={22} />}</If>
        <If when={props.session.task}>{(task) => <TaskKindChip task={task()} label={taskLabel(props.session)} />}</If>
        <If when={props.at}>
          {(at) => <Text style={{ color: colors().muted, fontSize: 14, fontVariant: ["tabular-nums"] }}>{at()}</Text>}
        </If>
      </View>
      <If when={about()?.title}>{(title) => <Rich source={title()} inline bold fontSize={24} />}</If>
    </View>
  );
}

/**
 * AnswerActions are the actions under an answer, as on the web: as wide as their labels, the main one first, which
 * `mainDisabled` turns off (as the check is until there is an answer).
 */
function AnswerActions(props: {
  main: { label: string; onPress: () => void };
  quiet?: { label: string; onPress: () => void } | undefined;
  disabled?: boolean;
  mainDisabled?: boolean;
}) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
      <View style={{ minWidth: 96 }}>
        <Action label={props.main.label} disabled={props.disabled || props.mainDisabled} onPress={props.main.onPress} />
      </View>
      <If when={props.quiet}>{(quiet) => <Quiet label={quiet().label} disabled={props.disabled} onPress={quiet().onPress} />}</If>
    </View>
  );
}

/** Buttons lays a secondary and a main action side by side, the main one wider. */
function Buttons(props: {
  quiet?: { label: string; onPress: () => void };
  main: { label: string; onPress: () => void };
  disabled?: boolean;
  mainDisabled?: boolean;
}) {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      <If when={props.quiet}>
        {(quiet) => (
          <View style={{ flex: 1 }}>
            <Quiet label={quiet().label} disabled={props.disabled} onPress={quiet().onPress} />
          </View>
        )}
      </If>
      <View style={{ flex: 2 }}>
        <Action label={props.main.label} disabled={props.disabled || props.mainDisabled} onPress={props.main.onPress} />
      </View>
    </View>
  );
}

/**
 * Body is the scrolling content of a step, as wide as reads well. A tap on its empty space takes the focus from a math
 * field and hides its keyboard, as a click outside the field does on the web.
 */
function Body(props: { children: JSX.Element; ref?: (scroll: ScrollRef) => void }) {
  return (
    <Scroll ref={props.ref} style={{ flex: 1 }} keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled">
      <View
        onPress={blurMathField}
        style={{ alignSelf: "center", flexGrow: 1, gap: 16, maxWidth: 720, padding: 16, paddingBottom: 48, width: "100%" }}
      >
        {props.children}
      </View>
    </Scroll>
  );
}

/** reachedIntros lists the lessons of the knowledge points reached: the trail's, and the one asked now where the trail has not it yet. */
function reachedIntros(session: Session, question: Question): KnowledgePointIntro[] {
  const intros = session.trail?.intros ?? [];
  const now = question.intro;
  return now && !intros.some((i) => i.index === now.index) ? [...intros, now] : intros;
}

/** introOf finds the lesson of a knowledge point reached, from the trail or the question asked now. */
function introOf(session: Session, question: Question, knowledgePoint: number): KnowledgePointIntro | undefined {
  return (
    session.trail?.intros.find((i) => i.index === knowledgePoint) ?? (question.intro?.index === knowledgePoint ? question.intro : undefined)
  );
}

/** IntroCard, after the topic's introduction for the first knowledge point, is a knowledge point's explanation and its drawings. */
function IntroCard(props: { intro: KnowledgePointIntro }) {
  return (
    <View style={{ gap: 16 }}>
      <TopicIntro intro={props.intro} />
      <Card padding={24} gap={16}>
        <Rich source={tx(props.intro.title)} inline fontSize={18} bold />
        <Rich source={tx(props.intro.explanation)} figures={props.intro.figures} />
        <ReadAloud text={props.intro.explanation} />
        <If when={props.intro.figure}>{(figure) => <FigureView figure={figure()} caption />}</If>
      </Card>
    </View>
  );
}

/** TopicIntro is the introduction of a topic, which comes before its first knowledge point, or nothing. */
function TopicIntro(props: { intro: KnowledgePointIntro }) {
  return (
    <If when={props.intro.topicIntro}>
      {(intro) => (
        <Card>
          <Text style={{ color: colors().muted, fontSize: 14, fontWeight: "600" }}>{m().topicIntro}</Text>
          <Rich source={tx(intro())} figures={props.intro.topicIntroFigures} />
          <ReadAloud text={intro()} />
        </Card>
      )}
    </If>
  );
}

/** ExampleCard is a knowledge point's worked example, its solution shown in full. */
function ExampleCard(props: { intro: KnowledgePointIntro }) {
  return (
    <If when={props.intro.example}>
      {(worked) => (
        <Card tone="accent" padding={24} gap={16}>
          <View style={{ alignItems: "center", flexDirection: "row", gap: 8 }}>
            <Icon src={lightbulb} size={18} color={colors().accent} />
            <Text style={{ color: colors().accent, fontSize: 14, fontWeight: "600" }}>{m().workedExample}</Text>
          </View>
          <If when={worked().problem?.scenario}>
            {(scenario) => (
              <View
                style={{
                  backgroundColor: `${colors().surface.slice(0, 7)}b3`,
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                }}
              >
                <Rich source={tx(scenario())} />
              </View>
            )}
          </If>
          <If when={worked().problem}>{(problem) => <Prompt problem={problem()} apart={!!problem().scenario} />}</If>
          <View style={{ borderColor: `${colors().accent.slice(0, 7)}33`, borderTopWidth: 1, gap: 12, paddingTop: 16 }}>
            <Text style={{ color: colors().muted, fontSize: 14, fontWeight: "600" }}>{m().solution}</Text>
            <Rich source={tx(worked().solution)} figures={worked().solutionFigures} />
            <ReadAloud text={worked().solution} />
            <If when={worked().solutionFigure}>{(figure) => <FigureView figure={figure()} />}</If>
            <Sounds sounds={worked().solutionSounds} />
            <If when={worked().problem}>
              {(problem) => (
                <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  <Muted>{`${m().answer}:`}</Muted>
                  <AnswerText problem={problem()} answer={worked().answer} />
                </View>
              )}
            </If>
          </View>
        </Card>
      )}
    </If>
  );
}

/** ScenarioCard keeps a multistep problem's scenario in view above its parts, folded away on a tap. */
function ScenarioCard(props: { scenario: NonNullable<ProblemView["scenario"]> }) {
  const open = signal(true);
  return (
    <View style={{ alignSelf: "center", maxWidth: 720, paddingHorizontal: 16, paddingTop: 4, width: "100%" }}>
      <View
        style={{ backgroundColor: colors().surface, borderColor: colors().line, borderRadius: 12, borderWidth: 1, gap: 6, padding: 12 }}
      >
        <View
          role="button"
          accessibilityLabel={m().scenario}
          accessibilityState={{ expanded: open() }}
          onPress={() => open.set(!open())}
          {...pressed("plain")}
          style={{ ...eased, alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}
        >
          <Text style={{ color: colors().muted, fontSize: 13, fontWeight: "600" }}>{m().scenario}</Text>
          <Text style={{ color: colors().muted, fontSize: 14 }}>{open() ? "▾" : "▸"}</Text>
        </View>
        <If when={open()}>
          <Scroll style={{ maxHeight: 220 }}>
            <Rich source={tx(props.scenario)} />
          </Scroll>
        </If>
      </View>
    </View>
  );
}

/** Mark is the ✓ or ✗ of a verdict, the web's filled CheckCircle or XCircle in the verdict's color. */
function Mark(props: { correct: boolean; size?: number }) {
  return <Icon src={props.correct ? checkCircle : xCircle} size={props.size ?? 22} color={props.correct ? colors().good : colors().bad} />;
}

/** VerdictMark is the mark heading a verdict, as on the web: the mark in a soft circle of its color. */
function VerdictMark(props: { correct: boolean }) {
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: props.correct ? colors()["good-soft"] : colors()["bad-soft"],
        borderRadius: 20,
        height: 40,
        justifyContent: "center",
        width: 40,
      }}
    >
      <Mark correct={props.correct} size={26} />
    </View>
  );
}

/** Disclosure is the web's `<details>`: a muted row with a triangle that shows or hides what it holds. */
function Disclosure(props: { label: string; open: boolean; onToggle: () => void; children: JSX.Element }) {
  return (
    <View style={{ gap: 8 }}>
      <View
        role="button"
        accessibilityLabel={props.label}
        accessibilityState={{ expanded: props.open }}
        onPress={props.onToggle}
        {...pressed("link")}
        style={{ ...eased, alignItems: "center", alignSelf: "flex-start", flexDirection: "row", gap: 6 }}
      >
        <Text style={{ color: colors().muted, fontSize: 11 }}>{props.open ? "▼" : "▶"}</Text>
        <Text style={{ color: colors().muted, fontSize: 14, fontWeight: "500" }}>{props.label}</Text>
      </View>
      <If when={props.open}>{props.children}</If>
    </View>
  );
}

/** EarlierParts lists the parts of a multistep problem answered before the one asked now, each with its answer. */
function EarlierParts(props: { parts: readonly AnsweredPart[] }) {
  return (
    <If when={props.parts.length > 0}>
      <Card>
        <Muted>{m().answeredParts}</Muted>
        <Each of={[...props.parts.entries()]}>
          {(entry) => {
            const [i, part] = entry();
            return (
              <View style={{ alignItems: "flex-start", flexDirection: "row", gap: 10 }}>
                <Text style={{ color: colors().muted, fontWeight: "600" }}>{`${i + 1}.`}</Text>
                <View style={{ flex: 1, gap: 4 }}>
                  <Rich source={tx(part.problem?.ask ?? part.problem?.prompt)} />
                  <If when={part.problem}>
                    {(problem) => (
                      <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                        <Muted>{`${m().yourAnswer}:`}</Muted>
                        <AnswerText problem={problem()} answer={part.response} />
                      </View>
                    )}
                  </If>
                </View>
                <If when={part.feedback}>{(feedback) => <Mark correct={feedback().correct} size={20} />}</If>
              </View>
            );
          }}
        </Each>
      </Card>
    </If>
  );
}

/** VerdictBody is the verdict on an answer: right or wrong, the message, the right answer and the solution, open after a wrong answer. */
function VerdictBody(props: { feedback: Feedback; problem?: ProblemView | undefined; live?: boolean }) {
  const feedback = props.feedback;
  const judged = feedback.criteria.length > 0;
  const open = signal(!feedback.correct || judged);
  const solved = !!tx(feedback.solution) || !!feedback.solutionFigure || feedback.solutionSounds.length > 0;
  return (
    <View style={{ gap: 12 }}>
      <View role="alert" style={{ alignItems: "center", flexDirection: "row", gap: 12 }}>
        <If when={props.live} else={<VerdictMark correct={feedback.correct} />}>
          <Entering motion={feedback.correct ? "popIn" : "headShake"}>
            <VerdictMark correct={feedback.correct} />
          </Entering>
        </If>
        <Text style={{ color: feedback.correct ? colors().good : colors().bad, flex: 1, fontSize: 18, fontWeight: "700" }}>
          {feedback.correct ? m().correct : m().incorrect}
        </Text>
      </View>
      <If when={feedback.message}>
        {(message) => (
          <View style={{ gap: 4 }}>
            <Rich source={tx(message())} />
            <ReadAloud text={message()} />
          </View>
        )}
      </If>
      <If when={judged}>
        <JudgedFeedback feedback={feedback} />
      </If>
      <If when={!feedback.correct && !judged ? props.problem : undefined}>
        {(problem) => (
          <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <Muted>{`${m().correctAnswer}:`}</Muted>
            <AnswerText problem={problem()} answer={feedback.answer} />
          </View>
        )}
      </If>
      <If when={solved}>
        <Disclosure label={judged ? m().modelAnswer : m().solution} open={open()} onToggle={() => open.set(!open())}>
          <View style={{ gap: 12 }}>
            <Rich source={tx(feedback.solution)} figures={feedback.solutionFigures} />
            <ReadAloud text={feedback.solution} />
            <If when={feedback.solutionFigure}>{(figure) => <FigureView figure={figure()} />}</If>
            <Sounds sounds={feedback.solutionSounds} />
          </View>
        </Disclosure>
      </If>
    </View>
  );
}

const toneOf = (feedback: Feedback | undefined) => (!feedback ? undefined : feedback.correct ? ("good" as const) : ("bad" as const));

/** AnsweredView shows a question answered earlier, read only: each part with the answer given and its verdict. */
function AnsweredView(props: { answered: AnsweredQuestion }) {
  const parts = props.answered.parts;
  const first = parts[0]?.problem;
  const multistep = parts.length > 1 || (first?.parts ?? 0) > 1;
  return (
    <Card tone={toneOf(parts.at(-1)?.feedback)}>
      <If when={props.answered.referenced}>
        <Text style={{ color: colors().warn, fontSize: 13, fontWeight: "600" }}>{m().reference}</Text>
      </If>
      <If when={multistep ? first?.scenario : undefined}>{(scenario) => <Rich source={tx(scenario())} />}</If>
      <Each of={[...parts.entries()]}>
        {(entry) => {
          const [i, part] = entry();
          return (
            <View style={{ borderColor: colors().line, borderTopWidth: i > 0 ? 1 : 0, gap: 12, paddingTop: i > 0 ? 12 : 0 }}>
              <If when={part.problem}>
                {(problem) => (
                  <View style={{ gap: 12 }}>
                    <Prompt problem={problem()} apart={multistep} />
                    <If
                      when={problem().input?.kind.case === "choice"}
                      else={
                        <View style={{ gap: 4 }}>
                          <Muted>{m().yourAnswer}</Muted>
                          <AnswerText problem={problem()} answer={part.response} />
                        </View>
                      }
                    >
                      <AnswerInput
                        problem={problem()}
                        value={part.response}
                        onChange={() => {}}
                        onSubmit={() => {}}
                        disabled
                        feedback={part.feedback}
                      />
                    </If>
                  </View>
                )}
              </If>
              <If when={part.feedback}>{(feedback) => <VerdictBody feedback={feedback()} problem={part.problem} />}</If>
            </View>
          );
        }}
      </Each>
    </Card>
  );
}

/**
 * stepPlace is where the step looked at is, for a report, as on the web: a knowledge point's explanation or worked
 * example, a question answered before, or the question asked now and, of a multistep one, its part.
 */
function stepPlace(session: Session, question: Question, looking?: StepTarget): ReportPlace {
  const base = { courseId: session.courseId, sessionId: session.id };
  if (looking?.kind === "intro") return { ...base, step: "explanation", knowledgePoint: looking.knowledgePoint };
  if (looking?.kind === "example") return { ...base, step: "example", knowledgePoint: looking.knowledgePoint };
  if (looking?.kind === "answered") return { ...base, step: "question", index: looking.index };
  const multistep = (question.problem?.parts ?? 0) > 1;
  return { ...base, step: "question", index: question.index, ...(multistep && { part: question.earlier.length }) };
}

/** PassageReport is the report of a reading task's passage, under it. */
function PassageReport(props: { session: Session }) {
  return <ReportProblem place={{ courseId: props.session.courseId, sessionId: props.session.id, step: "passage" }} />;
}

/** stepId names a step of the stream for as long as it shows, as on the web: the question asked keeps its name as it turns into its answer. */
const stepId = (t: StepTarget, asking: number): string =>
  t.kind === "intro" || t.kind === "example" ? `${t.kind}-${t.knowledgePoint}` : `question-${t.kind === "answered" ? t.index : asking}`;

/** STEP_GUESS is the height of a step gone through before it is measured, in points. */
const STEP_GUESS = 480;
/** STEP_ROOM is the room kept above a step scrolled to, under the bar. */
const STEP_ROOM = 16;
/** SETTLE_MS is how long the stream's layout stays still before a new step is scrolled to. */
const SETTLE_MS = 80;

/** PastStep is a step gone through, read only, in the stream above the step now. */
function PastStep(props: { session: Session; question: Question; target: StepTarget }) {
  const target = props.target;
  const seen =
    target.kind === "intro" || target.kind === "example" ? introOf(props.session, props.question, target.knowledgePoint) : undefined;
  const answered = target.kind === "answered" ? props.session.trail?.answered.find((a) => a.index === target.index) : undefined;
  return (
    <View style={{ gap: 12 }}>
      <If when={seen}>{(intro) => (target.kind === "intro" ? <IntroCard intro={intro()} /> : <ExampleCard intro={intro()} />)}</If>
      <If when={answered}>{(shown) => <AnsweredView answered={shown()} />}</If>
      <ReportProblem place={stepPlace(props.session, props.question, target)} />
    </View>
  );
}

/**
 * StepsFlow is a session answered a question at a time, under its bar of steps, as on the web: one stream of steps,
 * each new one added below those gone through and scrolled to, a lesson's knowledge point opening with its
 * explanation and worked example, one step each. The steps gone through stay above, read only, in a list that draws
 * only those near the view; the bar, its arrows or ← and → scroll to them, while the step now keeps what was written.
 */
function StepsFlow(props: {
  session: () => Session;
  question: () => Question;
  answered: () => Answered | undefined;
  onAnswered: OnAnswered;
  onContinue: () => void;
  onClose: () => void;
  subject: Subject | undefined;
}) {
  const asked = computed(() => `${props.question().index}:${props.question().problem?.part ?? 0}`);
  const intro = computed(() => {
    const question = props.question();
    return question.intro && question.earlier.length === 0 && !question.judging ? question.intro : undefined;
  });
  // The stage belongs to the question asked: a new question starts at its explanation where it brings one.
  const staged = signal<{ asked: string; stage: Stage } | undefined>(undefined);
  const stage = computed((): Stage => {
    const now = staged();
    return now?.asked === asked() ? now.stage : intro() ? "intro" : "question";
  });
  const groups = computed(() => {
    const session = props.session();
    const question = props.question();
    const lesson = question.lesson;
    const task = session.task?.kind;
    const pending = props.answered();
    const parts = (question.problem?.parts ?? 0) > 1 ? (question.problem?.parts ?? 1) : 1;
    return sessionSteps({
      // A By Heart session shows its steps as a review does: a segment a question, judged at once.
      // A conversation is never played here: it has a page of its own.
      kind: task?.case === "recall" ? "review" : task?.case === "conversation" || !task?.case ? "diagnostic" : task.case,
      index: question.index,
      total: task?.case === "diagnostic" ? task.value.maxQuestions : question.total,
      ...(lesson && {
        lesson: {
          knowledgePoint: lesson.knowledgePoint,
          knowledgePoints: lesson.knowledgePoints,
          streak: lesson.streak,
          needed: lesson.needed,
          practice: lesson.practice,
          pass: lesson.pass || 2,
        },
      }),
      intros: reachedIntros(session, question).map((i) => ({ knowledgePoint: i.index, example: !!i.example })),
      stage: stage(),
      answered: (session.trail?.answered ?? []).map((a) => ({
        index: a.index,
        knowledgePoint: a.knowledgePoint,
        parts: a.parts.map((p) => p.feedback?.correct),
      })),
      current: {
        parts,
        earlier: question.earlier.map((p) => p.feedback?.correct),
        ...(pending && { verdict: pending.feedback.correct }),
      },
    });
  });
  const live = computed((): StepTarget => {
    const now = stage();
    const lesson = props.question().lesson;
    return now === "question" || !lesson ? { kind: "current" } : { kind: now, knowledgePoint: lesson.knowledgePoint };
  });
  // The stream is every step that may be opened, in the bar's order: those gone through, then the one now.
  const targets = computed(() => stepTargets(groups()));
  const liveAt = computed(() =>
    Math.max(
      0,
      targets().findIndex((t) => sameTarget(t, live())),
    ),
  );
  const past = computed(() => targets().slice(0, liveAt()));
  // The step now, named so that it is drawn afresh when another takes its place, and only then.
  const now = computed(() => ({ target: live(), key: `${asked()}:${stepId(live(), props.question().index)}` }));
  const advance = () => {
    const at = stage();
    if (at === "intro") staged.set({ asked: asked(), stage: intro()?.example ? "example" : "question" });
    else if (at === "example") staged.set({ asked: asked(), stage: "question" });
  };

  let scroller: ScrollRef | undefined;
  let list: ListRef | undefined;
  let liveView: ViewRef | undefined;
  let mark: ViewRef | undefined;
  // The view's height: the step now is at least as tall, so that it can be scrolled to the top under the bar.
  const viewport = signal(0);
  // The step in view, for the bar: the step now while its top is near the top of the view, else the step gone through there.
  const inView = signal(-1);
  const looking = computed(() => targets()[inView() < 0 ? liveAt() : inView()] ?? live());
  const place = async () => {
    const [view, here, row] = await Promise.all([scroller?.measure(), liveView?.measure(), list?.measureScrollPosition()]);
    if (!view || !here) return;
    if (here.pagePosition.y - view.pagePosition.y <= view.bounds.size.height / 3) inView.set(-1);
    else inView.set(Math.min(Math.max(0, row?.index ?? 0), liveAt()));
  };
  // A new step scrolled to smoothly is scrolled to once the stream's layout is still, the step before it moved into
  // the steps above and measured: scrolled to at once, the scroll toward where it was would be turned back. On Android a
  // step shown in web views is shown at once, as soon as the stream is laid out: its pages are built while it is
  // scrolled to, and the scroll there stutters. The stream keeps following the step as the steps above it are measured,
  // until the learner scrolls or opens another step.
  let following = false;
  let smoothly = false;
  let liveTop = Number.NaN;
  let streamHeight = Number.NaN;
  // The height an explanation or worked example shown now will have among the steps gone through, its card and report
  // without its button: the list takes it for the step that leaves until it is measured there, its texts and pictures
  // drawn again. Guessed shorter, the steps above the new one would be shorter for a moment, and the new step would
  // jump up past the top of the stream before it is scrolled to.
  let shownHeight = 0;
  let buttonHeight = 0;
  const guess = signal(STEP_GUESS);
  let settle: ReturnType<typeof setTimeout> | undefined;
  const follow = () => {
    clearTimeout(settle);
    // Shown at once, the step is shown as the stream is laid out, before the steps above it are drawn again.
    if (!smoothly) {
      mark?.reveal({ vertical: "start", animated: false });
      return;
    }
    settle = setTimeout(() => {
      if (following) mark?.reveal({ vertical: "start", animated: smoothly });
    }, SETTLE_MS);
  };
  cleanup(() => clearTimeout(settle));
  let retries = 0;
  const settled = async () => {
    if (!following || retries >= 3) return;
    const [view, here] = await Promise.all([scroller?.measure(), mark?.measure()]);
    if (!view || !here || !following) return;
    if (Math.abs(here.pagePosition.y - view.pagePosition.y) <= 2) return;
    retries += 1;
    mark?.reveal({ vertical: "start", animated: smoothly });
  };
  const scrollTo = (i: number) => {
    following = false;
    clearTimeout(settle);
    inView.set(i >= liveAt() ? -1 : i);
    if (i >= liveAt()) mark?.reveal({ vertical: "start", animated: !reduceMotion() });
    else list?.scrollToIndex({ index: i, viewOffset: STEP_ROOM, animated: !reduceMotion() });
  };
  const open = (t: StepTarget | undefined) => {
    const i = t ? targets().findIndex((x) => sameTarget(x, t)) : -1;
    if (i >= 0) scrollTo(i);
  };
  const at = () => (inView() < 0 ? liveAt() : inView());
  const previous = () => (at() > 0 ? scrollTo(at() - 1) : undefined);
  const next = () => (at() < targets().length - 1 ? scrollTo(at() + 1) : undefined);
  keymap.bind("left", previous, { when: "notEditing" });
  keymap.bind("right", next, { when: "notEditing" });
  // Each new step is scrolled to: smoothly once the stream is under way, at once when it opens on a step after
  // others, and an opening first step leaves the stream at its top, the task's title in view.
  let underWay = false;
  effect(() => {
    now();
    untracked(() => {
      inView.set(-1);
      const smooth = underWay;
      underWay = true;
      following = smooth || liveAt() > 0;
      retries = 0;
      guess.set(shownHeight > 0 ? Math.max(STEP_GUESS, shownHeight - buttonHeight - 12) : STEP_GUESS);
      shownHeight = 0;
      smoothly = smooth && !reduceMotion() && !(platform.os === "android" && webPages() > 0);
      if (following) follow();
    });
  });
  // Return moves on on a keyboard, as the main button does, but never checks an answer: pressed by mistake, it would
  // judge one half written. Mod with Return checks it, in an input too.
  let answer: ((check: boolean) => void) | undefined;
  keymap.bind(
    "enter",
    () => {
      if (stage() !== "question") advance();
      else answer?.(false);
    },
    { when: "notEditing" },
  );
  keymap.bind("mod+enter", () => {
    if (stage() === "question") answer?.(true);
  });
  // Far enough down to show the math keyboard's field above it; the view stops at the end.
  const toEnd = () => setTimeout(() => scroller?.scrollTo({ y: 100_000, animated: true }), 50);
  const scenario = computed(() => {
    const problem = props.question().problem;
    return stage() === "question" && (problem?.parts ?? 0) > 1 ? problem?.scenario : undefined;
  });
  return (
    <>
      <FocusBar onClose={props.onClose}>
        <StepsBar
          groups={groups()}
          looking={looking()}
          onOpen={open}
          onPrevious={at() > 0 ? previous : undefined}
          onNext={at() < targets().length - 1 ? next : undefined}
        />
      </FocusBar>
      <If when={scenario()}>{(shown) => <ScenarioCard scenario={shown()} />}</If>
      <Scroll
        ref={(node) => (scroller = node)}
        style={{ flex: 1 }}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        // Android stretches a page pulled past its end through a layer, and its renderer crashes drawing the steps'
        // web views there: the stream, which always scrolls, stops at its ends.
        bounces={platform.os !== "android"}
        onLayout={(e) => viewport.set(e.bounds.size.height)}
        onScroll={() => void place()}
        // A scroll to a new step that came to rest short of it, the stream not yet grown as far when it was issued,
        // goes on to it.
        onScrollEnd={() => void settled()}
        onScrollDragStart={() => {
          following = false;
          clearTimeout(settle);
        }}
        scrollEventThrottle={100}
      >
        <View
          onPress={blurMathField}
          // The scroll to a new step stops where the stream ended when it was issued: when the stream grows after,
          // the new step's room below it laid out, the step is scrolled to again, or it would stop short of the top.
          onLayout={(e) => {
            const height = e.bounds.size.height;
            if (height === streamHeight) return;
            streamHeight = height;
            if (following) follow();
          }}
          style={{ alignSelf: "center", flexGrow: 1, gap: 16, maxWidth: 720, padding: 16, paddingBottom: 48, width: "100%" }}
        >
          {/* The task's title and a reading task's passage head the stream once, as on the web. */}
          <PlayerHeader session={props.session()} subject={props.subject} at={stepAt(props.session(), props.question())} />
          <If when={props.question().passage}>
            {(passage) => (
              <>
                <Card>
                  <WorkLine passage={passage()} />
                  <Illustration path={passage().illustration} />
                  <PassageListen passage={passage()} />
                  <Text style={{ color: colors().ink, fontSize: 18, lineHeight: 28 }}>{passage().body}</Text>
                </Card>
                <PassageReport session={props.session()} />
              </>
            )}
          </If>
          <List
            ref={(node) => (list = node)}
            viewport="parent"
            each={past()}
            keyExtractor={(t) => stepId(t, props.question().index)}
            estimatedItemSize={guess()}
            contentStyle={{ gap: 16 }}
          >
            {/* A row's cell is reused for other steps: what it shows is drawn afresh for each. */}
            {(item) => (
              <Each of={[item()]} key={(t) => stepId(t, props.question().index)}>
                {(target) => <PastStep session={props.session()} question={props.question()} target={target()} />}
              </Each>
            )}
          </List>
          <View
            ref={(node) => (liveView = node)}
            onLayout={(e) => {
              const top = e.bounds.origin.y;
              if (top === liveTop) return;
              liveTop = top;
              if (following) follow();
            }}
            style={{ gap: 16, minHeight: Math.max(0, viewport() - 48 - STEP_ROOM) }}
          >
            {/* Scrolled to rather than the step itself, so that a little room is left above the step under the bar. */}
            <View ref={(node) => (mark = node)} style={{ height: 1, left: 0, position: "absolute", top: -STEP_ROOM, width: 1 }} />
            <Each of={[now()]} key={(step) => step.key}>
              {(step) => {
                const target = step().target;
                const shown =
                  target.kind === "intro" || target.kind === "example"
                    ? introOf(props.session(), props.question(), target.knowledgePoint)
                    : undefined;
                if (target.kind === "current" || !shown)
                  return (
                    <QuestionFlow
                      session={props.session()}
                      question={props.question()}
                      answered={props.answered}
                      onAnswered={props.onAnswered}
                      onContinue={props.onContinue}
                      onKeyboard={toEnd}
                      onEnter={(run) => {
                        answer = run;
                      }}
                    />
                  );
                return (
                  <View style={{ gap: 12 }} onLayout={(e) => (shownHeight = e.bounds.size.height)}>
                    <Entering motion="fadeInUp">
                      {target.kind === "intro" ? <IntroCard intro={shown} /> : <ExampleCard intro={shown} />}
                    </Entering>
                    <View onLayout={(e) => (buttonHeight = e.bounds.size.height)}>
                      <Actions end>
                        <Action
                          label={target.kind === "intro" && shown.example ? m().next : m().gotIt}
                          onPress={advance}
                          after={arrowRight}
                          paddingHorizontal={24}
                        />
                      </Actions>
                    </View>
                    <ReportProblem place={stepPlace(props.session(), props.question(), target)} />
                  </View>
                );
              }}
            </Each>
          </View>
        </View>
      </Scroll>
    </>
  );
}

/** ReferenceAsk is the "?" of a review question: it says what looking at the lesson costs, and opens it on request. */
function ReferenceAsk(props: { asking: boolean; onToggle: () => void }) {
  return (
    <View
      role="button"
      accessibilityLabel={m().reference}
      accessibilityState={{ expanded: props.asking }}
      onPress={props.onToggle}
      {...pressed("plain", { shrink: true })}
      hoverStyle={{ borderColor: colors().warn }}
      style={{
        ...eased,
        alignItems: "center",
        borderColor: props.asking ? colors().warn : colors().line,
        borderRadius: 16,
        borderWidth: 1,
        height: 32,
        justifyContent: "center",
        width: 32,
      }}
    >
      <Text style={{ color: props.asking ? colors().warn : colors().muted, fontSize: 16, fontWeight: "700" }}>?</Text>
    </View>
  );
}

function QuestionFlow(props: {
  session: Session;
  question: Question;
  answered: () => Answered | undefined;
  onAnswered: OnAnswered;
  onContinue: () => void;
  /** onKeyboard brings the answer above the math keyboard as it shows. */
  onKeyboard: () => void;
  /** onEnter hands the flow's way on by Return, to the flow of steps, which binds the key: with check, it checks the answer. */
  onEnter: (run: (check: boolean) => void) => void;
}) {
  const question = props.question;
  const problem = question.problem;
  const kind = problem?.input?.kind;
  const writing = kind?.case === "writing";
  const speech = kind?.case === "speech" ? kind.value : undefined;
  const scenario = (problem?.parts ?? 0) > 1 ? problem?.scenario : undefined;
  const response = signal("");
  const busy = signal(false);
  const error = signal("");
  const asking = signal(false);
  // A review may show the lesson of the step asked; the server marks the question, which then earns part of the credit.
  const reference = signal(question.reference);
  const look = async () => {
    if (busy()) return;
    busy.set(true);
    error.set("");
    try {
      const result = await learning.openReference({ sessionId: props.session.id, index: question.index });
      const step = result.session?.step;
      if (step?.case === "question") reference.set(step.value.reference);
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  // The verdict shows in the card where the answer was given: the page stays where it is, as on the web.
  const answered = props.onAnswered;
  // timeUp sends what is written when a quiz's time runs out, even nothing, and the quiz ends.
  const send = async (skip: boolean, timeUp = false) => {
    if (writing || speech || busy() || props.answered() || (!skip && !timeUp && response().trim() === "")) return;
    busy.set(true);
    error.set("");
    try {
      const result = await learning.submitAnswer({
        sessionId: props.session.id,
        index: question.index,
        response: skip ? "" : response(),
        skip,
      });
      if (result.session && result.feedback && !skip) (result.feedback.correct ? feel.right : feel.wrong)();
      if (result.session) answered(result.feedback, result.session, skip ? "" : response(), result.item);
    } catch (e) {
      // The question was answered, or the session ended, on another device: what the session is now is shown instead.
      const now = isMovedOn(e) ? await learning.getSession({ id: props.session.id }).catch(() => undefined) : undefined;
      if (now?.session) answered(undefined, now.session, "");
      else error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const deadline = Number(question.deadline);
  if (deadline > 0) {
    const timer = setTimeout(() => void send(false, true), Math.max(0, deadline - Date.now()));
    cleanup(() => clearTimeout(timer));
  }
  props.onEnter((check) => {
    if (props.answered()) props.onContinue();
    else if (check) void send(false);
  });
  return (
    <View style={{ gap: 16 }}>
      <EarlierParts parts={question.earlier} />
      <If when={reference()}>
        {(shown) => (
          <Card tone="warn">
            <Text style={{ color: colors().warn, fontSize: 13, fontWeight: "600" }}>{m().reference}</Text>
            <Rich source={tx(shown().title)} inline bold />
            <Rich source={tx(shown().explanation)} figures={shown().figures} />
            <ReadAloud text={shown().explanation} />
            <If when={shown().figure}>{(drawn) => <FigureView figure={drawn()} />}</If>
          </Card>
        )}
      </If>
      {/* The question's card holds the answer and, once given, its verdict, as on the web. */}
      <Card tone={toneOf(props.answered()?.feedback)} padding={24} gap={24}>
        <View style={{ alignItems: "flex-start", flexDirection: "row", gap: 12 }}>
          <View style={{ flex: 1, gap: 8 }}>
            <If when={question.lesson}>
              <Text style={{ color: colors().muted, fontSize: 12, fontWeight: "500", letterSpacing: 0.6 }}>
                {m().practice.toUpperCase()}
              </Text>
            </If>
            <If when={problem}>{(shown) => <Prompt problem={shown()} answering apart={!!scenario} />}</If>
          </View>
          <If when={question.canReference && !reference() && !props.answered()}>
            <ReferenceAsk asking={asking()} onToggle={() => asking.set(!asking())} />
          </If>
        </View>
        <If when={asking() && question.canReference && !reference() && !props.answered()}>
          <View style={{ backgroundColor: colors()["warn-soft"], borderRadius: 8, gap: 8, padding: 12 }}>
            <Muted>{m().referenceNote(question.referenceCredit)}</Muted>
            <Quiet label={m().reference} disabled={busy()} onPress={() => void look()} />
          </View>
        </If>
        <If when={speech && !props.answered() ? speech : undefined}>
          {(input) => <SpeechFlow session={props.session} question={question} input={input()} onAnswered={answered} />}
        </If>
        <If when={problem && ((!writing && !speech) || props.answered()) ? problem : undefined}>
          {(shown) => (
            <AnswerInput
              problem={shown()}
              value={props.answered()?.response ?? response()}
              onChange={(value) => response.set(value)}
              onSubmit={() => void send(false)}
              onKeyboard={(height) => height > 0 && props.onKeyboard()}
              disabled={busy() || !!props.answered()}
              feedback={props.answered()?.feedback}
            />
          )}
        </If>
        <If when={error()}>
          <ErrorNote message={error()} />
        </If>
        <If when={!props.answered() && !writing && !speech}>
          <AnswerActions
            main={{ label: m().submit, onPress: () => void send(false) }}
            quiet={question.canSkip ? { label: m().dontKnow, onPress: () => void send(true) } : undefined}
            disabled={busy()}
            mainDisabled={response().trim() === ""}
          />
        </If>
        <If when={props.answered()}>
          {(shown) => (
            <View
              style={{
                borderColor: `${(shown().feedback.correct ? colors().good : colors().bad).slice(0, 7)}4d`,
                borderTopWidth: 1,
                gap: 16,
                paddingTop: 20,
              }}
            >
              <VerdictBody feedback={shown().feedback} problem={problem} live />
              {/* A By Heart asking that this answer ended shows its item whole. */}
              <If when={shown().item}>{(item) => <ItemCard item={item()} />}</If>
              {/* The way on ends the card, in the flow of its content, at its end as on the web. */}
              <Actions end>
                <Action label={m().next} onPress={props.onContinue} after={arrowRight} paddingHorizontal={24} />
              </Actions>
            </View>
          )}
        </If>
      </Card>
      <If when={writing && !props.answered()}>
        <WritingFlow session={props.session} question={question} onAnswered={answered} />
      </If>
      <ReportProblem place={stepPlace(props.session, question)} />
    </View>
  );
}

/**
 * QuizFlow is a quiz as an exam, as on the web: a numbered sheet of its questions, any of which may be opened and
 * answered or its answer changed, the time left and the count answered; nothing is judged until it is handed in, or
 * the time runs out.
 */
function QuizFlow(props: {
  session: Session;
  question: Question;
  onSession: (next: Session) => void;
  onClose: () => void;
  subject: Subject | undefined;
}) {
  const { session, question } = props;
  const slots = question.sheet?.slots ?? [];
  const here = slots[question.index];
  const final = !!here?.locked && !!here.answered;
  const response = signal(question.saved);
  const busy = signal(false);
  const error = signal("");
  let handedIn = false;
  const problem = question.problem;
  const parts = problem?.parts ?? 0;
  const partBefore = parts > 1 && (problem?.part ?? 0) < parts;
  const scenario = parts > 1 ? problem?.scenario : undefined;
  const dirty = () => !final && response().trim() !== "" && response() !== question.saved;
  const go = async (to: number | "stay" | "finish") => {
    if (busy() || handedIn) return;
    busy.set(true);
    error.set("");
    try {
      let next: Session | undefined = session;
      if (dirty()) {
        const open = typeof to === "number" && !partBefore ? to : undefined;
        next = (await learning.submitAnswer({ sessionId: session.id, index: question.index, response: response(), skip: false, open }))
          .session;
      }
      const step = next?.step;
      if (step?.case === "question" && typeof to === "number" && step.value.index !== to)
        next = (await learning.openQuestion({ sessionId: session.id, index: to })).session;
      if (to === "finish" && next?.step.case === "question") next = (await learning.finishQuiz({ sessionId: session.id })).session;
      if (to === "finish") handedIn = true;
      if (next) props.onSession(next);
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const count = slots.length;
  const answeredCount = () => slots.filter((s) => s.answered).length + (dirty() && !here?.answered ? 1 : 0);
  const onward = (() => {
    if (question.index + 1 < count) return question.index + 1;
    const open = slots.findIndex((s, i) => !s.answered && i !== question.index);
    return open >= 0 ? open : undefined;
  })();
  const save = () => void (partBefore ? go("stay") : onward !== undefined ? go(onward) : go("stay"));
  const previous = question.index > 0 ? () => void go(question.index - 1) : undefined;
  const next = question.index + 1 < count ? () => void go(question.index + 1) : undefined;
  keymap.bind("left", () => previous?.(), { when: "notEditing" });
  keymap.bind("right", () => next?.(), { when: "notEditing" });
  // Mod with Return saves the answer, in an input too; Return alone, pressed by mistake, saves nothing.
  keymap.bind("mod+enter", save);
  // The clock ticks every second; when the time runs out, what is written is saved and the quiz handed in.
  const deadline = Number(question.deadline);
  const now = signal(Date.now());
  if (deadline > 0) {
    const ticker = setInterval(() => now.set(Date.now()), 1000);
    const timer = setTimeout(() => void go("finish"), Math.max(0, deadline - Date.now()));
    cleanup(() => {
      clearInterval(ticker);
      clearTimeout(timer);
    });
  }
  const timeUp = () => deadline > 0 && now() >= deadline;
  const handIn = async () => {
    const unanswered = count - answeredCount();
    const left = deadline > 0 ? deadline - Date.now() : 0;
    const { action } = await AlertDialog.show({
      title: m().handInTitle,
      description: [
        unanswered > 0 ? m().handInUnanswered(unanswered) : m().handInAllAnswered,
        left > 0 ? m().handInTimeLeft(clock(left)) : "",
      ]
        .filter(Boolean)
        .join("\n"),
      actions: [
        { id: "stay", label: m().keepWorking, role: "cancel" },
        { id: "hand-in", label: m().handIn },
      ],
    });
    if (action === "hand-in") void go("finish");
  };
  return (
    <>
      <FocusBar onClose={props.onClose}>
        <View
          role="progressbar"
          accessibilityLabel={m().quizAnswered(answeredCount(), count)}
          accessibilityValue={{ min: 0, max: count, now: answeredCount() }}
          style={{ backgroundColor: colors().line, borderRadius: 4, height: 8, marginVertical: 6, overflow: "hidden" }}
        >
          <View
            style={{
              backgroundColor: colors().accent,
              borderRadius: 4,
              height: 8,
              width: `${count > 0 ? Math.round((answeredCount() / count) * 100) : 0}%`,
            }}
          />
        </View>
      </FocusBar>
      <If when={scenario}>{(shown) => <ScenarioCard scenario={shown()} />}</If>
      <Body>
        <PlayerHeader session={session} subject={props.subject} />
        <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ color: colors().ink, fontSize: 15, fontWeight: "600" }}>{m().quizAnswered(answeredCount(), count)}</Text>
          <If when={deadline > 0}>
            <Text
              role="timer"
              style={{
                color: deadline - now() < 60_000 ? colors().bad : colors().muted,
                fontSize: 15,
                fontVariant: ["tabular-nums"],
                fontWeight: "600",
              }}
            >
              {deadline > now() ? m().timeLeft(clock(deadline - now())) : m().timeUp}
            </Text>
          </If>
        </View>
        <View role="navigation" accessibilityLabel={m().quizNavigator} style={{ alignItems: "center", flexDirection: "row", gap: 4 }}>
          <StepArrow back label={m().previousStep} onPress={busy() ? undefined : previous} />
          <View style={{ flex: 1, flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
            <Each of={[...slots.entries()]}>
              {(entry) => {
                const [i, slot] = entry();
                const current = i === question.index;
                const done = () => slot.answered || (current && dirty());
                return (
                  <View
                    role="button"
                    accessibilityLabel={m().quizSlot(i + 1, done())}
                    accessibilityState={{ current: current ? "step" : false, disabled: busy() }}
                    onPress={() => !current && void go(i)}
                    {...(current ? {} : pressed("plain", { shrink: true }))}
                    style={{
                      ...eased,
                      alignItems: "center",
                      backgroundColor: current ? colors().accent : done() ? colors()["accent-soft"] : colors().surface,
                      borderColor: current || done() ? colors().accent : colors().line,
                      borderRadius: 10,
                      borderWidth: 2,
                      height: 40,
                      justifyContent: "center",
                      width: 40,
                    }}
                  >
                    <Text
                      style={{
                        color: current ? colors()["on-accent"] : done() ? colors().accent : colors().muted,
                        fontSize: 15,
                        fontWeight: "600",
                      }}
                    >
                      {String(i + 1)}
                    </Text>
                  </View>
                );
              }}
            </Each>
          </View>
          <StepArrow label={m().nextStep} onPress={busy() ? undefined : next} />
        </View>
        <Text style={{ color: colors().muted, fontSize: 13, textAlign: "center" }}>{m().quizNoFeedback}</Text>
        <EarlierParts parts={question.earlier} />
        <Card>
          <Muted>{m().stepQuestion(question.index + 1)}</Muted>
          <If when={problem}>
            {(shown) => (
              <View style={{ gap: 16 }}>
                <Prompt problem={shown()} answering apart={!!scenario} />
                <AnswerInput
                  problem={shown()}
                  value={response()}
                  onChange={(value) => response.set(value)}
                  onSubmit={save}
                  disabled={final || busy() || timeUp()}
                />
              </View>
            )}
          </If>
          <If when={final}>
            <Muted>{m().answerFinal}</Muted>
          </If>
          <If when={error()}>
            <ErrorNote message={error()} />
          </If>
          <Buttons
            quiet={{ label: m().handIn, onPress: () => void handIn() }}
            main={{ label: partBefore || onward === undefined ? m().saveAnswer : m().saveAndNext, onPress: save }}
            disabled={busy() || timeUp()}
            mainDisabled={!dirty() && (partBefore || onward === undefined)}
          />
        </Card>
        <ReportProblem place={stepPlace(session, question)} />
      </Body>
    </>
  );
}

/** ResultItemCard is a question of a finished task with the answer given; `report` places its report, none for a guardian. */
function ResultItemCard(props: { item: ResultItem; at: number; report?: ReportPlace | undefined }) {
  // As on the web: the question and the answers always shown, only the solution folded away.
  const open = signal(false);
  const pill = (text: string) => (
    <View style={{ backgroundColor: colors()["warn-soft"], borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 }}>
      <Text style={{ color: colors().warn, fontSize: 12, fontWeight: "500" }}>{text}</Text>
    </View>
  );
  return (
    <Card padding={24} gap={12}>
      <View style={{ alignItems: "center", flexDirection: "row", gap: 12, justifyContent: "space-between" }}>
        <Text
          style={{ color: colors().muted, flex: 1, fontSize: 14, fontWeight: "500" }}
        >{`${props.at + 1}. ${tx(props.item.title)}`}</Text>
        <View style={{ alignItems: "center", flexDirection: "row", flexShrink: 0, gap: 8 }}>
          <If when={props.item.unanswered}>{pill(m().noAnswer)}</If>
          <If when={props.item.late}>{pill(m().late)}</If>
          <If when={props.item.elapsedMs > 0n}>
            <View style={{ alignItems: "center", flexDirection: "row", gap: 4 }}>
              <Icon src={clockIcon} size={14} />
              <Text style={{ color: colors().muted, fontSize: 12, fontVariant: ["tabular-nums"] }}>
                {m().elapsed(Number(props.item.elapsedMs))}
              </Text>
            </View>
          </If>
          <Mark correct={props.item.correct} />
        </View>
      </View>
      <If when={props.item.problem}>
        {(problem) => (
          <>
            <Prompt problem={problem()} />
            <View style={{ gap: 4 }}>
              <If when={!props.item.unanswered}>
                <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  <Muted>{`${m().yourAnswer}:`}</Muted>
                  <AnswerText problem={problem()} answer={props.item.response} />
                </View>
              </If>
              <If when={!props.item.correct}>
                <View style={{ alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                  <Muted>{`${m().correctAnswer}:`}</Muted>
                  <AnswerText problem={problem()} answer={props.item.answer} />
                </View>
              </If>
            </View>
            <If when={!props.item.correct}>
              <Disclosure label={m().solution} open={open()} onToggle={() => open.set(!open())}>
                <View style={{ gap: 12 }}>
                  <Rich source={tx(props.item.solution)} figures={props.item.solutionFigures} />
                  <ReadAloud text={props.item.solution} />
                  <If when={props.item.solutionFigure}>{(figure) => <FigureView figure={figure()} />}</If>
                  <Sounds sounds={props.item.solutionSounds} />
                </View>
              </Disclosure>
            </If>
          </>
        )}
      </If>
      {/* A question never drawn, left in a quiz handed in before questions were drawn at hand-in, has nothing to report. */}
      <If when={props.item.problem ? props.report : undefined}>{(place) => <ReportProblem place={place()} />}</If>
    </Card>
  );
}

/**
 * ResultItems lists a task's answers in the order asked, as on the web, a knowledge point's title heading its answers
 * where it changes.
 */
function ResultItems(props: { items: readonly ResultItem[]; report: (item: ResultItem) => ReportPlace | undefined }) {
  return (
    <Each of={[...props.items.entries()]}>
      {(entry) => {
        const [i, item] = entry();
        const heading = item.knowledgePointTitle && props.items[i - 1]?.knowledgePoint !== item.knowledgePoint;
        return (
          <View style={{ gap: 8 }}>
            <If when={heading}>
              <View style={{ paddingHorizontal: 4, paddingTop: 8 }}>
                <Rich source={`${item.knowledgePoint + 1}. ${tx(item.knowledgePointTitle)}`} inline bold fontSize={14} />
              </View>
            </If>
            <ResultItemCard item={item} at={i} report={props.report(item)} />
          </View>
        );
      }}
    </Each>
  );
}

/** TopicLinks lists topics, each marked known (learned or assumed) or not. */
function TopicLinks(props: { links: readonly TopicLink[] }) {
  const known = (l: TopicLink) => l.status === TopicStatus.LEARNED || l.status === TopicStatus.ASSUMED || l.status === TopicStatus.DUE;
  return (
    <View style={{ gap: 4 }}>
      <Each of={[...props.links]}>
        {(l) => (
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Text style={{ color: known(l()) ? colors().good : colors().muted, fontWeight: "700" }}>{known(l()) ? "✓" : "○"}</Text>
            <Text style={{ color: colors().ink, flex: 1 }}>{tx(l().title)}</Text>
          </View>
        )}
      </Each>
    </View>
  );
}

/** ESSAY_POLL_MS is how often a submitted essay's page asks for its verdict, and ESSAY_WAIT_MS how long it keeps asking. */
const ESSAY_POLL_MS = 5_000;
const ESSAY_WAIT_MS = 10 * 60_000;

/**
 * SubmittedView shows an essay handed in and waiting for its verdict, as on the
 * web: while the screen stays open it asks every few seconds; the verdict also
 * appears on Learn, so the learner may leave.
 */
function SubmittedView(props: { session: Session; submitted: Submitted; onJudged: (next: Session) => void }) {
  const since = Date.now();
  const waiting = signal(!props.submitted.failed);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let gone = false;
  cleanup(() => {
    gone = true;
    clearTimeout(timer);
  });
  const poll = async () => {
    if (gone) return;
    try {
      const res = await learning.getJudgment({ sessionId: props.session.id, index: 0 });
      if (gone) return;
      if (!res.pending && res.session) {
        waiting.set(false);
        props.onJudged(res.session);
        return;
      }
    } catch {
      // The verdict is asked for again; it is also kept for the Learn tab.
    }
    if (Date.now() - since < ESSAY_WAIT_MS) timer = setTimeout(() => void poll(), ESSAY_POLL_MS);
    else waiting.set(false);
  };
  if (waiting()) timer = setTimeout(() => void poll(), 0);
  return (
    <Body>
      <Card>
        <Text style={{ color: colors().ink, fontSize: 22, fontWeight: "700" }}>{m().essaySubmittedTitle}</Text>
        <Muted>{props.submitted.failed ? m().essayFailed : m().essaySubmitted}</Muted>
        <If when={waiting()}>
          <Muted>{m().judging}</Muted>
        </If>
      </Card>
      <Card>
        <Text style={{ color: colors().ink, fontSize: 16, lineHeight: 24 }}>{props.submitted.response}</Text>
      </Card>
      <Actions>
        <Action label={m().backToDashboard} onPress={() => nav.pop()} />
      </Actions>
    </Body>
  );
}

/** EssayVerdict shows the verdict on an essay with the text it judged and a model essay. */
function EssayVerdict(props: { feedback: Feedback; item: ResultItem }) {
  const shown = signal(false);
  return (
    <>
      <If when={props.item.problem}>
        {(problem) => (
          <Card>
            <Prompt problem={problem()} />
          </Card>
        )}
      </If>
      <Card>
        <Text style={{ color: colors().ink, fontSize: 18, fontWeight: "700" }}>{m().essayVerdict}</Text>
        <Text style={{ color: colors().ink, fontSize: 16, lineHeight: 24 }}>{props.item.response}</Text>
        <JudgedFeedback feedback={props.feedback} />
        <If when={props.feedback.answer}>
          <If when={shown()} else={<Quiet label={m().modelAnswer} onPress={() => shown.set(true)} />}>
            <Muted>{m().modelAnswer}</Muted>
            <Text style={{ color: colors().ink, fontSize: 16, lineHeight: 24 }}>{props.feedback.answer}</Text>
          </If>
        </If>
      </Card>
    </>
  );
}

/** COUNT_MS is how long the XP earned takes to count up on a result. */
const COUNT_MS = 900;

/** countUp is a number that rises from 0 to `target` as the page opens, easing out; at once when the system asks for less motion. */
function countUp(target: number): () => number {
  const shown = signal(reduceMotion() ? target : 0);
  if (!reduceMotion() && target !== 0) {
    const from = Date.now();
    const timer = setInterval(() => {
      const t = Math.min(1, (Date.now() - from) / COUNT_MS);
      shown.set(Math.round(target * (1 - (1 - t) ** 3)));
      if (t >= 1) clearInterval(timer);
    }, 16);
    cleanup(() => clearInterval(timer));
  }
  return shown;
}

/** ResultTile is one figure of a result in its own box, as on the web: the score beside its ring, or the XP earned. */
function ResultTile(props: { children: JSX.Element }) {
  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: colors().page,
        borderColor: colors().line,
        borderRadius: 12,
        borderWidth: 1,
        flexBasis: 0,
        flexDirection: "row",
        flexGrow: 1,
        gap: 12,
        minWidth: 140,
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}
    >
      {props.children}
    </View>
  );
}

/** Note is a short line under a result, centred and kept to a readable width, as on the web. */
function Note(props: { children: JSX.Element }) {
  return (
    <View style={{ alignSelf: "center", maxWidth: 512 }}>
      <Text style={{ color: colors().muted, fontSize: 14, textAlign: "center" }}>{props.children}</Text>
    </View>
  );
}

/**
 * ResultView sums a task up. Fresh, just finished in this visit, it greets the learner with a motion and XP that counts
 * up; opened again later, by the learner or a guardian, it shows the same still, since the motion is feedback on
 * having just finished. A guardian reads it with no way on into the learner's next task, only back.
 */
function ResultView(props: {
  session: Session;
  result: Result;
  subject: Subject | undefined;
  fresh: boolean;
  guardian: boolean;
  learnerId?: string;
}) {
  const { result } = props;
  if (props.fresh) feel.done();
  const kind = props.session.task?.kind.case;
  const task = props.session.task?.kind;
  // A quiz with misses, not a retake, is followed by their reviews.
  const quizMissed = task?.case === "quiz" && !task.value.retake && result.correct < result.asked + result.unanswered;
  // A By Heart session is scored by its items, each counted once, not by the returns of a miss.
  const outcome = kind === "recall" ? result.recall : undefined;
  const headline =
    kind === "diagnostic"
      ? m().placedResult(result.placed)
      : kind === "recall"
        ? outcome && outcome.session > 0
          ? m().byHeartRoundDone
          : m().byHeartDone
        : kind === "lesson" && result.passed
          ? m().lessonPassed
          : result.passed
            ? m().passed
            : m().failed;
  const itemPlace = (item: ResultItem): ReportPlace => ({
    courseId: props.session.courseId,
    sessionId: props.session.id,
    step: "question",
    index: item.question,
    ...(item.part !== undefined && { part: item.part }),
  });
  // As on the web, the way on leads back to the subject's learn page, which offers what comes next.
  const onward = () => nav.pop();
  keymap.bind("enter", onward, { when: "notEditing" });
  const total = outcome ? outcome.graded : result.asked + result.unanswered;
  const correct = outcome ? outcome.right : result.correct;
  const passed = result.passed;
  const xp = props.fresh ? countUp(result.xp) : () => result.xp;
  return (
    <Body>
      <PlayerHeader session={props.session} subject={props.subject} />
      {/* The result card, centred as on the web, with the way on at its foot. */}
      <Card padding={24} gap={20}>
        <View style={{ alignItems: "center", gap: 20, paddingVertical: 8 }}>
          <Entering motion={props.fresh ? "popIn" : "fadeInUp"}>
            <View
              style={{
                alignItems: "center",
                backgroundColor: passed ? colors()["good-soft"] : colors()["warn-soft"],
                borderRadius: 40,
                height: 80,
                justifyContent: "center",
                width: 80,
              }}
            >
              <Icon src={passed ? checkCircle : lightbulb} size={46} color={passed ? colors().good : colors().warn} />
            </View>
          </Entering>
          <Text style={{ color: colors().ink, fontSize: 24, fontWeight: "600", textAlign: "center" }}>{headline}</Text>
          <If when={(kind !== "diagnostic" && total > 0) || result.xp !== 0}>
            <View
              style={{ alignSelf: "stretch", flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "center", maxWidth: 448 }}
            >
              <If when={kind !== "diagnostic" && total > 0}>
                <ResultTile>
                  <Ring share={correct / total} size={44} color={colors().accent}>
                    <Text style={{ color: colors().ink, fontSize: 10, fontVariant: ["tabular-nums"], fontWeight: "600" }}>
                      {`${Math.round((correct / total) * 100)}%`}
                    </Text>
                  </Ring>
                  <Text style={{ color: colors().ink, flex: 1, fontSize: 14, fontWeight: "500" }}>
                    {outcome ? m().byHeartScore(correct, total) : m().score(correct, total)}
                  </Text>
                </ResultTile>
              </If>
              <If when={result.xp !== 0}>
                <ResultTile>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text
                      style={{
                        color: result.xp > 0 ? colors().accent : colors().bad,
                        fontSize: 24,
                        fontVariant: ["tabular-nums"],
                        fontWeight: "600",
                      }}
                    >
                      {result.xp > 0 ? m().earned(xp()) : m().lostXp(xp())}
                    </Text>
                    <If when={result.fullXp > 0}>
                      <Text style={{ color: colors().muted, fontSize: 12 }}>
                        {result.xp > result.fullXp
                          ? m().perfectBonus(result.fullXp, result.xp - result.fullXp)
                          : m().earnedOf(result.xp, result.fullXp)}
                      </Text>
                    </If>
                  </View>
                </ResultTile>
              </If>
            </View>
          </If>
          <If when={result.blownOff}>
            <View
              role="alert"
              style={{
                alignSelf: "stretch",
                backgroundColor: colors()["warn-soft"],
                borderColor: `${colors().warn.slice(0, 7)}66`,
                borderRadius: 12,
                borderWidth: 1,
                gap: 4,
                paddingHorizontal: 16,
                paddingVertical: 12,
              }}
            >
              <Text style={{ color: colors().ink, fontSize: 14, fontWeight: "500" }}>{m().blownOffTitle}</Text>
              <Muted>{result.xp < 0 ? m().blownOffLost : m().blownOffWarn}</Muted>
            </View>
          </If>
          <If when={kind === "lesson" && !result.passed && !result.blownOff}>
            <Note>{m().lessonFailed}</Note>
          </If>
          <If when={kind === "review" && !result.passed && !result.blownOff}>
            <Note>{m().reviewFailed}</Note>
          </If>
          <If when={result.unanswered > 0}>
            <Note>{m().unanswered(result.unanswered)}</Note>
          </If>
          <If when={quizMissed}>
            <Note>{m().quizFollowUps}</Note>
          </If>
          <If when={outcome}>{(o) => <RecallNext courseId={props.session.courseId} outcome={o()} guardian={props.guardian} />}</If>
          <View style={{ paddingTop: 4 }}>
            <If
              when={props.guardian}
              else={<Action label={m().continueLearning} onPress={onward} after={arrowRight} paddingHorizontal={32} />}
            >
              <Quiet label={m().backToLearner} onPress={() => nav.pop()} before={arrowLeft} />
            </If>
          </View>
        </View>
      </Card>
      <If when={outcome}>{(o) => <RecallReviews reviews={o().reviews} />}</If>
      <If when={outcome}>
        {(o) => (
          <RecallMissed courseId={props.session.courseId} items={o().missed} {...(props.learnerId && { learnerId: props.learnerId })} />
        )}
      </If>
      <If when={result.remedial.length > 0}>
        <Card tone="warn">
          <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "700" }}>{m().remedialTitle}</Text>
          <Muted>{m().remedialBody}</Muted>
          <TopicLinks links={result.remedial} />
        </Card>
      </If>
      <If when={result.prerequisites.length > 0}>
        <Card>
          <Muted>{m().buildsOn}</Muted>
          <TopicLinks links={result.prerequisites} />
        </Card>
      </If>
      <If when={result.passage}>
        {(passage) => (
          <Card>
            <WorkLine passage={passage()} />
            <Illustration path={passage().illustration} />
            <PassageListen passage={passage()} />
            <Text style={{ color: colors().ink, fontSize: 18, lineHeight: 28 }}>{passage().body}</Text>
          </Card>
        )}
      </If>
      <If when={result.passage && !props.guardian}>
        <PassageReport session={props.session} />
      </If>
      <If
        when={result.feedback && result.items[0] ? { feedback: result.feedback, item: result.items[0] } : undefined}
        else={<ResultItems items={result.items} report={(item) => (props.guardian ? undefined : itemPlace(item))} />}
      >
        {(essay) => <EssayVerdict feedback={essay().feedback} item={essay().item} />}
      </If>
    </Body>
  );
}

/**
 * Player runs a session in focus: no navigation, a bar with the way out and the
 * steps, and the step's actions where its content ends. Lessons step through knowledge
 * points (explanation, worked example, practice with feedback); reviews give
 * feedback per answer; the diagnostic gives none until the end, and a quiz is
 * answered as an exam, in any order, and judged once handed in.
 */
/** WorkLine names the whole work a passage is a part of, with its author, when it appeared and which part this is. */
/**
 * PassageListen offers a passage read aloud: its recording in a player that can pause and seek, with the recording's
 * accent when it is not the usual one, or, without one, a button for the device to read it.
 */
function PassageListen(props: { passage: Passage }) {
  return (
    <If
      when={props.passage.audio}
      else={<If when={props.passage.speak}>{(speak) => <ReadAloud text={spokenPassage(props.passage.body, speak())} />}</If>}
    >
      {(path) => <Listen path={path()} accent={tx(props.passage.accent)} />}
    </If>
  );
}

function WorkLine(props: { passage: Passage }) {
  return (
    <If when={props.passage.work}>
      {(work) => <Muted>{m().workPart(tx(work().title), tx(work().author), tx(work().published), work().part, work().parts)}</Muted>}
    </If>
  );
}

/** Player runs a session; with learnerId, a guardian reads a learner's finished task, a diagnostic with its questions listed. */
export function Player(props: { sessionId: string; learnerId?: string }) {
  const loaded = resource(({ signal: abort }) =>
    learning.getSession({ id: props.sessionId, learnerId: props.learnerId ?? "" }, { signal: abort }),
  );
  // The session as of the last answer; feedback is shown before moving on to it.
  const latest = signal<Session | undefined>(undefined);
  const answered = signal<Answered | undefined>(undefined);
  const session = computed(() => latest() ?? loaded()?.session);
  // The subject's mark heads each step; the place is the tabs' own, read once more at most.
  const { place } = usePlace(() => true);
  const subject = computed(() => {
    const here = place();
    const course = here?.data.list.courses.find((c) => c.id === session()?.courseId);
    return here?.subjects.find((s) => s.id === course?.subjectId);
  });
  const title = computed(() => {
    const current = session();
    return current ? taskLabel(current) : "";
  });
  // The question asked now; its steps run in one stream.
  const steps = computed(() => {
    const current = session();
    return current?.step.case === "question" ? [current] : [];
  });
  // Work is kept on the server after every answer, so leaving loses nothing; it is asked only to catch a slip.
  const leave = async () => {
    if (session()?.step.case === "result" || session()?.step.case === "submitted" || !session()) {
      nav.pop();
      return;
    }
    const { action } = await AlertDialog.show({
      title: m().leaveTitle,
      description: m().leaveBody,
      actions: [
        { id: "stay", label: m().keepGoing, role: "cancel" },
        { id: "leave", label: m().leave, role: "destructive" },
      ],
    });
    if (action === "leave") nav.pop();
  };
  keymap.bind("escape", () => void leave());
  return (
    <NavPage
      headerStyle={headerStyle()}
      title={title()}
      headerVisible={false}
      popOnBack={false}
      onBackPress={() => void leave()}
      statusBar={{ foreground: "auto" }}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: colors().page,
          // The math keyboard, like the system's, keeps the step's actions in sight above it.
          paddingBottom: mathKeyboardHeight() > 0 ? mathKeyboardHeight() : "env(keyboard-inset-height)",
        }}
      >
        {/* A question's flow draws its own bar, with its steps; the rest have the way out and the task's name. */}
        <If when={session()?.step.case !== "question"}>
          <FocusBar label={title()} onClose={() => void leave()} />
        </If>
        <Loaded rpc={loaded}>
          {() => (
            <View style={{ flex: 1 }}>
              {/* A quiz's sheet is made anew for each question, and when its answer is saved; the stream of steps stays, its steps added below. */}
              <Each
                of={steps()}
                key={(current) => {
                  const q = current.step.case === "question" ? current.step.value : undefined;
                  return q?.sheet ? `${q.index}:${q.problem?.part ?? 0}:${q.saved}` : "steps";
                }}
              >
                {(current) => {
                  const question = current().step.value as Question;
                  return (
                    <If
                      when={question.sheet}
                      else={
                        <StepsFlow
                          session={current}
                          question={() => current().step.value as Question}
                          answered={answered}
                          onAnswered={(feedback, next, response, item) => {
                            if (feedback) answered.set({ feedback, next, response, ...(item && { item }) });
                            else latest.set(next);
                          }}
                          onContinue={() => {
                            latest.set(answered()?.next);
                            answered.set(undefined);
                          }}
                          onClose={() => void leave()}
                          subject={subject()}
                        />
                      }
                    >
                      <QuizFlow
                        session={current()}
                        question={question}
                        onSession={(next) => latest.set(next)}
                        onClose={() => void leave()}
                        subject={subject()}
                      />
                    </If>
                  );
                }}
              </Each>
              <If when={session()?.step.case === "submitted" ? (session()?.step.value as Submitted) : undefined}>
                {(submitted) => (
                  <SubmittedView session={session() as Session} submitted={submitted()} onJudged={(next) => latest.set(next)} />
                )}
              </If>
              <If when={session()?.step.case === "result" ? (session()?.step.value as Result) : undefined}>
                {(result) => (
                  // A result reached by an answer in this visit is fresh; one the page opened on was finished before.
                  <ResultView
                    session={session() as Session}
                    result={result()}
                    subject={subject()}
                    fresh={latest() !== undefined}
                    guardian={!!props.learnerId}
                    {...(props.learnerId && { learnerId: props.learnerId })}
                  />
                )}
              </If>
            </View>
          )}
        </Loaded>
        <MathKeyboard />
      </View>
    </NavPage>
  );
}

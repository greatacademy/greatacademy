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
  type Session,
  type Submitted,
  type TopicLink,
  TopicStatus,
} from "@ga/proto/learning/v1/learning_pb";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Circle,
  Clock,
  Lightbulb,
  Lock,
  PaperPlaneTilt,
  Question as QuestionMark,
  X,
  XCircle,
} from "@phosphor-icons/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

import { AnswerInput, checkedByKey } from "../../components/AnswerInput.tsx";
import { RecallMissed, RecallNext, RecallReviews } from "../../components/ByHeartItems.tsx";
import { CalculatorButton, CalculatorPanel, useCalculatorState } from "../../components/CalculatorPanel.tsx";
import { CaptionedFigure, Explanation, FigureView } from "../../components/Figure.tsx";
import { ItemCard } from "../../components/ItemCard.tsx";
import { TopicIntro } from "../../components/LessonStep.tsx";
import { LoadError } from "../../components/LoadError.tsx";
import { Markdown } from "../../components/Markdown.tsx";
import { PassageCard } from "../../components/PassageCard.tsx";
import { AnswerText, ProblemPrompt } from "../../components/Problem.tsx";
import { ReferencesButton, ReferencesPanel, useReferences } from "../../components/ReferencesPanel.tsx";
import { type ReportPlace, ReportProblem } from "../../components/ReportProblem.tsx";
import { ReadAloud, Sounds } from "../../components/Sounds.tsx";
import { SpeechFlow } from "../../components/SpeechFlow.tsx";
import { StepsBar } from "../../components/StepsBar.tsx";
import { TaskKindChip } from "../../components/TaskCard.tsx";
import { Burst, Button, buttonClass, Card, ErrorNote, Ring, Spinner, useCountUp } from "../../components/ui.tsx";
import { JudgedFeedback, WritingFlow } from "../../components/WritingFlow.tsx";
import { stepsBack } from "../../lib/back.ts";
import { useRequireSession } from "../../lib/hooks.ts";
import { useI18n } from "../../lib/i18n.tsx";
import { checkKey, checkKeyLabel, skipKey, skipKeyLabel } from "../../lib/keys.ts";
import { catalog, isMovedOn, learning } from "../../lib/rpc.ts";
import { SubjectMark, useShowSubject, useSubjectOfCourse } from "../../lib/subject.tsx";

/** SessionSearch names, for a guardian, the learner whose finished task is opened. */
type SessionSearch = { learner?: string };

export const Route = createFileRoute("/session/$sessionId")({
  component: Player,
  validateSearch: (s: Record<string, unknown>): SessionSearch => (typeof s.learner === "string" ? { learner: s.learner } : {}),
});

/** useNow is the time, updated every second while ticking. */
function useNow(ticking: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [ticking]);
  return now;
}

/** clock formats a number of milliseconds as minutes and seconds. */
function clock(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Countdown shows the time left before a quiz's deadline, warning in its last minute. */
function Countdown({ deadline }: { deadline: number }) {
  const { m } = useI18n();
  const now = useNow(true);
  const left = deadline - now;
  return (
    <span role="timer" className={`tabular-nums ${left <= 60_000 ? "font-medium text-bad" : ""}`}>
      {left > 0 ? m.timeLeft(clock(left)) : m.timeUp}
    </span>
  );
}

/** editing is true when a key goes to a field being typed in, which keeps the arrow keys. */
function editing(e: KeyboardEvent): boolean {
  const el = e.target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "MATH-FIELD" || el.isContentEditable;
}

/** useArrowKeys moves back and on with ← and →, except while typing or with a modifier held. */
function useArrowKeys(onPrevious: (() => void) | undefined, onNext: (() => void) | undefined) {
  const keys = useRef({ onPrevious, onNext });
  keys.current = { onPrevious, onNext };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || editing(e)) return;
      const go = e.key === "ArrowLeft" ? keys.current.onPrevious : e.key === "ArrowRight" ? keys.current.onNext : undefined;
      if (!go) return;
      e.preventDefault();
      go();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

/** Pending is an answer judged at once, shown with its verdict before the session moves on. */
interface Pending {
  feedback: Feedback;
  next: Session;
  response: string;
  /** item is, in a By Heart session, the item whose asking this answer ended, shown whole with the verdict. */
  item?: ItemView;
}

/**
 * Player runs a session: lessons step through knowledge points (explanation, worked example, practice with
 * feedback) and reviews give feedback per answer, both with a bar of steps to look back along; quizzes are answered
 * in any order and handed in; the diagnostic gives no feedback until the end.
 */
function Player() {
  const { sessionId } = Route.useParams();
  // A guardian opens a learner's finished task read-only, and goes back to the learner's page.
  const { learner } = Route.useSearch();
  const { m } = useI18n();
  const qc = useQueryClient();
  const auth = useRequireSession();
  // The key is shared with what keeps the session as it moves on, so that coming back shows it as it is now.
  const queryKey = ["session", sessionId, learner ?? ""];
  const loaded = useQuery({
    queryKey,
    queryFn: () => learning.getSession({ id: sessionId, learnerId: learner ?? "" }),
    enabled: !!auth,
    staleTime: Number.POSITIVE_INFINITY,
  });
  // The session as of the last answer; feedback is shown before moving on to it.
  const [session, setSession] = useState<Session>();
  const [pending, setPending] = useState<Pending>();
  // A result reached by the answer just given is celebrated; one opened later, from the history or by a guardian, is not.
  const [fresh, setFresh] = useState(false);

  useEffect(() => {
    if (loaded.data?.session && !session) setSession(loaded.data.session);
  }, [loaded.data, session]);
  const subject = useSubjectOfCourse(session?.courseId);
  useShowSubject(subject?.id);
  // The references and the calculator the course offers open beside a question, one at a time, from the bar's buttons.
  const references = useReferences(session?.courseId).data ?? [];
  const calculator = useQuery({
    queryKey: ["course", session?.courseId],
    queryFn: () => catalog.getCourse({ courseId: session?.courseId ?? "" }),
    enabled: !!session?.courseId,
    select: (r) => r.course?.calculator ?? "",
  }).data;
  const [calculating, setCalculating] = useCalculatorState();
  const [aside, setAside] = useState<Aside>();
  const toggleAside = useCallback((which: Aside) => setAside((a) => (a === which ? undefined : which)), []);
  const closeAside = useCallback(() => setAside(undefined), []);
  // A finished task's result, or an essay handed in, opens at its top, its headline in view.
  const ending = session?.step.case === "result" || session?.step.case === "submitted";
  useEffect(() => {
    if (ending) window.scrollTo({ top: 0 });
  }, [ending]);

  if (!auth || loaded.isPending || !session || !subject) {
    return loaded.isError ? <LoadError error={loaded.error} onRetry={() => loaded.refetch()} /> : <Spinner label={m.preparingTask} />;
  }
  // The cached session follows the answers, so that coming back to the page shows where the session is, not where it began.
  const keep = (next: Session) => qc.setQueryData(queryKey, (old: typeof loaded.data) => old && { ...old, session: next });
  const moveTo = (next: Session) => {
    keep(next);
    if (next.step.case === "result") {
      setFresh(true);
      void qc.invalidateQueries({ queryKey: ["dashboard", session.courseId] });
      void qc.invalidateQueries({ queryKey: ["progress", session.courseId] });
      void qc.invalidateQueries({ queryKey: ["profile"] });
    }
    setSession(next);
  };
  const question = session.step.case === "question" ? session.step.value : undefined;
  const key = question ? `${session.id}:${question.index}:${question.problem?.part ?? 0}` : session.id;
  const header = <PlayerHeader session={session} subject={subject} />;
  const offered: Aside[] = question
    ? [...(references.length > 0 ? ["references" as const] : []), ...(calculator ? ["calculator" as const] : [])]
    : [];
  const asides = offered.length > 0 ? { offered, open: aside, toggle: toggleAside } : null;
  return (
    <div data-subject={subject.id} className="mx-auto max-w-3xl">
      <AsideContext.Provider value={asides}>
        {session.step.case === "result" ? (
          <div className="space-y-6">
            <SessionBar subject={subject} learner={learner} />
            {header}
            <ResultView session={session} result={session.step.value} learner={learner} fresh={fresh} />
          </div>
        ) : session.step.case === "submitted" ? (
          <div className="space-y-6">
            <SessionBar subject={subject} />
            {header}
            <SubmittedView session={session} submitted={session.step.value} onJudged={moveTo} />
          </div>
        ) : question?.sheet ? (
          <QuizFlow key={key} session={session} subject={subject} header={header} question={question} onSession={moveTo} />
        ) : question ? (
          <StepsFlow
            key={session.id}
            session={session}
            subject={subject}
            header={header}
            question={question}
            pending={pending}
            onAnswered={(feedback, next, response, item) => {
              keep(next);
              if (feedback) setPending({ feedback, next, response, ...(item && { item }) });
              else moveTo(next);
            }}
            onContinue={() => {
              if (!pending) return;
              moveTo(pending.next);
              setPending(undefined);
            }}
          />
        ) : null}
      </AsideContext.Provider>
      {asides?.open === "references" && asides.offered.includes("references") && (
        <ReferencesPanel references={references} onClose={closeAside} />
      )}
      {asides?.open === "calculator" && asides.offered.includes("calculator") && (
        <CalculatorPanel state={calculating} setState={setCalculating} onClose={closeAside} />
      )}
    </div>
  );
}

/** Aside is a panel a session opens beside a question: the course's references or its calculator. */
type Aside = "references" | "calculator";

/** AsideContext lets a session's bar open the panels the course offers beside a question; null when it offers none. */
const AsideContext = createContext<{ offered: readonly Aside[]; open: Aside | undefined; toggle(which: Aside): void } | null>(null);

function taskTitle(
  session: Session,
  m: ReturnType<typeof useI18n>["m"],
  tx: ReturnType<typeof useI18n>["tx"],
): { label: string; title: ReactNode } {
  const k = session.task?.kind;
  switch (k?.case) {
    case "lesson":
      return { label: m.lesson, title: <Markdown source={tx(k.value.title)} inline /> };
    case "review":
      return { label: m.review, title: <Markdown source={tx(k.value.title)} inline /> };
    case "reading":
      return { label: m.reading, title: <Markdown source={tx(k.value.title)} inline /> };
    case "quiz":
      return { label: m.quiz, title: k.value.retake ? m.quizRetake : m.quiz };
    case "recall":
      return { label: m.byHeart, title: m.byHeart };
    default:
      return { label: m.diagnostic, title: k?.case === "diagnostic" && k.value.supplemental ? m.supplemental : m.diagnostic };
  }
}

/** BackTarget is where a way out of a session leads: the subject's dashboard, or a guardian's page of the learner. */
type BackTarget = { to: "/$subject"; params: { subject: string } } | { to: "/guardian/$learnerId"; params: { learnerId: string } };

/**
 * BackLink leads out of a session to its target: back through history when the target is the page the session was
 * opened from, before any sessions that followed it, so the page comes back scrolled as it was; ahead to it otherwise.
 * With `anywhere`, the page the session was opened from is the way back whatever it is, as By Heart's page or the
 * history; the target is then only for a session opened on its own.
 */
function BackLink({
  children,
  className,
  title,
  "aria-label": label,
  anywhere,
  ...target
}: BackTarget & { children: ReactNode; className: string; title?: string; "aria-label"?: string; anywhere?: boolean }) {
  const router = useRouter();
  const path = target.to === "/$subject" ? `/${target.params.subject}` : `/guardian/${target.params.learnerId}`;
  return (
    <Link
      {...target}
      className={className}
      title={title}
      aria-label={label}
      onClick={(e) => {
        const steps = stepsBack(router, anywhere ? undefined : path);
        if (steps === undefined || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        router.history.go(-steps);
      }}
    >
      {children}
    </Link>
  );
}

/**
 * SessionBar is the bar a session keeps at the top of the screen in place of the site's header, so that nothing else
 * calls while a task is under way: the way out to the page it was opened from, and the session's progress, which stays
 * in view.
 */
function SessionBar({ subject, learner, children }: { subject: Subject; learner?: string; children?: ReactNode }) {
  const { m, tx } = useI18n();
  const leave = m.leaveTask(tx(subject.title));
  const asides = useContext(AsideContext);
  const look = "flex size-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-line/60 hover:text-ink";
  return (
    <div className="sticky top-0 z-20 -mx-4 flex min-h-14 items-center gap-2 border-b border-line/70 bg-page/90 px-4 py-2 backdrop-blur sm:gap-3">
      {learner ? (
        <BackLink to="/guardian/$learnerId" params={{ learnerId: learner }} anywhere aria-label={leave} title={leave} className={look}>
          <X size={20} weight="bold" />
        </BackLink>
      ) : (
        <BackLink to="/$subject" params={{ subject: subject.id }} anywhere aria-label={leave} title={leave} className={look}>
          <X size={20} weight="bold" />
        </BackLink>
      )}
      <div className="min-w-0 flex-1">{children}</div>
      {asides?.offered.includes("references") && (
        <ReferencesButton open={asides.open === "references"} onToggle={() => asides.toggle("references")} />
      )}
      {asides?.offered.includes("calculator") && (
        <CalculatorButton open={asides.open === "calculator"} onToggle={() => asides.toggle("calculator")} />
      )}
    </div>
  );
}

function PlayerHeader({ session, subject }: { session: Session; subject: Subject }) {
  const { m, tx } = useI18n();
  const { label, title } = taskTitle(session, m, tx);
  const q = session.step.case === "question" ? session.step.value : undefined;
  const lesson = q?.lesson;
  return (
    <div className="space-y-2 pt-2">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <SubjectMark subject={subject} size={22} />
        <TaskKindChip kind={session.task?.kind.case ?? "diagnostic"} label={label} />
        {q && !q.sheet && (
          <span className="tabular-nums">
            {q.recall
              ? `${m.byHeartStep(q.recall.step + 1, q.recall.steps)} · ${
                  q.recall.again
                    ? m.byHeartAgain
                    : q.recall.face === ItemFace.RECOGNIZE
                      ? m.faceRecognize
                      : q.recall.face === ItemFace.PRODUCE
                        ? m.faceProduce
                        : m.faceRecall
                }`
              : lesson
                ? m.step(lesson.knowledgePoint + 1, lesson.knowledgePoints)
                : session.task?.kind.case === "diagnostic"
                  ? m.questionUpTo(q.index + 1, session.task.kind.value.maxQuestions)
                  : m.question(q.index + 1, q.total)}
          </span>
        )}
      </div>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
    </div>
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

/**
 * stepId names a step of the stream, for its key and its element. A question keeps its name, `asking` being the one
 * asked now, as it turns into its answer: the list keeps the step's place and size rather than taking it for a new step.
 */
const stepId = (t: StepTarget, asking: number): string =>
  t.kind === "intro" || t.kind === "example" ? `${t.kind}-${t.knowledgePoint}` : `question-${t.kind === "answered" ? t.index : asking}`;

/** BAR_ROOM is the room the session's bar takes at the top of the window: a step scrolled to starts below it. */
const BAR_ROOM = 80;

/** STEP_GUESS is the height a step is taken to have until it has been drawn and measured. */
const STEP_GUESS = 560;

/** STEP_GAP is the room between two steps of the stream. */
const STEP_GAP = 40;

/**
 * StepsFlow is a session answered a question at a time, laid out as one page that grows downward: the explanations,
 * worked examples and questions gone through stay in place, read only, and each new step is laid below them and
 * scrolled to smoothly, so that the learner may scroll back up to anything seen. Only the steps near the window are
 * drawn, as a virtual list measured step by step, so that a long session stays light. The bar of steps stays at the
 * top; it rings the step in view, and its segments, its arrows and ← and → scroll to a step.
 */
function StepsFlow({
  session,
  subject,
  header,
  question,
  pending,
  onAnswered,
  onContinue,
}: {
  session: Session;
  subject: Subject;
  header: ReactNode;
  question: Question;
  pending?: Pending;
  onAnswered(feedback: Feedback | undefined, next: Session, response: string, item?: ItemView): void;
  onContinue(): void;
}) {
  const { m } = useI18n();
  const lesson = question.lesson;
  const intro = question.intro && question.earlier.length === 0 ? question.intro : undefined;
  // The stage belongs to the question asked: a new question starts at its explanation where it brings one.
  const asked = `${question.index}:${question.problem?.part ?? 0}`;
  const [staged, setStaged] = useState<{ asked: string; stage: Stage }>();
  const stage: Stage = staged?.asked === asked ? staged.stage : intro ? "intro" : "question";
  const setStage = (next: Stage) => setStaged({ asked, stage: next });
  const task = session.task?.kind;
  // A By Heart session shows its steps as a review does: a segment a question, judged at once.
  // A conversation never runs as a session; it is had on its own page.
  const kind = task?.case === "recall" ? "review" : task?.case === "conversation" || !task?.case ? "diagnostic" : task.case;
  const parts = (question.problem?.parts ?? 0) > 1 ? (question.problem?.parts ?? 1) : 1;
  const groups = sessionSteps({
    kind,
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
    stage,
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
  const live: StepTarget = stage === "question" || !lesson ? { kind: "current" } : { kind: stage, knowledgePoint: lesson.knowledgePoint };
  // The stream is every step that may be opened, in the bar's order: those gone through, then the one now.
  const targets = stepTargets(groups);
  const liveAt = Math.max(
    0,
    targets.findIndex((t) => sameTarget(t, live)),
  );
  const stream = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: the stream moves down when what is above it changes
  useLayoutEffect(() => {
    const el = stream.current;
    if (el) setTop(el.getBoundingClientRect().top + window.scrollY);
  }, [question.passage, header]);
  const list = useWindowVirtualizer({
    count: targets.length,
    estimateSize: () => STEP_GUESS,
    getItemKey: (i) => (targets[i] ? stepId(targets[i], question.index) : i),
    overscan: 2,
    gap: STEP_GAP,
    scrollMargin: top,
    scrollPaddingStart: BAR_ROOM,
  });
  // steering is the step the page is being carried to, smoothly or at once, and the offset last aimed at; it lasts
  // until the page rests there or the learner scrolls themselves.
  const steering = useRef<{ index: number; aim: number; smooth: boolean } | null>(null);
  // A step above the window that changes size moves the page with it, so what is in view stays put; the step now
  // only grows at its foot, as its verdict appears, and moves nothing; and nothing is moved while the page is carried
  // to a step, which follows the step itself, so the two never pull against each other.
  list.shouldAdjustScrollPositionOnItemSizeChange = (item, _delta, instance) =>
    !steering.current && item.index !== liveAt && item.start < (instance.scrollOffset ?? 0) + instance.scrollAdjustments;
  // The page is carried by the browser's own scrolling rather than the list's, which ends a smooth scroll in a jump
  // when the step aimed at moves late in the way, as steps above it are measured. Here the aim follows the step: the
  // scrolling glides on to where it now is, and a page opened on a later step settles on it as the steps above it are
  // measured.
  const aimAt = (i: number) => list.getOffsetForIndex(i, "start")?.[0] ?? 0;
  const carry = (index: number, smooth: boolean) => {
    const aim = aimAt(index);
    steering.current = { index, aim, smooth };
    if (Math.abs(aim - window.scrollY) < 1) return;
    window.scrollTo({ top: aim, behavior: smooth ? "smooth" : "instant" });
  };
  const follow = () => {
    const steer = steering.current;
    if (!steer) return;
    // A page opened on a later step does not wait for the scrolling to stop: the steps drawn are taken at their size
    // now, which the list leaves until then, so it settles in a frame or two.
    if (!steer.smooth)
      for (const el of stream.current?.querySelectorAll<HTMLElement>("[data-index]") ?? [])
        list.resizeItem(Number(el.dataset.index), el.offsetHeight);
    const aim = aimAt(steer.index);
    if (Math.abs(aim - steer.aim) < 1) return;
    steer.aim = aim;
    window.scrollTo({ top: aim, behavior: steer.smooth ? "smooth" : "instant" });
  };
  // After each render, as the steps are measured.
  useEffect(follow);
  // A step is not measured while the page scrolls, and one drawn then, as the steps passed on the way, is not
  // measured again unless its size changes: each step drawn is measured once the scrolling stops, and the page is
  // carried on if the step it was going to has moved, or else rests.
  const wasScrolling = useRef(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: when the scrolling stops
  useEffect(() => {
    const stopped = wasScrolling.current;
    wasScrolling.current = list.isScrolling;
    if (list.isScrolling) return;
    for (const el of stream.current?.querySelectorAll<HTMLElement>("[data-index]") ?? []) list.measureElement(el);
    if (!stopped) return;
    const steer = steering.current;
    if (steer && Math.abs(aimAt(steer.index) - window.scrollY) >= 1) {
      steer.aim = Number.NaN;
      follow();
    } else steering.current = null;
  }, [list.isScrolling]);
  useEffect(() => {
    const yours = () => {
      steering.current = null;
    };
    // Caught on the way down, before any button or key of the page acts and perhaps carries the page itself.
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    for (const e of events) window.addEventListener(e, yours, { capture: true, passive: true });
    return () => {
      for (const e of events) window.removeEventListener(e, yours, { capture: true });
    };
  }, []);
  // The step in view is the last whose top has passed under the bar.
  const offset = (list.scrollOffset ?? 0) - top + BAR_ROOM + 40;
  let inView = 0;
  for (const item of list.measurementsCache) if (item.start - top <= offset) inView = item.index;
  const looking = targets[inView] ?? live;
  const scrollTo = (i: number) => carry(i, true);
  const open = (t: StepTarget | undefined) => {
    const i = targets.findIndex((x) => sameTarget(x, t));
    if (i >= 0) scrollTo(i);
  };
  const previous = inView > 0 ? () => scrollTo(inView - 1) : undefined;
  const next = inView < targets.length - 1 ? () => scrollTo(inView + 1) : undefined;
  useArrowKeys(previous, next);
  // Each new step is scrolled to: smoothly once the page is under way, at once when it opens on a step after others,
  // and an opening first step leaves the page at its top, the task's title in view.
  // carried is the step last scrolled to and whether the page was under way then, so that an effect run again for
  // the same step, as React does in development, scrolls the same way.
  const carried = useRef<{ step: string; underWay: boolean }>(undefined);
  const now = `${asked}:${stepId(live, question.index)}`;
  // Laid out before the steps are measured, so that the steering is on before any step's new size is taken.
  // biome-ignore lint/correctness/useExhaustiveDependencies: on each new step
  useLayoutEffect(() => {
    const underWay = carried.current?.step === now ? carried.current.underWay : carried.current !== undefined;
    carried.current = { step: now, underWay };
    if (underWay) {
      // The steps are measured as they now stand before the scrolling starts: the step left behind has just lost its
      // button, or turned into its answer, so the scrolling aims where the new step is from the start. The steering
      // is on before they are, so the list does not move the page for a step that shrank at its foot.
      steering.current = { index: liveAt, aim: Number.NaN, smooth: true };
      for (const el of stream.current?.querySelectorAll<HTMLElement>("[data-index]") ?? []) list.measureElement(el);
      carry(liveAt, true);
    } else if (liveAt > 0) carry(liveAt, false);
    else window.scrollTo({ top: 0 });
  }, [now]);

  const stepBody = (t: StepTarget, isLive: boolean): ReactNode => {
    if (t.kind === "intro" || t.kind === "example") {
      const seen = introOf(session, question, t.knowledgePoint);
      if (!seen) return null;
      const card = t.kind === "intro" ? <IntroCard intro={seen} rise={isLive} /> : <ExampleCard intro={seen} rise={isLive} />;
      const onward = t.kind === "intro" && seen.example ? "example" : "question";
      // The card keeps its place in the tree as its step stops being the one now, so it is not drawn afresh.
      return (
        <>
          {card}
          {isLive && (
            <div className="flex justify-end">
              <Button onClick={() => setStage(onward)} className="px-6">
                {onward === "example" ? m.next : m.gotIt} <ArrowRight size={16} />
              </Button>
            </div>
          )}
        </>
      );
    }
    if (t.kind === "answered") {
      const seen = session.trail?.answered.find((a) => a.index === t.index);
      return seen && <AnsweredView answered={seen} />;
    }
    return (
      <QuestionFlow key={asked} session={session} question={question} pending={pending} onAnswered={onAnswered} onContinue={onContinue} />
    );
  };
  return (
    <div className="space-y-5">
      <SessionBar subject={subject}>
        <StepsBar groups={groups} looking={looking} onOpen={open} onPrevious={previous} onNext={next} />
      </SessionBar>
      {header}
      {question.passage && <ReportedPassage session={session} passage={question.passage} />}
      <div ref={stream} className="relative w-full" style={{ height: list.getTotalSize() }}>
        {list.getVirtualItems().map((item) => {
          const t = targets[item.index];
          if (!t) return null;
          const isLive = item.index === liveAt;
          return (
            <section
              key={item.key}
              ref={list.measureElement}
              data-index={item.index}
              aria-current={isLive ? "step" : undefined}
              // The step now is at least as tall as the window below the bar, so that it can be scrolled to the top.
              className={`absolute top-0 left-0 w-full space-y-3 ${isLive ? "min-h-[calc(100dvh-6rem)]" : ""}`}
              style={{ transform: `translateY(${item.start - top}px)` }}
            >
              {stepBody(t, isLive)}
              <div className="flex justify-end">
                <ReportProblem place={stepPlace(session, question, t.kind === "current" ? undefined : t)} />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/**
 * stepPlace is where the step looked at is, for a report: a knowledge point's explanation or worked example, a
 * question answered before, or the question asked now and, of a multistep one, its part.
 */
function stepPlace(session: Session, question: Question, looking: StepTarget | undefined): ReportPlace {
  const base = { courseId: session.courseId, sessionId: session.id };
  if (looking?.kind === "intro") return { ...base, step: "explanation", knowledgePoint: looking.knowledgePoint };
  if (looking?.kind === "example") return { ...base, step: "example", knowledgePoint: looking.knowledgePoint };
  if (looking?.kind === "answered") return { ...base, step: "question", index: looking.index };
  const multistep = (question.problem?.parts ?? 0) > 1;
  return { ...base, step: "question", index: question.index, ...(multistep && { part: question.earlier.length }) };
}

/** ReportedPassage is a reading task's passage with its own report button. */
function ReportedPassage({ session, passage }: { session: Session; passage: Passage }) {
  return (
    <div className="space-y-1">
      <PassageCard passage={passage} />
      <div className="flex justify-end">
        <ReportProblem place={{ courseId: session.courseId, sessionId: session.id, step: "passage" }} />
      </div>
    </div>
  );
}

/** IntroCard is a knowledge point's explanation and its drawings, after the topic's introduction for the first; `rise` lifts it in as it arrives. */
function IntroCard({ intro, rise }: { intro: KnowledgePointIntro; rise?: boolean }) {
  const { tx } = useI18n();
  return (
    <div className={`space-y-4 ${rise ? "motion-safe:animate-rise" : ""}`}>
      <TopicIntro step={intro} />
      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">
          <Markdown source={tx(intro.title)} inline />
        </h2>
        <Explanation text={tx(intro.explanation)} figures={intro.figures} />
        <ReadAloud text={intro.explanation} />
        <CaptionedFigure figure={intro.figure} />
      </Card>
    </div>
  );
}

/** CheckKeyHint shows on a button the keys that press it: Ctrl or ⌘ with Enter, never Enter alone. */
function CheckKeyHint() {
  return <kbd className="ml-1 hidden font-sans text-xs opacity-70 sm:inline">{checkKeyLabel()}</kbd>;
}

/** SkipKeyHint shows on "I don't know" the keys that press it: Ctrl or ⌘ with Shift and Enter. */
function SkipKeyHint() {
  return <kbd className="ml-1 hidden font-sans text-xs opacity-70 sm:inline">{skipKeyLabel()}</kbd>;
}

/** useSkipKey says "I don't know" with Ctrl or ⌘, Shift and Enter, while it can be said. */
function useSkipKey(onSkip: (() => void) | undefined) {
  const skip = useRef(onSkip);
  skip.current = onSkip;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!skipKey(e) || !skip.current) return;
      e.preventDefault();
      skip.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

/** ExampleCard is a knowledge point's worked example, its solution shown in full; `rise` lifts it in as it arrives. */
function ExampleCard({ intro, rise }: { intro: KnowledgePointIntro; rise?: boolean }) {
  const { m, tx } = useI18n();
  const ex = intro.example;
  if (!ex) return null;
  return (
    <Card className={`space-y-4 border-accent/25 bg-accent-soft/40 ${rise ? "motion-safe:animate-rise" : ""}`}>
      <div className="flex items-center gap-2 text-sm font-semibold text-accent">
        <Lightbulb size={18} weight="duotone" /> {m.workedExample}
      </div>
      {ex.problem?.scenario && (
        <div className="rounded-xl bg-surface/70 px-4 py-3">
          <Markdown source={tx(ex.problem.scenario)} />
        </div>
      )}
      <ProblemPrompt problem={ex.problem} apart={!!ex.problem?.scenario} />
      <div className="space-y-3 border-t border-accent/20 pt-4">
        <div className="text-sm font-semibold text-muted">{m.solution}</div>
        <Explanation text={tx(ex.solution)} figures={ex.solutionFigures} />
        <ReadAloud text={ex.solution} />
        <FigureView figure={ex.solutionFigure} />
        <Sounds sounds={ex.solutionSounds} />
        <div className="text-sm">
          <span className="mr-2 text-muted">{m.answer}:</span>
          <AnswerText problem={ex.problem} answer={ex.answer} />
        </div>
      </div>
    </Card>
  );
}

/** ScenarioCard keeps a multistep problem's scenario in view above its parts, folded away on request. */
function ScenarioCard({ scenario }: { scenario: NonNullable<ProblemView["scenario"]> }) {
  const { m, tx } = useI18n();
  return (
    <details
      open
      className="sticky top-16 z-10 max-h-[40vh] overflow-auto rounded-2xl border border-line bg-surface/95 p-4 shadow-sm backdrop-blur sm:p-5"
    >
      <summary className="cursor-pointer text-xs font-medium tracking-wide text-muted uppercase select-none">{m.scenario}</summary>
      <Markdown source={tx(scenario)} className="mt-2" />
    </details>
  );
}

/** EarlierParts lists the parts of a multistep problem answered before the one asked now, each with its answer. */
function EarlierParts({ parts }: { parts: readonly AnsweredPart[] }) {
  const { m, tx } = useI18n();
  if (parts.length === 0) return null;
  return (
    <div className="space-y-2 rounded-2xl border border-line px-4 py-3">
      <div className="text-xs font-medium tracking-wide text-muted uppercase">{m.answeredParts}</div>
      <ol className="space-y-2">
        {parts.map((p, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className="font-semibold text-muted">{i + 1}.</span>
            <div className="min-w-0 flex-1 space-y-1">
              <Markdown source={tx(p.problem?.ask ?? p.problem?.prompt)} />
              <div>
                <span className="mr-2 text-muted">{m.yourAnswer}:</span>
                <AnswerText problem={p.problem} answer={p.response} />
              </div>
            </div>
            {p.feedback &&
              (p.feedback.correct ? (
                <CheckCircle size={20} weight="fill" className="shrink-0 text-good" />
              ) : (
                <XCircle size={20} weight="fill" className="shrink-0 text-bad" />
              ))}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** VerdictBody is the verdict on an answer: right or wrong, the message, the right answer and the solution. */
function VerdictBody({ feedback, problem, live }: { feedback: Feedback; problem?: ProblemView; live?: boolean }) {
  const { m, tx } = useI18n();
  const motion = !live ? "" : feedback.correct ? "motion-safe:animate-pop" : "motion-safe:animate-nudge";
  return (
    <div className="space-y-3">
      <div className={`flex items-center gap-3 text-lg font-semibold ${feedback.correct ? "text-good" : "text-bad"}`}>
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-full ${feedback.correct ? "bg-good-soft" : "bg-bad-soft"} ${motion}`}
        >
          {feedback.correct ? <CheckCircle size={26} weight="fill" /> : <XCircle size={26} weight="fill" />}
        </span>
        {feedback.correct ? m.correct : m.incorrect}
      </div>
      {feedback.message && <Markdown source={tx(feedback.message)} className="text-sm" />}
      <ReadAloud text={feedback.message} />
      {!feedback.correct && feedback.answer && (
        <div className="text-sm">
          <span className="mr-2 text-muted">{problem?.input?.kind.case === "writing" ? m.modelAnswer : m.correctAnswer}:</span>
          <AnswerText problem={problem} answer={feedback.answer} />
        </div>
      )}
      {(tx(feedback.solution) || feedback.solutionFigure || feedback.solutionSounds.length > 0) && (
        <details open={!feedback.correct} className="group">
          <summary className="cursor-pointer text-sm font-medium text-muted select-none">{m.solution}</summary>
          <div className="mt-2 space-y-3">
            <Explanation text={tx(feedback.solution)} figures={feedback.solutionFigures} />
            <ReadAloud text={feedback.solution} />
          </div>
          <FigureView figure={feedback.solutionFigure} className="mt-3" />
          <Sounds sounds={feedback.solutionSounds} className="mt-3" />
        </details>
      )}
    </div>
  );
}

const verdictTone = (feedback?: Feedback) =>
  !feedback ? "" : feedback.correct ? "border-good/60 ring-4 ring-good/10" : "border-bad/60 ring-4 ring-bad/10";

/**
 * LiveVerdict is the verdict on the answer just given, inside its question's card, with the way on right after it:
 * Continue, or Enter, and after a wrong answer the lesson to reread.
 */
function LiveVerdict({
  feedback,
  problem,
  session,
  item,
  onContinue,
}: {
  feedback: Feedback;
  problem?: ProblemView;
  session: Session;
  /** item is the item a By Heart asking was about, shown whole and heard once its asking is over. */
  item?: ItemView | undefined;
  onContinue(): void;
}) {
  const { m } = useI18n();
  const subjectId = useSubjectOfCourse(session.courseId)?.id ?? "";
  const task = session.task?.kind;
  const topicId = task?.case === "lesson" || task?.case === "review" ? task.value.topicId : undefined;
  // The page stays where it is: the learner's eyes are still on the question, and they scroll down to the verdict.
  useEffect(() => {
    // Return, or Ctrl or ⌘ with Return as for checking, continues; Shift with them says "I don't know" and does not.
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) || checkKey(e)) {
        e.preventDefault();
        onContinue();
      }
    };
    // Registered after the Enter that submitted the answer has been handled.
    const id = setTimeout(() => window.addEventListener("keydown", onKey), 0);
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [onContinue]);
  return (
    <div className={`space-y-4 border-t pt-5 motion-safe:animate-rise ${feedback.correct ? "border-good/30" : "border-bad/30"}`}>
      <VerdictBody feedback={feedback} problem={problem} live />
      {item && <ItemCard item={item} autoPlay />}
      <div className={`flex items-center gap-3 ${topicId && !feedback.correct ? "justify-between" : "justify-end"}`}>
        {topicId && !feedback.correct && (
          <Link
            to="/$subject/topics/$topicId"
            params={{ subject: subjectId, topicId }}
            target="_blank"
            className="text-sm font-medium text-accent hover:underline"
          >
            {m.rereadLesson}
          </Link>
        )}
        <Button onClick={onContinue} className="px-6">
          {m.next} <ArrowRight size={16} />
          <CheckKeyHint />
        </Button>
      </div>
    </div>
  );
}

/** AnsweredView shows a question answered earlier, read only: each part with the answer given and its verdict. */
function AnsweredView({ answered }: { answered: AnsweredQuestion }) {
  const { m, tx } = useI18n();
  const first = answered.parts[0]?.problem;
  const multistep = answered.parts.length > 1 || (first?.parts ?? 0) > 1;
  const last = answered.parts.at(-1)?.feedback;
  return (
    <Card className={`space-y-5 ${verdictTone(last)}`}>
      {answered.referenced && (
        <span className="inline-flex items-center gap-1 rounded-full bg-warn-soft px-2 py-0.5 text-xs font-medium text-warn">
          <BookOpen size={14} /> {m.reference}
        </span>
      )}
      {multistep && first?.scenario && (
        <div className="rounded-xl bg-page px-4 py-3">
          <Markdown source={tx(first.scenario)} />
        </div>
      )}
      {answered.parts.map((p, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional
        <div key={i} className="space-y-4 border-line not-first:border-t not-first:pt-5">
          <ProblemPrompt problem={p.problem} apart={multistep} />
          {p.problem?.input?.kind.case === "choice" ? (
            <AnswerInput problem={p.problem} value={p.response} onChange={() => {}} onSubmit={() => {}} disabled feedback={p.feedback} />
          ) : (
            <div className="rounded-xl border border-line bg-page px-4 py-3 text-sm">
              <span className="mr-2 text-muted">{m.yourAnswer}:</span>
              <AnswerText problem={p.problem} answer={p.response} />
            </div>
          )}
          {p.feedback && <VerdictBody feedback={p.feedback} problem={p.problem} />}
        </div>
      ))}
    </Card>
  );
}

/** ReferenceAsk is the "?" of a review question: it says what looking at the lesson costs, and opens it on request. */
function ReferenceAsk({ credit, busy, onOpen }: { credit: number; busy: boolean; onOpen(): void }) {
  const { m } = useI18n();
  const [asking, setAsking] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setAsking((a) => !a)}
        aria-expanded={asking}
        aria-label={m.reference}
        title={m.reference}
        className="flex size-8 items-center justify-center rounded-full border border-line text-muted hover:border-warn hover:text-warn"
      >
        <QuestionMark size={18} weight="bold" />
      </button>
      {asking && (
        <div className="absolute top-10 right-0 z-20 w-72 space-y-3 rounded-xl border border-line bg-surface p-4 text-sm shadow-lg">
          <p className="text-muted">{m.referenceNote(credit)}</p>
          <Button variant="secondary" onClick={onOpen} disabled={busy}>
            <BookOpen size={16} /> {m.reference}
          </Button>
        </div>
      )}
    </div>
  );
}

function QuestionFlow({
  session,
  question,
  pending,
  onAnswered,
  onContinue,
}: {
  session: Session;
  question: Question;
  pending?: Pending;
  onAnswered(feedback: Feedback | undefined, next: Session, response: string, item?: ItemView): void;
  onContinue(): void;
}) {
  const { m } = useI18n();
  const [response, setResponse] = useState("");
  // A review may show the lesson of the step asked; the server marks the question, which then earns part of the credit.
  const [reference, setReference] = useState(question.reference);
  const look = useMutation({
    mutationFn: () => learning.openReference({ sessionId: session.id, index: question.index }),
    onSuccess: (res) => {
      const step = res.session?.step;
      if (step?.case === "question") setReference(step.value.reference);
    },
  });
  const submit = useMutation({
    mutationFn: async (skip: boolean) => {
      try {
        return await learning.submitAnswer({ sessionId: session.id, index: question.index, response: skip ? "" : response, skip });
      } catch (e) {
        // The question was answered, or the session ended, elsewhere (another device or tab): what the session is now
        // is shown instead of an error.
        if (!isMovedOn(e)) throw e;
        return { feedback: undefined, session: (await learning.getSession({ id: session.id })).session };
      }
    },
    onSuccess: (res, skip) => onAnswered(res.feedback, res.session!, skip ? "" : response, "item" in res ? res.item : undefined),
  });
  const answered = !!pending;
  const canSubmit = response.trim() !== "" && !submit.isPending && !answered;
  const send = () => canSubmit && submit.mutate(false);
  const problem = question.problem;
  // "I don't know" is offered for every answer but a spoken one.
  const canSkip = question.canSkip && !answered && !submit.isPending && problem?.input?.kind.case !== "speech";
  useSkipKey(canSkip ? () => submit.mutate(true) : undefined);
  const scenario = (problem?.parts ?? 0) > 1 ? problem?.scenario : undefined;
  const label = question.lesson && <div className="text-xs font-medium tracking-wide text-muted uppercase">{m.practice}</div>;
  const above = (
    <>
      {scenario && <ScenarioCard scenario={scenario} />}
      <EarlierParts parts={question.earlier} />
    </>
  );
  const verdict = pending && (
    <LiveVerdict feedback={pending.feedback} problem={problem} session={session} item={pending.item} onContinue={onContinue} />
  );

  const spoken = problem?.input?.kind;
  if (spoken?.case === "speech") {
    return (
      <div className="space-y-4">
        {above}
        <Card className={`space-y-6 ${verdictTone(pending?.feedback)}`}>
          {label}
          <ProblemPrompt problem={problem} answering apart={!!scenario} />
          {pending ? (
            <div className="rounded-xl border border-line bg-surface px-4 py-3 text-sm">
              <span className="mr-2 text-muted">{m.weHeard}:</span>“{pending.response}”
            </div>
          ) : (
            <SpeechFlow session={session} question={question} input={spoken.value} onAnswered={onAnswered} />
          )}
          {verdict}
        </Card>
      </div>
    );
  }
  if (spoken?.case === "writing") {
    return (
      <div className="space-y-4">
        {above}
        <Card className="space-y-6">
          {label}
          <ProblemPrompt problem={problem} answering apart={!!scenario} />
        </Card>
        {pending ? (
          <Card className={`space-y-5 ${verdictTone(pending.feedback)}`}>
            {pending.feedback.criteria.length > 0 && <JudgedFeedback feedback={pending.feedback} text={pending.response} />}
            {verdict}
          </Card>
        ) : (
          <WritingFlow session={session} question={question} onAnswered={onAnswered} />
        )}
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {above}
      {reference && <ReferenceCard reference={reference} />}
      <Card className={`space-y-6 ${verdictTone(pending?.feedback)}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            {label}
            <ProblemPrompt problem={problem} answering apart={!!scenario} />
          </div>
          {question.canReference && !reference && !answered && (
            <ReferenceAsk credit={question.referenceCredit} busy={look.isPending} onOpen={() => look.mutate()} />
          )}
        </div>
        <AnswerInput
          problem={problem}
          value={pending ? pending.response : response}
          onChange={setResponse}
          onSubmit={send}
          disabled={answered}
          busy={submit.isPending}
          feedback={pending?.feedback}
        />
        {submit.isError && <ErrorNote message={m.error} />}
        {!answered && (
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={send} disabled={!canSubmit} className="px-6">
              {m.submit}
              {checkedByKey(problem) && <CheckKeyHint />}
            </Button>
            {question.canSkip && (
              <Button variant="secondary" onClick={() => submit.mutate(true)} disabled={submit.isPending}>
                {m.dontKnow}
                <SkipKeyHint />
              </Button>
            )}
          </div>
        )}
        {verdict}
      </Card>
    </div>
  );
}

/** ReferenceCard is the lesson of the step a review asks, once looked at: its explanation and drawings, folded away on request. */
function ReferenceCard({ reference }: { reference: NonNullable<Question["reference"]> }) {
  const { m, tx } = useI18n();
  return (
    <details open className="group rounded-2xl border border-warn/30 bg-warn-soft/30 p-4 sm:p-5">
      <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-warn">
        <BookOpen size={18} weight="duotone" /> {m.reference}: <Markdown source={tx(reference.title)} inline />
      </summary>
      <div className="mt-4 space-y-4">
        <Explanation text={tx(reference.explanation)} figures={reference.figures} />
        <ReadAloud text={reference.explanation} />
        <CaptionedFigure figure={reference.figure} />
      </div>
    </details>
  );
}

/**
 * QuizFlow is a quiz as an exam: a numbered sheet of its questions, any of which may be opened and answered or its
 * answer changed, the time left and the count answered; nothing is judged until it is handed in, or the time runs out.
 */
function QuizFlow({
  session,
  subject,
  header,
  question,
  onSession,
}: {
  session: Session;
  subject: Subject;
  header: ReactNode;
  question: Question;
  onSession(next: Session): void;
}) {
  const { m } = useI18n();
  const slots = question.sheet?.slots ?? [];
  const here = slots[question.index];
  const final = !!here?.locked && !!here.answered;
  const [response, setResponse] = useState(question.saved);
  const [confirming, setConfirming] = useState(false);
  const problem = question.problem;
  const parts = problem?.parts ?? 0;
  const partBefore = parts > 1 && (problem?.part ?? 0) < parts;
  const dirty = !final && response.trim() !== "" && response !== question.saved;
  const move = useMutation({
    mutationFn: async (to: number | "stay" | "finish") => {
      let next: Session | undefined = session;
      if (dirty) {
        const open = typeof to === "number" && !partBefore ? to : undefined;
        next = (await learning.submitAnswer({ sessionId: session.id, index: question.index, response, skip: false, open })).session;
      }
      const step = next?.step;
      if (step?.case === "question" && typeof to === "number" && step.value.index !== to)
        next = (await learning.openQuestion({ sessionId: session.id, index: to })).session;
      if (to === "finish" && next?.step.case === "question") next = (await learning.finishQuiz({ sessionId: session.id })).session;
      return next;
    },
    onSuccess: (next) => next && onSession(next),
  });
  const go = (to: number | "stay" | "finish") => !move.isPending && move.mutate(to);
  const count = slots.length;
  const answeredCount = slots.filter((s) => s.answered).length + (dirty && !here?.answered ? 1 : 0);
  const unanswered = count - answeredCount;
  const onward = (() => {
    if (question.index + 1 < count) return question.index + 1;
    const open = slots.findIndex((s, i) => !s.answered && i !== question.index);
    return open >= 0 ? open : undefined;
  })();
  const save = () => (partBefore ? go("stay") : onward !== undefined ? go(onward) : go("stay"));
  const previous = question.index > 0 ? () => go(question.index - 1) : undefined;
  const next = question.index + 1 < count ? () => go(question.index + 1) : undefined;
  useArrowKeys(confirming ? undefined : previous, confirming ? undefined : next);
  // When the time runs out, what is written is saved and the quiz handed in.
  const deadline = Number(question.deadline);
  const now = useNow(deadline > 0);
  const timeUp = deadline > 0 && now >= deadline;
  // biome-ignore lint/correctness/useExhaustiveDependencies: handed in once, when the time runs out
  useEffect(() => {
    if (timeUp && !move.isPending && !move.isSuccess) move.mutate("finish");
  }, [timeUp]);
  const scenario = parts > 1 ? problem?.scenario : undefined;
  const arrow = "flex size-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-line/50 disabled:opacity-30";
  return (
    <div className="space-y-4">
      <SessionBar subject={subject}>
        <div className="flex items-center gap-3 text-sm">
          <Ring value={count > 0 ? answeredCount / count : 0} size={30} stroke={4} label={m.quizAnswered(answeredCount, count)} />
          <span className="min-w-0 flex-1 truncate font-medium">{m.quizAnswered(answeredCount, count)}</span>
          {deadline > 0 && <Countdown deadline={deadline} />}
        </div>
      </SessionBar>
      {header}
      <nav aria-label={m.quizNavigator} className="flex items-center gap-1">
        <button type="button" className={arrow} onClick={previous} disabled={!previous || move.isPending} aria-label={m.previousStep}>
          <CaretLeft size={18} weight="bold" />
        </button>
        <div className="flex flex-1 flex-wrap justify-center gap-2">
          {slots.map((s, i) => {
            const now = i === question.index;
            const done = s.answered || (now && dirty);
            return (
              <button
                // biome-ignore lint/suspicious/noArrayIndexKey: slots are positional
                key={i}
                type="button"
                onClick={() => !now && go(i)}
                disabled={move.isPending}
                aria-current={now ? "step" : undefined}
                aria-label={m.quizSlot(i + 1, done)}
                className={`relative flex size-10 items-center justify-center rounded-xl border-2 text-sm font-semibold tabular-nums transition ${
                  now
                    ? "border-accent bg-accent text-on-accent"
                    : done
                      ? "border-accent/40 bg-accent-soft text-accent hover:border-accent"
                      : "border-line text-muted hover:border-accent/60"
                }`}
              >
                {i + 1}
                {s.locked && s.answered && <Lock size={10} weight="fill" className="absolute top-0.5 right-0.5 opacity-70" />}
              </button>
            );
          })}
        </div>
        <button type="button" className={arrow} onClick={next} disabled={!next || move.isPending} aria-label={m.nextStep}>
          <CaretRight size={18} weight="bold" />
        </button>
      </nav>
      <p className="text-center text-xs text-muted">{m.quizNoFeedback}</p>
      {scenario && <ScenarioCard scenario={scenario} />}
      <EarlierParts parts={question.earlier} />
      <Card className="space-y-6">
        <div className="text-xs font-medium tracking-wide text-muted uppercase">{m.stepQuestion(question.index + 1)}</div>
        <ProblemPrompt problem={problem} answering apart={!!scenario} />
        <AnswerInput
          problem={problem}
          value={response}
          onChange={setResponse}
          onSubmit={save}
          disabled={final || move.isPending || timeUp}
        />
        {final && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Lock size={16} /> {m.answerFinal}
          </p>
        )}
        {move.isError && <ErrorNote message={m.error} />}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button onClick={save} disabled={move.isPending || timeUp || (!dirty && (partBefore || onward === undefined))} className="px-6">
            {partBefore || onward === undefined ? m.saveAnswer : m.saveAndNext} <ArrowRight size={16} />
            {checkedByKey(problem) && <CheckKeyHint />}
          </Button>
          <Button variant="secondary" onClick={() => setConfirming(true)} disabled={move.isPending}>
            <PaperPlaneTilt size={16} /> {m.handIn}
          </Button>
        </div>
      </Card>
      <div className="flex justify-end">
        <ReportProblem place={stepPlace(session, question, undefined)} />
      </div>
      {confirming && (
        <HandInDialog
          unanswered={unanswered}
          deadline={deadline}
          busy={move.isPending}
          onCancel={() => setConfirming(false)}
          onConfirm={() => go("finish")}
        />
      )}
    </div>
  );
}

/** HandInDialog asks before a quiz is handed in, saying how many questions have no answer and how much time is left. */
function HandInDialog({
  unanswered,
  deadline,
  busy,
  onCancel,
  onConfirm,
}: {
  unanswered: number;
  deadline: number;
  busy: boolean;
  onCancel(): void;
  onConfirm(): void;
}) {
  const { m } = useI18n();
  const now = useNow(deadline > 0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="hand-in-title"
      onClose={onCancel}
      className="m-auto w-[calc(100%-2rem)] max-w-md space-y-4 rounded-2xl border border-line bg-surface p-6 text-ink shadow-xl backdrop:bg-ink/40"
    >
      <h2 id="hand-in-title" className="text-lg font-semibold">
        {m.handInTitle}
      </h2>
      <p className={unanswered > 0 ? "font-medium text-bad" : "text-muted"}>
        {unanswered > 0 ? m.handInUnanswered(unanswered) : m.handInAllAnswered}
      </p>
      {deadline > now && (
        <p className="flex items-center gap-2 text-sm text-muted">
          <Clock size={16} /> {m.handInTimeLeft(clock(deadline - now))}
        </p>
      )}
      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onCancel} disabled={busy}>
          {m.keepWorking}
        </Button>
        {/* biome-ignore lint/a11y/noAutofocus: the dialog's answer to hand in */}
        <button autoFocus type="button" onClick={onConfirm} disabled={busy} className={buttonClass("primary", "px-6")}>
          <PaperPlaneTilt size={16} /> {m.handIn}
        </button>
      </div>
    </dialog>
  );
}

/** ESSAY_WAIT_MS bounds how long a learner left on a submitted essay's page waits there for its verdict. */
const ESSAY_WAIT_MS = 10 * 60_000;

/**
 * SubmittedView shows an essay handed in and waiting for its verdict. While
 * the page stays open it asks every few seconds; the verdict also appears on
 * the dashboard, so the learner may leave.
 */
function SubmittedView({ session, submitted, onJudged }: { session: Session; submitted: Submitted; onJudged(next: Session): void }) {
  const { m } = useI18n();
  const qc = useQueryClient();
  const subjectId = useSubjectOfCourse(session.courseId)?.id ?? "";
  const [since] = useState(() => Date.now());
  const poll = useQuery({
    queryKey: ["essay", session.id],
    queryFn: () => learning.getJudgment({ sessionId: session.id, index: 0 }),
    enabled: !submitted.failed,
    refetchInterval: (q) => ((q.state.data && !q.state.data.pending) || Date.now() - since > ESSAY_WAIT_MS ? false : 5_000),
    gcTime: 0,
  });
  // onJudged changes on every render; the verdict is acted on once, when it arrives.
  // biome-ignore lint/correctness/useExhaustiveDependencies: see above
  useEffect(() => {
    const res = poll.data;
    if (!res || res.pending || !res.session) return;
    void qc.invalidateQueries({ queryKey: ["dashboard", session.courseId] });
    void qc.invalidateQueries({ queryKey: ["progress", session.courseId] });
    void qc.invalidateQueries({ queryKey: ["profile"] });
    onJudged(res.session);
  }, [poll.data]);
  const waiting = poll.data?.pending !== false && (poll.data?.pending === undefined || poll.dataUpdatedAt - since < ESSAY_WAIT_MS);
  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <PaperPlaneTilt size={22} weight="fill" className="text-accent" /> {m.essaySubmittedTitle}
      </div>
      {submitted.failed ? (
        <p role="alert" className="text-sm text-muted">
          {m.essayFailed}
        </p>
      ) : (
        <>
          <p className="text-sm text-muted">{m.essaySubmitted}</p>
          {waiting && <Spinner label={m.judging} />}
        </>
      )}
      <div className="rounded-xl border border-line bg-surface px-4 py-3">
        <p className="whitespace-pre-wrap leading-relaxed">{submitted.response}</p>
      </div>
      <BackLink to="/$subject" params={{ subject: subjectId }} className={buttonClass("primary", "px-6")}>
        {m.backToDashboard} <ArrowRight size={16} />
      </BackLink>
    </Card>
  );
}

/** EssayVerdict shows the verdict on an essay with the text it judged and a model essay. */
function EssayVerdict({ feedback, text, problem }: { feedback: Feedback; text: string; problem?: ProblemView }) {
  const { m } = useI18n();
  return (
    <Card className="space-y-4">
      <h3 className="text-lg font-semibold">{m.essayVerdict}</h3>
      <JudgedFeedback feedback={feedback} text={text} />
      {feedback.answer && (
        <details>
          <summary className="cursor-pointer text-sm font-medium text-muted select-none">{m.modelAnswer}</summary>
          <div className="mt-2">
            <AnswerText problem={problem} answer={feedback.answer} />
          </div>
        </details>
      )}
    </Card>
  );
}

/** EarnedTile counts up the XP a task earned, or shows what it lost, with how it stands against the task's full XP. */
/** EarnedTile is the XP a task earned, counted up when the task has just ended. */
function EarnedTile({ result, fresh }: { result: Result; fresh: boolean }) {
  const { m } = useI18n();
  const counted = useCountUp(fresh ? Math.max(0, result.xp) : 0);
  const shown = fresh ? counted : Math.max(0, result.xp);
  return (
    <div className="flex min-w-40 flex-1 flex-col justify-center rounded-xl border border-line bg-page px-4 py-3 text-left">
      <span className={`text-2xl font-semibold tabular-nums ${result.xp > 0 ? "text-accent" : "text-bad"}`}>
        {result.xp > 0 ? m.earned(shown) : m.lostXp(result.xp)}
      </span>
      {result.fullXp > 0 && (
        <span className="text-xs text-muted">
          {result.xp > result.fullXp ? m.perfectBonus(result.fullXp, result.xp - result.fullXp) : m.earnedOf(result.xp, result.fullXp)}
        </span>
      )}
    </div>
  );
}

/** ResultView is a finished task's result; it moves only when fresh, right after the task ended. */
function ResultView({ session, result, learner, fresh }: { session: Session; result: Result; learner?: string; fresh: boolean }) {
  const { m, tx } = useI18n();
  const subjectId = useSubjectOfCourse(session.courseId)?.id ?? "";
  const kind = session.task?.kind.case;
  // A By Heart session is scored by its items, each counted once, not by the returns of a miss.
  const outcome = kind === "recall" ? result.recall : undefined;
  const headline =
    kind === "diagnostic"
      ? m.placedResult(result.placed)
      : kind === "recall"
        ? outcome && outcome.session > 0
          ? m.byHeartRoundDone
          : m.byHeartDone
        : kind === "lesson"
          ? result.passed
            ? m.lessonPassed
            : m.failed
          : result.passed
            ? m.passed
            : m.failed;
  const total = outcome ? outcome.graded : result.asked + result.unanswered;
  const correct = outcome ? outcome.right : result.correct;
  const scored = outcome ? m.byHeartScore(correct, total) : m.score(correct, total);
  return (
    <div className="space-y-4">
      <Card className="space-y-5 py-8 text-center">
        <div className="relative mx-auto flex size-20 items-center justify-center">
          {result.passed && fresh && <Burst />}
          <div
            className={`flex size-20 items-center justify-center rounded-full ${fresh ? "motion-safe:animate-pop" : ""} ${result.passed ? "bg-good-soft text-good" : "bg-warn-soft text-warn"}`}
          >
            {result.passed ? <CheckCircle size={46} weight="fill" /> : <Lightbulb size={46} weight="fill" />}
          </div>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">{headline}</h2>
        {(kind !== "diagnostic" || result.xp !== 0) && (
          <div className="mx-auto flex max-w-md flex-wrap justify-center gap-3">
            {kind !== "diagnostic" && total > 0 && (
              <div className="flex min-w-40 flex-1 items-center gap-3 rounded-xl border border-line bg-page px-4 py-3 text-left">
                <Ring value={correct / total} label={scored}>
                  <span className="text-[10px] font-semibold tabular-nums">{Math.round((correct / total) * 100)}%</span>
                </Ring>
                <span className="text-sm font-medium">{scored}</span>
              </div>
            )}
            {result.xp !== 0 && <EarnedTile result={result} fresh={fresh} />}
          </div>
        )}
        {result.blownOff && (
          <div role="alert" className="mx-auto max-w-lg rounded-xl border border-warn/40 bg-warn-soft px-4 py-3 text-left text-sm">
            <p className="font-medium">{m.blownOffTitle}</p>
            <p className="mt-1 text-muted">{result.xp < 0 ? m.blownOffLost : m.blownOffWarn}</p>
          </div>
        )}
        {kind === "lesson" && !result.passed && !result.blownOff && <p className="mx-auto max-w-lg text-sm text-muted">{m.lessonFailed}</p>}
        {kind === "review" && !result.passed && !result.blownOff && <p className="mx-auto max-w-lg text-sm text-muted">{m.reviewFailed}</p>}
        {result.unanswered > 0 && <p className="mx-auto max-w-lg text-sm text-muted">{m.unanswered(result.unanswered)}</p>}
        {kind === "quiz" && session.task?.kind.case === "quiz" && !session.task.kind.value.retake && result.correct < total && (
          <p className="mx-auto max-w-lg text-sm text-muted">{m.quizFollowUps}</p>
        )}
        {outcome && <RecallNext courseId={session.courseId} outcome={outcome} guardian={!!learner} />}
        <div className="pt-1">
          {learner ? (
            <BackLink
              to="/guardian/$learnerId"
              params={{ learnerId: learner }}
              className={buttonClass("secondary", "px-8 py-2.5 text-base")}
            >
              <ArrowLeft size={18} /> {m.backToLearner}
            </BackLink>
          ) : (
            <BackLink to="/$subject" params={{ subject: subjectId }} className={buttonClass("primary", "px-8 py-2.5 text-base")}>
              {m.continueLearning} <ArrowRight size={18} />
            </BackLink>
          )}
        </div>
      </Card>
      {outcome && <RecallReviews reviews={outcome.reviews} />}
      {outcome && <RecallMissed courseId={session.courseId} items={outcome.missed} {...(learner && { learnerId: learner })} />}
      {result.remedial.length > 0 && (
        <Card className="space-y-2 border-warn/40">
          <h3 className="font-semibold">{m.remedialTitle}</h3>
          <p className="text-sm text-muted">{m.remedialBody}</p>
          <TopicLinks subject={subjectId} links={result.remedial} />
        </Card>
      )}
      {result.prerequisites.length > 0 && (
        <Card className="space-y-2">
          <h3 className="text-sm font-medium text-muted">{m.buildsOn}</h3>
          <TopicLinks subject={subjectId} links={result.prerequisites} />
        </Card>
      )}
      {result.passage &&
        (learner ? <PassageCard passage={result.passage} /> : <ReportedPassage session={session} passage={result.passage} />)}
      {result.feedback && result.items[0] && (
        <>
          <Card>
            <ProblemPrompt problem={result.items[0].problem} />
          </Card>
          <EssayVerdict feedback={result.feedback} text={result.items[0].response} problem={result.items[0].problem} />
        </>
      )}
      {!result.feedback &&
        result.items.map((item, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: items are positional
          <div key={i} className="space-y-2">
            {item.knowledgePointTitle && result.items[i - 1]?.knowledgePoint !== item.knowledgePoint && (
              <h3 className="px-1 pt-2 text-sm font-semibold">
                {item.knowledgePoint + 1}. <Markdown source={tx(item.knowledgePointTitle)} inline />
              </h3>
            )}
            <Card className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-medium text-muted">
                  {i + 1}.{" "}
                  {kind === "reading" ? (
                    <Markdown source={tx(item.title)} inline />
                  ) : (
                    <Link to="/$subject/topics/$topicId" params={{ subject: subjectId, topicId: item.topicId }} className="hover:underline">
                      <Markdown source={tx(item.title)} inline />
                    </Link>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {item.unanswered && (
                    <span className="rounded-full bg-warn-soft px-2 py-0.5 text-xs font-medium text-warn">{m.noAnswer}</span>
                  )}
                  {item.late && <span className="rounded-full bg-warn-soft px-2 py-0.5 text-xs font-medium text-warn">{m.late}</span>}
                  {item.elapsedMs > 0n && (
                    <span className="flex items-center gap-1 text-xs text-muted tabular-nums">
                      <Clock size={14} /> {m.elapsed(Number(item.elapsedMs))}
                    </span>
                  )}
                  {item.correct ? (
                    <CheckCircle size={22} weight="fill" className="text-good" />
                  ) : (
                    <XCircle size={22} weight="fill" className="text-bad" />
                  )}
                </div>
              </div>
              {item.problem && <ProblemPrompt problem={item.problem} />}
              <div className="grid gap-1 text-sm sm:grid-cols-2">
                {!item.unanswered && (
                  <div>
                    <span className="mr-2 text-muted">{m.yourAnswer}:</span>
                    <AnswerText problem={item.problem} answer={item.response} />
                  </div>
                )}
                {!item.correct && item.problem && (
                  <div>
                    <span className="mr-2 text-muted">{m.correctAnswer}:</span>
                    <AnswerText problem={item.problem} answer={item.answer} />
                  </div>
                )}
              </div>
              {!item.correct && item.problem && (
                <details>
                  <summary className="cursor-pointer text-sm font-medium text-muted select-none">{m.solution}</summary>
                  <div className="mt-2 space-y-3">
                    <Explanation text={tx(item.solution)} figures={item.solutionFigures} />
                    <ReadAloud text={item.solution} />
                  </div>
                  <FigureView figure={item.solutionFigure} className="mt-3" />
                  <Sounds sounds={item.solutionSounds} className="mt-3" />
                </details>
              )}
              {!learner && item.problem && (
                <div className="flex justify-end">
                  <ReportProblem
                    place={{
                      courseId: session.courseId,
                      sessionId: session.id,
                      step: "question",
                      index: item.question,
                      ...(item.part !== undefined && { part: item.part }),
                    }}
                  />
                </div>
              )}
            </Card>
          </div>
        ))}
    </div>
  );
}

/** TopicLinks lists topics as links, each marked known (learned or assumed) or not. */
function TopicLinks({ subject, links }: { subject: string; links: readonly TopicLink[] }) {
  const { tx } = useI18n();
  return (
    <ul className="space-y-1">
      {links.map((l) => {
        const known = l.status === TopicStatus.LEARNED || l.status === TopicStatus.ASSUMED || l.status === TopicStatus.DUE;
        return (
          <li key={l.topicId} className="flex items-center gap-2 text-sm">
            {known ? <CheckCircle size={18} weight="fill" className="text-good" /> : <Circle size={18} className="text-muted" />}
            <Link to="/$subject/topics/$topicId" params={{ subject, topicId: l.topicId }} className="hover:underline">
              <Markdown source={tx(l.title)} inline />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

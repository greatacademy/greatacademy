import { type Mark, type Step, type StepGroup, type StepTarget, sameTarget } from "@ga/design";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";

const tone: Record<Mark, string> = {
  right: "bg-good",
  wrong: "bg-bad",
  done: "bg-accent/55",
  current: "bg-accent",
  future: "bg-line",
};

/** Edges is which ways a scrolled row can still go. */
type Edges = { left: boolean; right: boolean };

/** fade is how wide the edge a row can scroll toward fades, about two segments. */
const fade = 32;

/**
 * StepsBar is a session's steps as a row of segments, a group per knowledge point in a lesson: each step gone through
 * opens to look back at, and the step looked at is ringed, inside its segment, with no gap, as in the app. A segment is
 * never narrower than it reads; a session of more steps than the bar holds, as a diagnostic of sixty questions, scrolls
 * sideways, by a swipe or the wheel, up and down turned sideways. The edge it can scroll toward fades, and the step
 * looked at is kept in view. The arrows move one step back or on.
 */
export function StepsBar({
  groups,
  looking,
  onOpen,
  onPrevious,
  onNext,
}: {
  groups: readonly StepGroup[];
  /** looking is the step shown now. */
  looking: StepTarget;
  onOpen(target: StepTarget): void;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  const { m } = useI18n();
  const scroller = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState<Edges>({ left: false, right: false });
  // The room a classic scroll bar keeps below the row is kept above it too, so the row stays level with the arrows.
  const [gutter, setGutter] = useState(0);
  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const left = el.scrollLeft > 1;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setEdges((e) => (e.left === left && e.right === right ? e : { left, right }));
    setGutter(el.offsetHeight - el.clientHeight);
  }, []);
  useEffect(() => {
    const el = scroller.current;
    if (!el || !row.current) return;
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    watch.observe(row.current);
    return () => watch.disconnect();
  }, [measure]);
  // The step looked at, or the one asked now, scrolls into view clear of the fading edges.
  const shown = useRef(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: on each step looked at and each change of the steps
  useEffect(() => {
    const el = scroller.current;
    const step = el?.querySelector<HTMLElement>('[aria-current="step"]') ?? el?.querySelector<HTMLElement>("[data-now]");
    if (!el || !step) return;
    const box = el.getBoundingClientRect();
    const at = step.getBoundingClientRect();
    const by = at.left < box.left + fade ? at.left - box.left - fade : at.right > box.right - fade ? at.right - box.right + fade : 0;
    if (by !== 0) el.scrollBy({ left: by, behavior: shown.current ? "smooth" : "instant" });
    shown.current = true;
    measure();
  }, [looking, groups]);
  // A wheel turned up or down scrolls the row sideways while it can go that way; at its ends the page scrolls on.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const by = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * el.clientWidth : e.deltaY;
      const room = by < 0 ? el.scrollLeft : el.scrollWidth - el.clientWidth - el.scrollLeft;
      if (room <= 1) return;
      e.preventDefault();
      el.scrollLeft += by;
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  const arrow = "flex size-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-line/50 disabled:opacity-30";
  let question = 0;
  const label = (step: Step) => {
    if (step.kind === "intro") return m.stepIntro;
    if (step.kind === "example") return m.workedExample;
    question += 1;
    return m.stepQuestion(question);
  };
  return (
    <nav aria-label={m.stepsBar} className="flex items-center gap-1">
      <button type="button" className={arrow} onClick={onPrevious} disabled={!onPrevious} aria-label={m.previousStep}>
        <CaretLeft size={18} weight="bold" />
      </button>
      <div className="relative min-w-0 flex-1">
        <div
          ref={scroller}
          onScroll={measure}
          className="scroll-on-hover overflow-x-auto overflow-y-hidden overscroll-x-contain"
          style={{ paddingTop: gutter }}
        >
          <div ref={row} className="flex items-center gap-3">
            {groups.map((g, gi) => (
              <fieldset
                // biome-ignore lint/suspicious/noArrayIndexKey: groups are positional
                key={gi}
                aria-label={g.knowledgePoint !== undefined ? m.step(g.knowledgePoint + 1, groups.length) : undefined}
                className="m-0 flex flex-1 items-center gap-1 border-0 p-0"
                style={{ flexGrow: g.steps.length }}
              >
                {g.steps.map((step, si) => {
                  const name = label(step);
                  const open = step.target;
                  const ringed = open && sameTarget(open, looking);
                  const now = step.marks.includes("current");
                  return (
                    <button
                      // biome-ignore lint/suspicious/noArrayIndexKey: steps are positional
                      key={si}
                      type="button"
                      disabled={!open}
                      onClick={() => open && onOpen(open)}
                      title={open ? name : `${name} · ${m.stepFuture}`}
                      aria-label={open ? name : `${name} · ${m.stepFuture}`}
                      aria-current={ringed ? "step" : undefined}
                      data-now={now || undefined}
                      className={`group flex h-6 min-w-3 flex-1 items-center rounded-full ${open ? "cursor-pointer" : "cursor-default"}`}
                    >
                      <span
                        className={`flex h-1.5 w-full gap-px overflow-hidden rounded-full transition-[height] ${open && !ringed ? "group-hover:h-2" : ""} ${
                          ringed ? "h-2.5 border-2 border-ink" : now ? "h-2" : ""
                        } ${step.kind === "question" ? "" : "opacity-80"}`}
                      >
                        {step.marks.map((mark, k) => (
                          // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional
                          <span key={k} className={`h-full flex-1 ${tone[mark]}`} />
                        ))}
                      </span>
                    </button>
                  );
                })}
              </fieldset>
            ))}
          </div>
        </div>
        <span
          aria-hidden
          className={`pointer-events-none absolute left-0 h-6 w-8 bg-linear-to-r from-page to-transparent transition-opacity ${edges.left ? "opacity-100" : "opacity-0"}`}
          style={{ top: gutter }}
        />
        <span
          aria-hidden
          className={`pointer-events-none absolute right-0 h-6 w-8 bg-linear-to-l from-page to-transparent transition-opacity ${edges.right ? "opacity-100" : "opacity-0"}`}
          style={{ top: gutter }}
        />
      </div>
      <button type="button" className={arrow} onClick={onNext} disabled={!onNext} aria-label={m.nextStep}>
        <CaretRight size={18} weight="bold" />
      </button>
    </nav>
  );
}

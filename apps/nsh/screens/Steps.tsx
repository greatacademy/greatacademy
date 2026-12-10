import { type Mark, type Step, type StepGroup, type StepTarget, sameTarget } from "@ga/design";
import { computed, effect, platform, Scroll, type ScrollRef, signal, untracked, View, type WheelEvent } from "nsh";

import { m } from "../lib/i18n.ts";
import { colors, eased, pressed } from "../lib/ui.tsx";

const tone = (mark: Mark): { color: string; opacity: number } => {
  switch (mark) {
    case "right":
      return { color: colors().good, opacity: 1 };
    case "wrong":
      return { color: colors().bad, opacity: 1 };
    case "done":
      return { color: colors().accent, opacity: 0.5 };
    case "current":
      return { color: colors().accent, opacity: 1 };
    default:
      return { color: colors().line, opacity: 1 };
  }
};

/** Labeled is a step with the name it is read out by. */
type Labeled = { step: Step; name: string };

function labeled(groups: readonly StepGroup[]): { knowledgePoint?: number; steps: Labeled[] }[] {
  let question = 0;
  return groups.map((g) => ({
    ...(g.knowledgePoint !== undefined && { knowledgePoint: g.knowledgePoint }),
    steps: g.steps.map((step) => {
      if (step.kind === "intro") return { step, name: m().stepIntro };
      if (step.kind === "example") return { step, name: m().workedExample };
      question += 1;
      return { step, name: m().stepQuestion(question) };
    }),
  }));
}

/**
 * StepArrow moves one step back or on through the steps bar. Its chevron is drawn, not a character: a font sets ‹ and
 * › below the middle of their line, which leaves them lower than the bar beside them.
 */
export function StepArrow(props: { back?: boolean; label: string; onPress?: () => void }) {
  return (
    <View
      role="button"
      accessibilityLabel={props.label}
      accessibilityState={{ disabled: !props.onPress }}
      onPress={() => props.onPress?.()}
      {...(props.onPress ? pressed("plain", { shrink: true }) : {})}
      hoverStyle={{ backgroundColor: colors().line }}
      style={{
        ...eased,
        alignItems: "center",
        borderRadius: 16,
        height: 32,
        justifyContent: "center",
        opacity: props.onPress ? 1 : 0.3,
        width: 32,
      }}
    >
      <View
        style={{
          borderBottomWidth: 2.5,
          borderColor: colors().muted,
          borderLeftWidth: 2.5,
          height: 9,
          rotate: props.back ? "45deg" : "-135deg",
          translate: [props.back ? 2 : -2, 0],
          width: 9,
        }}
      />
    </View>
  );
}

/** SEGMENT is the narrowest a segment gets, in points, so that it still reads; a session of more steps scrolls. */
const SEGMENT = 10;

/** FADE is how wide the edge a bar can scroll toward fades, about two segments. */
const FADE = 28;

/** LINE is how far a notch of a mouse wheel, reported in lines, moves the bar, in points. */
const LINE = 40;

/**
 * StepsBar is a session's steps as a row of segments, as on the web: a group per knowledge point in a lesson, each
 * step gone through opening to look back at, and the step looked at ringed. A segment is never narrower than SEGMENT; a
 * session of more steps than the bar holds, as a diagnostic of sixty questions, scrolls sideways, by a swipe or, on a
 * desktop, the wheel, up and down turned sideways. The edge it can scroll toward fades, the step looked at is kept in
 * view, and on a desktop a thin bar shows under the pointer, over the row, so that nothing moves; a phone, which swipes,
 * has none. The arrows move one step back or on.
 */
export function StepsBar(props: {
  groups: readonly StepGroup[];
  looking: StepTarget;
  onOpen: (target: StepTarget) => void;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  let scroller: ScrollRef | undefined;
  const offset = signal(0);
  const viewport = signal(0);
  const content = signal(0);
  // Where each group starts in the row, and each step in its group, from their layouts, to scroll a step into view.
  const groupAt = signal<Record<number, number>>({});
  const stepAt = signal<Record<string, { x: number; width: number }>>({});
  const canBack = computed(() => offset() > 1);
  const canOn = computed(() => offset() + viewport() < content() - 1);
  // On a desktop the row takes the wheel while it can scroll, a wheel turned up or down moving it sideways.
  const wheel = (e: WheelEvent) => {
    const d = Math.abs(e.delta.x) > Math.abs(e.delta.y) ? e.delta.x : e.delta.y;
    const by = e.deltaMode === "lines" ? d * LINE : d;
    scroller?.scrollTo({ x: Math.max(0, Math.min(offset() + by, content() - viewport())), animated: false });
  };
  // The step looked at, or the one asked now, scrolls into view clear of the fading edges.
  let shown = false;
  effect(() => {
    const groups = labeled(props.groups);
    let key: string | undefined;
    for (const [gi, g] of groups.entries())
      for (const [si, { step }] of g.steps.entries()) {
        const ringed = step.target && sameTarget(step.target, props.looking);
        if (ringed || (!key && step.marks.includes("current"))) key = `${gi}:${si}`;
      }
    const at = key ? stepAt()[key] : undefined;
    const group = key ? groupAt()[Number(key.split(":")[0])] : undefined;
    const width = viewport();
    if (!at || group === undefined || width <= 0) return;
    const left = group + at.x;
    const right = left + at.width;
    const now = untracked(offset);
    const to = left < now + FADE ? left - FADE : right > now + width - FADE ? right - width + FADE : now;
    if (to !== now) scroller?.scrollTo({ x: Math.max(0, Math.min(to, untracked(content) - width)), animated: shown });
    shown = true;
  });
  const fade = (side: "left" | "right") => {
    const page = colors().page;
    return `linear-gradient(${side === "left" ? 90 : 270}deg, ${page}, color-mix(in srgb, ${page} 0%, transparent))`;
  };
  return (
    <View role="navigation" accessibilityLabel={m().stepsBar} style={{ alignItems: "center", flexDirection: "row", gap: 2 }}>
      <StepArrow back label={m().previousStep} onPress={props.onPrevious} />
      <View style={{ flex: 1, height: 24 }}>
        <Scroll
          ref={(node) => (scroller = node)}
          horizontal
          bounces={false}
          scrollEventThrottle={16}
          onLayout={({ bounds }) => viewport.set(bounds.size.width)}
          onScroll={(e) => {
            offset.set(e.offset.x);
            viewport.set(e.size.width);
            content.set(e.contentSize.width);
          }}
          scrollbar={
            platform.desktop
              ? {
                  mode: "hover",
                  motion: { enter: 150, exit: 300 },
                  horizontal: {
                    style: { bottom: 0, height: 6, left: 0, position: "absolute", right: 0 },
                    thumbStyle: { backgroundColor: colors().muted, borderRadius: 2, height: 3, opacity: 0.5 },
                  },
                }
              : false
          }
          contentStyle={{ flexGrow: 1 }}
          style={{ flex: 1 }}
        >
          <View
            onLayout={({ bounds }) => content.set(bounds.size.width)}
            onWheel={platform.desktop && (canBack() || canOn()) ? wheel : undefined}
            style={{ alignItems: "center", flexDirection: "row", flexGrow: 1, gap: 8, height: 24 }}
          >
            <Each of={labeled(props.groups).map((group, index) => ({ group, index }))}>
              {(entry) => {
                const { group, index: gi } = entry();
                return (
                  <View
                    role="group"
                    accessibilityLabel={
                      group.knowledgePoint !== undefined ? m().step(group.knowledgePoint + 1, props.groups.length) : m().stepsBar
                    }
                    onLayout={({ bounds }) => groupAt.set({ ...untracked(groupAt), [gi]: bounds.origin.x })}
                    style={{ alignItems: "center", flexBasis: 0, flexDirection: "row", flexGrow: group.steps.length, gap: 3 }}
                  >
                    <Each of={group.steps.map((s, si) => ({ ...s, si }))}>
                      {(item) => {
                        const { step, name, si } = item();
                        const open = step.target;
                        // A function, so that the ring follows the step looked at.
                        const ringed = () => !!open && sameTarget(open, props.looking);
                        const now = step.marks.includes("current");
                        return (
                          <View
                            role={open ? "button" : "none"}
                            accessibilityLabel={open ? name : `${name} · ${m().stepFuture}`}
                            accessibilityState={{ current: ringed() ? "step" : false, disabled: !open }}
                            onPress={() => open && props.onOpen(open)}
                            onLayout={({ bounds }) =>
                              stepAt.set({ ...untracked(stepAt), [`${gi}:${si}`]: { x: bounds.origin.x, width: bounds.size.width } })
                            }
                            {...(open ? pressed("link") : {})}
                            style={{ ...eased, flexBasis: 0, flexGrow: 1, height: 24, justifyContent: "center", minWidth: SEGMENT }}
                          >
                            <View
                              style={{
                                borderColor: colors().ink,
                                borderRadius: 5,
                                borderWidth: ringed() ? 2 : 0,
                                flexDirection: "row",
                                gap: 1,
                                height: ringed() ? 10 : now ? 8 : 6,
                                opacity: step.kind === "question" ? 1 : 0.8,
                                overflow: "hidden",
                              }}
                            >
                              <Each of={[...step.marks]}>
                                {(mark) => <View style={{ backgroundColor: tone(mark()).color, flex: 1, opacity: tone(mark()).opacity }} />}
                              </Each>
                            </View>
                          </View>
                        );
                      }}
                    </Each>
                  </View>
                );
              }}
            </Each>
          </View>
        </Scroll>
        <View
          style={{
            backgroundImage: fade("left"),
            height: 24,
            left: 0,
            opacity: canBack() ? 1 : 0,
            pointerEvents: "none",
            position: "absolute",
            top: 0,
            width: FADE,
          }}
        />
        <View
          style={{
            backgroundImage: fade("right"),
            height: 24,
            opacity: canOn() ? 1 : 0,
            pointerEvents: "none",
            position: "absolute",
            right: 0,
            top: 0,
            width: FADE,
          }}
        />
      </View>
      <StepArrow label={m().nextStep} onPress={props.onNext} />
    </View>
  );
}

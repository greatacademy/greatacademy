const frame = "h-auto w-full max-w-sm";

/** PlacementArt draws a map of topics: what is known, what comes next, and what is still locked. */
export function PlacementArt() {
  const nodes: readonly (readonly [number, number, "known" | "next" | "locked"])[] = [
    [40, 40, "known"],
    [40, 110, "known"],
    [40, 180, "known"],
    [130, 70, "known"],
    [130, 150, "next"],
    [220, 40, "next"],
    [220, 110, "locked"],
    [220, 180, "locked"],
    [310, 75, "locked"],
    [310, 145, "locked"],
  ];
  const edges = [
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
    [3, 5],
    [3, 6],
    [4, 6],
    [4, 7],
    [5, 8],
    [6, 8],
    [6, 9],
    [7, 9],
  ] as const;
  const at = (i: number) => nodes[i] ?? ([0, 0, "locked"] as const);
  return (
    <svg viewBox="0 0 350 220" className={frame} aria-hidden="true">
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={at(a)[0]} y1={at(a)[1]} x2={at(b)[0]} y2={at(b)[1]} className="stroke-line" strokeWidth="2" />
      ))}
      {nodes.map(([x, y, kind]) => (
        <g key={`${x}-${y}`}>
          {kind === "next" && <circle cx={x} cy={y} r="20" className="fill-accent-soft" />}
          <circle
            cx={x}
            cy={y}
            r="12"
            strokeWidth="2"
            className={
              kind === "known"
                ? "fill-accent-fill stroke-accent-fill"
                : kind === "next"
                  ? "fill-accent-soft stroke-accent"
                  : "fill-surface stroke-line"
            }
          />
        </g>
      ))}
    </svg>
  );
}

/** StepsArt draws a lesson as a row of steps, each passed by two correct answers in a row. */
export function StepsArt() {
  const steps = [50, 135, 220, 305];
  return (
    <svg viewBox="0 0 350 220" className={frame} aria-hidden="true">
      <line x1="50" y1="90" x2="305" y2="90" className="stroke-line" strokeWidth="4" />
      <line x1="50" y1="90" x2="220" y2="90" className="stroke-accent-fill" strokeWidth="4" />
      {steps.map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy="90"
          r="20"
          strokeWidth="3"
          className={
            i < 2 ? "fill-accent-fill stroke-accent-fill" : i === 2 ? "fill-accent-soft stroke-accent" : "fill-surface stroke-line"
          }
        />
      ))}
      {steps.slice(0, 2).map((x) => (
        <path
          key={x}
          d={`M${x - 8} 90 l6 6 l11 -12`}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-on-accent-fill"
        />
      ))}
      <circle cx="208" cy="140" r="7" className="fill-accent-fill" />
      <circle cx="232" cy="140" r="7" className="fill-line" />
    </svg>
  );
}

/** ReviewArt draws memory fading ever more slowly, restored by reviews placed further and further apart. */
export function ReviewArt() {
  return (
    <svg viewBox="0 0 350 220" className={frame} aria-hidden="true">
      <line x1="20" y1="195" x2="335" y2="195" className="stroke-line" strokeWidth="2" />
      <line x1="20" y1="130" x2="335" y2="130" className="stroke-muted/60" strokeWidth="2" strokeDasharray="5 6" />
      <path
        d="M20 30 C 32 80, 45 110, 62 126 L62 30 C 82 78, 104 108, 132 126 L132 30 C 165 74, 205 106, 250 126 L250 30 C 275 55, 305 78, 335 92"
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        className="stroke-accent"
      />
      {[62, 132, 250].map((x) => (
        <circle key={x} cx={x} cy="30" r="7" className="fill-accent-fill" />
      ))}
    </svg>
  );
}

/** QuizArt draws a quiz of eight questions, the missed ones marked to come back. */
export function QuizArt() {
  const missed = new Set([2, 6]);
  return (
    <svg viewBox="0 0 350 220" className={frame} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => {
        const x = 50 + (i % 4) * 66;
        const y = 45 + Math.floor(i / 4) * 72;
        const miss = missed.has(i);
        return (
          <g key={`${x}-${y}`}>
            <rect
              x={x}
              y={y}
              width="52"
              height="56"
              rx="10"
              strokeWidth="2"
              className={miss ? "fill-page stroke-muted/60" : "fill-accent-soft stroke-accent"}
            />
            {miss ? (
              <path d={`M${x + 34} ${y + 22} a9 9 0 1 0 2 10`} fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-muted" />
            ) : (
              <path
                d={`M${x + 16} ${y + 28} l7 7 l13 -14`}
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-accent"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** PreviewText is the wording of ProductPreview. */
export interface PreviewText {
  course: string;
  progress: string;
  goal: string;
  goalValue: string;
  forecast: string;
  next: string;
  tasks: readonly { kind: string; title: string }[];
}

/**
 * ProductPreview draws a subject's Learn page in miniature, as a learner sees it: the course and how far it is, the
 * week's goal with its forecast, and the tasks that come next. It is a picture, hidden from assistive technology.
 */
export function ProductPreview({ text, mark = "∑", subject = "math" }: { text: PreviewText; mark?: string; subject?: string }) {
  return (
    <div aria-hidden className="relative select-none">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent-soft/70 blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
        <div className="flex items-center gap-1.5 border-b border-line bg-page px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </div>
        <div className="space-y-4 p-5" data-subject={subject}>
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-subject text-base font-semibold text-on-subject">
              {mark}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{text.course}</div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full w-[42%] rounded-full bg-subject" />
              </div>
            </div>
            <span className="shrink-0 text-xs text-muted">{text.progress}</span>
          </div>
          <div className="rounded-xl border border-line p-3">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-muted">{text.goal}</span>
              <span className="font-semibold">{text.goalValue}</span>
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1">
              {[1, 1, 1, 1, 0.6, 0, 0].map((v, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: the seven days of a week, fixed
                <span key={i} className={`h-6 rounded ${v === 1 ? "bg-accent-fill" : v > 0 ? "bg-accent-fill/45" : "bg-line"}`} />
              ))}
            </div>
            <div className="mt-2 text-xs text-accent">{text.forecast}</div>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium tracking-wide text-muted uppercase">{text.next}</div>
            {text.tasks.map((task, i) => (
              <div
                key={task.title}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${i === 0 ? "border-subject bg-subject-soft" : "border-line"}`}
              >
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${i === 0 ? "bg-subject text-on-subject" : "bg-line text-muted"}`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{task.kind}</span>
                  <span className="block truncate text-sm font-medium">{task.title}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** GuardianText is the wording of GuardianPreview. */
export interface GuardianText {
  title: string;
  name: string;
  today: string;
  week: string;
  sign: string;
  subjects: readonly { mark: string; name: string; today: string; week: string; share: number }[];
}

/** GuardianPreview draws a learner's card on a guardian's page in miniature: each subject against its goals, and a warning sign. */
export function GuardianPreview({ text, subjects }: { text: GuardianText; subjects: readonly string[] }) {
  return (
    <div aria-hidden className="select-none rounded-2xl border border-line bg-surface p-5 shadow-lift">
      <div className="mb-4 text-xs font-medium tracking-wide text-muted uppercase">{text.title}</div>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft font-semibold text-accent">
          {text.name.slice(0, 1)}
        </span>
        <span className="font-semibold">{text.name}</span>
      </div>
      <div className="mt-4 space-y-3">
        {text.subjects.map((s, i) => (
          <div key={s.name} data-subject={subjects[i]} className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm">
              <span className="inline-flex size-6 items-center justify-center rounded-md bg-subject text-xs font-semibold text-on-subject">
                {s.mark}
              </span>
              <span className="font-medium">{s.name}</span>
              <span className="ml-auto text-xs text-muted">
                {text.today} {s.today}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-subject" style={{ width: `${Math.round(s.share * 100)}%` }} />
              </div>
              <span className="shrink-0 text-right text-xs whitespace-nowrap text-muted">
                {text.week} {s.week}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-accent-soft px-3 py-2 text-sm text-accent">
        <span className="font-semibold">!</span> {text.sign}
      </div>
    </div>
  );
}

// Pictures of the public pages, drawn in the page's colors so they hold in light and dark. They show ideas, never
// figures: no lengths or counts in them stand for a measured amount.

/** TimeText is the wording of TimeArt. */
export interface TimeText {
  usual: string;
  ga: string;
  /** legend names, in order: new learning, review, already known, out of reach, forgotten, time to go further. */
  legend: readonly string[];
  label: string;
}

type Kind = "new" | "review" | "known" | "reach" | "forgot" | "free";

const KIND_CLASS: Record<Kind, string> = {
  new: "fill-accent-fill",
  review: "fill-accent-fill/45",
  known: "fill-line",
  reach: "fill-surface stroke-muted/70",
  forgot: "fill-muted/35 stroke-muted/35",
  free: "fill-accent-soft stroke-accent",
};

const USUAL: readonly (readonly [Kind, number])[] = [
  ["known", 104],
  ["new", 64],
  ["reach", 86],
  ["new", 56],
  ["forgot", 96],
  ["new", 60],
  ["known", 98],
];

const GA: readonly (readonly [Kind, number])[] = [
  ["new", 64],
  ["review", 22],
  ["new", 56],
  ["review", 22],
  ["new", 60],
  ["review", 22],
];

function Bar({ y, parts }: { y: number; parts: readonly (readonly [Kind, number])[] }) {
  let x = 20;
  return (
    <>
      {parts.map(([kind, w]) => {
        const at = x;
        x += w + 6;
        return (
          <rect
            key={`${kind}-${at}`}
            x={at}
            y={y}
            width={w}
            height="38"
            rx="8"
            strokeWidth={kind === "reach" || kind === "forgot" ? 2 : 0}
            className={KIND_CLASS[kind]}
          />
        );
      })}
    </>
  );
}

/**
 * TimeArt sets two ways through the same material side by side: the usual one, with time spent on what is known, out
 * of reach or forgotten, and Great Academy's, only new learning and short reviews, which leaves time to go further.
 */
export function TimeArt({ text }: { text: TimeText }) {
  const gaEnd = 20 + GA.reduce((sum, [, w]) => sum + w + 6, 0);
  const legend: readonly Kind[] = ["new", "review", "known", "reach", "forgot", "free"];
  return (
    <figure className="space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-7">
      <svg viewBox="0 0 640 220" className="h-auto w-full" role="img" aria-label={text.label}>
        <text x="20" y="30" className="fill-muted text-[13px] font-medium">
          {text.usual}
        </text>
        <Bar y={42} parts={USUAL} />
        <text x="20" y="130" className="fill-ink text-[13px] font-semibold">
          {text.ga}
        </text>
        <Bar y={142} parts={GA} />
        <rect
          x={gaEnd}
          y="142"
          width={620 - gaEnd}
          height="38"
          rx="8"
          strokeWidth="2"
          strokeDasharray="6 5"
          className="fill-accent-soft stroke-accent"
        />
        <path
          d={`M${gaEnd + 24} 161 h${620 - gaEnd - 70} m-10 -9 l10 9 l-10 9`}
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-accent"
        />
        <path d="M596 150 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" className="fill-accent" />
        <line x1="20" y1="200" x2="620" y2="200" className="stroke-line" strokeWidth="1.5" />
        <path d="M612 195 l8 5 l-8 5" fill="none" className="stroke-line" strokeWidth="1.5" />
      </svg>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        {legend.map((kind, i) => (
          <span key={kind} className="inline-flex items-center gap-2">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <rect
                x="1"
                y="1"
                width="14"
                height="14"
                rx="4"
                strokeWidth={kind === "reach" || kind === "forgot" || kind === "free" ? 2 : 0}
                strokeDasharray={kind === "free" ? "3 2" : undefined}
                className={KIND_CLASS[kind]}
              />
            </svg>
            {text.legend[i]}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/** FoundationArt draws knowledge built block on block, the fundamentals at the bottom, with a path climbing past the top. */
export function FoundationArt() {
  const rows: readonly (readonly string[])[] = [["+", "abc", "字", "÷"], ["x²", "Aa", "词"], ["f(x)", "¶"], ["∫"]];
  const w = 70;
  const h = 46;
  const gap = 8;
  return (
    <svg viewBox="0 0 360 340" className="h-auto w-full max-w-sm" aria-hidden="true">
      <circle cx="268" cy="52" r="46" className="fill-accent-soft" />
      {(
        [
          [306, 22],
          [334, 74],
          [226, 30],
        ] as const
      ).map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 8} l2.5 5.5 l5.5 2.5 l-5.5 2.5 l-2.5 5.5 l-2.5 -5.5 l-5.5 -2.5 l5.5 -2.5 z`}
          className="fill-accent"
        />
      ))}
      <path
        d="M206 66 C 222 58, 238 52, 254 44 S 282 28, 296 20"
        fill="none"
        strokeWidth="2.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
        className="stroke-accent"
      />
      <line x1="180" y1="102" x2="180" y2="58" strokeWidth="2.5" strokeLinecap="round" className="stroke-ink" />
      <path d="M180 58 l22 7 l-22 7 z" className="fill-accent" />
      {rows.map((row, r) => {
        const y = 318 - (r + 1) * (h + gap);
        const width = row.length * w + (row.length - 1) * gap;
        const x0 = 180 - width / 2;
        return row.map((label, i) => {
          const x = x0 + i * (w + gap);
          const top = r === rows.length - 1;
          return (
            <g key={label}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx="10"
                strokeWidth="2"
                className={
                  top ? "fill-accent-soft stroke-accent" : r === 0 ? "fill-accent-fill stroke-accent-fill" : "fill-surface stroke-line"
                }
              />
              <text
                x={x + w / 2}
                y={y + h / 2 + 6}
                textAnchor="middle"
                className={`text-[17px] font-semibold ${top ? "fill-accent" : r === 0 ? "fill-on-accent-fill" : "fill-muted"}`}
              >
                {label}
              </text>
            </g>
          );
        });
      })}
      <line x1="10" y1="320" x2="350" y2="320" strokeWidth="2" className="stroke-line" />
    </svg>
  );
}

/** BeliefArt draws a small sign for each of the beliefs on the approach page: foundations, growth, a tutor's attention. */
export function BeliefArt({ index }: { index: number }) {
  const common = { fill: "none", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 64 64" className="size-14" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="16" className="fill-accent-soft" />
      {index === 0 && (
        <>
          <rect x="14" y="40" width="36" height="10" rx="3" className="fill-accent" />
          <rect x="19" y="28" width="26" height="10" rx="3" className="fill-accent/60" />
          <rect x="25" y="16" width="14" height="10" rx="3" className="fill-accent/30" />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M14 48 h9 v-8 h9 v-9 h9 v-10 h9" {...common} className="stroke-accent" />
          <path d="M44 15 l6 6 l-6 0" {...common} className="stroke-accent" />
        </>
      )}
      {index === 2 && (
        <>
          <circle cx="24" cy="24" r="6" className="fill-accent" />
          <path d="M14 46 c0 -8 4 -12 10 -12 s10 4 10 12" {...common} className="stroke-accent" />
          <circle cx="42" cy="30" r="4.5" className="fill-accent/60" />
          <path d="M35 48 c0 -6 3 -9 7 -9 s7 3 7 9" {...common} className="stroke-accent/60" />
          <path d="M33 17 q6 -4 12 0" {...common} className="stroke-accent/60" />
        </>
      )}
    </svg>
  );
}

/** IdeaArt draws one of the four ideas from the science of learning: mastery, spacing, retrieval and interleaving. */
export function IdeaArt({ index }: { index: number }) {
  const line = { fill: "none", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 160 96" className="h-auto w-full" aria-hidden="true">
      {index === 0 && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={16 + i * 34}
              y={70 - i * 16}
              width="30"
              height={16 + i * 16}
              rx="5"
              className={i < 3 ? "fill-accent-fill" : "fill-accent-soft"}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${23 + i * 34} ${77 - i * 16} l5 5 l9 -10`} {...line} className="stroke-on-accent-fill" />
          ))}
          <circle cx="133" cy="40" r="6" className="fill-accent" />
        </>
      )}
      {index === 1 && (
        <>
          <line x1="12" y1="60" x2="150" y2="60" strokeWidth="2" className="stroke-line" />
          {[18, 34, 58, 96, 146].map((x, i) => (
            <circle key={x} cx={x} cy="60" r={i === 0 ? 8 : 6} className={i === 0 ? "fill-accent-fill" : "fill-accent-fill/45"} />
          ))}
          <path
            d="M18 42 q8 -14 16 0 M34 42 q12 -18 24 0 M58 42 q19 -24 38 0 M96 42 q25 -28 50 0"
            {...line}
            strokeWidth={2}
            className="stroke-muted"
          />
        </>
      )}
      {index === 2 && (
        <>
          <rect x="22" y="18" width="62" height="60" rx="10" strokeWidth="2.5" className="fill-surface stroke-line" />
          <text x="53" y="60" textAnchor="middle" className="fill-accent text-[32px] font-semibold">
            ?
          </text>
          <path d="M96 48 h34 m-10 -10 l10 10 l-10 10" {...line} className="stroke-accent" />
          <circle cx="140" cy="48" r="8" className="fill-accent-fill" />
        </>
      )}
      {index === 3 && (
        <>
          <circle cx="26" cy="48" r="12" className="fill-accent-fill" />
          <rect x="48" y="36" width="24" height="24" rx="5" className="fill-muted/50" />
          <path d="M96 36 l13 24 h-26 z" className="fill-accent-fill/45" />
          <circle cx="132" cy="48" r="12" className="fill-accent-fill" />
          <path d="M14 76 h132" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" className="stroke-line" />
        </>
      )}
    </svg>
  );
}

/**
 * LoopArt draws how a course runs: the diagnostic leads into a loop of lessons, reviews and quizzes. steps names them
 * in that order: diagnostic, lessons, reviews, quizzes.
 */
export function LoopArt({ steps, label }: { steps: readonly string[]; label: string }) {
  const cx = 200;
  const cy = 186;
  const r = 104;
  const at = (deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)] as const;
  const nodes = [-90, 30, 150].map(at);
  const line = { fill: "none", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 380 340" className="h-auto w-full max-w-sm" role="img" aria-label={label}>
      <circle cx={cx} cy={cy} r={r} strokeWidth="2.5" className="fill-none stroke-line" />
      {[-30, 90, 210].map((deg) => {
        const [x, y] = at(deg);
        return (
          <path
            key={deg}
            d="M-6 -7 L3 0 L-6 7"
            transform={`translate(${x} ${y}) rotate(${deg + 90})`}
            {...line}
            className="stroke-accent"
          />
        );
      })}
      <rect x="8" y="14" width="118" height="44" rx="12" strokeWidth="2" className="fill-surface stroke-accent" />
      <text x="67" y="42" textAnchor="middle" className="fill-accent text-[14px] font-semibold">
        {steps[0]}
      </text>
      <path d="M126 36 C 150 36, 160 50, 162 62" strokeDasharray="3 6" {...line} className="stroke-accent" />
      <path d="M155 56 l7 7 l5 -9" {...line} className="stroke-accent" />
      {nodes.map(([x, y], i) => (
        <g key={steps[i + 1]}>
          <circle cx={x} cy={y} r="34" strokeWidth="2.5" className={i === 0 ? "fill-accent-fill" : "fill-surface stroke-accent"} />
          {i === 0 && (
            <path
              d={`M${x - 14} ${y - 10} h12 v22 h-12 z M${x + 2} ${y - 10} h12 v22 h-12 z`}
              {...line}
              strokeWidth={2}
              className="stroke-on-accent-fill"
            />
          )}
          {i === 1 && (
            <>
              <path d={`M${x + 12} ${y - 4} a13 13 0 1 0 -3 12`} {...line} className="stroke-accent" />
              <path d={`M${x + 6} ${y - 6} l6 2 l2 -7`} {...line} className="stroke-accent" />
            </>
          )}
          {i === 2 && (
            <>
              <path d={`M${x - 13} ${y - 8} l4 4 l7 -8 M${x - 13} ${y + 8} l4 4 l7 -8`} {...line} className="stroke-accent" />
              <path d={`M${x + 3} ${y - 8} h10 M${x + 3} ${y + 8} h10`} {...line} className="stroke-muted" />
            </>
          )}
          <text
            x={x}
            y={i === 0 ? y - 44 : y + 56}
            textAnchor="middle"
            className={`text-[15px] font-semibold ${i === 0 ? "fill-accent" : "fill-ink"}`}
          >
            {steps[i + 1]}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** CurveText is the wording of CurveArt. */
export interface CurveText {
  lesson: string;
  review: string;
  half: string;
  time: string;
  label: string;
}

/**
 * CurveArt draws memory fading after a lesson and restored by each review, more slowly each time, so the reviews
 * spread out. The gaps show the shape of the schedule, not its days.
 */
export function CurveArt({ text }: { text: CurveText }) {
  const top = 40;
  const half = 112;
  const base = 184;
  const xs = [40, 92, 162, 262, 410, 640];
  let d = "";
  for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i] ?? 0;
    const b = xs[i + 1] ?? 0;
    const w = b - a;
    d += `${i === 0 ? "M" : "L"}${a} ${top} C ${a + w * 0.25} ${top + 46}, ${a + w * 0.6} ${half - 10}, ${b} ${half} `;
  }
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-7">
      <svg viewBox="0 0 660 230" className="h-auto w-full" role="img" aria-label={text.label}>
        <line x1="30" y1={base} x2="640" y2={base} strokeWidth="1.5" className="stroke-line" />
        <path d={`M632 ${base - 5} l8 5 l-8 5`} fill="none" strokeWidth="1.5" className="stroke-line" />
        <text x="640" y={base + 24} textAnchor="end" className="fill-muted text-[12px]">
          {text.time}
        </text>
        <line x1="30" y1={half} x2="640" y2={half} strokeWidth="1.5" strokeDasharray="4 6" className="stroke-muted/60" />
        <text x="636" y={half + 20} textAnchor="end" className="fill-muted text-[12px]">
          {text.half}
        </text>
        <path d={d} fill="none" strokeWidth="3" strokeLinejoin="round" className="stroke-accent" />
        {xs.slice(0, -1).map((x, i) => (
          <circle key={x} cx={x} cy={top} r={i === 0 ? 8 : 6.5} className={i === 0 ? "fill-accent-fill" : "fill-accent-fill/55"} />
        ))}
        <text x="40" y={top - 16} textAnchor="middle" className="fill-accent text-[13px] font-semibold">
          {text.lesson}
        </text>
        {xs.slice(1, -1).map((x) => (
          <line key={x} x1={x} y1={top + 10} x2={x} y2={base} strokeWidth="1" strokeDasharray="2 4" className="stroke-accent/40" />
        ))}
        <text x={xs[1]} y={base + 24} textAnchor="middle" className="fill-accent text-[12px] font-medium">
          {text.review}
        </text>
      </svg>
    </figure>
  );
}

/** GraphText is the wording of GraphArt. */
export interface GraphText {
  learned: string;
  frontier: string;
  later: string;
  label: string;
}

/** GraphArt draws a course as a graph of topics: learned ones below, the frontier ready to learn, and those beyond it. */
export function GraphArt({ text }: { text: GraphText }) {
  // Each node is [x, y, state]: 0 learned, 1 frontier, 2 later.
  const nodes = [
    [60, 220, 0],
    [150, 220, 0],
    [240, 220, 0],
    [320, 220, 0],
    [100, 150, 0],
    [200, 150, 1],
    [290, 150, 0],
    [60, 80, 1],
    [150, 80, 2],
    [250, 80, 1],
    [200, 18, 2],
  ] as const;
  const edges = [
    [0, 4],
    [1, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [3, 6],
    [4, 7],
    [4, 8],
    [5, 8],
    [6, 9],
    [8, 10],
    [9, 10],
  ] as const;
  const fill = ["fill-accent-fill stroke-accent-fill", "fill-accent-soft stroke-accent", "fill-surface stroke-line"];
  const legend = [text.learned, text.frontier, text.later];
  return (
    <figure className="space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
      <svg viewBox="0 -6 380 260" className="h-auto w-full" role="img" aria-label={text.label}>
        {edges.map(([a, b]) => {
          const [x1, y1] = nodes[a];
          const [x2, y2, s] = nodes[b];
          return (
            <line
              key={`${a}-${b}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth="2"
              strokeDasharray={s === 2 ? "4 5" : undefined}
              className={s === 2 ? "stroke-line" : "stroke-muted/50"}
            />
          );
        })}
        {nodes.map(([x, y, s]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="17" strokeWidth="2.5" className={fill[s]} />
            {s === 0 && (
              <path
                d={`M${x - 6} ${y} l4 4 l8 -9`}
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-on-accent-fill"
              />
            )}
            {s === 1 && <circle cx={x} cy={y} r="6" className="fill-accent-fill" />}
          </g>
        ))}
      </svg>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        {legend.map((name, i) => (
          <span key={name} className="inline-flex items-center gap-2">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <circle cx="8" cy="8" r="6" strokeWidth="2" className={fill[i]} />
            </svg>
            {name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/** PathArt draws a winding path up through milestones of several subjects to a flag: coming back to learning. */
export function PathArt() {
  const stops = [
    [60, 286, "½"],
    [150, 236, "Aa"],
    [96, 168, "x²"],
    [196, 118, "字"],
    [272, 150, "∫"],
  ] as const;
  return (
    <svg viewBox="0 0 360 340" className="h-auto w-full max-w-sm" aria-hidden="true">
      <circle cx="292" cy="58" r="40" className="fill-accent-soft" />
      <path
        d="M20 320 C 60 300, 40 290, 60 286 S 140 250, 150 236 S 70 190, 96 168 S 180 130, 196 118 S 262 160, 272 150 S 300 90, 300 74"
        fill="none"
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
        className="stroke-accent"
      />
      <line x1="300" y1="76" x2="300" y2="32" strokeWidth="2.5" strokeLinecap="round" className="stroke-ink" />
      <path d="M300 32 l24 8 l-24 8 z" className="fill-accent-fill" />
      {stops.map(([x, y, label], i) => (
        <g key={label}>
          <circle
            cx={x}
            cy={y}
            r="24"
            strokeWidth="2.5"
            className={i < 3 ? "fill-accent-fill stroke-accent-fill" : "fill-surface stroke-accent"}
          />
          <text
            x={x}
            y={y + 6}
            textAnchor="middle"
            className={`text-[16px] font-semibold ${i < 3 ? "fill-on-accent-fill" : "fill-accent"}`}
          >
            {label}
          </text>
        </g>
      ))}
      <line x1="10" y1="324" x2="350" y2="324" strokeWidth="2" className="stroke-line" />
    </svg>
  );
}

/**
 * FamilyArt draws a guardian beside their children's progress: each child's week against a goal mark. The bars are
 * pictures, not anyone's numbers.
 */
export function FamilyArt() {
  const rows = [
    [0.82, "fill-accent-fill"],
    [0.56, "fill-accent-fill/55"],
  ] as const;
  return (
    <svg viewBox="0 0 360 260" className="h-auto w-full max-w-sm" aria-hidden="true">
      <circle cx="300" cy="64" r="44" className="fill-accent-soft" />
      <rect x="20" y="70" width="260" height="168" rx="18" strokeWidth="2" className="fill-surface stroke-line" />
      <rect x="40" y="92" width="90" height="10" rx="5" className="fill-line" />
      {rows.map(([share, color], i) => {
        const y = 128 + i * 62;
        return (
          <g key={share}>
            <circle cx="58" cy={y + 12} r="16" className="fill-accent-soft" />
            <circle cx="58" cy={y + 7} r="5.5" className="fill-accent-fill" />
            <path d={`M48 ${y + 23} c0 -6 4 -9 10 -9 s10 3 10 9`} className="fill-accent-fill" />
            <rect x="88" y={y + 2} width="168" height="20" rx="10" className="fill-page" />
            <rect x="88" y={y + 2} width={168 * share} height="20" rx="10" className={color} />
            <line x1="222" y1={y - 4} x2="222" y2={y + 28} strokeWidth="2.5" strokeLinecap="round" className="stroke-ink" />
          </g>
        );
      })}
      <circle cx="306" cy="182" r="14" className="fill-accent-fill" />
      <path d="M282 238 c0 -22 10 -34 24 -34 s24 12 24 34 z" className="fill-accent-fill" />
      <path d="M294 52 l6 6 l12 -14" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
    </svg>
  );
}

/** QuestionArt draws a question asked and answered: a bubble with a question mark, an answer beside it, a check on it. */
export function QuestionArt() {
  return (
    <svg viewBox="0 0 360 320" className="h-auto w-full max-w-sm" aria-hidden="true">
      <circle cx="286" cy="70" r="46" className="fill-accent-soft" />
      <path
        d="M40 40 h160 a20 20 0 0 1 20 20 v80 a20 20 0 0 1 -20 20 h-112 l-28 26 v-26 h-20 a20 20 0 0 1 -20 -20 v-80 a20 20 0 0 1 20 -20 z"
        strokeWidth="2"
        className="fill-surface stroke-line"
      />
      <text x="120" y="122" textAnchor="middle" className="fill-accent text-[64px] font-semibold">
        ?
      </text>
      <path
        d="M160 156 h140 a20 20 0 0 1 20 20 v76 a20 20 0 0 1 -20 20 h-20 v26 l-28 -26 h-92 a20 20 0 0 1 -20 -20 v-76 a20 20 0 0 1 20 -20 z"
        strokeWidth="2"
        className="fill-accent-soft stroke-accent"
      />
      <rect x="180" y="184" width="112" height="10" rx="5" className="fill-accent-fill" />
      <rect x="180" y="206" width="92" height="10" rx="5" className="fill-accent-fill/45" />
      <rect x="180" y="228" width="104" height="10" rx="5" className="fill-accent-fill/45" />
      <circle cx="318" cy="160" r="18" className="fill-accent-fill" />
      <path
        d="M309 160 l6 6 l12 -13"
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-on-accent-fill"
      />
      {(
        [
          [252, 34],
          [330, 108],
        ] as const
      ).map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 8} l2.5 5.5 l5.5 2.5 l-5.5 2.5 l-2.5 5.5 l-2.5 -5.5 l-5.5 -2.5 l5.5 -2.5 z`}
          className="fill-accent"
        />
      ))}
    </svg>
  );
}

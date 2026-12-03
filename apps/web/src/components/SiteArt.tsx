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
  new: "fill-accent",
  review: "fill-good",
  known: "fill-line",
  reach: "fill-warn-soft stroke-warn",
  forgot: "fill-bad-soft stroke-bad",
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
                className={top ? "fill-accent-soft stroke-accent" : r === 0 ? "fill-good-soft stroke-good" : "fill-surface stroke-line"}
              />
              <text
                x={x + w / 2}
                y={y + h / 2 + 6}
                textAnchor="middle"
                className={`text-[17px] font-semibold ${top ? "fill-accent" : r === 0 ? "fill-good" : "fill-muted"}`}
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
              className={i < 3 ? "fill-good-soft" : "fill-accent-soft"}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${23 + i * 34} ${77 - i * 16} l5 5 l9 -10`} {...line} className="stroke-good" />
          ))}
          <circle cx="133" cy="40" r="6" className="fill-accent" />
        </>
      )}
      {index === 1 && (
        <>
          <line x1="12" y1="60" x2="150" y2="60" strokeWidth="2" className="stroke-line" />
          {[18, 34, 58, 96, 146].map((x, i) => (
            <circle key={x} cx={x} cy="60" r={i === 0 ? 8 : 6} className={i === 0 ? "fill-accent" : "fill-good"} />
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
          <circle cx="140" cy="48" r="8" className="fill-good" />
        </>
      )}
      {index === 3 && (
        <>
          <circle cx="26" cy="48" r="12" className="fill-accent" />
          <rect x="48" y="36" width="24" height="24" rx="5" className="fill-good" />
          <path d="M96 36 l13 24 h-26 z" className="fill-warn" />
          <circle cx="132" cy="48" r="12" className="fill-good" />
          <path d="M14 76 h132" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" className="stroke-line" />
        </>
      )}
    </svg>
  );
}

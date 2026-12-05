import { type ButtonHTMLAttributes, type CSSProperties, type ReactNode, useEffect, useState, useSyncExternalStore } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-accent-fill text-on-accent-fill shadow-sm hover:brightness-110 disabled:opacity-50",
  secondary: "border border-line bg-surface text-ink hover:bg-page disabled:opacity-50",
  ghost: "text-muted hover:bg-accent-soft hover:text-ink disabled:opacity-50",
  danger: "border border-bad/40 bg-surface text-bad hover:bg-bad-soft disabled:opacity-50",
};

/** menuPopup styles the panel of a dropdown menu. */
export const menuPopup =
  "max-h-[70vh] min-w-40 overflow-y-auto rounded-xl border border-line bg-surface p-1 text-sm shadow-lg outline-none";

/** menuItem styles an item of a dropdown menu. */
export const menuItem =
  "flex cursor-default items-center justify-between gap-4 rounded-lg px-3 py-2 outline-none select-none data-[highlighted]:bg-accent-soft";

/** buttonClass styles a button or a link as a button. */
export function buttonClass(variant: Variant = "primary", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed ${variants[variant]} ${extra}`;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}

export function Card({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`scroll-mt-20 rounded-2xl border border-line bg-surface p-6 shadow-card ${className}`}>
      {children}
    </div>
  );
}

export function Spinner({ label }: { label: string }) {
  return (
    <div role="status" className="flex animate-delayed-in items-center justify-center gap-3 py-16 text-muted">
      <span className="size-5 animate-spin rounded-full border-2 border-line border-t-accent" />
      {label}
    </div>
  );
}

export function ErrorNote({ message, onRetry, retry }: { message: string; onRetry?: () => void; retry?: string }) {
  return (
    <div role="alert" className="rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm text-bad">
      {message}
      {onRetry && (
        <button type="button" className="ml-3 font-medium underline" onClick={onRetry}>
          {retry}
        </button>
      )}
    </div>
  );
}

/** Bar is a thin progress bar from 0 to 1. */
export function Bar({ value, className = "bg-accent" }: { value: number; className?: string }) {
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-line"
      role="progressbar"
      aria-valuenow={Math.round(value * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`h-full rounded-full transition-all ${className}`} style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} />
    </div>
  );
}

/** PHONE is the media query of a phone's width, below Tailwind's `sm`. */
const PHONE = "(max-width: 639px)";

/** usePhone tells whether the window is as narrow as a phone's, and follows it as the window changes. */
export function usePhone(): boolean {
  return useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(PHONE);
      query.addEventListener("change", changed);
      return () => query.removeEventListener("change", changed);
    },
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}

/** reducedMotion is true when the learner asked the system for less motion. */
export function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** useCountUp counts from 0 up to a number over a moment, or shows it at once when motion is reduced. */
export function useCountUp(target: number, ms = 900): number {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (reducedMotion() || target === 0) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      setValue(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setValue(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, ms]);
  return value;
}

// The pieces of a burst: where each flies, how far it turns and its color, fixed so that every burst looks the same.
const pieces = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.21;
  const reach = 70 + ((i * 37) % 60);
  return {
    x: Math.round(Math.cos(angle) * reach),
    y: Math.round(Math.sin(angle) * reach * 0.8 - 20),
    r: ((i * 97) % 360) - 180,
    color: ["bg-accent", "bg-good", "bg-warn", "bg-subject"][i % 4],
    round: i % 2 === 0,
    delay: (i % 5) * 30,
  };
});

/** Burst throws a ring of confetti out of its center once, for a task passed; it shows nothing when motion is reduced. */
export function Burst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center motion-reduce:hidden">
      {pieces.map((p, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: the pieces are a fixed list
          key={i}
          className={`absolute animate-burst ${p.color} ${p.round ? "size-2 rounded-full" : "h-2.5 w-1.5 rounded-[2px]"}`}
          style={
            {
              "--burst-x": `${p.x}px`,
              "--burst-y": `${p.y}px`,
              "--burst-r": `${p.r}deg`,
              animationDelay: `${p.delay}ms`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

/** Ring is a round progress meter from 0 to 1 around its children, green once full. */
export function Ring({
  value,
  size = 44,
  stroke = 5,
  label,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-line" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          className={`transition-[stroke-dashoffset] duration-700 ${v >= 1 ? "stroke-good" : "stroke-accent"}`}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">{children}</span>
    </span>
  );
}

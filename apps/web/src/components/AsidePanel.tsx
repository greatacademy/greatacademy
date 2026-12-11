import { X } from "@phosphor-icons/react";
import { type ReactNode, useEffect } from "react";

/**
 * AsidePanel is the frame of what a session opens beside a problem without leaving it, such as the course's references
 * or its calculator: along the right edge of a wide screen, where the task moves left to make room, and over the lower
 * part of a phone's, where the task can scroll above it. It is not modal, so that the answer can be typed while it is
 * open; Escape closes it. Only one is open at a time.
 */
export function AsidePanel({
  id,
  title,
  closeLabel,
  onClose,
  head,
  tall = false,
  children,
}: {
  id: string;
  title: string;
  closeLabel: string;
  onClose(): void;
  /** head is shown under the title, such as tabs. */
  head?: ReactNode;
  /** tall lets the panel take more of a phone's screen, as a calculator's pad needs. */
  tall?: boolean;
  children: ReactNode;
}) {
  useEffect(() => {
    // The page keeps the task clear of the panel while it is open (styles.css, html[data-aside]).
    document.documentElement.dataset.aside = "";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", close);
    return () => {
      delete document.documentElement.dataset.aside;
      window.removeEventListener("keydown", close);
    };
  }, [onClose]);
  return (
    <aside
      id={id}
      aria-label={title}
      className={`fixed inset-x-0 bottom-0 z-30 flex ${tall ? "max-h-[64dvh]" : "max-h-[55dvh]"} flex-col rounded-t-2xl border-t border-line bg-surface shadow-lg lg:inset-y-0 lg:right-0 lg:left-auto lg:max-h-none lg:w-[28rem] lg:rounded-none lg:border-t-0 lg:border-l`}
    >
      <div className="flex items-start justify-between gap-3 border-b border-line px-5 pt-3 pb-2.5 lg:pt-4 lg:pb-3">
        <div className="min-w-0 space-y-2">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {head}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          title={closeLabel}
          className="-mr-2 shrink-0 rounded-lg p-2 text-muted transition hover:bg-accent-soft hover:text-ink"
        >
          <X size={18} />
        </button>
      </div>
      {children}
    </aside>
  );
}

/** AsideButton opens and closes a panel beside the problem from a session's bar. */
export function AsideButton({
  controls,
  label,
  icon,
  open,
  onToggle,
}: {
  controls: string;
  label: string;
  icon: ReactNode;
  open: boolean;
  onToggle(): void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
      title={label}
      className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm transition ${
        open ? "border-accent bg-accent-soft text-accent" : "border-line text-muted hover:text-ink"
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

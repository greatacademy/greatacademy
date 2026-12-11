import type { Reference } from "@ga/proto/catalog/v1/catalog_pb";
import { Books, X } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { catalog } from "../lib/rpc.ts";
import { Markdown } from "./Markdown.tsx";

/** useReferences fetches the references a course offers beside its problems, once a session; empty for most courses. */
export function useReferences(courseId: string | undefined) {
  return useQuery({
    queryKey: ["references", courseId],
    queryFn: () => catalog.listReferences({ courseId: courseId ?? "" }),
    enabled: !!courseId,
    staleTime: Number.POSITIVE_INFINITY,
    select: (r) => r.references,
  });
}

/** ReferencesButton opens and closes the references from a session's bar. */
export function ReferencesButton({ open, onToggle }: { open: boolean; onToggle(): void }) {
  const { m } = useI18n();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="references-panel"
      title={m.references}
      className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm transition ${
        open ? "border-accent bg-accent-soft text-accent" : "border-line text-muted hover:text-ink"
      }`}
    >
      <Books size={18} />
      <span className="hidden sm:inline">{m.references}</span>
    </button>
  );
}

/**
 * ReferencesPanel shows a course's references beside the problem without leaving it: along the right edge of a wide
 * screen, where the task moves left to make room, and over the lower part of a phone's, where the task can scroll above
 * it. It is not modal, so that the answer can be typed while it is open; Escape closes it. One reference is shown at a
 * time, chosen by its title.
 */
export function ReferencesPanel({ references, onClose }: { references: readonly Reference[]; onClose(): void }) {
  const { m, tx } = useI18n();
  const [shown, setShown] = useState(references[0]?.id);
  const body = useRef<HTMLDivElement>(null);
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
  const current = references.find((r) => r.id === shown) ?? references[0];
  if (!current) return null;
  return (
    <aside
      id="references-panel"
      aria-label={m.references}
      className="fixed inset-x-0 bottom-0 z-30 flex max-h-[55dvh] flex-col rounded-t-2xl border-t border-line bg-surface shadow-lg lg:inset-y-0 lg:right-0 lg:left-auto lg:max-h-none lg:w-[28rem] lg:rounded-none lg:border-t-0 lg:border-l"
    >
      <div className="flex items-start justify-between gap-3 border-b border-line px-5 pt-4 pb-3">
        <div className="min-w-0 space-y-2">
          <h2 className="text-lg font-semibold tracking-tight">{m.references}</h2>
          {references.length > 1 && (
            <div className="flex flex-wrap gap-1.5" role="tablist">
              {references.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={r.id === current.id}
                  onClick={() => {
                    setShown(r.id);
                    body.current?.scrollTo({ top: 0 });
                  }}
                  className={`rounded-full border px-2.5 py-1 text-xs transition ${
                    r.id === current.id ? "border-accent bg-accent-soft font-medium text-accent" : "border-line text-muted hover:text-ink"
                  }`}
                >
                  {tx(r.title)}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={m.closeReferences}
          title={m.closeReferences}
          className="-mr-2 shrink-0 rounded-lg p-2 text-muted transition hover:bg-accent-soft hover:text-ink"
        >
          <X size={18} />
        </button>
      </div>
      <div
        ref={body}
        role="tabpanel"
        className="flex-1 overflow-y-auto overscroll-contain px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <h3 className="mb-1 font-semibold">{tx(current.title)}</h3>
        <Markdown source={tx(current.body)} className="text-sm" />
      </div>
    </aside>
  );
}

import type { Reference } from "@ga/proto/catalog/v1/catalog_pb";
import { Books } from "@phosphor-icons/react";
import { useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { catalog } from "../lib/rpc.ts";
import { AsideButton, AsidePanel } from "./AsidePanel.tsx";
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
  return <AsideButton controls="references-panel" label={m.references} icon={<Books size={18} />} open={open} onToggle={onToggle} />;
}

/** ReferencesPanel shows a course's references beside the problem (AsidePanel), one at a time, chosen by its title. */
export function ReferencesPanel({ references, onClose }: { references: readonly Reference[]; onClose(): void }) {
  const { m, tx } = useI18n();
  const [shown, setShown] = useState(references[0]?.id);
  const body = useRef<HTMLDivElement>(null);
  const current = references.find((r) => r.id === shown) ?? references[0];
  if (!current) return null;
  return (
    <AsidePanel
      id="references-panel"
      title={m.references}
      closeLabel={m.closeReferences}
      onClose={onClose}
      head={
        references.length > 1 && (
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
        )
      }
    >
      <div
        ref={body}
        role="tabpanel"
        className="flex-1 overflow-y-auto overscroll-contain px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      >
        <h3 className="mb-1 font-semibold">{tx(current.title)}</h3>
        <Markdown source={tx(current.body)} className="text-sm" />
      </div>
    </AsidePanel>
  );
}

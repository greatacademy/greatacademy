import type { GetDashboardResponse } from "@ga/proto/learning/v1/learning_pb";
import { Band } from "@ga/proto/privacy/v1/privacy_pb";
import { LockKeyOpen } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";

import { useAccess } from "../lib/access.ts";
import { useBillingText } from "../lib/billing-text.ts";
import { buttonClass, Card } from "./ui.tsx";

/**
 * FreePart tells a learner without a plan for the subject how much of its free part is left, and offers the plan
 * (docs/billing.md §1): an adult buys it, a teen asks a guardian from the plans page, a child is told to ask. A guardian
 * watching a learner sees what is left and buys for them.
 */
export function FreePart({ d, learnerId }: { d: GetDashboardResponse; learnerId?: string }) {
  const t = useBillingText();
  const access = useAccess();
  const free = d.free;
  if (!free) return null;
  const done = free.lessonsLeft <= 0;
  const child = !learnerId && access?.band === Band.CHILD;
  return (
    <Card className="space-y-3 border-accent/30">
      <h2 className="flex items-center gap-2 font-semibold">
        <LockKeyOpen size={20} weight="duotone" className="text-accent" /> {t.freeTitle}
      </h2>
      <p className="text-sm">
        {learnerId ? t.freeLearner(free.lessonsLeft, free.lessons) : done ? t.freeDone : t.freeLeft(free.lessonsLeft, free.lessons)}
      </p>
      {child ? (
        <p className="text-sm text-muted">{t.freeAsk}</p>
      ) : (
        <Link
          to="/plans"
          search={{ scope: d.subjectId, ...(learnerId && { learner: learnerId }) }}
          className={buttonClass(done ? "primary" : "secondary")}
        >
          {t.buyPlan}
        </Link>
      )}
    </Card>
  );
}

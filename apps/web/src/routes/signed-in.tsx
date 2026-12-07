import { Code, ConnectError } from "@connectrpc/connect";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import type { AgeAnswer } from "../components/AgeQuestion.tsx";
import { PENDING_AGE, useFinishSignIn } from "../components/SignInOptions.tsx";
import { Spinner } from "../components/ui.tsx";
import { useI18n } from "../lib/i18n.tsx";
import { privacy } from "../lib/rpc.ts";

export const Route = createFileRoute("/signed-in")({
  validateSearch: (s: Record<string, unknown>): { next?: string } => (typeof s.next === "string" ? { next: s.next } : {}),
  component: SignedIn,
});

/**
 * SignedIn is where Google's and Apple's sign-in come back to: it stores the age answer sign-up kept (PENDING_AGE), if
 * any, then goes on as any sign-in does. An account that has not answered is asked at /age.
 */
function SignedIn() {
  const { m } = useI18n();
  const { next } = Route.useSearch();
  const finish = useFinishSignIn(next);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void (async () => {
      const kept = sessionStorage.getItem(PENDING_AGE);
      sessionStorage.removeItem(PENDING_AGE);
      if (kept) {
        try {
          await privacy.setAge(JSON.parse(kept) as AgeAnswer);
        } catch (e) {
          // An account that had answered already, as one that existed, keeps its answer.
          if (!(e instanceof ConnectError && e.code === Code.FailedPrecondition)) console.warn("age not stored", e);
        }
      }
      await finish();
    })();
  }, [finish]);
  return <Spinner label={m.loading} />;
}

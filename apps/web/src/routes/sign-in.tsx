import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "../components/AuthForm.tsx";
import { socialError } from "../components/SignInOptions.tsx";
import { useSignedOutOnly } from "../lib/hooks.ts";
import { useI18n } from "../lib/i18n.tsx";
import { sessionHint } from "../lib/session-cookie.ts";

/** SignInSearch is where to go after signing in, and what Google's or Apple's sign-in came back with when it failed. */
interface SignInSearch {
  next?: string;
  error?: string;
  provider?: string;
}

const text = (v: unknown) => (typeof v === "string" ? v : undefined);

export const Route = createFileRoute("/sign-in")({
  validateSearch: (s: Record<string, unknown>): SignInSearch => {
    const [next, error, provider] = [text(s.next), text(s.error), text(s.provider)];
    return { ...(next && { next }), ...(error && { error }), ...(provider && { provider }) };
  },
  loader: sessionHint,
  staleTime: Number.POSITIVE_INFINITY,
  component: function Page() {
    const { m } = useI18n();
    const { next, error, provider } = Route.useSearch();
    const show = useSignedOutOnly(Route.useLoaderData(), next);
    const notice = socialError(m, error, provider);
    return show ? <AuthForm mode="sign-in" next={next} {...(notice && { notice })} /> : null;
  },
});

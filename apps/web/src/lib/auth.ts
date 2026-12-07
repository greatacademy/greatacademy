import { passkeyClient } from "@better-auth/passkey/client";
import { useQuery } from "@tanstack/react-query";
import { emailOTPClient, usernameClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

/** authClient is better-auth's client, under the site's own /api/auth. */
export const authClient = createAuthClient({
  basePath: "/api/auth",
  plugins: [usernameClient(), passkeyClient(), emailOTPClient()],
});

/** useSession is the signed-in session, or null; isPending until it is known. */
export const useSession = authClient.useSession;

/** SocialProvider is an outside account that may sign in. */
export type SocialProvider = "google" | "apple";

/** useSocialProviders are the outside accounts the server signs in with, as configured there; none until known. */
export function useSocialProviders(): readonly SocialProvider[] {
  const { data } = useQuery({
    queryKey: ["sign-in-methods"],
    queryFn: async () => {
      const res = await authClient.$fetch<{ social: SocialProvider[] }>("/sign-in-methods", { method: "GET" });
      return res.data?.social ?? [];
    },
    staleTime: Number.POSITIVE_INFINITY,
  });
  return data ?? [];
}

/** errorCode is the code of a refusal from the account service, or "" when it has none. */
export const errorCode = (error: { code?: string } | object | null | undefined): string =>
  error && "code" in error && typeof error.code === "string" ? error.code : "";

/**
 * PASSKEY_CANCELLED are the codes of a passkey prompt the person closed or let time out, which is no failure: the
 * browser says only NotAllowedError, which the WebAuthn library passes through.
 */
export const PASSKEY_CANCELLED = new Set(["AUTH_CANCELLED", "ERROR_CEREMONY_ABORTED", "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY"]);

/**
 * useAuthAccounts are the signed-in account's ways to sign in besides passkeys, each its provider ("credential" for a
 * password, "google", "apple") and the id that unlinks it.
 */
export function useAuthAccounts(signedIn: boolean) {
  return useQuery({
    queryKey: ["auth-accounts"],
    enabled: signedIn,
    queryFn: async () => {
      const res = await authClient.listAccounts();
      if (res.error) throw new Error(res.error.message ?? "accounts");
      return res.data.map((a) => ({ provider: a.providerId, id: a.id }));
    },
  });
}

import { AccessStatus } from "@ga/proto/privacy/v1/privacy_pb";
import { signal, Text } from "nsh";
import { Link, NavPage } from "nsh/base";

import { access, sendVerification, sessionUser, signOut } from "../lib/auth.ts";
import { errorText, m } from "../lib/i18n.ts";
import { SITE_URL } from "../lib/rpc.ts";
import { Action, colors, eased, FormPage, headerStyle, Muted, pressed, Title } from "../lib/ui.tsx";
import { Header } from "./Header.tsx";
import { InviteGuardian } from "./Settings.tsx";

/** Access explains why study is not available to this account, without losing anything. */
export function Access() {
  return (
    <If when={access()?.status === AccessStatus.NEEDS_VERIFICATION} else={<Refused />}>
      <Verify />
    </If>
  );
}

/** Refused explains a market closed to the learner's age, or a guardian's consent still to come. */
function Refused() {
  const closed = () => access()?.status === AccessStatus.MARKET_CLOSED;
  const title = () => (closed() ? m().closedTitle : m().guardianTitle);
  return (
    <NavPage headerStyle={headerStyle()} title={title()} header={<Header title={title()} />} headerBackVisible={false}>
      <FormPage>
        <Title>{title()}</Title>
        <Muted>{closed() ? m().closedBody : m().guardianBody}</Muted>
        <If when={!closed()}>
          <InviteGuardian />
        </If>
        <Link href={`${SITE_URL}/settings`} {...pressed("link")} style={eased}>
          <Text style={{ color: colors().accent }}>{m().settingsOnWeb}</Text>
        </Link>
        <Action label={m().signOut} onPress={signOut} />
      </FormPage>
    </NavPage>
  );
}

/**
 * Verify asks a new account to open the link sent to its address, and sends it again on request. The app asks the
 * server again when it comes back from the mail app, and leaves this page once the address is verified.
 */
function Verify() {
  const note = signal("");
  const busy = signal(false);
  const email = () => sessionUser()?.email ?? "";
  const resend = async () => {
    busy.set(true);
    try {
      await sendVerification(email(), "/");
      note.set(m().inboxSent);
    } catch (e) {
      note.set(errorText(e));
    }
    busy.set(false);
  };
  const check = () => {
    note.set(m().inboxNotYet);
    sessionUser.refetch();
    access.refetch();
  };
  return (
    <NavPage headerStyle={headerStyle()} title={m().inboxTitle} header={<Header title={m().inboxTitle} />} headerBackVisible={false}>
      <FormPage>
        <Title>{m().inboxTitle}</Title>
        <Muted>{m().inboxBody.replace("{email}", email())}</Muted>
        <If when={note()}>
          <Text style={{ color: colors().ink, fontSize: 14 }}>{note()}</Text>
        </If>
        <Action label={m().inboxCheck} disabled={busy()} onPress={check} />
        <Text
          role="button"
          onPress={() => void resend()}
          {...pressed("link")}
          style={{ ...eased, color: colors().accent, fontSize: 15, fontWeight: "600", paddingVertical: 6 }}
        >
          {m().inboxResend}
        </Text>
        <Text
          role="button"
          onPress={() => void signOut()}
          {...pressed("link")}
          style={{ ...eased, color: colors().muted, fontSize: 15, paddingVertical: 6 }}
        >
          {m().signOut}
        </Text>
      </FormPage>
    </NavPage>
  );
}

import { signal, Text, View } from "nsh";
import { NavPage } from "nsh/base";

import { sendSignInCode, signIn, signInWithCode } from "../lib/auth.ts";
import { errorText, m } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { Action, colors, ErrorNote, eased, Field, FormPage, headerStyle, Muted, pressed } from "../lib/ui.tsx";
import { Header } from "./Header.tsx";
import { createTurnstile } from "./Turnstile.tsx";

/**
 * SignIn starts a session with an email address or a username and the password, or with a code emailed to the
 * address. Passkeys and Google or Apple sign in on the web.
 */
export function SignIn() {
  const login = signal("");
  const password = signal("");
  const byCode = signal(false);
  const sent = signal(false);
  const code = signal("");
  const busy = signal(false);
  const error = signal("");
  const check = createTurnstile();

  async function run(task: () => Promise<void>, resetCheck: boolean) {
    error.set("");
    busy.set(true);
    try {
      await task();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      if (resetCheck) check.reset();
      busy.set(false);
    }
  }

  const submit = () =>
    run(async () => {
      try {
        await signIn(login(), password(), check.token());
      } catch (e) {
        check.reset();
        throw e;
      }
    }, false);
  const send = () =>
    run(async () => {
      await sendSignInCode(login(), check.token());
      code.set("");
      sent.set(true);
    }, true);
  const enter = () => run(() => signInWithCode(login(), code()), false);
  const switchTo = (codes: boolean) => {
    byCode.set(codes);
    sent.set(false);
    error.set("");
  };

  return (
    <NavPage headerStyle={headerStyle()} title={m().signIn} header={<Header title={m().signIn} />}>
      <FormPage>
        <If
          when={byCode()}
          else={
            <>
              <Field
                label={m().emailOrUsername}
                value={login()}
                onChange={(v) => login.set(v)}
                keyboardType="email-address"
                autoComplete="username"
              />
              <Field label={m().password} value={password()} onChange={(v) => password.set(v)} masked autoComplete="current-password" />
              <Text
                role="button"
                onPress={() => nav.push({ name: "forgot-password" })}
                {...pressed("link")}
                style={{ ...eased, color: colors().accent, fontSize: 14 }}
              >
                {m().forgotPassword}
              </Text>
              <check.Box />
              <If when={error()}>
                <ErrorNote message={error()} />
              </If>
              <Action label={m().signIn} disabled={busy() || !login().trim() || !password() || !check.ready()} onPress={submit} />
            </>
          }
        >
          <If
            when={sent()}
            else={
              <>
                <Field label={m().email} value={login()} onChange={(v) => login.set(v)} keyboardType="email-address" autoComplete="email" />
                <check.Box />
                <If when={error()}>
                  <ErrorNote message={error()} />
                </If>
                <Action label={m().codeSend} disabled={busy() || !login().includes("@") || !check.ready()} onPress={send} />
              </>
            }
          >
            <Muted>{m().codeSentTo.replace("{email}", login().trim())}</Muted>
            <Field label={m().codeLabel} value={code()} onChange={(v) => code.set(v)} keyboardType="number-pad" />
            <If when={error()}>
              <ErrorNote message={error()} />
            </If>
            <Action label={m().signIn} disabled={busy() || code().replace(/\s+/g, "").length !== 6} onPress={enter} />
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text
                role="button"
                onPress={() => sent.set(false)}
                {...pressed("link")}
                style={{ ...eased, color: colors().accent, fontSize: 14 }}
              >
                {m().otherAddress}
              </Text>
              <Text
                role="button"
                onPress={() => !busy() && check.ready() && void send()}
                {...pressed("link")}
                style={{ ...eased, color: colors().accent, fontSize: 14 }}
              >
                {m().codeResend}
              </Text>
            </View>
            <check.Box />
          </If>
        </If>
        <Text
          role="button"
          onPress={() => switchTo(!byCode())}
          {...pressed("link")}
          style={{ ...eased, color: colors().accent, fontSize: 14, textAlign: "center" }}
        >
          {byCode() ? m().signInWithPassword : m().signInWithCode}
        </Text>
        <View style={{ alignItems: "center", flexDirection: "row", gap: 6, justifyContent: "center" }}>
          <Muted>{m().noAccount}</Muted>
          <Text
            role="button"
            onPress={() => nav.replace({ name: "sign-up" })}
            {...pressed("link")}
            style={{ ...eased, color: colors().accent, fontSize: 14 }}
          >
            {m().signUp}
          </Text>
        </View>
      </FormPage>
    </NavPage>
  );
}

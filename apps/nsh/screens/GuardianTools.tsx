import { Band } from "@ga/proto/privacy/v1/privacy_pb";
import { computed, Picker, platform, signal, Text, View } from "nsh";

import { access } from "../lib/auth.ts";
import { errorText, m, regionName } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { p } from "../lib/privacy-text.ts";
import { query } from "../lib/query.ts";
import { billing, privacy } from "../lib/rpc.ts";
import {
  Action,
  Card,
  Choice,
  ConfirmField,
  colors,
  ErrorNote,
  Field,
  MonthField,
  type MonthOfYear,
  Muted,
  Quiet,
  Row,
} from "../lib/ui.tsx";
import { openWeb } from "./Settings.tsx";

/** MAX_FORM is the largest signed form the server takes, in bytes. */
const MAX_FORM = 5 * 1024 * 1024;

/** FORM_TYPES are the media types of a signed form, by the extension a picker reports. */
const FORM_TYPES: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg" };

/**
 * GuardianTools lets an adult verify as a guardian and then add a child's account, as the web's guardian page does
 * (docs/experience.md §5): with billing on, each child needs a plan bought first, and a card payment verifies the
 * guardian too (docs/billing.md §2, §7); otherwise, or instead, a signed form uploaded from the files or photos.
 */
export function GuardianTools(props: { onAdded?: () => void }) {
  const adult = () => access()?.band === Band.ADULT;
  const billingOn = () => access()?.billing === true;
  const state = query(["guardian-tools"], async ({ signal: abort }) => {
    const [verification, subs] = await Promise.all([
      privacy.getVerification({}, { signal: abort }),
      billingOn() ? billing.listSubscriptions({}, { signal: abort }) : Promise.resolve(undefined),
    ]);
    return { verification, subs };
  });
  const busy = signal(false);
  const error = signal("");
  const added = signal(false);

  // A plan bought for the next child, not yet theirs, lets the guardian add one.
  const waiting = computed(
    () =>
      state()?.subs?.subscriptions.some((s) => s.payer && s.learnerId === "" && !s.refunded && Number(s.paidUntil) > Date.now()) ?? false,
  );

  const send = async (pick: () => Promise<{ data: Uint8Array; contentType: string } | "tooLarge" | null>) => {
    error.set("");
    try {
      const picked = await pick();
      if (picked === null) return;
      if (picked === "tooLarge") {
        error.set(p().verifyTooLarge);
        return;
      }
      busy.set(true);
      await privacy.submitVerification({ form: picked.data, contentType: picked.contentType });
      state.refetch();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const pickFile = () =>
    send(async () => {
      const [picked] = await Picker.pickFiles({
        filters: [{ name: "PDF, PNG, JPEG", extensions: ["pdf", "png", "jpg", "jpeg"] }],
        maxSize: MAX_FORM,
      });
      if (!picked) return null;
      if (!picked.file || picked.size > MAX_FORM) return "tooLarge";
      const extension = picked.name.split(".").at(-1)?.toLowerCase() ?? "";
      const contentType = FORM_TYPES[extension] ?? picked.type;
      return { data: new Uint8Array(await picked.file.arrayBuffer()), contentType };
    });
  const pickPhoto = () =>
    send(async () => {
      const [picked] = await Picker.pickImages({ maxDimension: 2400, quality: 0.85 });
      if (!picked) return null;
      if (picked.file.size > MAX_FORM) return "tooLarge";
      return { data: new Uint8Array(await picked.file.arrayBuffer()), contentType: picked.file.type || "image/jpeg" };
    });

  const BuyForChild = () => (
    <View style={{ gap: 8 }}>
      <Muted>{p().buyForChildBody}</Muted>
      <Quiet label={p().buyForChild} onPress={() => nav.push({ name: "plans" })} />
    </View>
  );

  return (
    <If when={adult() ? state() : undefined}>
      {(loaded) => {
        const status = () => loaded().verification.status;
        return (
          <If
            when={status() === "approved"}
            else={
              <Card>
                <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{p().verifyTitle}</Text>
                <If
                  when={status() === "pending"}
                  else={
                    <View style={{ gap: 12 }}>
                      <If when={billingOn()}>
                        <BuyForChild />
                        <Muted>{p().orForm}</Muted>
                      </If>
                      <If when={status() === "refused"}>
                        <Text style={{ color: colors().warn, fontSize: 14 }}>{p().verifyRefused(loaded().verification.reason)}</Text>
                      </If>
                      <Muted>{p().verifyBody}</Muted>
                      <Row title={p().verifyForm} onPress={() => void openWeb("/legal/guardian-form")} />
                      <Quiet label={p().verifyFile} disabled={busy()} onPress={() => void pickFile()} />
                      <If when={!platform.desktop}>
                        <Quiet label={p().verifyPhoto} disabled={busy()} onPress={() => void pickPhoto()} />
                      </If>
                      <If when={error()}>
                        <ErrorNote message={error()} />
                      </If>
                    </View>
                  }
                >
                  <Text android={{ accessibilityLiveRegion: "polite" }} style={{ color: colors().ink, fontSize: 14 }}>
                    {p().verifyPending}
                  </Text>
                </If>
              </Card>
            }
          >
            <If
              when={!billingOn() || waiting() || added()}
              else={
                <Card>
                  <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{p().addChildTitle}</Text>
                  <Text style={{ color: colors().good, fontSize: 14 }}>{p().verifyApproved}</Text>
                  <BuyForChild />
                </Card>
              }
            >
              <AddChild
                onAdded={() => {
                  added.set(true);
                  state.refetch();
                  props.onAdded?.();
                }}
              />
            </If>
          </If>
        );
      }}
    </If>
  );
}

/** AddChild is the form that makes a child's account under a verified guardian: no email, a username and a password. */
function AddChild(props: { onAdded: () => void }) {
  const countries = query(["countries"], ({ signal: abort }) => privacy.listCountries({}, { signal: abort }));
  const name = signal("");
  const username = signal("");
  const password = signal("");
  const again = signal("");
  const country = signal<string | null>(null);
  const born = signal<MonthOfYear | null>(null);
  const busy = signal(false);
  const error = signal("");
  const done = signal(false);

  const countryItems = computed(() => [
    ...(countries()?.countries ?? [])
      .map((code) => ({ value: code, title: regionName(code) }))
      .sort((a, b) => a.title.localeCompare(b.title)),
    { value: "other", title: m().otherCountry },
  ]);
  const complete = () =>
    name().trim() !== "" &&
    username().trim().length >= 3 &&
    password().length >= 8 &&
    again() === password() &&
    country() !== null &&
    born() !== null;

  const submit = async () => {
    busy.set(true);
    error.set("");
    done.set(false);
    try {
      await privacy.addChild({
        name: name().trim(),
        username: username().trim(),
        password: password(),
        country: country() ?? "",
        birthYear: born()?.year ?? 0,
        birthMonth: born()?.month ?? 0,
      });
      name.set("");
      username.set("");
      password.set("");
      again.set("");
      country.set(null);
      born.set(null);
      done.set(true);
      props.onAdded();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };

  return (
    <Card>
      <Text style={{ color: colors().ink, fontSize: 17, fontWeight: "600" }}>{p().addChildTitle}</Text>
      <Text style={{ color: colors().good, fontSize: 14 }}>{p().verifyApproved}</Text>
      <Muted>{p().addChildBody}</Muted>
      <Field label={p().childName} hint={p().childNameHint} value={name()} onChange={(v) => name.set(v)} autoComplete="off" />
      <Field
        label={p().childUsername}
        hint={p().childUsernameHint}
        value={username()}
        onChange={(v) => username.set(v)}
        autoComplete="off"
      />
      <Field label={p().childPassword} value={password()} onChange={(v) => password.set(v)} masked autoComplete="new-password" />
      <ConfirmField value={again()} password={password()} onChange={(v) => again.set(v)} />
      <Choice label={m().country} items={countryItems()} value={country()} onChange={(value) => country.set(value)} />
      <MonthField label={m().birthMonth} value={born()} onChange={(value) => born.set(value)} />
      <If when={error()}>
        <ErrorNote message={error()} />
      </If>
      <If when={done()}>
        <Text android={{ accessibilityLiveRegion: "polite" }} style={{ color: colors().good, fontSize: 14 }}>
          {p().childAdded}
        </Text>
      </If>
      <Action label={p().addChild} disabled={busy() || !complete()} onPress={() => void submit()} />
    </Card>
  );
}

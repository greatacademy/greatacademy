import { Code, ConnectError } from "@connectrpc/connect";
import { type JSX, signal, Text, View } from "nsh";
import { NavPage } from "nsh/base";

import { changeName, changePassword, type SessionUser, sendVerification, sessionUser } from "../lib/auth.ts";
import { errorText, m, tx } from "../lib/i18n.ts";
import { nav } from "../lib/nav.ts";
import { markChanged, query } from "../lib/query.ts";
import { account, catalog, learning, timeZone } from "../lib/rpc.ts";
import { subjectsOf } from "../lib/subject.tsx";
import {
  Action,
  ConfirmField,
  colors,
  ErrorNote,
  eased,
  Field,
  FormPage,
  headerStyle,
  Muted,
  pressed,
  Saved,
  Skeleton,
  Title,
  Toggle,
} from "../lib/ui.tsx";
import { Header } from "./Header.tsx";

/** SUGGESTED_GOALS is the week a learner without goals starts from: 30 XP on weekdays, the weekend free. */
const SUGGESTED_GOALS = [30, 30, 30, 30, 30, 0, 0];

/** GOAL_STEP is how much one press changes a day's goal by; GOAL_MAX is the largest goal of a day. */
const GOAL_STEP = 5;
const GOAL_MAX = 1000;

/** hasInbox says whether an email address reaches someone: a child signed up by a guardian has a placeholder. */
export function hasInbox(email: string): boolean {
  return !email.endsWith(".invalid");
}

/** settingsQuery reads the account's settings, shared by the Me tab and the pages it opens. */
export function settingsQuery() {
  return query(["settings"], ({ signal: abort }) => account.getSettings({}, { signal: abort }));
}

function Page(props: { title: string; children: JSX.Element }) {
  return (
    <NavPage headerStyle={headerStyle()} title={props.title} header={<Header title={props.title} />}>
      <FormPage>
        <Title>{props.title}</Title>
        {props.children}
      </FormPage>
    </NavPage>
  );
}

function Step(props: { glyph: string; label: string; disabled: boolean; onPress: () => void }) {
  return (
    <Text
      role="button"
      accessibilityLabel={props.label}
      onPress={() => !props.disabled && props.onPress()}
      {...(props.disabled ? {} : pressed("plain", { shrink: true, tint: colors().accent }))}
      style={{
        ...eased,
        backgroundColor: colors()["accent-soft"],
        borderRadius: 18,
        color: colors().accent,
        fontSize: 20,
        fontWeight: "600",
        height: 36,
        lineHeight: 36,
        opacity: props.disabled ? 0.4 : 1,
        textAlign: "center",
        width: 36,
      }}
    >
      {props.glyph}
    </Text>
  );
}

/**
 * Goals sets how much XP to earn in a subject on each weekday, and pauses them: the goals are the subject's own. With
 * `learnerId` a guardian sets those of a learner they follow.
 */
export function Goals(props: { subjectId: string; learnerId?: string }) {
  const settings = query(["goals", props.subjectId, props.learnerId ?? ""], async ({ signal: abort }) => {
    const learnerId = props.learnerId ?? "";
    const [enrollments, list] = await Promise.all([
      learnerId
        ? account
            .getGuardedLearner({ learnerId, timeZone: timeZone() }, { signal: abort })
            .then((guarded) => guarded.learner?.enrollments ?? [])
        : learning.getProfile({ timeZone: timeZone() }, { signal: abort }).then((profile) => profile.enrollments),
      catalog.listCourses({}, { signal: abort }),
    ]);
    const subject = subjectsOf(list).find((s) => s.id === props.subjectId);
    const enrollment = enrollments.find((e) => e.subjectId === props.subjectId);
    const dash = enrollment
      ? await learning.getDashboard({ courseId: enrollment.courseId, timeZone: timeZone(), learnerId }, { signal: abort })
      : undefined;
    return { title: tx(subject?.title), goals: dash?.goals };
  });
  const days = signal<number[] | undefined>(undefined);
  const paused = signal<boolean | undefined>(undefined);
  const busy = signal(false);
  const error = signal("");
  const saved = signal(false);
  const week = () => {
    const goals = settings()?.goals;
    return days() ?? (goals && goals.weekdays.length === 7 ? [...goals.weekdays] : SUGGESTED_GOALS);
  };
  const isPaused = () => paused() ?? settings()?.goals?.paused ?? false;
  const change = (day: number, by: number) => {
    const next = [...week()];
    next[day] = Math.min(GOAL_MAX, Math.max(0, (next[day] ?? 0) + by));
    days.set(next);
    saved.set(false);
  };
  const save = async () => {
    busy.set(true);
    error.set("");
    try {
      await learning.setGoals({
        subjectId: props.subjectId,
        learnerId: props.learnerId ?? "",
        goals: { weekdays: week(), paused: isPaused() },
      });
      settings.refetch();
      markChanged();
      saved.set(true);
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  return (
    <Page title={settings()?.title ? m().subjectGoals(settings()?.title ?? "") : m().goals}>
      <Muted>{m().goalsBody}</Muted>
      <If when={settings()} else={<Skeleton rows={1} />}>
        <View style={{ gap: 4 }}>
          <Each of={m().weekdays.map((_, i) => i)}>
            {(day) => (
              <View style={{ alignItems: "center", flexDirection: "row", gap: 12, minHeight: 48 }}>
                <Text style={{ color: colors().ink, flex: 1, fontSize: 16 }}>{m().weekdays[day()]}</Text>
                <Step
                  glyph="−"
                  label={m().goalLess(m().weekdays[day()] ?? "")}
                  disabled={(week()[day()] ?? 0) <= 0}
                  onPress={() => change(day(), -GOAL_STEP)}
                />
                <Text style={{ color: colors().ink, fontSize: 16, fontVariant: ["tabular-nums"], textAlign: "center", width: 72 }}>
                  {`${week()[day()] ?? 0} XP`}
                </Text>
                <Step
                  glyph="+"
                  label={m().goalMore(m().weekdays[day()] ?? "")}
                  disabled={(week()[day()] ?? 0) >= GOAL_MAX}
                  onPress={() => change(day(), GOAL_STEP)}
                />
              </View>
            )}
          </Each>
        </View>
        <Text style={{ color: colors().ink, fontSize: 15, fontWeight: "600" }}>
          {m().goalsWeekTotal(week().reduce((sum, xp) => sum + xp, 0))}
        </Text>
        <Toggle
          label={m().goalsPaused}
          checked={isPaused()}
          onChange={(checked) => {
            paused.set(checked);
            saved.set(false);
          }}
        />
        <If when={error()}>
          <ErrorNote message={error()} />
        </If>
        <Action label={m().save} disabled={busy()} onPress={() => void save()} />
        <If when={saved()}>
          <Saved />
        </If>
      </If>
    </Page>
  );
}

/**
 * Profile changes the name, which only the learner and their guardians see, and the username, which signs in and
 * names the learner in leagues, and shows the email address, with a way to verify it.
 */
export function Profile() {
  const settings = settingsQuery();
  const name = signal<string | undefined>(undefined);
  const username = signal<string | undefined>(undefined);
  const busy = signal(false);
  const error = signal("");
  const saved = signal(false);
  const sent = signal(false);
  const user = () => sessionUser();
  const edit = (field: typeof name) => (value: string) => {
    field.set(value);
    saved.set(false);
  };
  const save = async (person: SessionUser, current: string) => {
    busy.set(true);
    error.set("");
    try {
      const nextName = (name() ?? person.name).trim();
      const nextUsername = (username() ?? current).trim();
      if (nextName !== person.name) await changeName(nextName);
      if (nextUsername !== current) {
        await account.setUsername({ username: nextUsername });
        settings.refetch();
        markChanged();
      }
      saved.set(true);
    } catch (e) {
      const code = ConnectError.from(e).code;
      error.set(code === Code.AlreadyExists ? m().usernameTaken : code === Code.InvalidArgument ? m().usernameInvalid : errorText(e));
    } finally {
      busy.set(false);
    }
  };
  const verify = async (email: string) => {
    error.set("");
    try {
      await sendVerification(email);
      sent.set(true);
    } catch (e) {
      error.set(errorText(e));
    }
  };
  return (
    <Page title={m().profile}>
      <If when={user()} else={<Skeleton rows={1} />}>
        {(person) => (
          <View style={{ gap: 16 }}>
            <If when={settings()} else={<Skeleton rows={2} />}>
              {(s) => (
                <View style={{ alignItems: "stretch", gap: 16 }}>
                  <Field label={m().name} value={name() ?? person().name} onChange={edit(name)} hint={m().nameHint} autoComplete="name" />
                  <Field
                    label={m().username}
                    value={username() ?? s().username}
                    onChange={edit(username)}
                    hint={m().usernameHint}
                    autoComplete="username"
                  />
                  <Action
                    label={m().save}
                    disabled={busy() || !(name() ?? person().name).trim() || (username() ?? s().username).trim().length < 3}
                    onPress={() => void save(person(), s().username)}
                  />
                  <If when={saved()}>
                    <Saved />
                  </If>
                </View>
              )}
            </If>
            <If when={hasInbox(person().email)}>
              <View style={{ gap: 4 }}>
                <Text style={{ color: colors().ink, fontSize: 14, fontWeight: "500" }}>{m().email}</Text>
                <Text style={{ color: colors().ink, fontSize: 16, userSelect: "text" }}>{person().email}</Text>
                <If
                  when={person().emailVerified}
                  else={
                    <If when={!sent()} else={<Muted>{m().verificationSent}</Muted>}>
                      <Text style={{ color: colors().warn, fontSize: 14 }}>{m().emailNotVerified}</Text>
                      <Text
                        role="button"
                        onPress={() => void verify(person().email)}
                        {...pressed("link")}
                        style={{ ...eased, color: colors().accent, fontSize: 15, fontWeight: "600", paddingVertical: 6 }}
                      >
                        {m().resendVerification}
                      </Text>
                    </If>
                  }
                >
                  <Text style={{ color: colors().good, fontSize: 14 }}>{m().emailVerified}</Text>
                </If>
              </View>
            </If>
            <If when={error()}>
              <ErrorNote message={error()} />
            </If>
          </View>
        )}
      </If>
    </Page>
  );
}

/** League is the league's page, as the league card's "Learn more" opens it: the same as the league's settings. */
export function League() {
  return (
    <Page title={m().league}>
      <LeagueSettings />
    </Page>
  );
}

/**
 * LeagueSettings is whether the learner takes part in leagues, which show others only their username; it is a section
 * of the settings, as on the web.
 */
export function LeagueSettings() {
  const settings = settingsQuery();
  const busy = signal(false);
  const error = signal("");
  const join = async (enabled: boolean) => {
    busy.set(true);
    error.set("");
    try {
      await account.setLeagues({ enabled });
      settings.refetch();
      markChanged();
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  return (
    <View style={{ gap: 16 }}>
      <Muted>{m().leagueIntro}</Muted>
      <If when={settings()} else={<Skeleton rows={1} />}>
        {(s) => <Toggle label={m().leagueJoin} checked={s().leagues} disabled={busy()} onChange={(on) => void join(on)} />}
      </If>
      <If when={error()}>
        <ErrorNote message={error()} />
      </If>
    </View>
  );
}

/** Password changes the password once the current one is confirmed. */
export function Password() {
  const current = signal("");
  const next = signal("");
  const confirm = signal("");
  const busy = signal(false);
  const error = signal("");
  const saved = signal(false);
  const save = async () => {
    busy.set(true);
    error.set("");
    saved.set(false);
    try {
      await changePassword(current(), next());
      current.set("");
      next.set("");
      confirm.set("");
      saved.set(true);
    } catch (e) {
      error.set(errorText(e));
    } finally {
      busy.set(false);
    }
  };
  return (
    <Page title={m().changePassword}>
      <Muted>{m().changePasswordDetail}</Muted>
      <Field label={m().currentPassword} value={current()} onChange={(v) => current.set(v)} masked autoComplete="current-password" />
      <Field
        label={m().newPassword}
        value={next()}
        onChange={(v) => next.set(v)}
        masked
        hint={m().passwordHint}
        autoComplete="new-password"
      />
      <ConfirmField value={confirm()} password={next()} onChange={(v) => confirm.set(v)} />
      <If when={error()}>
        <ErrorNote message={error()} />
      </If>
      <Action label={m().changePassword} disabled={busy() || !current() || !next() || confirm() !== next()} onPress={() => void save()} />
      <If when={saved()}>
        <Saved />
      </If>
    </Page>
  );
}

/** openAccountPage opens one of the account's pages from the Me tab. */
export function openAccountPage(name: "profile" | "league" | "password"): void {
  nav.push({ name });
}

import type { MessageInitShape } from "@bufbuild/protobuf";
import { Code, ConnectError } from "@connectrpc/connect";
import type { ReportContentRequestSchema } from "@ga/proto/learning/v1/learning_pb";
import { platform, Scroll, safeAreaInsets, signal, Text, View, windowSize } from "nsh";
import { Input, Popover, Sheet } from "nsh/base";
import checkCircle from "../assets/icons/check-circle.svg";
import flag from "../assets/icons/flag.svg";
import { errorText, m, tx } from "../lib/i18n.ts";
import { failureOf } from "../lib/net.ts";
import { query } from "../lib/query.ts";
import { learning } from "../lib/rpc.ts";
import { Action, colors, ErrorNote, eased, fieldStyle, Icon, Muted, pressed, Quiet, Segmented } from "../lib/ui.tsx";

/** ReportStep is the kind of step a report names. */
export type ReportStep = "explanation" | "example" | "question" | "passage" | "conversation";

/** ReportPlace is where a step is: what ReportContent needs besides the kind and the comment, as on the web. */
export type ReportPlace = Omit<MessageInitShape<typeof ReportContentRequestSchema>, "$typeName" | "kind" | "comment"> & {
  readonly courseId: string;
  readonly step: ReportStep;
};

/** MAX_COMMENT is the longest comment the server takes (docs/content.md, Reports). */
const MAX_COMMENT = 500;

const KINDS = ["wrong-verdict", "wrong-content", "unclear", "typo", "media", "other"] as const;

/**
 * ReportProblem is a small flag under a step that opens a form to report a mistake in it, as on the web: what kind of
 * mistake and, if the learner likes, a comment. It opens over the page, a sheet on a phone and a popover on a desktop,
 * as the course's bar does. The server rebuilds what the step showed from the place alone.
 */
export function ReportProblem(props: {
  place: ReportPlace;
  /** example is the worked example shown with an explanation: the form then asks which of the two is wrong. */
  example?: ReportPlace;
  /** compact shows the flag alone, as beside each line of a conversation. */
  compact?: boolean;
  /** align puts the flag at the start of its line instead of the end. */
  align?: "start" | "end";
}) {
  const open = signal(false);
  const insets = safeAreaInsets();
  const places = () => (props.example ? [props.place, props.example] : [props.place]);
  const trigger = () => (
    <View
      role="button"
      accessibilityLabel={m().report.button}
      tooltip={props.compact ? m().report.button : undefined}
      onPress={platform.desktop ? undefined : () => open.set(true)}
      {...pressed("plain", { shrink: true })}
      hoverStyle={{ backgroundColor: colors()["accent-soft"] }}
      style={{ ...eased, alignItems: "center", borderRadius: 8, flexDirection: "row", gap: 6, paddingHorizontal: 8, paddingVertical: 4 }}
    >
      <Icon src={flag} size={14} color={colors().muted} />
      <If when={!props.compact}>
        <Text style={{ color: colors().muted, fontSize: 13 }}>{m().report.button}</Text>
      </If>
    </View>
  );
  // The form is made afresh each time it opens, so that nothing of a report sent before stays.
  const form = () => (
    <If when={open()}>
      <ReportForm places={places()} onClose={() => open.set(false)} />
    </If>
  );
  return (
    <View style={{ alignItems: props.align === "start" ? "flex-start" : "flex-end" }}>
      <If
        when={platform.desktop}
        else={
          <>
            {trigger()}
            <Sheet
              open={open()}
              onOpenChange={({ open: next }) => open.set(next)}
              closeOnSwipe
              popupStyle={{
                backgroundColor: colors().page,
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                maxHeight: "90%",
                padding: 16,
                paddingBottom: 16 + insets().bottom,
              }}
              backdropStyle={{ backgroundColor: "#00000066" }}
            >
              <Scroll style={{ flexShrink: 1 }} keyboardShouldPersistTaps="handled">
                {form()}
              </Scroll>
            </Sheet>
          </>
        }
      >
        <Popover
          open={open()}
          onOpenChange={({ open: next }) => open.set(next)}
          placement="top"
          align="end"
          offset={6}
          margin={16}
          popupStyle={{
            backgroundColor: colors().surface,
            borderColor: colors().line,
            borderRadius: 12,
            borderWidth: 1,
            maxHeight: Math.round(windowSize().height * 0.85),
            padding: 16,
            width: Math.min(512, windowSize().width - 32),
          }}
          trigger={trigger()}
        >
          <Scroll style={{ flexShrink: 1 }}>{form()}</Scroll>
        </Popover>
      </If>
    </View>
  );
}

/** ReportForm asks where, when there is a choice, what kind of mistake and a comment, sends the report and thanks. */
function ReportForm(props: { places: readonly ReportPlace[]; onClose: () => void }) {
  const at = signal(0);
  const place = () => props.places[at()] ?? props.places[0]!;
  const kinds = () => KINDS.filter((k) => k !== "wrong-verdict" || place().step === "question");
  const kind = signal<string | undefined>(undefined);
  const comment = signal("");
  const busy = signal(false);
  const error = signal("");
  const sent = signal(false);
  const send = async () => {
    const chosen = kind();
    if (!chosen || busy()) return;
    busy.set(true);
    error.set("");
    try {
      await learning.reportContent({ ...place(), kind: chosen, comment: comment() });
      sent.set(true);
    } catch (e) {
      error.set(
        e instanceof ConnectError && e.code === Code.ResourceExhausted
          ? m().report.tooMany
          : failureOf(e) === "offline"
            ? errorText(e)
            : m().report.failed,
      );
    } finally {
      busy.set(false);
    }
  };
  const heading = () => <Text style={{ color: colors().ink, fontSize: 20, fontWeight: "600" }}>{m().report.title}</Text>;
  return (
    <If
      when={sent()}
      else={
        <View style={{ gap: 14 }}>
          {heading()}
          <Muted>{m().report.intro}</Muted>
          <If when={props.places.length > 1}>
            <Segmented
              label={m().report.where}
              items={props.places.map((p, i) => ({ value: String(i), title: m().report.stepName[p.step] ?? p.step }))}
              value={String(at())}
              onChange={(value) => {
                at.set(Number(value));
                if (kind() && !kinds().includes(kind() as (typeof KINDS)[number])) kind.set(undefined);
              }}
            />
          </If>
          <View role="radiogroup" accessibilityLabel={m().report.title} style={{ gap: 2 }}>
            <Each of={kinds()}>
              {(k) => (
                <View
                  role="radio"
                  accessibilityLabel={m().report.kinds[k()]}
                  accessibilityState={{ checked: kind() === k() }}
                  onPress={() => kind.set(k())}
                  {...pressed("plain")}
                  hoverStyle={{ backgroundColor: colors().surface }}
                  style={{
                    ...eased,
                    alignItems: "center",
                    borderRadius: 8,
                    flexDirection: "row",
                    gap: 12,
                    paddingHorizontal: 8,
                    paddingVertical: 10,
                  }}
                >
                  <View
                    style={{
                      alignItems: "center",
                      borderColor: kind() === k() ? colors().accent : colors().line,
                      borderRadius: 10,
                      borderWidth: 2,
                      height: 20,
                      justifyContent: "center",
                      width: 20,
                    }}
                  >
                    <If when={kind() === k()}>
                      <View style={{ backgroundColor: colors().accent, borderRadius: 5, height: 10, width: 10 }} />
                    </If>
                  </View>
                  <Text style={{ color: colors().ink, flex: 1, fontSize: 15 }}>{m().report.kinds[k()]}</Text>
                </View>
              )}
            </Each>
          </View>
          <View style={{ gap: 6 }}>
            <Text style={{ color: colors().ink, fontSize: 14, fontWeight: "500" }}>{m().report.comment}</Text>
            <Input
              accessibilityLabel={m().report.comment}
              value={comment()}
              multiline
              maxLength={MAX_COMMENT}
              autoCapitalize="sentences"
              disabled={busy()}
              onChange={({ value }) => comment.set(value)}
              style={{ ...fieldStyle(), minHeight: 96, textAlignVertical: "top" }}
            />
            <View style={{ flexDirection: "row", gap: 12, justifyContent: "space-between" }}>
              <Text style={{ color: colors().muted, flex: 1, fontSize: 12 }}>{m().report.commentHint}</Text>
              <Text style={{ color: colors().muted, fontSize: 12, fontVariant: ["tabular-nums"] }}>
                {m().report.left(MAX_COMMENT - [...comment()].length)}
              </Text>
            </View>
          </View>
          <If when={error()}>
            <ErrorNote message={error()} />
          </If>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "flex-end" }}>
            <Quiet label={m().report.cancel} onPress={props.onClose} />
            <Action label={busy() ? m().report.sending : m().report.send} disabled={!kind() || busy()} onPress={() => void send()} />
          </View>
        </View>
      }
    >
      <View style={{ gap: 14 }}>
        {heading()}
        <View accessibilityLiveRegion="polite">
          <Text style={{ color: colors().ink, fontSize: 15 }}>{m().report.thanks}</Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <Action label={m().report.close} onPress={props.onClose} />
        </View>
      </View>
    </If>
  );
}

/**
 * FixedReports thanks the learner for their reports that were fixed, naming where each step is, until they dismiss
 * the note, as on the web's Learn page. It reads while `visible`, and shows nothing when there are none or the read
 * fails.
 */
export function FixedReports(props: { visible: () => boolean }) {
  const rpc = query(
    () => props.visible() || undefined,
    () => ["fixed-reports"],
    (_, { signal: abort }) => learning.listFixedReports({}, { signal: abort }),
  );
  const dismissed = signal<ReadonlySet<string>>(new Set());
  const busy = signal(false);
  const reports = () => (rpc()?.reports ?? []).filter((r) => !dismissed().has(r.id));
  const dismiss = async () => {
    const ids = reports().map((r) => r.id);
    if (busy() || ids.length === 0) return;
    busy.set(true);
    try {
      await learning.dismissFixedReports({ ids });
      dismissed.set(new Set([...dismissed(), ...ids]));
      rpc.refetch();
    } catch {
      // The note stays, to be dismissed again.
    } finally {
      busy.set(false);
    }
  };
  return (
    <If when={reports().length > 0}>
      <View
        accessibilityLiveRegion="polite"
        style={{
          alignItems: "flex-start",
          backgroundColor: colors()["good-soft"],
          borderColor: colors().good,
          borderRadius: 12,
          borderWidth: 1,
          flexDirection: "row",
          gap: 12,
          paddingHorizontal: 14,
          paddingVertical: 12,
        }}
      >
        <Icon src={checkCircle} size={22} color={colors().good} />
        <View style={{ flex: 1, gap: 4, minWidth: 0 }}>
          <Text style={{ color: colors().ink, fontSize: 15, fontWeight: "600" }}>{m().report.fixedTitle(reports().length)}</Text>
          <Each of={reports().slice(0, 5)} key={(r) => r.id}>
            {(r) => <Muted>{`• ${m().report.fixedIn(m().report.fixedStep[r().step] ?? r().step, tx(r().place))}`}</Muted>}
          </Each>
          <Muted>{m().report.fixedBody}</Muted>
        </View>
        <View
          role="button"
          accessibilityLabel={m().report.dismiss}
          tooltip={m().report.dismiss}
          accessibilityState={{ disabled: busy() }}
          onPress={() => void dismiss()}
          {...pressed("plain", { shrink: true })}
          hoverStyle={{ backgroundColor: colors().surface }}
          style={{ ...eased, alignItems: "center", borderRadius: 8, height: 28, justifyContent: "center", width: 28 }}
        >
          <Text style={{ color: colors().muted, fontSize: 16 }}>✕</Text>
        </View>
      </View>
    </If>
  );
}

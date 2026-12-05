import { Account, Interval, type Subscription } from "@ga/proto/billing/v1/billing_pb";
import { Band } from "@ga/proto/privacy/v1/privacy_pb";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { useAccess } from "../lib/access.ts";
import { useBillingText } from "../lib/billing-text.ts";
import { useI18n } from "../lib/i18n.tsx";
import { errorText } from "../lib/privacy-text.ts";
import { billing } from "../lib/rpc.ts";
import { ConfirmDialog } from "./Dialog.tsx";
import { Button, buttonClass, Card, ErrorNote } from "./ui.tsx";

function Row({ s, title, upgrade }: { s: Subscription; title: string; upgrade: boolean }) {
  const { m, locale } = useI18n();
  const t = useBillingText();
  const qc = useQueryClient();
  const refresh = () =>
    Promise.all([qc.invalidateQueries({ queryKey: ["subscriptions"] }), qc.invalidateQueries({ queryKey: ["access"] })]);
  const [asking, setAsking] = useState(false);
  const cancel = useMutation({
    mutationFn: (resume: boolean) => billing.cancelSubscription({ id: s.id, resume }),
    onSuccess: async () => {
      setAsking(false);
      await refresh();
    },
  });
  const date = (ms: bigint) => new Date(Number(ms)).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });
  const now = BigInt(Date.now());
  const running = s.paidUntil > now && !s.refunded;
  const card = s.account === Account.CARD;
  const apple = s.account === Account.APPLE;
  const when = !running
    ? s.refunded
      ? t.refunded
      : t.endedOn(date(s.paidUntil))
    : (card || apple) && !s.cancelled
      ? t.renewsOn(date(s.paidUntil))
      : t.endsOn(date(s.paidUntil));
  const whose = !s.payer ? t.coveredBy : s.learnerId === "" ? t.waitingChild : s.learnerName || "";
  const failure = cancel.error;
  return (
    <div className="space-y-2 border-t border-line pt-3 first:border-0 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">
          {title} · {s.interval === Interval.YEAR ? t.yearly : t.monthly}
          {s.account === Account.GRANT
            ? ` · ${t.grant}`
            : s.account === Account.WALLET
              ? ` · ${t.wallet}`
              : apple
                ? ` · ${t.appStore}`
                : ""}
        </span>
        <span className="text-sm text-muted">{when}</span>
      </div>
      {whose && <p className="text-sm text-muted">{whose}</p>}
      {s.paymentFailed && <p className="text-sm text-warn">{t.paymentFailed}</p>}
      {s.payer && running && apple && <p className="text-sm text-muted">{t.appleManage}</p>}
      {s.payer && running && (
        <div className="flex flex-wrap items-center gap-2">
          {card && (
            <Button variant="secondary" disabled={cancel.isPending} onClick={() => (s.cancelled ? cancel.mutate(true) : setAsking(true))}>
              {s.cancelled ? t.resume : t.cancel}
            </Button>
          )}
          {upgrade && (
            <Link
              to="/plans"
              search={{ scope: "all", ...(s.learnerName && { learner: s.learnerId }) }}
              className={buttonClass("secondary")}
            >
              {t.upgrade}
            </Link>
          )}
        </div>
      )}
      {failure && !asking && <ErrorNote message={errorText(failure, locale, m.error)} />}
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={t.cancelTitle}
        body={t.cancelBody(date(s.paidUntil))}
        confirm={t.cancel}
        dismiss={t.keepRenewal}
        danger
        busy={cancel.isPending}
        error={failure ? errorText(failure, locale, m.error) : undefined}
        onConfirm={() => cancel.mutate(false)}
      />
    </div>
  );
}

/**
 * Subscriptions lists the subjects a person studies on their free part, and the plans they pay for or are covered by, with
 * cancelling and the card portal.
 */
export function Subscriptions() {
  const { m, locale, tx } = useI18n();
  const t = useBillingText();
  const access = useAccess();
  const plans = useQuery({ queryKey: ["plans"], queryFn: () => billing.listPlans({}), enabled: !!access });
  const subs = useQuery({
    queryKey: ["subscriptions"],
    queryFn: () => billing.listSubscriptions({}),
    enabled: !!access && plans.data?.required === true,
    staleTime: 0,
  });
  const portal = useMutation({
    mutationFn: () => billing.openPortal({ returnUrl: `${window.location.origin}/settings#plan` }),
    onSuccess: ({ url }) => window.location.assign(url),
  });
  if (!access || !plans.data?.required || !subs.data) return null;
  const adult = access.band === Band.ADULT;
  const list = subs.data.subscriptions;
  const titles = new Map(plans.data.plans.map((p) => [p.scope, p.title ? tx(p.title) : p.scope]));
  const hasCard = list.some((s) => s.payer && s.account === Account.CARD);
  const now = BigInt(Date.now());
  const running = (s: Subscription) => s.paidUntil > now && !s.refunded;
  // The person's own plans: those another pays for, and their own with no learner named (docs/billing.md §1, §2).
  const own = list.filter((s) => running(s) && (!s.payer || (s.learnerId !== "" && s.learnerName === "")));
  const allCovered = own.some((s) => s.scope === "all");
  // Every subject no plan of theirs covers is on its free part.
  const free = allCovered ? [] : plans.data.plans.filter((p) => !own.some((s) => s.scope === p.scope));
  const separator = locale === "zh-CN" ? "、" : ", ";
  // A running subject plan the person paid for can move to all subjects, unless its learner already has them.
  const upgradable = (s: Subscription) =>
    s.payer &&
    running(s) &&
    s.scope !== "all" &&
    s.account !== Account.GRANT &&
    s.account !== Account.APPLE &&
    s.learnerId !== "" &&
    !list.some((o) => o.scope === "all" && o.learnerId === s.learnerId && running(o));
  return (
    <Card id="plan" className="space-y-4">
      <h2 className="text-lg font-semibold">{t.subscriptions}</h2>
      {free.length > 0 && (
        <div className="space-y-1">
          <span className="font-medium">{t.freeRow}</span>
          <p className="text-sm text-muted">{t.freeRowSubjects(free.map((p) => titles.get(p.scope) ?? p.scope).join(separator))}</p>
        </div>
      )}
      {list.length === 0 ? (
        adult && free.length === 0 && <p className="text-sm text-muted">{t.noSubscriptions}</p>
      ) : (
        <div className="space-y-3">
          {list.map((s) => (
            <Row key={s.id} s={s} title={titles.get(s.scope) ?? s.scope} upgrade={adult && upgradable(s)} />
          ))}
        </div>
      )}
      {adult && (
        <div className="flex flex-wrap gap-2">
          <Link to="/plans" className={buttonClass()}>
            {t.buyPlan}
          </Link>
          {hasCard && (
            <Button variant="secondary" disabled={portal.isPending} onClick={() => portal.mutate()}>
              {t.portal}
            </Button>
          )}
        </div>
      )}
      {portal.isError && <ErrorNote message={errorText(portal.error, locale, m.error)} />}
    </Card>
  );
}

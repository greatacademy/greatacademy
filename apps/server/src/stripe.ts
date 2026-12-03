import { Code, ConnectError } from "@connectrpc/connect";
import type { BillingEvent, CheckoutRequest, DisputeEvidence, Payments, PlanMeta } from "@ga/api";
import Stripe from "stripe";

/** StripeKeys are the Stripe account's secrets and settings (docs/billing.md §3, §10). */
export interface StripeKeys {
  readonly secret: string;
  readonly webhook: string;
  /** wallet says Alipay and WeChat Pay are turned on in the account. */
  readonly wallet: boolean;
  /** tax turns on Stripe Tax for every plan, once the company is registered somewhere. */
  readonly tax: boolean;
  /** terms asks for the Terms of Service on Checkout, once their address is set in the account's public details. */
  readonly terms: boolean;
}

const client = (key: string) => new Stripe(key, { httpClient: Stripe.createFetchHttpClient() });
const crypto = Stripe.createSubtleCryptoProvider();

// What a plan is for; replaces goes only on the Checkout session, so that renewals never carry it.
const metadata = (m: PlanMeta): Record<string, string> => ({ payer: m.payer, learner: m.learner, scope: m.scope, interval: m.interval });
const sessionMetadata = (m: PlanMeta): Record<string, string> => ({
  ...metadata(m),
  ...(m.replaces?.length && { replaces: m.replaces.join(",") }),
});

/** planMeta reads what a plan is for back out of Stripe's metadata; anything else is not ours. */
function planMeta(md: Record<string, string> | null | undefined): PlanMeta | undefined {
  if (!md?.payer || !md.scope || (md.interval !== "month" && md.interval !== "year")) return undefined;
  const replaces = md.replaces?.split(",").filter(Boolean);
  return { payer: md.payer, learner: md.learner ?? "", scope: md.scope, interval: md.interval, ...(replaces?.length && { replaces }) };
}

const id = (x: string | { id: string } | null | undefined): string | undefined => (typeof x === "string" ? x : x?.id);

const missing = (e: unknown) => e instanceof Stripe.errors.StripeError && e.code === "resource_missing";
const exists = (e: unknown) => e instanceof Stripe.errors.StripeError && e.code === "resource_already_exists";

/**
 * stripePayments implements Payments with one Stripe account: cards renew, Alipay and WeChat Pay buy one period.
 * site is the site's origin, whose policies a dispute's evidence points to.
 */
export function stripePayments(keys: StripeKeys, site: string): Payments {
  const stripe = client(keys.secret);
  const prices = new Map<string, { id: string; amount: number }>();

  /** product returns the product of a scope, ga-<scope>, made or renamed as needed. */
  async function product(scope: string, name: string): Promise<string> {
    const productId = `ga-${scope}`;
    try {
      const found = await stripe.products.retrieve(productId);
      if (found.name !== name || !found.active) await stripe.products.update(productId, { name, active: true });
    } catch (e) {
      if (!missing(e)) throw e;
      await stripe.products.create({ id: productId, name }).catch((e2: unknown) => {
        if (!exists(e2)) throw e2;
      });
    }
    return productId;
  }

  /**
   * price returns the price of a plan by its lookup key, ga.<scope>.<interval>, with .once for a wallet's single
   * payment. The amounts in the code stay the only source: a price whose amount differs is replaced.
   */
  async function price(scope: string, interval: "month" | "year", recurring: boolean, amount: number, name: string): Promise<string> {
    const key = `ga.${scope}.${interval}${recurring ? "" : ".once"}`;
    const cached = prices.get(key);
    if (cached?.amount === amount) return cached.id;
    const [found] = (await stripe.prices.list({ lookup_keys: [key], active: true, limit: 1 })).data;
    if (found && found.unit_amount === amount && found.currency === "usd" && !!found.recurring === recurring) {
      prices.set(key, { id: found.id, amount });
      return found.id;
    }
    const made = await stripe.prices.create({
      product: await product(scope, name),
      currency: "usd",
      unit_amount: amount,
      lookup_key: key,
      transfer_lookup_key: true,
      nickname: key,
      ...(recurring && { recurring: { interval } }),
    });
    if (found) await stripe.prices.update(found.id, { active: false });
    prices.set(key, { id: made.id, amount });
    return made.id;
  }

  /** coupon returns the one-off credit of an amount, made once and used again for every upgrade worth the same. */
  async function coupon(amount: number, name: string, locale: string): Promise<string> {
    const couponId = `ga-credit-${locale}-${amount}`;
    try {
      await stripe.coupons.retrieve(couponId);
    } catch (e) {
      if (!missing(e)) throw e;
      await stripe.coupons.create({ id: couponId, amount_off: amount, currency: "usd", duration: "once", name }).catch((e2: unknown) => {
        if (!exists(e2)) throw e2;
      });
    }
    return couponId;
  }

  return {
    wallet: keys.wallet,
    site,

    async checkout(method, req: CheckoutRequest) {
      if (method === "wallet" && !keys.wallet) throw new ConnectError("Alipay and WeChat Pay are not set up", Code.FailedPrecondition);
      const md = metadata(req.meta);
      const card = method === "card";
      const line = { quantity: 1, price: await price(req.meta.scope, req.meta.interval, card, req.amount, req.productName) };
      // An upgrade's credit comes off the first payment as a one-off coupon, on a card subscription and a wallet payment alike.
      const discounts = req.credit > 0 ? [{ coupon: await coupon(req.credit, req.creditName, req.locale) }] : undefined;
      const common = {
        success_url: req.successUrl,
        cancel_url: req.cancelUrl,
        locale: req.locale === "zh" ? ("zh" as const) : ("en" as const),
        metadata: sessionMetadata(req.meta),
        client_reference_id: req.meta.payer,
        line_items: [line],
        ...(discounts && { discounts }),
        // How the plan renews or ends stands above the pay button, as card networks ask of subscriptions.
        custom_text: { submit: { message: req.note } },
        ...(keys.terms && { consent_collection: { terms_of_service: "required" as const } }),
        ...(keys.tax && { automatic_tax: { enabled: true } }),
      };
      const session = card
        ? await stripe.checkout.sessions.create({
            ...common,
            mode: "subscription",
            // Only a card renews, and its funding is what verifies a guardian (docs/billing.md §7).
            allowed_payment_method_types: ["card"],
            subscription_data: { metadata: md },
            ...(req.customer ? { customer: req.customer } : { customer_email: req.email }),
            ...(keys.tax && req.customer && { customer_update: { address: "auto" as const } }),
          })
        : await stripe.checkout.sessions.create({
            ...common,
            mode: "payment",
            customer_email: req.email,
            allowed_payment_method_types: ["alipay", "wechat_pay"],
            payment_method_options: { wechat_pay: { client: "web" } },
            payment_intent_data: { metadata: md },
          });
      if (!session.url) throw new ConnectError("Stripe gave no Checkout page", Code.Unavailable);
      return { id: session.id, url: session.url };
    },

    async setRenewal(subscription, renew) {
      await stripe.subscriptions.update(subscription, { cancel_at_period_end: !renew });
    },

    async endNow(subscription) {
      // An event can arrive twice; a subscription that already ended stays as it is.
      if ((await stripe.subscriptions.retrieve(subscription)).status === "canceled") return;
      await stripe.subscriptions.cancel(subscription);
    },

    async refund(paymentIntent, amount) {
      // The key makes the same refund asked twice, as by a repeated event, one refund.
      await stripe.refunds.create(
        { payment_intent: paymentIntent, ...(amount !== undefined && { amount }) },
        { idempotencyKey: `refund-${paymentIntent}-${amount ?? "all"}` },
      );
    },

    async portal(customer, returnUrl) {
      return (await stripe.billingPortal.sessions.create({ customer, return_url: returnUrl })).url;
    },

    async submitEvidence(dispute, e: DisputeEvidence) {
      // A repeated event finds the dispute answered already, and Stripe refuses a second answer.
      const { status } = await stripe.disputes.retrieve(dispute);
      if (status !== "needs_response" && status !== "warning_needs_response") return;
      await stripe.disputes.update(dispute, {
        evidence: {
          customer_email_address: e.customerEmail,
          product_description: e.productDescription,
          service_date: e.serviceDate,
          ...(e.accessActivityLog && { access_activity_log: e.accessActivityLog }),
          cancellation_policy_disclosure: e.cancellationPolicy,
          refund_policy_disclosure: e.refundPolicy,
          uncategorized_text: e.uncategorized,
        },
        submit: true,
      });
    },
  };
}

/** WebhookError is a request that did not come from Stripe. */
export class WebhookError extends Error {}

/**
 * readWebhook checks a webhook request's signature and turns the Stripe event
 * into the billing events it means, asking Stripe for what the event leaves
 * out. Events that are not about our plans become none.
 */
export async function readWebhook(keys: StripeKeys, request: Request): Promise<BillingEvent[]> {
  const signature = request.headers.get("stripe-signature");
  if (!signature) throw new WebhookError("not signed");
  const stripe = client(keys.secret);
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(await request.text(), signature, keys.webhook, undefined, crypto);
  } catch {
    throw new WebhookError("bad signature");
  }
  return events(stripe, event);
}

async function events(stripe: Stripe, event: Stripe.Event): Promise<BillingEvent[]> {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object;
      if (session.mode === "payment") return walletPaid(session);
      if (event.type !== "checkout.session.completed") return [];
      const meta = planMeta(session.metadata);
      const subscription = id(session.subscription);
      const customer = id(session.customer);
      if (session.mode !== "subscription" || !meta || !subscription || !customer) return [];
      const sub = await stripe.subscriptions.retrieve(subscription, { expand: ["default_payment_method"] });
      const method = typeof sub.default_payment_method === "object" ? sub.default_payment_method : null;
      return [
        {
          kind: "card-checkout",
          checkout: session.id,
          meta,
          stripeSubscription: subscription,
          customer,
          paid: session.payment_status === "paid",
          // Only a card we can see is not prepaid counts as proof (docs/billing.md §7).
          prepaid: method?.card?.funding !== "credit" && method?.card?.funding !== "debit",
        },
      ];
    }
    case "invoice.paid": {
      const invoice = event.data.object;
      const details = invoice.parent?.subscription_details;
      const meta = planMeta(details?.metadata);
      const subscription = id(details?.subscription);
      const customer = id(invoice.customer);
      if (!meta || !subscription || !customer || !invoice.id) return [];
      const payments = await stripe.invoicePayments.list({ invoice: invoice.id });
      const paid = payments.data.find((p) => p.status === "paid" && p.payment.payment_intent);
      const periodEnd = Math.max(invoice.period_end, ...invoice.lines.data.map((l) => l.period.end));
      return [
        {
          kind: "invoice-paid",
          meta,
          stripeSubscription: subscription,
          customer,
          // A free invoice has no payment intent; its own id stands in.
          paymentIntent: id(paid?.payment.payment_intent) ?? invoice.id,
          amount: invoice.amount_paid,
          currency: invoice.currency,
          periodEnd: periodEnd * 1000,
          first: invoice.billing_reason === "subscription_create",
        },
      ];
    }
    case "invoice.payment_failed": {
      const subscription = id(event.data.object.parent?.subscription_details?.subscription);
      return subscription ? [{ kind: "payment-failed", stripeSubscription: subscription }] : [];
    }
    case "customer.subscription.updated": {
      const sub = event.data.object;
      return [{ kind: "renewal-changed", stripeSubscription: sub.id, renews: !sub.cancel_at_period_end && !sub.cancel_at }];
    }
    case "customer.subscription.deleted":
      return [{ kind: "subscription-ended", stripeSubscription: event.data.object.id }];
    case "charge.dispute.created": {
      const dispute = event.data.object;
      const paymentIntent = id(dispute.payment_intent);
      return paymentIntent ? [{ kind: "disputed", dispute: dispute.id, paymentIntent, fraud: dispute.reason === "fraudulent" }] : [];
    }
    case "radar.early_fraud_warning.created": {
      const warning = event.data.object;
      const charge = id(warning.charge);
      const paymentIntent = id(warning.payment_intent) ?? (charge && id((await stripe.charges.retrieve(charge)).payment_intent));
      return paymentIntent ? [{ kind: "fraud-warning", paymentIntent }] : [];
    }
    case "charge.refunded": {
      // A part refunded, as an upgrade in the App Store refunds a plan's unused value, is settled by whoever refunded it.
      const charge = event.data.object;
      const paymentIntent = id(charge.payment_intent);
      return charge.refunded && paymentIntent ? [{ kind: "refunded", paymentIntent }] : [];
    }
    default:
      return [];
  }
}

function walletPaid(session: Stripe.Checkout.Session): BillingEvent[] {
  const meta = planMeta(session.metadata);
  const paymentIntent = id(session.payment_intent);
  // Alipay and WeChat Pay can finish later; the session completes unpaid, then succeeds.
  if (session.payment_status !== "paid" || !meta || !paymentIntent) return [];
  return [
    {
      kind: "wallet-paid",
      checkout: session.id,
      meta,
      paymentIntent,
      amount: session.amount_total ?? 0,
      currency: session.currency ?? "usd",
    },
  ];
}

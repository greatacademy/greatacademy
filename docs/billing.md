# Billing

> English | [简体中文](billing.zh-CN.md)

Every account starts on the free part of each subject (§1); a subscription that covers a subject opens all of it. Since every subject can be tried free, payments are not refunded, except as an upgrade's credit or where the law requires (§5). Billing is phase P9 of the [roadmap](roadmap.md). It also proves that a guardian is an adult, as [Minors' Data](minors-data.md) §6 requires.

## 1. Plans and Prices

Prices are per learner, in US dollars:

| Plan | Covers | Monthly | Yearly |
| :--- | :--- | :--- | :--- |
| One subject | One subject, such as mathematics | $19 | $199 |
| All subjects | Every subject, including those added later | $49 | $499 |

- The yearly price is about 15% below twelve months.
- In the iOS app the same plans are App Store subscriptions at about 15% more, since Apple keeps a share: one subject $22.99 a month or $229.99 a year, all subjects $57.99 or $579.99 (§8).
- The bundle costs more than two subjects; it is meant for a catalog of three or more, which comes before launch. When it rises, subscribers keep the price they started with.
- A learner may hold several plans; any plan that covers a subject lets them study it.
- A learner with subject plans moves to the bundle by upgrading (§5). Moving down, and discounts for several children, come later.

**The free part.** A learner without a plan for a subject studies its free part, for as long as they like: the diagnostic, the lessons of the first 10 topics they learn in the subject (`FREE_LESSONS` in `libs/api/src/billing.ts`, counted as distinct topics with a passed lesson, across the subject's courses), the reviews and quizzes of what they have learned, and By Heart for the items of what they have learned ([By Heart](by-heart.md)). Topics whose answers an AI judges (writing, [Content](content.md)) and spoken topics are left out of the course, as `forLearner` leaves out those of an unavailable AI route; no topic depends on them, so the rest of the course is whole. Conversations with a tutor need a plan. Once the 10 topics are learned, tasks offer no new lessons, and reviews and quizzes go on. The subject's Learn page shows how many free topics are left and offers the plans; a child's asks them to ask a guardian. When a plan ends, the learner goes back to the free part and keeps what they learned.

## 2. Who Pays

- **Only adults pay.** An adult pays for themselves, for children they add, and for teens who follow them.
- **Children.** A verified guardian adds a child without a plan; the child starts on the free part. A plan bought for the next child waits unassigned and goes to the next child they add.
- **Teens.** A teen signs up alone, as before, and cannot pay. Their account shows a code that invites a guardian ([Minors' Data](minors-data.md) §6). The guardian follows the teen with it and may buy a plan for them; until then the teen studies the free part.
- The payer manages the plan: cancels it and sees receipts. The learner sees only whether they are covered.

## 3. Account and Methods

Payments go through one Stripe account, named Great Academy, in the Stripe organization of the US company. Its own name gives payers the right name on Checkout, receipts and statements, and keeps its payments apart from the company's other products.

| Method | Renewal |
| :--- | :--- |
| **Card**, including the wallets Stripe offers with cards | Automatic, at the end of each month or year, until cancelled |
| **Alipay or WeChat Pay** | None: the payment buys one month or one year, and paying again before it ends adds another |
| **App Store**, in the iOS app | Automatic, by Apple, until turned off in the Apple account's subscriptions |

Stripe's Checkout cannot renew Alipay or WeChat Pay, so they buy periods. Seven days before a month ends, and 30 days before a year ends, the payer gets an email: for a card, that it will renew and how to cancel; for a wallet, that access ends unless they pay again. The month ahead for yearly plans follows California's rule for renewal notices, which every market gets.

Apple charges and renews App Store plans and sends its own reminders; Stripe has no part in them.

The table above is the only source of prices. The server keeps each plan as a Stripe price with the lookup key `ga.<scope>.<interval>`, and `ga.<scope>.<interval>.once` for a wallet's single payment, under a product `ga-<scope>`; when the amount in the code differs, it makes a new price and retires the old one, so Stripe's reports group payments by plan. Sales tax is computed by Stripe Tax, for card and wallet payments alike, where the company is registered; turning it on is a deployment setting.

Above the pay button, Checkout says how the plan renews or ends, with its price, and links the Terms of Service and the refund policy; once the Terms' address is set in the account, Checkout also asks for them (`STRIPE_TERMS`).

## 4. Signing Up

Sign-up asks who will learn ([Minors' Data](minors-data.md) §6), then the age, then the account, and the learner starts on the free part. The plans page, reached from the free part's notice, the pricing page or Settings, has a switch between monthly and yearly and a choice between card and Alipay or WeChat Pay. Paying needs three boxes ticked, each a separate statement in our own words:

1. I am an adult and agree to the Terms of Service.
2. I authorize Great Academy to renew the plan and charge my card until I cancel, which I can do online at any time. A wallet payment shows instead that it does not renew.
3. I ask for the plan to start now and understand that I lose any legal right to withdraw once it starts. Payments are not refunded, except where the law requires.

The button stays off until all three are ticked. Opening Checkout writes what the payer agreed to into the admin log as `billing.agreed`: the notice version, the statements, the scope, the interval, the method and the Checkout session; a purchase in the App Store records the same with the method `apple`. This keeps proof of the agreement that laws on automatic renewal ask for. Above the plans the page says that every subject has a free part to try first. A subject the learner already has, alone or in all subjects, shows as already theirs and cannot be chosen; choosing all subjects beside subject plans the payer pays for shows the upgrade: the price, the credit for their unused time, what is paid today, and that they end (§5). Settings offers the upgrade on each running subject plan. Checkout runs on Stripe's page and returns to the plans page, which waits for the payment to arrive.

## 5. Cancelling and Refunds

- **Cancel.** A card plan stops renewing and lasts to the end of the period that was paid. A wallet plan has nothing to cancel.
- **Refunds.** The free part is the trial, so there is no refund to ask for in Settings, and nothing is prorated. A payer who claims a right that their law gives writes to support, and the refund is made in Stripe's dashboard (below); the Refund Policy lists those rights per market. Should the operator stop offering Great Academy, or end an account that has not broken the terms, it refunds the unused part of the web plans, worked out as for an upgrade; an account suspended or ended for breaking the terms (the Terms' Term and termination) gets none, except where the law requires it.
- **Upgrade.** Buying all subjects for a learner with running subject plans the same payer pays for (not grants, not refunded) is an upgrade. Each such plan is worth the price of its last period times the share of that period still to come; the sum comes off the first payment as a one-off Stripe coupon, on a card subscription and a wallet payment alike, and renewals cost the full price. A coupon is made once per amount and language and used again. When the payment arrives the old plans end: card subscriptions are cancelled at Stripe without proration, wallet plans end at once. When the credit leaves less than Stripe's least charge of $0.50, as with a yearly subject plan moving to a monthly bundle, the server refuses and the page asks for yearly. The credit is the only value given for the old plans.
- **App Store.** Apple cancels and refunds App Store plans; Settings shows them as managed through the Apple account. Buying all subjects in the app for a learner with subject plans the same payer pays on the web ends those plans and refunds their unused value, as an upgrade's credit, to the card or wallet that paid. A purchase on the web never ends an App Store plan, and an App Store subject plan moves to all subjects only in the App Store, where Apple prorates.
- **Withdrawal.** The plan starts at the payer's request as soon as it is paid, and the third statement records that any legal period to withdraw ends then. The Terms keep every right that the payer's law does not allow them to give up; counsel reviews the wording per market before launch.
- **Duplicates.** The server refuses a plan for a subject the learner already has, by itself or in all subjects.
- **Refunds made at Stripe.** A charge refunded in full in Stripe's dashboard, as for a legal right the payer claims by email, ends its plan and its subscription, and the learner goes back to the free part. A partial refund, as the App Store upgrade above makes, changes nothing more.
- **Fraud warnings.** When a card's issuer reports a charge as fraud, the server refunds it in full at once, ends the plan and its subscription, and undoes the guardian verification the card gave (§7). A refund costs less than the dispute a warning usually becomes, and is not counted as one. A charge already disputed is left to its dispute.
- **Disputes.** When a payer disputes a charge with their bank, the plan and its subscription end at once, so that no further charge follows, and the server answers the dispute at Stripe: the plan and its price, the statements the payer ticked and when (§4), whether a renewal reminder was sent, the Terms' rules on cancelling and the refund policy, and how many minutes the covered learner studied after the charge. The answer names no learner and holds nothing a learner wrote or said. A dispute that claims fraud also undoes the verification. Each dispute and fraud warning is in the admin log.
- **Failed renewals.** When a renewal cannot be charged, Settings tells the payer to update the card in the customer portal while Stripe tries again; the plan ends with its paid period, and Stripe ends the subscription when its retries run out.
- Payment details and card changes go through Stripe's customer portal.

## 6. Access

A learner studies all of a subject while a plan covering it is paid until a time after now, and its free part otherwise (§1). The dashboard, starting a task and the profile narrow the course to the free part and count its lessons; `requirePlan` refuses a conversation in a subject no plan covers. The age and consent rules of `accessOf` apply to everyone; a guardian viewing a child's progress needs no plan. Billing applies only once the account's secret key is set: locally, without it, everyone studies everything as before.

Administrators can grant a plan for a set time without payment, for testers, reviewers and the English pilot ([Admin Console](admin.md)).

## 7. Guardian Verification

The card transaction is the method [Minors' Data](minors-data.md) §6 prefers: the issuer notifies the holder of each charge. A guardian's first paid card payment approves their verification, unless the card is prepaid, which a child could hold. A wallet payment, a prepaid card or a grant does not verify; such a guardian sends the signed form, which stays the fallback. A later refund does not undo the verification, since the charge was made and notified; counsel is asked to confirm this. A fraud warning from the issuer, or a dispute that claims fraud, does undo it (§5): the card may not be the payer's, so the charge proves nothing.

## 8. Mobile Apps

The iOS app sells plans as auto-renewing App Store subscriptions, as the App Store asks of apps that sell digital services. The Android app sells nothing and shows no prices or links to pay, which Google Play allows for apps where people use what they bought elsewhere. A learner without a plan sees how much of the subject's free part is left; on iOS the notice opens the plans page, and on Android it offers nothing to buy.

- **Products.** One subscription group, Great Academy: all subjects at level 1, each subject at level 2, so moving from a subject to all subjects is an upgrade Apple prorates. Product ids are `ga.<scope>.<interval>`: `ga.all.month`, `ga.math.year` and so on, for the app `dev.greatacademy.app`.
- **The plans page** (Me, then Plans; adults only) asks whom the plan is for, the payer, a learner they guard or the next child they add, and monthly or yearly, and shows the App Store's prices. It asks for three statements: the Terms of Service; that the plan renews until it is cancelled in the Apple account; that refunds are asked of Apple. It offers Restore Purchases, links to the Terms and the privacy notice, and the App Store's page for managing subscriptions.
- **One subscription per Apple account.** An Apple account holds one subscription here. It stays with the learner it was first bought for, through renewals and upgrades; the server refuses a second for another learner, and an App Store subject plan can only move to all subjects.
- **Buying.** `StartApplePurchase` checks the payer, the learner, duplicates and the rule above, records whom the purchase is for, and returns the product id and the payer's account token, a UUID kept per payer. The app buys with StoreKit, passing the token, which Apple reports as the transaction's `appAccountToken`; it sends the transaction id to `ConfirmApplePurchase`, then finishes the transaction. Transactions left unfinished, such as renewals, are sent when the app starts or comes back.
- **Trust.** The server takes only transaction ids from the app and from App Store Server Notifications, which arrive at `/api/apple`. It asks the App Store Server API for each, production first and then the sandbox, with a token signed by the in-app purchase key, and records what Apple answers if the bundle and the account token match: the plan for the transaction's product, its payment, the expiry or grace period, a renewal turned off, an upgrade that ends the earlier product's plan, and a refund.
- StoreKit is called from the app's Rust crate, `apps/nsh/native/store` ([Development](development.md) §6).

## 9. Data

| Table | Holds |
| :--- | :--- |
| `subscription` | One row per plan: payer, learner (empty while waiting for a child), scope (a subject id or `all`), interval, how it is paid (card, wallet, App Store or grant), Stripe subscription id, or the App Store's original transaction and product, paid-until time, cancellation, refund, last reminder, a renewal that failed to be charged |
| `payment` | One row per charge: plan, how it was paid, Stripe payment intent or App Store transaction id, amount, currency, time, whether it was the plan's first, refund time, dispute time |
| `apple_account` | One row per payer who started an App Store purchase: their account token, and the learner their last purchase was for |

We store no card details. Stripe's events reach one webhook, whose signatures are checked before anything is read.

## 10. Setting Up

The API server reads these from its environment (`apps/server/src/config.ts`); in the cluster they are in the Secret `api`, which `deploy/k8s/keys.py` writes from `deploy/k8s/secrets.local.env`:

| Secret | What it is |
| :--- | :--- |
| `STRIPE_SECRET_KEY` | The account's secret key. Billing is on only when it and the webhook secret are set |
| `STRIPE_WEBHOOK_SECRET` | The signing secret of the endpoint `https://greatacademy.dev/api/stripe` |
| `STRIPE_WALLET` | `on` once Alipay and WeChat Pay are turned on in the account; until then the plans page offers cards only |
| `STRIPE_TAX` | `on` turns on Stripe Tax for every plan |
| `STRIPE_TERMS` | `on` once the Terms' address, `https://greatacademy.dev/legal/terms`, is set in the account's public details; Checkout then asks for the Terms |
| `APPLE_IAP_KEY_ID` | The id of the App Store Connect in-app purchase key. The app sells only once the three Apple secrets are set |
| `APPLE_IAP_ISSUER_ID` | The issuer id shown with the key |
| `APPLE_IAP_KEY` | The key's `.p8` file, as text |

The endpoint listens for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.updated`, `customer.subscription.deleted`, `charge.refunded`, `charge.dispute.created` and `radar.early_fraud_warning.created`. The customer portal allows updating the card and viewing invoices; cancelling goes through Settings, and refunds are made in Stripe's dashboard. Turn on Alipay and WeChat Pay in the account's payment methods before setting `STRIPE_WALLET`. The Terms of Service are at `/legal/terms`, and the refund policy, which repeats their refund rules from the same text, at `/legal/refunds`; the site's footer links both, as payment providers ask. Deleting an account ends the card plans it pays for at once.

The endpoint is pinned to the API version of the server's Stripe library, so that its events have the shapes the server reads; a new library version needs a new endpoint. The server's key is a restricted key with every permission except the sensitive operations (payouts, transfers, issuing).

In the Stripe account, besides: set the statement descriptor to `GREATACADEMY.DEV`, and the support address, the Terms' address and the privacy policy's address in the public details, so that payers know the charge; turn on Smart Retries, the emails for failed card payments and for expiring cards, and the cancelling of a subscription once all retries fail. The account stays on Radar Lite, free with standard pricing, which screens card payments with Stripe's model; custom rules, such as blocking a payment whose CVC or postal code check fails or asking for 3D Secure when the risk is elevated, need Radar Plus, paid per screened payment, and are left until disputes or fraud warnings call for them.

In App Store Connect: sign the Paid Applications agreement with banking and tax; make the app record for `dev.greatacademy.app`; make the subscription group and its six products at the prices of §1; make the in-app purchase key; and set the App Store Server Notifications V2 URL, for production and the sandbox, to `https://greatacademy.dev/api/apple`. Sandbox testers buy on a device signed in to a sandbox account.

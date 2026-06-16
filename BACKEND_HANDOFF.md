# BACKEND_HANDOFF: SubPilot UI Design

## Purpose

This document is the backend handoff for the `ui-design` React prototype. It explains how the current UI maps to backend entities, routes, API responsibilities, state transitions, Nomba payment flows, webhooks, dunning, invoices, refunds, and tenant isolation.

Treat the UI as a product contract and demo guide, not as the final API schema. The backend implementation is expected to live outside `ui-design`, but it should support the flows represented here and in `../subpilot-prd.md`.

## What Changed Since Initial Handoff

The prototype has been updated with backend-navigability additions. These are now visible in the UI and should be cross-referenced against the PRD when implementing:

- **State machine reference table** — `/app/events` now shows all 6 states and every valid outbound transition with guard conditions. Use this as the authoritative UI contract for allowed transitions.
- **API request/response payloads** — `/docs` API reference cards now include collapsible request and response body examples for `POST /v1/plans`, `POST /v1/subscriptions`, `POST /v1/subscriptions/:id/cancel`, and `GET /v1/subscriptions/:id/events`.
- **Dunning campaign configuration model** — `/app/settings/dunning` now shows the full configurable schema: `max_attempts`, `step_intervals_days`, `channel`, `email_template_id`, `cancel_after_exhaustion`, `self_cure_portal`.
- **Logout** — `src/utils/auth.ts` now exports a `logout()` function that removes the auth key from localStorage. The console sidebar calls this on sign-out and redirects to `/login`. The backend must invalidate the real session or token when this endpoint is called.

## Prototype Boundary

`ui-design` is a frontend prototype. Most business data is hardcoded in `src/data/subpilot-content.ts`.

Local auth in `src/utils/auth.ts` is demo-only. It exports `isAuthenticated()`, `setAuthenticated(boolean)`, and `logout()`. All three use `localStorage` only. The backend must replace these with real signup, login, session handling, session invalidation, and API key authentication.

The current UI demonstrates the hackathon MVP scope:

- API key auth for merchant/operator API access.
- Plan creation, publishing, archival, and hosted subscription pages.
- Nomba Checkout for first payment and tokenised card capture.
- Nomba Charge API for recurring renewal attempts.
- Nomba Transfers API where refund payout behavior is required.
- Invoices and payment attempts.
- Subscription state machine.
- Dunning and recovery.
- Refund engine.
- Webhook delivery to merchant endpoints.
- Inbound Nomba webhook processing.
- Event log and audit trail.
- Hosted subscriber portal.
- Tenant isolation by `merchant_id`.

## Implementation Priorities

1. Build tenant, auth, and API key foundations first.
2. Implement plans and hosted checkout so the demo can create a plan and accept a subscriber.
3. Implement subscription lifecycle, invoices, payment attempts, and renewal charging.
4. Implement dunning, event log, webhooks, and refund behavior.
5. Implement the subscriber portal for self-service payment updates and cancellation.
6. Add analytics once the event and invoice data model is stable.

## Tenant Isolation

Every operator-facing API request under `/v1/*` must be scoped by `merchant_id`.

Recommended rules:

- Resolve `merchant_id` from the authenticated session or API key, not from client-provided body fields.
- Every tenant-owned entity should include `merchant_id`.
- Queries must always filter by `merchant_id`.
- Public hosted routes should resolve the merchant through `merchant_slug` and only expose safe public plan metadata.
- Portal routes should resolve a subscription by `subscription_token` and should not leak merchant-wide data.
- Webhook processing must map Nomba events back to the correct merchant through stored checkout references, payment references, subscription references, or metadata.

## Route To Backend Responsibility Map

| UI route | Surface | Backend responsibility |
| --- | --- | --- |
| `/` | Public marketing | Static product education. No backend required for MVP unless waitlist/contact capture is added. |
| `/signup` | Auth | Create merchant, owner user, initial session, and optionally first API key. |
| `/login` | Auth | Authenticate user and create a session. Supports redirect into `/app/*`. |
| `/app` | Protected console | Redirects to `/app/overview`; requires authenticated merchant user. |
| `/app/overview` | Protected console | Tenant dashboard summary: active subscriptions, MRR, failed payments, dunning recoveries, recent events. |
| `/app/plans` | Protected console | List, create, publish, archive, and inspect merchant plans. |
| `/app/plans/:id` | Protected console | Plan detail, hosted link, pricing, status, subscriber count, and lifecycle actions. |
| `/app/subscriptions` | Protected console | List tenant subscriptions with customer, plan, status, renewal, and dunning state. |
| `/app/subscriptions/:id` | Protected console | Subscription detail, invoices, payment attempts, state transitions, pause/resume/cancel actions. |
| `/app/customers` | Protected console | List tenant customers and their subscriptions. |
| `/app/invoices` | Protected console | List invoices, payment states, retries, refunds, and download metadata. |
| `/app/events` | Protected console | Tenant event log across plan, subscription, invoice, payment, dunning, refund, and webhook events. |
| `/app/webhooks` | Protected console | List webhook endpoints and recent webhook delivery health. |
| `/app/webhooks/:id` | Protected console | Webhook endpoint detail, delivery attempts, retry status, signing secret metadata. |
| `/app/analytics` | Protected console | Aggregated metrics from subscriptions, invoices, dunning, and events. |
| `/app/settings` | Protected console | Merchant profile, business settings, payout/payment configuration summaries. |
| `/app/settings/api-keys` | Protected console | Create, list, revoke, and rotate merchant API keys. |
| `/app/settings/dunning` | Protected console | Configure dunning campaign steps, retry timing, notification copy, and recovery behavior. |
| `/plans/:merchant_slug/:plan_slug` | Public hosted subscriber page | Fetch public plan, create checkout intent, redirect or embed Nomba Checkout. |
| `/plans/:merchant_slug/:plan_slug/success` | Public hosted subscriber page | Confirm checkout result, show subscription activation status. |
| `/portal/:subscription_token` | Hosted subscriber portal | Fetch subscriber-safe subscription, invoice, and payment method summary. |
| `/portal/:subscription_token/update-payment` | Hosted subscriber portal | Start payment method update flow through Nomba Checkout/token capture. |
| `/portal/:subscription_token/update-payment/confirmed` | Hosted subscriber portal | Confirm card update and resolve dunning if applicable. |
| `/portal/:subscription_token/cancel` | Hosted subscriber portal | Confirm cancellation intent and calculate end-of-period/proration effects if applicable. |
| `/portal/:subscription_token/cancel/confirmed` | Hosted subscriber portal | Show cancellation confirmation. |
| `/portal/:subscription_token/invoices` | Hosted subscriber portal | Show subscriber-safe invoice history. |

Protected console routes under `/app/*` should use tenant/operator backend APIs. Public hosted routes under `/plans/:merchant_slug/:plan_slug` and `/portal/:subscription_token` should use subscriber-safe hosted APIs.

## Core Domain Entities

### Merchant

Tenant account for a business using SubPilot. Owns plans, customers, subscriptions, invoices, webhooks, API keys, events, and dunning settings.

Important fields:

- `id`
- `merchant_id` where embedded as a foreign key on tenant-owned records
- `name`
- `slug`
- `business_email`
- `nomba_account_id`
- `created_at`

### User

Operator who can log into the merchant console.

Important fields:

- `id`
- `merchant_id`
- `email`
- `name`
- `role`
- `password_hash`
- `last_login_at`

### ApiKey

Programmatic credential for merchant API access.

Important fields:

- `id`
- `merchant_id`
- `key_hash`
- `prefix`
- `name`
- `scopes`
- `last_used_at`
- `revoked_at`

### Plan

Merchant-defined subscription product.

Important fields:

- `id`
- `merchant_id`
- `name`
- `slug`
- `description`
- `amount`
- `currency`
- `billing_interval`
- `status`: `draft`, `published`, `archived`
- `trial_days`
- `hosted_url`

### Customer

Subscriber identity.

Important fields:

- `id`
- `merchant_id`
- `email`
- `name`
- `phone`
- `metadata`

### Subscription

Relationship between a customer and a plan.

Important fields:

- `id`
- `merchant_id`
- `customer_id`
- `plan_id`
- `status`
- `current_period_start`
- `current_period_end`
- `cancel_at_period_end`
- `paused_at`
- `nomba_customer_ref`
- `nomba_card_token_ref`
- `subscription_token`

### Invoice

Billing document for an initial checkout, renewal, proration, or adjustment.

Important fields:

- `id`
- `merchant_id`
- `subscription_id`
- `customer_id`
- `amount_due`
- `amount_paid`
- `currency`
- `status`: `draft`, `open`, `paid`, `failed`, `void`, `refunded`
- `due_at`
- `paid_at`
- `period_start`
- `period_end`

### PaymentAttempt

Attempt to collect payment for an invoice.

Important fields:

- `id`
- `merchant_id`
- `invoice_id`
- `subscription_id`
- `provider`: `nomba`
- `provider_reference`
- `status`: `pending`, `succeeded`, `failed`
- `failure_code`
- `failure_message`
- `attempted_at`
- `idempotency_key`

### DunningCampaign

Recovery workflow attached to a failed subscription or invoice.

Important fields:

- `id`
- `merchant_id`
- `subscription_id`
- `invoice_id`
- `status`: `active`, `recovered`, `exhausted`, `cancelled`
- `started_at`
- `resolved_at`

### DunningStep

Individual retry or notification in a dunning campaign.

Important fields:

- `id`
- `merchant_id`
- `dunning_campaign_id`
- `step_number`
- `action_type`: `retry_charge`, `send_email`, `send_sms`, `cancel_subscription`
- `scheduled_at`
- `completed_at`
- `status`

### WebhookEndpoint

Merchant-configured destination for SubPilot events.

Important fields:

- `id`
- `merchant_id`
- `url`
- `description`
- `enabled`
- `event_types`
- `signing_secret_hash`

### WebhookDelivery

Attempt to deliver an event to a merchant webhook endpoint.

Important fields:

- `id`
- `merchant_id`
- `webhook_endpoint_id`
- `event_id`
- `status`: `pending`, `succeeded`, `failed`
- `attempt_count`
- `last_response_status`
- `next_retry_at`

### Event

Append-only event log for internal audit and merchant-facing visibility.

Important fields:

- `id`
- `merchant_id`
- `type`
- `resource_type`
- `resource_id`
- `payload`
- `created_at`

### Refund

Refund or reversal record tied to a payment/invoice.

Important fields:

- `id`
- `merchant_id`
- `invoice_id`
- `payment_attempt_id`
- `amount`
- `currency`
- `reason`
- `status`: `pending`, `succeeded`, `failed`
- `provider_reference`
- `idempotency_key`

## Entity Relationships

- `Merchant` has many `User`, `ApiKey`, `Plan`, `Customer`, `Subscription`, `Invoice`, `WebhookEndpoint`, `Event`, and `Refund` records.
- `Plan` has many `Subscription` records.
- `Customer` has many `Subscription` and `Invoice` records.
- `Subscription` belongs to one `Plan` and one `Customer`.
- `Subscription` has many `Invoice`, `PaymentAttempt`, `DunningCampaign`, and `Event` records.
- `Invoice` has many `PaymentAttempt` records and may have one or more `Refund` records.
- `DunningCampaign` has many `DunningStep` records.
- `WebhookEndpoint` has many `WebhookDelivery` records.
- `WebhookDelivery` delivers one `Event`.

## API Endpoint Examples By Surface

### Auth And Tenant Setup

- `POST /v1/auth/signup`
- `POST /v1/auth/login`

Backend responsibilities:

- Create the merchant tenant.
- Create the owner user.
- Store password hashes securely.
- Start an authenticated session.
- Optionally create an initial API key.
- Return only safe user and merchant profile data.

### Plans Console

- `GET /v1/plans`
- `POST /v1/plans`
- `PATCH /v1/plans/:id`
- `POST /v1/plans/:id/publish`
- `POST /v1/plans/:id/archive`

Backend responsibilities:

- Enforce `merchant_id` scoping.
- Generate stable hosted plan URLs.
- Prevent unsafe edits to active billing fields without explicit migration/proration behavior.
- Emit plan events into the event log.

### Subscriptions Console

- `GET /v1/subscriptions`
- `GET /v1/subscriptions/:id`
- `POST /v1/subscriptions/:id/cancel`
- `POST /v1/subscriptions/:id/pause`
- `POST /v1/subscriptions/:id/resume`

Backend responsibilities:

- Enforce tenant isolation.
- Return subscription state, customer, plan, invoice summary, payment method summary, and dunning status.
- Apply allowed state machine transitions.
- Emit events and webhook delivery jobs for lifecycle changes.

### Invoices And Events

- `GET /v1/invoices`
- `GET /v1/events`

Backend responsibilities:

- Return tenant-scoped invoice and event log data.
- Support filtering by status, customer, subscription, plan, date, and event type.
- Include enough data for operators to debug renewal failures and dunning recovery.

### Webhook Endpoints

- `GET /v1/webhook-endpoints`
- `POST /v1/webhook-endpoints`

Backend responsibilities:

- Create merchant webhook endpoints.
- Store signing secrets securely.
- Track webhook delivery attempts.
- Retry failed deliveries with backoff.
- Expose delivery health to `/app/webhooks` and `/app/webhooks/:id`.

### Inbound Nomba Webhooks

- `POST /webhooks/nomba`

Backend responsibilities:

- Verify Nomba signatures.
- Deduplicate events.
- Map provider references to local invoices, payment attempts, subscriptions, and merchants.
- Update payment and subscription state.
- Start or resolve dunning.
- Emit internal `Event` records.
- Trigger outbound merchant webhook delivery.

### Public Hosted Checkout

- `GET /public/plans/:merchant_slug/:plan_slug`
- `POST /public/plans/:merchant_slug/:plan_slug/checkout`

Backend responsibilities:

- Resolve the public merchant and published plan.
- Return only safe public plan metadata.
- Create or reuse a customer.
- Create checkout intent/session.
- Send the subscriber to Nomba Checkout.
- Store tokenised card references after successful checkout.
- Create subscription, invoice, and initial payment attempt.

### Hosted Subscriber Portal

- `GET /portal/:subscription_token`
- `POST /portal/:subscription_token/update-payment`
- `POST /portal/:subscription_token/cancel`

Backend responsibilities:

- Resolve subscription by opaque `subscription_token`.
- Return subscriber-safe plan, invoice, payment method, and status data.
- Start payment method update through Nomba Checkout/token capture.
- Cancel immediately or at period end depending on product rules.
- Apply proration or refund engine behavior where applicable.

## Subscription State Machine

Recommended subscription states for the MVP:

- `trialing`: subscription exists but billing has not started.
- `active`: subscription is current and billable.
- `past_due`: latest renewal failed and dunning is active.
- `paused`: merchant or subscriber has paused service where plan rules allow it.
- `cancelled`: subscription ended by operator, subscriber, or dunning exhaustion.
- `expired`: subscription ended naturally, such as after a fixed duration or unrecovered trial.

Allowed transitions (visible as a reference table in `/app/events`):

| From | To | Guard |
| --- | --- | --- |
| `trialing` | `active` | Trial invoice paid or trial period ends without cancellation. |
| `trialing` | `cancelled` | Subscriber or operator cancels before activation. |
| `active` | `past_due` | Renewal charge fails. |
| `past_due` | `active` | Payment succeeds through retry or portal self-cure. |
| `active` | `paused` | Operator or supported subscriber action pauses subscription. |
| `paused` | `active` | Merchant resume action succeeds. |
| `active` | `cancelled` | Operator or subscriber cancellation. |
| `past_due` | `cancelled` | Dunning exhausted — `cancel_after_exhaustion` is true. |
| `past_due` | `expired` | Dunning exhausted — `cancel_after_exhaustion` is false (period simply ends). |
| `paused` | `cancelled` | Cancellation while paused. |
| `active` | `expired` | Fixed term ends or product-defined expiry occurs. |

`cancelled` and `expired` are terminal — no outbound transitions are allowed from either state.

The UI state machine reference at `/app/events` reflects these 11 transitions. Implement guards server-side; the UI does not enforce them.

Each transition should:

- Validate tenant access.
- Write an `Event`.
- Update related invoice or dunning records where relevant.
- Queue webhook delivery to subscribed merchant endpoints.
- Be idempotent where client retries are possible.

## Nomba Checkout And Tokenised Card Flow

The hosted checkout flow should work like this:

1. Subscriber opens `/plans/:merchant_slug/:plan_slug`.
2. Backend resolves the published `Plan` and `Merchant`.
3. Subscriber submits checkout details.
4. Backend creates a customer, subscription draft, invoice, and Nomba Checkout session.
5. Subscriber completes payment through Nomba Checkout.
6. Backend receives `POST /webhooks/nomba`.
7. Backend verifies the webhook and marks the payment attempt as succeeded or failed.
8. On success, backend stores the Nomba tokenised card reference, activates the subscription, marks the invoice paid, emits events, and sends merchant webhooks.
9. Future renewals use the stored token through Nomba Charge API.

Do not store raw card data. Store only provider-safe token references and last-four/brand metadata if Nomba returns it.

## Renewal Charging

On each renewal:

- Generate the next invoice.
- Create a `PaymentAttempt` with an idempotency key.
- Charge through Nomba Charge API using the stored tokenised card reference.
- Mark the invoice `paid` on success.
- Move subscription to `past_due` and start dunning on failure.
- Emit an `Event`.
- Queue webhook delivery.

## Dunning And Recovery Behavior

Dunning starts when a renewal charge fails.

Expected behavior:

- Create a `DunningCampaign` for the failed invoice/subscription.
- Schedule `DunningStep` records for retries and notifications.
- Keep the subscription in `past_due` while recovery is active.
- Retry charges according to configured dunning settings.
- Send recovery links to the subscriber portal where payment method can be updated.
- If payment succeeds, mark the campaign `recovered`, move subscription to `active`, mark invoice `paid`, and emit recovery events.
- If all steps fail, mark campaign `exhausted` and cancel or pause the subscription according to merchant settings.

The `/app/settings/dunning` UI is the future configuration surface for retry cadence, notification copy, and final action.

## Refund Engine And Proration

The PRD calls out a refund engine and proration behavior. For MVP clarity:

- Cancellations can be immediate or end-of-period.
- Plan changes and mid-cycle cancellations should calculate proration before issuing credits or refunds.
- Refunds should create `Refund` records and reference the related invoice/payment attempt.
- Provider calls should be idempotent and linked to Nomba references.
- If Nomba Transfers API is used for payout/refund movement, store transfer references and final status.

The UI currently demonstrates the concept; exact pricing rules should be finalized by backend/product before production use.

## Webhook Delivery

Outbound merchant webhooks should be generated from internal `Event` records.

Recommended event types:

- `plan.created`
- `plan.published`
- `subscription.created`
- `subscription.activated`
- `subscription.past_due`
- `subscription.paused`
- `subscription.resumed`
- `subscription.cancelled`
- `invoice.created`
- `invoice.paid`
- `invoice.payment_failed`
- `payment_attempt.succeeded`
- `payment_attempt.failed`
- `dunning.started`
- `dunning.recovered`
- `dunning.exhausted`
- `refund.created`
- `refund.succeeded`
- `refund.failed`

Webhook delivery expectations:

- Sign payloads with the endpoint signing secret.
- Store every delivery attempt in `WebhookDelivery`.
- Retry failed deliveries with exponential backoff.
- Make delivery status visible in `/app/webhooks` and `/app/webhooks/:id`.
- Never let a merchant webhook failure block core subscription state changes.

## Idempotency Expectations

The backend should support idempotency for:

- Plan creation.
- Subscription creation.
- Hosted checkout creation.
- Invoice generation.
- Renewal charge attempts.
- Refund creation.
- Inbound Nomba webhook processing.
- Outbound webhook delivery retries.

Recommended approach:

- Accept an `Idempotency-Key` header for merchant and public write requests.
- Generate deterministic internal keys for scheduled jobs, such as `renewal:{subscription_id}:{period_start}`.
- Store provider event IDs for Nomba webhook deduplication.
- Store provider references for checkout, charge, refund, and transfer calls.
- Ensure retries return the original result instead of creating duplicates.

## Mock And Demo Behavior To Replace

The following UI behavior is mock-only and must be replaced by backend data:

- `src/data/subpilot-content.ts` contains hardcoded plans, subscriptions, events, invoices, dunning steps, webhook rows, analytics, and checkout content.
- `src/utils/auth.ts` uses local browser state and does not authenticate against a server.
- Public hosted plan pages are static and do not create real Nomba Checkout sessions.
- Portal pages do not validate real `subscription_token` values.
- Console actions such as publish, pause, resume, cancel, API key creation, dunning settings, webhook creation, and refunds are design interactions only unless wired by backend APIs.
- Metrics and analytics are derived from demo data, not real event aggregation.

## Recommended First Backend Slice

Use the PRD demo narrative as the first vertical slice:

1. Merchant signs up and receives a session.
2. Merchant creates a plan.
3. Merchant publishes the plan and receives a hosted link.
4. Subscriber opens hosted checkout.
5. Subscriber pays through Nomba Checkout.
6. Backend stores tokenised card reference.
7. Subscription becomes `active`.
8. Renewal charge fails through Nomba Charge API or a simulated failure.
9. Dunning starts and the subscription becomes `past_due`.
10. Internal event log records the failure and dunning start.
11. Outbound merchant webhook is delivered.
12. Subscriber opens portal recovery link.
13. Subscriber updates payment method.
14. Renewal/payment retry succeeds.
15. Dunning resolves and subscription returns to `active`.

This slice proves the core hackathon story: hosted subscription setup, token capture, recurring charge automation, failed-payment recovery, webhook delivery, and subscriber self-cure.

## Backend Checklist

- Implement real auth for `POST /v1/auth/signup` and `POST /v1/auth/login`.
- Add merchant-scoped sessions and API keys.
- Add database tables for the expected entities in this document.
- Enforce `merchant_id` tenant isolation across `/v1/*`.
- Implement public plan lookup and checkout creation.
- Integrate Nomba Checkout for first payment and tokenised cards.
- Integrate Nomba Charge API for renewals.
- Add invoice generation and payment attempts.
- Add subscription state transition validation.
- Add dunning campaigns and scheduled steps.
- Add inbound `POST /webhooks/nomba` handling.
- Add event log writes for all important lifecycle actions.
- Add outbound webhook endpoint creation and delivery retries.
- Add refund engine and proration behavior.
- Add subscriber portal token resolution and payment update/cancel APIs.


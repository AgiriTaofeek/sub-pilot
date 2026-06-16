# SubPilot UI

React + TypeScript prototype for the SubPilot subscription infrastructure product. Built on Vite with React Router v6.

## What This Is

A frontend prototype covering all five product surfaces:

- **Public website** — product explanation, event stream hero, dunning timeline, infrastructure section
- **Developer docs** — API reference with request/response payloads, webhook signatures, idempotency guide
- **Operator console** — plans, subscriptions, invoices, webhooks, events, analytics, dunning, API keys
- **Hosted plan pages** — subscriber-facing checkout with Nomba trust signals
- **Subscriber portal** — self-service payment update, cancellation, invoice history

Most business data is hardcoded in `src/data/subpilot-content.ts`. Auth is local-storage-only. See `BACKEND_HANDOFF.md` for what the real backend must replace.

## Setup

```bash
cd ui-design
npm install
npm run dev
```

Runs on `http://localhost:5173` by default.

## Routes

### Public

| Path | Page |
| --- | --- |
| `/` | Homepage (event stream hero, dunning timeline, infra section) |
| `/docs` | Developer docs with API reference and payload examples |
| `/signup` | Merchant signup |
| `/login` | Merchant login |
| `/plans/:merchant_slug/:plan_slug` | Hosted subscription checkout page |
| `/plans/:merchant_slug/:plan_slug/success` | Checkout success |

### Console (requires login)

| Path | Page |
| --- | --- |
| `/app/overview` | Dashboard — MRR, subscribers, alerts, activity feed |
| `/app/plans` | Plan list |
| `/app/plans/:id` | Plan detail |
| `/app/subscriptions` | Subscription list |
| `/app/subscriptions/:id` | Subscription detail — state machine diagram, event timeline, billing guardrails |
| `/app/customers` | Customer list |
| `/app/invoices` | Invoice list |
| `/app/events` | Lifecycle event log + state machine reference table |
| `/app/webhooks` | Webhook endpoint health |
| `/app/webhooks/:id` | Webhook endpoint detail |
| `/app/analytics` | MRR and recovery trend charts |
| `/app/settings` | Merchant settings |
| `/app/settings/api-keys` | API key management |
| `/app/settings/dunning` | Dunning campaign configuration |

### Subscriber portal

| Path | Page |
| --- | --- |
| `/portal/:token` | Portal home — subscription status, invoices |
| `/portal/:token/update-payment` | Payment method update |
| `/portal/:token/update-payment/confirmed` | Update success |
| `/portal/:token/cancel` | Cancel confirmation |
| `/portal/:token/cancel/confirmed` | Cancellation confirmed |
| `/portal/:token/invoices` | Invoice history |

## Auth

`src/utils/auth.ts` stores a single `subpilot.authenticated` boolean in `localStorage`. Login sets it to `true`; logout removes it. Console routes redirect to `/login` when it is absent.

This is demo-only. The backend must replace it with real session handling and API key authentication.

## Key Source Files

| File | Purpose |
| --- | --- |
| `src/data/subpilot-content.ts` | All hardcoded demo data — plans, subscriptions, dunning steps, events, webhook rows, API endpoint cards, state machine transitions |
| `src/utils/auth.ts` | LocalStorage-based demo auth with `isAuthenticated`, `setAuthenticated`, and `logout` |
| `src/routes/AppContent.tsx` | Route tree with auth guard for `/app/*` |
| `src/components/layout/ConsoleLayout.tsx` | Console sidebar + topbar with sign-out |
| `src/components/layout/TopNav.tsx` | Public site nav with smooth scroll to sections |
| `src/components/ui/EventStreamTerminal.tsx` | Animated lifecycle event terminal (hero visual) |
| `src/components/ui/DunningTimeline.tsx` | 5-node dunning campaign timeline |
| `src/components/ui/StateMachineDiagram.tsx` | Subscription state machine node diagram |
| `src/index.css` | Design tokens (colors, spacing, radius, fonts) |
| `src/App.css` | All global component and page styles |

## Design System

Typography, color tokens, spacing, radius, motion, and surface strategy are defined in `../DESIGN.md`.

Font stack: Cabinet Grotesk (display) · Instrument Sans (body/UI) · Geist (data/tables) · IBM Plex Mono (code/events)

## Backend Handoff

See `BACKEND_HANDOFF.md` for the full map of UI routes to backend responsibilities, entity schemas, API endpoint examples, state machine transitions, Nomba integration flows, and a recommended first vertical slice.

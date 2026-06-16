export const proofPoints = [
  'Built on Nomba',
  'Webhook-driven billing',
  'Recovery flows that reduce churn',
  'Hosted pages for fast checkout',
]

export const steps = [
  {
    title: 'Create the plan',
    description: 'Define the amount, interval, and billing behavior once.',
  },
  {
    title: 'Acquire the subscriber',
    description: 'Send subscribers to a hosted page that feels simple and safe.',
  },
  {
    title: 'Charge automatically',
    description: 'Let recurring billing run through the payment rail without extra manual work.',
  },
  {
    title: 'Recover failed payments',
    description: 'Retry with dunning, update payment, and keep the subscription healthy.',
  },
]

export const surfaces = [
  {
    title: 'API-first engine',
    body: 'A small surface area for developers, with docs, webhooks, and clear lifecycle events.',
  },
  {
    title: 'Hosted plan pages',
    body: 'Subscriber-facing flows that stay calm, focused, and conversion-ready.',
  },
  {
    title: 'Subscriber portal',
    body: 'Low-stress self-service for invoices, payment updates, and cancellation.',
  },
  {
    title: 'Ops console',
    body: 'A dense command center for plans, subscriptions, webhooks, and risk visibility.',
  },
]

export const useCases = [
  'SaaS products with recurring subscriptions',
  'Membership businesses with billing automation',
  'Internal teams that need recovery visibility',
  'Technical founders shipping before a full billing stack exists',
]

export const quickstartCards = [
  {
    title: 'Authenticate',
    body: 'Create an API key and verify requests from your backend only.',
    action: 'Generate API key',
  },
  {
    title: 'Create a plan',
    body: 'Define amount, billing interval, and trial settings before checkout.',
    action: 'View plan schema',
  },
  {
    title: 'Start checkout',
    body: 'Send the subscriber to a hosted flow that feels safe and simple.',
    action: 'Open hosted flow',
  },
  {
    title: 'Receive webhooks',
    body: 'Handle payment success, retry, and cancellation events in your app.',
    action: 'Read webhook guide',
  },
]

export const docsTopics = [
  {
    title: 'API reference',
    body: 'Endpoints for plans, subscriptions, invoices, and payments.',
  },
  {
    title: 'Webhooks',
    body: 'Delivery expectations, retry behavior, and event payload examples.',
  },
  {
    title: 'Hosted flows',
    body: 'Subscriber-facing plan pages and success states.',
  },
  {
    title: 'Auth',
    body: 'Token handling, key rotation, and safe backend usage.',
  },
]

export const kpis = [
  { label: 'MRR', value: 'NGN 4.2m', delta: '+8.4%', meta: '18 active plans contributing revenue' },
  { label: 'Active subscribers', value: '1,284', delta: '+92', meta: '38 new this week' },
  { label: 'Payment success rate', value: '97.8%', delta: '+0.7%', meta: '12 retries already scheduled' },
  { label: 'Failed invoices', value: 'NGN 168k', delta: '-11%', meta: '6 invoices need review' },
]

export const revenueBars = [42, 58, 46, 66, 72, 61, 78, 84, 80, 92, 88, 96]

export const recoveryBars = [18, 26, 22, 34, 28, 40, 36, 52, 60, 68, 64, 74]

export const riskRows = [
  {
    subscriber: 'Peak Health',
    plan: 'Growth Monthly',
    due: '18 Jun 2026',
    reason: 'Card declined',
    tone: 'warning' as const,
  },
  {
    subscriber: 'Northstar Foods',
    plan: 'Starter Annual',
    due: '19 Jun 2026',
    reason: 'Retry scheduled',
    tone: 'info' as const,
  },
  {
    subscriber: 'Kora Studio',
    plan: 'Team Pro',
    due: '20 Jun 2026',
    reason: 'Payment method updated',
    tone: 'success' as const,
  },
]

export const recentEvents = [
  'Subscription recovered after payment method update',
  'Plan published for enterprise annual billing',
  'Webhook delivery retried successfully',
  'Invoice failed and entered dunning step 2',
]

export const activityItems = [
  { time: '08:12', event: 'Plan created', detail: 'Growth Monthly published', tone: 'info' as const },
  { time: '08:28', event: 'Payment failed', detail: 'Retry scheduled for 18 Jun 2026', tone: 'warning' as const },
  { time: '08:41', event: 'Recovered', detail: 'Subscriber updated payment method', tone: 'success' as const },
  { time: '09:05', event: 'Webhook delivered', detail: 'subscription.paid event confirmed', tone: 'info' as const },
]

export const planRows = [
  {
    name: 'Starter',
    price: 'NGN 8,000',
    interval: 'Monthly',
    trial: '7 days',
    active: '142',
    status: 'Active',
    created: '12 May 2026',
    tone: 'success' as const,
  },
  {
    name: 'Growth',
    price: 'NGN 15,000',
    interval: 'Monthly',
    trial: '14 days',
    active: '318',
    status: 'Active',
    created: '28 Apr 2026',
    tone: 'success' as const,
  },
  {
    name: 'Enterprise',
    price: 'NGN 120,000',
    interval: 'Annual',
    trial: 'No trial',
    active: '24',
    status: 'Draft',
    created: '01 Jun 2026',
    tone: 'muted' as const,
  },
  {
    name: 'Support add-on',
    price: 'NGN 3,500',
    interval: 'Monthly',
    trial: 'No trial',
    active: '84',
    status: 'Archived',
    created: '17 Mar 2026',
    tone: 'muted' as const,
  },
]

export const subscriptionRows = [
  {
    subscriber: 'Peak Health',
    email: 'billing@peakhealth.com',
    plan: 'Growth',
    status: 'Past due',
    currentPeriod: '01 Jun 2026 - 30 Jun 2026',
    nextBilling: '18 Jun 2026',
    amount: 'NGN 15,000',
    result: 'Card declined',
    tone: 'warning' as const,
  },
  {
    subscriber: 'Northstar Foods',
    email: 'finance@northstarfoods.io',
    plan: 'Starter',
    status: 'Active',
    currentPeriod: '14 Jun 2026 - 14 Jul 2026',
    nextBilling: '14 Jul 2026',
    amount: 'NGN 8,000',
    result: 'Paid successfully',
    tone: 'success' as const,
  },
  {
    subscriber: 'Kora Studio',
    email: 'ops@korastudio.africa',
    plan: 'Enterprise',
    status: 'Trialing',
    currentPeriod: '10 Jun 2026 - 24 Jun 2026',
    nextBilling: '24 Jun 2026',
    amount: 'NGN 120,000',
    result: 'Trial in progress',
    tone: 'info' as const,
  },
  {
    subscriber: 'Mosaic Labs',
    email: 'hello@mosaiclabs.dev',
    plan: 'Support add-on',
    status: 'Paused',
    currentPeriod: '22 May 2026 - 22 Jun 2026',
    nextBilling: 'Paused',
    amount: 'NGN 3,500',
    result: 'Renewal intentionally paused',
    tone: 'muted' as const,
  },
  {
    subscriber: 'Bluebird Retail',
    email: 'team@bluebirdretail.ng',
    plan: 'Growth',
    status: 'Cancelled',
    currentPeriod: '01 May 2026 - 31 May 2026',
    nextBilling: 'Ended 31 May 2026',
    amount: 'NGN 15,000',
    result: 'Cancelled by operator',
    tone: 'muted' as const,
  },
]

export const webhookEndpoints = [
  {
    url: 'https://api.northstarfoods.io/webhooks/subpilot',
    events: 'subscription.*, invoice.*, payment_attempt.*',
    status: 'Active',
    lastDelivery: '18 Jun 2026, 09:05',
    failures: '0',
    tone: 'success' as const,
  },
  {
    url: 'https://billing.peakhealth.com/hooks/subpilot',
    events: 'subscription.payment_failed, subscription.updated',
    status: 'Active',
    lastDelivery: '18 Jun 2026, 08:52',
    failures: '2',
    tone: 'warning' as const,
  },
  {
    url: 'https://hooks.korastudio.africa/subpilot',
    events: 'invoice.paid, invoice.failed',
    status: 'Disabled',
    lastDelivery: '17 Jun 2026, 18:41',
    failures: '5',
    tone: 'muted' as const,
  },
]

export const failedDeliveries = [
  {
    delivery: 'wh_0182',
    endpoint: 'Peak Health endpoint',
    status: 'HTTP 500',
    retry: 'Retry in 10 minutes',
    tone: 'warning' as const,
  },
  {
    delivery: 'wh_0168',
    endpoint: 'Kora Studio endpoint',
    status: 'Timeout',
    retry: 'Queued for retry',
    tone: 'info' as const,
  },
  {
    delivery: 'wh_0144',
    endpoint: 'Northstar Foods endpoint',
    status: 'Recovered',
    retry: 'Delivered on second attempt',
    tone: 'success' as const,
  },
]

export const customerRows = [
  {
    name: 'Peak Health',
    email: 'billing@peakhealth.com',
    subscriptions: '1 active',
    spent: 'NGN 240k',
    lastSeen: '18 Jun 2026',
    tone: 'warning' as const,
  },
  {
    name: 'Northstar Foods',
    email: 'finance@northstarfoods.io',
    subscriptions: '2 active',
    spent: 'NGN 184k',
    lastSeen: '18 Jun 2026',
    tone: 'success' as const,
  },
  {
    name: 'Kora Studio',
    email: 'ops@korastudio.africa',
    subscriptions: '3 active',
    spent: 'NGN 420k',
    lastSeen: '17 Jun 2026',
    tone: 'info' as const,
  },
  {
    name: 'Mosaic Labs',
    email: 'hello@mosaiclabs.dev',
    subscriptions: '1 paused',
    spent: 'NGN 61k',
    lastSeen: '16 Jun 2026',
    tone: 'muted' as const,
  },
]

export const apiKeyRows = [
  {
    label: 'Live secret key',
    prefix: 'sk_live_...',
    scope: 'Production',
    lastUsed: '18 Jun 2026, 09:12',
    tone: 'success' as const,
  },
  {
    label: 'Test secret key',
    prefix: 'sk_test_...',
    scope: 'Sandbox',
    lastUsed: '18 Jun 2026, 08:46',
    tone: 'info' as const,
  },
]

export const dunningSteps = [
  {
    dayOffset: 0,
    action: 'retry_charge + email',
    template: 'payment_failed',
    label: 'Payment failed',
    detail: 'Charge attempted, subscriber notified immediately.',
    tone: 'danger' as const,
  },
  {
    dayOffset: 3,
    action: 'retry_charge',
    template: null,
    label: 'Retry #1',
    detail: 'Silent retry via stored card token.',
    tone: 'warning' as const,
  },
  {
    dayOffset: 7,
    action: 'retry_charge + email',
    template: 'final_warning',
    label: 'Final warning',
    detail: 'Final warning email with self-cure link sent.',
    tone: 'warning' as const,
  },
  {
    dayOffset: 14,
    action: 'retry_charge',
    template: null,
    label: 'Retry #2',
    detail: 'Last silent charge attempt before suspension.',
    tone: 'warning' as const,
  },
  {
    dayOffset: 21,
    action: 'email + cancel',
    template: 'service_suspended',
    label: 'Suspended',
    detail: 'Service suspended. Subscription cancelled.',
    tone: 'danger' as const,
  },
]

export const eventStreamItems = [
  {
    time: '14:32:01',
    event: 'SUBSCRIPTION_CREATED',
    meta: 'sub_01J4Xnb...',
    status: 'success' as const,
  },
  {
    time: '14:32:03',
    event: 'PAYMENT_INITIATED',
    meta: '₦15,000',
    status: 'pending' as const,
  },
  {
    time: '14:32:04',
    event: 'PAYMENT_SUCCEEDED',
    meta: 'inv_01J4Xnc...',
    status: 'success' as const,
  },
  {
    time: '+30d 08:12:01',
    event: 'SUBSCRIPTION_RENEWED',
    meta: 'cycle 2',
    status: 'success' as const,
    separator: true,
  },
  {
    time: '+30d 08:28:44',
    event: 'PAYMENT_FAILED',
    meta: 'insufficient_funds',
    status: 'danger' as const,
  },
  {
    time: '+30d 08:28:44',
    event: 'DUNNING_STARTED',
    meta: 'step 1 of 3',
    status: 'warning' as const,
  },
  {
    time: '+33d 08:22:01',
    event: 'DUNNING_STEP_EXECUTED',
    meta: 'retry charge',
    status: 'pending' as const,
    separator: true,
  },
  {
    time: '+33d 08:22:04',
    event: 'PAYMENT_SUCCEEDED',
    meta: 'self-cure',
    status: 'success' as const,
  },
  {
    time: '+33d 08:22:04',
    event: 'DUNNING_RESOLVED',
    meta: 'subscription active',
    status: 'success' as const,
  },
]

export const lifecycleEvents = [
  {
    code: 'SUBSCRIPTION_CREATED',
    label: 'Subscription created',
    time: '08:12',
    detail: 'Growth Monthly created for Peak Health with tenant isolation applied.',
    meta: 'merchant_id: mrc_northstar',
    tone: 'info' as const,
  },
  {
    code: 'PAYMENT_SUCCEEDED',
    label: 'Initial payment succeeded',
    time: '08:13',
    detail: 'Nomba checkout returned a reusable card token and activated the subscription.',
    meta: 'token stored',
    tone: 'success' as const,
  },
  {
    code: 'SUBSCRIPTION_RENEWED',
    label: 'Renewal invoice created',
    time: '08:17',
    detail: 'Billing engine generated invoice #INV-1842 with idempotency key cycle_2026_06.',
    meta: 'idempotent job',
    tone: 'info' as const,
  },
  {
    code: 'PAYMENT_FAILED',
    label: 'Charge failed',
    time: '08:28',
    detail: 'Nomba charge returned card_declined. Subscription moved from active to past_due.',
    meta: 'state guard passed',
    tone: 'warning' as const,
  },
  {
    code: 'DUNNING_STARTED',
    label: 'Dunning started',
    time: '08:29',
    detail: 'Retry campaign scheduled the next charge and sent the subscriber update-payment link.',
    meta: 'retry 1 of 3',
    tone: 'warning' as const,
  },
  {
    code: 'DUNNING_RESOLVED',
    label: 'Dunning resolved',
    time: '09:05',
    detail: 'Subscriber self-cured through the portal. Webhook delivery confirmed downstream.',
    meta: 'webhook delivered',
    tone: 'success' as const,
  },
]

export const webhookDeliveryRows = [
  {
    event: 'payment.failed',
    endpoint: 'https://billing.peakhealth.com/hooks/subpilot',
    attempt: '2 of 5',
    status: 'Retrying',
    signature: 'v1=6d1e...91af',
    tone: 'warning' as const,
  },
  {
    event: 'dunning.resolved',
    endpoint: 'https://api.northstarfoods.io/webhooks/subpilot',
    attempt: '1 of 5',
    status: 'Delivered',
    signature: 'v1=aa42...0bf7',
    tone: 'success' as const,
  },
  {
    event: 'invoice.created',
    endpoint: 'https://api.northstarfoods.io/webhooks/subpilot',
    attempt: '1 of 5',
    status: 'Delivered',
    signature: 'v1=81ce...4d23',
    tone: 'success' as const,
  },
]

export const stateTransitions = [
  {
    from: 'trialing',
    to: 'active',
    guard: 'Initial invoice paid',
    status: 'Passed',
    tone: 'success' as const,
  },
  {
    from: 'active',
    to: 'past_due',
    guard: 'Renewal charge failed',
    status: 'Current',
    tone: 'warning' as const,
  },
  {
    from: 'past_due',
    to: 'active',
    guard: 'Payment method updated',
    status: 'Ready',
    tone: 'info' as const,
  },
  {
    from: 'past_due',
    to: 'cancelled',
    guard: 'Dunning exhausted',
    status: 'Blocked',
    tone: 'muted' as const,
  },
]

export const apiEndpointCards = [
  {
    method: 'POST',
    path: '/v1/plans',
    title: 'Create a plan',
    detail: 'Define amount, interval, trial days, and proration policy.',
    tone: 'info' as const,
    requestBody: `{
  "name": "Growth Monthly",
  "amount": 1500000,
  "currency": "NGN",
  "billing_interval": "monthly",
  "interval_count": 1,
  "trial_period_days": 14
}`,
    responseBody: `{
  "id": "plan_01J4Xnb9...",
  "name": "Growth Monthly",
  "amount": 1500000,
  "currency": "NGN",
  "billing_interval": "monthly",
  "status": "active",
  "created_at": "2026-06-18T08:12:01Z"
}`,
  },
  {
    method: 'POST',
    path: '/v1/subscriptions',
    title: 'Start a subscription',
    detail: 'Create the customer, invoice, payment attempt, and state transition.',
    tone: 'success' as const,
    requestBody: `{
  "plan_id": "plan_01J4Xnb9...",
  "customer_id": "cus_01J4Xna2...",
  "idempotency_key": "sub_peakhealth_growth_01"
}`,
    responseBody: `{
  "id": "sub_01J4Xnb...",
  "status": "trialing",
  "current_period_start": "2026-06-18T08:12:01Z",
  "current_period_end": "2026-07-02T08:12:01Z",
  "merchant_id": "mrc_northstar"
}`,
  },
  {
    method: 'POST',
    path: '/v1/subscriptions/:id/cancel',
    title: 'Cancel a subscription',
    detail: 'Move to cancelled state immediately or at period end.',
    tone: 'muted' as const,
    requestBody: `{
  "reason": "customer_requested",
  "cancel_at_period_end": false
}`,
    responseBody: `{
  "id": "sub_01J4Xnb...",
  "status": "cancelled",
  "cancelled_at": "2026-06-18T09:05:00Z",
  "cancel_reason": "customer_requested"
}`,
  },
  {
    method: 'GET',
    path: '/v1/subscriptions/:id/events',
    title: 'Read lifecycle events',
    detail: 'Inspect append-only billing events scoped to the tenant.',
    tone: 'warning' as const,
    requestBody: null,
    responseBody: `{
  "events": [
    {
      "type": "dunning.resolved",
      "occurred_at": "2026-06-18T09:05:00Z",
      "metadata": {
        "previous_state": "past_due",
        "current_state": "active",
        "resolution": "self_cure"
      }
    }
  ]
}`,
  },
]

export const stateMachineTransitions = [
  {
    state: 'trialing',
    nextStates: ['active', 'past_due', 'cancelled'],
    guard: 'active: trial charge succeeds · past_due: trial charge fails · cancelled: operator or subscriber cancels during trial',
    terminal: false,
  },
  {
    state: 'active',
    nextStates: ['past_due', 'paused', 'cancelled', 'expired'],
    guard: 'past_due: renewal charge failed · paused: merchant pause · cancelled: operator · expired: period end',
    terminal: false,
  },
  {
    state: 'past_due',
    nextStates: ['active', 'cancelled', 'expired'],
    guard: 'active: payment recovered (self-cure or retry) · cancelled/expired: dunning exhausted',
    terminal: false,
  },
  {
    state: 'paused',
    nextStates: ['active', 'cancelled'],
    guard: 'active: merchant resumes · cancelled: operator action',
    terminal: false,
  },
  {
    state: 'cancelled',
    nextStates: [],
    guard: 'Terminal — no outbound transitions',
    terminal: true,
  },
  {
    state: 'expired',
    nextStates: [],
    guard: 'Terminal — no outbound transitions',
    terminal: true,
  },
]

export const integrationSnippets = [
  {
    title: 'Idempotent plan creation',
    code: `await fetch('/v1/plans', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer sk_live_...',
    'Idempotency-Key': 'plan_growth_monthly_v1',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Growth Monthly',
    amount: 1500000,
    currency: 'NGN',
    billing_interval: 'monthly',
    trial_days: 14
  })
})`,
  },
  {
    title: 'Webhook signature check',
    code: `const signature = request.headers['x-subpilot-signature']
const payload = await request.text()

verifyWebhookSignature({
  payload,
  signature,
  secret: process.env.SUBPILOT_WEBHOOK_SECRET
})`,
  },
]

export const checkoutHandoffSteps = [
  {
    title: 'SubPilot creates checkout intent',
    detail: 'Plan, customer, initial invoice, and tenant scope are prepared before redirect.',
  },
  {
    title: 'Nomba collects payment',
    detail: 'The subscriber completes secure checkout and Nomba returns a reusable card token.',
  },
  {
    title: 'Billing engine activates subscription',
    detail: 'SubPilot stores the token reference, activates the subscription, and emits webhooks.',
  },
]

export const authBenefits = [
  'Create billing infrastructure without a long setup sequence.',
  'Move from account creation into docs and console onboarding quickly.',
  'Keep payment operations calm with clear status and recovery flows.',
]

export const subscriptionDetailEvents = [
  {
    time: '18 Jun 2026, 08:12',
    title: 'Invoice created',
    body: 'Growth Monthly renewed for NGN 15,000.',
    tone: 'info' as const,
  },
  {
    time: '18 Jun 2026, 08:17',
    title: 'Payment failed',
    body: 'Card declined. Dunning step 1 started automatically.',
    tone: 'warning' as const,
  },
  {
    time: '18 Jun 2026, 08:28',
    title: 'Retry scheduled',
    body: 'Next retry set for 18 Jun 2026, 14:30 WAT.',
    tone: 'warning' as const,
  },
  {
    time: '18 Jun 2026, 09:05',
    title: 'Payment recovered',
    body: 'Subscriber updated payment method through secure checkout.',
    tone: 'success' as const,
  },
]

export const invoiceHistory = [
  { number: '#INV-1842', date: '18 Jun 2026', amount: 'NGN 15,000', status: 'Failed', tone: 'danger' as const },
  { number: '#INV-1838', date: '18 May 2026', amount: 'NGN 15,000', status: 'Paid', tone: 'success' as const },
  { number: '#INV-1824', date: '18 Apr 2026', amount: 'NGN 15,000', status: 'Paid', tone: 'success' as const },
]

export const paymentAttempts = [
  {
    when: '18 Jun 2026, 08:17',
    method: 'Visa ending 4321',
    result: 'Failed',
    detail: 'Insufficient funds',
    tone: 'danger' as const,
  },
  {
    when: '18 Jun 2026, 09:05',
    method: 'Visa ending 4321',
    result: 'Succeeded',
    detail: 'Updated payment method from portal',
    tone: 'success' as const,
  },
]

export const hostedPlanBenefits = [
  'Instant access to automated billing and recovery flows',
  'Clear subscriber states for operators and finance teams',
  'Secure payment handoff through Nomba checkout',
]

export const hostedPlanFaq = [
  {
    q: 'What happens after I subscribe?',
    a: 'You get immediate confirmation, and the next billing date is visible on the success page and portal.',
  },
  {
    q: 'Can I change my payment method later?',
    a: 'Yes. The subscriber portal includes a secure update-payment path through Nomba checkout.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'The checkout flow shows the available payment methods before the subscriber completes payment.',
  },
]

import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { StateMachineDiagram } from '../../components/ui/StateMachineDiagram'
import {
  invoiceHistory,
  paymentAttempts,
  subscriptionDetailEvents,
  webhookDeliveryRows,
} from '../../data/subpilot-content'

export function SubscriptionDetailPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage subscriptionDetailPage">
        <header className="pageHero subscriptionHero">
          <div>
            <Badge tone="warning">Subscription detail</Badge>
            <h1>Peak Health / Growth Monthly</h1>
            <p>
              Understand the current billing truth, the next billing date, and the exact recovery
              step without scanning through unrelated screens.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/portal/demo-token/update-payment" size="lg">
              Retry payment
            </Button>
            <Button to="/portal/demo-token/update-payment" variant="secondary" size="lg">
              Update payment
            </Button>
            <Button to="/portal/demo-token/cancel" variant="ghost" size="lg">
              Cancel subscription
            </Button>
          </div>
        </header>

        <Card className="detailSummaryCard" padding="lg">
          <div className="detailSummaryGrid">
            <div>
              <span className="metricLabel">Subscriber</span>
              <strong>Peak Health</strong>
              <span className="metricMeta">billing@peakhealth.com</span>
            </div>
            <div>
              <span className="metricLabel">Status</span>
              <Badge tone="warning">Past due</Badge>
              <span className="metricMeta">Dunning step 1 active</span>
            </div>
            <div>
              <span className="metricLabel">Amount</span>
              <strong>NGN 15,000</strong>
              <span className="metricMeta">Monthly recurring charge</span>
            </div>
            <div>
              <span className="metricLabel">Next billing</span>
              <strong>18 Jun 2026, 14:30 WAT</strong>
              <span className="metricMeta">Retry scheduled automatically</span>
            </div>
          </div>
        </Card>

        <Card className="stateMachineCard" padding="lg">
          <CardHeader
            title="State machine"
            subtitle="Current transition path and guards for this subscription."
            rightSlot={<Badge tone="warning">Current state: past_due</Badge>}
          />
          <StateMachineDiagram currentState="past_due" />
        </Card>

        <section className="detailGrid">
          <div className="detailMain">
            <Card className="detailCard" padding="lg">
              <CardHeader
                title="Billing details"
                subtitle="Plan, current period, payment method, and latest invoice"
              />
              <div className="detailInfoGrid">
                <div>
                  <span className="metricLabel">Plan</span>
                  <strong>Growth Monthly</strong>
                </div>
                <div>
                  <span className="metricLabel">Current period</span>
                  <strong>01 Jun 2026 - 30 Jun 2026</strong>
                </div>
                <div>
                  <span className="metricLabel">Payment method</span>
                  <strong>Visa ending 4321</strong>
                  <span className="metricMeta">Tokenized card on file</span>
                </div>
                <div>
                  <span className="metricLabel">Latest invoice</span>
                  <strong>#INV-1842</strong>
                  <span className="metricMeta">Failed on 18 Jun 2026</span>
                </div>
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader
                title="Infrastructure guardrails"
                subtitle="Proof that this is more than a payment-link wrapper"
              />
              <div className="guardrailGrid">
                <div>
                  <span className="metricLabel">Idempotency key</span>
                  <strong>cycle_2026_06_peak_health</strong>
                  <span className="metricMeta">Prevents duplicate renewal charge on retry</span>
                </div>
                <div>
                  <span className="metricLabel">Tenant scope</span>
                  <strong>merchant_northstar_foods</strong>
                  <span className="metricMeta">All invoice, event, and token references are isolated</span>
                </div>
                <div>
                  <span className="metricLabel">Webhook status</span>
                  <strong>Delivered after self-cure</strong>
                  <span className="metricMeta">Signed downstream event confirms recovery</span>
                </div>
                <div>
                  <span className="metricLabel">Retry lock</span>
                  <strong>redis:setnx:sub_1842</strong>
                  <span className="metricMeta">Avoids concurrent billing jobs for this subscription</span>
                </div>
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader
                title="Event timeline"
                subtitle="A readable sequence of the subscription lifecycle"
              />
              <div className="timelineList">
                {subscriptionDetailEvents.map((event) => (
                  <div key={event.time} className="timelineListItem">
                    <div className="timelineListMeta">
                      <span>{event.time}</span>
                      <Badge tone={event.tone}>{event.title}</Badge>
                    </div>
                    <p>{event.body}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader title="Invoice history" subtitle="Recent invoices and payment outcomes" />
              <div className="historyTable" role="table" aria-label="Invoice history">
                <div className="historyHeader" role="row">
                  <span role="columnheader">Invoice</span>
                  <span role="columnheader">Date</span>
                  <span role="columnheader">Amount</span>
                  <span role="columnheader">Status</span>
                  <span role="columnheader">Action</span>
                </div>
                {invoiceHistory.map((invoice) => (
                  <div key={invoice.number} className="historyRow" role="row">
                    <div role="cell">
                      <strong>{invoice.number}</strong>
                    </div>
                    <div role="cell">{invoice.date}</div>
                    <div role="cell">{invoice.amount}</div>
                    <div role="cell">
                      <Badge tone={invoice.tone}>{invoice.status}</Badge>
                    </div>
                    <div role="cell">
                      <Button to="/app/invoices" variant="ghost" size="sm">
                        View invoice
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader title="Payment attempts" subtitle="Latest attempts and outcomes" />
              <div className="attemptList">
                {paymentAttempts.map((attempt) => (
                  <div key={attempt.when} className="attemptRow">
                    <div>
                      <strong>{attempt.when}</strong>
                      <span>{attempt.method}</span>
                    </div>
                    <div>
                      <Badge tone={attempt.tone}>{attempt.result}</Badge>
                      <span>{attempt.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader title="Webhook delivery" subtitle="Signed lifecycle events sent downstream" />
              <div className="deliveryList">
                {webhookDeliveryRows.map((delivery) => (
                  <div key={`${delivery.event}-${delivery.signature}`} className="deliveryRow">
                    <div>
                      <strong>{delivery.event}</strong>
                      <span>{delivery.endpoint}</span>
                    </div>
                    <div>
                      <strong>{delivery.attempt}</strong>
                      <span>{delivery.signature}</span>
                    </div>
                    <Badge tone={delivery.tone}>{delivery.status}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <aside className="detailAside">
            <Card className="detailSideCard" padding="lg">
              <Badge tone="warning">Risk summary</Badge>
              <h3>Past due with a retry scheduled.</h3>
              <p>
                The next retry is set for 18 Jun 2026, 14:30 WAT. If that fails, the subscriber
                should update payment through the portal.
              </p>
              <div className="sideFacts">
                <span>Retry step 1 of 3</span>
                <span>Latest failure: Card declined</span>
                <span>Updated payment method supported</span>
              </div>
            </Card>

            <Card className="detailSideCard" padding="lg">
              <CardHeader title="Next actions" subtitle="Keep actions close to the object." />
              <div className="actionStack">
                <Button to="/portal/demo-token/update-payment" variant="secondary">
                  Retry payment
                </Button>
                <Button to="/app/plans/growth-monthly" variant="secondary">
                  Update plan
                </Button>
                <Button to="/app/invoices" variant="ghost">
                  Issue refund
                </Button>
                <Button to="/app/subscriptions/peak-health" variant="ghost">
                  Pause subscription
                </Button>
              </div>
            </Card>

            <Card className="detailSideCard" padding="lg">
              <CardHeader title="Dunning status" subtitle="Explain the current recovery state." />
              <div className="miniList">
                <ul>
                  <li>Step 1: first failure detected and subscriber notified.</li>
                  <li>Step 2: retry scheduled automatically through the recovery flow.</li>
                  <li>Step 3: if needed, prompt a secure payment update through Nomba.</li>
                </ul>
              </div>
            </Card>
          </aside>
        </section>
      </div>
    </ConsoleLayout>
  )
}

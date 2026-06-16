import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { subscriptionRows } from '../../data/subpilot-content'

export function SubscriptionsListPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Subscriptions</Badge>
            <h1>Find and manage subscriptions quickly.</h1>
            <p>
              Track status, current period, and payment outcome from one table so recovery and
              support actions stay close to the object.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/subscriptions" size="lg">
              View at-risk
            </Button>
            <Button to="/app/overview" variant="secondary" size="lg">
              Export CSV
            </Button>
          </div>
        </header>

        <Card className="filterBar" padding="md">
          <div className="filterSearch">
            <input type="search" placeholder="Search subscribers, emails, or plans" />
          </div>
          <div className="filterChips">
            <Button variant="secondary" size="sm">
              All
            </Button>
            <Button variant="ghost" size="sm">
              Active
            </Button>
            <Button variant="ghost" size="sm">
              Trialing
            </Button>
            <Button variant="ghost" size="sm">
              Past due
            </Button>
            <Button variant="ghost" size="sm">
              Paused
            </Button>
            <Button variant="ghost" size="sm">
              Cancelled
            </Button>
          </div>
        </Card>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="Subscriptions"
            subtitle="5 subscriptions visible. 1 past due, 1 trialing, 1 paused, 1 cancelled."
            rightSlot={<Badge tone="warning">1 needs attention</Badge>}
          />

          <div className="dataTable subscriptionsTable" role="table" aria-label="Subscriptions table">
            <div className="dataTableHeader" role="row">
              <span role="columnheader">Subscriber</span>
              <span role="columnheader">Plan</span>
              <span role="columnheader">Status</span>
              <span role="columnheader">Current period</span>
              <span role="columnheader">Next billing</span>
              <span role="columnheader">Amount</span>
              <span role="columnheader">Last payment result</span>
              <span role="columnheader">Actions</span>
            </div>
            {subscriptionRows.map((subscription) => (
              <div key={subscription.subscriber} className="dataTableRow" role="row">
                <div role="cell">
                  <strong>{subscription.subscriber}</strong>
                  <span>{subscription.email}</span>
                </div>
                <div role="cell">{subscription.plan}</div>
                <div role="cell">
                  <Badge tone={subscription.tone}>{subscription.status}</Badge>
                </div>
                <div role="cell">{subscription.currentPeriod}</div>
                <div role="cell">{subscription.nextBilling}</div>
                <div role="cell">{subscription.amount}</div>
                <div role="cell">{subscription.result}</div>
                <div role="cell">
                  <div className="rowActions">
                    <Button to="/app/subscriptions/peak-health" variant="ghost" size="sm">
                      View
                    </Button>
                    <Button
                      to="/portal/demo-token/update-payment"
                      variant="ghost"
                      size="sm"
                    >
                      Retry payment
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <section className="overviewBottomGrid">
          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Subscription states"
              subtitle="Keep the next action visible for each lifecycle state."
            />
            <div className="miniList">
              <ul>
                <li>Active subscriptions should make the next billing date easy to scan.</li>
                <li>Past due subscriptions need a clear retry or update payment action.</li>
                <li>Paused and cancelled rows should stay readable but de-emphasize risk.</li>
              </ul>
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Focused actions"
              subtitle="Actions stay close to the subscription row."
            />
            <div className="actionStack">
              <Button to="/app/subscriptions/peak-health" variant="secondary">
                Pause subscription
              </Button>
              <Button to="/app/subscriptions/peak-health" variant="secondary">
                Resume subscription
              </Button>
              <Button to="/portal/demo-token/cancel" variant="ghost">
                Cancel subscription
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

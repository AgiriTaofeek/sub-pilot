import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { customerRows } from '../../data/subpilot-content'

export function CustomersPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Customers</Badge>
            <h1>Track accounts and billing relationships.</h1>
            <p>Keep the customer record, subscription count, and spend visible in one place.</p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/subscriptions" size="lg">
              View subscriptions
            </Button>
            <Button to="/app/invoices" variant="secondary" size="lg">
              View invoices
            </Button>
          </div>
        </header>

        <section className="kpiGrid" aria-label="Customer metrics">
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Customers</span>
            <strong>1,284</strong>
            <div className="metricDelta">+38 this week</div>
            <span className="metricMeta">Most are tied to active subscriptions</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Multi-subscription</span>
            <strong>214</strong>
            <div className="metricDelta">16.7% of base</div>
            <span className="metricMeta">High-value accounts with more than one plan</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">At risk</span>
            <strong>41</strong>
            <div className="metricDelta">6 need action now</div>
            <span className="metricMeta">Matches the subscriptions at risk view</span>
          </Card>
        </section>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="Customers"
            subtitle="Name, contact, subscription footprint, and recent activity."
            rightSlot={<Badge tone="info">Customer directory</Badge>}
          />
          <div className="dataTable" role="table" aria-label="Customer table">
            <div className="dataTableHeader" role="row">
              <span role="columnheader">Customer</span>
              <span role="columnheader">Subscriptions</span>
              <span role="columnheader">Spend</span>
              <span role="columnheader">Last seen</span>
              <span role="columnheader">Status</span>
              <span role="columnheader">Actions</span>
            </div>
            {customerRows.map((customer) => (
              <div key={customer.name} className="dataTableRow" role="row">
                <div role="cell">
                  <strong>{customer.name}</strong>
                  <span>{customer.email}</span>
                </div>
                <div role="cell">{customer.subscriptions}</div>
                <div role="cell">{customer.spent}</div>
                <div role="cell">{customer.lastSeen}</div>
                <div role="cell">
                  <Badge tone={customer.tone}>{customer.subscriptions}</Badge>
                </div>
                <div role="cell">
                  <div className="rowActions">
                    <Button to="/app/subscriptions/peak-health" variant="ghost" size="sm">
                      Open account
                    </Button>
                    <Button to="/app/invoices" variant="ghost" size="sm">
                      Invoices
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ConsoleLayout>
  )
}

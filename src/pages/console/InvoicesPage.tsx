import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { invoiceHistory } from '../../data/subpilot-content'

export function InvoicesPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Invoices</Badge>
            <h1>Review billing records and payment outcomes.</h1>
            <p>Surface paid, failed, and pending invoices so finance and support can stay aligned.</p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/subscriptions" size="lg">
              View subscriptions
            </Button>
            <Button to="/app/webhooks" variant="secondary" size="lg">
              Check webhooks
            </Button>
          </div>
        </header>

        <section className="overviewBottomGrid">
          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Invoice status"
              subtitle="A concise view of what is paid, failed, and retried."
            />
            <div className="miniList">
              <ul>
                <li>3 recent invoices are visible for the active subscription.</li>
                <li>Failed invoices should link to the right recovery step.</li>
                <li>Paid invoices should be easy to inspect or export.</li>
              </ul>
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader title="Payment posture" subtitle="Keep the next action obvious." />
            <div className="actionStack">
              <Button to="/portal/demo-token/update-payment" variant="secondary">
                Retry payment
              </Button>
              <Button to="/portal/demo-token/invoices" variant="ghost">
                Open portal invoices
              </Button>
            </div>
          </Card>
        </section>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="Invoices"
            subtitle="Recent charges and outcomes."
            rightSlot={<Badge tone="warning">1 failed</Badge>}
          />
          <div className="historyTable" role="table" aria-label="Invoices table">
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
                  <Button to="/app/subscriptions/peak-health" variant="ghost" size="sm">
                    Open source subscription
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ConsoleLayout>
  )
}

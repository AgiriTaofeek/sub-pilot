import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'
import { invoiceHistory } from '../../data/subpilot-content'

export function PortalInvoicesPage() {
  return (
    <div className="portalPage">
      <Container>
        <header className="portalHeader">
          <div>
            <div className="hostedMerchant">Northstar Foods</div>
            <h1>Invoice history</h1>
            <p>See what was charged and when, with the latest outcomes at the top.</p>
          </div>
          <Button to="/portal/demo-token" variant="secondary" size="sm">
            Back to overview
          </Button>
        </header>
        <Card padding="lg">
          <div className="historyTable portalTable" role="table" aria-label="Portal invoices">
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
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Container>
    </div>
  )
}

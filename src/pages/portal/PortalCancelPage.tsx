import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'

export function PortalCancelPage() {
  return (
    <div className="portalPage">
      <Container>
        <header className="portalHeader">
          <div>
            <div className="hostedMerchant">Northstar Foods</div>
            <h1>Cancel subscription</h1>
            <p>Make the billing consequence explicit before you confirm the cancellation.</p>
          </div>
        </header>
        <section className="portalGrid">
          <Card className="portalSummaryCard" padding="lg">
            <Badge tone="warning">Current plan renews on 18 Jul 2026</Badge>
            <div className="miniList">
              <ul>
                <li>No future renewals will be attempted.</li>
                <li>Access rules depend on your plan and remaining period.</li>
                <li>Refunds only apply if your merchant terms allow them.</li>
              </ul>
            </div>
            <div className="ctaActions">
              <Button to="/portal/demo-token" size="lg">
                Keep subscription
              </Button>
              <Button to="/portal/demo-token/cancel/confirmed" variant="destructive" size="lg">
                Confirm cancellation
              </Button>
            </div>
          </Card>
          <Card padding="lg">
            <CardHeader title="Need a different change?" subtitle="Choose the right next step." />
            <div className="miniList">
              <ul>
                <li>If payment failed, update the payment method instead.</li>
                <li>If you just need invoices, go back to the portal overview.</li>
              </ul>
            </div>
          </Card>
        </section>
      </Container>
    </div>
  )
}

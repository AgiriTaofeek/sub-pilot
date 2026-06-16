import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'

export function PortalPaymentUpdatedPage() {
  return (
    <div className="portalPage">
      <Container>
        <Card className="successCard" padding="lg">
          <Badge tone="success">Payment updated</Badge>
          <h1>Secure checkout completed.</h1>
          <p>
            Your payment method has been updated and the subscription will continue on the next
            billing cycle.
          </p>
          <div className="successSummary">
            <div>
              <span className="metricLabel">Plan</span>
              <strong>Growth Monthly</strong>
            </div>
            <div>
              <span className="metricLabel">Next billing date</span>
              <strong>18 Jul 2026</strong>
            </div>
          </div>
          <div className="ctaActions">
            <Button to="/portal/demo-token" size="lg">
              Return to portal
            </Button>
            <Button to="/portal/demo-token/invoices" variant="secondary" size="lg">
              View invoices
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  )
}

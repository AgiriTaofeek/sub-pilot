import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'

export function PortalCancelConfirmedPage() {
  return (
    <div className="portalPage">
      <Container>
        <Card className="successCard" padding="lg">
          <Badge tone="warning">Cancellation scheduled</Badge>
          <h1>Subscription cancellation confirmed.</h1>
          <p>
            The subscription will end at the close of the current billing period, and no future
            renewals will be attempted.
          </p>
          <div className="successSummary">
            <div>
              <span className="metricLabel">Plan</span>
              <strong>Growth Monthly</strong>
            </div>
            <div>
              <span className="metricLabel">End date</span>
              <strong>18 Jul 2026</strong>
            </div>
          </div>
          <div className="ctaActions">
            <Button to="/portal/demo-token" size="lg">
              Return to portal
            </Button>
            <Button to="/docs" variant="secondary" size="lg">
              View docs
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  )
}

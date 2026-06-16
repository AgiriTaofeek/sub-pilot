import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'

export function HostedPlanSuccessPage() {
  return (
    <div className="hostedPage successPage">
      <Container>
        <Card className="successCard" padding="lg">
          <Badge tone="success">You are subscribed</Badge>
          <h1>Subscription confirmed.</h1>
          <p>
            Your plan is active and the next billing date is visible below. A confirmation email
            has been sent to the subscriber inbox.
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
              Open subscriber portal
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

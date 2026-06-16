import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'

export function PortalUpdatePaymentPage() {
  return (
    <div className="portalPage">
      <Container>
        <header className="portalHeader">
          <div>
            <div className="hostedMerchant">Northstar Foods</div>
            <h1>Update payment method</h1>
            <p>Securely retry payment through Nomba checkout without exposing billing details.</p>
          </div>
        </header>
        <section className="portalGrid">
          <Card className="portalSummaryCard" padding="lg">
            <Badge tone="warning">Payment failed</Badge>
            <h2>Last payment failed on 18 Jun 2026.</h2>
            <p>
              The next retry is queued automatically. You can update the card now to avoid another
              failure.
            </p>
            <div className="sideFacts">
              <span>Retry at 18 Jun 2026, 14:30 WAT</span>
              <span>Secure payment handoff through Nomba</span>
            </div>
            <div className="ctaActions">
              <Button to="/portal/demo-token/update-payment/confirmed" size="lg">
                Continue to secure checkout
              </Button>
              <Button to="/portal/demo-token" variant="ghost" size="lg">
                Back to overview
              </Button>
            </div>
          </Card>
          <Card padding="lg">
            <CardHeader title="What this does" subtitle="Keep the handoff explicit." />
            <div className="miniList">
              <ul>
                <li>You will be redirected to secure checkout.</li>
                <li>Card details are handled by Nomba.</li>
                <li>The subscription resumes automatically once payment succeeds.</li>
              </ul>
            </div>
          </Card>
        </section>
      </Container>
    </div>
  )
}

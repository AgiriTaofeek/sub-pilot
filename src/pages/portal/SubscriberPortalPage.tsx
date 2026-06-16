import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'

export function SubscriberPortalPage() {
  return (
    <div className="portalPage">
      <Container>
        <header className="portalHeader">
          <div>
            <div className="hostedMerchant">Northstar Foods</div>
            <h1>Subscription overview</h1>
            <p>Your billing state is clear, and the next action is close at hand.</p>
          </div>
          <Badge tone="info">Active</Badge>
        </header>

        <section className="portalGrid">
          <Card className="portalSummaryCard" padding="lg">
            <div className="portalSummaryTop">
              <div>
                <span className="metricLabel">Plan</span>
                <strong>Growth Monthly</strong>
              </div>
              <div>
                <span className="metricLabel">Amount</span>
                <strong>NGN 15,000</strong>
              </div>
              <div>
                <span className="metricLabel">Next billing</span>
                <strong>18 Jul 2026</strong>
              </div>
              <div>
                <span className="metricLabel">Payment method</span>
                <strong>Visa ending 4321</strong>
              </div>
            </div>

            <div className="hostedBenefits">
              <div className="hostedBenefit">
                <span className="authBenefitDot" aria-hidden="true" />
                <p>All billing changes are handled through secure Nomba checkout.</p>
              </div>
              <div className="hostedBenefit">
                <span className="authBenefitDot" aria-hidden="true" />
                <p>You can view invoices, update payment, or cancel the subscription.</p>
              </div>
            </div>

            <div className="ctaActions">
              <Button to="/portal/demo-token/invoices" size="lg">
                View invoices
              </Button>
              <Button to="/portal/demo-token/update-payment" variant="secondary" size="lg">
                Update payment method
              </Button>
              <Button to="/portal/demo-token/cancel" variant="ghost" size="lg">
                Cancel subscription
              </Button>
            </div>
          </Card>

          <div className="portalSide">
            <Card padding="lg">
              <CardHeader title="Recent invoices" subtitle="Most recent charges and outcomes" />
              <div className="miniList">
                <ul>
                  <li>#INV-1842 - Failed on 18 Jun 2026</li>
                  <li>#INV-1838 - Paid on 18 May 2026</li>
                  <li>#INV-1824 - Paid on 18 Apr 2026</li>
                </ul>
              </div>
            </Card>

            <Card padding="lg">
              <CardHeader title="Need help?" subtitle="Use the billing actions that match your situation." />
              <div className="miniList">
                <ul>
                  <li>If payment failed, update the payment method first.</li>
                  <li>If you want to stop billing, cancel the subscription here.</li>
                  <li>If you only need history, open invoices instead.</li>
                </ul>
              </div>
            </Card>
          </div>
        </section>
      </Container>
    </div>
  )
}

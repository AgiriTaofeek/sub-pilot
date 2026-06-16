import { useParams } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'

export function PlanDetailPage() {
  const { id } = useParams()
  const isNew = id === 'new'

  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Plan detail</Badge>
            <h1>{isNew ? 'Create new plan' : id ? `${id} plan` : 'Plan detail'}</h1>
            <p>
              Edit billing rules, proration, and hosted URL settings for this plan in one place.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/plans" size="lg">
              {isNew ? 'Create plan' : 'Save changes'}
            </Button>
            <Button to="/plans/northstar-foods/growth-monthly/success" variant="secondary" size="lg">
              Publish plan
            </Button>
            <Button to="/plans/northstar-foods/growth-monthly" variant="ghost" size="lg">
              Copy plan URL
            </Button>
          </div>
        </header>

        <section className="detailGrid">
          <div className="detailMain">
            <Card className="detailCard" padding="lg">
              <CardHeader title="Plan configuration" subtitle="Core billing rules and display data" />
              <div className="detailInfoGrid">
                <div>
                  <span className="metricLabel">Name</span>
                  <strong>{id ?? 'Growth Monthly'}</strong>
                </div>
                <div>
                  <span className="metricLabel">Amount</span>
                  <strong>NGN 15,000</strong>
                </div>
                <div>
                  <span className="metricLabel">Interval</span>
                  <strong>Monthly</strong>
                </div>
                <div>
                  <span className="metricLabel">Trial</span>
                  <strong>14 days</strong>
                </div>
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader
                title="Billing details"
                subtitle="Explain what amount changes affect"
              />
              <div className="miniList">
                <ul>
                  <li>Amount changes affect new subscriptions only.</li>
                  <li>Proration controls how upgrades and downgrades are handled.</li>
                  <li>The hosted subscription URL is generated from this plan.</li>
                </ul>
              </div>
            </Card>
          </div>

          <aside className="detailAside">
            <Card className="detailSideCard" padding="lg">
              <Badge tone="info">Hosted URL</Badge>
              <h3>Subscription link</h3>
              <p>Share this link to start checkout for the plan.</p>
              <div className="actionStack">
                <Button to="/plans/northstar-foods/growth-monthly" variant="secondary">
                  Open hosted page
                </Button>
                <Button to="/plans/northstar-foods/growth-monthly" variant="ghost">
                  Copy URL
                </Button>
              </div>
            </Card>
          </aside>
        </section>
      </div>
    </ConsoleLayout>
  )
}

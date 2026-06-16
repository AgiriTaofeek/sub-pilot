import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { activityItems, kpis, recoveryBars, recentEvents, revenueBars, riskRows } from '../../data/subpilot-content'

export function ConsoleOverviewPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Console overview</Badge>
            <h1>Billing health in one pass.</h1>
            <p>
              See recurring revenue, recoveries, and at-risk subscriptions without hunting through
              multiple screens.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/plans/new" size="lg">
              Create plan
            </Button>
            <Button to="/app/subscriptions" variant="secondary" size="lg">
              Review failed payments
            </Button>
          </div>
        </header>

        <section className="kpiGrid" aria-label="Overview metrics">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="kpiCard" padding="lg">
              <span className="metricLabel">{kpi.label}</span>
              <strong>{kpi.value}</strong>
              <div className="metricDelta">{kpi.delta}</div>
              <span className="metricMeta">{kpi.meta}</span>
            </Card>
          ))}
        </section>

        <section className="overviewGrid">
          <Card className="chartCard" padding="lg">
            <CardHeader
              title="Revenue trend"
              subtitle="Monthly recurring revenue over the last 12 weeks"
              rightSlot={<Badge tone="success">+12.4%</Badge>}
            />
            <div className="chartBars" aria-hidden="true">
              {revenueBars.map((height, index) => (
                <span
                  key={`revenue-${index}`}
                  className="chartBar"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="chartFoot">
              <span>Strongest week: 18 Jun 2026</span>
              <span>Muted churn, healthy expansion</span>
            </div>
          </Card>

          <Card className="chartCard" padding="lg">
            <CardHeader
              title="Recovery rate"
              subtitle="Retry and payment update recovery across the same window"
              rightSlot={<Badge tone="warning">12 retries</Badge>}
            />
            <div className="chartBars alt" aria-hidden="true">
              {recoveryBars.map((height, index) => (
                <span
                  key={`recovery-${index}`}
                  className="chartBar alt"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="chartFoot">
              <span>Recoveries improved after retry step 2</span>
              <span>Update-payment CTA is active</span>
            </div>
          </Card>
        </section>

        <section className="overviewBottomGrid">
          <Card className="riskCard" padding="lg">
            <CardHeader
              title="Subscriptions at risk"
              subtitle="Past due subscriptions needing review"
              rightSlot={<Badge tone="warning">6 at risk</Badge>}
            />
            <div className="riskTable">
              {riskRows.map((row) => (
                <div key={row.subscriber} className="riskRow">
                  <div>
                    <strong>{row.subscriber}</strong>
                    <span>{row.plan}</span>
                  </div>
                  <div>
                    <strong>{row.due}</strong>
                    <span>{row.reason}</span>
                  </div>
                  <Badge tone={row.tone}>{row.reason}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="activityCard" padding="lg">
            <CardHeader
              title="Recent activity"
              subtitle="Latest platform events and operator actions"
            />
            <div className="activityList">
              {activityItems.map((item) => (
                <div key={`${item.time}-${item.event}`} className="activityItem">
                  <span className="activityTime">{item.time}</span>
                  <div>
                    <Badge tone={item.tone}>{item.event}</Badge>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="miniList">
              <span>Most recent events</span>
              <ul>
                {recentEvents.map((event) => (
                  <li key={event}>{event}</li>
                ))}
              </ul>
            </div>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

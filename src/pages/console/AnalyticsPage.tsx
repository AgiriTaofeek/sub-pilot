import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { kpis, recoveryBars, revenueBars } from '../../data/subpilot-content'

export function AnalyticsPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Analytics</Badge>
            <h1>Understand recurring revenue health over time.</h1>
            <p>Combine revenue, recovery, and risk signals without leaving the console.</p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/overview" size="lg">
              Back to overview
            </Button>
            <Button to="/app/events" variant="secondary" size="lg">
              Review events
            </Button>
          </div>
        </header>

        <section className="kpiGrid" aria-label="Analytics metrics">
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
              subtitle="Moving monthly revenue over the last 12 weeks"
              rightSlot={<Badge tone="success">Healthy</Badge>}
            />
            <div className="chartBars" aria-hidden="true">
              {revenueBars.map((height, index) => (
                <span key={`analytics-revenue-${index}`} className="chartBar" style={{ height: `${height}%` }} />
              ))}
            </div>
          </Card>

          <Card className="chartCard" padding="lg">
            <CardHeader
              title="Recovery rate"
              subtitle="Retries and payment updates across the same window"
              rightSlot={<Badge tone="warning">Recovery active</Badge>}
            />
            <div className="chartBars alt" aria-hidden="true">
              {recoveryBars.map((height, index) => (
                <span
                  key={`analytics-recovery-${index}`}
                  className="chartBar alt"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </Card>
        </section>

        <Card className="tableCard" padding="lg">
          <CardHeader title="Key signals" subtitle="Where the business is strong and where it needs help." />
          <div className="miniList">
            <ul>
              <li>Revenue growth is steady and recoveries are improving after update-payment actions.</li>
              <li>Failed invoices are concentrated in a small set of subscriptions.</li>
              <li>Healthy webhook delivery means the event stream can be trusted operationally.</li>
            </ul>
          </div>
        </Card>
      </div>
    </ConsoleLayout>
  )
}

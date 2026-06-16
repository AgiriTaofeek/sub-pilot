import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { failedDeliveries, webhookEndpoints } from '../../data/subpilot-content'

export function WebhooksPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Webhooks</Badge>
            <h1>See endpoint health immediately.</h1>
            <p>
              Monitor delivery outcomes, retry pressure, and disabled endpoints before failures
              turn into missed billing events.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/webhooks/new" size="lg">
              Add endpoint
            </Button>
            <Button to="/docs" variant="secondary" size="lg">
              View docs
            </Button>
          </div>
        </header>

        <section className="kpiGrid webhookSummary" aria-label="Webhook health summary">
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Healthy endpoints</span>
            <strong>2</strong>
            <div className="metricDelta">1 disabled</div>
            <span className="metricMeta">Most deliveries succeed on first attempt</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Failed deliveries</span>
            <strong>7</strong>
            <div className="metricDelta">2 require attention</div>
            <span className="metricMeta">Retries are still active for all failing events</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Last successful delivery</span>
            <strong>09:05</strong>
            <div className="metricDelta">18 Jun 2026</div>
            <span className="metricMeta">`subscription.paid` confirmed on Northstar Foods</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Retry backlog</span>
            <strong>3</strong>
            <div className="metricDelta">Next retry in 10 minutes</div>
            <span className="metricMeta">Watch the Peak Health endpoint closely</span>
          </Card>
        </section>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="Endpoints"
            subtitle="URL, subscribed events, delivery health, and failure count"
            rightSlot={<Badge tone="info">Delivery health summary</Badge>}
          />

          <div className="dataTable webhookTable" role="table" aria-label="Webhook endpoints">
            <div className="dataTableHeader" role="row">
              <span role="columnheader">URL</span>
              <span role="columnheader">Events</span>
              <span role="columnheader">Status</span>
              <span role="columnheader">Last delivery</span>
              <span role="columnheader">Failures</span>
              <span role="columnheader">Actions</span>
            </div>
            {webhookEndpoints.map((endpoint) => (
              <div key={endpoint.url} className="dataTableRow webhookRow" role="row">
                <div role="cell">
                  <strong>{endpoint.url}</strong>
                  <span>Subscribed webhook endpoint</span>
                </div>
                <div role="cell">{endpoint.events}</div>
                <div role="cell">
                  <Badge tone={endpoint.tone}>{endpoint.status}</Badge>
                </div>
                <div role="cell">{endpoint.lastDelivery}</div>
                <div role="cell">{endpoint.failures}</div>
                <div role="cell">
                  <div className="rowActions">
                    <Button to="/app/webhooks/peak-health" variant="ghost" size="sm">
                      Retry failed delivery
                    </Button>
                    <Button to="/app/webhooks/peak-health" variant="ghost" size="sm">
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <section className="overviewBottomGrid">
          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Recent failed deliveries"
              subtitle="Each failure should show a next action and retry posture."
            />
            <div className="riskTable">
              {failedDeliveries.map((delivery) => (
                <div key={delivery.delivery} className="riskRow webhookFailureRow">
                  <div>
                    <strong>{delivery.delivery}</strong>
                    <span>{delivery.endpoint}</span>
                  </div>
                  <div>
                    <strong>{delivery.status}</strong>
                    <span>{delivery.retry}</span>
                  </div>
                  <Badge tone={delivery.tone}>{delivery.status}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Webhook guidance"
              subtitle="The product should make delivery behavior predictable."
            />
            <div className="miniList">
              <ul>
                <li>Show the endpoint URL prominently so operators can confirm where events go.</li>
                <li>Make retry pressure visible before the failures become silent gaps.</li>
                <li>Keep disabled endpoints visually muted, but still easy to find.</li>
              </ul>
            </div>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

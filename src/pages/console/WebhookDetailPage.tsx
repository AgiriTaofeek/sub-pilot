import { useParams } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'

export function WebhookDetailPage() {
  const { id } = useParams()
  const isNew = id === 'new'
  const webhookName = isNew ? 'Create webhook endpoint' : id ?? 'Webhook endpoint'

  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Webhook detail</Badge>
            <h1>{webhookName}</h1>
            <p>
              Configure delivery rules, subscribed events, and retry expectations for this
              endpoint.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/webhooks" size="lg">
              {isNew ? 'Create endpoint' : 'Save changes'}
            </Button>
            <Button to="/app/events" variant="secondary" size="lg">
              View events
            </Button>
            <Button to="/app/webhooks" variant="ghost" size="lg">
              Back to list
            </Button>
          </div>
        </header>

        <section className="detailGrid">
          <div className="detailMain">
            <Card className="detailCard" padding="lg">
              <CardHeader
                title="Endpoint configuration"
                subtitle="URL, signing, and delivery rules"
              />
              <div className="detailInfoGrid">
                <div>
                  <span className="metricLabel">URL</span>
                  <strong>
                    {isNew
                      ? 'https://api.example.com/webhooks/subpilot'
                      : 'https://api.peakhealth.com/webhooks/subpilot'}
                  </strong>
                </div>
                <div>
                  <span className="metricLabel">Events</span>
                  <strong>subscription.paid, subscription.failed, invoice.created</strong>
                </div>
                <div>
                  <span className="metricLabel">Signing secret</span>
                  <strong>Configured</strong>
                </div>
                <div>
                  <span className="metricLabel">Retries</span>
                  <strong>3 attempts over 24 hours</strong>
                </div>
              </div>
            </Card>

            <Card className="detailCard" padding="lg">
              <CardHeader
                title="Delivery guidance"
                subtitle="Keep the next action obvious when a delivery fails"
              />
              <div className="miniList">
                <ul>
                  <li>Delivery retries should stay visible while failures are still recoverable.</li>
                  <li>Endpoint health should be easy to compare across the webhook list.</li>
                  <li>Event logs give operators a quick way to inspect the payload that arrived.</li>
                </ul>
              </div>
            </Card>
          </div>

          <aside className="detailAside">
            <Card className="detailSideCard" padding="lg">
              <Badge tone="warning">Health check</Badge>
              <h3>{isNew ? 'New endpoints start disabled.' : 'Peak Health is retrying failed deliveries.'}</h3>
              <p>
                {isNew
                  ? 'Once the endpoint is created, you can begin subscribing events and sending test deliveries.'
                  : 'A failed delivery can be retried from this screen or the webhook list.'}
              </p>
            </Card>
          </aside>
        </section>
      </div>
    </ConsoleLayout>
  )
}

import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { lifecycleEvents, stateMachineTransitions, webhookDeliveryRows } from '../../data/subpilot-content'

export function EventsPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Events</Badge>
            <h1>Watch the subscription engine move.</h1>
            <p>
              Follow the full lifecycle from checkout to failed renewal, dunning, self-cure, and
              confirmed webhook delivery.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/webhooks" size="lg">
              Review webhooks
            </Button>
            <Button to="/app/analytics" variant="secondary" size="lg">
              Open analytics
            </Button>
          </div>
        </header>

        <Card className="eventStreamCard" padding="lg">
          <CardHeader
            title="Demo lifecycle stream"
            subtitle="The PRD centrepiece: state machine, dunning, and webhook delivery in one path."
            rightSlot={<Badge tone="success">Live demo ready</Badge>}
          />
          <div className="lifecycleRail" aria-label="Subscription lifecycle stream">
            {lifecycleEvents.map((event, index) => {
              const toneClass = `tone${event.tone.charAt(0).toUpperCase()}${event.tone.slice(1)}`
              return (
                <div key={event.code} className={`lifecycleEvent ${toneClass}`}>
                  <div className="lifecycleIndex">
                    <span>{index + 1}</span>
                  </div>
                  <div>
                    <div className="timelineListMeta">
                      <span>{event.time}</span>
                      <Badge tone={event.tone}>{event.label}</Badge>
                    </div>
                    <strong>{event.code}</strong>
                    <p>{event.detail}</p>
                    <span className="metricMeta">{event.meta}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="State machine reference"
            subtitle="All 6 states. Every valid transition."
            rightSlot={<Badge tone="muted">Read-only reference</Badge>}
          />
          <div className="dataTable" role="table" aria-label="Subscription state transitions">
            <div className="dataTableHeader" role="row">
              <span role="columnheader">State</span>
              <span role="columnheader">Valid next states</span>
              <span role="columnheader">Guard condition</span>
            </div>
            {stateMachineTransitions.map((row) => (
              <div key={row.state} className={`dataTableRow ${row.terminal ? 'smRowTerminal' : ''}`} role="row">
                <div role="cell">
                  <code className="smStateLabel">{row.state}</code>
                  {row.terminal && <Badge tone="muted">terminal</Badge>}
                </div>
                <div role="cell">
                  {row.nextStates.length > 0
                    ? row.nextStates.map((s) => (
                        <code key={s} className="smStateLabel smStateNext">{s}</code>
                      ))
                    : <span className="metricMeta">—</span>
                  }
                </div>
                <div role="cell">
                  <span className="metricMeta">{row.guard}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <section className="overviewBottomGrid">
          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Webhook delivery log"
              subtitle="Signed downstream delivery with retries and attempt counts."
            />
            <div className="deliveryList">
              {webhookDeliveryRows.map((delivery) => (
                <div key={`${delivery.event}-${delivery.signature}`} className="deliveryRow">
                  <div>
                    <strong>{delivery.event}</strong>
                    <span>{delivery.endpoint}</span>
                  </div>
                  <div>
                    <strong>{delivery.attempt}</strong>
                    <span>{delivery.signature}</span>
                  </div>
                  <Badge tone={delivery.tone}>{delivery.status}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader title="Proof points" subtitle="What judges should see in this flow." />
            <div className="proofList">
              <div>
                <strong>State machine</strong>
                <span>Active to past_due to active through guarded transitions.</span>
              </div>
              <div>
                <strong>Dunning</strong>
                <span>Retry campaign starts automatically and resolves through the portal.</span>
              </div>
              <div>
                <strong>Infrastructure</strong>
                <span>Idempotency key, signed webhook, tenant scope, and delivery attempt shown.</span>
              </div>
            </div>
            <div className="actionStack proofActions">
              <Button to="/app/subscriptions/peak-health" variant="secondary">
                Open subscription proof
              </Button>
              <Button to="/app/settings/dunning" variant="ghost">
                Inspect dunning
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

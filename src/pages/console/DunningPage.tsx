import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { dunningSteps } from '../../data/subpilot-content'

export function DunningPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Dunning</Badge>
            <h1>Recover failed renewals without manual chasing.</h1>
            <p>
              Show the retry campaign, subscriber self-cure path, and final account action that
              run after a failed Nomba charge.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/overview" size="lg">
              Back to overview
            </Button>
            <Button to="/portal/demo-token/update-payment" variant="secondary" size="lg">
              Test recovery flow
            </Button>
          </div>
        </header>

        <section className="kpiGrid" aria-label="Dunning performance">
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Recovery rate</span>
            <strong>38%</strong>
            <div className="metricDelta">Target: 30%</div>
            <span className="metricMeta">Recovered through retry and self-cure links</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Active campaigns</span>
            <strong>12</strong>
            <div className="metricDelta">3 enter step 2 today</div>
            <span className="metricMeta">All campaigns scoped by merchant tenant</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Revenue at risk</span>
            <strong>NGN 168k</strong>
            <div className="metricDelta">-11% this week</div>
            <span className="metricMeta">Failed invoices currently in recovery</span>
          </Card>
          <Card className="kpiCard" padding="lg">
            <span className="metricLabel">Next retry</span>
            <strong>14:30</strong>
            <div className="metricDelta">18 Jun 2026</div>
            <span className="metricMeta">Queued with idempotency key cycle_2026_06</span>
          </Card>
        </section>

        <Card className="dunningCampaignCard" padding="lg">
          <CardHeader
            title="Campaign timeline"
            subtitle="Configurable per merchant, with subscriber self-cure before cancellation."
            rightSlot={<Badge tone="warning">Peak Health active</Badge>}
          />
          <div className="campaignTimeline">
            {dunningSteps.map((step) => (
              <div key={step.dayOffset} className="campaignStep">
                <div className="campaignStepMarker" aria-hidden="true" />
                <div>
                  <div className="timelineListMeta">
                    <span>Day {step.dayOffset}</span>
                    <Badge tone={step.tone}>{step.label}</Badge>
                  </div>
                  <strong>{step.label}</strong>
                  <p>{step.detail}</p>
                  <div className="inlineList">
                    <span>{step.action}</span>
                    {step.template && <span>{step.template}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <section className="overviewBottomGrid">
          <Card className="tableCard" padding="lg">
            <CardHeader title="Subscriber self-cure" subtitle="The recovery path shown to the customer." />
            <div className="proofList">
              <div>
                <strong>Payment update link generated</strong>
                <span>Portal token routes the subscriber to secure Nomba checkout.</span>
              </div>
              <div>
                <strong>Card token replaced</strong>
                <span>SubPilot stores the token reference and never exposes card details.</span>
              </div>
              <div>
                <strong>State returns to active</strong>
                <span>Dunning resolves and downstream systems receive the signed webhook.</span>
              </div>
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Campaign configuration"
              subtitle="Configurable per merchant. These are the defaults."
            />
            <div className="detailInfoGrid">
              <div>
                <span className="metricLabel">grace_period_days</span>
                <strong>21</strong>
                <span className="metricMeta">Days subscription stays past_due before cancellation</span>
              </div>
              <div>
                <span className="metricLabel">max_attempts</span>
                <strong>5</strong>
                <span className="metricMeta">Maximum charge retries across all steps</span>
              </div>
              <div>
                <span className="metricLabel">step_intervals_days</span>
                <strong>[0, 3, 7, 14, 21]</strong>
                <span className="metricMeta">Day offset for each retry attempt</span>
              </div>
              <div>
                <span className="metricLabel">channel</span>
                <strong>email</strong>
                <span className="metricMeta">SMS available per step</span>
              </div>
              <div>
                <span className="metricLabel">email_template_id</span>
                <strong>dunning_default_v1</strong>
                <span className="metricMeta">Overridable per step</span>
              </div>
              <div>
                <span className="metricLabel">cancel_after_exhaustion</span>
                <strong>true</strong>
                <span className="metricMeta">Subscription moves to cancelled on day 21</span>
              </div>
              <div>
                <span className="metricLabel">self_cure_portal</span>
                <strong>enabled</strong>
                <span className="metricMeta">Portal token valid 72h per email</span>
              </div>
            </div>
            <p className="docsCaption">
              Override per step via <code>POST /v1/merchants/:id/dunning/steps/:step</code>
            </p>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

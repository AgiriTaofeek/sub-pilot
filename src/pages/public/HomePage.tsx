import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'
import { EventStreamTerminal } from '../../components/ui/EventStreamTerminal'
import { DunningTimeline } from '../../components/ui/DunningTimeline'
import { proofPoints, surfaces, useCases } from '../../data/subpilot-content'

export function HomePage() {
  return (
    <>
      <section className="heroSection" id="product">
        <Container>
          <div className="heroGrid">
            <div className="heroCopy">
              <div className="eyebrowRow">
                <Badge tone="info">Subscription infrastructure</Badge>
                <span className="eyebrowNote">Nomba rails, subscription brain</span>
              </div>
              <h1>Recurring billing, flown like mission control.</h1>
              <p className="lead">
                SubPilot turns Nomba checkout, tokenised cards, charge attempts, retries, refunds,
                and webhooks into one observable subscription control plane.
              </p>

              <div className="heroActions">
                <Button to="/signup" size="lg">
                  Get started
                </Button>
                <Button to="/docs" variant="secondary" size="lg">
                  Read docs
                </Button>
              </div>

              <div className="proofBar" aria-label="Platform proof points">
                {proofPoints.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
            </div>

            <div className="heroVisual" aria-label="Subscription lifecycle preview">
              <div className="visualGlow" />
              <div className="railMap" aria-hidden="true">
                <span className="railNode railNodeCheckout">checkout</span>
                <span className="railNode railNodeToken">token</span>
                <span className="railNode railNodeCharge">charge</span>
                <span className="railNode railNodeWebhook">webhook</span>
                <span className="railLine railLineA" />
                <span className="railLine railLineB" />
                <span className="railLine railLineC" />
              </div>
              <EventStreamTerminal />
              <div className="heroDispatch">
                <span>merchant_id: northstar_foods</span>
                <strong>past_due -&gt; self_cure -&gt; active</strong>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="trustStripSection">
        <Container>
          <div className="trustStrip">
            <span>Built on Nomba</span>
            <span>Tokenized cards</span>
            <span>Webhook delivery</span>
            <span>Recovery flows</span>
          </div>
        </Container>
      </section>

      <section className="contentSection" id="how-it-works">
        <Container>
          <div className="sectionHeader">
            <div>
              <Badge tone="muted">Dunning engine</Badge>
              <h2>From first failure to recovery.</h2>
            </div>
            <p>
              A configurable per-merchant retry campaign runs automatically. Subscribers can
              self-cure through the portal at any step.
            </p>
          </div>
          <DunningTimeline />
        </Container>
      </section>

      <section className="contentSection" id="features">
        <Container>
          <div className="sectionHeader">
            <div>
              <Badge tone="muted">Feature architecture</Badge>
              <h2>One product, five surfaces.</h2>
            </div>
            <p>
              Each surface feels related, but the console stays denser and the subscriber surfaces
              stay calmer.
            </p>
          </div>

          <div className="surfaceGrid">
            {surfaces.map((surface) => (
              <Card key={surface.title} className="surfaceCard" padding="lg">
                <h3>{surface.title}</h3>
                <p>{surface.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="infraSection" id="infrastructure">
        <Container>
          <div className="infraLayout">
            <div className="infraStatement">
              <p className="infraEyebrow">The engine</p>
              <h2 className="infraHeadline">
                Six states.<br />
                Fourteen transitions.<br />
                Zero payment-link wrappers.
              </h2>
            </div>
            <ul className="infraProofList" aria-label="Infrastructure guarantees">
              <li className="infraProofItem">
                <span className="infraProofKey">Idempotency</span>
                <p className="infraProofBody">
                  Each charge carries a unique key derived from subscription ID and billing cycle.
                  Retries never double-charge.
                </p>
              </li>
              <li className="infraProofItem">
                <span className="infraProofKey">Distributed lock</span>
                <p className="infraProofBody">
                  Redis SETNX prevents concurrent billing jobs from running for the same
                  subscription simultaneously.
                </p>
              </li>
              <li className="infraProofItem">
                <span className="infraProofKey">Signed webhooks</span>
                <p className="infraProofBody">
                  HMAC-SHA256 on every outbound event. Downstream systems verify each delivery
                  before processing.
                </p>
              </li>
              <li className="infraProofItem">
                <span className="infraProofKey">Tenant isolation</span>
                <p className="infraProofBody">
                  <code>merchant_id</code> on every row. No cross-tenant leakage through the
                  API.{' '}
                  <span className="infraNomba">Powered by Nomba Charge + Transfers API.</span>
                </p>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="contentSection splitSection" id="developers">
        <Container>
          <div className="splitLayout">
            <Card className="codeCard" padding="lg">
              <CardHeader
                title="Developer section"
                subtitle="Fast enough to skim, specific enough to implement."
                rightSlot={<Badge tone="info">Quickstart</Badge>}
              />
              <pre aria-label="Sample API request">
                <code>{`POST /v1/plans
{
  "name": "Pro plan",
  "interval": "monthly",
  "amount": 15000,
  "currency": "NGN"
}`}</code>
              </pre>
            </Card>

            <Card className="trustCard" padding="lg">
              <Badge tone="warning">Security and trust</Badge>
              <h3>Clear payment handoff, not hidden complexity.</h3>
              <p>
                Nomba owns the rails. SubPilot owns the operational story around plans,
                subscriptions, webhooks, and recovery.
              </p>
              <ul className="trustList">
                <li>Visible status for every subscription state</li>
                <li>Plain language for failures and retries</li>
                <li>Hosted pages that feel safe before they feel branded</li>
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      <section className="contentSection" id="use-cases">
        <Container>
          <div className="sectionHeader">
            <div>
              <Badge tone="muted">Use cases</Badge>
              <h2>Built for teams shipping recurring billing with confidence.</h2>
            </div>
          </div>

          <div className="useCaseGrid">
            {useCases.map((item) => (
              <Card key={item} className="useCaseCard" padding="md">
                <span className="useCaseDot" aria-hidden="true" />
                <p>{item}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="ctaSection" id="pricing">
        <Container>
          <Card className="ctaCard" padding="lg">
            <div>
              <Badge tone="success">Ready to launch</Badge>
              <h2>Start with the homepage, then move into docs and console flows.</h2>
              <p>
                This first screen establishes the product story. The next passes can deepen the
                docs landing page, console overview, and hosted billing surfaces.
              </p>
            </div>
            <div className="ctaActions">
              <Button to="/signup" size="lg">
                Create account
              </Button>
              <Button to="/docs" variant="ghost" size="lg">
                Talk to us
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </>
  )
}

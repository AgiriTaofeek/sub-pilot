import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'
import {
  apiEndpointCards,
  docsTopics,
  integrationSnippets,
  quickstartCards,
} from '../../data/subpilot-content'

export function DocsPage() {
  return (
    <div className="docsPage">
      <section className="docsHero">
        <Container>
          <div className="docsHeroInner">
            <div>
              <Badge tone="info">Developer docs</Badge>
              <h1>Build on recurring billing infrastructure.</h1>
              <p>
                Create plans, run subscriptions, receive signed lifecycle events, and keep retries
                idempotent without calling low-level payment primitives directly.
              </p>
            </div>
            <div className="docsSearchCard">
              <label className="docsSearchLabel" htmlFor="docs-search">
                Search docs
              </label>
              <div className="docsSearch">
                <input
                  id="docs-search"
                  type="search"
                  placeholder="Search quickstart, webhooks, auth"
                />
                <Button type="button" size="sm">
                  Search
                </Button>
              </div>
              <div className="docsHeaderLinks" aria-label="Docs sections">
                <a href="#quickstart">Quickstart</a>
                <a href="#api">API</a>
                <a href="#webhooks">Webhooks</a>
                <a href="#idempotency">Idempotency</a>
                <a href="#hosted-flows">Hosted flows</a>
                <a href="#auth">Auth</a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="docsQuickstart" id="quickstart">
        <Container>
          <div className="sectionHeader docsSectionHeader">
            <div>
              <Badge tone="muted">Quickstart</Badge>
              <h2>The fastest path to a working integration.</h2>
            </div>
            <p>Use this sequence to get from account setup to webhook handling quickly.</p>
          </div>

          <div className="quickstartGrid">
            {quickstartCards.map((card) => (
              <Card key={card.title} className="quickstartCard" padding="lg">
                <Badge tone="neutral">{card.title}</Badge>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <Button to="/signup" variant="secondary" size="sm">
                  {card.action}
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="docsWorkspace">
        <Container>
          <div className="docsColumns">
            <aside className="docsRail">
              <Card padding="md">
                <CardHeader title="Docs navigation" subtitle="Follow the happy path first." />
                <nav className="docsNav" aria-label="Docs navigation">
                  {docsTopics.map((topic) => (
                    <a
                      key={topic.title}
                      href={`#${topic.title.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                    >
                      <span>{topic.title}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  ))}
                </nav>
              </Card>
            </aside>

            <div className="docsMain">
              <Card className="docsCodeCard" padding="lg">
                <CardHeader
                  title={integrationSnippets[0].title}
                  subtitle="The API surface starts with idempotent operations."
                  rightSlot={<Badge tone="success">Recommended</Badge>}
                />
                <pre>
                  <code>{integrationSnippets[0].code}</code>
                </pre>
                <p className="docsCaption">
                  This request creates a plan once, even if your backend retries the call.
                </p>
              </Card>

              <div className="docsStack">
                <Card className="docsSectionCard" id="api" padding="lg">
                  <Badge tone="muted">API reference</Badge>
                  <h3>Core endpoints</h3>
                  <div className="endpointGrid">
                    {apiEndpointCards.map((endpoint) => (
                      <div key={endpoint.path} className="endpointCard">
                        <div>
                          <Badge tone={endpoint.tone}>{endpoint.method}</Badge>
                          <code>{endpoint.path}</code>
                        </div>
                        <strong>{endpoint.title}</strong>
                        <p>{endpoint.detail}</p>
                        {endpoint.requestBody && (
                          <details className="endpointPayload">
                            <summary className="endpointPayloadLabel">Request body</summary>
                            <pre className="payloadBlock"><code>{endpoint.requestBody}</code></pre>
                          </details>
                        )}
                        <details className="endpointPayload">
                          <summary className="endpointPayloadLabel">Response</summary>
                          <pre className="payloadBlock"><code>{endpoint.responseBody}</code></pre>
                        </details>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="docsSectionCard" id="webhooks" padding="lg">
                  <Badge tone="warning">Webhooks</Badge>
                  <h3>Signed lifecycle event</h3>
                  <pre className="payloadBlock">
                    <code>{`{
  "type": "dunning.resolved",
  "subscription_id": "sub_123",
  "merchant_id": "mrc_northstar",
  "amount": 15000,
  "currency": "NGN",
  "previous_state": "past_due",
  "current_state": "active"
}`}</code>
                  </pre>
                  <p className="docsCaption">
                    Webhook payloads are signed and retried so downstream systems can trust the
                    subscription lifecycle.
                  </p>
                </Card>

                <Card className="docsSectionCard" id="idempotency" padding="lg">
                  <Badge tone="success">Idempotency</Badge>
                  <h3>Verify webhook signatures before changing state</h3>
                  <pre className="payloadBlock">
                    <code>{integrationSnippets[1].code}</code>
                  </pre>
                  <div className="authNote">
                    <strong>Operational promise</strong>
                    <span>
                      Duplicate API retries should never duplicate plans, invoices, charge attempts,
                      or downstream lifecycle actions.
                    </span>
                  </div>
                </Card>

                <Card className="docsSectionCard" id="hosted-flows" padding="lg">
                  <Badge tone="info">Hosted flows</Badge>
                  <h3>Subscriber-facing billing pages</h3>
                  <p>
                    Hosted plan pages should show the amount, interval, and trust cues before the
                    handoff into Nomba checkout.
                  </p>
                  <div className="inlineList">
                    <span>Plan summary</span>
                    <span>Trust strip</span>
                    <span>Checkout handoff</span>
                    <span>Success state</span>
                  </div>
                </Card>

                <Card className="docsSectionCard" id="auth" padding="lg">
                  <Badge tone="success">Auth</Badge>
                  <h3>Keep keys on the backend</h3>
                  <p>
                    Generate API keys from the console and use them only from trusted server-side
                    code.
                  </p>
                  <div className="authNote">
                    <strong>Recommended next step</strong>
                    <span>Create an API key, then verify your first plan creation request.</span>
                  </div>
                </Card>
              </div>
            </div>

            <aside className="docsRail">
              <Card padding="md">
                <CardHeader
                  title="On this page"
                  subtitle="Jump to the main integration milestones."
                />
                <div className="docsToc">
                  <a href="#quickstart">Quickstart</a>
                  <a href="#api">API reference</a>
                  <a href="#webhooks">Webhook payload</a>
                  <a href="#idempotency">Idempotency</a>
                  <a href="#hosted-flows">Hosted flows</a>
                  <a href="#auth">Auth</a>
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  )
}

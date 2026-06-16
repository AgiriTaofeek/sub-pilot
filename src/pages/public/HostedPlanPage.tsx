import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { checkoutHandoffSteps, hostedPlanFaq } from '../../data/subpilot-content'

export function HostedPlanPage() {
  return (
    <div className="hostedPage">
      <div className="hostedSplit">
        {/* Dark left panel — plan identity + process */}
        <section className="hostedDarkPanel">
          <div className="hostedDarkInner">
            <span className="hostedDarkMerchant">Northstar Foods</span>
            <h1 className="hostedDarkPlanName">Growth Monthly</h1>

            <div className="hostedBigPrice">
              NGN 15,000<span>/mo</span>
            </div>
            <p className="hostedTrialNote">14-day free trial · then monthly</p>

            <hr className="hostedDarkDivider" />

            <div className="hostedDarkSteps" aria-label="Checkout process">
              {checkoutHandoffSteps.map((step, index) => (
                <div key={step.title} className="hostedDarkStep">
                  <span className="hostedDarkStepNum" aria-hidden="true">{index + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="hostedNombaSignal">
              <span className="hostedNombaDot" aria-hidden="true" />
              Powered by Nomba
            </div>
          </div>
        </section>

        {/* Light right panel — form + info */}
        <div className="hostedLightPanel">
          <div className="hostedLightInner">
            <div className="hostedEngineStrip">
              <Badge tone="info">SubPilot subscription intent</Badge>
              <Badge tone="warning">Nomba checkout handoff</Badge>
              <Badge tone="success">Tokenized recurring billing</Badge>
            </div>

            <form className="hostedForm" onSubmit={(e) => e.preventDefault()}>
              <label>
                <span>Full name</span>
                <input type="text" placeholder="Emeka Obi" autoComplete="name" />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" placeholder="emeka@company.com" autoComplete="email" />
              </label>
              <label>
                <span>Phone number</span>
                <input type="tel" placeholder="+234 801 234 5678" autoComplete="tel" />
              </label>
            </form>

            <div className="hostedActions">
              <Button to="/plans/northstar-foods/growth-monthly/success" size="lg">
                Subscribe and pay
              </Button>
              <span>
                You'll be redirected to Nomba Checkout to complete payment. By subscribing you agree
                to recurring billing on this plan.
              </span>
            </div>

            <Card padding="md">
              <h3>What happens next</h3>
              <p>
                After payment, the subscription summary and next billing date will be confirmed on the
                success screen. Renewal reminders are sent automatically.
              </p>
            </Card>

            <Card padding="md">
              <div className="faqList">
                {hostedPlanFaq.map((faq) => (
                  <details key={faq.q}>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

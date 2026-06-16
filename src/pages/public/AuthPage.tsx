import { useSearchParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Container } from '../../components/layout/Container'
import { setAuthenticated } from '../../utils/auth'

export function AuthPage({ mode }: { mode: 'signup' | 'login' }) {
  const isSignup = mode === 'signup'
  const [searchParams] = useSearchParams()
  const nextPath = searchParams.get('next') ?? '/app/overview'

  return (
    <div className="authShell">
      <div className="authTopBar">
        <Container>
          <header className="authBrand">
            <div className="authMark">
              <span className="authDot" aria-hidden="true" />
              <span>SubPilot</span>
            </div>
            <div className="authBrandActions">
              <Button to="/docs" variant="ghost" size="sm">
                Docs
              </Button>
              <Button to="/docs" variant="secondary" size="sm">
                Support
              </Button>
            </div>
          </header>
        </Container>
      </div>

      <div className="authSplit">
        <section className="authDarkPanel" aria-hidden="true">
          <div className="authDarkContent">
            <span className="authOverline">Subscription infrastructure</span>
            <h1>Recurring billing, engineered for Nomba.</h1>
            <div className="authMiniTerminal" role="presentation">
              <div className="authTermLine success">✓ SUBSCRIPTION_CREATED · sub_7f3k · trialing</div>
              <div className="authTermLine info">→ PAYMENT_SUCCEEDED · invoice_9d2m · NGN 15,000</div>
              <div className="authTermLine warning">⚠ PAYMENT_FAILED · retry in 3d · dunning_started</div>
              <div className="authTermLine success">✓ DUNNING_RESOLVED · self_cure · active</div>
            </div>
          </div>
        </section>

        <div className="authFormPanel">
          <Card className="authCard" padding="lg">
            <div className="authCardHeader">
              <h2>{isSignup ? 'Create your workspace' : 'Welcome back'}</h2>
              <p>
                {isSignup
                  ? 'Set up your business workspace, then move straight into plans and billing setup.'
                  : 'Pick up where you left off and continue managing your billing system.'}
              </p>
            </div>

            <form className="authForm">
              {isSignup ? (
                <label>
                  <span>Business name</span>
                  <input type="text" placeholder="Northstar Foods" />
                </label>
              ) : null}

              <label>
                <span>Email</span>
                <input type="email" placeholder="you@company.com" />
              </label>

              <label>
                <span>Password</span>
                <input type="password" placeholder="Enter your password" />
              </label>

              {isSignup ? (
                <label>
                  <span>Role</span>
                  <select defaultValue="operator">
                    <option value="operator">Business operator</option>
                    <option value="developer">Developer</option>
                    <option value="founder">Founder</option>
                  </select>
                </label>
              ) : null}

              <Button
                to={nextPath}
                onClick={() => setAuthenticated(true)}
                size="lg"
              >
                {isSignup ? 'Create account' : 'Sign in'}
              </Button>

              <div className="authSecondary">
                <span>{isSignup ? 'Already have an account?' : 'Need an account?'}</span>
                <Button to={isSignup ? '/login' : '/signup'} variant="ghost" size="sm">
                  {isSignup ? 'Sign in instead' : 'Create account'}
                </Button>
              </div>
            </form>

            <div className="authFooter">
              <span>Terms</span>
              <span>Privacy</span>
              <span>Support</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

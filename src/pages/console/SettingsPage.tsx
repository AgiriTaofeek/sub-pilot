import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'

export function SettingsPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Settings</Badge>
            <h1>Manage workspace configuration.</h1>
            <p>Keep keys, retry posture, and account controls together in one predictable place.</p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/settings/api-keys" size="lg">
              API keys
            </Button>
            <Button to="/app/settings/dunning" variant="secondary" size="lg">
              Dunning
            </Button>
          </div>
        </header>

        <section className="overviewBottomGrid">
          <Card className="tableCard" padding="lg">
            <CardHeader title="Workspace" subtitle="Identity and support defaults." />
            <div className="miniList">
              <ul>
                <li>Workspace: Northstar Foods</li>
                <li>Primary contact: finance@northstarfoods.io</li>
                <li>Support channel: docs and operator console</li>
              </ul>
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader title="Navigation" subtitle="Jump to the sub-settings people usually need first." />
            <div className="actionStack">
              <Button to="/app/settings/api-keys" variant="secondary">
                API keys
              </Button>
              <Button to="/app/settings/dunning" variant="ghost">
                Dunning settings
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

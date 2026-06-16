import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { apiKeyRows } from '../../data/subpilot-content'

export function ApiKeysPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">API keys</Badge>
            <h1>Create and rotate credentials safely.</h1>
            <p>Keep keys visible to operators, but still clearly separated by environment.</p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/settings" size="lg">
              Back to settings
            </Button>
            <Button to="/docs" variant="secondary" size="lg">
              Read auth docs
            </Button>
          </div>
        </header>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="Keys"
            subtitle="Environment, prefix, and latest usage."
            rightSlot={<Badge tone="success">2 active keys</Badge>}
          />
          <div className="dataTable" role="table" aria-label="API keys table">
            <div className="dataTableHeader" role="row">
              <span role="columnheader">Key</span>
              <span role="columnheader">Prefix</span>
              <span role="columnheader">Scope</span>
              <span role="columnheader">Last used</span>
              <span role="columnheader">Actions</span>
            </div>
            {apiKeyRows.map((key) => (
              <div key={key.label} className="dataTableRow" role="row">
                <div role="cell">
                  <strong>{key.label}</strong>
                  <span>Workspace credential</span>
                </div>
                <div role="cell">{key.prefix}</div>
                <div role="cell">
                  <Badge tone={key.tone}>{key.scope}</Badge>
                </div>
                <div role="cell">{key.lastUsed}</div>
                <div role="cell">
                  <div className="rowActions">
                    <Button variant="ghost" size="sm">
                      Rotate
                    </Button>
                    <Button to="/app/settings/dunning" variant="ghost" size="sm">
                      View policy
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ConsoleLayout>
  )
}

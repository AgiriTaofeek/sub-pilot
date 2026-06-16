import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { ConsoleLayout } from '../../components/layout/ConsoleLayout'
import { planRows } from '../../data/subpilot-content'

export function PlansListPage() {
  return (
    <ConsoleLayout>
      <div className="consolePage">
        <header className="pageHero">
          <div>
            <Badge tone="muted">Plans</Badge>
            <h1>Manage pricing objects quickly.</h1>
            <p>
              Scan plan status, billing cadence, and subscriber count from one table before you
              publish or archive anything.
            </p>
          </div>
          <div className="pageHeroActions">
            <Button to="/app/plans/new" size="lg">
              Create plan
            </Button>
            <Button to="/app/overview" variant="secondary" size="lg">
              Export
            </Button>
          </div>
        </header>

        <Card className="filterBar" padding="md">
          <div className="filterSearch">
            <input type="search" placeholder="Search plans by name or amount" />
          </div>
          <div className="filterChips">
            <Button to="/app/plans/new" variant="secondary" size="sm">
              All
            </Button>
            <Button variant="ghost" size="sm">
              Active
            </Button>
            <Button variant="ghost" size="sm">
              Draft
            </Button>
            <Button variant="ghost" size="sm">
              Archived
            </Button>
            <Button variant="ghost" size="sm">
              Monthly
            </Button>
            <Button variant="ghost" size="sm">
              Annual
            </Button>
          </div>
        </Card>

        <Card className="tableCard" padding="lg">
          <CardHeader
            title="Plans"
            subtitle="4 plans visible. 3 active, 1 draft, 1 archived."
            rightSlot={<Badge tone="info">Last updated 08:52</Badge>}
          />

          <div className="dataTable" role="table" aria-label="Plans table">
            <div className="dataTableHeader" role="row">
              <span role="columnheader">Name</span>
              <span role="columnheader">Price</span>
              <span role="columnheader">Interval</span>
              <span role="columnheader">Trial</span>
              <span role="columnheader">Active subscribers</span>
              <span role="columnheader">Status</span>
              <span role="columnheader">Created</span>
              <span role="columnheader">Actions</span>
            </div>
            {planRows.map((plan) => (
              <div key={plan.name} className="dataTableRow" role="row">
                <div role="cell">
                  <strong>{plan.name}</strong>
                  <span>Subscription plan</span>
                </div>
                <div role="cell">{plan.price}</div>
                <div role="cell">{plan.interval}</div>
                <div role="cell">{plan.trial}</div>
                <div role="cell">{plan.active}</div>
                <div role="cell">
                  <Badge tone={plan.tone}>{plan.status}</Badge>
                </div>
                <div role="cell">{plan.created}</div>
                <div role="cell">
                  <div className="rowActions">
                    <Button
                      to={`/app/plans/${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
                      variant="ghost"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button to="/plans/northstar-foods/growth-monthly" variant="ghost" size="sm">
                      Publish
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
              title="Plan lifecycle guidance"
              subtitle="Drafts, actives, and archived plans need different next actions."
            />
            <div className="miniList">
              <ul>
                <li>Draft plans are visible internally but hidden from subscribers.</li>
                <li>Active plans can accept new subscriptions and should be easy to copy.</li>
                <li>Archived plans stay readable but should de-emphasize new actions.</li>
              </ul>
            </div>
          </Card>

          <Card className="tableCard" padding="lg">
            <CardHeader
              title="Plan actions"
              subtitle="The next step should stay close to the object."
            />
            <div className="actionStack">
              <Button to="/plans/northstar-foods/growth-monthly" variant="secondary">
                Copy plan URL
              </Button>
              <Button to="/plans/northstar-foods/growth-monthly/success" variant="secondary">
                Publish plan
              </Button>
              <Button to="/app/plans" variant="ghost">
                Archive plan
              </Button>
            </div>
          </Card>
        </section>
      </div>
    </ConsoleLayout>
  )
}

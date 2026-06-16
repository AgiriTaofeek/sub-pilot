import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { Container } from './Container'
import { logout } from '../../utils/auth'
import styles from './ConsoleLayout.module.css'

// Badge import kept for topbar usage

const navItems = [
  { label: 'Overview', to: '/app/overview' },
  { label: 'Plans', to: '/app/plans' },
  { label: 'Subscriptions', to: '/app/subscriptions' },
  { label: 'Invoices', to: '/app/invoices' },
  { label: 'Webhooks', to: '/app/webhooks' },
  { label: 'Events', to: '/app/events' },
  { label: 'Analytics', to: '/app/analytics' },
  { label: 'Settings', to: '/app/settings' },
]

export function ConsoleLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className={styles.shell}>
      <div className={styles.grid}>
        <aside className={styles.sidebar}>
          <Link to="/app/overview" className={styles.brand}>
            <span className={styles.brandDot} aria-hidden="true" />
            <span>SubPilot Console</span>
          </Link>
          <span className={styles.tenantChip}>Northstar Foods</span>
          <nav className={styles.nav} aria-label="Console navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/app/overview'}
                className={({ isActive }) => (isActive ? styles.active : undefined)}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className={styles.signOut}
            onClick={handleLogout}
          >
            Sign out
          </button>
        </aside>

        <div className={styles.content}>
          <div className={styles.topbar}>
            <div className={styles.search}>
              <span aria-hidden="true">⌘K</span>
              <input type="search" placeholder="Search plans, subscriptions, invoices" />
            </div>
            <div className={styles.topRight}>
              <Badge tone="warning">3 alerts</Badge>
              <Button to="/app/plans/new" variant="secondary" size="sm">
                Create plan
              </Button>
              <Button to="/app/settings" variant="ghost" size="sm">
                Operator
              </Button>
            </div>
          </div>

          <main className={styles.main}>
            <Container className={styles.mainContainer}>{children}</Container>
          </main>
        </div>
      </div>
    </div>
  )
}

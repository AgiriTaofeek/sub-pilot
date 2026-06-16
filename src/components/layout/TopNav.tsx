import { Link, useLocation } from "react-router-dom";
import { Container } from "./Container";
import styles from "./TopNav.module.css";

const navLinks = [
  { label: "Subscriptions", sectionId: "product"       },
  { label: "Recovery",      sectionId: "how-it-works"  },
  { label: "Webhooks",      sectionId: "developers"    },
]

function scrollTo(sectionId: string) {
  const el = document.getElementById(sectionId)
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
    window.history.replaceState(null, "", `#${sectionId}`)
  } else {
    // Not on homepage — navigate there and let the hash scroll natively
    window.location.href = `/#${sectionId}`
  }
}

export function TopNav() {
  const location = useLocation()

  if (location.pathname.startsWith("/app")) return null

  return (
    <div className={styles.bar}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.left}>
            <Link to="/" className={styles.brand} aria-label="SubPilot home">
              <span className={styles.dot} aria-hidden="true" />
              <span>SubPilot</span>
            </Link>
            <nav className={styles.navLinks} aria-label="Primary navigation">
              {navLinks.map(({ label, sectionId }) => (
                <button
                  key={label}
                  className={styles.navButton}
                  onClick={() => scrollTo(sectionId)}
                  type="button"
                >
                  {label}
                </button>
              ))}
              <Link to="/docs" className={styles.navItem}>Docs</Link>
            </nav>
          </div>
          <div className={styles.right}>
            <Link to="/login" className={styles.consoleAction}>
              Console
              <span className={styles.consoleArrow} aria-hidden="true">→</span>
            </Link>
            <Link to="/signup" className={styles.primaryAction}>
              Get started
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}

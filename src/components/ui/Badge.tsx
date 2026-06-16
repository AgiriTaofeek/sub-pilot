import { cx } from '../../utils/cx'
import styles from './Badge.module.css'

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'muted'

export function Badge({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: BadgeTone
  className?: string
  children: string
}) {
  const toneClass = tone === 'neutral' ? undefined : styles[tone]
  return <span className={cx(styles.badge, toneClass, className)}>{children}</span>
}


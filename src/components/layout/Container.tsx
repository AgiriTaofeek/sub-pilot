import type { ReactNode } from 'react'
import { cx } from '../../utils/cx'
import styles from './Container.module.css'

export function Container({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return <div className={cx(styles.container, className)}>{children}</div>
}


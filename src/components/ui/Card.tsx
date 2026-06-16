import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../utils/cx'
import styles from './Card.module.css'

export type CardPadding = 'sm' | 'md' | 'lg'

export function Card({
  className,
  children,
  padding = 'md',
  shadow = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  padding?: CardPadding
  shadow?: boolean
}) {
  const paddingClass =
    padding === 'sm' ? styles.paddingSm : padding === 'lg' ? styles.paddingLg : styles.paddingMd

  return (
    <div
      {...props}
      className={cx(styles.card, shadow && styles.shadow, paddingClass, className)}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  title,
  subtitle,
  rightSlot,
}: {
  title: string
  subtitle?: string
  rightSlot?: ReactNode
}) {
  return (
    <header className={styles.header}>
      <div>
        <h3 className={styles.title}>{title}</h3>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      {rightSlot ? <div>{rightSlot}</div> : null}
    </header>
  )
}

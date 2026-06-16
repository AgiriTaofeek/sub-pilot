import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '../../utils/cx'
import styles from './Button.module.css'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'destructive'
  | 'nomba'

export type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  leftSlot?: ReactNode
  rightSlot?: ReactNode
  to?: string
}

export function Button({
  className,
  variant = 'secondary',
  size = 'md',
  leftSlot,
  rightSlot,
  children,
  to,
  ...props
}: ButtonProps) {
  const sizeClass =
    size === 'sm' ? styles.sizeSm : size === 'lg' ? styles.sizeLg : styles.sizeMd

  if (to) {
    return (
      <Link
        {...(props as unknown as ComponentPropsWithoutRef<typeof Link>)}
        to={to}
        className={cx(styles.button, styles[variant], sizeClass, className)}
      >
        {leftSlot}
        <span>{children}</span>
        {rightSlot}
      </Link>
    )
  }

  return (
    <button
      {...props}
      className={cx(styles.button, styles[variant], sizeClass, className)}
    >
      {leftSlot}
      <span>{children}</span>
      {rightSlot}
    </button>
  )
}

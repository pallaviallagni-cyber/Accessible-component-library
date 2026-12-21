
import type { HTMLAttributes } from 'react'
import './Badge.css'

export type BadgeVariant =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({
  variant = 'info',
  children,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={`acl-badge acl-badge--${variant} ${className}`}
    >
      {children}
    </span>
  )
}

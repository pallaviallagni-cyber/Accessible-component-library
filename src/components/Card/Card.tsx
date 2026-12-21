
import type { HTMLAttributes, ReactNode } from 'react'
import './Card.css'

export interface CardProps
  extends HTMLAttributes<HTMLDivElement> {
  title?: string
  children: ReactNode
}

export function Card({
  title,
  children,
  className = '',
  ...props
}: CardProps) {
  return (
    <section
      {...props}
      className={`acl-card ${className}`}
    >
      {title && <h2 className="acl-card-title">{title}</h2>}

      <div className="acl-card-content">
        {children}
      </div>
    </section>
  )
}


import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge } from './Badge'

describe('Badge', () => {
  it('renders badge content', () => {
    render(<Badge>Success</Badge>)

    expect(screen.getByText('Success')).toBeInTheDocument()
  })

  it('applies the selected variant', () => {
    render(<Badge variant="danger">Failed</Badge>)

    expect(screen.getByText('Failed')).toHaveClass(
      'acl-badge--danger'
    )
  })
})

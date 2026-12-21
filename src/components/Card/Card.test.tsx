
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Card } from './Card'

describe('Card', () => {
  it('renders title', () => {
    render(
      <Card title="User Details">
        User information
      </Card>
    )

    expect(
      screen.getByRole('heading', { name: 'User Details' })
    ).toBeInTheDocument()
  })

  it('renders children', () => {
    render(
      <Card>
        Card content
      </Card>
    )

    expect(screen.getByText('Card content')).toBeInTheDocument()
  })
})


import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('renders label', () => {
    render(<Input label="Email" />)

    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('accepts user input', async () => {
    const user = userEvent.setup()

    render(<Input label="Name" />)

    const input = screen.getByLabelText('Name')

    await user.type(input, 'Pallavi')

    expect(input).toHaveValue('Pallavi')
  })

  it('displays error message accessibly', () => {
    render(
      <Input label="Email" error="Invalid email address" />
    )

    expect(
      screen.getByText('Invalid email address')
    ).toBeInTheDocument()

    expect(screen.getByLabelText('Email')).toHaveAttribute(
      'aria-invalid',
      'true'
    )
  })

  it('supports required fields', () => {
    render(<Input label="Username" required />)

    expect(screen.getByLabelText(/Username/)).toBeRequired()
  })
})

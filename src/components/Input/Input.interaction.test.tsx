
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Input } from './Input'

describe('Input interactions', () => {
  it('updates input value', () => {
    const handleChange = vi.fn()

    render(
      <Input
        label="Email"
        onChange={handleChange}
      />
    )

    const input = screen.getByRole('textbox')

    fireEvent.change(input, {
      target: { value: 'test@gmail.com' },
    })

    expect(handleChange).toHaveBeenCalled()

    expect(handleChange.mock.calls[0][0].target.value).toBe(
      'test@gmail.com'
    )
  })

  it('displays error message', () => {
    render(
      <Input
        label="Email"
        error="Invalid email"
      />
    )

    expect(screen.getByText('Invalid email')).toBeInTheDocument()
  })

  it('marks invalid input accessibly', () => {
    render(
      <Input
        label="Email"
        error="Invalid email"
      />
    )

    expect(
      screen.getByRole('textbox', { name: /Email/ })
    ).toHaveAttribute('aria-invalid', 'true')
  })
})

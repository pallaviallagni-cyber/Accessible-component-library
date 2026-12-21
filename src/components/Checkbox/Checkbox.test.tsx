
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders checkbox with label', () => {
    render(<Checkbox label="Accept terms" />)

    expect(
      screen.getByRole('checkbox', { name: 'Accept terms' })
    ).toBeInTheDocument()
  })

  it('can be checked by the user', async () => {
    const user = userEvent.setup()

    render(<Checkbox label="Accept terms" />)

    const checkbox = screen.getByRole('checkbox')

    await user.click(checkbox)

    expect(checkbox).toBeChecked()
  })

  it('supports keyboard interaction', async () => {
    const user = userEvent.setup()

    render(<Checkbox label="Subscribe" />)

    const checkbox = screen.getByRole('checkbox')

    checkbox.focus()

    await user.keyboard(' ')

    expect(checkbox).toBeChecked()
  })
})

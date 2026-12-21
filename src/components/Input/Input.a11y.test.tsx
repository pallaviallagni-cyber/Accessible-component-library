
import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import axe from 'axe-core'
import { Input } from './Input'

describe('Input accessibility', () => {
  it('has no accessibility violations', async () => {
    const { container } = render(
      <Input label="Email address" type="email" />
    )

    const results = await axe.run(container)

    expect(results.violations).toHaveLength(0)
  })
})

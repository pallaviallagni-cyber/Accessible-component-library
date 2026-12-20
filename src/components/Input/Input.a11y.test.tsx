
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { axe } from 'vitest-axe';
import { Input } from './Input';

describe('Input Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(
      <Input
        label="Email Address"
        placeholder="Enter your email"
        type="email"
      />
    );

    const results = await axe(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    });

    expect(results.violations).toHaveLength(0);
  });
});

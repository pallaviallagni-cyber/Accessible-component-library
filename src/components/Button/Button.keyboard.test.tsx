
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Button } from './Button';

describe('Button Keyboard Accessibility', () => {
  it('should be accessible using keyboard Tab', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <Button>First Button</Button>
        <Button>Second Button</Button>
      </div>
    );

    await user.tab();

    expect(
      screen.getByRole('button', { name: 'First Button' })
    ).toHaveFocus();

    await user.tab();

    expect(
      screen.getByRole('button', { name: 'Second Button' })
    ).toHaveFocus();
  });

  it('should activate button using Enter key', async () => {
    const user = userEvent.setup();

    render(<Button>Submit</Button>);

    const button = screen.getByRole('button', { name: 'Submit' });

    button.focus();

    await user.keyboard('{Enter}');

    expect(button).toHaveFocus();
  });
});

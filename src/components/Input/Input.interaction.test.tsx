
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './Input';

describe('Input interactions', () => {
  it('updates input value', () => {
    const handleChange = vi.fn();

    render(
      <Input
        label="Email"
        value=""
        onChange={handleChange}
      />
    );

    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'test@gmail.com' },
    });

    expect(handleChange).toHaveBeenCalledWith('test@gmail.com');
  });

  it('displays error message', () => {
    render(
      <Input
        label="Email"
        error="Invalid email"
      />
    );

    expect(screen.getByText('Invalid email')).toBeInTheDocument();
  });

  it('marks invalid input accessibly', () => {
    render(
      <Input
        label="Email"
        error="Invalid email"
      />
    );

    expect(screen.getByRole('textbox', { name: 'Email' }))
  .toHaveAttribute('aria-invalid', 'true');
  });
});

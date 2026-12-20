
import { render, cleanup } from '@testing-library/react';
import { describe, it, expect, afterEach } from 'vitest';
import { Input } from './Input';

afterEach(() => {
  cleanup();
});

describe('Input Component', () => {
  it('renders input correctly', () => {
    const { getByRole } = render(
      <Input
        id="email"
        label="Email Address"
        placeholder="Enter email"
        type="email"
      />
    );

    expect(
      getByRole('textbox', { name: 'Email Address' })
    ).toBeInTheDocument();
  });

  it('displays placeholder correctly', () => {
    const { getByPlaceholderText } = render(
      <Input
        id="fullname"
        label="Full Name"
        placeholder="Enter your name"
      />
    );

    expect(
      getByPlaceholderText('Enter your name')
    ).toBeInTheDocument();
  });

  it('disables input when disabled prop is true', () => {
    const { getByRole } = render(
      <Input
        id="disabled-email"
        label="Email Address"
        disabled
      />
    );

    expect(
      getByRole('textbox', { name: 'Email Address' })
    ).toBeDisabled();
  });
});

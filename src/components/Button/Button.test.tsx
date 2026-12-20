
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { Button } from './Button';

afterEach(() => {
  cleanup();
});

describe('Button Component', () => {
  it('renders button correctly', () => {
    render(<Button>Click Me</Button>);

    expect(
      screen.getByRole('button', { name: 'Click Me' })
    ).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();

    render(
      <Button onClick={handleClick}>
        Click Me
      </Button>
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Click Me' })
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disables the button', () => {
    render(<Button disabled>Disabled Button</Button>);

    expect(
      screen.getByRole('button', { name: 'Disabled Button' })
    ).toBeDisabled();
  });
});

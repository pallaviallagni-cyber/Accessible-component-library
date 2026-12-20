
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password'],
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    id: 'text-input',
    label: 'Full Name',
    placeholder: 'Enter your name',
    type: 'text',
  },
};

export const Email: Story = {
  args: {
    id: 'email-input',
    label: 'Email Address',
    placeholder: 'Enter your email',
    type: 'email',
  },
};

export const Password: Story = {
  args: {
    id: 'password-input',
    label: 'Password',
    placeholder: 'Enter your password',
    type: 'password',
  },
};

export const Disabled: Story = {
  args: {
    id: 'disabled-input',
    label: 'Disabled Input',
    placeholder: 'This field is disabled',
    disabled: true,
  },
};

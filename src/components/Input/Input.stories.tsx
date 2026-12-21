
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Text: Story = {
  args: {
    label: 'Full name',
    placeholder: 'Enter your name',
  },
}

export const Email: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    placeholder: 'example@email.com',
  },
}

export const Error: Story = {
  args: {
    label: 'Email address',
    error: 'Please enter a valid email address',
  },
}

export const Required: Story = {
  args: {
    label: 'Username',
    required: true,
  },
}

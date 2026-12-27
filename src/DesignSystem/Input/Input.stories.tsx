import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from '@/DesignSystem/Input/Input.component'

const meta = {
  title: 'Design System/Input/Input',
  component: Input,
  tags: ['autodocs']
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'sample-id',
    label: 'Sample label'
  } as unknown as ComponentProps<typeof Input>
}

export const Grow: Story = {
  args: {
    id: 'grow-input',
    label: 'Flexible input',
    grow: true
  }
}

export const Modal: Story = {
  args: {
    id: 'modal-input',
    label: 'Modal input',
    variant: 'modal'
  }
}

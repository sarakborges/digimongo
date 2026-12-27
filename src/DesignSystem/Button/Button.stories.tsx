import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'
import { FaArrowUp, FaPencil } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button/Button.component'

const meta = {
  title: 'Design System/Button/Button',
  component: Button,
  tags: ['autodocs']
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {} as unknown as ComponentProps<typeof Button>
}

export const Navy: Story = {
  args: { variant: 'navy', children: 'Navy button' }
}

export const Tab: Story = {
  args: { variant: 'tab', children: 'Overview' }
}

export const MenuOption: Story = {
  args: { variant: 'menu-option', children: 'Menu option' }
}

export const SortOption: Story = {
  args: {
    variant: 'sort-option',
    children: 'Sort option',
    role: 'menuitemradio'
  }
}

export const TrainingAction: Story = {
  args: {
    variant: 'training-action',
    children: (
      <>
        <FaArrowUp />
        <span>Train</span>
      </>
    )
  }
}

export const DialogAction: Story = {
  args: { variant: 'dialog-action', children: 'Continue' }
}

export const FullWidth: Story = {
  args: { fullWidth: true, children: 'Continue' }
}

export const Action: Story = {
  args: { size: 'action', fullWidth: true, children: 'Submit' }
}

export const LargeAction: Story = {
  args: { size: 'action-large', fullWidth: true, children: 'Continue' }
}

export const LargeControl: Story = {
  args: { size: 'control-large', children: 'Retry' }
}

export const MiniControl: Story = {
  args: { size: 'control-mini', children: <FaPencil /> }
}

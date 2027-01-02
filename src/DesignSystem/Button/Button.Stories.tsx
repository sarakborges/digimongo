import type { ComponentProps } from 'react'

import { Button } from './Button.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FaPencil } from 'react-icons/fa6'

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

export const DialogAction: Story = {
  args: { variant: 'dialog-action', children: 'Continue' }
}

export const FullWidth: Story = {
  args: { fullWidth: true, children: 'Continue' }
}

export const Action: Story = {
  args: { size: 'large', fullWidth: true, children: 'Submit' }
}

export const CompactControl: Story = {
  args: { size: 'compact', iconOnly: true, children: <FaPencil /> }
}

export const DefaultControl: Story = {
  args: { iconOnly: true, children: <FaPencil /> }
}

export const LargeControl: Story = {
  args: { size: 'large', iconOnly: true, children: 'Retry' }
}

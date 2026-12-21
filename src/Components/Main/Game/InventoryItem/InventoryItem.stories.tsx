import type { ComponentProps } from 'react'

import { InventoryItem } from './InventoryItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryItem/InventoryItem',
  component: InventoryItem,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    item: 'Sample content',
    displayFormat: 'table'
  } as unknown as ComponentProps<typeof InventoryItem>
}

import type { Meta, StoryObj } from '@storybook/react-vite'

import { InventoryItem } from '@/Components/molecules/InventoryItem'

const item = {
  id: 'power-fruit',
  categoryId: 'consumables',
  name: 'Power Fruit',
  description: 'Restores a small amount of energy.',
  quantity: 2
}

const meta = {
  title: 'Components/molecules/InventoryItem',
  component: InventoryItem,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryItem>

export default meta
type Story = StoryObj<typeof meta>

export const Table: Story = {
  args: {
    item,
    displayFormat: 'table'
  }
}

export const List: Story = {
  args: {
    item,
    displayFormat: 'list'
  }
}

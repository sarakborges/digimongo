import type { Meta, StoryObj } from '@storybook/react-vite'

import { InventoryCategory } from '@/Components/organisms/InventoryCategory'

const items = [
  {
    id: 'power-fruit',
    categoryId: 'consumables',
    name: 'Power Fruit',
    description: 'Restores a small amount of energy.',
    quantity: 2
  }
]

const meta = {
  title: 'Components/organisms/InventoryCategory',
  component: InventoryCategory,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryCategory>

export default meta
type Story = StoryObj<typeof meta>

export const Table: Story = {
  args: {
    category: { id: 'consumables', name: 'Consumables' },
    items,
    displayFormat: 'table'
  }
}

export const List: Story = {
  args: {
    category: { id: 'consumables', name: 'Consumables' },
    items,
    displayFormat: 'list'
  }
}

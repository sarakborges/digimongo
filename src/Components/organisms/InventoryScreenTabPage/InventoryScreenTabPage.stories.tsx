import type { Meta, StoryObj } from '@storybook/react-vite'

import { InventoryScreenTabPage } from '@/Components/organisms/InventoryScreenTabPage'

const itemCategories = [
  {
    category: { id: 'consumables', name: 'Consumables' },
    items: [
      {
        id: 'power-fruit',
        categoryId: 'consumables',
        name: 'Power Fruit',
        description: 'Restores a small amount of energy.',
        quantity: 2
      }
    ]
  }
]

const meta = {
  title: 'Components/organisms/InventoryScreenTabPage',
  component: InventoryScreenTabPage,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenTabPage>

export default meta
type Story = StoryObj<typeof meta>

export const Items: Story = {
  args: {
    tab: 'items',
    itemCategories,
    resourceCategories: [],
    displayFormat: 'table'
  }
}

export const EmptyResources: Story = {
  args: {
    tab: 'resources',
    itemCategories,
    resourceCategories: [],
    displayFormat: 'list'
  }
}

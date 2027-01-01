import type { Meta, StoryObj } from '@storybook/react-vite'

import { useInventoryDisplayFormatStore } from '@/stores/InventoryDisplayFormat.Store'

import { InventoryScreenTabPage } from '@/Components/organisms/InventoryScreenTabPage/Index'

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
  tags: ['autodocs'],
  beforeEach: () => {
    const store = useInventoryDisplayFormatStore.getState()
    const previousFormat = store.displayFormat
    store.setDisplayFormat('table')

    return () => store.setDisplayFormat(previousFormat)
  }
} satisfies Meta<typeof InventoryScreenTabPage>

export default meta
type Story = StoryObj<typeof meta>

export const Items: Story = {
  args: {
    categories: itemCategories
  }
}

export const EmptyResources: Story = {
  args: {
    categories: []
  }
}

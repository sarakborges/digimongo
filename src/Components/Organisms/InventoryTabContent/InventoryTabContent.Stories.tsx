import { InventoryTabContent } from './Index'
import { useInventoryDisplayFormatStore } from '@/Stores/InventoryDisplayFormat.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
  title: 'Components/organisms/InventoryTabContent',
  component: InventoryTabContent,
  tags: ['autodocs'],
  beforeEach: () => {
    const store = useInventoryDisplayFormatStore.getState()
    const previousFormat = store.displayFormat
    store.setDisplayFormat('table')

    return () => store.setDisplayFormat(previousFormat)
  }
} satisfies Meta<typeof InventoryTabContent>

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

export const Unavailable: Story = {
  args: {
    categories: [],
    isUnavailable: true
  }
}

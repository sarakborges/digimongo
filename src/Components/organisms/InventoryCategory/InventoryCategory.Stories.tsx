import type { Meta, StoryObj } from '@storybook/react-vite'

import { useInventoryDisplayFormatStore } from '@/stores/InventoryDisplayFormat.Store'

import { InventoryCategory } from '@/Components/organisms/InventoryCategory/Index'

const items = [
  {
    id: 'power-fruit',
    categoryId: 'consumables',
    name: 'Power Fruit',
    description: 'Restores a small amount of energy.',
    quantity: 2
  }
]
const category = { id: 'consumables', name: 'Consumables' }

const meta = {
  title: 'Components/organisms/InventoryCategory',
  component: InventoryCategory,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryCategory>

export default meta
type Story = StoryObj<typeof meta>

export const Table: Story = {
  beforeEach: () => {
    const store = useInventoryDisplayFormatStore.getState()
    const previousFormat = store.displayFormat
    store.setDisplayFormat('table')

    return () => store.setDisplayFormat(previousFormat)
  },
  args: {
    category,
    items
  }
}

export const List: Story = {
  beforeEach: () => {
    const store = useInventoryDisplayFormatStore.getState()
    const previousFormat = store.displayFormat
    store.setDisplayFormat('list')

    return () => store.setDisplayFormat(previousFormat)
  },
  args: {
    category,
    items
  }
}

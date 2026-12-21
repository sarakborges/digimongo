import type { ComponentProps } from 'react'

import { InventoryCategory } from './InventoryCategory.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryCategory/InventoryCategory',
  component: InventoryCategory,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryCategory>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    category: { id: 'sample-id', name: 'Agumon' },
    items: [
      {
        id: 'sample-id',
        categoryId: 'Sample value',
        name: 'Agumon',
        description: 'A small reptilian Digimon with a brave personality.',
        quantity: 2
      }
    ],
    displayFormat: 'table'
  } as unknown as ComponentProps<typeof InventoryCategory>
}

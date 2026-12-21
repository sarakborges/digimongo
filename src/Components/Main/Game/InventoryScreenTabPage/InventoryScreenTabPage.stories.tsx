import type { ComponentProps } from 'react'

import { InventoryScreenTabPage } from './InventoryScreenTabPage.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryScreenTabPage/InventoryScreenTabPage',
  component: InventoryScreenTabPage,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenTabPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    tab: 'items',
    itemCategories: [
      {
        category: { name: 'Agumon', id: 'sample-id' },
        items: [
          {
            quantity: 2,
            name: 'Agumon',
            description: 'A small reptilian Digimon with a brave personality.',
            id: 'sample-id',
            categoryId: 'Sample value'
          }
        ]
      }
    ],
    resourceCategories: [
      {
        category: { name: 'Agumon', id: 'sample-id' },
        items: [
          {
            quantity: 2,
            name: 'Agumon',
            description: 'A small reptilian Digimon with a brave personality.',
            id: 'sample-id',
            categoryId: 'Sample value'
          }
        ]
      }
    ],
    displayFormat: 'table'
  } as unknown as ComponentProps<typeof InventoryScreenTabPage>
}

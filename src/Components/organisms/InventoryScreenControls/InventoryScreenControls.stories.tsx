import type { Meta, StoryObj } from '@storybook/react-vite'

import { InventoryScreenControls } from '@/Components/organisms/InventoryScreenControls'

const meta = {
  title: 'Components/organisms/InventoryScreenControls',
  component: InventoryScreenControls,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    sortMethod: 'name',
    sortDirection: 'ascending',
    onFormatChange: () => undefined,
    onSortChange: () => undefined
  }
}

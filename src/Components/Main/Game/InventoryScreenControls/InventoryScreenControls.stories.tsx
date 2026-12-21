import type { ComponentProps } from 'react'

import { InventoryScreenControls } from './InventoryScreenControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryScreenControls/InventoryScreenControls',
  component: InventoryScreenControls,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    sortMethod: 'Sample value',
    sortDirection: 'ascending',
    onFormatChange: () => undefined,
    onSortChange: () => undefined
  } as unknown as ComponentProps<typeof InventoryScreenControls>
}

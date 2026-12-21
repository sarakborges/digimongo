import type { ComponentProps } from 'react'

import { InventoryScreenStatus } from './InventoryScreenStatus.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryScreenStatus/InventoryScreenStatus',
  component: InventoryScreenStatus,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenStatus>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    status: 'error'
  } as unknown as ComponentProps<typeof InventoryScreenStatus>
}

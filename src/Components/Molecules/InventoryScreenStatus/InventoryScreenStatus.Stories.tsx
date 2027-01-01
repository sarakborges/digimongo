import { InventoryScreenStatus } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/InventoryScreenStatus',
  component: InventoryScreenStatus,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenStatus>

export default meta
type Story = StoryObj<typeof meta>

export const Loading: Story = {
  args: { status: 'loading' }
}

export const Error: Story = {
  args: { status: 'error' }
}

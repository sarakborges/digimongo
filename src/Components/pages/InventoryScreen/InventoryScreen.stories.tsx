import type { Meta, StoryObj } from '@storybook/react-vite'

import { InventoryScreen } from '@/Components/pages/InventoryScreen/InventoryScreen.component'

const meta = {
  title: 'Components/pages/InventoryScreen',
  component: InventoryScreen,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onBack: () => undefined
  }
}

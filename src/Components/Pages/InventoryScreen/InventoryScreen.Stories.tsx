import { InventoryScreen } from './InventoryScreen.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/InventoryScreen',
  component: InventoryScreen,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

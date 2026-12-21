import type { ComponentProps } from 'react'

import { InventoryScreen } from './InventoryScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryScreen/InventoryScreen',
  component: InventoryScreen,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onBack: () => undefined
  } as unknown as ComponentProps<typeof InventoryScreen>
}

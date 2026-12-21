import type { ComponentProps } from 'react'

import { InventoryScreenTabs } from './InventoryScreenTabs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryScreenTabs/InventoryScreenTabs',
  component: InventoryScreenTabs,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    screen: 'Sample content',
    pageStyle: {},
    interactionClass: 'Sample value',
    onTransitionEnd: () => undefined
  } as unknown as ComponentProps<typeof InventoryScreenTabs>
}

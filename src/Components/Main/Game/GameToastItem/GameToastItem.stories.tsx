import type { ComponentProps } from 'react'

import { GameToastItem } from './GameToastItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameToastItem/GameToastItem',
  component: GameToastItem,
  tags: ['autodocs']
} satisfies Meta<typeof GameToastItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    toast: { id: 'sample-id', message: 'Sample message' },
    onDismiss: () => undefined
  } as unknown as ComponentProps<typeof GameToastItem>
}

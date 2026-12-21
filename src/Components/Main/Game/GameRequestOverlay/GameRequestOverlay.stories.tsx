import type { ComponentProps } from 'react'

import { GameRequestOverlay } from './GameRequestOverlay.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameRequestOverlay/GameRequestOverlay',
  component: GameRequestOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof GameRequestOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    enabled: true
  } as unknown as ComponentProps<typeof GameRequestOverlay>
}

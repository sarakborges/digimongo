import type { ComponentProps } from 'react'

import { PlayerProfileStreaks } from './PlayerProfileStreaks.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileStreaks/PlayerProfileStreaks',
  component: PlayerProfileStreaks,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileStreaks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    dailyStreaks: {
      captures: { lastDate: 'Sample value', days: 1 },
      accessPoints: { lastDate: 'Sample value', days: 1 }
    }
  } as unknown as ComponentProps<typeof PlayerProfileStreaks>
}

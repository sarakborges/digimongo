import type { ComponentProps } from 'react'

import { PlayerProfileActivity } from './PlayerProfileActivity.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileActivity/PlayerProfileActivity',
  component: PlayerProfileActivity,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileActivity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    dailyStreaks: {
      captures: { lastDate: 'Sample value', days: 1 },
      accessPoints: { lastDate: 'Sample value', days: 1 }
    }
  } as unknown as ComponentProps<typeof PlayerProfileActivity>
}

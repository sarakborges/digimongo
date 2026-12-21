import type { ComponentProps } from 'react'

import { PlayerProfileStats } from './PlayerProfileStats.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileStats/PlayerProfileStats',
  component: PlayerProfileStats,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileStats>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digitalEnergy: 1,
    digimonCount: 1,
    experience: 1
  } as unknown as ComponentProps<typeof PlayerProfileStats>
}

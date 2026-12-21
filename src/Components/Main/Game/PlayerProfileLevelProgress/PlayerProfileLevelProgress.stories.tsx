import type { ComponentProps } from 'react'

import { PlayerProfileLevelProgress } from './PlayerProfileLevelProgress.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerProfileLevelProgress/PlayerProfileLevelProgress',
  component: PlayerProfileLevelProgress,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileLevelProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    experience: 1
  } as unknown as ComponentProps<typeof PlayerProfileLevelProgress>
}

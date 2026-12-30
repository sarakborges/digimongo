import type { ComponentProps } from 'react'

import { GameCp } from './GameCp.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameCp/GameCp',
  component: GameCp,
  tags: ['autodocs']
} satisfies Meta<typeof GameCp>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 125
  } as unknown as ComponentProps<typeof GameCp>
}

export const Unknown: Story = {
  args: {
    value: null
  }
}

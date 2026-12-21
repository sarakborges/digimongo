import type { ComponentProps } from 'react'

import { GameScene } from './GameScene.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameScene/GameScene',
  component: GameScene,
  tags: ['autodocs']
} satisfies Meta<typeof GameScene>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    controller: { current: null },
    onLogout: () => undefined
  } as unknown as ComponentProps<typeof GameScene>
}

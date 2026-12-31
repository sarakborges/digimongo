import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameScene } from '@/Components/templates/GameScene'

const meta = {
  title: 'Components/templates/GameScene',
  component: GameScene,
  tags: ['autodocs']
} satisfies Meta<typeof GameScene>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onLogout: () => undefined
  }
}

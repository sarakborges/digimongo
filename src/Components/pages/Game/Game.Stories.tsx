import type { Meta, StoryObj } from '@storybook/react-vite'

import { Game } from '@/Components/pages/Game/Game.Component'

const meta = {
  title: 'Components/pages/Game',
  component: Game,
  tags: ['autodocs']
} satisfies Meta<typeof Game>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onLogout: () => undefined
  }
}

import type { ComponentProps } from 'react'

import { Game } from './Game.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/Game',
  component: Game,
  tags: ['autodocs']
} satisfies Meta<typeof Game>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onLogout: () => undefined
  } as unknown as ComponentProps<typeof Game>
}

import { GameProgressBar } from './GameProgressBar.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameProgressBar/GameProgressBar',
  component: GameProgressBar,
  tags: ['autodocs']
} satisfies Meta<typeof GameProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const PlayerProfile: Story = {
  args: {
    value: 64,
    max: 100,
    ariaLabel: 'Player experience',
    variant: 'player-profile'
  }
}

export const ProfileLevel: Story = {
  args: {
    value: 64,
    max: 100,
    ariaLabel: 'Profile experience',
    variant: 'profile-level'
  }
}

export const Evolution: Story = {
  args: {
    value: 72,
    max: 100,
    ariaLabel: 'Evolution progress',
    variant: 'evolution'
  }
}

export const IndividualValue: Story = {
  args: {
    value: 12,
    max: 15,
    ariaLabel: 'Attack individual value',
    variant: 'iv'
  }
}

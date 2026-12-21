import type { ComponentProps } from 'react'

import { PlayerProfileButton } from './PlayerProfileButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileButton/PlayerProfileButton',
  component: PlayerProfileButton,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    experience: 1,
    onClick: () => undefined
  } as unknown as ComponentProps<typeof PlayerProfileButton>
}

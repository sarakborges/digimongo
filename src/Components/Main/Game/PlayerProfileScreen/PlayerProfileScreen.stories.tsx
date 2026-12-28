import type { ComponentProps } from 'react'

import { PlayerProfileScreen } from './PlayerProfileScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileScreen/PlayerProfileScreen',
  component: PlayerProfileScreen,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    notifyGameEvent: () => undefined,
    onClose: () => undefined
  } as ComponentProps<typeof PlayerProfileScreen>
}

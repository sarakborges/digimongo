import type { ComponentProps } from 'react'

import type { GameNotification } from '../../../../Types'

import { PlayerFriendProfileScreen } from './PlayerFriendProfileScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerFriendProfileScreen/PlayerFriendProfileScreen',
  component: PlayerFriendProfileScreen,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    friend: {
      id: 'sample-id',
      friendshipId: 'Sample value',
      name: 'Agumon',
      friendCode: '123456789012',
      pendingGiftReceivedAt: null,
      pendingGiftSentAt: null
    },
    onBack: () => undefined,
    onRemoveFriend: async () => true,
    notifyGameEvent: (_notification: GameNotification) => undefined
  } as unknown as ComponentProps<typeof PlayerFriendProfileScreen>
}

import type { ComponentProps } from 'react'

import {
  PlayerFriendActionsContext,
  type PlayerFriendActionsContextValue
} from '@/Helpers/Systems/Friends'

import { PlayerFriendProfileScreen } from './PlayerFriendProfileScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const contextValue = {
  actions: {
    friends: {
      friends: {
        friends: [],
        sentRequests: [],
        receivedRequests: [],
        friendCode: ''
      },
      isBusy: false
    },
    removeFriend: async () => true
  },
  notifyGameEvent: () => undefined
} as unknown as PlayerFriendActionsContextValue

const meta = {
  title:
    'Components/Main/Game/PlayerFriendProfileScreen/PlayerFriendProfileScreen',
  component: PlayerFriendProfileScreen,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerFriendActionsContext.Provider value={contextValue}>
        <Story />
      </PlayerFriendActionsContext.Provider>
    )
  ]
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
    onBack: () => undefined
  } as unknown as ComponentProps<typeof PlayerFriendProfileScreen>
}

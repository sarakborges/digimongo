import { PlayerFriendsContext } from '@/Helpers/Systems/Friends'
import type { PlayerFriendsContextValue } from '@/Helpers/Systems/Friends'

import { PlayerFriendRequests } from './PlayerFriendRequests.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests',
  component: PlayerFriendRequests,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendRequests>

export default meta
type Story = StoryObj<typeof meta>

const contextValue: PlayerFriendsContextValue = {
  actions: {
    friends: {
      friends: {
        sentRequests: [
          {
            id: 'sent-id',
            name: 'Agumon',
            friendCode: '123456789012',
            createdAt: '2026-01-01T12:00:00.000Z'
          }
        ],
        receivedRequests: [
          {
            id: 'received-id',
            name: 'Gabumon',
            friendCode: '210987654321',
            createdAt: '2026-01-01T12:00:00.000Z'
          }
        ]
      },
      isBusy: false
    },
    acceptRequest: () => undefined,
    rejectRequest: () => undefined,
    cancelRequest: () => undefined
  } as unknown as PlayerFriendsContextValue['actions'],
  notifyGameEvent: () => undefined,
  isFriendsTabActive: true
}

export const Default: Story = {
  render: () => (
    <PlayerFriendsContext.Provider value={contextValue}>
      <PlayerFriendRequests />
    </PlayerFriendsContext.Provider>
  )
}

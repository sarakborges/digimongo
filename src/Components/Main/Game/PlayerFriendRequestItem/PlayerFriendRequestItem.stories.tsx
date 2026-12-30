import { PlayerFriendsContext } from '@/Helpers/Systems/Friends'
import type { PlayerFriendsContextValue } from '@/Helpers/Systems/Friends'

import { PlayerFriendRequestItem } from './PlayerFriendRequestItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendRequestItem/PlayerFriendRequestItem',
  component: PlayerFriendRequestItem,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendRequestItem>

export default meta
type Story = StoryObj<typeof meta>

const contextValue: PlayerFriendsContextValue = {
  actions: {
    friends: { isBusy: false }
  } as unknown as PlayerFriendsContextValue['actions'],
  notifyGameEvent: () => undefined,
  isFriendsTabActive: true
}

export const Default: Story = {
  render: () => (
    <PlayerFriendsContext.Provider value={contextValue}>
      <PlayerFriendRequestItem
        request={{
          id: 'sample-id',
          name: 'Agumon',
          friendCode: '123456789012',
          createdAt: '2026-01-01T12:00:00.000Z'
        }}
        mode="sent"
      />
    </PlayerFriendsContext.Provider>
  )
}

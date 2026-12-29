import type { ComponentProps } from 'react'

import {
  PlayerFriendsContext,
  type PlayerFriendsContextValue
} from '@/Helpers/Systems/Friends'

import { PlayerProfileFriendsTabs } from './PlayerProfileFriendsTabs.component'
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
    addFriend: async () => true,
    acceptRequest: async () => undefined,
    rejectRequest: async () => undefined,
    cancelRequest: async () => undefined
  },
  notifyGameEvent: () => undefined,
  isFriendsTabActive: true
} as unknown as PlayerFriendsContextValue

const meta = {
  title:
    'Components/Main/Game/PlayerProfileFriendsTabs/PlayerProfileFriendsTabs',
  component: PlayerProfileFriendsTabs,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerFriendsContext.Provider value={contextValue}>
        <Story />
      </PlayerFriendsContext.Provider>
    )
  ]
} satisfies Meta<typeof PlayerProfileFriendsTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onSelectFriend: () => undefined,
    onBoundarySwipe: () => false,
    friendSortMethod: 'name',
    friendSortDirection: 'ascending',
    onSortControlVisibilityChange: () => undefined
  } as unknown as ComponentProps<typeof PlayerProfileFriendsTabs>
}

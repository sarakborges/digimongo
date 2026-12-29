import type { ComponentProps } from 'react'

import {
  PlayerFriendActionsContext,
  type PlayerFriendActionsContextValue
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
  notifyGameEvent: () => undefined
} as unknown as PlayerFriendActionsContextValue

const meta = {
  title:
    'Components/Main/Game/PlayerProfileFriendsTabs/PlayerProfileFriendsTabs',
  component: PlayerProfileFriendsTabs,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerFriendActionsContext.Provider value={contextValue}>
        <Story />
      </PlayerFriendActionsContext.Provider>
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
    isFriendsTabActive: true,
    onSortControlVisibilityChange: () => undefined
  } as unknown as ComponentProps<typeof PlayerProfileFriendsTabs>
}

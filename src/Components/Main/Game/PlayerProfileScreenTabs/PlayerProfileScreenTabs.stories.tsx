import type { ComponentProps } from 'react'

import {
  PlayerFriendsContext,
  type PlayerFriendsContextValue
} from '@/Helpers/Systems/Friends'

import { PlayerProfileScreenTabs } from './PlayerProfileScreenTabs.component'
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
    cancelRequest: async () => undefined,
    removeFriend: async () => true
  },
  notifyGameEvent: () => undefined,
  isFriendsTabActive: false
} as unknown as PlayerFriendsContextValue

const meta = {
  title: 'Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs',
  component: PlayerProfileScreenTabs,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerFriendsContext.Provider value={contextValue}>
        <Story />
      </PlayerFriendsContext.Provider>
    )
  ]
} satisfies Meta<typeof PlayerProfileScreenTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    selectedFriend: null,
    onSelectFriend: () => undefined,
    friendSortMethod: 'name',
    friendSortDirection: 'ascending',
    onSortControlVisibilityChange: () => undefined
  } as ComponentProps<typeof PlayerProfileScreenTabs>
}

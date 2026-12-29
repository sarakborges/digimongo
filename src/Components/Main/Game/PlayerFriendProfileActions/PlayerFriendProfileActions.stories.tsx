import {
  PlayerFriendProfileContext,
  PlayerFriendsContext,
  type PlayerFriendProfileContextValue,
  type PlayerFriendsContextValue
} from '@/Helpers/Systems/Friends'

import { PlayerFriendProfileActions } from './PlayerFriendProfileActions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const friendsContextValue = {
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
  notifyGameEvent: () => undefined,
  isFriendsTabActive: true
} as unknown as PlayerFriendsContextValue

const profileContextValue = {
  friend: {
    id: 'sample-id',
    friendshipId: 'Sample value',
    name: 'Agumon',
    friendCode: '123456789012',
    pendingGiftReceivedAt: null,
    pendingGiftSentAt: null
  },
  onBack: () => undefined,
  profile: {
    id: 'sample-id',
    name: 'Agumon',
    experience: 1,
    dailyStreaks: {
      captures: { lastDate: 'Sample value', days: 1 },
      accessPoints: { lastDate: 'Sample value', days: 1 }
    },
    availableGifts: 1,
    giftStatus: 'none'
  },
  isBusy: false,
  sendGift: async () => ({}),
  openGift: async () => ({})
} as unknown as PlayerFriendProfileContextValue

const meta = {
  title:
    'Components/Main/Game/PlayerFriendProfileActions/PlayerFriendProfileActions',
  component: PlayerFriendProfileActions,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerFriendsContext.Provider value={friendsContextValue}>
        <PlayerFriendProfileContext.Provider value={profileContextValue}>
          <Story />
        </PlayerFriendProfileContext.Provider>
      </PlayerFriendsContext.Provider>
    )
  ]
} satisfies Meta<typeof PlayerFriendProfileActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

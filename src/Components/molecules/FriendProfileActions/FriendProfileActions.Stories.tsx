import type { Meta, StoryObj } from '@storybook/react-vite'

import type { PlayerFriendProfile } from '@/Types'
import { FriendProfileActions } from '@/Components/molecules/FriendProfileActions/Index'

const profile: PlayerFriendProfile = {
  id: 'friend-id',
  name: 'Agumon',
  experience: 1,
  dailyStreaks: {
    captures: { lastDate: '2026-12-31', days: 1 },
    accessPoints: { lastDate: '2026-12-31', days: 1 }
  },
  availableGifts: 1,
  giftStatus: 'none'
}

const meta = {
  title: 'Components/molecules/FriendProfileActions',
  component: FriendProfileActions,
  tags: ['autodocs']
} satisfies Meta<typeof FriendProfileActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    friendshipId: 'friendship-id',
    profile,
    isGiftBusy: false,
    sendGift: async () => ({}),
    openGift: async () => ({})
  }
}

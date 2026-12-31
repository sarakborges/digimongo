import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendProfileActions } from '@/Components/molecules/FriendProfileActions'
import type { FriendProfileActionsProps } from '@/Components/molecules/FriendProfileActions/FriendProfileActions.type'

const actionsProps = {
  friend: {
    id: 'friend-id',
    friendshipId: 'friendship-id',
    name: 'Agumon',
    friendCode: '123456789012',
    pendingGiftReceivedAt: null,
    pendingGiftSentAt: null
  },
  onBack: () => undefined,
  profileState: {
    profile: {
      id: 'friend-id',
      name: 'Agumon',
      experience: 1,
      dailyStreaks: {
        captures: { lastDate: '2026-12-31', days: 1 },
        accessPoints: { lastDate: '2026-12-31', days: 1 }
      },
      availableGifts: 1,
      giftStatus: 'none'
    },
    isBusy: false,
    sendGift: async () => ({}),
    openGift: async () => ({})
  }
} satisfies FriendProfileActionsProps

const meta = {
  title: 'Components/molecules/FriendProfileActions',
  component: FriendProfileActions,
  tags: ['autodocs']
} satisfies Meta<typeof FriendProfileActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: actionsProps }

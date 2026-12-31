import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendProfileActions } from '@/Components/Main/Game/FriendProfileActions'
import type { FriendProfileActionsProps } from '@/Components/Main/Game/FriendProfileActions/FriendProfileActions.type'

const actionsProps = {
  friend: {
    id: 'sample-id',
    friendshipId: 'Sample value',
    name: 'Agumon',
    friendCode: '123456789012',
    pendingGiftReceivedAt: null,
    pendingGiftSentAt: null
  },
  onBack: () => undefined,
  profileState: {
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
  }
} as unknown as FriendProfileActionsProps

const meta = {
  title:
    'Components/Main/Game/FriendProfileActions/FriendProfileActions',
  component: FriendProfileActions,
  tags: ['autodocs']
} satisfies Meta<typeof FriendProfileActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: actionsProps }

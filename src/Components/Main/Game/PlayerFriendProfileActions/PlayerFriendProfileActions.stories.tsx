import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlayerFriendProfileActions } from '@/Components/Main/Game/PlayerFriendProfileActions'
import type { PlayerFriendProfileActionsProps } from '@/Components/Main/Game/PlayerFriendProfileActions/PlayerFriendProfileActions.type'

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
} as unknown as PlayerFriendProfileActionsProps

const meta = {
  title:
    'Components/Main/Game/PlayerFriendProfileActions/PlayerFriendProfileActions',
  component: PlayerFriendProfileActions,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendProfileActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: actionsProps }

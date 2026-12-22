import type { ComponentProps } from 'react'

import type { GameNotification } from '../../../../Types'
import { PlayerFriendProfileActions } from './PlayerFriendProfileActions.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerFriendProfileActions/PlayerFriendProfileActions',
  component: PlayerFriendProfileActions,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendProfileActions>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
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
    isLoading: false,
    isBusy: false,
    onSendGift: async () => undefined,
    onOpenGift: async () => undefined,
    notifyGameEvent: (_notification: GameNotification) => undefined,
    friendshipId: 'Sample value',
    onRemoveFriend: async () => true,
    onBack: () => undefined
  } as unknown as ComponentProps<typeof PlayerFriendProfileActions>
}

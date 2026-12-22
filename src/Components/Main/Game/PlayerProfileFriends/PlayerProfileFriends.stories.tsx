import type { ComponentProps } from 'react'

import { PlayerProfileFriends } from './PlayerProfileFriends.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileFriends/PlayerProfileFriends',
  component: PlayerProfileFriends,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileFriends>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    notifyGameEvent: () => undefined,
    selectedFriend: {
      id: 'sample-id',
      friendshipId: 'Sample value',
      name: 'Agumon',
      friendCode: '123456789012',
      pendingGiftReceivedAt: null,
      pendingGiftSentAt: null
    },
    onSelectFriend: () => undefined,
    onBoundarySwipe: () => undefined,
    friendSortDirection: 'ascending',
    isFriendsTabActive: true,
    onSortControlVisibilityChange: () => undefined
  } as unknown as ComponentProps<typeof PlayerProfileFriends>
}

import type { ComponentProps } from 'react'

import { PlayerProfileFriendsTabs } from './PlayerProfileFriendsTabs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerProfileFriendsTabs/PlayerProfileFriendsTabs',
  component: PlayerProfileFriendsTabs,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileFriendsTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    disabled: false,
    notifyGameEvent: () => undefined,
    onSelectFriend: () => undefined,
    onAddFriend: async () => true,
    onAcceptRequest: async () => undefined,
    onRejectRequest: async () => undefined,
    onCancelRequest: async () => undefined,
    onBoundarySwipe: () => undefined,
    friendSortDirection: 'ascending',
    isFriendsTabActive: true,
    onSortControlVisibilityChange: () => undefined
  } as unknown as ComponentProps<typeof PlayerProfileFriendsTabs>
}

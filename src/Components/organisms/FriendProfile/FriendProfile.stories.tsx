import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendProfile } from '@/Components/organisms/FriendProfile'

const meta = {
  title: 'Components/organisms/FriendProfile',
  component: FriendProfile,
  tags: ['autodocs']
} satisfies Meta<typeof FriendProfile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    friend: {
      id: 'sample-id',
      friendshipId: 'friendship-id',
      name: 'Agumon',
      friendCode: '123456789012',
      pendingGiftReceivedAt: null,
      pendingGiftSentAt: null
    },
    onBack: () => undefined
  }
}

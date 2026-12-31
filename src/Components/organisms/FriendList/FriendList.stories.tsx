import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendList } from '@/Components/organisms/FriendList'

const meta = {
  title: 'Components/organisms/FriendList',
  component: FriendList,
  tags: ['autodocs']
} satisfies Meta<typeof FriendList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    friends: [
      {
        id: 'sample-id',
        friendshipId: 'friendship-id',
        name: 'Agumon',
        friendCode: '123456789012',
        pendingGiftReceivedAt: null,
        pendingGiftSentAt: null
      }
    ],
    sortDirection: 'ascending',
    sortMethod: 'name',
    onSelect: () => undefined
  }
}

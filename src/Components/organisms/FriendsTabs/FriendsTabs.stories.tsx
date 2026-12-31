import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendsTabs } from '@/Components/organisms/FriendsTabs'

const meta = {
  title: 'Components/organisms/FriendsTabs',
  component: FriendsTabs,
  tags: ['autodocs']
} satisfies Meta<typeof FriendsTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onSelectFriend: () => undefined,
    onBoundarySwipe: () => false,
    friendSortMethod: 'name',
    friendSortDirection: 'ascending',
    onSortControlVisibilityChange: () => undefined
  }
}

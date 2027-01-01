import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendList } from '@/Components/organisms/FriendList/Index'

const meta = {
  title: 'Components/organisms/FriendList',
  component: FriendList,
  tags: ['autodocs']
} satisfies Meta<typeof FriendList>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

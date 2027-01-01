import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendSortButton } from '@/Components/organisms/FriendSortButton/Index'

const meta = {
  title: 'Components/organisms/FriendSortButton',
  component: FriendSortButton,
  tags: ['autodocs']
} satisfies Meta<typeof FriendSortButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

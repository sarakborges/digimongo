import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendAdd } from '@/Components/organisms/FriendAdd/Index'

const meta = {
  title: 'Components/organisms/FriendAdd',
  component: FriendAdd,
  tags: ['autodocs']
} satisfies Meta<typeof FriendAdd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

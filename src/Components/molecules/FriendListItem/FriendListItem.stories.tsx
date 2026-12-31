import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendListItem } from '@/Components/molecules/FriendListItem'

const meta = {
  title: 'Components/molecules/FriendListItem',
  component: FriendListItem,
  tags: ['autodocs']
} satisfies Meta<typeof FriendListItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    friendCode: '123456789012',
    onClick: () => undefined
  }
}

export const WithActions: Story = {
  args: {
    name: 'Gabumon',
    friendCode: '987654321098',
    onClick: () => undefined,
    actions: 'Gift pending'
  }
}

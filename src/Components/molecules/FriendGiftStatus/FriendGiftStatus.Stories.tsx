import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendGiftStatus } from '@/Components/molecules/FriendGiftStatus/Index'

const meta = {
  title: 'Components/molecules/FriendGiftStatus',
  component: FriendGiftStatus,
  tags: ['autodocs']
} satisfies Meta<typeof FriendGiftStatus>

export default meta
type Story = StoryObj<typeof meta>

export const NoPendingGift: Story = {
  args: {
    receivedAt: null,
    sentAt: null
  }
}

export const GiftReceived: Story = {
  args: {
    receivedAt: '2026-12-31T12:00:00.000Z',
    sentAt: null
  }
}

export const GiftSent: Story = {
  args: {
    receivedAt: null,
    sentAt: '2026-12-31T12:00:00.000Z'
  }
}

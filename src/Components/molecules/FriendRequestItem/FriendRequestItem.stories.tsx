import { FriendRequestItem } from './FriendRequestItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/FriendRequestItem/FriendRequestItem',
  component: FriendRequestItem,
  tags: ['autodocs']
} satisfies Meta<typeof FriendRequestItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    request: {
      id: 'sample-id',
      name: 'Agumon',
      friendCode: '123456789012',
      createdAt: '2026-01-01T12:00:00.000Z'
    },
    mode: 'sent'
  }
}

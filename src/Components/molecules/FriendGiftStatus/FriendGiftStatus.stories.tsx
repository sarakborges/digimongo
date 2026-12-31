import type { ComponentProps } from 'react'

import { FriendGiftStatus } from './FriendGiftStatus.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/FriendGiftStatus/FriendGiftStatus',
  component: FriendGiftStatus,
  tags: ['autodocs']
} satisfies Meta<typeof FriendGiftStatus>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    receivedAt: null,
    sentAt: null
  } as unknown as ComponentProps<typeof FriendGiftStatus>
}

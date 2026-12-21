import type { ComponentProps } from 'react'

import { PlayerFriendGiftStatus } from './PlayerFriendGiftStatus.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendGiftStatus/PlayerFriendGiftStatus',
  component: PlayerFriendGiftStatus,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendGiftStatus>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    receivedAt: null,
    sentAt: null
  } as unknown as ComponentProps<typeof PlayerFriendGiftStatus>
}

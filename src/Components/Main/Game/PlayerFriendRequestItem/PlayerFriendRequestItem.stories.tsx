import type { ComponentProps } from 'react'

import { PlayerFriendRequestItem } from './PlayerFriendRequestItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendRequestItem/PlayerFriendRequestItem',
  component: PlayerFriendRequestItem,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendRequestItem>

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
    mode: 'sent',
    disabled: false,
    onAccept: () => undefined,
    onReject: () => undefined,
    onCancel: () => undefined
  } as unknown as ComponentProps<typeof PlayerFriendRequestItem>
}

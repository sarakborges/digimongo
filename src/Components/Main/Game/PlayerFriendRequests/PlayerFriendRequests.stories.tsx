import type { ComponentProps } from 'react'

import { PlayerFriendRequests } from './PlayerFriendRequests.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests',
  component: PlayerFriendRequests,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendRequests>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    sent: [
      {
        id: 'sample-id',
        name: 'Agumon',
        friendCode: '123456789012',
        createdAt: '2026-01-01T12:00:00.000Z'
      }
    ],
    received: [
      {
        id: 'sample-id',
        name: 'Agumon',
        friendCode: '123456789012',
        createdAt: '2026-01-01T12:00:00.000Z'
      }
    ],
    disabled: false,
    onAccept: () => undefined,
    onReject: () => undefined,
    onCancel: () => undefined
  } as unknown as ComponentProps<typeof PlayerFriendRequests>
}

import type { ComponentProps } from 'react'

import { PlayerFriendListItem } from './PlayerFriendListItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendListItem/PlayerFriendListItem',
  component: PlayerFriendListItem,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendListItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    friendCode: '123456789012',
    ariaLabel: 'Open Agumon',
    onClick: () => undefined
  } as unknown as ComponentProps<typeof PlayerFriendListItem>
}

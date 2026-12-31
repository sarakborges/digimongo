import type { ComponentProps } from 'react'

import { FriendListItem } from './FriendListItem.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/FriendListItem/FriendListItem',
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
  } as unknown as ComponentProps<typeof FriendListItem>
}

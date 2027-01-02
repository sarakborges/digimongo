import { FriendList } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/FriendList',
  component: FriendList,
  tags: ['autodocs']
} satisfies Meta<typeof FriendList>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

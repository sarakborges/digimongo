import { FriendAdd } from './FriendAdd.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/FriendAdd/FriendAdd',
  component: FriendAdd,
  tags: ['autodocs']
} satisfies Meta<typeof FriendAdd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

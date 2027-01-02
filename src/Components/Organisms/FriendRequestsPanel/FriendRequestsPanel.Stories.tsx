import { FriendRequestsPanel } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/FriendRequestsPanel',
  component: FriendRequestsPanel,
  tags: ['autodocs']
} satisfies Meta<typeof FriendRequestsPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

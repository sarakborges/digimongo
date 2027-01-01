import type { Meta, StoryObj } from '@storybook/react-vite'

import { FriendRequestsSection } from '@/Components/molecules/FriendRequestsSection/Index'

const meta = {
  title: 'Components/molecules/FriendRequestsSection',
  component: FriendRequestsSection,
  tags: ['autodocs']
} satisfies Meta<typeof FriendRequestsSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { mode: 'sent' }
}

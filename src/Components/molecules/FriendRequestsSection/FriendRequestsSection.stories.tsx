import { FriendRequestsSection } from './FriendRequestsSection.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/molecules/FriendRequestsSection/FriendRequestsSection',
  component: FriendRequestsSection,
  tags: ['autodocs']
} satisfies Meta<typeof FriendRequestsSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { mode: 'sent' }
}

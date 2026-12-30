import { PlayerFriendRequestsPage } from './PlayerFriendRequestsPage.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/PlayerFriendRequestsPage/PlayerFriendRequestsPage',
  component: PlayerFriendRequestsPage,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendRequestsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { mode: 'sent' }
}

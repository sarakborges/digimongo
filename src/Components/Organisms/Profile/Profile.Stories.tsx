import { Profile } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlayerProfileStoryProvider } from '../../../../.storybook/PlayerProfileStoryProvider'

const meta = {
  title: 'Components/organisms/Profile',
  component: Profile,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerProfileStoryProvider>
        <Story />
      </PlayerProfileStoryProvider>
    )
  ]
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

export const CurrentPlayer: Story = {}

export const Friend: Story = {
  args: {
    friend: {
      id: 'sample-id',
      friendshipId: 'friendship-id',
      name: 'Agumon',
      friendCode: '123456789012',
      pendingGiftReceivedAt: null,
      pendingGiftSentAt: null
    }
  }
}

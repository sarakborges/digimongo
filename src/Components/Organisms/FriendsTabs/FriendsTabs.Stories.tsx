import { PlayerProfileStoryProvider } from '../../../../.storybook/PlayerProfileStoryProvider'
import { FriendsTabs } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/FriendsTabs',
  component: FriendsTabs,
  tags: ['autodocs']
} satisfies Meta<typeof FriendsTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: {
    onBoundarySwipe: () => false
  }
}

export const WithFriends: Story = {
  args: {
    onBoundarySwipe: () => false
  },
  decorators: [
    (Story) => (
      <PlayerProfileStoryProvider>
        <Story />
      </PlayerProfileStoryProvider>
    )
  ]
}

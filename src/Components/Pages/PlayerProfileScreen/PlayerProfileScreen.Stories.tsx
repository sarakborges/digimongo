import { PlayerProfileStoryProvider } from '../../../../.storybook/PlayerProfileStoryProvider'
import { PlayerProfileScreen } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/PlayerProfileScreen',
  component: PlayerProfileScreen,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerProfileStoryProvider>
        <Story />
      </PlayerProfileStoryProvider>
    )
  ]
} satisfies Meta<typeof PlayerProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

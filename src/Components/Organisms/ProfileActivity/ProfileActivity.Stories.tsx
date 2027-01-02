import { ProfileActivity } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlayerProfileStoryProvider } from '../../../../.storybook/PlayerProfileStoryProvider'

const meta = {
  title: 'Components/organisms/ProfileActivity',
  component: ProfileActivity,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <PlayerProfileStoryProvider>
        <Story />
      </PlayerProfileStoryProvider>
    )
  ]
} satisfies Meta<typeof ProfileActivity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

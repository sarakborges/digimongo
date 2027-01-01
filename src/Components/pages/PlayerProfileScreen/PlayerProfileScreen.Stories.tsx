import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlayerProfileScreen } from '@/Components/pages/PlayerProfileScreen/Index'

const meta = {
  title: 'Components/pages/PlayerProfileScreen',
  component: PlayerProfileScreen,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

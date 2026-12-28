import { PlayerProfileMeTab } from './PlayerProfileMeTab.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileMeTab/PlayerProfileMeTab',
  component: PlayerProfileMeTab,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileMeTab>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

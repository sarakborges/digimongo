import { PlayerFriendAdd } from './PlayerFriendAdd.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendAdd/PlayerFriendAdd',
  component: PlayerFriendAdd,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendAdd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

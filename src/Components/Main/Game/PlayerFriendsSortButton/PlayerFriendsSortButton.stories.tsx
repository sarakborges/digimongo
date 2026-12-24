import { PlayerFriendsSortButton } from './PlayerFriendsSortButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendsSortButton/PlayerFriendsSortButton',
  component: PlayerFriendsSortButton,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendsSortButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    sortDirection: 'ascending',
    onToggle: () => undefined
  }
}

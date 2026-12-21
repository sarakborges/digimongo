import { PlayerFriendsListSortButton } from './PlayerFriendsListSortButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendsListSortButton',
  component: PlayerFriendsListSortButton,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendsListSortButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    sortDirection: 'ascending',
    onToggle: () => undefined
  }
}

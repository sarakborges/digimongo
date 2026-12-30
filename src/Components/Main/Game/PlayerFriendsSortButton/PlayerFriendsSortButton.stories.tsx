import { PlayerFriendsSortButton } from './PlayerFriendsSortButton.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerFriendsSortButton',
  component: PlayerFriendsSortButton,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendsSortButton>

export default meta
type Story = StoryObj<typeof meta>

export const ByName: Story = {
  args: {
    sortMethod: 'name',
    sortDirection: 'ascending',
    onSortChange: () => undefined
  }
}

export const ByFriendCode: Story = {
  args: {
    sortMethod: 'friendCode',
    sortDirection: 'descending',
    onSortChange: () => undefined
  }
}

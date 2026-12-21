import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlayerFriendsListControls } from './PlayerFriendsListControls.component'

const meta = {
  title: 'Components/Main/Game/PlayerFriendsListControls',
  component: PlayerFriendsListControls,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerFriendsListControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    searchTerm: '',
    sortDirection: 'ascending',
    onSearchChange: () => undefined,
    onSortDirectionChange: () => undefined
  }
}

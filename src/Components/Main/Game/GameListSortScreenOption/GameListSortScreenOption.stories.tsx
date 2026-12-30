import { GameListSortScreenOption } from './GameListSortScreenOption.component'
import type { GameListSortOption } from '../GameListSortScreen/GameListSortScreen.type'
import type { Meta, StoryObj } from '@storybook/react-vite'

const option: GameListSortOption<'name'> = {
  value: 'name',
  label: 'Name',
  icon: 'A–Z'
}

const meta = {
  title: 'Game/GameListSortScreenOption',
  component: GameListSortScreenOption,
  tags: ['autodocs']
} satisfies Meta<typeof GameListSortScreenOption>

export default meta
type Story = StoryObj<typeof meta>

export const ActiveAscending: Story = {
  args: {
    option,
    active: true,
    sortDirection: 'ascending',
    onSelect: () => undefined
  }
}

export const InactiveDescending: Story = {
  args: {
    option,
    active: false,
    sortDirection: 'descending',
    onSelect: () => undefined
  }
}

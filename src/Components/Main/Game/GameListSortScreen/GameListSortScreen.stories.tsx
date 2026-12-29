import { GameListSortScreen } from './GameListSortScreen.component'
import type { GameListSortOption } from './GameListSortScreen.type'
import type { Meta, StoryObj } from '@storybook/react-vite'

const sortOptions: GameListSortOption<'name' | 'quantity'>[] = [
  { value: 'name', label: 'Name', icon: 'A–Z' },
  { value: 'quantity', label: 'Quantity', icon: '123' }
]

const meta = {
  title: 'Game/GameListSortScreen',
  component: GameListSortScreen,
  tags: ['autodocs']
} satisfies Meta<typeof GameListSortScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    sortValue: 'name',
    sortDirection: 'ascending',
    sortOptions,
    sortMenuLabel: 'Sort items',
    onSortChange: () => undefined
  }
}

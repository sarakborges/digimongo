import { ListSortOption } from './ListSortOption.Component'
import type { ListSortOption as ListSortOptionType } from '../GameListSortScreen/GameListSortScreen.Type'
import type { Meta, StoryObj } from '@storybook/react-vite'

const option: ListSortOptionType<'name'> = {
  value: 'name',
  label: 'Name',
  icon: 'A–Z'
}

const meta = {
  title: 'Game/ListSortOption',
  component: ListSortOption,
  tags: ['autodocs']
} satisfies Meta<typeof ListSortOption>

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

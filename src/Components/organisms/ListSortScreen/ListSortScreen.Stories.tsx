import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.Type'
import { ListSortScreen } from '@/Components/organisms/ListSortScreen/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const sortOptions: ListSortOption<'name' | 'quantity'>[] = [
  { value: 'name', label: 'Name', icon: 'A–Z' },
  { value: 'quantity', label: 'Quantity', icon: '123' }
]

const meta = {
  title: 'Components/organisms/ListSortScreen',
  component: ListSortScreen,
  tags: ['autodocs']
} satisfies Meta<typeof ListSortScreen>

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

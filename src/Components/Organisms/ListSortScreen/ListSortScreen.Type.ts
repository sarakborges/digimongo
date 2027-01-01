import type { ListSortOption } from '@/Components/Molecules/ListSortOption/ListSortOption.Type'

export type ListSortScreenProps<Value extends string = string> = {
  sortValue: Value
  sortDirection: 'ascending' | 'descending'
  sortOptions: ListSortOption<Value>[]
  sortMenuLabel?: string
  onSortChange: (value: Value) => void
}

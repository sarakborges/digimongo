import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.Type'

export type ListSortScreenProps<Value extends string = string> = {
  sortValue: Value
  sortDirection: 'ascending' | 'descending'
  sortOptions: ListSortOption<Value>[]
  sortMenuLabel?: string
  onSortChange: (value: Value) => void
}

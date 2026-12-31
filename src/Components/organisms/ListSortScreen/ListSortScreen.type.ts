import type { ListSortOption } from '@/Components/molecules/ListSortOption/ListSortOption.type'

export type ListSortScreenProps<Value extends string = string> = {
  sortValue: Value
  sortDirection: 'ascending' | 'descending'
  sortOptions: ListSortOption<Value>[]
  sortMenuLabel?: string
  sortButtonLabel?: string
  onSortChange: (value: Value) => void
}

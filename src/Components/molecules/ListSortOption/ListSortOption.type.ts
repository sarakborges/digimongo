import type { ListSortOption } from '../GameListSortScreen/GameListSortScreen.type'

export type ListSortOptionProps<Value extends string = string> = {
  option: ListSortOption<Value>
  active: boolean
  sortDirection: 'ascending' | 'descending'
  onSelect: (value: Value) => void
}

import type { GameListSortOption } from '../GameListSortScreen'

export type GameListControlsProps<Value extends string = string> = {
  format: 'table' | 'list'
  sortValue: Value
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption<Value>[]
  sortMenuLabel: string
  defaultSortLabel: string
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (value: Value) => void
}

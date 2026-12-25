import type { GameListSortOption } from '../GameListSortScreen/GameListSortScreen.type'

export type GameListSortScreenOptionProps<Value extends string = string> = {
  option: GameListSortOption<Value>
  active: boolean
  sortDirection: 'ascending' | 'descending'
  directionLabel: string
  onSelect: (value: Value) => void
}

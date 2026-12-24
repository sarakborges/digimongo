import type { GameListSortOption } from '../GameListSortScreen/GameListSortScreen.type'

export type GameListSortScreenOptionProps = {
  option: GameListSortOption
  active: boolean
  sortDirection: 'ascending' | 'descending'
  directionLabel: string
  onSelect: (value: string) => void
}

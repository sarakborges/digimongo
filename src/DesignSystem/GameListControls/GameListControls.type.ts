import type { GameListSortOption } from '../../Components/Main/Game/GameListSortScreen'

export type GameListControlsProps = {
  format: 'table' | 'list'
  sortValue: string
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption[]
  sortMenuLabel: string
  viewButtonLabel: string
  sortButtonLabel: string
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (value: string) => void
}

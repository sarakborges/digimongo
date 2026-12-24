import type { GameListSortOption } from '../GameListSortScreen'

type GameListControlsSortProps = {
  sortValue: string
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption[]
  sortMenuLabel: string
  sortButtonLabel: string
  onSortChange: (value: string) => void
}

export type GameListControlsProps = GameListControlsSortProps &
  (
    | {
        format: 'table' | 'list'
        viewButtonLabel: string
        onFormatChange: (format: 'table' | 'list') => void
      }
    | {
        format?: never
        viewButtonLabel?: never
        onFormatChange?: never
      }
  )

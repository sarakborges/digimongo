import type { ReactNode } from 'react'

export type GameListSortOption = {
  value: string
  label: string
  icon: ReactNode
}

export type GameListSortScreenProps = {
  sortValue: string
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption[]
  sortMenuLabel: string
  sortButtonLabel: string
  onSortChange: (value: string) => void
}

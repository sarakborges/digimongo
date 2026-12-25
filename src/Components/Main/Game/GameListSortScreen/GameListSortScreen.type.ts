import type { ReactNode } from 'react'

export type GameListSortOption<Value extends string = string> = {
  value: Value
  label: string
  icon: ReactNode
}

export type GameListSortScreenProps<Value extends string = string> = {
  sortValue: Value
  sortDirection: 'ascending' | 'descending'
  sortOptions: GameListSortOption<Value>[]
  sortMenuLabel: string
  sortButtonLabel: string
  directionLabel: string
  onSortChange: (value: Value) => void
}

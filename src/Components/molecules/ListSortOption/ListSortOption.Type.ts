import type { ReactNode } from 'react'

export type ListSortOption<Value extends string = string> = {
  value: Value
  label: string
  icon: ReactNode
}

export type ListSortOptionProps<Value extends string = string> = {
  option: ListSortOption<Value>
  active: boolean
  sortDirection: 'ascending' | 'descending'
  onSelect: (value: Value) => void
}

import type { ReactNode } from 'react'

import type { SortedItemGroup } from '@/Helpers/Systems/Sorting/groupSortedItems.helper'

export type GameDataViewItemPresentation = {
  visual: ReactNode
  title: ReactNode
  meta?: ReactNode
  description?: ReactNode
  ariaLabel: string
}

export type GameDataViewProps<Item extends { id: string | number }> = {
  groups: readonly SortedItemGroup<Item>[]
  displayFormat: 'table' | 'list'
  getPresentation: (item: Item) => GameDataViewItemPresentation
  onSelect: (item: Item) => void
}

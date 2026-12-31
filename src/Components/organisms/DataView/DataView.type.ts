import type { ReactNode } from 'react'

import type { SortedItemGroup } from '@/Helpers/Systems/Sorting/groupSortedItems.helper'

export type DataViewItemPresentation = {
  visual: ReactNode
  title: ReactNode
  meta?: ReactNode
  description?: ReactNode
}

export type DataViewProps<Item extends { id: string | number }> = {
  groups: readonly SortedItemGroup<Item>[]
  displayFormat: 'table' | 'list'
  getPresentation: (item: Item) => DataViewItemPresentation
  onSelect: (item: Item) => void
}

import type { ReactNode } from 'react'

import type { CatalogItem, ItemCategory, SortDirection } from '../../../Types'

export type InventoryScreenTab = 'items' | 'resources'
export type InventorySortMethod = 'name' | 'quantity'
export type InventorySortDirection = SortDirection
export type InventorySortComparator = (
  first: OwnedCatalogItem,
  second: OwnedCatalogItem
) => number

export type OwnedCatalogItem = CatalogItem & {
  quantity: number
  icon?: ReactNode
  artwork?: string
}

export type InventoryCategoryGroup = {
  category: ItemCategory
  items: OwnedCatalogItem[]
}

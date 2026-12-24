import type { ReactNode } from 'react'

import type { CatalogItem } from '../../../../Types'

export type OwnedCatalogItem = CatalogItem & {
  quantity: number
  icon?: ReactNode
}

export type InventoryItemProps = {
  item: OwnedCatalogItem
  displayFormat: 'table' | 'list'
}

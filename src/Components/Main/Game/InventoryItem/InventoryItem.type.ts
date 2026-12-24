import type { ReactNode } from 'react'

import type { CatalogItem } from '../../../../Types'

export type InventoryItemProps = {
  item: CatalogItem & { quantity: number; icon?: ReactNode }
  displayFormat: 'table' | 'list'
}

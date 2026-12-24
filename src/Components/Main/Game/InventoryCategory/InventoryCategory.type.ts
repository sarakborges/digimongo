import type { ItemCategory } from '../../../../Types'
import type { OwnedCatalogItem } from '../InventoryItem'

export type InventoryCategoryProps = {
  category: ItemCategory
  items: OwnedCatalogItem[]
  displayFormat: 'table' | 'list'
}

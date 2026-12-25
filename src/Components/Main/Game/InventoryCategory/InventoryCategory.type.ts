import type { ItemCategory } from '../../../../Types'

import type { OwnedCatalogItem } from '../../../../Helpers/Systems/Inventory'

export type InventoryCategoryProps = {
  category: ItemCategory
  items: OwnedCatalogItem[]
  displayFormat: 'table' | 'list'
}

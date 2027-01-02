import type { ItemCategory } from '@/Types/Index'

import type { OwnedCatalogItem } from '@/Helpers/Systems/Inventory/Index'

export type InventoryCategoryProps = {
  category: ItemCategory
  items: OwnedCatalogItem[]
}

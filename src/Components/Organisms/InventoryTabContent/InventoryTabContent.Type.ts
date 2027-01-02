import type { InventoryCategoryGroup } from '@/Helpers/Systems/Inventory/Index'

export type InventoryTabContentProps = {
  categories: InventoryCategoryGroup[]
  isUnavailable?: boolean
}

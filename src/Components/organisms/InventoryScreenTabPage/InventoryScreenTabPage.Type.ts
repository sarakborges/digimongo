import type { InventoryCategoryGroup } from '@/Helpers/Systems/Inventory'

export type InventoryScreenTabPageProps = {
  categories: InventoryCategoryGroup[]
  displayFormat: 'table' | 'list'
}

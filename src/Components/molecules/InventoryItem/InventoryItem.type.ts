import type { OwnedCatalogItem } from '@/Helpers/Systems/Inventory'

export type InventoryItemProps = {
  item: OwnedCatalogItem
  displayFormat: 'table' | 'list'
}

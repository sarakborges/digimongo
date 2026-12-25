import type { OwnedCatalogItem } from '../../../../Helpers/Systems/Inventory/Inventory.type'

export type InventoryItemProps = {
  item: OwnedCatalogItem
  displayFormat: 'table' | 'list'
}

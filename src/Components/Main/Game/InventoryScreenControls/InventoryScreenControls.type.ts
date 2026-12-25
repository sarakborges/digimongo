import type {
  InventorySortDirection,
  InventorySortMethod
} from '../../../../Helpers/Systems/Inventory'

export type InventoryScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: InventorySortMethod
  sortDirection: InventorySortDirection
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: InventorySortMethod) => void
}

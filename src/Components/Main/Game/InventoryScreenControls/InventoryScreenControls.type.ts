export type InventorySortMethod = 'name' | 'quantity'

export type InventoryScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: InventorySortMethod
  sortDirection: 'ascending' | 'descending'
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: InventorySortMethod) => void
}

export type InventoryScreenControlsProps = {
  format: 'table' | 'list'
  sortMethod: string
  sortDirection: 'ascending' | 'descending'
  onFormatChange: (format: 'table' | 'list') => void
  onSortChange: (method: string) => void
}

import '@/DesignSystem/DataGrid/DataGrid.style.css'
import type { DataGridProps } from '@/DesignSystem/DataGrid/DataGrid.type'

export function DataGrid<Item>({
  items,
  getKey,
  renderItem
}: DataGridProps<Item>) {
  return (
    <div className="data-grid" role="list">
      {items.map((item) => (
        <div className="data-grid-item" key={getKey(item)} role="listitem">
          {renderItem(item)}
        </div>
      ))}
    </div>
  )
}

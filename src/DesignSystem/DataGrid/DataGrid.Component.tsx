import type { DataGridProps } from './DataGrid.Type'

import './DataGrid.Style.css'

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

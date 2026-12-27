import type { GameDataTableProps } from '@/DesignSystem/GameDataTable/GameDataTable.type'

import '@/DesignSystem/GameDataTable/GameDataTable.style.css'

export function GameDataTable<Item>({
  items,
  getKey,
  renderItem
}: GameDataTableProps<Item>) {
  return (
    <div className="game-data-table" role="list">
      {items.map((item) => (
        <div
          className="game-data-table-item"
          key={getKey(item)}
          role="listitem"
        >
          {renderItem(item)}
        </div>
      ))}
    </div>
  )
}

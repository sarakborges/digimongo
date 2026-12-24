import type { GameDataTableProps } from './GameDataTable.type'

import './GameDataTable.style.css'

export function GameDataTable<Item>({
  items,
  getKey,
  renderItem,
  className
}: GameDataTableProps<Item>) {
  return (
    <div
      className={['game-data-table', className].filter(Boolean).join(' ')}
      role="list"
    >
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

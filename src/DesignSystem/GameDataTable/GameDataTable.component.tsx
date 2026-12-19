import type { ReactNode } from 'react'

import './GameDataTable.style.css'

type GameDataTableProps<Item> = {
  items: readonly Item[]
  getKey: (item: Item) => string | number
  renderItem: (item: Item) => ReactNode
  className?: string
}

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

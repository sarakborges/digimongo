import type { CSSProperties, ReactNode } from 'react'

import './GameDataTable.style.css'

type GameDataTableProps<Item> = {
  items: readonly Item[]
  getKey: (item: Item) => string | number
  renderItem: (item: Item) => ReactNode
  columns?: 2 | 3
  gap?: number
  className?: string
}

type GameDataTableStyle = CSSProperties & {
  '--game-data-table-columns': 2 | 3
  '--game-data-table-gap': string
}

export function GameDataTable<Item>({
  items,
  getKey,
  renderItem,
  columns = 3,
  gap = 12,
  className
}: GameDataTableProps<Item>) {
  const style: GameDataTableStyle = {
    '--game-data-table-columns': columns,
    '--game-data-table-gap': `${gap}px`
  }

  return (
    <div
      className={['game-data-table', className].filter(Boolean).join(' ')}
      style={style}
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

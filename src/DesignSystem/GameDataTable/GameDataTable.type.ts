import type { ReactNode } from 'react'

export type GameDataTableProps<Item> = {
  items: readonly Item[]
  getKey: (item: Item) => string | number
  renderItem: (item: Item) => ReactNode
  className?: string
}

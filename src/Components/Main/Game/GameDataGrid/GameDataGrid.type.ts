import type { ReactNode } from 'react'

export type GameDataGridProps<Item> = {
  items: readonly Item[]
  getGroupLabel: (item: Item) => string
  getKey: (item: Item) => string | number
  renderItem: (item: Item) => ReactNode
}

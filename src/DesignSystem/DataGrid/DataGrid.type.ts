import type { ReactNode } from 'react'

export type DataGridProps<Item> = {
  items: readonly Item[]
  getKey: (item: Item) => string | number
  renderItem: (item: Item) => ReactNode
}

import type { ReactNode } from 'react'

export type GroupedListProps<Item> = {
  groups: readonly {
    label: string
    items: readonly Item[]
  }[]
  renderItems: (items: readonly Item[]) => ReactNode
}

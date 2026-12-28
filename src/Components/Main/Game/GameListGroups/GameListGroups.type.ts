import type { ReactNode } from 'react'

export type GameListGroupsProps<Item> = {
  groups: readonly {
    label: string
    items: readonly Item[]
  }[]
  renderItems: (items: readonly Item[]) => ReactNode
}

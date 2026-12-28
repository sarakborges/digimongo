import type { ReactNode } from 'react'

export type GameDataViewItemPresentation = {
  visual: ReactNode
  title: ReactNode
  meta?: ReactNode
  description?: ReactNode
  ariaLabel: string
  metaPosition?: 'before-artwork' | 'after-title'
  artworkEffect?: 'none' | 'glow'
}

export type GameDataViewProps<Item> = {
  items: readonly Item[]
  displayFormat: 'table' | 'list'
  getGroupLabel: (item: Item) => string
  getKey: (item: Item) => string | number
  getPresentation: (item: Item) => GameDataViewItemPresentation
  onSelect: (item: Item) => void
  fill?: boolean
}

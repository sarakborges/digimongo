import type { ReactNode } from 'react'

export type GameDataTableEntryProps = {
  visual: ReactNode
  artwork?: string
  title: ReactNode
  meta?: ReactNode
  ariaLabel?: string
  onClick?: () => void
  metaPosition?: 'before-artwork' | 'after-title'
  artworkEffect?: 'none' | 'glow'
  variant?: 'digitama' | 'inventory'
}

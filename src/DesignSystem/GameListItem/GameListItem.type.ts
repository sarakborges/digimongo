import type { ReactNode } from 'react'

export type GameListItemProps = {
  leading?: ReactNode
  leadingSize?: 'icon' | 'artwork'
  density?: 'standard' | 'compact'
  content: ReactNode
  trailing?: ReactNode
  onClick?: () => void
}

import type { ReactNode } from 'react'

export type GameListItemProps = {
  leading?: ReactNode
  leadingSize?: 'artwork'
  density?: 'compact'
  content: ReactNode
  trailing?: ReactNode
  onClick?: () => void
}

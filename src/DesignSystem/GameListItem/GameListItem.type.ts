import type { ReactNode } from 'react'

export type GameListItemProps = {
  leading?: ReactNode
  leadingSize?: 'artwork'
  content: ReactNode
  trailing?: ReactNode
  onClick?: () => void
  variant?: 'training-resource'
}

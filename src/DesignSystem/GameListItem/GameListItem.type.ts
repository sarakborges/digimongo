import type { ReactNode } from 'react'

export type GameListItemProps = {
  leading?: ReactNode
  content: ReactNode
  trailing?: ReactNode
  onClick?: () => void
  variant?: 'inventory' | 'training-resource'
}

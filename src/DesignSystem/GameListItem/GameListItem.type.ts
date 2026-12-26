import type { ReactNode } from 'react'

export type GameListItemProps = {
  leading?: ReactNode
  leadingVariant?: 'player-avatar'
  title: ReactNode
  description?: ReactNode
  status?: ReactNode
  trailing?: ReactNode
  ariaLabel?: string
  onClick?: () => void
  disabled?: boolean
  variant?: 'inventory' | 'training-resource'
}

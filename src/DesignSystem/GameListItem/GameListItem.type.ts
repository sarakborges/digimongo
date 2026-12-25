import type { ReactNode } from 'react'

export type GameListItemProps = {
  children: ReactNode
  ariaLabel?: string
  onClick?: () => void
  disabled?: boolean
  variant?: 'inventory' | 'training-resource'
}

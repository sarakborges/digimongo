import type { ReactNode } from 'react'

export type GameListItemProps = {
  children: ReactNode
  className?: string
  ariaLabel?: string
  onClick?: () => void
  disabled?: boolean
}

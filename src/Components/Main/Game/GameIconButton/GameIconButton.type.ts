import type { ReactNode } from 'react'

export type GameIconButtonPlacement = 'main-menu' | 'quests' | 'inline'

export type GameIconButtonProps = {
  icon: ReactNode
  ariaLabel: string
  title?: string
  onClick: () => void
  placement: GameIconButtonPlacement
  stopPropagation?: boolean
}

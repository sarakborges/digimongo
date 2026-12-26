import type { ReactNode } from 'react'

export type GameScreenBottomControlProps = {
  icon: ReactNode
  ariaLabel: string
  title?: string
  onClick: () => void
}

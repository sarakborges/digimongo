import type { ReactNode } from 'react'

export type BottomScreenControlProps = {
  icon: ReactNode
  ariaLabel: string
  title?: string
  onClick: () => void
}

import type { ReactNode } from 'react'

export type GameDataTableEntryProps = {
  visual: ReactNode
  title: ReactNode
  meta?: ReactNode
  onClick?: () => void
  variant?: 'digitama' | 'inventory'
}

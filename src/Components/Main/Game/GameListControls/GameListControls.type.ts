import type { ReactNode } from 'react'

export type GameListControlsProps = {
  format: 'table' | 'list'
  onFormatChange: (format: 'table' | 'list') => void
  children: ReactNode
}

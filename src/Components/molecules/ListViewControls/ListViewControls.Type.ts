import type { ReactNode } from 'react'

export type ListViewControlsProps = {
  format: 'table' | 'list'
  onFormatChange: (format: 'table' | 'list') => void
  children: ReactNode
}

import type { ReactNode } from 'react'

export type DataGridEntryProps = {
  visual: ReactNode
  title: ReactNode
  meta?: ReactNode
  onClick?: () => void
}

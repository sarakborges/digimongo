import type { ReactNode } from 'react'

export type ListItemProps = {
  leading?: ReactNode
  density?: 'compact'
  content: ReactNode
  trailing?: ReactNode
  onClick?: () => void
}

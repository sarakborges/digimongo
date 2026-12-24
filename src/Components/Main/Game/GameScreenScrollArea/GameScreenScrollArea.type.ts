import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenScrollAreaProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  children: ReactNode
  className?: string
  gutter?: 'none' | 'compact' | 'medium' | 'wide'
  contentSpacing?: 'none' | 'screen'
}

import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenScrollAreaProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  children: ReactNode
  gutter?: 'none' | 'compact' | 'medium' | 'wide'
  contentSpacing?: 'none' | 'compact' | 'screen'
  contentGap?: 'relaxed'
  bottomPadding?: 'compact' | 'large' | 'controls'
}

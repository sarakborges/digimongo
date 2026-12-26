import type { HTMLAttributes, ReactNode } from 'react'

export type GameSurfaceCardProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'className'
> & {
  children: ReactNode
  variant: 'friend-code' | 'stat'
}

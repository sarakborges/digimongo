import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenScrollAreaProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  children: ReactNode
  gutter?: 'none' | 'compact' | 'medium' | 'wide'
  contentSpacing?: 'none' | 'screen'
  variant?:
    | 'collection-results'
    | 'friend-requests'
    | 'friends-list'
    | 'inventory-content'
    | 'player-friend-profile'
    | 'player-profile'
}

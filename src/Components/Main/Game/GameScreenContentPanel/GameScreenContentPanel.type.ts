import type { HTMLAttributes } from 'react'

export type GameScreenContentPanelProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  variant?:
    | 'capture-success'
    | 'detail-carousel'
    | 'loading'
    | 'centered'
    | 'friend-profile'
    | 'menu-options'
  animation?: 'slide-in'
}

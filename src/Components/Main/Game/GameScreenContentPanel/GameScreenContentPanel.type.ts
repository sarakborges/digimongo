import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenContentPanelProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  controls?: ReactNode
  controlsPlacement?: 'overlay'
  variant?:
    | 'capture-success'
    | 'detail-carousel'
    | 'loading'
    | 'centered'
    | 'menu-options'
  animation?: 'slide-in'
}

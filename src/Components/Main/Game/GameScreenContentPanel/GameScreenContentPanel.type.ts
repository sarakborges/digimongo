import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenContentPanelProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  controls?: ReactNode
  variant?: 'subtabs'
  controlsPlacement?: 'overlay'
  touchAction?: 'pan-y' | 'manipulation'
  enterAnimation?: 'slide-in-from-left' | 'slide-in-from-right'
}

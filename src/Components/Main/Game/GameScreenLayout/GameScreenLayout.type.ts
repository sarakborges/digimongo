import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenLayoutProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'className'
> & {
  children: ReactNode
  closeButton?: ReactNode
  tabs?: ReactNode
  controls?: ReactNode
  controlsAlignment?: 'end' | 'center'
  controlsPlacement?: 'flow' | 'overlay'
  enterAnimation?: 'fade' | 'slide-up'
  layer?: 'background' | 'default' | 'foreground' | 'overlay' | 'modal'
  spacing?: 'relaxed'
  topPadding?: 'none' | 'header'
  touchAction?: 'pan-y' | 'manipulation'
}

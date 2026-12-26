import type { HTMLAttributes, ReactNode } from 'react'

type GameScreenLayer =
  'background' | 'default' | 'foreground' | 'overlay' | 'dialog' | 'modal'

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
  controlsPadding?: 'action-safe-area'
  enterAnimation?: 'fade' | 'slide-up' | 'slide-up-large'
  exitAnimation?: 'fade'
  isExiting?: boolean
  alignItems?: 'center'
  contentAlignment?: 'center'
  contentGap?: 'normal'
  insets?: 'capture' | 'world-point' | 'dialog' | 'loading'
  layer?: GameScreenLayer
  spacing?: 'relaxed'
  topPadding?: 'none' | 'header'
  touchAction?: 'pan-y' | 'manipulation'
}

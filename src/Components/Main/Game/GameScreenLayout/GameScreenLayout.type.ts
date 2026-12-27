import type { HTMLAttributes, ReactNode } from 'react'

type GameScreenLayer =
  | 'background'
  | 'foreground'
  | 'overlay'
  | 'dialog'
  | 'modal'

export type GameScreenLayoutProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'className'
> & {
  children: ReactNode
  closeButton?: ReactNode
  tabs?: ReactNode
  controls?: ReactNode
  controlsPlacement?: 'overlay'
  enterAnimation?: 'fade' | 'slide-up'
  exitAnimation?: 'fade'
  isExiting?: boolean
  alignItems?: 'center'
  insets?: 'capture' | 'world-point' | 'dialog' | 'loading'
  layer?: GameScreenLayer
  touchAction?: 'pan-y' | 'manipulation'
}

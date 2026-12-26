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
  enterAnimation?: 'fade'
}

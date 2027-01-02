import type { HTMLAttributes, ReactNode } from 'react'

export type ScreenLayoutProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children' | 'className'
> & {
  children: ReactNode
  closeButton?: ReactNode
  tabs?: ReactNode
  controls?: ReactNode
}

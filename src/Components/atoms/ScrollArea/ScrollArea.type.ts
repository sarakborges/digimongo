import type { HTMLAttributes, ReactNode } from 'react'

export type ScrollAreaProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  children: ReactNode
}

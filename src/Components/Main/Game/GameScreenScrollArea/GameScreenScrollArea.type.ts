import type { HTMLAttributes, ReactNode } from 'react'

export type GameScreenScrollAreaProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  children: ReactNode
}

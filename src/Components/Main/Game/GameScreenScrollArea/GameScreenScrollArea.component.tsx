import type { HTMLAttributes, ReactNode } from 'react'

import './GameScreenScrollArea.style.css'

type GameScreenScrollAreaProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'className'
> & {
  children: ReactNode
  className?: string
  gutter?: 'none' | 'compact' | 'medium' | 'wide'
}

export function GameScreenScrollArea({
  children,
  className,
  gutter = 'wide',
  ...props
}: GameScreenScrollAreaProps) {
  return (
    <div
      {...props}
      className={[
        'game-screen-scroll-area',
        'game-screen-scroll-area-' + gutter,
        className
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}

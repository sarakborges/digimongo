import type { HTMLAttributes, ReactNode } from 'react'

import './GameScreenLayout.style.css'

type GameScreenLayoutProps = Omit<
  HTMLAttributes<HTMLElement>,
  'children'
> & {
  children: ReactNode
  closeButton?: ReactNode
  tabs?: ReactNode
  controls?: ReactNode
}

export function GameScreenLayout({
  children,
  closeButton,
  tabs,
  controls,
  className,
  ...attributes
}: GameScreenLayoutProps) {
  return (
    <section
      {...attributes}
      className={['game-screen-layout', className].filter(Boolean).join(' ')}
    >
      {closeButton}
      {tabs != null && (
        <div className="game-screen-layout-tabs">{tabs}</div>
      )}
      <div className="game-screen-layout-content">{children}</div>
      {controls != null && (
        <div className="game-screen-layout-controls">{controls}</div>
      )}
    </section>
  )
}

import type { HTMLAttributes, ReactNode } from 'react'

import './GameScreenLayout.style.css'

type GameScreenLayoutProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  children: ReactNode
  closeButton?: ReactNode
  controlButtons?: ReactNode
  mode?: 'screen' | 'embedded'
  tabs?: ReactNode
}

export function GameScreenLayout({
  children,
  closeButton,
  controlButtons,
  mode = 'screen',
  tabs,
  className,
  ...props
}: GameScreenLayoutProps) {
  return (
    <section
      {...props}
      className={[
        'game-screen-layout',
        mode === 'embedded' ? 'game-screen-layout-embedded' : '',
        className
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {tabs && <div className="game-screen-layout-tabs">{tabs}</div>}
      <div className="game-screen-layout-content">{children}</div>
      {controlButtons && (
        <div className="game-screen-layout-controls">{controlButtons}</div>
      )}
      {closeButton && (
        <div className="game-screen-layout-close">{closeButton}</div>
      )}
    </section>
  )
}

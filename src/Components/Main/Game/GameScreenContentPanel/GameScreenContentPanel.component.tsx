import type { HTMLAttributes } from 'react'

import './GameScreenContentPanel.style.css'

type GameScreenContentPanelProps = HTMLAttributes<HTMLDivElement>

export function GameScreenContentPanel({
  children,
  className,
  ...attributes
}: GameScreenContentPanelProps) {
  return (
    <div
      {...attributes}
      className={[
        'game-screen-content-panel',
        className
      ].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}

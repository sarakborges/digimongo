import type { HTMLAttributes } from 'react'

import './GameScreenContentPanel.style.css'

type GameScreenContentPanelProps = HTMLAttributes<HTMLDivElement>

export function GameScreenContentPanel({
  children,
  className,
  ...attributes
}: GameScreenContentPanelProps) {
  const panelClassName = [
    'game-screen-content-panel',
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      {...attributes}
      className={panelClassName}
    >
      {children}
    </div>
  )
}

import type { HTMLAttributes } from 'react'

import './GameScreenContentPanel.style.css'

type GameScreenContentPanelProps = HTMLAttributes<HTMLDivElement>

export function GameScreenContentPanel({
  children,
  className,
  ...attributes
}: GameScreenContentPanelProps) {
  const panelClassName = className
    ? 'game-screen-content-panel ' + className
    : 'game-screen-content-panel'

  return (
    <div {...attributes} className={panelClassName}>
      {children}
    </div>
  )
}

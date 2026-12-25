import type { GameScreenContentPanelProps } from './GameScreenContentPanel.type'

import './GameScreenContentPanel.style.css'

export function GameScreenContentPanel({
  children,
  variant,
  animation,
  ...attributes
}: GameScreenContentPanelProps) {
  return (
    <div
      {...attributes}
      className="game-screen-content-panel"
      data-variant={variant}
      data-animation={animation}
    >
      {children}
    </div>
  )
}

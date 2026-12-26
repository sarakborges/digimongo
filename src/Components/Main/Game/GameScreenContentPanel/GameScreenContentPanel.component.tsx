import type { GameScreenContentPanelProps } from './GameScreenContentPanel.type'

import './GameScreenContentPanel.style.css'
import './GameScreenContentPanelMotion.style.css'

export function GameScreenContentPanel({
  children,
  variant,
  animation,
  controls,
  controlsPlacement,
  touchAction,
  ...attributes
}: GameScreenContentPanelProps) {
  return (
    <div
      {...attributes}
      className="game-screen-content-panel"
      data-variant={variant}
      data-animation={animation}
      data-controls-placement={controlsPlacement}
      data-touch-action={touchAction}
    >
      {children}
      {controls != null && (
        <div className="game-screen-content-panel-controls">{controls}</div>
      )}
    </div>
  )
}

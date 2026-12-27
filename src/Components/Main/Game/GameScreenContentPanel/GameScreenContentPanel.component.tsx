import type { GameScreenContentPanelProps } from '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanel.type'

import '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanel.style.css'
import '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanelMotion.style.css'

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
